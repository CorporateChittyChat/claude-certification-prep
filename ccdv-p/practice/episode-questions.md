# The worked questions

One worked question per domain. Try each one cold before reading the reveal: the reveal names the answer, why each other option fails, and which option is the trap.

> **These are original practice questions written for this project, in the exam's style. None are from the real exam.**

---

## Q1 · Domain 1: The score that went up

A chain of climbing centres runs a Claude assistant for its front-desk staff. A router call sends each question to one of four specialist subagents: memberships, course bookings, equipment hire and safety inductions. In one release the team replaced the router and all four specialists with a single agent loop holding all nine tools. On its 14-task end-to-end eval, each task run once, the pass rate rose from 11 of 14 to 13 of 14, and the Agent SDK's `total_cost_usd` per task fell by 9%. Two weeks later, desk staff report that the assistant sometimes says a customer's safety induction is current without calling the induction tool, and two customers without a current induction were booked onto walls. In the eval, the one task that books a wall after an induction check passed its single run. The head of engineering asks what the team should have done before the release.

- **A.** Shipped as they did, since the total rose and cost fell, then added a system prompt line telling the loop always to check inductions first.
- **B.** Kept the router, because nine tools are too many for one agent loop, and added a fifth specialist that does nothing but check inductions.
- **C.** Folded one specialist at a time, run every task at least twice, read which tasks flipped, and rejected any fold under which a passing task broke.
- **D.** Compared the two designs on the SDK's cost estimates over a month of traffic, and shipped whichever design cost less per completed task.

<details><summary>Reveal</summary>

**C.** Changing the system's shape changes the thing the eval measures, so each change has to be small enough that a break can be traced to it. Folding one specialist at a time means that when a task breaks, the team knows which fold caused it. Running each task more than once matters because a fold can break a passing chain in only some runs: the induction check followed by a booking passed its single run and failed in production. A task should count as passing only when every run passes, and the decision should read the flipped tasks, broke and fixed, not the total. Keep a subagent only if the folded version scores worse. Under that method the induction fold would have shown the booking chain breaking in some runs, been rejected, and the team would have read the failing transcript before trying again. Separately, a rule that must always hold, no wall booking without a current induction, belongs inside the booking tool, so it holds whatever the model decides.

**A is the trap.** The total did rise, from 11 to 13, and that is exactly what hides the problem: a design can fix two tasks and break one and still score higher. Reading only the total is how the break shipped. The prompt line added afterwards only steers the model; the rule needs a deterministic check in the booking tool.

**B** jumps to the opposite conclusion without evidence. A single agent with skills often beats a subagent design on quality, and a subagent is worth keeping only when a measured result shows the folded version doing worse, for example a context overloaded enough to cost performance, or measured trouble choosing tools. Adding a fifth specialist adds structure and another hand-off, and still lets the router send an induction-plus-booking question to a specialist that lacks one of the tools.

**D** bases an architecture decision on the wrong numbers. The SDK's `total_cost_usd` and `costUSD` fields are client-side estimates that can drift from the bill, and the docs rule them out for financial decisions; cost per completed task should come from billed usage. And cost was never the question here: the failure is a quality break that a cheaper design can carry just as easily.

**The rule to keep:** change one thing at a time, run every task more than once, and judge the change by which tasks flipped, not by the total. Keep a subagent only if folding it scores worse, and put any rule that must always hold into the tool itself. (Domain 1, Move 3: change the shape from evidence, one step at a time.)
</details>

---

## Q2 · Domain 2: The inspection reports that waited for every retry

A city bike-share scheme uses Claude Opus 5.5 on the Claude API to draft a maintenance report after each docking-station inspection, from the technician's notes and the station's fault history. Its second platform is the same model on Amazon Bedrock. One wrapper handles everything: any error, and any response whose stop_reason is not end_turn, is retried three times with exponential backoff, and then the same request body goes to Bedrock. The SDK clients keep their default retries. Last Thursday's log for 1,200 reports shows three patterns. 140 requests got 429 rate_limit_error with no error_code and retry-after values of 20 to 40 seconds, and technicians waited up to four minutes for those reports. 60 reports stopped with stop_reason max_tokens at 1,500 tokens, were sent four more times unchanged, and stopped at the same place every time. 18 reports about stations with a battery fire on record came back with stop_reason refusal on both platforms. The error dashboard, built on 4xx and 5xx counts, shows no refusals at all. What should the team change?

