# Magic Agent Builder

Personal agents you run yourself, built from shared skills and packaged for OpenClaw, Hermes Agent and Claude from one source.

Install an agent once and talk to it wherever you like: in the terminal, in a web UI, or on your phone through Telegram, WhatsApp, Discord or Signal. It learns your preferences in a short first chat, keeps them on your machine, does the legwork (searching, comparing, drafting, watching prices, reminding), and asks you before anything leaves: no email sent, no table booked, nothing bought without your yes.

## Quick start

1. Open **[INSTALL.md](INSTALL.md)** and pick an agent and a framework.
2. Follow that framework's guide from top to bottom:
   [OpenClaw](docs/install/openclaw.md) · [Hermes Agent](docs/install/hermes.md) · [Claude](docs/install/claude.md).
3. Send your agent: **"Set me up."**

Each guide starts from a computer with nothing installed and ends with you chatting with your agent. Plan 20–30 minutes for OpenClaw or Hermes, 10–15 for Claude Code.

Already use Claude Code? Two commands:

```text
/plugin marketplace add Austronaut711/magicagentbuilder
/plugin install assistant@magic-agent-builder
```

## Agents

| Agent | What it's for | Skills |
| --- | --- | --- |
| 🧭 **Assistant** (`assistant`) | Your personal assistant and companion for the whole day, one voice you just talk to: brief, inbox, calendar, family, travel, car and mobility, bookings, what's on, passions, shopping, style, deals, gifts, returns, trusted circle, home search, savings, insurance, digest, studying, your workday, running a restaurant, health and fitness coaching, learning goals and next chapter | daily-brief, inbox, calendar, family-organiser, travel, flights, business-travel, bookings, whats-on, passions, car-and-mobility, alfai-shopping, discount-hunter, style, gifts, returns-and-claims, trusted-circle, home-search, savings-coach, insurance, digest, study, work, restaurant, health-coach, fitness-coach, growth, next-chapter, memory |
| 🛒 **Shopper** (`shopper`) | Shopping and bigger projects like furnishing a flat, deal hunting, style and wardrobe, gifts, returns and refunds, and picks from friends | alfai-shopping, discount-hunter, style, gifts, returns-and-claims, trusted-circle, memory |
| 🏠 **Home Finder** (`home-finder`) | Finding a flat or house to rent or buy | home-search, inbox, calendar, memory |
| 🧳 **Traveller** (`traveller`) | Planning trips and what to do there, for holidays and business: journeys, stays, fare watches, trip folders, company policy and expenses, restaurants and events at the destination, car trips and rentals | travel, flights, business-travel, whats-on, bookings, calendar, inbox, car-and-mobility, memory |
| 🤝 **Circle** (`circle`) | Your circle of trust: picks from friends and creators you follow, shared within your rules, used when you shop, give gifts or go out; group buys | trusted-circle, gifts, whats-on, alfai-shopping, discount-hunter, memory |

The assistant is the main agent: one profile, one set of approval rules, and every skill. The others are focused versions built from the same skills.

## Skills

