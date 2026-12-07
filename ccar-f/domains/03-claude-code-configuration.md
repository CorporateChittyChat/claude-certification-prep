# Domain 3 — Claude Code Configuration and Workflows

*20% of the exam, six task statements (3.1 to 3.6). The videos for this domain are not out yet; the [series playlist](https://www.youtube.com/playlist?list=PLAn8gbZHOszE) shows what is live. Until then, this guide and the Domain 3 study notes on the Learn page are the lesson.*

The whole domain rests on one question, asked six ways: **where does this instruction live, and when does it load?** Shared or personal. Always on or on demand. Advice or enforcement. Get the home right and most questions answer themselves.

*(File locations, frontmatter keys and CLI flags change. They were checked against the [Claude Code docs](https://code.claude.com/docs) on 4 December 2026; confirm them on the day you study. The durable part is the judgement about scope and timing.)*

## The moves

### Move 1 — Put each instruction at the right level (3.1)

A `CLAUDE.md` file is plain Markdown that Claude Code reads at the start of a session. There are three levels.

| Level | Where | Who gets it | What belongs there |
|---|---|---|---|
| User | `~/.claude/CLAUDE.md` | Only you, in every project. Never in git. | Personal preferences: terse answers, your own shortcuts |
| Project | `CLAUDE.md` at the repo root, or `.claude/CLAUDE.md` | Everyone who clones or pulls | Team standards: naming, error handling, testing rules, review checklist |
| Directory | `CLAUDE.md` inside a subfolder | Anyone working in that folder | Conventions for one package that differ from the rest |

**The diagnosis the exam loves.** Claude follows the team's conventions for a long-standing developer and ignores them for a new starter on the same repo and branch. The conventions are sitting in the first developer's home directory. User-level files are not version-controlled, so the clone never carried them. Move them to the project level.

**Keep it modular.** Two tools stop one file growing into a wall:

- **Imports.** A line that is `@` followed by a path pulls that file in, for example `@./standards/api-errors.md`. Each package's `CLAUDE.md` imports only the standards its maintainers know it needs. The exam guide calls this "the @import syntax"; the syntax itself is just `@path`.
- **`.claude/rules/`.** One focused file per topic (`testing.md`, `api-conventions.md`, `deployment.md`) instead of one monolith. Without frontmatter a rule file loads in every session. With a `paths` field it loads only for matching files (Move 3).

An import tidies the source. It does not shrink the context: the imported text still loads with the file that names it. Only path-scoped rules cut what a session carries.

**Checking what loaded.** The exam guide tests `/memory` as the command that shows which memory files are loaded, so you can diagnose behaviour that differs between sessions. It diagnoses. It loads nothing. Files load by their level and location. (Current docs, checked 4 December 2026, also describe `/context`, which lists the memory files loaded at launch. On the exam, answer `/memory`.)

**Advice, not enforcement.** All applicable `CLAUDE.md` files are joined into the context, broadest first. Nothing declares a winner when two contradict each other, and the model is not guaranteed to comply. A rule that must hold on every run (a blocked path, a required formatter) belongs in `settings.json` permissions or a hook, which the client enforces.

Two more facts from current docs: `CLAUDE.local.md` sits beside a `CLAUDE.md` for personal, git-ignored notes on one project. After `/compact`, the project-root file is read again from disk; subfolder files and path-scoped rules come back only when a matching file is next touched.

**Precedence lives in settings, not in `CLAUDE.md`.** `settings.json` has a strict chain: managed policy over local over project over user, and managed always wins. `CLAUDE.md` files are joined, and a contradiction may resolve either way. An option saying "the more specific `CLAUDE.md` wins" or "user level overrides project level" is wrong: move the rule into `settings.json` or a hook. A hook's `matcher` names the tool (`Edit|Write`); its optional `if` field uses permission-rule syntax, such as `Edit(src/**)` or `Edit(*.ts)`, to match the tool and its arguments together. Without `if`, the hook runs on every call the matcher accepts.

> **The exam trap:** "The new developer needs to run `/memory` to load the configuration." The command only reports. The cause is the level: the instructions are personal when they should be shared.

### Move 2 — Commands and skills: share by location, isolate by frontmatter (3.2)

**Scope follows the same rule as Move 1.** Inside the repository means shared; under your home directory means personal.

| You want | Put it in | Scope |
|---|---|---|
| A `/review` command every developer gets on clone | `.claude/commands/review.md` | Project, in git |
| A personal command | `~/.claude/commands/` | User, not shared |
| A team skill with configuration | `.claude/skills/<name>/SKILL.md` | Project, in git |
| Your own variant of a team skill | `~/.claude/skills/<different-name>/SKILL.md` | User, not shared |

A command is one flat Markdown file whose filename becomes the command. A skill is a folder with a `SKILL.md` inside it. A loose `.md` file dropped straight into `.claude/skills/` creates nothing.

**The three frontmatter options the exam names:**

| Option | What the exam guide says it does | When you reach for it |
|---|---|---|
| `context: fork` | Runs the skill in an isolated sub-agent context, so its output does not pollute the main conversation | Verbose work (codebase analysis) or exploratory work (brainstorming alternatives) |
| `allowed-tools` | Restricts tool access while the skill runs | A skill that should only read, or only write files, so it cannot do something destructive |
| `argument-hint` | Prompts the developer for the required parameter when the skill is invoked without arguments | A skill that needs a module path, an issue number, a file name |

*Current docs (checked 4 December 2026) describe two of these more narrowly: `allowed-tools` pre-approves the listed tools so they run without a permission prompt, and `argument-hint` is the hint shown during autocomplete. To remove tools for real, current Claude Code uses `disallowed-tools` or permission deny rules. The exam guide's wording is the one to answer with. Current docs also list `description`, which is what lets Claude pick a skill by itself.*

**Skills or `CLAUDE.md`?** `CLAUDE.md` is always loaded: universal standards that apply to every task. A skill loads when invoked: a procedure for one kind of task. A release checklist run once a fortnight does not belong in a file that every session pays for. A naming rule that applies to every edit does not belong in a skill that may never be called.

**Personal variants.** To change a team skill for yourself, make a personal copy under `~/.claude/skills/` **with a different name**. Editing the project copy changes it for everyone.

**Name clashes.** When a skill and a `.claude/commands/` file share a name, the skill wins. A personal skill with the same name as a team skill overrides the team version for its owner, who then stops running the shared workflow without noticing. A different name avoids both.

> **The exam trap:** putting the team's review checklist in the root `CLAUDE.md` "so it is always available". It loads in every unrelated session and never becomes a command. Team workflow, invoked on demand, shared through git: `.claude/commands/` or `.claude/skills/`.

### Move 3 — Scope rules by path, not by folder (3.3)

A file in `.claude/rules/` can start with YAML frontmatter whose `paths` field holds glob patterns. The rule then loads only when Claude works on a matching file.

```markdown
---
paths: ["**/*.test.ts", "**/*.test.tsx"]
---
# Test conventions
- One behaviour per test, named as a sentence
- Build data with the factories in test/factories/
```

Two gains. **Relevance:** migration rules stay out of the context while someone edits a stylesheet, which saves tokens and stops unrelated rules interfering. **Reach:** `**` crosses folder levels, so `**/*.test.tsx` catches every test file wherever it sits.

| The convention applies to | Use |
|---|---|
| All code in the project | Root `CLAUDE.md` |
| One package folder | A `CLAUDE.md` in that folder |
| A file type scattered across many folders | A path-scoped rule in `.claude/rules/` |
| A procedure run on demand | A skill |

Tests that live beside their source files are the standard example. A directory-level `CLAUDE.md` is bound to its folder, so covering them would mean a copy in every folder, each one drifting. One rule file with one glob does the job.

*The exam guide says rules load "when editing matching files". Current docs (checked 4 December 2026) say they load when Claude reads, writes or edits a matching file. "Editing" answers are still correct.*

> **The exam trap:** a skill per code type. A skill has to be invoked, or chosen by the model. The question says "automatically, by file path", and that is deterministic matching: a glob.

### Move 4 — Plan when the task is open, execute when it is closed (3.4)

Plan mode lets Claude read and explore without changing anything, then propose an approach for you to approve. Direct execution makes the change straight away.

| Signs of plan mode | Signs of direct execution |
|---|---|
| Large-scale change, many files (a migration touching 45 or more) | One file, one function |
| More than one valid approach, each with different infrastructure needs | The approach is already known |
| An architectural decision: service boundaries, module dependencies | A clear stack trace pointing at the fault |
| You must understand the code before the first edit | Adding one validation check or a date condition |

**The test is openness, not difficulty.** A hard bug with a known cause in one function is direct execution. A simple-sounding feature with three possible designs across several modules is plan mode.

**Decide up front.** If the task description already says "restructure" or "migrate across the codebase", the complexity is stated. Starting in direct execution and switching "if it gets complicated" means paying for rework first.

**Combine them.** Plan mode for the investigation and the design, then direct execution to apply the agreed approach. A library migration is the standard case: plan once, then apply the same pattern to every file.

**The Explore subagent** does the noisy discovery in its own context and hands back a summary. File listings and code excerpts stay out of the main conversation, so the window is not exhausted before implementation starts on a multi-phase task.

> **The exam trap:** "Begin in direct execution and switch to plan mode only if unexpected complexity appears." The complexity was in the requirement. Plan first.

### Move 5 — Refine with evidence, not adjectives (3.5)

Four techniques, each for a different problem.

| The situation | The technique |
|---|---|
| Your prose description is read differently on each run | Two or three concrete input and output examples |
| A complex change with edge cases and performance targets | Write the tests first, then share the failures |
| An unfamiliar domain where you do not know what you have missed | The interview pattern: Claude asks you questions before it builds |
| An edge case is handled wrongly (nulls in a migration) | One specific test case: this input, this expected output |

- **Examples beat prose.** Sharper wording is still wording, and it will still be interpreted. Showing the exact before and after is the most effective way to communicate a transformation.
- **Tests first.** A suite that covers expected behaviour, edge cases and performance is an executable specification. "Expected 3, got 4" has one meaning. Fix the code to pass the tests; never weaken the tests to pass the code.
- **Interview first.** Ask Claude to question you about a cache, a queue or a payment flow before it writes a line. It surfaces what an expert would ask: invalidation, failure modes, consistency.
- **One message or several?** Problems that **interact** go in one detailed message, so the fix is coherent. Problems that are **independent** are fixed one at a time, each verified before the next.

> **The exam trap:** "Describe the problem in more detail and ask for the whole script again." It keeps the ambiguity and throws away the parts that already worked. Give the failing case with its expected output and ask for that fix.

### Move 6 — Claude Code in CI: no keyboard, structured output, a fresh reviewer (3.6)

**`-p` (or `--print`).** A pipeline has nobody to type. Without the flag, Claude Code waits for input and the job hangs. With it, Claude Code processes the prompt, prints the result and exits.

```bash
claude -p "Review the changes in this pull request for security issues" \
  --output-format json \
  --json-schema "$(cat review-schema.json)"
```

**`--output-format json` with `--json-schema`.** A script, not a person, reads CI output. These two flags produce machine-parseable findings (file, line, severity, message) that a script can post as inline pull-request comments.

**`CLAUDE.md` is the CI run's project context.** Document testing standards, what makes a test worth having, the fixtures that exist and the review criteria. A CI run reads the same file an interactive session does. Without it, generated tests are generic boilerplate.

**An independent reviewer.** The session that wrote the code still holds the reasoning behind every choice, so it is less likely to question them. A separate invocation sees only the code. This is about context, not capability: the same model, started fresh, reviews better.

**No duplicate comments.** On a re-run after new commits, pass the previous findings in and tell Claude to report only new issues and ones still unaddressed. Repeating the same comments on every push teaches developers to stop reading them.

**No duplicate tests.** Give test generation the existing test files, so it looks for gaps rather than suggesting scenarios the suite already covers.

**Blocking or overnight?** A pre-merge check that developers wait on needs real-time calls. An overnight report can use the Message Batches API for half the cost, because nobody is waiting (Domain 4, task 4.5).

*Beyond the guide's list, current docs (as given in the course notes, checked 14 November 2026; confirm at code.claude.com) add headless controls worth recognising: `--append-system-prompt` adds rules on top of the default prompt while `--system-prompt` replaces it; `--max-turns` caps agentic turns; `--allowedTools` narrows what runs without a prompt; and `--bare` skips `CLAUDE.md`, hooks and MCP discovery for a faster scripted run, so a run that relies on `CLAUDE.md` must not use it. With a schema, the validated data sits in the JSON output's `structured_output` field.*

> **The exam trap:** `CLAUDE_HEADLESS=true`, a `--batch` flag, or redirecting stdin from `/dev/null`. The first two do not exist and the third is a shell workaround. The documented answer is `-p`.

**Beyond the guide: the GitHub Action.** Readers who sat the exam report four or five questions on it. `anthropics/claude-code-action@v1` runs Claude Code inside a workflow job with the same flags as `claude -p`.

| Setting | What it decides |
|---|---|
| No `prompt` input | Interactive mode: waits for `@claude` in a comment and replies there |
| `prompt` set | Automation mode: runs on the workflow's event (a pull request, a schedule) |
| `claude_args` | Every CLI flag in one string: `--append-system-prompt`, `--allowedTools`, `--max-turns`, `--model`, `--mcp-config` |
| `--allowedTools` (or `permissions.allow` in `settings`) | The only tools Claude gets; without a posting tool the result stays in the run log |
| `actions/checkout` | Puts the repository's files on the runner |
| `anthropic_api_key` / `claude_code_oauth_token` | From a repository secret, never a literal |

```yaml
on:
  pull_request:
    types: [opened, synchronize]
jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
      id-token: write
    steps:
      - uses: actions/checkout@v6
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          prompt: "Review this pull request against the checklist in CLAUDE.md and comment on each finding."
          claude_args: |
            --append-system-prompt "Report only critical findings."
            --allowedTools "mcp__github_inline_comment__create_inline_comment,Read,Grep,Glob"
            --max-turns 10
```

`CLAUDE.md` is read on every run, with or without a prompt, but it never replaces the prompt. Pre-v1 workflows used `custom_instructions` (now `--append-system-prompt` in `claude_args`), `direct_prompt` (now `prompt`) and a `mode` input (removed: the action infers it). *(Course notes, checked against the GitHub Actions docs again in December 2026; confirm at code.claude.com.)*

> **The exam trap:** leaving out `prompt` because `CLAUDE.md` holds the instructions (the action then waits for `@claude`), hunting for a system-prompt input instead of `claude_args`, expecting comments without granting a tool that posts, or pasting the key into the YAML.

**Beyond the guide: parallel sessions on worktrees.** A git worktree is a second working directory for the same repository, on its own branch. `claude --worktree <name>` creates `.claude/worktrees/<name>/` on branch `worktree-<name>` and starts the session there (`git worktree add` does it by hand). Each session gets its own files and a full context budget, so three sessions can split a monolith without overwriting each other. Nothing locks a shared file: the first session merges and the next rebases before touching it. A custom subagent gets its own worktree with `isolation: worktree` in its frontmatter. *(Course notes, checked against the worktrees docs in September 2026.)*

## Remember

- In the repo is shared. In your home directory is yours alone. That rule covers `CLAUDE.md`, commands, skills and rules.
- New starter, same repo, different behaviour: the instructions are at user level. Move them to the project.
- `/memory` shows what loaded. It loads nothing.
- `CLAUDE.md` is always on and advisory. A skill is on demand. A hook or a permission rule is enforcement.
- `context: fork` isolates noisy output. `allowed-tools` limits tools. `argument-hint` asks for the missing argument.
- One file type across many folders: a glob in `.claude/rules/`, never a `CLAUDE.md` per folder.
- Open task: plan. Closed task: execute. Stated complexity: plan from the start. Noisy discovery: the Explore subagent.
- Inconsistent results from prose: two or three examples. Unknown domain: interview. Complex change: tests first.
- Interacting fixes together. Independent fixes one at a time.
- CI: `-p`, then `--output-format json` with `--json-schema`, a separate review session, prior findings passed back in.
- GitHub Action: no `prompt` waits for `@claude`; a `prompt` runs on the event. Flags in `claude_args`, tools granted before Claude can post, files by checkout, key in a secret.
- Parallel sessions: one worktree each; merge one, rebase the next.
- Conflicts: `settings.json` has precedence (managed > local > project > user); `CLAUDE.md` has none. Same name: the skill beats the command, and a personal skill shadows the team one.

## Practice

- Worked question (the conventions that stayed at home): [Q5](../practice/episode-questions.md#q5--domain-3-the-conventions-that-stayed-at-home)
- Worked question (the review that repeats itself): [Q6](../practice/episode-questions.md#q6--domain-3-the-review-that-repeats-itself)
