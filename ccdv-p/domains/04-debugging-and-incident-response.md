# Domain 4: Advanced debugging and incident response

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts are as of December 2026: check docs.claude.com.

*10% of the exam, two lessons (4.1 and 4.2, numbered as in the exam guide's task statements). Videos for this track are not out yet; this guide and the Domain 4 study notes on the Learn page are the written lesson.*

One idea runs through the whole domain: **find where the failure started before you choose what to change, and choose what to change by the kind of failure in front of you.** Most wrong answers fix the place where the symptom showed (the lead agent's prompt, the model, the error threshold) instead of the place where it began, or use a real technique built for a different failure class.

## Lesson 4.1 · Complex failure diagnosis

A complex production failure is one that the failing request and its response cannot explain. The cause lies in prior turns, another agent or an outside input, or the failure appears on some runs only and is visible as a rate. The four origins the exam guide lists are **model output, the agent harness, tools and data**.

### Move 1 · Collect evidence for the whole run

Log, for every model call, the request exactly as sent (history, system prompt, tool definitions) and, from the response, the `model` field, `stop_reason`, `stop_details` and `usage`. For every tool call, log the agent that made it, the input and the result. For retrieval, log the passage IDs each call received. Check the **outcome in the system of record**: an agent that says "booked" proves nothing until the booking table shows it. Read the raw trace, because what an agent leaves out of its reply can matter more than what it says.

Date the start, then read your own change log for that day: prompt, harness, tools, retrieval index, memory files, model ID. Anthropic's postmortems of August 2025 and April 2026 traced quality complaints to harness and infrastructure changes while the models were unchanged.

### Move 2 · Find the first divergence across turns and agents

Sort every step from every agent by time and walk forward until a check fires. The field checks: an HTTP error or failed connection; a tool error or an empty tool result; `stop_reason` `refusal` (with its category); `max_tokens` or `model_context_window_exceeded`; a reply served by a fallback model instead of the requested one; `end_turn` with no text and no tool use. Add checks of your own for faults that no field records, such as a fact dropping out of the history. The symptom shows in the lead's last answer; the first divergence is usually earlier.

### Move 3 · Name the origin with a test that rules out the other three

| Origin | Covers | Convicted when |
|---|---|---|
| Model output | The response to the exact input it got | The request as sent matches the design, and replaying it unchanged on the same model fails at the production rate |
| Agent harness | System prompt, skills, settings; request assembly (history, compaction, retries); loop, routing, fallback settings, deployment | The request as sent differs from the design |
| Tools | Name, description, schema, the code behind it | Right input, wrong or empty or unclear result; or changing only the definition moves the rate; or most tool errors come from one tool |
| Data | Retrieved documents and index, records behind tool results, memory and notes files, users' files | The input was missing, stale or wrong when it reached the context |

A memory or notes file is **data** (written while the system runs). A skill file is **harness** (your team writes it). A failing replay does not convict the model: the captured request carries the harness's history, the tool definitions and the data, so it repeats their faults. Hold three origins fixed and change one; a rate that does not move means the change missed the cause, but rule nothing out until you have tried a change that removes the suspected fault. Two causes that add up move the rate only part of the way when you fix one.

The origin can differ from where the symptom shows. When Claude slipped on relative file paths after changing directory, the fix was a tool that required absolute paths: the tool was the origin. A 0% pass rate across many trials usually means a broken task, not an incapable agent; in production, an input that fails every run points at the harness, tools or data first.

**Two failures that start at the tool boundary.** A loose input contract: a schema that types an identifier only as a string lets the model send `""`, and a tool that then guesses (the newest record) makes a wrong write. The origin is the tool. State the contract in the schema and description, check it again in the tool's code, and on failure return a `tool_result` with `is_error: true` naming the field so the model asks or corrects the call. `strict: true` makes inputs match the schema, but only within strict mode's supported subset: as of December 2026 the structured-outputs page lists `minLength`, `maxLength`, `minimum` and `maximum` among the constraints SDK helpers move out of the schema into the description (check docs.claude.com), so keep the server-side check. An environment-specific failure: the release works in staging and fails in production. Prompt, model and tools are identical, so compare the request boundary instead: the identity presented, its scope, expiry and last rotation, and the endpoint, read from redacted metadata (key ID, issuer, scopes, hostname), never the secret. A 401 or 403 is not fixed by a retry or a reworded prompt.

Write each diagnosis as one line: symptom, first failing step (turn and agent), origin, the evidence that rules out the other three, and where the fix went. The origin and the place of the fix can differ.

> **The exam trap:** switching to a bigger or different model before a controlled replay of the captured request. Also wrong: rewriting the lead agent's prompt because its final answer was wrong, when the first divergence was a subagent call or a tool result.

### Move 4 · Multi-turn: replay the history as sent

The cause lives in what the request carries forward. Suspects: **context rot** (accuracy and recall fall as the token count grows); **compaction** that drops a detail whose importance appears later; **memory and notes** that build up cautious instructions over sessions (an old "never retry"), seen mostly with several agents working together, per the Claude Fable 5.2 prompting guide; and **harness edits to history** on models with preserved thinking. Change the system prompt, the tools or an earlier message and the later thinking blocks become invalid: on Claude Fable 5.2 the Messages API rejects the request by default, so look for a 400; on older accounts some other models accept it and read the invalid blocks as ordinary input. Anthropic's April 2026 postmortem found forgetfulness and repetition caused by a harness change that kept wiping older thinking at each turn until the session ended.

Reproduce from the **full history as sent on the failing turn**. Find the first turn whose request lost the fact. A fresh session with only the last message is a different input and usually passes, which proves nothing.

Memory and notes files are data that change while the system runs. When behaviour drifts over weeks with no change to the model ID, the prompt or the tools, read the notes in the failing requests and replay them without the newest entries.

> **The exam trap:** reproducing a turn-30 failure by sending the last user message in a new session. It passes, and the team wrongly concludes the fault is gone or random. Also wrong: ruling out every change because the model, prompt and tools have not moved, when the notes file has.

### Move 5 · Multi-agent: diagnose the first agent that went wrong

One failing step can send agents down entirely different trajectories, and identical starts can take different valid paths, so a run that differs from yesterday's is not a failure by itself: compare outcomes. The lead reads a subagent's output as data. A single turn can produce several refusals (agent plus subagents), and the `fallbacks` parameter does not carry over to model calls made inside tool execution, so a subagent reached through a tool is not covered by the lead's fallback setting.

### Move 6 · Non-deterministic: measure a rate

Identical inputs can give different outputs across API calls, even at temperature 0, on Anthropic's API and through third-party clouds. Replay the captured request N times, count failures, change one input, replay N times again, compare. Runs that hit an HTTP or connection error (a 429 or 529 is normal over a long replay) are counted apart, outside the rate.

| Fault rate | Chance 20 replays all pass | Replays for a 95% chance to see it once |
|---|---|---|
| 4% | about 44% | 74 |
| 6% | about 29% | 49 |

Report what users feel with **pass^k**, the chance that all k trials succeed: three bookings at 94% each are all right about 83% of the time, assuming each fails at the same rate. Shared state between runs (leftover files, cached data, exhausted resources) can make several runs fail for one reason outside the model. A typical tool origin: a date field with no stated format or meaning, fixed by stating it in the description (for example ISO 8601, YYYY-MM-DD), proved by the same number of replays before and after.

> **The exam trap:** closing an intermittent fault because 20 replays after the fix all passed. At 4% that happens 44% of the time by chance.

### Move 7 · Treat refusals as their own failure class

A classifier refusal is a normal response, not an error: `stop_reason` is `refusal`, `stop_details.category` names the area (as of December 2026: `cyber`, `bio`, `frontier_llm`, `reasoning_extraction`, `general_harms`, or `null`, a normal permanent value), and `stop_details.explanation` is unstable text to display, never to parse. Branch on `stop_reason` or `stop_details.type`, never on the content. It is an HTTP 200, so error-rate and 5xx dashboards never see it, and a Message Batch reports it as succeeded. Harmless work, such as benign security tasks, can trigger it.

Four questions for each refusal: Was it a classifier refusal, or a decline in the model's own words (which ends with `end_turn` and is diagnosed like any answer)? Which category, and does one feature, prompt version, tool, skill or document produce most of them? Which source carried the triggering content: user, retrieval, tool result, skill, history or subagent? Did a fallback model step in, and what reached the user? Refusing a harmful request is the correct result; it counts as a failure only if the request deserved an answer or the harness dealt with the refusal badly.

`reasoning_extraction` usually comes from text that requests the model's thinking in its output, whether that text sits in the system prompt, a skill or a tool's description, or from earlier assistant turns and examples that show reasoning in tags such as `<thinking>`. Change the wording: the category has no recommended fallback model. In any category, resending the same request to the same model usually gets refused again.

**Sticky routing:** after a conversation falls back, later requests in it that carry fallbacks go straight to the fallback model, and such a turn has no fallback content block because nothing declined it. Signals: a `fallback_message` entry in `usage.iterations`, no message entry for the requested model, and the response's `model` field. Weaker answers from those turns mean a different model wrote them; the origin is the harness's fallback settings and an earlier declined turn, not a worse model.

> **The exam trap:** retrying every refusal on another model, `reasoning_extraction` included, or deciding there are no refusals because the error dashboard is flat. Count refusals on `stop_reason`, by agent and category.

### Move 8 · Split retrieval-grounding failures with two questions

From the passage IDs on the failing call, in order:

| Current supporting passage in context? | Stale version in context? | Label | Origin and where the fix goes |
|---|---|---|---|
| Yes | Either | Grounding miss | Model output, if the request matches the design |
| No | Yes | Out-of-date passage | Data: remove or supersede it in the index |
| No | No | Retrieval miss | Data, the retrieval tool, or the agent's search query (model output from an earlier call) |

A passage that never arrived cannot be summoned by editing the answering prompt or swapping its model. A valid citation proves only that the passage was among the documents provided, not that it supports the claim or is current. Evaluate retrieval and the end-to-end system separately. Fix the largest share first, then replay the same number of times and count what remains.

> **The exam trap:** telling the model to stick to the documents when retrieval never returned the passage it needed.

### Remember (4.1)

- Evidence for the whole run; outcome from the system of record.
- First divergence across turns and agents, not the final answer.
- Four origins; memory is data, a skill is harness; a failing replay accuses the request first.
- Multi-turn: the captured request as sent. Non-deterministic: a rate, same N before and after.
- Refusals are HTTP 200; `reasoning_extraction` means change the wording. Fallbacks do not reach calls inside tools.
- Grounding miss, out-of-date passage, retrieval miss: only the first is fixed in the answering prompt or model.
- Tool contracts are checked in the tool's code, with an `is_error` result. Staging passes, production fails: compare identity, scope, expiry and endpoint.
- The exam's sample answer branches on the stop condition and routes declined requests to a safety-handling path.

## Lesson 4.2 · Incident response and learning loops

An incident is an unplanned event where a live Claude system no longer serves its users, or serves them clearly worse answers, and several people need to act at once. Two kinds: an **outage** (529 `overloaded_error`, 500 `api_error`, timeouts, a failing MCP server, or requests to a retired model) and a **quality regression** (HTTP 200, worse answers: wrong, shorter, refused or against policy). During: triage, mitigation, rollback, communication. After: regression evaluations, monitoring coverage, postmortem findings.

### Move 9 · Decide the kind, then triage in order

| Situation | Helps | Does nothing |
|---|---|---|
| Quality regression after your release | Roll back the release in the window | Retries and platform moves: the requests succeeded and your release is the same everywhere |
| Quality regression, no change of yours | Count bad answers per platform, model, customer and release | Calling it random before splitting it |
| Provider-side outage | Circuit breaker to a tested platform, degraded mode, status note, support case with request IDs | Rollback, server-side fallback, more retries |

In 2025 three infrastructure bugs degraded quality intermittently, with different symptoms on different platforms at different rates; one, a TPU server misconfiguration on the Claude API, did not affect third-party platforms. Early reports looked like normal feedback noise. Anthropic says it never reduces model quality for demand, time of day or server load, so a drop at busy hours points to a change.

Five triage questions, in order: **Is it real** (a signal held above its limit, or agreeing reports, not one high reading)? **Outage or quality regression?** **How big** (say whether you count requests, users or customers)? **What changed** in the 24 hours before the first symptom (model ID, prompt, harness, tools, routing, index, configuration), plus the provider's errors by type? **Who owns it and how severe** (one lead, one channel)? Test errors before quality, because an error has no answer to grade and can hide the quality signal. Date the first symptom from the harm check, and run the change window from 24 hours before it to the end of the first bad bucket, latest first. Call it provider-side only with no change of yours in the window, every error a 500 or 529, and errors on every API key and model.

### Move 10 · Mitigate before proof, in the right order

In 2025 Anthropic reverted a change as a precaution even though it could not reproduce the bug. Options, fastest and easiest to undo first:

1. Roll back the change in the window.
2. Flag the feature off or into a degraded mode.
3. Move traffic to a fallback built and tested before the incident.
4. Pause batch or agent work that writes to systems of record.
5. Fix forward only if there is no rollback, or rolling back would be unsafe.

Not on the list: a larger model (untested, undoes nothing) and server-side fallback (only a safety classifier decline triggers it). Decide in advance who may act: in the Academy's example, 1σ logs, 2σ has Claude diagnose read-only, 3σ lets Claude act only through a pull request or a pre-approved runbook, such as triggering the existing rollback pipeline after the on-call engineer approves in the alert's thread.

> **The exam trap:** adding server-side fallback during a 529 outage, or rolling back your own release when 529s rose on every key and model with nothing of yours in the window. Also wrong: holding the rollback until the root cause is proved.

### Move 11 · Roll back what you can name, then prove recovery

A rollback can undo a pinned model ID, a prompt version, a tool or Managed Agents version, an index build, or a flag. It cannot undo a provider fault, a retired model, data already written to a system of record, or persistent state (caches, pinned tool lists, running Managed Agents sessions; choose a soft rollback, where running conversations finish on their release, or a hard one, where they move at the next turn). Callers on a bare alias or bare agent ID get whatever is latest, so pin explicit versions; for models before the 4.6 generation put the dated ID in the release. Make rollback the most rehearsed path: one command, exercised in staging, that refuses a missing or retired target and refuses to restore a release it rolled back from.

The error rate cannot show recovery from a quality regression, because it was normal throughout. Replay the failing requests on the restored release (or have a validated judge grade a live sample) and check the failure rate is back at its baseline; report no recovery if nothing answered.

**Bundled releases.** If the release changed several things at once (model snapshot, index build, prompt version, concurrency), the rollback restores service but cannot say which change did the harm. After recovery, reintroduce each change as its own release through the pointer and measure it (the harm check, plus stage timings for a latency fault) before the next. A canary of the whole bundle limits the blast radius but still cannot attribute the drop.

**Duplicate writes.** Queues and webhooks usually deliver at least once, so a redelivery, or draining a degraded-mode queue, can run the same write twice, and no rollback removes it. Record each stable event ID in a durable ledger (a table with a unique key, not a per-worker in-memory set), check it before the write, reconcile against the authoritative status in the system of record, then correct the duplicates already written. For Message Batches the docs describe polling `processing_status` until `ended`, not a completion webhook, and results can come back in any order, so match on `custom_id` (as of December 2026, check docs.claude.com).

> **The exam trap:** declaring a quality incident over because the post-rollback error rate looks normal.

### Move 12 · Communicate to four groups

Responders: one thread with what broke, why and the proposed fix. Support and account teams: what customers will see and what to say. Affected customers: a status-page note during, a review after, with how many were affected and for how long; suspect deploys stay in an internal appendix. The provider: a support case with the `request-id` of failing responses. After a quality regression, list for customers the wrong answers they might have been given, and what to check. Name neither the release nor the prompt.

### Move 13 · Close the loop: cases, monitors, postmortem

**Regression case**, five steps: the captured request as sent; a check by code or judge; **proof** that it fails on the broken release and passes on the fix (a rate over several runs if intermittent); near variants; into the suite with the incident ID (regression evals should pass nearly 100% of the time). Drop any case that never fails on the broken release, such as one written from the incident summary. Run intermittent cases several times and fail the suite if any run fails. Before its April 2026 regression Anthropic had weeks of internal testing with no regressions in the evaluations it ran; a broader set found the drop.

**Monitoring:** the suite runs when you run it; monitors watch live traffic and catch faults from inputs, the provider, serving and data. Ask which signal would have shown this first and why it did not (missing, averaged away, sent to nobody), and which cheap signal now covers it, with an owner. An error alert can never fire on a fault made of HTTP 200 answers; alert on the harm check. Faults that arrive with no release of yours (a nightly index rebuild, a supplier feed, a growing memory file) never meet a suite that runs only at release, so extra cases are not the answer: add a scheduled live check of real answers against the source of truth, with an alert and an owner.

**Postmortem**, blameless, five parts: a timeline from evidence (first bad request, first signal, page, mitigation, confirmed recovery); impact with its size named; root cause kept apart from contributing factors (why it shipped, why nobody caught it, why mitigation took so long); what went well; actions with an owner, a due date and a kind (eval, monitor, process or design). Track them after the meeting and measure the share of findings that become merged fixes.

> **The exam trap:** a regression case written from the summary and never run on the broken release; a lower 5xx threshold after a fault made of 200s; a postmortem that names the engineer and leaves actions without owners. Also wrong: re-shipping a bundled release whole to find the culprit, and deduplicating redelivered events in memory.

### Remember (4.2)

- Outage or quality regression first; then a change of yours in the window.
- Mitigate before proof; roll back only what you changed; never a bigger model mid-incident.
- Server-side fallback fires on classifier declines only. 529s on every key and model: circuit breaker and degraded mode.
- Recovery from a quality regression is shown by replays of the failing requests, not by the error rate.
- A case must fail the broken release and pass the fix. Every action has an owner, a date and a kind.
- Bundled release: roll back, then reintroduce one change at a time. Duplicate deliveries: a durable ledger of event IDs.

## Practice

Worked question: [Q4, the rollback that looked finished](../practice/episode-questions.md#q4--domain-4-the-rollback-that-looked-finished).
