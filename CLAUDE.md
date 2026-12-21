# Cert Prep

Free, unofficial study material for Anthropic's Claude certifications, published as a static GitHub Pages site
(https://certprep.cardzo.co.in/; the CNAME file and a DNS-only Cloudflare CNAME to corporatechittychat.github.io keep that
address; the old github.io links forward to it). The domain is vendor-neutral on purpose: other AI certifications may be
added later as more tracks on the same site. Five tracks are live (CCAO-F, CCDV-F, CCDV-P, CCAR-F, CCAR-P); any new track must
follow the same build. CCAR-P and CCDV-P launched on 7 December 2026 with notes, flashcards and the mock exam and no videos yet (CCDV-P lesson
ids are `dp-..`, CCAR-P's `ap-..`); when their videos go live, add them the same way as CCAR-F's below and add a `playlist`
to the track's `path-data.js` entry. CCAR-F's notes and its 16 videos cover all 30 task statements (playlist counted on 20 December 2026): when a
video is added or replaced, put it in the lesson in `path-data.js`, in the domain's `links` and the skill's `video`
(`[label, url]`, with `?t=<seconds>` when the video has a chapter for that skill; learn.html shows it on the skill's page)
in `learn-data-ccar-f.js` and in the table in `ccar-f/README.md`, then re-count against the playlist. These rules exist so a new track ships with everything the live tracks
have, in the same shape, and so nothing here ever drifts into claiming to be official.

## Non-negotiables

- **Original material only.** Every question, flashcard, example and worked scenario is written for this project. No
  item from any real exam is ever reproduced; exam content is under Anthropic's NDA. If a contributor cannot say where a
  question came from, drop it. Study notes follow the official exam guide's domains and weighted skills and may draw on
  Anthropic's course material and on the distractor patterns of practice sets, always rewritten in our own words, never
  pasted.
- **Unofficial, and it says so.** Every page footer and every artefact a learner can download or share (badge,
  certificate, recap deck) carries the disclaimer: independent material, not affiliated with, endorsed by or approved by
  Anthropic; not a certification, score or prediction. Certification names are used only to identify what the material
  helps you study for.
- **No product claims the current docs do not support.** Model names, prices, limits and feature names change: read
  them from https://docs.claude.com on the day, say so in the material, and keep the durable judgement (the rule, the
  verb-first choice, the staircase) as the thing being taught.
- **Learner text is data.** Pages render card text, question text and learner input with `textContent`, never
  `innerHTML` with data in it. Progress lives in the browser only (localStorage, every call guarded); no accounts, no
  server for learners. The one exception is `pulse.js`: anonymous daily totals for the owner's report (see "Daily
  report"). It sends no identifier, sets no cookie, counts nothing under Global Privacy Control or Do Not Track, and
  the home page FAQ says so; keep that answer true if the counts ever change.
- **Links stay on the site.** Study guides, worked questions and answer files open in read.html, never on GitHub;
  link them as `read.html?doc=<track>/<path>.md#<github-style-anchor>`. Learn tracks per-skill progress in
  `learn-done-<track>`, and CCAO-F worked questions are answered inline on the Learn page.
- **Free stays free.** No paywall, no sign-up. The asks are the coffee link, placed at moments of earned value
  (round done, results screen, certificate), and one "Training for your team?" section on the home page
  (hello@cardzo.co.in); never a gate, never inside lessons or mock exams.
- **Name.** The site is "Cert Prep" (vendor-neutral, to match the domain); "Claude certification" describes the tracks.

## Repository shape

```
theme.css               the palette (#FFFFFB #FFF1DC #FFD2A6 #EE9D44 #2A3446) and type scale; every page links it first
site-nav.js             shared header on every page: cert picker, Journey · Learn · Videos · Flashcards · Mock exam;
                        also the "Questions? Ask us in ChatGPT" pill (new tab to https://chatgpt.com/b/cardzo-co-in,
                        which cannot be framed), left off flashcards.html; mock-exam players never load site-nav.js
index.html              home: hero, "choose your certification" cards, five-step journey, FAQ (not affiliated), coffee
path.html               Journey per track: step cards, outcomes, lessons, readiness, certificate (data in path-data.js)
learn.html              Learn: study notes per track (data in learn-data-<track>.js), organised by the official exam guide
videos.html             Videos per track, built from the video links in path-data.js
read.html               on-site reader for the repo's own .md docs (?doc=<track>/...md#anchor); md-view.js renders them safely
flashcards.html         flip cards + printable traps sheet (data in flashcards-data.js)
supporters.json         coffee count, written daily by .github/workflows/supporters.yml
pulse.js                anonymous daily counts (visit, learn, tick, flash, video, mock_start, mock_done); every page and
                        every mock-exam-player.html loads it with defer and calls window.cpPulse at those moments
pulse/                  Cloudflare Worker certprep-pulse: stores the counts in D1 and emails the daily dashboard
<track>/README.md       the track's map: domains or episodes -> guide, video, code
<track>/domains/*.md    one study guide per domain (CCAO-F style) or episode map (CCDV-F style)
<track>/exam-logistics.md, exam-tips.md
<track>/practice/mock-exam.md, mock-exam-answers.md, mock-exam-player.html, episode-questions.md
<track>/assets/         recap deck PDF/PPTX and other printables
```

Track ids are lower-case with the hyphen: `ccao-f`, `ccdv-f`, `ccdv-p`, `ccar-f`, `ccar-p`. They are used as folder names,
URL parameters (`?track=`), localStorage key suffixes and keys in the two data files.

## When Anthropic changes an exam guide

Guides change on a stated date (7 December 2026: CCAO-F, CCDV-F and CCAR-P moved to v1.1 with 70 items, 60 scored, and
new weights and skills; CCAR-F kept its guide). When that happens: download the new guide from the Partner Academy
certifications page, rebase `learn-data-<track>.js` on it (domains, weights, one sub per skill, `guide`, `glance`,
`asOf`), re-tag the mock exam's domain keys and `examMap`, rename flashcard topics, and record the old-versus-new table
in the track's `exam-logistics.md` so people sitting before the date still find their weights. The home card reads its
item count from the text before the first comma of the `Items` glance entry, so keep that entry starting "70, ...".

## Launching a new track: the checklist

Do these in order; the home page counts and the readiness maths depend on the data files being complete.

0. **Official exam guide first.** Fetch Anthropic's exam guide for the track (CCAR-P: v1.1, effective 7 December 2026;
   its blueprint is summarised in `ccar-p/README.md`) and take every
   domain and skill with its weight, plus the exam facts (items, time, pass mark, fee). These drive the study notes, the
   home card and the Journey's real-exam step. Never take weights from third-party sites.
