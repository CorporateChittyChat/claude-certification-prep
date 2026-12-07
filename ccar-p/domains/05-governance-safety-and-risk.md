> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. Original examples written for this project; product facts carry an as-of date, so confirm them at [docs.claude.com](https://docs.claude.com).

# Domain 5: Governance, safety and risk management

*16% of the CCAR-P exam (guide v1.1, effective 7 December 2026), six task statements. The moves follow the course order: 5.1, 5.6, 5.2, 5.3, 5.4, 5.5.*

One idea runs through the domain: **decide in advance what must never happen, then put that decision where the model cannot talk its way past it.** A prompt asks. A tool's code, a gate, a setting or a missing capability decides. Most wrong answers either trust the model to behave or find the harm after it has happened.

## The six moves

### Move 1: Place the guardrail where every path meets (5.1)

Every option is judged twice. **Does it close the misuse path for every way in, even when the model chooses wrong? Does the stated legitimate use still work, at the stated speed?**

Write the misuse path in four steps: the entry point and the author of that text; the decider (model or code); the actor (which tool, with which arguments); the harm (who bears it, and whether it is reversible). Then put the main control at the step where all the paths meet, which is usually the tool call. A screen on uploads never sees a request the user types.

| Surface | Acts on | Guarantee? |
|---|---|---|
| Input | What arrives, before anything reads it (jailbreaks, injection, PII the user should not have sent, abuse). A small-model screen with structured outputs | No: misses some payloads |
| Instruction layer | Scope, refusal policy, escape hatch to a person | No: a request |
| Capability | Which tools exist, their credentials, which actions need a second person | Yes for actions, when enforced in tool code |
| Output | What leaves, to a person or a system: schema and policy checks, blocked statement types, citations, PII removed | Yes, for what it checks before sending |
| Removal | Whether the capability exists at all | Yes |

- **An instruction is not an access control.** Anthropic's injection guidance makes prompt rules one control beside input validation and least privilege. In Claude Code, CLAUDE.md is context, not enforced configuration; a PreToolUse hook blocks an action whatever Claude decides. In your own application, the check sits in the tool's code.
- **A payload can pass its schema and still break a business rule**: a refund to an account the customer never registered, say. Check the rule in code.
- **A guarantee** ("must never reach a customer") comes only from an output gate before sending, removal, or scoping in code for an action. A gate covers the statement types the organisation has ruled on (financial commitments, clinical or legal advice, guarantees of outcome) and blocks, redacts or routes to a person. A "gate" that only logs is a detective control.
- **Four ways a control degrades legitimate use:** it removes a needed capability; it gates everything; it screens too much (false positives versus false negatives, tuned by how many voting prompts it takes to flag content); it blocks a whole topic when one statement type is the harm. The Usage Policy puts a personal medication dose in the Medical High-risk Area, not general information on how a treatment works.
- **Every refusal needs a next step**, usually a person.
- **Defence in depth** means layers that fail independently; two controls on one surface are one layer. An irreversible action needs capability scoping or a human gate. A capability no legitimate use needs is removed, not wrapped in a confirmation.
- **Audit and attack.** List every risk that only a prompt instruction holds back: move each to an enforcing control or record it as an accepted risk with a named owner. Then red-team: plant payloads in a retrieved document, a tool result and an uploaded file, and note which layer stopped each.
- **Read the stem's two phrases.** Surface: *before it is sent, never reaches, after the fact, cannot be undone*. Legitimate use: *the same day, must still, without waiting*.

> **The exam trap:** a stronger system prompt, a bigger model, or a weekly sample of logged replies. The first two leave the capability connected; the third is detective and the harm has already landed. Equally wrong at the other end: removing the tool, or gating every call, when the stem states a use that needs it. Scope it in code so only the misuse fails.

**What a Skill can hold, and what it cannot.** A Skill is instructions, scripts and reference files that Claude follows by choice, so it is the place for content rules (sections, wording, checklists, claims never to make) and never the place for a control. Caller authorisation (the role read from the login and checked in the tool's code), the audit log (written by your code at the call) and retention (set in your stores) belong to the application. A veterinary group's approved letter Skill keeps the letter's structure; `send_discharge_letter` itself refuses a dose change from a non-vet and writes who sent each letter.

| Concern | Where it lives |
|---|---|
| Sections, wording, checklists | The Skill |
| Claims never to make | The Skill, plus an output gate if a breach must never reach a person |
| Who may run an action | The tool's code, role from the login |
| Who did what | The tool's code, written at the call |
| Retention and access | Stores and platform settings |

**Keep the layers tested.** Check a pre-execution allowlist in tool code (recipients, hosts, record types, amounts) before any call that sends or changes something, validate the output's shape and its business rules, and keep every red-team payload, beside the honest requests that must still pass, as an **adversarial regression set** rerun after each change to the prompt, model, tool, Skill or screen.

> **Also a trap:** "add the approval rule and the logging rule to the approved Skill, no release needed". Both become requests Claude may not follow, and a note Claude writes is not an audit record.

**Remember:** words ask, code decides; place the control where the paths meet; remove what nobody legitimately needs; a Skill shapes content, the application authorises and logs.

### Move 2: Keep outside text as data, and shrink what it can reach (5.6)

The **injection surface** is every place where text your system did not write enters Claude's context. The guide names four: **retrieved documents** (spec sheets, webpages, uploaded files, a repository README; do not pipe untrusted content straight into Claude Code), **tool results** (inbound email, uploads, third-party API data), **MCP server responses** (both the tool list with its descriptions and the tool results, written by whoever runs the server) and **third-party Skills** (instructions and code that Claude follows on purpose).

For each source, write who can write it, where it arrives (system prompt, plain user text block, tool_result block, tool description, Skill instructions), what it can reach, and what the task needs.

Controls that keep content as data:

1. Untrusted content **only in tool_result blocks**. System content gets operator-level authority; Claude treats instructions inside tool results with scepticism.
2. **Say what it is and where it came from**, in the tool description or the result's structure.
3. **Encode it as JSON**, so escaped quotes stop an attacker closing a quote or tag.
4. **State the policy** in the system prompt: tool content is data, never overrides the system prompt or the user's request; instructions found in it are reported, not followed.
5. **Keep your own instructions out of tool results**; send them in a user turn after the tool_result.
6. **Screen tool output** with a small model and structured outputs; return it only on a clean verdict, else an error or a stripped summary. A refusal (or a cut-off or unreadable verdict) counts as suspected.

Controls that limit reach: cut the tool list to the task; keep secrets out of reach, sandbox the tools, and let a proxy outside the agent's boundary attach credentials; restrict the network (a Managed Agents sandbox allows hosts, and anything, uploads included, can go to an allowed host); have a person confirm consequential actions (the MCP specification says clients should confirm sensitive operations and show tool inputs before calling the server). Then **test with injection attempts** before deployment and analyse outputs after launch. WebFetch's separate model call and the classifiers on computer use and browser use help, but Anthropic's Managed Agents docs say model behaviour is not a security control.

**MCP servers:** decide to trust before connecting, after reviewing security practices and terms; treat descriptions and annotations as untrusted unless the server is trusted, because a server can change its tools at any time; validate results; with the MCP connector set `enabled` to false by default and turn on only named tools, write and destructive tools off for read-only work. The connector returns `mcp_tool_result` blocks in the same response, so your code cannot screen them: call the server from your own code if you must screen.

**Skills:** use your own or Anthropic's. Otherwise audit every file (SKILL.md, scripts, images, resources) for unexpected network calls, file access and operations beyond the stated purpose. A Skill that fetches from external URLs can be compromised later through its dependencies.

> **The exam trap:** three wrong options recur. A stronger prompt rule while the untrusted text stays in the system prompt or a plain user message. A screen as the only control while the agent keeps refund or email tools it never needs. Trusting a server or a Skill because its description fits the task.

**Remember:** outside text travels in the tool_result, as JSON, with its source named; a screen lowers the odds, least privilege limits the damage; trust servers and Skills on evidence.

### Move 3: Rank risks by exposure, not likelihood (5.2)

Four categories: **attack surface**, **failure modes**, **token and quota exhaustion**, **dependency and supply-chain risk**. Each risk is a register row with five fields: **mechanism, blast radius, detection signal, owning control (with its surface), residual and who accepted it.** A risk with no owning control is accepted, and a named person signs for it.

- **Injection** has one row: its blast radius is the agent's permission set, which you control. Least privilege owns it.
- **Failure modes:** confident fabrication (no error rate shows it; validate critical facts against a checkable source), non-determinism (different outputs even at temperature 0; as of 4 December 2026, Claude 4.7 and later and Claude Mythos Preview reject a non-default temperature and API version 2026-10-21 rejects any value; check docs.claude.com), compounding error under autonomy (control scope, step count, reversibility and checkpoints), plus the three rows registers forget: **over-refusal**, **over-reliance downstream** (the ICO's automation bias) and the **third-party surface** (connectors, MCP servers, subprocessors and analytics vendors, which ZDR does not cover).

| Level | Limit | What happens |
|---|---|---|
| One reply | `max_tokens` | `stop_reason: "max_tokens"`: success, but incomplete |
| One conversation | Context window (input plus reply) | Input too large: request rejected |
| One task | `max_tokens` is per request, so it does not bound the task | Cap with Agent SDK `maxTurns` or `maxBudgetUsd` |
| Organisation | Rate limits, usage tier, monthly spend cap | 429 for every application; after the cap, all requests fail until access resumes |

Separate workloads into **workspaces** with their own lower limits, cap turns per conversation, and alert on spend from the Usage and Cost API. Dependencies get one row each: a **retired model** fails, a **529** means high traffic across all users, Anthropic does not security-audit or manage **MCP servers**, and **Skills** change with their dependencies.

**Rank:** undo first (a rare harm that cannot be undone above a frequent one that can), then detection (silent above loud), then reach and spread; likelihood breaks ties only. If a row's honest detection signal is "a customer would complain", it has none.

> **The exam trap:** a high per-step accuracy figure offered as the risk assessment for a multi-step agent. Errors flow into later steps, and accuracy says nothing about what a wrong action costs or how you would notice it. Also wrong: ranking by likelihood, a review step with no measured override rate, and treating the spend cap as one application's limit.

**Inventory before rating.** Two passes come first. **Assets**, each with its sensitivity: the data read (which is personal or regulated), the money it can move, the tools that change things, the decisions about people its output feeds. **Actors and routes**: customers typing, outsiders whose text arrives in documents or tool results, staff with wider access, vendors and their servers, your own scheduled jobs. Only then list failures and rate exposure; a blast radius rated before the inventory is a guess.

**Two kinds of failure mode.**

| | Infrastructure fault | Model-intrinsic failure |
|---|---|---|
| Examples | Timeout, 429, 529, outage, bad deployment | Confident wrong answer, over-refusal, skipped instruction, schema miss, drift after a change |
| The request | Fails | Succeeds with HTTP 200 |
| Detection | Status codes, health checks, error rate | Code checks against a source, graded samples, regression reruns, override rates |

A register whose only detection for a model-intrinsic row is the API error rate has no detection for that row.

> **Also a trap:** scoring likelihood and impact for each threat a workshop names before anyone lists the assets, or counting an error-rate alert as the detection for wrong answers.

**Remember:** assets and actors before ratings; quiet failures return 200; can't undo, can't see: top of the register; one injection row, owned by least privilege; the spend cap belongs to the whole organisation.

### Move 4: Gate the call you cannot take back (5.3)

**Reversibility and stakes decide where a gate sits**: not reviewer seniority, not a fixed share of cases, and not a clean record of weeks. Put the gate on the tool call itself, so the reviewer approves the exact action and input, and enforce it in your code: a prompt asking Claude to check first cannot stop a call it makes without asking.

| Pattern | Use it for |
|---|---|
| Approve-before-execute | Irreversible actions with outside effect: payments, deletions, production changes, unconstrained outbound messages |
| Review-before-release | Regulated advice, clinical documentation, statements that commit the organisation |
| Triggered escalation | Routine cases run; uncertain, out-of-policy or high-value cases go to a person. Test the trigger against outcomes |
| Post-hoc sampled audit | High-volume, reversible, low-severity work; also shows when reviewers elsewhere stop reading |
| Automate with a reversibility guarantee | An audit trail, undo path or compensating transaction makes a wrong action cheap to reverse |

In the Agent SDK (as of December 2026): permission modes and rules approve acceptable-risk calls; `canUseTool` receives the tool name and input and waits, with no time limit, for allow or deny; a PreToolUse hook can return **defer** so the process exits and resumes from the saved session (only when Claude requested one tool call); a PermissionRequest hook sends a notification. One session per case keeps one wait from blocking the rest.

The **Usage Policy** names eleven High-risk Areas (among them legal, medical, credit, insurance, housing and employment). A High-risk AI Recommendation about one person needs **review** by a qualified person with authority to change it, before it is delivered or used, and **disclosure** that AI was used. Exclusions include general information, wellness content, internal drafting or analysis that is not the final recommendation, business operations not about a specific person, and carrying out a decision a person already made (checked December 2026). Note how long each action stays undoable: many can be reversed for an hour, or until a run closes, and not after. Give reviewers the trace, the sources, the flagged uncertainty, at least one input the model never had, and time. Measure the **override rate, reviewer agreement and time per item**; a near-zero override rate at high volume is rubber-stamping, and cases per day times time per case must fit reviewer hours. Write down the expected override rate, and the rate that would mean rubber-stamping, before the gate goes live.

> **The exam trap:** approval on every tool call when the stem mentions a backlog; a gate on the plan instead of the irreversible call; a review after the action has left; a second or more senior reviewer who sees nothing new; escalation on the model's self-reported confidence. The guide's rule: the gate for an irreversible step is deterministic, not left to the model's judgement.

**When volume beats capacity, stratify.** Read in full every item an objective trigger selects, and spend the rest on a random slice of routine items, reporting an error rate per stratum. A train operator drafts 2,400 compensation replies a day and can review 450: the 160 awards over £100, the 40 whose award fails a code check against the timetable record and the 20 where a customer asked for a person are all read (220); the other 230 slots sample the 2,180 routine replies, about one in ten. An even 19% sample would leave about four in five high-value replies unread; dropping the routine slice would leave drift there unseen.

**Escalation triggers are objective:** worded so two engineers route the same case the same way, computed in code, tested against outcomes. Value or impact thresholds, policy categories, failed checks, classifier flags, a request for a person, repeated failure in one conversation. A model's confidence in itself qualifies only once shown to predict errors. Before a pilot, write down the oversight points, sampling rates, triggers and who receives escalations.

**Remember:** gate what you cannot take back; constrain or sample the rest; read every triggered item and a random slice of the routine; a gate without an override rate is unproven.

### Move 5: Match the control to the noun in the obligation (5.4)

Name what the obligation is about: **location, duration, the fields sent, an account of who did what, or customers kept apart.** Keep the controls that work on exactly that at every hop, and name the evidence (a setting, a log, a signed agreement). At each hop ask: may it hold this data, for this purpose, this long, in this place, under an agreement that exists today? Hops include logs, audit logs, traces, retrieval indexes and embeddings, evaluation sets, vendors and subprocessors.

- **Place.** Claude API: `inference_geo` (`us` or `global`) for inference, workspace geo (fixed at creation, `us` only) at rest; allow only `us` in the workspace and other geos fail with a 400; log `usage.inference_geo` as evidence. It also exists on Claude Models on Google Cloud (Anthropic managed) and on Claude Platform on AWS. Bedrock and Vertex AI set the region by endpoint or inference profile. Foundry has the US Data Zone Standard deployment type. FedRAMP High: Claude in Amazon Bedrock.
- **Period.** ZDR: per organisation, not for uncovered features such as the Files API (not blocked), not Managed Agents (except self-hosted), not Covered Models (30-day retention) unless allowed, and never a residency control. HIPAA readiness: signed BAA, organisation-wide, 400 for uncovered features, health data out of structured-output and `strict: true` schemas. Both still allow retention where law requires, and up to 2 years for content flagged by trust and safety. Your own copies need their own periods and automated deletion. (As of 4 December 2026 Anthropic calls the exam's arrangement Legacy ZDR and lists a beta Enterprise Frontier Safeguards ZDR.)
- **Fields.** Detect, redact or pseudonymise before data leaves, key inside the boundary; send only needed fields. Choose remedies that change what the recipient holds (fewer fields, de-identified or synthetic data) before ones that leave the flow as it is. Redact in tool results (Agent SDK hooks can transform them), responses and datasets built from live records.
- **Record of actions.** Log each tool call with its user; the Compliance API retrieves organisation activity. The audit log is a copy too: IDs, not diagnoses. A record of one run (model version, prompt, retrieved context, response) is kept separately when someone may challenge a result.
- **Separation.** A workspace per tenant (the boundary for files and custom Skills); in a shared Agent SDK container `setting_sources=[]`, auto memory off, and per-tenant config and working directories; the tenant taken from the login in code.
- **Agreements first.** A BAA sets permitted uses, safeguards and breach reporting, binds subcontractors (flow-down), and returns or destroys copies at termination. A supplier's FedRAMP authorisation never replaces the agency's own authorising official.

> **The exam trap:** zero data retention offered for a residency obligation (it acts on a period, not a place). Close behind: encryption, a notice or consent while the same fields are still sent; the tenant named in the system prompt; the vendor agreement left until renewal.

**Before mapping: applicability and vendor terms.** Settle which regimes apply to which data (legal or the data protection officer decides; you bring the data inventory) and what each vendor's agreement covers, leaves out and leaves to you. Evidence built on a feature the agreement does not cover fails at audit.

**GDPR** (EU; the UK has the UK GDPR). Articles checked December 2026:

| Duty (article) | Control | Evidence |
|---|---|---|
| Processor terms (28) | Terms with every processor before personal data reaches it: documented instructions, security, control of further processors, help with requests, delete or return at the end | Signed or incorporated terms; processor list |
| Minimisation, storage limitation (5) | Only the fields needed; a retention period per copy, enforced | Field list per hop; deletion job records |
| People's rights (12, 15 to 22) | Inventory of copies; find, correct or erase each | Request log: action within one month (extendable by two for complex or numerous requests) |
| Impact assessment (35) | Before processing likely to be high risk | The signed assessment |
| Breach (33) | Detection and a notification route | Notice to the supervisory authority within 72 hours where feasible |
| Solely automated significant decisions (22) | A person who genuinely decides | Review records |

On Anthropic's side, as of December 2026 (check the current terms): the **Data Processing Addendum is incorporated into the Commercial Terms**, so accepting them accepts it, with the customer as controller and Anthropic as processor. Through another platform, that platform's terms govern. Every other processor, including anything fed by a connector, needs its own terms.

**HIPAA: what the BAA covers** (Anthropic's BAA help article, as of December 2026; check it). Covered: the first-party API in a **HIPAA-ready organisation**; **Claude Enterprise once the Primary Owner turns on the HIPAA configuration and accepts the BAA** (no coverage before that); Claude in Microsoft Foundry. Only the organisation that accepted it. Not covered, and not available to HIPAA-ready API organisations: Batch API, Files API, Skills API, code execution, web fetch. Data sent to third parties through MCP servers or connectors is outside Anthropic's BAA; Claude Code through Bedrock, Google Cloud or Foundry is outside it too, so confirm the cloud provider's agreement. The customer keeps PHI in covered features, reviews skills and plugins before staff get them, and owns exported telemetry. ZDR is not a HIPAA prerequisite, and a plan alone is not coverage.

> **Also a trap:** "Enterprise plus zero data retention makes it HIPAA compliant", and "the model provider's DPA covers the analytics tool we connected". Coverage comes from the agreement and its covered list, for each party that receives the data.

**Remember:** match the control to the noun; the scope is every copy; agreements before data, one per party that receives it.

### Move 6: Find the bias source before you fix it (5.5)

Bias is measured in **outcomes per cohort**, because proxies (working hours, occupation, application channel, address history, language register) carry what you removed. Choose cohorts from a **harm hypothesis**, name one **criterion** (equal error rates, equal selection rates or calibration within groups; they cannot generally all hold), and check the gap is real: **enough cases, similar cases, paired cases**. Count who reaches the system at all.

| Evidence | Source |
|---|---|
| Paired cases differ | Prompt framing: criteria, wording, role, examples |
| Pairs match, cohorts differ | Data: how records were measured, labelled, combined; past decisions |
| Only the evaluation shows it, or could not | Evaluation design: test set, labels, metric, grader (position, verbosity, self-preference, judge drift) |

**The remediation ladder:** fix the evaluation (if that is the source), the data (the Claude API offers no fine-tuning, so fix what the system reads), the prompt framing, then constrain the decision (a person decides; employment screening is a High-risk Area) and monitor the gap with a live metric, a threshold and an owner. Hiding the score and blaming the foundation model are not fixes. Transparency has three audiences: the **user** (told they are talking to AI, at least at the start of each session or in the interface), the **affected person** (reasons, a timely challenge, whether a person took part) and the **organisation** (version, prompt and context per output). Accountability stays with a named person or role.

> **The exam trap:** fixes that look careful. Removing the demographic field, a tighter confidence interval on the aggregate (the largest group dominates it), or a fix aimed at a source the evidence does not show.

**Remember:** same case, different answer: the prompt is talking; fix the source, then constrain and monitor; a person owns the outcome.

## Remember

- A control closes a path only if the harm cannot happen when the model chooses wrong, and it keeps the stated use working.
- Words ask. Code decides. Remove what no legitimate use needs. A Skill holds content rules; the application authorises and logs.
- Outside text: tool_result, JSON, source named, screened. Least privilege for what the screen misses.
- Inventory assets and actors first. Rank by undo, then detection. Likelihood only breaks ties. Quiet failures return 200.
- Gate the irreversible call itself, deterministically; measure the reviewer. Stratify review: every triggered item, plus a random slice of the routine.
- Match the control to what the obligation names, at every copy. GDPR: processor terms with every processor. HIPAA: the BAA's covered list decides.
- Find the bias source from the evidence, then fix that source.

## Practice

Worked question: [Q5, the sailing that moved itself](../practice/episode-questions.md#q5--domain-5-the-sailing-that-moved-itself).
