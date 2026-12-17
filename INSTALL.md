# Install guide

Pick an agent, pick your framework, and follow that framework's guide from top to bottom. Each guide starts from a computer with nothing installed and ends with you chatting with your agent, from your phone if you like.

## 1. Pick an agent

| Agent | Id | What it does | Needs the Aildo plugin |
| --- | --- | --- | --- |
| 🧭 Assistant | `assistant` | Your day, inbox, calendar, family, travel, car and mobility, bookings, what's on, shopping, deals, gifts, returns and home search | Yes |
| 🛒 Shopper | `shopper` | Shopping, deal hunting, gifts, returns and refunds at certified shops | Yes |
| 🏠 Home Finder | `home-finder` | Finding a flat or house to rent or buy | No |
| 🧳 Traveller | `traveller` | Trips and what to do there: journeys, stays, fare watches, restaurants and events at the destination | No |
| 🤝 Circle | `circle` | Picks from friends and creators you follow, used when you shop, give gifts or go out; group buys | Yes |

You'll use the id in the commands, for example `AGENT=assistant`.

## 2. Pick your framework

| Framework | Guide | Talk to it from | Time |
| --- | --- | --- | --- |
| OpenClaw | [docs/install/openclaw.md](docs/install/openclaw.md) | Terminal, web UI, Telegram, WhatsApp, Discord, Signal and more | 20–30 min |
| Hermes Agent | [docs/install/hermes.md](docs/install/hermes.md) | Terminal, Telegram, WhatsApp, Discord, Signal and more | 20–30 min |
| Claude | [docs/install/claude.md](docs/install/claude.md) | Claude Code in the terminal, or the Claude app | 10–15 min |

Not sure? OpenClaw and Hermes run in the background and message you on your phone, which suits check-ins like the daily brief or deal alerts. Claude Code is quickest to try.

## What every guide covers

1. Install the framework and choose a model.
2. Get this repository.
3. Set up the Aildo plugin and your agent key (Assistant, Shopper and Circle).
4. Create the agent and install its skills.
5. Connect a chat app (OpenClaw and Hermes).
6. First chat: the agent asks a few questions and saves your preferences.
7. Check-ins, troubleshooting, and updating.

## Before you start

- A computer that can stay on if you want check-ins while you're away (a small server or an always-on Mac or PC works).
- An account with a model provider, for example an Anthropic API key, or a subscription the framework supports.
- For the Aildo shopping skills: access to the Aildo repository (private during early access), and your public agent key registered with Aildo (we add it by hand for now).
