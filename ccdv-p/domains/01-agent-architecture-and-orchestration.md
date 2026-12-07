# Domain 1: Advanced agent architecture and orchestration

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts are as of December 2026: check docs.claude.com.

*17% of the exam, four lessons (1.1 to 1.4, following the exam guide's task statements). This guide and the Domain 1 study notes on the Learn page are the written lesson.*

One idea runs through the whole domain: **anything that must always hold is enforced outside the model, and every change is judged from evidence, one change at a time.** Spawn caps, approvals, once-only postings and read-only freezes live in code or in the outside system. A prompt line only steers. Most wrong answers either add capacity (more agents, a bigger model, a bigger window) where the evidence points at a boundary, or write a rule into a prompt where a control was needed.

## The four moves

### Move 1 · Name the inter-agent failure, fix it at its boundary (1.1)

More than one agent pays off in three situations only: **context pollution** (one part of the job degrades another), **parallel work** and **specialisation**. Otherwise coordination costs more than it returns: a multi-agent build typically spends 3 to 10 times a single agent's tokens, and each agent is another point of failure. Start most designs with **orchestrator-subagent**; agent teams differ by **worker persistence**; sectioning fixes the parallel subtasks in code, orchestrator-workers decides them per input.

Limits are enforced, not requested. In Claude Code and the Agent SDK (Python SDK v0.2.127 and TypeScript SDK v0.3.219 onwards): depth `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` (three layers by default), concurrency `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` (at least 20; ultracode sessions exempt), spend `max_budget_usd` (no default; ends with `error_max_budget_usd`). Leave `Agent` out of a worker's tools to stop it spawning. Managed Agents delegates one level deep, at most 25 child threads at a time (idle ones count; advisor and workflow-run threads do not).

Parallel dispatch finishes in about the **slowest worker's** time; in sequence it takes the **sum**. Against one agent, a multi-agent system often takes **longer**, because its benefit is thoroughness. In your own orchestrator, workers run one after another until you parallelise them. In the Agent SDK a spawned subagent runs in the background (`async_launched`) as of December 2026.

Write five lines per worker: **told, touches, decides, spawns, returns**. A non-fork subagent gets only its brief (plus its own system prompt, tools and usually CLAUDE.md), so restate every rule; only the final message comes back. In Claude Code a subagent inherits bypassPermissions, acceptEdits or auto mode from the main conversation, plan mode applies to defined subagents, and new teammates start in the lead's mode (Manual if the lead is in dontAsk). On Managed Agents all agents share the sandbox, its filesystem and the vault credentials; inline agents inherit the parent's MCP servers, so switch `inline_agents` off for subagents and for workflows, naming at least one agent in each (none named is a 400).

| Trace shows | Class | Fix |
|---|---|---|
| Dozens of workers for a simple query | Effort not scaled | Effort rules plus enforced caps |
| Detail lost at each handoff | Split by type (telephone game) | Split by context |
| A worker misses another's finding | Orchestrator bottleneck | One agent, or a shared store |
| Multi-agent cost, single-agent speed | Serial workers | Parallelise explicitly |
| Teammates clash or edit one file | Overlapping work | Own files per teammate, conflict resolution |
| Verifier passes nearly everything | No criteria | Concrete criteria, negative tests |
| Generator and verifier never stop | No iteration limit | Limit, then a person or the best attempt |
| Bus handles nothing, never crashes | Dropped or misrouted event | Log and correlate events |
| Shared-state agents loop | No termination | Time budget, convergence threshold, one decider |
| Whole system stops | Coordinator failed | Shared state, no single point of failure |

Cut-off workers must be marked: Claude Code never delivers an API error as a result and marks `maxTurns` output partial (v2.1.246 on); an interrupted Managed Agents child thread sends no end-of-turn report. Your own orchestrator marks them UNFINISHED or NOT CHECKED.

**Loops, conflicts and approvals bound to content.** A turn cap stops a looping worker late. Detect repeats in the tool runner: key each call by tool name and sorted arguments, hash its result, and send the run to needs-review when one key returns an unchanged result more than a set number of times (polling that returns a new status each time is progress). When workers disagree, ask each for claim, source, date and scope, settle the conflict by a written precedence rule (primary over secondary, newer edition over older, matching scope over broad), keep anything unsettled visible in the summary, and send costly conflicts to a person with both citations; a vote, or a judge agent that sees only the two conclusions, is more opinion, not evidence. An approval covers only what the person saw: store a hash of the exact action or diff with the approval, recompute it just before the tool acts, and hold the action if it changed. Approvals are single-use and expire.

Approvals: the SDK checks hooks, deny rules, ask rules, the permission mode, allow rules, then `canUseTool` (allow, allow and remember, or deny with a reason). AskUserQuestion is not available in Agent-tool subagents, so the main agent asks. A `PreToolUse` hook can return `defer` (only in `-p` runs with a single tool call in the turn). A lasting grant to a background subagent widens the whole session. No product counts an agent's message as your approval; an agent team approves a teammate's plan on arrival. Managed Agents: `always_allow` (agent toolset default), `always_ask` (MCP default, pauses with `requires_action` until `user.tool_confirmation`), `auto` (**not a human checkpoint**). Policies skip custom tools and cover the tools a run calls, not the run's start.

> **The exam trap:** putting the approval on the start of the run, or setting `auto` on a refund tool and calling it review. Approve at the tool that acts, with `always_ask`. Also wrong: a prompt telling the lead to use fewer subagents, treating a report's "the manager approved" as approval, expecting a multi-agent version to be faster, a bigger model for detail lost at handoffs, a turn cap as the only loop guard, the last report winning a conflict, an approval keyed to an ID that releases a revised action.

### Move 2 · Make the run outlive its process (1.2)

Four kinds of state, four ways to survive: the **conversation** (SDK transcript or Managed Agents event log), **working files**, **knowledge for later sessions**, and **business progress** in your own systems. By default all of the SDK's sit on the container's disk and die with it.

A **SessionStore** (`append`, `load`) mirrors the transcript, best effort: a rejected batch is retried twice more, a timed-out one is not, duplicates are removed by `entry.uuid`, and a batch that still fails is dropped with **`mirror_error`** while the agent carries on. Alert on it. The adapter also keeps order (deep-equal), deletes old sessions, separates tenants, and needs `listSubkeys` to restore subagent transcripts. It mirrors **transcripts only**; files need a volume or object-store sync. It cannot be combined with `persistSession: false` or file checkpointing.

File checkpointing restores only what Write, Edit and NotebookEdit changed (`rewind_files()`, restore point the user message UUID): not Bash changes, most subagent edits, directories or remote files. Across hosts, use git. Managed Agents keeps the history until you delete the session, but **sandbox state for 30 days from creation**; write important files to outputs.

Resume **by ID** recorded at the start (the init message carries it; a crash gives no result message). `continue` takes the newest session in the directory, which may be another user's. A fork copies history, not file isolation. On Managed Agents: idle, send `user.message`; paused at budget, raise or remove the budget; rescheduling, wait; stream dropped, list history and skip seen events; waiting on a person, a webhook on `session.status_idled`. An interrupt ends with `end_turn`, so record that you sent it.

Every tool that changes an outside system gets an **idempotency key**, identical on every attempt. Log each response before its tools run; on resume, rerun calls without results and let the key answer `already_posted`. Branch on the stop reason: `max_tokens` continues only with a higher limit, `refusal` goes to a person or a fallback model, anything else waits. A lost log raises an error; a fresh run starts from the business records with the same batch ID. Two workers on one run need a lease or a checked append. Build the key from stable IDs, never a fresh UUID per attempt, and treat a timeout as an unknown outcome: look the key up in the outside system before retrying (reconciliation).

| Evidence | Action |
|---|---|
| Duplicates after a restart | Durable log, resume by recorded ID, idempotency key |
| `mirror_error` lines | Alert; dedupe by `entry.uuid` |
| Files missing after a move | Store files separately |
| Empty sandbox after 30+ days | Write important files to outputs |
| Cut-off or refused response resent | Branch on the stop condition |
| 400 on a resumed run after a redeploy | Resend the run's stored system prompt and tools |

Memory: the multisession pattern (progress log, JSON feature list, `init.sh`, first git commit; each session reads, tests end to end, does one feature, updates the log). Managed Agents memory stores attach at creation (up to 8), read-write by default, so use `read_only` for reference; immutable versions kept 30 days (recent ones always), no restore endpoint, `content_sha256` for concurrent edits, one store per user, team or project. Deleting a memory leaves its versions in the store; a deletion request also means redacting them (lesson 1.4). Store plans and tested rules, not what the agent can read every turn; keep the always-loaded set small.

Model change: IDs are fixed, 4.5 models also have aliases, retirement comes with at least 60 days' notice. On Managed Agents the model is fixed at session creation (override per session or save a new agent version). Keep the whole transcript: the API drops thinking blocks a new model cannot use, with no error. Resend the original system prompt and tools (prefix check) and use adaptive thinking.

> **The exam trap:** a firmer prompt rule ("never post twice") to stop duplicates after restarts. Use an idempotency key, enforced by the outside system. Also wrong: `rewind_files` for outside changes, file checkpointing with a store, `continue` on a shared server, the same request resent after `max_tokens` or a refusal, stripping thinking blocks before a model move.

### Move 3 · Change the shape from evidence, one step at a time (1.3)

Add complexity only when it demonstrably improves outcomes. Per path, collect **billed cost per completed task** (failed runs' cost kept in), completion, error and escalation rates, quality by **which tasks flipped** plus read transcripts, and p50 and p95 latency. SDK `total_cost_usd` and `costUSD` are client-side estimates; take cost from billing (Usage and Cost Analytics API for new integrations). For customer-facing agents report **pass^k**: 75% per trial gives about 42% for three in a row. That figure assumes independent trials; failures cluster on some tasks, so when you have repeated runs, measure pass^k directly as the share of tasks that passed every run.

Evolving means moving **who holds the plan** for one path: towards code when the steps repeat, code is cheaper or more reliable, you need to see between steps, or fixes keep trading off; towards the model when a fixed flow is too generic (a dynamic workflow) or the scaffolding is no longer needed.

A single agent with skills often beats subagents. Keep a subagent only for measured context overload, parallel fresh-context work, or tool-choice and prompt-conflict trouble. Target: one loop; a harness with turn budget, cost budget and write gate; skills for procedure; tools for hard limits. First an end-to-end eval (10 golden tasks to start, one per chain and one per rule; routing accuracy while a router remains). Then merge coupled specialists, call a subagent as a tool, or fold it in. **Fold one at a time, run each task more than once, keep a subagent only if the fold scores worse.**

| Check, in order | Example |
|---|---|
| Data retention | Managed Agents is not ZDR or HIPAA BAA eligible; exception only for self-hosted Managed Agents under Legacy ZDR |
| Login | No claude.ai login in your product without approval |
| Beta status | `managed-agents-2026-04-01` header; rerun the eval each release |
| Task fit and eval | General harness by default; a specialised one only if it scores better |

Re-examine the harness with each model, removing **one component at a time**. Framework checks: visible traces, per-run cost, your own tool schemas, guardrails in your code, easy move to the next model. Standards: one central team owns the system prompt and end-to-end eval; other teams own skills and tools with owners and evals; tools act, skills describe how, knowledge bases hold reference, scripts do deterministic work; a skill advises, a hook enforces.

> **The exam trap:** approving a change because the total score rose. A higher total can hide a task that broke in one run of two. Also wrong: replacing a router and every specialist in one release, cutting a path on SDK cost estimates, 75% single-trial pass as "reliable", Managed Agents for ZDR because the sandbox is self-hosted, every team adding its own subagent and prompt sentence.

### Move 4 · Cut the part that holds the tokens, append-only (1.4)

Decide which wall is near. Caching lowers the **price** of the tokens in the window, never the **count**: it helps a cost ceiling, not a context limit. Split a late request into definitions, results, dialogue and system prompt, then cut the largest part.

| Largest part | Technique |
|---|---|
| Tool definitions, few used | Tool search, `defer_loading`, 3 to 5 tools loaded |
| Chains of small results | Programmatic tool calling (measure: about 38% less on one benchmark, about 8% more on another) |
| Old tool results | Context editing with a `clear_at_least` worth the cache write; exclude memory |
| The whole conversation | On-demand compaction below the window |
| Facts that must outlive a summary | Memory, written before clearing or compaction |
| A stable prefix, nothing cached | Prompt caching |

Only tool search keeps definitions out of the window; put the cache breakpoint on a non-deferred tool. Advised at 10 or more tools, over 10k tokens of definitions, accuracy falling past 30 to 50 tools, several MCP servers, or a growing library.

Cache-safe means every byte already sent stays the same. Any tool change invalidates the whole cache; any system change misses from the system prompt on; `tool_choice` misses only the messages. Append a `role: "system"` message after the newest user turn; change tools with `tool_addition` and `tool_removal` (beta header `inline-tools-2026-09-15` or `mid-conversation-tool-changes-2026-07-01`); put the date in its own user text block. On preserved-thinking models these changes also void earlier thinking; accounts created on or after 31 August 2026 get a 400. Server-side context editing keeps thinking valid; your own trimming does not.

Trigger compaction on input plus output plus cache read plus cache creation tokens. System messages inside the summarised range stop applying, so restate them after the next user turn. A system message never guarantees compliance: enforce read-only in the tool runner.

**Where rules sit, and how memory ends.** Standing rules belong in the system prompt built once per conversation; rules added later are appended system messages that the harness restates after each compaction. A rule buried in a tool result or mid-history is outweighed, cleared or summarised away. In a turn with long material, put the documents first and the question last (the docs report up to 30 percent better responses in tests). Before sending, check that the assembled request still carries every must-hold rule. Memory records carry owner, source and date; a newer explicit user statement replaces the old record (a `content_sha256` precondition on Managed Agents guards concurrent edits). A forget request reaches every copy: the memory file (the memory tool is client-side, so your handler deletes it), the Managed Agents versions (deleting a memory leaves them; redact them, after replacing the live head), and the summaries, caches and session transcripts built from it.

> **The exam trap:** turning on caching for an agent about to run out of window. Also wrong: programmatic tool calling when definitions dominate, a sentence appended to the system prompt mid-run, dropping unused tools from the tools array, expecting an instruction to survive compaction, deleting old results in your own harness, a must-follow rule passed inside a tool result, a forget request that deletes the memory but leaves its versions and copies.

## Remember

- Many agents only for context pollution, parallel work or specialisation. Name the failure class first.
- Prompts steer; caps, keys, gates and tool runners enforce.
- An agent's message is never approval. `auto` is not a person. Approve at the tool that acts.
- Record the ID at the start, resume by ID from a durable log, key every outside change, branch on the stop reason.
- A SessionStore saves the conversation, not the files. Sandbox state lasts 30 days. Keep thinking blocks across a model change.
- Evidence per path, billed cost, pass^k. One fold at a time, every task more than once, read the flips.
- Hard requirements before cost and quality. Remove harness parts one at a time after a model upgrade.
- Caching cuts the price, not the size. Only tool search keeps definitions out. Append, never edit. Restate after compaction.
- Detect repeated calls, keep conflicts visible, bind approvals to a hash of what was shown. Forget means every copy.

## Practice

Worked question: [Q1, the score that went up](../practice/episode-questions.md#q1--domain-1-the-score-that-went-up).
