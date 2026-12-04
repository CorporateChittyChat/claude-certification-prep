# The worked questions

Two worked questions per domain. Try each one cold before reading the reveal: the reveal names the answer, why each other option fails, and which option is the trap.

> **These are original practice questions written for this project, in the exam's style. None are from the real exam.**

---

## Q1 — Domain 1: the half-finished reply

A clinic's booking agent can look up appointments and check a doctor's availability. For simple questions it works. For "can you move my Thursday appointment to next week?" it sometimes answers only "Let me check your appointment" and stops. The loop treats a response as final whenever its first content block is text. What is the fix?

- **A.** Limit the loop to 12 iterations so that every conversation is guaranteed to end.
- **B.** Check `stop_reason`: run the tools and continue on `"tool_use"`, stop on `"end_turn"`.
- **C.** Set `tool_choice` so Claude must call a tool on every turn and never opens with text.
- **D.** End the loop only when the reply contains a phrase such as "all done".

<details><summary>Reveal</summary>

**B.** Claude can return a sentence and a tool request in the same response, so text tells you nothing about completion. `stop_reason` is the one deterministic signal: `"tool_use"` means run the tools and send the results back, `"end_turn"` means finished. C changes how Claude behaves without repairing the completion check, and a loop that is forced to call a tool can never reach `end_turn`. D reads Claude's words, and "done with that step" is not "done". **A is the trap** — it sounds like responsible engineering, but a cap stops loops that run away; this loop exits too early, and it would still exit on turn one. (Domain 1, Move 1: drive the loop from `stop_reason`.)
</details>

---

## Q2 — Domain 1: the refund that skipped the check

A concert-ticket platform's support agent has three tools: `confirm_buyer`, `find_booking` and `issue_refund`. The system prompt says the buyer must be confirmed before any refund. An audit of last month finds that about 1 refund in 20 was issued with no `confirm_buyer` call, and three went to the wrong card. The finance team needs confirmation to happen before every refund, without exception. What is the most appropriate change?

- **A.** Restate the rule in capitals at the start and the end of the system prompt.
- **B.** Before each refund, ask Claude "have you confirmed the buyer?" and continue only if it answers yes.
- **C.** Make `issue_refund` refuse to run until `confirm_buyer` has returned a confirmed buyer ID for the same booking.
- **D.** Log every refund and alert the finance team whenever `confirm_buyer` was not called first.

<details><summary>Reveal</summary>

**C.** A refund moves money, so the order has to hold every time, and only code can guarantee that. The gate makes the wrong order impossible, and its error ("buyer not confirmed, call confirm_buyer first") tells the model what to do next. A raises the odds and leaves a failure rate, because a prompt is followed most of the time, not always. D finds the wrong refund after the money has gone. **B is the trap** — it looks like a check, but it asks the same model that skipped the step whether it skipped the step. A yes from the model is one more probabilistic answer. The check has to read what actually happened: did `confirm_buyer` return an ID. (Domain 1, Moves 4 and 5: gate what must never be skipped.)
</details>

---

## Q3 — Domain 2: the look-alike tools

A vet clinic's booking agent has two tools. `find_pet_record` is described as "Looks up pet details" and `find_appointment` as "Looks up appointment details". Both accept a name. When owners ask things like "is Milo due in on Thursday?", logs show the agent calls `find_pet_record` about a third of the time and then says it cannot see a visit. The agent holds five tools in total. What is the most effective first step?

- **A.** Add eight examples to the system prompt, each showing an owner's question and the tool that should answer it.
- **B.** Expand both descriptions: what each tool looks up, the identifiers and formats it accepts, what it returns, and when to use the other tool instead.
- **C.** Put a small classifier in front of the agent that reads each message for booking words and selects the tool in code.
- **D.** Merge the two tools into one `lookup` tool that takes any name and works out which records to search.

<details><summary>Reveal</summary>

**B.** The model chooses a tool by reading its description, and these two descriptions fit the same question. Stating inputs, outputs and boundaries removes the cause with almost no effort. C is over-built for a first step: it swaps the model's language understanding for keyword matching and adds a component to maintain. D is a redesign; it may be reasonable one day, but not before trying the cheap fix on a five-tool agent. **A is the trap** — examples feel like good prompt practice, but they add tokens to every request and leave the two descriptions as ambiguous as before. (Domain 2, Move 1: the description is the selection mechanism. After the rewrite, reread the system prompt for lines such as "always check the pet's record first" that would pull requests back to one tool.)
</details>

