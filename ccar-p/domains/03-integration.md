# Domain 3: Integration

*21% of the exam, the largest domain from 7 December 2026: eight task statements, 3.1 to 3.5 and 3.7 to 3.9 (the gap follows the exam guide). Product facts are as of December 2026; check [docs.claude.com](https://docs.claude.com) on the day. The judgement is the durable part.*

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. Not a certification, score or prediction.

One question runs through the domain: **where does this connection cost you, and what is the narrowest change that fixes it?** Wrong answers usually add something (a log, a prompt rule, a bigger model, more alerts); right answers remove, scope, measure or key.

## The eight moves

### Move 1: Hold only what the role needs (3.1)

Two principles. **Least privilege:** the agent holds only the tools its role needs. **Minimal footprint:** what it holds costs little context: few definitions, lean results. Everything beyond the role is **capability bloat**.

An unneeded tool costs twice. **Security:** a tool in the configuration can be called whatever the system prompt says, through a model error, a manipulative user or a prompt injection. **Context:** each definition is sent on every request unless deferred, and tool choice degrades past roughly 30 to 50 tools. Aim for a minimal viable set.

Method: write the role's tasks, then name the task beside each tool. For each connection decide:

| The role | Decision |
|---|---|
| Never needs it | **Remove** |
| Needs part of it | **Scope down:** fewer actions (read-only), fewer records (the asker's own), fewer tools from a connection (name only those used) |
| Needs its data, but it floods the context | **Replace:** a targeted tool (paging, a range, a filter, a length cap, with sensible defaults), the MCP server configured only on the subagent that uses it, or deferral behind tool search |
| Needs overlapping or vague tools | **Consolidate** into fewer, distinct tools with a shared prefix (namespacing) |

Name the category of any offered control: audit logging is **detective**, a confirmation prompt **compensating**, a prompt rule an **instruction**, removal **elimination**. Only elimination leaves no risk.

Subagents: in the Agent SDK and Claude Code, a subagent defined **without a tools list gets every tool that subagents can use**. Give it `tools` (allowlist) and/or `disallowedTools` (denylist; `mcp__crm` removes every tool of a server named `crm`). The session option `allowedTools` is different: a tool it does not list is still available to Claude.

> **The exam trap:** a log, a confirmation, a prompt rule or a larger model offered for a tool the role never needs. All four leave the tool callable. So does deferring it: a deferred tool can still be found and called, so defer only tools the role needs rarely.

### Move 2: Check every hop (3.2)

At each hop (user to client, client to agent, agent to tool, tool to system) ask: **who does the far side believe is calling, and what can that identity reach?** Two risks: **credential exposure** (the wrong party can read or use a credential) and **privilege escalation** (a caller gets more access than it should).

- **MFA and SSO** decide who starts a session, not what it reaches.
- **Confused deputy:** one broad service account serving many users. Fix with **identity propagation**: your code takes the user from the session and attaches it to each call, and the downstream system checks that user's rights. Claude's Google Workspace connectors mirror the user's own permissions.
- **Secrets never meet the model.** Context leaks through replies, logs and injected instructions. Use a secrets manager, inject the key at a proxy outside the agent, scope to the smallest resource and shortest lifetime. After a leak, rotate at once, then move the key out of source control, prompts and browser code.
- **Token passthrough is forbidden** by the MCP specification (OAuth is recommended for remote servers). It breaks audience validation, attribution, token-bound controls such as rate limits, and downstream trust, and lets a stolen token travel. A server accepts only tokens issued for it; each hop has its own scoped credential.
- **Every scope at first sign-in** enables privilege chaining. Start with low-risk scopes; ask for more when a privileged operation is first attempted.
- **Attribution:** log who asked, which tool, which resource. One credential per caller and per environment: a service account key for an unattended workload, a workspace per environment. One key for everything means no attribution, one leak exposes all, and rotation breaks everyone.

> **The exam trap:** stronger sign-in for an over-broad scope, or a fix at the client-to-agent hop when the admin credential sits at the agent-to-tool hop. Write each risk as hop, kind, mitigation at that hop.

### Move 3: Fix the binding number at least cost to the other (3.3)

The **binding constraint** is the requirement (latency or accuracy) the system fails; with both met, improve the **dominant** one. **Headroom** is how far a number sits inside its requirement. Latency is a sum: act on the **dominant term**; serial steps add; only independent calls run in parallel; a maximum number of rounds caps an agent's time.

| Lever | Effect |
|---|---|
| Retrieval depth | Fewer records: faster, right one may be missing. Reranking lets the model read fewer |
| Model tier and effort | Smaller or lower effort: faster, accuracy unknown until measured; effort is often a better lever than switching models |
| Caching | Faster and cheaper on a 100% identical prefix; stable content first. Can add stable documents without latency |
| Call pattern | Parallel independent reads; an extra verification pass raises accuracy and adds time; **routing** sends only high-stakes requests down the expensive path; streaming changes only perceived speed |

Three checks: drop what leaves the binding constraint failing; drop what pushes the other number out; take the least headroom used. The justification names both numbers and their sources (p95 from traces, error rate from evaluations).

> **The exam trap:** streaming as the latency fix for a parser, pipeline or batch job (the complete answer takes as long), or dropping reranking or verification that the use case named as critical. Route by risk instead. Two quieter traps: improving the number that already passes while the other still fails, and picking the candidate with the best score on the binding number when another candidate also meets both requirements and spends less of the other number's headroom.

### Move 4: Find the gap, then the fastest alert (3.4)

**Targets before telemetry.** Before you instrument anything, agree the metrics and the **slices** (by intent, channel, language, tool), then the **SLOs** (a target for each indicator over a window, such as 99.5% of quoted times correct over 28 days) and the **error budgets** (the failures that target allows, with a policy for when the budget is spent, such as freezing prompt and model changes). Only then instrument the fields that compute them, and after that build dashboards, burn-rate alerts, baseline thresholds and runbooks. Give answer quality its own SLO. This is general reliability practice, not Anthropic guidance.

Agents are non-deterministic: **read the trace**, never re-run to "see if it repeats", and count failures across many requests. A trace holds prompt version, model id, retrieved context, tool calls and results, tokens, cost, per-step latency, per-call status and error, and the response, joined by one **correlation id**.

Telemetry (as of December 2026): the Agent SDK exports OpenTelemetry traces, metrics and logs, all **off until enabled**; traces are a beta needing one more setting; prompt text, tool inputs, tool results and response text are **excluded by default**. Claude Code traces cover Agent SDK sessions, with subagent calls nested under the tool call that started them. The Claude API can export Messages API and Managed Agents traces (beta) to a Console **destination** whose default content mode is **Metadata only**.

**Two tiers:** cheap aggregates on every request (latency percentiles, token spend, error, refusal and tool-failure rates); full traces for a sample and every detected failure. Decide sampling rate, retention and redaction before launch. **Continuous evaluation** scores sampled live traffic: a code check for one-right-answer values (fastest, most reliable), a tested LLM judge with a rubric for open answers. **Leading indicators:** token spend, refusal rate, tool-failure rate, input length, retrieval freshness, tools called per request, and **empty or default results** (a tool can fail with a success status). Refusal rate and tool-call shifts can also reveal a successful injection.

Alert on guard metrics at the **tail (p99)**, from **measured baselines**, on **few** things. Close incidents with regression cases and a re-baseline when an intended change moved the level.

The gap is the first "no": which signal changed, was it recorded, was it watched? Choose the alert that **fires first**, then the cheaper signal.

> **The exam trap:** more uptime and latency alerts when dashboards are green and answers are wrong. Green means running, not right. In an order question, instrumenting everything or building dashboards first is the trap: targets and budgets come before them.

### Move 5: Cheapest architecture whose failure you can accept (3.5)

Three architectures: **pre-built RAG pipeline**, **agentic search with tools** ("just in time"), **full-corpus context** cached. Decide from corpus characteristics (size, change rate, kind), query pattern and latency and cost limits, naming the costliest failure: out of date, missed document, wrong chunk, slow answer.

| Situation | Choose |
|---|---|
| Small, stable, fits the window (the post's figure: under 200,000 tokens, about 500 pages; windows have since grown) | Full corpus in the cached prompt |
| Live data, code, multi-hop, or unknown source | Agentic search; for live data a tool on the system of record |
| Exact codes | BM25 (hybrid with embeddings) |
| Conceptual | Embedding search |
| Recall-critical | Hybrid search plus reranking |
| Filter and aggregate (how many, totals, every X where Y) | A read-only SQL or query tool on the database; similarity search returns a top-k sample and cannot count |

**Contextual retrieval:** Claude writes a 50 to 100 token context placing each chunk in its document, prepended before embedding (**contextual embeddings**) and before building the keyword index (**contextual BM25**). A generic document summary gave very limited gains. Anthropic's best result combined both with **reranking from 150 candidates** and the **top 20 chunks** (better than 10 or 5). Measure **recall@20** on a labelled set before and after each change, separately from answer quality. **Chunk by corpus shape:** code by function, class or syntax tree with its file path; short records one per chunk with fields as metadata; documents with guaranteed headings by section, tables whole; prose without reliable structure by semantic boundary or fixed size with overlap; transcripts by exchanges. Tables used for counts go into a database, not an index.

**Fallbacks:** fixed-size chunks with overlap when there is no reliable structure; the keyword index for missed exact matches; search again or say "not found" when nothing relevant returns. Confident wrong answers after a refresh: check re-indexing and the same embedding model for documents and queries.

> **The exam trap:** indexing live data, or reranking the largest candidate set when it breaks the latency limit. Take the largest set that still fits.

### Move 6: Let the constraints pick the connection (3.7)

Compare MCP, a direct API or CLI, and an agent handoff against **latency, security and statefulness**. List the constraints, mark the one that must never break, strike out mechanisms that break it, choose the least to build and run. One scenario can need a different mechanism for each connection.

- **MCP** turns M times N integrations into M plus N. One application only: no saving, one more service to secure. The **MCP connector** reaches remote servers over HTTP, not local stdio servers.
- **Transports:** stdio (local subprocess, no network, the launching client's privileges, credentials on every machine) and **Streamable HTTP** (remote, many clients, each message an HTTP POST to the MCP endpoint, authenticate every connection, OAuth). Same protocol on both.
- **State:** MCP 2026-07-28 is stateless; it removed protocol sessions and the `Mcp-Session-Id` header. State travels as a **handle** in tool arguments, and a handle is never proof of identity.
- **Direct integration:** least latency, credentials in your backend; your code sends the full history (the message threads beta can keep it briefly).
- **Headless:** `claude -p`, with `--output-format json` and `--json-schema` for a script. `--bare` skips hooks, skills, MCP servers and CLAUDE.md; without it a `-p` run executes the project's hooks and connects its `.mcp.json` servers unasked. `--continue` and `--resume <id>` carry state. A `-p` run cannot do an OAuth sign-in, so give the job its own token.
- **Handoff** only when the counterpart reasons. A subagent starts fresh unless it is a fork, gets only its prompt, and returns only its final message. By default it runs in the background (as of December 2026), and the parent waits only when its next step needs the report; independent subagents finish in the time of the slowest. A **peer agent** run by another owner is out of your sight, so send it only the data its task needs.

> **The exam trap:** a handoff to an agent for a fixed operation (it is a tool), or an MCP server for one application.

### Move 7: Cache the hot core, discover the long tail (3.8)

Read four cues: **surface-to-slice ratio**, **frequency**, **stability** (cache order is tools, then system, then messages; a change invalidates that level and later ones) and **latency** (each discovery is a turn). Up front suits a small, stable surface: fewer than 10 tools, or every tool used on every request. Growth costs window space (caching lowers price, not size), accuracy (past 30 to 50 tools; context rot) and price.

Discovery mechanisms: **skills** (progressive disclosure), **tool search** (`defer_loading: true`; deferred tools stay out of the cached prefix; never defer the search tool itself) and **just-in-time retrieval**. Help search with users' words in descriptions, a service prefix, a system-prompt line naming the tool categories, and monitoring of discovered tools. As of December 2026 (check docs.claude.com) tool search has a regex and a BM25 variant, searches names, descriptions and argument names and descriptions, and defers MCP connector servers through the toolset's `default_config`. A tool marked `defer_loading` cannot also carry `cache_control`: put the cache breakpoint on a non-deferred tool.

Compare what one request pays. A cache read costs about 0.1 times the base input price on most models, so for a housing association with a 4,000-token core and 39,000 tokens of rarely used tools: everything up front and cached pays the equivalent of about 4,300 full-price tokens a message and chooses among 134 tools; the hybrid pays about 400 and chooses among 4 plus the search tool, with no extra turn on common messages; deferring everything adds a search turn to almost every message. Check the cached core meets the model's minimum cacheable length.

> **The exam trap:** deferring everything (every common request waits for a search) or loading everything because the window is big enough. Keep the **3 to 5 most-used tools** non-deferred and cached.

### Move 8: Read the pattern, key the action (3.9)

Four controls: rate-limit handling, retry and backoff, idempotency, fallback routing. The right one fixes the cause **without duplicate effects**.

| Logs show | Do |
|---|---|
| 429 with `retry-after`, bursts | Wait `retry-after`, pace a queue on the `anthropic-ratelimit-*-remaining` headers, cache the stable prompt, batch what can wait, set a workspace limit |
| 429 `ramp_limit_exceeded` | Hold, then at most one step per minute |
| 429, no `retry-after`, `enforced_spend_limit_reached` | Stop, alert a person; retries and fallbacks all fail |
| 500 `api_error` | Retry with backoff unless `x-should-retry` is false |
| 529 `overloaded_error` | Retry with backoff, then fall back |
| 504 `timeout_error` | Stream |
| Error event after a 200 | Handle it in stream code |
| 400, 401, 403, 413 | Fix the request or raise the limit; do not retry it unchanged |
| Two actions for one task | Idempotency key |

Limits are RPM, ITPM and OTPM per model class, can be enforced over shorter periods, refill continuously, and default ITPM counts only uncached input. SDK defaults: retry connection errors and 408, 409, 429, 5xx, honour `x-should-retry` and `retry-after`, two retries, 10-minute timeout. Keep **one** retry layer (`max_retries`/`maxRetries` 0 for your own loop). Add jitter.

A tool action runs twice through your retry, Claude's new call, or a restarted task. Build the key from the **business action**, send it on every attempt, keep your own record if the service takes no key, return `is_error: true` with what to try next. Mark MCP tools `readOnlyHint` or `idempotentHint` only when true. Fallbacks: `--fallback-model`, `fallback_model`, fast to standard speed (`max_retries` 0 on the fast request; no shared cache), server-side refusal fallback (beta) for `stop_reason: "refusal"`. Send the fallback the same messages, tool results included, and expect ramp limits on it.

> **The exam trap:** a longer timeout or a prompt rule for duplicates (rarer, not gone), or a key from the `tool_use` ID (covers only your own retries).

## Remember

- Remove, scope down or replace; never log your way out of a tool the role does not need.
- Every hop shows its own badge. Stronger sign-in is not a narrower scope.
- Fix the failing number without spending the other; cite both.
- Targets before telemetry: metrics, slices, SLOs and error budgets, then instrumentation.
- Green dashboards mean running, not right. The first "no" is the gap.
- Cheapest retrieval whose failure you can accept, and measure recall. Chunk by shape; count with a query, not a search.
- If the other side does not decide, it is a tool.
- Hot core cached, long tail discovered.
- Key the action, not the attempt.

## Practice

Worked question: [Q3, the refund that arrived twice](../practice/episode-questions.md#q3--domain-3-the-refund-that-arrived-twice).
