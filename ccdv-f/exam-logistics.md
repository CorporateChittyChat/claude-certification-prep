# CCDV-F exam logistics

**As of 4 December 2026.** The exam changes on **7 December 2026**. These details come from Anthropic's exam guide v1.1 (effective 7 December 2026) and the certification page. They change: confirm against the official page before you book or move a booking: https://anthropic-partners.skilljar.com/page/partner-certifications

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.

## The exam from 7 December 2026

| | |
|---|---|
| Certification | Claude Certified Developer – Foundations (CCDV-F) |
| Exam guide | [v1.1, effective 7 December 2026](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) |
| Items | 70, of which 60 are scored and 10 are unscored. The unscored items are not identified. |
| Item format | Scenario-based multiple choice. Each item states how many responses to select. |
| Time | 120 minutes: about 1 minute 43 seconds an item |
| Passing score | Scaled score of 720 on a scale of 100 to 1,000 |
| Fee | $125 USD per attempt |
| Validity | 12 months from the date the credential is awarded |
| Delivery | Proctored through Pearson: online (OnVUE) or at a test centre |
| Prerequisites | None |
| Result | Pass or fail with a scaled score, plus the percentage correct in each domain |
| Audience | Developers with one to five years of software experience and about six months of hands-on work with Claude, in Python or TypeScript |

**Availability:** the certification is offered through Anthropic's partner programme. You register on the Anthropic Partner Academy with your partner organisation email, and the Academy sends you to Pearson to schedule and pay.

## What changed on 7 December 2026

**Items.** 53 becomes 70. Sixty count. Ten are unscored items being trialled for future forms; they are mixed in and not marked. The time stays at 120 minutes, so the pace moves from about 2 minutes 16 seconds an item to about 1 minute 43 seconds.

**Weights.** The eight domains keep their names. Their weights move a long way.

| Domain | Through 6 December 2026 (v1.0) | From 7 December 2026 (v1.1) |
|---|---|---|
| 1. Agents and Workflows | 14.7% | 17% |
| 2. Applications and Integration | 33.1% | 20% |
| 3. Claude Code | 3.1% | 8% |
| 4. Eval, Testing, and Debugging | 2.6% | 10% |
| 5. Model Selection and Optimization | 16.8% | 12% |
| 6. Prompt and Context Engineering | 11% | 15% |
| 7. Security and Safety | 8.1% | 8% |
| 8. Tools and MCP | 10.6% | 10% |

Applications and Integration is still the largest domain, but it has lost more than a third of its share. Eval and debugging has nearly quadrupled. Claude Code has more than doubled.

**Skills.** The v1.1 guide lists 24 skills and gives weights per domain only. The skills are more specific than before. What to move up your study list:

- **Integration resilience.** The streaming event order (`content_block_stop` closes one block, `message_delta` carries the stop reason, `message_stop` ends the message). Retries by error class: rate limit and overloaded are retry candidates under a bounded policy, an invalid request needs repair. An idempotency guard on anything with a side effect. Ingestion through the Files API.
- **Evaluation and debugging.** An LLM judge calibrated against human-labelled cases, golden sets and regression tests. Six failure modes read from a trace, and whether the fault is in the integration or in the model's output.
- **Claude Code.** Operation across the CLI, desktop, IDE, web and mobile, and choosing the extension that fits: a Skill, a plugin, a Rules file, a hook, a subagent or a slash command.
- **Agents.** Workflow or agent, and where the loop runs: a harness you host or a managed, sandboxed runtime (Claude Managed Agents).
- **Cost.** Prompt-cache breakpoints: single, layered and rolling, and where each goes.
- **Grounding.** Answers from the supplied documents, with citations, and an explicit "not found" when the documents are silent.
- **Credentials.** A server-side proxy instead of a key in the client, workspace-scoped keys against admin keys, one key per environment, rotation and monitoring.

The [study notes](https://certprep.cardzo.co.in/learn.html?track=ccdv-f) follow the v1.1 blueprint, one lesson per skill. The videos and the companion code were made against v1.0. They still teach the same material; the notes cover what the videos do not.

## Sitting on or before 6 December 2026?

Use the v1.0 guide for that appointment: 53 items, 120 minutes, and the weights in the middle column above. If you move a booking across 7 December, the guide that applies is the one for the new date, so go by the date you actually sit.

## Pacing

- 70 items in 120 minutes is about 1 minute 43 seconds each.
- Aim to finish a first pass in about 112 minutes and keep eight for review. That puts item 20 near minute 32 and item 40 near minute 64.
- Answer every item. You cannot tell the ten unscored ones from the rest.
- On a slow item: choose your best answer, flag it, move on, and come back with the time you saved.
- When an item says "select two", check that each response you pick meets the scenario by itself.
- To rehearse the pace, sit the [mock exam](practice/mock-exam.md) in 51 minutes: the [player](https://certprep.cardzo.co.in/ccdv-f/practice/mock-exam-player.html?min=51) accepts `?min=51`.

## Booking, moving and retaking

- **Register** on your certification page on the Anthropic Partner Academy, confirm your exam profile, then continue to Pearson to choose online proctoring or a test centre and to pay. The price shown reflects any partner discount.
- **Name.** The name on your registration must match your government-issued photo ID exactly. You can correct it yourself once in your Partner Academy exam profile before you confirm it. For a test-centre appointment, make the change at least 24 hours ahead.
- **Change or cancel.** Online (OnVUE) appointments: up to one hour before. Test-centre appointments: up to 48 hours before. Later changes forfeit the fee. So does a no-show or a late arrival.
- **Accommodations** are requested from Pearson and must be approved before you schedule.
- **Retakes.** Wait 14 days after a first failed attempt, 30 days after a second and 90 days after a third. At most four attempts in a rolling twelve months. The fee applies to each attempt.
- **Renewal.** The credential lasts 12 months. Renewing on time is a free, non-proctored assessment on the Partner Academy. If it lapses, you sit the full exam again at the full fee.
- **Confidentiality.** You accept a non-disclosure agreement before the exam starts. Exam content may not be shared, which is why every question on this site is original.

## What the format means for how you study

Most items give you a scenario, some evidence (a trace, an error, a usage figure) and a decision to make. Read the evidence before the options. Many wrong answers are real techniques pointed at the wrong fault: a longer prompt for a streaming bug, a retry for an invalid request, a bigger model for a missing citation.

Use the weights to plan your hours. If your plan was built on the earlier guide, take time from API mechanics and model selection and give it to agents, evaluation and debugging, and Claude Code.
