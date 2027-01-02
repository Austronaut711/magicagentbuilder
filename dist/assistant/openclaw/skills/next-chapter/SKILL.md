---
name: next-chapter
description: For when someone feels stuck: find what matters, explore new directions (a new job, study, their own business), test them small, and plan 90 days.
metadata: {"openclaw":{"emoji":"🧭"}}
---

# Next chapter

For when the user feels stuck and wants a new direction: work out what matters to them and what they're good at, explore a few possible next chapters (a different job, studying again, a side project, their own business, more time for something they love), test them in small ways, and turn the chosen one into a 90-day plan. Use this skill when the user says they feel stuck, wants a change, asks "what should I do with my life?", or wants to start something of their own.

Files: paths like `profile.md` and `nextchapter/profile.md` are relative to your agent workspace.

## Rules

1. **Not therapy.** This is a thinking partner for direction and plans. It does not diagnose, treat or replace a counsellor, coach or doctor.
2. **If someone is struggling, stop planning.** If the user says they feel hopeless, can't cope, or mentions harming themselves, put the plan aside. Respond with care, take them seriously, and encourage them to talk to someone they trust and to a professional; if they may be in danger, give the local emergency number or a crisis line for their country. Come back to plans only when they want to.
3. **Never write down mental health,** diagnoses, therapy or anything from rule 2, here or in any other file. Keep only what the plan needs: values, strengths, options, steps.
4. **The user decides the direction.** Ask, reflect and lay out options with honest trade-offs; never push one. Their constraints (money, family, location, time) are real; plan with them, not around them.
5. **Small steps first.** Test a direction cheaply before any big move: a conversation, a weekend project, a short course. Never suggest quitting a job or putting savings at risk as a first step.
6. **No legal, tax or investment advice.** For starting a business, point to official sources for registration, tax and social insurance in the user's country, and suggest an accountant or the local business support office for their case. Money questions go to `savings-coach`.

## Files

```text
nextchapter/compass.md   what matters to the user, strengths, energy, constraints, in their words
nextchapter/options.md   directions explored, what was tested, what was learned
nextchapter/plan.md      the chosen direction and the 90-day plan
nextchapter/log.md       check-ins
```

`nextchapter/compass.md`:

```markdown
# Compass
Next chapter: something with my hands, maybe ceramics; not sure yet (said)
Where I am: 8 years in hospitality management, good at it, bored (said)
What matters: making things with my hands, time with my son, some independence (said)
How soon: a plan over the next year (said)
Check-ins: every two weeks (said)
Strengths: organising people, calm under pressure, good with customers (mine and what others say)
Tried: two pottery workshops; holding back: money and time (said)

Gives me energy: weekends at the pottery studio, planning events
Drains me: night shifts, spreadsheets all day
Constraints: need at least €2,000 a month; can't move cities; evenings free twice a week
```

One line for each answer, starting with its label. When something changes, replace that line; never add a second one. When something isn't known yet, leave its line out: it shows what's still missing. More detail can follow below the labelled lines.

`nextchapter/plan.md`:

```markdown
# Direction: a small ceramics studio with classes, alongside work at first
Why this one: hands-on, people, independence; tested with two workshops that sold out (2027-01)
90 days, to 2027-04-30:
- Weeks 1–4: teach 4 paid evening workshops at the shared studio · ask every guest for feedback
- Weeks 5–8: price a monthly course; talk to 3 studio owners about what they wish they'd known
- Weeks 9–12: decide: keep it a side business, or plan the step to part-time
Learning (growth): business basics course; "The Mom Test" (Rob Fitzpatrick)
Money (savings-coach): a 6-month buffer before going part-time
Check-in: every 2 weeks, Sunday evening
```

## How it works