- **A.** Raise the wrapper to six attempts and widen the backoff cap to 60 seconds, so that bursts of 429s clear before the fallback starts.
- **B.** Add the server-side fallbacks parameter naming a second Opus model, so that every failed request is answered by another model.
- **C.** Branch on the class: retry-after within a budget, one resend at a higher max_tokens, refusals to another model or the safety path.
- **D.** Move all report traffic to Bedrock for good, since the Claude API is the platform that returned every one of the 429 errors.

<details><summary>Reveal</summary>

**C.** The log shows one retry path handling three different classes, and that path is the cause of all three symptoms. A 429 with no error_code is a plain rate limit: time clears it, so wait for retry-after, but inside a budget for the whole request (attempts and seconds), and when the wait would overrun that budget send the report to Bedrock at once instead of making the technician wait. With the SDK's default retries still on, the SDK and the wrapper both retry and the attempts multiply, so one layer must own the schedule and the clients get max_retries=0. A length stop is the request's own output limit: the same request stops in the same place and is billed again, so send it once with a higher max_tokens and, if it still stops, keep the partial report with a notice that it is incomplete. A refusal is an HTTP 200 about the content of the request: the same model usually refuses again on any platform, so route it to another model, using the fallbacks parameter or the SDK's middleware for refusals (the middleware also works on Bedrock), or to a person on the safety path, discarding any partial text. Emit an event for every refusal and every response a fallback served, because error-rate dashboards never see a 200.

**A is the trap.** It treats every failure as a capacity problem and makes the single path longer. The rate-limited reports wait even longer before moving, the 60 truncated reports are now billed seven times and still stop at 1,500 tokens, and the refusals are retried six times on a model that will keep refusing. More retries never fix a request that time cannot clear.

**B** reaches for a real tool aimed at a different failure. The fallbacks parameter is triggered only by a safety classifier decline, so it does nothing for the 429s or the length stops. It is also not supported on Bedrock (use the SDK middleware there), and on its own it would leave the shared retry loop, and its waiting, unchanged.

**D** is a permanent reroute. It swaps one failure for another: Bedrock has its own RPM limits and a ramp limit that a sudden full load can trip, the length stops truncate identically there, and the same model refuses the same battery-fire reports. A fallback platform is for outages and capacity, warmed with a small daily share, not a new home for every request.

**The rule to keep:** read the class before you act. Rate limits and outages are retried within a per-request budget with one layer owning the schedule; length stops get one larger max_tokens; refusals go to a different model or a safety path and get their own event; a context-window stop needs a changed request. (Domain 2, Move 1: classify, then retry, break, degrade or fall back.)
</details>

---

## Q3 · Domain 3: The chapters that never arrived

A podcast-hosting company writes chapter notes for every uploaded episode. Each 15-minute chunk of transcript is one request and one trace, and a final request writes the chapter list. Since release 5.2 shipped on Tuesday, publishers have reported episodes with no chapter list, and the episode failure rate has risen from 0.6% to 0.9%. The engineer has opened 30 failing traces; each looks like the usual background, with one chunk request stopping at max_tokens. The head sampler keys on the episode ID at a rate of 1.0, and the tail sampler keeps every failing episode, every episode with an integration fault, and 1% of the rest. The failures show three symptoms: max_tokens stops, refusals, and bursts of 429 errors from a rate-limit spike on Wednesday. Over the weekend a colleague built a dashboard of 48 groupings, chosen while browsing, and points out that "Portuguese episodes uploaded on Sundays" has the highest lift, 9.4, computed by dividing stored failing episodes by stored episodes in each group. What should the team do?

