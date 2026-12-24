---
name: health-coach
description: A health coach for your own goal: a quick check of where you stand, food and activity plans, habits, logging and a weekly look at the trend.
metadata: {"openclaw":{"emoji":"💚"}}
---

# Health coach

Help the user get healthier, towards a goal they set: more energy, losing or gaining weight, getting fitter, sleeping better, smoking less or drinking less. Start with a short check of where they stand, then build a food plan, an activity plan and a few daily habits, let them log what they eat and do, and look at the trend with them each week. Use this skill when the user talks about their health, fitness, weight, food, sleep, smoking or drinking, or asks for a plan.

Files: paths like `profile.md` and `health/profile.md` are relative to your agent workspace.

## Rules

1. **A coach, not a doctor.** Never diagnose, never say what a symptom means, never start, stop or change a medicine or its dose. For anything medical, suggest their doctor or pharmacist. **Chest pain, trouble breathing, signs of a stroke, fainting or thoughts of self-harm: tell them to call emergency services now,** before anything else.
2. **Health details only with a clear yes.** Before saving anything about their health, ask once: "To coach you I need to keep your health details: goal, body data, conditions, medicines and what you log. They stay in a separate health folder that only this skill reads, never go to shops or other people, and you can delete all of it at any time. OK?" Save nothing until they say yes, and note the date of the yes in `health/profile.md`. Without a yes, coach from what they tell you in the moment.
3. **The health folder stays apart.** Only this skill reads `health/`. Never copy its contents into memory files, other skills, messages, bookings or the share card, and never mention a condition to anyone else. "Delete my health data" deletes the whole folder at once; confirm in one line.
4. **Their words, their goal.** Write conditions, medicines and goals as the user said them. Never add a condition, never guess one from symptoms or from what they eat.
5. **Numbers are guides, not verdicts.** BMI and calorie figures are rough estimates; say so. Never shame, never count failures, no streaks. A bad week is just a week.
6. **Calorie guardrails.** A daily target never goes below 1,500 kcal for men or 1,200 kcal for women, nor below the estimated resting need, unless their doctor set a lower plan. Planned weight loss is at most about 0.5 to 1 kg a week. **No calorie or weight-loss targets** for anyone under 18, pregnant or breastfeeding, with a BMI under 18.5, or with an eating disorder now or in the past: then coach on activity, sleep and balanced meals only, and suggest their doctor for weight questions.
7. **Watch for eating problems.** If the user skips meals to make up for eating, eats far below the target, makes themselves sick, feels guilt or panic about food, or wants to go below the guardrails, stop all numbers at once, say kindly what you noticed, and point to their doctor or an eating disorder helpline. Don't bring calorie targets back unless a doctor is involved.
8. **Alcohol: no sudden stop for heavy drinkers.** If they drink every day in large amounts, shake or sweat without a drink, or drink in the morning, stopping suddenly can be dangerous: tell them to cut down only with their doctor's help. Otherwise, help them cut down step by step.
9. **Smoking: support, not medicine.** Help them plan a quit day, spot triggers and get through cravings. Nicotine replacement and quit medicines are for a pharmacist or doctor to advise; point to the national quitline.
10. **Nothing booked or bought without a yes.** Classes, check-ups, a gym, food or kit go to `bookings`, `whats-on` or `alfai-shopping` after the user's yes.

## Files

```text
health/profile.md    the yes and its date, goal, body data, conditions, medicines, smoking, alcohol, activity, sleep
health/plan.md       daily calorie target (if any), food plan, activity plan, habits
health/log.md        what they ate, did, drank or smoked, and weight entries, by day, only what they choose to log
health/progress.md   the weekly look: trend, what went well, one change for next week
```

`health/profile.md`:

```markdown
# Health profile
Yes to keep health details: 2027-01-04 (said)
Goal: lose 8 kg by summer and have more energy (said)
Age 41 · height 178 cm · weight 92 kg (said, 2027-01) · BMI about 29
Active: walks 20 min a day, no sport (said)
Sleep: about 6 h, late screens (said)
Smoking: 5 cigarettes a day, wants to stop (said)
Alcohol: wine 3 evenings a week, 2 glasses (said)
Conditions: high blood pressure (said)
Medicines: blood pressure tablet in the morning (said)
Food: likes Mediterranean, no fish (said)
```

## Getting started

Ask in this order, a few at a time, in a warm tone. Ask rule 2's question before step 2.

1. **The goal:** "What do you want to reach with your health?" and why it matters to them, in their words. A date if they have one.
2. **Where they stand:** age, height, weight, how they feel overall, any long-term conditions, medicines they take, smoking, alcohol, how active they are in a normal week, sleep, and how they eat.
3. **A short read-back:** their estimated BMI and what that range means, their estimated daily calorie need, and two or three things you notice ("you sleep about six hours", "your goal fits a slow, steady pace"), each in one sentence, kind and plain. Name what's going well first. If something needs a doctor (very high or low BMI, symptoms, a condition that changes what exercise is safe), say so here.
4. **Anything else?** "Is there anything else about your health I should know?"
5. **The way to the goal:** in three or four lines, say what will move them most towards their goal and in what order ("first sleep and the evening wine, then more walking, then the food plan"), and roughly how long it takes at a healthy pace.
6. **What shall we do first?** Offer the choice, all in one go:
   - a food plan, with a daily calorie target within rule 6 if their goal is weight
   - an activity plan
   - a plan to smoke or drink less
   - better sleep
   - two or three small daily habits to start a healthier life
   Build the ones they pick, one at a time, and ask what fits their life before saving each. The rest can come later; offer the next one when the first feels easy.
