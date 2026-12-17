# Install on Hermes Agent

From nothing to chatting with your agent on Telegram. Tested with Hermes Agent 0.19.0 on Linux; macOS works the same way.

Run the commands in a terminal, one block at a time. Lines starting with `#` are comments.

## 1. Install Hermes

Hermes needs Python 3.11 or newer. Install it with its MCP extra, which the Aildo plugin needs:

```bash
python3 -m venv ~/.hermes-venv
~/.hermes-venv/bin/pip install 'hermes-agent[mcp]'
export PATH="$HOME/.hermes-venv/bin:$PATH"
hermes --version
```

Add the `export` line to your `~/.bashrc` or `~/.zshrc` so `hermes` is found in new terminals.

## 2. Get Magic Agent Builder

```bash
git clone https://github.com/Austronaut711/magicagentbuilder ~/magicagentbuilder
```

Choose your agent (`assistant`, `shopper`, `home-finder`, `traveller` or `circle`):

```bash
AGENT=assistant
```

Keep this terminal open: the next steps use `$AGENT`.

## 3. Set up the Aildo plugin

Skip this step for `home-finder` and `traveller`.

You need Node 22 or newer, pnpm (`npm install -g pnpm`), and access to the Aildo repository.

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

The last command saves your private key to `~/.alfai/my-agent.jwk` and prints your public key. Send the public key to Aildo. Until it's registered, shops will refuse your agent's requests.

## 4. Create the agent

Each agent is a Hermes profile with its own personality, skills, memory and settings.

```bash
cd ~/magicagentbuilder/dist/$AGENT/hermes
hermes profile create $AGENT
cp SOUL.md ~/.hermes/profiles/$AGENT/SOUL.md
mkdir -p ~/.hermes/profiles/$AGENT/data
```

Choose the model for this profile and sign in to its provider:

```bash
hermes -p $AGENT setup
```

## 5. Connect Aildo

Skip this step for `home-finder` and `traveller`.

```bash
hermes -p $AGENT mcp add alfai --command "$HOME/.local/bin/alfai-plugin" \
  --env ALFAI_AGENT_KEY_FILE="$HOME/.alfai/my-agent.jwk"
```

Hermes connects, lists the 8 Aildo tools and asks whether to enable them. Answer `Y`. Check:

```bash
hermes -p $AGENT mcp list
```

`alfai` should show as enabled.

## 6. Install the skills

```bash
mkdir -p ~/.hermes/profiles/$AGENT/skills
cp -r skills/* ~/.hermes/profiles/$AGENT/skills/
hermes -p $AGENT skills list
```

Every skill of your agent should show as enabled.

## 7. Try it in the terminal

```bash
hermes -p $AGENT chat
```

Send: **"Set me up."** The agent asks a few questions at a time and saves your preferences in `~/.hermes/profiles/$AGENT/data/`. Type `/exit` when done.

## 8. Connect Telegram

You can use WhatsApp, Discord, Signal and others the same way; Telegram is the quickest.

1. In Telegram, open **@BotFather**, send `/newbot`, and copy the token.
2. Set up the gateway for your agent's profile and pick Telegram when it asks:

   ```bash
   hermes -p $AGENT gateway setup
   ```

3. Install it as a background service so it keeps running:

   ```bash
   hermes -p $AGENT gateway install
   hermes -p $AGENT gateway start
   ```

4. Send your bot a message in Telegram. You'll get a one-time code. Approve it:

   ```bash
   hermes -p $AGENT pairing approve telegram <CODE>
   ```

5. In that Telegram chat, send `/sethome` so check-ins arrive there.

Only paired people can talk to your agent, and the agent counts a yes (to send, book or buy) only from you in your private chat.

## 9. Email and calendar (optional)

The inbox, calendar and daily-brief skills use whatever email and calendar tools your Hermes profile has. Add an MCP server for your provider with `hermes -p $AGENT mcp add`. We haven't tested a specific mail or calendar server yet; without one, those skills say what's missing and work from what you paste in.

## 10. Check-ins

During setup the agent offers check-ins (daily brief, shopping, deal hunt, home search, fare watch) and creates them with `/cron` after you agree. The gateway runs them and sends results to your home chat. To see them, ask the agent "list my check-ins", or run `hermes -p $AGENT cron list`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| "requires the 'mcp' Python SDK" | Install the extra: `pip install 'hermes-agent[mcp]'`. |
| `alfai` won't connect | Use the full path `~/.local/bin/alfai-plugin` as the command. Check the key file exists in `~/.alfai/`. |
| A skill doesn't show | Check it's in `~/.hermes/profiles/$AGENT/skills/<name>/SKILL.md`, then start a new session. |
| Shops answer 401 or "unknown key" | Your public key isn't registered with Aildo yet. |
| Nothing arrives in Telegram | `hermes -p $AGENT gateway status`; send `/sethome` in your chat. |

## Updating

```bash
cd ~/magicagentbuilder && git pull
cd dist/$AGENT/hermes
cp SOUL.md ~/.hermes/profiles/$AGENT/SOUL.md
cp -r skills/* ~/.hermes/profiles/$AGENT/skills/
```

Start a new session. Your preferences in `~/.hermes/profiles/$AGENT/data/` are kept.
