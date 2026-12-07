# Domain 6: Cost and latency optimisation at scale

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts, prices and beta status are as of December 2026: check docs.claude.com.

*8% of the exam, two lessons (6.1 Cost architecture at scale, 6.2 Latency engineering). Videos for this track are not out yet; this guide and the Domain 6 study notes on the Learn page are the written lesson.*

One idea runs through the domain: **find the part that is too large, from evidence, and change only that part, without giving up quality.** For cost, the evidence is usage logs, the bill, escalation rates and cache-read shares. For latency, it is a profile of the slow task against a written target. Most wrong answers apply a real technique to the wrong part: a bigger model for a broken loop, a longer cache lifetime for a prefix that changes, a soft hint where a hard stop is needed.

## Lesson 6.1 · Cost architecture at scale

Running example: a company sells timetabling software to about 2,400 language schools (its tenants). A staff chat on Claude Sonnet 5.5 opens every request with the same cached 18,000-token handbook; a nightly enquiry-triage cascade runs Claude Haiku 5.5 first and Claude Sonnet 5.5 on failures; a weekly lesson-plan review is moving from Claude Sonnet 4.6 to Claude Sonnet 5.5. Large schools have their own workspaces; the rest share one. Scale tier, own spend limit $3,900 a month.

Prices as of 2 December 2026, per million tokens (input / output / cache read): Haiku 5.5 $0.10 / $0.50 / $0.01 (prompts up to 100,000 tokens, cached tokens counted); Sonnet 5.5 $2 / $10 / $0.10; Opus 5.5 $4 / $20 / $0.20; Sonnet 4.6 $3 / $15 / $0.30. Cache writes: 1.25 times input for 5 minutes, 2 times for 1 hour. The cost order, cheapest first: Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2.

### Move 1 · Build the cost model from usage, per completed task

