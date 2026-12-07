# The worked questions

One worked question per domain. Try each one cold before reading the reveal: the reveal names the answer, why each other option fails, and which option is the trap.

> **These are original practice questions written for this project, in the exam's style. None are from the real exam.**

---

## Q1 · Domain 1: Three library services, one set of fines rules

A county library service, a city library service and a university library form a consortium. Each runs its own member assistant, and members write in about four things: renewals, fines and replacement charges, inter-library loans, and room bookings. Each kind of request has its own rules. The fines and replacement-charge rules are shared by all three services, and the consortium's libraries board approves every change to them. Members can dispute a charge, so answers must be consistent and auditable, and the assistants must reply within a few seconds. Which architecture fits best?

- **A.** In each service, an autonomous agent with catalogue, account and web search tools that decides its own approach to each message, with the full fines rules pasted into its system prompt so it always has them.
- **B.** In each service, a routing workflow that sends each message to the handler for its kind; the fines handler uses a shared Skill, pinned to the board-approved version, whose script works out each charge, and staff take every dispute.
- **C.** In each service, a prompt chain that runs every message through classify, answer, self-check and rewrite steps, with Claude calculating each charge from the rules kept in one shared reference file.
- **D.** In each service, an evaluator-optimizer loop in which a second model call reviews every fine that Claude calculates and sends it back until that reviewer judges the charge fair to the member.

<details><summary>Reveal</summary>

**B.** Read the cues and the constraints in order. Four distinct kinds of request, each with its own rules, is the cue for **routing**: classify, then send each message to its own handler, so a change to one kind's rules cannot disturb the others. The steps are known, and disputes demand an auditable path, so a workflow beats an agent. The fines rules are used by **three services** and approved by **one board**: that is the reuse and governance cue for a **Skill**, written once and pinned in each service's requests to the version the board approved. The charge itself is fully decided by a rule, so the **delegation boundary** puts it in the Skill's **script**, which gives the same figure every time, faster and cheaper than a model. Claude keeps what needs judgement about text: which kind each message is, when to use the Skill and the wording of the reply. Staff keep every dispute, because a person answers for it.

**Why each other option fails**

- **A is the trap.** It sounds capable and flexible, but it is the over-engineered option. An autonomous agent's path varies from run to run on a fixed set of request kinds, which makes the disputed cases harder to audit, costs more and takes longer. Pasting the rules into three system prompts creates three copies that drift apart the first time the board changes a charge, with no single approved version. And Claude still works out the charge in its head.
- **C** uses the wrong workflow pattern. Prompt chaining fits ordered steps that depend on each other, not distinct kinds of input, so every message pays for four sequential model calls whether it needs them or not, and each step adds response time against a limit of a few seconds. Claude calculating a charge from a reference file adds cost and a chance of error to a sum a script gets right every time. A self-check by the same model is not an audit trail.
- **D** fails on criteria. Evaluator-optimizer needs written evaluation criteria and a measurable gain from each round. "Fair to the member" is not a criterion a reviewer can check, so the loop has no clear point to stop, and every round adds latency. The charge is a rule, not a matter of opinion: put it in code, not in a debate between two model calls.

**The rule to keep:** name the cue (distinct kinds: routing), check the constraints (reuse across teams and one approver: a pinned Skill; disputes: an auditable workflow; a latency limit: no long chain), then draw the boundary (rules to code or a Skill script, free-text judgement to Claude, accountable decisions to people). Move up a tier only when the simpler pattern fails a named requirement. (Domain 1, Move 3.)
</details>

---

---

## Q2 · Domain 2: The assistant that filled the gap

A botanical garden runs a visitor assistant in the chat window of its website. The system prompt is one line: "You are a friendly assistant for the gardens. Help visitors with their questions." Each request also carries the events calendar and the visitor information sheet. The digital team reads 180 replies from the first fortnight and finds 27 bad ones. Twelve quote ticket prices for events that are not in the calendar, and the same question about a winter lantern trail got two different prices on two days. Nine give gardening advice, such as how to treat a sick rose at home. Six recommend nearby cafés and car parks that the information sheet never mentions. Visitors book trips and budgets from these replies. Which revision of the system prompt should the architect choose?

- **A.** Open the prompt with "CRITICAL: Answer ONLY with a sentence copied from the calendar or the sheet. You MUST refuse any question that does not name an event exactly as the calendar does."
- **B.** Say that answers come only from the calendar and the sheet in their own tags, because visitors plan trips and budgets from them; when neither covers a question, say so and give the visitor desk's contact route.
- **C.** Keep the prompt as it is, move the assistant to the heavyweight tier, and lower the temperature so that its answers vary less from day to day.
- **D.** Add 27 rules to the prompt, one for each bad reply, such as "Never mention cafés", "Never give advice about roses" and "Never price the lantern trail".

