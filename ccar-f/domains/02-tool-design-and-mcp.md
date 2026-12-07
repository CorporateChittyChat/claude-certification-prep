# Domain 2 — Tool Design and MCP Integration

*18% of the exam. The videos for this domain are not out yet; the [series playlist](https://www.youtube.com/playlist?list=PLAn8gbZHOszE) is where they will appear. An agent is only as good as the tools it is handed: how they are described, what they say when they fail, who holds them, how they are wired in, and which built-in tool fits the job.*

*Lines marked "checked 4 December 2026" were checked against the Claude documentation on that date. Field names and limits change; the judgement is the durable part.*

## The moves

### Move 1 — Write the description the model will choose from (Task 2.1)

The model picks a tool by reading its description. Not the name alone, not the code behind it. A one-line description such as "Gets booking information" gives the model nothing to separate that tool from the one beside it.

Picture a vet clinic's booking agent with two tools: `find_pet_record` ("Looks up pet details") and `find_appointment` ("Looks up appointment details"). An owner writes "is Milo due on Thursday?" Both descriptions fit. The agent picks the wrong one about a third of the time. This is **misrouting**, and the cause is the descriptions.

A description that works carries five things:

| Element | What it tells the model |
|---|---|
| Purpose | What the tool does, in one unambiguous sentence |
| Inputs | Types, formats, required and optional fields ("visit reference, format V-12345") |
| Example requests | The kind of question this tool answers well |
| Edge cases and limits | What it does not return, what happens outside its range |
| Boundaries | When to use it and when to use the neighbour instead |

Three more fixes sit beside the description, in rising order of effort:

- **Rename** when two names read alike. `analyse_content` and `analyse_document` invite confusion; `extract_web_results` with a web-specific description does not. The implementation is untouched.
- **Split** a generic tool into purpose-specific tools with a clear contract (what goes in, what comes out). A catch-all `manage_booking` becomes `book_visit`, `reschedule_visit` and `cancel_visit`. The exam guide's own example splits `analyze_document` into `extract_data_points`, `summarize_content` and `verify_claim_against_source`.
- **Reread the system prompt.** A keyword-heavy line such as "always check the pet's record first" can pull every pet-related request towards `find_pet_record`, whatever the descriptions say. After any description change, look for prompt wording that names or echoes a tool.

Descriptions can also carry **where an argument comes from**: "`visit_id` must be the id returned by `find_appointment`; never build one from the owner's message." That stops invented identifiers better than a server-side check alone, though the server should still validate.

> **The exam trap:** misrouting between two thin descriptions, and the options offer few-shot examples in the system prompt, a keyword routing layer in front of the model, or merging the tools into one. All three can work. None is the *first* step. Few-shot examples spend tokens on the symptom. A router throws away the model's language understanding and adds a component to maintain. Merging is a redesign. Expanding the two descriptions is cheap and removes the cause.

Know the limit of this move. Sharper descriptions fix a small tool set where two tools read alike. They do not fix a tool set that is simply too large (Move 3).

### Move 2 — Make failures say what to do next (Task 2.2)

"Operation failed" tells an agent nothing: not what broke, not whether trying again can help, not what to do instead. A **structured error response** does.

**Two layers.** MCP reports failures in two different ways:

| Layer | When | Shape | Who deals with it |
|---|---|---|---|
| Protocol error | The request itself is wrong: unknown tool name, malformed call, server fault | A JSON-RPC `error` with a code and message, no result | The client or schema. No tool ran. |
| Tool execution error | The tool ran and something failed inside it | A normal result with `isError: true` and the detail in `content` | The model, which reads it and decides how to recover |

`isError` is the flag that stops the model reading failure text as if it were data. The exam is about the second layer.

**Four categories, four recoveries.** The MCP result defines `content`, `structuredContent` and `isError`. The category, the retry flag and the explanation are a convention you add (the exam guide names them `errorCategory`, `isRetryable` and a human-readable description).

| Category | Examples | Resend the same call? | What the agent does |
|---|---|---|---|
| Transient | Timeout, service unavailable, rate limit | Yes | Retry after a short delay |
| Validation | Wrong format, missing field, value out of range | No | Correct the input, then call again |
| Business | Policy limit, rule conflict | No | Take another path, usually escalation, and explain why |
| Permission | Access denied, insufficient credentials | No | Escalate, or use an identity that has access |

`isRetryable` answers one narrow question: will sending *this exact call* again work? Only transient errors say yes. "No" does not mean "give up". A validation error is fixed by the agent itself. A business error needs a different route. A business error should also carry a **customer-friendly explanation**, so the agent can tell the person why.

**Access failure or valid empty result.** This is the distinction the domain turns on.

- *Access failure:* the tool could not reach the source. The data may exist. `isError: true`, and a retry decision is needed.
- *Valid empty result:* the query ran and matched nothing. That is a success: `isError: false`, zero results. The answer is "none found".

If a tool returns the same empty array for both, the agent retries a lookup that already worked, then escalates a question that had a perfectly good answer.

**In multi-agent systems:** recover locally, propagate selectively. A subagent retries its own transient failures. It passes up only what it could not resolve, with the partial results and what it tried ("three of five sources answered; two timed out after two retries each"). Two anti-patterns sit either side: returning an empty result as success (the coordinator cannot tell "nothing found" from "could not look"), and killing the whole workflow on one failed call.

> **The exam trap:** the agent retries three times and then escalates, and the tempting options tune the retry count, loosen the escalation threshold, or add a prompt rule. The root cause is in the tool: its response does not separate "could not check" from "checked, nothing there".

*The exam guide tests `isError`, the four categories and the retryable flag. The MCP specification also treats input validation problems as tool execution errors, returned with `isError: true` so the model can correct itself; confirm the current wording at [modelcontextprotocol.io](https://modelcontextprotocol.io).*

### Move 3 — Give each agent few tools, and the right ones (Task 2.3)

Every extra tool makes the choice harder. The exam guide's illustration is an agent with 18 tools against one with 4 or 5. It is an illustration, not a hard limit.

Relevance matters as much as count. An agent holding tools outside its job tends to use them: a drafting agent with a web search tool starts researching instead of writing from the findings it was given.

Diagnose before you fix:

| What you see | The fix |
|---|---|
| A small set, two tools read alike | Sharpen the descriptions (Move 1) |
| One agent holds tools for different jobs | Distribute by role, a small set each |
| Many tools that are variations of one job | Consolidate into one tool with an enum or `action` parameter |
| A tool that can do more than the agent should | Replace it with a constrained version |

- **Constrained alternatives.** `fetch_url` reaches anything. `load_document`, which validates that the address is a document, reaches only what the role needs. That is least privilege applied to a tool.
- **Scoped cross-role tools.** A drafting agent that needs a simple check on almost every paragraph should not send each one through the coordinator; every request costs extra round trips and latency. Give it a narrow tool for the frequent, simple case (the guide's example is `verify_fact` on the synthesis agent) and keep routing the complex cases through the coordinator.
- **Scope in the schema, within what strict mode accepts.** `verify_fact` takes one `claim` string and one `source_id` with a `pattern`, both required, `additionalProperties: false`. Under `strict: true`, `enum`, `pattern` and `minItems` of 0 or 1 work, while `maxItems`, `maxLength`, `minimum` and `maximum` are rejected with a 400 (course notes; confirm at docs.claude.com). So "one claim per call" is a single string field, not an array with `maxItems: 1`, and any limit the schema cannot express goes in the tool's code.
- **Moving tools to a second MCP server changes nothing.** The model still sees one flat list.

**`tool_choice`** decides how the model treats the tools on a given request:

| Setting | Behaviour | Use it when |
|---|---|---|
| `{"type": "auto"}` (default) | Model decides whether to call a tool or answer in text | Normal conversation |
| `{"type": "any"}` | Must call a tool, picks which | You need structured output and there are several schemas |
| `{"type": "tool", "name": "..."}` | Must call that one tool | A mandatory first step, such as `extract_metadata` before enrichment; later turns go back to `auto` |

> **The exam trap:** structured output is required and the option leaves `tool_choice` on `auto` with "always use the tool" in the prompt. On `auto` the model may reply in prose. The guide's answer is `any` to guarantee a tool call and forced selection to guarantee a specific one.

*The exam guide tests those three. Current docs (checked 4 December 2026) also list `none`, and say some newer models and manual extended thinking reject `any` and forced selection with a 400 error; there the documented route is `auto` with strict tool use or structured outputs. Answer the exam with the guide's three.*

### Move 4 — Wire MCP servers at the right scope (Task 2.4)

| File | Scope | Shared? | Use it for |
|---|---|---|---|
| `.mcp.json` in the project root | Project | Yes, through version control | Servers the whole team needs |
| `~/.claude.json` in your home directory | User | No | Personal and experimental servers |

- **Credentials never go in the shared file.** `.mcp.json` supports `${GITHUB_TOKEN}` expansion: the file names the variable, each developer sets the value on their own machine. The file is safe to commit, everyone authenticates as themselves, and rotating a token changes no file. `${VAR:-default}` supplies a fallback. An unset `${VAR}` with no default only produces a warning and the rest of the file still loads, so a missing token may not fail visibly.
- **Two entry shapes.** A remote server needs `"type": "http"` and a `url`; a local server needs `command` and `args` and talks over stdio. A `url` with no `type` is read as stdio, skipped, and Claude Code asks you to add the type.
- **All servers at once.** Tools from every configured server are discovered at connection time and are available together. There is no "active server" to switch.
- **Resources show; tools act.** An MCP resource exposes a content catalogue (issue summaries, a documentation tree, a database schema) so the agent can see what exists without spending calls on `list_tables` and `describe_table`. (Current state, course notes checked 6 October 2026: the MCP specification makes resources application-driven, so the host decides when one reaches the model; Claude Code uses `@server:resource` mentions and a resource-listing tool. Answer the exam with the guide's framing.)
- **Describe MCP tools as fully as built-in ones.** If a capable MCP tool has a one-line description, the agent keeps reaching for Grep. Say what it does, what it returns and when it beats the built-in, and say it in the first sentence: Claude Code cuts a description longer than its length limit, and the model sees only the text before the cut. Do not remove the built-in tool or lean on a prompt rule.
- **Use before you build.** For a standard integration such as Jira, evaluate an existing community server first. Build a custom server only for team-specific workflows or internal systems nothing else covers.

> **The exam trap:** "put the team's server in `~/.claude.json` so each developer can configure it" and "the repository is private, so commit the token". The first is personal configuration that nobody else receives. The second puts a secret into every clone and into history.

*The exam guide tests two scopes. Current Claude Code docs (checked 4 December 2026) list three: local (the default, private to you in one project, stored in `~/.claude.json`), project (`.mcp.json`) and user (all your projects, also `~/.claude.json`). They also load tool definitions on demand through tool search. On the exam, use the guide's project-versus-user framing.*

### Move 5 — Pick the built-in tool by what you are looking for (Task 2.5)

| Tool | Job |
|---|---|
| **Grep** | Search file *contents*: function names, error messages, import statements |
| **Glob** | Match file *paths*: `**/*.test.tsx`, `src/payroll/**/*.ts` |
| **Read** | Load a whole file |
| **Write** | Save a whole file |
| **Edit** | Change one piece of text, found by a unique match |
| **Bash** | Run commands: tests, builds, git |

- **Grep is for what is inside files. Glob is for what files are called.** Callers of a function are content. Test files are a naming pattern.
- **Edit first.** It touches only the text you name. If that text appears more than once, Edit fails on purpose rather than guess. The guide's fallback is **Read the file, then Write the complete new version**. Read plus Write is the fallback, never the default: it spends a whole file of context on a one-line change.
- **Explore incrementally.** Grep for the entry point, Read that file, follow its imports, Grep again. Reading every file up front fills the window with code that has nothing to do with the task.
- **Trace through wrappers.** A function re-exported under another name is invisible to a search for the original name. Find the definition, list every exported name (including renames in index files), then Grep for each one.

> **The exam trap:** "Glob for `*calculateOvertime*` to find the callers". Glob only sees paths. And its mirror: "Read all the source files first to understand the codebase", which sounds thorough and burns the context before the work starts.

*In current Claude Code you can also widen the Edit match with surrounding lines, or replace every occurrence, before falling back. On the exam, the named fallback is Read then Write.*

*Version note (course notes, checked 14 October 2026): on macOS, Linux and WSL, current Claude Code leaves Glob and Grep out of the default tool set and searches with `find` and `grep` through Bash; naming them in `--tools` or `--allowedTools` restores them. On the exam, treat Grep and Glob as built-in tools, as the guide lists them.*

## Remember

- The description is the selection mechanism. Thin descriptions misroute; fix them before anything bigger.
- `isError` plus category, retryable flag and a plain explanation. Empty is not failed.
- Retryable means "this same call again". Only transient says yes.
- Few tools per agent, scoped to the role; a narrow cross-role tool for the frequent simple case.
- `auto` may answer in text; `any` guarantees a tool; forced guarantees *that* tool, first.
- `.mcp.json` shared, `~/.claude.json` personal, `${VAR}` for secrets, community server before custom.
- Grep contents, Glob paths, Edit first, Read plus Write as fallback, explore step by step.

## Practice

- Worked question (two lookups the agent keeps confusing): [Q3](../practice/episode-questions.md#q3--domain-2-the-look-alike-tools)
- Worked question (the search that found nothing): [Q4](../practice/episode-questions.md#q4--domain-2-the-empty-search)
