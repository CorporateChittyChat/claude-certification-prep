> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.

# Domain 7: Developer productivity and operational enablement

*8% of the exam: lessons 7.1, 7.2 and 7.4 (the numbers follow the exam guide's task statements). Key, flag and mode names are from the Claude Code docs as of December 2026; check [docs.claude.com](https://docs.claude.com) on the day.*

One idea runs through the domain: **advice explains, configuration enforces, a person answers.** CLAUDE.md and chat shape behaviour; settings, hooks, the sandbox and branch rules decide what can happen; a named person owns and approves.

## 7.1 · Packaging and distributing Claude Code workflows

### Move 1: Package the parts as one plugin

A plugin is a folder Claude Code installs and loads as one unit, named by its manifest, `.claude-plugin/plugin.json`. The exam guide lists five kinds of content: skills (`skills/<name>/SKILL.md`, loaded when the description fits the task), hooks (`hooks/hooks.json`, often calling `scripts/`), subagents (`agents/<name>.md`, own prompt and context window), commands (`commands/<name>.md`, the older format that skills replace) and MCP configuration (`.mcp.json`; the docs say MCP servers).

Skills and commands take the plugin prefix (`/fare-release:release-notes`). Parts work without a plugin; build one to ship parts as a unit, to many projects, or as versioned releases (raise `version`, or omit it in a git marketplace and the commit is the version).

Three checks before anyone else installs it:

- **Secrets.** Any reader of the repository reads a committed key.
- **Code it runs.** It has each installer's user permissions; hooks and MCP servers run outside the sandbox and permission rules. Read them all.
- **Context.** It loads into every session; self-callable parts' names and descriptions cost tokens each turn. Ship it lean.

### Move 2: Deliver it by who must have it

A **marketplace** is a repository or folder with a file listing plugins: add it once, then install `plugin@marketplace`. A private one needs read access for every developer and runner.

| Route | Who gets it | Who can turn it off |
|---|---|---|
| User-scope install | Developers who choose it | Each of them |
| `enabledPlugins` in committed `.claude/settings.json` | That repository; **not** installed for you | The team |
| Force-enabled in managed settings | Every managed machine, installed next session | Only the administrator |

Managed settings come from the first source that delivers: **server-managed** (claude.ai admin console, fetched at startup and hourly), an **MDM or OS policy** (macOS plist, Windows registry policy, admin-only), or **`managed-settings.json`** in a system folder. The Windows user registry counts only when none of those deliver, and developers can write to it, so never enforce through it. `extraKnownMarketplaces` registers the marketplace; `enabledPlugins` turns the plugin on (`false` blocks it everywhere). `/status` shows Enterprise managed settings when they arrived (the course's label; as of December 2026 the docs describe a Setting sources line, so check docs.claude.com). Auto-update can change reviewed files on disk, so review every plugin change before it merges.

### Move 3: Enforce centrally only what no team may change

For each control, ask **who must not be able to change it?**

No team: managed settings (deny the production publish; only checked hooks run). The team: committed project files (conventions, context, its test-command allow rule). One developer: personal settings (editor, theme, paths). A control a team can switch off cannot be relied on; one locked centrally cannot adapt, and every change queues for the platform group. Claude Code merges allow, ask and deny from managed, project, user and local settings, and **a deny in any of them cannot be allowed by another**; `--allowedTools` cannot override a managed deny. Teams can add to a managed list, never subtract.

A Bash deny rule matches command **text**: `bash -c './push-fares.sh live'` slips past `Bash(./push-fares.sh live *)`. In Manual mode (`default`) a developer is asked; an unattended job with no matching allow rule is denied. Lesson 7.2 closes the gap.

The managed-only keys, and what each takes from teams:

| Key | Effect |
|---|---|
| `allowManagedHooksOnly` | Only managed, force-enabled-plugin and Agent SDK hooks run |
| `strictKnownMarketplaces` | Only listed sources (Anthropic's marketplace too only if listed); `--plugin-dir` works unless `disableSideloadFlags` |
| `allowManagedPermissionRulesOnly` | Non-managed rules and `--allowedTools` ignored |
| `strictPluginOnlyCustomization` | User and project skills, subagents, hooks, MCP servers blocked (any subset) |
| `allowManagedMcpServersOnly` | `allowedMcpServers` from managed only (no list: any server; it covers plugin servers) |
| `permissions.disableBypassPermissionsMode: "disable"` | No bypassPermissions; `--dangerously-skip-permissions` rejected |

### Move 4: Make the controls reach the unattended run

Nobody watches a `-p` run on a CI runner. Four checks:

1. **Settings reach the runner.** A Claude Console API key sits in a Console organisation, not the claude.ai one, so admin console settings never arrive. Install `/etc/claude-code/managed-settings.json` (Linux); SDK programs there load it too.
2. **Plugin present on turn one.** `CLAUDE_CODE_SYNC_PLUGIN_INSTALL=1`; no `--bare` (it skips plugins); read access, or a seeded folder in the image via `CLAUDE_CODE_PLUGIN_SEED_DIR`; in the GitHub Action, `plugin_marketplaces` and `plugins`.
3. **Allow rules present.** Project allow rules need the trust dialog, which `-p` never shows (deny and ask still apply). Pass `--allowedTools`, or use managed allow rules under `allowManagedPermissionRulesOnly`.
4. **Only the platform group changes what runs.** Committed hooks and `.mcp.json` servers run even untrusted: lock them (`allowManagedHooksOnly`; `strictPluginOnlyCustomization` for MCP) or review every `.mcp.json` change.

Exam order: unchangeable requirement, managed; everyone needs it, force-enable; unattended, settings on that machine; the rest, teams.

> **The exam trap:** teams copying the parts into their own repositories (copies drift); project-level `enabledPlugins` when everyone must have it (editable, not installed); an unchangeable rule in a deployed CLAUDE.md (guidance only); locking everything (nothing adapts); controls on laptops but not on the CI runner.

**Before the pilot, and who publishes skills.** A pilot needs a baseline measured without Claude, the managed versus project split decided, managed settings confirmed with `/status` on each pilot machine, shared settings and CLAUDE.md committed, and success criteria with an end date. Configure as you go and the pilot measures a moving target. For skills at scale, use **federated authorship behind a central gate**: domain teams write and test skills (each with a named owner), the platform group reviews scripts, secrets, descriptions and context cost, publishes through the company marketplace as versioned plugins, and retires unused ones.

**Remember (7.1)**

- Plugin = manifest + five kinds of part. Read every hook and server first.
- Must have it: force-enable in managed settings. Might like it: user scope.
- Who must not be able to change it? That decides managed, project or personal.
- Deny anywhere beats allow everywhere; teams add, never remove.
- Console API key: different organisation. Put the managed file on the runner.
- `allowManagedHooksOnly` stops committed hooks, not a repository's `.mcp.json` servers.
- Pilot only on a decided, delivered, measured baseline. Teams author skills; a central gate publishes them.

Worked question: [Q7, the hook that never fired](../practice/episode-questions.md#q7--domain-7-the-hook-that-never-fired)

## 7.2 · Agent SDK and Claude Code configuration

### Move 5: Separate guidance from enforcement

**Safety** guardrails: what must never happen or needs a person first. **Automation** guardrails: what may run unwatched, within which limits. Five levers: permission mode, permission rules, hooks, subagent definitions, headless or CI set-up. The Agent SDK (Python, TypeScript) gives your program Claude Code's tools and loop and reads the project's rules and hooks by default.

CLAUDE.md shapes behaviour; nothing enforces it. Permission rules are enforced by Claude Code, not the model, and hooks are deterministic. A limit said in chat is no rule: auto mode's classifier re-reads it, and compaction can drop it. Make it a deny rule.

### Move 6: Choose the mode, and know the order of a decision

| Mode | In one line |
|---|---|
| `default` (Manual) | Reads and no-approval actions run; most else asks |
| `acceptEdits` | Plus edits and `mkdir`, `touch`, `rm`, `rmdir`, `mv`, `cp`, `sed` in working or added directories |
| `plan` | Research and a plan; edits wait for plan approval |
| `auto` | A classifier blocks risky actions; ask rules still ask; no guarantee; off via `permissions.disableAutoMode: "disable"` |
| `dontAsk` | Whatever would ask is denied; CI |
| `bypassPermissions` | Nearly all runs; isolated, offline containers only; no injection protection; refuses root or sudo outside a recognised sandbox |

As of December 2026 (check docs.claude.com), Claude Code v2.1.283 and later start interactive terminal and VS Code sessions in auto mode unless told otherwise. In the exam, `default` means Manual.

Deny rules hold in every mode; allow rules mean nothing in bypassPermissions; auto drops broad allows like `Bash(*)`; dontAsk turns ask matches into denials. Set the mode per session (`--permission-mode`, `permissionMode`), as a default (`permissions.defaultMode`; not auto or bypassPermissions from a project file), or in managed settings. A `-p` or SDK run with no mode is Manual: a call needing approval is denied unless an allow rule, a hook, `canUseTool` or `--permission-prompt-tool` approves it. SDK programs switch with `setPermissionMode()` / `set_permission_mode()`.

The order: **hooks, deny, ask, mode, allow, canUseTool.** A deny beats a hook's allow; `allowedTools` approves without removing other tools (block with `disallowedTools`, where a bare `WebFetch` hides the tool, or a deny rule); calls approved by allow, acceptEdits or bypassPermissions never reach `canUseTool`, so watch them with a PreToolUse hook.

### Move 7: Hooks, then the sandbox

Events: `PreToolUse` (decides), `PostToolUse` (formatter, log), `Stop`. PreToolUse outcomes: allow, deny, ask, defer (`-p` only: the calling program decides and resumes), or none. Hooks merge from user, project, local and managed settings, also come from plugins and subagent files, and run inside subagents. Exit **2** blocks; **0** proceeds unless JSON denies. A failed hook lets most actions through, so set **`onFailure: block`**. Hooks run with full user permissions. SDK hooks are callbacks with an event and a matcher (`onFailure` on the matcher); deny beats defer beats ask beats allow.

Deny rules and hooks read text only; a script under `npm test` can reach an unnamed host. For child processes: `sandbox.enabled: true` (off by default), the host in `sandbox.network.deniedDomains` (refused in every mode), `sandbox.allowUnsandboxedCommands: false` (else an allow rule silently approves an unsandboxed retry), `sandbox.failIfUnavailable: true` (else it runs unsandboxed when the sandbox cannot start).

### Move 8: Subagents that cannot overreach

Required: `name`, `description`; the body is the system prompt. Homes: `.claude/agents/` (commit it), `~/.claude/agents/`, managed (wins name clashes). Fields: `tools` (omitted: all), `disallowedTools` (`Bash(git push *)` removes all of Bash; use a deny rule to block one command), `permissionMode`, `hooks`, `maxTurns`. **Read, Grep, Glob plus Bash is not read-only.** It sees only the Agent tool call's prompt. SDK: `AgentDefinition` in `agents` (`description`, `prompt` required); code beats a same-name file; listing a tool does not approve it.

| Main conversation | Subagent runs in |
|---|---|
| bypassPermissions, acceptEdits, auto | The same mode; its own value ignored |
| plan | plan |
| default, dontAsk | Its own `permissionMode` (never bypassPermissions; auto only where available) |
| No `permissionMode` set | Inherits the main mode |

Plugin subagents ignore `hooks`, `mcpServers` and `permissionMode`; a project subagent's frontmatter hooks need the trust dialog, so CI hooks belong in `.claude/settings.json`.

### Move 9: Headless runs that never wait

1. **Mode:** `dontAsk` with an exact allow list.
2. **Tools:** `--allowedTools` / `allowedTools`, only what the job needs.
3. **Guardrails loaded:** `--bare` keeps settings and permission rules but skips hooks, skills, commands, subagents, plugins, MCP servers and CLAUDE.md. No `--bare` if a guardrail is a hook.
4. **Cap:** `--max-budget-usd` / `maxBudgetUsd` (`max_budget_usd`), `--max-turns` / `maxTurns`; in the GitHub Action, `--max-turns` in `claude_args`.

No one behind the permission host: `--permission-prompts none` or `permissionPrompts: 'none'`. Manual mode with `canUseTool` waits; dontAsk never calls it. Read `total_cost_usd` (`--output-format json`) and the SDK result's `permission_denials`. Changes go to a pull request, CI reruns the tests, a person approves.

> **The exam trap:** bypassPermissions on a shared runner so CI "stops waiting": no checks, no injection protection. Use dontAsk, an exact allow list and a cap. Also wrong: a CLAUDE.md sentence as the control, `--bare` with a hook guardrail, a "read-only" reviewer with Bash, `allowedTools` as a restriction.

### Which settings file wins

As of December 2026 (check docs.claude.com), the highest level that sets a key wins:

| Level, highest first | File | Use it for |
|---|---|---|
| Managed | `managed-settings.json`, MDM or OS policy, server-managed | Policy no one may change |
| Command line | `--settings` (one session) | A one-run experiment |
| Project local | `.claude/settings.local.json` (kept out of git) | Your override in one repository; "don't ask again" approvals |
| Shared project | `.claude/settings.json` (committed) | Team rules, hooks, plugins, project environment variables |
| User | `~/.claude/settings.json` | Your theme, editor mode, default model, personal allows everywhere |

Permission **lists merge** across levels, then **deny, ask, allow** decide regardless of level: a user-level deny blocks a project allow, and a local allow cannot silence a project ask. Trace a surprise with `/status` (sources loaded), `/permissions` (resolved rules), then the files from managed down; `claude doctor` lists rejected entries. `~/.claude.json` holds app state and local or user MCP servers; permissions or hooks there are ignored.

### When an MCP server will not show up

Status: `claude mcp list`, `claude mcp get <name>` or `/mcp`. Scopes: local (default), project (`.mcp.json` at the repository root, committed), user; a name clash goes to local, then project, then user, whole entry. A dismissed one-time approval leaves a project server disabled: `claude mcp reset-project-choices`, restart, approve (`-p` runs load project servers without asking, so CI can work while a laptop does not). `mcpServers` in `settings.json` is never read. Relative paths in `command` or `args` fail from other folders. `MCP_TIMEOUT` for slow starts; `claude --debug=mcp` when a connected server lists no tools; `claude --safe-mode` to rule your configuration in or out.

Put help where developers work (terminal, IDE extensions, pull requests), not in a chat bot outside the repository and its guardrails.

**Remember (7.2)**

- Must never happen: a deny rule or a hook, never a sentence.
- Hooks, deny, ask, mode, allow, canUseTool.
- Text rules miss child processes: add the sandbox.
- Read-only means no Bash. Plan holds for subagents.
- CI: dontAsk, exact allow list, no `--bare` with hook guardrails, a cap.
- Settings: managed, command line, local, project, user; lists merge; deny, ask, allow.
- MCP: listed, approved, started, serving.

Worked question: [Q7, the hook that never fired](../practice/episode-questions.md#q7--domain-7-the-hook-that-never-fired)

## 7.4 · Accountability for AI-generated code

### Move 10: Ownership follows the request

The requester owns the change, even when the GitHub Action opens the pull request; "AI wrote it" excuses nothing (AI Fluency for Builders). The docs make you responsible for checking what Claude proposes and reviewing before merge. The approver answers for the merge (common engineering practice; the docs do not say it).

Records point, never approve: the `Co-Authored-By` trailer (default), contribution metrics (as of December 2026: public beta, Teams and Enterprise, github.com, not with Zero Data Retention), Claude Code's line in pull requests it creates, and your own note, because AI errs differently from people.

### Move 11: Walk the process and find the gap

Five steps: the author checks evidence (command and output); an independent reviewer (`/code-review` subagent, second session or colleague; correctness and spec, not style); automated review (comments only; clean is not proof); CI pass or fail; a person approves (starts the run, defines done, approves the merge).

Per step ask: **who or what, sees what, can it stop the merge, who answers?** One step needs a named person with the evidence and the power to block. Gaps: self-review, automated review as approval, approval from a summary (rubber-stamping, lesson 5.3), an instruction for a rule, bypassable access.

### Move 12: The control, and its lookalikes

**A required approval from a named person, enforced by the code host, that the automation's access cannot bypass.** Branch-protect main before a cloud scheduled task runs; cloud sessions are held to rulesets through the connected access, and a rule that access can bypass stops nothing.

Lookalikes: deeper automated review, a CLAUDE.md line, records, a ban or retyping.

Claude Approvals: if the policy lets Claude approve, GitHub can count that as the one required approval. Add an **unconditional all-paths rule** where Claude only comments, with Code Review listed as **advisory** (otherwise a policy file stops its automatic reviews; advisory with no review level follows your Code Review settings). Separation: REVIEW.md comes from the base branch; comment commands need write access; Code Review is read-only; the Action needs a trigger with write access (`allowed_non_write_users` with your own `github_token`; bots via `allowed_bots`).

Audit merges: count only `APPROVED` reviews by a `User` other than the author on the head commit; check bot-opened pull requests by hand.

> **The exam trap:** "Code Review found nothing and the tests passed, so merge." Code Review advises; it never approves. Also wrong: a CLAUDE.md rule to wait, the trailer or metrics as the control, a ban on AI code, approval from the summary, self-review. The right answer has the code host enforcing a person's approval with no bypass.

**Generated documentation** follows the same path: Claude reads the code first and names the files each section rests on, and the document goes through the same pull request and named approval as code.

**Remember (7.4)**

- The requester owns it; the approver answers for the merge.
- Records point; they never approve.
- Claude Approvals: Claude comments, Code Review advises, a person approves.
- Five steps, four questions: find the step where a named person sees the evidence and can block.
- Approver other than the requester: sound team practice, not a documented product rule.

Worked question: [Q7, the hook that never fired](../practice/episode-questions.md#q7--domain-7-the-hook-that-never-fired)

## Practice

- Worked question: [Q7, the hook that never fired](../practice/episode-questions.md#q7--domain-7-the-hook-that-never-fired)