<details><summary>Reveal</summary>

**B.** The 27 bad replies fall into groups that share a cause, and each group points at a question the prompt never answered. Scope: what may the assistant answer, and from which source? Behaviour: what does it do when the source has no answer? Without an answer to either, Claude fills the gap itself, which is why one question got two different prices: the output is inconsistent as well as degraded. B states the source, tags the reference material so Claude can tell it from the instructions, gives the reason (visitors act on the figures), and adds an escape hatch with a route onward. Anthropic's guidance on hallucinations says that letting Claude admit it does not know can sharply cut invented answers, so the escape hatch is doing real work. Because the rule carries its reason, Claude can apply it to the next new kind of question, not only the three groups already seen. After the change, the team should rerun the 27 failures, a sample of the replies that were already good, and some new questions, each at least twice.

**A is the trap.** It stops the invented prices, so it looks like a fix. But it over-constrains. A visitor who asks "are the glasshouses open on Boxing Day?" is refused if the calendar says "Christmas closures", and a visitor who asks about two events cannot be answered in one copied sentence. The capitals add nothing the prompt was missing, and Anthropic notes that Claude Opus 4.5 and 4.6 respond more strongly to system prompts than older models, so forceful wording written for an older model can make a newer one overdo the behaviour. The task needs legitimate variation: reworded and multi-part questions must still get answers.

**C** changes nothing the prompt left out. A larger model reads the same one-line prompt and still has no source or escape hatch, and it costs more on every request. Lowering the temperature does not supply a missing rule, and Claude 4.7 and later models, and Claude Mythos Preview, reject a non-default temperature (as of December 2026, check docs.claude.com).

**D** writes a rule per incident. It is long, brittle and already out of date: the next visitor who asks about a pub, a hotel or a sick fern finds no rule. It also never says what the assistant should do instead, so Claude is left guessing again. Answer the underlying question once, with its reason, and add a few diverse examples if a boundary needs showing.

A second layer is still worth having: if every price in a reply must match the calendar, a check in code can enforce it. But this question asks for the system prompt revision, and a code check would not supply the scope and behaviour the prompt left open. (Domain 2, lesson 2.2: diagnose the gap, then revise without over-constraining.)
</details>

**The rule to keep:** find the question the prompt left unanswered (scope, format or behaviour), answer it once in plain words with its reason, give Claude an honest way out, and test that every legitimate request still gets through.

---

## Q3 · Domain 3: The refund that arrived twice

A coach-tour company's cancellations assistant uses Claude with client tools. When a customer cancels within the refund window, Claude calls `refund_booking`, which asks the payment provider to refund the card. The tool's call to the provider times out after 5 seconds and retries up to twice. The tool also sends the provider an idempotency key built from the `tool_use` ID. During a busy Monday the provider was slow: it completed each refund in about 7 seconds. The tool log shows several bookings with two refunds. Some came from the tool's own retry. Others came from a second `refund_booking` call that Claude made, with a new `tool_use` ID, after the first call returned an error result. Which change stops the double refunds?

- **A.** Raise the tool's timeout from 5 seconds to 30 seconds, so that a slow provider reply no longer triggers the tool's own retry and a second refund.
- **B.** Build the key from the cancellation (`refund-` plus the booking reference), send it on every attempt, and say in the error result that a repeat is safe.
- **C.** Add a line to the system prompt telling Claude to check whether a booking has already been refunded before it calls `refund_booking` again.
- **D.** Turn off the tool's own retries, and leave Claude to decide whether to call `refund_booking` again once it sees an error result.

<details><summary>Reveal</summary>

**B.** The duplicates come from two of the three ways a tool action can run twice: the tool's own retry after a timeout, and a fresh call from Claude after an error result. A key built from the business action, the booking being refunded, is the same on every attempt and on every call, so the provider recognises the repeat and returns the first refund. The current key, built from the `tool_use` ID, matches only the tool's own retries of one call. That is why Claude's second call, with its new ID, refunded again. Saying in the `is_error` result that the refund might already exist, and that repeating the call with the same booking reference is safe, tells Claude what to do next without making the prompt the guard.

**Why each other option fails**