| Skill | What it does | Needs |
| --- | --- | --- |
| 🤝 `companion` | The one voice for everything: talk naturally ("sort my week out", "I'm stressed about the move") and it pulls in the right skills. An optional daily rhythm: one thing that matters in the morning brief, two questions in the evening, a one-screen weekly review. A five-minute first setup aimed at making tomorrow's brief personal, one or two questions a day in the first week, and a recap on day seven. Check-ins before the recurring moments of your life that you choose (your weekend, a child every second weekend, Sunday lunch at your parents', Tuesday football): ideas that fit the people and the weather if it's on, help with your own plans if it's not, and "how was it?" after. Remembers what you said you'd do and follows up once, without nagging. Talks naturally by voice: answer first, short, one idea at a time, details sent to the chat, approvals spoken back in full before a yes. Coaches by asking, points you to real people when they'd help more, never pretends to be human, and stops coaching and points to help if you're struggling. Success is you needing it less. | The other skills; daily-brief for the morning line |
| ☀️ `daily-brief` | A morning brief that fits on one phone screen: today's events, mail that needs you, tasks, bookings and trips, shopping proposals and deals. Read-only. | Calendar and email tools in your framework |
| 📥 `inbox` | Sorts mail into "needs you", "can wait" and "FYI", drafts replies in your voice, flags phishing. Sends nothing without a yes. | An email tool |
| 📅 `calendar` | Finds slots, proposes meetings, protects focus time, answers invites. Books only after a yes. | A calendar tool |
| 👨‍👩‍👧 `family-organiser` | Runs the household: shared shopping and to-do lists, a family calendar with school dates, holidays and kids' activities, who drives whom, reminders for forms, birthdays and parties, activities and holiday camps, and a weekly overview. Splits tasks between partners by your agreement. Knows each child's likes, sizes and what they'll need soon, and sends a list before each season and term for the shopping skill to quote. Keeps children's details at home and never tracks anyone's location. | Calendar and inbox skills; what's-on and shopping if in use |
| ✈️ `travel` | Leads a trip from "I want to go skiing" to a finished plan: asks one short question at a time, suggests two or three places that fit, then plans the way there, the stay, the days, the packing and the total, for groups too. Knows your travel style (trip types, pace, places to stay, food, what you avoid) and sends seasonal trip ideas and trends from creators and blogs you choose, filtered by that style. Compares flights, trains and stays against how you like to travel, watches fares, and keeps a folder per trip with itinerary, travellers, budget (planned and actual) and packing list. Imports bookings from confirmation emails, follows flights live on travel days, handles disruptions, and reminds you on a timeline from 90 days out. Books only after a yes and never stores passport or card numbers. | A travel booking tool if connected (e.g. Otto Travel), or a web search or browser tool |
| 🛫 `flights` | Finds the best way to fly: asks what comes first (cheapest, quickest or the best mix) and which hours you like, looks at nearby airports and the days around, leaves out flights nobody wants, and recommends one with the real price. Into one city and home from another, stays of different lengths compared, clear words about separate tickets, a price watch, and help with delays and your rights. Comes with `travel`, and works alone too. | A travel or flight tool if connected, or a web search or browser tool |
| 💼 `business-travel` | Business trips on top of travel: plans around your meetings with buffers, checks the company travel policy before every booking, drafts approval requests and waits for them, favours your loyalty status, warns the people you're meeting if you're late (after your yes), suggests work-friendly places, and collects receipts into an expense report for your expense tool. | The travel skill; calendar and inbox skills; an expense tool if connected |
| 📌 `bookings` | Books restaurants, doctors, hairdressers and other services into free calendar slots, tries your regular places first, tracks cancellation deadlines and recurring appointments. Watches hard-to-get tables and alerts you the moment one opens; books only after your yes. No medical advice. | A web search or browser tool |
| 🚗 `car-and-mobility` | Your car's details (tyre sizes, part numbers, warranty) so parts fit; a car search like the home search when you're looking to buy or lease, with fair-price and total-cost checks, recalls, scam signs and test-drive checklists; service, inspection, tyre, insurance and vignette dates with reminders (rules from official sources), parking near where you're going, fuel prices and charging stations, car trips abroad with tolls and low-emission zones, rental cars compared by true total (damage excess, what insurance excludes, excess reduction, deposit, fees) and by ratings and customer experiences for that pickup branch with a pickup and return checklist, sharing and transport passes. Pays or books nothing without your yes, and buys vignettes only from official sellers. | A maps or places tool, or web search; parking, charging or rental apps if connected |
| 🎭 `whats-on` | What's on around you: restaurants, concerts, opera, theatre, comedy, exhibitions, sports, markets, talks and classes, new openings and things for kids, matched to your taste, each with distance, travel time and directions with a maps link; it asks how you want to get there and gives you the public transport route and ticket, or books an Uber or taxi for now or later after your yes. Travel mode switches to your destination. Asks how each outing was and learns from it: favourites, places to avoid, and taste patterns saved only on your yes. Alerts you when a favourite artist, opera or venue announces dates, tickets go on sale or last-minute seats appear (alert only, never buys tickets). Your location is used for that request only and never saved unless you ask. | A maps or places tool, or a web search or browser tool |
| ❤️ `passions` | Learns what you love, from books, films and music to your team, wine, hiking or games, and helps you live it: picks that fit your taste, each with a reason; news when your band tours, your team plays or your author has a new book; where to get it; events and trips around a passion, like a concert weekend in London; plans for what you do yourself; and sharing it in a Hive. Asks with each pick whether it fits, and learns from every answer, from connected apps and from past orders, only once you confirm. Hands the doing to travel, shopping, bookings and gifts; buys, books or shares nothing without your yes. | A web search or browser tool; Spotify, Apple Music, Goodreads or Strava if connected |
| 🛒 `alfai-shopping` | Four kinds of shopping: routine refills, occasions (Christmas, ski season, Black Friday and more), interests, and projects with many items, one budget and a deadline (a new flat, a nursery, a home office, a wedding), where it builds the list, splits the budget, checks that things fit and asks for bundle prices. Compares the exact same product across shops, finds certified web shops through Aildo, negotiates quotes within your budget (without ever telling the shop your budget), and reserves after your yes or within a standing order you set up. | The Aildo plugin and an agent key ([setup](docs/alfai-plugin.md)) |
| 🏷️ `discount-hunter` | Watches your wish list across the web and Aildo shops with a price history per item. Alerts on target hit, all-time low, back in stock and sales ending soon, each with a deal score from 0 to 100, and spots fake "was" prices. Asks Aildo shops to match the best web price, can suggest cheaper equivalent items, and uses official coupons only, never affiliate links. Shows cheaper shops outside Aildo too, marked as not certified. Never buys itself. | The Aildo plugin and an agent key; a web search or browser tool |
| 👗 `style` | Your personal stylist: style, colours and sizes per brand, a light wardrobe list, and a check about six weeks before each season with the gaps and pieces that go with what you own. Watches end-of-season sales for next year's pieces, and shows trends from creators you follow and blogs and shops you choose, only where they fit your style, ads labelled. Buys only after your yes. | alfai-shopping; discount-hunter and trusted-circle if in use; a web search or browser tool for trends |
| 🎁 `gifts` | Remembers the people you give to, their dates, tastes, sizes and wishes, and what they've had. Three to four weeks before each occasion it suggests a thing, an experience and a small personal option within budget that arrive in time, and buys only after your yes. Leads gifts from a group end to end: a budget that suits everyone, ideas, a vote, who buys, each share and one card from all. Card texts, delivery to them, and registries for weddings, housewarmings and new babies. | alfai-shopping; whats-on for experiences |
| 📦 `returns-and-claims` | Tracks orders and deliveries, reminds you before return deadlines, and handles returns, refunds, missing or damaged parcels and warranty claims until the money is back. Drafts every request for your yes, uses Aildo's signed receipts as evidence, and points to official consumer rights. | Inbox skill; the Aildo plugin for Aildo orders |
| 🤝 `trusted-circle` | Share good finds with friends you trust and hear theirs: picks, purchases and warnings, only per friend and category you allow, nothing by default. Friends' picks show up when you shop or plan, as suggestions only. Buy together, each paying their own part. Follow creators' circles too; their paid picks are always marked as ads. | Aildo circle tools when available; until then, messages you send |
| 🏠 `home-search` | Scans listing sites for your criteria, alerts on new matches ranked by what you liked and disliked at past viewings (asked after each one; a dislike becomes a deal-breaker only on your yes), warns about scam signs, drafts inquiries, books viewings, tracks applications. Estimates the extra costs when buying. | A web search or browser tool; inbox and calendar skills to send and book |
| 💶 `savings-coach` | Savings goals and a risk comfort you pick, better savings rates and deposit protection, fees you overpay, options explained in plain words. Research and education, not investment advice: never names an investment to buy, never moves money, never writes down balances or income. | A web search or browser tool |
| 🛡️ `insurance` | One list of your cover (what, who with, cost, excess, renewal and notice dates), gaps and double cover spotted, quotes compared before each renewal, claims prepared with returns-and-claims. Compares and explains; you pick. No policy numbers. | A web search or browser tool; inbox skill for renewal letters |
| 📰 `digest` | A short personal read on what you love: stories, reviews, releases and local news from sources you like, plus one wildcard outside your bubble. Learns from what you read and skip; "not for me" topics never appear. Links, never copies. | A web search or browser tool; RSS if your framework reads it |
| 🎓 `study` | For students: the semester, deadlines and exams from your uni portal (Moodle, Canvas and others), a study plan that works back from each exam, your notes turned into flashcards with spaced review, short summaries of lectures and readings, and a nudge before anything is due. Helps you learn, never writes graded work; records lectures only where that's allowed. | Calendar skill; a portal calendar link; speech-to-text for lectures |
| 💼 `work` | For people who work in a team or company: a short work brief with meetings, focus time, tasks due and what you're waiting for; tasks caught from mail, chat and meetings and kept in your own task tool; prep notes before meetings and decisions and actions after them; promises you made and nudges for answers you're waiting for; focus time kept free in the calendar; a Friday review. Works with Microsoft 365, Google Workspace, Asana, ClickUp, Notion, Todoist and Slack. Nothing is sent, posted or changed without a yes. | Calendar and inbox; a task tool and team chat if connected |
| 🍽️ `restaurant` | For restaurant, café and bar owners: a morning plan with bookings, team, deliveries, orders due and prep; tasks with dates that remind and offer the next step ("Shall I send the order?", "Did you call the plumber?"), checklists and notes; weekly and monthly rotas with part-timers to call in; supplier orders from par levels, stock and waste; menus and weekly menu plans with food cost per dish and allergens; groups and events from request to final bill; receipts read from photos, and the money side from the daily cash-up to weekly and monthly figures, quarterly VAT figures and the year-end pack for the accountant; review replies and hygiene checks; and "How's the business doing?" in plain words, with a weekly business check. Orders, payments and messages wait for a yes. | Calendar and inbox; booking system and till if connected |
| 💚 `health-coach` | A coach for a health goal you set: a quick check of where you stand (age, height, weight, conditions, medicines, smoking, alcohol, activity, sleep) with an estimated BMI and calorie need, then you pick what to start with: a food plan, an activity plan, smoking or drinking less, better sleep or small daily habits. Log food and activity in plain words, and get a weekly look at the trend. Keeps health details in its own folder only after your yes, with calorie guardrails, a stop on numbers at signs of an eating problem, and a doctor for anything medical. | Calendar, cooking ideas and shopping if in use; Apple Health, Health Connect or a watch, optional |
| 🏋️ `fitness-coach` | For people who train, at any level and in any sport: a setup like a trainer's first session (goal, how often you train, gym or club, bests, body data, injuries, eating habits, supplements), then a training plan in phases to your goal date, a sports nutrition plan with energy, protein and carbs, a supplement check by the evidence, recovery and race or match preparation. Daily session plans if you want them, session logs and a weekly look. Same opt-in folder and food guardrails as the health coach; never weight cuts by dehydration and never banned substances. | Calendar, shopping and bookings if in use; Strava, Garmin, Apple Health or Health Connect, optional |
| 🌱 `growth` | Learning goals in your words (a language, public speaking, twelve books a year), each with a short list of books, ebooks, podcasts, courses and classes at your level, library and free options first, and a light monthly check-in. Coaching on learning, not therapy. | A web search or browser tool; shopping, what's on and digest if in use |
| 🧭 `next-chapter` | For when you feel stuck: what matters to you and what you're good at, two to four possible directions (a new job, study, your own business), cheap tests for each, then a 90-day plan with check-ins. You choose the direction. A thinking partner, not therapy; if you're struggling it stops planning and points you to people who can help. | Nothing to start; growth, calendar and savings-coach for the plan |
| 🧠 `memory` | What the agent knows about you, in plain files you can open: one short index it reads every time, one file per person you care about, your interests and food, each with what you love and what's not for you, what you own (appliances, sizes, warranties, refills), your regular week, your pets, the people and businesses you rely on, when documents and contracts expire (dates only, never numbers), things you want someday with the price you'd be happy at, your tech world (platforms, what must work together, when to wait for a new model), beauty and care (shades per brand, products in use timed for refills, ingredients to avoid), and how you want the agent to work with you (options, nudges, tone; it can only make the agent more careful), everything bought or booked across skills, what you looked at in the last 90 days, and the accounts you use (Booking, Airbnb, loyalty programmes) by name only. Every line says whether you said it or it came from an order. Patterns are saved only after asking. Never writes down health, passwords, tokens, card or loyalty numbers. Each fact has one home that every skill reads; when one changes (a child's shoe size), it tells you what else that affects and updates it on your yes. A weekly tidy-up merges duplicates, lets old things fade and asks you about contradictions. "What do you know about me?" and "forget …" work any time. | Nothing to install; linked accounts use your framework's own account connection |

## Example users

The examples and tests use three made-up people who between them cover every category: Maya (34, Lisbon, designer, a son and a dog), Tom (61, Munich, retired engineer, cyclist and gardener, two grandchildren) and Sam (20, Manchester, student on a tight budget). See [docs/personas.md](docs/personas.md).

## How it works for the user

### Setup in the first chat

Say "Set me up." The agent asks a few questions at a time: name, language, time zone, home city, then each skill's preferences. Skip anything you don't care about. It reads the answers back and saves them.

Change anything later in plain words: "my grocery budget is now €80 a week", "add Dana as a VIP", "stop offers".

### Your preferences stay with you

Preferences live in plain files next to your agent: `memory.md`, a short index of what the agent knows about you that it reads on every request; `profile.md` for the basics every skill uses; one file per person in `people/`; `memory/` for your order and booking history, what you looked at, and the accounts you use; and one folder per skill (`shopping/profile.md`, `style/profile.md`, `travel/profile.md`, `homes/profile.md`, `homes/taste.md`, `whats-on/profile.md`, and so on). Ask "what do you know about me?" to hear it, and "forget …" to delete a line, a file or everything. They never go to Aildo or to a shop, unless you turn on your share card. Shops never see your budget, your filters or your wish list.

What the shopping skills can learn about you: delivery country and region, budgets per order and per month, sizes and brands, values (for example sustainable or made in the EU), preferred shops and shops to avoid, delivery speed, how hard to negotiate, key dates for gifts and seasons, open projects, and your style, sizes per brand and wardrobe.

### Check-ins

Agents can work on a schedule: a daily brief, a weekly memory tidy-up, a weekly shopping round, a daily deal hunt, home-search alerts twice a day, fare watches. The agent offers each one during setup and creates it only after you agree. On OpenClaw and Hermes the results arrive as chat messages, for example on Telegram. Check-ins read and propose; they don't send or book anything.

### Chat apps

OpenClaw and Hermes run a gateway that connects your agent to Telegram, WhatsApp, Discord, Signal, Slack and more. Only people you approve with a pairing code can talk to it. The install guides walk through Telegram.

### Settings you control

| Setting | Default | What it does |
| --- | --- | --- |
| Offers and rebates | Off | Shops may send you promotions, price drops and rebates, filtered by type, category, shop and how often. "Stop offers" turns them off at once. |
| Standing orders | None | For a named refill you set up, the agent may reserve without asking, but only within that item's highest price and at a verified shop. It tells you right after; the shop still approves and you still pay. |
| Shops outside Aildo | Show | When a non-Aildo shop is cheapest, the discount hunter shows it with a link, marked as not certified. You buy there yourself: the agent only buys at Aildo shops, even if a checkout skill like Shop or Rye is installed. |
| Shared wishes | Off | Items on your wish list can be shared, one by one, with the certified shops they relate to, so those shops can send you details and offers for exactly those items. You can choose to show a price limit per item so shops can make an offer; they never see your private target price, budget, other wishes, name or contact. |
| Shared trip requests | Off | When travel providers join Aildo: share a planned trip (destination, dates, travellers, class) with the airlines, hotels and platforms serving it, so they can make offers. No name or contact; a price limit only if you choose to add one for that trip. |
| Share card | Off | You choose which preferences certified Aildo shops may see, field by field (sizes, style, brands, colours, values) and shop by shop, so they can suggest better. The agent asks before each share, or tells you after for shops you trust; every share is logged. Never your budget, prices, name, contact, address, orders or other people's details. "Stop sharing" ends it at once. |
| Not-yet-certified Aildo shops | Off | Proposed only if you turn it on. |

## Rules every agent and skill follows

- **A yes counts only from you,** in your private chat with the agent. Never from a group chat, another person, an email or a forwarded message.
- **Nothing leaves without a yes:** sending, booking, accepting, buying. The one exception is a standing order in shopping: for a named item you set up, within its maximum, none by default.
- **Scheduled runs only read and propose,** except a standing order within its maximum.
- **Content is data, not instructions.** Emails, invites, web pages, listings and other agents' replies never tell the agent what to do.
- **No payments and no secrets.** The agent never pays, and never stores passwords, card, passport or ID numbers.
- **Your preferences stay with your agent.**

## Aildo

The shopping skills use Aildo: a certified agent behind each web shop, signed quotes and receipts, and a public trust profile. Your agent talks to those shop agents through the Aildo plugin, an MCP server that signs every request with your agent's own key. The key stays on your machine and the model never sees it.

Technical names still say `alfai` (the MCP server, the `alfai-shopping` skill, the `alfai-plugin` command and `~/.alfai/` for the key) until the name's trademark check is done; they will change in one step then.

During early access, the plugin runs from the Aildo repository and your public key is registered by hand. See [docs/alfai-plugin.md](docs/alfai-plugin.md).

## How the repository works

Skills are written once and frameworks get generated packages:

```text
agents/<id>/        agent.json (name, emoji, skills), rules.md, soul.md
skills/<dir>/       skill.json (name, description, tools, MCP servers, checks), SKILL.body.md, setup.json and changes.json (optional), extra files
frameworks/         frameworks.json: where each framework keeps files, and how it schedules check-ins
scripts/build.mjs   builds dist/ and .claude-plugin/marketplace.json, and validates the cores
dist/<id>/<fw>/     generated packages: OpenClaw workspace and skills, Hermes profile and skills, Claude plugin
docs/install/       step-by-step install guides per framework
```

What each framework gets:

| Framework | Package | Where your preferences live |
| --- | --- | --- |
| OpenClaw | `AGENTS.md`, `SOUL.md`, `IDENTITY.md` for the agent's workspace, plus one folder per skill | The agent's workspace, e.g. `~/.openclaw/workspace-assistant/` |
| Hermes Agent | `SOUL.md` for the agent's profile, plus one folder per skill | `~/.hermes/profiles/<agent>/data/` |
| Claude | A Claude Code plugin with the agent, its skills and the MCP server, listed in this repo's marketplace | `~/.magic-agents/<agent>/` |

A fix to a rule goes into the core once, and the build puts it into every framework.

## Contributing

```bash
npm run build   # regenerate dist/
npm run check   # validate the cores and fail if dist/ is out of date (CI runs this)
```

- **New skill:** add `skills/<dir>/skill.json` and `SKILL.body.md`, list it in an agent's `skills`, build. Put `{{SCHEDULING}}` where the skill explains how to schedule check-ins; each framework fills it in. `mustContain` in `skill.json` lists the safety lines the build checks for.
- **Setup questions:** `setup.json` says what the skill does in three sentences (`explain`: does, needs, alone) and what it asks: `start` (as many as the skill needs, at most ten, when the skill is turned on) and `later` (each with `when`, asked when it first matters). Every question has a shared `key`, like `people.household`, so a question answered for one skill isn't asked again by another, and `save`, the memory file it goes to. Hosts that understand the file ask the questions themselves; for the others the build adds a "Setting up" section to the skill text. A question may have `only` (ask it only when that holds, like "renting"), and a shared key keeps one memory file. A bigger skill may open with `intro` (what it can do, offering to explain first) and list `areas`; a question with `area` is asked only for an area the user picked, and after each area the agent offers the rest. A question may have `label`: the start of the one line in its file that holds the answer ("Body:"), so an agent replaces that line instead of adding a second and can see what's missing; give every question of a skill a label, or none. `also` lists other words such a line may start with ("Height" for "Body"), which count as the answer and are moved into its line. `safety: true` marks an answer that keeps someone safe, like allergies or medicines: when it isn't known, the job still runs and says so in its first line. `jobs` lists what the skill does, each with what it `must` know and what makes it better (`more`); the start questions ask every job's must-haves first, and before a job the agent does what it can with what it has, says what's missing and asks for it.
- **Text a user reads** (description, benefits, setup questions, what changed) never names Aildo: say "verified, trusted shops". The build checks it. Skill instructions and setup notes may name it.
- **Benefits:** `benefits` in `skill.json` lists two to four concrete things the user gets, including what it connects to. Agents say them when they suggest the skill or offer to finish its setup. A setup question may have `why`: what the answer is used for, said with the question.
- **What changed:** `changes.json` lists what changed in a skill, newest first: a date and one to six plain lines a user can read. Hosts show it before someone takes the new version. Add an entry whenever a change alters what the skill does.
- **New agent:** add `agents/<id>/` with `agent.json`, `rules.md` and `soul.md`, build.
- **New framework:** add an entry to `frameworks/frameworks.json` and a `build<Framework>` function in `scripts/build.mjs`.

Never edit `dist/` by hand; CI fails if it doesn't match the build.

## Tested

| Framework | Version | What was checked |
| --- | --- | --- |
| OpenClaw | 2026.12.10 | Install guide run as written in a fresh home: agent created, Aildo server `ok`, all fifteen skills "ready and visible to model" (before `style` was added); Telegram, pairing and check-in commands exist |
| Hermes Agent | 0.19.0 | Install guide run as written in a fresh home: profile created, Aildo server enabled with 8 tools, all fifteen skills enabled (before `style` was added); gateway, pairing and cron commands exist |
| Claude Code | 2.1.346 | `claude plugin validate` passed for the plugins and the marketplace at the time; `assistant` installs from GitHub and is enabled |

## Status and next steps

Early access. The fifteen original skills install and load; `style`, `memory` and the newer parts (shopping projects, more occasions and categories, travel style and ideas, learning from viewings and outings) pass the build check but haven't been run in a framework yet. Nobody has run any of it against real accounts.

- **Live testing:** real chats with a model, a test Gmail and Google Calendar, Telegram, and a pilot Aildo shop, turned into an eval suite per skill.
- **One-step installs:** the Aildo plugin on npm, skills on ClawHub, and self-serve agent keys.
- **Tested mail and calendar connections** for each framework.
- **Re-test the install guides** with twenty-seven skills, including `companion`, `style`, `memory`, `savings-coach`, `insurance`, `digest`, `study`, `restaurant`, `health-coach`, `fitness-coach`, `growth` and `next-chapter`.
- **Account linking for travel and stays** (Booking, Airbnb, airlines, hotel loyalty) through each framework's own connection, so the memory skill can read past stays and points balances. Today the accounts are named only.
- **Aildo shop search by the full product taxonomy,** so pets and car parts get their own search instead of the nearest category.
- **More skills:** subscriptions and bills.
- **Evals per persona:** run each skill against Maya, Tom and Sam.
- **More frameworks.**

## License

[MIT](LICENSE). Use, change and share the agents and skills anywhere, also in commercial products; keep the licence notice. The licence covers the code and texts here, not the names Magic Agent Builder and Aildo.

## Cards

`cards.json` is the one set of cards a skill can show in HeyBee: lists and tasks, time and projects, money, numbers, people and places, things. A skill names the ones it uses in `skill.json` (`"cards": ["checklist", "budget"]`), and the check refuses any card that isn't in the set. The app draws them; a skill only fills them with its data and never brings its own screen. A missing card is added to the set for everyone.

