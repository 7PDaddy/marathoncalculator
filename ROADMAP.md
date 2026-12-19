# What's next

A working list of ideas for MarathonCalculator.com. Nothing here is built
yet. Edit freely: move things up, cross things out, add notes.

Last updated: December 19, 2026

## Next up: First Steps daily log for AI

The First Steps plan builder (`/first-steps/`) is live. It already copies a
prompt for an AI assistant. The next step is a daily "log entry" people tell
their assistant after each workout, so the AI can recap the day and keep
them going. This is all about encouragement.

**Ideas**
- After checking off a day, offer a short log entry to copy: date, which
  day of the plan, what they did, how it felt (easy, okay, hard), and one
  note in their own words.
- Keep it quick: a few taps, then copy. The page sends nothing anywhere.
- Word it so the AI answers with a short recap and some encouragement, and
  says what is next on the plan.
- Encourage people to use AI to look at everything: their plan, their
  logs, and how the weeks are going.

**Before launch**
- Get a few people to test First Steps for 2027 and tell us what is
  confusing.
- Write the 2027 post that points to `/first-steps/`.

## Then: the timed watch version

A second interval tool for running anywhere, not just the track. Think
fartlek: you go by time, and your watch tells you how far you went.

**Ideas**
- Build a workout by time only: warmup, hard, easy, repeats, cooldown.
- Use the same effort % idea as the track page (hard % and easy % of your
  best time), and show "about how far" each hard part should take you.
- Styles to start with: HIIT beginner, Tabata, Norwegian 4x4 and Japanese
  3-3 walking, since the track page already has sources for them.
- A simple fartlek mode: loose and landmark based ("hard to the next light
  pole"), with a total time target.
- Hill option: my hill is 0.6 mile. My minimum is 2 miles total with a half
  mile warmup.
- Output a plain workout you can copy into a watch by hand (most watches let
  you set work time, rest time and repeats), or print.

**Questions to settle first**
- A live countdown timer on the page, or only a plan you load into your
  watch? A live timer needs the screen to stay on.
- Its own page (like `/interval-timer/`) or a tab on the interval page?
- Any watch export (like a Garmin workout file), or keep it copy by hand?
  Export is more work and depends on each watch brand.

## Interval page follow-ups

- Tabata is set to 8 rounds. Mayo Clinic doesn't give a count, so confirm
  or change it.
- Effort % is a percent of speed from one best time. Consider a heart rate
  option, since Mayo Clinic describes HIIT as 80 to 90% of max heart rate.
- Shareable links for a workout, like the main calculator has.
- Let the kakt.ai post link here (a kakt.ai session does that, not this repo).

## Other tool ideas (from the kakt.ai handoff)

- **Goal in sight:** easy, realistic and stretch targets from today's time.
  Needs real tier rules first. The 2% and 5% steps are placeholders.
- **My 3-3-3:** running, push ups and sit ups, doable anywhere. Needs the
  details (what each 3 means, how many rounds).
- **Progress over weeks:** log a result, and when you hit the goal, move it.
- **Course terrain selector:** downhill warning for the main calculator.
  Needs confirmed facts before any copy.

## Site upkeep

- Refresh or remove the 2027 goal card on the home page early in 2027.
- Consider a CLAUDE.md with the repo rules, so every session starts with them.

## HIIT research notes

What the evidence says, in short:

- **HIIT works about as well as steady training for health,** in less time.
  It improves insulin sensitivity, blood pressure and body composition about
  as much as moderate continuous exercise, more so in adults at higher heart
  risk ([Campbell et al., 2019, MSSE](https://pubmed.ncbi.nlm.nih.gov/31095079/)).
- **For fitness (VO2max), the format matters.** Longer intervals (2 minutes
  or more), at least 15 minutes of work per session, and 4 to 12 weeks of
  training did better than steady running
  ([2019 meta-analysis of 53 trials](https://pubmed.ncbi.nlm.nih.gov/30733142/)).
- **There is no one best way.** Formats vary a lot, and injury risk goes up
  with how much harder or longer you push
  ([ACSM](https://acsm.org/high-intensity-interval-training-fitness/)).
- **Popular formats:** beginner 30 sec hard / 2 min easy, Tabata 20 sec /
  10 sec, Norwegian 4x4 at 4 min / 3 min. Intervals 2 to 3 times a week,
  not on back to back days
  ([Mayo Clinic Press](https://mcpress.mayoclinic.org/healthy-aging/maximize-your-workout-with-interval-training/)).
- **Japanese 3-3 walking:** 3 min fast at 70% or more of peak, 3 min slow at
  40%, at least five times
  ([Nose group study](https://pubmed.ncbi.nlm.nih.gov/17605959/)).

## Similar calculators out there

There are plenty of pace to rep time calculators. Few let you pick an effort
%, and few mix track repeats, HIIT and the Japanese method in one place.

- [the5krunner Interval and Track Splits](https://the5krunner.com/tools/running-calculators/interval-splits/):
  rep times from 200m to 1600m based on a race time or VDOT.
- [RunCalcs Interval Pace Calculator](https://runcalcs.pages.dev/pace-and-speed/interval-pace-calculator):
  pace times distance, nothing more.
- [UseCalcPro Interval Training Calculator](https://usecalcpro.com/sports/interval-training-calculator):
  based on Daniels VDOT.
- [RunDida Interval Timer and Workout Builder](https://rundida.com/tools/interval-timer/):
  the closest to the timed watch idea. Work and rest sets, presets, target
  pace. RunDida also has a
  [Norwegian 4x4 calculator](https://rundida.com/tools/norwegian-4x4-calculator/)
  with heart rate targets.
- Watches already do simple repeats on their own (for example
  [Garmin's interval workouts](https://www8.garmin.com/manuals/webhelp/GUID-61792F90-CAB8-4B7C-954A-1E1A080A6FB6/EN-US/GUID-8B12E7E0-9E6B-4BDD-B10E-0ACECA1CE441.html)),
  so the timed version should help you plan the workout, not replace the
  watch.

## House rules (for any of the above)

- No em dashes or en dashes anywhere.
- My personal facts need no source. Everything else (HIIT, methods, safety)
  needs a reputable link.
- No tracking beyond GoatCounter, and nothing that sends user data anywhere.
- Work on a branch, check it at phone width, open a PR, and merge only when
  I say so.