---

## Q4 — Domain 2: the empty search

A hotel's reservations agent calls `find_reservation` with a surname and an arrival date. The tool returns an empty list. The agent retries three times, gets the same empty list each time, then hands the guest to the front desk as a system fault. The guest had simply never booked. The tool returns the same empty list when the reservations system times out. What is the root cause?

- **A.** The retry limit is too low; five attempts would give the reservations system time to respond.
- **B.** The agent escalates too early and should try other spellings of the surname before involving a person.
- **C.** The tool's response does not separate "could not reach the system" from "searched and found no match", so the agent treats a valid empty result as a failure.
- **D.** The system prompt lacks a rule telling the agent not to retry reservation searches.

<details><summary>Reveal</summary>

**C.** A search that ran and matched nothing is a success: return `isError: false` with a count of zero, and the agent says "no reservation found". A timeout is an access failure: return `isError: true` with a transient category and a retryable flag, and the agent decides on a retry. While the tool returns one shape for both, no agent can recover correctly. A makes the waste worse; the answer is the same on the fifth attempt. B guesses at a different problem and still cannot tell the two cases apart. **D is the trap** — it stops the visible retries, so it looks like a fix, but it also blocks the retry that *is* right after a real timeout, and the tool still hides which case happened. (Domain 2, Move 2: empty is not failed.)
</details>

---

## Q5 — Domain 3: the conventions that stayed at home

A design agency's developers use Claude Code on a shared booking platform. For eight months Claude has followed the team's API naming rules whenever the lead developer works. A developer who joined on Monday cloned the same repository, is on the same branch, and gets endpoint names that ignore those rules. What is the most likely cause?

- **A.** The new developer has not yet run `/memory`, so the configuration files have not been loaded into the session.
- **B.** The naming rules are in the lead developer's `~/.claude/CLAUDE.md`, not in the project's `CLAUDE.md`.
- **C.** The rules are in `.claude/rules/` and need a `paths` pattern before a second developer's sessions can use them.
- **D.** Claude Code has to build up experience with a codebase over several sessions before it applies conventions reliably.

<details><summary>Reveal</summary>

**B.** User-level instructions live in a home directory. They are not in version control, so a clone never carries them. The lead developer has them; nobody else does. Move the rules into the project-level `CLAUDE.md` (root or `.claude/CLAUDE.md`) and commit it. C is backwards: a rule file with no `paths` field loads for everyone, and a committed rules folder would have reached the new developer anyway. D invents learning that does not exist; a session knows only what its files tell it. **A is the trap** because `/memory` is the right command to reach for, but it only shows which memory files are loaded. It would confirm the diagnosis. It cannot fix it. (Domain 3, Move 1: put each instruction at the level of the people who need it.)
</details>

---

## Q6 — Domain 3: the review that repeats itself

A pipeline runs Claude Code on every push to a pull request and posts its findings as inline comments. After each new commit the bot posts its full list again: issues raised earlier and still open, issues the team has discussed, and the occasional new one. Developers have stopped reading the comments. What is the most effective change?

- **A.** Review only the diff of the newest commit, so that earlier parts of the pull request are not examined again.
- **B.** Resume the first review's session on each push, so that Claude remembers which comments it has already made.
- **C.** Pass the previous findings into each run and instruct Claude to report only new issues and ones still unaddressed.
- **D.** Raise the severity threshold so that only critical findings are posted on the second and later runs.

<details><summary>Reveal</summary>

**C.** A re-run with no knowledge of the last run cannot tell old from new, so it repeats everything. Give it the prior findings and ask for only what is new or still unaddressed. A narrows the view and silently drops earlier findings that still apply. D hides real issues by rank and still repeats the critical ones on every push. **B is the trap** because "let it remember" sounds like the same idea. A resumed session carries tool results and reasoning from before the code changed, and it gives up the independence that makes a review worth running. State what the last run found, in a fresh run. (Domain 3, Move 6: prior findings in, duplicates out.)
</details>

---

## Q7 — Domain 4: the invented field

An insurer extracts claim records with a tool whose JSON schema marks every field as required, including `repair_invoice_number`. Many claimants send no invoice. For those claims the records still arrive with a realistic-looking invoice number that appears nowhere in the documents. The prompt already says "never invent values". What is the best fix?