1. **Playlist first.** Read the real playlist: count the videos and take each video's length (the playlist page with a
   consent cookie exposes `lengthSeconds`; oEmbed gives titles). Every "N episodes / N videos" on the site must equal
   the playlist count, bonus and wrap-up videos included. Re-check whenever a video is added.
2. **Track folder** with README (domain-or-episode table mapping to guide, video and code), `exam-logistics.md` (with an
   as-of date), `exam-tips.md`, and one study guide per domain in the live tracks' voice: moves, the exam trap in a
   callout, a "Remember" list, a link to the worked question.
3. **Practice.** `episode-questions.md` (one worked question per domain with full trap analysis), a 30-question
   `mock-exam.md` with `mock-exam-answers.md`, and `mock-exam-player.html` copied from a live track. In the player:
   `Q` has `d:"<Domain key> · <label>"` (the key before ` · ` is what `GUIDES` and `examMap` use), the badge tiers and
   `saveResult()` stay as they are, and the result key is `exam-<track>`.
4. **Flashcards.** Add the track to `flashcards-data.js`: topics (name, icon, link) and about 50 cards, roughly five per
   domain, two of them traps. Every card has all of: `f` (front), `b` (one-line answer), `v` (visual), `ex` (in
   practice: a concrete scenario), `hook` (one memorable line). Visual types: `steps` (ordered; `{l, g:1}` marks a
   gate), `vs` (left/right, first item is the heading; `n:1` for neutral instead of fail/works), `list` (`[icon,
   text]`), `stack`, `ladder` (`[name, sub]`), `formula`, `code`, `table` (`h`, `r`), `pills`. Trap fronts are the
   tempting move in quotes; the back says why it fails and what to do instead. Cards restate the track's own guides.
