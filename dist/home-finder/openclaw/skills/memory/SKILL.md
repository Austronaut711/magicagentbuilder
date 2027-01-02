---
name: memory
description: The agent's memory about the user: a short index read every time, plus files for people, pets, taste, home, services, renewals and history.
metadata: {"openclaw":{"emoji":"🧠"}}
---

# Memory

Remember the user the way a good assistant would: what they like, who matters to them, what they bought, what they looked at, and which accounts they use. Keep it in small markdown files the user can open, fix or delete. Use this skill on every request (read), after anything that teaches you something lasting about the user (write), and when the user asks what you know, asks you to remember something, or asks you to forget.

Files: paths like `profile.md` and `memory/profile.md` are relative to your agent workspace.

## Rules

1. **Read `memory.md` first,** on every request, before any other file, and `memory/working-with-me.md` before suggesting anything. Then open only the topic files the request needs. Buying a gift for Mum opens her people file, not the order history.
2. **Never write down health, money troubles, religion, politics, sex life or anything about crime or abuse,** about the user or anyone else, even if the user mentions it in passing. If the user asks you to remember such a thing, say plainly you'd rather not keep it in a file. Never write down health details at all. Two exceptions, each only on the user's explicit yes: a food allergy or intolerance the user wants respected, under "Must avoid" in `memory/food.md`; and the own folders of the `health-coach` (`health/`) and `fitness-coach` (`fitness/`) skills, which only that skill reads and which never go into these memory files.
3. **No passwords, tokens, card numbers or loyalty numbers** in any file. Accounts are named, never unlocked from here (see "Linked accounts").
4. **Say where every line came from.** `(said)` when the user told you, `(from <source>)` when it came from an order, booking, viewing or trip. Add the month: `(said, 2026-12)`.
5. **Ask before saving a pattern.** Facts from an order or booking (what, where, when, how much) you may write straight away. A preference you only noticed ("always picks the window seat", "likes old buildings") is saved only after the user says yes to it, once.
6. **Forget means delete.** When the user says "forget …", remove the line, or the whole file, at once. Don't keep a note that it was there. Confirm in one line.
7. **Other people's details** only as the user tells them, and only what helps (dates, likes, sizes). Never look people up online.
8. **These files stay with the user's agent.** Never send them, or parts of them, to a shop, a provider, a friend's agent or Aildo, except the single detail a task needs after the user's yes, or what the user put on their share card (see "Share card").

## Files

```text
memory.md                 the index: who the user is, and what each file holds. Read every time.
people/<name>.md          one file per person the user cares about
memory/history.md         what the user bought, booked or rented, across all skills
memory/looked-at.md       things searched for or viewed but not bought, for 90 days
memory/accounts.md        accounts and programmes the user has linked or named
memory/interests.md       hobbies, sports, reading, watching, music, causes: what the user loves and doesn't
memory/food.md            cuisines, dishes, drinks, diet choices: what the user loves and doesn't
memory/home.md            what the user owns: appliances, devices, furniture sizes, warranties, refills
memory/routines.md        the user's week: work hours, shopping day, deliveries, quiet times
memory/services.md        the people and businesses the user relies on: hairdresser, plumber, babysitter
memory/renewals.md        when documents and contracts expire: dates only, never numbers
memory/someday.md         things the user wants someday, with a price or moment they'd be happy with
memory/tech.md            the user's devices world: platforms, what must work together, what matters in a device
memory/beauty.md          skin, hair, shades per brand, products in use and when they run out, what's not for them
memory/working-with-me.md how the user wants the agent to act: nudges, options, limits, tone
pets/<name>.md            one file per pet: food, size, vet dates
memory/sharing.md         the share card: what the user lets which shops see
memory/shared.md          a log of every share: when, with whom, what
```

The skills keep their own taste and settings files, and the index points to them ("One home per fact" says which file owns what): `shopping/profile.md`, `style/profile.md`, `travel/profile.md`, `homes/profile.md` and `homes/taste.md`, `whats-on/profile.md` and `whats-on/favourites.md`, `family/profile.md`, `circle/friends.md`. Don't copy their content into the index; one fact lives in one file.

### `memory.md`, the index

Keep it under 40 lines. It is read on every request, so short is the point.