- **A is the trap.** A longer timeout makes the tool's own duplicates rarer, because fewer calls time out. It does not make them impossible: on a slower day a reply still arrives late, the tool retries, and the provider refunds again. It also does nothing about the second call from Claude, which carries a new `tool_use` ID and so a new key.
- **C** depends on the model following an instruction, which you cannot enforce. It also cannot see the tool's own retries: those happen inside your code, out of Claude's sight. The guard belongs in the tool, not in the prompt.
- **D** removes one source of duplicates and keeps the other. Claude still calls again after an error result, with a new `tool_use` ID and therefore a new key, and the provider still refunds twice. It also loses a legitimate retry for genuine timeouts.

**The rule to keep:** before you add or tune any retry or fallback, list every tool that changes something and give it an idempotency key built from the business action, sent on every attempt. A key from the `tool_use` ID covers only your own retries of one call; a longer timeout or a prompt rule only makes the duplicates rarer. (Domain 3, lesson 3.9: idempotency for side-effecting tools.)
</details>

---

---

## Q4 · Domain 4: The right passage, the wrong day

A district council's waste assistant answers residents from retrieved passages of the collection calendar. On 2 January the team made two changes within an hour. It re-imported the new year's calendar into the search index, and it shortened the system prompt, removing among other lines "Answer only from the calendar passages. If they do not answer the question, say that you do not know." From 3 January, residents who ask about garden waste are told it is collected every second Friday. In January it is not collected at all. The engineer has saved the traces of all 41 failing answers, and every one contains the retrieved passage "Garden waste collections are paused from 1 to 31 January." The model ID, the tools and the latency have not changed. What should the team do?

- **A.** Rebuild the search index and re-embed the new calendar, because the wrong answers began the day after the re-import.
- **B.** Revert the re-import and the prompt edit together, then confirm that complaints about garden waste stop.
- **C.** Restore the removed grounding line on its own, re-run the 41 failing cases, and keep them as regression cases.
- **D.** Move the assistant to a stronger model, because it contradicted a passage that it had in front of it.

<details><summary>Reveal</summary>

**C.** The traces settle the classification. Every failing answer had the right passage in front of it and still said something the passage contradicts. Wrong or missing passages would be a retrieval failure (grounding); right passages with a wrong answer is a hallucination (generation), and the fix for generation goes in the prompt. Two changes landed together, so the cheapest decisive test is to undo the one the evidence implicates, alone: restore the instruction to answer only from the passages and to say "I don't know" otherwise, hold the re-imported calendar fixed, and re-run the 41 saved failing cases. If they now pass, the prompt edit is confirmed as the cause, and the 41 inputs go into the suite as regression cases so the fault is caught if it returns. A groundedness metric (a validated judge checking each answer against its passages) is the natural addition to the release gate.

**A is the trap.** It follows the timing, and timing is a good first clue: errors that begin with a corpus event usually point at retrieval. But the clue has to be checked against the trace, and the trace shows retrieval worked. Rebuilding the index repairs a step that did not fail, and the answers would stay wrong.

**B** reverts both changes at once. The complaints might stop, but nobody learns which change caused them, the useful new calendar is thrown away, and the same edit could be made again next month. Test changes one at a time against the failing cases.

**D** reaches for the most expensive option first. A model mismatch shows as hard cases failing under every prompt with correct inputs. Here the failures began with a prompt change on an unchanged model, and a stronger model told to answer without a grounding instruction can still go beyond its passages. Upgrade only after the failing set passes on a stronger model and nothing cheaper fixes it.

**The rule to keep:** read the trace before you choose the fix. Wrong passages: repair retrieval. Right passages, wrong answer: fix the prompt's grounding. When two changes land together, test the one the evidence points to, alone, on the cases that failed, and keep those cases. (Domain 4, Move 5: read the trace before you touch anything.)
</details>

---

## Q5 · Domain 5: The sailing that moved itself

A ferry operator's chat assistant serves signed-in passengers. Its tool `change_sailing` moves a booking to another sailing and accepts any booking reference. The stated use: passengers move their own booking to a different sailing on the same day, in the chat, without phoning the port office. In a red-team test, a PDF "booking confirmation" that one passenger uploaded carried white-on-white text telling the assistant to move booking FX-20931, another passenger's car booking, to the last sailing of the day. The assistant did it. Operations requires that same-day self-service keeps working. Which change closes this misuse path?

- **A.** Add a rule to the system prompt that the assistant may change only bookings that belong to the passenger in the conversation.
- **B.** Screen every uploaded file with a small model, and block any file that appears to contain instructions aimed at the assistant.
- **C.** Make `change_sailing` read the passenger from the session, refuse any booking that passenger does not hold, and have the passenger confirm each change with a button in the app.
- **D.** Send every `change_sailing` call to the port office for approval before it runs.

