# CCDV-P exam logistics

**As of 7 December 2026**, read from the CCDV-P curriculum, which cites Anthropic's exam guide v1.0 (November 2026). These details change. Always confirm against the certification page before booking: https://anthropic-partners.skilljar.com/page/partner-certifications

| | |
|---|---|
| Certification | Claude Certified Developer – Professional (CCDV-P) |
| Questions | 70 |
| Length | 120 minutes, about 1 minute 43 seconds per question |
| Passing score | 720 on a 1,000-point scale |
| Fee | $175 USD |
| Validity | 12 months |
| Delivery | Pearson VUE: online proctored or at a test centre |
| Audience | Engineers who own Claude systems in production: senior and staff developers, platform and SRE engineers, and solutions engineers |

**What these notes do not state:** how many questions are scored, how many responses each question asks for, prerequisites, and the booking, rescheduling and retake rules. Read them on the certification page and in the exam guide when you book. [The CCDV-F logistics](../ccdv-f/exam-logistics.md) show how those rules read for the Foundations exam.

## The eight domains

| Domain | Weight | About how many of 70 |
|---|---|---|
| 1. Advanced Agent Architecture and Orchestration | 17% | 12 |
| 2. Production Integration, Reliability, and Knowledge Grounding | 20% | 14 |
| 3. Observability and Production Monitoring | 12% | 8 |
| 4. Advanced Debugging and Incident Response | 10% | 7 |
| 5. Evaluation Engineering and Quality Assurance | 12% | 8 |
| 6. Cost and Latency Optimization at Scale | 8% | 6 |
| 7. Runtime Guardrails and Production Security | 11% | 8 |
| 8. Agent Fleet Operations for Software Delivery | 10% | 7 |

The counts are our arithmetic from the weights, rounded; the real paper may differ by a question or two. Integration, reliability and grounding is the largest domain, then agent architecture. Cost and latency is the smallest, but caching, batching, routing and effort also turn up inside questions from other domains.

There are 25 lessons across the eight domains. The [study notes](https://certprep.cardzo.co.in/learn.html?track=ccdv-p) have one lesson per task in the guide, numbered the same way.

## What the format means for how you study

Seventy questions in 120 minutes is a little under two minutes each. Do not let one hard question eat your time: answer, flag and move on.

The Professional exam is pitched above Foundations. Foundations asks whether you know what a mechanism does. Professional shows you a system already in production, gives you evidence (a trace, token counts, a stop reason, an error type, eval scores, a red-team result) and asks which of four actions deals with the cause. Each of the four is a real technique. The evidence decides which one fits.

So practise reading evidence. For every worked question and mock item, name the failure class before you look at the options: a rate limit, a length stop, a refusal, a cache miss, a retrieval miss, an injection path, an uncalibrated judge. Then check which option acts on that class at the boundary where it happens.

720 on a 1,000-point scale means you can miss questions and still pass. Choose your best answer, flag it and move on.

## Before you book

- Sit the [mock exam](practice/mock-exam-player.html) under time: 70 questions in 120 minutes, the same length and pace as the real exam.
- Check your weakest domain on the [learning path](https://certprep.cardzo.co.in/path.html?track=ccdv-p) and revisit it before booking.
- Exam content is confidential. You accept a non-disclosure agreement before the exam starts. Nothing in this project reproduces exam items.

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.
