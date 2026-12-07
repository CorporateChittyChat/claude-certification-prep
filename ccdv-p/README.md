# CCDV-P: Claude Certified Developer – Professional

Study material for Anthropic's senior developer certification. The [CCDV-F track](../ccdv-f/) teaches the mechanisms: the agent loop, tools, MCP, Claude Code, structured output. This one starts from systems already in production. It shows you a running service, a trace or a set of numbers, and asks which action deals with the cause. The notes follow the CCDV-P curriculum (exam guide v1.0, November 2026): eight domains and 25 lessons. Videos are being recorded and will be added lesson by lesson.

## Where the material lives

- **Study notes:** [learn.html?track=ccdv-p](https://certprep.cardzo.co.in/learn.html?track=ccdv-p): every lesson with its decision tables, code where it helps, what to know and the exam traps.
- **Journey:** [path.html?track=ccdv-p](https://certprep.cardzo.co.in/path.html?track=ccdv-p): the lessons in order with time estimates, readiness and the completion certificate.
- **Flashcards:** [flashcards.html?track=ccdv-p](https://certprep.cardzo.co.in/flashcards.html?track=ccdv-p), with a printable [traps sheet](https://certprep.cardzo.co.in/flashcards.html?track=ccdv-p&mode=traps).
- **Practice:** [worked questions](practice/episode-questions.md) (one per domain), a 70-question [mock exam](practice/mock-exam.md) at the real exam's length with [answers](practice/mock-exam-answers.md), and the timed [player](https://certprep.cardzo.co.in/ccdv-p/practice/mock-exam-player.html).
- **Exam facts:** [exam-logistics.md](exam-logistics.md) and [exam-tips.md](exam-tips.md).

## Domains and study guides

| Domain | Weight | Study guide | Lessons |
|---|---|---|---|
| 1. Advanced agent architecture and orchestration | 17% | [01-agent-architecture-and-orchestration.md](domains/01-agent-architecture-and-orchestration.md) | 1.1 to 1.4 |
| 2. Production integration, reliability and knowledge grounding | 20% | [02-integration-reliability-and-grounding.md](domains/02-integration-reliability-and-grounding.md) | 2.1 to 2.4 |
| 3. Observability and production monitoring | 12% | [03-observability-and-monitoring.md](domains/03-observability-and-monitoring.md) | 3.1 to 3.3 |
| 4. Advanced debugging and incident response | 10% | [04-debugging-and-incident-response.md](domains/04-debugging-and-incident-response.md) | 4.1, 4.2 |
| 5. Evaluation engineering and quality assurance | 12% | [05-evaluation-engineering.md](domains/05-evaluation-engineering.md) | 5.1 to 5.3 |
| 6. Cost and latency optimisation at scale | 8% | [06-cost-and-latency.md](domains/06-cost-and-latency.md) | 6.1, 6.2 |
| 7. Runtime guardrails and production security | 11% | [07-guardrails-and-security.md](domains/07-guardrails-and-security.md) | 7.1 to 7.3 |
| 8. Agent fleet operations for software delivery | 10% | [08-agent-fleet-operations.md](domains/08-agent-fleet-operations.md) | 8.1 to 8.4 |

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. Exam details change; confirm the current exam guide before you book.

**As of 7 December 2026**, the exam facts below come from the CCDV-P curriculum, which cites the exam guide v1.0 (November 2026). Confirm them on Anthropic's certification page before you book: https://anthropic-partners.skilljar.com/page/partner-certifications

## Exam facts

| | |
|---|---|
| Questions | 70 |
| Length | 120 minutes, about 1 minute 43 seconds per question |
| Passing score | 720 on a 1,000-point scale |
| Fee | $175 USD |
| Validity | 12 months |
| Delivery | Pearson VUE: online proctored or at a test centre |
| Audience | Engineers who own Claude systems in production: senior and staff developers, platform and SRE engineers, and solutions engineers |

Pacing: aim to finish a first pass in about 110 minutes and keep 10 for flagged questions.

## The skills, in our words

**1. Advanced agent architecture and orchestration (17%)**
- 1.1 Judge production multi-agent designs: orchestration patterns, supervisor and worker hierarchies, parallel dispatch, delegation and context-isolation boundaries, communication between agents, failures between agents, and approval flows with a person in the loop.
- 1.2 Keep long-running agents alive through interruption, restart and a model version change: session persistence, checkpoints, resumability and memory patterns.
- 1.3 Decide from production cost, reliability and quality data whether a running system should move between workflow and agent patterns, and choose the harness, the framework and the reusable patterns a team builds from.
- 1.4 Choose a context policy for agents near their context limit or cost ceiling: compaction, context editing, persistent memory, cache-safe instruction changes mid-conversation, and keeping large tool catalogues out of the window.

**2. Production integration, reliability and knowledge grounding (20%)**
- 2.1 Design resilience for Claude integrations: retries and backoff, circuit breakers, graceful degradation, and fallbacks across models, regions and platforms that tell rate limits, refusals and context-window stops apart and respect what each platform supports.
- 2.2 Plan throughput: rate-limit strategy, queueing and backpressure, batch pipelines, quotas and isolation between tenants, capacity planning, and which of rate limits, token throughput or batch economics is the binding constraint.
- 2.3 Operate MCP servers and change safely: remote deployment and authentication, tool and schema versioning, migration testing against behaviour changes, configuration parity across platforms, gateways and routing, prompt versioning, and progressive rollout with rollback.
- 2.4 Choose and diagnose retrieval for grounded answers: agentic search against RAG, chunking and embeddings, hybrid search and reranking, citations, declared uncertainty and confidence signals, and finding which stage lost the right passage.

**3. Observability and production monitoring (12%)**
- 3.1 Instrument Claude systems for debugging under privacy rules: traces of agent loops and tool calls, token and cost metrics, cache diagnostics, traceable grounding and reasoning, structured log events, and what content to capture under zero data retention.
- 3.2 Turn production signals into SLIs, SLOs, alerts and dashboards, including token and cost telemetry, and detect quality drift, behaviour regressions and unusual usage, including after a model update.
- 3.3 Analyse trace data at volume with sampling, aggregation and failure cohorts to find and size problems no single trace shows.

**4. Advanced debugging and incident response (10%)**
- 4.1 Locate where a complex failure started (model output, harness, tool or data), across multi-turn, multi-agent and non-deterministic runs, with refusals and grounding failures as classes of their own.
- 4.2 Run an incident on an LLM system: triage, mitigation, rollback and communication, then turn it into regression evals, monitoring coverage and postmortem findings.

**5. Evaluation engineering and quality assurance (12%)**
- 5.1 Design offline evaluation: golden sets, regression suites, behaviour checks, CI/CD gates, retrieval precision and groundedness, release criteria for prompt, model and agent changes, and keeping the suite valid against contamination, saturation and coverage gaps.
- 5.2 Judge an LLM judge against human labels: calibration, rubric design, bias and position effects, agreement between raters, and drift across model versions.
- 5.3 Measure quality on live traffic: sampling, A/B tests, feedback loops, and metrics matched to the task type (extraction, generation, agentic, retrieval-grounded).

**6. Cost and latency optimisation at scale (8%)**
- 6.1 Optimise a fleet's cost from usage data: cost models and forecasts, routing and cascades across the model family, caching and its diagnostics, batch against real time, and budgets enforced per tenant.
- 6.2 Profile latency against a target: time to first token against total time, streaming, parallel tool calls, cache checkpoints and effort settings.

**7. Runtime guardrails and production security (11%)**
- 7.1 Layer guardrails to an agent's risk: input and output filters, PII redaction, policy enforced in hooks, prevention of destructive actions, sandboxes, approval gates, refusal handling and safety fallbacks, deterministic checks before irreversible actions, and tuning false positives against false negatives.
- 7.2 Analyse and defend the attack surface of agents that read untrusted content: prompt injection, tool and memory poisoning, exfiltration paths, unsafe autonomy, the risky combination of private data, untrusted input and outbound channels, defence in depth, red-team design and secure MCP configuration.
- 7.3 Apply identity and secrets practice: agent identity, workload identity federation in place of static API keys, secret management, least-privilege tool permissions and audit logs of security-relevant actions.

**8. Agent fleet operations for software delivery (10%)**
- 8.1 Fan large engineering tasks out to parallel agents on isolated worktrees: decomposition, merge and conflict strategy, and diagnosing fleet failures from telemetry.
- 8.2 Run verification when generation outpaces review: AI code review in shadow mode, calibration against human review before it gates merges, and the design of human oversight.
- 8.3 Run agents unattended toward goals, on schedules or in response to events such as CI/CD incidents, with checkpoints, notifications and escalation.
- 8.4 Configure coding agents across an organisation: managed settings and policies, MCP allowlists, telemetry, gateway routing, and the quality and safety checks a prompt, Skill or MCP server must pass before other teams use it.

## Before you start

The [CCDV-F track](../ccdv-f/) covers the foundations this exam builds on: the agent loop, tool design, MCP, Claude Code configuration, prompting, structured output and the basics of evaluation. The CCDV-P lessons refer back to them. If any of those feel shaky, work through the matching CCDV-F domain first.
