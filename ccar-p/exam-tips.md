# Seven exam tips for the Professional architect exam

The CCAR-P exam tests judgement one level above Foundations. Foundations asks whether you know the right mechanism. Professional gives you several sound mechanisms and a constraint, and asks which one an accountable architect would choose. These seven habits settle most items.

## 1. Find the binding constraint before you read the options

Almost every stem carries one constraint that decides the item: a cost ceiling, a latency target, a residency or retention rule, an accuracy floor, a person who must answer for the result. Name it first. Then strike every option that breaks it, however good it is otherwise. A cheaper model that misses the quality floor is wrong. A design that meets every quality bar but sends data out of region is wrong. The answer is the option that meets every binding constraint, and among those, the one that costs least of the others.

## 2. Decide who acts by reversibility, stakes and accountability

When the item asks what Claude should do and what people should keep, judge each step on three questions. Can its effect be undone cheaply? What does a mistake cost? Who must answer for it? Reversible, low-stakes steps can be delegated. Irreversible or high-stakes steps get a person before the effect lands. A step a named person is accountable for stays with that person or is shared with them. Put the checkpoint before the irreversible action, not on every step: a checkpoint on everything stalls the work and teaches reviewers to approve without reading.

## 3. Measure before you change, and blame what the evidence points at

Evaluation and diagnosis items reward the option that is driven by evidence. If a failure reached production, ask which metric or grading target would have caught it. If logs or traces are given, find the first step that went wrong: the prompt, the retrieval, a tool, a subagent, or a model that does not fit the task. Do not blame the last component to touch the output. When two configurations are compared, enough trials per case to separate the effect from run-to-run variation beats a single impressive run.

## 4. Enforce in the system what must always hold; prompt for judgement

Least privilege, tenant isolation, spending limits, approvals before irreversible actions, redaction: these are enforced in code, configuration or the orchestration layer, because a prompt instruction is followed most of the time and that is the failure the item describes. Prompts and examples are for judgement: tone, how to weigh evidence, when to ask. An option that answers a hard control with "tell the model not to" is a trap.

## 5. Take the proportionate step

Prefer the smallest change that clears the binding constraint. Revise the underspecified system prompt before moving up a model tier. Fix context composition and cache placement before buying capacity. Add the missing metric before rebuilding the evaluation suite. Add a monitoring signal before replacing the pipeline. The larger option is often good engineering for a later stage and the wrong answer to this question.

## 6. Treat everything that enters the context as untrusted

Retrieved documents, tool results, MCP server responses, web pages and third-party Skills can all carry instructions. Treat their content as data, keep privileges narrow so a successful injection can do little, and put the human checkpoint in front of the actions an injection would want. An option that relies on the model to recognise and ignore a malicious instruction, on its own, is a trap.

## 7. Know the distractors on sight

- **A bigger model, more context or a higher effort setting** for a fault in the prompt, the retrieval or the design.
- **"Add it to the system prompt"** for a control that must hold every time.
- **A human approval on every step** where only the irreversible or high-stakes ones need it.
- **Broad tool access** "so the agent is flexible", or shared credentials across tenants or roles.
- **One run of each configuration** treated as proof that one is better.
- **An LLM judge trusted as is** when it disagrees with human reviewers: check position, length and self-preference bias first.
- **A promise in the SLA or the discovery notes** that the architecture cannot actually deliver, left in the document.
- **A handoff without the runbook, the owner or the rollback**, treated as finished.

---

**Pacing:** 70 items in 120 minutes is about 1 minute 43 seconds each. Ten items are unscored and you cannot tell which, so answer everything. Each item says how many responses to select, and every response you pick must be right on its own. Answer, flag, move on, and come back with the time you saved.

**The night before:** run the [traps sheet](https://certprep.cardzo.co.in/flashcards.html?track=ccar-p&mode=traps), redo the [worked questions](practice/episode-questions.md) cold, and reread the domain weights in the [exam logistics](exam-logistics.md).

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.
