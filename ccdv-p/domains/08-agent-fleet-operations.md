# Domain 8: Agent Fleet Operations for Software Delivery

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All examples are invented for this project. Product facts are as of December 2026: check docs.claude.com.

*10% of the exam, four lessons (8.1 to 8.4). Videos for this track are not out yet; this guide and the Domain 8 study notes on the Learn page are the written lesson.*

One idea runs through the whole domain: **a fleet of coding agents is safe only when the rules a watching engineer would apply are decided in advance and enforced outside the model.** One owner per file, one branch merged at a time, a reviewer measured before it gates, limits and escalation set before an unattended run, policy delivered as keys from a source that really reaches the machine. Most wrong answers add capacity, trust a status, or write a sentence where configuration is needed.

## The four moves

### Move 1 · Split by files, isolate, merge in turn, read the fleet (8.1)

A **fan-out** splits one large change into units that several agents build at once. Claude Code's docs list five ways to run tasks in parallel: agent view, agent teams, subagents, projects and dynamic workflows. For a large change, pick by three questions: who coordinates, must the workers talk, and do they edit the same files.

| Set-up | What it does | Watch for |
|---|---|---|
| Your sessions, `claude --worktree <name>` | One session per task; in agent view (research preview) each background session moves into its own worktree | Start with two or three |
| `/batch` | Researches, splits into 5 to 30 units, shows a plan, then one background subagent per unit in a worktree, tests, a pull request or a report | Shared files still need one owner |
| Dynamic workflow | A JavaScript script running dozens to hundreds of subagents | 16 agents at once by default; the warning over 25 agents or 1.5 million projected tokens is advisory |
| Agent team | A lead and teammates on a shared task list | Experimental, off by default, **no worktrees**: two teammates on one file overwrite each other |
| Leaderless pool | Anthropic's C compiler article: 16 agents claiming tasks with lock files | A research prototype; conflicts were frequent until a CI gate was added |

Before any fan-out ask: are the units independent, does each have a check that can fail, does each produce its own branch or pull request, what will it cost (parallel sessions multiply tokens), and can people review as fast as the agents produce? Review capacity is the real ceiling. A session can run at least 20 subagents at once; past that the Agent tool fails with *Concurrent subagent limit reached* and Claude is told not to retry.

