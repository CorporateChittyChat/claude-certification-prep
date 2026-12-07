# Domain 4: Evaluation, Testing and Optimisation

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts are as of December 2026: check docs.claude.com.

*17% of the exam, seven lessons (4.1, 4.2, 4.7, 4.3, 4.4, 4.5, 4.8; the numbers follow the exam guide's task statements). Videos for this track are not out yet; this guide and the Domain 4 study notes on the Learn page are the written lesson.*

One idea runs through the whole domain: **measure the right thing, against a bar set in advance, and change one thing at a time.** Most wrong answers either measure after the fact, raise a number that never looked at the failure, or change something the evidence does not implicate.

## The seven moves

### Move 1 · Name what the suite missed (4.1)

A metric has three parts: **definition**, **method with its cases**, **target with its baseline**. Define success criteria before the build; a bar set after launch is whatever the system scored.

When a failure escapes a passing suite, it missed one of three things: a **dimension** (accuracy, groundedness, latency, cost, safety, security), a **grading target** (the grader inspected the wrong thing) or a **case**. Five steps: describe the failure; list each metric with its dimension and target; score the failing output against each; name what was missing; specify the new metric and run it on the failing release's saved outputs. **It must fail that release.** Then add the input as a case, and grade a nightly sample of live answers to find more.

| Users saw | Missing | Metric that catches it |
|---|---|---|
| Answer contradicts its passage | Groundedness | Validated judge: answer vs retrieved passages (supported, unsupported, unknown) |
| "Booked" but nothing booked | Grading target | Code checks the **final state** of the records |
| Slow first words | Latency | p95 time to first token, not the mean |
| Bill far above plan | Cost | Cost per completed task at expected volume |
| Harm, or blanket refusal | Safety | Harmful-output rate **and** over-refusal rate |
| Leak after an injected instruction | Security | Injection cases in documents, emails, tool outputs |

Accuracy compares an answer with the expected answer you wrote; groundedness compares it with the passages it was given. Wrong grading targets: the format, one score for the whole output, the reply, a proxy. Grade code-checkable fields with code; give the judge the rest. Latency: time to first token for streamed chat, total completion time (baseline latency) for pipelines, targets on p95 or p99. Safety example from Anthropic: under 0.1% of 10,000 outputs flagged for toxicity. A **success metric** should improve; a **guard metric** must not worsen. Leading signals (refusal rate) warn; lagging proof (a formal evaluation) decides. Push a proxy hard and it can rise while the outcome stays flat: the **proxy trap**.

Pick the **kind of test** by the risk the requirement names:

| Test type | Catches | When |
|---|---|---|
| Unit (your own code, fixed inputs, no model call) | Logic errors in code you control | Every commit |
| Integration or end-to-end (agent, tools, a test instance of the downstream system) | Broken contracts at the seams; actions that never land | Before release and before any supplier or tool change |
| Smoke (a handful of cases) | A build that no longer starts or answers | Every pull request |
| Regression (inputs that failed before) | A fixed fault returning after a prompt, template or model change | Full suite, required check |
| Adversarial (injections, leading questions) | Safety and security failures | Before go-live and after changes |

Unit tests built on responses the team wrote prove only the team's assumption: a supplier's format change needs an end-to-end test against the supplier's test instance, with code checking the final state.

> **The exam trap:** lifting the accuracy target when a reply contradicts the passage it was handed. Accuracy never compares replies with passages. Also wrong: a metric for the step that worked (retrieval, when the trace shows the right passage), a post-release survey, mean latency as the SLA, harmful-output rate alone.

### Move 2 · Derive the evaluation from the process (4.2)

Each evaluation serves one decision: a prompt edit, a model swap or the release gate. **Criterion:** start from the business outcome and ask what one wrong answer costs; the dearer the mistake, the higher the floor. Criteria are specific, measurable, achievable and relevant, with a baseline from today's process. **Portion:** valid when the decision changes it, answers are known in advance, cases look like production, and the result arrives in time. The business outcome itself arrives weeks later; check it after launch.

| Decision | Portion and method |
|---|---|
| Prompt change | The step the prompt runs in; full suite, a smoke eval on each pull request; old and new prompt on the same cases |
| Model change | Every step the model runs; same prompt, same cases |
| Release gate | Full suite with all four populations, as a required check |

**Populations:** representative and edge (missing, irrelevant, overlong, harmful or ambiguous input) at production share; adversarial (injection, leading questions) and regression (one per incident) sized by risk. **Golden set:** versioned, held out (no case doubles as a few-shot example), refreshed. Report standard error and a confidence interval; run a power analysis; over-sample high-stakes behaviour. **Pairing rule:** code (exact match, string match, schema validation) where it can grade; a judge with a detailed rubric where it cannot; people to check the judge and settle unclear cases. Prefer more automated cases over fewer hand-graded ones.

**Acceptance is not correctness.** A 94% acceptance rate shows reviewers took the drafts, and checking falls as trust grows. Score a blind sample of accepted drafts against expert answers worked out from the source, by case type. Errors clustered on a rule the system never saw are a **scope gap**: add the rule to the specification and the cases, then score again. Every stated requirement (cost ceiling, response time, access) gets its own metric; write criteria and slices first, then label the set, then score.

> **The exam trap:** judging a prompt change by a business outcome measured weeks after release. Also wrong: a round-number threshold, more happy-path cases for recurring incidents, eval cases pasted in as few-shot examples, human review of every case, an unvalidated judge, a reviewer acceptance rate offered as accuracy.

### Move 3 · Calibrate the judge, then correct the bias (4.7)

Check the design first: detailed rubric; a fixed output through a JSON schema; an **unknown** option; thinking on; strengths, weaknesses and reasoning with each grade (bare scores cluster mid-scale); source, answer and rubric in separate XML tags; a judge model that did not write the answers. Calibrate on a blind hand-graded sample, read every disagreement and note length, writing model, date and pair position. Spread-out disagreements mean an unclear rubric; clustered ones mean a bias.

| Disagreements share | Bias | Correction |
|---|---|---|
| One slot of a pair | Position | Ask twice with the order swapped; a win only if both agree; or grade each alone |
| Length | Verbosity | Rules name facts, judge checks each against the source, length earns no credit |
| The judge's own model | Self-preference | A judge model that wrote neither set |
| Same answers, new grades | Judge drift | Pin a model ID (an alias may move), version rubric and prompt, re-grade a fixed human-graded set after every change |

Model IDs versus aliases (as of December 2026, check docs.claude.com): a model ID names one fixed model for its whole life. From the 4.6 generation on the ID carries no date (`claude-opus-5-5`); older IDs carry one (`claude-haiku-4-5-20251001`); the 4.5 models also accept aliases (`claude-haiku-4-5`) that may move. Ask "ID or alias?", not "is there a date?". Anthropic's research team found one judge call returning a 0.0 to 1.0 score plus pass or fail tracked human judgement better than a separate judge per rubric rule. In code: send the JSON schema in `output_config`, leave room in `max_tokens` for default-on thinking, treat any `stop_reason` other than `end_turn` as no grade, and compare enum values case-insensitively.

> **The exam trap:** more pairs for a position bias, or "write shorter replies" for a verbosity bias. The judge repeats the error on every new pair and still rewards length. Also wrong: a candidate-model judge refereeing its own model, revising the assistant when unchanged answers get new grades, grading everything by hand.

### Move 4 · Compare configurations with enough trials (4.3)

Offline evaluation gates every candidate; an online A/B test validates it against the live baseline. Fix the success metric, guard metrics and decision rule before the run; a guard metric that worsens means failure. Change **one variable**, record the result as the new baseline, then test the next.

Budget: cost = cases × trials × 2 × cost of one trial including grading (batch is 50% off when nobody waits). Pair by case; report the mean difference, its standard error and the 95% interval (± 1.96 SE). **Cluster on the case:** average each case's trials, then compute the error across cases.

```
SE = √( (case-to-case variance + run-to-run variance ÷ K) ÷ cases )
detectable difference ≈ 2.8 × SE   (80% power, 5% false positives)
```

Trials shrink only the run-to-run part. With 250 cases, variances 0.05 and 0.24: 5 trials detect 5.5 points; unlimited trials never go below about 4. Below that, only more cases help, so say before the run what the design can detect. Risky swaps go **shadow run, then canary, then A/B test**, with numbered versions and a tested rollback.

> **The exam trap:** counting every trial as a separate case. The error comes out too small and you find a difference that is not there. Also wrong: changing model and prompt together, releasing on an offline pass, a winner from a handful of cases, spending the budget on trials to chase a smaller difference, a rollback plan in place of staged exposure.

### Move 5 · Read the trace before you touch anything (4.4)

Order: read logs and traces (pause any action still affecting others); confirm a pattern; line the first failure up with versioned, timed changes and test simultaneous changes one at a time; isolate the first step that goes wrong; classify; run the cheapest decisive test; fix that step and remove any symptom patch elsewhere; add regression cases.

| Trace shows | Cause | Action |
|---|---|---|
| Output shifts with wording, format drifts | Prompt failure | Explicit rules, data boundaries, exact format, examples, structured outputs |
| Wrong, outdated or missing passages; started with a corpus event | Retrieval | Re-embed, rebuild the index, fix the search |
| Right passages, wrong or extra claims | Hallucination | "I don't know" allowed, supporting quotes, documents only, measure groundedness |
| Error result, invalid call, wrong tool | Tool error | `is_error: true` with guidance, fuller descriptions, `strict: true`, retry limit |
| Briefing omits what the subagent needs | Subagent error | Objective, output format, tools and sources, boundaries in every briefing |
| Hard cases fail under every prompt | Model mismatch | Higher effort, then a stronger model that passes the suite |

Subagents see only their briefing and return only a final message; `parent_tool_use_id` lets you follow them in an Agent SDK trace. API rate-limit and overload errors are not tool errors. For a hallucination, also use thinking (read its summary with `display` set to `summarized` in the thinking configuration, as of December 2026) and best-of-N verification: run the prompt several times and compare. For model mismatch, try a higher effort on the same model before a stronger one. An agent's own explanation and one clean re-run are hypotheses.

> **The exam trap:** rewriting the prompt after a corpus refresh. A prompt cannot add a passage retrieval never returned. Also wrong: upgrading the model first, calling every confident wrong answer a hallucination, editing or reverting before reading the traces, temperature 0 (it never guaranteed identical outputs; as of 4 December 2026, Claude Mythos Preview and every model from Claude 4.7 on refuse a non-default value, and API version 2026-10-21 refuses the parameter).

### Move 6 · Find the concentration, then the lever (4.5)

Measure first: by stage (a workspace or key each; stages that share a cached prefix stay in one workspace), by token kind and by task (price the tail). Usage fields: `input_tokens` (after the last breakpoint), `cache_creation_input_tokens` (split into 5-minute and 1-hour writes), `cache_read_input_tokens`, `output_tokens`. **Hit rate = reads ÷ (reads + writes + uncached).** Agent loops median 84%; under about 80%, look for a breaker. Writes every time: changing text before the breakpoint. Nothing either way: not marked, or below the model's minimum cacheable length (512 to 4,096 tokens depending on the model as of December 2026; a short prefix is silently not cached). Reports: the Usage and Cost API splits counts by model, workspace and service tier; Anthropic now calls it legacy and points new integrations to the Usage and Cost Analytics API (as of December 2026). Each workspace has its own cache. Re-writes after gaps: pick the 5-minute or 1-hour lifetime.

State the quality floor first; re-run the evaluation after every change. Caching, trimming and batch keep quality; model choice, effort and output caps trade it. Batch (50% off, results within 24 hours) only where nobody waits. Latency: streaming for a person watching, fewer tokens, parallel independent read-only tool calls.

> **The exam trap:** batch discounts for a chat where a user waits for each reply. Also wrong: the smallest model without a re-run, caching for context overflow or unique documents, shorter outputs when uncached input dominates, switching caching off at a near-zero hit rate.

### Move 7 · Migrate inside the timeline (4.8)

States: active, legacy, deprecated (replacement named, retirement date set, at least 60 days' notice for public models), retired (requests fail). Bedrock and Google Cloud set their own dates. Audit callers with the Console usage export, pin every caller to an exact model ID, plan backwards from retirement.

Regression run: make the migration guide's code changes, change only the model, set effort explicitly, run each case two or more times, compare case by case, group regressions by kind and field, measure cost and latency on both.

| Finding | Response |
|---|---|
| A caller uses an alias or shared "latest" name | Pin |
| Regressions cluster, caused by an instruction written for the old model | Re-tune (soften aggressive wording, fresh effort sweep), re-run the full suite |
| The candidate runs production | Re-baseline quality, cost and latency on accepted results |
| Unfixable, unaccepted regressions and time remains | Defer to a dated re-test before retirement |

Count fixes as well as regressions; a model that fails 19 cases can have at most 19 fixes, so check the arithmetic in any table you are shown. Effort defaults differ by model (as of December 2026 Claude Opus 5.5 defaults to medium, most others to high), so set it explicitly and run a fresh sweep. Re-tuning means softening aggressive wording the newer model overtriggers on and reducing old "be thorough, use tools" pushes. Ready when every caller is pinned, code changes are made, every regression is fixed or accepted, and rollback time remains. Roll back model ID and prompt version together. A small change on a stable pinned ID points to an infrastructure update.

> **The exam trap:** switching because the candidate passes more cases in total. The total hides a cluster in one kind. Also wrong: re-baselining before regressions are fixed or accepted, deferring past retirement, pinning as the whole response, re-tuning the prompt before the first regression run.

## Remember

- A new metric must fail the release that failed. Groundedness compares with passages, accuracy with expected answers.
- Grade an agent by the final state of its records, never its reply.
- Test where the risk lives: unit for your code, end-to-end for seams, regression for old faults, adversarial for hostile input.
- Acceptance is not correctness: score accepted drafts blind against expert answers; a cluster on an unseen rule is a scope gap.
- Floor from the cost of one wrong answer. Evaluate the step the decision changes; check the outcome after launch.
- Representative and edge at production share; adversarial and regression by risk. Golden sets: versioned, held out, refreshed.
- Find what the judge's disagreements share; correct the judge, not the assistant.
- One variable at a time; cluster on the case; trials buy down noise, only cases lower the floor.
- Read the trace first. Wrong passages: retrieval. Right passages, wrong answer: hallucination.
- Measure the largest share, choose its lever, re-run against the floor stated in advance.
- Read regressions by kind; re-baseline only accepted results; never defer past retirement.

## Practice

Worked question: [Q4, the right passage, the wrong day](../practice/episode-questions.md#q4--domain-4-the-right-passage-the-wrong-day).
