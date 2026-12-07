# Domain 2: Production Integration, Reliability and Knowledge Grounding

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts are as of December 2026: check docs.claude.com.

*20% of the exam, the heaviest domain, four lessons (2.1 to 2.4). Videos for this track are not out yet; this guide and the Domain 2 study notes on the Learn page are the written lesson.*

One idea runs through the whole domain: **read the signal before you act, and act at the place that failed.** The class of an outcome decides the retry. The limit a 429 names decides the capacity fix. The kind of change decides the release test. The first stage that lost the golden chunk decides the retrieval fix. Most wrong answers apply a real technique to the wrong failure: more retries, a bigger model, a higher tier, a permanent reroute, a stronger prompt.

## The four moves

### Move 1 · Classify, then retry, break, degrade or fall back (2.1)

Every outcome gets one class. A failure carries it in `error.type` and `error.details.error_code` (plus the `retry-after` and `x-should-retry` headers); a 200 carries it in `stop_reason`. Branch on the type, not the status: a 503 with `overloaded_error` is a 5xx, not a 529.

| You see | Class | What helps |
|---|---|---|
| 429, no error_code | Rate limit | Wait `retry-after` within the per-request budget, or another platform |
| 429 `ramp_limit_exceeded` | Ramp limit | Wait, then raise traffic one step a minute |
| 429 `enforced_spend_limit_reached` | Spend cap | Stop and tell a person; no fallback to another bill |
| 529, 503 `overloaded_error`, 500, timeout, connection failure | Availability | Backoff, then the next target |
| 200 `refusal` | Safety refusal | A different model, or the safety path; for `reasoning_extraction`, change the prompt |
| 200 `max_tokens` | Length stop | One resend with a higher `max_tokens`; still cut: keep the partial with a notice |
| 400 "prompt is too long", or 200 `model_context_window_exceeded` | Context-window stop | Only a changed request or a larger window |

**Retries** are five decisions: which classes (only those time can clear), how long (`retry-after` is the shortest safe wait; otherwise capped exponential backoff with jitter), how many (a budget per request, not per turn or session), which layer (one owns the schedule, the others get `max_retries=0`), and whether the request may run twice (after a completed tool call, it may repeat an action). The SDK follows `x-should-retry`, waits `retry-after`, otherwise backs off from 0.5 to 8 seconds, and raises only after its own retries.

**Circuit breakers**, one per target (capacity is tracked per model): closed, open, half-open with one trial request. Failures are rate limits, ramp limits and availability. Every response, refusals and context-window stops included, is a success. 400s, 401 and 403, and the spend cap are not counted. A breaker that counts refusals opens on a healthy model and ships a request problem to the fallback.

