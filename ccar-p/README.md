# CCAR-P: Claude Certified Architect – Professional

Study material for Anthropic's senior architect certification. The [CCAR-F track](../ccar-f/) asks whether you know the right mechanism; this one gives you several sound mechanisms and a constraint, and asks which one an accountable architect would choose. The notes follow the exam guide that applies from 7 December 2026: seven domains and 39 skills, one lesson per skill. Videos are being recorded and will be added lesson by lesson.

## Where the material lives

- **Study notes:** [learn.html?track=ccar-p](https://certprep.cardzo.co.in/learn.html?track=ccar-p): every skill with its lesson, decision tables, what to know and the exam traps.
- **Journey:** [path.html?track=ccar-p](https://certprep.cardzo.co.in/path.html?track=ccar-p): the lessons in order with time estimates, readiness and the completion certificate.
- **Flashcards:** [flashcards.html?track=ccar-p](https://certprep.cardzo.co.in/flashcards.html?track=ccar-p), with a printable [traps sheet](https://certprep.cardzo.co.in/flashcards.html?track=ccar-p&mode=traps).
- **Practice:** [worked questions](practice/episode-questions.md) (one per domain), a 70-question [mock exam](practice/mock-exam.md) at the real exam's length with [answers](practice/mock-exam-answers.md), and the timed [player](https://certprep.cardzo.co.in/ccar-p/practice/mock-exam-player.html).
- **Exam facts:** [exam-logistics.md](exam-logistics.md) and [exam-tips.md](exam-tips.md).

## Domains and study guides

| Domain | Weight from 7 December | Study guide | Lessons |
|---|---|---|---|
| 1. Solution design and architecture | 18% | [01-solution-design-and-architecture.md](domains/01-solution-design-and-architecture.md) | 1.1, 1.2, 1.3, 1.4, 1.6, 1.7 |
| 2. Claude models, prompting and context engineering | 13% | [02-models-prompting-and-context.md](domains/02-models-prompting-and-context.md) | 2.1 to 2.6 |
| 3. Integration | 21% | [03-integration.md](domains/03-integration.md) | 3.1 to 3.5, 3.7, 3.8, 3.9 |
| 4. Evaluation, testing and optimisation | 17% | [04-evaluation-testing-and-optimisation.md](domains/04-evaluation-testing-and-optimisation.md) | 4.1, 4.2, 4.7, 4.3, 4.4, 4.5, 4.8 |
| 5. Governance, safety and risk management | 16% | [05-governance-safety-and-risk.md](domains/05-governance-safety-and-risk.md) | 5.1, 5.6, 5.2, 5.3, 5.4, 5.5 |
| 6. Stakeholder communication and lifecycle management | 7% | [06-stakeholder-communication-and-lifecycle.md](domains/06-stakeholder-communication-and-lifecycle.md) | 6.3, 6.2, 6.4 |
| 7. Developer productivity and operational enablement | 8% | [07-developer-productivity-and-enablement.md](domains/07-developer-productivity-and-enablement.md) | 7.1, 7.2, 7.4 |

Lesson numbers follow the exam guide's task numbers, so some numbers are skipped and a few lessons come out of numeric order, as they do in the guide.

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. Exam details change; confirm the current exam guide before you book.

**As of 4 December 2026**, read from Anthropic's exam guide version 1.1, effective 7 December 2026: https://anthropic-partners.skilljar.com/claude-certified-architect-professional-certification

## Which guide applies to you

- **Sitting on or before 6 December 2026:** the earlier guide (63 items, the "through 6 December" weights below).
- **Sitting on or after 7 December 2026:** version 1.1 (70 items, the new weights and skills below).

If you move a booking across 7 December, the guide you prepare from changes with it. Go by the date you actually sit.

## Exam facts from 7 December 2026

| | |
|---|---|
| Items | 70: 60 scored and 10 unscored. The unscored items are not marked, so answer every one |
| Item format | Scenario-based multiple choice. Each item says how many responses to select |
| Length | 120 minutes, about 1 minute 43 seconds per item (it was about 1 minute 54 seconds with 63 items) |
| Passing score | 720 on a scale of 100 to 1,000 |
| Fee | $175 USD per attempt |
| Prerequisites | None. Architect – Foundations is recommended preparation, not a requirement |
| Validity | 12 months |
| Delivery | Proctored by Pearson: online or test centre |

Pacing that fits the new length: aim to finish a first pass in about 112 minutes and keep 8 for flagged items.

## What changed in the blueprint

| Domain | Through 6 December | From 7 December |
|---|---|---|
| 1. Solution Design and Architecture | 17% | 18% |
| 2. Claude Models, Prompting, and Context Engineering | 13% | 13% |
| 3. Integration | 19% | 21% |
| 4. Evaluation, Testing, and Optimization | 16% | 17% |
| 5. Governance, Safety, and Risk Management | 14% | 16% |
| 6. Stakeholder Communication and Lifecycle Management | 14% | 7% |
| 7. Developer Productivity and Operational Enablement | 7% | 8% |

Integration is now the largest domain. Stakeholder communication halves, but architecture decision records, runbooks and handoff gaps are still tested. Move study time towards integration, governance and evaluation.

## The skills from 7 December, in our words

**1. Solution design and architecture (18%)**
- Decide which steps of a business process go to Claude, stay with people or are shared, and justify each by reversibility, stakes and accountability.
- Judge an end-to-end architecture against scalability, maintainability and access-control needs, and name the part that fails first.
- Choose among workflow, agentic, augmented-LLM and Skills-based patterns.
- Find where an orchestrator and subagent split will fail: task boundaries, control flow or result synthesis.
- Pick the option with the best measurable business outcome under a cost or SLA ceiling.
- Choose the deployment surface (Anthropic API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry) and the agent runtime (a Messages API loop, a self-hosted Agent SDK or headless Claude Code, Claude Managed Agents) under residency, compliance, model-availability and ownership constraints.

**2. Claude models, prompting and context engineering (13%)**
- Select the model tier that meets every binding latency, cost and quality constraint.
- Diagnose an underspecified system prompt and revise it without over-constraining.
- Match the prompting technique to the failure: zero-shot, few-shot, prompted reasoning versus native thinking, structured output.
- Find where tokens can be saved from context composition and caching behaviour.
- Place cache breakpoints so stable content comes before changing content, and package reusable parts.
- Allocate reasoning effort and pick a context lifecycle strategy: context editing, the memory tool or compaction.

**3. Integration (21%)**
- Apply least privilege to an agent's tool connections.
- Find credential exposure and privilege escalation in an integration design.
- Relieve the binding constraint, accuracy or latency, at least cost to the other.
- Find the monitoring gap that let a failure go unnoticed.
- Choose a retrieval architecture: a pre-built RAG pipeline, agentic search with tools, or the full corpus in context.
- Choose the connection mechanism: MCP, a direct API or CLI, or an agent-to-agent handoff.
- Choose progressive discovery or loading everything up front.
- Specify the reliability control: rate-limit handling, retry and backoff, idempotency for tools with side effects, or fallback routing, without creating duplicate effects.

**4. Evaluation, testing and optimisation (17%)**
- Name the metric or grading target an evaluation suite was missing after a failure reached production.
- Derive an evaluation and its success criterion from the business process it must support.
- Correct an LLM-as-judge that disagrees with human review: position, verbosity, self-preference and judge drift.
- Design a comparison of two configurations with enough trials per case to separate the effect from run-to-run variance.
- Isolate a root cause from logs and traces: prompt, retrieval, hallucination, tool or subagent error, or model mismatch.
- Find where cost or latency concentrates, cache hit rates included, and reduce it above the quality floor.
- Manage a model version migration: pin, re-tune prompts, re-baseline evaluations or defer.

**5. Governance, safety and risk management (16%)**
- Place the guardrail that closes a misuse path without harming legitimate use.
- Control the injection surface: retrieved documents, tool results, MCP server responses and third-party Skills.
- Rank deployment risks by exposure.
- Place human-in-the-loop checkpoints before irreversible or high-stakes actions without stalling acceptable-risk paths.
- Choose the controls that evidence a compliance obligation: residency, retention and zero data retention, PII redaction, audit logging, tenant isolation.
- Tell data bias from prompt-framing bias and evaluation-design bias, and mitigate at the source.

**6. Stakeholder communication and lifecycle management (7%)**
- Spot a commitment in discovery notes or a draft SLA that the architecture cannot meet.
- Revise an architecture decision record so the trade-off and residual risk are explicit.
- Find what is missing from an operational handoff package.

**7. Developer productivity and operational enablement (8%)**
- Package and distribute a Claude Code workflow across an organisation: plugin contents, marketplace and managed settings, and what is enforced centrally.
- Configure the Agent SDK or Claude Code for a team: permission modes, hooks, subagent definitions, headless and CI operation.
- Keep human ownership of AI-generated code.

## Before you start

The [CCAR-F track](../ccar-f/) covers the foundations the Professional guide recommends: agent loops, orchestration, tools and MCP, Claude Code configuration, structured output and reliability. If any of those feel shaky, work through it first.
