# Domain 1 — Agentic Architecture and Orchestration

*27% of the exam, the largest domain. Companion videos, in the [series playlist](https://www.youtube.com/playlist?list=PLAn8gbZHOszE): [Lesson 1.1, agentic loops](https://youtu.be/zWmoAmQ8yEc) (Move 1) · [Lesson 1.2, multi-agent orchestration](https://youtu.be/rN8Ca94FFv0) (Move 2) · [Lesson 1.3, subagent invocation and context passing](https://youtu.be/5alGdyop_0g) (Move 3) · [the hooks lesson](https://youtu.be/hzUY5_b5FcU) (Moves 4 and 5: gates, handoff, hooks) · [task decomposition and session resumption](https://youtu.be/EGyku36yqec) (Moves 6 and 7).*

One idea runs through the whole domain: **the model reasons, your code controls.** Claude chooses the next tool. Your code decides when the loop stops, what each subagent is told, and which rules can never be broken.

## The seven moves

### Move 1 — Drive the loop from `stop_reason` (1.1)

Claude cannot run a tool. It can only ask. Your code runs the tool and hands the result back. That exchange, repeated until the work is done, is the agentic loop. It is ordinary control flow in code: not a prompt trick, not a retry loop.

1. Send the request: system prompt, tool definitions, the **whole** message history. The Messages API is stateless, so your code is the memory.
2. Read `stop_reason`.
3. `"tool_use"`: append Claude's whole reply as an `assistant` message, run **every** requested tool, append one `user` message holding a `tool_result` for each `tool_use_id`, and loop.
4. `"end_turn"`: return the answer.

Step 3 is where loops break. A result that is never appended is a result Claude never saw.

| Looks like a stop signal | Why it is not |
|---|---|
| The first content block is text | Claude often writes "Let me check that" **and** asks for a tool in the same reply |
| Claude said "done" or "task complete" | Natural language is ambiguous; it may mean "done with this part" |
| The loop has run N times | A fixed count cuts long work short and pads short work |

A cap is fine as a **safety net** against a runaway agent: set it high, log a warning, treat a hit as a bug. It never decides that the work is finished.

Claude picks the tools and their order from context. That is **model-driven decision-making**, and it is why an agent copes with requests nobody planned for. A hard-coded "always tool A, then B, then C" throws that away. The one exception: a rule that must hold every time (money, security, regulation) is enforced in code. See Move 4.

Message rules the API enforces: the `tool_result` message comes immediately after the assistant turn that asked; results for parallel calls go together in **one** user message; `tool_result` blocks come before any text; a failed tool returns `is_error: true` with a message Claude can act on.

The exam guide tests two values, `tool_use` and `end_turn`. Current docs also list `pause_turn`, `max_tokens`, `stop_sequence`, `refusal` and `model_context_window_exceeded` (as checked for our lesson video, October 2026; confirm at [docs.claude.com](https://docs.claude.com)). The durable rule: **anything other than `end_turn` means "not finished, find out why"**. A refusal arrives as HTTP 200, not as an error.

> **The exam trap:** an agent stops too early and one option says "add an iteration cap". A cap deals with loops that never stop. It does nothing for a loop that exits too soon. The fix is the `stop_reason` check.

### Move 2 — One hub, isolated spokes (1.2)

Several agents on one task use **hub-and-spoke**. The coordinator decomposes the task, chooses subagents, passes context, aggregates results, handles errors and routes information. Subagents report to the coordinator and to nobody else.

Why one hub: **observability** (every message passes one point), **consistent error handling** (one recovery policy), **controlled information flow** (the coordinator decides what each subagent sees).

**Isolation.** A subagent starts blank. It does not see the coordinator's system prompt, its earlier messages, other subagents' results or any shared memory, because there is none. Call the same subagent twice and the second call knows nothing of the first. If a subagent needs something, the coordinator writes it into that subagent's prompt.

The coordinator's four jobs:

| Job | What it means |
|---|---|
| Dynamic selection | Invoke only the subagents this query needs. A one-line lookup does not need the full pipeline |
| Scope partitioning | Give each subagent distinct subtopics or source types, so no work is done twice |
| Iterative refinement | Read the synthesis for gaps, re-delegate targeted queries, re-run synthesis, stop when coverage is good or a round limit is reached |
| Central routing | Every message goes through the hub |

**Narrow decomposition** has a fingerprint: whole categories missing, and the parts that are present are excellent. Every subagent did its job. Nobody was asked about the rest. Better queries, a stronger synthesis model or more subagents do not fix it. A broader decomposition does.

Current Claude Code and Agent SDK docs add things the exam guide does not cover: a "fork" subagent that starts with a copy of the conversation, nested subagents, and a `SendMessage` tool (as checked for our lesson, October 2026). For the exam, answer with isolation and the hub.

> **The exam trap:** the report is incomplete and three options blame a downstream subagent. Debug upwards. Check what the coordinator assigned and what it passed before blaming what came back.

### Move 3 — Spawn with the Task tool, pass everything in the prompt (1.3)

- The coordinator spawns subagents with the **Task** tool, and `allowedTools` must include `"Task"`. Defining subagents is not enough. Without the tool, the coordinator cannot invoke any subagent, however well each is defined. (Current docs name the tool `Agent`, with `Task` as an alias, and treat `allowedTools` as an auto-approve list: leave `Agent` off and each spawn goes to the permission callback, which denies it in an unattended run. The exam guide says Task.)
- Each subagent is an **AgentDefinition**: a description (when to use it), a system prompt, and tool restrictions scoped to its role.
- **Complete findings** from earlier agents go directly into the next agent's prompt.
- **Structured data** keeps content and metadata apart: the claim in one field, its source URL, document name and page number in others. Attribution survives only if the metadata travels with the claim.
- Only a subagent's **final message** returns. So its prompt must name the fields to return.
- **Parallel spawning**: several Task calls in **one** coordinator response. One call per turn makes the waits add up.
- **Goals and quality criteria, not step-by-step procedures.** A fixed procedure breaks on the first input its author did not expect.
- **`fork_session`** creates independent branches from a shared analysis baseline. Resume continues a session; fork branches from it. In the current SDK, fork is a modifier on resume (`resume=<id>` with `fork_session=True`).

> **The exam trap:** the synthesis report has unsourced claims while the research subagents returned well-sourced work. Rewriting the synthesis prompt cannot restore sources that never arrived. The coordinator stripped the metadata in the handoff. Fix the handoff.

### Move 4 — Gate what must never be skipped; hand off a complete case (1.4)

A prompt instruction is **probabilistic**. It works most of the time and has a non-zero failure rate. Stronger wording and few-shot examples raise the odds and never reach a guarantee. A **prerequisite gate** is code. It blocks the downstream tool until the earlier step has completed, whatever the model decides.

| If one failure means | Use |
|---|---|
| Money lost (refunds, transfers, payments) | Programmatic enforcement |
| A security breach (identity, access) | Programmatic enforcement |
| A compliance violation (regulatory checks) | Programmatic enforcement |
| An untidy reply (format, style, ordering) | A prompt is fine |

A good gate checks that the verified ID belongs to **this** session and matches **this** request, and its error tells the model what to do next ("verify the customer first").

**Multi-concern requests**: split the message into distinct items, investigate each in parallel using shared context (the verified account), then send **one** unified reply. Not one item at a time, and not only the first item.

**Structured handoff**: the human who takes over cannot see the transcript. The summary must stand alone: customer ID, what was asked and tried, root cause analysis, the exact amount, the recommended action.

> **The exam trap:** "add stronger instructions" and "add few-shot examples of the correct order" are the standing wrong answers for a high-stakes ordering failure. So is a routing classifier: the failure is in the order of tool calls inside the agent, not in which agent got the request.

### Move 5 — Hooks: block before, clean after (1.5)

| Hook | Runs | Use it to |
|---|---|---|
| Tool-call interception (PreToolUse) | Before the tool executes | Block a policy-violating call, rewrite its input, or redirect to another workflow such as human escalation |
| PostToolUse | After the tool executes, before the model reads the result | Normalise mixed formats: Unix timestamps, ISO 8601 strings, regional dates, numeric or one-letter status codes |

By the time PostToolUse fires, the action has happened. It can change what the model reads. It cannot un-send a refund.

*Beyond the guide (course notes, checked against the hooks reference in September 2026): hooks also fire on session events. **PreCompact** runs just before compaction, with the matcher `manual` for a typed `/compact` or `auto` when the context reaches the auto-compact size. It receives the transcript path, the trigger and any `/compact` instructions, so it can archive the full transcript first; exit code 2 or a block decision stops the compaction. **PostCompact** fires afterwards with the summary. Same pattern: pre can block, post can only react.*

Normalise in a hook, not in the model's head. Left alone, the model re-interprets `1710489600`, `03/04/2026` and `"P"` on every turn, and its readings vary. Map an unknown code to an explicit error, not a guess.

Rule that must hold 100% of the time: a hook. Preference where an occasional miss is harmless: a prompt.

> **The exam trap:** a PostToolUse hook offered as the way to stop non-compliant transfers. It flags them after the money has moved. Only a pre-execution hook prevents the action.

### Move 6 — Chain what is known, adapt to what is not (1.6)

| The task | The pattern | Why |
|---|---|---|
| Steps known in advance: multi-aspect review, extraction, compliance checks | **Prompt chaining** (fixed sequential pipeline) | Consistent, easy to debug and monitor; cannot adapt to surprises |
| Scope unknown at the start: legacy code, debugging, open research | **Dynamic adaptive decomposition** | The plan changes as findings arrive; less predictable in time and cost |

**Attention dilution**: too many items in one pass. Early files get line-level feedback, later files get skimmed, and the same pattern is flagged in one file and approved in another. The fix is structural: **one local pass per file, then a separate cross-file integration pass** for data flow, API contracts and consistency. Batching without an integration pass still misses what crosses batches.

Open-ended work ("add tests to a legacy codebase"): map the structure, find the high-impact areas, write a prioritised plan, and re-plan as dependencies appear.

> **The exam trap:** a bigger model, a larger context window or a more detailed prompt offered for attention dilution. Each leaves every file in one pass. Also watch for the pattern that merely sounds more sophisticated: adaptive decomposition for a job whose steps are already known.

### Move 7 — Resume, fork or start fresh (1.7)

| Situation | Choose |
|---|---|
| Same investigation, prior context mostly valid | `--resume <session-name>`; if a few files changed, name them and ask for targeted re-analysis |
| Two approaches to compare from one sound analysis | `fork_session`: independent branches, neither sees the other |
| Prior tool results are stale, or the history is cluttered | A **new session with a structured summary** of findings that still hold, plus the changed files to re-read |

**Stale context**: a resumed session still holds the old file contents as tool results. The agent recommends fixes already made, or cites code that no longer exists. A fresh read does not erase the old one; both sit in the history. A fork copies the stale history too.

**Targeted re-analysis** beats full re-exploration: if 3 files of 60 changed, re-read the 3 (and what depends on them), and carry the rest in the summary.

> **The exam trap:** "resume and ask the agent to re-read the changed files" when most of the earlier reasoning rested on those files. Better than nothing, not the best answer: the stale results stay in the history. Equally wrong at the other end: re-analysing the whole codebase from scratch.

## Remember

- `tool_use` continues, `end_turn` stops, anything else: find out why. Text, phrases and counts are not stop signals.
- A cap is a seat belt, not a steering wheel.
- Subagents start blank. If it is not in the prompt, the subagent does not know it.
- Everything goes through the coordinator. Incomplete scope points at the decomposition.
- Claim and source travel together, or the citation is lost.
- Must always hold: code (gate or hook). Nice to have: prompt.
- Block before execution; normalise after it.
- Known steps: chain. Unknown scope: adapt. Many files: per-file passes plus an integration pass.
- Valid context: resume. Alternatives: fork. Stale results: fresh session with a summary.

## Practice

Worked questions: [Q1, the half-finished reply](../practice/episode-questions.md#q1--domain-1-the-half-finished-reply) and [Q2, the refund that skipped the check](../practice/episode-questions.md#q2--domain-1-the-refund-that-skipped-the-check).