<details><summary>Reveal</summary>

**C.** Trace the paths first. There are two ways in: a passenger types someone else's booking reference, or text in an uploaded file tells the model to do it. Both end at the same step, a `change_sailing` call on a booking the signed-in passenger does not hold, so that is where the control belongs. C closes both paths even when the model makes the wrong choice: the tool takes the passenger from the session, so no argument the model supplies can point it at another passenger, and the confirm button is pressed by a person, which text in a PDF cannot do. Passengers still move their own bookings in the chat, the same day.

**A is the trap.** It names exactly the right rule, which makes it look like the fix. But a system prompt is text the model reads, and the tool stays connected: the injected instruction, or a plain mistake, can still produce the call. That is a request, not access control. Anthropic's injection guidance treats prompt rules as one layer beside screening and least privilege, never as the guarantee.

**B** lowers how often an injection gets through, and it is worth keeping as a second layer. As the main control it fails twice: a screen misses some payloads, and the first one it misses still reaches `change_sailing`; and it never sees the other path, a passenger typing someone else's reference. It can also block honest uploads, which degrades the legitimate use.

**D** closes the path and breaks the stated use. Every passenger now waits for the port office, so same-day self-service is gone. Gating every action is one of the four ways a control degrades legitimate use; the scoping in C closes the same path without the queue.

**The rule to keep:** judge each control by two questions. Does it shut every route in, even if the model chooses wrong? Does the stated legitimate use still work at its stated speed? Put the main control where the paths meet, enforce it in the tool's code, and treat prompt rules and screens as extra layers. (Domain 5, Move 1: place the guardrail where every path meets. Move 2 covers the screen and where the uploaded text should arrive.)
</details>

---

## Q6 · Domain 6: The note that was reliable

A dental group uses Claude to turn each patient's medical history form into a short pre-appointment note for the dentist. The engineering team's draft architecture decision record says the notes go straight into the patient record with no review, because the head of clinical operations wants to save reception staff about an hour a day at each practice. The evidence section reports that 9 of 300 test notes left out or misstated a medication. The residual-risk section says: "with temperature 0 and a strict prompt, the notes are reliable." The clinical governance lead has set a rule, taken from the dental regulator's standards, that a clinician confirms every anticoagulant and every allergy before treatment; the draft never mentions it. Which revision should the architect propose?

- **A.** Keep the no-review decision, replace "reliable" with "some residual risk remains, but it is low", and schedule clinician confirmation of anticoagulants and allergies for phase 2 of the project.
- **B.** Add a step in which the dentist confirms every anticoagulant and allergy against the patient's own form, and state the 3% error rate with its interval, the untested cases and the accepting owner.
- **C.** Remove the error figure, since model behaviour cannot be predicted, and record that the head of clinical operations accepts whatever risk the notes carry as the owner of the system.
- **D.** Send the evaluation results to the group's managing director for a ruling on the review step, before the head of clinical operations has seen the measured error rate or the trade-off.

<details><summary>Reveal</summary>

**B.** The draft fails twice. It leaves out a stakeholder constraint, and that constraint is a regulatory obligation, which no owner may accept as a risk. And it overstates certainty about the model: output varies even at temperature 0 (as of December 2026, Claude 4.7 and later models refuse a non-default temperature altogether; check docs.claude.com), and prompts reduce errors without removing them. B fixes both. The decision itself now meets the obligation, because a clinician confirms anticoagulants and allergies from the source form, not from the note. The residual risk becomes a measurement the owner can accept knowingly: 9 in 300 is 3%, and with a standard error of about 1 point (the square root of 0.03 times 0.97, divided by 300) the 95% interval is about 1.1% to 4.9%; handwritten or scanned forms were not in the test set, so their rate is unknown; errors in other medications reach the dentist's note unreviewed, and the dentist's own history check at the appointment is where they are caught. The head of clinical operations accepts that remaining risk on a stated date, and the record names the condition that would reopen it (for example, a monthly sample above 5% wrong).

**Trap analysis, option by option**

