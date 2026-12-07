# Domain 3: Observability and Production Monitoring

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts are as of December 2026: check docs.claude.com.

*12% of the exam, three lessons (3.1, 3.2, 3.3). This guide and the Domain 3 study notes on the Learn page are the written lesson.*

One idea runs through the whole domain: **make the evidence exist, count it honestly, then let it decide.** Most wrong answers either look at a signal that cannot see the failure (status codes for refusals, a single trace for a systemic fault, an organisation total for a leaked key), count something twice or unweighted, or reach for a control or a rollback when the question asks what to emit, measure or find.

## The three moves

### Move 1 · Instrument so the failing step can be found without leaking data (3.1)

Two requirements are judged together: **debuggability** (you can find the step that made an answer wrong or slow) and **privacy** (no personal data reaches a store your rules forbid). The Claude API, the Anthropic SDKs and the Agent SDK export OpenTelemetry; the Agent SDK emits traces, metrics and structured log events.

**One trace per run.** SDK tracing runs in your process: a span per Messages API request and per tool the tool runner executes. API tracing starts with a Console telemetry destination (HTTPS, port 443, a hostname): a span per Messages API request, with spans beneath for each model request and each tool the API runs itself. The API never runs your tools, so only SDK tracing shows how long `get_meter_readings` took or whether it failed. Join them: register a tracer provider before the first call, call the SDK inside a span of your own, and let the SDK send `traceparent`. Without it the API spans sit in their own traces; with its sampled flag off the API emits nothing for that request.

| Situation | What to do |
|---|---|
| Streaming | One span of your own around the call and the read loop (otherwise your spans are siblings); close any stream you abandon, or the SDK span never ends |
| MCP connector | The API passes trace context on to your MCP server |
| Managed Agents | A session can span several traces: group by `anthropic.session.id`, or `gen_ai.conversation.id` for a thread |
| Agent SDK | Each loop step is a span; subagent spans nest under the parent's tool span; the CLI exports and stays silent if export fails |
| Beta (as read 2 December 2026) | Span names and attributes can change: pin the SDK version |

**Count each token once.** Three errors inflate totals. Two sources: sum one source per request, the API spans when both exist, and either the request span or its `anthropic.model_request` spans, not both. Repeat delivery: keep one span per trace ID and span ID. Two meanings of input: on the platform spans `gen_ai.usage.input_tokens` already includes cache reads and writes, while a response's `usage.input_tokens` (and Claude Code's telemetry) excludes them, so never add cache counts to a span's input. Check: span input = `usage.input_tokens` + `cache_creation_input_tokens` + `cache_read_input_tokens` of the same response. API spans carry billed tokens even for failed or cancelled requests. Compaction tokens are outside `gen_ai.usage.*`: add `anthropic.usage.compaction.*` or the `anthropic.compaction` spans, one or the other. Thinking tokens are billed as output; after a fallback, a span shows only the serving model's usage.

**Cost.** Price counts with your own rate table and raise an error for an unpriced model. Agent SDK cost fields are client-side estimates (result usage excludes subagents, `modelUsage` includes them); Claude Code costs are approximations; a Managed Agents session figure is authoritative over the sum of its separately rounded threads, which also leave out running-time cost. Spans are not a complete record: reconcile with the Usage and Cost Analytics API (typically within 4 hours).

**Cache diagnostics.** Send a diagnostics object on every request with `previous_message_id` (null first). The API stores a fingerprint (hashes and token estimates) only for requests that carried it and reports the earliest divergence.

| Diagnostics | Reads | Verdict |
|---|---|---|
| No divergence | Above zero | Hit |
| No divergence | Zero | Expired, or prefix below the minimum cacheable length (512 tokens on Claude Sonnet 5.5): change nothing |
| `*_changed` reason | Zero | Fix that cause, earliest first |
| `*_changed` reason | Above zero | Rare late change, earlier breakpoint hit: low impact, still fix |
| `previous_message_not_found` or `unavailable` | Any | No comparison (other workspace, expired fingerprint): not evidence of a change |
| `cache_miss_reason` null | Any | Still running: check the next turn |

`cache_missed_input_tokens` is a byte-length estimate: never bill from it.

**Traceability.** Give each `search_result` a stable `source` such as a passage key with its version, so a citation points to the passage without its text. Citations on search results are off by default, cite whole blocks, thin out under JSON-only prompts and do not work with structured outputs; toggling them changes the system prompt and misses the cache once. Record the cited share and read uncited blocks (a figure from a plain JSON tool result has nothing to cite). Thinking is weak evidence: `display: "summarized"` is written by another model, Claude 5 and later default to `"omitted"`, `redacted_thinking` has no text, and reasoning is not always faithful. **The primary evidence is the served model, each tool call with arguments and result, and each stop reason.**

