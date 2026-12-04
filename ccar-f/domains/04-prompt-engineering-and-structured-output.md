# Domain 4 — Prompt Engineering and Structured Output

*20% of the exam, task statements 4.1 to 4.6. The videos for this domain are not out yet; they will join the [series playlist](https://www.youtube.com/playlist?list=PLAn8gbZHOszE). Until then, this guide and the Domain 4 study notes on the Learn page are the written version. Product facts were checked against [docs.claude.com](https://docs.claude.com) on 4 December 2026; confirm them on the day you study.*

Domain 4 asks one question six ways: **how do you get output you can trust without reading every line yourself?** The answers run in order. Say exactly what you want (4.1). Show it (4.2). Fix the shape with a schema (4.3). Check the meaning in code and feed the error back (4.4). Run the bulk work cheaply when nobody is waiting (4.5). Have something other than the author review it (4.6).

## The moves

### Move 1 — Write criteria, not moods (4.1)

"Be conservative." "Only report high-confidence findings." "Use your judgement." Each sounds like engineering. None tells the model what to flag. The model cannot act on a mood, so the output does not change.

An explicit criterion names a category and a trigger:

| Vague | Explicit |
|---|---|
| Check that comments are accurate | Flag a comment only when the behaviour it claims contradicts what the code does |
| Be conservative | Report bugs and security vulnerabilities. Skip minor style and patterns local to one file |
| Report important issues | Critical: user input reaches a SQL string unescaped. Minor: two naming styles in one module |

Three more rules sit under this move.

- **Say what to skip as well as what to report.** A list of reportable categories with no skip list still leaves style nits in the output.
- **Define severity with code, not prose.** "Could cause data loss" has to be interpreted on every run. A real snippet per severity level does not. Consistent classification comes from the examples.
- **One noisy category poisons the rest.** Trust is given to the whole report. If the "docs mismatch" findings are wrong four times in ten, developers stop reading the security findings too, however accurate those are. Switch the noisy category off, rewrite its criteria with examples, measure it, and switch it back on when its precision is acceptable.

Self-reported confidence is poorly calibrated: the model is often sure of wrong findings. Confidence has one proper job, routing uncertain findings to a person (Move 6), and it comes after the criteria, never instead of them.

> **The exam trap:** "Add *only report high-confidence findings* to the prompt." It reads like a precision fix. It is a vague instruction plus an uncalibrated number. The answer that wins names categories, triggers and examples, or disables the failing category while it is repaired.

### Move 2 — Show two to four examples, with the reasoning (4.2)

When detailed instructions still give uneven output, more instructions will not help. Examples will. Few-shot examples are the first tool for consistency. Reach for them on three signals:

1. **The format drifts** between runs although the prompt describes it. Show the exact shape: location, issue, severity, suggested fix.
2. **Judgement on borderline cases is inconsistent**: the same pattern is "critical" in one file and "minor" in the next, or an ambiguous request goes to a different tool each time.
3. **Extraction returns empty fields for data that is in the document**, usually because it sits in a sentence, a footnote or an informal phrase rather than a table.

How to build them:

- **Two to four, targeted.** One example is an anecdote. A dozen is token cost with little gain. The exam guide says 2 to 4; Anthropic's current prompting guidance (checked 4 December 2026) suggests a few more can help. On the exam, answer with the guide.
- **Aim at the failing cases**, not the easy ones the model already gets right.
- **Include the reasoning**: why this action and not the plausible alternative. Reasoning is what lets the model generalise to a pattern you did not list. Without it the model matches surface features.
- **Pair an acceptable pattern with a genuine issue.** Contrast teaches the boundary, which cuts false positives without blinding the reviewer.
- **Vary the document structure** in extraction examples: a table and a paragraph, an inline citation and a bibliography, a methodology section and details buried in the text. This also reduces hallucination, because the model learns where to look instead of inventing a value.

Few-shot is not the fix for everything:

| Symptom | First fix |
|---|---|
| Format changes between runs | Few-shot examples of the format |
| Borderline cases judged inconsistently | Few-shot examples with reasoning |
| Empty field, data present in narrative text | Few-shot examples from varied structures |
| Malformed JSON | Tool use with a JSON schema (Move 3) |
| Invented value for a field the document lacks | Make the field nullable (Move 3) |
| Wrong tool chosen | Better tool descriptions first, then examples |
| Line items do not add up to the total | Validation and retry with the error (Move 4) |

> **The exam trap:** "Add more detailed instructions." The prompt already has them and the output still drifts. Describing a format again is weaker than showing it. The other decoy is "add an example for every variant": coverage by volume, when the skill is two to four examples that teach the reasoning.

### Move 3 — Get structure from a tool schema, and let fields be empty (4.3)

Asking for JSON in prose gives you JSON most of the time. Production needs all of the time. **Tool use with a JSON schema** is the reliable route: define an extraction tool whose `input_schema` is the shape you want, and read the structured data from the `tool_use` block. That removes syntax errors: missing brackets, trailing commas, wrong types.

`tool_choice` decides whether the tool is called:

| Setting | What the model may do | Use it when |
|---|---|---|
| `{"type": "auto"}` (default with tools) | Call a tool or answer in text | A conversational reply is a legitimate outcome |
| `{"type": "any"}` | Must call a tool, picks which | Several extraction schemas, document type unknown, structured output required |
| `{"type": "tool", "name": "extract_metadata"}` | Must call that tool | One step must run first, such as metadata before enrichment |

Details that get tested:

- `auto` does **not** guarantee a tool call. The model can reply "this scan is unreadable" in prose and your parser gets nothing.
- `any` guarantees *a* tool, not the right one. The order of the `tools` array carries no priority.
- `tool_choice` is set per request. After a forced first step, send the next request with `auto`, or the model is made to call the same tool again.
- Current docs (checked 4 December 2026) list a fourth value, `{"type": "none"}`, add `strict: true` on a tool definition for guaranteed schema-valid inputs, and note that forced tool use is not supported on every model and setting, and that it skips thinking and any text before the tool call. The exam guide names three modes: auto, any and forced. Answer with those.

**A schema fixes syntax, not meaning.** Valid JSON can still hold line items that do not add up, a date in the amount field, or a value the document never contained. Those are semantic errors and they need Move 4.

Design the schema so the honest answer is expressible:

- **Nullable or optional fields** for anything a document may lack. A required field with nothing behind it is an instruction to invent. This is the primary defence against fabrication, stronger than "do not guess" in the prompt.
- **Required** only for what is always present.
- **`"unclear"` in an enum** for sources that really are ambiguous, so the model is not made to pick.
- **`"other"` plus a detail string** when categories must be able to grow. Watch the detail field and promote common values into the enum.
- **Normalisation rules in the prompt** beside the schema: dates as ISO 8601, amounts as decimals without symbols. The schema holds the shape. The prompt holds the conventions.

> **The exam trap:** "Mark every field required so the data is complete." Completeness on paper, fabrication in practice. The reverse decoy is "tool use guarantees correct extraction": it guarantees parseable extraction.

### Move 4 — Validate meaning in code, retry with the error, and know when a retry is pointless (4.4)

Two kinds of failure, two owners:

| | Example | Who catches it |
|---|---|---|
| Schema syntax error | Malformed JSON, missing required field, wrong type | Tool use with a schema |
| Semantic validation error | Items sum to 870, stated total 920; end date before start date; value in the wrong field | Your validation code (JSON Schema or Pydantic validators plus business rules) |

**Retry with error feedback** means a follow-up request carrying three things: the original document, the failed extraction, and the specific validation error ("line items sum to 870.00 but stated_total is 920.00"). A bare "try again" gives the model nothing new and it tends to repeat itself.

**The limit of retry.** A retry lets the model look again at what it was given. It works for format mismatches, structural errors, misplaced values and missed line items. It cannot work when the information is absent from the source, or lives in another document the model was never shown. There, return null if the schema allows it and route the record to a person. Retrying an absent value is how you get a confident invention. Bound the loop either way: a small number of attempts, then human review.

**Build the check into the schema.**

- `calculated_total` beside `stated_total`: the model adds the lines and copies the printed total. A mismatch is visible in the record itself.
- `conflict_detected: true` when the source contradicts itself (one clause says 30 days, another says net 60). Extract both values and flag. Do not let the model quietly choose.

**Close the loop on false positives.** Add a `detected_pattern` field to every structured finding: the code construct that triggered it. When developers dismiss findings, group the dismissals by pattern. A pattern that is dismissed again and again shows which criterion to rewrite (Move 1) and which examples to add (Move 2).

> **The exam trap:** "Retry until the field is filled." If the document does not contain the department, attempt five is no better than attempt one, only more creative. The partner trap is the retry with no error attached.

### Move 5 — Batch only what nobody is waiting for (4.5)

The Message Batches API, as the exam guide tests it:

- **50% cost saving** against synchronous calls.
- **Up to a 24-hour processing window.** Most batches finish much sooner. None is promised to.
- **No guaranteed latency SLA.**
- **No multi-turn tool calling inside one request.** A batch item cannot run your tool mid-request and carry on from the result.
- **`custom_id`** on every request, to match each result to its request. Results do not have to come back in order.

The matching rule: **synchronous for blocking work, batch for latency-tolerant work.**

| Blocking: stay synchronous | Latency-tolerant: batch |
|---|---|
| Pre-merge checks | Overnight technical-debt reports |
| Review feedback a developer is waiting on | Weekly audits |
| Any step a person or a pipeline is held up by | Nightly test generation, bulk document extraction |

**SLA arithmetic.** Plan for the worst case, not the usual case. The guide's own figures: a 30-hour promise with a 24-hour window leaves 6 hours for everything else, so submit a batch every 4 hours. A document that arrives just after a submission waits up to 4 hours, then up to 24: inside 30 with margin. Submit every 6 hours and the margin is zero.

**Failures.** Read the results, find the failed `custom_id`s, and resubmit **only those**, changed so they can succeed: chunk the document that overran the context limit, do not just send it again. Resubmitting the whole batch pays twice for every success.

**Before the big run.** Refine the prompt on a small sample that covers the range of documents. Every point of first-pass success you gain is resubmission cost you do not pay.

Current docs (checked 4 December 2026) add figures the exam does not ask you to recall: a batch holds up to 100,000 requests or 256 MB, unfinished requests expire at 24 hours, and results stay available for 29 days. They also treat Anthropic-run server tools differently from tools your own code executes. The guide's line, no multi-turn tool calling within a single batch request, is the exam answer.

> **The exam trap:** "Move both workflows to batch and poll for completion," or "batch with a timeout fallback to real time." Both design a blocking step around best-case timing. Half price is not worth a developer waiting a day to merge. The quieter decoy is "avoid batch because results arrive out of order": that is what `custom_id` is for.

### Move 6 — Have a different instance review, in focused passes (4.6)

**Self-review is weak review.** A model that wrote the code still holds the reasoning that produced it. Asked to check its work in the same session, it tends to confirm its decisions. "Review carefully" does not change that, and neither does extended thinking: the original reasoning is still in context. A **second, independent instance** that sees only the output, with none of the author's reasoning, catches the subtle issues.

**One pass over many files dilutes attention.** The symptoms are specific: detailed comments on some files and thin ones on others, obvious bugs missed, and the same pattern flagged in one file and approved in another. Split the work:

1. **Per-file passes** for local issues. Each file gets the whole of one invocation.
2. **A separate integration pass** for what no single file shows: data flow across files, API contracts between modules, and contradictions among the per-file findings.

A bigger context window is not the fix. The model can hold fourteen files. It does not attend to them evenly. Voting across three full-PR runs is not the fix either: requiring agreement throws away real bugs that are caught only some of the time.

**Verification passes with confidence.** Have the reviewer report a confidence beside each finding so that review can be routed: clear findings to the developer, doubtful ones to a person. Calibrate the threshold against labelled examples before anything automatic depends on it. Raw confidence is a ranking aid, not a measurement.

The extra passes cost more. They are worth it where a missed issue is expensive: CI gates, financial extraction, compliance work.

> **The exam trap:** "Switch to a higher-tier model with a larger context window." Capacity is not attention. Its sibling is "ask the generator to double-check its own output", which keeps the bias that hid the bug.

## Remember

- Criteria name categories and triggers. "Conservative" and "high-confidence" name nothing.
- A noisy category costs trust in every category: disable it, fix it, re-enable it.
- Severity levels are defined by code examples.
- Inconsistent output: two to four targeted examples with reasoning, before more instructions.
- Tool use with a JSON schema ends syntax errors. It does not end semantic errors.
- `auto` may answer in text. `any` must call a tool. Forced must call the named tool.
- Nullable beats required when the source may be silent. Add `"unclear"`, and `"other"` plus detail.
- Retry with the document, the failed output and the exact error. Never retry for information that is not there.
- `calculated_total` against `stated_total`; `conflict_detected`; `detected_pattern`.
- Batch: half price, up to 24 hours, no SLA, no mid-request tool calls, `custom_id`. Blocking work stays synchronous.
- Resubmit only failed `custom_id`s, modified. Tune on a sample first.
- Independent reviewer, per-file passes, then an integration pass. Calibrate confidence before routing on it.

## Practice

Worked questions: [Q7, the invented field](../practice/episode-questions.md#q7--domain-4-the-invented-field) and [Q8, the retry that cannot work](../practice/episode-questions.md#q8--domain-4-the-retry-that-cannot-work).