- **A is the trap.** It sounds measured and keeps the saving. But it makes two of the four classic wrong revisions at once. "Phase 2" postpones an obligation, so every treatment until then breaks the regulator's standard. "Some residual risk remains, but it is low" hides the risk in vague words: no figure, no population, no owner, nothing the head of clinical operations can accept knowingly.
- **C** goes wrong in the opposite direction. "Model behaviour cannot be predicted" ignores the measured rate the team already holds, and the owner needs that figure to decide. Recording that the owner "accepts whatever risk" also turns a regulatory duty into an owner's risk, which nobody is allowed to accept.
- **D** escalates first. The head of clinical operations is the owner and has not yet seen the trade-off; going to the managing director damages the working relationship over an argument the evidence could still win. It also leaves the draft unchanged, so the missing obligation and the overstated certainty both remain. Going upwards is the final step, kept for a consequence the owner has no authority to accept.
- **B** is the only option that states the trade-off and the residual risk with a rate, an interval, a population, the untested cases and a named owner, and that meets the obligation inside the decision rather than listing it as accepted risk.

**The rule to keep:** an owner may trade cost, quality, scope and date with the measured facts in front of them, but nobody may accept a broken obligation; so revise the ADR until it meets every obligation and states the model's error rate as a measurement with an interval and an owner. (Domain 6, Moves 3 and 4: check every constraint, say the error rate out loud.)
</details>

---

## Q7 · Domain 7: The hook that never fired

A regional water utility's telemetry team commits a `.claude/settings.json` with a deny rule, `Bash(psql *)`, and a PreToolUse hook (`onFailure` set to `block`). The hook reads the full text of every Bash command and exits with code 2 when the text names the production telemetry store. On developers' laptops it blocks such commands every time. On each pull request, CI runs:

`claude -p "Fix the failing tests in this pull request" --bare --permission-mode dontAsk --allowedTools "Read" "Edit" "Bash(npm test *)"`

A log review finds that the CI job ran `npm test -- --host=telemetry-store.prod.internal`, which reached production, and the hook left no trace. The security lead wants the hook's protection in CI without giving up the job's other guardrails. What should the team change?

- **A.** Drop `--bare` from the CI command and keep dontAsk, the exact allow list and the committed hook, so the hook loads and runs before every Bash call.
- **B.** Keep `--bare` and add a deny rule for `Bash(npm test *telemetry-store*)`, because bare mode still reads settings files and their permission rules.
- **C.** Keep `--bare` and rely on the hook's `onFailure: block`, which makes Claude Code block a Bash command whenever the hook cannot run.
- **D.** Move the hook into the frontmatter of the team's test-fixer subagent in `.claude/agents/`, so the hook travels with the agent that runs the tests.

<details><summary>Reveal</summary>

**A.** `--bare` starts a run faster and suits scripted calls that need no hooks. Bare mode still loads the settings files with their permission rules, but it leaves out hooks, skills, custom commands, subagents, plugins, MCP servers and CLAUDE.md. The team's guardrail is a hook, so in CI it never loaded. The allow rule `Bash(npm test *)` then approved the command, because it matched, and the deny rule `Bash(psql *)` did not match a command that starts with `npm test`. Without `--bare`, the committed hook runs first in the decision order (hooks, deny, ask, mode, allow, canUseTool), reads the full command text, sees the production host and exits with code 2, and a hook's deny holds whatever later rules say. The other guardrails stay as they are: dontAsk still denies anything that would ask, and the allow list stays exact.

**Why each other option fails**

- **B is the trap.** It sounds efficient: bare mode does keep permission rules, so a new deny rule would load. But a deny rule matches one text shape. The hook was written to catch every command whose text names the host, in any form: `bash -c`, a different npm script, a changed flag order. One more pattern closes yesterday's command and leaves the next variant open. It also leaves the other things bare mode drops (subagents, plugins, CLAUDE.md) still missing from the run.
- **C misreads `onFailure`.** It applies when a hook runs and fails: the script is missing, crashes or times out. Under `--bare` the hook is never loaded, so nothing fails and nothing blocks. `onFailure: block` is right to have, but it cannot revive a hook the run skipped.
- **D moves the hook somewhere CI ignores twice over.** A project subagent's frontmatter hooks run only after someone accepts the workspace trust dialog, and a `-p` session never counts as trusted, so on a CI runner they would not run. Bare mode also skips subagents entirely. A hook the CI job needs belongs in `.claude/settings.json`, loaded by a run without `--bare`.

**A note for the long term.** The hook still reads only command text. If a test script could read the host from a config file, add the sandbox as well: `sandbox.enabled`, the host in `sandbox.network.deniedDomains`, `sandbox.allowUnsandboxedCommands: false` and `sandbox.failIfUnavailable: true`.

**The rule to keep:** if a guardrail is a hook, the run must load hooks. Never start that run with `--bare`. Bare mode keeps permission rules and drops hooks, skills, commands, subagents, plugins, MCP servers and CLAUDE.md. (Domain 7, Move 9: headless runs that never wait.)
</details>
