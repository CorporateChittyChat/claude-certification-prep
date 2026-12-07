# Eight exam tips for the Professional developer exam

The CCDV-P exam tests judgement on systems that already run. Almost every question shows a production service, gives you evidence and offers four actions, each a real technique. One deals with the cause. These eight habits settle most questions.

## 1. Read the evidence and name the failure class first

Before you read the options, say what kind of failure the evidence shows. Three stop conditions in one retry path is a classification failure. Cache reads that fall to zero after a deploy point to a changed prefix. A judge that picks the first response far more often than people do has a position bias. A trace with a missing step points at instrumentation, not the model. Once the class is named, most of the options fix something else.

## 2. Read the verb in the question

"What should the team do first", "what is the most likely cause", "which change fixes it", "which change prevents it" and "how would they have noticed sooner" have different answers on the same evidence. An alert answers the last one and is a distractor for the others: logging and alerting detect, they do not prevent. A fix is wrong when the question asks you to size the problem or find which requests it hits.

## 3. If it must always hold, enforce it in code outside the model

A rule in the prompt steers the model, and text the agent reads can steer it back. Recipient allowlists, approval gates on the tool that acts, credentials scoped to the task, spawn caps and budgets checked in the harness hold whatever the model is told. When a stem says the prompt rule already failed, or untrusted content reaches the agent, the prompt option is the trap.

## 4. Branch on the signal

Rate limits, overloaded responses, length stops, refusals and context-window errors are different failures. Back off and retry the first two, raise the output budget on a length stop, send a refusal to a person or a safety path, trim the context for the last. One retry path for everything is a root cause on its own. Read stop_reason and the error type before choosing.

## 5. Replay before you blame the model

When answers go wrong, capture the exact request and replay it with everything else fixed. The fault is usually in the harness, a tool, the retrieved data or a setting. A bigger or different model chosen first hides the cause, adds cost and, during an incident, adds risk.

## 6. Measure against a baseline, and calibrate before you gate

Compare a change case by case against the current system on the same held-out cases, with an interval and with release criteria written before the run. If the grader changed, re-score the baseline with the new grader. An LLM judge or AI code reviewer runs in shadow mode and is measured against people before it gates a release or a merge; when it drifts, take that authority away until it is re-measured.

## 7. Make effects safe to repeat

Agents restart, retry and resume. Any action with an effect outside the run (a payment, an email, a ticket, a deploy) needs a recorded ID or an idempotency key, and a resumed run reads a durable log instead of trusting the model's memory of what it already did.

## 8. Know the distractors on sight

- **A stronger prompt** where a control in code is needed.
- **A lower effort level** offered as a security control: it does not remove the capability.
- **A bigger model** before anyone has replayed the request.
- **More retries or a wider backoff** for every failure, a lower max_tokens for an output-token rate limit, a higher tier for an overloaded API, a queue with no maximum size.
- **All traffic moved to the fallback for good**, or a fallback model with a smaller context window than the requests need.
- **An alert or a log** when the question asks what fixes or prevents.
- **A gate on an uncalibrated judge, classifier or AI reviewer**, or a classifier that the input text can steer as the only check on a risky path.
- **Keeping every part of the harness after a model upgrade, or stripping them all at once**, when the evidence supports changing one.

---

**Pacing:** 70 questions in 120 minutes is about 1 minute 43 seconds each. Read the evidence once, looking for the class. Answer, flag, move on, and come back with the time you saved.

**The night before:** run the [traps sheet](https://certprep.cardzo.co.in/flashcards.html?track=ccdv-p&mode=traps), redo the [worked questions](practice/episode-questions.md) cold, and reread the domain weights in the [exam logistics](exam-logistics.md).

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.
