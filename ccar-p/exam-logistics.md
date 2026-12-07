# CCAR-P exam logistics

**As of 4 December 2026**, read from Anthropic's exam guide (version 1.1, effective 7 December 2026). These details change. Always confirm against the certification page before booking: https://anthropic-partners.skilljar.com/claude-certified-architect-professional-certification

| | |
|---|---|
| Certification | Claude Certified Architect – Professional (CCAR-P) |
| Items | 70: 60 scored and 10 unscored. The unscored items are not marked as such, so answer every one |
| Item format | Scenario-based multiple choice. Each item says how many responses to select |
| Length | 120 minutes, about 1 minute 43 seconds per item |
| Passing score | 720 on a scale of 100 to 1,000 |
| Fee | $175 USD per attempt |
| Prerequisites | None. Architect – Foundations (CCAR-F) is recommended preparation, not a requirement |
| Validity | 12 months |
| Delivery | Proctored by Pearson: online or at a test centre |
| Audience | Mid- to senior-level solution architects, AI and ML engineers, technical leads and senior engineers who design, build and deliver production Claude solutions |

**Availability:** the exam is offered through the Anthropic Partner Academy. You sign in there and are sent on to Pearson to schedule and pay. Booking, rescheduling, retake and renewal rules are set by the Partner Academy; read them on the certification page when you book. [The CCAR-F logistics](../ccar-f/exam-logistics.md) show how they read for the Foundations exam as of 4 December 2026.

## Which guide applies to you

- **Sitting on or before 6 December 2026:** the earlier guide: 63 items and the "through 6 December" weights below.
- **Sitting on or after 7 December 2026:** version 1.1: 70 items, the new weights and the skills in these notes.

Go by the date you actually sit. If you move a booking across 7 December, the guide you prepare from changes with it.

## The seven domains

| Domain | Through 6 December | From 7 December | About how many of 60 scored |
|---|---|---|---|
| 1. Solution Design and Architecture | 17% | 18% | 11 |
| 2. Claude Models, Prompting, and Context Engineering | 13% | 13% | 8 |
| 3. Integration | 19% | 21% | 13 |
| 4. Evaluation, Testing, and Optimization | 16% | 17% | 10 |
| 5. Governance, Safety, and Risk Management | 14% | 16% | 10 |
| 6. Stakeholder Communication and Lifecycle Management | 14% | 7% | 4 |
| 7. Developer Productivity and Operational Enablement | 7% | 8% | 5 |

Integration is now the largest domain. Stakeholder communication halves, but decision records, commitments the architecture cannot meet and handoff gaps are still tested. Move study time towards integration, governance and evaluation.

There are 39 skills across the seven domains. The [study notes](https://certprep.cardzo.co.in/learn.html?track=ccar-p) have one lesson per skill, numbered as the guide numbers its task statements, so some numbers are skipped (for example 1.5).

## What the format means for how you study

Seventy items in 120 minutes is a little under two minutes each, and ten of them do not count. You cannot tell which, so give every item the same care and do not let one hard item eat your time.

The Professional exam is pitched above Foundations. Foundations asks whether you know the right mechanism; Professional asks whether you can choose between several sound mechanisms under a constraint: a cost ceiling, a latency target, a residency rule, an accountable person who must sign off. The stem carries that constraint, and it is usually what separates the two best options. Read it before you read the options.

The wrong options are rarely nonsense. They are real techniques used at the wrong time: a bigger model where the prompt is underspecified, a prompt instruction where a control must be enforced, a full rebuild where a measurement was missing. That is why every lesson in this track names its traps.

720 on the scaled range means you can miss items and still pass. Choose your best answer, flag it and move on.

## Before you book

- Sit the [mock exam](practice/mock-exam-player.html) under time: 70 questions in 120 minutes, the same length and pace as the real exam.
- Check your weakest domain on the [learning path](https://certprep.cardzo.co.in/path.html?track=ccar-p) and revisit it before booking.
- Exam content is confidential. You accept a non-disclosure agreement before the exam starts. Nothing in this project reproduces exam items.

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.
