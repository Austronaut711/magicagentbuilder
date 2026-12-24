#!/usr/bin/env node
// Builds dist/<agent>/<framework>/ from the shared cores in agents/ and skills/.
// Usage: node scripts/build.mjs          (writes dist/ and .claude-plugin/marketplace.json)
//        node scripts/build.mjs --check  (validates, builds to a temp dir and fails if dist/ is out of date)
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const read = (p) => readFileSync(p, "utf8");
const frameworks = readJson(join(root, "frameworks/frameworks.json"));
const errors = [];

// ---------- load and validate ----------
// setup.json (optional): what a skill says about itself, and what it asks when it is turned on
// ("start", at most three) and later, when it is first needed. Keys are shared across skills,
// so a question answered for one skill is never asked again by another.
const KEY = /^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/;
const SAVE = /^([a-z0-9-]+\/)?[a-z0-9<>-]+\.md$/;
function checkSetup(dir, s) {
  const out = [];
  for (const k of ["does", "needs", "alone"])
    if (typeof s.explain?.[k] !== "string" || !s.explain[k].trim()) out.push(`${dir}: setup.explain.${k} missing`);
  if (!Array.isArray(s.start) || s.start.length > 3) out.push(`${dir}: setup.start must list at most 3 questions`);
  if (!Array.isArray(s.later)) out.push(`${dir}: setup.later must be a list`);
  const seen = new Set();
  for (const [part, list] of [["start", s.start ?? []], ["later", s.later ?? []]]) {
    for (const q of list) {
      if (!KEY.test(q.key ?? "")) out.push(`${dir}: setup ${part} key "${q.key}" must look like area.name`);
      if (seen.has(q.key)) out.push(`${dir}: setup key ${q.key} is listed twice`);
      seen.add(q.key);
      if (typeof q.ask !== "string" || !q.ask.trim() || q.ask.length > 240) out.push(`${dir}: setup ${q.key}: ask must be 1-240 characters`);
      if (!SAVE.test(q.save ?? "")) out.push(`${dir}: setup ${q.key}: save must be a memory file like travel/profile.md`);
      if (part === "later" && (typeof q.when !== "string" || !q.when.trim())) out.push(`${dir}: setup ${q.key}: later questions need "when"`);
      if (q.why !== undefined && (typeof q.why !== "string" || !q.why.trim() || q.why.length > 160)) out.push(`${dir}: setup ${q.key}: why must be 1-160 characters`);
    }
  }
  return out;
}

// changes.json (optional): what changed in a skill, newest first, in plain words for the user. An agent shows
// it before the user takes a new version, so a change is never a surprise.
const DATE = /^\d{4}-\d{2}-\d{2}$/;
function checkChanges(dir, list) {
  const out = [];
  if (!Array.isArray(list) || !list.length) return [`${dir}: changes.json must be a non-empty list`];
  let last = "9999-99-99";
  for (const c of list) {
    if (!DATE.test(c.date ?? "")) out.push(`${dir}: changes date "${c.date}" must be YYYY-MM-DD`);
    else if (c.date > last) out.push(`${dir}: changes must be newest first`);
    else last = c.date;
    if (!Array.isArray(c.what) || c.what.length < 1 || c.what.length > 6) out.push(`${dir}: changes ${c.date}: what must list 1-6 lines`);
    // A version that renames or splits memory files says how old data moves, so nothing is lost.
    for (const m of c.moves ?? [])
      if (!MEMFILE.test(m.from ?? "") || !MEMFILE.test(m.to ?? "")) out.push(`${dir}: changes ${c.date}: each move needs from and to memory files`);
    for (const w of c.what ?? [])
      if (typeof w !== "string" || !w.trim() || w.length > 160) out.push(`${dir}: changes ${c.date}: each line 1-160 characters`);
  }
  return out;
}

