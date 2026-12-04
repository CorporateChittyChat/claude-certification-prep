# CCAO-F — Claude Certified Associate – Foundations

Study material for Anthropic's foundational Claude certification, aimed at the people the exam is actually for: project managers, business analysts, delivery leads, and other professionals who use Claude at work without writing code.

The exam's one big idea, which every domain guide here comes back to: **it tests judgment, not memorized features.** Almost every question is a workplace scenario with four plausible answers, one of which is a trap that *feels* responsible.

> Independent study material — not affiliated with or endorsed by Anthropic. All practice questions are original, written for this project. None are from the real exam.

## The exam changes on 7 December 2026

From 7 December 2026 the exam follows guide v1.1: **70 items** (60 scored, 10 unscored and unmarked) in 120 minutes, and **six domains** instead of seven. Troubleshooting is no longer its own domain; it is tested inside Domains 1 and 5. Sitting on or before 6 December? The v1.0 guide still applies to you. The full comparison is in [exam-logistics.md](exam-logistics.md).

## The six domains (from 7 December 2026)

The videos and study guides were made against the earlier seven-domain guide. This table shows which v1.1 domain each one now serves.

| # | Domain (v1.1) | Weight | Study guide | Video |
|---|---|---|---|---|
| — | Series intro + 5 exam tips | — | [exam-tips.md](exam-tips.md) | EP 00 |
| — | Why people fail the CCAO-F exam, and how to fix it (bonus) | — | — | bonus, between EP 00 and EP 01 |
| 1 | Task Definition and Prompting | 15% | [domains/01-prompting.md](domains/01-prompting.md), plus [domains/07-troubleshooting-and-optimization.md](domains/07-troubleshooting-and-optimization.md) for Prompt Diagnosis | EP 01, EP 08 |
| 2 | Output Evaluation and Quality Control (the biggest slice) | 20% | [domains/02-output-evaluation.md](domains/02-output-evaluation.md) | EP 02 + EP 03 |
| 3 | Capability, Model, and Context Selection | 15% | [domains/03-product-and-model-selection.md](domains/03-product-and-model-selection.md) | EP 04 |
| 4 | Workflow Design and Integration | 18% | [domains/04-workflow-integration.md](domains/04-workflow-integration.md) | EP 05 |
| 5 | Configuration and Knowledge Management | 15% | [domains/05-configuration-and-knowledge.md](domains/05-configuration-and-knowledge.md), plus [domains/07-troubleshooting-and-optimization.md](domains/07-troubleshooting-and-optimization.md) for Configuration Lifecycle | EP 06, EP 08 |
| 6 | Responsible Use, Data Protection, and Governance | 17% | [domains/06-governance-risk-responsible-use.md](domains/06-governance-risk-responsible-use.md) | EP 07 |

EP 08 (troubleshooting) was recorded as Domain 7. Its method now belongs to two v1.1 skills: Prompt Diagnosis and Iteration in Domain 1, and Configuration Lifecycle and Degradation in Domain 5.

All 10 videos: **[CCAO-F Exam Prep playlist](https://www.youtube.com/playlist?list=PLFbwN1bk0S4c)**

The **[study notes](https://certprep.cardzo.co.in/learn.html?track=ccao-f)** on the site follow the v1.1 blueprint skill by skill: six domains, 21 skills.

## Practice

- [Episode questions](practice/episode-questions.md) — the eight worked questions from the series, with full trap analysis.
- [Mock exam](practice/mock-exam.md) — 30 original questions spread across the six v1.1 domains. Answers and explanations in [mock-exam-answers.md](practice/mock-exam-answers.md).
- **[Interactive exam player](https://certprep.cardzo.co.in/ccao-f/practice/mock-exam-player.html)** — the same 30 questions as a timed exam simulator (60:00 countdown, strikethrough, flag-for-review, per-domain results). Opens straight in the browser; nothing to install. To rehearse the pace of the exam from 7 December (about 1 min 43 s an item), add `?min=51` to the address. ([source](practice/mock-exam-player.html))

## Final revision

- [Recap deck (PDF)](assets/ccaof-recap-deck.pdf) — revision slides built for the night before, laid out in the earlier seven-domain order; read the troubleshooting slides as part of Domains 1 and 5. Editable [PPTX](assets/ccaof-recap-deck.pptx) included.
- [Exam tips](exam-tips.md) — five judgment habits that outscore memorization, and the pacing for 70 items.
- [Exam logistics](exam-logistics.md) — format, passing score, what changed on 7 December 2026, booking and retakes (with an as-of date).

## A note on product facts

Claude's features and model names change over time. The study guides deliberately teach durable judgment rules from Anthropic's published guidance rather than version numbers, prices, or limits — those go stale, and the v1.1 exam guide says its items do not require recall of them. When in doubt, check [Anthropic's documentation](https://docs.claude.com).
