# Domain 2: Claude models, prompting and context engineering

*13% of the exam, lessons 2.1 to 2.6. Independent study notes, not affiliated with, endorsed by or approved by Anthropic. Product facts are as of December 2026; confirm them at [docs.claude.com](https://docs.claude.com).*

Domain 2 asks one question six ways: **how do you get the right answer for the fewest tokens, and keep getting it?**

## The six moves

### Move 1: Every limit at once, then the cheapest (2.1)

Model choice is constraint satisfaction, stage by stage. A stage's workload profile states volume, latency, cost and quality; each stated limit is a **binding constraint**, and the tier must meet all of them together.

1. Write the profile with a number per binding constraint.
2. Strike every tier that fails a hard limit: the **context window** and **output limit** (1M and 128K tokens for all four tiers as of December 2026; oversized input is rejected on any model), and **availability** on your surface (partner platforms retire models on their own schedules).
3. Measure each remaining tier on your eval, at several effort levels: quality, latency, **cost per completed task**.
4. Reject every tier that fails a limit, and write down which one.
5. Several pass: choose the cheapest per completed task.

Tiers (as of December 2026, course labels): Fable 5.2 frontier, Opus 5.5 heavyweight, Sonnet 5.5 balanced, Haiku 5.5 fast and low-cost. Relative latency: Haiku fastest, Sonnet fast, Opus and Fable moderate.

- **Cost is price × tokens × volume**, compared per completed task: failed tokens, the retry and the downstream damage all count. Compare on the hardest tenth of tasks too.
- **Latency** includes time to first token and adds up across a chain or loop; it grows with prompt length, output length and effort.
- **Efficiency-first**: start on Haiku 5.5, upgrade only on a measured gap (tight latency). **Capability-first**: start on Opus 5.5, step down effort or tier (accuracy over cost). Either way, a good eval set matters most.
- **Before upgrading**, read the failures and fix the prompt, then try higher **effort** (five levels, all on Haiku 5.5). Tuning effort often beats switching model.
- **Fast mode** (of the four tiers, Opus 5.5 and Fable 5.2 only): same model, up to 2.5 times faster output, no change to time to first token, higher price. Not available through the Batch API, and switching speed misses the prompt cache.
- **Batch API**: 50% off every token, results within 24 hours, when nobody waits.
- **Cascade or single tier?** If one larger tier alone also meets every limit but costs more than the cascade, reject it on cost.
- **Escalation cascade**: small tier first, resend to a larger tier when a code-testable check fails (low confidence, failed validation). Keep it only if the pair beats each model alone at any effort level. It needs a failure signal that really catches bad output, and latency room for two runs. Same idea with effort: low first, rerun failures higher.
- **Pin the model ID** you evaluated; rerun evals before changing it.

> **The exam trap:** "Use the most accurate tier to be safe." It passes quality and fails cost or latency. The mirror trap: "drop to the smallest tier" without rerunning the evals. For each wrong option, name the limit it breaks or the cheaper tier that also passes.

**Remember**
- Every binding limit at once, lowest cost per completed task.
- Prompt, then effort, then tier.

### Move 2: Find the unanswered question, answer it once (2.2)

The **system prompt** holds the role, audience, standing rules and **output contract**; the user turn holds one request's data. Rules restated per developer in user turns make output vary.

- **Underspecified** (too vague): Claude fills gaps itself, so output is degraded or inconsistent.
- **Over-constrained** (too rigid): hard-coded rules that are brittle and also block **legitimate variation**.
- Aim for the minimal set of information that fully describes the behaviour, with heuristics Claude can generalise. Minimal can still be long.

Five steps: group bad replies by request kind and wrong part; find the question the prompt left open (would a colleague with little context be confused?); label it **scope**, **format** or **behaviour**; revise (facts first, context as facts, format and constraints as instructions, nothing beyond what is missing); test failures, past successes and new requests, each at least twice.

Each instruction: where it applies, exact format, what to do instead, and **the reason**. Claude Sonnet 5 reads prompts literally, especially at lower effort: it will not stretch one instruction to another item. Add an **escape hatch** (null, or "I do not have that information") and say where the question goes next. Permission to admit uncertainty, and answers only from supplied documents with citations, cut invented answers. Tag each content type with XML; templates are engineering artefacts.

Three habits over-constrain: a rule for every past failure (use a few diverse canonical examples instead), a format tighter than the task, and forceful wording. Claude Opus 4.5 and 4.6 respond more strongly to system prompts, so "CRITICAL: You MUST use this tool" written for older models can cause overuse; write "Use this tool when...". Test one legitimate request per new rule.

**Rules that clash** are a behaviour gap. When two instructions can apply to one request ("under 60 words" and "list every fee band"), Claude settles it silently and differently from run to run. Decide it yourself: remove one, narrow one so they never meet, or add one line saying which wins and why. Capitals on one side and examples showing both behaviours settle nothing. Retest requests on both sides.

A prompt is one layer. A rule that must hold every time also gets a check in code (lesson 5.1); the exam guide's Sample 2 rejects an option for relying on model behaviour.

> **The exam trap:** capitals, CRITICAL and one rule per incident. They add nothing the prompt was missing. Also wrong: a bigger model or a lower temperature after an invented fact (Claude 4.7 and later, and Claude Mythos Preview, reject a non-default temperature); keeping every field required with a bold "never invent" rule (make the field nullable); a vaguer prompt; and a code check when the question asks how to revise the prompt.

**Remember**
- Scope, format, behaviour: name the gap. Two rules that clash: say which wins.
- Every rule with its reason, plus an escape hatch and a route onward.

### Move 3: Cheapest technique for the failure you see (2.3)

The ladder, by cost: **zero-shot** clear instructions (almost free), **few-shot** examples (input tokens on every request), **reasoning** (output tokens and latency). **Structured outputs** is a request setting for anything code reads, usable at any step. Per failure: name the pattern, note the task's complexity, choose the cheapest fix. Unclear instructions stay unclear whatever you add.

| Failure | Fix |
|---|---|
| Code cannot read the output | Structured outputs: schema in `output_config.format`, `type: "json_schema"`; check `stop_reason` |
| Human-read layout or tone drifts | One example in the exact layout |
| Similar inputs land in different categories | 3 to 5 examples in `<example>` tags, with near-misses |
| Multi-step answers are wrong | Native thinking where on; prompted reasoning with `<answer>` tags where off |
| A stated rule is ignored | Rewrite it plainly, once, with its reason |

- **Examples**: three to five, covering common mistakes, relevant, diverse, with edge cases and **near-misses**. Fixed examples go early in the prompt, where caching makes them cheap.
- **Thinking**: on by default on Claude 5 and later; **adaptive thinking** decides per request. Thinking tokens bill as output even when not returned. If thinking is on, do not ask for written reasoning: a `<thinking>` section or a reasoning field can trigger a **reasoning_extraction** refusal, billed if it comes before output (as of December 2026: Fable and Mythos models, Opus 5 and 5.5, Sonnet 5.5, Haiku 5.5). If Claude skips thinking on hard tasks, a general "think thoroughly" often beats a scripted plan. If thinking is off (for example Opus 4.8 with no thinking parameter), use prompted reasoning; if that is declined, turn thinking on.
- **Examples with thinking**: show the problem, the method and the answer, so Claude applies the method in its own thinking. Never wrap the method in `<thinking>` tags, which some models may decline.
- **Audit**: ask for a short explanation and evidence in the response; set `display` to `summarized` to read a thinking summary. No setting returns all the reasoning.
- **Structured outputs** adds a format system prompt (billed). A refusal or a stop at `max_tokens` (thinking counts towards it) can still break the schema. The schema covers only the response text, so calculations happen in thinking; at low or medium effort add "Think the problem through before you answer." and measure against high effort.
- Splitting work across calls is prompt chaining (lesson 1.3).

> **The exam trap:** a technique aimed at a different failure. Chain-of-thought for a format failure, final-answer examples for a calculation, a bigger model for a boundary the prompt never drew. You pay and keep the failure.

**Remember**
- Name the failure first.
- Code reads it: structured outputs. Boundary: near-miss examples. Steps: thinking.

### Move 4: Count every part, then curate (2.4)

Context composition: system prompt, tool definitions, messages (earlier turns, tool results, images, documents, new message) and output, thinking included. Four steps: count each part against your **token budget**, multiply by volume, work out caching per part, cut what the task does not use and test the cut.

- **Counting**: the `usage` field splits input into `cache_read_input_tokens`, `cache_creation_input_tokens` and `input_tokens`, all counted towards the window; both cache figures at 0 means no cache hit. The **token counting API** estimates before sending, is free, has its own rate limits and ignores caching.
- **Thinking** bills once as output, and again as input on models that keep prior thinking.
- **Overflow**: input over the window returns a 400 error; generation that reaches the window stops with `model_context_window_exceeded` (Claude 4.5 and newer accept input plus `max_tokens` above the window). A higher `max_tokens` cannot help. Alert on both.
- **Context rot**: recall falls as tokens grow; keep only high-signal tokens.
- **Replay bill**: history and documents resent on every request. At volume it can outweigh the model choice.

Cache prices, multiples of base input (as of December 2026): 5-minute write 1.25x; 1-hour write 2x; read 0.1x on most models, 0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.2, Mythos 5.2, Fable 5.1 and Mythos 5.1. Entries live 5 minutes and refresh free on use.

Toolkit order: **curate** (send the sections tasks use), **retrieve** (a lookup tool for the rest), **clear and compact** (context editing and compaction, both beta; both invalidate the cached prefix, so clear enough each time and cache the system prompt as its own prefix), **trim fixed parts** (short tool definitions, the tool search tool loading 3 to 5 tools, a short output format). Long documents go above the question; ask Claude to quote what it needs. Never truncate to a fixed length.

> **The exam trap:** "turn on caching to make room in the window." Cached prefixes still occupy the window. The other two decoys: cutting documents to a fixed length, and moving to a bigger window.

**Remember**
- Caching is a price, not space.
- Rank parts by tokens times frequency.

### Move 5: Stable first, changing last (2.5)

Only a block-for-block identical prefix is read. Order: **tools, system, messages**; a change invalidates its level and every later one, and a tool change invalidates all. Keep `tool_choice`, image use, thinking settings and effort the same. Put the date, time, account details and the user's message last. Below a model's minimum prefix length (512 tokens on the four current tiers as of December 2026) a request runs uncached with no error. Switching fast mode on or off also breaks the cache; sending effort at the model's default does not.

- **Breakpoints**: explicit `cache_control` on a block, or automatic (one top-level `cache_control`, placed on the last cacheable block; not on Amazon Bedrock `bedrock-runtime`). Writes happen only at breakpoints; lookback is 20 positions per breakpoint, the breakpoint itself counting as the first; up to 4 breakpoints, free. Explicit when the last block changes every time; a second one for a part with its own change rate, or turns adding 20 or more blocks. Chats: automatic caching plus an explicit breakpoint after the shared system content.
- **Call pattern**: under 5 minutes apart, keep the 5-minute TTL; 5 to 60 minutes, consider 1 hour. The TTL runs from the start of the request, so generation time counts. For bursts, wait for the first response to start, or **pre-warm** with `max_tokens: 0` and an explicit breakpoint before a known rush.
- **Economics**: writes cost more than base, reads a small fraction and shorten time to first token. Caching never outlives the TTL, frees window space or changes answers. A broken cache fails silently, so alert when the share of requests with `cache_read_input_tokens` above 0 drops.
- **Modular prompts**: versioned shared sections (role, policy, task instructions, output format, examples), reviewed, eval-tested before release. Features share an entry only with the same sections in the same order, the same tools and the same **workspace** (each workspace has its own cache on the Claude API, Claude Platform on AWS and Microsoft Foundry).
- **Skills**: a folder with `SKILL.md` (YAML frontmatter: name and a description of what and when; then instructions) plus files and scripts. Frontmatter limits as of December 2026 (check docs.claude.com): `name` at most 64 characters, lowercase letters, numbers and hyphens only, no XML tags, and no reserved words ("anthropic", "claude"); `description` non-empty, at most 1,024 characters, no XML tags, and it must say what the Skill does and when to use it. Progressive disclosure: metadata at startup, body on a match, files only as needed (script output only). On the API: `container.skills`, the code execution tool required, fixed order in the system prompt, so keep the list identical. Custom Skills do not sync between the API, claude.ai and Claude Code.

> **The exam trap:** a timestamp or user data at the top of the prompt, "fixed" with more breakpoints or a longer TTL. Every breakpoint sits after the changing value, so nothing ever matches. Move the value to the end.

**Remember**
- Tools, system, messages: stable to changing.
- Breakpoint on the last block every sharer sends identically.

### Move 6: Effort by step, lifecycle by requirement (2.6)

Decide from **session length**, **latency requirement** and **accuracy requirement**, for the whole session.

- **Effort** (`output_config.effort`) covers text, tool calls and thinking; lower effort means fewer, shorter tool calls. Levels: max, xhigh (agentic work over 30 minutes, millions of tokens), high, medium, low (simple tasks, subagents). It is guidance, not a count. Set it on every request: defaults differ (as of December 2026, most models high; Opus 5.5 and Haiku 5.5 medium).
- **Thinking**: adaptive (effort is the control) or extended (older models: `type: "enabled"` with `budget_tokens`); on by default on Claude 5 and later. It bills as output, adds latency, mostly happens in the first request after new user input, counts towards `max_tokens` and the window. `max_tokens` is a hard per-request ceiling, not a loop total. Cut off at `max_tokens`: raise it if the reasoning was needed, lower effort if not.
- **Allocate**: lower effort first to cut cost or latency; run an **effort sweep** per model; a low-effort loop plus a high-effort request for flagged hard items often meets both requirements.
- **Context editing**: server-side, clears old tool results (placeholders, keeps recent, `exclude_tools`) or old thinking (a tool loop counts as one turn); summarises nothing; your app keeps the full history.
- **Memory tool**: files in a memory directory, client-side via your handler; check every path for traversal (`/memories/../../secrets.env`); with context editing on, Claude is warned as the context nears the clearing threshold, so it can save to memory first.
- **Compaction** (beta): a server-written summary past the window. **On demand** (recommended, background) or **at a threshold** (the answer waits). Not in the same request as context editing; send the full kept history. A custom summarisation prompt replaces the default. Summaries can drop details; images, documents and fetched URLs go.
- **Cache**: a new top-level effort value can invalidate the cache; per-message effort (a system message inside `messages`) keeps it where supported. Clearing invalidates prefixes, so set `clear_at_least`. Slow human replies may need the 1-hour cache.

> **The exam trap:** "keep the exact totals in the compaction summary" or "use a bigger window so no strategy is needed". Summaries lose details and every window fills: keep exact figures in memory files.

**Remember**
- Easy steps low, hard steps high, measured per model.
- `max_tokens` is a ceiling; effort is the steering.

## Practice

Worked question: [Q2, the assistant that filled the gap](../practice/episode-questions.md#q2--domain-2-the-assistant-that-filled-the-gap).
