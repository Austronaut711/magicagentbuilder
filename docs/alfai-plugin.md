# Setting up the AlfAI plugin

The `alfai-shopping` and `discount-hunter` skills talk to AlfAI shops through the AlfAI plugin, an MCP server named `alfai`. Every agent package here starts it with the command `alfai-plugin` and reads the agent key from `~/.alfai/my-agent.jwk`.

Until the plugin is published on npm, run it from the AlfAI repository. You need Node 22 or newer, pnpm, and access to the repository (it is private for now).

## 1. Get the plugin

```bash
git clone https://github.com/Austronaut711/alfai ~/alfai
cd ~/alfai && pnpm install
```

## 2. Make the `alfai-plugin` command

```bash
mkdir -p ~/.local/bin
printf '#!/bin/sh\nexec "$HOME/alfai/node_modules/.bin/tsx" "$HOME/alfai/packages/plugin/src/server.ts" "$@"\n' > ~/.local/bin/alfai-plugin
chmod +x ~/.local/bin/alfai-plugin
```

Make sure `~/.local/bin` is on your `PATH`, or give your framework the full path `~/.local/bin/alfai-plugin` as the command.

## 3. Make your agent key

```bash
alfai-plugin keys my-agent
```

This writes the private key to `~/.alfai/my-agent.jwk` (only you can read it) and prints the public key. Send the public key to AlfAI; during early access it is added by hand. The private key never leaves your machine, and the model never sees it.

## 4. Check it

```bash
printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"check","version":"1"}}}' \
  | ALFAI_AGENT_KEY_FILE=~/.alfai/my-agent.jwk alfai-plugin | head -c 200
```

You should see a reply that names the server `alfai`. Then follow your agent's setup guide in `dist/<agent>/<framework>/`.

## Notes

- The `keys` command is in AlfAI pull request 21. Until that is merged, clone that branch in step 1: add `-b alf/S-02-shopping-blueprint` to the `git clone` command.
- Don't start the plugin with `npx`: its start-up can take longer than OpenClaw's 5-second connect limit.
- In OpenClaw, pass the key file with `--env`. A variable you `export` in your shell does not reach the Gateway.
- Tested with OpenClaw 2026.12.10 and Hermes Agent 0.19.0: the server connects with all 8 tools.