**Reproduce, do not rerun.** Runs differ with identical prompts and indexes get rebuilt, so a rerun answers a different question. Put on the retrieval span the query filters, the index and chunking versions, and the IDs and ranks of the candidate passages (no text); version the citation source key; keep prompt version, served model and effort on the request event. When a tool changes another system, propagate `traceparent` and write the trace ID onto the operation's idempotency record, so support can follow a reply to the action it claims.

**Structured events.** Join by `prompt.id`, `request_id` (from the `request-id` header; support asks for it), `client_request_id` (survives a timeout) and `trace_id`/`span_id` (with `TRACEPARENT`). Identity attributes name your credential, not the user: add an opaque user ID through `OTEL_RESOURCE_ATTRIBUTES` on each `query()` call, percent-encoded. Claude Code emits `api_error` only after its last retry (with an `attempt` count); to log every attempt, set `max_retries` to 0 and retry in your own loop.

**Content capture.** Metadata only is the default; Full content adds prompts, responses and tool data, stored under the vendor's own rules. Five facts:

- ZDR (Legacy ZDR, or EFS ZDR in beta) covers what Anthropic stores; Full content is still possible and lands in your vendor.
- The API does not enforce your policy: it blocks some ineligible features and accepts others.
- A HIPAA, FERPA or K-12 restriction covers API destinations only; set the SDK client to Metadata only yourself.
- Every mode exports IDs; the API drops a `user.id` in baggage only if it holds an email address. Export an HMAC.
- A span has its feature's ZDR eligibility: Managed Agents is not eligible (except self-hosted under Legacy ZDR); cache diagnostics is eligible with a qualification. Message threads are not eligible and the tool runner uses one by default: set `thread=False`.

The `OTEL_LOG_USER_PROMPTS` (under detailed beta tracing it also adds the response text on a span), `OTEL_LOG_ASSISTANT_RESPONSES` (falls back to the prompts setting: set it to 0 if you want prompts only), `OTEL_LOG_TOOL_DETAILS`, `OTEL_LOG_TOOL_CONTENT` and `OTEL_LOG_RAW_API_BODIES` variables each add content; leave them unset unless the pipeline is approved for the data. Production on Metadata only, Full content only in a test environment with invented data, and a collector rule that strips content anyway.

> **The exam trap:** switching production to Full content because the organisation has ZDR. ZDR stops at Anthropic; your vendor keeps what you send, and the API will not stop you. Also wrong: a Console destination alone for an agent whose tools run in your code, halving a total that looks doubled, adding cache counts to span input, hunting the prompt when diagnostics show no divergence, a member number in the user ID "because it is metadata", a thinking summary as proof of why the agent acted, switching tracing off for ZDR, rerunning a question to reproduce a wrong answer, and more logging offered as a control (it detects rather than prevents).

### Move 2 · Count what the user saw, page on the burn, re-baseline after change (3.2)

You are accountable for uptime and quality SLOs. Signals arrive at three speeds: per-request outcomes in seconds, a judged nightly sample (1 to 5%, alert at two standard deviations, as starting points), and organisation usage and cost from the Analytics API in hours. Production monitoring is reactive, noisy and has no ground truth, so build SLIs that need no expected answer. You build the baselines and alerts; Claude Code only emits a raw event stream.

**One outcome per request.** A refusal, a `max_tokens` stop and an error mid-stream all arrive with HTTP 200, so a status-code SLI counts them as good.

| What came back | Outcome |
|---|---|
| `end_turn` with text | good (a thinking-only reply is empty) |
| `refusal`, `max_tokens`, mid-stream error | bad, each its own label |
| 429 `enforced_spend_limit_reached` | spend cap: no `retry-after`; no retry helps until access resumes |
| 429 `ramp_limit_exceeded` | your usage rose too fast |
| 5xx or `overloaded_error` (529) | provider error: tag it, still counts |
| 400 at your Console spend limit (`invalid_request_error`) | spend limit: a 400, not a 429 |