4b. **Study notes.** Create `learn-data-<track>.js` in the shape of `learn-data-ccdv-f.js`: one domain per guide domain
   (with `w`), one sub per guide skill (with `w`, summing to the domain), each with `scope`, a multi-paragraph `lesson`,
   decision `tables` or a `code` sample where they help, `know`, a `build` link to the exercise, and 3–8 `traps`; then
   an exam-technique section. Link the file from learn.html, path.html and index.html.
5. **Learning path.** Add the track to `path-data.js`: `outcomes` (5–7, each a verb), `prereqs` (3), `examMap` (exam
   domain key -> flashcard topic index), and sections of lessons. A lesson has `id` (`<2-letter track code>-xx`),
   `title`, `mins` (video length + reading or build estimate), `links` (`[icon, label, url]`, the video label carries
   its length), `t` (flashcard topic index), optional `opt:true` (not needed for the certificate) and `exam:true` on
   the mock-exam lesson. Keep the three-section shape: before you start, the domains or episodes, exam rehearsal.
6. **Home page and header.** Add the track to `TRACKS` in site-nav.js and drop `soon: true` from its card in
   index.html (the card's items, time and domain count are read from its learn data). Update README.md.
7. **Verify live** before pushing (see below), then commit on `main` and push. This repo does not use pull requests.

## Learning-experience rules (what the live tracks do; new tracks match)

- **Course shape** modelled on Anthropic's Skilljar pages: what you'll learn and prerequisites, lessons in order with
  checkboxes and time estimates, one timed mock exam, progress and a completion certificate. Add what Skilljar lacks:
  per-lesson time estimates and a readiness score.
- **Readiness** = lessons done 30% + flashcards known 30% + best mock score 40%; the weakest area combines flashcard
  results and the mock's per-domain split and deep-links to `flashcards.html?track=<t>&topic=<n>`.
- **Certificate** unlocks only when every required lesson is ticked and the best mock score is 67% or better. It names
  the learner, the track, lessons, best score, flashcards known and the date, and carries the disclaimer. It is a
  record of this practice path, never an official credential; never style it to look like one.
- **Every answer teaches three ways:** the rule, a picture of it, a concrete example, plus a hook to remember it by.
- **Exam technique is a topic** in every track: strike the panicker and the do-nothing, compare the last two, pick the
  boring one; AI drafts, a person decides; policy and data sensitivity outrank everything (CCAO-F); if it must always
  hold, enforce it in code (CCDV-F); fix the cause not the symptom, and match the mechanism to the scope (CCAR-F);
  name the binding constraint first, and decide who acts by reversibility, stakes and accountability (CCAR-P); read the
  evidence and name the failure class before the options, and branch on the signal (CCDV-P).
- **Copy voice:** short sentences, British spelling, no hype, the trap named as a trap. Say "practice badge",
  "completion certificate", "readiness", never "certified", "pass guarantee" or "official".

## Verifying changes

- Every page links theme.css and the .js files with `?v=<yyyymmdd>` (add a counter, e.g. 2026110302, for a second change the same day); bump it across all .html files whenever a CSS or JS file
  changes, or browsers keep mixing old data with new pages.
- Static site, nothing to build. Serve locally with `python -m http.server 8765 --bind 127.0.0.1` from the repo root
  (file:// is blocked in the browser tools); stop it by PID when done.
- Open the changed page in a headless browser and check: zero console errors, no horizontal overflow at 390 px, the
  data files parse (`node -e` with a `window` stub), every card or lesson has all its fields, counts match the
  playlist. For the path page, simulate `exam-<track>` and `path-done-<track>` in localStorage and confirm the
  readiness number and the certificate unlock, then remove the simulated keys.
- Keep scratch output (screenshots, downloaded pages, scripts) out of this repo and out of any other project folder;
  browser tools that write snapshot files into a project directory must have that directory deleted afterwards.
- Report status honestly: implemented, checked in a browser, or pushed. Pushed to `main` means live within minutes.

## Daily report (pulse/)

- `pulse.js` posts `{e, t, p, v}` to `https://certprep-pulse.sandhya-gunturi88.workers.dev/e`. The Worker keeps only
  known event, track and page names from `https://certprep.cardzo.co.in` and adds them to per-day totals in the D1
  database `certprep-pulse` (table `counts`; finished mocks also add their score under `score`). A visitor or learner
  is one browser on one UTC day, remembered in localStorage `cp-pulse`.
- At 02:30 UTC (08:00 India) the Worker emails yesterday's dashboard (tiles, a table per certification, 14 days of
  visitors, pages viewed, with the site's icon) from `reports@hirevelle.cardzo.co.in`, the domain verified in the
  owner's Resend account, to hello@cardzo.co.in, once per day (table `sent`), and drops totals older than 400 days.
- Secrets: `RESEND_API_KEY` (the same key as the diyadvent-pay Cloud Run service, copied on 7 December 2026; if
  it is rotated, update both, here with `pulse/set-resend-key.ps1`) and `REPORT_KEY` (kept in the gitignored
  `pulse/.report-key`), which unlocks `GET /preview?day=YYYY-MM-DD` and `POST /send?day=` as `Authorization: Bearer`.
- Paid drills: the `certprep-drills` Worker reports `drill_view` (buy page shown to a non-owner), `drill_buy` (a
  purchase linked to an account, once), `drill_start` and `drill_done` (with its percentage, summed as `drill_score`), plus `drill_buy_inr` beside `drill_buy` for a sale paid in rupees
  by calling the `DrillCounts` RPC entrypoint through its `PULSE` service binding. It has no URL and needs no secret,
  and only the event and the drill slug are passed. The report shows them as tiles, a "Timed exam drills" table and a
  14-day total, and puts "N drills bought" in the subject. Deploy `certprep-pulse` before `certprep-drills` when the
  entrypoint changes.
- A new track needs its id in `TRACKS` in both `pulse.js` and `pulse/src/counts.mjs`, and a name in
  `pulse/src/report.mjs`. A new page needs its name in `PAGES` there. Tests: `cd pulse && npm test`; deploy with
  `npm run deploy`.

## Commits

Commit on `main` and push; one commit per coherent change with a title line and a body that says what changed and why
in plain prose. End with `Co-Authored-By: Claude <model name> <noreply@anthropic.com>` when Claude wrote it.

## The coffee link
Every "Buy me a coffee" link points at `https://drills.cardzo.co.in/coffee`. The drills Worker sends visitors in India
to a rupee page (Razorpay, Rs 99 by default, their own amount) and redirects everyone else to the Stripe coffee link
(`COFFEE_STRIPE` in its `wrangler.toml`). `supporters.json` still counts Stripe coffees only.

Since 21 December 2026 the coffee link is hidden from visitors in India (Razorpay raised a problem with it); everyone
else still sees it and pays in US dollars through Stripe. Every coffee block carries the class `cp-coffee`, each page
with one has a one-line script straight after the theme.css link that puts `cp-in` on `<html>` when the browser's time
zone is India's (the same test as `CP_DRILL` in site-nav.js), and theme.css hides `.cp-in .cp-coffee`. A new coffee
link needs the class, and its page the script.

## Paid exam drills
The four paid exam drills (US$9.99 each through Stripe; ₹499 through Razorpay for buyers in India) are NOT part of
this public repo. `site-nav.js` shows the rupee price and adds `?cur=inr` to the buy links when the browser's time zone
is India's (`window.CP_DRILL`, which index.html reuses); the drills Worker decides the checkout by the visitor's country. Their questions live in the private folder
`C:\Users\Sandhya G\Claude\Claude Code\certprep-drills` (no GitHub remote) and are served only by the Cloudflare Worker
after a Stripe or Razorpay payment is verified. Never copy drill questions, drill HTML or their explanations into this repo, its
pages, flashcards or mocks. `.gitignore` blocks `*exam-drill*` and `drills/`.
The site links to them in four places only: the hero's "Timed exam drill" dropdown (pick the exam, straight to that drill's pay page), the "Timed drill"
link on each drill track's home card, the header's paid "Timed drill · US$9.99" button in site-nav.js (filled orange,
to `https://drills.cardzo.co.in/buy/<track>` when the track has a drill, flagged `drill: true` in `TRACKS`, otherwise a
menu of the four drills; it sits beside the outlined "Mock exam · Free" button so free and paid are never confused, and
the drill's buy page shows Pay straight away, with sign-in only after payment) and the "Timed exam drills"
section on the home page (`#drills`). Never link them from inside lessons, notes, flashcards or mock exams, and keep the
home FAQ's "Is it really free?" answer saying that the drills are optional and need a sign-in on their own site.
