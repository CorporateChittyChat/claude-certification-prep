# Domain 5: Evaluation Engineering and Quality Assurance

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts are as of December 2026: check docs.claude.com.

*12% of the exam, three lessons (5.1 to 5.3). This guide and the Domain 5 study notes on the Learn page are the written lesson.*

One idea runs through the whole domain: **a number decides nothing until you know what produced it.** A score can come from noise, from a grader that changed, from a judge nobody measured, from cases the prompt was tuned on, or from a sample that over-counts one slice. Most wrong answers trust the number, or change something the number never measured.

## The three moves

### Move 1 · Build a suite that can decide a release, and keep it honest (5.1)

An offline evaluation system is every automated eval run on saved cases, without users. Words: a **case** is one input with its expected answer (Anthropic's articles say task); a **trial** is one run of one case; the **harness** runs and grades the suite; the **baseline** is production, the **candidate** is the change.

**Tiers.** Writing a case is mostly a one-off cost, but grading is paid every run, so run each eval at the cadence its job requires.

| Tier | Runs | Rule |
|---|---|---|
| Smoke eval | Every pull request | A few cases covering every input kind, with a stated threshold |
| Full suite | Every prompt or model change | Through the Message Batches API; read `request_counts` before scoring |
| Held-out release split | Only when a change is ready to ship | Nobody tunes on it; criteria written first |
| Regression set | Every run | One case per past incident; all must pass |

An agent built on Claude Code also runs the suite on a timetable and after any change to CLAUDE.md, skills or hooks. The agent under test must behave roughly as production does. Check the gate itself: log runs and compare regressions caught in CI with those found in production. If production finds most, the suite lacks production's inputs.

**Golden sets that last:** cases two experts would grade the same way (ambiguity becomes noise in the metric; where experts split because the source is silent, the expected answer may be "refer"); a reference solution that passes every grader; a broken-case check (a frontier model at 0% across many trials, such as 0% pass@100, usually means a broken task, so read it); more and harder cases as the system matures; a held-out split; and the source version recorded on each case, because golden answers age when the source changes.

**Suites.** A **capability** suite starts low and should rise. A **regression** suite should sit near 100%; a fall means a break. A capability case that passes reliably graduates. **Saturation** is healthy in a regression suite and a problem only where the suite must show improvement or tell versions apart.

**Behavioural checks** inspect what the system did. Anthropic lists six code-based methods: outcome (end state), tool calls, transcript (turns, tokens), string match, binary tests (fail-to-pass) and static analysis (lint). Rules: grade the result, not the path; test both directions (act when it should, hold back when it should not); partial credit for multi-part tasks; graders that resist cheating; a broken grader is flagged and its case left out openly.

**Outcome first, then the steps policy cares about.** An end-state check cannot see a forbidden tool call or a skipped mandatory check that still ends in a correct record. Add a few trajectory assertions in code over the tool-call record: a forbidden tool never called, a required check done before an irreversible action, valid arguments on each call. They assert facts about the route, not one required order, so another valid route still passes. For a refer or escalation, test several paraphrases of the trigger (and near-misses that should not trigger it) and assert the end state, never the wording.

**Retrieval apart from the answer.** Precision (relevant share of what was retrieved), recall (share of relevant that was retrieved), MRR@k (mean of 1 ÷ rank of the first relevant item, 0 if none in the top k), retrieval Pass@k (any relevant item in the top k; not the agent-trial pass@k), and 1 minus recall@20. A fixed minimum of returned chunks lowers precision; many RAG systems favour recall because the model can ignore a spare passage but cannot use a missing one. Set a recall floor.

**Groundedness apart from accuracy.** A right answer can come from the model's own knowledge with no support in what was retrieved. A correct quote can sit in a passage that does not support the claim, and the Citations feature guarantees valid pointers, not support. Grade each statement: code checks the cited passage was retrieved and the quote is in it; a judge decides support (supported, unsupported, unknown; any `stop_reason` other than `end_turn` is unknown); unknowns go to a person and are counted, not scored. Measure that judge against people before its grades gate anything.

**Release criteria, written first.** Preregistration: name metrics, comparisons, slices and the thresholds for improvement or regression before the run; explain any later change. Compare **paired** on the same cases, so case difficulty cancels; the 95% interval spans 1.96 standard errors each side. **Cluster** the standard error on the source (cases from one document move together; clustered errors on popular evals can exceed three times the naive ones). Run a power analysis (Anthropic's own safety-eval floors: about 100 items for complex multi-turn, about 1,000 for simple single-turn). Run cases several times and report the spread. Report by slice, correcting for many comparisons when slices decide. Compare only scores from the same grader; record model versions, sampling settings, prompts, grader version and dates.

| Change | Extra criteria |
|---|---|
| Prompt | Count unsupported answers and right answers that turned wrong; pin the saved prompt version |
| Model | Pin the ID (4.5-era aliases such as `claude-haiku-4-5` move; pin the dated ID); same cases and prompt; keep models above the floor, pick the lowest cost per completed task; prompt work and higher effort before a bigger model; follow the migration guide (Sonnet 5 to 5.5: re-run the effort sweep across five levels, low to max, as of December 2026) |
| Agent | Harness and model tested together; isolated trials; several per case; pass@k (at least one of k succeeds) versus pass^k (all k succeed, the one customer-facing agents need) |

A model ID never changes its weights or configuration, but infrastructure updates can cause small differences, so a re-scored baseline may move a little.

**One factor per comparison.** Hold cases, grader, sampling settings and harness fixed and change one thing per run. A candidate that moves the model, rewrites the prompt and raises effort together leaves a score change with no owner, and rolling back the "likely" change may undo the part that helped. Score each change alone against the baseline; when factors may interact, run every combination on the same cases (a small factorial). Settle effort first with the effort sweep.

**Stratify, and floor only the critical slices.** Give every kind of input that matters enough cases, over-representing rare, costly kinds and adversarial inputs rather than copying traffic proportions. A high-impact slice can carry a hard floor of its own, but a small slice has a wide interval and many floors trip by chance, so size them with a power analysis and keep reading a slice as the default.

**Validity over time.** Construct validity: does the measure capture the concept? Internal validity: are scores driven by that behaviour? Read transcripts before trusting a score; low scores can come from grading bugs, harness limits or ambiguous tasks. The suite is a living artefact with an owner, worn down by three threats:

- **Contamination:** cases in training data (use post-cutoff or your own synthetic data); shortcuts and reward hacking; shared state between trials (isolate them); checks in the checkout (removing them helps, but any run with write access to every path can still get at them); the web (Claude Opus 4.6 twice identified its benchmark and decrypted the answer key; blocklists were not enough, so treat integrity as adversarial); and **tuning on your own gate**. Check the held-out split for cases in tuning logs or pasted into the prompt; the check finds exact text, not rewordings.
- **Saturation:** at 100% a suite tracks regressions but shows no improvement, and near the ceiling a big gain looks small. Single-turn tasks saturate fastest, and tasks that are too easy or too hard both leave no room to tell versions apart. Make tasks harder in ways that keep the construct (longer, more natural). No trick questions.
- **Coverage gaps:** the full suite only knows the inputs it was built from. Turn production failures into cases, keep the set evolving (invented scenarios run too easy), cover languages, product areas and environments, and vary one input property at a time across every value of the others. Flag kinds of input with a real share of production and too few cases.

> **The exam trap:** shipping a candidate because it is two points ahead. Run both versions on the same held-out cases, build an interval clustered on the source, and check criteria written before the run. Also wrong: accuracy used as groundedness, more cases of the same kind for a saturated suite, trick questions, tuning on the release split, comparing scores across a grader change, an exact tool-call sequence in a regression check (or, the opposite mistake, no check at all on a step policy requires), a model, prompt and effort change bundled into one candidate, and a larger model before the cause is known.

### Move 2 · Earn the judge's vote (5.2)

A judge's wrong grades look like its right ones. Before it decides anything: sample the outputs it will grade, have people grade them **blind**, have the judge grade the same ones, compare.

**Correct for chance.** If 95% of outputs pass and two raters each pass 95%, they agree on 90.5% by luck. Cohen's kappa = (observed - chance) ÷ (1 - chance): 1 is perfect, 0 is luck. At 93% observed agreement, kappa is about 0.26. Kappa is undefined when both raters give every output the same grade. Count which way disagreements run, too.

**Three kappas.** People with each other, judge with person 1, judge with person 2.

| People with each other | Judge with each person | Meaning | Move |
|---|---|---|---|
| High | Close to the people's | Judge grades like another person | It may decide; keep checking |
| High | Well below | Rubric needs work, or a bias | Read disagreements, fix, re-measure on fresh outputs |
| Low | Anything | No right grade exists | Define the criterion, people re-grade, then calibrate |
| High | Above the people's | Not proof the judge is more right | People's grades remain the measure |

**Calibration** adds blind grading, kappas and a decision bar (judge kappa close to the people's) to the loop of reading disagreements and clarifying the rubric, tested on human-graded outputs you have not read. After launch: unknowns, and outputs whose repeat grades differ, go to a person; alerting on the grader; occasional reading; ungradeable outputs flagged, excluded and logged; check the setup first when a score surprises you. A confidence the judge states about its own grade is not calibrated: let low confidence send outputs to a person, never let high confidence skip review or replace measured agreement. Outputs the two people still split on after the definition is written go to a third, senior grader, and the settled examples join the versioned rubric.

**Rubrics.** Atomic, binary questions; one judge call per question; borderline cases settled in the rubric; what must not change the grade (length, tone, apology, warnings wrapped round a bad answer); an Unknown way out; make the judge find evidence in the source; write for a competent colleague new to the area. In code: a JSON schema (`output_config.format`) whose grade is yes, no or unknown; any `stop_reason` other than `end_turn`, or no text, gives unknown; lower-case the enum before comparing; store the judge model ID and rubric version on every grade.

**Biases** push every grade the same way, so more samples never cancel them.

| Bias | Sign | Control |
|---|---|---|
| Position | Judge picks the first-shown output far more than people do | Both orders, a win only when they agree (disagreement is a tie), or random order; then re-measure kappa |
| Length | Judge's score-length correlation well above the people's | Length earns nothing; judge checks each fact against the source |
| Own outputs | Favours its own model's writing | A different judge model |
| Test setup | Can tell which output is the new version | Show only what it grades |

**Judge drift.** A new judge model can grade stricter or more leniently on unchanged outputs. Model IDs are fixed (from the 4.6 generation, no date in the ID); 4.5-era aliases move; infrastructure can cause small differences; retired models fail requests (as of December 2026, check docs.claude.com). So pin the ID, store model ID and rubric version with every grade, keep a fixed human-graded calibration set, switch only if the new judge's kappa with people is at least the old one's, re-grade a recent sample with both and never splice the two trends, and re-test conclusions with a second judge or reworded rubric.

> **The exam trap:** a pairwise gate waves every new prompt through, the judge matches people on only a little over half the pairs and favours the first response. Wrong: more grades from the same judge, a new threshold, a larger judge, a new grading format. Right: control the order, measure the judge against the human labels again, and keep it from gating releases until its agreement is good enough. Also wrong: 90% raw agreement as proof, rewriting the rubric while the people disagree, reading a nightly fall as worse quality on the day the judge changed model, one 1-to-10 score per call.

### Move 3 · Measure what users actually get (5.3)

The offline suite only knows the inputs it was built from, so it can stay green while live answers get worse (drift). Live traffic shows what really happens but has **no expected answers**, and monitoring is reactive. Anthropic adds production monitoring, user feedback, A/B testing, manual transcript review and systematic human evaluation to automated evals. Every live metric needs a grader without an expected answer: code against the input, a calibrated judge, a person on a sample, or a user signal. Exact match, ROUGE-L and ground-truth accuracy stay offline.

**Sampling.** Grade 1 to 5% of live traffic nightly (a starting point), with a judge that sees only input, answer and rubric; read some yourself; alert only on a real drop; make cases of failures. Tag every output with account, slice, prompt version and model, and every grade with judge model and rubric version, because changes that hit different slices on different schedules look like vague, broad decline without tags. Give rare slices higher rates, sample by a stable hash, fail loudly on an unknown slice, and sample only what your data terms let you keep and read.

**Scoring the night.** Code first, judge for what code cannot check, statuses pass, fail, unknown (to a person) and no_draft (counted by `stop_reason`; a refusal or `max_tokens` cut-off can break the schema and says nothing about quality). **Weight each slice by its traffic share**; a plain average over-counts the oversampled slice. **Cluster the standard error on the account.** Alert per slice, starting at two standard deviations below the trailing baseline, because a small slice can crash inside the overall score's normal range. Check the judge tags before blaming the outputs.

**Feedback loops.** Explicit feedback (thumbs-down, bug reports) is sparse, self-selected, skewed to severe problems and rarely says why: a second signal. Implicit feedback (sent unedited, edit size, rejection) is what users do. Triage constantly, read transcripts weekly, record prompt version and model with every feedback event. Failures and rejections become case candidates (rejections never enter the pass rate); judge-person disagreements join the calibration set; a code fail a person passed sends you to the code check; split by version and slice; measure the fix again.

**A/B tests.** They measure real outcomes and control confounds but are slow, need traffic, test only deployed changes and explain little without transcripts; small changes on low traffic belong offline. Preregister hypothesis, unit of randomisation, primary metric (same judge, rubric and sample rate in both arms), slice, guardrails, smallest difference worth detecting, size per arm from a power analysis, and a stopping rule. **Randomise by account**, cluster on the account, compare the arms as **two samples** (they share no cases, so never pair). The design effect is 1 + (m - 1) × the intra-account correlation; it grows with outputs per account, so only more accounts narrow the interval. Never stop on the first significant-looking day.

| Task type | Primary live metric | Not a quality measure |
|---|---|---|
| Extraction | Each field checked against the source, reported per field; corrections per field | Schema-valid rate (structured outputs hold the schema in most cases, with refusal, `max_tokens` and enum-casing exceptions) |
| Generation | Calibrated reference-free judge; unedited share, edit size, reject rate | Exact match on live traffic |
| Agentic | Final state checked in code; judge on transcripts; hand-offs, turns, tool calls and cost per completed task | pass^k (live gives one attempt) |
| Retrieval-grounded | Judge checks cited text supports each claim; not-found and empty-search rates | Valid-citation count; recall (needs labels) |

Structured outputs guarantee a shape, not a value, so validate extracted values in application code before they reach any downstream system. And layer the measures: offline suites with incident regressions, adversarial cases, the live sample and feedback each catch what the others miss.

> **The exam trap:** calling quality fine because the offline suite passes while customers reject more outputs. Grade a live sample and read the failures. Also wrong: an A/B winner on thumbs-down rate, per-request randomisation with an independent-request interval, stopping early, a paired test across arms, the schema-valid rate as extraction quality, one overall score for a one-slice change, expected-answer metrics on live traffic, valid citations as support.

## Remember

- Tiers: smoke per pull request, full suite in batch, held-out split at ship time, regression set every run.
- A lead is not a result until a paired, clustered interval clears criteria written first. Same grader, or no comparison.
- Retrieval, groundedness and accuracy are three numbers. A valid quote or citation is not support.
- One factor per comparison. Grade the outcome, then assert the steps policy requires or forbids, never one exact order.
- Saturated: keep it as the regression gate, add production's input kinds, harder not trickier. Never tune on the deciding split.
- Kappa, not raw agreement. People's own kappa is the bar. People disagree: define the criterion first.
- Position bias: both orders, then re-measure. A bigger judge is not a control. Pin the judge and version every grade.
- Live: no expected answers, weight slices, cluster on the account, alert per slice, feedback second.
- A/B: randomise by account, two samples, size first, stop at the plan.

## Practice

Worked question: [Q5, the answer nobody agreed on](../practice/episode-questions.md#q5--domain-5-the-answer-nobody-agreed-on).
