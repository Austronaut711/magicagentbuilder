# Shopping templates

Three kinds of shopping. Each has its own check-in rhythm, which the user sets. The agent proposes and compares; the user approves every purchase.

## Routine

Groceries, household goods, drugstore refills, pet food.

- Trigger: a fixed rhythm.
- Default check-in: weekly, Saturday at 08:00.
- Check-in prompt:

  > Routine shopping check-in. Use the alfai-shopping skill. Read shopping/profile.md and shopping/log.md. Find what is due on the routine list, get quotes from certified shops, and send me one short proposal. Do not reserve anything.

## Occasions

Christmas, birthdays, Mother's and Father's Day, back to school, ski season, summer holidays.

- Trigger: a date in the profile, a few weeks ahead.
- Default check-in: weekly, Monday at 09:00. It acts only on dates 3 to 4 weeks away, and once per date.
- Check-in prompt:

  > Occasions check-in. Use the alfai-shopping skill. Read shopping/profile.md and shopping/log.md. For each occasion 3 to 4 weeks away that has no proposal in the log yet, suggest two or three gift ideas within its budget with quotes from certified shops. Send one short message. Do not reserve anything. If nothing is due, stay quiet.

## Interests

Fashion and shoes, beauty and care, electronics, home and furniture, kids, sports, hobbies.

- Trigger: the user's short profile (sizes, brands, budget) and wish list.
- Default check-in: monthly, on the 1st at 09:00.
- Check-in prompt:

  > Interests check-in. Use the alfai-shopping skill. Read shopping/profile.md and shopping/log.md. For each item on the wish list, check certified shops for a quote at or below its target price. Send one short message with what you found. Do not reserve anything. If nothing fits, say so in one line.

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

## Auto-buy
On: no
Up to: <amount> per order
Monthly cap: <amount>
For: routine list only
Shops: certified AlfAI shops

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

`shopping/log.md` has one line per proposal or hold:

```markdown
- 2026-12-12 · routine · Nordlicht Kaffee · Espresso Roast 1 kg · €23.66 · proposed
- 2026-12-12 · routine · Nordlicht Kaffee · Espresso Roast 1 kg · €23.66 · held · tx_123
```
