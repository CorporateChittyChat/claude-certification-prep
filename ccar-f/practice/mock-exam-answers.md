# CCAR-F mock exam — answers and explanations

Score per domain. Any domain where you missed two or more: reread its study guide and redo its worked questions before booking.

> Original practice material — not from the real exam.

### Domain 1 — Agentic architecture and orchestration

**1 — B.** stop_reason is the authoritative signal: a reply can hold text and a tool_use block together, so text says nothing about completion. A fails because a cap addresses runaway loops, not early exits. C changes behaviour without fixing the check, and a loop forced to call tools can never reach end_turn. D parses natural language, which is ambiguous.

**2 — D.** The Messages API is stateless, so the history is the model's only memory; a dropped result leaves it nothing to reason from, and a tool_use without its tool_result makes the request invalid. Shrink results at the tool and use caching or compaction. A makes Claude reason from the application's guess. B cannot restore missing evidence. C assumes server-side memory that does not exist.

**3 — A.** Missing categories with excellent depth elsewhere is the fingerprint of an overly narrow decomposition: subagents research what they are assigned. B, C and D blame downstream agents that did exactly what they were asked; synthesis can only combine what it receives, and the queries were right for the assignment.

**4 — C.** Subagents are spawned with the Task tool (the exam guide's name; current docs call it Agent and still accept Task), and allowedTools must include it for the coordinator to invoke them; without it the coordinator cannot invoke any subagent, however well they are defined (in current SDKs, which treat allowedTools as an auto-approve list, each spawn goes to the permission callback and is denied in an unattended run). A would cause wrong picks, not zero invocations. B describes normal isolation, which is handled by passing context in the prompt. D is the recommended style, not a fault.

**5 — D.** When deterministic compliance is required, prompt instructions have a non-zero failure rate; a programmatic prerequisite blocks the downstream tool until the earlier step completes. A raises the odds and gives no guarantee. B changes who handles the request, not the order of tool calls inside the agent. C detects the failure after the money has moved.

**6 — B.** PostToolUse hooks intercept tool results and can transform them before the model processes them, so normalisation happens once, in code. A acts on the outgoing call, when no result exists yet. C leaves interpretation to the model on every turn, which is the source of the errors. D inspects the output after the misreading has already shaped it.

**7 — C.** An open-ended task with unknown scope calls for dynamic adaptive decomposition: map first, prioritise, then adapt the plan to what is discovered. A applies a fixed pipeline where the steps cannot be known in advance and ignores impact. B invites attention dilution. D parallelises without a plan, so shared dependencies are found too late or not at all.

**8 — A.** Starting fresh with a structured summary is more reliable than resuming with stale tool results, and naming the changed files allows targeted re-analysis. B adds new reads beside the old ones, which stay in the history and still influence answers. C copies the same transcript, stale results included. D discards valid work and re-explores 68 unchanged files.

*Study guide: [Domain 1](../domains/01-agentic-architecture.md)*

### Domain 2 — Tool design and MCP integration

**9 — C.** The model selects from descriptions, and these two do not separate the tools. Expanding them with inputs, outputs and boundaries is the low-effort fix aimed at the cause. A adds token cost and treats the symptom. B is over-engineered as a first step and replaces language understanding with keyword matching. D is a redesign that may be valid later, not a first step for a small tool set.

**10 — A.** The tool does not distinguish an access failure from a valid empty result, so the agent cannot choose the right recovery. Marking the empty match as a success and the timeout as a retryable error fixes that. B and C tune the symptom, and C also blocks retries that are justified after a real timeout. D is silent suppression: it makes the two cases identical, which is the original fault.

**11 — D.** A scoped cross-role tool serves the frequent simple case directly and keeps least privilege; complex cases still go to the specialist through the coordinator. A over-provisions the writer, which then starts researching instead of writing. B delays verification until after the text is written and still pays the round trip. C changes nothing: the agent sees one flat tool list whichever server a tool comes from.

**12 — B.** Shared team tooling belongs in project-scoped .mcp.json, and environment variable expansion keeps credentials out of version control. A is personal configuration: it is not shared, so set-up drifts and new joiners have nothing. C commits a secret to every clone and to history. D builds what already exists; a custom server is for team-specific workflows a community server cannot handle.

**13 — C.** Callers are file contents, so Grep; re-exports under another name are invisible to a search for the original, so list the exported names and Grep for each; test files follow a naming pattern, so Glob. A fails because Glob matches paths, not contents. B floods the context with unrelated code. D misses every file that imports the renamed export and any test that reaches the function indirectly.

*Study guide: [Domain 2](../domains/02-tool-design-and-mcp.md)*

### Domain 3 — Claude Code configuration and workflows

**14 — C.** Topic files in .claude/rules/ (testing.md, api-conventions.md, deployment.md) replace a monolithic file, and @ imports let each package's CLAUDE.md include only the standards its maintainers know apply. Everything stays in the repository. A makes team standards personal, so git no longer shares them. B keeps the monolith and relies on the model to ignore most of it. D makes always-on standards depend on someone remembering to invoke them.

**15 — D.** context: fork runs a skill in an isolated sub-agent context so verbose output does not pollute the main conversation, and the exam guide describes allowed-tools as restricting tool access during the skill. A makes a task-specific workflow always loaded and fixes nothing. B is a request the model may not follow, and the output still lands in the main context. C changes who has the skill, not where its output goes.

**16 — A.** A path-scoped rule with a glob loads only for matching files and applies by file type wherever the file sits. B loads the conventions in every session and relies on inference. C is bound to folders: eighty copies to keep in step, plus one for each new folder. D depends on someone remembering to invoke it, which is not automatic application by path.

**17 — C.** A migration across dozens of files with behavioural differences is a plan mode task, and the two modes combine: plan the investigation and the pattern, then execute it. A discovers the differences through rework and applies them inconsistently. B assumes the right rewrite is known before the code has been explored. D waits for complexity that the requirement already states.

**18 — D.** Concrete input/output examples are the most effective way to communicate a transformation when prose is interpreted inconsistently; two or three pairs set the pattern. A is the interview pattern, which surfaces unknown requirements in unfamiliar domains, and here the target is already known. B is still prose and will still be interpreted. C adds no information about what correct looks like.

**19 — B.** The session that generated the code keeps the reasoning behind its choices and is less effective at reviewing them than an independent instance; a separate invocation sees only the code. --output-format json with --json-schema gives machine-parseable findings for inline comments. A and C leave the shared context in place, and a prompt request for JSON is not enforcement. D repeats the same biased review and drops anything found only once.

*Study guide: [Domain 3](../domains/03-claude-code-configuration.md)*

### Domain 4 — Prompt engineering and structured output

**20 — C.** One high false-positive category destroys trust in the accurate ones, so take it out of the report while it is repaired, and repair it with explicit criteria and concrete examples. A is another vague instruction of the kind that already failed. B is confidence-based filtering on a poorly calibrated number. D gives a stronger model the same missing rule.

**21 — A.** Empty fields for information that is present in an unfamiliar structure is a few-shot problem: show extraction from that structure, with reasoning, so the model generalises. B describes again what detailed instructions already failed to achieve. C pressures the model to produce some value, which invites fabrication. D sends the same prompt at the same text and gets the same miss.

**22 — B.** any means the model must call a tool but may choose which, which is exactly the case of several schemas and an unknown document type. A leaves auto in place, and auto may return text whatever the prompt says. C forces every delivery note and contract through the invoice schema. D gives up the structural guarantee and brings syntax errors back.

**23 — D.** Retry-with-error-feedback fixes failures the model can correct from the document, such as a missed line item. It cannot supply information that is absent from the source; that case returns null and goes to a person. A retries without the specific error. B spends scarce review time on a failure one retry can fix. C pressures the model to produce an approver that is not there, which invites an invented name.

**24 — B.** Plan to the 24-hour maximum: 36 minus 24 leaves 12 hours, and submitting every 8 hours keeps the worst case at 32 hours. A lets a contract wait up to 24 hours and then take 24 more. C has no margin at all, so any delay breaks the promise. D designs on typical completion time, and the batch API has no latency SLA.

**25 — A.** The generating session keeps the reasoning behind its choices and tends to confirm them, so the review must come from an independent instance that sees only the output. B and C keep that reasoning in context; the exam guide ranks an independent instance above both self-review instructions and extended thinking. D asks the author to grade itself with an uncalibrated number.

*Study guide: [Domain 4](../domains/04-prompt-engineering-and-structured-output.md)*

### Domain 5 — Context management and reliability

**26 — B.** Generic answers and inconsistency late in a long exploration are context degradation: discovery output has buried the early findings. A scratchpad file keeps findings outside the conversation, and subagents keep the remaining noisy digging out of the main context. A loses what was learned and a bigger window fills with the same noise. C carries all the noise into the new session. D asks for specifics the model is no longer attending to.

**27 — C.** A request the policy does not address is a gap, and a gap needs a human decision. A treats silence as a refusal the policy never stated. B invents an exception using a tool meant for something else. D leans on sentiment and self-reported confidence, neither of which tracks whether a case needs a person.

**28 — A.** A timeout is an access failure, not a valid empty result, and the coordinator needs structured error context to choose a recovery. B discards three subagents' finished work over one failure. C is better than a false success but hides the query, partial results and alternatives. D keeps the suppression and makes every genuine empty result look like a fault.

**29 — D.** An overall figure can hide invoice types or fields that fail, and a raw confidence score is not an accuracy rate until it is calibrated on labelled data. A tightens an uncalibrated number. B adds more self-report on top of self-report. C samples the pile that is already reviewed; the unseen errors are in the high-confidence stream.

**30 — B.** Conflicting values from credible sources are reported side by side with attribution, and dates show whether the difference is a contradiction or a change over time. A invents a figure nobody published. C picks by reputation and hides the disagreement. D stops a scheduled report when both values can simply be shown with their sources.

*Study guide: [Domain 5](../domains/05-context-management-and-reliability.md)*