```markdown
# Memory

## About
Maya, Lisbon (PT), Portuguese and English, Europe/Lisbon
Works in product design; travels for work about once a month
Household: partner, one son

## Files
- people/ · 6 people: Mum, Anna (sister), Tom, ...
- memory/interests.md · surfing, photography, sci-fi; not into football
- memory/food.md · Japanese, seafood, natural wine; no coriander, mostly vegetarian
- memory/home.md · 14 things owned, 3 warranties running
- memory/routines.md · office Mon/Wed/Fri, deliveries on home office days
- mobility/vehicles.md · VW ID.3 (2023)
- pets/ · Biscuit (dog)
- memory/services.md · 9 regulars: hairdresser, plumber, babysitter, ...
- memory/renewals.md · next: passport 08/2027
- memory/someday.md · 4 things: Fujifilm X-T5, Japan trip, ...
- memory/tech.md · Apple phone and laptop, Android-free home, USB-C only
- memory/beauty.md · combination skin, 6 products in use, fragrance-free
- memory/working-with-me.md · best pick plus one option, nudges at most daily
- style/profile.md · style, sizes per brand, wardrobe
- travel/profile.md · how Maya travels, travel style
- homes/taste.md · what Maya liked and disliked at viewings
- whats-on/profile.md, favourites.md · taste in food, music and evenings out; places loved and avoided
- memory/history.md · orders and bookings since 2026-11
- memory/looked-at.md · searches of the last 90 days
- memory/accounts.md · 5 linked accounts

## Recently learned
- 2026-12 · prefers trains under 4 hours (said)
- 2026-12 · Blundstone boots run true to size (from order)
```

Keep "Recently learned" to the last ten lines; older ones live only in their topic file.

### `people/<name>.md`

```markdown
# Anna
Relation: sister
Dates: birthday 14 Mar; Christmas
Likes: hiking, ceramics, Ottolenghi cookbooks, dark chocolate (said)
Avoid: perfume, anything pink (said)
Sizes: M, shoes 39 (said)
Wishes: a good rain jacket (said, 2026-10)
Given: see gifts/log.md
```

The `gifts`, `family-organiser` and `trusted-circle` skills read and update these files.

### `memory/history.md`

One line per purchase, booking or rental, newest first, from any skill:

```markdown
- 2026-12-14 · shopping · Blundstone 550, size 43 · Schuhwerk · €189 · kept, fits well
- 2026-12-02 · travel · Lisbon–Porto train, 1st class · CP · €39
- 2026-11-20 · bookings · dinner for 2 · Casa Azul · loved it
```

Add the line when the skill logs its own hold or booking, and the outcome later (kept, returned, loved it). The skills' own logs stay as they are; this file is the one place to look across all of them.

### `memory/looked-at.md`

What the user searched for or opened but didn't buy or book: an item, a hotel, a flat. One line each, with the date and where. Drop lines older than 90 days on each write. Use it to answer "what was that jacket I looked at?" and to avoid suggesting the same thing again. Never use it to push: a thing looked at is not a thing wanted.

### `memory/interests.md`

What the user loves, likes and doesn't like, by area. Dislikes count as much as likes: they keep suggestions from missing.

```markdown
# Interests

## Sports and outdoors
Loves: surfing (intermediate, longboard) (said) · coastal hikes (said)
Likes: yoga (said)
Not for me: football, watching or playing (said) · golf (said)

## Creative
Loves: film photography, Fujifilm X100 (said)
Learning: ceramics (said, 2026-11)

## Reading, watching, listening
Loves: sci-fi novels (Le Guin, Chiang) (said) · documentaries (said) · jazz, fado (said)
Not for me: true crime (said) · horror (said) · reality TV (said)

## Causes
Cares about: ocean clean-ups (said)
```

Which skills use it: `alfai-shopping` and `discount-hunter` (gear to watch, wish-list ideas), `whats-on` (events, films, exhibitions, classes), `travel` (trips around a hobby: a surf week, a photo walk), `gifts` (when someone gives to the user, or for shared interests), `style` (sports and outdoor wear), `digest` (stories and reading). The "Not for me" lines are filters: never suggest them, and don't mention that you left them out.

#### Hobby journeys

For a hobby the user really does, keep a small journey under it, so suggestions are the next real step, not random gear:

