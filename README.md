# Cert Prep

Free, community-written study material for Anthropic's Claude certifications — study notes per exam domain, original practice questions, a full mock exam, and a printable recap deck.

**Exam guides changed on 7 December 2026.** Associate – Foundations, Developer – Foundations and Architect – Professional moved to new guides (70 items, new domain weights and skills). Architect – Foundations kept its guide. The CCAO-F, CCDV-F and CCAR-P material here follows the guides that apply from 7 December; each track's `exam-logistics.md` shows what changed and what applied before.

Built alongside the **[CCAO-F Exam Prep video series](https://www.youtube.com/playlist?list=PLFbwN1bk0S4c)** on [CorporateChittyChat](https://www.youtube.com/@Corporatechittychat), a channel for non-developer IT professionals — project managers, business analysts, delivery leads — working with AI. The **[CCDV-F Exam Prep series](https://www.youtube.com/playlist?list=PLHvgccck0QgI)** covers the developer certification, with runnable code in [ccdvf-course](https://github.com/chittychat-studio/ccdvf-course). The **[CCAR-F series](https://www.youtube.com/playlist?list=PLAn8gbZHOszE)** covers the architect certification and is being released lesson by lesson.

> **Independent study material. Not affiliated with, endorsed by, or approved by Anthropic.** "Claude" and certification names are Anthropic's trademarks, used here only to identify what these materials help you study for. Every practice question in this repo is original material written for this project; no item from any real exam is reproduced.

## Certifications covered

| Track | Status | Material |
|---|---|---|
| **Claude Certified Associate – Foundations (CCAO-F)** | Complete | [`ccao-f/`](ccao-f/) — study notes for the six domains and 21 skills of the guide that applies from 7 December 2026, 7 study guides, 38 practice questions, recap deck, video series |
| **Claude Certified Developer – Foundations (CCDV-F)** | Complete | [`ccdv-f/`](ccdv-f/) — episode index, video series, 30-question mock exam; runnable code per episode in [chittychat-studio/ccdvf-course](https://github.com/chittychat-studio/ccdvf-course) |
| Claude Certified Developer – Professional (CCDV-P) | Study notes, flashcards and mock exam live; videos being recorded | [`ccdv-p/`](ccdv-p/): eight domains, 25 lessons, on the exam guide v1.0 (November 2026) |
| **Claude Certified Architect – Foundations (CCAR-F)** | Notes and videos complete | [`ccar-f/`](ccar-f/) — 5 domain study guides, notes for all 30 task statements, 10 worked questions, 30-question mock exam, 16 videos covering every task statement, and a runnable build for lessons 1.1, 1.3 and 5.4 to 5.6 (free, offline) |
| Claude Certified Architect – Professional (CCAR-P) | Study notes, flashcards and mock exam live; videos being recorded | [`ccar-p/`](ccar-p/): seven domains, 39 skills, on the guide that applies from 7 December 2026 |

Each certification gets its own top-level folder with the same shape: `domains/` study notes, `practice/` questions and mock exams, `assets/` printable material, and a README mapping everything to the companion videos. The developer track is code-first, so its runnable builds live in a separate companion repo and `ccdv-f/` maps each episode to them.

## Start here (CCAO-F)

1. **Watch or skim** the [video series](https://www.youtube.com/playlist?list=PLFbwN1bk0S4c) — 10 videos: one topic per episode (the guide from 7 December 2026 groups them into six domains) plus a bonus on why people fail the exam, ~6–7 minutes each, each ending with a worked practice question.
2. **Read** the [domain study guides](ccao-f/domains/) for the written version of every move, trap, and rule.
3. **Test yourself** with the [episode questions](ccao-f/practice/episode-questions.md) and the [30-question mock exam](ccao-f/practice/mock-exam.md).
4. **The night before**, run through the [recap deck](ccao-f/assets/ccaof-recap-deck.pdf) and the [exam tips](ccao-f/exam-tips.md).

Exam format, registration, and validity details: [`ccao-f/exam-logistics.md`](ccao-f/exam-logistics.md) (with an as-of date — always confirm against the official page).

## Start here (CCDV-F)

1. **Read** the [CCDV-F overview](ccdv-f/) for the episode-by-domain map.
2. **Watch** the [video series](https://www.youtube.com/playlist?list=PLHvgccck0QgI) — 12 videos: Episode 00 covers the exam itself, then one domain per episode, EP 10 on security, and a wrap-up.
3. **Build** each episode's hands-on project from the [companion code repo](https://github.com/chittychat-studio/ccdvf-course) — Python and TypeScript, one folder per episode.
4. **Test yourself** with the [30-question mock exam](ccdv-f/practice/mock-exam.md) ([interactive version](https://certprep.cardzo.co.in/ccdv-f/practice/mock-exam-player.html)) and each episode's `PRACTICE.md` (EP 04 onward).

## Start here (CCAR-F)

1. **Read** the [CCAR-F overview](ccar-f/) for the lesson-to-video map and the six exam scenarios in [exam-logistics.md](ccar-f/exam-logistics.md).
2. **Study** each task statement in the [study notes](https://certprep.cardzo.co.in/learn.html?track=ccar-f), and **watch** its lesson: the [playlist](https://www.youtube.com/playlist?list=PLAn8gbZHOszE) has 16 videos (an introduction, five for Domain 1, four for Domain 2, and two each for Domains 3, 4 and 5), and each skill's page links to the video that teaches it.
3. **Answer** the [worked questions](ccar-f/practice/episode-questions.md) cold, two per domain.
4. **Test yourself** with the [30-question mock exam](ccar-f/practice/mock-exam.md) ([interactive version](https://certprep.cardzo.co.in/ccar-f/practice/mock-exam-player.html)).

## The site: one journey per certification

The [website](https://certprep.cardzo.co.in/) gives every certification the same five steps, in the menu on every page:

- **[Journey](https://certprep.cardzo.co.in/path.html?track=ccdv-f)** — the step cards, every lesson in order with time estimates, a readiness score and a completion certificate. ([source](path.html))
- **[Learn](https://certprep.cardzo.co.in/learn.html?track=ccdv-f)** — study notes organised by Anthropic's published exam guide: every domain and weighted skill, each with the lesson, decision tables, what you need to know, the hands-on build and the exam traps. ([source](learn.html), notes in `learn-data-<track>.js`)
- **[Videos](https://certprep.cardzo.co.in/videos.html?track=ccdv-f)** — every episode in study order, linked to its notes and build. ([source](videos.html))
- **Flashcards** and the **mock exam** — see below.

Not affiliated with Anthropic; the home page FAQ says so plainly.

## Learning paths

**[Learning paths](https://certprep.cardzo.co.in/path.html)** — each track as a course: what you will learn, every lesson in order with time estimates and checkboxes, a readiness score that combines your lesson progress, flashcard results and best mock-exam score, and a downloadable completion certificate once the path is done and the mock exam is passed. Progress stays in your browser; no account. ([source](path.html))

## Flashcards and traps

**[Flashcards & traps](https://certprep.cardzo.co.in/flashcards.html)** — illustrated flip-card revision for every live track (CCAO-F, CCDV-F, CCDV-P, CCAR-F and CCAR-P), each answer with a mini diagram, a worked example and a memory hook, plus a "traps only" filter, saved progress, and a printable sheet that puts every exam trap next to the rule that beats it. ([source](flashcards.html))

## Contributing

Corrections and clarifications are welcome as issues or pull requests. Two hard rules for contributions: nothing from any real exam, ever (original practice material only), and no claims about Claude's behavior or Anthropic's products that current official documentation doesn't support.

## License

[CC BY-NC-SA 4.0](LICENSE.md) — share and adapt with credit, non-commercially, under the same license.