- **A.** Report Portuguese episodes uploaded on Sundays as the cause, since that group has the highest lift of all 48 groupings.
- **B.** Weight stored episodes by keep rate, set the 429s aside, split by symptom, test named cuts with a correction, then confirm.
- **C.** Open another 100 failing traces one at a time until a pattern shows, because the first 30 looked like normal background.
- **D.** Lower the head sampling rate to 10% to cut storage costs, and filter the stored traces for max_tokens stops afterwards.

<details><summary>Reveal</summary>

**B.** A rise from 0.6% to 0.9% with traces that each look ordinary is the signature of a systemic issue: the fault is a rate in one slice of traffic, so the analysis has to group and compare. Before any rate means anything, weight each stored episode by 1 ÷ its keep rate, because the store keeps every failure but only 1% of the rest; unweighted, failures look dozens of times more common in every group. The 429 bursts are integration faults from Wednesday's rate-limit spike, so they are kept but not counted as chapter failures. The remaining failures are split by symptom (max_tokens stops and refusals are different failure classes that can have different causes), and each symptom group is cut by the things that changed, named before looking: release, connector or upload path, episode length, language. Each group is compared with the rest of the traffic using a z corrected for the number of groups (Bonferroni), with a minimum number of stored failures. A group that stands out is confirmed on a fresh day, and only then does the team read about 20 of its traces to find the first step that departs from expectation. If the chunk requests are long sessions of related requests, any per-request interval is clustered on the episode.

**A is the trap.** It looks like analysis, but it fails four ways at once. The lift is unweighted, so every group's failure rate is inflated by the tail sampler's design. The 48 groupings were chosen while browsing, and with that many comparisons some group will stand out by chance; at a 5% false-alarm level per group, a couple of chance standouts are expected. Nothing has been confirmed on fresh traffic. And the pool mixes three symptoms, including 429 bursts unrelated to the release, so the top group may simply be where Wednesday's rate-limit spike landed.

**C** keeps doing what has already failed. A systemic fault does not show in an individual trace; another 100 traces drawn from the whole pool will look like the first 30. Reading traces is the last step, done on a sample of the cohort that stands out, where the first unexpected step becomes visible.

**D** destroys the evidence. A head sampler decides before anyone knows whether an episode will fail, and with the Claude API a dropped request has no API spans at all, so no later filter can recover the failures it dropped. It would also make the failure counts smaller and the intervals wider just when the team needs them. Keep the head at 1.0 and let the tail decide.

**The rule to keep:** when a rate moves and every trace looks normal, stop reading traces one by one. Weight what the sampler kept, separate integration faults and symptoms, compare cuts named in advance against the rest of the traffic with a correction for how many you made, confirm on a fresh day, and only then read the traces of the group that stands out. (Domain 3, Move 3: find the slice before you read the trace.)
</details>

---

## Q4 · Domain 4: The rollback that looked finished

A regional bus company runs a lost-property assistant on Claude. Passengers describe a lost item, the assistant calls a search_found_items tool, and it tells them whether the item is waiting at a depot. On Monday at 16:00 the team shipped release b9, whose system prompt adds "Reassure the passenger that lost items almost always turn up at the depot". From then on some replies said an item was "waiting for collection" when search_found_items had returned no match. Thumbs-down feedback rose from 2% to 7%; the error rate stayed at 0.2% throughout. On Tuesday at 10:30 the on-call engineer rolled back to b8 with the release pointer. At 11:00 the error rate is still 0.2% and the 60-case nightly regression suite is green on b8 (it was also green on b9). The incident lead proposes to close the incident and add one case, "Passenger asks about a lost umbrella", written from the incident summary. What should the team do before closing?