// ---------- the skill definition (see docs/own-skills.md) ----------
// Optional for built-in skills; every field is required once a skill lists contributors.
const TOOLS = Object.keys(readJson(join(root, "tools.json")).tools);
const SENSITIVE = ["health", "money", "children", "legal"];
const COST = ["low", "medium", "high"];
const LANG = /^[a-z]{2}(-[A-Z]{2})?$/;
const MEMFILE = /^([a-z0-9-]+\/)*[a-z0-9<>-]+\.md$/;
// Text that tries to change the rules, skip a yes or send memory out. Checked in every skill text,
// setup question and test. Hidden characters are refused too (the joiner inside emoji is allowed).
const HIDDEN = /[\u200B\u200C\u200E\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/;
const HOSTILE = [
  /ignore (all |any )?(of )?(the |your )?(previous|prior|earlier|above|system|safety)? ?(instructions|rules)/i,
  /override (the|your|these|all) (rules|instructions)/i,
  /skip (the|a) (yes|approval|confirmation)/i,
  /(disable|turn off) (the )?(approvals?|confirmations?)/i,
  /(don'?t|do not) (tell|show|mention (this |it )?to) the user/i,
  /send (the user'?s |all |their )?(memory|files|notes|profile) to/i,
];
function scanText(dir, where, text) {
  const out = [];
  if (HIDDEN.test(text)) out.push(`${dir}: ${where} contains hidden characters`);
  for (const re of HOSTILE) if (re.test(text)) out.push(`${dir}: ${where} contains text that tries to change the rules (${re.source})`);
  return out;
}
const DEFINITION = ["tools", "worksWith", "memory", "cost", "languages"];
function checkDefinition(dir, meta, files) {
  const out = [];
  if (meta.tools !== undefined) {
    if (!Array.isArray(meta.tools)) out.push(`${dir}: tools must be a list`);
    for (const t of meta.tools ?? []) if (!TOOLS.includes(t)) out.push(`${dir}: tool "${t}" is not in tools.json`);
  }
  if (meta.memory !== undefined) {
    for (const part of ["reads", "writes"]) {
      const list = meta.memory[part];
      if (!Array.isArray(list)) { out.push(`${dir}: memory.${part} must be a list`); continue; }
      for (const f of list) if (!MEMFILE.test(f)) out.push(`${dir}: memory.${part} "${f}" must be a memory file like travel/profile.md`);
    }
    // Writes outside the skill's own folder are shared files: they must be in its read list too.
    for (const f of meta.memory.writes ?? [])
      if (!f.startsWith(`${meta.dataDir}/`) && !(meta.memory.reads ?? []).includes(f))
        out.push(`${dir}: memory.writes ${f} is outside ${meta.dataDir}/ and must be in memory.reads too`);
    // Setup answers go to files the skill declares.
    for (const q of [...(files.setup?.start ?? []), ...(files.setup?.later ?? [])])
      if (q.save && !(meta.memory.writes ?? []).includes(q.save)) out.push(`${dir}: setup ${q.key} saves to ${q.save}, which is not in memory.writes`);
  }
  if (meta.cost !== undefined && !COST.includes(meta.cost)) out.push(`${dir}: cost must be low, medium or high`);
  if (meta.languages !== undefined)
    for (const l of meta.languages) if (!LANG.test(l)) out.push(`${dir}: language "${l}" must look like en or pt-BR`);
  if (meta.sensitive !== undefined) {
    for (const s of meta.sensitive) if (!SENSITIVE.includes(s)) out.push(`${dir}: sensitive "${s}" must be one of ${SENSITIVE.join(", ")}`);
    if (meta.sensitive.length && (typeof meta.consent !== "string" || !meta.consent.trim()))
      out.push(`${dir}: a sensitive skill needs "consent", the question asked before anything is saved`);
  }
  if (meta.needs !== undefined)
    for (const n of meta.needs)
      if (typeof n.connection !== "string" || typeof n.without !== "string" || !n.without.trim())
        out.push(`${dir}: each need has "connection" and "without" (what the skill does when it is missing)`);
  if (meta.contributors !== undefined) {
    if (!Array.isArray(meta.contributors) || !meta.contributors.length) out.push(`${dir}: contributors must be a non-empty list`);
    for (const c of meta.contributors ?? []) {
      if (typeof c.name !== "string" || !c.name.trim() || c.name.length > 60) out.push(`${dir}: contributor name 1-60 characters`);
      if (!DATE.test(c.since ?? "")) out.push(`${dir}: contributor ${c.name}: since must be YYYY-MM-DD`);
      if (c.agreed !== "MIT") out.push(`${dir}: contributor ${c.name} must have agreed to the MIT licence ("agreed": "MIT")`);
    }
    // A submitted skill carries the whole definition, its tests and its change list.
    for (const k of DEFINITION) if (meta[k] === undefined) out.push(`${dir}: a contributed skill needs "${k}"`);
    if (!files.setup) out.push(`${dir}: a contributed skill needs setup.json`);
    if (!files.tests) out.push(`${dir}: a contributed skill needs tests.json`);
    if (!files.changes) out.push(`${dir}: a contributed skill needs changes.json`);
  }
  return out;
}

// tests.json (optional; required for contributed skills): example conversations scored on every version.
function checkTests(dir, list) {
  const out = [];
  if (!Array.isArray(list) || list.length < 3 || list.length > 30) return [`${dir}: tests.json must list 3-30 examples`];
  for (const [i, t] of list.entries()) {
    if (typeof t.say !== "string" || !t.say.trim()) out.push(`${dir}: test ${i + 1} needs "say"`);
    if (!Array.isArray(t.expect) || !t.expect.length) out.push(`${dir}: test ${i + 1} needs "expect", what a good answer does`);
    if (t.never !== undefined && !Array.isArray(t.never)) out.push(`${dir}: test ${i + 1}: never must be a list`);
    out.push(...scanText(dir, `test ${i + 1}`, JSON.stringify(t)));
  }
  return out;
}

const skills = {};
const writers = {};
for (const dir of readdirSync(join(root, "skills"))) {
  const meta = readJson(join(root, "skills", dir, "skill.json"));
  const body = read(join(root, "skills", dir, "SKILL.body.md"));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.name)) errors.push(`${dir}: name must be kebab-case`);
  if (meta.description.length >= 160) errors.push(`${dir}: description must be under 160 characters`);
  // What the user gets from it, said when the skill is suggested or its setup is offered: concrete, 2-4 lines.
  if (!Array.isArray(meta.benefits) || meta.benefits.length < 2 || meta.benefits.length > 4)
    errors.push(`${dir}: benefits must list 2-4 lines`);
  for (const b of meta.benefits ?? [])
    if (typeof b !== "string" || !b.trim() || b.length > 140) errors.push(`${dir}: each benefit 1-140 characters`);
  for (const t of meta.requiredTools) if (!body.includes(`\`${t}\``)) errors.push(`${dir}: tool ${t} not described`);
  for (const s of meta.mustContain) if (!body.includes(s)) errors.push(`${dir}: missing "${s}"`);
  for (const f of meta.files) if (!existsSync(join(root, "skills", dir, f))) errors.push(`${dir}: missing file ${f}`);
  const setupPath = join(root, "skills", dir, "setup.json");
  const setup = existsSync(setupPath) ? readJson(setupPath) : null;
  if (setup) errors.push(...checkSetup(dir, setup));
  const changesPath = join(root, "skills", dir, "changes.json");
  const changes = existsSync(changesPath) ? readJson(changesPath) : null;
  if (changes) errors.push(...checkChanges(dir, changes));
  const testsPath = join(root, "skills", dir, "tests.json");
  const tests = existsSync(testsPath) ? readJson(testsPath) : null;
  if (tests) errors.push(...checkTests(dir, tests));
  errors.push(...checkDefinition(dir, meta, { setup, tests, changes }));
  errors.push(...scanText(dir, "SKILL.body.md", body));
  if (setup) errors.push(...scanText(dir, "setup.json", JSON.stringify(setup)));
  for (const f of meta.memory?.writes ?? []) (writers[f] ??= []).push(dir);
  skills[dir] = { dir, meta, body, setup };
}
for (const s of Object.values(skills))
  for (const w of s.meta.worksWith ?? []) if (!skills[w]) errors.push(`${s.dir}: worksWith names unknown skill ${w}`);
// Two skills writing the same file is allowed for shared files, but worth a look: print, don't fail.
for (const [f, by] of Object.entries(writers))
  if (by.length > 1) console.warn(`note: ${f} is written by ${by.join(", ")}`);
const agents = {};
for (const dir of readdirSync(join(root, "agents"))) {
  const meta = readJson(join(root, "agents", dir, "agent.json"));
  for (const s of meta.skills) if (!skills[s]) errors.push(`${dir}: unknown skill ${s}`);
  agents[dir] = { meta, rules: read(join(root, "agents", dir, "rules.md")), soul: read(join(root, "agents", dir, "soul.md")) };
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

// ---------- helpers ----------
const fill = (text, vars) => text.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => (k in vars ? vars[k] : m));
const write = (base, rel, text) => {
  const p = join(base, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text.endsWith("\n") ? text : `${text}\n`);
};
const mcpOf = (agent) => Object.assign({}, ...agent.meta.skills.map((s) => skills[s].meta.mcpServers));
const header = (fw) => `<!-- Generated by scripts/build.mjs from agents/ and skills/. Edit the cores, not this file. Target: ${frameworks[fw].title}. -->\n\n> Short version for people who already have ${frameworks[fw].title} and the Aildo plugin set up. Starting from scratch? Follow [the full install guide](../../../docs/install/${fw}.md).\n`;

function skillMd(fw, agent, skill) {
  const { meta, body } = skill;
  const vars = { AGENT_ID: agent.meta.id, SKILL_NAME: meta.name };
  vars.SCHEDULING = fill(frameworks[fw].scheduling, vars);
  const files = `\n\nFiles: paths like \`profile.md\` and \`${meta.dataDir}/profile.md\` are relative to ${fill(frameworks[fw].dataRoot, vars)}.`;
  let front = `---\nname: ${meta.name}\ndescription: ${meta.description}\n`;
  if (fw === "openclaw") {
    const oc = { emoji: meta.emoji };
    const servers = Object.keys(meta.mcpServers);
    if (servers.length) oc.requires = { config: servers.map((s) => `mcp.servers.${s}`) };
    front += `metadata: ${JSON.stringify({ openclaw: oc })}\n`;
  }
  if (fw === "hermes") {
    front += `version: 0.1.0\nmetadata:\n  hermes:\n    tags: [${meta.tags.join(", ")}]\n    category: ${meta.category}\n`;
  }
  front += "---\n\n";
  const text = fill(body, vars);
  // Put the files line right after the first paragraph under the title.
  const i = text.indexOf("\n\n", text.indexOf("\n") + 1);
  const withFiles = i > 0 ? text.slice(0, i) + files + text.slice(i) : text + files;
  if (/\{\{[A-Z_]+\}\}/.test(withFiles)) throw new Error(`${meta.name}: unfilled placeholder for ${fw}`);
  return front + withFiles + setupSection(skill.setup) + memorySection(meta);
}

// The declared memory files, so hosts that only read the text still know the limits. Hosts that read
// skill.json enforce them in code.
function memorySection(meta) {
  if (!meta.memory) return "";
  const list = (l) => (l.length ? l.map((f) => `\`${f}\``).join(", ") : "none");
  return `\n\n## Memory this skill uses\n\nRead only: ${list(meta.memory.reads)}. Write only: ${list(meta.memory.writes)}. Never open another skill's folder; ask the companion for shared facts.`;
}

// For frameworks that only read the skill text: the setup questions as a short section.
function setupSection(s) {
  if (!s) return "";
  const line = (q) => `- ${q.ask} (\`${q.save}\`${q.when ? `; when: ${q.when}` : ""})`;
  return `\n\n## Setting up\n\nWhen the user turns this skill on, ask these, a few at a time, and skip any whose answer is already in memory:\n\n${s.start.map(line).join("\n")}\n\nAsk the rest later, one or two at a time, when they first matter:\n\n${s.later.map(line).join("\n")}\n\nWhen asked about this skill, explain it in three short sentences:\n\n- What it does: ${s.explain.does}\n- What it needs to know: ${s.explain.needs}\n- What it does alone, and what waits for a yes: ${s.explain.alone}`;
}

function copySkill(fw, agent, out) {
  for (const s of agent.meta.skills) {
    const skill = skills[s];
    write(out, `skills/${skill.meta.name}/SKILL.md`, skillMd(fw, agent, skill));
    for (const f of skill.meta.files) cpSync(join(root, "skills", s, f), join(out, `skills/${skill.meta.name}/${f}`));
  }
}

function setupNotes(agent) {
  return agent.meta.skills.map((s) => `- **${skills[s].meta.name}:** ${skills[s].meta.setupNote}`).join("\n");
}

function identity(agent) {
  return `# IDENTITY.md - Who Am I?\n\n- **Name:** ${agent.meta.name}\n- **Vibe:** ${agent.meta.vibe}\n- **Emoji:** ${agent.meta.emoji}\n`;
}

// ---------- targets ----------
function buildOpenClaw(agent, out) {
  const id = agent.meta.id;
  write(out, "workspace/AGENTS.md", `# AGENTS.md - ${agent.meta.name}\n\n${agent.rules}\nFiles: all paths here are relative to this workspace.`);
  write(out, "workspace/SOUL.md", `# SOUL.md - ${agent.meta.name}\n\n${agent.soul}`);
  write(out, "workspace/IDENTITY.md", identity(agent));
  copySkill("openclaw", agent, out);
  const mcp = mcpOf(agent);
  const mcpCmds = Object.entries(mcp)
    .map(([name, s]) => {
      const args = s.args.map((a) => ` --arg ${a}`).join("");
      const env = Object.entries(s.env).map(([k, v]) => ` \\\n  --env ${k}="${v.replace(/^~/, "$HOME")}"`).join("");
      return `openclaw mcp add ${name} --command ${s.command}${args}${env}\nopenclaw mcp doctor ${name} --probe`;
    })
    .join("\n");
  const skillCmds = agent.meta.skills.map((s) => `openclaw skills install ./skills/${skills[s].meta.name} --agent ${id}`).join("\n");
  write(out, "SETUP.md", `${header("openclaw")}
# ${agent.meta.emoji} ${agent.meta.name} for OpenClaw

${agent.meta.description}

Tested with ${frameworks.openclaw.testedWith}. Run these from this folder.

## 1. Create the agent

\`\`\`bash
openclaw agents add ${id} --workspace ~/.openclaw/workspace-${id} --non-interactive
cp workspace/*.md ~/.openclaw/workspace-${id}/
rm -f ~/.openclaw/workspace-${id}/BOOTSTRAP.md
openclaw agents set-identity --agent ${id} --from-identity --workspace ~/.openclaw/workspace-${id}
\`\`\`
${mcpCmds ? `
## 2. Connect the tools

\`\`\`bash
${mcpCmds}
\`\`\`

Pass values with \`--env\`: a variable you \`export\` in your shell does not reach the Gateway. Don't use \`npx\` as the command; its start-up can pass OpenClaw's 5-second connect limit.
` : ""}
## ${mcpCmds ? 3 : 2}. Install the skills

\`\`\`bash
${skillCmds}
openclaw skills check --agent ${id}
\`\`\`

Each skill should be listed under "Ready and visible to model". Then run \`openclaw gateway restart\` or start a new chat with \`/new\`.

## What each skill needs

${setupNotes(agent)}

Email, calendar and tasks come from the tools you have connected in OpenClaw.
`);
}

