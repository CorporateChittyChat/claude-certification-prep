# Domain 1 · Solution Design and Architecture

*Independent study notes, not affiliated with, endorsed by or approved by Anthropic. 18% of the CCAR-P exam from 7 December 2026 (exam guide v1.1). Product facts (limits, prices, parameters, beta headers) are as of December 2026: check them at [docs.claude.com](https://docs.claude.com). The judgement is the durable part.*

One idea runs through the domain: **decide each part on its own stated facts, and put any rule that must hold into code, tools or data, not into a prompt.** The wrong answers reach for the bigger model, the more impressive pattern, or the option with the least hosting.

## The six moves

### Move 1 · Claude, collaborative or people, one component at a time (1.1)

Split the process into components before you think about Claude. Give each one an assignment:

| Assignment | Meaning | Tool Claude gets |
|---|---|---|
| **Delegated to Claude** | Claude's result takes effect with no per-item human approval | A tool that takes effect |
| **Handled collaboratively** | Claude drafts or recommends; a named person decides first | A tool that only proposes, or queues an action for a person to release |
| **Retained by humans** | A person does it and decides | No tool that does it; at most a hand-off tool |

Justify each with three tests. **Reversibility:** can a wrong result be undone, judged by what has **left the organisation** (you can fix the record of a letter, not the letter). **Stakes:** the cost if nobody catches it, counting the next step (a person who decides later, before anything leaves, turns an early error into a correction). **Accountability:** which named person answers for it, and can they?

- **Delegate** when a wrong result is cheap to undo before harm and its owner can answer through samples and totals. Also when the result is **irreversible but cheap** and **code bounds it the same way every time** (the guide's Sample 3: "constrained deterministically rather than by review"), such as a fixed-template notice sent only to addresses on file.
- **Collaborate** when the result is hard to undo or harmful, or a named person must approve.
- **Retain** when it needs judgement, a relationship or knowledge only a person has. If nothing else fits, a person decides first.

First guide from AI Fluency's 4D framework (Delegation): simple but time-consuming work suits Claude, uncertain work suits a thinking partner, work short of information needs data first, critical judgement may stay exclusively human. Its terms map across: Automation and Agency are delegated, Augmentation is collaborative, work reserved for human execution is retained.

**Not a model job.** Before the three tests, ask whether a model belongs on the component at all. A rule that fully decides the result goes to code; a hard deadline of tens of milliseconds (scoring a card payment) stays with a scoring model or rules engine; lookup across millions of records is a search index or database. Claude can sit beside them: a written reason for each flag, a query built from a question, a summary of the hits.

The **AI Fluency four Ds** (checked on Anthropic Academy, December 2026): **Delegation** (what work goes to AI), **Description** (communicating goal, context and format), **Discernment** (judging output critically), **Diligence** (responsible use, data care, owning the result). Architect's mapping: the delegation map, the prompt and tool descriptions, evaluation and output checks, governance. Stems may use the labels; the three tests still decide.

Accountability never moves. Anthropic's commercial terms make the customer decide whether outputs fit its purpose and where people review them. The Usage Policy requires a **qualified person**, with authority to change it, to meaningfully review a **High-risk AI Recommendation** (legal advice to an individual is one example) before anyone relies on it or acts on it. Collaboration with a rubber-stamp reviewer is delegation by accident; delegated work still needs samples and totals, because outputs vary run to run.

The tool list is the control: a prompt rules block guides but enforces nothing. For payments, give a tool that **queues** a payment and none that moves money. Against **indirect prompt injection**: least privilege; untrusted text inside a **tool result**, never the system prompt or a plain user text block; a tool description naming the content; a JSON wrapper; and a system prompt stating that tool content is untrusted and never overrides it.

> **The exam trap:** delegating everything Claude does well; keeping every money step with people, even steps that only prepare work; letting Claude act and sampling weekly for a costly action that cannot be undone; assuming Claude or Anthropic answers for a delegated result.

### Move 2 · Six stages, and the part that breaks first (1.2)

| Stage | Must contain |
|---|---|
| Input | Validation, normalisation, PII handling before any model |
| Context assembly | Retrieval, memory, prompt; **fetch only what the verified requester may see** |
| Processing | Augmented call, workflow or agent loop; timeouts, retries with **backoff**, **idempotent** side effects |
| Output | Schema validation, **business-rule checks** (schema-valid is not business-valid), guardrail screening, a failure path |
| Delivery | Sync reply, async job, event, or a draft for human review |
| Feedback | User feedback, evaluation on sampled real traffic, monitoring, routed to the next change |

The guide's four parts fold context assembly into processing and delivery into output. Every failure mode gets a **degraded path** (hand-off queue, stored answer, honest error); a silent empty answer is the worst case. Size checks by **blast radius**.

Map each stated requirement to a stage; no stage, no pass. **Scalability:** rate limits count **requests, input tokens and output tokens per minute per model class**, shared by the **whole organisation**; over a limit, or after a sharp rise, you get **429**. Tokens read from the cache do not count towards the default input-token limits. **Message Batches** have their own limits, cost half and expire after **24 hours**. People have capacity too. **Maintainability:** volatile rules in data read by context assembly and the output check; evaluation before release; prompts and responses visible. **Access control:** in code; anything in the context can surface in the output, and prompts leak.

Fails first: under load, the stage with least spare capacity (count shared limits, rises, staff, retries); under a trust condition, the earliest stage handing untrusted text **more data** (fetching by a typed reference) or **more power** (holding a refund tool).

> **The exam trap:** "raise the rate limits" when reviewers are the bottleneck; "a bigger model" when nobody can measure quality (add validation and feedback); access control in the system prompt; schema-valid output sent straight downstream.

### Move 3 · Simplest pattern; justify the boundary (1.3)

**Augmented LLM** (one call plus retrieval, tools, memory), **workflow** (predefined code paths), **agent** (Claude steers its own loop; code sets tools, environment, stop limit; needs **sandbox, guardrails, observability**). **Skills:** a folder of `SKILL.md`, scripts (deterministic; only output enters context) and reference files; only name and description load until needed; on the API, requests name their Skills, every workspace member can use a custom Skill, and a request can **pin a version**. Use your own or Anthropic's Skills; read every file of any other.

| Cue | Pattern |
|---|---|
| Fixed ordered steps, checks between | Prompt chaining with gates |
| Distinct, classifiable kinds of input | Routing |
| Independent parts / several attempts | Parallelisation: sectioning / voting |
| Subtasks unknown before the run | Orchestrator-workers |
| Written criteria, measurable gain per round | Evaluator-optimizer |
| No cue | Augmented LLM |

Step up a tier only for a **named requirement**. Constraints decide: **reuse** (several teams: a Skill), **governance** (workflows audit per run; a pinned Skill changes in one place), **risk** (higher risk, fewer decisions for Claude), latency (each chain step adds time). **Boundary:** rule-decided values to code or a Skill script; free-text judgement to Claude; accountable decisions to people.

> **The exam trap:** an agent for fixed steps; chaining for kinds of input; evaluator-optimizer with no criteria; one big prompt where each stage needs a check; a Skill "for reuse" with one consumer; Claude computing a fee.

### Move 4 · Multi-agent: boundaries, control flow, synthesis (1.4)

Worth it for breadth-first work (independent directions or units, more than one window); bad when agents share context or need each other mid-run. Agents use about **4x** a chat's tokens, multi-agent about **15x**. Split for a measured quality gain, a task one context cannot hold, parts needing separate checks, or parts needing different permissions.

A non-fork subagent starts **empty**: its **brief** carries objective, output format, tools and sources, and task boundaries. (Claude Code docs, November 2026: a **fork** copies the conversation; **SendMessage** reaches named agents.) **Fixed decomposition** (chaining, sectioning) for repeatable work; **dynamic** (orchestrator-workers) for open work. Axes: stage, section, perspective, specialism. **Attention dilution** needs a local pass per unit plus a separate **integration pass**.

| Place | Failures |
|---|---|
| Task boundaries | Narrow decomposition; duplicated work |
| Control flow | Wrong order; one slow agent stalls a waiting coordinator; effort mismatch (50 subagents for a simple query; use one agent, 3 to 10 tool calls; SDK caps on nesting, concurrency, spend) |
| Result synthesis | Lost attribution; no integration pass; missing result not marked |

**Tool sprawl.** One agent whose tool list grows across unrelated domains loses selection accuracy (most errors pick another domain's tool) and pays for every definition on every request. Split by specialism: a subagent per domain with a short tool list and only its own credentials, dispatched by code when the domain is already known. A **router call** that trims one agent's list adds a model call per request and keeps every credential in one place. Keep one agent when single tasks need several domains' tools at once.

**Observability:** log each agent's brief, tool calls, output and cost; `parent_tool_use_id` marks subagent messages in the Agent SDK. **Error recovery:** save results and **checkpoint**, resume not restart; retry in code and tell the agent; **gates** between stages; the coordinator **names the missing part**.

> **The exam trap:** "more subagents" or "a larger model" for gaps and duplicates (fix the briefs); a router call or a bigger model for tool sprawl across domains (split by specialism); assuming subagents see the coordinator's conversation; free-text hand-offs; full restarts.

### Move 5 · Ceilings cut, outcomes rank (1.6)

Pillars: **efficiency** (same outcome, less input), **transformation** (new capability), **productivity** (people do more and better), **solution cost** (per completed task, against the baseline), **performance SLAs** (latency, availability, quality). Capability new? Transformation. Existing, Claude does it? Efficiency. Claude helps people? Productivity.

Models: test on your own evaluation set; start cheap and upgrade on a measured gap, or start strongest on a complex task and step down; compare **cost per completed task**. Caching: cached reads at least **90%** cheaper, faster first token on long prompts, static content first. Batching: **half** price, results within **24 hours**, never on the request path. SLAs: split the **p95** budget per stage; the standard tier is **best-effort**, so availability needs a fallback; a quality floor needs evaluation in the feedback loop.

Remove every option over a ceiling (or under a floor), measure the rest on the stated pillar, take the largest. Proposals: name the pillar, find the baseline, start narrow, fund the largest gain for its cost. Value case: baseline, then a **value hypothesis** (pillar, metric, target, measurement).

> **The exam trap:** the biggest outcome over the ceiling; batching for interactive use; existing work called transformation; a do-anything assistant instead of the named workflow; no pillar or no measurement.

### Move 6 · Constraints remove, trade-offs justify (1.7)

| Surface | Data processor | Residency |
|---|---|---|
| Claude API | Anthropic | `inference_geo` `us` or `global` (default), Claude 4.6 and later only; workspace geo fixed at creation, `us` only |
| Claude Platform on AWS | Anthropic | `inference_geo`; the workspace's AWS region does not pin inference. Not Bedrock |
| Claude Models on Google Cloud (Anthropic managed) | Anthropic | `inference_geo`. Not Vertex AI |
| Amazon Bedrock | AWS | Regional endpoint or inference profile (US, EU, Japan, Australia); global endpoint routes everywhere; zero operator access; model IDs carry an `anthropic.` prefix |
| Google Vertex AI | Google Cloud | Endpoint URL sets the region |
| Microsoft Foundry | Anthropic (Azure Marketplace billing) | Azure-hosted US Data Zone Standard: US only |

Runtimes: **Messages API loop** (stateless; resend history; client tools in your app), **self-hosted Agent SDK** (a `claude` CLI subprocess with shell, working directory, session files), **headless Claude Code** (`claude -p`), **Managed Agents** (beta header `managed-agents-2026-04-01`; cloud environment or self-hosted sandbox; offered on the Claude API, Bedrock in some AWS regions, Claude Platform on AWS and Anthropic-managed Claude Models on Google Cloud, not on Vertex AI). Self-hosted Claude Managed Agents runs the whole service on your infrastructure, yet each model request still sends history and tool results to Anthropic by default.

- **Residency:** `inference_geo` cannot pin the EU. Managed Agents sends history and tool results to its service even with a self-hosted sandbox; Anthropic stores memory store contents.
- **Compliance:** Managed Agents is not ZDR or HIPAA BAA eligible (self-hosted CMA is the ZDR exception). Claude Code: ZDR on a Commercial organisation's API keys when that organisation has a ZDR arrangement; outside HIPAA readiness. The Agent SDK runs Claude Code, so read its coverage the same way and confirm it. Foundry: HIPAA with a BAA plus the Azure subscription's HIPAA configuration. HIPAA readiness includes Claude Platform on AWS (and, per Anthropic's retention page, Anthropic-managed Claude Models on Google Cloud), not Bedrock or Vertex AI, which follow their own compliance documents.
- **Models and ownership:** per-surface model lists and retirement dates; Bedrock RPM limits via AWS Support; self-hosting means you run containers, store and sandbox.

Trade-offs: **latency** (`--bare` skips hooks, skills, plugins, MCP servers, CLAUDE.md and more, and ignores the subscription login), **features** (Bedrock: no Message Batches, Files API, server-side tools, Agent Skills, MCP connector or programmatic tool calling; Foundry: Agent Skills only on an Anthropic-hosted deployment), **hosting** (start 1 GiB RAM, 5 GiB disk, 1 CPU per SDK agent), **session state** (local transcripts die with the container: use a **SessionStore** and resume by session ID), **sandboxing**, **data custody**.

> **The exam trap:** least hosting over a broken constraint; "a self-hosted sandbox keeps session data on our network"; `inference_geo` for the EU; the Bedrock global endpoint for a pinned region; Message Batches on Bedrock; Claude Platform on AWS taken for Bedrock.

## Remember

- Assign the parts, not the process. The tool list is the control.
- Accountability stays with the customer; High-risk AI Recommendations need a qualified person first.
- Output is untrusted until validated. No feedback loop, no measurable quality.
- Fails first: least spare capacity under load; first extra data or power under a trust condition.
- No cue, no pattern. Rules to code, text judgement to Claude, accountable decisions to people.
- Fix the briefs, keep the sources, save the state, name the gap.
- Ceilings cut first, outcomes rank second. Cache the repeated prefix; batch what can wait.
- `us` or `global` is not a region list. Your sandbox, their transcript.

## Practice

Worked question: [Q1, three library services, one set of fines rules](../practice/episode-questions.md#q1--domain-1-three-library-services-one-set-of-fines-rules).