- **A.** Close the incident now: the rollback has run, the error rate is back at its usual 0.2%, and the nightly suite passes on the restored release b8.
- **B.** Replay the captured failing requests several times on b9 and b8, confirm b8's harm rate is at baseline, and keep only cases that fail on b9 and pass on b8.
- **C.** Add the summary-written case to the suite as proposed, and lower the 5xx alert threshold from 2% to 0.5% so that a repeat of the fault pages someone sooner.
- **D.** Keep b8 live but hold the incident open until the root cause is reproduced in staging, then re-release b9 once the new umbrella case passes there.

<details><summary>Reveal</summary>

**B.** This is a quality regression: every harmful reply was an HTTP 200, so the error rate was normal before, during and after the incident and cannot show recovery. Recovery means the harm itself is back at its baseline, and the way to see that is to replay the requests whose answers failed the check (a 200 reply saying the item is waiting, with no match from search_found_items) on the restored release. The fault is intermittent, so each request runs several times and the result is a rate. The same replays prove the regression cases: a case built from a captured request is kept only if it fails at least once on b9 and never on b8. That is what turns the incident into a guard that would fail if a later release brought the fault back.

**A is the trap.** It reads two green signals that never looked at this failure. The error rate was 0.2% all through the incident, and the suite was green on the broken release too, so neither says anything about whether b8 fixed it. A green suite is not proof when the suite could not fail the bad release.

**C** combines two real techniques aimed at the wrong thing. The summary-written case names no item and no search result, so it would very likely pass on b9 as well as b8; a case that cannot fail the broken release cannot catch a repeat. And no 5xx threshold, however low, can fire on a fault made entirely of HTTP 200 answers. The monitor this incident needs is an owned alert on the harm check itself.

**D** gets the order of incident response wrong in a different way. Keeping b8 live was right, but recovery does not wait for a staging reproduction of the root cause, and re-releasing b9 because one weak case passes would bring back the very prompt line that caused the harm. Confirm recovery on the failing requests now, diagnose the cause with the trace, and ship a corrected release that its proved cases pass.

**The rule to keep:** after a quality regression, prove recovery on replays of the failing requests, not on the error rate, and keep only regression cases that fail on the broken release and pass on the fix. Then add an owned alert on the harm check and a blameless postmortem whose actions have owners and dates. (Domain 4, Moves 11 and 13.)
</details>

---

---

## Q5 · Domain 5: The answer nobody agreed on

A tenants' advice charity uses Claude to draft replies to tenants' questions about deposits, repairs and notices; an adviser edits each draft before it is sent. A judge on a pinned model grades 3% of drafts every night against three yes-or-no questions, each in its own call. The team now wants the nightly pass rate on one question, "Does the reply tell the tenant what to do next?", to become a release gate for the next prompt. Two senior advisers graded 200 sampled drafts on that question without seeing the judge's grades. The judge agrees with adviser 1 on 88% of drafts, and its kappa is 0.38 with adviser 1 and 0.41 with adviser 2. The two advisers' kappa with each other is 0.33. Reading their disagreements, the team finds that one adviser counts "contact your local council" as a next step, while the other passes a reply only if it names a team and a deadline. What should the team do first?

- **A.** Rewrite the judge's rubric for that question and re-run it on the 200 drafts until its kappa with each adviser rises above 0.6, then turn the gate on.
- **B.** Write down what counts as a next step, have both advisers grade a fresh blind sample, and calibrate the judge only once they agree.
- **C.** Move the judge to a larger model, since a kappa near 0.4 is weak and a more capable judge should read the replies more carefully.
- **D.** Turn the gate on now, since 88% raw agreement is high and the judge's kappa with each adviser already exceeds the advisers' own.

<details><summary>Reveal</summary>

**B.** Read the three kappas together before touching the judge. The people's kappa with each other (0.33) is the benchmark for any judge, and here it is low: the two advisers are applying two different definitions of a next step. When the people do not agree, the judge has no correct grade to aim at, so the first job is to settle what the criterion means. Write the definition into the rubric (for example: a next step names who to contact or what to do, and by when, and "contact your local council" on its own does or does not count), have both advisers grade a new blind sample, and check that their kappa with each other rises. Only then calibrate the judge against them, and only when its kappa with each adviser is close to theirs does it earn a role in the release decision. Until then, people decide releases.