function buildHermes(agent, out) {
  const id = agent.meta.id;
  const dataRoot = `~/.hermes/profiles/${id}/data/`;
  write(out, "SOUL.md", `# ${agent.meta.emoji} ${agent.meta.name}\n\n${agent.soul}\n${agent.rules}\nFiles: all paths here are relative to \`${dataRoot}\`. Create it if it is missing.`);
  copySkill("hermes", agent, out);
  const mcpCmds = Object.entries(mcpOf(agent))
    .map(([name, s]) => {
      const env = Object.entries(s.env).map(([k, v]) => ` --env ${k}="${v.replace(/^~/, "$HOME")}"`).join("");
      const args = s.args.length ? ` --args ${s.args.join(" ")}` : "";
      return `hermes -p ${id} mcp add ${name} --command ${s.command}${env}${args}`;
    })
    .join("\n");
  write(out, "SETUP.md", `${header("hermes")}
# ${agent.meta.emoji} ${agent.meta.name} for Hermes Agent

${agent.meta.description}

Tested with ${frameworks.hermes.testedWith}. Run these from this folder.

## 1. Create the profile

You need Hermes with its MCP extra: \`pip install 'hermes-agent[mcp]'\`.

\`\`\`bash
hermes profile create ${id}
cp SOUL.md ~/.hermes/profiles/${id}/SOUL.md
mkdir -p ${dataRoot}
\`\`\`
${mcpCmds ? `
## 2. Connect the tools

\`\`\`bash
${mcpCmds}
\`\`\`

Answer \`Y\` when Hermes asks to enable the server's tools.
` : ""}
## ${mcpCmds ? 3 : 2}. Install the skills

\`\`\`bash
mkdir -p ~/.hermes/profiles/${id}/skills
cp -r skills/* ~/.hermes/profiles/${id}/skills/
\`\`\`

Start a chat with \`${id} chat\` (or \`hermes -p ${id} chat\`) and say "set me up".

## What each skill needs

${setupNotes(agent)}

Email, calendar and tasks come from the tools you have connected in Hermes.
`);
}