Classify after the SDK's retries (two by default; honours `x-should-retry`; else connection errors, timeouts, 408, 409, 429, 5xx) and after fallback; show the retry rate on its own panel. **A good reply is not a finished job.** For every side-effecting tool call (a refund, a booking, a credit) write an outcome record under its idempotency key: pending, confirmed, failed, or unknown after a timeout. Settle unknowns against the system of record, never from Claude's words, build a task-success SLI on confirmed outcomes beside the good-reply SLI, and alert on unknowns left unsettled too long. Counting every timeout as a failure is wrong too: many of those actions went through.

Keep each SLI separate with its own SLO and budget: a composite health score hides which one moved. Latency SLIs use good replies only, time to first token and total time for a stream, timing the first *text* because the span's first delta can be thinking.

**SLO, budget, burn.** 99.5% over 28 days is a 0.5% budget: at 60,000 requests a day, 300 bad replies. Burn rate = bad share ÷ budget.

```
page   : burn > 14.4 over the last 1 h AND the last 5 min   (14.4 for an hour spends about 2% of 28 days)
ticket : burn > 1    over the last 3 days AND the last 6 h
```

The long window proves it is real; the short one that it is still happening. Send only the most severe alert. A burn rate cannot see traffic that stops: alert on volume too. Never page on retry rate, cache read share or one 429. Every alert has an SLI, source, rule, window, owner and first check; without an owner or action it is a panel. **Refusal gap:** emit one event per refusal and per fallback-served response and alert on the gap; only a safety-classifier decline triggers fallback, every attempt counts against its own model's limits, and sticky routing can send later turns straight to the fallback, so count fallback-served only when that request was refused.

**Control bands** for metrics without an SLO: chance puts one reading in 6 above 1σ, 1 in 44 above 2σ, 1 in 740 above 3σ. Log at 1σ, ticket at 2σ or on a Western Electric rule (four of five above 1σ; eight in a row above the mean), page above 3σ; a person fixes, schedules or dismisses, and dismissals tune the bands. Compare each hour with the same hour on the last 28 days, need seven readings, floor σ at 5% of the mean, check the upper side, use a fixed ceiling while there is no band, and for many tenant bands page only above a dollar floor too. Band ratios such as the cited share per task class: answers built from plain JSON tool results cite little by design, so a shift in the question mix moves the total with nothing wrong.

**Dashboards.** SLOs with budget left on top; then the stop-reason mix, p95 latency, refusals and fallbacks with their gap, tokens by type, estimated cost beside billed cost, cache read share and rate-limit headroom; split by served model and effort; mark deploys, prompt, SDK and model changes. Price each attempt in `usage.iterations` at its own model's rates. The Analytics API (beta) refreshes typically within 4 hours, up to 24, and recent buckets can have no rows because data has not arrived: hours after `data_refreshed_at` are gaps, earlier empty hours are zero, null means all gaps, and the last 24 hours are provisional.

