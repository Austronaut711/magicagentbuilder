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
// ("start", as many as the skill needs, at most ten) and later, when it is first needed. Keys are shared
// across skills, so a question answered for one skill is never asked again by another; a shared key keeps
// one memory file. "only" asks a question only when its condition holds ("renting"). A bigger skill may
// open with "intro" (what it can do, offering to explain first) and pick "areas": then a question with
// "area" is asked only for an area the user picked, and after each area the agent offers the rest.
const KEY = /^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/;
const SAVE = /^([a-z0-9-]+\/)?[a-z0-9<>-]+\.md$/;
const savedAt = new Map();
// Across all skills: each key has one label, and two keys never share a line in one file (owner, Jan 2, 2027).
const labelAt = new Map();
const lineAt = new Map();
const warnings = [];
function checkSetup(dir, s) {
  const out = [];
  for (const k of ["does", "needs", "alone"])
    if (typeof s.explain?.[k] !== "string" || !s.explain[k].trim()) out.push(`${dir}: setup.explain.${k} missing`);
  if (!Array.isArray(s.start) || s.start.length < 1 || s.start.length > 10) out.push(`${dir}: setup.start must list 1-10 questions`);
  if (s.intro !== undefined && (typeof s.intro !== "string" || !s.intro.trim() || s.intro.length > 500)) out.push(`${dir}: setup.intro must be 1-500 characters`);
  const areas = s.areas ?? [];
  if (s.areas !== undefined && (!Array.isArray(s.areas) || s.areas.length < 2 || s.areas.length > 10 || !s.areas.every((a) => typeof a === "string" && a.trim() && a.length <= 40)))
    out.push(`${dir}: setup.areas must list 2-10 names of at most 40 characters`);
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
      if (q.only !== undefined && (typeof q.only !== "string" || !q.only.trim() || q.only.length > 100)) out.push(`${dir}: setup ${q.key}: only must be 1-100 characters`);
      if (q.area !== undefined && !areas.includes(q.area)) out.push(`${dir}: setup ${q.key}: area "${q.area}" is not in setup.areas`);
      const shared = savedAt.get(q.key);
      // A warning for now: memory and family-organiser already save people.household in two places.
      if (shared && shared.save !== q.save) warnings.push(`${dir}: setup ${q.key} saves to ${q.save}, but ${shared.dir} saves it to ${shared.save}`);
      else savedAt.set(q.key, { dir, save: q.save });
    }
  }
  // A label: the start of the one line that holds the answer in its file, like "Body:". Taken from the key if left out.
  for (const q of [...(s.start ?? []), ...(s.later ?? [])]) {
    if (q.label !== undefined && (typeof q.label !== "string" || !/^[A-Za-z][A-Za-z0-9 '-]{0,29}$/.test(q.label)))
      out.push(`${dir}: setup ${q.key}: label must be 1-30 letters, digits, spaces`);
    if (q.safety !== undefined && q.safety !== true) out.push(`${dir}: setup ${q.key}: safety can only be true`);
    // Other words a line of it may start with ("Height" for "Body"): they count as it, and are moved into its line.
    if (q.also !== undefined && !(Array.isArray(q.also) && q.also.length <= 8 && q.also.every((w) => typeof w === "string" && /^[A-Za-z][A-Za-z0-9 '-]{0,29}$/.test(w))))
      out.push(`${dir}: setup ${q.key}: also must list up to 8 words like labels`);
  }
  // Every question has a label: the tick on the skill page comes from its line (owner, Jan 2, 2027).
  for (const q of [...(s.start ?? []), ...(s.later ?? [])]) {
    if (q.label === undefined) {
      out.push(`${dir}: setup ${q.key} needs a label`);
      continue;
    }
    const had = labelAt.get(q.key);
    if (had && had.label !== q.label) out.push(`${dir}: setup ${q.key} is "${q.label}" here, but "${had.label}" in ${had.dir}`);
    else labelAt.set(q.key, { dir, label: q.label });
    const at = `${q.save} ${q.label.toLowerCase()}`;
    const other = lineAt.get(at);
    if (other && other.key !== q.key) out.push(`${dir}: setup ${q.key} and ${other.key} (${other.dir}) share the line "${q.label}:" in ${q.save}`);
    else lineAt.set(at, { dir, key: q.key });
  }
  // One line per answer: two questions of the skill that keep their answer in one file need two labels.
  const lines = new Map();
  for (const q of [...(s.start ?? []), ...(s.later ?? [])]) {
    if (!KEY.test(q.key ?? "")) continue;
    const at = `${q.save} ${labelOf(q).toLowerCase()}`;
    if (lines.has(at)) out.push(`${dir}: setup ${q.key} and ${lines.get(at)} share the line "${labelOf(q)}:" in ${q.save}`);
    else lines.set(at, q.key);
  }
  // jobs: what each job of the skill needs. "must" comes first in setup; "more" makes it better (owner, Jan 2, 2027).
  if (s.jobs !== undefined) {
    if (!Array.isArray(s.jobs) || s.jobs.length < 1 || s.jobs.length > 6) out.push(`${dir}: setup.jobs must list 1-6 jobs`);
    const keys = new Set([...(s.start ?? []), ...(s.later ?? [])].map((q) => q.key));
    for (const j of s.jobs ?? []) {
      if (typeof j.name !== "string" || !j.name.trim() || j.name.length > 40) out.push(`${dir}: a job needs a name of 1-40 characters`);
      if (!Array.isArray(j.must) || !Array.isArray(j.more) || j.must.length + j.more.length < 1)
        out.push(`${dir}: job "${j.name}" needs must and more lists, not both empty`);
      for (const k of [...(j.must ?? []), ...(j.more ?? [])])
        if (!keys.has(k)) out.push(`${dir}: job "${j.name}": ${k} is not a question of this skill`);
    }
    // What a job must have comes before what it would like, in the start questions.
    const must = new Set((s.jobs ?? []).flatMap((j) => j.must ?? []));
    const start = (s.start ?? []).map((q) => q.key);
    const lastMust = Math.max(-1, ...start.map((k, i) => (must.has(k) ? i : -1)));
    const firstOther = start.findIndex((k) => !must.has(k));
    if (firstOther >= 0 && firstOther < lastMust) out.push(`${dir}: setup.start must ask every job's must-haves first`);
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
    for (const w of c.what ?? [])
      if (typeof w !== "string" || !w.trim() || w.length > 160) out.push(`${dir}: changes ${c.date}: each line 1-160 characters`);
  }
  return out;
}

const CARD_TYPES = new Set(readJson(join(root, "cards.json")).groups.flatMap((g) => g.cards.map((c) => c.type)));
const skills = {};
for (const dir of readdirSync(join(root, "skills"))) {
  const meta = readJson(join(root, "skills", dir, "skill.json"));
  const body = read(join(root, "skills", dir, "SKILL.body.md"));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.name)) errors.push(`${dir}: name must be kebab-case`);
  if (meta.description.length >= 160) errors.push(`${dir}: description must be under 160 characters`);
  // What the user gets from it, said when the skill is suggested or its setup is offered: concrete, 2-4 lines.
  if (!Array.isArray(meta.benefits) || meta.benefits.length < 2 || meta.benefits.length > 4)
    errors.push(`${dir}: benefits must list 2-4 lines`);
  // Text a user reads names no network behind it (owner, Dec 24, 2026): "verified, trusted shops", not Aildo.
  for (const t of [meta.description, ...(meta.benefits ?? [])])
    if (/aildo|alfai/i.test(t ?? "")) errors.push(`${dir}: user-facing text names Aildo: "${t}"`);
  for (const b of meta.benefits ?? [])
    if (typeof b !== "string" || !b.trim() || b.length > 140) errors.push(`${dir}: each benefit 1-140 characters`);
  for (const t of meta.requiredTools) if (!body.includes(`\`${t}\``)) errors.push(`${dir}: tool ${t} not described`);
  for (const s of meta.mustContain) if (!body.includes(s)) errors.push(`${dir}: missing "${s}"`);
  for (const f of meta.files) if (!existsSync(join(root, "skills", dir, f))) errors.push(`${dir}: missing file ${f}`);
  // Cards a skill shows come from the one set in cards.json (HeyBee ADR-0027); a skill can't bring its own.
  if (meta.cards !== undefined) {
    if (!Array.isArray(meta.cards) || meta.cards.length > 12) errors.push(`${dir}: cards must be a list of at most 12`);
    for (const c of meta.cards ?? []) if (!CARD_TYPES.has(c)) errors.push(`${dir}: card "${c}" is not in cards.json`);
  }
  const setupPath = join(root, "skills", dir, "setup.json");
  const setup = existsSync(setupPath) ? readJson(setupPath) : null;
  if (setup) errors.push(...checkSetup(dir, setup));
  if (setup && /aildo|alfai/i.test(JSON.stringify(setup))) errors.push(`${dir}: setup.json names Aildo`);
  const changesPath = join(root, "skills", dir, "changes.json");
  if (existsSync(changesPath)) {
    errors.push(...checkChanges(dir, readJson(changesPath)));
    if (/aildo|alfai/i.test(readFileSync(changesPath, "utf8"))) errors.push(`${dir}: changes.json names Aildo`);
  }
  skills[dir] = { dir, meta, body, setup };
}
// "brings" (optional): skills that come along with this one, so the user switches on only one.
for (const { dir, meta } of Object.values(skills))
  for (const b of meta.brings ?? [])
    if (!skills[b] || b === dir || skills[b].meta.brings) errors.push(`${dir}: brings "${b}", which is no skill that can come along`);
const agents = {};
for (const dir of readdirSync(join(root, "agents"))) {
  const meta = readJson(join(root, "agents", dir, "agent.json"));
  for (const s of meta.skills) if (!skills[s]) errors.push(`${dir}: unknown skill ${s}`);
  for (const s of meta.skills)
    for (const b of skills[s]?.meta.brings ?? [])
      if (!meta.skills.includes(b)) errors.push(`${dir}: has ${s}, so it needs ${b} too`);
  agents[dir] = { meta, rules: read(join(root, "agents", dir, "rules.md")), soul: read(join(root, "agents", dir, "soul.md")) };
}
for (const w of new Set(warnings)) console.warn(`warning: ${w}`);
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
  return front + withFiles + setupSection(skill.setup);
}

/** The start of the one line that holds a question's answer in its file: its label, or its key ("health.body": "Body"). */
function labelOf(q) {
  return q.label ?? q.key.split(".")[1].replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());
}

/** How a skill works with what it knows: the same words for every host (owner, Jan 2, 2027). */
function jobsSection(s) {
  if (!s.jobs) return "";
  const all = [...s.start, ...s.later];
  const name = (k) => labelOf(all.find((q) => q.key === k));
  const job = (j) =>
    `- **${j.name}:** needs ${j.must.length ? j.must.map(name).join(", ") : "nothing first"}${j.more.length ? `; better with ${j.more.map(name).join(", ")}` : ""}.`;
  const safety = all.filter((q) => q.safety).map(labelOf);
  // Only a skill whose questions all have a label keeps one line per answer; the others keep their own layout.
  const lined = all.every((q) => q.label);
  return `\n\n## What each job needs\n\n${s.jobs.map(job).join("\n")}\n\nBefore a job, check what memory holds for it. Do the job with what you have, and never make up what's missing. Then say in one line what it's based on and what's missing, and ask for one or two missing things, the most important first.${safety.length ? ` If ${safety.join(", ")} isn't known, say so in the first line of your answer, before the rest: the person must check for it, and the job gets more precise once you know.` : ""}${lined ? ` Each answer is one line in its file, starting with its label, like "${name(s.start[0].key)}: …". When it changes, replace that line; never write a second one.` : ""}`;
}

// For frameworks that only read the skill text: the setup questions as a short section.
function setupSection(s) {
  if (!s) return "";
  const line = (q) =>
    `- ${q.ask} (\`${q.save}\`${q.label ? `, line "${q.label}:"` : ""}${q.when ? `; when: ${q.when}` : ""}${q.only ? `; only if ${q.only}` : ""}${q.area ? `; area: ${q.area}` : ""})${q.why ? ` Why: ${q.why}` : ""}`;
  const intro = s.intro ? `First say: "${s.intro}"\n\n` : "";
  const areas = s.areas
    ? `Ask which of these areas they want: ${s.areas.join(", ")}. Ask an area's questions only if they picked it. After each area, say what else you can do and offer it, until everything is set up or they say it's fine for now.\n\n`
    : "";
  return `\n\n## Setting up\n\n${intro}${areas}When the user turns this skill on, ask these, a few at a time, and skip any whose answer is already in memory, and any whose "only if" doesn't hold:\n\n${s.start.map(line).join("\n")}\n\nAsk the rest later, one or two at a time, when they first matter:\n\n${s.later.map(line).join("\n")}\n\nWhen asked about this skill, explain it in three short sentences:\n\n- What it does: ${s.explain.does}\n- What it needs to know: ${s.explain.needs}\n- What it does alone, and what waits for a yes: ${s.explain.alone}${jobsSection(s)}`;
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

if (check) {
  try {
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
