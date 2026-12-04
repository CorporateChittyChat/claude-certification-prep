# Six exam tips for the architect exam

The CCAR-F exam tests design judgement in production scenarios. Nearly every item gives you a system that misbehaves and four ways to respond. These six habits settle most of them.

## 1. Fix the cause, not the symptom

The stem usually tells you where the fault is: a log line, a percentage, a field that goes missing. Find that before you read the options. An agent that picks the wrong tool has a tool description problem. A loop that stops early is reading the wrong signal. A summary that loses the refund amount has a context problem. The right option repairs that exact fault. The tempting ones treat what you can see: add a retry, add a cap, add a warning to the prompt.

## 2. If it must always hold, enforce it in code

Prompts guide. Code guarantees. When a rule has money, security or compliance behind it, such as "verify the customer before any refund", the answer is a programmatic gate: a prerequisite check, a hook, a schema. An instruction in the system prompt works most of the time, and "most of the time" is the failure the question describes. Keep prompts for judgement and tone.

## 3. Take the proportionate first step

Many items ask for the first or most effective change. Prefer the smallest change that fully fixes the fault: clearer tool descriptions before a routing classifier, explicit criteria before a larger model, a few targeted examples before fine-tuning, a scoped tool before a new subagent. The elaborate option is often correct engineering for a later stage and the wrong answer to this question.

## 4. Match the mechanism to the scope

Claude Code questions turn on where a setting lives. Shared with the team through the repository: project level (`.claude/`, the project `CLAUDE.md`, `.mcp.json`). Personal to you: user level (`~/.claude/`). Conventions for one kind of file wherever it sits: a rules file with a `paths` glob. A procedure you call on demand: a command or a skill. Something that must run unattended in a pipeline: the non-interactive `-p` flag. Pick the option whose scope equals the need, no wider and no narrower.

## 5. Pass context explicitly, and trust structure over inference

A subagent starts with nothing but its prompt. If it needs the findings, the constraints or the source links, they go in that prompt. The same habit runs through the exam: control the loop on `stop_reason` rather than on the wording of a reply; return structured errors rather than a generic failure; keep claim-to-source mappings rather than hoping the synthesis remembers them. Options that rely on the model inferring what it was never given are traps.

## 6. Know the distractors on sight

The same wrong answers appear in every domain. Learn their shapes and you can strike them in seconds:

- **A bigger model or a bigger context window.** It does not fix a design fault, and attention quality is not the same as capacity.
- **Sentiment or the model's own confidence score as the escalation trigger.** Neither tracks how hard the case is.
- **An iteration cap as the fix for early exit.** A cap is a safety net against runaway loops. It cannot make a loop continue.
- **"Add it to the system prompt"** for a rule that must hold every time.
- **A separate classifier model** in front of the agent, before the simple fixes have been tried.
- **Returning an empty result or a generic error** when a tool failed. The agent cannot tell "nothing found" from "could not look".
- **One mega-prompt or one long session** for work that needs separate passes or a fresh, independent reviewer.

---

**Pacing:** 60 items in 120 minutes is two minutes each. Multiple-response items say how many to pick, and every option you pick must be right on its own. Answer, flag, move on, and come back with the time you saved.

**The night before:** run the [traps sheet](https://certprep.cardzo.co.in/flashcards.html?track=ccar-f&mode=traps), redo the [worked questions](practice/episode-questions.md) cold, and reread the six scenarios in the [exam logistics](exam-logistics.md).

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.