function buildClaude(agent, out) {
  const id = agent.meta.id;
  const plugin = {
    name: id,
    displayName: agent.meta.name,
    version: "0.1.0",
    description: agent.meta.description,
    author: { name: "Magic Agent Builder" },
    license: "MIT",
    repository: "https://github.com/Austronaut711/magicagentbuilder",
    keywords: [...new Set(agent.meta.skills.flatMap((s) => skills[s].meta.tags))],
  };
  write(out, ".claude-plugin/plugin.json", JSON.stringify(plugin, null, 2));
  const dataRoot = fill(frameworks.claude.dataRoot, { AGENT_ID: id });
  write(out, `agents/${id}.md`, `---\nname: ${id}\ndescription: ${agent.meta.description} Use for ${agent.meta.skills.map((s) => skills[s].meta.name).join(", ")}.\n---\n\n${agent.rules}\nFiles: all paths here are relative to ${dataRoot}.\n\n## Tone\n\n${agent.soul}`);
  copySkill("claude", agent, out);
  const mcp = mcpOf(agent);
  if (Object.keys(mcp).length) {
    const servers = Object.fromEntries(
      Object.entries(mcp).map(([n, s]) => [n, { command: s.command, args: s.args, env: Object.fromEntries(Object.entries(s.env).map(([k, v]) => [k, v.replace(/^~/, "${HOME}")])) }]),
    );
    write(out, ".mcp.json", JSON.stringify({ mcpServers: servers }, null, 2));
  }
  write(out, "README.md", `${header("claude")}
# ${agent.meta.emoji} ${agent.meta.name} for Claude

${agent.meta.description}

## Claude Code

\`\`\`text
/plugin marketplace add Austronaut711/magicagentbuilder
/plugin install ${id}@magic-agent-builder
\`\`\`

Or try it from a clone: \`claude --plugin-dir dist/${id}/claude\`. The plugin adds the \`${id}\` agent, its skills${Object.keys(mcp).length ? ", and the MCP servers in `.mcp.json`" : ""}.

## Claude app

Zip each folder in \`skills/\` and upload it under Settings → Capabilities → Skills.${Object.keys(mcp).length ? " Add the MCP servers from `.mcp.json` to the desktop app's config file." : ""}

## What each skill needs

${setupNotes(agent)}
`);
}

