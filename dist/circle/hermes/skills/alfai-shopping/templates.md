# Shopping templates

Four kinds of shopping. Each has its own check-in rhythm, which the user sets. The agent proposes and compares; the user approves every purchase.

## Routine

Groceries, household goods, drugstore refills, pet food and litter, contact lenses, printer ink.

- Trigger: a fixed rhythm.
- Default check-in: weekly, Saturday at 08:00.
- Check-in prompt:

  > Routine shopping check-in. Use the alfai-shopping skill. Read shopping/profile.md and shopping/log.md. Find what is due on the routine list, get quotes from certified shops, and send me one short proposal. Do not reserve anything.

## Occasions

Christmas, birthdays, anniversaries, Valentine's Day, Mother's and Father's Day, Easter, back to school, ski season (gear, ski passes, servicing), summer holidays (travel kit, beach and camping gear), Black Friday and the January sales, and gifts for other people's moments: housewarmings, weddings, a new baby.

Gifts for a person use the `gifts` skill, which keeps a profile per person. Sale dates like Black Friday are for the user's own wish list: start watching the items a few weeks before, so the agent can tell a real deal from a fake one.

- Trigger: a date in the profile, a few weeks ahead.
- Default check-in: weekly, Monday at 09:00. It acts only on dates 3 to 4 weeks away, and once per date.
- Check-in prompt:

  > Occasions check-in. Use the alfai-shopping skill. Read shopping/profile.md and shopping/log.md. For each occasion 3 to 4 weeks away that has no proposal in the log yet, suggest two or three gift ideas within its budget with quotes from certified shops. Send one short message. Do not reserve anything. If nothing is due, stay quiet.

## Interests

Ordered by how much people buy online: electronics, fashion and shoes, beauty and care, home and furniture, then kids, sports and hobbies. Also pets, DIY and garden, toys and games, books and media, and car and bike parts.

Fashion works best with the `style` skill: sizes per brand, the user's style, a seasonal wardrobe check and trends.

- Trigger: the user's short profile (sizes, brands, budget) and wish list.
- Default check-in: monthly, on the 1st at 09:00.
- Check-in prompt:

  > Interests check-in. Use the alfai-shopping skill. Read shopping/profile.md and shopping/log.md. For each item on the wish list, check certified shops for a quote at or below its target price. Send one short message with what you found. Do not reserve anything. If nothing fits, say so in one line.

## Projects

Moving into a new flat, a new baby, a home office, a renovation, a wedding, starting a hobby (cycling, photography, skiing), a garden makeover, a student moving out.

- Trigger: the user starts a project. One file per project in `shopping/projects/`.
- Default check-in: weekly while the project is open, Wednesday at 18:00. It stops when the project is done.
- Check-in prompt:

  > Project check-in. Use the alfai-shopping skill. Read shopping/profile.md and every open file in shopping/projects/. For each project, propose the next batch of open items, musts first, with quotes from certified shops and the budget left. Warn if the deadline or budget is getting tight. Send one short message per project. Do not reserve anything.

Project file, `shopping/projects/<name>.md`:

```markdown
# New flat, Lisbon, Campo de Ourique
Budget: €6,000 total
Deadline: 2027-02-28 (move-in)
Fixed: living room 4.2 × 3.8 m, bedroom 3.5 × 3.0 m; own a bed frame and a desk
Style: light oak, white, warm textiles; no glass tables

## Living room
- Sofa, 3-seat, max 220 cm · must · €1,200 · open
- Rug, 200 × 300 · nice · €250 · proposed · Wohnwerk · €229
- Floor lamp · nice · €120 · held · Lichtraum · €109 · tx_456

## Kitchen
- Pots and pans set, induction · must · €200 · done · Kochhaus · €185

## Later
- Balcony chairs
```

## Profile layout

Write `shopping/profile.md` in this layout. Leave out sections the user does not use.

```markdown
# Shopping profile

Delivery: <city>, <country code>
Region: <EU or US>
Delivery speed: <fast, normal, happy to wait for a better deal>
Budget per order: <amount>
Budget per month: <amount>
Values: <sustainable, made in the EU, second-hand is fine, ...>
Negotiation: <none, gentle, firm>
Not-yet-certified shops: no

## Routine
Rhythm: weekly, Saturday 08:00
Budget: <amount> per week
List:
- <item>, <quantity>, <brand or "any">

## Occasions
Rhythm: weekly scan, act 3 to 4 weeks ahead
- <occasion>, <date>, for <who>, budget <amount>, ideas: <notes>
- Christmas, 12-24, family, budget <amount>
- Ski season, 12-01, me, budget <amount>
- Black Friday, the Friday after US Thanksgiving (late Nov), my wish list, start watching 4 weeks before

## Projects
Rhythm: weekly while open, Wednesday 18:00
Open: <project name> (shopping/projects/<name>.md)

## Interests
Rhythm: monthly
Sizes: <clothes>, <shoes>
Brands I like: <list>
Brands I avoid: <list>
Wish list:
- <item>, target price <amount>

## Preferred shops
- <shop name or domain>

## Shops to avoid
- <shop name or domain>

## Offers
Receive: no
Types: <promotions, rebates, price drops, back in stock, new products, personal offers>
Categories: <list or "same as my interests">
From: <all certified shops or "preferred shops only">
How often: <as they come, daily digest, weekly digest>
Share wishes with related shops: no
```

## Refill list layout

Write `shopping/refills.md` in this layout, one line per item:

```markdown
# Refills
- Espresso beans, Nordlicht Espresso Roast 1 kg · every 3 weeks · last 2026-12-12 · max €25 · offers first
- Dishwasher tabs, any brand, 60 pack · every 6 weeks · last 2026-11-28 · max €12 · buy alone at Nordlicht Haushalt
- Contact lenses, daily, -2.25, 90 pack · every 3 months · last 2026-10-05 · max €70 · offers first
```

`shopping/log.md` has one line per proposal or hold:

```markdown
- 2026-12-12 · routine · Nordlicht Kaffee · Espresso Roast 1 kg · €23.66 · proposed
- 2026-12-12 · routine · Nordlicht Kaffee · Espresso Roast 1 kg · €23.66 · held · tx_123 · receipts r_41, r_42
- 2026-12-16 · routine · Nordlicht Kaffee · delivered on time, picked for free returns · good
```