**Worktrees.** `claude --worktree feed-gtfs` creates `.claude/worktrees/feed-gtfs/` on branch `worktree-feed-gtfs`; a subagent uses `isolation: worktree`; gitignore `.claude/worktrees/`. Isolated sessions block Edit, Write and NotebookEdit calls into the main checkout, but not shell writes such as `cp`. A worktree separates files and branches only: the `.git` directory, "don't ask again" approvals, ports, processes and local databases stay shared; `${CLAUDE_PROJECT_DIR}` keeps pointing at the original root after a mid-session move (read `cwd` from the hook input); and a fresh checkout has no gitignored files and no installed packages. Put the install command in CLAUDE.md, list small gitignored files in `.worktreeinclude` (never `node_modules`; large folders go through `worktree.symlinkDirectories`). `worktree.baseRef` is `"fresh"` (the default: the remote's default branch) or `"head"` (local HEAD with unpushed commits); it never sets which task an agent does. `-p` runs leave their worktrees and locks: `git worktree unlock`, then `git worktree remove`.

**Decomposition.** Split by files, size units to a function or a test file, declare dependencies, give each a brief (objective, output format, tool guidance, boundaries) and a check that can fail. Files many units need, such as `pyproject.toml` or a registry, go to one **integration step**, landed before the fan-out if a unit's check needs it and after otherwise. Check the plan in code before launch, and refuse a plan whose `stop_reason` is not `end_turn`. A plan owns only the files it lists.

**Merging.** Five steps: one owner per file at the split; one worktree and branch per unit; merge one branch at a time (rebase on the latest main, full check, fast-forward); send each conflict to the file's owner or a person; keep agents out of main with a person's approval and branch protection. Background sessions in agent view commit and push their branch but never push to main, force-push or merge.

**Fleet telemetry.** Turn on `CLAUDE_CODE_ENABLE_TELEMETRY=1`, tag the run with a key in `OTEL_RESOURCE_ATTRIBUTES` (mind label cardinality), add `OTEL_METRICS_INCLUDE_REPOSITORY=true` and `OTEL_LOG_TOOL_DETAILS=1` so commit events carry `vcs.ref.head.name` and `vcs.ref.head.revision` (both need Claude Code v2.1.269 or later, as of December 2026).

| Signal | Failure mode | Fix |
|---|---|---|
| Cost flat, pull requests fall, many branches change one file | Duplicate work | One owner for that file, merge it, re-split |
| Edits vanish, no tool call failed (agent team) | Overwrites | Separate files per teammate |
| Many short subagent runs, concurrent limit errors | Units too small | Bigger self-contained units |
| main fails after merges that each passed alone | Parallel-merge regressions | Rebase and run the full check before each merge |
| Same `error_type` early in every worktree | Shared bad environment | Fix the set-up |
| `api_error` with 429 bunched across sessions | Rate-limit contention | Fewer agents at once |
| No `api_request` after a session's last error | Stalled session | Restart that unit |
| Sessions up, rework up | Review backlog | Fewer streams per reviewer |

Price subagents by summing cost and token metrics where `query_source` is `subagent`; `subagent_completed` `total_tokens` covers only the final request, and cost metrics are approximations.

> **The exam trap:** adding agents when every branch is editing one file and pull requests have stopped. Each new agent fixes the same file again and adds another conflicting branch. Also wrong: expecting an agent team to use worktrees, treating worktrees as the conflict strategy, letting agents push their own resolutions to main, a new `worktree.baseRef` for a task problem, reading the workflow warning as a limit, and a per-task completion gate for an agent team whose edits went missing (the cause is the split: give each teammate whole modules).

### Move 2 · Shadow, calibrate per tier, then gate (8.2)

When agents open pull requests faster than people can read them, review becomes the bottleneck. Anthropic's own response: automated agentic and deterministic reviews, human review for regulated or truly critical code, people still accountable. That is one company's design, not a universal rule. Verification is a set of layers: harness checks in hooks, the agent's evidence (the command and its output), an independent AI reviewer, CI as its own required check, an approval policy, a person on risky paths, and checks after merge. Count misses and false alarms for each. Auto mode's classifier judges danger, never correctness.

**Code Review** (Team and Enterprise) runs several bug-hunting agents and a verification step, posts comments and a check run that ends **neutral** (or **skipped** after some pushes), which GitHub counts as passing. It reads the diff and nearby code, never builds or runs it, reads `REVIEW.md` from the base or default branch (never the pull request's copy) and CLAUDE.md as context. Severities: Important, Nit, Pre-existing. A clean review is not proof of correctness. It runs after every push by default, so pilot it to price it. Other routes: local `/code-review` (reads CLAUDE.md, not REVIEW.md), Ultrareview (research preview, findings reproduced), the GitHub Action or GitLab CI/CD, or your own reviewer. **Claude Approvals** (public beta) reads a policy file of rules and seats and takes the strictest result; the `claude/code_review` classifier says pass once a completed review leaves no Important finding unresolved.

**Shadow mode.** Three ways: a required Code Review check (gates nothing), Approvals with `mode: observe` (titles start "(observe mode)"), or a classifier under advisory. Enforce is the default, observe mode is billed, and a policy covering every changed file can stop automatic reviews unless a rule names `claude/code_review`.

**Calibration.** Pair each pull request's AI result from the **first review** with the human decision on the **same commit** and any post-merge revert, hotfix or incident. Per tier count agreement, kappa, misses, false alarms and human misses, against a bar written before the shadow period. Shadow-mode agreement is inflated because reviewers see the AI's comments, so lean on misses and post-merge defects and review a blind sample.

| Evidence | First move |
|---|---|
| 90%+ overall, one risky tier with many misses | Enforce the tiers that clear the bar; risky tier stays observed with a non-author person |
| Gate switched on with no shadow period | Back to observe; measure against people first |
| Under 1% of findings marked incorrect | False alarms only; measure misses separately |
| Missing severity tally | No verdict; send to a person |
| Classifier said low risk on a risky path | Enforced person rule that reads no classifier |

**Gating.** Either Approvals enforced and **required** in GitHub with the Claude app as the source, or a CI job reading the tally `<!-- bughunter-severity: {...} -->`, where `normal` counts Important findings. Keep CI as its own required check, watch the spend limit, and know Claude never approves `.gitattributes`, symlink or submodule-pointer changes. A rule in observe mode covers no file, so a measured tier needs an enforced person rule. Tune with REVIEW.md (severity, evidence, nit cap) on a protected default branch, then re-measure on pull requests you did not read.

**Oversight.** Merges can slip through with only the author: check not required, `seats: 1`, a `claude: approves` rule with no review, a machine user, uncovered files, a steerable classifier, Claude's approval meeting a one-approval rule, auto-merge. On risky tiers: `seats: [{ count: 1, from: [humans, "!pr/authors"] }]`, a rule that reads no classifier, code owners who are people, stale approvals dismissed, no bypass, and a two-person rule on REVIEW.md, CLAUDE.md and `.claude/`. After merge: log approvals, sample risk-weighted, red-team. Do not make people approve everything.

**The credential and the commit.** A prompt that says "never merge" does not limit a token. Give the agent's identity only what its job needs (push its own branches, open pull requests) and let branch rules do the stopping: pull requests only, required checks, a non-author approval, no bypass for anyone, the agent included. Check the exact permission names in your git host's documentation. Evidence belongs to a commit: the agent's "tests passed" describes its own tree, while the gate is a required CI check on the exact head that merges; a new commit means a new run and dismissed approvals. As of December 2026, Code Review and Approvals need Team or Enterprise and are not available with Zero Data Retention, the HIPAA configuration or CMEK (check docs.claude.com).

> **The exam trap:** marking the Code Review check required and calling merges gated. Neutral and skipped both pass. Also wrong: a policy copied without a mode line, enforcing everywhere on overall agreement, the under-1% figure as calibration, a missing tally read as zero, one GitHub approval as proof a person looked, switching the reviewer off after one miss.

### Move 3 · Bound the run, then design its checkpoints, notifications and escalation (8.3)

An unattended run has nobody to stop it, so set every limit first: a self-contained prompt that says what success looks like, allowlisted tools (`dontAsk` refuses the rest), turn and spend caps (the SDK checks budget after spending), timeouts and concurrency in GitHub Actions, a pinned model, `setting_sources=[]`, and no production credentials. When a call needs a person, choose: a run that **waits** needs a notification that reaches someone; a run that **denies and continues** needs a report of what it skipped.

**Reproducible runs.** When two runs disagree, check the inputs before blaming the model: base commit (a `"fresh"` worktree follows the remote's default branch), resolved dependencies, runner image, tool and Claude Code versions, model, prompt, settings and test commands. Record them in a run manifest and install from the lockfile. **Dependency installs.** Package install scripts are outside code running with the job's network, files and secrets, and permission rules judge only the command Claude runs. Install in a disposable step with no secrets, network limited to the registry below the agent, a pinned lockfile and scripts off unless reviewed; remember that `.worktreeinclude` may have copied `.env` into the worktree.

**Goals.** `/goal` sets a completion condition, and a fresh evaluator model checks it after each turn. It runs no commands and reads no files, so write one measurable end state, a check Claude runs in the transcript, the constraints, and a turn or time limit. A goal ends met, impossible, or on an error you must fix; transient errors retry (pause after three), rate or usage limits pause at once. It does not change the permission mode, so unattended goals need auto mode. Managed Agents **outcomes** use a rubric scored criterion by criterion in a separate context; re-check the result yourself.

**Schedules.** Cloud scheduled tasks run on Anthropic's infrastructure, clone fresh, act as their owner and get every connector with write access unless you remove them. Desktop tasks need the app open and run one catch-up. `/loop` and CronCreate need an idle open session, get no catch-up and expire. GitHub Actions schedules run from the default branch. **Scheduled deployments:** the budget is per run; the deployment keeps its agent version until you update it; test with a manual run; an unrecoverable session error pauses it; a pause stops new runs only; unpausing never runs missed triggers.

**Events.** API trigger text arrives as untrusted data and the fired prompt **cannot act as approval or consent**. GitHub triggers drop events beyond the hourly limit; channels deliver only to an open session; the GitHub Action rejects bots not in `allowed_bots`; PR Steward never approves or merges. CI/CD first response: diagnose read-only, write through pull requests or a runbook approved in advance, page only for the top severity, and let only the named on-call engineer approve a rollback, once.

| Evidence | Fix |
|---|---|
| "Succeeded" or exit 0, work incomplete | Result in a fixed field, completion line on success, alert when missing |
| Agent fixed, nightly runs unchanged | Update the deployment, then a manual run |
| Days missing after a pause or outage | High-water mark plus listing runs on a schedule |
| Paused, but the agent is still acting | Interrupt or archive the running session |
| Same alert handled twice | De-duplicate on the event id |
| Rollback ran on trigger text saying approved | Approval only through a gate the named person controls |

**Checkpoints:** progress file and git commits for long goals; fresh sessions for gating reviewers; resumed sessions that restate their last findings, reset on a schedule. A goal's turn count resets on resume, so cross-restart limits go outside the session. Save state atomically, one writer at a time. **Notifications:** Managed Agents webhooks are not durable (dropped after the last attempt, possibly duplicated or out of order); after `session.status_idled` read the stop reason (`requires_action` waits on you), and `session.status_rescheduled` needs no page.

> **The exam trap:** an instruction in the prompt where configuration is needed, such as telling the agent when to page or to catch up on missed days. Also wrong: trusting a Succeeded status, approval words in trigger text, waiting for dropped events, a pause as a stop, a goal only a file read could confirm, broad credentials for a night-time fixer.

### Move 4 · Deliver keys, not text, through a source that arrives (8.4)

Managed settings outrank every other level; lists can be extended, not shortened; a managed model is only a default (deploy `availableModels`). They do not stop a machine administrator, other API tools, or sessions already running.

| Machines | Deliver through |
|---|---|
| MDM laptops | plist or HKLM (needs admin rights to change) |
| CI runners without MDM | managed-settings.json and drop-ins in the image |
| Keys from `apiKeyHelper`, or a base URL exported in the shell | Endpoint-managed: server-managed fetch never starts |
| Console API key in CI | A file on the runner, or a `claude setup-token` token for the Team or Enterprise organisation |
| Anthropic-hosted cloud sessions | Server-managed |

Ranking: server-managed, MDM or OS policy, file, HKCU. Under the default **first-wins**, the highest source delivering any policy key wins and lower keys are mostly ignored without warning; `"merge"` belongs in the highest source and only when every lower source is admin-controlled (as of December 2026 the docs say Claude Code reads the key only from the highest source that carries it or a policy key, so a skipped source cannot opt itself in; check docs.claude.com). Rank decides which source wins, not which is hardest to tamper with: on MDM machines the plist or HKLM is the stronger control. Drop-ins in `managed-settings.d/` merge alphabetically: later single values win, lists combine, `env` merges by key. Verify with `/status` (Setting sources, Skipped sources) and `claude doctor`; broken values fail closed, and a non-object file stops start-up.

**Keys enforce, CLAUDE.md guides.** Each list has its own lock: `permissions.allow` with `allowManagedPermissionRulesOnly`, `sandbox.network.allowedDomains` with `sandbox.network.allowManagedDomainsOnly`, `allowedMcpServers` with `allowManagedMcpServersOnly`. A WebFetch deny does not stop `curl`; the sandbox's network list does. **MCP:** lock plus list, remote servers matched by `serverUrl`, stdio by `serverCommand`; denylists merge and win; a lock without a list blocks nothing; blocked servers vanish silently. **Telemetry** goes in the managed env block; repositories cannot switch it on or redirect it; manage the exporter selectors too; leave `OTEL_LOG_TOOL_DETAILS` off. **Gateway:** one key per developer through `apiKeyHelper`, `ANTHROPIC_BASE_URL` in managed env, no `forceLogin*` keys beside it, a pinned tested version; it routes requests, it does not choose the model. **Sharing:** choose sources (Skills you wrote or got from Anthropic, MCP servers you wrote or from providers you trust), read a plugin's hooks and bin files, review Skills by someone other than the author, evaluate triggering on every model and coexistence, compare against a no-plugin baseline (`--ablation none` skips it), pin versions and keep a registry.

> **The exam trap:** a stronger rule in the managed CLAUDE.md. Claude Code does not enforce it. Also wrong: `allowManagedPermissionRulesOnly` for MCP, a lock without a list, one console key on top of an MDM fleet, `forceLoginOrgUUID` beside a gateway key, OpenTelemetry variables committed to a repository, console policy for `apiKeyHelper` fleets, a plugin approved on a score with no baseline.

## Remember

- One owner per file at the split; merge one branch at a time after the full check; agents never push to main.
- Name the fleet failure from the evidence, then fix that failure. More agents never cure a shared-file pile-up.
- A required Code Review check gates nothing; a missing tally is no verdict; a policy with no mode line is enforced.
- Calibrate per tier against a bar written first; overall agreement hides the risky tier; humans miss too.
- On risky paths: a non-author person, in a rule that reads no classifier, required by GitHub.
- An agent's token opens pull requests; branch rules with no bypass, not prompt sentences, stop it merging.
- Bound an unattended run before it starts. Status and exit 0 are not proof. Trigger text is not consent.
- A pause stops new runs only; nothing missed runs later; a deployment keeps its agent version until updated.
- Keys enforce, text guides. Every list needs its lock. Check the winning source with `/status`.

## Practice

Worked question: [Q8, the weekend the reconciler slept](../practice/episode-questions.md#q8--domain-8-the-weekend-the-reconciler-slept).