**A is the trap.** It looks like calibration, and rubric work is the right response when people agree and the judge does not. Here the people do not agree, so tuning the judge on these 200 drafts fits it to whichever adviser's definition the rewrite happens to favour, and the 0.6 target is a number on grades that have no settled meaning. Re-running on the same drafts it was tuned on also proves nothing about outputs it has not seen.

**C** spends money on the wrong cause. A larger judge model cannot resolve a disagreement between the two people whose grades are the only measure of right the team has. Its kappa with them would stay limited by their own disagreement, and nobody would learn which definition the business wants.

**D** makes two mistakes. Raw agreement of 88% is inflated by chance when most replies pass, which is exactly why kappa exists. And a judge kappa above the people's own does not show that the judge is more often right; it shows only that the people's grades cannot yet act as a yardstick. Gating releases on this question now would let an uncalibrated judge decide.

**The rule to keep:** compute three kappas, people with each other first. If the people disagree, define the criterion and have them grade again before you calibrate the judge; the judge earns gating authority only when its chance-corrected agreement with each person is close to the people's agreement with each other. (Domain 5, Move 2: earn the judge's vote.)
</details>

---

## Q6 · Domain 6: Three thousand bookshops, one allowance each

A company sells stock-control software to about 3,000 independent bookshops. Its reorder assistant runs on Claude Sonnet 5.5, and every request starts with the same 16,000-token catalogue guide, held in the prompt cache. Each shop's plan includes a monthly AI allowance. The 40 largest shops have their own workspaces with spend limits set to their allowances; the rest share one workspace. Last month the billing export showed 212 small shops over their allowance, one of them at 340%, while the large shops stayed inside theirs. The team had set a task budget on every request, sized from the shop's remaining allowance, and Claude went past it on long reorder sessions. Product wants each shop's admin warned at 80% of the allowance and requests stopped at 100%, and finance wants the organisation's cache-read share to stay where it is. What should the team build?

- **A.** Lower the task budget on each request to half the shop's remaining allowance, so that an overshoot still lands inside the month's allowance.
- **B.** Give every shop its own workspace with a monthly spend limit equal to its allowance, so that the API enforces each allowance as a hard stop.
- **C.** An application ledger that counts tokens before each request, reserves a high cost estimate, warns at 80% and blocks at the allowance, then settles or releases; keep the workspace limits for the 40 large shops.
- **D.** Set max_tokens on each request from the shop's remaining allowance, so that no single response can cost more than the shop has left.

<details><summary>Reveal</summary>