**Degraded modes** are your design, because Anthropic never lowers quality under load: full, fallback (name the serving model from the response's `model` field), cut (partial with a notice), safety path (partial discarded), queued, stopped (spend cap), failed. A refusal is a 200, so error-rate dashboards never see it: emit a refusal event and a fallback-served event.

**Fallbacks.** Content-based fallback (a refusal) goes to a different model: server-side `fallbacks`, the SDK's refusal-fallback middleware (which runs on every supported platform and retries every category), or your own retry. Each entry must be permitted for the requested model, the setting rides on every request (no global toggle), and the fallback needs its own rate limit, a window at least as large and the same features. Availability-based fallback you write yourself; Claude Code switches only on overload, unavailability or non-retryable server errors. Region: Bedrock's global endpoint already spreads load at no premium, and rate limits are shared across all `inference_geo` values. Platform: Claude Platform on AWS has its own capacity pool; a second platform needs its own client (Bedrock: `AnthropicBedrockMantle` or `AnthropicBedrock`), model IDs (`anthropic.` prefix), limits and a small daily share of traffic so its ramp limit stays warm.

**Parity.** Bedrock lacks the Files API and URL sources, server tools, programmatic tool calling, the MCP connector and Agent Skills, the Models API and Message Batches, and server-side fallback; it caps requests at 20 MB (Google managed at 30 MB). Build each request for its target: `file_id` where the Files API exists, base64 elsewhere, with a size check. The Models API's per-model capabilities object is not available on Bedrock, Google managed or Foundry, so check each platform's documented list at deploy time. As of December 2026, Claude Platform on AWS usually gains features on Claude API release day; Bedrock ships on its own schedule, so a fallback can lack a feature the primary just gained.

**Streams.** A streamed response is finished only after a `message_delta` carrying `stop_reason` and the closing `message_stop` (as of December 2026, check docs.claude.com). A dropped connection or a mid-stream `error` event leaves it incomplete: mark it, request it again within the budget, never store it as final and never run its half-streamed `tool_use` (tool input arrives as partial JSON and tool blocks cannot be partially recovered). Skip event types you do not know. Log the `request-id` of every failure. A dependency such as an MCP server gets a breaker too, and when it opens the user is told which capability is missing.

> **The exam trap:** one retry path for every failure. More retries make waits longer and bill length stops again; the same model refuses again on another platform. Also wrong: committing or acting on a stream that never reached `message_stop`, switching `inference_geo` to escape 429s, the `fallbacks` parameter as an outage defence, all traffic moved to the fallback for good, turning the fallback off so failures show, a smaller-window fallback, Priority Tier (legacy, no longer sold).

### Move 2 · Find the binding limit, then shape the traffic (2.2)

The binding constraint is the limit or cost that stops the workload first; raising anything else adds nothing. Three candidates: rate limits (RPM, ramp, batch queue), token throughput (ITPM, OTPM) and batch economics.

```
At the busiest minute, per model group:
RPM need  = requests a minute
ITPM need = requests × (uncached input + cache writes)     cache reads do not count
OTPM need = requests × output tokens                       counted as generated
ratio     = need ÷ the lower of workspace and organisation limit; the highest binds
workers   = requests a minute ÷ 60 × seconds each           (Little's law)
```

Worked example: an e-discovery vendor at RPM 26%, ITPM 71%, OTPM 84%. OTPM binds; a higher RPM limit buys nothing. Without caching, ITPM would be 185%. Moving the 96-hour review coding to batch leaves ITPM binding at 54%.

| Signal | Fix | Not this |
|---|---|---|
| 429s name OTPM | Batch deferrable work, another model group, a higher OTPM limit | More workers, higher RPM, lower `max_tokens` |
| 429s name ITPM | Cache the shared prefix, less input, another group | More workers |
| `ramp_limit_exceeded`, ITPM and OTPM with room | Hold, then one step a minute; or batch | A higher tier |
| `enforced_spend_limit_reached` | Stop admitting, alert a person | Backoff until it drains |
| 529 | Slow down; degraded modes or another platform | A higher tier |

**Queues** cannot raise throughput: bound every one and refuse fast when full (backpressure). Separate interactive and deferrable queues, pace all three limits with token buckets (estimated uncached input at send, real output on return), and follow the `anthropic-ratelimit-*-remaining` headers. Read limits from the Rate Limits API, never from a copied table.

**Tenants.** A workspace limit is a ceiling that reserves nothing; organisation limits always apply. Protect a minimum by partitioning the other workspaces or in your controller. On the Claude API, Claude Platform on AWS and Foundry each workspace has its own cache, so hundreds of small tenants with one prompt belong in one shared workspace with per-tenant token quotas. Claude Platform on AWS has no per-workspace rate limits.

**After an outage.** Drain the backlog, never flush it. The breaker's trial request goes first; then release from the last rate that succeeded plus at most one step a minute (the ramp limit fell while you were down), interactive work first, items past their deadline dropped, and every queue capped in depth and age.

**Batch.** 50% off, own limits, no ramp limit, results in any order (match by `custom_id`), up to 24 hours with expiry, a processing-queue limit shared across models. Waves under the queue limit, a dry run first, resubmit errored and expired requests, finish only when every `custom_id` has a result or a recorded failure. Batch only if a full 24 hours per wave plus one resubmission fits the deadline.

> **The exam trap:** extra workers or more RPM while the 429s point at output tokens. Also wrong: a higher tier for ramp 429s or 529s, retrying the spend cap, a workspace limit read as a reservation, a workspace per small tenant with a shared prompt, batch for a 12-hour deadline, an unbounded queue, a whole backlog released the moment the API recovers.

### Move 3 · Version it, test both kinds of change, roll out by conversation (2.3)

Four things per change: a version, a test against the old behaviour, a release to a share of traffic, a rollback by one pinned value. A release record names the model ID per platform, the prompt version, effort (always set: Opus 5.5 defaults to medium, Opus 5 to high), the thinking display and the pinned tool list.

**Remote MCP.** Revision 2026-07-28 removed protocol sessions; state rides in handles passed as tool arguments, so keep handle state where every copy can read it, drain copies before stopping them, send `X-Accel-Buffering: no`, list tools in a fixed order. A protected server is an OAuth 2.1 resource server: Protected Resource Metadata, only tokens issued for it, its own token upstream, 401 on a bad token. Clients send the token on every request, never in the query string, with the fewest scopes. With the MCP connector your application refreshes the token; Managed Agents uses workspace-scoped vaults. The connector needs a public HTTP server and is outside ZDR; MCP tunnels (research preview) reach private servers.

| Change to the tool list | Kind | Action |
|---|---|---|
| New optional input, new output field | Compatible | Pin through review |
| New tool | Compatible for calls, a new choice for Claude | Evaluate, then pin |
| New description or order | Behaviour | Evaluate like a prompt change |
| New required input, rename, removed field, type change | Breaking | New tool beside the old one |
| Shared server made modern-only | Breaking for legacy clients | Stay dual-era until all move |

Pinning (`mcp-client-2026-09-15`, `mcp_tool_listing` blocks or the toolset's `tools` field) fixes what Claude sees, not the live calls.

**Migrations** bring two kinds of breaking behaviour change. Loud (a 400): Opus 5.5 rejects disabled thinking and manual budgets, forced `tool_choice`, unaccepted computer use versions. Find them with a contract check of every request shape, multi-turn ones included. Silent (all 200s): progress text moves into thinking blocks that are empty at the default display, omitted effort runs a level lower, refusals widen. Find them by measuring what users see on saved questions. Accept enum values you do not know.

**Parity and gateways.** One tested configuration row per platform (model ID form, API version, connector availability, beta header, base URL, retirement date). A gateway forwards streamed events, `anthropic-*` headers, bodies and upstream errors unchanged, and needs a tested route for every model name. Routing changes are releases. Regions count too: on Google managed, regional endpoints serve only Sonnet 4.6 and earlier and the models on offer differ by region, so under a residency rule keep a row, a contract check and a canary stage for each endpoint.

**Rollout.** Managed Agents callers pin an explicit agent version, changed through review (`agents.update` has no approval workflow; rollback is the old number). Canary by new conversation with stop conditions written first, stages 1, 5, 25, 50, 100%, the assignment stored with the conversation, because a model that cannot read another's thinking blocks drops them silently. Finish before the earliest retirement date on any platform; caches and pinned lists do not roll back by themselves.

> **The exam trap:** calling a migration safe because every staging request returned 200. Also wrong: a new required input on a shared tool, a modern-only shared server with legacy clients, a canary split by request, `agents.update` with callers on the bare ID, a gateway that wraps errors or allowlists headers, a rollback planned past retirement, a model validated on the global endpoint and promoted in every region at once, permanent rerouting.

### Move 4 · Find the first stage that lost the golden chunk (2.4)

**Architecture.** Agentic search has no stale index but is slower and uses many more tokens (agents about 4 times a chat, multi-agent systems about 15 times). An index is faster and needs upkeep. Waiting users and a corpus far beyond the window point to an index.

**Chunking and embedding.** Size-based windows with overlap are the production default; add the title and heading to each chunk, and contextual retrieval (a 50 to 100 token context written by Claude, added before embedding and BM25, paid once at ingestion). Embed chunks with `input_type` document and questions with query, with the same model; a new model or chunk size means re-indexing everything. `output_dtype` trades accuracy for storage (int8 4 times smaller, binary 32 times); Matryoshka vectors are cut by keeping the leading dimensions and renormalising.

**Hybrid search and reranking.** BM25 catches identifiers that embeddings miss. Fuse by rank, never by raw score: reciprocal rank fusion gives `1 / (k + rank)` per list, k often 60. A reranker rescores the first stage's candidates and keeps the best; it cannot restore a chunk the first stage missed. Contextual embeddings alone are the best value for most systems; hybrid search and reranking add 2 to 3 points of precision for about 100 to 200 ms. Anthropic's 35%, 49% and 67% are averages on its test set: measure your own.

**Ingestion quality.** Scanned and multi-column documents need layout-aware extraction, page anchors on every chunk, a measured extraction quality and quarantine below a threshold. Columns merged by OCR are an ingestion failure that no later stage can repair.

**Filter before you rank.** Access, revision, approval and publication status are rules, not scores, so apply them from trusted metadata before any ranking: filter, then hybrid search, then rerank. Take the caller's scope from the authenticated session and enforce it in the data layer (a mandatory server-side filter or a namespace per tenant), failing closed and proving it with cross-tenant test queries; a prompt line is not an access control. Index ACLs lag revocation, so check each candidate against the live permission source and purge cached answers on revocation. Filter to the approved revision in force on the question's date and cite it; confirm in the catalogue that a source is still published, and take the `NOT_FOUND` route if it is withdrawn with no replacement. Live-data tools return an as-of time that the answer shows.

**Grounding.** Citations prove the text exists, not that it supports the claim; JSON-only prompts can suppress them. A fixed `NOT_FOUND` with a route means the retrieved passages lack the answer, not the corpus. Route answers on signals your code measures (citation coverage, best reranker score, agreement across runs, the not-found reply) with thresholds set on labelled data, never on Claude's stated confidence.

| First stage that lost the golden chunk | Fix there |
|---|---|
| Ingestion: not indexed, stale, or garbled by extraction | Index on upload and change; layout-aware extraction, quarantine |
| Chunking: part of a split answer missing, chunk lacks context | Overlap, title line, contextual retrieval |
| First stage (embedding and query faults land here) | BM25 with RRF, more candidates, contextual chunks |
| Reranking: candidate dropped | Better reranker, keep more |
| Generation: in context, wrong or uncited | Grounding prompt, citations, `NOT_FOUND` |

Evaluate retrieval (recall@k, precision, MRR) separately from end-to-end accuracy, count each failure at its first losing stage, and fix the stage with the most failures.

> **The exam trap:** a reranker when the golden chunk is missing from the candidates. Also wrong: access left to a prompt line or to a nightly ACL sync, the newest revision preferred by score instead of filtered by approval and date, adding raw BM25 and cosine scores, querying with a new embedding model over old vectors, a self-rated confidence gate, every cited answer counted as grounded, a prompt rewrite with no retrieval score, sending many more chunks, agentic search under a tight latency budget.

## Remember

- One retry path for every failure is the root cause: classify, then act on the class. A stream is finished only at `message_stop`.
- Refusals are 200s: count them as successes on the breaker, send them to a different model, and emit an event.
- Rate limits are shared across `inference_geo` values; the spend cap means stop and tell a person.
- Build each fallback request for its platform: no Files API or server-side fallback on Bedrock, 20 MB cap.
- The 429 names the binding limit. Ramp limits need patience, not a tier. A workspace limit reserves nothing.
- Batch only when 24 hours per wave plus one resubmission fits the deadline.
- Breaking tool changes ship as new tools beside old ones; shared servers stay dual-era until legacy clients move.
- All 200s is not a safe migration: measure what users see. Canary by new conversation; roll back by one value.
- A later retrieval stage cannot recover what an earlier stage lost. Fuse by rank; rerank only what you found.
- Access and currency are filters in the data layer before ranking, never prompt lines.
- Route answers on measured signals with thresholds set on labelled data, never on stated confidence.

## Practice

Worked question: [Q2, the inspection reports that waited for every retry](../practice/episode-questions.md#q2--domain-2-the-inspection-reports-that-waited-for-every-retry).