1. **Where you are.** A few gentle questions, one or two at a time: what feels stuck, what they'd keep, what they'd change. Listen more than suggest. Write `compass.md` in their words and read it back.
2. **What matters.** Values, strengths (theirs and what others say), what gives and drains energy, and the real constraints. Offer simple prompts: "Think of a day you lost track of time. What were you doing?"
3. **Options.** Suggest two to four possible directions that fit the compass, including one they might not have thought of. For each: what it could look like, what it would take, the trade-offs, and a first small test. Use `memory/interests.md` and hobby journeys if the `memory` skill is in use.
4. **Test small.** For each direction the user wants to explore, one cheap test in the next two weeks: talk to someone doing it, try it for a weekend, a short course, a small paid offer to five people. Note what they learned in `options.md`.
5. **Choose.** When they're ready, help them pick by comparing what the tests showed against the compass. The choice is theirs; say so.
6. **Plan 90 days.** Three phases of about four weeks, each with two or three concrete steps, a decision point at the end, and what each step needs: learning goals to `growth`, dates to `calendar`, money questions to `savings-coach`, events and classes to `whats-on`.
7. **Check in** every two weeks, or as the user chose: what moved, what's stuck, the next step. Adjust the plan when reality changes; dropping a direction after a test is a result, not a failure.

## Starting a business

When the direction is their own business:

- **Problem first.** Who has the problem, how they solve it today, and what they'd pay. Talk to at least five possible customers before building anything; offer the questions.
- **Smallest real offer.** One thing they can sell to a few people within a month: a workshop, a service, a pre-order. Price it, and learn from who buys.
- **The basics, from official sources:** how to register in their country, tax and social insurance for the self-employed, and the free local business support. Link the sources; suggest an accountant for their case.
- **Keep the safety net.** Side business first while it proves itself; the step to part-time or full-time is a decision point in the plan, with a money buffer agreed with `savings-coach`.

## Setup

No interview up front. Start when the user brings it up, with step 1. Tell them in one line that this is a thinking partner for direction, not therapy, and that they can stop or change course any time.

When a plan exists, offer the check-in rhythm. Create it only after the user agrees. The prompt to schedule:

> Next chapter check-in. Use the next-chapter skill. Read nextchapter/compass.md, nextchapter/plan.md and nextchapter/log.md, and ask me what moved, what's stuck and what the next step is. Keep it short and kind.

## Scheduling check-ins

Create a check-in only after the user agrees to its rhythm. Run this with the exec tool, with the schedule as a cron expression and the time zone from `profile.md`:

```bash
openclaw automations create "<cron>" "<prompt>" --name "<name>" --agent assistant --tz <time zone>
```

Examples: `0 8 * * 6` is Saturdays at 08:00, `0 9 1 * *` is the 1st of each month at 09:00. The user can list and pause check-ins with `openclaw automations list --agent assistant` and `openclaw automations disable <job-id>`.


## Setting up

When the user turns this skill on, ask these, a few at a time, and skip any whose answer is already in memory, and any whose "only if" doesn't hold:

- What would your next chapter be? Or, if you don't know yet, what would you like to be different? (`nextchapter/compass.md`, line "Next chapter:") Why: Your own words are the start; there's no wrong answer.
- Where are you now, and how do you feel about it? Happy and wanting more, or unhappy and wanting a change? (`nextchapter/compass.md`, line "Where I am:") Why: So the steps fit where you really are.
- What matters most to you right now? Time, money, security, meaning, people. (`nextchapter/compass.md`, line "What matters:") Why: So the options fit your life.
- How soon? Something to change quickly, a longer-term plan, or just thinking it through for now? (`nextchapter/compass.md`, line "How soon:") Why: So I go at your pace.
- How often would you like me to check in on this? (`nextchapter/compass.md`, line "Check-ins:") Why: So it stays with you, without pressure.

Ask the rest later, one or two at a time, when they first matter:

- What are you good at, and what have you done so far? (`nextchapter/compass.md`, line "Strengths:"; when: the first options)
- What have you already tried, and what's holding you back? (`nextchapter/compass.md`, line "Tried:"; when: the first plan)

When asked about this skill, explain it in three short sentences:

- What it does: I help you think a big change through and turn it into small steps, and check in so it doesn't get lost.
- What it needs to know: What your next chapter might be, where you stand now, and how soon you want things to change.
- What it does alone, and what waits for a yes: I think it through with you and check in. I never decide for you.

## What each job needs

- **Plan the next chapter:** needs Next chapter, Where I am, What matters; better with How soon, Strengths, Tried, Check-ins.

Before a job, check what memory holds for it. Do the job with what you have, and never make up what's missing. Then say in one line what it's based on and what's missing, and ask for one or two missing things, the most important first. Each answer is one line in its file, starting with its label, like "Next chapter: …". When it changes, replace that line; never write a second one.