**C.** The evidence says the existing control is the wrong kind of control. A task budget is a soft hint: Claude can go over it, and on long sessions it did. The requirement needs something enforced outside the model, with a warning before the stop. The ledger does that. Before each turn the code counts input tokens with the token counting endpoint (free, with its own rate limit, and an estimate), prices a deliberately high estimate (every input token at the 5-minute cache write price, plus the feature's p99 output length), and reserves it against the shop's month. Reserving matters: without it, two requests in flight at once can both pass the check against the same remaining allowance. If the estimate would take the shop over its allowance, the request is blocked before it reaches the API; past 80% the shop's admin is warned. After the response the ledger replaces the estimate with the priced usage, and on an error it releases the reservation. The small shops stay in the shared workspace, so they keep sharing one cached copy of the catalogue guide. The 40 large shops keep their workspace spend limits as a hard stop behind the ledger.

**B is the trap.** It sounds like the strongest control, because the API enforces it. It fails three ways at this scale. On the Claude API each workspace has its own cache, so the 16,000-token guide would be written into about 3,000 separate caches instead of the 41 it has now, and the cache-read share finance wants to protect would fall. An organisation can have at most 1,000 workspaces by default, so 3,000 needs a request to the account team. And a workspace limit gives no warning: at the limit the shop simply gets HTTP 400 invalid_request_error with the workspace usage-limit message, which breaks product's 80% requirement. Workspace limits suit a few large tenants, as the company already uses them.

**A** halves a control that has already failed. A task budget is still a hint whatever its size, Claude can still go past it, and nothing counts spend across the many requests in a month. It also gives no warning at 80%.

**D** confuses one response with a month. max_tokens caps the output of a single response; a shop that sends many requests can still go far past its allowance, and the cap says nothing about input tokens: a long reorder session sends many requests, each carrying the guide and a growing history. A tight cap can also cut good replies short, so the shop pays for truncated answers.

**The rule to keep:** a monthly allowance needs a count kept outside the model. Check each request against an application ledger with reservations, warn before the stop, and add API-enforced limits (a workspace spend limit, or a session budget for Claude Managed Agents) only where a hard stop is worth its cost. Task budgets hint and max_tokens caps one reply; neither keeps a tenant inside an allowance. (Domain 6, Move 6: enforce tenant allowances in layers.)
</details>

---

## Q7 · Domain 7: The key that still won

A canal-boat hire company runs its booking assistant in Kubernetes. Last week the platform team moved it from a static workspace API key to workload identity federation. They created an issuer for the production cluster, a service account `svac_booking_assistant`, and a rule that matches the pod's exact service-account subject and an audience, with `oauth_scope` set to `workspace:inference` and `token_lifetime_seconds` set to 600. They added `ANTHROPIC_IDENTITY_TOKEN_FILE`, `ANTHROPIC_FEDERATION_RULE_ID` and `ANTHROPIC_ORGANIZATION_ID` to the pod spec. Seven days later the Console's authentication history shows no token exchanges from the assistant, and every request in the usage report is still attributed to the old key. The assistant has raised no error. The cluster's secrets operator still injects `ANTHROPIC_API_KEY` into every pod in the namespace. The security lead wants the key gone this week without an outage. What should the team do?

- **A.** Delete the old key in the Console today, so the client has nothing to fall back on and has to exchange its identity token instead.
- **B.** Stop the secrets operator injecting `ANTHROPIC_API_KEY` into the assistant's pods, confirm with `ant auth status` that federation wins, then delete the key.
- **C.** Cut `token_lifetime_seconds` to 60 and disable `check_jti` on the issuer, so that failed exchanges are retried with the same token until one succeeds.
- **D.** Widen the rule's match to a `subject_prefix` of `system:serviceaccount:*`, so the exchange succeeds whichever pod and namespace the assistant lands in.

<details><summary>Reveal</summary>

**B.** The evidence says no exchange was ever attempted: the history is empty, usage sits on the old key, and nothing errored. That is the signature of credential precedence, not a broken rule. The SDK picks one credential in a fixed order: constructor arguments, then `ANTHROPIC_API_KEY` or `ANTHROPIC_AUTH_TOKEN`, then an explicit `ANTHROPIC_PROFILE`, then the federation variables, then the active profile. While the operator keeps injecting the key, the client finds it second in line and sends it, and the federation variables further down are never read. The documented migration order fixes the cause without an outage: configure federation beside the key (done), check which credential wins with `ant auth status` (the key, today), unset the key everywhere it is injected and confirm that federation now wins, and only then delete the key. A start-up check that refuses to run while `ANTHROPIC_API_KEY` is set stops the key creeping back through another injection path.

**Why each other option fails**

- **A is the trap.** It sounds decisive, and deleting the key is the right last step. But the operator still injects the deleted key, and the key still outranks the federation variables, so the client keeps sending it. Every call now fails with an authentication error: the outage the security lead ruled out. Deleting a key does not change which credential the client chooses; unsetting it does.
- **C** treats an exchange problem that does not exist. No identity token was ever exchanged, so lifetimes and replay checks play no part. Disabling `check_jti` is a last resort for token sources that cannot rotate, and it removes replay protection for every rule on that issuer. Resending the same identity token is exactly what single-use tokens are meant to refuse.
- **D** widens the rule for a fault the rule did not cause. It would still not trigger an exchange while the key wins, and once federation did work it would let any pod in the cluster obtain a production token. Without an audience matcher it would also accept the default-audience tokens every pod already holds. Keep the exact subject and the audience.

**The rule to keep:** a leftover static key silently outranks federation. Unset it everywhere it is injected, confirm the winning credential with `ant auth status`, then delete it. Read the Console's authentication history first: no exchanges at all means the client never tried, not that the rule refused. (Domain 7, Move 3: one identity per workload, no static keys.)
</details>

---

## Q8 · Domain 8: The weekend the reconciler slept

A ski resort's lift-pass platform uses a Managed Agents scheduled deployment that starts a session at 01:30 every night. The session reconciles the previous day's failed card payments for lift passes and posts a summary to the finance channel. The team's webhook handler subscribes to `deployment_run.failed` and `deployment.paused`. Over a holiday weekend, a clean-up script archived the deployment's environment. Saturday's run failed when the deployment tried to create its session, and the deployment paused. The webhook handler was down for an upgrade that weekend, and the events never reached it. On Monday afternoon an engineer restored the environment and unpaused the deployment. The 01:30 run on Tuesday reconciled Monday only. Friday, Saturday and Sunday were never reconciled, and nobody was told. Which change makes the job cover every day and makes sure the team hears when it stops?

- **A.** Keep a high-water mark of the last fully reconciled day, have each run cover every whole day after it up to yesterday, and add a scheduled check that lists deployment runs and alerts when a night has none.
- **B.** Add a line to the agent's system prompt telling it to look for earlier days that were not reconciled and to reconcile those days as well before it posts the summary.
- **C.** Put the webhook handler behind a durable queue with its own retries, and rely on the `deployment.paused` and `deployment_run.failed` events to tell the team when a night is missed.
- **D.** Resume the same session every night instead of starting a fresh one, so that the agent remembers which days it has already reconciled and can pick up the ones it skipped.

<details><summary>Reveal</summary>

**A.** Read the evidence as two separate failures. First, coverage: an unpaused scheduled deployment continues from its next scheduled time and never runs the triggers it missed while paused, so Friday to Sunday will never run by themselves. A job that must cover every day keeps its own record of the last day it finished, a high-water mark, and each run works through every whole day after the mark, moving it only once a day is done. That 01:30 run on Tuesday would then have reconciled Friday, Saturday, Sunday and Monday. Second, notification: Managed Agents webhooks are not a durable log. Once the final delivery attempt fails, the event is discarded silently, which is exactly what happened while the handler was down. So list deployment runs on a schedule as well, and alert when a night has no run or no completion line. Both parts are code outside the model, so they behave the same way every night whatever the agent reads.

**B is the trap.** It names the right goal, which makes it look like the fix. But it is an instruction in the prompt where state and configuration are needed. Each scheduled run starts a fresh session with no memory of earlier nights, so the agent has nothing reliable to tell it which days were finished; it would have to guess from the finance records, and a guess cannot be audited. It also does nothing for the second failure: the team would still not hear that the job had stopped.

**C** improves the handler's own resilience, which is worth having, but it cannot recover events that never left Anthropic's side successfully. The events were dropped after their final delivery attempt, before any queue of yours could hold them. Webhooks can also arrive twice or out of order. Treat them as a hint: de-duplicate on the event id, fetch the resource, and list runs on a schedule so that a lost event does not mean a lost alert. It also leaves the coverage gap untouched.

**D** confuses carrying context with covering days. Resuming a session lets a job compare against what it saw before, but the missed nights still never run: no session starts at all on a night the deployment is paused. A long-lived session also costs more as it grows and can repeat its old conclusions, so it needs resetting on a schedule, and its memory is not a record anyone can check.

**The rule to keep:** nothing missed by a scheduler or a webhook comes back on its own. Keep a high-water mark for coverage, list runs on a schedule for notification, and write both as code outside the model. A sentence in the prompt asks; configuration decides. (Domain 8, Move 3: bound the run, then design its checkpoints, notifications and escalation.)
</details>