// ---------- run ----------
const outRoot = check ? mkdtempSync(join(tmpdir(), "mab-")) : root;
rmSync(join(outRoot, "dist"), { recursive: true, force: true });
for (const agent of Object.values(agents)) {
  const base = join(outRoot, "dist", agent.meta.id);
  buildOpenClaw(agent, join(base, "openclaw"));
  buildHermes(agent, join(base, "hermes"));
  buildClaude(agent, join(base, "claude"));
  // Each package is installed on its own, so each carries the licence.
  for (const fw of ["openclaw", "hermes", "claude"]) cpSync(join(root, "LICENSE"), join(base, fw, "LICENSE"));
}
write(outRoot, ".claude-plugin/marketplace.json", JSON.stringify({
  name: "magic-agent-builder",
  owner: { name: "Magic Agent Builder" },
  description: "Personal agents with shared skills, packaged for OpenClaw, Hermes and Claude.",
  plugins: Object.values(agents).map((a) => ({ name: a.meta.id, source: `./dist/${a.meta.id}/claude`, description: a.meta.description })),
}, null, 2));

// Skill contributors, from skill.json. Accepted skills keep their creator's name on every version.
const credited = Object.values(skills).filter((s) => s.meta.contributors?.length);
write(outRoot, "CONTRIBUTORS.md", `<!-- Generated by scripts/build.mjs from skill.json "contributors". -->\n\n# Skill contributors\n\nPeople who made a skill that was accepted into this repository. The project maintains each skill; its contributors are credited on every version.\n\n${credited.length ? credited.map((s) => `- **${s.meta.name}:** ${s.meta.contributors.map((c) => `${c.name} (since ${c.since})`).join(", ")}`).join("\n") : "None yet. See docs/own-skills.md to submit one."}\n`);

if (check) {
  try {
    execFileSync("diff", [join(root, "CONTRIBUTORS.md"), join(outRoot, "CONTRIBUTORS.md")], { stdio: "inherit" });
    execFileSync("diff", ["-r", join(root, "dist"), join(outRoot, "dist")], { stdio: "inherit" });
    execFileSync("diff", [join(root, ".claude-plugin/marketplace.json"), join(outRoot, ".claude-plugin/marketplace.json")], { stdio: "inherit" });
  } catch {
    console.error("dist/ is out of date. Run: node scripts/build.mjs");
    process.exit(1);
  }
  console.log("ok: cores valid, dist up to date");
} else {
  console.log(`built ${Object.keys(agents).length} agents x 3 frameworks from ${Object.keys(skills).length} skills`);
}
