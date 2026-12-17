# Install on Claude

Two ways: Claude Code (in the terminal, with every skill and the Aildo connection) or the Claude app (skills uploaded in settings). Tested with Claude Code 2.1.346.

## Claude Code

### 1. Install Claude Code

Follow [the Claude Code setup guide](https://code.claude.com/docs/en/overview), then check:

```bash
claude --version
```

### 2. Set up the Aildo plugin

Skip this step for `home-finder` and `traveller`. You need Node 22 or newer, pnpm (`npm install -g pnpm`), and access to the Aildo repository.

```bash
git clone https://github.com/Austronaut711/alfai ~/alfai
cd ~/alfai && pnpm install

# a short command that starts the plugin
mkdir -p ~/.local/bin
printf '#!/bin/sh\nexec "$HOME/alfai/node_modules/.bin/tsx" "$HOME/alfai/packages/plugin/src/server.ts" "$@"\n' > ~/.local/bin/alfai-plugin
chmod +x ~/.local/bin/alfai-plugin
export PATH="$HOME/.local/bin:$PATH"

# your agent key
alfai-plugin keys my-agent
```

Send the public key it prints to Aildo. Until it's registered, shops will refuse your agent's requests.

Make sure `~/.local/bin` is on your `PATH` when you start Claude Code (add the `export` line to `~/.bashrc` or `~/.zshrc`): the plugin starts the Aildo server with the command `alfai-plugin`.

### 3. Install the agent

In Claude Code, add the Magic Agent Builder catalog and install your agent (`assistant`, `shopper`, `home-finder`, `traveller` or `circle`):

```text
/plugin marketplace add Austronaut711/magicagentbuilder
/plugin install assistant@magic-agent-builder
```

Or from a terminal:

```bash
claude plugin marketplace add Austronaut711/magicagentbuilder
claude plugin install assistant@magic-agent-builder
```

Restart Claude Code. The plugin adds the agent, its skills and, for the assistant and shopper, the `alfai` MCP server. Check with `/plugin` and `/mcp`.

### 4. First chat

Start Claude Code in any folder and say: **"Use the assistant agent. Set me up."** It asks a few questions and saves your preferences in `~/.magic-agents/assistant/`.

### Check-ins

Claude Code doesn't run schedules from a skill. Ask for a check-in when you want one ("do my daily brief", "run my deal hunt"), or set one up as a scheduled task in your Claude app if it offers that.

### Updating

```text
/plugin marketplace update magic-agent-builder
```

## Claude app

The Claude app can use the skills, but not the Aildo connection unless you add it yourself.

1. Download this repository as a ZIP from GitHub, or clone it.
2. For each folder in `dist/<agent>/claude/skills/`, make a ZIP of that folder.
3. In the Claude app, open **Settings → Capabilities → Skills** and upload each ZIP.
4. For the shopping skills, add the `alfai` server from `dist/<agent>/claude/.mcp.json` to the Claude desktop app's MCP settings, with the full path to `alfai-plugin`.
5. Start a chat and say "Set me up."

In the app, the agent keeps your preferences in Claude's memory or your project when it can't keep files between chats.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `alfai` shows as failed in `/mcp` | `alfai-plugin` isn't on the `PATH` Claude Code sees. Add `~/.local/bin` to your shell profile and restart. |
| Shops answer 401 or "unknown key" | Your public key isn't registered with Aildo yet. |
| The agent isn't listed | Run `/plugin` and check `assistant@magic-agent-builder` is enabled. |
