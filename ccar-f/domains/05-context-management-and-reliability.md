# Domain 5 — Context Management and Reliability

*15% of the exam, six task statements (5.1 to 5.6). The videos for this domain are not out yet; the [series playlist](https://www.youtube.com/playlist?list=PLAn8gbZHOszE) gets each one as it is published. This domain shows up inside three of the six exam scenarios: the customer support agent, the multi-agent research system and structured data extraction.*

The domain asks one question in six ways: **what does the model actually have in front of it, and what happens when something goes wrong?** Most wrong answers either trust the model to cope ("tell it to pay attention") or hide the problem ("return an empty result").

## The moves

### Move 1 — Keep the facts out of the summary (5.1)

Long conversations get summarised to save room. A summary keeps the gist and drops the specifics. The specifics are exactly what a transaction needs: amounts, percentages, dates, reference numbers, and what the customer was promised or said they expect.

| Turn 2, as said | After summarising |
|---|---|
| "You promised a £38.40 credit on account BB-20417 by 14 May." | "Customer is waiting for a credit." |

The fix is a **persistent case facts block**: a small structured block of transactional facts that your code puts in every prompt, outside the summarised history. It is never summarised. When one session covers several issues, each issue gets its own entry (its own ID, amount and status), so one issue's numbers cannot bleed into another's.

Four more habits belong to this task statement:

- **Send the whole conversation each time.** The Messages API keeps no memory between calls. Leave turns out and the model loses the thread. The case facts block is what lets you summarise the chatty part safely.
- **Trim tool results before they enter the history.** An account lookup can return forty-odd fields when the task needs five. The other thirty-five are re-read on every later turn. Trim in the tool itself or in a PostToolUse hook. Once a bloated result is in the history, it stays.
- **Mind the middle.** Models handle the start and end of a long input reliably and can skip what sits in the middle. So put a key-findings summary first and give the detail explicit section headings.
- **Ask upstream agents for data, not diaries.** A subagent that returns its whole reasoning chain eats the next agent's budget. Have it return key facts, citations and relevance scores, with metadata: dates, where the source was found, how the figure was produced.

> **The exam trap:** "Instruct the summariser to keep every figure word for word" and "tell the model to read the whole input carefully". Both are prompt reminders for a structural problem. The summary fix is the case facts block; the position fix is key findings first with headings. A bigger context window is the other distractor: it delays the problem and fixes nothing.

*(Prompt caching exists and cuts the cost of a repeated prefix. The exam guide lists its implementation details as out of scope: know that it exists and what it is for.)*

### Move 2 — Escalate on the right three triggers (5.2)

There are three good reasons to hand a customer to a person:

| Trigger | What it looks like | What the agent does |
|---|---|---|
| The customer asks for a human | "Put me through to a person." | Hands over in that reply. No investigating first, no "let me try". |
| A policy gap or exception | The policy is silent or ambiguous on this request. | Escalates. The agent does not invent policy. |
| No meaningful progress | It has genuinely tried and cannot move the case on. | Escalates with what it tried. |

Tell a **gap** from a **violation**. A request the policy clearly refuses (a return outside the stated window) has an answer: no. The agent gives it. A request the policy never mentions (matching a rival shop's price when the policy only covers your own price drops) is a gap, and a gap goes to a person. "Complex" on its own is not a trigger.

Two signals look useful and are not:

- **Sentiment.** How upset someone is says nothing about how hard the case is. An angry customer with a late parcel is an easy case. A calm one asking for an exception is a hard one.
- **The model's own confidence score.** It is poorly calibrated: often sure of itself on the hard cases and hesitant on the easy ones.

Frustration without a request for a human: acknowledge it and offer the fix, if the fix is within the agent's reach. If the customer then repeats that they want a person, hand over.

When a lookup returns several matching customers, **ask for another identifier** (email, postcode, order number). Never pick the most recent or most active record. A wrong pick shows one person's data to another or acts on the wrong account.

The proportionate first fix for bad escalation calibration is **explicit criteria in the system prompt, with few-shot examples** of escalate versus resolve. Try that before any new infrastructure. When the agent does hand over, it sends a structured summary (who, what was found, what was tried, recommended next step), because the person picking it up may not see the transcript.

> **The exam trap:** the self-reported confidence score, the sentiment threshold and the separately trained classifier. The first two measure the wrong thing; the third is heavy machinery before the prompt has been tried. The second trap is "attempt a quick resolution first" when the customer has plainly asked for a human.

### Move 3 — Fail loudly, with detail (5.3)

A subagent that fails must tell the coordinator four things:

1. **Failure type**: transient (timeout, rate limit), validation (bad input), business (a rule was broken) or permission (access denied).
2. **What was attempted**: the tool, the query, the parameters.
3. **Partial results**: anything gathered before the failure.
4. **Alternatives**: another source, a narrower query, a different approach.

With that, the coordinator can choose: retry, rephrase, switch source, carry on with what it has, or escalate.

| | Access failure | Valid empty result |
|---|---|---|
| What happened | The tool never reached the data (timeout, refused connection, no permission) | The query ran and matched nothing |
| What it means | We do not know | The answer is "none" |
| Next step | Decide whether to retry or switch | Accept it. Do not retry. |

Three anti-patterns:

- **Silent suppression**: catching the error and returning an empty list marked as success. The coordinator thinks the search ran. The report looks complete and has a hole in it that nobody can see. This is the worst one.
- **Killing the whole workflow** because one subagent failed. The finished work of the others is thrown away.
- **A generic status** such as "search unavailable". It hides the query, the partial results and the alternatives.

Subagents handle their own transient failures first (retry, fallback source) and only pass up what they could not fix, with what they tried. And the final synthesis carries **coverage annotations**: which findings are well supported, and which sections are thin because a source was unavailable.

> **The exam trap:** "retry with exponential backoff, then return a generic 'unavailable' status". The retry half is right, which is what makes it tempting. The reporting half throws away everything the coordinator needs.

### Move 4 — Keep findings outside the conversation (5.4)

In a long exploration of a big codebase, the model starts answering with "this follows the usual pattern" instead of the class names and call chains it found an hour ago. Its answers also become inconsistent. That is **context degradation**. It is caused by verbose discovery output piling up on top of the early findings, not by running out of tokens.

| Tool | What it does |
|---|---|
| **Scratchpad file** | The agent writes key findings to a file as it goes and re-reads the file for later questions. The file sits outside the conversation, so it does not degrade. |
| **Subagents** | A subagent does the noisy digging ("find every test file", "trace the refund flow") in its own context and returns a short structured summary. The main agent's context stays clean for coordination. |
| **Phase summaries** | Summarise phase one before starting phase two, and put the summary in each new subagent's first prompt. Subagents do not inherit the parent's history. |
| **`/compact`** | Summarises the conversation in Claude Code to free context when it fills with discovery output. Anything the summary leaves out is gone, so durable findings go in the scratchpad. |
| **State manifest** | Each agent exports its state (what was explored, findings, next steps) to a known location. After a crash the coordinator loads the manifest and injects it into the agents' prompts. |

> **The exam trap:** "use a model with a larger context window". More room fills with the same noise. The other trap is restarting the session without saving anything first: the vague answers stop, and so does everything the agent had learned.

### Move 5 — Do not trust one accuracy number (5.5)

"97% accurate overall" can hide a document type where half the fields are wrong, because the easy, high-volume documents dominate the average. Before cutting human review, break accuracy down **by document type and by field**.

Then, in this order:

1. Measure accuracy per document type and per field.
2. Have the model output a **confidence score per field**, and calibrate the thresholds against a **labelled validation set**. A raw score is not an accuracy rate: 0.9 on a date may be right far more often than 0.9 on an amount.
3. Route **low-confidence fields** and **ambiguous or contradictory source documents** to people. Reviewers are scarce, so they get the most uncertain items first, not an even share of everything.
4. Keep checking the automated stream with **stratified random sampling**, which includes the high-confidence extractions. That is how you measure the real error rate and catch a new kind of error.
5. Only then reduce review, and only on segments that have proved themselves.

> **The exam trap:** "accuracy is 97%, so automate everything above the confidence threshold". The second trap is sampling only the low-confidence items. Those are already being reviewed. The errors nobody sees are in the high-confidence pile.

### Move 6 — Every claim keeps its source (5.6)

Attribution dies at summarisation steps. A synthesis agent that paraphrases its inputs turns "41% of clinics, Health Board survey, collected March 2026" into "many clinics". Nobody can check that.

- Subagents return **structured claim-source mappings**: the claim, the source URL, the document name, the relevant excerpt, and the publication or data-collection date.
- The synthesis agent **preserves and merges** those mappings. It does not rewrite them away.
- When two credible sources disagree, **report both values with their sources**. Do not pick the newer one, the more famous one or the average. A document-analysis subagent finishes its job with the conflict included and flagged, and the coordinator decides how to reconcile it before synthesis.
- **Dates matter.** Two different figures with two different dates may be a trend, not a contradiction. Without dates the system cannot tell.
- The report separates **well-established findings from contested ones** and keeps each source's own wording and method notes ("estimate", "survey of 400").
- **Render by content type**: financial data as tables, news as prose, technical findings as structured lists. One uniform format hurts all three.

> **The exam trap:** "keep the most recent figure" and "average the two". Both produce one tidy number and destroy information. Holding the report for a human is also wrong when both values can simply be shown with their sources.

## Remember

- Summaries lose numbers. Facts live in a case facts block that is never summarised.
- Trim tool output before it enters the history. Key findings first, headings on the rest.
- Escalate on three triggers: asked for a human, policy gap, no progress. Not on mood, not on the model's own confidence.
- Several matches: ask for another identifier. Never guess.
- Errors travel with type, attempt, partial results and alternatives. Empty is not the same as failed.
- Degradation is noise, not a full window. Scratchpad, subagents, phase summaries, `/compact`, manifest.
- Break accuracy down by document type and field. Calibrate on labelled data. Sample the confident pile.
- Claim, source, excerpt, date: together, all the way to the report. Conflicts are shown, not settled.

## Practice

Worked questions: [Q9, the vanishing credit](../practice/episode-questions.md#q9--domain-5-the-vanishing-credit) and [Q10, the quiet timeout](../practice/episode-questions.md#q10--domain-5-the-quiet-timeout).