- **A.** Add a validation step that compares every extracted value with the source and logs the mismatches.
- **B.** Make the fields that a document may lack nullable, so the model can return null when the value is not there.
- **C.** Lower the temperature so the model stops guessing.
- **D.** Stop using the tool and ask for JSON in the prompt instead.

<details><summary>Reveal</summary>

**B.** A required field with nothing behind it leaves the model two choices: break the schema or make something up. Letting the field be null removes the pressure, which is why nullable fields are the primary defence against fabrication. C changes how varied the guesses are, not whether the model must guess. D throws away the syntax guarantee and keeps the problem. **A is the trap**: it sounds rigorous, but it detects invented values after the fact and leaves the cause, the schema, in place. Keep validation as a second line, and fix the schema first. (Domain 4, Move 3: let fields be empty.)
</details>

---

## Q8 — Domain 4: the retry that cannot work

A pipeline extracts supplier invoices and validates each record. Invoice A fails because its line items sum to 1,180.00 while the stated total is 1,240.00. Invoice B fails because the purchase order number is missing; the supplier did not print one on the invoice, and it exists only in the buyer's ordering system, which the model is not given. Reviewer time is scarce. Which handling is correct?

- **A.** Retry both invoices with the same prompt, since output differs from run to run.
- **B.** Send both invoices to human review, since both failed validation.
- **C.** Retry both: send A's validation error, and for B tell the model to re-read the invoice until it finds the purchase order number.
- **D.** Retry A with the invoice, the failed extraction and the specific sum error; return null for B's purchase order and route B to review.

<details><summary>Reveal</summary>

**D.** A retry lets the model look again at what it was given. Invoice A's missed line item is on the page, so a follow-up carrying the document, the failed extraction and the exact error will usually find it. Invoice B's value is not in the source at all, so no number of attempts can produce a correct one. A retries with no error attached, which tends to repeat the mistake. B spends scarce reviewer time on a failure the model can fix itself. **C is the trap**: it looks thorough, but pressing the model to "find" a value that is not there is how a plausible, invented purchase order number gets into the record. (Domain 4, Move 4: know when a retry is pointless.)
</details>

---

## Q9 — Domain 5: the vanishing credit

A broadband provider's support agent summarises older turns to keep long chats within budget. Early in one chat the customer says they were promised a £38.40 credit on account BB-20417 by 14 May. Twelve turns later the agent tells them it will "look into your credit" and asks how much it was. The summariser's prompt already says to keep all figures. What is the most effective fix?

- **A.** Rewrite the summariser's prompt in stronger terms: every amount, date and account number must be copied exactly.
- **B.** Move to a model with a larger context window so the chat never needs summarising.
- **C.** Have code extract amounts, dates, account numbers and statuses into a case facts block that goes into every prompt and is never summarised.
- **D.** Stop summarising and drop the oldest turns from each request instead.

<details><summary>Reveal</summary>

**C.** A summary is built to keep the gist and lose the detail, and in a billing case the detail is the case. The fix is structural: transactional facts live in their own block, outside the summarised history, on every request. B buys time until the next long chat or the next verbose tool result. D is worse than the problem: the API is stateless, so a dropped turn is a turn the model never sees. **A is the trap** — the stem tells you the instruction is already there and already failing. Asking harder is still asking. (Domain 5, Move 1: keep the facts out of the summary.)
</details>

---

## Q10 — Domain 5: the quiet timeout

A coordinator runs five research subagents for a supplier report. The one searching the companies registry times out. You are deciding what it should send back. Which design best lets the coordinator recover?

- **A.** Retry three times with exponential backoff, then return the status "search unavailable".
- **B.** Return the failure type, the query that was attempted, the one filing retrieved before the timeout, and other sources or narrower queries to try.
- **C.** Catch the timeout and return an empty result marked as successful, so the other four results still reach the report.
- **D.** Raise the exception to a top-level handler that halts the run.

<details><summary>Reveal</summary>

**B.** The coordinator can only decide with what it is told. Failure type, attempt, partial results and alternatives let it retry a narrower query, switch source or go ahead with what it has, and the report can say where coverage is thin. C is the dangerous one: the coordinator believes the registry was searched and had nothing, and the report quietly loses its filings. D throws away four finished pieces of work because one source was slow. **A is the trap** — the retry is right, so the option feels responsible. But "search unavailable" hides the query, the filing already in hand and every alternative. (Domain 5, Move 3: fail loudly, with detail.)
</details>