Price every usage count at its own rate and log the feature, task ID, model, prompt version and **tenant ID** (the API's cost data for a shared workspace cannot name your customers). Three fleet rules:

- **usage.iterations.** With the advisor tool (beta) or compaction on, top-level usage counts the executor only. Sum the iterations and price `advisor_message` entries at the advisor model's rates.
- **Batch** takes 50% off every token, cached tokens included. **Fast mode** bills at twice the standard rates. Stop with an error on a fast request or an unknown model; never price either at zero.
- **Divide by completed tasks.** A failed task pays for its tokens, then the retry, then the downstream cost. Report the share of spend in the costliest tenth, and compare models on the hardest tenth, not the typical task.

Reconcile with the **Usage and Cost Analytics API** (beta) before forecasting:

| Field or behaviour | Meaning |
|---|---|
| `amount` | Cost after discounts, before credits: the bill |
| `list_amount` | Cost at list prices: compare your list-price model with this |
| Freshness | Usually within 4 hours, up to 24, may still change: use settled periods |
| Empty bucket | No row at all, not a zero row |

> **The exam trap:** forecasting from the median request. The bill is set by the hard tasks and the failures. Also wrong: pricing top-level usage while the advisor is on (the model sits below the bill by a steady share), and treating a negotiated discount's gap between `amount` and a list-price model as an error.

### Move 2 · Forecast with every known change applied

Four steps: measure tasks per month and cost per completed task per feature; add growth; **apply each known change before it ships**; compare each month with the organisation's own limit, the tier cap and every workspace limit.

- **Tokenizer.** Claude 4.7 and later models produce roughly 30% more tokens for the same text, varying by content. Leaving a model older than Claude Opus 4.7? Recount sample requests with the new model ID. The token counting endpoint counts input only, so output stays an estimate until a **shadow run** measures it.
- **Agents.** About 4 times the tokens of chat; multi-agent systems about 15 times. Pilot first and set a baseline.
- **Rebuild** the model when prices, models or the workload change.

| Limit | What happens |
|---|---|
| Tier spend cap (Start $500, Build $1,000, Scale $200,000; Custom none) | HTTP 429, `enforced_spend_limit_reached`; paused until 00:00 UTC on the 1st unless the limit rises |
| Organisation's own spend limit (at or below the cap) | HTTP 400 `invalid_request_error`, "You have reached your specified API usage limits"; raise or remove it |

In the example the review migrates at 1.28 new tokens per old token: on the old counts a fully cached review looks like $0.0122, about 22% below the real $0.0156. The three-month forecast reaches $3,910.73 in month 3, over the $3,900 limit, but only with the production escalation rate; the eval set's rate would have hidden it.

> **The exam trap:** reusing a pre-Claude Opus 4.7 model's token counts to price a migration. Recount with the new model ID.

### Move 3 · Route and cascade on measured rates

Routing classifies an input and sends it to a specialised follow-up, for example easy questions to a smaller model. It works only when inputs can be classified accurately (by an LLM, or by a conventional classifier or rule). Run the eval from Haiku upwards; stop at the cheapest model you would ship.

Before pairing two models: **tune one model first** (an effort sweep usually ends it); a pair must **beat the single model's whole cost curve**; compare with **two baselines** (same model at lower effort, next cheaper model alone); **recheck at every model release**.

A cascade needs a **failure signal** (a checker that passes bad work lets failures through) and accepts **latency** (a failed item takes two runs). Haiku 5.5 suits high-volume work with checkable outputs.

```
cost per item  = cheap + escalation rate × expensive
break-even     = 1 − cheap ÷ expensive
$0.00013 and $0.0026 → break-even 95%; eval 4% → $0.000234; production 21% → $0.000676
```

The triage bill hit 2.9 times forecast. By cohort: short course lists 2%, lists over 150 names 97%. Decisions: keep the cascade (still 74% below Sonnet alone), keep the check, forecast from cohort rates, route long-list schools straight to Sonnet 5.5 by code (97% is above break-even), add them to the eval and bring them back when Haiku passes.

Pairing costs: advisor calls bill at advisor rates; top-level `max_tokens` does not cap them; the tool's own `max_uses` (per turn) and `max_tokens` (per call, thinking included) do; the definition adds about 1,000 prompt tokens to every request (cheap across a cached loop, costly on one-shot tasks); for a per-conversation budget, count calls in code and drop the tool at the cap. An orchestrator with cheaper subagents won only for routine work with a long cost tail (earlier models: measure first) and for work bigger than one context window. **Each model has its own cache**: choose the model when a conversation starts and hold it.

> **The exam trap:** forecasting the cascade with the eval set's escalation rate. Also wrong: putting all traffic back on the strongest model while the cascade is still below break-even, loosening the check to cut escalations, and letting a router switch models mid-conversation.

### Move 4 · Read cache misses by cohort

Caching is usually the largest lever. Three decisions:

- **Who shares a cache.** Claude API, Claude Platform on AWS, Microsoft Foundry: each workspace. Amazon Bedrock, Claude Models on Google Cloud (Google managed): each organisation.
- **Which lifetime**, per feature, chosen at conversation start. A miss on either lifetime writes the whole prefix at the write price. For a loop waiting on a person, go to 1 hour once about one turn in twenty follows a 5 to 60 minute pause and few gaps exceed an hour. On Sonnet 5.5, Opus 5.5, Fable 5.1 and Fable 5.2, keeping the 5-minute entry warm can cost less.
- **When to ship a cache-breaking change:** ship, then confirm reads recovered.

Agent loops read a median 84% of input from cache; **below about 80%, look for a breaker.** Cache diagnostics: send a `diagnostics` object on every request (previous response ID, or null on the first). The API compares only requests that carry it and names the **earliest** divergence: model, system prompt, tools or messages. Fix the earliest first. Count apart: `previous_message_not_found` (previous request lacked the object, ran in another workspace, or too much time passed), `unavailable`, and a null `cache_miss_reason` (comparison still running: read the next turn).

**Changing content.** A hit needs every block up to and including the breakpoint to match exactly, so the prompt cache never serves an edited prefix: an updated handbook just misses once and writes a new entry. Content that changes on every request in front of a breakpoint (free slots, a live price, a timestamp) misses every time, at any lifetime. Stable first, changing after the last breakpoint; change shared content at known moments as a new prompt version and confirm the cohort recovers. Your own answer or retrieval caches can serve stale text: put the content version in the key.

> **The exam trap:** a fleet-wide 1-hour lifetime when the cache-read share falls. It does nothing for a prefix that changes (a date in the system prompt, a model switch), and a 1-hour write costs twice the input price.

### Move 5 · Price batch and realtime at their own hit rates

Route what nobody waits for through the Batch API, but price it. Most batches finish within an hour; at 24 hours a batch expires ("an expiry, not an SLA"). Batch cache hits are best effort, typically 30% to 98%; consider the 1-hour lifetime, identical `cache_control` blocks, a steady stream of requests and maximum shared content. One response per request, no tool loop: flatten a loop only when no fetch depends on an earlier result and flattening does not change the reasoning. No batch with fast mode, message threads or Claude Managed Agents sessions.

| Review | Realtime (95% hits) | Batch (30% hits) |
|---|---|---|
| Prefix-heavy (768 output tokens) | $0.01746 | $0.02071 |
| Output-heavy (4,000 output tokens) | $0.04978 | $0.03687 |

> **The exam trap:** moving every workload to batch for the 50%. A warm realtime cache can beat a batch full of misses.

### Move 6 · Enforce tenant allowances in layers

Task budgets are a soft hint; `max_tokens` caps one response. Neither is a monthly limit.

1. **Application ledger.** Count tokens (free endpoint, own rate limit, estimate); price a high estimate (input at the 5-minute write price plus p99 output); **reserve** it; block over the allowance, warn past 80%; settle with priced usage or release on error. Any downgrade past 80% changes answers: run the eval.
2. **Workspace spend limit** for large tenants: HTTP 400 with the workspace message; cannot raise organisation limits; batches may overshoot slightly; a default-workspace limit may miss usage such as Managed Agents sessions. Not one per small tenant: the cache splits, the default ceiling is 1,000 workspaces, and there is no warning.
3. **Session budget** (Claude Managed Agents, beta, not the Messages API): set at session creation; counts list cost of tokens, web searches and running time; checked between model requests, so it can overshoot slightly; it counts list cost, so it stops at or before your actual charge reaches the cap; pauses idle and resumes when changed or removed; covers every thread, advisor included; a deployment copies it onto each session, and each session is limited separately.

The 429 cap error is not a rate limit: the SDK retries 429 by default, so send with `max_retries=0`.

> **The exam trap:** a task budget or a lower `max_tokens` to keep a tenant inside its allowance. Also wrong: a workspace for every small tenant, and retrying `enforced_spend_limit_reached`. A cost spike right after a model update can also be a retry fault (lesson 2.1).

### Remember (6.1)

- Spend per completed task, hardest tenth included; reconcile `amount` and `list_amount` first.
- Recount tokens for a migration to Claude 4.7 or later; forecast from production cohorts.
- Cascade below break-even: keep it and its check; route only the cohort above break-even.
- One model per cached conversation; read misses by cohort and fix the earliest divergence.
- Batch and realtime at measured hit rates; ledger first for tenants, hard stops behind it.

## Lesson 6.2 · Latency engineering

Running example: a bike-share "Ride planner" on Claude Opus 5.5 (default effort medium, thinking on). It writes a status line, looks up bikes, docks and the rider's pass (three read-only lookups), reserves a bike (an action), then confirms in two lines. Targets: p90 time to first text under 2 s, p50 whole task under 14 s, at least 95% of eval tasks right.

### Move 7 · Write the target, then profile

A **target** is one measure, one percentile, one threshold, plus a **quality bar**. Use the percentile users feel: p90 for a blank screen, p50 for the typical wait. Know the times: **TTFT** (first token, possibly thinking), **time to first text token** (what the cookbook times as TTFT), **TTLT**, **total latency** (for a task: all calls, tool waits and gaps), **OTPS**.

```
TTLT ≈ calls × TTFT + output tokens ÷ OTPS + additional latency (tools, network, queues, compaction)
```

| Ride planner task | Calls × TTFT | Output ÷ OTPS | Tools | Total |
|---|---|---|---|---|
| Before: lookups in series, results in separate messages | 4.4 s | 12.0 s | 4.2 s | 20.6 s |
| Loop fixed | 3.3 s | 12.0 s | 2.3 s | 17.6 s |
| Low effort for routine requests | 3.3 s | 7.0 s | 2.3 s | 12.6 s |

**Fix the loop before the model**, even when output is the biggest part: fewer calls keep the reasoning as it was. Get the prompt working first, set the bar, rerun the eval after each change. Times vary run to run (1.6 s at p90 in the cookbook), so run several rounds and accept a gain only on a test such as a bootstrap at below 0.05. **The fastest setting that meets the bar wins**; if none does, change the loop or prompt, not the bar. For p99, pair a **stop** (call cap, `max_tokens`) with a **signal** Claude can see ("your next reply is the last").

**Retrieval depth** (general practice, see lesson 2.4): search and rerank time is additional latency, and every passage sent is uncached input. Shrink one depth at a time and re-measure recall at each step; recall lost in the first stage cannot be recovered by the reranker.

> **The exam trap:** choosing the fastest setting from a sweep when nobody set a quality bar first.

### Move 8 · Time what the user sees

TTFT grows with uncached input; first text adds thinking; total adds all output and outside time. One change can help one and hurt another: prefetching data into the first turn shortened a cookbook task but delayed its first text. **Fast mode** speeds OTPS at twice the price; it does little for time spent reading the prompt, and may not pay on many short calls. With the thinking display `"omitted"` (default on Claude 5 and later), the first stream event can be an invisible thinking delta: record first event, first visible output, first text and last token.

**Streaming** improves perceived responsiveness but the last token lands at the same time. In a loop it shortens the task only when code starts each tool as its `tool_use` block closes. `"summarized"` streams a thinking summary; `"omitted"` starts text sooner but you still pay for thinking. Show something while the model thinks: a summary or a status line naming the tool.

> **The exam trap:** reading TTFT from the first stream event while users report a blank screen. Also wrong: streaming to bring a p50 whole-task time under target, and fast mode when the first call has no thinking and its wait is spent reading the prompt.

### Move 9 · Fix the loop: one message, parallel reads

Claude 4 and later models ask for parallel calls by default; **your code** must run them together (the API sets no order). Independent read-only calls overlap and the turn waits for the slowest (1.4, 1.6 and 0.5 s become 1.6 s). Actions with side effects, shared state or a required order run one at a time; after a failed action, skip later actions with an error result. Return **one user message with every `tool_result`**: separate messages teach Claude to stop calling in parallel. To switch parallel calls off, use `disable_parallel_tool_use` inside `tool_choice`, never at the top level.

Two engineering habits, not API features: **join before you depend** (wait for every read before a validation or action uses them), and give **each parallel call a timeout**, returning a timed-out call as an `is_error` result so one stalled provider cannot hold the whole turn.

> **The exam trap:** a larger model when traces show one tool call per turn with each result in its own message.

### Move 10 · Keep the prefix still

A cached prefix is not reprocessed, so TTFT falls, more with long prefixes and many calls (on short cookbook tasks the cost fell 85% while the wait change stayed inside noise). Breakpoints: system prompt with tools before it, the first user turn, the newest user turn (limit four). Rules: changing content after the static part; append only; keep tools, thinking configuration, top-level effort, speed and model fixed; check `cache_read_input_tokens` every call. The Ride planner's request ID at the top of the system prompt gave zero reads until it moved out.

Entries live 5 minutes, refreshed on each read. **Pre-warm** with `max_tokens: 0` (not with streaming; as of December 2026 the docs also refuse it with manual extended thinking, structured outputs, a forced `tool_choice` and batch requests, and say nothing about adaptive thinking, so test that once; an agent on manual extended thinking cannot pre-warm and accepts the uncached first read; same model, thinking and effort; breakpoint on the last shared block; a write is billed) only for a long prefix with bursty traffic. Simultaneous requests: an entry is readable only once the first response starts, so pre-warm or send one subagent first.

> **The exam trap:** a timestamp at the top of the system prompt treated as a cost problem only. It lengthens every TTFT too.

### Move 11 · Tune effort per task type, last

Lower effort spends fewer tokens on thinking, text and tool calls: shorter TTLT, similar OTPS, sometimes no thinking and earlier text. Start at the default, step down until accuracy slips, raise only where the gain earns the wait; the effect varies by task type. Change it **per message** (a system-role message with `output_config` effort, beta header `mid-conversation-output-config-2026-07-01`), which keeps the cache; a new **top-level** effort may invalidate it. Limits: effort is a behavioural signal, not a token budget; it may not shorten the reply, so ask for brevity (two lines cut a cookbook decision from 46.4 to 4.9 s); and it can fail harder requests later. Lowering effort is not a safety control either: it does not remove a capability.

**Output length.** Ask for the length the interface shows; `max_tokens` is a blunt backstop that cuts replies mid-sentence. Set it with a margin and count `stop_reason` `"max_tokens"` on the eval.

> **The exam trap:** changing the top-level effort mid-conversation to speed up routine turns. Also wrong: a tight `max_tokens` as the way to shorten replies.

### Remember (6.2)

- Target = measure, percentile, threshold and quality bar.
- Profile, then fix the loop, then the prompt, then effort.
- Time the first text; streaming does not move the last token.
- One results message; parallel reads, sequential actions.
- Static first, changing last; pre-warm only long and bursty prefixes.
- Per-message effort keeps the cache; the fastest setting that meets the bar wins.

## Practice

Worked question: [Q6, three thousand bookshops, one allowance each](../practice/episode-questions.md#q6--domain-6-three-thousand-bookshops-one-allowance-each).