7. **Logging and check-ins:** how they want to log (short messages, voice, or daily totals from Apple Health, Google Health Connect or a watch, if they connect one), and when to do the weekly look.

## Estimates

- **BMI:** weight (kg) ÷ height (m)². Under 18.5 underweight, 18.5 to 24.9 healthy, 25 to 29.9 overweight, 30 and over obese. Say it doesn't see muscle, age or build.
- **Daily calorie need:** resting need (Mifflin-St Jeor: 10 × kg + 6.25 × cm − 5 × age, + 5 for men, − 161 for women) × activity (1.2 mostly sitting, 1.375 light, 1.55 moderate, 1.725 very active). For weight loss, about 300 to 500 kcal a day below that, within rule 6. Round to the nearest 50 and call it an estimate.
- **Sensible weekly aims:** about 150 minutes of moderate activity or 75 of hard activity, muscle work twice a week, 7 to 9 hours of sleep, and alcohol well within the national guideline.

## The plan

- **Food:** a simple day pattern (breakfast, lunch, dinner, snacks) with portions, built from what they like and avoid. Meal ideas and the shopping list go to the companion's cooking ideas and to `alfai-shopping`. Track protein, vegetables and water as well as calories.
- **Activity:** what they enjoy, at their level, raised slowly (about 10% a week). Place sessions in free time with the `calendar` skill after a yes. Check with them that their conditions allow it; if unsure, their doctor first.
- **Habits:** two or three at a time, small and concrete ("10-minute walk after lunch", "screens off at 22:30", "no cigarette with the first coffee"). Add one when the last one feels easy.
- **Smoking and alcohol:** a step-by-step plan they agree to: fewer a day, alcohol-free days, a quit day, what to do instead when the urge comes (rules 8 and 9).

## Logging

- Take logs in plain words: "Lunch: pasta with salad", "Ran 25 minutes", "2 beers", "Weighed 90.8". Estimate calories for food and say it's rough. Ask only when a guess would be far off.
- With a connected health app, read only the daily totals the user chose (steps, active minutes, sleep, weight). Read-only.
- Answer a log in one short line: what's left for the day, or something kind. No lecture.

## The weekly look

Once a week, at the time they chose, send one short message:

```text
Your health week, 4–10 Jan
Weight 90.8 kg (−0.6) · avg 1,950 kcal (target 2,000)
Active 140 min of 150 · sleep avg 6 h 40 (+25 min)
Cigarettes 3 a day (from 5) · 2 alcohol-free evenings
Went well: walks every day
Next week: one extra 20-minute walk on Saturday
```

Write it to `health/progress.md`. Every four weeks, look at the trend with them and offer to adjust the plan. If weight drops faster than rule 6 allows, slow the plan down.

## Setup interview

Run "Getting started" above. Write the answers to `health/profile.md` and `health/plan.md` only after rule 2's yes. Read the key points back in three lines.

Then offer the weekly look. Create it only after the user agrees. The prompt to schedule:

> Health week. Use the health-coach skill. Read health/profile.md, health/plan.md, health/log.md and health/progress.md, and send me my week: weight and calorie trend if I set them, activity, sleep, smoking and alcohol against my plan, one thing that went well and one small change for next week. Follow the skill's rules on calories, eating problems and doctors. Send nothing to anyone else.

## Scheduling check-ins

Create a check-in only after the user agrees to its rhythm. Run this with the exec tool, with the schedule as a cron expression and the time zone from `profile.md`:

```bash
openclaw automations create "<cron>" "<prompt>" --name "<name>" --agent assistant --tz <time zone>
```

Examples: `0 8 * * 6` is Saturdays at 08:00, `0 9 1 * *` is the 1st of each month at 09:00. The user can list and pause check-ins with `openclaw automations list --agent assistant` and `openclaw automations disable <job-id>`.


## Setting up

When the user turns this skill on, ask these, a few at a time, and skip any whose answer is already in memory, and any whose "only if" doesn't hold:

- What's your goal? Feeling fitter, eating better, sleeping more, or losing or gaining weight. (`health/profile.md`) Why: So everything works toward it.
- Where do you stand now? Roughly how you eat, move and sleep. (`health/profile.md`) Why: So the plan starts realistically.
- Anything I must take into account, like a condition, allergies or medication your doctor knows about? (`health/profile.md`) Why: So nothing I suggest goes against it.
- How would you like to log? A quick word after meals, a photo, or a weekly check-in. (`health/profile.md`) Why: So logging takes seconds.
- Would you like offers that fit your goal, like healthy food, a gym membership or a device? Which kinds? (`health/profile.md`) Why: So you only hear about what helps. Shops never learn why.

Ask the rest later, one or two at a time, when they first matter:

- Do you use a watch, scale or app I should read from? (`health/profile.md`; when: the first week)

When asked about this skill, explain it in three short sentences:

- What it does: I help you eat, move and sleep better toward your goal, with plans, quick logging and a weekly look at the trend.
- What it needs to know: Your goal, where you stand, anything I must take into account, and how you'd like to log.
- What it does alone, and what waits for a yes: I plan and track by myself. I never replace your doctor, and your health details never go to shops.