**Drift, regressions, anomalies.** Drift comes from changing inputs or a changing serving layer; slice by platform, model, feature and client version, promote failure cohorts to slices, add per-user views and a thumbs-down rate. A fixed probe set (unchanging inputs with known good answers, run on a schedule with model, effort and prompt pinned) cannot drift on the input side, so a fall there points at the model or serving layer. Behavioural regressions (more refusals, earlier stops, different tool use, longer replies) show in grader-free panels; use soak periods, broader evals and gradual rollouts. For anomalous usage, band each tenant from your own records (fast, but only your code's calls) and each API key from the Analytics API grouped by `api_key_id` (late, but the only place a leaked key shows). An alert never stops spend: a Console spend limit or a Managed Agents session budget does.

**After a model update.** Models arrive by configuration, fallback, router or a pre-4.6 alias. Set effort explicitly (the span omits it otherwise). Sonnet 5.5: re-run the effort sweep (default high on the API, recalibrated levels), same tokenizer as Sonnet 5, more refusal categories, cache reads at half price. Opus 5.5: default effort medium, a tokenizer that can use about 1x to 1.35x the tokens of pre-4.7 models, thinking on by default for requests without a thinking field, broader classifiers. Keep the SLOs, ramp traffic in steps (ramp limits), soak against a fixed ceiling, build bands keyed by tenant, feature, served model and effort, and judge quality with the judge model fixed.

> **The exam trap:** lowering the 5xx threshold when users get no answer and the logs show refusals. No status-code threshold sees an HTTP 200. Also wrong: polling the Analytics API every minute for a spike alert, reading empty recent hours as zero spend, watching only the organisation total for a leaked key, comparing a new model against old bands, paging on diagnostics, rolling back a model whose step the migration guide already explains, an alert offered as the control, a fluent reply after a tool timeout counted as success, and one composite health score.

### Move 3 · Find the slice before you read the trace (3.3)

A systemic issue is a rate in one slice of traffic: each trace looks like the background. Anthropic's incident reports show why: changes hitting different slices on different schedules, different symptoms on different platforms, mistakes Claude recovered from, and failures on some requests only.

| Sampling decision | Keep the evidence | Otherwise |
|---|---|---|
| When | Head at 1.0, tail decides in a Collector, keeping every failure | A head drop is final: no API spans exist |
| Unit | Hash the session ID; children follow the root | Trace-ID samplers keep fragments of sessions |
| Weight | Record keep rate = head x tail; weight by its inverse | Unweighted, failures look dozens of times more common |

Give the tail hash its own salt. Put the session ID in `conversation_id` (exported in both content modes, so no personal data). Take totals from the Usage and Cost Analytics API: spans can be lost or duplicated, and you do not bill from spans.

**Aggregate** only by what you recorded: release, prompt version, tenant, connector, language, served model, length, hour. Add `enduser.id` and `tenant.id` yourself; keep per-session values in traces, not metrics (unbounded cardinality); check whether the instrumentation changed before analysing a step.

**Which dependency?** One overall success rate cannot say which of the Claude API, a connector, a tool or a store broke. Build a per-dependency view from the spans that call each one: error rate, p50 and p95 latency, timeouts, retries and circuit-breaker state, with each cell linked to example traces (exemplars). Dependency names are bounded metric labels; trace IDs travel as links, never as labels. The view finds a broken component; the cut analysis finds faults that need a combination of conditions.

**Failure cohorts, six steps.**

1. Define failure signals beyond ERROR status (refusal, cut-off at `max_tokens` or the context window, no output, thumbs-down); UNSET means the application cancelled, and is normal on stream spans.
2. Set integration faults such as 429 bursts aside, and split the rest by symptom.
3. Name the cuts before looking, by the things that change.
4. Compare each group with the rest: the difference must beat z times its standard error, with z corrected for the number of groups and enough stored failures. Anthropic says only to correct for many comparisons; Bonferroni (1.96 for one, about 3.07 for 23), the 10-failure minimum and reading 20 traces are this course's choices.
5. Confirm the standout on fresh traffic.
6. Read about 20 of its traces for the first unexpected step; diagnosis is lesson 4.1.

Single cuts that contain the cohort stand out too, with smaller lift; the combined cut shows which conditions must all hold. Requests within a session fail together, so **cluster the standard error** on the session, call or user. When no field explains a failure, label facets from your own content store (a small model with a JSON schema), compare shares with a random sample, hide groups below a minimum, and have a person review each group.

**Quantify:** definition; rate and base rate with intervals; lift; counts; tenants; first and worst hour; the dimensions where nothing differs; and say whether you count users (people affected) or requests (cost). Estimate the cohort's cost from one source of weighted spans and check it against the Analytics API totals.

> **The exam trap:** reporting the highest-lift cut out of dozens built while browsing. Some groups stand out by chance; name the cuts, correct and confirm. Also wrong: opening more traces one by one, a low head rate with a plan to filter later, dividing stored failures by stored sessions, counting only ERROR spans, naive standard errors for sticky sessions, totals or bills from spans, an alert when the question asks you to find or size the issue, a fix when it asks which sessions are hit, and trace IDs as metric labels.

## Remember

- Only the SDK traces tools your application runs; `traceparent` nests the API under you.
- One source per request, one copy per span, no cache add-on to span input. Reconcile, never bill from spans.
- Zero reads plus no divergence: expiry or a short prefix. Read diagnostics with the read count.
- ZDR stops at Anthropic. Production is Metadata only; IDs are always exported, so make them opaque.
- Actions, tool results and stop reasons are the evidence; thinking summaries support it.
- Good means `end_turn` with text. Page on a burn above 14.4 over 1 hour and 5 minutes.
- A good reply is not a done job: SLI on confirmed outcomes, keyed by idempotency key.
- Alert from your own records; band keys from the Analytics API; stop spend with a limit.
- New model: split by served model and effort, soak, new bands, same SLOs.
- One overall success rate cannot name the broken dependency: break it down per dependency, linked to traces.
- Keep every failure, weight by keep rate, name and correct the cuts, confirm, cluster, then read.

## Practice

Worked question: [Q3, the chapters that never arrived](../practice/episode-questions.md#q3--domain-3-the-chapters-that-never-arrived).
