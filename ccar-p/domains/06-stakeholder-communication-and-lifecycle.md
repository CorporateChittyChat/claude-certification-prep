# Domain 6: Stakeholder Communication and Lifecycle Management

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All practice questions are original, written for this project. Exam details change; confirm the current exam guide before you book.

*7% of the exam from 7 December 2026 (it was 14%). Three task statements, taught in the order 6.3, 6.2, 6.4; the numbers follow the exam guide, so the gaps are deliberate. Product facts (service tiers, temperature, model retirement, spend limits) are as of December 2026; confirm them at [docs.claude.com](https://docs.claude.com) on the day you study.*

One idea runs through the whole domain: **say only what you can measure, and write down everything the next person needs.** A promise in a contract, a risk in a decision record and a page in a handover pack fail the same way: they claim more than the evidence shows, or they leave out the one thing someone else will need.

## The seven moves

### Move 1: Check every commitment before anyone signs (6.3)

A **commitment** promises a level: how fast, how accurate, how often available. Most are spoken in discovery meetings and pasted into the draft **service-level agreement (SLA)**. Catch the ones the design cannot keep before signature:

1. Collect every promise from the notes and the draft, each with its author.
2. Beside each, write what the design achieves: a measurement of the real pipeline, or a dependency's documentation.
3. Flag each miss and write the **requirement clarification** (new wording agreed with the owner) or **architectural change** that fixes it.
4. Pick the simplest fix. Anthropic's advice on building agents: start simple, add complexity only when needed.

| Promise | Why it fails |
|---|---|
| Tighter than the **envelope** (what the pipeline measurably reaches) | Measured 7 s at p95, so 3 s cannot be signed |
| "Never wrong" | Hallucination techniques cut errors a lot, not to zero. Verify critical information |
| "Identical every time" | Even at temperature 0 outputs differ across API calls. As of December 2026 Claude 4.7 and later and Claude Mythos Preview refuse a non-default temperature, and API version 2026-10-21 refuses any value |
| Above a dependency | Availability where a minute counts only if the model answers |
| Price or date before discovery | Nothing scoped or measured |
| Direction only ("better than today") | Nobody can ever show it was met |

When nothing can rescue a commitment, ask: is there a **right answer someone can verify**; are the **data there, and may you use them**; can the business live with **what a wrong output costs** at the accuracy within reach? Any no is the finding; report it before signature.

**Dependencies.** As of December 2026 the **standard tier** is documented as **best-effort**, with no uptime figure (the service tiers page now calls tiers legacy). **Priority Tier** had an uptime target, but Anthropic no longer sells its capacity, and traffic above bought capacity falls back to standard. So:

- **Clarify:** promise availability for your own components and name the platform as a dependency.
- **Change:** build a reduced service (show the record, offer a person) and write into the SLA that it counts as available. The SLA's definition of an **available minute** decides this.
- **Retries** (the SDK's default is up to three attempts in total) cover a brief failure. A **second region** of the same provider covers one region, not a platform-wide overload.
- **Models retire** with at least 60 days' notice and calls then fail. Promise to test the replacement before the date, never one model for the whole contract.

> **The exam trap:** an availability clause above the platform's own, "made safe" with retries and a second region. Neither covers a platform-wide failure. The answer commits for your own components, names the dependency and counts a defined fallback as available. Deleting the clause altogether is the opposite mistake.

### Move 2: Write commitments that can be checked, and negotiate the number (6.3)

| Element | What it settles |
|---|---|
| Metric | What is measured and how |
| Percentile or threshold | The level; p95, because an average hides the slow tail |
| Measurement point | Clock from the model call measures the model; from the user's message, the wait |
| Window | Too long hides a bad month; too short makes one slow hour a breach |
| Population | Who and what is covered, fixed before measuring |
| Breach behaviour | What happens on a miss |

Commit looser than the envelope (10 s where you measured 7): the gap is headroom. Quality clauses need the same six. Anthropic's success criteria are **specific, measurable, achievable and relevant**, usually several, each based on benchmarks, earlier experiments or expert knowledge; its example pairs a held-out test-set threshold with a safety rate and a response-time limit. For "better than today", agree metric, threshold, test set and owner, and **measure the baseline now**, before the process changes for good.

**A number you cannot reach.** Show each step's time, state the envelope, ask what the business needs. **Baseline latency** is reading the prompt and producing the whole response; **time to first token** is the delay to the first token. If the real need is "the reply must start quickly", commit on time to first token plus a p95 for the complete reply.

| Change | Person waiting | Program or batch job |
|---|---|---|
| Streaming, progressive disclosure, partial results, async with notification | Helps | No help: total time unchanged |
| Join two steps into one call (re-measure quality) | Helps | Helps |
| Do a step before the request arrives | Helps | Helps |
| Delete retrieval or verification | Never | Never |

**Quality is a measured claim.** What does a wrong output cost? That sets the accuracy level and whether a person checks every output. Check critical values **in code** and route mismatches to a person; commit to **accuracy on the measured population** and name who corrects errors and how fast. A weak **segment** is named, with its own plan, evidence and owner.

**After signing**, feedback needs a **trace** with each report, a **visible outcome**, and a route into Domain 4's **regression set**; a prompt patch per report can break an unreported case. A **scope change** is a new commitment: cost, date and risk to the **sponsor**, then a re-signed plan.

> **The exam trap:** quietly narrowing the population until the headline is true. The excluded cases run on with no target, no reviewer and nobody answerable. Exclude only in writing, inside the clause. The other standing traps: the bare number copied into the SLA, a lookup deleted to meet the clock, and streaming offered where a batch job reads the output.

Wrong options come in four families: **accept** (sign the number, price before discovery), **hide** (delete a step, narrow silently), **refuse or go over the owner**, and **add process** with no measurement.

**Before any promise: discovery and requirements (6.3).** A request arrives as a wish ("help with complaints"). Break it into **actors** (who uses it, who is affected, who owns the result), **triggers** (what starts each piece of work), **outcomes** (what is checkably different afterwards) and **constraints**. Run discovery with a method: a short workshop per constraint area with its owner, real examples gathered beforehand, open questions listed with owners. It ends with requirements and gating criteria the sponsor signs.

| Statement | Kind | Still needs |
|---|---|---|
| "Drafts a reply citing the policy clause" | Functional | An acceptance test on real cases |
| "Replies in under 20 seconds" | Non-functional: latency | Percentile, measurement point, window |
| "Must not cost much" | Non-functional: cost, not yet a requirement | A figure per item and a stop level |
| "Text stays in the UK" | Non-functional: residency | The setting and its evidence |
| "Every draft traceable to its sender" | Non-functional: auditability | The log field and its retention |
| "Staff should like it" | A wish | A criterion, thresholds, a baseline |

Every requirement gets a **success threshold** (go) and a **stop threshold** (pause or rethink) against a **measured baseline**, agreed before building; agreed afterwards, the results choose the target.

**Scope moves.** For a late addition, write the impact (work, new evaluation cases, date, cost, risk against the success criteria) and give the sponsor three choices: **defer, descope or extend**. Record the choice in the change log, and in a decision record if the design changes. Never absorb it quietly: the time comes out of testing.

**Alignment is a routine:** papers and evidence before each review, decisions written with an owner and a date, assumptions revisited on a cadence (fortnightly in build, monthly live), disagreements settled openly with dissent recorded. A feedback session ends with owned, dated actions.

> **Also a trap:** building the evaluation set first and setting the pass mark from the first results; saying yes to a late feature in the meeting; treating "fast, cheap and secure" as requirements because everyone nodded.

### Move 3: Seven parts, checked against every constraint (6.2)

An **architecture decision record (ADR)** covers one decision: the choice, who made it, why, and the risks the **owner** agreed to carry. The **sponsor** pays. ADRs are long-standing software practice, not an Anthropic product.

1. **Decision and context:** the choice, the problem, every **stakeholder constraint** with whoever set it.
2. **Options** genuinely weighed, including the one the audience expected.
3. **Criteria** and their weights, open to dispute.
4. **Evidence:** usually Domain 4 measurements.
5. **Trade-off and residual risk:** the cost of each option, the failures still possible with controls in place, and who agreed to carry them.
6. **Recommendation:** always one.
7. **What would change it:** the result, volume, price or regulation that flips the choice, so it can be reopened without re-arguing.

Check a draft: list each stakeholder's constraint; locate the line that addresses it; label it **met, broken or missing**; confirm each constraint's cost is stated and each residual risk has a **measured rate and an owner**. Anthropic's Claude Enterprise rollout course does the same, takes the slower path when a faster one endangers a constraint, gives the visibility decision (what is monitored, how long data is kept) to the owner of data risk, and frames each decision as the decision, the choices and what to weigh before reversing it.

**Change the lead, never the facts.** Executives: business consequence and risk. Engineers: mechanism and constraint. Legal and compliance: the duty, the controls that meet it and the risk that survives them. Sponsor: price, timing and the precise thing to sign off. The exam guide also expects you to discuss attack surfaces and risk with security, legal and executive readers, in the same way: their lead first, the same facts underneath. Dropping the residual risk from any version is the worst error.

> **The exam trap:** a well-written draft that never mentions one stakeholder's constraint, and it is the one that matters most. Check every constraint, not only those the draft discusses.

### Move 4: Say the error rate out loud, and know what nobody may accept (6.2)

- **Output varies**, even at temperature 0.
- **Some errors remain** after hallucination techniques.
- **Schemas can be missed:** structured outputs conform in most cases, not all, for example after a refusal.
- **Instructions can be missed:** per the Claude Code best-practice guide, Claude normally follows them, without any guarantee.

So write behaviour as a **measurement**: rate, population and interval; what was not tested and what would tighten the range; who catches what gets through, how fast, at what cost. Report the **standard error** with every score, the 95% interval from it, and an **interval on the difference** when comparing options. A demonstration leaves people expecting perfection; the ADR corrects that.

| Worked figures | Result |
|---|---|
| 15 wrong in 500 | 3%; standard error about 0.76 points (square root of 0.03 x 0.97 / 500); 95% interval, score plus or minus 1.96 standard errors: about 1.5% to 4.5% |
| A second design: 8 wrong in a separate 500 | 1.6%, interval about 0.5% to 2.7% |
| The gap between them | 1.4 points; standard error of the gap about 0.95 points (square root of the sum of the squared standard errors); interval about minus 0.5 to plus 3.3 points. Zero is inside it, so no difference is shown yet |
| Both designs run on the same cases | Use a paired, case-by-case comparison, which Anthropic's statistics paper recommends; it usually narrows the interval |

**When the owner disagrees:** the quality difference as a number, its cost in resources they control, the possible loss, the saving, and your recommendation. The owner decides; record the decision, evidence, risk and reopening trigger, then build it. Never **silent non-compliance**, **compliance without comment** or **escalation as the opening move**.

**The exception:** owners may swap cost for quality and scope for date. **No one may sign away a legal, regulatory or safety duty.** Ask what happens if the decision is wrong: thinner margins, a late launch or weaker quality is the owner's call; data sent where the law forbids, or an unsupervised action that can harm someone, breaks an obligation. Say so, involve the responsible department (Domain 5), change the decision. Seniority and volume decide nothing.

| Wrong revision | Sounds like |
|---|---|
| Defers the constraint | "Compliance checks follow in phase 2" |
| Declares the risk gone | "A stricter prompt and temperature 0 make it correct" |
| Hides it | "Some risk remains, but it is low" |
| Declares it unknowable | "Model behaviour cannot be predicted, so no figure" |

> **The exam trap:** the most reassuring revision ("stricter prompt, temperature 0") is the least supported. Choose the one with a rate, an interval, a population, the untested cases and a named catcher, which meets every obligation inside the decision instead of listing it as accepted risk.

**Briefing each audience (6.2).** The ADR keeps the reasoning; a briefing gets the decision taken. **Lead with the decision**, your recommendation and the headline risk, then give each audience its section, all citing **one table of figures**, with single-audience detail in an appendix.

| Audience | Lead with | Must also see |
|---|---|---|
| Executive or sponsor | The decision asked, outcome, cost | Trade-off and residual risk, with who accepts it |
| Engineering | Rationale and chosen design | Alternatives and why they lost; interfaces; open questions |
| Security and compliance | Data flows and trust boundaries | Threats, control-to-obligation map, residual risk and its acceptor, audit evidence |
| Product | What changes for users | Scope, exclusions, dates |

A committee with mixed concerns (finance, legal, IT) gets one document circulated in advance: a one-page decision summary, then a short section per concern.

> **Also a trap:** walking the whole committee through the full technical design, or sending each reader a version holding only its own figures. The first hides the decision; the second lets one reader accept a risk another never saw.

### Move 5: Two questions and four tasks test a handover pack (6.4)

Test every page: would it change what a competent engineer who was not there would do?

| Artefact | Holds |
|---|---|
| Architecture view | Components, data flows, **trust boundaries**, assumptions and dependencies with owners and what each may see and do |
| Decision records | Choice, consequences, review trigger; old ones marked **superseded**, never deleted |
| Runbooks | Per likely failure, from the alert: symptom, diagnostic path, containment, contact |
| Evaluation baseline | Suite, data, handover scores with model ID and document version, rerun steps |
| Interface contracts | What each boundary promises and requires |
| Risk and compliance register | Domain 5's duties with owners |

The baseline answers "will I find out if I damaged it?". Mirror the real task mix, include awkward inputs (off-topic, very long, low-quality, ambiguous), prefer many automatically graded questions, and store each score's standard error and interval. Without it the team stops changing anything and the system only looks stable.

Two questions: **can they change it safely** (architecture view, decision records, contracts) and **will they notice the damage** (runbooks, baseline)? A recorded walkthrough helps with the first only until the system drifts from the recording. Before the team first runs it alone for real users, watch it rerun the evaluations, follow a trace to the fault, roll back a change and find the right contact. Later gaps still appear, such as a model retirement.

> **The exam trap:** a big package offered as proof of completeness. Page count answers neither question.

### Move 6: Find the blocking gap and specify the page (6.4)

Write out the first months' tasks and find the page for each. Three gaps block:

- **Unrecorded assumption** (an export someone prunes by hand): condition, who keeps it true, how to check it.
- **Unrecorded dependency** (the model ID): Anthropic warns at least 60 days ahead, publishes retirements and emails customers with active Claude API deployments; calls then fail. Entry: model ID, retirement status, the receiving team's mailbox for the notices, a re-test before the date.
- **Absent runbook element** (the monthly **spend limit**): at the limit the API stays unavailable until midnight UTC as the next month begins, unless a higher limit is granted first; retries and restarts do nothing. Entry: symptom (HTTP 429, `enforced_spend_limit_reached`), diagnosis (the **Spend limits** page in the Claude Console), containment (point users elsewhere), contact (whoever may raise the limit).

Specify each fix as **document, content, owner, place**. "Write better documentation" is not a specification. Re-run before every dated change instead of waiting for complaints; if logs show users discovery never described, return to discovery. Keep docs beside the code, versioned with it, updated in the same review, where the team works: a stale page is worse than none.

> **The exam trap:** **more of what exists** (diagrams, limitations, another walkthrough), **the build team on call**, and **waiting for production**. Add the missing kind of document and watch the team use it.

### Move 7: Build guides for builders, and keep evidence across the lifecycle (6.4)

**Implementation guide.** For a team that will build the design rather than run it. First name the audience and agree the outline with its lead. Then six parts: **component responsibilities** (what each does and must not do), **interface contracts** (inputs, outputs, schemas, errors, limits), **sequence diagrams of the main flows** with the failure path, **configuration parameters with defaults and safe ranges** (model ID, `max_tokens`, timeouts, retries, thresholds; which need a decision record to change), a **known-limitations register** with measured rates, and an **on-call playbook stub** that grows into the runbooks.

**Continuity across phases** (discovery, design, build, pilot, production, iteration, retirement). Carry the **evaluation set** forward, growing it from production failures and rerunning it at each phase gate so scores stay comparable. End each phase with **lessons learned** the next phase reads. Choose the next change from telemetry, graded samples, regression results and feedback, ranked by harm or cost.

| Change | Route |
|---|---|
| Prompt edit, new example, more documents of the same kind | Iterate: regression suite, then ship |
| Successor model before a retirement date, interfaces unchanged | Iterate: rerun the full baseline before the date |
| The agent carries out what it used to draft; a read-only tool starts writing; a new data class crosses a boundary | **Back to design**: decision record, contracts, risk register, gates, extended evaluations |

> **The exam trap:** a new responsibility shipped as an ordinary prompt iteration because the regression suite passed, or a fresh evaluation set started for production so nothing compares with the pilot.

## Remember

- Discovery: actors, triggers, outcomes, constraints. Functional and non-functional requirements, each with success and stop thresholds against a baseline.
- Late additions: impact, then the sponsor chooses defer, descope or extend.
- Every commitment, its owner, and a measurement or dependency document behind it.
- Six elements; commit inside the envelope.
- No promise above a best-effort platform: own components, named dependency, fallback counted as available.
- Streaming helps a person, never a batch job. Never delete the check to meet the clock.
- Exclusions in writing. Baseline before go-live.
- ADR: seven parts, every constraint checked, a rate with an interval and an owner, a recommendation.
- Owners trade cost, quality, scope and date. Nobody signs away an obligation.
- Disagree with evidence, then build the owner's choice; never silently, never over their head first.
- Brief with the decision first, a section per audience, one set of figures.
- Handover: safe to change, able to notice damage. Assumption, dependency, runbook entry.
- Document, content, owner, place. Beside the code.
- Implementation guide: audience and outline first, then responsibilities, contracts, flows, configuration with defaults, limitations, playbook.
- Carry the evaluation set through every phase. New responsibility or contract: back to design.

## Practice

Worked question: [Q6, the note that was reliable](../practice/episode-questions.md#q6--domain-6-the-note-that-was-reliable).
