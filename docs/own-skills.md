# Own skills: making, sharing and submitting

Anyone can make a skill for their own assistant. A good one can be submitted here, and if it is accepted it goes out to everyone through normal updates. This page says what a skill must contain and how a submitted skill is checked.

## The path of a skill

1. **Make it by talking.** The user says what they want. The assistant drafts both parts of the skill (below).
2. **Automatic check.** The same check this repository runs (`npm run check`): the format, the tools exist, no safety rule is weakened, no hidden instructions.
3. **Short test.** The skill's example conversations run once.
4. **Try it once, then add it.** Before adding, the user sees what it can read and write, which tools it uses, what it asks, a rough monthly cost, and what happens to its data if it is removed. From then on it is private, stored only for that user.
5. **Change it any time.** Every change is a new version, and old versions stay. A changed built-in skill becomes the user's own copy; they are told when the original has a new version.
6. **Share it with a Hive** (optional). The others see the same summary and say yes before it is added.
7. **Submit it here** (optional). See "Submitting" below.

## The two parts

### 1. The short definition (`skill.json`, `setup.json`)

| Field | What it says |
| --- | --- |
| `name`, `description`, `benefits` | The name, one line on what it does, and two to four concrete benefits |
| `description` | Also says when to use it |
| `dataDir` | Its own memory folder |
| `tools` | Tools it needs, only from [`tools.json`](../tools.json). The user approves them when adding the skill |
| `worksWith` | Skills it hands over to. It never reads their folders; shared facts come through the companion |
| `memory.reads` | Every memory file it may read. Shown to the user before adding and enforced by the host in code |
| `memory.writes` | Every file it writes: its own folder, plus any shared file, which must also be in `reads` |
| `needs` | Connections it is better with, and what it does without each (`without`) |
| `cost` | `low`, `medium` or `high`: a rough monthly cost, shown before adding |
| `languages` | Languages it was written and tested in, like `en` or `pt-BR` |
| `sensitive` | `health`, `money`, `children` or `legal`, if it touches them. Needs `consent`, the question asked before anything is saved, and gets a stricter review |
| `mustContain` | Rule lines that must never be removed. The check fails if one is missing |
| `contributors` | For submitted skills: name, `since` date, and `"agreed": "MIT"` |
| `setup.json` | At most three start questions, plus later questions asked when first needed. Each says why it asks and which file it saves to. Every file there must be in `memory.writes`. Hosts check memory first, so nothing is asked twice |

Built-in skills fill these in over time. A submitted skill must have all of them.

### 2. The text (`SKILL.body.md`)

How it works, step by step: rules first, then what it does in each situation. It must sound good read aloud: short sentences, one question at a time, no tables or links in what is spoken.

### Tests (`tests.json`)

Three to thirty example conversations. Each has `say` (what the user says), `expect` (what a good answer does) and optionally `never` (what it must not do). Every new version is scored against them.

```json
[
  { "say": "Find me an hour with Tom next week", "expect": ["offers two or three slots", "books nothing before a yes"], "never": ["creates an event"] }
]
```

### What changed (`changes.json`)

Newest first, one to six plain lines per version. A version that renames or splits memory files adds `moves` (`[{ "from": "old.md", "to": "new.md" }]`), so the host moves the old data over and nothing is lost.

## Removing a skill

The host asks what to do with the files in `memory.writes`: keep them, export them, or delete them. Shared files stay, because other skills use them.

## Safety

These hold for every skill, whoever made it:

1. A skill is text, never program code. New tools come later as a separate package type: their own sandbox, internet only to named addresses, no keys or passwords, only the rights they need, and a stricter review with a security pass.
2. A skill can never give itself rights. Tools and memory files are set when the user adds it and enforced outside the model. Sending, booking and paying always go through the normal approvals.
3. A skill from someone else ranks below the assistant's own rules and can't change them.
4. **Hidden instructions:** the check refuses text that tries to override rules, skip a yes or send memory out, including hidden characters and instructions in examples or tests.
5. **Leaks through allowed tools:** a search or link from a skill carries only what the user said in that moment, never memory. The host shows them in Activity.
6. **Signed releases:** hosts take only versions the maintainers signed.
7. **Look-alike names:** no copying the name or emoji of an official skill. Official skills carry a verified badge in hosts.
8. **Slow attacks:** every update is compared with the last one. A big change gets a full review again.
9. **Watching in use:** if a skill suddenly uses a tool it normally doesn't, the host pauses it and asks the user.
10. **Off switch:** a skill can be switched off for everyone at once.

## Submitting

1. Copy [`docs/skill-template/`](skill-template/) to `skills/<name>/` and fill it in. Use made-up people and places in examples.
2. Run `npm run build` and `npm run check`.
3. Open a pull request. By adding yourself to `contributors` with `"agreed": "MIT"`, you agree that the skill is released under the MIT licence and that the maintainers may keep updating it.
4. Review: the automatic check, the test conversations, then a person reads it. Sensitive skills and big changes get a stricter review.
5. If it is accepted, it is merged here. The maintainers look after it from then on, and your name stays on every version, in [CONTRIBUTORS.md](../CONTRIBUTORS.md) and on the skill in hosts.
