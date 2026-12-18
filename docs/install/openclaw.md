# Install on OpenClaw

From nothing to chatting with your agent on Telegram. Tested with OpenClaw 2026.12.10 on Linux; macOS works the same way.

Run the commands in a terminal, one block at a time. Lines starting with `#` are comments.

## 1. Install OpenClaw

OpenClaw needs Node 24.16 or newer. The installer sets it up and starts onboarding, where you choose a model and sign in to its provider:

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

If you already have Node 24:

```bash
npm install -g openclaw@latest --allow-scripts=openclaw
openclaw onboard --install-daemon
```

Check it:

```bash
openclaw --version
```

## 2. Get Magic Agent Builder

```bash
git clone https://github.com/Austronaut711/magicagentbuilder ~/magicagentbuilder
```

Choose your agent (`assistant`, `shopper`, `home-finder`, `traveller` or `circle`):

```bash
AGENT=assistant
```

Keep this terminal open: the next steps use `$AGENT`. If you open a new terminal, set it again.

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

```bash
cd ~/magicagentbuilder/dist/$AGENT/openclaw
openclaw agents add $AGENT --workspace ~/.openclaw/workspace-$AGENT --non-interactive
cp workspace/*.md ~/.openclaw/workspace-$AGENT/
rm -f ~/.openclaw/workspace-$AGENT/BOOTSTRAP.md
openclaw agents set-identity --agent $AGENT --from-identity --workspace ~/.openclaw/workspace-$AGENT
```

## 5. Connect Aildo

Skip this step for `home-finder` and `traveller`.

```bash
openclaw mcp add alfai --command "$HOME/.local/bin/alfai-plugin" \
  --env ALFAI_AGENT_KEY_FILE="$HOME/.alfai/my-agent.jwk"
openclaw mcp doctor alfai --probe
```

You should see `alfai: ok`.

## 6. Install the skills

```bash
for s in skills/*; do openclaw skills install "./$s" --agent $AGENT; done
openclaw skills check --agent $AGENT
```

Under "Ready and visible to model" you should see every skill of your agent, for example `daily-brief`, `inbox`, `calendar`, `travel`, `bookings`, `alfai-shopping`, `discount-hunter` and `home-search` for the assistant.

Restart the gateway so it picks everything up:

```bash
openclaw gateway restart
```

## 7. Connect Telegram

You can use WhatsApp, Discord, Signal and others the same way; Telegram is the quickest.

1. In Telegram, open **@BotFather**, send `/newbot`, and copy the token it gives you.
2. Add the channel and route it to your agent:

   ```bash
   openclaw channels add --channel telegram --token <your-bot-token>
   openclaw agents bind --agent $AGENT --bind telegram:*
   openclaw gateway restart
   ```

3. Send your bot any message in Telegram. You'll get a pairing code. Approve it:

   ```bash
   openclaw pairing list telegram
   openclaw pairing approve telegram <CODE> --owner
   ```

   `--owner` makes you the owner, so you can set up and change check-ins just by telling your agent in the chat.

Only paired people can talk to your agent, and the agent counts a yes (to send, book or buy) only from you in your private chat.

For WhatsApp: `openclaw channels add --channel whatsapp`, then `openclaw channels login --channel whatsapp` and scan the QR code with your phone, then `openclaw agents bind --agent $AGENT --bind whatsapp:*`.

## 8. First chat

Send your agent: **"Set me up."**

It asks a few questions at a time (name, time zone, home city, and then each skill's preferences) and saves the answers in its workspace, in `profile.md` and one folder per skill. You can change anything later by telling it, for example "my budget for groceries is now €80 a week".

Try:

```text
What's my day?
Find 1 kg of espresso beans from a certified shop in Germany, budget €25.
Watch Sony WH-1000XM6 for me, target €279.
Find me a 3-room flat in Lisbon's Campo de Ourique under €1,600 a month.
Book a table for 4 on Friday at 19:30, Italian, near home.
```

## 9. Email and calendar (optional)

The inbox, calendar and daily-brief skills use whatever email and calendar tools your OpenClaw has. Add an MCP server for your provider (Gmail and Google Calendar, Outlook, or IMAP) with `openclaw mcp add`, then run `openclaw mcp doctor <name> --probe`. We haven't tested a specific mail or calendar server yet; without one, those skills say what's missing and work from what you paste in.

## 10. Check-ins

During setup the agent offers check-ins (daily brief, recipes, shopping, deal hunt, home search, fare watch) and creates them after you agree. They arrive in the chat where you set them up. Change them by telling your agent, for example "five recipes every Friday, and healthy breakfast and dinner ideas on Monday".

### Let the chat change check-ins

If the agent says it needs owner rights to change a check-in, your chat isn't set as the owner yet. This happens when you paired before `--owner` was in this guide. Fix it once:

```bash
openclaw config get channels.telegram.allowFrom   # shows your numeric Telegram id
openclaw config set commands.ownerAllowFrom '["telegram:<your id>"]'
openclaw gateway restart
```

If `commands.ownerAllowFrom` already lists another account of yours, keep it in the list. `openclaw doctor` also warns when no owner is set and prints the exact command. Only add your own id: the owner can change the agent's setup.

To see or pause check-ins from the terminal:

```bash
openclaw automations list --agent $AGENT
openclaw automations disable <job-id>
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `alfai` times out in `mcp doctor` | Use the full path `~/.local/bin/alfai-plugin` as the command, not `npx`. Check it starts with the test in [docs/alfai-plugin.md](../alfai-plugin.md#4-check-it). |
| A skill is missing from "Ready and visible" | `openclaw skills check --agent $AGENT` shows why. Shopping skills only load when the `alfai` server is configured. |
| Telegram messages go to another agent | `openclaw agents bind --agent $AGENT --bind telegram:*`, then `openclaw gateway restart`. |
| Shops answer 401 or "unknown key" | Your public key isn't registered with Aildo yet. |
| "Needs gateway owner rights" when changing a check-in | Set your chat as the owner once: see [Let the chat change check-ins](#let-the-chat-change-check-ins). |
| The agent doesn't know about a change | Start a new chat with `/new`. |

## Updating

```bash
cd ~/magicagentbuilder && git pull
cd dist/$AGENT/openclaw
cp workspace/AGENTS.md workspace/SOUL.md ~/.openclaw/workspace-$AGENT/
for s in skills/*; do openclaw skills install "./$s" --agent $AGENT --force; done
openclaw gateway restart
```

Your `profile.md` and skill folders in the workspace are kept.
