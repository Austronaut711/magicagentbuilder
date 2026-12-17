# Voice prototype

A voice front that should feel like an assistant in your pocket or in your ears: quick, natural, always there. Not voice notes. Ticket H-04 in the hosted plan.

**How it works.** A fast model (Claude Haiku) holds the conversation in a voice style: answer first, short, one idea at a time. When you ask for something about your own world (your day, mail, shopping, bookings, memory), it says "On it" and hands the task to your OpenClaw assistant through the OpenClaw Gateway, then speaks the gist of the answer. You can keep talking while the assistant works.

- Streaming speech-to-text: Deepgram (Nova-3, multilingual by default, so German and English both work).
- Turn-taking: Silero voice detection plus Pipecat's smart-turn model, which listens for whether you sound finished. You can interrupt at any time.
- Streaming voice: Cartesia.
- Framework: [Pipecat](https://github.com/pipecat-ai/pipecat) 1.18.0, open source.
- It reads `memory.md` and `profile.md` from your assistant's workspace so it knows who you are, read-only. Changes go through the assistant.

**Status:** builds and wires up; not yet tested against a live OpenClaw Gateway or with real speech. That's the first test.

## Run it on your Mac

You need Python 3.11 or newer, your OpenClaw assistant running (`openclaw gateway status`), and three keys: Anthropic, [Deepgram](https://deepgram.com) and [Cartesia](https://cartesia.ai) (both have free starter credits).

```bash
cd ~/magicagentbuilder && git fetch && git checkout voice-prototype
cd voice
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
cp .env.example .env
open -e .env        # paste your keys and the OpenClaw token
.venv/bin/python bot.py
```

Open the link it prints (usually http://localhost:7860) in Chrome, allow the microphone, and talk. Earbuds work best.

**OpenClaw token:** the Gateway's shared token from your OpenClaw configuration (`gateway.auth.token`). If `openclaw config get gateway.auth.token` doesn't print it, look in the OpenClaw config file.

**Session:** `OPENCLAW_SESSION` picks which agent and session answers. `agent:assistant:main` is the assistant's main session; if the assistant doesn't answer, check the session name in OpenClaw.

## What to test

1. Small talk: does it answer within about a second, and stop when you talk over it?
2. "What's my day tomorrow?": does it say "On it", stay patient, then give the gist?
3. A proposal ("Find me 1 kg of espresso beans under 25 euros"): does it read the offer back with price and wait for your yes?
4. Background noise (TV on): does it ignore voices that aren't yours?
5. German and English mixed.

Note how long each answer takes and anything that felt off. Pipecat logs latency and token usage per turn in the terminal.

## Cost

Per minute you pay for speech-to-text, the model and the voice. Measure it in this test before setting voice prices.