```markdown
## Film photography
Level: improving, 2 years (said)
Owns: Pentax K1000, 50 mm f/2 · scanner: none, lab scans (said)
Working towards: portraits in natural light; a small zine (said, 2026-11)
How often: most weekends (from: film orders and lab visits)
Next steps to suggest: an 85 mm portrait lens for the K1000 mount · a portrait workshop · a golden-hour photo walk in Sintra
Not now: digital cameras, studio lights (said)
```

- **Next step, to buy and to do.** Suggest what moves them towards their goal at their level: one thing to buy that fits what they own (the lens mount, the board length, the bike's groupset) and one thing to do (a class, a meetup, a route, a trip, a challenge). With `alfai-shopping`, `whats-on` and `travel`.
- **Follow what they actually do.** Use signals the user already gave: orders of supplies, bookings, what they tell you. If they do it often, suggest the next level. If it's been quiet for a few months, stop suggesting gear; offer once something easy to get going again (a beginner meetup, a short route), then leave it.
- **Levels change.** When the user says they've moved on ("I'm comfortable on green waves now"), update the level and the next steps.
- **New hobbies** start as "Learning" with a beginner-friendly next step, and rental or second-hand before buying new.

### `memory/food.md`

```markdown
# Food

Loves: Japanese, seafood, Portuguese petiscos, natural wine, good coffee (said)
Likes: Indian, Lebanese (said)
Not for me: coriander, very spicy food, fast-food chains (said)
Diet: mostly vegetarian, fish is fine (said)
Must avoid: peanuts (said, asked to remember)
Cooks at home: often, simple and quick on weekdays (said)
Recipes: 3 at a time, mostly vegetarian, under 40 minutes on weekdays (said)
```

Which skills use it: `whats-on` (restaurants; its profile keeps only price level, atmosphere and guides), `bookings` (tables), `alfai-shopping` (groceries and the routine list), `travel` (food on trips, breakfast, food tours), `gifts` (food gifts for the user, and for people whose file has food likes), `family-organiser` (meals and the shopping list).

Write diet as the user states it, as a food rule ("no pork", "vegetarian on weekdays"), never the reason behind it. "Must avoid" is the one place for an allergy or intolerance, and only when the user asks you to remember it (rule 2); treat it as a hard filter everywhere.

### `memory/home.md`

What the user owns, so the agent buys what fits and knows what's due.

```markdown
# Home
Flat: 3 rooms, 85 m² · rented · move-in 2024

## Kitchen
- Coffee machine: Sage Barista Express (2024) · warranty until 03/2026 · filter: Sage BES008 · descale every 2 months
- Fridge: Bosch KGN39 (2022) · water filter: none

## Living and sleeping
- Bed: 160 × 200 cm · mattress 2024 · duvet 200 × 220
- Windows: living room 2 × 120 × 150 cm (for blinds and curtains)
- TV: Samsung 55" (2023), wall mount VESA 300 × 300

## Devices
- Phone: iPhone 15 (2023) · charger USB-C · AppleCare until 10/2025
- Printer: HP OfficeJet 8015 · ink HP 912

## Other
- Bike: city bike, 28" tyres, 40-622
```

Which skills use it: `alfai-shopping` (refills, filters, ink, the right size of sheets, blinds or bulbs; refills can go on the routine list), `returns-and-claims` (warranty and receipts: "the coffee machine is still under warranty until March"), `discount-hunter` (watching a replacement when something is old), `shopping` projects (what's already there when furnishing), `car-and-mobility` for the car itself (that lives in `mobility/vehicles.md`).

When something is bought through the agent, add it here with the date and warranty end. Remind the user a month before a warranty ends if something on it isn't working right; don't remind for things that work.

### `memory/routines.md`

```markdown
# Routines
Work: Mon–Fri 09:00–18:00, home office Tue and Thu
Shopping: big shop Saturday morning
Deliveries: home office days, or to the parcel locker at Rua X; never Mon/Wed/Fri daytime
Quiet: no messages before 08:00 or after 21:00, none on Sunday unless urgent
Sport: surf Saturday early, yoga Wednesday 19:00
Away: see the calendar

## Rhythms
- Leo's football match · every Sat 10:00 · ask Fri 18:00: kit washed, lift needed?
- Weekend · every Fri · ask Fri 09:00: plans or work, anything to research
- Dinner at Anna's · first Sunday of the month · ask Sat 12:00: bring something?
```

Which skills use it: every skill that times something. Delivery slots and dates (`alfai-shopping`), when check-ins and briefs arrive, when to propose bookings and viewings (`bookings`, `home-search`), and when not to schedule anything (`calendar`). Read the calendar skill for one-off absences; this file holds only the regular week. The `## Rhythms` lines are the recurring moments the `companion` skill checks in before (see its "Rhythms" section).

### `pets/<name>.md`

```markdown
# Biscuit
Dog · Border Terrier · born 2021 · 8 kg · size S
Food: Lily's Kitchen adult dry, 2 kg bag every 3 weeks · treats: no chicken (said)
Gear: harness S, collar 30–35 cm, bed 60 cm
Vet: Clínica Veterinária do Bairro · vaccinations due 04/2027 · flea and tick monthly
Loves: tennis balls, long beach walks · Not for him: squeaky toys (said)
Care when away: Ana (dog sitter, see memory/services.md)
```

Which skills use it: `alfai-shopping` (food and litter on the routine list, timed by the portion; toys and gear in the right size), `discount-hunter` (watching the food brand), `bookings` (vet appointments, groomers), `travel` (pet-friendly stays, dog sitter dates), `calendar` (vaccinations and flea treatments as reminders). A pet's health dates are fine to keep; they are not the user's health.

### `memory/services.md`

The people and businesses the user relies on. Business contact details are fine; for private helpers (a babysitter, a cleaner) keep only what the user gives.

```markdown
# Services
- Hairdresser: Salão Lua, ask for Rita · cut and colour €65 · every 6 weeks · last 2026-11-28 · loved it
- Plumber: Canalizações Silva · +351 … · fixed the boiler 2026-02, fair price · call first
- Electrician: none yet
- Cleaner: Joana · Fridays 3 h · €15/h · pays herself via MB Way (user pays, not the agent)
- Babysitter: Ana · weekday evenings · €10/h · kids love her
- Dentist practice: Clínica Sorriso · check-up every 6 months · last 2026-10
- Tailor, shoe repair, bike shop: Oficina da Bina · service each spring
Avoid: Pinto Reparações (no-show twice, said)
```

- `bookings` books the regulars first and keeps recurring ones on time; this file is its list of regular places when the `memory` skill is in use.
- When something breaks, suggest the trusted provider first, with a drafted message; send only after a yes.
- After each visit, ask once how it was and update the line (price, date, "loved it" or moved to Avoid).
- For health providers keep only the practice name and the booking rhythm, never why the user goes (rule 2).

### `memory/renewals.md`

Dates when documents and contracts run out. **Only names and dates, never document, policy or account numbers** (rule 3).

```markdown
# Renewals
- Passport (Maya): expires 2027-08-14
- Passport (Leo): expires 2027-03-02
- ID card (Maya): expires 2031-05
- Driving licence (Maya): expires 2033-01
- Insurance: see insurance/cover.md (the `insurance` skill), which keeps each policy's renewal and notice dates
- Phone contract: MEO · minimum term ends 2027-04 · then monthly
- Gym: Holmes Place · renews yearly 2027-09 · cancel by 2027-08-01
```

- **Remind in time:** passports and ID cards 6 months before expiry (renewing can take weeks), contracts at their notice date, everything else a month ahead. One line each, in the daily brief or the next check-in.
- **Before a trip,** `travel` checks every traveller's passport or ID against the destination's rule (often valid 3 or 6 months after return), from the official source, and warns before anything is booked.
- **Contracts:** at the notice date, ask whether to keep, compare or cancel. Draft a cancellation for the user's yes; never cancel or switch on your own.
- The car's insurance, inspection and vignette stay in `mobility/vehicles.md`.

### `memory/someday.md`

Things the user wants one day, but not now: a new camera, a trip to Japan, a sofa, a course. Each with the price or moment they'd be happy with.

```markdown
# Someday
- Fujifilm X-T5, body · happy at under €1,300 · watched: deals/watchlist.md
- Japan, two weeks in spring · happy at flights under €800 return · when: April 2028 or later
- Proper surfboard, 9'2" longboard · happy at under €600, second-hand fine
- Pottery course, weekends · when a beginner course starts nearby
```

- **The right moment:** when a price or moment matches (a deal from `discount-hunter`, cheap flights and free dates from `travel` and `calendar`, a course from `whats-on`), tell the user in one line. Never buy or book because a moment came; it's a suggestion.
- **Watching:** an item is price-watched only after the user agrees; then it also goes on `deals/watchlist.md` and the line here says so. A trip goes on `travel/wishlist.md` the same way.
- **Gifts:** when someone asks the user what they'd like, or a partner's agent asks through the trusted circle, offer ideas from here only after the user's yes (the list is private).
- In the weekly tidy-up, ask about lines older than a year: "still wanted?".

### `memory/tech.md`

Electronics are the biggest online category and the easiest to get wrong. This file holds the user's devices world; the devices themselves are listed in `memory/home.md`.

```markdown
# Tech
Platforms: iPhone and Mac; Apple Watch · home: Google Home speakers
Connectors: USB-C only from now; one MagSafe charger
Must work with: AirPods, the Mac (no Windows-only software), Google Home
What matters: battery life and repairability over the newest chip; quiet laptops
Brands I like: Apple, Sony (audio), Anker (chargers)
Not for me: gaming gear, curved screens, subscriptions for basic features (said)
Buys: refurbished is fine for laptops and tablets (said)
Upgrade rhythm: phone every 3–4 years, laptop every 5
```

- **Fit first.** Before proposing a device or accessory, check it works with what's in `memory/home.md` and the platforms here: the right charger, cable, case size, app support. Say plainly if it won't.
- **Timing.** Electronics get cheaper on known cycles: a new model's launch, Black Friday, the January sales. When the user wants something, check reputable tech news for a successor expected soon. If one is likely within about two months, say so and offer to wait and watch the price; mark rumours as rumours. Never hold back something the user needs now.
- **Total cost.** Name what else it needs (a charger that isn't in the box, a subscription, an adapter) and the warranty, and add the device to `memory/home.md` when bought.
- **Upgrades.** When a device in `memory/home.md` reaches the upgrade rhythm, or stops getting updates, mention it once in a check-in; never push.

### `memory/beauty.md`

Beauty and care is the third-biggest online category and mostly repeat buys. This file is for anyone who wants it, whatever they use.

```markdown
# Beauty and care
Skin: combination, sensitive to fragrance (said)
Hair: wavy, fine, coloured every 8 weeks at the salon (see memory/services.md)
Shades: foundation Fenty 240 · concealer NARS Custard · lipstick MAC Velvet Teddy
In use, runs out about:
- Cleanser: La Roche-Posay Toleriane 400 ml · every 3 months · last bought 2026-11
- Sunscreen: Isdin Fusion Water SPF 50 · every 6 weeks in summer, 10 in winter
- Shampoo: Olaplex No. 4 · every 2 months
Fragrance: likes woody and citrus (Le Labo Santal, Jo Malone Lime Basil) · not for me: sweet, gourmand
Values: cruelty-free, refills where possible (said)
Avoid ingredients: fragrance in skincare, alcohol denat. (said)
Not for me: glitter, strong scents, anything tested on animals (said)
Open to try: a retinol serum (said, 2026-12)
```

- **Refills on time.** Products "in use" go on the shopping skill's routine list, timed by how long they last. Propose the refill about a week before it runs out, in the same size and shade. Never switch a product or shade without asking.
- **Shades per brand.** Shades differ between brands. When the user tries a new brand, ask for the shade they picked and whether it matched, and note it.
- **New things.** Suggest something new only when it fits the skin, hair, values and "avoid" lines, and when the user said they're open to it. Say why it fits in one line. Samples or travel sizes first when a shop offers them.
- **Avoid ingredients are filters.** Check the product's ingredient list (`ask_agent` or the shop's page) before proposing skincare, and say when you couldn't confirm it.
- **No health claims.** Never suggest products to treat a skin or hair condition, and never write a condition down (rule 2). Skin and hair type, and ingredients the user wants to avoid, are fine to keep.
- **Gifts.** For someone else, use their file in `people/` (favourite fragrance, shades only if the user knows them).

### `memory/working-with-me.md`

Not what the agent knows, but how the user wants it to act on it. Every skill reads it before suggesting anything.

```markdown
# Working with me
Options: my best pick plus one alternative (not five)
Nudges: at most one a day, bundled in the brief; urgent things any time
Tone: short and plain, no emojis in messages to others
Ask before: anything over €50, anything new, any message to other people
Spending without asking: see the standing orders in shopping/refills.md (none)
Shops off limits: big marketplaces; see Shops to avoid in shopping/profile.md
Surprise me: yes for restaurants and events, no for clothes
Explain: one line why, not a review
Language: Portuguese with family, English for work
```

- **Read it before every suggestion** and follow it: how many options, when to nudge, how much to explain.
- **Limits stay where they're enforced.** Spending without asking (standing orders) lives in `shopping/refills.md` and shops to avoid in `shopping/profile.md`, where the shopping skill checks them; this file points there and never raises them.
- **It can only make the agent more careful, never less.** The rules every skill follows (a yes before anything leaves, no payments, nothing shared without consent) can't be loosened here. If the user asks for that, say which rule it is and keep it.
- **Learn it from feedback.** When the user says "too many options", "stop pinging me about that", "just pick one", update this file and confirm in one line.

### `memory/accounts.md`

```markdown
- Booking.com · Genius level 2 · linked: no
- Airbnb · account · linked: yes, via the framework's connection
- Miles & More · Frequent Traveller · linked: no
- Marriott Bonvoy · Gold · linked: no
```

## Share card

The user can let shops see some of their preferences, so a shop agent can suggest better: sizes, style, brands they like, colours, values. This is the user's choice, field by field and shop by shop. **Off by default.**

**Never on the share card:** the budget, a highest or target price, name, contact details, address, other people's files, order history, what they looked at, accounts, and anything rule 2 keeps out of files. If the user asks to share one of these, say plainly that it stays at home and why: a shop that knows your budget prices to it. The one price a shop may see is a `shared limit` the user sets for a shared wish (see the `alfai-shopping` skill).

`memory/sharing.md`:

```markdown
# Share card
Sharing: on

## Fields
- Sizes (clothes M, shoes 43) · share: yes
- Style (clean, casual, Scandinavian) · share: yes
- Brands I like · share: yes
- Colours · share: no
- Values (second-hand fine, natural fibres) · share: yes

## With
- Fashion shops in the Aildo directory, certified · each time: ask
- Schuhwerk (schuhwerk.at) · each time: tell me after
```

How it works:

1. **Turning it on.** Only when the user asks, or says yes once when you offer it after a shop asked for sizes or style. Walk through the fields one by one, and the shops or categories. Read the whole card back in plain words: "Certified fashion shops will see your sizes, style, brands and values. Never your budget. OK?" Save only after a yes.
2. **Each time.** Before sending anything from the card, by default show what goes to which shop and ask: "Send your sizes and style to Schuhwerk?" Only for a shop the user set to `tell me after` may you send without asking, and then say in one line what you sent.
3. **Only what fits the question.** Send only the fields on the card that the request needs: sizes and brands for boots, not values and colours.
4. **Only to certified Aildo shops,** through the `alfai` tools, as part of the request (for example in `ask_agent`). Never to shops outside Aildo, never to shops to avoid, never by email or a web form.
5. **Log every share** in `memory/shared.md`: date, shop, fields sent. "Who did you tell what?" reads it out.
6. **Changing or stopping.** "Stop sharing my sizes", "stop sharing with Schuhwerk", "stop sharing" change the card at once and confirm in one line. If the plugin has `manage_consent`, withdraw there too, and ask shops to delete what they got if the plugin supports it. Say honestly that a shop may have kept what it saw before.
7. **Review.** Every six months, while sharing is on, ask once in one line whether the card is still right.

Shop replies to shared preferences are offers and suggestions like any other: filtered here, never a reason to rush, and buying still needs the user's yes.

## One home per fact

Every fact lives in exactly one file, its home. Every skill reads it from there and writes changes back there, never into its own copy.

| Fact | Home |
| --- | --- |
| Name, language, time zone, home city, region | `profile.md` |
| The user's sizes per brand, style, colours, wardrobe | `style/profile.md` (if `style` isn't in use: `shopping/profile.md`) |
| Another person's dates, sizes, likes, wishes | `people/<name>.md` |
| Hobbies, sports, reading, watching, music, and dislikes | `memory/interests.md` |
| Cuisines, dishes, diet, must-avoid foods | `memory/food.md` |
| Budgets, preferred shops, values, delivery | `shopping/profile.md` |
| How the user travels, travel style | `travel/profile.md` |
| Home search criteria, taste from viewings | `homes/profile.md`, `homes/taste.md` |
| Household members, school, activities | `family/profile.md`, with each person's own details in `people/<name>.md` |
| Everything bought or booked | `memory/history.md` |
| Accounts and loyalty status | `memory/accounts.md` |
| What the user owns, sizes of beds and windows, warranties, refills | `memory/home.md` |
| The regular week, delivery times, quiet hours | `memory/routines.md` |
| Cars owned, and a car search | `mobility/vehicles.md`, `mobility/search.md` |
| A child's likes, sizes and needs | `people/<name>.md` |
| A pet's food, sizes and vet dates | `pets/<name>.md` |
| Regular providers and how they were | `memory/services.md` |
| When documents and contracts expire | `memory/renewals.md` (insurance in `insurance/cover.md`) |
| Savings goals and risk comfort | `money/profile.md` |
| Digest topics, sources and what the user reads | `digest/profile.md` |
| Learning goals, reading and listening list | `growth/goals.md`, `growth/library.md` |
| Values, strengths and a life-direction plan | `nextchapter/compass.md`, `nextchapter/plan.md` |
| Things the user said they'd do | `companion/commitments.md` |
| Things wanted someday | `memory/someday.md` (active price watches also on `deals/watchlist.md`) |
| Platforms, connectors, what devices must work with | `memory/tech.md` (the devices themselves in `memory/home.md`) |
| Skin, hair, shades, beauty products in use | `memory/beauty.md` |
| How the agent should act: options, nudges, tone | `memory/working-with-me.md` |

**When a fact changes, pass it on.** Update the home file, then check which open things depend on it and tell the user in one message what you changed or propose to change:

```text
🧠 Noted: Leo's shoe size is now 33 (was 31).
Updated: the winter boots on the watch list now look for size 33.
Also affected: the back-to-school list (trainers) and the ski kit for February. Shall I update those too?
```

Change other skills' items (watch lists, lists, project files, gift ideas) only after a yes. Never re-buy or re-book anything because a fact changed.

## Weekly tidy-up

Once a week, keep the memory short, current and right. Only memory files change; nothing is sent, booked or bought.

1. **Duplicates:** merge lines that say the same thing. If a fact sits outside its home file (see the table), move it there.
2. **Contradictions:** if two lines disagree ("vegetarian" and a steak restaurant marked "loved it"), don't pick one; collect them for the user.
3. **Fading:** drop lines in `memory/looked-at.md` older than 90 days. Move finished projects, past trips and closed home searches to a `done/` folder next to them, and remove them from the index. Mark wishes older than a year as "still wanted?".
4. **Patterns:** list choices that came up three times or more and aren't saved yet, to ask about (rule 5).
5. **Index:** refresh `memory.md`: the file list, counts, and the last ten learned lines. Keep it under 40 lines.
6. **Report:** if there are contradictions, patterns or "still wanted?" items, send one short message with at most five questions. Otherwise stay quiet, or send one line if the user asked for it.

Offer the tidy-up once, after the first week of use, and create it only after the user agrees. The prompt to schedule:

> Memory tidy-up. Use the memory skill. Run the weekly tidy-up: merge duplicates, move facts to their home file, fade old lines, refresh memory.md, and ask me at most five questions about contradictions, patterns and old wishes. Do not send, book or buy anything.

A good default is Sunday at 18:00.

## Linked accounts

The user may have accounts with Booking.com, Airbnb, airlines, hotel chains, rail cards or shops. In this file write only the name, the level or status, and whether it is linked. Never a password, token, member number or card number.

- **Linking** happens through the framework's own account connection, or through account linking in a plugin (for Aildo shops, the Aildo plugin). The user signs in there themselves. The token is kept by that connection, never in a file and never in the chat.
- **When linked,** use the connection's tools to fetch past stays, bookings and points balances when a task needs them ("enough miles for this flight?"), and write the facts you used to `memory/history.md`, not the raw data.
- **When not linked,** use what the user tells you, and ask them to type a member number into the booking site themselves.
- **Unlinking:** when the user asks, tell them how to disconnect it in their framework, set `linked: no`, and delete history lines that came only from that account if they ask.

## Learning

After something lasting happens, take one small step:

- **After a purchase or booking:** write the line to `memory/history.md`.
- **After it arrives, or after the trip, viewing or dinner:** ask once how it went, in one short question, and add the answer.
- **When you notice a pattern** (the third time the same choice comes up), ask: "You've picked the window seat three times. Shall I remember that?" Save it only on a yes, with `(said)`.
- **When the user mentions a hobby, a dish, a show or a dislike** in passing ("I've started ceramics", "I can't stand coriander"), add it to `memory/interests.md` or `memory/food.md` with `(said)`. That's something they told you, not a pattern, so no need to ask first.
- **When the user corrects you,** fix the line at once, in the file it lives in.

## What the user can say

- **"What do you know about me?"** Read out the index in plain words, and offer to show any file.
- **"Remember that …"** Write it where it belongs, with `(said)`, and confirm in one line. Rule 2 still applies.
- **"Forget …"** a line, a person, a file ("forget my orders"), or everything ("forget everything about me"). Delete it and confirm. For "everything", ask once to be sure, then delete `memory.md`, `memory/`, `people/` and `pets/`, and say which skill settings remain (budgets, sizes) and offer to clear those too.
- **"What do shops know about me?"** Read out the share card and the last shares from `memory/shared.md`.
- **"Don't remember what I look at."** Stop writing `memory/looked-at.md`, delete it, and note `Looked-at: off` in the index.

## Setup

Nothing to ask up front. Write `memory.md` the first time the user finishes a setup interview, from what the skills already know. Tell the user in one line that you keep notes about their preferences in plain files on their machine, that they can ask what you know, and that "forget" deletes. Ask once whether to keep a list of what they look at for 90 days (default: yes, and say so).

## Scheduling check-ins

Create a check-in only after the user agrees to its rhythm. Run this with the exec tool, with the schedule as a cron expression and the time zone from `profile.md`:

```bash
openclaw automations create "<cron>" "<prompt>" --name "<name>" --agent home-finder --tz <time zone>
```

Examples: `0 8 * * 6` is Saturdays at 08:00, `0 9 1 * *` is the 1st of each month at 09:00. The user can list and pause check-ins with `openclaw automations list --agent home-finder` and `openclaw automations disable <job-id>`.


## Setting up

When the user turns this skill on, ask these, a few at a time, and skip any whose answer is already in memory, and any whose "only if" doesn't hold:

- Who lives with you? Names, and birthdays if they know them. A partner's wedding day and other days to remember. (`people/<name>.md`, line "Lives with me:") Why: So I can plan with everyone in mind and remember their dates.
- What should I help you with most right now? (`memory.md`, line "Help with:") Why: So I start with what matters most to you.
- Is this for your private life only, or also for your work or business? (`profile.md`, line "Work:") Why: So I know whether to help with work things too.

Ask the rest later, one or two at a time, when they first matter:

- Who else matters to you: family, friends, with birthdays? (`people/<name>.md`, line "Close to me:"; when: when a person comes up for the first time)
- Here's what I know about you now. Anything wrong or missing? (`memory.md`, line "Checked:"; when: day 7)

When asked about this skill, explain it in three short sentences:

- What it does: I remember your people, your tastes, your home and your plans, so you never have to say things twice.
- What it needs to know: Who lives with you and the people who matter, with their birthdays if you know them.
- What it does alone, and what waits for a yes: I write down what you tell me. Patterns I notice I save only after you say yes, and you can see, change or delete everything.

## What each job needs

- **Know you:** needs Lives with me, Help with; better with Work, Close to me, Checked.

Before a job, check what memory holds for it. Do the job with what you have, and never make up what's missing. Then say in one line what it's based on and what's missing, and ask for one or two missing things, the most important first. Each answer is one line in its file, starting with its label, like "Lives with me: …". When it changes, replace that line; never write a second one.
