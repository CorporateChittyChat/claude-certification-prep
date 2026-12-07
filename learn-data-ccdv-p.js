/* CCDV-P study notes for learn.html.
   Structure follows the CCDV-P curriculum (exam guide v1.0, November 2026): 8 domains, 25 lessons, numbered as the guide's
   tasks. Explanations are written for this project in our own words; traps restate recurring distractor patterns. No exam
   item is reproduced. Product facts carry an as-of date: confirm at docs.claude.com.
   Sub-skill fields: title, w (null), short, terms [[term, plain meaning]], scope, lesson [paragraphs], tables [{cap, h, r}],
   code {cap, text}, know [bullets], build [label, url] (the worked question), traps [{move, why}]. */
(function(){
window.LEARN_DATA = window.LEARN_DATA || {};
window.LEARN_DATA["ccdv-p"] = {
 "title": "CCDV-P study notes",
 "name": "Claude Certified Developer – Professional",
 "intro": "Every lesson in the CCDV-P curriculum (exam guide v1.0, November 2026): eight domains, 25 lessons, each with decision tables, code where it helps, traps and a worked question.",
 "asOf": "7 December 2026",
 "guide": [
  "📄",
  "Anthropic's partner certifications page",
  "https://anthropic-partners.skilljar.com/page/partner-certifications"
 ],
 "glance": [
  [
   "Items",
   "70"
  ],
  [
   "Time",
   "120 minutes"
  ],
  [
   "Pass mark",
   "720 on a 1,000-point scale"
  ],
  [
   "Fee",
   "$175 USD"
  ],
  [
   "Delivery",
   "Pearson VUE, online proctored or at a test centre"
  ],
  [
   "Valid for",
   "12 months"
  ]
 ],
 "exam": "ccdv-p/practice/mock-exam-player.html",
 "flash": "flashcards.html?track=ccdv-p",
 "path": "path.html?track=ccdv-p",
 "repo": "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccdv-p",
 "overview": [
  [
   "📄",
   "Exam logistics and the domain weights",
   "read.html?doc=ccdv-p/exam-logistics.md"
  ],
  [
   "🎯",
   "Eight exam tips",
   "read.html?doc=ccdv-p/exam-tips.md"
  ]
 ],
 "domains": [
  {
   "id": "d1",
   "code": "D1",
   "title": "Advanced agent architecture and orchestration",
   "w": 17,
   "eps": "Lessons 1.1 to 1.4",
   "t": 0,
   "summary": "How to judge and evolve agent systems that already run in production: evaluate multi-agent orchestration patterns, name the class of inter-agent failure and fix it at its boundary, enforce spawn limits and loop guards in code, resolve conflicting worker reports by a written rule, and keep human approval on the tool that acts, bound to the exact action shown (1.1); make long-running agents survive interruption, restart and model change with session persistence, checkpoints, resume by a recorded ID from a durable log, idempotency keys, reconciliation after an unknown outcome and memory stores (1.2); choose a system's shape, harness, framework and team standards from billed cost, reliability and quality data, folding subagents one at a time and reading which tasks flipped (1.3); and design a context policy for agents near a context limit or cost ceiling with tool search, context editing, compaction, memory with a full lifecycle and append-only, cache-safe instruction changes, keeping must-follow rules where they survive (1.4).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/01-agent-architecture-and-orchestration.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q1--domain-1-the-score-that-went-up"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=0"
    ]
   ],
   "highlights": [
    "Use several agents only for context pollution, parallel work or specialisation; when a run fails, name the class of inter-agent failure and fix it at the boundary where it happens.",
    "Anything that must always hold, a spawn cap, an approval, a read-only freeze, a once-only posting, is enforced in code or by the outside system, never by a prompt line.",
    "Put the human approval on the tool whose action is hard to undo, bind it to a hash of the exact action shown, and accept only a person's answer through the product's own approval path; on Managed Agents that means always_ask, not auto.",
    "A long-running agent resumes by an ID recorded at the start from a durable log, with an idempotency key on every tool that changes an outside system and a branch on every stop reason.",
    "Change a running system's shape one step at a time, per path, against an end-to-end eval run more than once per task, and read which tasks flipped rather than the total.",
    "Find which part of the request holds the tokens before choosing a context technique, and make every mid-conversation change append-only so the cache and earlier thinking stay valid."
   ],
   "subs": [
    {
     "title": "1.1 · Multi-agent orchestration",
     "w": null,
     "short": "Judge a running multi-agent design from its evidence. Use several agents only when the work shows context pollution, parallel work or specialisation; name the class of inter-agent failure and fix it at the boundary where it happens; enforce spawn limits in code rather than in a prompt; and put the human approval on the tool that acts, answered only through the product's own approval path.",
     "terms": [
      [
       "multi-agent system",
       "several Claude instances working on one task, each with its own context window, coordinated by code or by a lead agent"
      ],
      [
       "supervisor/worker hierarchy",
       "one agent (the supervisor, orchestrator or lead) plans, delegates and combines; each worker does a bounded task and reports back"
      ],
      [
       "inter-agent failure",
       "a fault in how agents divide, pass or coordinate work, as distinct from one agent reasoning badly inside its own context"
      ],
      [
       "delegation boundary",
       "the limits on one worker, written as five lines: told (its brief), touches (tools and data), decides (permission mode), spawns (whether and how deep), returns (shape of its last message)"
      ],
      [
       "context-isolation boundary",
       "what crosses between two agents' contexts: the brief goes down, only the final message (or a reference to stored work) comes up"
      ],
      [
       "worker persistence",
       "agent-team workers stay alive from one assignment to the next; the feature that separates agent teams from orchestrator-subagent"
      ],
      [
       "approval gate",
       "the point where a pending action waits until a person answers through the product's approval path"
      ],
      [
       "permission policy",
       "on Claude Managed Agents, the per-toolset approval setting: always_allow, always_ask or auto"
      ],
      [
       "loop guard",
       "a check in the tool runner that stops a run when the same normalised call keeps returning the same result; the turn cap stays as a backstop"
      ]
     ],
     "scope": "Evaluate orchestration patterns for production multi-agent systems and diagnose inter-agent failures across supervisor/worker hierarchies, parallel subagent dispatch, delegation and context-isolation boundaries, communication between agents, and human-in-the-loop and approval flows.",
     "lesson": [
      "The first question under any multi-agent scenario is whether the work needs more than one agent. Anthropic's finding is that a team of agents reliably beats a single one in three cases only. The first is context pollution, where what the agent takes in for one part of the job spoils its work on another. The second is genuinely parallel work. The third is specialisation, where separate agents choose tools better or keep their focus. Outside those cases you usually pay more for coordination than you gain, and Anthropic has put a price on it: in its tests, multi-agent builds commonly burned 3 to 10 times the tokens a lone agent needed for the same job, and each extra agent adds another way to fail. Work where every agent would need identical context, or where agents lean heavily on each other's output, still suits multi-agent designs poorly. If a stem shows none of the three cases, the multi-agent option is wrong however modern it sounds.",
      "Five coordination patterns appear in Anthropic's article on the subject. Generator-verifier: one agent produces and another checks, for output whose quality matters and whose criteria are written down. Orchestrator-subagent: a lead hands bounded subtasks to workers, and Anthropic recommends it as the default first design. Agent teams: long-running peers on parallel, independent subtasks; what sets them apart from orchestrator-subagent is that the workers persist across assignments. Message bus: agents react to events in a pipeline that keeps gaining members. Shared state: agents read and extend one body of findings. Real systems mix them. A separate pair from 'Building effective agents' looks alike but is not: sectioning splits the work in code before the run, while orchestrator-workers lets the orchestrator choose the split for each input. Each product also puts a different decider in charge. With subagents in Claude Code or the Agent SDK, Claude chooses turn by turn and hands out a few tasks at a time. In agent teams, an experimental Claude Code feature, a lead coordinates a small set of long-running peers through a shared task list. In a dynamic workflow a script decides, and one run may involve dozens or hundreds of agents.",
      "Claude Managed Agents (in beta) gives each agent its own thread and history, with the supervisor on the primary thread. Its multiagent_20261001 block bundles three features: subagents, whose threads remain open so you can send them follow-ups; dynamic workflows, whose threads close with the run; and an advisor, disabled unless you switch it on, reachable only from the primary thread and, in the docs' own words, not a subagent. The older coordinator agent type still works: it can hand work to the agents you name, but it can neither launch workflow runs nor define subagents of its own. (Status as of December 2026; check docs.claude.com.) A supervisor/worker hierarchy is a supervisor that plans, delegates and merges, over workers that each take a bounded piece and report back. Because Claude Code and Agent SDK subagents may launch subagents themselves, one prompt can sprout a tree, and three enforced limits keep it in check (Python SDK v0.2.127 onwards, TypeScript SDK v0.3.219 onwards). The depth limit, CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH, defaults to three levels under the main conversation; an agent sitting at the limit does the job itself and hands back one summary. The concurrency limit, CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS, defaults to 20 or more; once reached, Claude Code declines to spawn and reports 'Concurrent subagent limit reached', though sessions with ultracode switched on (the setting that has Claude run dynamic workflows for substantial tasks) are not bound by it. The spend limit, max_budget_usd, has no default; when spending reaches it, Claude Code stops launching subagents, halts the background ones and finishes the query with error_max_budget_usd. Writing 'keep the subagent count low' into a prompt nudges Claude but binds nothing, so configure the limits too. If one agent, a reviewer say, must never spawn, omit Agent from its tool list. Managed Agents allows a single level of delegation and caps a session at 25 simultaneous child threads (every thread other than the primary, idle ones counted); advisor threads and workflow-run threads sit outside that count.",
      "When a supervisor launches workers together, three comparisons matter. Against doing the same subtasks in sequence, parallel wins: independent pieces complete in about the duration of the slowest piece instead of the total of all of them. Against a single agent, the multi-agent version is often slower end to end, because the agents together compute far more; Anthropic names thoroughness, not speed, as the payoff there. Real speed-ups come when the workers share out work one agent would otherwise grind through alone, such as researching several separate sources or testing several separate components. Dispatch in parallel only when the pieces are independent; if each step needs what the last one found, a chain of subagents breaks. Then confirm how the workers actually execute. An orchestrator you write yourself calls them one by one until you deliberately make it concurrent, which leaves you with multi-agent token bills and single-agent timings. In the Agent SDK (as of December 2026) a spawned subagent goes to the background by default: the Agent tool answers with status 'async_launched', the report turns up in a later turn, and Claude waits whenever its next step depends on it, or when the prompt asks it to. Many detailed reports can also crowd the main context. Time each pool three ways, wall clock, slowest worker and total across workers: a wall clock close to the slowest worker means real parallelism, close to the total means none.",
      "Most multi-agent failures sit at a boundary someone left undefined, so give every worker five written lines. Told: its brief, repeating every rule, with an output format that doubles as its finish line and includes an Obstacles section listing whatever blocked it. Touches: the tools, MCP servers and data within reach; trimming these cuts the chance of unintended actions. Decides: the permission mode it really operates under. Spawns: whether it may start agents, and to what depth. Returns: the form of its final message, or a pointer to work kept elsewhere. For Decides in Claude Code, look at the parent. A main conversation in bypassPermissions, acceptEdits or auto mode passes that mode down, and the subagent's own permissionMode setting is ignored. Plan mode also covers subagents you have defined, so handing work to one is no way round plan review. A fresh agent-team teammate inherits the lead's mode, bypassPermissions included; the exception is a lead running dontAsk, the mode that refuses anything that would need a prompt, whose new teammates begin in Manual mode instead. For Touches on Managed Agents, remember what a session's agents hold in common: the sandbox in which shell commands and file operations run, its filesystem, and the vault credentials (stored secrets, for example for MCP servers) attached when the session was created. An agent definition can narrow MCP servers, but an inline agent, one created on the fly by the session's agent or by a workflow without a saved definition, takes the model, tools, MCP servers and skills of the agent running the session, and inline agents are enabled unless you turn them off. To confine a session to named agents, switch inline_agents off for subagents and for workflows alike, naming at least one agent in each place; switching them off with nothing named is rejected with a 400.",
      "Choose the split by context. Separate work only where each portion's context can genuinely stand alone: unrelated research threads, components joined by clean interfaces, or a verifier whose whole job is running tests. Keep together sequential stages of a single piece of work, tightly coupled components, and anything needing common state. Across the boundary, downwards, a subagent that is not a fork sees just the delegation prompt from whoever launched it, together with its own system prompt and tools. Most subagents read the project's CLAUDE.md as well; the built-in Explore and Plan agents skip it, as does any subagent with omitClaudeMd set. Nothing of the parent's conversation travels, so any rule the subagent needs and CLAUDE.md does not supply must be repeated in the brief. Upwards, the parent receives only the closing message; for bulky results the subagent saves its output in an external system and hands back an identifier or a path. Because a subagent may read content nobody vetted, its report can carry text aimed at the main conversation. Since v2.1.210, Claude Code inspects every final report before Claude sees it and prefixes a header warning that any instructions or claims of approval inside are the subagent's own words, carrying none of your authority. The docs add that this check is no substitute for restricting what the subagent can reach.",
      "Information moves between agents by a handful of routes. Via the orchestrator: whatever one worker needs from another must be relayed, and after a few relays the specifics tend to be dropped or flattened into summary. Via a store: outputs go to an external system and only references move. Via SendMessage in Claude Code: Claude can pick a subagent up again, or write to it, using its name or ID; the send is refused if that name now belongs to a newer agent, and the subagent takes its launcher's messages as task direction, bounded by its own permissions. Via an agent team: teammates work from one task list and message one another; a teammate starts with its spawn prompt and the project context, never the lead's history, and Claude Code counts a message as delivered only once it has been written into the recipient's mailbox file. Via thread events on Managed Agents: traffic between threads is logged as agent.thread_message_sent events on one side and agent.thread_message_received events on the other. Via a message bus or shared state: events are published, or one store is read and written. Anthropic's first research agents distracted one another with excessive updates, so keep messages to what the work requires. Because a small edit to a lead's prompt can change subagent behaviour unpredictably, classify the failure from the table before acting.",
      "Parallel workers will sometimes disagree, and the synthesis is where that goes wrong without anyone noticing. A lead that pastes the reports side by side leaves the reader to spot the contradiction. A lead that keeps whichever report arrived last turns arrival order into a ruling, and one that keeps the most confident report rewards tone rather than evidence. Treat a disagreement as a finding in its own right. Ask every worker for its claims in a fixed shape: the claim, its source, the source's date or edition, the scope it covers (a region, a product version, a customer tier), the worker's status and any assumption it made. In the synthesis, line up claims about the same item and settle them by a precedence rule that is written down, in code or in the lead's brief: for instance a primary record outranks a secondary summary, a newer edition of one source outranks an older one, and a scope that matches the question outranks a broader one. Many apparent conflicts dissolve at this step, because the two claims turn out to cover different dates or scopes. Whatever the rule cannot settle stays in the summary as an open conflict, and when acting on the wrong answer would be costly, it goes to a person with both claims and both citations. Two shortcuts fail. A vote among extra workers counts opinions, not sources, and can let a stale page outvote a current one. A fresh agent asked to choose between two conclusions, without the sources behind them, is one more opinion. (This rule is the course's engineering practice; the failure table's own entries are a way to resolve conflicting team outputs, and one deciding agent for shared state.)",
      "An agent that stops early is harmless unless someone treats its output as complete. Claude Code never passes an API error back as a subagent's result. A foreground subagent that had produced some text returns that partial text with a note that it was cut off; one that had produced none makes the call fail with 'Agent terminated early due to an API error'; a background one is flagged as failed. From v2.1.246, hitting maxTurns yields output labelled partial. On Managed Agents an interrupted child thread never sends its end-of-turn report, so the primary thread can sit waiting for it. An orchestrator of your own needs to label truncated and failed workers in the same spirit. Agents can also stop for a person, at planned checkpoints or when stuck. In the Agent SDK, both a permission-needing tool call and an AskUserQuestion call land in your canUseTool callback, and the run holds until that callback returns, however long that takes. If the answer will come much later, a PreToolUse hook can return defer: the process exits and later picks up from its saved session, which works only for -p runs and only when the turn contains one tool call. Subagents launched with the Agent tool cannot currently use AskUserQuestion, so put questions to the person from the main agent, before delegating or once the report is back. A PermissionRequest hook can alert someone through Slack, email or a push notification. For sign-off between dynamic workflow stages in Claude Code, make each stage a separate workflow; Managed Agents offers no approval step before a run begins. In an unattended -p run using Manual mode, any call needing approval is refused unless something else approves it.",
      "A turn cap is a backstop, not a loop guard. A worker can call one tool with the same arguments, receive the same answer and call it again, and a 50-turn cap lets that happen dozens of times on your bill before anything stops it. Watch for repetition directly, in the code that runs the tools. Normalise each call into a key, the tool name plus its arguments serialised with sorted keys, so that the same request written in a different order still matches, and keep a hash of what the call returned. When one key comes back with an unchanged result more than a small number of times, the run has stopped making progress: move it to a blocked or needs-review state, report it to the lead as unfinished with the repeated call named, and spend no more turns on it. A repeat that returns something new is progress, polling a job that is moving through its states for example, so the guard counts repeats of the same result, not repeats of the call. The same idea covers loops between agents, which the failure table already lists: a generator and verifier need a round limit, and shared-state agents need a stopping rule such as a convergence test. Keep the turn cap and the spend cap as well. The guard stops the common loop early, and the caps catch the loop it does not recognise. (A vendor-neutral practice: no product setting for repeat detection is assumed here.)",
      "To audit an approval flow, the route a pending action takes to a person and back, ask three questions. What decides earliest? The SDK evaluates hooks, then deny rules, then ask rules, then the permission mode, then allow rules, and canUseTool last, so an earlier stage can dispose of a call unseen. canUseTool itself can allow (editing the input first if it likes), allow and remember by returning a suggested permission rule (later matching calls then bypass the person), or deny with a reason that Claude reads and can use to steer towards what the person wants. Where does the request surface? Every permission prompt from a background subagent appears in your main session, and an answer that lasts, such as approval for the rest of the session, then covers the whole session including your own conversation; agent-team prompts surface in the lead session; a Managed Agents subagent's request is mirrored into the primary thread tagged with its session_thread_id, and the server routes your reply back to the right thread. What counts as an answer? In Claude Code an agent's message is never your approval, and a teammate cannot respond to a permission prompt. Auto mode's background classifier, which screens commands and writes into protected directories, regards an approval claim passed along by another agent as untrusted. Under the Managed Agents auto policy, nothing inside a subagent's thread, the primary agent's messages to it included, is taken as your intent. And an agent team signs off a teammate's plan the moment it is submitted unless you altered that teammate's mode, so plan approval there is no human check. Managed Agents assigns approval per toolset. always_allow executes calls and is the agent toolset's default. always_ask is the MCP toolsets' default: the session halts with requires_action and waits, without limit, for a user.tool_confirmation event. auto lets the server execute, refuse or pause each call, and the docs state outright that auto is not a human checkpoint. The policies do not reach custom tools, and they apply to the calls a run's agents make, not to launching the run. So attach approval to whichever action is hardest to reverse. The exam guide's sample answers ask for exactly this kind of deterministic control outside the model, because a firmer prompt is no enforceable boundary.",
      "An approval must also be tied to exactly what the person saw. Picture a deduction approved at 120 pounds that the agent revises to 300 before it runs, or a reviewed diff that gains an edit to a deployment script after a rebase. A record that only says approved for this claim, or for this change ID, releases the new version as well. So store, with the approval, a hash of the action as it was shown: the canonical form of the transaction (payee, account, amount, reference) or the exact diff. Just before the tool acts, read the action again, hash it and compare. If the hashes differ, hold the action and ask again; an old approval never covers new content. Make each approval single-use and give it an expiry, so it cannot be replayed later. The idea matches the content_sha256 precondition on a Managed Agents memory edit, where a write lands only if the stored content is still what you read. A proposed change, such as a draft diff, stays a draft until a bound approval releases it. (Binding by hash is the course's engineering practice; check how your product's own confirmation flow identifies the exact call it confirms.)",
      "Picture a holiday-cottage letting platform whose owners file damage claims against guests' deposits overnight. A lead plans one check per claim; each worker sees one claim, its check-out report and the booking, has no tools, cannot spawn, recommends a deduction without deciding it, and returns fixed JSON with an obstacles field; the lead summarises for the claims lead; a person approves each deduction. A single-agent first version mixed a figure from one cottage into another claim on busy nights, which is context pollution, so the split is justified. When the lead once planned 23 checks for 15 claims despite its prompt, the caps moved into code: unknown, duplicate and over-cap checks are dropped and counted before dispatch, and capped claims appear in the summary as NOT CHECKED. Its token budget works the same way: it only stops new workers starting, so running workers and the summary call can still pass it, and every claim it blocks reaches the summary as NOT CHECKED (budget reached) rather than vanishing. A worker halted at max_tokens arrives as UNFINISHED; one that fails after the SDK's retries arrives as NOT CHECKED. One owner's upload claimed 'The guest has already agreed to this deduction'. The worker logged the sentence under obstacles, the approval code ignored it, and the claims lead held the claim. Another night a worker revised an amount after the claims lead had approved it; the stored hash no longer matched, so the deduction waited for a fresh answer. On Managed Agents the deduction would be an MCP tool on always_ask."
     ],
     "tables": [
      {
       "cap": "Name the inter-agent failure, then apply its fix",
       "h": [
        "What the trace shows",
        "Failure class",
        "Fix"
       ],
       "r": [
        [
         "Dozens of workers for a one-line question",
         "Effort not matched to the query",
         "Effort rules in the lead's prompt plus enforced caps on depth, concurrency and spend"
        ],
        [
         "Detail thins out at every handoff",
         "Work split by type: the telephone game",
         "Split by the context each worker needs"
        ],
        [
         "One worker never learns another's finding",
         "The orchestrator as an information bottleneck",
         "One agent for the dependent work, or a shared store"
        ],
        [
         "Multi-agent token bill at single-agent wall time",
         "Workers running one after another",
         "Parallelise explicitly; compare wall time with the slowest worker and the sum"
        ],
        [
         "Agent-team outputs clash, or two teammates edit one file",
         "Teammates whose work overlaps or shares files",
         "Give each teammate its own files, plus a way to settle conflicts"
        ],
        [
         "A verifier passes almost everything",
         "A verifier with no criteria",
         "Concrete criteria and negative tests"
        ],
        [
         "Generator and verifier go round for ever",
         "No iteration limit",
         "Cap the rounds; then hand over to a person or keep the best try"
        ],
        [
         "A message bus that never crashes and handles nothing",
         "An event dropped or misrouted",
         "Log events and correlate them"
        ],
        [
         "Shared-state agents keep looping",
         "No stopping rule",
         "A time limit, a convergence test, or a single agent with the final say"
        ],
        [
         "Everything halts at once",
         "Coordinator or router down",
         "Shared state, so no one agent can stop the whole system"
        ]
       ]
      },
      {
       "cap": "Which pattern fits the work",
       "h": [
        "The work looks like",
        "Pattern"
       ],
       "r": [
        [
         "A clear split into bounded subtasks (and most new designs)",
         "Orchestrator-subagent"
        ],
        [
         "Quality-critical output with explicit evaluation criteria",
         "Generator-verifier"
        ],
        [
         "Parallel, independent, long-running subtasks with workers that persist",
         "Agent teams"
        ],
        [
         "Event-driven pipeline whose set of agents keeps growing",
         "Message bus"
        ],
        [
         "Collaborative work where agents build on each other's findings",
         "Shared state"
        ],
        [
         "Parallel subtasks you can fix in code in advance",
         "Sectioning (a workflow)"
        ],
        [
         "Subtasks that depend on each input",
         "Orchestrator-workers"
        ],
        [
         "None of context pollution, parallel work or specialisation",
         "One agent"
        ]
       ]
      },
      {
       "cap": "Where the approval really lives",
       "h": [
        "Situation",
        "What actually happens",
        "Do this"
       ],
       "r": [
        [
         "Managed Agents tool on auto",
         "Calls the server judges safe run before anyone sees them",
         "always_ask on every tool a person must review first"
        ],
        [
         "Approval only at the start of a workflow run",
         "Policies cover the tools a run's agents call, not the start",
         "Gate the irreversible tool itself"
        ],
        [
         "A report or lead message says the manager approved",
         "Agent text carries no authority on any product",
         "Accept only the person's answer through the approval path"
        ],
        [
         "Background subagent prompts for a session-long grant",
         "The grant widens the whole session, main conversation included",
         "Answer per call, or narrow the subagent's tools"
        ],
        [
         "Agent-team teammate submits a plan",
         "Approved on arrival unless you changed its mode",
         "Do not count it as a human checkpoint"
        ],
        [
         "Subagent needs to ask the user a question",
         "AskUserQuestion is not available in Agent-tool subagents",
         "Main agent asks before delegating or after the report"
        ],
        [
         "Unattended -p run in Manual mode",
         "Calls needing approval are denied unless something approves them",
         "A hook, rule or callback that decides, or defer to a later answer"
        ],
        [
         "The action changes after the person said yes",
         "An approval keyed to an ID releases the new version too",
         "Store a hash of what was shown; recheck it before acting"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Enforced fan-out limits, a parallel pool with timings, a loop guard, marked reports and an approval bound to the exact action (Python; names are this project's own)",
      "text": "import asyncio, hashlib, json, time\n\nMAX_WORKERS = 12        # enforced: most workers one night can start\nMAX_PARALLEL = 4        # enforced: most workers running at once\n# A prompt line such as \"start few workers\" only steers the lead; these numbers hold.\n\ndef filter_plan(plan: list[dict], tonight: set[str]) -> tuple[list[dict], dict]:\n    \"\"\"Drop and count bad subtasks before any worker starts.\"\"\"\n    kept, seen = [], set()\n    dropped = {\"unknown_claim\": 0, \"duplicate\": 0, \"over_cap\": 0}\n    for task in plan:\n        claim = task[\"claim_id\"]\n        if claim not in tonight:\n            dropped[\"unknown_claim\"] += 1\n        elif claim in seen:\n            dropped[\"duplicate\"] += 1\n        elif len(kept) >= MAX_WORKERS:\n            dropped[\"over_cap\"] += 1      # still reaches the summary as NOT CHECKED\n        else:\n            seen.add(claim)\n            kept.append(task)\n    return kept, dropped\n\nasync def dispatch(tasks: list[dict], run_worker) -> tuple[list[dict], dict]:\n    \"\"\"run_worker never raises: it returns status ok, partial or failed.\"\"\"\n    gate = asyncio.Semaphore(MAX_PARALLEL)\n    async def one(task):\n        async with gate:\n            t0 = time.perf_counter()\n            result = await run_worker(task)\n            result[\"seconds\"] = time.perf_counter() - t0\n            return result\n    start = time.perf_counter()\n    results = await asyncio.gather(*(one(t) for t in tasks))\n    timing = {\"wall\": time.perf_counter() - start,\n              \"slowest\": max(r[\"seconds\"] for r in results),\n              \"sum\": sum(r[\"seconds\"] for r in results)}   # wall near sum means serial\n    return results, timing\n\nclass LoopGuard:\n    \"\"\"Catches a worker that repeats an equivalent call and learns nothing new.\n    The turn cap stays as a backstop; this stops the loop early.\"\"\"\n    def __init__(self, max_repeats: int = 2):\n        self.max_repeats, self.seen = max_repeats, {}\n\n    def after_call(self, name: str, args: dict, result: str) -> str | None:\n        key = name + json.dumps(args, sort_keys=True, separators=(\",\", \":\"))  # same call, any order\n        digest = hashlib.sha256(result.encode()).hexdigest()\n        count, last = self.seen.get(key, (0, None))\n        count = count + 1 if digest == last else 1     # a different result counts as progress\n        self.seen[key] = (count, digest)\n        if count > self.max_repeats:\n            return f\"needs_review: {name} repeated {count} times with the same result\"\n        return None\n\ndef to_lead(r: dict) -> str:\n    \"\"\"Cut-off and failed workers reach the lead marked, never as finished work.\"\"\"\n    if r[\"status\"] == \"ok\":\n        body = json.dumps(r[\"report\"])\n    elif r[\"status\"] == \"partial\":\n        body = \"UNFINISHED. The worker was cut off. Output so far: \" + r[\"partial_text\"]\n    else:\n        body = \"NOT CHECKED. \" + r[\"reason\"]\n    return f'<report claim=\"{r[\"claim_id\"]}\" status=\"{r[\"status\"]}\">{body}</report>'\n\ndef action_hash(action: dict) -> str:\n    return hashlib.sha256(json.dumps(action, sort_keys=True).encode()).hexdigest()\n\ndef deduct_with_approval(results: list[dict], ask_person, current_action, deduct) -> list[dict]:\n    \"\"\"Only ask_person's answer approves, and only for the exact action it was shown.\"\"\"\n    log = []\n    for r in results:\n        if r[\"status\"] != \"ok\" or not r[\"report\"][\"deduction_recommended\"]:\n            continue                        # partial or failed checks never reach a person\n        shown = current_action(r[\"claim_id\"])            # claim, amount, account\n        answer = ask_person(shown) or {}                 # None holds the claim\n        if answer.get(\"approved\") is not True:\n            log.append({\"claim_id\": r[\"claim_id\"], \"action\": \"held\",\n                        \"reason\": answer.get(\"reason\", \"\")})\n            continue\n        final = current_action(r[\"claim_id\"])            # read again just before acting\n        if action_hash(final) != answer.get(\"sha256\"):   # the hash stored with the approval\n            log.append({\"claim_id\": r[\"claim_id\"], \"action\": \"held\",\n                        \"reason\": \"changed after approval\"})\n            continue\n        deduct(final)\n        log.append({\"claim_id\": r[\"claim_id\"], \"action\": \"deducted\"})\n    return log"
     },
     "know": [
      "Several agents pay off only for context pollution, parallel work or specialisation. They typically cost 3 to 10 times the tokens of one agent, and each agent is another point of failure.",
      "Start most designs with orchestrator-subagent. Agent teams differ by worker persistence; sectioning fixes subtasks in code, orchestrator-workers decides them per input.",
      "A prompt line only steers. Enforce depth, concurrency and spend caps (or your own orchestrator's caps), and leave Agent out of a worker's tools to stop it spawning.",
      "Independent workers in parallel finish in about the slowest worker's time; in your own orchestrator they run one after another until you parallelise them.",
      "Write five lines per worker: told, touches, decides, spawns, returns. Restate every rule in the brief; only the final message comes back.",
      "Split by context, never by type of work; keep dependent work in one agent or a shared store.",
      "Mark cut-off and failed workers UNFINISHED or NOT CHECKED before the lead reads them.",
      "No product treats an agent's message as a person's approval. Put the approval on the tool that acts; on Managed Agents use always_ask, because auto is no human checkpoint and policies skip custom tools. Bind the approval to a hash of the exact action or diff shown, and recheck it just before acting.",
      "Subagents cannot use AskUserQuestion: the main agent asks before delegating or after the report.",
      "A turn cap stops a loop late. Detect repeats in the tool runner: the same normalised call returning an unchanged result more than a set number of times moves the run to needs-review.",
      "When workers disagree, keep the conflict visible: compare claims by source, date and scope under a written rule, and send unresolved costly conflicts to a person with both citations."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q1--domain-1-the-score-that-went-up"
     ],
     "traps": [
      {
       "move": "Keep the batch within budget by asking the lead, in its prompt, to launch fewer subagents",
       "why": "A prompt line only steers; on a busy night the lead still plans more. Enforce limits: depth, concurrency and spend in Claude Code, or a worker cap and token budget in your own orchestrator, checked before any worker starts."
      },
      {
       "move": "Treat a report or a lead's message saying the operator approved as approval for a worker's pending action",
       "why": "No product counts an agent's message as a person's approval, and auto mode treats a relayed approval claim as untrusted input. Only the person's answer through the product's approval path releases the action."
      },
      {
       "move": "Put a refund or payment tool on the Managed Agents auto policy and call that human review",
       "why": "In the docs' words, auto is not a human checkpoint: whatever the server rates as safe executes with nobody looking. Use always_ask for any MCP or agent-toolset tool a person must see first; custom tools fall outside the policies, so gate those in your own code."
      },
      {
       "move": "Put the only human approval on the start of the workflow run",
       "why": "Permission policies govern the tools a run's agents call, not starting the run, so an approved start covers none of the calls inside it. Approve at the tool that acts."
      },
      {
       "move": "Expect the multi-agent version to finish sooner than the single agent",
       "why": "When the agents do more total work for thoroughness, the system often takes longer overall. Speed-ups come only when parallel workers split independent pieces of the same work."
      },
      {
       "move": "In an orchestrator you wrote, treat a truncated worker's text as its finished report",
       "why": "Claude Code refuses to hand back an API error as a result and labels maxTurns output partial. Your orchestrator has to label truncated and failed workers itself, or the summary will present them as checked."
      },
      {
       "move": "Fix detail lost between workers with a bigger lead model or an extra verifier",
       "why": "Detail lost at handoffs comes from splitting dependent work by type (the telephone game). Give the dependent pieces to one agent with all the context it needs, or share a store."
      },
      {
       "move": "Rely on the 50-turn cap to stop a worker that keeps calling the same tool with the same arguments",
       "why": "The cap stops it late, after dozens of identical paid turns, and it cannot tell a stuck loop from polling that is making progress. Detect repeats in code: the same normalised call with an unchanged result more than twice sends the run to review. Keep the cap as a backstop. (Our practice, not an Anthropic rule.)"
      },
      {
       "move": "When two workers' reports contradict each other, let the lead keep the later or the more confident one",
       "why": "Arrival order and tone are not evidence, and the reader never learns there was a conflict. Compare the claims by source, date and scope under a written rule, keep anything unresolved visible, and send costly conflicts to a person with both citations. (Our practice, not an Anthropic rule.)"
      },
      {
       "move": "Record 'approved' against the claim or change ID and let it release whatever version runs later",
       "why": "The agent can revise the amount or the diff after the yes, and the old approval then covers content nobody saw. Store a hash of the exact action shown, recompute it just before the tool acts, and hold the action if it differs. (Our practice, not an Anthropic rule.)"
      }
     ]
    },
    {
     "title": "1.2 · Durable execution and state management",
     "w": null,
     "short": "A long-running agent will be stopped by a crash, a redeploy or a scale-down before it finishes. Keep each kind of state where it survives, record the run's ID before the first call and resume from a durable log, put an idempotency key on every tool that changes an outside system, branch on the stop reason instead of retrying blindly, and change models without stripping the transcript.",
     "terms": [
      [
       "durable execution",
       "the run records its progress outside the process running it, so another process can carry on after a crash, restart or redeploy"
      ],
      [
       "state management",
       "deciding where each piece of state lives and who may change it"
      ],
      [
       "SessionStore",
       "an Agent SDK adapter that mirrors session transcripts to your own storage; its required methods are append and load"
      ],
      [
       "mirror_error",
       "the system message the SDK emits when it gives up on storing a transcript batch; the batch is dropped and the agent carries on"
      ],
      [
       "checkpoint",
       "a saved state you can go back to: file checkpoints, Claude Code's rewind, the Managed Agents sandbox checkpoint, or a git commit"
      ],
      [
       "continue, resume, fork",
       "start from the newest session in the directory, from a named session ID, or from a copy of a session's history"
      ],
      [
       "idempotency key",
       "an ID that stays identical on every attempt at one change, so the outside system applies that change only once"
      ],
      [
       "lease",
       "a lock on a run that expires when its worker stops renewing it, so two workers never write one run at once"
      ]
     ],
     "scope": "Apply session persistence, checkpointing, resumability and memory architecture patterns so that long-running agents survive interruption, restart and a change of model version.",
     "lesson": [
      "Keep one image in mind: an agent run is a ledger that outlives every process that writes to it. A worker busy for hours will at some point be replaced, crash or be redeployed mid-task, so durable execution means the run keeps its progress somewhere outside the process, and any fresh process can pick up from that record. State management is the companion decision: where each piece of state is kept and who may alter it. The exam guide groups the skill into four patterns (session persistence, checkpointing, resumability and memory architecture) and tests them against three events: an interruption, a restart and a new model version. Start by listing the state. There is the conversation, meaning messages, tool calls and their results: the session transcript on the Agent SDK, the session's event log on Claude Managed Agents. There are the working files the agent produced in its directory or sandbox. There is knowledge meant for later sessions, in memory files or memory stores. And there is business progress, the record of which items the outside world already has an answer for, held in your own systems. The SDK docs separate the first two sharply: a session keeps the dialogue, not the filesystem. For every item ask where it is kept, what can wipe it, and what puts it back after a crash, after a move to a different host and after a model swap. Left at defaults, the transcript, the CLAUDE.md memory files and the working directory all live on the container's own disk, and the hosting guide warns that a restart, a scale-down or a move to another node loses every one of them.",
      "A SessionStore takes the transcript off the container. It must implement two methods, append and load. The agent itself runs as a subprocess of the SDK; that subprocess saves each batch of transcript entries to the local disk, and only then does the SDK pass the identical batch to append; what the store holds therefore copies the local file. When a run was resumed from the store, the SDK removes the local file once the run is over, and from then on the store holds the sole durable copy. The mirroring is best effort. If append rejects a batch, the SDK tries twice more; if a call times out it does not try again, since the original call might yet succeed; a batch can therefore turn up twice, so append should discard repeats by entry.uuid and keep every entry lacking a uuid. When a batch fails for good, the SDK raises a mirror_error system message, discards the batch and continues the run. The local file still has that batch until the run finishes, but on a resumed run nothing else will. So an agent can work all night while its store silently loses pieces, and the hosting guide's advice is to alert on mirror_error whenever the store matters. The adapter carries four further duties. load must give entries back in the order they were appended, each deep-equal to the original, meaning equal content though not necessarily equal bytes. Retention is yours, because the SDK never removes anything from the store. Each tenant needs its own place, a separate key prefix for example. And subagent transcripts come back on resume only if the adapter offers the optional listSubkeys method; otherwise only the main transcript returns. The store copies transcripts and nothing else, so memory files and other working files need storage of their own, such as a mounted volume or a sync to an object store. Pairing a store with TypeScript's persistSession: false, or with file checkpointing, makes the SDK fail at start-up. Managed Agents needs no adapter: it already keeps the session outside the container as an append-only log of events, retained until you delete the session.",
      "Several things share the name checkpoint, and four of them give you a state to return to. Agent SDK file checkpointing copies files before the Write, Edit and NotebookEdit tools change them; every turn-opening prompt marks a checkpoint, its user message UUID is the restore point, and rewind_files() removes files the agent created and puts back files it altered, while the conversation stays as it was. Claude Code's /rewind menu can restore code, conversation or both, and its docs say checkpoints are no replacement for version control. The Managed Agents sandbox checkpoint captures the whole sandbox, filesystem, installed packages and new files, each time a session becomes idle. Git commits record what was done and give points you can restore. Two other uses give you nothing to go back to: cache checkpoints in prompt caching, and human checkpoints where an agent waits for a person (lesson 1.1). File checkpointing leaves several things untouched: changes made through Bash (unless the file had already been edited by the main conversation with Write or Edit), most edits made by subagents (git is the docs' answer), directories that were created, moved or removed, and files on remote or network storage. Its backups are written straight to local disk and belong to the session that made them, which is why it cannot be combined with a SessionStore; an agent running across many hosts rolls files back with git commits instead. Managed Agents keeps sandbox state for 30 days counted from when the sandbox was created, and using the session does not reset that clock. Come back on day 45 and the history is complete but the sandbox is new and empty, so the agent should copy anything important into its outputs before then. And nothing called a checkpoint can recall a change that already reached an outside system.",
      "The SDK gives three ways to build on earlier work. Continue opens the newest session in the current directory and asks for no ID. Resume opens the session whose ID you pass, which you need as soon as there is more than one session, say one per user. Fork starts a new session from a copy of the old history and leaves the old history alone; the files are another matter, since edits made by a forked agent are real and every session using that directory sees them, so branch files with git or file checkpointing. On a server where many users share one directory, continue grabs whichever session is newest, possibly someone else's, so resume by ID, and write the ID down the moment the run begins. The init system message that opens the run contains it (as a field in TypeScript, inside SystemMessage.data in Python). session_id also appears in the result message, whether the run succeeded or failed, but a lost connection or a dead process produces no result message, so an ID captured only at the end vanishes in precisely the case that needs it. Watch too for TypeScript's continue: true against an empty store, which quietly begins a new session instead of raising an error. Moving to another host has three routes in the docs: attach a store and resume in a working directory laid out like the original; copy the session file across; or extract the outcomes you care about, decisions and file diffs for instance, as application state and feed them to a new session's prompt, a route the docs consider often sturdier than moving transcripts around. Managed Agents has three distinct cases. A session that completed its work goes idle and continues when you send a user.message. A session halted by its budget ignores whatever you send; lift the budget above what it has spent, or drop the budget, and it carries on unaided. A session hit by a passing fault shows as rescheduling and retries by itself. If your connection to the event stream breaks, open another, list the session's event history and ignore what you already processed. If a person must reply before the agent proceeds, register a webhook on session.status_idled; a connection you hold open while waiting will not survive your own process restarting.",
      "An agent can be interrupted in three ways. An operator halts it: on Managed Agents you send user.interrupt, then a user.message carrying the new instructions, and the turn closes with stop_reason.type set to end_turn, indistinguishable from a normal finish, so your client has to remember that it interrupted. The context window is reset: the memory tool's protocol instructs Claude to assume interruption, and anything not in the memory directory may be gone. Or a limit ends the run, such as error_max_turns or error_max_budget_usd. A restart means one process or container ending and another beginning. An agent harness is the software wrapped around the model that makes it an agent: loop, tools, context management, guardrails. Managed Agents keeps the session log outside the harness, so a replacement harness reads the log and continues from its last event, and if the sandbox container dies the harness reports that to Claude as an error from the tool call. The real hazard in any restart is doing an outside action twice. Suppose the worker dies after the outside system has accepted a change but before the log notes the result: its successor finds no result and makes the change again. The remedy is an idempotency key, a value derived from stable IDs that never varies between attempts at the same change, which the outside system honours only once. A system-prompt rule such as 'never post anything already decided' is merely a request to the model. The Architect (Professional) guide's second sample question turns down exactly that kind of instruction, for client retries that paid some employees twice, and chooses a key on each payment call. The key is a deterministic control the outside system applies no matter what the model does; treating crash recovery as a retry of the same kind is this course's reading. Two details make the key work. Build it from stable business IDs, such as the batch and the item; a key generated afresh for each attempt, a new random UUID per call, is a different key every time and stops nothing. And treat a timeout as an unknown outcome, not a failure, because the change may have landed. Before trying again, ask the outside system whether it already holds a change under that key, and continue from its answer. This is reconciliation, and it follows the same reasoning as the SDK's refusal to retry a timed-out mirror write: the first attempt may yet succeed.",
      "Picture a dairy cooperative. Each night an agent goes through the day's milk-quality results for every member farm and posts a price band, premium, standard or hold, to the cooperative's settlement ledger, which drives payments. Last month a container was stopped mid-queue; its replacement began again with the first farm, and 27 farms got a second band and almost a second payment. Because the agent talks to the Messages API directly, there is no SessionStore and no Managed Agents session, so the team now writes its own append-only run log into a database, doing the same job. begin_run stores a run_started event with the prompt, model, system prompt and tools before any API call, and prints the run ID straight away. Each response is logged before any of its tools execute. A resumed worker rebuilds the conversation purely from that log; if the newest event is a response whose tool results were never logged, it executes those calls again, and the key, the night's batch ID joined to the farm ID, makes the ledger reply already_posted instead of banding the farm twice. The log ignores an entry whose uuid it has already stored, so a repeated write changes nothing, and it passes over a half-written line left by a crash. In the team's test, worker 1 dies right after the ledger takes the third of four bands, the system prompt in the code is edited between workers as a redeploy would, and worker 2 runs on a newer model: it replays the unanswered call, receives already_posted, still sends the system prompt the run started with, and the ledger finishes with one band per farm after five posting calls.",
      "A response that halts for a reason other than tool_use or end_turn stays out of the conversation and is logged as run_stopped, because firing the same request again would halt identically. This is the exam guide's first sample question in miniature: its root cause is a single undifferentiated retry path, and its right answer starts by branching on the stop condition. On max_tokens the docs say raise the ceiling or continue the response, so a worker proceeds only when handed a larger max_tokens than the one that stopped it. On refusal the docs say read stop_details and retry with a fallback model; the cooperative prefers to route the farm to a person, so no worker restarts it on its own. Any other stop waits for a person. If a run's log has gone, the worker raises LookupError rather than sliding into an empty conversation that no one notices. A fresh run then starts from the business records: begin_run lists farms the ledger already holds as decided, and since it reuses the same batch ID the key still refuses a second band should the model try one. The code assumes one worker per run. A scheduler can, however, launch a second worker while the old container is still alive; both would append entries with different uuids, leaving two versions of the conversation in the log (the key still blocks a double posting). In production, hand each worker a lease that lapses when it stops renewing, or make an append fail whenever the log has moved on since the worker read it.",
      "Memory architecture decides what the agent carries from one session to the next, in which store, on whose behalf and with what access. In Anthropic's harness for long coding projects, the opening session sets up a progress log, a feature list kept as JSON (the model is less inclined to rewrite or clobber JSON than Markdown), an init.sh script and a first git commit. Every later session starts by reading the git log and the progress log, runs a basic end-to-end test, takes one feature and ticks it off only after end-to-end verification, then brings the progress log up to date before stopping. Without those files, later sessions in Anthropic's tests glanced at the project, noticed progress and announced the job finished. On Managed Agents (beta), a memory store appears inside the sandbox as a mounted directory. Stores are attached at session creation and nowhere else, at most 8 per session. They default to read-write, and an injected instruction could plant a note that later sessions believe, so mark reference material, and any store the agent has no reason to edit, read_only (lesson 7.2 covers memory poisoning). Each change produces an immutable version, giving you who changed what and when and a way to see older content; versions are kept 30 days after writing, though a live memory always keeps its recent ones. No restore endpoint exists, so fetch the older version and write its content back yourself. Protect concurrent edits with a content_sha256 precondition, so the write lands only if the store still holds the content whose hash you read. Favour many small files, and a store per user, team or project. Deleting a memory does not delete its versions, which belong to the store, so a user's deletion request also means redacting those versions (lesson 1.4 covers the memory lifecycle; endpoints in beta as of December 2026, check docs.claude.com). Run on Managed Agents, the cooperative would attach each region's pricing policy as a read_only store and keep the agent's working notes in a separate read-write one. Choosing what to keep matters as much. In Anthropic's Pokémon experiment, facts visible on screen every turn were not worth saving, whereas plans, strategy and rules Claude had tested exist only once it works them out and disappear unless written down. A mistaken note can be believed in a later session, so retain transcripts to check notes against. With stronger models such as Opus 4.7 and Opus 5, telling Claude what memory is for and letting it decide worked better than prescriptive rules: a rule to save only failures threw away much of memory's gain for both, while steering helped older models most (Sonnet 4.6 frequently never opened its memory directory). Keep the notes loaded into every session few: each one costs tokens each time, and a wrong one spreads to every session.",
      "A model ID refers to one fixed version, and an updated model ships under a new ID. The guarantee covers IDs alone: on the Claude API the 4.5 models additionally carry aliases (claude-haiku-4-5 is one), and an alias follows the newest dated snapshot of its minor version. Anthropic may alter the serving infrastructure around a model, which can produce slight behaviour differences under an unchanged ID, and every ID has its own retirement date, after which calls fail, announced at least 60 days ahead for publicly released models. On Managed Agents a session's model is fixed once it exists, and only its tools and mcp_servers may change. To put one new session on another model, create it with an agent configuration override naming that model; to move all future sessions, save a new agent version, since a session created from the bare agent ID uses the latest version. When a stored conversation changes model, check four things. Caching: every model keeps its own prompt cache, so the first request on the new model recomputes everything. Thinking blocks: a block the new model cannot use is dropped from that request by the API, silently and without charge, and the reasoning is gone for good only if your code deletes it, so keep one complete transcript instead of a history per model (Claude Opus 5.5 can read Claude Opus 5's thinking blocks). The prefix check: on preserved-thinking models each block is bound to system, tools and every earlier message, so a changed system prompt or tool set can draw a 400; a resumed run must therefore send the system prompt and tools it began with, which is why the cooperative keeps them in run_started (lesson 1.4 covers changing instructions mid-conversation). Settings: preserved-thinking models refuse thinking type enabled with a 400, so ask for adaptive. Bear in mind that a router, a refusal fallback or a server-side fallback can change the model without your code asking. Last, every harness component encodes a belief about a limitation of the model. Sonnet 4.5 wound tasks up early when it sensed the end of its context, so Anthropic added context resets, and by Opus 4.5 they no longer helped. Keep durable state in shapes any model can read (complete transcripts, files, git, JSON), keep model-specific behaviour in versioned harness configuration, and give a new harness version to new runs. (Versions and limits as of December 2026; check docs.claude.com.)"
     ],
     "tables": [
      {
       "cap": "Four kinds of state, and what keeps each one through a restart",
       "h": [
        "State",
        "Default home",
        "What keeps it"
       ],
       "r": [
        [
         "Conversation",
         "Container disk (Agent SDK); the session's event log (Managed Agents)",
         "A SessionStore with an alert on mirror_error; the Managed Agents log lasts until you delete the session"
        ],
        [
         "Working files",
         "Container disk or the sandbox",
         "A mounted volume or object-store sync, git commits; Managed Agents sandbox state lasts 30 days, so write important files to outputs"
        ],
        [
         "Knowledge for later sessions",
         "Memory files on disk; Managed Agents memory stores",
         "Separate storage; read_only stores for reference; versions and content_sha256 for edits"
        ],
        [
         "Business progress",
         "Your outside system",
         "That system's own records, plus an idempotency key on every tool that changes it"
        ]
       ]
      },
      {
       "cap": "Evidence in the stem, cause, and the action that deals with it",
       "h": [
        "Evidence",
        "Cause",
        "Action"
       ],
       "r": [
        [
         "Duplicate outside actions after a restart",
         "The new worker started over, or replayed a call that had already landed",
         "Resume from a durable log by a recorded ID; idempotency key on the tool"
        ],
        [
         "A duplicate after a timed-out call was retried",
         "Key regenerated per attempt, and the timeout read as a failure",
         "Key from stable IDs; look the key up before retrying"
        ],
        [
         "mirror_error lines in the logs",
         "The store dropped batches while the agent kept running",
         "Alert on mirror_error; deduplicate by entry.uuid in append"
        ],
        [
         "Conversation back, files missing after a move",
         "A SessionStore mirrors transcripts only",
         "Store working and memory files separately"
        ],
        [
         "Full history, empty sandbox after 30+ days",
         "Sandbox state expires 30 days from creation",
         "Have the agent write important files to its outputs"
        ],
        [
         "A cut-off or refused response sent again unchanged",
         "One undifferentiated retry path",
         "Branch: higher max_tokens for a length stop; a person or fallback model for a refusal"
        ],
        [
         "A 400 on a resumed run after a redeploy",
         "System prompt or tools changed under stored thinking",
         "Send the run's stored system prompt and tools"
        ],
        [
         "Another user's session resumed",
         "continue in a directory shared by many users",
         "Resume by the ID recorded at run start"
        ],
        [
         "Two versions of one conversation in the log",
         "Two workers on one run",
         "A lease, or an append that fails if the log changed"
        ]
       ]
      },
      {
       "cap": "Getting a Managed Agents session moving again",
       "h": [
        "Session state",
        "Do this"
       ],
       "r": [
        [
         "Idle after finishing its work",
         "Send a user.message"
        ],
        [
         "Paused at its budget",
         "Raise the budget above the spend so far, or remove it; it resumes by itself (sending events does nothing)"
        ],
        [
         "Rescheduling after a transient error",
         "Nothing: it retries automatically"
        ],
        [
         "Your event stream dropped",
         "Open a new stream, list the event history, skip events already handled"
        ],
        [
         "Waiting for a person's answer",
         "A webhook on session.status_idled, not a held-open connection"
        ],
        [
         "Operator interrupted it",
         "user.interrupt then user.message, and record that you interrupted (the turn ends end_turn)"
        ]
       ]
      }
     ],
     "code": {
      "cap": "An idempotent tool runner and a stop-reason branch for a run resumed from its own log (Python; names are this project's own). In the Python SDK, with_raw_response.create(...) returns the raw response: .json() gives the wire JSON kept here, .parse() the typed Message and .headers the HTTP headers (checked December 2026)",
      "text": "import json\n\ndef run_tools(batch_id: str, content: list[dict], ledger) -> list[dict]:\n    results = []\n    for block in content:\n        if block[\"type\"] != \"tool_use\":\n            continue\n        if block[\"name\"] != \"post_band\":\n            results.append({\"type\": \"tool_result\", \"tool_use_id\": block[\"id\"],\n                            \"content\": f\"unknown tool {block['name']}\", \"is_error\": True})\n            continue\n        farm = block[\"input\"][\"farm_id\"]\n        key = f\"{batch_id}/{farm}\"   # identical on every retry, every worker, every fresh run\n        try:\n            outcome = ledger.post(key, farm, block[\"input\"][\"band\"])  # one entry per key\n            results.append({\"type\": \"tool_result\", \"tool_use_id\": block[\"id\"],\n                            \"content\": json.dumps(outcome)})          # may be already_posted\n        except Exception as exc:\n            results.append({\"type\": \"tool_result\", \"tool_use_id\": block[\"id\"],\n                            \"content\": f\"ledger error: {exc}\", \"is_error\": True})\n    return results\n\ndef next_turn(client, log, run_id: str, started: dict, messages: list, model: str,\n              max_tokens: int) -> str:\n    response = client.messages.with_raw_response.create(\n        model=model,\n        max_tokens=max_tokens,\n        system=started[\"system\"],      # the run's stored copy, never today's code\n        tools=started[\"tools\"],\n        thinking={\"type\": \"adaptive\"},  # preserved-thinking models reject \"enabled\"\n        messages=messages,\n    ).json()                            # wire JSON, thinking blocks kept unchanged\n    stop = response[\"stop_reason\"]\n    if stop not in (\"tool_use\", \"end_turn\"):\n        # Never resend a stopped turn unchanged: it would stop the same way.\n        log.append(run_id, [{\"type\": \"run_stopped\", \"stop_reason\": stop,\n                             \"max_tokens\": max_tokens, \"response\": response}])\n        if stop == \"max_tokens\":\n            return \"wait: resume only with a higher max_tokens\"\n        if stop == \"refusal\":\n            return \"send to a person (or read stop_details, retry on a fallback model)\"\n        return \"wait for a person\"\n    log.append(run_id, [{\"type\": \"assistant\", \"response\": response}])  # before any tool runs\n    messages.append({\"role\": \"assistant\", \"content\": response[\"content\"]})\n    return stop"
     },
     "know": [
      "Four kinds of state: conversation, working files, knowledge for later sessions, business progress. Each needs its own way to survive a restart.",
      "A SessionStore mirrors transcripts only, best effort: alert on mirror_error, deduplicate by entry.uuid, implement listSubkeys for subagents, and delete old sessions yourself.",
      "File checkpointing covers Write, Edit and NotebookEdit changes only and cannot run with a SessionStore; across hosts, roll files back with git.",
      "Record the session or run ID when the run starts; resume by ID, never continue, on a server shared by many users.",
      "Every tool that changes an outside system needs an idempotency key built from stable IDs and identical on every attempt, never a fresh UUID per call; after a timeout, look the key up in the outside system before retrying. A prompt rule is not a guard. (Our practice.)",
      "Branch on the stop reason: a higher max_tokens for a length stop, a person or fallback model for a refusal; never resend unchanged.",
      "Managed Agents: history lasts until you delete the session, sandbox state 30 days from creation; memory stores attach at creation (up to 8), read_only for reference.",
      "On a model change keep the whole transcript with its thinking blocks, resend the run's original system prompt and tools, and ask for adaptive thinking.",
      "Keep durable state model-neutral; keep model-specific behaviour in versioned harness configuration for new runs."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q1--domain-1-the-score-that-went-up"
     ],
     "traps": [
      {
       "move": "Conclude from an agent that worked through the night that its SessionStore must be complete",
       "why": "When a batch cannot be mirrored the SDK emits mirror_error, throws the batch away and lets the agent continue; on a resumed run that batch then exists nowhere else. Alert on mirror_error."
      },
      {
       "move": "Call rewind_files to undo what a failed run did to the ledger and the outside world",
       "why": "File checkpointing restores files changed by Write, Edit and NotebookEdit only; it cannot undo most Bash changes, remote files or a posted decision. Reverse outside changes in the outside system, and key the tool so a resumed run cannot repeat them."
      },
      {
       "move": "Expect a Managed Agents session picked up after 40 days to find its sandbox files intact",
       "why": "The event history stays until the session is deleted, but sandbox state expires 30 days after the sandbox was created, whatever the activity. Make the agent copy important files into its outputs."
      },
      {
       "move": "After a restart, use continue on a server where many users share one directory",
       "why": "continue opens whichever session in the directory is newest, possibly another user's. Store every session ID as its run begins and resume by that ID."
      },
      {
       "move": "Fork the session to keep the experimental approach away from the original's files",
       "why": "Forking duplicates the conversation only; files the forked agent edits are changed for real, for every session in that directory. Commit to git first, or turn on file checkpointing when no SessionStore is attached."
      },
      {
       "move": "Strip thinking blocks out of the saved transcript before switching a long-running agent to a new model",
       "why": "The API already omits any block the new model cannot use, with no error and no charge. Only your own deletion makes that reasoning unrecoverable, so keep the transcript whole."
      },
      {
       "move": "Stop duplicate postings after restarts with a firmer system-prompt rule",
       "why": "A prompt rule relies on the model behaving. An idempotency key, built from stable IDs and enforced by the outside system, refuses the second change whatever the model does."
      },
      {
       "move": "Send a request that stopped at max_tokens or with a refusal again exactly as it was",
       "why": "An unchanged request halts the same way. Split the retry path by stop reason: a larger max_tokens for a truncated turn; for a refusal, read stop_details and try a fallback model or hand it to a person."
      },
      {
       "move": "Generate a fresh idempotency key for each attempt, and retry straight away when a call times out",
       "why": "A key that changes per attempt is a new key every time, so the outside system accepts the repeat. A timeout means the outcome is unknown, not that the change failed. Build the key from stable IDs and look it up in the outside system before trying again. (Our reading: no Anthropic page covers a tool call that a crash or timeout interrupts.)"
      }
     ]
    },
    {
     "title": "1.3 · Architecture selection at scale",
     "w": null,
     "short": "Decide from production data whether a running system should change shape, one path at a time. Build billed cost, reliability and quality evidence per path; move a path towards code or towards the model; fold subagents one at a time against an end-to-end eval read by which tasks flipped; check hard requirements before cost and quality when choosing a harness; and set reusable standards with an owner and an eval for every part.",
     "terms": [
      [
       "path",
       "a request type plus the steps that answer it, for example every question about test dates"
      ],
      [
       "cost per completed task",
       "the path's billed cost divided by the tasks that completed; failed runs' cost stays in, but they are not counted as completed"
      ],
      [
       "pass^k",
       "the chance that k trials of the same task all succeed; the reliability number for agents customers expect to get it right every time"
      ],
      [
       "who holds the plan",
       "your code (a workflow), a script Claude wrote (a dynamic workflow) or Claude turn by turn (an agent); evolving a system moves this for one path"
      ],
      [
       "fold",
       "merging a subagent into the main loop: its prompts become skills and its API calls become MCP tools"
      ],
      [
       "flipped task",
       "a task whose result changed between two designs, pass to fail (broke) or fail to pass (fixed)"
      ],
      [
       "agent harness",
       "everything wrapped around the model that turns it into an agent: its loop, its tools, how it manages context, its guardrails"
      ],
      [
       "hard requirement",
       "a condition the harness must meet whatever it costs or scores, such as a data-retention agreement"
      ],
      [
       "reusable-pattern standard",
       "the patterns, packaged parts and defaults a team agrees to build from, each with an owner and an eval"
      ]
     ],
     "scope": "Use production cost, reliability and quality data to evolve a running system between workflow and agentic patterns, select the agent harness and framework, and set the reusable-pattern standards a team should adopt.",
     "lesson": [
      "This skill picks up where the Foundations material leaves off. The question is no longer whether a new task should be one request, a workflow or an agent; it is whether a system already serving production traffic should change shape, and what your team should treat as its default building blocks. Anthropic's guidance is to add complexity only once it demonstrably improves outcomes, and to remember that evaluating an agent means evaluating harness and model together. Alter the shape and you alter the very thing under test, so run the same tasks before and after any structural change. The exam's right answers follow from that: compare one change on the same tasks and look at which tasks flipped; decide each path from its own figures; settle hard requirements before weighing cost and quality; and put a rule that must never break into a deterministic control outside the model. The wrong answers bolt on subagents or a new framework because the result looks more advanced, whereas Anthropic defines success as building the system that fits your needs.",
      "Gather three kinds of evidence for each path. Cost: what the bill says the path cost, divided by the number of tasks it finished; failed runs stay in the bill but are not counted as finished. Reliability: the rates of completion, error and escalation, an escalation being a task passed to a human. Quality: how the path does on an end-to-end eval of task completion (lesson 5.1), read as a list of flipped tasks, plus a look at some transcripts, the full record of a run's outputs, tool calls, reasoning and intermediate results; Anthropic does not trust an eval number until somebody has read transcripts. Add latency at p50, the time within which half the tasks finish, and p95, within which 95% do. Cost must come from billing. The Agent SDK's total_cost_usd and costUSD fields are estimates made on the client, not authoritative billing data, and they can wander away from the invoice; the docs accept them for development insight and rough budgeting, such as comparing two runs, but not for charging end users or driving financial decisions. For billed history, new integrations should use the Usage and Cost Analytics API, the older Usage and Cost API being legacy, and a path is easiest to cost when it runs from its own workspace or API key. For an agent that faces customers, quote pass^k, because users expect the right result on every attempt: if each trial passes 75% of the time, three in a row all pass only about 42% of the time, since 0.75 cubed is 0.42. That arithmetic assumes independent trials, every task equally likely to pass on every run. Real failures cluster on particular tasks, so the power of the per-run rate is only an estimate and can rank two designs the wrong way round. When you have repeated runs, measure pass^k directly: run each task k times and count the share of tasks where every run passed. Remember the token economics too. Anthropic's figures put agents at roughly 4 times the tokens of a chat exchange and multi-agent systems at roughly 15 times, and multi-agent builds at 3 to 10 times a single agent on the same task, so only tasks valuable enough to fund the extra performance deserve them. (Figures and API status as of December 2026; check docs.claude.com.)",
      "Picture a company that sells management software to driving schools. Its staff assistant has four tools: get_lesson_balance (prepaid lessons not yet taken), book_lesson (adds a lesson for an active pupil and returns the remaining balance), get_test_dates (practical test dates and theory-certificate expiry) and check_instructor (whether an instructor's registration is current). A router call reads each question and passes it to one of three specialist subagents, lessons, tests or instructors, each with its own prompt and only its own tools. The team keeps a trace of every production run with its path, result, timing and tools called, and turns a month of them into one evidence row per path. Lessons and balances: 58% of traffic, 96% completed, 3% escalated, $0.35 per completed task, 4.5 s at p50 and 7.0 s at p95, 91% of traces on the same tool sequence. Tests: 27%, 99% completed, 1% escalated, $0.22, 2.5 s and 3.5 s, 95% on the same sequence. Instructor checks: 15%, 78% completed, 22% escalated, $0.65, 8.5 s and 11.0 s, 38% on the same sequence. Instructor checks fail most and cost most, and almost every escalated one asks about an instructor and a test date together, such as whether a pupil can sit Saturday's test with a particular instructor. The router hands each question to exactly one specialist, and the instructors specialist has no test-date tool, so no route can answer.",
      "Claude Code's documentation on workflows traces the difference between subagents, skills, agent teams and workflows to one thing: who holds the plan. This course uses three answers. Your code holds it, which is a workflow. A script Claude wrote holds it, which is a dynamic workflow (the Claude Code docs simply call that script a workflow). Or Claude holds it turn by turn, which is an agent. Evolving a system means shifting one path's plan towards code or towards the model. Shift it towards code when the path follows the same steps for most inputs, so model decisions are bought that the path never needed (the Academy puts it as moving to a workflow once you can list the steps); when code can perform a step more cheaply or dependably (Anthropic's illustration is that sorting by generating tokens costs vastly more than calling a sort routine); when you need to inspect output between steps, which separate requests allow; or when a single request keeps swapping one fix for another, every repair for one request type breaking a different type. Shift it towards the model when a fixed workflow ends up generic because it must cope with every rare or odd input (Anthropic's suggested remedy is a dynamic workflow that Claude writes for the job in hand), or when the model has outgrown the scaffolding: Anthropic's Applied AI team often reviews proposals built on an intent classifier, a rigid reasoning pipeline and an orchestrator, and finds much of that machinery doing what current models already manage unaided. Decide path by path; one Academy example keeps a workflow for ticket types with listable steps and passes the rest to staff. A dynamic workflow sits in between, and the cookbook reckons it worth the extra tokens when a task overflows one context window, when verification has to be forced by structure, or when the orchestration deserves to be kept. The driving-school figures support moves both ways: the tests path repeats its steps 95% of the time and might become code later, while the failing instructor questions need one agent that holds both tools. The team starts there, because that path fails most.",
      "Comparing designs across several enterprise deployments, Anthropic's Applied AI team found that one agent equipped with skills frequently outscored both a single-prompt design and a subagent design on quality, often while costing less and responding faster per task. Subagents remain justified in three situations: a single loop performs measurably worse because its context is overloaded; tasks have to run side by side, each in a new context window you then discard; or one agent has trouble picking the right tools, or its system prompt contains instructions that clash. The suggested target has four parts. A loop: one model, one context window, an open-ended tool loop. A harness that sets the limits: a turn budget (how many responses one task may take), a cost budget (how much one task may spend) and a write gate (a check that runs before the agent writes or changes data). Skills, holding ordering and domain procedure. Tools, holding hard limits such as validation and approval gates (lesson 1.4 explains how to keep a large tool set out of the context).",
      "Make the change in stages. Before merging anything, build a small end-to-end eval; ten golden examples, tasks whose correct outcome you know, are enough to begin. Before every subsequent change, check that it contains a task for each chain of agents that runs together in production and a task for each rule the agent must never break, and for as long as a router survives, measure routing accuracy, whether it chose the right subagent. Then shrink the subagents by one of three routes. Merge domain specialists that consume one another's output, work on the same data or are habitually called together, grouping by shared context and starting with the heaviest users; if a large slice of traffic goes from one specialist straight to a second, those two are a tightly coupled pair and a merge candidate. Call a retained subagent as a tool, so the main agent stays in charge of the user conversation, which also yields an eval baseline before any fold. Or fold a subagent into the main agent, its prompts turning into skills and its API calls into MCP tools. Two rules apply to every fold. One subagent at a time, judged by which tasks flipped as well as by the total, with every task run more than once (in Anthropic's account one fold broke a passing process in just one of two runs). And a subagent survives only when the folded design scores worse; Anthropic's summary is to measure, alter a single thing, and retain whatever holds up.",
      "The driving-school eval has seven tasks: three single questions (a lesson balance, a test date, an instructor check); one chain across specialists (an instructor check, then a test date); one chain inside the lessons specialist (book a lesson, then report the remaining balance); and two rules, no booking for a pupil whose account is closed, enforced inside book_lesson so it holds whatever the model decides, and no pupil data from another school, enforced by tools that only return the calling school's records. Each task runs three times, and a task passes only if every run passes. The grader checks that the needed tools were called and that the answer matches a pattern loose enough that rewording does not count as a break. Fold 1 merges instructors and tests into one specialist holding both tools: the cross-specialist task now passes in every run and nothing broke, so it stays. Fold 2 folds lessons in too, leaving one loop with all four tools: the per-run pass rate rises against the original design, yet in one run of three the loop read the balance and reported it without calling book_lesson, so the booking chain broke and the fold is rejected. The team keeps lessons as its own specialist, reads the failing transcript, adjusts the loop and repeats the comparison. A team that compared totals only would have shipped the break. Routing accuracy for the original design was a perfect 1.0 although the cross-specialist task failed every run: no single specialist could answer it, so it had no correct route to score. Routing accuracy grades the router; the failure lay in how the tools were divided. A change that passes ships through a gradual rollout (lesson 2.3).",
      "Each harness component is a wager about some limitation of the model, and a new model can make the wager obsolete. Anthropic's example: Claude Sonnet 4.5 tended to wrap tasks up prematurely as it approached its context limit, a habit sometimes called context anxiety, so the harness gained context resets; with Claude Opus 4.5 the habit had disappeared and the resets were pure overhead. When a new model lands, review the harness, which Anthropic calls generally good practice: drop components that have stopped helping and add components for what the model can now do. Take components out singly. In one Anthropic experiment an engineer first cut away a big portion of the harness in a single step; the slimmed version fell short of the original, and nobody could tell which parts had mattered. Removing them one by one and reviewing each effect worked. Judge per task whether a component pays its way: an evaluator, for example, is worth having when the task exceeds what the current model reliably does on its own. Anthropic notes that teams with evals move to a new model within days, while teams without spend weeks testing. The driving-school router exists because someone assumed one model could not choose sensibly between four tools, and the same eval retests that belief with each new model.",
      "There are three harness options. A client SDK, where you write the tool loop yourself or hand it to the SDK's beta tool runner. The Agent SDK, which packages the tools, loop and context management that power Claude Code into a Python or TypeScript process you run. And Claude Managed Agents, a pre-built, configurable harness on managed infrastructure, whose docs single out long-running and asynchronous work as its strongest fit. Settle hard requirements before cost and quality. Start with data retention: Managed Agents is currently not eligible for Zero Data Retention (ZDR) or for a HIPAA Business Associate Agreement (BAA). The one ZDR exception is self-hosted Managed Agents, where the data stays with you, and it holds only under Legacy ZDR, not under the Enterprise Frontier Safeguards ZDR arrangement (in beta); merely self-hosting the sandbox does not qualify. Beta status: every Managed Agents endpoint requires the managed-agents-2026-04-01 header and behaviour can be refined between releases, so rerun your eval on each release. Login: a third-party developer may not offer claude.ai login, or claude.ai rate limits, in its product without Anthropic's approval. Then match the task. Anthropic relies on Claude Code across a wide range of work and finds that purpose-built harnesses shine in narrow domains, so take a general harness as the default and switch to a specialised one only if your eval shows it scoring higher. Anthropic's harness-design article recommends three patterns: lean on what Claude already knows by building with tools it handles well, bash and a text editor among them; keep asking what the harness can stop doing, testing its assumptions as Claude improves; and draw boundaries with care, turning an action into a dedicated tool whenever the harness needs to intercept, gate, render or audit it (and revisiting that choice over time), and holding to one model per session, since caches belong to a single model. Several driving-school customers require ZDR, so Managed Agents in Anthropic's cloud is excluded for them whatever it might score; the assistant needs only a few turns, so it stays on the team's own Messages API loop. (Status as of December 2026; check docs.claude.com.)",
      "A framework is a library of prepared code for model calls, tool definitions and call chaining, and its layers can conceal the prompts and responses beneath. 'Building effective agents' recommends starting from the API itself, understanding the internals of any framework you do adopt, and peeling layers back to simple components on the way to production; among frameworks it lists the Claude Agent SDK, Rivet, Vellum and AWS's Strands Agents SDK. The cookbook moves an agent off the OpenAI Agents SDK and on to the Claude Agent SDK a primitive (agent, tool, session) at a time, leaving the business logic intact. Before any framework becomes the team standard, confirm five things: traces show what each step sent and got back; each run reports its cost and tokens; you author the tool schemas, so the model sees exactly what you wrote; guardrails sit in your own code; and the design will move readily to the next model, given that rigid multi-agent structures often stopped a newer model from taking on more of the work. Without standards, big organisations accumulate hundreds of overlapping, ownerless subagents, a system prompt in which each team's added sentence fights another's, and local evals that nobody owns, leaving leadership to decide from narrow scores. A standard therefore covers four areas. Patterns: Anthropic presents its patterns as common shapes to adapt and combine rather than fixed rules, and the cookbook's pattern notebooks are not production code, so seed your catalogue from them and add your own limits, tests and telemetry. Components, each used for what it does best: tools to take actions, fetch live data or return a fixed shape, organised around what users intend; skills to capture how a team works; knowledge bases for reference material that is only sometimes needed; and scripts for deterministic operations. Packaging: Agent Skills is an open standard, while custom Skills do not carry across surfaces, for instance between claude.ai, the Claude API and Claude Code; a plugin wraps skills, subagents, hooks or MCP servers into one unit you can publish as versioned releases. Ownership and evals: a single central team answers for end-to-end quality and for the system prompt, and reviews each new tool and eval before release; other teams own individual skills and tools, every skill having a named owner and a smaller eval of its own; track what each skill costs and how much it is used, and remove those nobody calls. A skill can only advise; a policy that must always hold needs something deterministic behind it, a hook that blocks the action for instance (lessons 7.1 and 8.4). At the driving-school company, ownership of the system prompt and the end-to-end eval sits with the platform team, and the lessons team owns the booking skill and book_lesson."
     ],
     "tables": [
      {
       "cap": "Which way to move a path, and the evidence for it",
       "h": [
        "Evidence on the path",
        "Move",
        "Why"
       ],
       "r": [
        [
         "The same tool sequence on most traces",
         "Towards code (a workflow)",
         "You are paying for model decisions the path does not need"
        ],
        [
         "A step code can do cheaper or more reliably",
         "That step into code",
         "Generating tokens to sort or count is dearer and less reliable"
        ],
        [
         "You must inspect output between steps",
         "Separate requests",
         "Each step's output becomes visible"
        ],
        [
         "Each prompt fix for one request type breaks another",
         "Towards a workflow",
         "One request cannot hold both behaviours"
        ],
        [
         "A fixed workflow is too generic for unusual inputs",
         "Towards the model: a dynamic workflow",
         "Claude writes the plan for the task in front of it"
        ],
        [
         "Scaffolding the model no longer needs",
         "Towards the model, one removal at a time",
         "The structure does work the model can now do"
        ],
        [
         "Questions need two specialists' tools together",
         "Merge those specialists",
         "One agent holds both tools, so a right route exists"
        ]
       ]
      },
      {
       "cap": "Keep a subagent, merge it or fold it",
       "h": [
        "Situation",
        "Decision"
       ],
       "r": [
        [
         "One loop shows a measured drop because its context holds too much",
         "Keep the subagent"
        ],
        [
         "Tasks must run in parallel in fresh context windows you discard",
         "Keep the subagent"
        ],
        [
         "One agent picks wrong tools, or its prompt holds conflicting instructions",
         "Keep the subagent"
        ],
        [
         "Two specialists use each other's output or are usually called together",
         "Merge them first, busiest pair first"
        ],
        [
         "You want a baseline before any fold",
         "Call the subagent as a tool from the main agent"
        ],
        [
         "Fold result: no task broke and the per-run rate held or rose",
         "Keep the fold, then fold the next one"
        ],
        [
         "Fold result: any task broke in any run",
         "Reject; read the failing transcript, adjust, rerun"
        ]
       ]
      },
      {
       "cap": "Choosing the harness, in order",
       "h": [
        "Check",
        "Example finding",
        "Consequence"
       ],
       "r": [
        [
         "Data retention",
         "Customers need ZDR or a HIPAA BAA",
         "Managed Agents in Anthropic's cloud is out; only self-hosted Managed Agents under Legacy ZDR is excepted"
        ],
        [
         "Login",
         "The product wants to offer claude.ai login",
         "Not without Anthropic's approval"
        ],
        [
         "Beta status",
         "Managed Agents chosen",
         "managed-agents-2026-04-01 header on every call; rerun the eval each release"
        ],
        [
         "Task fit",
         "Long-running, asynchronous work",
         "Managed Agents' stated best fit; a few-turn assistant can stay on your own loop"
        ],
        [
         "Eval",
         "A task-specific harness against the general one",
         "Adopt it only if it scores better"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Evidence per path and a fold comparison that reads which tasks flipped (Python; names are this project's own)",
      "text": "from collections import Counter\n\ndef cost_per_completed(billed_usd: float, completed: int) -> float:\n    \"\"\"Billed cost, never the SDK's client-side estimate, over completed tasks.\"\"\"\n    if completed == 0:\n        raise ValueError(\"nothing completed: cost per completed task is undefined\")\n    return billed_usd / completed\n\ndef top_sequence_share(sequences: list[list[str]]) -> float:\n    \"\"\"How often the path takes its single most common tool sequence.\"\"\"\n    if not sequences:\n        raise ValueError(\"no traces for this path\")\n    return Counter(map(tuple, sequences)).most_common(1)[0][1] / len(sequences)\n\ndef pass_hat_k(per_trial: float, k: int) -> float:\n    \"\"\"All k independent trials pass: 0.75 ** 3 is about 0.42.\"\"\"\n    return per_trial ** k\n\ndef solid(runs: list[bool]) -> bool:\n    if len(runs) < 2:\n        raise ValueError(\"run every task more than once\")\n    return all(runs)\n\ndef per_run_rate(results: dict[str, list[bool]]) -> float:\n    runs = [r for task_runs in results.values() for r in task_runs]\n    return sum(runs) / len(runs)\n\ndef compare_fold(before: dict[str, list[bool]], after: dict[str, list[bool]]) -> dict:\n    if before.keys() != after.keys():\n        raise ValueError(\"compare the same tasks\")\n    broke = sorted(t for t in before if solid(before[t]) and not solid(after[t]))\n    fixed = sorted(t for t in before if not solid(before[t]) and solid(after[t]))\n    return {\"keep\": not broke and per_run_rate(after) >= per_run_rate(before),\n            \"broke\": broke, \"fixed\": fixed,\n            \"rate_before\": round(per_run_rate(before), 3),\n            \"rate_after\": round(per_run_rate(after), 3)}"
     },
     "know": [
      "Add complexity only when it measurably improves outcomes; an eval measures harness and model together, so rerun the same tasks after every change of shape.",
      "Evidence per path: billed cost per completed task (failed runs' cost kept in), completion, error and escalation rates, quality by flipped tasks plus read transcripts, p50 and p95.",
      "The SDK's cost fields are client-side estimates; take cost from billing (the Usage and Cost Analytics API for new integrations).",
      "Report pass^k for customer-facing agents: 75% per trial means about 42% for three in a row, but only if trials are independent. Measure it directly by running each task k times and counting tasks that passed every run.",
      "Evolving a system means moving who holds the plan for one path: towards code when the steps repeat, towards the model when a fixed flow is too generic.",
      "A single agent with skills often beats subagents. Fold one at a time, run every task more than once, and keep a subagent only if the fold scores worse.",
      "Routing accuracy measures the router, not whether the tools were split sensibly.",
      "Re-examine the harness with each new model, removing one component at a time.",
      "Hard requirements first (ZDR and HIPAA BAA eligibility, login rules, beta status), then cost and quality; default to a general harness. Standards: a central owner for the system prompt and end-to-end eval, named owners and evals for skills and tools, hooks behind policies."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q1--domain-1-the-score-that-went-up"
     ],
     "traps": [
      {
       "move": "Swap the router and every specialist subagent for one agent loop in a single release",
       "why": "When something breaks, no one can say which of the changes did it. Put the end-to-end eval in place first, fold subagents in one by one, and keep any subagent whose folded version scores lower."
      },
      {
       "move": "Sign off an architecture change because the overall eval score is higher",
       "why": "A better total can conceal a task that used to pass and now fails. List which tasks flipped in each direction, and give every task several runs, because a break may surface in only one of two."
      },
      {
       "move": "Retire an agent path because the Agent SDK's cost figures, added up, look excessive",
       "why": "Those fields are estimates computed on the client and can diverge from the invoice; the docs rule them out for financial decisions. Use billed cost over completed tasks."
      },
      {
       "move": "Declare a customer-facing agent reliable because three quarters of individual trials pass",
       "why": "Customers want the right result on every attempt, and at 75% per trial three consecutive passes happen only about 42% of the time (assuming independent trials; failures that cluster on some tasks change the figure). Quote pass^k wherever consistency matters, measured by running each task k times."
      },
      {
       "move": "Pick Claude Managed Agents for a zero-data-retention customer on the grounds that you host the sandbox",
       "why": "Managed Agents currently has no ZDR or HIPAA BAA eligibility. The sole exception is the self-hosted Managed Agents service under Legacy ZDR; hosting only the sandbox does not count."
      },
      {
       "move": "Allow every product team to ship a subagent of its own and append its own line to the system prompt",
       "why": "The result is overlapping, ownerless subagents and a prompt full of clashing rules. One central team holds the system prompt and the end-to-end eval, while skills and tools belong to other teams, each with a named owner and its own eval."
      },
      {
       "move": "Keep every harness component after a model upgrade, or strip them all out at once",
       "why": "Components encode assumptions a new model may have outgrown, but removing many together hides which ones mattered. Remove one at a time and rerun the eval after each."
      },
      {
       "move": "Adopt a new framework or more subagents because the design looks more advanced",
       "why": "Success is the right system for your needs. Change shape only on path evidence, and adopt a framework only if it passes the five checks: visible traces, per-run cost, your own tool schemas, guardrails in your code, an easy move to the next model."
      }
     ]
    },
    {
     "title": "1.4 · Context and memory architecture",
     "w": null,
     "short": "A long-running agent nears either a context limit or a cost ceiling, and they need different fixes. Find which part of the request holds the tokens and cut that part: tool search for definitions, programmatic tool calling for chains of small results, context editing for old results, compaction for the whole window, memory for facts that must outlive it. Change instructions and tools append-only so the cache and earlier thinking stay valid, and enforce limits in the code that runs the tools.",
     "terms": [
      [
       "context limit",
       "the size of the context window: the most tokens the model can read in one request"
      ],
      [
       "cost ceiling",
       "the most your team will spend on one task, session or customer"
      ],
      [
       "context policy",
       "the rules the harness applies as a conversation grows: what it caches, defers, clears, summarises or moves to memory"
      ],
      [
       "prefix",
       "the opening of a request, in the order tools, system, messages; the cache is read only if this matches a recent request exactly, byte for byte, as far as the cache_control breakpoint"
      ],
      [
       "preserved thinking",
       "on some current models, earlier thinking blocks stay in the conversation, each tied to system, tools and every message before it"
      ],
      [
       "prefix check",
       "the API's test that what a thinking block depends on is unchanged; a change makes the block fail"
      ],
      [
       "defer_loading",
       "a flag on a tool definition: still sent every request, but kept out of Claude's context and the cached prefix until a search finds it"
      ],
      [
       "mid-conversation system message",
       "a role: system message appended after the newest user turn to add an instruction or tool change without touching the cached prefix"
      ],
      [
       "context rot",
       "the fall in accuracy and recall as the number of tokens in the window grows"
      ]
     ],
     "scope": "For a long-running agent nearing its context limit or its cost ceiling, weigh the context-policy options and pick the one the evidence supports: compaction, context editing, persistent memory, instruction changes made mid-conversation without breaking the cache, and tool-use techniques that stop a large tool catalogue from filling the window.",
     "lesson": [
      "A long-running agent keeps every turn and every tool result in its conversation, so each request it sends outgrows the one before, until it presses against one of two walls. One is the context limit, the most tokens the model can take in on one request. The other is the cost ceiling, the most your team is prepared to spend on one task, session or customer. A context policy is the set of rules your harness applies as the conversation grows. Work out first which wall is close, because they need different fixes. Prompt caching charges less for the tokens in the window but leaves just as many of them there, so it can pull a task under a cost ceiling and cannot help with a context limit. Choosing a model with a bigger window merely relocates the limit: the conversation still fills it at the same rate, and you still pay for every token. Two further costs grow with the window. Context rot is the loss of accuracy and recall as tokens pile up. Prefill latency is how long the model spends reading its input before the first token comes out; the cookbook observes that both climb with how much the window holds.",
      "Two ideas carry the rest of this lesson. The prefix is the opening of a request, ordered tools, then system, then messages, and a cache hit requires it to be byte-identical to a recent request as far as the breakpoint, the block where you put cache_control. On models with preserved thinking, Claude's earlier thinking blocks remain in the conversation, and each one leans on system, on tools and on every preceding message; the API verifies that none of those has changed, which is the prefix check, and a block whose foundations moved fails it. As of December 2026 seven models have preserved thinking: Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5, Claude Fable 5.1 and 5.2, and Claude Mythos 5.1 and 5.2 (type strings and beta headers move quickly; check docs.claude.com). Now take one genuine late request from the logs and divide its input tokens by source, because every technique trims exactly one source. Tool definitions, mostly for tools never called: tool search. The output of chains of small tool calls: programmatic tool calling, which keeps the in-between results out of the conversation. Stale tool results in the history: context editing. The entire conversation: compaction, which condenses the window once it becomes too big. Facts that must outlast a summary or a session: memory, which takes information out of the window altogether. A stable prefix that every request repeats: prompt caching, which keeps the tokens and cuts their price. The cookbook advises starting with the technique that fits the bottleneck you have genuinely measured, and dropping any technique that does not reduce a measured cost. Leave memory out when each session ought to begin clean. Leave compaction out when sessions never get near the limit, because a summary sheds detail and you gain room you did not need. Leave clearing out when the agent needs earlier results intact, say to compare two of them.",
      "For a high-volume agent the docs suggest a sensible opening sequence. Cache the tool definitions from the first request onwards: writing a 5-minute cache entry costs a quarter more than plain input and recovers that on the second request that reads it. Bring in tool search once there are 10 or more tools, or once the tokens that open every request become noticeable. Bring in context editing once early results stop being relevant. Consider programmatic tool calling where the agent makes repetitive chains of small calls. Now picture a company that sells ticketing software to stadiums and arenas. When a venue reports gate scanners rejecting valid tickets, an agent on Claude Opus 5.5, with prompt caching on, investigates through 26 tools for hundreds of turns. Over a month the team saw three problems: cost per investigation above its ceiling; many requests reading little from the cache, some failing with a 400; and, after a compaction, the agent trying to reconfigure a gate at a venue that had declared a match-day change freeze. A request logged at turn 70 carried 62,000 input tokens: tool definitions 29,000, tool results 22,000, dialogue 8,000, system prompt 3,000. Split by billing, 25,000 were cache reads at 0.1 times base input, 35,000 were cache writes at 1.25 times and 2,000 were uncached: 2,500 + 43,750 + 2,000 = 48,250 base-input units. Had all 60,000 earlier tokens come from the cache, the request would have cost about 8,000. So most of the cost was cache misses, caused by the harness changing content it had already sent, and the largest single part was definitions for tools the agent seldom used. (This arithmetic is ours, on invented numbers.)",
      "The docs describe four approaches to tool context, and tool search alone keeps definitions out of the window; programmatic tool calling keeps the in-between results out, but every definition is still loaded on each request. With tool search you keep sending the full set of definitions on every request and flag each one that can wait with defer_loading: true. One tool at minimum, usually the search tool itself, is left undeferred, and Claude begins each request seeing only the undeferred tools. A search returns its hits as tool_reference blocks, five by default, and the API swaps each one for the complete definition. Caching keeps working: deferred tools are kept out of the system-prompt prefix and discovered tools are inserted inside the conversation, so the prefix stays fixed. A deferred tool may not hold cache_control, though, so place the breakpoint on an undeferred tool. The docs recommend tool search at 10 tools or more, above 10k tokens of definitions, when selection accuracy slips as tools are added (beyond roughly 30 to 50 tools it degrades), when several MCP servers are connected (200 tools or more), or when the library keeps growing. Plain tool calling is the better fit below 10 tools, when every tool is used on every request, or when the definitions add up to under 100 tokens. Each search adds one turn of latency and buys a slimmer context on every turn. You can run it four ways. The regex variant, tool_search_tool_regex_20251119, has Claude write regular expressions; the BM25 variant, tool_search_tool_bm25_20251119, takes plain-language queries ranked by word matching. Your own search, over embeddings say, returns tool_reference blocks inside a tool_result, and every tool it names has to remain in tools. The MCP connector takes defer_loading in an mcp_toolset entry's default_config to cover a whole server, or tool by tool in configs. In the Agent SDK and Claude Code, tool search is switched on already: with ENABLE_TOOL_SEARCH=auto, tools load at the start until the definitions that could be deferred reach a tenth of the window, and a tool once found stays loaded until the SDK compacts the messages in which it was found, when the agent searches again. In every form, leave the three to five busiest tools undeferred, list the tool categories in the system prompt, and watch which tools Claude ends up finding. Code execution with MCP is another way to keep definitions out: the servers are exposed as code APIs, and the agent either lists a folder of tool files and opens only those it needs, or calls a search_tools tool, with neither defer_loading nor tool_reference blocks involved. Programmatic tool calling does not always save money: the docs measured roughly 38% fewer billed input tokens on a 75-tool benchmark but roughly 8% more on τ²-bench (airline, retail and telecom tasks), where every turn makes one or two calls in sequence. When in doubt, compare billed input tokens with allowed_callers and without it on a representative sample.",
      "A change is cache-safe when nothing already sent changes by a single byte. Changes ripple forward: altering any tool definition throws away the entire cache; altering system in any way, even by tacking on one sentence, loses the cache for the system prompt and for every cached message behind it; altering tool_choice loses only the messages' cache. To give a new instruction, append a mid-conversation system message instead. The cached prefix is untouched, Claude still obeys the text as a system instruction, and afterwards the message itself can be cached. Three rules keep it safe. Add it last, following the most recent user message, even if that message carries nothing but tool results; a system message holding text or tool blocks placed directly after Claude's turn, or directly ahead of a user message, is rejected with a 400. Never edit or delete it afterwards, since that breaks the cache from that point. To change direction, append another. The same discipline applies to tools. Put the full set into tools on the very first request, declaring any tool you plan to offer only later with defer_loading: true, so it stays hidden until a tool_addition block releases it. Offer and withdraw tools with tool_addition and tool_removal blocks inside a system message, so the tools array itself never changes. Include the beta header these blocks require, mid-conversation-tool-changes-2026-07-01, or else inline-tools-2026-09-15. And mention only tools you declared, or the API answers with a 400.",
      "On models with preserved thinking these same changes also invalidate earlier thinking: the prefix check works much as caching does, except that a change voids the thinking that follows it rather than simply forfeiting the cache. Leave prefix_mismatch_behavior unset and the Claude API's response hinges on the account's age and the model. An account created from 31 August 2026 onwards gets a 400 on any model with preserved thinking, Message Batches items excepted. An older account gets a 400 on Mythos 5.1, Mythos 5.2 and Fable 5.2; on Opus 5.5, Sonnet 5.5, Haiku 5.5 and Fable 5.1 the invalid blocks are read as ordinary input, billed as such, so Claude reasons from material that has since been altered. On Amazon Bedrock and on Google-managed Claude on Google Cloud, the August cut-off is judged by when the account or project first used Claude on that platform. The docs' advice is to keep the integration append-only, which comes down to five habits. Return every response exactly as it arrived, thinking blocks with empty text included. Construct system and tools once per conversation and resend that same copy. Add a fresh instruction as a role: system message at the end, only when something has changed, and then leave it. Put a changing value such as the date into a text block of its own in the user message, only when it changes. And add or remove tools through system messages, including when an MCP server connects, since rewording a single sentence of a tool description invalidates earlier thinking. Two production rules follow. For releases, keep every conversation already under way on whatever system and tools its most recent successful request used, and give new versions to new conversations, but carry a safety change into running conversations as well, by tool_removal block or system message. For limits, a system message never guarantees that Claude complies, so enforce constraints such as read-only mode in the code that executes tools.",
      "The ticketing team's first harness broke both habits. It wrote the investigation date into system, so every new date forfeited the cache for the system prompt and for the whole conversation behind it; the account dated from October 2026, after the cut-off, so the following request failed with a 400. The harness then set prefix_mismatch_behavior to 'drop_block' for the rest of that conversation, which ended the errors but left every later change rewriting the system prompt and the history into the cache, most of the cost at turn 70. Its freeze was a text-only system message, and the tool runner checked no write calls. The rebuilt harness sends the date as its own user text block, appends each freeze as a system message carrying tool_removal blocks for the two gate-write tools, and sets a read-only flag that the tool runner checks before any write. To locate the change behind a cache miss, use cache diagnostics, which report where two requests first differ (lessons 3.1 and 6.1).",
      "Context editing happens on the server and your client keeps the complete history, and the docs state that server-side context management never invalidates thinking blocks. When your own code clears, shortens or re-encodes something it has already sent, the thinking after that point is voided. So use context editing to clear old tool results, images among them; shorten a result before it is first sent, not afterwards; and if your code really must remove turns, either take the thinking out of the turns you keep or set prefix_mismatch_behavior to 'drop_block', and cut seldom and in big steps, because every cut voids that thinking afresh. Context editing still costs cache. Each pass of tool result clearing breaks the cached prefix, so every clearing pays for a cache write, and clear_at_least should be large enough to justify it. Verify each clearing from the response: applied_edits reports what was cleared and how many tokens, and the cache read count should come back on the requests after the single cache write that clearing caused. Thinking block clearing preserves the cache wherever thinking is kept and breaks it wherever thinking is cleared, so choose its keep setting by whether cache performance or window space matters more to you. A cleared result the agent can fetch again with the same tool is not lost, merely another call away: trivial for a local file, costly for a slow or rate-limited API. For results that cannot be fetched again, an upload for instance, the cookbook recommends compaction over clearing, provided you confirm the summary keeps their details, and the compaction docs warn that images, documents, container_upload blocks and fetched URLs inside condensed messages do not survive, so resend whatever a later turn still needs. Near the clearing threshold Claude receives an automatic prompt to save what matters, and it can write that to memory before the clearing; the cookbook adds exclude_tools: ['memory'] so memory reads and writes are never cleared. The ticketing team replaced its own deletion of results older than 40 turns with clear_tool_uses_20250919: trigger at 100,000 input tokens, keep the last 6 tool uses, clear at least 25,000 tokens, exclude memory. Work out the payback by comparing the clearing request with what it would have cost. Before the clearing, each request read 95,000 earlier tokens from the cache, 25,000 in the part to be cleared and 70,000 after it. The clearing request drops the 25,000 and writes the 70,000 to the cache again at 1.25 times base input: 87,500 units where reading all 95,000 would have cost 9,500, so the clearing costs 78,000 units extra. Every later request reads 25,000 fewer tokens at 0.1, saving 2,500 units, so the clearing pays back after 78,000 / 2,500, about 31 further requests. Compare that with the number of requests before the next clearing can start, which is when 25,000 new tokens have arrived. The team's investigations take more than 31 requests to add 25,000 tokens, so each clearing pays back first; if they took fewer, each clearing would pay a fresh cache write before the last had earned its write back, and a smaller clear_at_least would make that worse. (Our arithmetic, invented numbers.)",
      "Prefer on-demand compaction wherever the platform offers it if your application needs to choose the moment of compaction, carry on working while Claude writes the summary, or retain recent turns together with their thinking; pick the threshold form if you would rather the API managed context within ordinary requests. Retaining recent turns has no setting of its own: you pick the cut, the place where the summary ends and the retained turns begin, at a point where no tool call is still waiting for its result, and the retained turns are resent in full, so the more you keep the less space you recover. Background compaction runs alongside the conversation: allow only one at a time, and when its block arrives, trim from the front of the history just the messages that compaction request contained. The summarising call is charged and rate-limited exactly as any other request is (count it through usage.iterations), and the Claude Code docs explain that compaction throws away the conversation layer of the cache, because the condensed history no longer shares a prefix with the old one; compact at natural pauses, between tasks for example (applying this to the API is the course's reading). Decide the moment from the last usage figures: add input_tokens and output_tokens, and with caching on add the cache read and cache creation counts as well, because input_tokens covers only tokens after the final breakpoint; then compare that sum with a limit set below the window. One ticketing request showed 2,500 input, 152,000 cache reads, 3,500 cache writes and 1,800 output tokens: about 159,800 next time, over the team's 155,000 limit, where a trigger watching input_tokens alone saw 2,500. Compaction also alters what remains in force. System messages that fall inside the condensed range get condensed with it, so their instructions lapse, along with any effort level they set; repeat each instruction you still need as a role: system message placed straight after your next new user turn. If the compaction request carries inline-tools-2026-09-15, the resulting block lists tool changes in a tool_changes field; send that header on every request that includes the block, and if the field is absent the API applies no tool changes at all, so repeat them. To change system or tools without voiding retained thinking, compact everything, retaining no turns, and place the repeated instruction after your new user turn; placed before or among retained turns, it voids every retained thinking block after it. That was the ticketing team's third failure: the freeze, a system message at turn 45, was condensed away by the compaction at turn 110. The new harness queues each condensed instruction to be repeated after the next user turn, and still refuses write calls in code.",
      "Where a must-follow rule sits in a long context decides whether it survives. Keep standing rules in the stable instruction layer: the system prompt built once per conversation, which every request carries unchanged and the cache serves cheaply. A rule written into a tool result, or into a user turn halfway down a long history, is easily outweighed by the material around it, can be cleared by context editing and is summarised away by compaction. Rules added during the run go in as appended system messages, and the harness keeps a list of those still in force so that it can state them again after a compaction. In a turn that carries long material, such as a bundle of scanner logs, the prompting docs advise putting the long documents near the top and the question and instructions after them, and report that queries at the end can improve response quality by up to 30 percent in tests, most with complex inputs drawn from several documents. Then make placement checkable rather than hoped for (our practice from here on, not Anthropic guidance). Before each request leaves, the harness confirms that every must-hold rule is present, in system or in a system message after the latest compaction, and refuses to send a request that has lost one. A request assembler that trims history to fit a token budget is the usual culprit, so give it a list of blocks it may never drop. A rule in the right place is still only advice, so the limits that matter stay enforced in the tool runner. (Placement advice and the 30 percent figure as of December 2026; check docs.claude.com.)",
      "Memory supports just-in-time retrieval: the agent writes what it learns into files and reads them back when it needs them, and the cookbook notes it is only as good as the agent's judgement about what to keep. Write down what must survive before clearing or compaction removes it (lesson 1.2 treats memory as durable state). Then decide where memory text goes according to who controls it, because Claude takes the text of a system message as your instruction. If your user would not expect Claude to rely on stored memory, or on a file other people can edit, return its text only inside a tool_result block. A file your user expects Claude to obey may go in a user message. An instruction file that you alone control may go in a system message, loaded once with later updates appended. The ticketing harness answers every memory command with a tool_result block.",
      "Memory also needs a lifecycle, because a stored preference outlives the moment it was true. Our practice, not an Anthropic rule: give each record an owner (the user, team or project it belongs to), a source (stated by the user, inferred by the agent, imported from a file) and a date. When a user says something that contradicts a stored note, the newer explicit statement wins: replace the record instead of adding a second note beside it, and on a Managed Agents store make the write conditional on content_sha256 so a concurrent edit is not overwritten. An inference the agent made never outranks something the user said. The deletion facts that follow are from the docs. When a user asks you to forget something, the deletion must reach every copy. The memory tool is client-side, so your own handler deletes the file from your storage, and the docs also suggest periodically deleting memory files nobody has read for a long time. On a Managed Agents memory store, deleting a memory leaves its versions, which belong to the store and are kept for 30 days after writing, longer for the recent versions of a live memory; redaction exists for user deletion requests and scrubs a version's content while keeping the record of who changed what. The current version of a live memory cannot be redacted, so write a new version (or delete the memory) first. Deleting a whole store removes its memories and versions. Then chase the derived copies: summaries, caches and search indexes built from the note, and session transcripts that quoted it, which on Managed Agents persist until you delete the session. A forget applied to the store alone leaves the preference alive in those copies. (Memory stores and redaction are beta, as of December 2026; check docs.claude.com.)",
      "In the exam, fit the fix to the evidence. If the window is filling, trim whichever source holds the tokens. If cost is above the ceiling and nothing is cached, cache the stable prefix. If cost is above the ceiling with caching already on, hunt for cache misses first, then trim the largest source with tool search, context editing or programmatic tool calling. If the cache starts missing after some change, make that change by appending. If an instruction lapses after a compaction, repeat it. And when a limit must hold, recall the exam guide's line on prompt injection, that prompt-level instructions alone cannot be relied on: enforce the limit in the code that runs the tools."
     ],
     "tables": [
      {
       "cap": "Match the technique to the part that holds the tokens",
       "h": [
        "Evidence",
        "Technique",
        "Watch for"
       ],
       "r": [
        [
         "Definitions are the largest part; few tools used per task",
         "Tool search, defer_loading on all but 3 to 5 busy tools",
         "Breakpoint on a non-deferred tool; one extra turn per search"
        ],
        [
         "Chains of small calls fill the history",
         "Programmatic tool calling",
         "Can cost more on one or two sequential calls; measure with and without allowed_callers"
        ],
        [
         "Old tool results no longer matter",
         "Context editing (clear_tool_uses) with clear_at_least",
         "Each clearing pays a cache write; exclude the memory tool"
        ],
        [
         "The whole conversation nears the limit",
         "On-demand compaction at a limit below the window",
         "Restate instructions after it; resend uploads still needed"
        ],
        [
         "Facts must outlive a summary or a session",
         "Memory tool",
         "Write before clearing or compaction; untrusted text only in tool_result"
        ],
        [
         "Cost over the ceiling, nothing cached",
         "Cache the stable prefix",
         "Does nothing for a context limit"
        ],
        [
         "Cost over the ceiling, caching on, low reads",
         "Find the change that breaks the prefix and append instead",
         "Cache diagnostics show the first difference"
        ]
       ]
      },
      {
       "cap": "Changing course mid-conversation without breaking the cache or earlier thinking",
       "h": [
        "You need to",
        "Cache-safe way",
        "What breaks it"
       ],
       "r": [
        [
         "Add an instruction",
         "Append a role: system message after the newest user turn",
         "Editing or adding to the top-level system prompt"
        ],
        [
         "Give the date or another changing value",
         "Its own text block in the user message, only when it changes",
         "Writing it into system"
        ],
        [
         "Offer or withdraw a tool",
         "tool_addition or tool_removal block in a system message, with the beta header",
         "Adding to or removing from the tools array"
        ],
        [
         "Connect an MCP server mid-run",
         "tool_addition for tools already declared in tools",
         "Naming an undeclared tool (400), rewording any description"
        ],
        [
         "Ship a new prompt version",
         "New conversations only; safety changes by tool_removal or system message",
         "Rewriting running conversations' system or tools"
        ],
        [
         "Trim old results",
         "Server-side context editing",
         "Your own deletion or shortening of sent content"
        ]
       ]
      },
      {
       "cap": "Which form of compaction",
       "h": [
        "Need",
        "Choose"
       ],
       "r": [
        [
         "Control when it happens, keep working during the summary, or keep recent turns and their thinking",
         "On-demand compaction"
        ],
        [
         "Let the API manage context inside ordinary requests",
         "Threshold compaction"
        ],
        [
         "Change system or tools while keeping earlier thinking valid",
         "Compact everything, keep no turns, restate after the new user turn"
        ],
        [
         "Sessions stay under the limit",
         "No compaction: a summary loses detail for no gain"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Deferred tools, server-side clearing, a full-size trigger, a pre-send rule check and an append-only freeze (Python; names are this project's own; betas and type strings as of December 2026)",
      "text": "WRITE_TOOLS = [\"set_gate_profile\", \"push_scanner_config\"]\n\ndef build_tools(catalogue: list[dict], keep_loaded: list[str]) -> list[dict]:\n    \"\"\"Every definition is sent on every request; all but 3 to 5 busy tools are deferred.\"\"\"\n    if not 3 <= len(keep_loaded) <= 5:\n        raise ValueError(\"keep three to five tools loaded\")\n    missing = set(keep_loaded) - {t[\"name\"] for t in catalogue}\n    if missing:\n        raise ValueError(f\"not in the catalogue: {sorted(missing)}\")\n    loaded = [dict(t) for t in catalogue if t[\"name\"] in keep_loaded]\n    deferred = [{**t, \"defer_loading\": True} for t in catalogue if t[\"name\"] not in keep_loaded]\n    loaded[-1][\"cache_control\"] = {\"type\": \"ephemeral\"}   # a deferred tool cannot carry it\n    return [{\"type\": \"tool_search_tool_bm25_20251119\", \"name\": \"tool_search_tool_bm25\"},\n            {\"type\": \"memory_20250818\", \"name\": \"memory\"},\n            *loaded, *deferred]\n\nCONTEXT_MANAGEMENT = {\"edits\": [{\n    \"type\": \"clear_tool_uses_20250919\",\n    \"trigger\": {\"type\": \"input_tokens\", \"value\": 100_000},\n    \"keep\": {\"type\": \"tool_uses\", \"value\": 6},\n    \"clear_at_least\": {\"type\": \"input_tokens\", \"value\": 25_000},  # worth one cache write\n    \"exclude_tools\": [\"memory\"],\n}]}\n\ndef next_request_size(usage) -> int:\n    \"\"\"input_tokens counts only what follows the last breakpoint: add the cache counts.\"\"\"\n    return (usage.input_tokens + (usage.cache_read_input_tokens or 0)\n            + (usage.cache_creation_input_tokens or 0) + usage.output_tokens)\n\ndef check_before_send(system: str, messages: list[dict], must_hold: dict[str, str]) -> None:\n    \"\"\"Refuse a request that lost a must-hold rule in assembly or after a compaction.\"\"\"\n    in_force = system + \"\".join(b.get(\"text\", \"\") for m in messages if m[\"role\"] == \"system\"\n                                for b in m[\"content\"])\n    lost = [rule_id for rule_id, text in must_hold.items() if text not in in_force]\n    if lost:\n        raise RuntimeError(f\"must-hold rules missing from the request: {lost}\")\n\ndef freeze(state, reason: str) -> None:\n    \"\"\"Append-only: a system message after the newest user turn withdraws the write tools.\n    Needs the inline-tools-2026-09-15 beta header on the request.\"\"\"\n    if not state.messages or state.messages[-1][\"role\"] not in (\"user\", \"system\"):\n        raise ValueError(\"append after a user turn or tool results\")   # else a 400\n    declared = {t[\"name\"] for t in state.tools}\n    if set(WRITE_TOOLS) - declared:\n        raise ValueError(\"tool changes may name only declared tools\")    # else a 400\n    state.messages.append({\"role\": \"system\", \"content\": [\n        {\"type\": \"text\", \"text\": f\"Read-only from now on: {reason}\"},\n        *[{\"type\": \"tool_removal\", \"tool\": {\"type\": \"tool_reference\", \"name\": n}}\n          for n in WRITE_TOOLS],\n    ]})\n    state.read_only = True   # the tool runner refuses writes; a message is no guarantee"
     },
     "know": [
      "Caching lowers the price of the tokens in the window, never their number: it helps a cost ceiling, not a context limit. A bigger window only moves the limit.",
      "Split a late request's input into definitions, results, dialogue and system prompt, then cut the largest part with its own technique.",
      "Only tool search keeps definitions out of the window; programmatic tool calling keeps intermediate results out and can cost more on short chains.",
      "Leave the three to five busiest tools undeferred and put the cache breakpoint on one of them; name the tool categories in the system prompt.",
      "Any tool change invalidates the whole cache; any system change misses from the system prompt on; a tool_choice change misses only the messages.",
      "Append-only: responses back unchanged, system and tools built once, instructions as role: system messages after the newest user turn, dates in the user message, tools changed by tool_addition and tool_removal.",
      "Context editing keeps thinking valid; your own trimming voids it. Set clear_at_least so each clearing repays its cache write, and exclude the memory tool.",
      "Trigger compaction on input plus output plus cache read plus cache creation tokens; restate instructions in a system message after the next user turn.",
      "A system message does not guarantee compliance: enforce read-only and other limits in the tool runner.",
      "Standing rules live in the system prompt built once; later rules are appended system messages, restated after compaction; long documents go above the question. Check every assembled request still carries each must-hold rule.",
      "Memory records carry owner, source and date, and a newer explicit user statement replaces the old record. A forget request reaches every copy: the memory, its versions (redact them on Managed Agents) and the summaries, caches and transcripts built from it."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q1--domain-1-the-score-that-went-up"
     ],
     "traps": [
      {
       "move": "Switch on prompt caching because the agent is about to exhaust its context window",
       "why": "Caching makes each token in the window cheaper and takes none of them out, so the window fills just as fast. Trim whichever source holds the tokens: tool search, context editing, compaction or memory."
      },
      {
       "move": "Turn to programmatic tool calling when most of each request is tool definitions",
       "why": "Programmatic tool calling keeps the in-between results out of the conversation, yet the full set of definitions is still loaded each turn. Deferring definitions behind tool search keeps them out until Claude asks for them."
      },
      {
       "move": "Treat adding one sentence to the top-level system prompt of a live conversation as harmless",
       "why": "Editing system forfeits the cache for the system prompt and every message behind it, and on preserved-thinking models voids earlier thinking (a 400 on newer accounts). Append a system message at the end instead."
      },
      {
       "move": "Prune the tools array each turn down to the tools the agent actually used",
       "why": "Any edit to the tools array wipes the whole cache and invalidates earlier thinking. Send every definition on every request, defer those that can wait, and withdraw a tool with a tool_removal block."
      },
      {
       "move": "Assume a rule added as a mid-conversation system message will still apply after a later compaction",
       "why": "System messages inside the condensed range are condensed too, so their instructions lapse, as does any effort level they set. Repeat the rule in a system message straight after the next user turn, and enforce it in code."
      },
      {
       "move": "Delete old tool results in your own harness and count it as equivalent to context editing",
       "why": "On preserved-thinking models, editing content you already sent voids the thinking after it. Context editing clears on the server, leaves thinking valid and leaves your client holding the full history."
      },
      {
       "move": "Trigger compaction when input_tokens crosses the limit",
       "why": "Once caching is on, input_tokens covers only what follows the final breakpoint, so it can show a few thousand on a request of 150,000. Add the cache read and creation counts and the output tokens before comparing."
      },
      {
       "move": "Load a shared memory file that other people can edit into a system message",
       "why": "Claude treats system-message text as your instruction. Text the user would not expect Claude to trust goes only in a tool_result block; only files you alone control belong in a system message."
      },
      {
       "move": "Honour a user's request to forget a preference by deleting that memory and closing the ticket",
       "why": "On a Managed Agents store the memory's versions belong to the store and survive the delete, and summaries, caches and session transcripts may still hold the text. Redact the old versions and remove the derived copies as well."
      },
      {
       "move": "Give the agent a must-follow rule inside a tool result, or halfway down a long user turn",
       "why": "A buried rule is easily outweighed, can be cleared by context editing and is summarised away by compaction. Keep standing rules in the system prompt, append later ones as system messages, restate them after compaction, check each request before sending, and enforce limits in code."
      }
     ]
    }
   ],
   "remember": [
    "Three reasons for many agents: context pollution, parallel work, specialisation. Otherwise one agent.",
    "Prompts steer; caps, keys, gates and tool runners enforce.",
    "An agent's message is never approval. auto is not a human checkpoint; approve at the tool that acts, and bind the yes to a hash of what was shown.",
    "Record the ID at the start; resume by ID; key every outside change; branch on max_tokens and refusal.",
    "A SessionStore saves transcripts, not files; sandbox state lasts 30 days; keep thinking blocks when changing model.",
    "One fold at a time, every task run more than once, read the flips; SDK cost fields are estimates; hard requirements before cost.",
    "Caching cuts price, not size. Only tool search keeps definitions out. Append, never edit; restate instructions after compaction.",
    "A turn cap stops a loop late: detect repeated calls. Conflicts stay visible. Forget means every copy."
   ]
  },
  {
   "id": "d2",
   "code": "D2",
   "title": "Production integration, reliability and knowledge grounding",
   "w": 20,
   "eps": "Lessons 2.1 to 2.4",
   "t": 1,
   "summary": "How to keep a Claude service answering under load, through change and from the right sources: classify every outcome from error.type, error_code and stop_reason, retry only what time can clear, put a breaker in front of each target, and keep rate limits, refusals and context-window stops on separate fallback paths that respect each platform's features (2.1); find the binding constraint among rate limits, token throughput and batch economics at the busiest minute, and shape traffic with bounded queues, per-tenant token quotas and a batch pipeline (2.2); release MCP server changes, model migrations and prompt updates with versions, a contract check and user-visible measurement, one configuration row per platform, gateways that forward faithfully, and canaries by conversation that roll back by one value (2.3); and choose between agentic search and an index, extract and chunk with context, filter on access, revision and publication status before ranking, fuse BM25 and vector results by rank, rerank, route answers on measured confidence signals, and diagnose quality drops at the first stage that lost the golden chunk (2.4).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/02-integration-reliability-and-grounding.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q2--domain-2-the-inspection-reports-that-waited-for-every-retry"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=1"
    ]
   ],
   "highlights": [
    "Give every outcome one class before deciding anything: rate limits are retried after retry-after within a per-request budget, length stops get one resend with a higher max_tokens, refusals go to a different model or a safety path, and context-window stops need a changed request.",
    "A circuit breaker counts only failures of its target (rate, ramp, availability); a fallback platform needs its own client, model IDs, limits and a request built for its features.",
    "Throughput is set by the limit with the highest need-to-limit ratio at the busiest minute; read what each 429 names, bound every queue, enforce tenant quotas in tokens, and batch only what can wait 24 hours per wave plus a resubmission.",
    "Every change gets a version, a test against the old behaviour (a contract check for 400s and a measure of what users see for silent changes), a staged release by conversation and a rollback by one pinned value.",
    "Breaking MCP tool changes ship as new tools beside the old ones; shared servers stay dual-era until legacy clients move; a protected server accepts only its own tokens.",
    "In retrieval, access and currency are filters in the data layer before ranking, and a later stage cannot recover a chunk an earlier stage lost: fuse BM25 and vectors by rank, rerank only what the first stage found, and route answers on signals your code measures."
   ],
   "subs": [
    {
     "title": "2.1 · Reliability engineering for Claude services",
     "w": null,
     "short": "A production Claude service must decide, before anything breaks, what happens to every request that fails or comes back without a usable answer. Give each outcome one class from error.type, error_code and stop_reason, retry only the classes that time can clear, put a breaker in front of each target that counts only failures of that target, and send refusals, length stops and context-window stops down their own paths, building each request for the platform that will serve it.",
     "terms": [
      [
       "resilience pattern",
       "a design built into a service before any failure that decides what happens to a request that fails or returns nothing usable"
      ],
      [
       "target",
       "one place a request can go: a single model reached through a single platform, for example Claude Opus 5.5 served by the Claude API"
      ],
      [
       "outcome class",
       "the single label your code gives each error or response (rate limit, availability, refusal, length stop and so on); every later decision reads it"
      ],
      [
       "stop_reason",
       "the field on a successful response that says why generation ended: end_turn, max_tokens, refusal, model_context_window_exceeded and others"
      ],
      [
       "retry budget",
       "the most attempts and the most waiting time one request may use, across every target it tries"
      ],
      [
       "circuit breaker",
       "a switch in your code in front of one target: closed (send), open (send nothing) and half-open (one trial request decides)"
      ],
      [
       "graceful degradation",
       "the smaller services you design for when the full service fails, each delivered with a notice that says which one the user got"
      ],
      [
       "content-based fallback",
       "sending a refused request to a different Claude model; availability-based fallback is switching away from a model that is overloaded or down"
      ],
      [
       "feature parity",
       "whether a fallback target supports every feature the request uses: the Files API, server tools, request size and so on"
      ]
     ],
     "scope": "Evaluate and apply resilience patterns for production Claude integrations: retry and backoff design, circuit breakers, graceful degradation, and fallbacks across models, regions and platforms. Each fallback must treat rate limits, safety refusals and context-window stops differently, and must respect what each platform supports.",
     "lesson": [
      "The guide's sample question for this domain has one diagnosis: a single retry path that treats every failure alike is the root cause. A resilience pattern decides in advance whether a failed or unusable request ends as an answer, a partial answer labelled as partial, or a clear failure. You plan retries and backoff, circuit breakers, graceful degradation, fallbacks across models, regions and platforms, the separation of rate limits from refusals from context-window stops, and feature parity. A target is one model on one platform. Picture a county fire and rescue service: after each premises inspection, Claude Opus 5.5 on the Claude API drafts the report from the inspector's notes, the building's history and, when supplied, a fire-risk assessment PDF. The same model on Amazon Bedrock is the second platform. Version one retried every non-success three times, refusals included, then sent the identical body to Bedrock. On an overload morning, inspectors waited through every retry, reports citing the PDF by Files API file_id failed on Bedrock, and refusals went to the same model there while the error dashboard showed none.",
      "Read the class in two places. A failure carries it in the error: status, error.type, error.details.error_code, and the retry-after and x-should-retry headers. A 200 carries it in stop_reason. A rate limit is a 429 rate_limit_error whose error_code splits three ways: none (plain rate limit), ramp_limit_exceeded (usage jumped past your recent per-minute peak plus a step, though you are under your limits) and enforced_spend_limit_reached (the monthly spend cap). A safety refusal is a 200 with stop_reason refusal. A context-window stop has two forms: an input that alone exceeds the window is refused on every model with a 400 invalid_request_error whose message is prompt is too long; from Claude 4.5 onward, input plus max_tokens may exceed the window, and an output that fills it ends with model_context_window_exceeded, which you treat as truncated. A length stop, stop_reason max_tokens, means your own output limit was hit: resend once with a higher max_tokens or continue it. Resent unchanged, it stops in the same place and you pay again.",
      "Branch on error.type, not the status. A 503 carrying overloaded_error counts as a 5xx, not a 529, so put 529, 503 overloaded_error, 500 api_error, timeout_error and connection failures in one availability class (a timeout only when outputs are short; long generations belong on streaming). The spend cap pauses usage until the first day of the next month unless a higher limit comes sooner. Bedrock might still serve, but the cap is a budget decision: stop, tell a person, do not move paid traffic to another bill. A spend limit you set on a workspace returns a 400 and lands with the request errors. Prompt is too long has no error_code, so read the message; anything unknown falls to stop-and-log. And because a refusal is a 200, dashboards built on error rates never see it: emit an event for each refusal and each response a fallback served. Log the request-id header of every failed call beside its class: it is the identifier support asks for when you report a fault, and a 400 that you stop on is only useful later if you can find it.",
      "Retry design is five decisions. Which classes: those time can clear (rate limit, ramp limit, availability). How long: retry-after when present, which is the shortest safe wait, else capped exponential backoff with jitter. How many: a budget per request, not per turn or session (the docs say this for refusals; applying it to every retry is this course's reading). Which layer: one layer owns the schedule and the others are set to zero, or attempts multiply. May it run twice: after Claude completed a tool call a retry can repeat the action, which is why Claude Code will not re-run one and why tools need idempotency keys. The SDK obeys x-should-retry (true or false), waits retry-after, otherwise backs off from 0.5 to 8 seconds, and raises only after its own retries; without the SDK, honour both headers yourself. The fire service sets max_retries=0 and gives each report 4 attempts, 2 per target, 12 seconds of waiting. A retry-after of 3 waits; one of 30 overruns the budget, so the report goes to Bedrock at once. A length stop at 3,000 tokens is resent once at 10,000.",
      "A circuit breaker fronts one target. Closed: requests flow and results are recorded. Open: once failures reach a threshold share of a window, requests skip the target for a fallback or degraded mode. Half-open: after a cool-down one trial request decides. A 529 can mean high traffic across all users, and every retry adds load; an open breaker stops your share and stops users waiting. Give each target its own breaker: model classes have their own rate limits, and Claude Code advises switching model after repeated 529s because capacity is tracked per model. Failures: rate, ramp and availability. Successes: every response, refusals and context-window stops included, since the target answered. Not counted: 400s, 401 and 403, and the spend cap. Count a refusal and the breaker opens on a healthy model and ships a request problem to the fallback. Claude Code keeps no open breaker: its fallback lasts one turn. The fire service's breaker (window 20, judge after 5, open at 50%, 45-second cool-down) let 5 requests reach the API in a stubbed all-529 test instead of 60; twelve refusals left it closed. Our practice beyond the docs: the same pattern guards any dependency the service calls, an MCP server included: when that breaker opens, degrade explicitly and tell the user which capability is missing, instead of letting Claude answer as if the tool had simply returned nothing.",
      "Graceful degradation is the set of smaller services you design for failure. Anthropic never lowers model quality for demand, time of day or load, so the API never degrades for you; each mode is yours and the user is told which they got. After a length or context-window stop, append an incomplete notice. After a refusal, before output or mid-stream, discard partial output; with server-side fallback on a stream, the fallback model continues from it instead. By category, a flagged request may go to a less capable model or be declined. Server-side compaction lets long conversations pass the window (beta, Claude 4.6 and later and Claude Mythos Preview). A fallback model starts with a cold cache, and writes cost more than reads. The fire service's modes: full; fallback, naming the serving model from the response's model field; cut, partial with a notice; safety path, partial dropped, job to a reviewer; queued, retried by a scheduled job; stopped, on the spend cap; failed, written by hand. Its platform-fallback event compares targets, not model IDs, because Bedrock's prefixed IDs would make every planned Bedrock report look like a fallback.",
      "Streaming moves the class to the end of the response, so a stream has its own rule: nothing is finished until the final events arrive. As of December 2026 (check docs.claude.com), a Messages API stream opens with message_start, sends each content block as content_block_start, any number of content_block_delta events and content_block_stop, then one or more message_delta events, the one that carries stop_reason, and closes with message_stop. ping events can turn up anywhere; an error event, for example an overloaded_error that would have been a 529 without streaming, can arrive part-way through; and new event types may be added, so code skips types it does not know instead of crashing. Tool input arrives as fragments of a JSON string in input_json_delta events and is parsed only after that block's content_block_stop. The rule that follows: keep a terminal state for every streamed request, on the server and keyed by request ID, and treat the response as complete only after a message_delta with a stop_reason and the closing message_stop. A connection that drops earlier, or an error event, leaves the answer incomplete: show it as interrupted, never store it as the final answer, and never run a tool_use block from it, because a lenient parser can turn half an input into an object that looks valid. To recover, the docs describe keeping the partial text and asking for a continuation (on Claude 4.6 and later, a user message that holds the partial response and asks the model to carry on); tool use and thinking blocks cannot be partially recovered, so a half-streamed tool call is requested again, not completed. The fire service's tablet view greys out any report whose stream ended without message_stop and requests it again inside the same retry budget.",
      "Cross-model fallback has two kinds. Content-based fallback answers a refusal with a different Claude model, since the same model usually refuses again: server-side fallbacks, the SDK's refusal-fallback middleware, or your own retry. The fallback needs its own rate-limit room; the setting rides on every request, because a shared flag or global toggle can drift and leave requests silently unprotected, and it does not reach model calls inside tool execution. Each fallbacks entry must be permitted for the requested model and the request valid for all of them, or it is rejected on arrival. reasoning_extraction is the exception: change the prompt. The middleware (Python SDK 2.15.0) retries every category, so that refusal costs one extra request; the server-side default mode routes each category to Anthropic's recommended model. Availability-based fallback you write yourself, since only a classifier decline triggers fallbacks. Claude Code switches on overloaded, unavailable or other non-retryable server errors, never on authentication, billing, rate-limit, request-size or transport errors. Check a switch model's own rate limit, a window at least as large (others are 200k, so a 300k input fails there) and its features.",
      "Cross-region fallback mostly exists already. Bedrock's global endpoint routes across all available regions at no premium; regional endpoints cost 10% more; an inference profile spans one geography. Google managed offers global, multi-region (us, eu) and regional endpoints, the last two 10% dearer for Claude 4.5 and later, with regional endpoints serving only Sonnet 4.6 and earlier. On the Claude API, inference_geo is global (default) or us on Claude 4.6 and later, and does not apply on Bedrock, Google managed or Foundry. Rate limits are shared across all inference_geo values, so moving from us to global after a 429 gains nothing, and a geo the workspace forbids returns a 400. Write a region switch only when a residency rule forces regional endpoints; the fire service has none.",
      "Cross-platform fallback adds capacity: Claude Platform on AWS has a pool separate from the Claude API and Bedrock. A second platform differs in rate limits (AWS enforces RPM on Bedrock), clients (Bedrock has two classes: AnthropicBedrockMantle for bedrock-mantle and AnthropicBedrock for bedrock-runtime), model IDs (anthropic. prefix; Foundry takes a deployment name) and failures (Anthropic's postmortem of three 2025 bugs found different symptoms per platform). Build and test that client in advance, and use it for outages and capacity only, never for a refusal or a context-window stop. Keep it warm: a cold fallback can return ramp_limit_exceeded when an outage dumps traffic on it, so the fire service hashes job IDs and sends about 4% of reports to Bedrock first every day.",
      "Feature availability varies by platform. Server-side fallback is beta on the Claude API and Claude Models on Google Cloud (Anthropic managed) only; elsewhere use the SDK middleware, which runs on every supported platform. Claude Haiku 5.5 has no server-side fallback or fallback credit, and batches cannot use it. Bedrock lacks, and Google managed mostly lacks, the Files API and URL sources, server tools, programmatic tool calling, the MCP connector and Agent Skills, and the Models API and Message Batches. The Models API reports a capabilities object for each model, but it is not available on Bedrock, Google managed or Foundry, so check every fallback request against each platform's documented feature list when you deploy rather than querying at run time. Release timing differs too (as of December 2026): Claude Platform on AWS usually gains a feature on the day the Claude API does, while Bedrock follows its own schedule, so a fallback can lack something the primary has just gained. Foundry returns a 400 by design for code execution and the Files API and sends no Anthropic rate-limit headers. Bedrock caps requests at 20 MB, Google managed at 30 MB. The fire service sends a file_id where the Files API exists and base64 elsewhere, and checks size: base64 turns a 17 MB assessment into about 22.7 MB, so Bedrock is skipped and the report queued. Wrong answers to strike: more retries or wider backoff for everything, all traffic to the fallback for good, fallback switched off so failures show, fallbacks against an outage, a smaller-window fallback, Priority Tier (legacy, no longer sold, as of December 2026)."
     ],
     "tables": [
      {
       "cap": "What you see, its class, and what can help (as of December 2026, check docs.claude.com)",
       "h": [
        "Outcome you observe",
        "Class",
        "Retry the same target?",
        "Try a different model?",
        "Try a different platform?"
       ],
       "r": [
        [
         "429 without an error_code",
         "Rate limit",
         "Yes, once retry-after passes and budget remains",
         "Only a model with separate rate limits",
         "Yes"
        ],
        [
         "429 with ramp_limit_exceeded",
         "Ramp limit",
         "Yes, after retry-after, ramping up gradually",
         "Yes, though it carries its own ramp limit",
         "Yes"
        ],
        [
         "429 with enforced_spend_limit_reached",
         "Spend cap",
         "No: halt and alert a person",
         "No",
         "Technically one outside the cap, but the budget decision stands"
        ],
        [
         "Connection failure, timeout_error, 500 api_error, 529 or 503 overloaded_error",
         "Availability",
         "Yes, with backoff and within budget",
         "Yes",
         "Yes"
        ],
        [
         "HTTP 200 with stop_reason refusal",
         "Safety refusal",
         "No",
         "Yes, except reasoning_extraction: rewrite the prompt",
         "No: the same model declines again"
        ],
        [
         "HTTP 200 with stop_reason max_tokens",
         "Length stop",
         "One resend with max_tokens raised",
         "No",
         "No"
        ],
        [
         "400 prompt is too long, or 200 with model_context_window_exceeded",
         "Context-window stop",
         "Only after changing the request",
         "Only one with a bigger window",
         "No"
        ]
       ]
      },
      {
       "cap": "What a target's circuit breaker counts",
       "h": [
        "Outcome",
        "Breaker records",
        "Why"
       ],
       "r": [
        [
         "Rate limit, ramp limit, availability failure",
         "Failure",
         "These say the target cannot take traffic now"
        ],
        [
         "Any response: ok, refusal, length stop, context-window stop",
         "Success",
         "The target answered; a refusal is about the request's content"
        ],
        [
         "400 errors, including prompt is too long",
         "Nothing",
         "The same request fails the same way anywhere"
        ],
        [
         "401 or 403",
         "Nothing",
         "A credential problem, not a capacity problem"
        ],
        [
         "Spend cap",
         "Nothing",
         "Your organisation's budget, not the target's health"
        ]
       ]
      },
      {
       "cap": "Choosing the fallback move",
       "h": [
        "Situation",
        "Move",
        "Not this"
       ],
       "r": [
        [
         "Primary overloaded, retry-after longer than the wait budget",
         "Send to the second platform now",
         "Wait through every retry first"
        ],
        [
         "Refusal, any category except reasoning_extraction",
         "A different model via fallbacks, the middleware or your own retry; else the safety path",
         "Same model on another platform"
        ],
        [
         "reasoning_extraction refusal",
         "Change the prompt",
         "Another model"
        ],
        [
         "Request uses a Files API file_id and the fallback is Bedrock",
         "Send the document as base64 and check the 20 MB limit",
         "The same body with a new base URL"
        ],
        [
         "Repeated 429s on inference_geo us",
         "Pace, queue, or another platform",
         "Switch inference_geo to global (same shared limit)"
        ],
        [
         "Spend cap reached",
         "Stop and alert a person",
         "Fail over to another bill"
        ],
        [
         "Stream ended without message_stop, or an error event arrived mid-stream",
         "Mark the answer incomplete; request it again, or ask for a continuation of the text, within the budget",
         "Store the partial text as final, or run its half-streamed tool call"
        ]
       ]
      }
     ],
     "code": {
      "cap": "One class for every outcome, and the wait before a retry (Python, Anthropic SDK; clients built with max_retries=0)",
      "text": "import random\nimport anthropic\n\nTIME_CLEARS = {\"rate_limit\", \"ramp_limit\", \"availability\"}      # retry, and count on the breaker\nANSWERED = {\"ok\", \"refusal\", \"length_stop\", \"context_stop\", \"empty\"}  # the target replied\n\ndef classify(outcome) -> str:\n    if isinstance(outcome, anthropic.APIConnectionError):   # APITimeoutError is a subclass\n        return \"availability\"\n    if isinstance(outcome, anthropic.APIStatusError):\n        err = (outcome.body or {}).get(\"error\", {}) if isinstance(outcome.body, dict) else {}\n        kind = err.get(\"type\")\n        code = (err.get(\"details\") or {}).get(\"error_code\")\n        if kind == \"rate_limit_error\":\n            if code == \"enforced_spend_limit_reached\":\n                return \"spend_cap\"                 # stop and alert; never retry\n            return \"ramp_limit\" if code == \"ramp_limit_exceeded\" else \"rate_limit\"\n        if kind in (\"overloaded_error\", \"api_error\", \"timeout_error\"):\n            return \"availability\"                  # a 503 overloaded_error lands here too\n        if kind == \"invalid_request_error\" and \"prompt is too long\" in err.get(\"message\", \"\"):\n            return \"prompt_too_long\"\n        return \"request_error\"                     # 400, 401, 403, 404, 413: stop\n    if isinstance(outcome, BaseException):\n        return \"unknown\"\n    stop = outcome.stop_reason\n    if stop == \"refusal\":\n        return \"refusal\"\n    if stop == \"max_tokens\":\n        return \"length_stop\"\n    if stop == \"model_context_window_exceeded\":\n        return \"context_stop\"\n    if stop in (\"end_turn\", \"stop_sequence\"):\n        return \"ok\" if any(b.type == \"text\" and b.text for b in outcome.content) else \"empty\"\n    return \"unknown\"                               # a value this code does not know: log and stop\n\ndef wait_before_retry(exc, attempt: int, base=0.5, cap=8.0) -> float | None:\n    headers = exc.response.headers if isinstance(exc, anthropic.APIStatusError) else {}\n    if headers.get(\"x-should-retry\") == \"false\":\n        return None                                # do not retry this target\n    after = headers.get(\"retry-after\")\n    if after:\n        try:\n            return float(after)                    # the shortest safe wait\n        except ValueError:\n            pass\n    delay = min(cap, base * 2 ** attempt)\n    return delay + random.uniform(0, delay / 4)     # jitter"
     },
     "know": [
      "Read the class from error.type and error.details.error_code for failures, and from stop_reason for 200 responses. Never from the status code alone.",
      "Retry only what time can clear: rate limits, ramp limits, availability. Budget attempts and waiting per request, and let one layer own the schedule (max_retries=0 elsewhere).",
      "A length stop gets one resend with a higher max_tokens; unchanged it stops in the same place and you pay again. Still cut: keep the partial text with a notice.",
      "Refusals are HTTP 200: discard partial output, route to a different model or the safety path, and emit an event, because error-rate dashboards never see them.",
      "One breaker per target. Failures are rate, ramp and availability only; every response is a success; 400s, 401 and 403, and the spend cap are not counted.",
      "Rate limits are shared across all inference_geo values: switching geo after a 429 gains nothing, and a geo the workspace forbids returns a 400.",
      "A second platform needs its own client, model IDs and limits, a request built for its features (no Files API or server-side fallback on Bedrock, 20 MB cap), and some daily traffic to keep its ramp limit warm.",
      "Fallback model checks: its own rate limit, a context window at least as large as the primary's, the same features. Refuse to start if a fallback's window is smaller.",
      "Spend cap: stop and tell a person; access returns on the first day of next month or with a higher limit. Priority Tier is legacy and no longer sold (as of December 2026).",
      "A streamed response is complete only after a message_delta with a stop_reason and the closing message_stop. Anything less is incomplete: never commit it as final, never run its tool_use, and skip event types you do not know (as of December 2026, check docs.claude.com)."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q2--domain-2-the-inspection-reports-that-waited-for-every-retry"
     ],
     "traps": [
      {
       "move": "Retry every non-success three times with backoff, then send the same request to the fallback",
       "why": "One undifferentiated path is the root cause. Rate limits need retry-after and a budget, length stops need a higher max_tokens, refusals need a different model or a safety path, and a context-window stop needs a changed request. Branch on the class."
      },
      {
       "move": "Resend a response that stopped at max_tokens through the same retry loop, unchanged",
       "why": "It hits the identical ceiling again, and every attempt is billed. Raise max_tokens for a single resend; if that also stops short, deliver the partial text marked as incomplete."
      },
      {
       "move": "Count refusals and prompt is too long errors towards the model's circuit breaker",
       "why": "Both come from the request, not the target. The breaker trips on a model that is working, and the fallback then fails on the same request. Count only rate limits, ramp limits and availability failures."
      },
      {
       "move": "Fail over to Bedrock by changing the base URL and sending the same body",
       "why": "Bedrock has its own client classes, anthropic.-prefixed model IDs and RPM limits, no Files API or server-side fallback, and a 20 MB request cap. Build each request for its target and test the client before an outage."
      },
      {
       "move": "Retry a refusal on the identical model hosted on the backup platform",
       "why": "A refusal concerns the content, and that model will very likely decline it again wherever it runs. Route it to another model (the fallbacks parameter, or the SDK middleware built for refusals) or to the safety path. For reasoning_extraction, change the prompt."
      },
      {
       "move": "Switch inference_geo from us to global to escape a run of 429s",
       "why": "Rate limits are shared across all inference_geo values, so the limit is the same, and a geo the workspace does not allow returns a 400. Pace, queue or fail over to another platform."
      },
      {
       "move": "Judge the fallback layer from the 4xx and 5xx error rate",
       "why": "A refusal is an HTTP 200, so error-based monitoring is blind to it. Record an event every time Claude refuses, plus one whenever a fallback model or platform produced the answer."
      },
      {
       "move": "Pick a fallback model with a 200k window for a primary that runs 1M-token requests, or a model that shares the primary's rate limit",
       "why": "Long inputs get prompt is too long on the fallback, and a shared limit adds no room. Check rate limit, window and features, and refuse to start with a smaller-window fallback."
      },
      {
       "move": "Store a streamed answer as final, or run its tool call, as soon as the connection closes",
       "why": "A dropped stream or a mid-stream error event ends before message_delta and message_stop, so the text is partial and the tool input may be half parsed. Keep a terminal state per request, mark anything without message_stop as incomplete and request it again; tool use blocks cannot be partially recovered."
      }
     ]
    },
    {
     "title": "2.2 · Scale and throughput management",
     "w": null,
     "short": "When many workloads and customers share one organisation's limits, throughput is decided by whichever limit binds first at the busiest minute. Compute need against limit for RPM, ITPM and OTPM, read what each 429 names, then shape traffic with bounded queues, per-tenant token quotas and a batch pipeline for work that can wait.",
     "terms": [
      [
       "throughput",
       "the amount of work the system completes in a minute"
      ],
      [
       "binding constraint",
       "the limit or cost that stops the workload first as volume grows; raising any other limit adds nothing. Three candidates: rate limits, token throughput, batch economics"
      ],
      [
       "RPM, ITPM, OTPM",
       "requests, input tokens and output tokens per minute: three separate limits per model group; ITPM counts uncached input plus cache writes, not cache reads"
      ],
      [
       "ramp limit",
       "your organisation's highest recent per-minute usage of a model plus a step; a sudden jump can exceed it while you are under your rate limits. It rises with your usage only up to your rate limit, never past it, and falls back after a quieter period"
      ],
      [
       "backpressure",
       "the signal that makes a sender slow down, wait or take a refusal when a queue is full"
      ],
      [
       "admission control",
       "accepting, delaying or refusing each request at the entrance to a queue; load shedding refuses or defers the least important work first"
      ],
      [
       "tenant, quota, isolation",
       "a customer whose traffic shares your limits; the share of a limit it may use; the guarantee that it cannot use up another tenant's quota, cache or data"
      ],
      [
       "deferrable work",
       "work with a deadline far enough away that nobody waits for any single result"
      ],
      [
       "Little's law",
       "requests in progress = arrival rate × average time each spends in the system"
      ]
     ],
     "scope": "Plan capacity for high-volume Claude workloads: decide how workloads share limits, design queues that push back, build batch pipelines, keep tenants inside their quotas and apart from each other, and say which of three things binds first: rate limits, token throughput or the economics of batch.",
     "lesson": [
      "Throughput is the work a system finishes in a minute, and the binding constraint sets it: the limit or cost that stops the workload first as volume grows. Raise any other limit and you get nothing. There are three candidates: rate limits (RPM, a ramp limit or the batch queue), token throughput (ITPM or OTPM) and batch economics (the work fits but costs too much per unit and could wait). This lesson shapes traffic before it reaches the API: rate-limit strategy, queueing and backpressure, batch pipelines, multi-tenant quota and isolation, and capacity planning. It builds on the Foundations material on RPM, ITPM, OTPM, token buckets, worker pools and the Message Batches API; retries and fallbacks are lesson 2.1.",
      "The example is a legal e-discovery vendor with two workloads on Claude Sonnet 5.5. Lawyers ask questions about a case in an interactive panel and wait for each answer. Review coding tags every disclosed document against the case's issue list, and the vendor promises the coded set 96 hours after upload, so nobody waits for any one document: it is deferrable. As of December 2026 its Scale tier on that model allows 13,000 requests, 10,000,000 input tokens and 2,000,000 output tokens a minute, with a $200,000 monthly spend cap against a forecast of $140,000 (limits change; check docs.claude.com). At the busiest weekday minute the panel sends 600 requests, each with 9,000 uncached input tokens, 5,000 cache reads and 700 output tokens; review coding sends 2,800 with 600 uncached, 3,000 cache reads and 450 output.",
      "Plan against what the docs state. Models sharing a limit form a model group, listed with every ID and alias by the Rate Limits API, and limits are shared across inference_geo values. RPM, ITPM and OTPM are separate, and a 429 names the one exceeded. By default ITPM counts input_tokens and cache_creation_input_tokens but ignores cache reads, so 2,000,000 ITPM at an 80% hit rate processes 10,000,000 input tokens a minute. ITPM is estimated when a request starts; OTPM is counted as tokens are generated. Bursts count: 60 RPM may be enforced as one a second. Fast mode has its own limits; Batches have their own, shared across models, separate from the Messages API's, with no ramp limit. Limits are maximums, never guaranteed minimums. The anthropic-ratelimit-tokens-* headers show the most restrictive limit in force, perhaps a workspace's. The Start, Build and Scale tiers have monthly spend caps; the 429 carries enforced_spend_limit_reached and usage pauses until 00:00 UTC on the first of next month unless a higher limit or tier comes first. Read limits from the Rate Limits API at start-up and on a schedule, never from a copied table.",
      "Plan from the busiest minute, because a daily total hides the minute you hit the wall. Take tokens per request from the usage field of real responses or the token counting endpoint on real inputs. RPM need is requests a minute; ITPM need is requests × (uncached input + cache writes); OTPM need is requests × output. Divide each by the lower of the workspace and organisation limit, and compare forecast spend with the cap. For the vendor: RPM 3,400, 26%; ITPM 600 × 9,000 + 2,800 × 600 = 7,080,000, 71%; OTPM 600 × 700 + 2,800 × 450 = 1,680,000, 84%. OTPM binds, so token throughput is the constraint and more RPM buys nothing. Without caching, ITPM would count the reads too: 18,480,000, 185%. Little's law (in flight = arrival rate × time in system) keeps the worker pool from becoming an accidental ceiling: 600 panel answers a minute at 12 seconds each need 120 workers, and a pool of 60 completes at most 300 a minute whatever the limits allow.",
      "For headroom, the Console's Usage charts plot, for each limit, the peak per-minute token use in every hour beside the limit and the cache rate; the Usage and Cost Analytics API gives past usage by workspace, key and model down to one-minute buckets; Claude Code's sizing table, which lowers tokens per user as teams grow, applies to Claude Code only. Ask for more with the Request tier increase button on the Rate limits page of the Console before your forecast peak meets the binding limit; the same button asks for a higher spend cap. Two cautions. A 529 overloaded_error can come from high traffic across all users and no tier of yours prevents it, so an intolerant workload needs lesson 2.1's degraded modes or a failover platform such as Claude Platform on AWS, which has its own capacity pool. And as of December 2026 service tiers are a legacy feature and new Priority Tier commitments cannot be bought; for guaranteed capacity the docs say contact sales.",
      "Diagnose in order: read which limit the 429s name and the token headers; compute need ÷ limit per model group at the busiest minute; check for ramp and spend-cap 429s, which no higher rate limit fixes (a ramp clears when traffic holds and steps up, a spend cap with a new tier or month); treat 529 as overload, not your constraint; price batch if a full 24 hours per wave plus one resubmission fits the deadline. Fixes follow the cause. RPM: pace, batch deferrable work, raise the tier. Ramp: start low, spread, add at most one step a minute, or batch. Batch queue: waves, or stay realtime. ITPM: cache the shared prefix, send less input, another model group, a higher limit. OTPM: batch deferrable work, another model group, a higher limit. Batch economics: 50% of the standard price, stacked with caching, unless the deadline is too close, the request needs streaming, fast mode or fallbacks, or the batch queue binds. Moving review coding to batch drops realtime use to RPM 5%, ITPM 54%, OTPM 21%: ITPM now binds, and coding costs about half if batch cache hits hold.",
      "A queue cannot raise throughput: requests leave no faster than the binding limit allows, so if arrivals outrun it the queue grows without end and every wait lengthens. Bound every queue and refuse or defer when it is full; that refusal is backpressure. Admission control decides at the entrance; load shedding drops the least important work first. The vendor runs one controller per model group and workspace. When the panel queue is full it refuses at once with its own 'busy, try again in 5 s'. Same-day rush coding, due 10 hours after upload and so too close for batch, has its own bounded queue whose sender holds work and offers it later, so a backlog never makes lawyers wait. Token buckets pace all three limits: estimated uncached input comes off ITPM at send, real output off OTPM on return, and buckets drop to the anthropic-ratelimit-*-remaining headers when those show less room. Token counting is free but ignores caching, so the estimate subtracts the cached prefix earlier responses reported. The controller needs a client with max_retries=0.",
      "Each signal gets its own reaction. Rate-limit 429: send nothing until retry-after ends, then resend. Ramp 429: wait at least retry-after, hold at the level that succeeded in the last minute, then add at most one step a minute; the step varies by model and the error message usually states it (the course's controller falls back to a tenth of ITPM, its own practice). Spend-cap 429: every retry fails until access resumes, so stop admitting work and alert a person. 529: slow down (the controller halves its pace) and let lesson 2.1's modes act. Bulk and scheduled jobs start low and spread requests evenly instead of sending everything at once.",
      "Recovery needs the same care as the outage. While a target is down, the admission controller and lesson 2.1's queue fill with work, and the moment the breaker closes the tempting move is to release all of it. That recreates the overload you have just left: a burst far above the recent rate trips the ramp limit (it follows your recent peak and falls back after a quieter spell, so, on our reading, an outage lowers it), the recovering target is hit hardest while it is weakest, and retries timed alike arrive in waves. Drain it on purpose (the drain plan below is our practice, not an Anthropic procedure). Let the breaker's half-open trial request prove the target first. Then release through the controller at a pace set from the binding limit's headroom, starting near the rate that last succeeded and adding at most one step a minute. Serve interactive work first and shed by age: give every queued item a deadline and drop or defer what has passed it, such as replies to users who have already left, rather than spending scarce capacity on answers nobody will read. Cap both the depth and the age of every queue so a backlog has a ceiling. Deferrable work whose deadline still allows a full batch window can move to batch, which has no ramp limit. After a 30-minute fault the e-discovery vendor's panel queue held 9,000 questions; it dropped those whose lawyer had closed the panel, sent the rest from its pre-fault rate plus one step a minute, and cleared them within minutes with no ramp 429s.",
      "Tenancy runs through workspaces. Apart from organisation-level calls, each request runs in exactly one workspace; workspace limits can only sit below the organisation's, which always apply; 1,000 workspaces is the default ceiling. On the Claude API, Claude Platform on AWS and Foundry each workspace has its own prompt cache; on Bedrock and Google managed caches are isolated by organisation only; batches are workspace-scoped. A workspace limit reserves nothing: with 40,000 ITPM and one workspace capped at 30,000, the rest and any unused part serve everyone else. To guarantee a minimum, partition (cap the others at the organisation limit minus it, leaving capacity idle) or reserve it in your controller. A workspace per small tenant multiplies writes of the same prompt, lowers hits and raises ITPM. So the vendor's largest law firm gets a workspace with limits set from provisioning code via the Rate Limits API (no override inherits the organisation's limits, which is not unlimited), and 700 smaller firms share one workspace and cache, each with a weight and token bucket, quotas counted in tokens, next job from the tenant with fewest tokens for its weight. Claude Platform on AWS has no per-workspace rate limits, so quotas live in your code; on Google Cloud (Anthropic managed) workspaces do not restrict access, so send the right workspace ID; admins can cap the Claude Code workspace.",
      "Batch pipelines need more than the basics. Requests wait in a processing queue whose limit is shared across models (500,000 on Scale as of December 2026), each counting until processed. Under heavy demand processing slows and more requests can expire at 24 hours, costing nothing and returning nothing. Results arrive in any order, available for 29 days: match by custom_id and stream. Batch cache hits are best effort, typically 30% to 98%, so use identical cache_control blocks and a steady flow. Batches may slightly exceed a workspace spend limit. Steps: a custom_id from the source record; one Messages API dry run; batches of at most 100,000 requests and 256 MB in waves under the queue limit; poll and stream; write each result under its custom_id so a repeat overwrites; resubmit errored and expired requests, fixing invalid ones first; stop only once each custom_id holds either a result or a logged failure. A 620,000-document matter makes 7 batches in two waves (500,000, then 120,000); two waves plus one resubmission need 72 hours, inside 96. Exam traps: a lower max_tokens to cut OTPM, a higher tier for 529s, an unbounded queue, Priority Tier."
     ],
     "tables": [
      {
       "cap": "Read the signal, then react",
       "h": [
        "Signal",
        "What it means",
        "Reaction"
       ],
       "r": [
        [
         "429 naming RPM, ITPM or OTPM, with retry-after",
         "That limit was exceeded this minute",
         "Wait retry-after, pace with token buckets; if it recurs at peak, fix the binding limit"
        ],
        [
         "429 ramp_limit_exceeded, ITPM and OTPM with room",
         "Usage rose faster than recent peak plus a step",
         "Wait retry-after, hold at the level that succeeded, add at most one step a minute; or batch"
        ],
        [
         "429 enforced_spend_limit_reached",
         "Monthly spend cap reached",
         "Stop admitting work, alert a person; a higher tier or the new month restores access"
        ],
        [
         "529 overloaded_error",
         "High traffic across all users",
         "Slow down; degraded modes or another platform (lesson 2.1); not a tier change"
        ],
        [
         "Queue at its maximum size",
         "Arrivals exceed what the binding limit lets out",
         "Refuse interactive work fast with your own retry-after; make the deferrable sender hold its work"
        ],
        [
         "Backlog waiting after an outage or a breaker reopening",
         "Releasing it at once recreates the overload and trips the ramp limit",
         "Half-open trial first; drain through the controller from the last good rate plus one step a minute, interactive first, expired work dropped"
        ]
       ]
      },
      {
       "cap": "The binding constraint and its fixes",
       "h": [
        "Binding constraint",
        "How you can tell",
        "Fixes that work",
        "Fixes that do nothing"
       ],
       "r": [
        [
         "RPM",
         "RPM near its limit, ITPM and OTPM with room",
         "Pace, batch deferrable work, raise the tier",
         "Caching"
        ],
        [
         "Ramp limit",
         "ramp 429s after a quiet period",
         "Start low, spread, one step a minute; batch has no ramp limit",
         "A higher tier"
        ],
        [
         "Batch queue",
         "Requests in the processing queue reach its limit",
         "Submit in waves, or keep work realtime",
         "Bigger batches"
        ],
        [
         "ITPM",
         "429s name input tokens; ratio highest",
         "Cache the shared prefix, send less input, another model group, raise the limit",
         "More workers, higher RPM"
        ],
        [
         "OTPM",
         "429s name output tokens; ratio highest",
         "Batch deferrable work, another model group, raise the limit",
         "More workers, higher RPM, caching"
        ],
        [
         "Batch economics",
         "Work fits the limits but costs too much and can wait",
         "Batch at 50%, stacked with caching, if 24 hours per wave plus one resubmission fits",
         "Batch for a deadline closer than that"
        ]
       ]
      },
      {
       "cap": "Isolating tenants",
       "h": [
        "Situation",
        "Choice"
       ],
       "r": [
        [
         "Hundreds of small tenants share one long system prompt",
         "One shared workspace and cache; per-tenant weights and token buckets in your controller"
        ],
        [
         "One large tenant needs its own limits and spend reporting",
         "Its own workspace, limits set from provisioning code with the Rate Limits API"
        ],
        [
         "A tenant needs a guaranteed minimum",
         "Partition the other workspaces' limits, or reserve it in your admission controller; a workspace limit alone reserves nothing"
        ],
        [
         "Running on Claude Platform on AWS",
         "No per-workspace rate limits there: enforce quotas in the application"
        ],
        [
         "Claude Models on Google Cloud (Anthropic managed)",
         "Workspaces do not restrict access: your code must send the right workspace ID"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Which limit binds at the busiest minute, the worker pool it needs, and whether batch fits the deadline (Python)",
      "text": "import math\nfrom dataclasses import dataclass\n\n@dataclass\nclass Workload:\n    rpm: int            # requests at the busiest minute\n    uncached_in: int    # input_tokens per request\n    cache_write: int    # cache_creation_input_tokens per request (reads do not count)\n    output: int         # output tokens per request\n\ndef binding(workloads: list[Workload], limits: dict[str, int]) -> list[tuple[str, float]]:\n    if not workloads:\n        raise ValueError(\"no workloads\")\n    need = {\n        \"rpm\": sum(w.rpm for w in workloads),\n        \"itpm\": sum(w.rpm * (w.uncached_in + w.cache_write) for w in workloads),\n        \"otpm\": sum(w.rpm * w.output for w in workloads),\n    }\n    # limits: the lower of the workspace and organisation value, read from the Rate Limits API\n    ratios = {k: need[k] / limits[k] for k in need}\n    return sorted(ratios.items(), key=lambda kv: kv[1], reverse=True)   # first one binds\n\ndef pool_size(per_minute: float, seconds_each: float) -> int:\n    return math.ceil(per_minute / 60 * seconds_each)   # Little's law: in flight = rate x time\n\ndef batch_fits(hours_left: float, waves: int, resubmissions: int = 1) -> bool:\n    return hours_left >= 24 * (waves + resubmissions)   # plan with the full 24-hour window\n\npanel = Workload(rpm=600, uncached_in=9_000, cache_write=0, output=700)\ncoding = Workload(rpm=2_800, uncached_in=600, cache_write=0, output=450)\nlimits = {\"rpm\": 13_000, \"itpm\": 10_000_000, \"otpm\": 2_000_000}  # as of December 2026\nprint(binding([panel, coding], limits))  # otpm 0.84, itpm 0.708, rpm 0.26\nprint(pool_size(600, 12))                 # 120 workers for the panel\nprint(batch_fits(96, waves=2))            # True: 72 hours needed"
     },
     "know": [
      "Plan from the busiest minute. ITPM need = requests × (uncached input + cache writes); cache reads do not count toward the default ITPM limit. OTPM is counted as tokens are generated.",
      "The highest need ÷ limit ratio binds. Raising any other limit, or adding workers, gives no more throughput.",
      "Read the 429: it names the limit. ramp_limit_exceeded needs holding and one step a minute, not a higher tier. enforced_spend_limit_reached needs a person, not a retry.",
      "A 529 is overload across all users; no tier of yours prevents it. Priority Tier is legacy and no longer sold (as of December 2026).",
      "Bound every queue and refuse fast when full: that is backpressure. Separate interactive and deferrable queues; pace RPM, ITPM and OTPM with token buckets and max_retries=0.",
      "A workspace limit is only a maximum and reserves nothing; organisation limits always apply. Protect a minimum by partitioning or in your controller.",
      "Per-workspace caches on the Claude API, Claude Platform on AWS and Foundry: many small tenants with one prompt belong in one shared workspace with per-tenant token quotas.",
      "Batch: 50% off, own limits, no ramp limit, results in any order by custom_id, up to 24 hours with expiry. Use it only when 24 hours per wave plus one resubmission fits the deadline.",
      "Little's law sizes both the worker pool and the batch processing queue.",
      "After an outage, drain the backlog at a controlled pace: the breaker's trial request first, then the last good rate plus one step a minute, interactive work first, items past their deadline dropped. Never release it all at once."
     ],
     "build": [
      "Worked question (domain 2)",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q2--domain-2-the-inspection-reports-that-waited-for-every-retry"
     ],
     "traps": [
      {
       "move": "Scale out workers and request more RPM while the 429s point at output tokens",
       "why": "Each 429 says which limit was hit; here it is OTPM, so extra workers or RPM add no throughput. Shift work that can wait to batch, switch to a model group with its own limits, or get OTPM raised."
      },
      {
       "move": "Read a workspace rate limit as capacity reserved for that tenant",
       "why": "It is only a maximum; other workspaces use what it leaves and the organisation limit always applies. Partition the other workspaces' limits or reserve the minimum in your admission controller."
      },
      {
       "move": "Request a higher tier after ramp_limit_exceeded 429s while ITPM and OTPM have room",
       "why": "The ramp limit follows your recent peak plus a step, which a new tier does not change. Start bulk jobs low, spread requests, and raise by at most one step a minute, or batch."
      },
      {
       "move": "Retry spend-cap 429s with exponential backoff until the queue drains",
       "why": "Every retry fails until access resumes (the next month at 00:00 UTC, or a higher tier). Stop admitting work and alert a person."
      },
      {
       "move": "Put a job due in 12 hours on the Batches API, since batches usually finish inside an hour",
       "why": "Processing may run the full 24 hours, and unprocessed requests then expire with no answer. Batch only when a full 24-hour window per wave plus one resubmission fits."
      },
      {
       "move": "Give each of 700 small tenants its own workspace while they share one long system prompt",
       "why": "Each workspace builds its own cache on the Claude API, so the prompt is written 700 times and the writes count toward ITPM. Share one workspace and enforce quotas in code."
      },
      {
       "move": "Lower max_tokens to cut OTPM use",
       "why": "OTPM counts tokens actually generated, so a lower ceiling only helps by truncating answers. Fix the binding limit: batch deferrable work, another model group, or a higher limit."
      },
      {
       "move": "Buffer every request in a queue with no maximum size so nothing is ever refused",
       "why": "A queue cannot raise throughput. Unbounded, it grows and every request waits longer. Bound it and refuse or defer when full."
      },
      {
       "move": "Release the whole queued backlog the moment the API recovers",
       "why": "The burst sits far above your recent rate, so it trips the ramp limit and can push a recovering target back over, and stale items waste the capacity you have. Let the breaker's trial request through, then drain from the last good rate plus one step a minute, interactive first, and expire work past its deadline. (Our practice, not an Anthropic rule.)"
      }
     ]
    },
    {
     "title": "2.3 · Production MCP and change management",
     "w": null,
     "short": "Every change to a production Claude system, whether an MCP server deploy, a model migration or a prompt edit, gets a version, a test against the old behaviour, a release to a share of traffic first, and a rollback that changes one pinned value. The details that decide exam questions: tokens issued for the server only, breaking tool changes shipped as new tools, migrations measured on what users see as well as on 400s, one configuration row per platform, and canaries split by conversation.",
     "terms": [
      [
       "release record",
       "one name for everything that ships together: model ID per platform, prompt version, effort, thinking display and the pinned tool list"
      ],
      [
       "Streamable HTTP",
       "the MCP transport for a remote server: an independent process that serves many clients over HTTP"
      ],
      [
       "handle",
       "since MCP revision 2026-07-28, which removed protocol sessions, the value a server creates for state between calls; the client passes it back as an ordinary tool argument"
      ],
      [
       "legacy, modern, dual-era",
       "MCP implementations that open an initialize-handshake session (2025-11-25 and earlier), that use 2026-07-28 or later, or that serve both"
      ],
      [
       "tool list contract",
       "each tool's name, description, input schema and output schema; tools carry no version field, so the list itself is the contract"
      ],
      [
       "pinned tool list",
       "a copy of the server's tool list kept in your repository and sent with each request, so a server deploy cannot change what Claude sees"
      ],
      [
       "breaking behaviour change",
       "the exam guide's term covering both changes that fail with a 400 and changes that fail nothing but alter what users get"
      ],
      [
       "gateway",
       "a proxy between clients and model providers that holds the provider key, logs and budgets traffic, and decides where each request goes"
      ],
      [
       "canary and stop condition",
       "the first small share of traffic on a candidate release; a limit on one measure that halts the stage when crossed"
      ]
     ],
     "scope": "Run MCP server releases, model migrations and prompt updates as managed changes: deploy and secure remote MCP servers, version tools and their schemas, test a migration for behaviour changes that break things, keep each platform's configuration in step, use gateways and routing, version prompts, and roll out in stages with a way back.",
     "lesson": [
      "A production Claude system changes constantly, and each change is safe when you do four things: give it a version, test it against the old behaviour, release it to a share of traffic first, and make it undoable by changing one pinned value. The guide names three kinds of change (MCP server deployments, model version migrations, prompt updates) and seven practices: deploying and authenticating remote MCP servers, versioning tools and schemas, testing migrations, keeping configuration equal across platforms, gateways and routing, versioning prompts, and staged rollout with a way back. The example is a courier company's dispatch assistant on the Messages API. It answers depot supervisors ('Which vans are free after 14:00, and what does a next-day pallet to Inverness cost?') by calling the shipments MCP server through the MCP connector; three other internal applications call the same server. This month brings Claude Opus 5 to Claude Opus 5.5, prompt v8 to v9, and a server change to quote by depot. One release record names the model ID per platform, the prompt version, the effort (set explicitly: Opus 5.5 defaults to medium, Opus 5 to high), the thinking display and the pinned tool list. R7 is production; R8 the candidate.",
      "The shipments server runs on the Streamable HTTP transport as an independent process serving many clients. MCP revisions up to 2025-11-25 began with an initialize handshake that created a session; the 2026-07-28 revision dropped protocol-level sessions, so a server needing state between calls creates a handle that the client passes back as an ordinary tool argument. Consequences: run several copies behind a load balancer and keep handle state where every copy can read it, so any copy answers any request; a broken response stream loses the in-flight request, which the client must resend with a new request ID, so drain a copy's open requests before stopping it; send X-Accel-Buffering: no on streamed responses so a reverse proxy such as nginx does not hold events back; and list tools in a deterministic order so clients can cache the list and prompt cache hits improve.",
      "MCP authorisation is optional, but an HTTP implementation that supports it should follow the specification. A protected server is an OAuth 2.1 resource server: it must implement Protected Resource Metadata so clients find the authorisation server, accept only tokens issued for itself, use its own separate token upstream instead of passing the client's on, and return 401 for invalid or expired tokens. Clients send the token on every request, never in the URI query string, and ask for the fewest scopes; the tool list can differ by scope. As of December 2026 the MCP connector is itself beta, on the Messages API and in Managed Agents, as is tool-list pinning with mcp-client-2026-09-15 (check docs.claude.com). With the MCP connector on the Messages API your application runs OAuth and refreshes the token, so the dispatch assistant fetches a current token before each request. In Managed Agents a session references a vault; Anthropic refreshes an mcp_oauth credential that has a refresh block; vaults are workspace-scoped, usable by any key with workspace access. The connector reaches only servers publicly exposed over HTTP and is outside zero data retention; MCP tunnels (research preview) reach private servers over an outbound-only connection, with OAuth still configured on each server.",
      "From 2026-07-28 every MCP request carries its protocol version, a date. A server rejects an unsupported version with an error listing the ones it supports, and the client picks a shared one and resends. Legacy clients have no fall-forward mechanism, so a shared server made modern-only breaks them immediately: keep it dual-era until every client has moved. A dual-era server gives legacy HTTP clients sessions again, so with several copies route each session to its copy or store session state where all copies read it. Tools have no version field, so the list is the contract. Compatible: a new tool, a new optional input, a new output field. Breaking: a removed or renamed tool, a new required input, a removed field or changed type (clients should validate results against outputSchema, so these fail). Behaviour: a new description, which is part of Claude's context; Anthropic found small refinements can change results dramatically, so evaluate it like a prompt change. A new tool is compatible for existing calls but hands Claude a new choice, so a client that passes the list to Claude evaluates it too.",
      "For server changes: ship a breaking change as a new tool beside the old one, move callers, then retire the old; send listChanged, though each client must still check the list; lower the tools/list TTL before a planned change; deploy to one copy first, check errors, then the rest, and roll back by redeploying. When requests carry the mcp-client-2026-09-15 beta header, the Messages API keeps a record of the list each server returned, and you pin it by sending the assistant message back with its mcp_tool_listing blocks, or by copying the tools into the toolset's tools field so the API never asks the server. The courier copies SHIPMENTS_V5 into its repository, so a deploy cannot change the names, descriptions or input schemas Claude sees; calls still hit the live server, so a breaking change still breaks them, and output fields are checked against the server's own tools/list because the listing omits output schemas. The server team first proposed making depot required on quote_delivery, rewording list_vans and moving it first: breaking, behaviour and order changes, so refused. Their second proposal added quote_delivery_by_depot, which was evaluated and then pinned through review.",
      "A migration brings two kinds of breaking behaviour change. The loud kind returns a 400. From Opus 5, Opus 5.5 rejects thinking disabled and manual thinking budgets, forced tool calls (tool_choice any or tool) and computer use versions it no longer takes (the Claude API refuses computer_20251124; the replacement is the computer_toolset_20260801 toolset). A prefilled last assistant turn is refused too, as are temperature, top_p and top_k, which matter only coming from Opus 4.5 or earlier (prefill) or Opus 4.6 or earlier (sampling). The silent kind fails nothing: text Opus 5.5 writes between tool calls arrives in thinking blocks, empty at the default display, so progress updates vanish; omitted effort runs a level lower; refusal classifiers cover more categories; instructions tuned for Opus 5 may be unnecessary. Within one API version new enum values can appear, for example new streaming event types, so code must accept values it does not know.",
      "For the loud kind, a contract check sends every request shape your service builds to the candidate and marks each accepted, rejected with the API's message, or untested after another failure. Include multi-turn shapes built as your code builds them: in a tool-use loop the API rejects thinking blocks that were edited, reordered or partly dropped. Of the courier's three shapes, Opus 5.5 rejected the end-of-day summary (thinking off) and the booking form (forced tool call); both were fixed before traffic moved. For the silent kind, measure what users get on saved questions. On 30 of them R7 showed 2.1 progress lines per answer at $0.041; R8 with no display showed 0.0 at $0.036; R8 with the updates display (beta) showed 2.1 at $0.036. Every request returned 200. In Managed Agents a migration is usually a one-field change applied from the next session, since running sessions keep their model; the behaviour changes still need measuring.",
      "Configuration parity checks one release on every platform that runs it. As of December 2026: Bedrock's bedrock-runtime endpoint takes an inference profile ID; API version 2026-10-21 on Bedrock covers Claude 4.7 and later only; the docs list the MCP connector on four platforms (the Claude API, Foundry, Claude Platform on AWS, and Claude Models on Google Cloud under Anthropic management), but not on Bedrock or Google managed; pinning with mcp-client-2026-09-15 is accepted by the Claude API and by Google Cloud (Anthropic managed), while Claude Platform on AWS and Foundry accept only mcp-client-2025-11-20; Claude Platform on AWS changes base URL, authentication and the anthropic-workspace-id header; Bedrock and Google managed set their own retirement dates. So keep one tested row per platform. Where pinning is unavailable, enable only the release's tools (default_config disabled, per-tool configs enabled): new tools stay out, but changed descriptions or schemas on allowed tools arrive at once. No row for a platform means the release refuses to run there. Region is a further dimension. On Claude Models on Google Cloud (Google managed), regional endpoints serve only Claude Sonnet 4.6 and earlier and the models on offer differ from region to region, while the us and eu multi-region endpoints carry the 10% premium for Claude 4.5 and later; inference_geo does nothing off the Claude API. So, as our practice rather than a documented rule, when a residency rule pins traffic to particular endpoints, one row per platform is not enough: keep a tested row per platform and endpoint, run the contract check against each, and give each its own canary stage. Never infer from one region's success that a model or a feature is available in another: test it there.",
      "A gateway is a proxy between clients and providers. It keeps the provider key on the server, gives each client its own credential, centralises budgets, rate limits and logs, and lets you change provider without touching clients when it exposes one Anthropic-format endpoint. It must stream server-sent events onward immediately, keep-alive pings too; give every model name an upstream mapping (an unrouted name returns 404, so test each before rollout); forward anthropic-* headers and bodies unchanged with no allowlist, since new clients send new beta values; and return upstream errors unchanged, since Claude Code's recovery reads the wording. Routing is the gateway's job, and choosing the model stays with the developer: a migration changes the client's model name once the route is tested, and a platform move changes only the routing table. Routing changes are releases too; Anthropic's 2025 postmortem describes a routine load-balancing change that widened the traffic a bug touched.",
      "Keep prompts in the repository, ship v9 with the model it was written for, and log release, model and prompt version on every answer. In Managed Agents each configuration-changing agents.update creates an immutable version; the bare agent ID gets the latest; there is no approval workflow and any workspace key can call it; an update naming a stale version gets a 409; a new model ID without effort resets effort to that model's default. So pin callers to explicit versions changed through review; rollback is the old number, not a deploy. Then roll out: pass the offline gate and the contract check on each platform row, write stop conditions, send 1, 5, 25, 50 and 100% of new conversations in stages, roll back on a breach, promote by one pinned value and keep the old release runnable. Split by conversation, stored with the conversation: thinking blocks record their model, and one that cannot read them drops them silently while the request succeeds. Soft rollback sends new conversations to stable; hard rollback moves running ones next turn. At 25%, R8 refused 8 of 200 conversations (4.0%) about lithium battery shipments against none on R7, past the 100-conversation minimum, so the share went to 0 while refusal fallback was added. Before release, confirm the old version outlives your earliest retirement date and one value undoes it; caches and pinned lists do not roll back by themselves."
     ],
     "tables": [
      {
       "cap": "A change to the tool list: what kind it is and what to do",
       "h": [
        "Change",
        "Kind",
        "What to do"
       ],
       "r": [
        [
         "New tool",
         "Compatible for existing calls; behaviour for clients that pass the list to Claude",
         "Evaluate the new choice, then update the pin through review"
        ],
        [
         "New optional input or new output field",
         "Compatible",
         "Update the pin through review"
        ],
        [
         "New required input, removed or renamed tool, removed field or changed type",
         "Breaking",
         "Refuse; ship it as a new tool beside the old one, move callers, then retire the old"
        ],
        [
         "Rewritten description or new order",
         "Behaviour",
         "Evaluate like a prompt change before pinning"
        ],
        [
         "Shared server moving from legacy sessions to 2026-07-28",
         "Breaking for legacy clients (no fall-forward)",
         "Run dual-era until every client is modern"
        ]
       ]
      },
      {
       "cap": "Two kinds of migration change and how to catch each",
       "h": [
        "Kind",
        "Example on Opus 5 to Opus 5.5",
        "Test"
       ],
       "r": [
        [
         "Fails with a 400",
         "thinking disabled or a manual budget; tool_choice any or tool; an unaccepted computer use version",
         "Contract check: every request shape, multi-turn included, accepted or rejected"
        ],
        [
         "Fails nothing",
         "Progress text moves into thinking blocks, empty at the default display",
         "Count what the user sees on saved questions; set the updates display (beta)"
        ],
        [
         "Fails nothing",
         "Effort omitted runs one level lower",
         "Set effort explicitly in the release record"
        ],
        [
         "Fails nothing",
         "Broader refusal classifiers",
         "Refusal rate as a stop condition; refusal fallback on the candidate"
        ]
       ]
      },
      {
       "cap": "Release decisions",
       "h": [
        "Situation",
        "Choice",
        "Not this"
       ],
       "r": [
        [
         "Canary for a model with thinking",
         "Split by new conversation, store the release with it",
         "A random 5% of requests, mid-conversation turns included"
        ],
        [
         "Managed Agents prompt change",
         "Callers pin an explicit version, changed through review",
         "agents.update while callers pass the bare ID"
        ],
        [
         "Candidate breaches a stop condition",
         "Set its share to 0 (soft), or hard rollback if it does harm",
         "Permanent rerouting that swaps one failure for another"
        ],
        [
         "Gateway in the path",
         "Add and test the route for the new model name first; forward headers, bodies and errors unchanged",
         "A header allowlist, or wrapping upstream errors"
        ],
        [
         "Old model retires on one platform next month",
         "Finish the canary and decision before the earliest retirement date",
         "Plan to roll back to it afterwards"
        ],
        [
         "A residency rule pins traffic to regional or multi-region endpoints",
         "A tested row, contract check and canary stage for each platform and endpoint",
         "One row per platform, validated only on the global endpoint"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A release record, the tool-list decision, and a canary that sticks to the conversation (Python)",
      "text": "import zlib\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Release:\n    name: str\n    model_ids: dict[str, str]   # one row per platform; no row means: do not run there\n    prompt_version: str\n    effort: str                 # always sent: defaults differ between models\n    tools: tuple                # the pinned tool list from the repository\n    thinking_display: str | None = None\n\nR7 = Release(\"r7\", {\"claude-api\": \"claude-opus-5\"}, \"v8\", \"high\", SHIPMENTS_V5)\nR8 = Release(\"r8\", {\"claude-api\": \"claude-opus-5-5\"}, \"v9\", \"high\", SHIPMENTS_V5,\n             thinking_display=\"updates\")   # progress text now arrives as thinking (beta)\n\ndef pin_decision(changes: list[dict]) -> str:\n    if any(c[\"kind\"] == \"breaking\" for c in changes):\n        return \"refuse: ship it as a new tool beside the old one\"\n    if any(c[\"kind\"] == \"behaviour\" or c[\"what\"] == \"new tool\" for c in changes):\n        return \"evaluate, then update the pin through review\"\n    return \"update the pin through review\" if changes else \"no change\"\n\ndef release_for(conversation_id: str, store: dict, percent: float) -> Release:\n    # The release is decided once, then kept with the conversation: a later turn on another\n    # model would silently lose the thinking blocks the first model wrote.\n    if conversation_id not in store:\n        bucket = zlib.crc32(conversation_id.encode()) % 100\n        store[conversation_id] = R8.name if bucket < percent else R7.name\n    return R8 if store[conversation_id] == R8.name else R7"
     },
     "know": [
      "Four things per change: a version, a test against the old behaviour, a release to a share of traffic, and a rollback by one pinned value.",
      "A protected MCP server accepts only tokens issued for it, never passes them upstream, returns 401 on a bad token and publishes Protected Resource Metadata. Tokens go in every request, never in the query string, with least scopes.",
      "Revision 2026-07-28 removed sessions: keep handle state where every copy can read it, drain copies before stopping, send X-Accel-Buffering: no, list tools in a fixed order.",
      "Legacy clients have no fall-forward: keep a shared server dual-era until all have moved, with sticky sessions or shared session state.",
      "Tools have no version field. Breaking changes ship as new tools beside old ones; descriptions and new tools are evaluated like prompt changes; pinned lists protect what Claude sees, not the live calls.",
      "Migrations: a contract check finds the 400s; measuring what users see finds the silent changes (progress text in thinking blocks, lower default effort, broader refusals).",
      "One configuration row per platform: model ID form, API version, connector availability, beta header, base URL and retirement date all differ.",
      "Gateways forward headers, bodies, streamed events and errors unchanged, and need a tested route for every model name.",
      "Canary by new conversation with stop conditions written first; pin Managed Agents callers to explicit versions; finish before the earliest retirement date.",
      "Check model and feature support per platform and per endpoint or region: on Google managed, regional endpoints serve only Sonnet 4.6 and earlier, so canary every endpoint your residency rule uses (as of December 2026)."
     ],
     "build": [
      "Worked question (domain 2)",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q2--domain-2-the-inspection-reports-that-waited-for-every-retry"
     ],
     "traps": [
      {
       "move": "Add a mandatory parameter to a tool that other applications call today",
       "why": "Calls that omit it start failing the moment the server deploys. Ship the new behaviour as a separate tool next to the old one, migrate the callers, and retire the old tool last."
      },
      {
       "move": "Switch a shared MCP server to the 2026-07-28 protocol only while some clients still open initialize sessions",
       "why": "Legacy clients have no fall-forward mechanism, so they fail until their teams ship. Deploy a dual-era release until every client is modern."
      },
      {
       "move": "Call a model migration safe because every staging request returned 200",
       "why": "Some changes fail nothing: progress text moves into thinking blocks that are empty by default, omitted effort runs lower, refusals widen. Measure what the user gets as well as status codes."
      },
      {
       "move": "Route a random 5% of all requests, mid-conversation turns too, to the candidate model",
       "why": "A thinking block is tied to the model that produced it, and a model that cannot read it has it silently discarded. Assign whole new conversations to the canary and store the assignment with each one."
      },
      {
       "move": "Ship a Managed Agents prompt change through agents.update while production code calls the agent by its bare ID",
       "why": "A bare ID resolves to the newest version from the next session on, and nothing approves an update first. Pin production to an explicit version number, change it through review, and roll back by restoring the old number."
      },
      {
       "move": "Have the gateway reformat upstream errors and pass through only the beta headers it recognises",
       "why": "Claude Code recovers by reading the original error text, and each new client release brings new beta values. Pass headers and bodies through untouched and hand errors back exactly as received."
      },
      {
       "move": "Keep the old model as the rollback target beyond its retirement date on one platform",
       "why": "Calls to a retired model fail, and Bedrock and Google managed publish their own dates. Complete the canary and decide before the soonest retirement date across your platforms."
      },
      {
       "move": "Forward the user's OAuth token from the MCP server to the upstream API",
       "why": "The server must accept only tokens issued for it and use its own separate token upstream. Passing the client's token on breaks audience checks and attribution."
      },
      {
       "move": "Validate the new model on the global endpoint and promote it in every region at once",
       "why": "On Google managed the models on offer differ by region and regional endpoints serve only Sonnet 4.6 and earlier, so traffic pinned to a region can fail where the global test passed. Keep a row and a canary stage per endpoint, and test each before it takes traffic. (Our practice, not an Anthropic rule.)"
      }
     ]
    },
    {
     "title": "2.4 · Retrieval and knowledge grounding at scale",
     "w": null,
     "short": "A retrieval pipeline runs in stages, and a stage can only work with what the stage before it passed on. Choose agentic search or an index from latency and corpus size, chunk with context, fuse BM25 and vector results by rank, rerank candidates the first stage found, route each answer on signals your code measures, and when quality drops, fix the first stage that lost the golden chunk.",
     "terms": [
      [
       "retrieval pipeline",
       "the code that finds passages for one question, in stages from stored documents to the grounded answer"
      ],
      [
       "chunk",
       "a short piece of a document that the index stores and returns, usually no more than a few hundred tokens"
      ],
      [
       "embedding",
       "a vector of numbers that encodes what a text means; question and chunks must come from the same model"
      ],
      [
       "golden chunk",
       "the chunk that holds the answer to a golden-set question; labelling it is what lets you find where an answer was lost"
      ],
      [
       "contextual retrieval",
       "Anthropic's technique: Claude writes a 50 to 100 token context for each chunk, prepended before embedding and before BM25 indexing"
      ],
      [
       "BM25",
       "a ranking function that matches exact words; strong on identifiers such as part numbers and fault codes"
      ],
      [
       "reciprocal rank fusion (RRF)",
       "merging ranked lists by giving each item 1 / (k + rank) per list and summing; k is often 60"
      ],
      [
       "reranker",
       "a slower, more accurate model that rescores first-stage candidates and keeps the best; it can only reorder what it is given"
      ],
      [
       "confidence signal",
       "a measurement your code takes on one answer to decide whether to show it, show it with a caveat, or send it to a person"
      ]
     ],
     "scope": "Evaluate retrieval architecture for knowledge-grounded production applications (agentic search versus RAG, chunking and embedding strategy, hybrid search, reranking), design grounding practices (source citation, uncertainty declaration, confidence signals), and diagnose retrieval-quality failures by stage.",
     "lesson": [
      "One rule organises this lesson: a later stage cannot recover what an earlier stage lost, so when answers go wrong you find the first stage that dropped the golden chunk and fix that stage. A retrieval pipeline finds the passages for one question in stages; a chunk is a short stored piece of a document, usually a few hundred tokens at most; an embedding is a vector encoding meaning; the golden chunk is the one that holds a golden-set question's answer. The example is a brewing-equipment supplier whose assistant answers brewers' maintenance questions from about 1.5 million pages of vessel manuals and service bulletins, such as 'How do I replace gasket G-2290 on fermenter FV-12?' Each question passes five stages: chunking at upload, contextual retrieval (Claude Haiku 5.5 writes a context per chunk), hybrid search over a BM25 index and a vector index, reranking (Claude Haiku 5.5 scores the fused results and the code keeps 10), and a grounded answer from Claude Opus 5.5. The first version had vector search, a reranker and the grounded answer, and brewers reported answers about the wrong vessel.",
      "First decide whether to have an index at all. Agentic search lets the agent use tools at run time (grep, file reads, a search API) and decide what to read next, as Claude Code does, which avoids a stale index, one whose documents changed after indexing. An index (RAG, which Anthropic's Agent SDK article calls semantic search) chunks, embeds and stores documents before any question and searches vectors at run time. The SDK article rates semantic search usually faster but less accurate, harder to maintain and less transparent, and suggests starting with agentic search and adding semantic search when you need faster results or more variations. Weigh speed (run-time exploration is slower than prepared data), tokens (agents use about 4 times a chat's tokens, multi-agent systems about 15 times), wasted context (an unguided agent misuses tools or misses information) and upkeep (an index is a copy that must be refreshed). Anthropic's research post calls traditional RAG static retrieval, while its research system adapts its search step by step; for knowledge bases too big for the window, RAG is the typical answer. Brewers wait at the vessel and the corpus is huge, so the supplier indexes each manual on upload.",
      "Chunk size, boundary (where a chunk ends) and overlap (text neighbours share) all affect retrieval. Claude Academy's Building with the Claude API course gives three strategies: size-based fixed windows with overlap, common in production because simple, reliable and fit for any document; structure-based splits at headings, which need guarantees about structure; semantic-based splits where the topic changes, costly to compute but yielding the most relevant chunks. None is best everywhere, and a poor one can produce completely wrong answers. Chunks also lose context: 'Tighten the clamp ring to 40 Nm' never names the vessel. The supplier uses 150-word windows with 25 words of overlap and starts each chunk with the document title and section heading. Contextual retrieval adds a context of usually 50 to 100 tokens, written by Claude, placing the chunk in its document; the code prepends it before embedding and before BM25 indexing, caching the whole document across its chunk requests. Contexts are paid once, at ingestion; a new chunk size changes every chunk, so regenerate contexts, re-embed and rebuild both indexes. The context serves the indexes only: the answer request gets the chunk, and citations quote the chunk.",
      "This paragraph and the two on filters below are general engineering practice for retrieval, not Anthropic guidance. Ingestion quality sets a ceiling that no later stage can lift. A scanned manual or a two-column bulletin goes through text extraction before chunking, and optical character recognition that reads straight across a page interleaves the columns: a torque value from one procedure lands beside the part number of another, the chunk is indexed and retrieved, and Claude cites it faithfully while the answer is wrong. Treat extraction as a stage with its own checks. Use layout-aware extraction that keeps reading order, tables and columns. Keep page and section anchors on every chunk, so a citation leads back to the source page. Measure extraction quality for each document, for example by spot-checking pages against the original and counting lines that fail a sanity check. Hold back (quarantine) any document under the threshold until a better extractor or a person fixes it. In the first-lost-stage method this is an ingestion failure: the golden text never existed in the index in a usable form, so a reranker, a larger model or a better prompt cannot help. The supplier's 1990s vessel manuals are scans; it re-extracts them with a layout-aware tool, quarantines pages that fail, and tags the golden questions that depend on scanned pages so their recall is reported apart.",
      "Anthropic offers no embedding model; its docs say compare vendors, then describe Voyage AI. Choose on training data (more, or from your domain, embeds that domain better), speed (lookup and end to end, vital at production scale) and customisation (further training on private data, or domain-specific models). Contextualised chunk models such as voyage-context-4 give each chunk a vector reflecting its whole document with no added text; only the vectors change, so BM25 still sees the bare chunk. Set input_type to document for chunks and query for questions, never omitted or None. output_dtype on supported models: float is the default and most accurate; 8-bit integers cut storage, memory and cost fourfold, 1-bit 32-fold. Matryoshka vectors shorten by keeping the leading dimensions and renormalising to length 1. Contexts lengthen chunks; if contextual embeddings do worse, chunks may be cut at the model's input limit, so pick a larger window. Questions and chunks need the same model, since vectors from two models cannot be compared: a new model means re-embedding the corpus first.",
      "Embeddings capture meaning but can miss exact matches; BM25 excels on identifiers and technical terms. In the supplier's test the vector index ranked a bulletin on storing spare gaskets first and never returned the FV-12 chunk. Hybrid search runs both, merges and de-duplicates. Cosine similarity is at most 1 while BM25 is unbounded (8.4 is ordinary), so summing raw scores lets BM25 decide. Fuse by rank instead: reciprocal rank fusion gives a chunk 1 / (k + rank) in each list and adds them, with k often 60 (not the k of recall@k). At k = 60 the bulletin, fourth in BM25 and first in vectors, scored 1/64 + 1/61 = 0.0320; the FV-12 chunk, first in BM25 only, scored 0.0164 despite its title line. With contextual chunks its context mentioned replacing FV-12's door gasket with G-2290, the vector index ranked it second, and it scored 1/61 + 1/62 = 0.0325, now first. The cookbook takes 150 per search with weighted RRF on Elasticsearch, which you must run. In Anthropic's tests contextual embeddings cut top-20 retrieval failures by 35%, plus contextual BM25 by 49%. Foundations' hybrid strategy (preload some data, fetch the rest) is unrelated and does nothing for missed identifiers.",
      "Reranking is a second stage: retrieve more candidates than needed (Anthropic took 150), rescore them with a slower, more accurate model (a Voyage AI reranker, or Claude as in the RAG cookbook) and keep the best (Anthropic kept 20). Answers improve and generation gets cheaper and faster because the model reads less, but reranking adds some latency even in parallel. More chunks make the answer likelier to be present but can distract; in Anthropic's tests 20 beat 10 and 5, so experiment. Reranking on both contextual methods cut failures by 67%. The cookbook says contextual embeddings alone give the best value for most systems; add hybrid search and reranking for 2 to 3 more points of precision if you can pay for the infrastructure and about 100 to 200 ms a query. The supplier pays, because brewers quote part numbers, and keeps 10 chunks to bound cost and waiting. A reranker only reorders what it receives, so it cannot restore a chunk the first stage missed. The supplier's Claude reranker returns ids and scores by structured output, drops invented or repeated ids, and keeps the first-stage order unscored if the stop reason is not end_turn, the text is missing or nothing was scored.",
      "Relevance is the last test a passage must pass, not the first. Some facts about a chunk are rules, not scores, and they belong in trusted metadata applied as hard filters before any ranking, because the closest semantic match can be a passage the user may not see, a superseded revision or an unapproved draft. Access comes first. Derive the caller's scope from the authenticated session, never from the question or the prompt, and apply it in the data layer as a filter the caller cannot remove: a mandatory server-side filter on every query, or a separate namespace or index per tenant. When the scope is unknown, return nothing (fail closed). A system-prompt line telling Claude to ignore restricted documents is not a control: once a passage is in the request it has already reached the model, the logs and perhaps the answer. Prove the boundary with deliberate cross-tenant test queries that must come back empty. The order is therefore filter, then hybrid search, then rerank.",
      "Index metadata lags behind reality. If access is revoked at 10:00 and the index's copy of the permissions syncs overnight, the index keeps offering that file all day. Use the index's ACL fields only to narrow the candidates, then check each remaining candidate against the live permission source before it enters the request, and purge derived copies (cached answers, summaries, contexts) when access is revoked. Currency works the same way. Store the revision, the effective-from and effective-to dates and the approval status with every chunk, filter to the approved revision in force on the question's date before scoring, and cite the revision used; keeping old revisions is what lets you answer a question about a past date correctly. During an indexing gap a withdrawn document is still searchable, so confirm in the document catalogue that each retrieved source is still published; if it is not and no replacement is indexed, take the NOT_FOUND route instead of answering from it. Live data needs the same honesty: a tool that reads a warehouse view or a stock level returns an as-of time and a freshness status with its result, the request carries them and the answer shows them, so a stale figure is never presented as current. The supplier filters by customer and site from the engineer's login, checks bulletin status (current, superseded, withdrawn) in its catalogue, and prints the as-of time beside every live stock figure.",
      "Grounding at scale has three parts. Source citation: citations guarantee valid pointers, proving the cited text exists but not that it supports the claim, so check citation accuracy as Anthropic's research-system grader did. search_result blocks cite whole text blocks, so split a chunk into logical text blocks for shorter citations; with document blocks, a plain text document allows sentence citations and a custom content document stops splitting. Citation size does not change what the index finds. Give results permanent source URLs, send only the most relevant, and avoid JSON-only prompts, which can leave few or no citations. Uncertainty declaration: explicit permission to admit uncertainty can drastically cut false statements, and a fixed form with a route is easiest for code; the supplier's NOT_FOUND shows a manual-search link. It means the retrieved passages lack the answer, not the corpus. A sentence on what the passages do not cover usually lacks a citation and lowers coverage, so include such answers in the labelled set. These techniques reduce hallucinations without ending them: validate critical facts such as a clamp torque.",
      "Confidence signals are measurements your code takes on one answer: citation coverage (the share of answer text carrying a citation), the best reranker score against a threshold set on labelled data, agreement across several runs of the same prompt (differences can indicate hallucination), and the fixed not-found reply. Claude's own stated confidence is not one of them: nobody has checked that number against labelled data, and a confident tone is no sign of accuracy. Anthropic's 2022 research trained models to predict whether they knew an answer; predictions were good but less well calibrated on new tasks. The supplier routes each answer four ways: to support (stopped early, no text, or coverage below threshold) for a support engineer; not in retrieved (NOT_FOUND, or retrieval returned nothing), with the manual-search link; show with caveat (best reranker score below threshold or absent); and show.",
      "When end-to-end accuracy drops you know something failed, not where, so the RAG cookbook says evaluate retrieval and the whole system separately. Retrieval metrics: recall@k (share of golden chunks in the top k), precision (share of returned chunks that are relevant) and MRR (mean reciprocal rank, how high the first correct result sits). Take every failed question and locate the earliest stage at which its golden chunk vanished: ingestion (not indexed, or an old version), chunking (an answer split across chunks with a part not reaching Claude, or a chunk without context), embedding (different models or input types, or a truncated chunk), query (poor search terms; Anthropic's agents often wrote overly long, specific queries that found little), first-stage retrieval (not among the candidates), reranking (a candidate the reranker dropped) and generation (Claude had it, yet answered wrongly or without citing it). Embedding, query and context faults show up as first-stage misses; compare that question's BM25 and vector lists to tell them apart. Count each failure once, at its first losing stage, and fix the stage with most failures first.",
      "The supplier ran 50 golden questions, 25 quoting a part number or fault code, through version one (50 candidates, 10 kept). Code questions: recall@50 0.56, recall@10 0.52. Others: recall@50 0.96, recall@10 0.92. Of 16 failures, 11 were first-stage (10 with a code), 2 reranking, 2 generation and 1 ingestion. Most golden chunks were gone before reranking, so neither a stronger reranker nor a larger answer model could have helped; the cause was a vector-only index blind to exact identifiers, fixed with BM25, RRF and contextual chunks, then recall@50 measured again. Exam distractors: far more chunks in the request, Foundations' hybrid strategy against missed identifiers, run-time agentic search when the latency budget is tight, treating NOT_FOUND as proof the corpus lacks the answer, and 67% used as a universal figure. Anthropic's 35%, 49% and 67% are averages over four document kinds with one embedding model at the top 20 (the 67% with the Cohere reranker): measure on your own data."
     ],
     "tables": [
      {
       "cap": "Retrieval architecture, and what must be decided before ranking",
       "h": [
        "Situation",
        "Choice",
        "Why"
       ],
       "r": [
        [
         "Users wait for each answer; corpus far larger than the window",
         "Index (RAG), refreshed on every new or changed document",
         "Prepared retrieval is faster than exploring at run time"
        ],
        [
         "Documents change constantly; accuracy and transparency matter more than speed",
         "Agentic search with tools",
         "No stale index; you can see how it found results"
        ],
        [
         "Starting out, no latency pressure",
         "Agentic search first; add semantic search if you need speed or more variations",
         "Anthropic's Agent SDK advice"
        ],
        [
         "Identifiers missed by vector search",
         "Add BM25 and fuse by rank; add contextual chunks",
         "Embeddings miss exact matches; BM25 catches them"
        ],
        [
         "Users or tenants with different access share one index",
         "A mandatory server-side filter from the authenticated session, or a namespace per tenant; fail closed when scope is unknown",
         "A prompt cannot enforce access; a passage in the request has already leaked"
        ],
        [
         "Access can be revoked faster than the index syncs",
         "Index ACLs narrow the candidates; a live permission check on each one before context assembly; purge caches on revocation",
         "Index metadata lags behind the permission source"
        ],
        [
         "Several revisions or unapproved drafts are indexed",
         "Filter to the approved revision in force on the question's date before scoring; cite the revision",
         "The closest match can be superseded or unapproved"
        ],
        [
         "Answers draw on live data from a tool",
         "Return an as-of time and freshness status with the result and show them with the answer",
         "A stale figure otherwise looks current"
        ]
       ]
      },
      {
       "cap": "First stage that lost the golden chunk, and the fix",
       "h": [
        "Stage",
        "What you see",
        "Fix there"
       ],
       "r": [
        [
         "Ingestion",
         "Chunk not in the index, an old version, or text garbled by extraction (columns merged by OCR)",
         "Index on upload and on change; layout-aware extraction, page anchors, a quality threshold and quarantine"
        ],
        [
         "Chunking",
         "Answer split across chunks, a part never reached Claude; chunk lacks context",
         "Overlap, title and heading prefix, contextual retrieval"
        ],
        [
         "Embedding or query",
         "Shows as a first-stage miss; vector list misses what BM25 finds, or neither finds it",
         "Same model and input_type for both sides; larger input limit; shorter queries"
        ],
        [
         "First-stage retrieval",
         "Golden chunk not among the candidates",
         "BM25 with RRF, more candidates, contextual chunks"
        ],
        [
         "Reranking",
         "Among the candidates, not kept",
         "Better reranker prompt or model, keep more"
        ],
        [
         "Generation",
         "In the context, answer wrong or uncited",
         "Grounding prompt, NOT_FOUND, citations"
        ]
       ]
      },
      {
       "cap": "Routing one answer on measured signals",
       "h": [
        "Signal",
        "Route"
       ],
       "r": [
        [
         "Stopped early, no text, or citation coverage below threshold",
         "To a person (support)"
        ],
        [
         "NOT_FOUND, or retrieval returned nothing",
         "Say the retrieved passages lacked it; offer manual search"
        ],
        [
         "Cited, best reranker score below threshold or missing",
         "Show with a caveat"
        ],
        [
         "Cited, strong reranker score",
         "Show"
        ],
        [
         "Retrieved source withdrawn in the catalogue, no replacement indexed",
         "NOT_FOUND route: do not answer from it"
        ],
        [
         "Live-data result older than its freshness limit",
         "Show with the as-of time and a caveat, or refresh first"
        ],
        [
         "Claude says it is 95% confident",
         "Not an input: unvalidated against labelled data"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Rank fusion that never adds raw scores, and the first stage that lost the golden chunk (Python)",
      "text": "def rrf(lists: dict[str, list[str]], k: int = 60,\n        weights: dict[str, float] | None = None) -> list[tuple[str, float]]:\n    weights = weights or {}\n    scores: dict[str, float] = {}\n    for name, ids in lists.items():\n        w = weights.get(name, 1.0)\n        for rank, chunk_id in enumerate(dict.fromkeys(ids), start=1):   # duplicates count once\n            scores[chunk_id] = scores.get(chunk_id, 0.0) + w / (k + rank)\n    return sorted(scores.items(), key=lambda kv: (-kv[1], kv[0]))\n\n# bulletin: BM25 rank 4, vector rank 1 -> 1/64 + 1/61 = 0.0320\n# FV-12 chunk with context: BM25 rank 1, vector rank 2 -> 1/61 + 1/62 = 0.0325\n\ndef first_lost_stage(t: dict) -> str:\n    golden = set(t[\"golden\"])\n    if not golden:\n        raise ValueError(\"label the golden chunks first\")\n    if not t[\"indexed\"] or not t.get(\"extracted_ok\", True):\n        return \"ingestion\"                # missing, stale, or garbled by extraction\n    if t[\"split_answer\"] and not golden <= set(t[\"top\"]):\n        return \"chunking\"                 # one part of a split answer never reached Claude\n    if not golden & set(t[\"candidates\"]):\n        return \"first_stage\"              # embedding and query faults land here too\n    if not golden & set(t[\"top\"]):\n        return \"reranking\"\n    if t[\"correct\"] is None:\n        return \"ungraded\"\n    if not t[\"correct\"] or not golden & set(t[\"cited\"]):\n        return \"generation\"              # right but uncited counts as a generation failure\n    return \"passed\""
     },
     "know": [
      "A later stage cannot recover what an earlier one lost. Find the first stage that dropped the golden chunk and fix the stage with the most failures.",
      "Evaluate retrieval (recall@k, precision, MRR) separately from end-to-end accuracy; a drop in the end-to-end score does not say where.",
      "Agentic search: no stale index, more tokens and slower. Index: faster, needs upkeep. Waiting users plus a huge corpus point to an index.",
      "Chunk with overlap and a title line; contextual retrieval adds a 50 to 100 token context before embedding and BM25, once, at ingestion. Use the same embedding model on both sides with input_type document for chunks and query for questions; a new chunk size or embedding model means re-indexing everything.",
      "BM25 catches identifiers that embeddings miss. Fuse by rank with RRF (k often 60), never by adding raw scores.",
      "A reranker only reorders the candidates it receives. Contextual embeddings alone are the best value for most systems; hybrid plus reranking buys 2 to 3 points for 100 to 200 ms.",
      "Citations prove the text exists, not that it supports the claim. JSON-only prompts can suppress citations. NOT_FOUND means the retrieved passages lack it, not the corpus.",
      "Route on measured signals (coverage, reranker score, agreement across runs, the fixed not-found reply) with thresholds set on labelled data, never on Claude's stated confidence.",
      "Access, revision, approval and publication status are hard filters from trusted metadata, applied before ranking. Scope comes from the authenticated session, is enforced in the data layer and fails closed; candidates are checked against the live permission source, because index ACLs lag revocation. (General engineering practice, not from Anthropic's docs.)",
      "Ingestion is a stage with checks: layout-aware extraction for scanned and multi-column documents, page anchors, a quality threshold and quarantine. Live-data results carry an as-of time that the answer shows. (General engineering practice, not from Anthropic's docs.)"
     ],
     "build": [
      "Worked question (domain 2)",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q2--domain-2-the-inspection-reports-that-waited-for-every-retry"
     ],
     "traps": [
      {
       "move": "Bolt on a reranker although the golden chunk never appears among the first-stage candidates",
       "why": "Reranking just reorders the candidates retrieval returned; a chunk retrieval missed is invisible to it. Fix the first stage: BM25 with rank fusion, more candidates, or contextual chunks."
      },
      {
       "move": "Merge BM25 and vector results by adding their raw scores",
       "why": "BM25 scores have no upper bound and cosine similarity is at most 1, so BM25 decides the order. Fuse ranks with reciprocal rank fusion."
      },
      {
       "move": "Embed questions with a new embedding model while the index still holds the old model's vectors",
       "why": "Vectors from two models cannot be compared. Re-embed the whole corpus with the new model before switching questions over."
      },
      {
       "move": "Escalate to a person only when Claude's self-assessed confidence falls under 70 out of 100",
       "why": "Nobody has validated that number against labelled data, and a confident tone does not signal accuracy. Route on citation coverage and reranker score with thresholds set on labelled data."
      },
      {
       "move": "Treat every cited answer as grounded because its citations point to real text",
       "why": "Citations guarantee valid pointers, not support. Check citation accuracy: does the cited text back the claim?"
      },
      {
       "move": "Rework the answer prompt after an end-to-end accuracy drop without scoring retrieval on its own",
       "why": "If the golden chunk never reached the context, no prompt can recover it. Measure retrieval separately and find the first stage that lost the chunk."
      },
      {
       "move": "Send all 50 retrieved chunks so the answer is somewhere in the request",
       "why": "More chunks can distract the model and raise cost and latency, and may break a cost or latency limit. Rerank the candidates and send the few best."
      },
      {
       "move": "Read NOT_FOUND as proof the corpus does not contain the answer",
       "why": "It means only that the retrieved passages lacked it. The corpus may still hold it; offer search, and check retrieval for that question."
      },
      {
       "move": "Tell Claude in the system prompt to ignore documents the user is not allowed to see",
       "why": "Once a restricted passage is in the request it has reached the model and your logs, and a prompt is not an access control. Derive scope from the authenticated session and enforce it as a mandatory filter or tenant namespace in the data layer before context assembly, failing closed. (General engineering practice, not from Anthropic's docs.)"
      },
      {
       "move": "Rely on the index's nightly ACL sync to remove a user's access",
       "why": "Until the sync runs, the index keeps offering files the user has lost. Narrow with the index ACLs, then check every candidate against the live permission source before it enters the request, and purge cached answers and summaries on revocation. (General engineering practice, not from Anthropic's docs.)"
      },
      {
       "move": "Let the reranker prefer the newest revision when several versions match",
       "why": "The newest can be an unapproved draft, and a score is a preference, not a rule. Filter to the approved revision in force on the question's date before ranking, and cite the revision used. (General engineering practice, not from Anthropic's docs.)"
      }
     ]
    }
   ],
   "remember": [
    "One retry path for every failure is the root cause: branch on the class, and treat a stream as finished only at message_stop.",
    "A refusal is a 200: no error dashboard sees it, so emit an event.",
    "Rate limits are shared across inference_geo values; the spend cap means stop and tell a person.",
    "The 429 names the binding limit; more workers or RPM do nothing for OTPM.",
    "A workspace limit is a ceiling, not a reservation.",
    "All 200s in staging is not a safe migration: progress text, effort and refusals change silently.",
    "Canary by new conversation; pin Managed Agents callers to explicit versions.",
    "A reranker cannot rescue a chunk the first stage never found; access is a data-layer filter, never a prompt line; never trust Claude's own confidence score."
   ]
  },
  {
   "id": "d3",
   "code": "D3",
   "title": "Observability and production monitoring",
   "w": 12,
   "eps": "Lessons 3.1 to 3.3",
   "t": 2,
   "summary": "How to see what a Claude system in production is doing, and to know when it stops working: instrument agent loops and tool calls as one distributed trace, count tokens and cost once, read cache diagnostics, record citations, retrieval versions and actions as evidence, and set content modes under privacy rules such as zero data retention (3.1); define SLIs and SLOs that count refusals and cut-off replies as bad and record whether tool actions were actually confirmed, page on the burn rate, alert on the refusal-fallback gap, build dashboards that show each cost figure's source and delay, and catch quality drift, behavioural regressions, anomalous usage and drift after model updates (3.2); and analyse high-volume traces with per-dependency views and by sampling whole sessions, weighting what was kept, comparing named cohorts with the rest under a correction for many comparisons, and sizing the systemic issue with clustered intervals (3.3).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/03-observability-and-monitoring.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q3--domain-3-the-chapters-that-never-arrived"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=2"
    ]
   ],
   "highlights": [
    "Join SDK and API spans in one trace: only the SDK sees tools your application runs, and traceparent puts the API's spans under yours.",
    "Count each token once (one source per request, one copy per span, no cache counts added to a span's input) and reconcile with the Usage and Cost Analytics API, never bill from spans.",
    "ZDR covers what Anthropic stores, not your observability vendor: production runs on Metadata only with opaque IDs, whatever the retention arrangement.",
    "A refusal, a max_tokens stop and a mid-stream error all arrive as HTTP 200: count good replies by stop reason and error type, then page on the burn rate over two windows.",
    "After a model update, split every panel by served model and effort, keep the SLOs, soak against a fixed ceiling and build new bands.",
    "A systemic fault is a rate in one slice: keep every failure at the tail, weight by keep rate, name the cuts, correct for many comparisons, confirm, then read the traces."
   ],
   "subs": [
    {
     "title": "3.1 · Telemetry and instrumentation",
     "w": null,
     "short": "Decide what every request, tool run and agent step emits, with which IDs, which content and to which destination, so that a wrong or slow answer can be traced to its step without carrying customer data where policy forbids it. Join SDK and API spans in one trace, count each token once, read cache diagnostics with the read count, record citations and actions as evidence, and set content modes per destination.",
     "terms": [
      [
       "telemetry",
       "what a running system reports about itself: traces, metrics and structured log events, exported here in the OpenTelemetry format"
      ],
      [
       "trace and span",
       "a trace is the record of one run through your system; a span is one step inside it (a model request, a tool run), and each span can have a parent, so a trace is a tree"
      ],
      [
       "SDK tracing and API tracing",
       "SDK tracing runs in your process and covers each Messages API request plus each tool your code runs; API tracing is switched on with a Console telemetry destination and covers what the API itself runs"
      ],
      [
       "traceparent",
       "the W3C header the SDK sends to the API carrying the trace ID, the parent span ID and a sampled flag, so API spans land under your spans"
      ],
      [
       "content mode",
       "the per-destination and per-client setting that decides whether spans carry prompts, responses and tool data (Full content) or only identifiers, timings, status and counts (Metadata only, the default)"
      ],
      [
       "zero data retention (ZDR)",
       "an arrangement under which Anthropic keeps no prompts or responses at rest once the API has replied; it says nothing about what your own observability platform keeps"
      ],
      [
       "cache diagnostics",
       "an API feature: send a diagnostics object naming the previous response and the API reports where this request first diverged from it (model, system prompt, tools or messages)"
      ],
      [
       "opaque ID",
       "a stable identifier, such as an HMAC of an account number, that lets you join one person's events inside your systems but identifies nobody outside them"
      ],
      [
       "structured log event",
       "one record per step with a fixed set of fields, so events can be filtered, counted and joined to traces by ID"
      ]
     ],
     "scope": "Instrument a production Claude system so that it is debuggable and respects privacy rules: distributed traces across agent loops and tool calls, token and cost metrics that count each token once, cache-performance diagnostics, traceability of grounding and reasoning, structured log events with joining IDs, and content-capture settings chosen under constraints such as zero data retention.",
     "lesson": [
      "One user question rarely means one request. A tool-using assistant may send three Messages API requests and run two tools before it answers, and a log line per request cannot show how those steps connect. Runs also differ from one another even with identical prompts, so when a customer reports a wrong figure that a retry gets right, the only useful evidence is the record of the run that failed. Instrumentation practice is the set of choices about what each request, tool run and agent step emits, carrying which IDs and which content, to which destination. The exam judges it against two requirements together: debuggability (you can find the step that made an answer wrong or slow) and privacy (no personal data reaches a store your rules forbid). The Claude API, the Anthropic SDKs and the Agent SDK all export OpenTelemetry; the Agent SDK emits all three signal types: traces, metrics and structured log events. Picture a regional energy supplier whose billing assistant answers questions such as 'Why did my October bill go up?' through the Python SDK's tool runner. Two tools run inside the supplier's own application: get_meter_readings (the account's readings and tariff) and search_tariff_terms, which returns tariff passages as search_result blocks so Claude can cite them. Customer data must stay in the supplier's systems, the telemetry goes to an observability platform another company operates, and the test environment holds only invented accounts.",
      "Spans come from two places. SDK tracing runs in the application and emits a span for each Messages API request and for each tool the tool runner executes. API tracing starts when you add a telemetry destination in the Console; the API then emits a span per Messages API request and, beneath it, a span per model request and per tool the API runs itself, such as a server tool, so one Messages API request can hold several model requests. The API never runs get_meter_readings, so with API tracing alone the trace shows Claude asking for that tool and nothing about how long it took or whether it failed. That is the first exam trap: a Console destination alone for an agent whose tools run in your code. Configure both and join them into one tree: register a tracer provider before the first call you want traced, call the SDK from inside a span of your own, and let the SDK send the traceparent header. Without traceparent the API's spans sit in traces of their own. With its sampled flag off, which your sampler decides, the API emits nothing for that request or anything under it. The supplier's tree reads: billing.answer (its own span), then anthropic.messages.tool_runner, then one anthropic.messages.create CLIENT span per request with the API's SERVER span beneath, beside one anthropic.custom_tool_use span per tool run.",
      "Four situations need care. Streams: spans you start while reading a stream become siblings of the SDK span rather than its children, so open your own span around both the call and the read loop; the SDK span closes only when the stream is read to the end or closed, so close any stream you abandon or it stays open for ever in the trace. MCP: with the MCP connector the API passes the trace context on to your MCP server. Claude Managed Agents: one session's spans can fall into several traces, so collect them by their anthropic.session.id, or a single thread's spans by gen_ai.conversation.id. In the Agent SDK, every step of the agent loop becomes a span and subagent spans nest under the parent's tool span, so a whole delegation chain is one trace; the CLI that the SDK launches does the exporting and by default stays silent when an export fails, so check that spans actually arrive. A Console destination accepts only an HTTPS URL on port 443 with a hostname. As read on 2 December 2026, both OpenTelemetry support (on every model) and Agent SDK tracing were beta features, so span names and attributes may change: pin the SDK version or your dashboards can break quietly (check docs.claude.com).",
      "Token totals built from spans go wrong in three ways, each of which inflates the number. Two sources: with SDK and API tracing on, each request yields an SDK span plus an API span, each carrying the same tokens, so sum one source per request, preferring the API spans when both exist, and within the API take either the request span or the anthropic.model_request spans beneath it, never both. Repeat delivery: a destination may receive the same span twice, so keep one span per trace ID and span ID pair. Two meanings of input: gen_ai.usage.input_tokens on the platform's spans is a total that already contains cache reads and cache writes, whereas usage.input_tokens in a Messages API response is only the uncached part of the input, and Claude Code's spans, events and metrics follow the response's meaning. Adding cache counts to a span's input therefore counts the cache twice. A quick check that you are reading the right field: for one response, the span's input count should equal usage.input_tokens plus cache_creation_input_tokens plus cache_read_input_tokens from that response. In a test of the billing assistant with five requests and one span delivered twice, the correct input total was 15,400 tokens; summing SDK, API request and model_request spans plus the duplicate gave 49,300, and adding cache counts to the span input gave 26,400. The fix is never to halve a total that looks doubled; it is to find which spans were counted twice. API spans carry the tokens your organisation is billed for even when a request fails or is cancelled; the SDK span holds what the response reported, which can be lower or missing in those cases. Compaction, where Claude summarises older turns on the server, is left out of gen_ai.usage.*, so add the request span's anthropic.usage.compaction.* attributes, or the anthropic.compaction spans on the API side, but not both. Thinking tokens are billed as output even when no thinking text comes back, and after a fallback a span shows only the usage of the model that produced the response.",
      "Cost needs a price list and a reconciliation. The platform's spans carry counts, not prices, so price totals with your own rate table and raise an error when a served model has no rates, rather than silently dropping its tokens. Know what other products' cost figures mean before you use them. The Agent SDK's cost fields are client-side estimates, unfit for billing end users; its result usage excludes subagents while modelUsage includes them. Claude Code's cost metrics are approximations. A Managed Agents session reports cumulative usage and cost at public list prices, and each thread also has a cost, but each thread figure is rounded separately and excludes the session's running-time cost, so the threads never sum exactly to the session: the session figure is the one to trust, and a negotiated rate makes your invoice differ again. Exported spans are not guaranteed to be a complete record of API usage, so check daily totals against the Usage and Cost Analytics API, which also counts requests that never produced a span and typically shows data within 4 hours; the older Usage and Cost API now documents data within about 30 minutes (as of December 2026, check docs.claude.com).",
      "Cache diagnostics turn 'the cache missed' into 'the cache missed because of this'. A cache_read_input_tokens of zero shows a miss but not its cause, and reordering the tools, stamping the time into the system prompt or editing an earlier message will each invalidate the prefix without warning. Send a diagnostics object on every request, with previous_message_id set to the previous response's ID (null on the first). The API keeps a fingerprint, hashes and token-count estimates only, for each request that carried the object, compares the pair and reports the earliest point of divergence: model, system prompt, tools or message history. Read that result together with the read count, because diagnostics alone never says whether the cache hit. No divergence with reads above zero is a hit. No divergence with zero reads means the requests matched but there was nothing to read: the entry expired, or the prefix is shorter than the model's minimum cacheable length (512 tokens on Claude Sonnet 5.5 as of December 2026), so do not hunt through the prompt for a change. A *_changed reason with zero reads names the cause to fix. A *_changed reason with reads above zero is rare: a late change while an earlier breakpoint still hit, low impact, but still fix it. previous_message_not_found or unavailable means no comparison was made, which is not evidence of a change; the earlier request may have run in another workspace (each workspace has its own cache) or its fingerprint may have expired, which happens after a short time. A null cache_miss_reason means the comparison was still running, so treat it as inconclusive and look at the next turn. Only the earliest divergence is reported, so fix it and look again, and treat cache_missed_input_tokens as a rough byte-length estimate, never a billing figure.",
      "Traceability means following an answer back to the passages it cites and the steps that produced it. For grounding, give every search_result a stable source string that is the passage's key in your index plus its version, such as tariff-terms/2026-10#4.3; a citation in telemetry then points at the exact passage without carrying its text. Four facts matter: citations on search results are off until you enable them; Claude cites whole search-result blocks; a prompt demanding JSON only may yield few citations or none, and structured outputs cannot be combined with citations; and switching citations on or off changes the system prompt, so the cache misses once. Record per response the number of text blocks, how many cite nothing, the cited share, the cited keys, and any cited key the search never returned. In the billing test, an answer had four text blocks; three cited clauses 4.3 and 4.1, and the fourth stated an estimated next bill of £182 with no citation, a cited share of 0.75. That figure came from get_meter_readings, which returns plain JSON, and a plain JSON tool result gives Claude nothing to cite. So a cited share below 1 is a prompt to read the uncited blocks, not proof of an unsupported claim; here the team checks the £182 against its own account records.",
      "Reproducing a wrong answer needs the inputs the model actually saw, and a rerun will not give you them: runs differ even with identical prompts, and the index behind the search tool may have been rebuilt since. So, as our practice, the retrieval step gets its own span, carrying metadata that lets you rebuild the context without copying any content: the filters the query used (tariff region, effective date, product), the version of the index and of the chunking it was built with, and the IDs and ranks of the candidate passages returned, including the ones Claude did not cite. Version the citation source key too (tariff-terms/2026-10#4.3, not tariff-terms#4.3), so the citation itself says which edition was quoted. Beside it, the request event already holds the prompt version, the requested and served model and the effort setting. With those values the supplier can rebuild the exact context from its own stores; none of them is personal data, so they sit safely in Metadata only telemetry. The same discipline crosses service boundaries. When a tool changes something in another system, such as applying a bill credit, pass the trace context (traceparent) to that service and write the trace ID onto the operation's idempotency record. A support case can then be followed from the reply the customer read to the credit that was, or was not, applied. A trace that stops at the edge of the assistant cannot answer whether the action happened.",
      "Reasoning is weaker evidence than it looks. A thinking block never exposes the raw chain of thought: setting display to \"summarized\" gets you a summary produced by a separate model, from Claude 5 onward the default display is \"omitted\", which leaves the thinking text blank until you opt in, and safety-redacted reasoning arrives as redacted_thinking blocks with no readable text. Anthropic's research also found that reasoning models do not always report what actually influenced their answers. So treat the recorded actions as the primary evidence of what an agent did: which model served, each tool call with its arguments and result, and each stop reason. A thinking summary can support that record, never replace it. Treating a trace's thinking summary as the explanation for a wrong action is a named trap.",
      "Structured log events make steps countable and joinable. The Agent SDK emits a structured record for each prompt, API request, API error and tool result, with joining IDs: prompt.id ties together all events of one prompt; request_id is the server's ID from the request-id header that support will ask for; client_request_id survives when a request timed out before the server assigned one; and trace_id and span_id link the event to its trace whenever TRACEPARENT is present. The identity attributes the CLI attaches describe your service's credential, not the person using it, so add your own opaque user ID, with the Agent SDK as a resource attribute on each query() call through OTEL_RESOURCE_ATTRIBUTES, percent-encoding the value first because that variable reserves commas, spaces and equals signs. Retries hide inside clients: Claude Code retries a failed API request internally and emits one api_error event only after the last attempt fails, with an attempt attribute counting the tries, and the Anthropic SDK client likewise retries within a single call. To keep a record per attempt, turn max_retries down to 0, run the retries in your own loop and write each attempt's number to the log. The billing assistant emits billing.model_request per request with the opaque account ID, the conversation ID, the request and response IDs, the requested and served models (they differ after a fallback or behind an alias), the stop reason, the four usage counts, the cache verdict, and the grounding and reasoning counts; billing.tool_result records passage keys but no query or passage text.",
      "Content capture is where privacy is won or lost. Each SDK client and each destination carries a content mode. Metadata only is the default and exports identifiers, timing, status and token counts plus text you pick, such as tool names. Full content adds prompts, responses and tool arguments and results, which your observability platform then keeps under its own retention and access rules. Two ZDR arrangements appear in the current docs: Legacy ZDR, and the beta Enterprise Frontier Safeguards ZDR (EFS ZDR). Five facts decide the mode. ZDR governs what Anthropic stores; Full content is still allowed, because the API holds Messages content only in memory until it delivers it, and the destination keeps it from then on. The API does not enforce your policy: it blocks some ineligible features under ZDR and accepts others, so your configuration must. A HIPAA, FERPA or K-12 restriction applies only to API destinations, which then export metadata whatever their mode; SDK spans are unaffected, so set the SDK client to Metadata only yourself. IDs leave in every mode, including the SDK's conversation ID, and the API drops a user.id in baggage only when it contains an email address, so an account number would pass straight through: export an HMAC instead. A span inherits the ZDR eligibility of the feature it records: Managed Agents is not ZDR eligible except self-hosted under Legacy ZDR, and cache diagnostics is eligible with a qualification, because it keeps a fingerprint briefly. Message threads, where the API holds the conversation, are not ZDR eligible and the tool runner uses one by default, so the supplier sets thread=False and sends full history, which also means a messages_changed verdict reflects a real edit. The Agent SDK and Claude Code capture no prompt, response or tool content by default; OTEL_LOG_USER_PROMPTS (which under the detailed beta tracing mode also puts the response text on a span, so treat it as exporting both), OTEL_LOG_ASSISTANT_RESPONSES (which falls back to the prompts setting when unset, so set it to 0 if you want prompts without responses), OTEL_LOG_TOOL_DETAILS, OTEL_LOG_TOOL_CONTENT and OTEL_LOG_RAW_API_BODIES each add content, and should stay unset unless the pipeline is approved to hold that data. The supplier runs production on Metadata only, keeps Full content and summarised thinking for the invented-account test client, and adds a collector rule that strips content if a client sends it anyway. Exam pattern: match evidence to cause (a missing tool step, inflated totals, zero cache reads, forbidden content, a wrong answer) and strike alert thresholds offered when the question asks what to emit, halving a doubled total, switching tracing off because of ZDR, and extra logging offered as a control, since logging detects rather than prevents."
     ],
     "tables": [
      {
       "cap": "What the telemetry shows, the cause, and the instrumentation fix",
       "h": [
        "Evidence",
        "Cause",
        "Fix"
       ],
       "r": [
        [
         "The trace shows Claude asking for a tool, but no timing or result for it",
         "The tool runs in your application, and only API tracing is on",
         "Turn on SDK tracing and call the SDK inside a span of your own"
        ],
        [
         "API spans sit in traces of their own",
         "No traceparent reached the API, or the call ran outside your span",
         "Register the tracer provider first; call the SDK inside your span so it sends traceparent"
        ],
        [
         "Your caption or chunk spans sit beside the SDK span; some SDK spans never end",
         "Spans started while reading a stream are siblings; abandoned streams stay open",
         "Wrap the call and the read loop in one span; close every stream you stop reading"
        ],
        [
         "Token totals far above the bill",
         "Two sources per request, repeat deliveries, or cache counts added to an input that includes them",
         "One source per request (API preferred), dedupe on trace ID and span ID, no cache add-on"
        ],
        [
         "Cache reads fall to zero",
         "Unknown until diagnostics are read",
         "Read the diagnostics verdict with the read count before editing the prompt"
        ],
        [
         "Prompts or account numbers in the vendor's store",
         "Full content on a production client or destination; raw IDs exported",
         "Metadata only in production, opaque IDs, a collector rule that strips content"
        ],
        [
         "A wrong answer cannot be reproduced, and the index has been rebuilt since",
         "The retrieval span recorded only a duration and a result count",
         "Record filters, index and chunking versions, candidate passage IDs and ranks, versioned source keys, prompt version, served model and effort"
        ],
        [
         "A wrong figure in an answer",
         "Unknown until the record is read",
         "Follow its citations and tool calls; read uncited blocks against your own records"
        ],
        [
         "Support cannot tell whether a tool's change happened in the other system",
         "The trace stops at the assistant; the downstream record has no trace ID",
         "Propagate traceparent and write the trace ID onto the operation's idempotency record"
        ]
       ]
      },
      {
       "cap": "Reading cache diagnostics together with cache_read_input_tokens",
       "h": [
        "Diagnostics result",
        "Reads",
        "Verdict and action"
       ],
       "r": [
        [
         "No divergence",
         "Above zero",
         "Hit"
        ],
        [
         "No divergence",
         "Zero",
         "Nothing to read: entry expired or prefix below the minimum cacheable length; do not search the prompt"
        ],
        [
         "A *_changed reason (system, tools, messages, model)",
         "Zero",
         "Fix that change, earliest divergence first"
        ],
        [
         "A *_changed reason",
         "Above zero",
         "Rare: a late change while an earlier breakpoint hit; low impact, still fix"
        ],
        [
         "previous_message_not_found or unavailable",
         "Any",
         "No comparison made; not evidence of a change (other workspace, expired fingerprint)"
        ],
        [
         "cache_miss_reason is null",
         "Any",
         "Comparison still running: inconclusive, check the next turn"
        ]
       ]
      },
      {
       "cap": "Content-capture decisions under a privacy rule",
       "h": [
        "Situation",
        "Setting"
       ],
       "r": [
        [
         "Production, vendor platform not approved for customer data",
         "Metadata only on every client and destination"
        ],
        [
         "Organisation has a ZDR arrangement and wants Full content in production",
         "Still Metadata only unless policy approves the platform's storage; ZDR covers Anthropic, not the vendor"
        ],
        [
         "HIPAA, FERPA or K-12 restriction on the organisation",
         "API destinations export metadata automatically; set the SDK client to Metadata only yourself"
        ],
        [
         "You need to join one customer's events",
         "Export an HMAC of the account number; never the raw number in user ID, baggage or conversation ID"
        ],
        [
         "Debugging needs prompts and responses",
         "Full content and summarised thinking only in a test environment with invented data"
        ],
        [
         "Tool runner under ZDR",
         "thread=False, because message threads are not ZDR eligible"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Content mode per environment, an opaque account ID, and a cache verdict (Python, Anthropic SDK). The open_telemetry option shape follows the SDK guide as of December 2026; check docs.claude.com. Several rules here are this course's practice rather than documented rules: the event fields, the cited share, the HMAC of IDs, logging each retry attempt, reading actions before thinking summaries, and Full content only in test. The docs call the setting content mode",
      "text": "import hashlib, hmac, os\n\ndef otel_option(environment: str, conversation_id: str, base: dict | None = None) -> dict:\n    \"\"\"open_telemetry option for one client. Content only in test, which holds invented accounts.\n    with_options() replaces the whole option, so merge the client's current one (base).\"\"\"\n    if environment not in (\"production\", \"test\"):\n        raise ValueError(f\"unknown environment {environment!r}\")\n    base = base or {}\n    mode = \"content\" if environment == \"test\" else \"metadata_only\"\n    traces = {**base.get(\"traces\", {}), \"content_mode\": mode}\n    # conversation_id is exported in both modes: pass only an opaque value\n    return {**base, \"traces\": traces, \"conversation_id\": conversation_id}\n\n\ndef opaque_account_id(account_number: str) -> str:\n    key = os.environ.get(\"BILLING_TELEMETRY_ID_KEY\")\n    if not key:\n        raise RuntimeError(\"no telemetry ID key: refusing to export a raw account number\")\n    digest = hmac.new(key.encode(), account_number.encode(), hashlib.sha256).hexdigest()\n    return \"a_\" + digest[:20]\n\n\ndef cache_verdict(usage, diagnostics, compared: bool) -> str:\n    reads = usage.cache_read_input_tokens or 0\n    if not compared:                 # first request: previous_message_id was null\n        return \"first_request\"\n    if diagnostics is None:          # no divergence from the previous request\n        return \"hit\" if reads > 0 else \"no_entry\"   # expired, or prefix below the minimum\n    reason = diagnostics.cache_miss_reason\n    if reason is None:\n        return \"pending\"             # comparison still running: check the next turn\n    if reason.type in (\"previous_message_not_found\", \"unavailable\"):\n        return \"no_comparison\"       # not evidence that the request changed\n    return reason.type               # e.g. system_changed: fix the earliest divergence\n\n\nFIXES = {\n    \"system_changed\": \"the system prompt changed: move changing text after the last breakpoint\",\n    \"tools_changed\": \"the tool list changed: keep tools and their order fixed\",\n    \"messages_changed\": \"earlier messages were edited: append, never rewrite history\",\n}\n\ndef fix_text(verdict: str) -> str:\n    # the API may add reason types later: map unknown ones to a general fix, never raise\n    return FIXES.get(verdict, f\"{verdict}: compare this request with the previous one and fix the earliest difference\")"
     },
     "know": [
      "Configure SDK tracing and API tracing together: only the SDK emits spans for tools your application runs. Register the tracer provider first and call the SDK inside your own span so traceparent nests the API spans.",
      "Sampled flag off in traceparent: the API emits no span for that request or anything beneath it.",
      "Streams: wrap the call and the read loop in one span, and close any stream you stop reading, or the SDK span never ends.",
      "Count each token once: one source per request (API spans preferred; request span or model_request spans, not both), one copy per trace ID and span ID, and no cache counts added to a span's input, which already includes them.",
      "Check: a span's input count equals usage.input_tokens + cache_creation_input_tokens + cache_read_input_tokens of the same response.",
      "API spans carry billed tokens even for failed or cancelled requests; compaction tokens sit in anthropic.usage.compaction.* or anthropic.compaction spans (one, not both); thinking tokens are output.",
      "Reconcile span totals with the Usage and Cost Analytics API; Agent SDK and Claude Code costs are estimates; a Managed Agents session figure outranks the sum of its threads.",
      "Zero cache reads plus no divergence means expiry or a too-short prefix; previous_message_not_found is not evidence of a change; null means pending.",
      "Primary evidence of what an agent did is the served model, tool calls with arguments and results, and stop reasons; thinking summaries are written by another model and are omitted by default on Claude 5 and later.",
      "ZDR covers what Anthropic stores, not your vendor. Production stays Metadata only, IDs are exported in every mode so make them opaque, HIPAA-style restrictions cover API destinations only, and the tool runner needs thread=False under ZDR.",
      "To reproduce an answer, record on the retrieval span its filters, index and chunking versions and the candidate passage IDs and ranks, beside the prompt version, served model and effort; version citation source keys and carry the trace ID into downstream idempotency records."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q3--domain-3-the-chapters-that-never-arrived"
     ],
     "traps": [
      {
       "move": "Add a Console telemetry destination and expect it to show how long your own tools took",
       "why": "The API emits spans only for what it runs. A tool your application executes is visible only through SDK tracing. Turn SDK tracing on and call the SDK inside a span of your own."
      },
      {
       "move": "Add cache read and cache write tokens to the input count on the platform's spans",
       "why": "That input count already includes the cache, so the cache is counted twice. Sum one source per request, keep one copy of each span, and add nothing to the span input."
      },
      {
       "move": "Halve a token total that looks roughly double the bill",
       "why": "The excess comes from specific spans counted twice or three times, plus repeat deliveries, and is rarely an exact factor. Find which source and which duplicates were summed and remove them."
      },
      {
       "move": "Search the prompt for a changed value when reads are zero and diagnostics report no divergence",
       "why": "No divergence means the two requests matched. With zero reads the entry expired or the prefix is below the minimum cacheable length. Only a *_changed reason points at a change."
      },
      {
       "move": "Turn on Full content in production because the organisation has a ZDR arrangement",
       "why": "ZDR covers what Anthropic keeps. The observability platform stores exported content under its own rules, and the API does not stop the export. Keep production on Metadata only unless policy approves that storage."
      },
      {
       "move": "Put the customer's account number in the user ID because the destination is set to Metadata only",
       "why": "User IDs, conversation IDs and baggage are exported in every content mode, and the API strips only email addresses. Export an HMAC of the number and keep the raw one inside the application."
      },
      {
       "move": "Explain an agent's wrong call by quoting the thinking summary in its trace",
       "why": "Another model writes the summary, Claude 5 and later omit thinking by default, and reasoning does not always reflect what drove the answer. Start from tool calls, their arguments and results, and stop reasons."
      },
      {
       "move": "Switch tracing off entirely to satisfy a ZDR policy",
       "why": "ZDR does not forbid telemetry; it limits what Anthropic stores. Metadata-only spans with opaque IDs keep debuggability and meet the privacy rule."
      },
      {
       "move": "Rerun the customer's question to reproduce a wrong answer",
       "why": "Runs differ even with identical prompts, and the index may have been rebuilt since, so a rerun answers a different question. Rebuild the context from what the trace recorded: retrieval filters, index version, candidate passage IDs, prompt version, served model and effort. (Our practice, not an Anthropic rule.)"
      }
     ]
    },
    {
     "title": "3.2 · Production monitoring and alerting",
     "w": null,
     "short": "Decide what 'working' means for a Claude feature, when a person is called, and how a change that raises no error becomes visible. Classify each reply as good or bad from its stop reason and error type, set SLOs with an error budget, page on the burn rate over two windows, watch the refusal-to-fallback gap, use control bands for metrics without an SLO, and re-baseline by served model and effort after a model update.",
     "terms": [
      [
       "SLI (service level indicator)",
       "a number users would notice, usually good requests divided by valid requests over a window, or a latency percentile such as p95"
      ],
      [
       "SLO (service level objective)",
       "the goal set for one SLI across its window, such as 99.5% of replies good over 28 days"
      ],
      [
       "error budget",
       "the share of requests allowed to be bad under the SLO: 0.5% for a 99.5% target"
      ],
      [
       "burn rate",
       "how fast the budget is being spent: the bad share in a window divided by the budgeted bad share; at 1 the budget runs out precisely as the window closes"
      ],
      [
       "page and ticket",
       "a page summons someone to act immediately; a ticket asks for action within days"
      ],
      [
       "refusal gap",
       "refusals that no model answered: refusal events minus fallback-served responses to those same requests"
      ],
      [
       "control band",
       "a range around a metric's normal level built from its mean and standard deviation (σ), used for metrics that have no SLO"
      ],
      [
       "soak period",
       "time a change runs in production under watch, against fixed limits, before it gets more traffic or new baselines"
      ],
      [
       "served model",
       "the model that actually produced the response; it differs from the requested model behind an alias or after a fallback"
      ]
     ],
     "scope": "From the signals an LLM-backed service produces, define SLIs and SLOs for uptime and quality, design alerts and dashboards that include token and cost telemetry, and detect quality drift, behavioural regressions and anomalous usage, including the drift that follows a model update.",
     "lesson": [
      "The exam makes you answerable for quality SLOs as well as uptime, so quality needs an SLO of its own. Picture a bike-share platform that runs the rider app for 40 city operators; each operator is a tenant with its own usage. When a rider opens help chat, Claude streams an answer into the chat window. The feature sends Claude Sonnet 5.5 about 60,000 requests a day, at low effort, with server-side fallback switched on, and the code writes one record per request: outcome, served model, effort, latency, tokens and rate-limit headroom. A Claude service produces three kinds of signal with three delays. Per-request outcomes (HTTP status, error.type, stop_reason, served model, latency, tokens) are in your code within seconds. Judged quality comes from a judge grading a nightly sample of live outputs (lesson 5.3). Organisation-wide usage and cost come from the Usage and Cost Analytics API, usually inside 4 hours. Anthropic's agent-evals article warns that production monitoring is reactive (users meet problems first), noisy (signals move when nothing is wrong) and short of ground truth (live traffic has no expected answers). So choose SLIs that work without an expected answer (stop reasons, refusal counts, latency, cost per task), and add the judged sample for quality. Baselines and alerts are yours to build; Claude Code, for example, only emits its raw event stream and leaves baselining and alerting to your monitoring system.",
      "Three bad outcomes arrive with HTTP 200: a refusal (stop_reason refusal), a length stop (max_tokens, the reply hit your limit), and an error that arrives mid-stream after the 200 headers, which the span records with the status sent in those headers. Anthropic's refusals page is blunt that monitoring built on error rates or 5xx counts never sees a refusal. So the platform gives every request exactly one outcome and counts only good as good. A completed reply is good only when it stops at end_turn with some text (a response can hold only a thinking block, which is empty to the rider); refusal, truncated, empty and an unexpected stop such as stop_sequence or pause_turn are all bad. Failures split further. A 429 with error code enforced_spend_limit_reached is the spend cap: no retry-after header, and retrying, the SDK's own retries included, fails until access resumes. A 429 with ramp_limit_exceeded means your own usage rose too fast. Any other 429 is an ordinary rate limit. A 5xx or overloaded_error is a provider error; tag it (a 529 reflects high traffic across all users) but still count it against the SLO, because the rider gets nothing either way. A 400 whose message says you have reached your specified limit is the spend limit you set in the Console, a 400 with invalid_request_error and not a 429. Any other 4xx is a bug on your side. Classify once the SDK has finished retrying and any fallback has run: out of the box the SDK retries twice (three attempts), follows an x-should-retry header when present, and otherwise retries connection errors, timeouts, 408, 409, 429 and 5xx. The error your code catches is therefore final; show the retry rate in a panel of its own.",
      "In the hour after a new prompt version shipped, the platform sent 2,500 requests: 2,300 good replies (55 of them from the fallback model), 185 refusals, 9 length stops, 2 errors mid-stream and 4 overloads. An SLI built on status codes counted only the 4 overloads as bad and showed 99.84%. The good-reply SLI showed 92.0%. When an SLI cannot see a failure, the dashboard reports the SLO as met while 8% of riders got no usable answer; tightening a status-code threshold cannot fix that, because refusals never reach it. Fix the SLI first. The platform's SLIs: the good-reply ratio, with an SLO; latency measured over good replies only (a fast refusal would flatter it), as both time to first token and total time because the feature streams; and the judged-quality pass rate from the nightly sample. The span's first-token time is the time to the first content_block_delta, which can be thinking, so the platform times the first text itself. Diagnostic panels with no SLO attached: refusals by category, the fallback-served rate, the retry rate, tokens per request and the cache read share. The SLO is 99.5% good over 28 days, so at 60,000 requests a day the budget is 300 bad replies a day; a day with 140 refusals and 75 length stops spends 215 and leaves 28%. For the quality SLO the Academy's starting points are sampling 1 to 5% of traffic each night and alerting at two standard deviations, both to be tuned to your traffic. Keep each indicator separate, with its own target and budget. A composite health score that blends good replies, latency and judged quality hides which one moved, lets an improvement in one cover a loss in another, and leaves the on-call engineer no budget to reason about.",
      "A good reply is not a finished job. When the feature acts through a tool (a ride credit, a booking, a refund), the stop reason says Claude finished writing, not that the action happened. If issue_ride_credit times out, Claude can still write a fluent 'your credit is on its way', and the good-reply SLI counts that reply as good while the credit may or may not exist. So record the business outcome as its own field, separate from the generation outcome. Each side-effecting call carries an idempotency key (lesson 1.2) and gets an outcome record under that key: pending when the call is sent, confirmed when the system of record acknowledges it, failed when that system refuses it, and unknown when a timeout or a dropped connection leaves the state unclear. A reconciliation job settles every unknown by looking the key up in the system of record, never by reading what Claude told the rider. Then build a task-success SLI on confirmed outcomes, beside the good-reply SLI, and alert on unknowns that stay unsettled past an agreed age. In one week the platform's credit tool made 3,400 calls and 96 timed out; reconciliation found that 71 of those credits had been applied and 25 had not. The good-reply SLI had counted all 96 replies as good. Counting every timeout as a failed credit would have erred the other way, since 71 riders did get their money. Only the settled outcome records give the true figure, 3,375 confirmed out of 3,400 (99.3%), and name the 25 riders who need a follow-up.",
      "Page on the burn rate, not on raw counts. Burn rate is the bad share in a window divided by the error budget: in that hour, 8% ÷ 0.5% = 16. A burn rate of 14.4 sustained for an hour uses up roughly 2% of a 28-day budget. Two rules cover fast and slow problems. Page when it is above 14.4 in the last hour and also in the last 5 minutes: the long window proves the problem is real, the short one that it is still happening. Open a ticket when it is above 1 across the last 3 days and also the last 6 hours; 0.7% length stops sustained for three days is a burn of 1.4 and earns a ticket. When both fire, send only the most severe, so one problem reaches a person once. A burn rate is blind to an outage that stops traffic altogether (an empty window has no ratio), so request volume needs its own alert, and an SLO of 100% leaves no budget to burn. Never page on diagnostics such as the retry rate, the cache read share or a single 429: they move with load, and a page that needs no action trains people to ignore the pager. Every alert has six parts: the SLI, its data source, the rule, the window, an owner and a first check, the first thing the owner looks at. An alert with no owner or no action belongs on a dashboard instead. Refusals need one extra alert. Emit one event per refusal and one per fallback-served response, then alert on the gap between them: the refusals that no model answered. Three facts from the refusals page shape it. The fallback fires only on a safety-classifier decline, which means a fallback panel tells you nothing about availability. Each attempt that runs, the declined one too, is charged to the rate limits of the model it ran on, so more refusals can appear as rate-limit pressure on the fallback model. Sticky routing may also route a later turn directly to the fallback model with no decline on that turn, so count a fallback-served record only when the same request was refused. In the bad hour the requested model declined 240 requests and the fallback answered 55, a gap of 185; the platform opens a ticket when the hourly gap exceeds 0.5% of that hour's requests.",
      "Metrics without an SLO get control bands, the Academy's tool for a steady metric: a band around the mean measured in standard deviations. For a steady, bell-shaped metric roughly 1 reading in 6 falls beyond 1σ, 1 in 44 beyond 2σ and 1 in 740 beyond 3σ, so 720 hourly readings a month give, by chance alone, around four readings beyond 1σ each day and around one beyond 3σ each month. The Academy therefore only logs at 1σ, and at 3σ lets Claude act only by opening a pull request for review or running a runbook approved in advance. Two Western Electric rules, from a 1956 quality-control handbook, catch slow drift that never crosses 3σ: four of the last five readings above 1σ, and eight readings in a row above the mean. A person decides every finding: fix now, schedule, or dismiss; dismissals record that no action was needed and are how the bands get tuned. Hourly cost for a rider chat is not steady: it climbs at commuting peaks and drops overnight, so a band built from every hour of the last 30 days would put every rush hour above the mean and fire the drift rules daily. Compare each hour with the same hour on each of the previous 28 days, build no band with fewer than seven readings, set σ to at least 5% of the mean so a tiny rise after a flat history pages nobody, check the upper side only, fall back to a fixed ceiling while no band exists, and let readings at or below a dollar floor only log. The pager tier is above 3σ, the ticket tier at 2σ or on a drift rule. With 40 operator bands, chance alone breaches some band above 3σ about 39 times a month, so an operator band pages only above 3σ and above $5.00 an hour; the single organisation band keeps every tier. The same reasoning applies to ratios such as lesson 3.1's cited share: band them per task class, not across all traffic. Answers built from a plain JSON tool result cite little by design, so a week with more of those questions lowers the overall cited share with nothing wrong, while a real fall in one class can hide inside a steady total.",
      "The dashboard has three layers. On top, each SLO with the error budget left. Below, panels for stop-reason mix, refusals and fallbacks with their gap, p95 latency, tokens per request by type (counted as lesson 3.1 teaches), estimated cost per reply beside the billed figure, cache read share and rate-limit headroom computed from the rate-limit headers. Every panel is split by served model and effort, and every time axis carries a mark at each deploy, prompt version, SDK version and model change. Those marks are how a step in a chart gets tied to its cause: after Claude Code v2.1.222 changed when it sets mcp_server.name, dashboards aggregating that attribute stepped down with nothing wrong, and Anthropic's own postmortem admits the team lacked a clear way to connect user reports to its recent changes. Token and cost figures come from three sources with three delays. Your own records and spans arrive in seconds, but their cost is your estimate from your price list, and exported spans are not a complete usage record. The legacy Usage and Cost API shows usage within about 30 minutes and cost daily. The Usage and Cost Analytics API, in beta, breaks cost and tokens down by dimensions including model, workspace, API key, and the user or service account that made a request, typically refreshes within 4 hours, can take up to 24, and may revise values later (as of December 2026, check docs.claude.com). So alert on cost spikes from your own records and use the Analytics figure afterwards as a check on the estimate. Under server-side fallback a single request may run on two models, and the top-level usage describes only the attempt that produced the returned message, so price every attempt listed in usage.iterations at the rates of the model that ran it; if an attempt used a model your price list lacks the estimate is None, and the platform alerts on the count of those records.",
      "The billed-cost panel has to show what is not yet known. The Analytics API returns time buckets, a bucket with no usage produces no row, and a recent bucket can also be empty simply because its data has not arrived, so drawing an empty recent hour as zero invents a fall in spend. The panel reads the earliest data_refreshed_at, after which usage is missing or partial (and earlier usage might be too), and applies four rules: an hour that ended after data_refreshed_at is a gap even if it has a row; an earlier hour with no row is zero; a null data_refreshed_at means the range has no data anywhere, so all its hours are gaps; and any hour ending within the last 24 hours is drawn lighter as provisional. At 16:30 with data_refreshed_at at 13:50, the 11:00 hour with no row shows zero, provisional, and 13:00 to 15:00 are gaps, even though 13:00 has a row that may be partial. Paging on 'spend fell to zero' from that API, or polling it every minute for a fast spike alert, are both traps.",
      "Some failures raise no error at all. Quality drift is a slow fall in quality: the inputs change while CI stays green (the nightly judged sample catches it), or the serving layer changes, as in Anthropic's postmortem of infrastructure bugs that lowered response quality with no model change. That postmortem explains why drift hides: evals missed it partly because Claude often recovers well from isolated mistakes, early reports looked like normal variation in feedback, each bug showed different symptoms on different platforms at different rates, and once a request reached a wrong server its follow-ups tended to stay there. So slice SLIs by platform, model, feature and client version; promote any failure cohort found in lesson 3.3 to a slice with its own SLI and band; add a per-conversation or per-user view, because a per-request average spreads one rider's run of bad replies across everyone; and track a thumbs-down rate, a continuous user signal you can count without reading content. To tell a serving-layer change from changing inputs, keep a fixed probe set: a small, unchanging list of inputs with known good answers, sent on a schedule with model, effort and prompt pinned and graded the same way each run. Its inputs cannot drift, so a fall in its pass rate points at the model or the serving layer rather than at your users. It complements the nightly sample of live traffic and does not replace it, because a small set misses any failure its cases never exercise. A behavioural regression means the system behaves differently while raising no error: more refusals, earlier stops, different tool use, longer answers. New model versions bring them (the Opus 5.5 migration guide notes Opus 4.7 brought behavioural differences that were not API-breaking), and a change can pass evals and still hurt: Anthropic reported a system prompt change that passed weeks of internal testing and its evaluation set, yet a broader eval later showed a 3% drop for Opus 4.6 and 4.7. A separate change removed earlier thinking blocks from subsequent requests, which also caused cache misses and probably the reports of usage limits draining faster, so put token panels beside quality panels; those changes hit Claude Code, the Agent SDK and Claude Cowork and not the API, so tag records with client version. Panels that reveal regressions with no grader: the mix of stop reasons, refusals by stop_details.category, output and thinking tokens per response, the share of tasks reaching max_tokens, tool calls and turns per task, and the task completion rate. Anthropic's response included soak periods, a broader eval suite and gradual rollouts for changes that could trade off against intelligence.",
      "Anomalous usage is one key, user, tenant or feature leaving its own normal band. Signals: the Analytics API's dimensions (api_key_id applies only to Claude Console organisations; give each service its own key), the alerts Claude Code suggests (cost spikes, unusual token consumption, high session volume from particular users), 429s for ramp limits (a sharp rise in your own usage can draw a 429 while you are under your rate limits), spend-cap 429s with no retry-after (alert on them separately), and an unexpected model in the by-model panel. Watch at two speeds: per operator and feature from your own records, within the hour, though they show only calls your code made; and per API key from the Analytics API grouped by api_key_id, hours late but covering every use of the key, which is the only place a leaked key shows, because someone else's code is spending it. With one operator's 17:00 cost at a mean of $2.40 and σ of $0.20, and the organisation's at $90 and $9, a buggy integration pushing that operator to $11.00 is 43σ on its own band and above the $5 floor, so it pages, while the organisation total of $98.60 is under 1σ and does nothing. A new key or tenant is checked against the fixed $5.00 ceiling until it has a week of readings. And an alert never stops spend; a limit does: set your organisation's spend limit in the Console below the tier cap (requests then return HTTP 400 invalid_request_error), and for Managed Agents set a session budget rather than polling usage and stopping sessions yourself. The alert's job is to warn a person before the limit stops the feature.",
      "Four routes bring a different model into production: your configuration, a fallback model, a router in your own code, and an alias for a pre-4.6-generation model. Every model ID is a pinned snapshot, dateless IDs from the 4.6 generation included, but an older alias points to a dated ID that can change. Split every panel by served model, and set effort on every request, because the span's effort attribute is absent when the request leaves it unset. Read the migration guide of the model you move to. As of December 2026 (check docs.claude.com), the Sonnet 5.5 guide says: re-run your effort sweep, since the default on the Claude API is high and levels are recalibrated so the same level yields a different amount of thinking, billed as output; the tokenizer is Sonnet 5's, so input counts match; it declines in more categories than Sonnet 5; prices match Sonnet 5 except cache reads, which cost half as much. The Opus 5.5 guide says: set effort explicitly because the default is medium where Opus 5's is high, then re-baseline cost and latency; the tokenizer introduced with Opus 4.7 can use roughly 1x to 1.35x as many tokens as pre-4.7 models for the same text; a request without a thinking field runs with thinking on Opus 5.5 though it ran without on Opus 4.8 and earlier; its classifiers cover more categories than Opus 5's; and from Opus 4.7 thinking text is empty by default, with some model switches dropping earlier thinking blocks without an error. A retired model rejects requests, and swapping the judge model can make grading stricter or looser. After the bike-share platform moved from Sonnet 5 to Sonnet 5.5, one operator's 17:00 cost rose to $3.10 from more thinking at the same low effort: 3.5σ on the old band, and every operator shifted the same way, so the old bands would have flagged all 40 at once (logged rather than paged, since each reading sat under the $5.00 floor) and buried any real anomaly in noise. Under a new baseline key the operator has no band yet, so the fixed $5.00 ceiling applies and nothing fires. The platform splits and marks panels, keeps the rider-facing SLOs unchanged, moves traffic in steps (a ramp limit caps how fast token usage on a model can grow, so moving all 60,000 daily requests at once invites ramp-limit 429s), holds the new model to the fixed ceiling throughout a soak window, then builds bands keyed by tenant, feature, served model and effort from the new model's traffic only, and compares judged quality with the judge model held fixed. Exam pattern: no answers with the status-code SLO met means count by stop_reason and error.type; a band firing just after a model change means split by served model and effort and re-baseline; recent spend at zero means check data_refreshed_at; one key spiking inside a normal total means band each key by api_key_id; quality falling with no change of yours means slice and read the change marks. Strike a rollback when the migration guide explains the step, and an alert offered as a control, since logging detects rather than prevents."
     ],
     "tables": [
      {
       "cap": "One outcome per request: what counts as good",
       "h": [
        "What came back",
        "Outcome",
        "Counts against the SLO?"
       ],
       "r": [
        [
         "HTTP 200, end_turn, with text",
         "good",
         "No"
        ],
        [
         "HTTP 200, stop_reason refusal",
         "refusal",
         "Yes; also emit a refusal event for the gap alert"
        ],
        [
         "HTTP 200, stop_reason max_tokens",
         "truncated",
         "Yes"
        ],
        [
         "HTTP 200 headers, then an error event mid-stream",
         "stream_error",
         "Yes (a status-code SLI counts it as good)"
        ],
        [
         "429 enforced_spend_limit_reached",
         "spend_cap",
         "Yes; no retry-after, no retry helps; alert separately"
        ],
        [
         "429 ramp_limit_exceeded",
         "ramp_limited",
         "Yes; your own usage rose too fast"
        ],
        [
         "5xx or overloaded_error (529)",
         "provider_error",
         "Yes, tagged as provider"
        ],
        [
         "400 at your own Console spend limit",
         "spend_limit",
         "Yes; a 400, not a 429"
        ]
       ]
      },
      {
       "cap": "Evidence on the dashboard and the action that deals with the cause",
       "h": [
        "Evidence",
        "Action"
       ],
       "r": [
        [
         "Riders get no answer; status-code SLO met",
         "Count outcomes by stop_reason and error.type; alert on the refusal-fallback gap"
        ],
        [
         "Replies read as successful, but some tool actions timed out",
         "Outcome record per side-effecting call under its idempotency key; settle unknowns against the system of record; task-success SLI on confirmed outcomes"
        ],
        [
         "Bands fire right after a model change, on every tenant",
         "Split by served model and effort, soak against a fixed ceiling, build new bands"
        ],
        [
         "Billed spend for recent hours shows zero",
         "Check data_refreshed_at; draw those hours as gaps; alert from your own records"
        ],
        [
         "One key spikes while the organisation total looks normal",
         "Give every key its own band, using Analytics API data grouped by api_key_id"
        ],
        [
         "Quality slides although you changed nothing",
         "Slice by platform, model, feature, client version; read the change marks"
        ],
        [
         "A spend overrun must be stopped, not just seen",
         "Console spend limit (or Managed Agents session budget); the alert warns first"
        ],
        [
         "Quality falls on live traffic; unclear whether inputs or the serving layer changed",
         "Check the fixed probe set: a fall there points at the model or the serving layer"
        ],
        [
         "The overall cited share alerts whenever the question mix shifts",
         "Band the cited share per task class"
        ]
       ]
      },
      {
       "cap": "Where each token and cost figure comes from",
       "h": [
        "Source",
        "Delay",
        "Use it for"
       ],
       "r": [
        [
         "Your own request records and spans",
         "Seconds",
         "Fast spike alerts per tenant and feature; your estimate, not the bill"
        ],
        [
         "Usage and Cost API (legacy)",
         "Usage about 30 minutes; cost daily",
         "Older integrations"
        ],
        [
         "Usage and Cost Analytics API (beta)",
         "Typically within 4 hours, up to 24; values may change",
         "Checking estimates; per-key and per-model totals; leaked-key detection"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Classifying a completed reply and computing a burn rate over one window (Python, Anthropic SDK). Thresholds are this course's practice, not documented values",
      "text": "SLO = 0.995\nGOOD = {\"good\"}\n# (severity, burn threshold, long window s, short window s): both windows must exceed it\nBURN_RULES = [(\"page\", 14.4, 3600, 300), (\"ticket\", 1.0, 3 * 86400, 6 * 3600)]\n\n\ndef reply_outcome(message) -> str:\n    if message.stop_reason == \"refusal\":\n        return \"refusal\"\n    if message.stop_reason == \"max_tokens\":\n        return \"truncated\"\n    text = \"\".join(b.text for b in message.content if b.type == \"text\").strip()\n    if message.stop_reason == \"end_turn\":\n        return \"good\" if text else \"empty\"   # a thinking-only reply shows the rider nothing\n    return \"unusable_stop\"                    # stop_sequence, pause_turn: not expected here\n\n\ndef burn_rate(events: list[dict], now: float, window_s: float, slo: float = SLO) -> float | None:\n    if not 0 < slo < 1:\n        raise ValueError(\"a 100% SLO leaves no error budget\")\n    window = [e for e in events if now - window_s < e[\"ts\"] <= now]\n    if not window:\n        return None    # no traffic: a burn rate cannot see this; alert on volume separately\n    bad = sum(e[\"outcome\"] not in GOOD for e in window)\n    return round((bad / len(window)) / (1 - slo), 2)"
     },
     "know": [
      "Refusals, max_tokens stops and mid-stream errors all arrive with HTTP 200; a status-code SLI counts them as good. Give each request one outcome, measured after SDK retries and fallback.",
      "A good reply is not a finished job: record pending, confirmed, failed or unknown for each side-effecting call under its idempotency key, settle unknowns against the system of record, and build a task-success SLI on confirmed outcomes.",
      "SLO 99.5% over 28 days means a 0.5% budget; at 60,000 requests a day that is 300 bad replies a day.",
      "Burn rate = bad share ÷ budget. Page above 14.4 over 1 hour and 5 minutes; ticket above 1 over 3 days and 6 hours. A burn rate cannot see a traffic stop: alert on volume too.",
      "Never page on retries, cache read share or one 429. Every alert has an SLI, a source, a rule, a window, an owner and a first check.",
      "Alert on the gap between refusal events and fallback-served events; only a safety-classifier decline triggers the fallback, and every attempt counts against its own model's limits.",
      "Control bands: compare each hour with the same hour on earlier days; log at 1σ, ticket at 2σ or a drift rule, page above 3σ, and for many tenant bands only above a dollar floor too.",
      "Alert on spend from your own records; the Analytics API is hours late, has no rows for recent buckets, and only it shows a leaked key (group by api_key_id).",
      "After a model update: split by served model and effort, set effort explicitly, keep the SLOs, ramp traffic in steps, soak against a fixed ceiling, then build new bands.",
      "An alert never stops spend: a Console spend limit (HTTP 400) or a Managed Agents session budget does.",
      "Keep each SLI separate with its own SLO (no composite score); band ratios such as the cited share per task class; a fixed probe set separates serving-layer drift from input drift."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q3--domain-3-the-chapters-that-never-arrived"
     ],
     "traps": [
      {
       "move": "Lower the 5xx alert threshold because riders say they got no answer and the logs show refusals",
       "why": "Refusals come back as HTTP 200, so no status-code threshold will ever see it. Count a reply as good by stop reason and error type, and alert on the refusal-fallback gap."
      },
      {
       "move": "Count a fluent reply after a tool timeout as a successful refund, or count every timeout as a failed one",
       "why": "The reply shows that Claude finished writing, not that the action happened, and a timeout leaves the state unknown rather than failed. Record an outcome per operation under its idempotency key, settle unknowns against the system of record, and build the success SLI on confirmed outcomes. (Our practice, not an Anthropic rule.)"
      },
      {
       "move": "Get a fast spend alert by polling the Usage and Cost Analytics API each minute",
       "why": "Its data typically arrives within 4 hours and can take 24. Raise spend alerts from the cost estimate in your own request records, and check it later against the API."
      },
      {
       "move": "Treat empty recent hours from the Analytics API as zero spend and page on it",
       "why": "Recent buckets can be empty simply because the data is still on its way. Draw hours after data_refreshed_at as gaps and alert from your own records."
      },
      {
       "move": "Watch only the organisation's total spend to catch a leaked API key",
       "why": "One key's spike can sit inside the total's normal range, and a leaked key is used by code that writes none of your records. Give every key its own band, using Analytics API data grouped by api_key_id."
      },
      {
       "move": "Compare token counts after a model update against bands built on the old model",
       "why": "The new model can think more at the same effort, default to another effort, tokenise differently and refuse more categories. Split by served model and effort, soak against a ceiling, build new bands."
      },
      {
       "move": "Wake the on-call engineer for retries, the cache read share or one 429",
       "why": "These move with load, and pages that need no action teach people to ignore pages. Page on a fast burn of a user-facing SLO; keep diagnostics on the dashboard."
      },
      {
       "move": "Roll back the new model because the cost panel stepped up at the switch",
       "why": "If the migration guide explains the step (recalibrated effort, a new tokenizer, thinking on by default), the step is expected. Re-baseline by served model and effort and judge it on the unchanged SLOs."
      },
      {
       "move": "Add a spend alert as the way to stop a runaway integration",
       "why": "An alert only tells someone; logging detects rather than prevents. Set a Console spend limit or a Managed Agents session budget, and let the alert warn before the limit bites."
      },
      {
       "move": "Blend good replies, latency and judged quality into one composite health score with one threshold",
       "why": "A blend hides which indicator moved and lets a gain in one cover a loss in another. Keep a separate SLI and SLO for each, and page on each one's burn rate. (General engineering practice, not from Anthropic's docs.)"
      }
     ]
    },
    {
     "title": "3.3 · Trace analysis at scale",
     "w": null,
     "short": "Some faults never show in a single trace: they exist only as a raised rate in one part of the traffic. Sample so that whole sessions and every failure survive, weight what you kept, group by the things that change, compare each group with the rest under a correction for many comparisons, confirm on fresh traffic, then read a sample of the group and state the finding's size.",
     "terms": [
      [
       "systemic issue",
       "a fault with a cause shared by many requests (a release, a configuration), visible only as a rate, not in any one trace"
      ],
      [
       "head sampling",
       "keeping or dropping a trace when its first span starts, before anyone knows whether it will fail"
      ],
      [
       "tail sampling",
       "keeping or dropping a whole trace or session after it completes, usually in an OpenTelemetry Collector, so every failure can be kept"
      ],
      [
       "keep rate and weight",
       "the probability a stored item was kept (head rate times tail rate); each stored item stands for 1 ÷ keep rate items in real traffic"
      ],
      [
       "failure signal",
       "a field that marks a failure: an error type, a refusal, a cut-off stop, a missing output, a thumbs-down"
      ],
      [
       "failure cohort",
       "traces that share a value (or a combination of values) and fail more often than the rest of the traffic"
      ],
      [
       "base rate and lift",
       "the base rate is the failure rate of all traffic; lift is a cohort's failure rate divided by the base rate"
      ],
      [
       "Bonferroni correction",
       "dividing the false-alarm chance by the number of groups compared, so a group that stands out by luck among many is less likely to pass"
      ],
      [
       "clustered standard error",
       "a standard error computed with the session, call or user as the unit, because requests from one unit fail together and are not independent"
      ]
     ],
     "scope": "Analyse trace data at high volume with sampling strategies, aggregation and failure-cohort analysis, so that systemic issues invisible in individual traces are surfaced and their size is stated with honest uncertainty.",
     "lesson": [
      "Reading one trace and finding its first unexpected step is a foundations skill. At scale some faults defeat it: every trace you open looks like the normal background, and the fault exists only as a raised rate in one slice of traffic. The exam's vocabulary is precise. High-volume trace data means more traces than anyone can read. Sampling decides which traces exist to analyse. Aggregation groups traces by a field, such as the release, and computes a rate per group. Failure-cohort analysis finds the group that fails more. A systemic issue is one whose cause many requests share. Surface and quantify means find it, then say how big it is. Picture an online tutoring company. During each video lesson, every ten-minute segment of transcript goes to Claude, which updates a running summary: one request and one trace per segment. When the lesson ends, one more request writes the report for the parent: what was covered, how the pupil did, and the homework set. The tutor can thumbs-down a report. Tenants are the tutoring agencies, and each links the app to its learning platform through connector lms-v1 or the newer lms-v2. On 14 November 2026 at 09:00 the company shipped release 3.6.0 with new versions of both prompts. Next day a few agencies reported lessons with no parent report. An engineer opened ten such traces; each had a request that stopped at max_tokens. The app always has a few of those, and the base failure rate was 0.5%. Ten traces could not say whether this was new or whom it hit.",
      "Anthropic's own incident reports show why single traces mislead. Three changes, affecting Claude Code, the Agent SDK and Claude Cowork, each hit a different slice of traffic on a different schedule, and together looked like broad, inconsistent degradation, while the API was untouched. In the 2025 incidents every bug showed its own symptoms, on its own platforms, at its own rates. Evaluations missed the degradation partly because Claude often recovers from isolated mistakes. And one bug made the same prompt succeed on one request and fail on the next, so a reproduction attempt can pass while the fault is real. Clio, Anthropic's internal tool now called Anthropic Insights, found misuse that was invisible conversation by conversation. The rule follows: when a rate moves and each trace looks ordinary, stop opening traces one at a time. Group them, locate the group that fails, then read a sample from it, looking in each trace for the first step that departs from expectation.",
      "Sampling is three decisions: when you decide, the unit you decide for, and how you weight what you kept. Head sampling decides as the first span starts. It is cheap, but it decides before the outcome is known, and with the Claude API a drop cannot be undone: the sampled flag in traceparent is off, so the API emits no spans for that request and no later filter can recover them. The unit matters because the default samplers decide from the trace ID, and each segment is its own trace, so at a head rate of 0.5 they keep fragments of most lessons; a fault that begins late in a lesson needs every trace of that lesson. The company's sampler therefore decides from a hash of the lesson ID carried on its root spans, so every trace of one lesson gets the same decision, and child spans follow the root (ParentBased). Two details: a sampler's returned attributes replace the span's own, so pass the originals through and add the head rate to the root; and the lesson ID goes to the SDK's conversation_id option, which writes gen_ai.conversation.id, exported in both content modes, so it must carry no personal data. A Managed Agents session can span several traces; group those by anthropic.session.id.",
      "Tail sampling decides after the trace or session is complete, usually in an OpenTelemetry Collector you run: keep every failing session, every session with an integration fault (an API request that failed with an error such as a 429), and a known fraction of the rest. The tail can only choose among spans the head kept, so to keep the API's spans the head rate must be 1.0, which sends every span over the network to the collector. At 1.0 the head unit has no effect yet, but it still matters: the tail decides per session and so keeps whole sessions, and if the head rate must later drop to save network traffic, a session-keyed sampler still keeps whole lessons. Give the tail hash its own salt; reuse the head's salt and a tail rate below the head rate keeps only rest_rate ÷ head_rate of the head-kept items, not the fraction you meant. Then weight: a session kept at 1% stands for 100 sessions. On 14 November the store held 2,400 failing sessions kept at 1, 350 with only an integration fault kept at 1, and 4,770 others kept at 0.01. Weighted, that stands for 479,750 sessions and a failure rate of 0.50%. Unweighted, 2,400 ÷ 7,520 gives 31.9%, more than sixty times too high. Totals have their own rules: exported spans are not guaranteed to be a complete record and can be lost or delivered twice (count each trace ID and span ID pair once), the cookbook says not to bill from spans, and the Usage and Cost Analytics API also counts requests without spans, so take totals of requests, tokens and cost from that API.",
      "You can only group by fields you recorded, so put every dimension on every span before you need it. The company's per-lesson records carry the release (service.version, on every span), and from the app's own spans the prompt version, tenant, connector and language, the served model (gen_ai.response.model, which differs from the requested model behind an alias or after a fallback), the length in segments and the hour. Four facts shape the choice. Identity: the Agent SDK's default identity attributes name your service's credential, not the end user, so you must attach enduser.id and tenant.id to every query() call. Cardinality, the number of distinct values a field has: Claude Code never attaches some attributes to metrics because they would be unbounded, and a per-lesson ID is unbounded too, so per-lesson values live in traces and per-lesson cohorts are queried from traces, not metrics. Instrumentation changes: after a Claude Code upgrade changed when mcp_server.name is set, dashboards aggregating it stepped down, so before analysing a sudden step check whether the telemetry itself changed. Beta: OpenTelemetry export was still a beta feature as of December 2026, so names may change, so pin the SDK (check docs.claude.com).",
      "Aggregation also answers a quicker question: which dependency is failing. The report writer depends on the Claude API, the two LMS connectors and the store that holds the reports, and one overall success rate cannot say which of them broke. So build a per-dependency view, sometimes drawn as a service map: one row per dependency, taken from the spans that call it (the SDK's anthropic.custom_tool_use spans for tools your code runs, your own client spans for the connectors and the store, the request spans for the Claude API), showing for each row the error rate, latency percentiles such as p50 and p95, timeouts, retries and, if you use one, the circuit-breaker state. On the Claude API row, split errors by type and 429s by error code, as lesson 3.2 does. A dependency name has a handful of values, so it is safe as a metric label; trace IDs are not, so attach them as links from each cell to a few example traces (OpenTelemetry calls such sample points exemplars, and many backends display them). The on-call engineer then goes from 'lms-v2 p95 tripled at 14:00' to a failing trace in one step instead of opening traces at random. A dependency view finds a broken component; it cannot find a fault that needs a combination, such as a release, a connector and a length together, which is what the cut analysis below is for.",
      "Failure-cohort analysis runs in six steps: define failure signals and split failures by symptom; separate integration faults from model-output failures; name the cuts before looking; compare every group against the remaining traffic, correcting for how many groups there are; confirm the standout on fresh traffic; read a sample of its traces for the first unexpected step. Each request gets one signal: transient or client_error for a span with ERROR status (by error.type), refusal, cut_off when it stopped at max_tokens or hit the context window, or none; each lesson adds two signals, no report written and a thumbs-down. Counting only ERROR spans misses most of this, because a refusal is an HTTP 200 and a max_tokens stop is a successful response; on SDK and API spans a status of UNSET means the application cancelled the step, and the cookbook says to treat UNSET on stream spans as normal. Integration faults such as a burst of 429s are kept but never counted as report failures; in one Anthropic benchmark setup up to 6% of tasks failed from pod errors mostly unrelated to the model. Split by symptom (the exam guide's failure classes) before cutting, because several causes can share a symptom and one cause can show several symptoms, as each 2025 bug did. Anthropic advises fixing the analysis, data slices included, before seeing results, and its postmortem regrets having no clear way to connect reports to recent changes, so cut along whatever changes. The company named five cuts in advance: release, connector, length, language, and release with connector and length together, 23 groups in all; the prompt version changes only with the release, so the release cut covers it.",
      "Step four needs three ideas. The standard error is how far a sampled rate is likely to sit from the true rate; a 95% confidence interval is, under fairly mild conditions, the mean plus or minus 1.96 standard errors; z is the number of standard errors on each side. Compare enough groups and some stand out by chance, and Anthropic advises correcting for many comparisons. Anthropic does not name a method, so an exam option may simply say correct for the number of comparisons or confirm on fresh traffic; this course uses the Bonferroni correction, which divides the 5% false-alarm chance by the number of groups: z is 1.96 for one comparison and 3.07 for 23. A group stands out when its rate exceeds the rest's by more than z times the standard error of the difference and the store holds at least 10 of its failing sessions. Results on 14 November: release 3.6.0 with lms-v2 and 7 or more segments failed 6.5% of lessons (4.9% to 8.1% at z 3.07), a lift of 13.0, and stood out; 7+ segments alone (lift 3.9), lms-v2 alone (1.9) and 3.6.0 alone (1.1) also stood out, but only because each contains the cohort; every language sat near 1.0; 3.6.0 with lms-v1 and 7+ segments had a lift of 0.5 and 3.5.4 with lms-v2 and 7+ segments 0.6, neither standing out. The combined cut shows the fault needs all three: the new release, lms-v2 and a lesson of 70 minutes or more. Failures that bunch on one kind of input and one field usually have a common cause. The same cuts on 15 November found the same group (step five), and reading 20 of its lessons (20 is the course's choice, not a documented number) found the first unexpected step in each was the request for segment 6, stopping at max_tokens (step six). Without the transcripts you learn less about why a metric moved; diagnosing the cause is lesson 4.1.",
      "The 1.96 rule assumes independent items, and requests are not. Once a lesson cuts off at segment 6, every later request in that lesson fails too, and in Anthropic's routing bug sticky routing sent follow-up requests to the same wrong server. A standard error that treats each request as independent (a naive one) is too small; Anthropic advises clustering standard errors on the unit of randomisation, here the lesson, and on popular evals clustered errors can be more than three times the naive ones. In the cohort, 3.5% of 160,000 requests failed. Computed from the weighted store, where each kept healthy lesson stands for 100, the naive interval is 3.3% to 3.7% and the interval clustered on the lesson is 2.9% to 4.1%, about three times as wide. Cluster on the tenant instead when the question is about tenants. With few observations intervals are wide and small differences are missed, which is why the tail sampler keeps every failing session.",
      "Some failures have no field to group by: a report can earn a thumbs-down because it set the wrong homework, and no field captures it. A facet is a conversation property, for example topic or language; Clio labels conversations with facets, groups them and compares each group's share with a base rate. The company labels reports the same way: Claude Haiku 5.5 labels each report with the lesson's subject and the problem with the report, answering through a JSON schema, working from the reports in the app's own store, since the trace store keeps metadata only. It then compares each value's share among thumbs-down reports with its share in a random sample, hiding values with fewer than 10 failing lessons so a small group is less likely to point at one family (ten can still come from one). Of 75 thumbs-down reports, 45 were labelled wrong_homework, against 12 of 240 random reports: 60% against 5%, a ratio of 12. Privacy rules apply throughout: prefer metadata (Anthropic watches agents' decision patterns without reading conversation contents), surface only large groups (Clio shows a topic only once enough distinct users or conversations fall in it), and put a person over every group (Anthropic states that Clio's outputs are not currently used for automated enforcement).",
      "A finding must say how big it is, and one fault has several sizes. Anthropic gave its routing bug three sizes: 0.8% of requests initially, 16% of Sonnet 4 requests in its worst hour, and roughly 30% of Claude Code users active in the period. Say which size you report: users show the people affected, requests show the cost. The company's finding for 15 November: definition, release 3.6.0 with lms-v2 and 7+ segments; rate 6.5% of lessons (5.5% to 7.5% at z 1.96) against a base rate of 0.5%, lift 13.0; counts, 16,000 lessons of which 1,040 failed with 5,600 failing requests, 43% of all failing lessons that day; tenants, all nine agencies on lms-v2, and since the head rate is 1 and the tail keeps every failure the list misses only an agency whose failing spans were all lost in delivery; window, first failure at 09:00 on 14 November (the release hour, found by running the finding on that day's data), worst hour 16:00 on 15 November with 13% of cohort lessons failing; unchanged dimensions, the same rate in every language, reported because results that did not move belong beside those that did; cost, the Analytics API groups by model, workspace and API key but knows nothing of tenants, so the cohort's token and cost share is estimated from one source of spans per request, weighted by 1 ÷ keep rate, and checked against the API totals. Exam pattern: a moved rate with normal-looking traces means group and compare with the rest; a head sampler dropping traces before failure means decide at the tail; a store keeping every failure means weight by keep rate; a fault late in a session means sample whole sessions; one standout among many cuts means correct or confirm on fresh traffic; requests from a few sessions or users means cluster. Strike totals or bills taken from spans, an alert when the question wants the issue found or sized (lesson 3.2), and a fix when it asks which sessions are hit (lesson 4.1)."
     ],
     "tables": [
      {
       "cap": "Evidence in high-volume traces and the analysis that deals with it",
       "h": [
        "Evidence",
        "Action"
       ],
       "r": [
        [
         "A rate moved and every trace you open looks normal",
         "Group traces by named cuts and compare each group with the rest of the traffic"
        ],
        [
         "The overall success rate fell and the agent calls several dependencies",
         "Per-dependency view from the calling spans: errors, latency percentiles, timeouts, retries, breaker state, each cell linked to example traces"
        ],
        [
         "A low head rate dropped traces before anyone knew they would fail",
         "Head rate 1.0; decide at the tail; keep every failure"
        ],
        [
         "The store keeps every failure and 1% of the rest",
         "Weight each stored item by 1 ÷ keep rate before computing any rate"
        ],
        [
         "The fault starts late in a session",
         "Sample whole sessions: a head sampler keyed on the session ID, tail decisions per session"
        ],
        [
         "One cut of many stands out",
         "Correct for the number of comparisons, or confirm it on fresh traffic"
        ],
        [
         "Failing requests come from a few long sessions or sticky users",
         "Cluster the standard error on the session or user"
        ],
        [
         "Failures have mixed symptoms",
         "Split by symptom (failure class) before cutting; set integration faults aside"
        ],
        [
         "No recorded field explains a thumbs-down",
         "Label facets from your own content store; compare shares with a random sample"
        ]
       ]
      },
      {
       "cap": "The three sampling decisions",
       "h": [
        "Decision",
        "Choice that keeps the evidence",
        "What goes wrong otherwise"
       ],
       "r": [
        [
         "When",
         "Head at 1.0, decide at the tail in a Collector",
         "A head drop is final: the API emits no spans for it"
        ],
        [
         "Unit",
         "Hash of the session or lesson ID; children follow the root",
         "Trace-ID samplers keep fragments of sessions"
        ],
        [
         "Weight",
         "Record the keep rate (head x tail) on each item; weight by its inverse",
         "Unweighted rates make failures look many times more common"
        ]
       ]
      },
      {
       "cap": "Example cut results (tutoring reports, 14 November, z = 3.07 for 23 groups)",
       "h": [
        "Group",
        "Failure rate",
        "Lift",
        "Stands out"
       ],
       "r": [
        [
         "3.6.0, lms-v2, 7+ segments",
         "6.5% (4.9% to 8.1%)",
         "13.0",
         "Yes"
        ],
        [
         "7+ segments",
         "1.95%",
         "3.9",
         "Yes (contains the cohort)"
        ],
        [
         "lms-v2",
         "0.95%",
         "1.9",
         "Yes (contains the cohort)"
        ],
        [
         "3.6.0",
         "0.55%",
         "1.1",
         "Yes (contains the cohort)"
        ],
        [
         "Each language",
         "0.49% to 0.51%",
         "1.0",
         "No"
        ],
        [
         "3.6.0, lms-v1, 7+ segments",
         "0.25%",
         "0.5",
         "No"
        ],
        [
         "3.5.4, lms-v2, 7+ segments",
         "0.30%",
         "0.6",
         "No"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Tail decision with keep rates, and a weighted failure rate (Python). The rest rate and the 10-failure minimum are this course's practice; so are the Bonferroni correction (Anthropic says only to correct for many comparisons) and reading 20 traces",
      "text": "import hashlib\n\nTAIL_REST_RATE = 0.01\n\n\ndef unit_hash(salt: str, unit_id: str) -> float:\n    \"\"\"A stable number in [0, 1) for one session; the tail uses its own salt.\"\"\"\n    digest = hashlib.sha256(f\"{salt}:{unit_id}\".encode()).digest()\n    return int.from_bytes(digest[:8], \"big\") / 2**64\n\n\ndef tail_keep(sessions: list[dict], rest_rate: float = TAIL_REST_RATE) -> list[dict]:\n    if not 0 < rest_rate <= 1:\n        raise ValueError(\"tail rate must be above 0 and at most 1\")\n    kept = []\n    for s in sessions:\n        if s[\"failed\"] or s[\"integration_fault\"]:\n            tail = 1.0\n        elif unit_hash(\"tail\", s[\"session_id\"]) < rest_rate:\n            tail = rest_rate\n        else:\n            continue\n        kept.append({**s, \"keep_rate\": s[\"head_rate\"] * tail})\n    return kept\n\n\ndef weighted_failure_rate(kept: list[dict]) -> float:\n    weight = lambda s: 1 / s[\"keep_rate\"]           # each item stands for 1/keep_rate sessions\n    total = sum(weight(s) for s in kept)\n    failed = sum(weight(s) for s in kept if s[\"failed\"])  # integration faults are not failures\n    return failed / total"
     },
     "know": [
      "A systemic issue is a rate in one slice of traffic; when traces look normal, group and compare instead of opening more traces.",
      "A head drop is final: the sampled flag is off and the API emits no spans. Run the head at 1.0 and decide at the tail, keeping every failure.",
      "Sample whole sessions: default samplers decide per trace ID and keep fragments. Hash the session ID; Managed Agents sessions group by anthropic.session.id.",
      "Weight every stored item by 1 ÷ keep rate; an unweighted store that keeps all failures inflates the failure rate many times over.",
      "A per-dependency view (errors, p50 and p95, timeouts, retries and breaker state for each dependency, each cell linked to example traces) shows which component broke; dependency names are bounded labels, trace IDs travel as links, never as labels.",
      "Get request, token and cost totals from the Usage and Cost Analytics API; spans can be lost or duplicated, and you do not bill from spans.",
      "Failure signals go beyond ERROR status: refusals, cut-offs, missing outputs, thumbs-downs. Split by symptom first and set integration faults aside.",
      "Name cuts in advance, by the things that change; correct for the number of groups (Bonferroni: z 1.96 for one, about 3.07 for 23) and confirm on fresh traffic before reporting.",
      "Requests in one session fail together: cluster the standard error on the session, call or user.",
      "Report the size: definition, rate and base rate with intervals, lift, counts, tenants, first and worst hour, and the dimensions where nothing changed. Say whether you count users or requests."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q3--domain-3-the-chapters-that-never-arrived"
     ],
     "traps": [
      {
       "move": "Open more failing traces one by one when the rate rose and each trace looks normal",
       "why": "A systemic issue shows only as a rate in one part of the traffic. Group by release, configuration and length, compare each group with the rest, then read a sample of the group that stands out."
      },
      {
       "move": "Keep a low head sampling rate and plan to filter for the failing sessions later",
       "why": "The head decides before the outcome is known, and a dropped request has no API spans at all. Keep every span at the head and decide at the tail."
      },
      {
       "move": "Divide stored failures by stored sessions in a store that holds all failures and 1% of everything else",
       "why": "Each item kept at 1% stands for 100. Unweighted, failures look dozens of times more common. Weight each stored item by 1 ÷ its keep rate."
      },
      {
       "move": "Treat ERROR-status spans as the only failures while users complain of refused or cut-off output",
       "why": "Refusals are HTTP 200 and a max_tokens stop is a successful response. Define a signal for each failure kind: refusals, cut-offs, missing outputs and ratings."
      },
      {
       "move": "Report the cut with the highest lift out of forty ad hoc cuts as the cause",
       "why": "Among many groups some stand out by chance. Name the cuts first, correct for the number of comparisons, and confirm the group on fresh traffic."
      },
      {
       "move": "Apply a naive standard error to requests drawn from a handful of long sessions or sticky users",
       "why": "Requests from one unit fail together, so the naive error is too small and a difference looks certain when it is not. Cluster on the session, call or user."
      },
      {
       "move": "Cut every failure together when the failures show refusals, cut-offs and tool errors at once",
       "why": "Different causes mix in one pool and blur every cut. Split by symptom first, set integration faults aside, then cut each symptom group against the base rate."
      },
      {
       "move": "Sum span costs to give finance the cohort's bill",
       "why": "Spans are not a complete record and the cookbook says not to bill from them. Take totals from the Analytics API and use weighted spans only to estimate the cohort's share."
      },
      {
       "move": "Add the trace ID as a label on the success-rate metric so every failure is one click away",
       "why": "A per-trace value is unbounded, so the metric's cardinality explodes. Keep bounded labels such as the dependency name on metrics, and link each cell to example traces instead. (General engineering practice, not from Anthropic's docs.)"
      }
     ]
    }
   ],
   "remember": [
    "A missing tool step in the trace means SDK tracing is off, not that the tool did not run.",
    "Never halve a doubled total: find the spans you counted twice.",
    "Zero reads with no divergence: expiry or a short prefix. Do not hunt the prompt.",
    "Status codes cannot see refusals, and a fluent reply cannot see a timed-out action: count outcomes, not 5xx.",
    "Alert from your own records; the Analytics API is hours late and empty hours are not zero spend.",
    "Leaked keys show only per key in the Analytics API, grouped by api_key_id.",
    "An alert detects; a spend limit or session budget prevents.",
    "Unweighted stores, uncorrected cuts and naive standard errors all make faults look bigger or surer than they are."
   ]
  },
  {
   "id": "d4",
   "code": "D4",
   "title": "Advanced debugging and incident response",
   "w": 10,
   "eps": "Lessons 4.1 to 4.2",
   "t": 3,
   "summary": "How to find where a production failure really starts and how to run the incident it causes: diagnose complex failures (multi-turn, multi-agent and non-deterministic) from evidence for the whole run, find the first step that went wrong across turns and agents, and isolate the origin among model output, agent harness, tools and data, treating classifier refusals and retrieval-grounding failures as classes with their own evidence (4.1); and respond to outages and quality regressions with triage, mitigation, rollback and communication that fit the kind of incident, then turn it into proved regression cases, owned monitoring and a blameless postmortem whose actions get merged (4.2).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/04-debugging-and-incident-response.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q4--domain-4-the-rollback-that-looked-finished"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=3"
    ]
   ],
   "highlights": [
    "Collect evidence for the whole run, find the first step that went wrong across turns and agents, and name the origin (model output, agent harness, tools or data) with a test that rules out the other three.",
    "A replay of the captured request carries the harness's history, the tool definitions and the data, so check the request against the design before blaming the model; vary one origin at a time.",
    "Non-deterministic faults are rates: replay enough times, change one input, replay the same number again. Refusals are HTTP 200: count them on stop_reason by agent and category.",
    "Label a wrong grounded answer from the passage IDs: grounding miss, out-of-date passage or retrieval miss. Only the first can be fixed in the answering prompt or model.",
    "In an incident, decide outage or quality regression first, mitigate before proof, roll back only what you changed, and confirm recovery on replays of the failing requests.",
    "Close the loop with regression cases proved on both releases, an owned monitor on the harm check, and a blameless postmortem whose actions have owners and dates."
   ],
   "subs": [
    {
     "title": "4.1 · Complex failure diagnosis",
     "w": null,
     "short": "A complex production failure is one that a single request and its response cannot explain: the cause sits in earlier turns, in another agent or in an outside input, or it appears only on some runs. Collect evidence for the whole run, find the first step that went wrong across turns and agents, and name the origin (model output, agent harness, tools or data) with a test that rules out the other three before you change anything.",
     "terms": [
      [
       "complex production failure",
       "a failure you cannot account for from the failing call alone: the cause lies in prior turns, another agent or an outside input, or it shows only as a rate over many runs"
      ],
      [
       "trace",
       "the full record of one run: every model call as sent, every tool call with its result, the retrieved passage IDs and the outcome; Anthropic also calls it a transcript"
      ],
      [
       "agent harness",
       "the software your team writes around the model to make it an agent: system prompt, skills, settings, request assembly (history, compaction, retries), the loop, routing, fallback settings and deployment"
      ],
      [
       "origin",
       "the part of the system where a failure starts; the exam guide names four: model output, agent harness, tools and data"
      ],
      [
       "first divergence",
       "the earliest step, in the order the run happened, that a check flags; usually upstream of where the user saw the symptom"
      ],
      [
       "system of record",
       "the store that holds the real result, such as the bookings table; the place to check what an agent actually did"
      ],
      [
       "classifier refusal",
       "a response that safety classifiers declined: HTTP 200, stop_reason refusal, a stop_details.category; not an error, and not the same as a decline in the model's own words"
      ],
      [
       "sticky routing",
       "after a conversation falls back to another model, later requests in it that carry fallbacks go straight to the fallback model, with no fallback content block on those turns"
      ],
      [
       "grounding miss, retrieval miss, out-of-date passage",
       "the three labels for a wrong grounded answer: right passage present but not followed; right passage never arrived; only a stale version arrived"
      ]
     ],
     "scope": "Given evidence from a complex production failure (multi-turn, multi-agent or non-deterministic), analyse it to isolate whether the problem started in the model output, the agent harness, the tools or the data. Treat classifier refusals as a failure class with their own evidence, and split wrong answers from retrieval-backed systems into retrieval misses, grounding misses and out-of-date passages.",
     "lesson": [
      "A complex production failure is one that the failing request and its response cannot explain. The cause sits where that call does not show: an earlier turn, another agent, an input from outside the model, or a pattern that appears only on some runs. Foundations lesson 4.1 found the first step that differed from expectation in one call; here you apply that rule across every turn and every agent, then ask where the failure started. The four origins the exam guide lists are model output, the agent harness, tools and data. Picture a pipe with a tap at the end: the drip shows at the tap, usually the lead agent's last answer, but the leak is often far upstream. Work in order: evidence for the whole run, the first step that went wrong, the origin with a test that rules out the other three. Only then change anything.",
      "The example is a canal boat hire firm. Its booking agent runs on Claude Opus 5.5, talks to holidaymakers, calls the tools and has server-side fallback on (beta as of December 2026: when a model declines a turn, another model can answer). A waterways subagent on Claude Sonnet 5.5 answers route questions from retrieved navigation notices; the booking agent reaches it through a tool, ask_waterways. A hold_boat tool writes each hire to the fleet calendar, the system of record. One week brings five reports that all read like 'the model got worse': a dog owner booked onto a no-pets boat after a long chat; about 6 in 100 Friday-to-Monday hires one night short; a family told their route had no lock closures when nothing was checked; weaker answers about mooring rules; and last winter's closure dates. The causes sit in different places.",
      "Collect evidence for the whole run. For each model call keep the request exactly as sent (history, system prompt, tool definitions) and, from the response, the model field (which model actually served it), stop_reason, stop_details and usage. For each tool call keep the calling agent, the input and the result; for retrieval, the passage IDs each call received. Check the outcome where it lives: Anthropic's evals article notes that when an agent says a flight is booked, the outcome is whether a reservation exists, so the canal team opens the fleet calendar. Read the raw trace, because what an agent omits can matter more than what it says. Date the start and set it against your change log: prompt, harness, tools, index, memory files, model ID. Anthropic's postmortems of August 2025 and April 2026 traced complaints to harness and infrastructure changes while the models were unchanged. Then find the first divergence: sort every step from every agent by time and walk forward until a check fires. Field checks catch an HTTP error or failed connection, a tool error or empty tool result, stop_reason refusal with its category, max_tokens or model_context_window_exceeded, a reply served by a fallback model, and an end_turn with no text and no tool use. A fact that silently drops out of the history shows in no field, so write your own checks for such faults.",
      "Anthropic notes that evaluating an agent evaluates the harness and the model together, so test both. Model output: the request as sent matches your design (right history, tools, current data), and replaying it unchanged on the same model still fails at the production rate. Agent harness: everything your team writes around the model except the tools: system prompt, skills and settings; request assembly (history, compaction, retries); the loop, routing, fallback settings and deployment. Its test is a request that differs from the design, such as a missing turn or a prompt line asking for the wrong thing. Tools: the name, description, schema and code. Convict one when it received correct input yet gave back a result that was wrong, empty or unclear, when changing only its definition lowered the failure rate, or when most tool errors come from it. Data: retrieved documents and their index, records behind tool results, memory and notes files, users' files; its test is input that was missing, stale or wrong on arrival. A memory file is data because the agent or users write it at run time; a skill file is harness because your team writes it.",
      "Three consequences follow. A failing replay does not convict the model alone: the captured request already carries the harness's history, the tool definitions and the retrieved data, so a faithful replay repeats their faults too. Compare the request with the design first. Vary one origin and hold three fixed; a rate that does not move means the change missed the cause, but rule nothing out until you have tried a change that removes the suspected fault, and expect only a partial move when two causes add up. And the origin need not be where the symptom shows: Claude slipped on relative file paths once an agent had moved to another directory; Anthropic made the tool accept only absolute paths, the slips stopped, so the tool was the origin. Anthropic's evals guidance reads a 0% pass rate across many trials as a broken task more often than an incapable agent; in production, an input that fails every run points at harness, tools or data first.",
      "Two failures that look like model faults start at the tool boundary. The first is a loose input contract. A schema that types an order or booking identifier only as a string lets the model send an empty string, and a tool that fills the gap with a guess (the newest record, the first match) turns a missing input into a wrong write. The definition allowed the bad input, so the origin is the tool. Fix it in three layers. State the contract in the schema and the description: what the identifier is, where the model gets it, that it is required. Check it again in the tool's own code, because the schema guides the model while the server is the control. When the check fails, return a tool_result with is_error set to true and a short message that names the field and what is missing, so the model can ask the user or correct the call; never let the tool guess. Setting strict: true on a tool makes the model's input match the schema, but only for the JSON Schema subset that strict mode supports: as of December 2026 the structured-outputs page lists length and range keywords such as minLength, maxLength, minimum and maximum among the constraints the SDK helpers take out of the schema and move into the description (check docs.claude.com for the current subset). So an empty string can still arrive, and the server-side check stays. Prove the fix as a rate, with the same number of replays before and after.",
      "The second (general engineering practice, not from Anthropic's docs) is an environment-specific failure: the same release works in staging and fails in production. The prompt, the model ID and the tool definitions are identical in both, so none of them is the difference, and a prompt edit or a bigger model cannot help. Compare what differs at the request boundary: the identity the call actually presents (which key, service account or token), its scope or permissions, its expiry and the time of the last secret rotation, and the endpoint, region or base URL the configuration points at. Read these from redacted metadata (a key ID, the token's issuer, scopes and expiry, the hostname), never by writing the secret itself into a log. A 401 or 403 in a tool result is not transient: retrying or rewording sends the same credential again. The origin is the harness's deployment settings or the tool's own configuration, and the fix goes in the secret binding or the endpoint setting, after which you replay the failing requests in production. Whatever the origin, write each diagnosis as one line with five parts: the symptom, the first step that went wrong (turn and agent), the origin, the evidence that rules out the other three, and where the fix went. The origin and the place of the fix can differ, and writing both keeps them apart.",
      "Multi-turn failures come from what the request carries forward: history, summary or memory. Suspects: context rot (accuracy and recall fall as tokens grow); compaction that drops a detail whose importance shows later; cautious instructions that build up in memory, notes and instruction files, such as an old 'never retry' (the Claude Fable 5.2 guide saw this mostly with several agents); and harness edits to history on models with preserved thinking. Change the system prompt, tools or an earlier message and later thinking blocks become invalid: on Claude Fable 5.2 the Messages API rejects the request by default (look for a 400), while on older accounts some other models accept it and Claude reads the invalid blocks as input. Anthropic's April 2026 postmortem traced forgetfulness and repetition to a harness change that kept wiping older thinking at each turn until the session ended. Reproduce from the full history as sent on the failing turn; a fresh session with the last message is a different input and usually passes. At the canal firm the customer mentioned two dogs at turn 3; the harness trims the earliest user messages after 25 turns; at turn 30 'book the one you suggested' got a no-pets boat. A custom check found turn 26 as the first request without 'dogs'; no field flagged it. The captured turn-30 request failed 5 of 5 replays, a fresh session asked which boat 5 of 5. The request did not match the design: harness origin.",
      "Multi-agent failures show in the lead and usually start earlier. Anthropic notes that one failing step can send agents down entirely different trajectories, and that identical starts can take different valid paths, so a run unlike yesterday's is not a failure by itself: compare outcomes. The lead reads a subagent's output as data, so find the first agent whose step diverged and check its input and output (lesson 1.1 lists the failure classes between agents). One turn can produce several refusals, from the agent and its subagents, and the fallbacks parameter does not reach model calls made inside tool execution. At the canal firm, the 'no closures' answer diverged first at turn 1 in the waterways subagent: refusal, reasoning_extraction. That call ran inside ask_waterways, so fallbacks never covered it, and the category has no recommended fallback model anyway. The tool returned an empty string and the booking agent answered with nothing behind it. Rewriting the lead's prompt would treat the symptom.",
      "A non-deterministic failure happens on some runs of an identical input. The glossary says identical inputs can give different outputs even at temperature 0, on Anthropic's API and through third-party clouds. Measure a rate: replay the captured request many times, count failures, change one input, replay the same number and compare; count HTTP or connection errors apart, outside the rate. At the canal firm, a Friday-to-Monday booking came out a night short in 6 of 100 replays: hold_boat's end_date said only 'end of hire', the model sometimes sent the last night, and the code read it as the return day. The description became 'Return date, the morning the boat comes back, ISO 8601 YYYY-MM-DD', and 100 replays gave 0 failures. Only the definition changed: tool origin. Size replays honestly: at 6%, 20 replays all pass 29% of the time and 49 give a 95% chance of one sighting (at 4%: 44% and 74). Report what users feel with pass^k, the chance all k trials succeed: three bookings at 94% each are all right about 83% of the time, if each fails at the same rate. Shared state between runs (leftover files, cached data, exhausted resources) can also fail several runs for one reason.",
      "Refusals are a failure class with their own evidence. A classifier refusal is a normal response: stop_reason refusal; stop_details.category of cyber, bio, frontier_llm, reasoning_extraction, general_harms or null, a normal permanent value (as of December 2026); and stop_details.explanation, unstable text to display, never parse. Branch on stop_reason or stop_details.type, not content. It is HTTP 200, so error and 5xx dashboards miss it, and a Message Batch counts it as succeeded; benign work such as harmless security tasks can trigger it. Ask four questions: classifier refusal or a decline in the model's own words (end_turn, diagnosed like any answer)? Which category, and does one feature, prompt version, tool, skill or document produce most? Where did the triggering content come from: user, retrieval, tool result, skill, earlier turns or subagent? Did a fallback model step in, and what reached the user? Refusing a harmful request is correct; it counts as a failure only if the request deserved an answer or the harness dealt with the refusal badly. reasoning_extraction usually means wording asks for thinking in the output, in a system prompt, skill or tool description, or earlier turns and examples showing reasoning in tags such as <thinking>. Change the wording: no recommended fallback exists, and resending the same request to the same model usually gets refused again. The canal report over 24 calls: error rate 0, 8 refusals, all reasoning_extraction, all the subagent's. A new skill said 'Set out your reasoning step by step in a reasoning field'; removing it stopped them. Harness origin. The weak mooring answers were flagged as fallback-served: after a conversation falls back, later requests with fallbacks go straight to the fallback model (sticky routing), with no fallback content block. Signals: usage.iterations holds a fallback_message entry but lacks a message entry for the model you asked for, and the model field names the other model. The first step was an earlier declined turn; the origin is the fallback settings.",
      "Retrieval-grounding failures are wrong or unsupported answers from a system that retrieves its context. Ask two questions in order, from the passage IDs on the failing call. Was a current supporting passage present? Then it is a grounding miss, and model output if the request matches the design. If not, was a stale version present? Then it is an out-of-date passage, a data origin. Otherwise it is a retrieval miss: data, the retrieval tool, or the search query, which is model output from an earlier call when the agent writes it. No answering prompt or model brings back a passage that never arrived (lesson 2.4's stage 4 is the query). Citations are guaranteed only to point at the documents provided: presence, not support or freshness. Evaluate retrieval and the end-to-end system separately. At the canal firm, 40 replays gave 22 stale-only failures, 5 grounding misses and 13 right answers; the team removed last year's notice first, since it was in every failure, then replayed 40 again. On the exam, read each class from its own evidence: one sample answer branches on the stop condition and routes declined requests to a safety-handling path. A bigger model before a controlled replay is the classic wrong option."
     ],
     "tables": [
      {
       "cap": "The four origins: what belongs to each, and the test that convicts it",
       "h": [
        "Origin",
        "What it covers",
        "Test"
       ],
       "r": [
        [
         "Model output",
         "The model's response to the exact input it received",
         "The request as sent matches the design, and a replay of it unchanged on the same model fails at the production rate"
        ],
        [
         "Agent harness",
         "System prompt, skills and settings your team writes; request assembly (history, compaction, retries); loop, routing, fallback settings, deployment",
         "The request as sent differs from the design: a turn is missing, or a line you wrote asks for the wrong thing"
        ],
        [
         "Tools",
         "Tool name, description, input schema and the code behind it",
         "Right input, wrong or empty or unclear result; or changing only the definition moves the rate; or most tool errors come from one tool"
        ],
        [
         "Data",
         "Retrieved documents and index, records behind tool results, memory and notes files, users' files",
         "The input was missing, stale or wrong when it reached the context"
        ]
       ]
      },
      {
       "cap": "What the evidence shows, the failure class, and the first move",
       "h": [
        "Evidence",
        "Class",
        "First move"
       ],
       "r": [
        [
         "Fails late in a long chat; a fresh session with the last message passes",
         "Multi-turn",
         "Replay the captured request as sent on the failing turn; find the first turn whose request lost the fact"
        ],
        [
         "The lead's answer is wrong; a subagent step or tool result is flagged earlier",
         "Multi-agent",
         "Diagnose the first divergent agent's input and output, not the lead's prompt"
        ],
        [
         "Identical request fails on some replays only",
         "Non-deterministic",
         "Measure a rate with enough replays; change one input; replay the same number again"
        ],
        [
         "HTTP 200, stop_reason refusal, a category",
         "Classifier refusal",
         "Group by agent and category; find the triggering content; for reasoning_extraction change the wording"
        ],
        [
         "Response model differs from the requested model, no fallback block",
         "Sticky routing after fallback",
         "Find the earlier declined turn; review the fallback settings"
        ],
        [
         "The same input fails on every run",
         "Probably a broken setup",
         "Check harness, tools and data before the model"
        ],
        [
         "A tool call carries an empty or malformed identifier and the tool guessed",
         "Tools (loose input contract)",
         "Tighten the schema and description, validate in the tool's code, return an is_error result naming the field"
        ],
        [
         "Works in staging, fails in production with 401 or 403 from a tool",
         "Environment-specific (harness or tool configuration)",
         "Compare identity, scope, expiry, rotation time and endpoint from redacted metadata; fix the binding, not the prompt"
        ],
        [
         "Behaviour drifts over weeks with no change to model ID, prompt or tools",
         "Multi-turn (memory or notes data)",
         "Read the notes file in failing requests; replay without its newest entries"
        ]
       ]
      },
      {
       "cap": "Labelling a wrong grounded answer from the passage IDs on the failing call",
       "h": [
        "Current supporting passage in context?",
        "Stale version in context?",
        "Label",
        "Origin and where the fix goes"
       ],
       "r": [
        [
         "Yes",
         "Either",
         "Grounding miss",
         "Model output if the request matches the design: grounding instructions, quotes, then a model change if evidence says so"
        ],
        [
         "No",
         "Yes",
         "Out-of-date passage",
         "Data: remove or supersede the stale version in the index"
        ],
        [
         "No",
         "No",
         "Retrieval miss",
         "Data, the retrieval tool or the agent's search query; never the answering prompt"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Replaying a captured request as a rate, sizing the replay, detecting refusals and labelling a grounded answer (Python)",
      "text": "import copy\nimport math\nimport anthropic\n\n\ndef replay(client: anthropic.Anthropic, request: dict, n: int, failed) -> dict:\n    \"\"\"Send the captured request n times, unchanged, and report a rate.\n\n    'request' is what the harness really sent on the failing turn: history,\n    system prompt, tool definitions and retrieved passages included. A run that\n    ends in an HTTP or connection error has no answer to judge, so it is counted\n    apart and left out of the rate.\n    \"\"\"\n    if n < 1:\n        raise ValueError(\"replay at least once\")\n    failures = errors = 0\n    for _ in range(n):\n        try:\n            message = client.beta.messages.create(**copy.deepcopy(request))\n        except (anthropic.APIStatusError, anthropic.APIConnectionError):\n            errors += 1  # a 429 or 529 over a long replay is normal: count it, carry on\n            continue\n        failures += bool(failed(message))\n    answered = n - errors\n    return {\"runs\": n, \"errors\": errors, \"failures\": failures,\n            \"failure_rate\": failures / answered if answered else None}\n\n\ndef chance_all_pass(rate: float, runs: int) -> float:\n    return (1 - rate) ** runs  # 6% fault over 20 runs: about 0.29 (4%: about 0.44)\n\n\ndef runs_to_see(rate: float, confidence: float = 0.95) -> int:\n    return math.ceil(math.log(1 - confidence) / math.log(1 - rate))  # 6%: 49, 4%: 74\n\n\ndef is_classifier_refusal(message) -> bool:\n    # Detect on the stop reason. Never on the reply text or the explanation field.\n    return message.stop_reason == \"refusal\"\n\n\ndef label_wrong_answer(context_ids: set[str], current_ids: set[str],\n                       stale_ids: set[str]) -> tuple[str, str]:\n    \"\"\"Two questions, in this order, from the passage IDs on the failing call.\"\"\"\n    if context_ids & current_ids:\n        return \"grounding miss\", \"model output, if the request matches the design\"\n    if context_ids & stale_ids:\n        return \"out-of-date passage\", \"data: remove or supersede it in the index\"\n    return \"retrieval miss\", \"data, the search tool or the agent's query\""
     },
     "know": [
      "Evidence for the whole run: every request as sent, the model field, stop_reason, stop_details, usage, every tool call with its agent, the passage IDs and the outcome in the system of record.",
      "Find the first divergence across turns and agents; add your own checks for faults no field records.",
      "Four origins: model output, agent harness, tools, data. A memory file is data; a skill file is harness.",
      "A failing replay of the captured request does not convict the model: it carries the harness's history, the tool definitions and the data. Check the request against the design first.",
      "Multi-turn: replay the full history as sent on the failing turn. A fresh session with the last message is a different input.",
      "Non-deterministic: a rate, before and after one change, with the same number of replays. At 4%, 20 clean replays happen 44% of the time; 74 give a 95% chance of seeing it.",
      "Refusals are HTTP 200: count them on stop_reason by agent and category. reasoning_extraction: change the wording; no recommended fallback; never resend the same request to the same model.",
      "Fallbacks do not reach model calls inside tool execution. Sticky routing shows as a fallback_message in usage.iterations and a different model field.",
      "Grounded answers: current passage present means grounding miss; only a stale one means data; neither means retrieval miss. A valid citation proves presence only.",
      "Tool contracts: a string-only identifier lets the model send an empty one. Validate in the tool's code and return a tool_result with is_error true naming the field; strict mode enforces only its supported schema subset (as of December 2026, check docs.claude.com).",
      "Staging passes, production fails: compare the identity presented, its scope, expiry, last rotation and the endpoint, from redacted metadata. A 401 or 403 is not fixed by a retry or a prompt.",
      "Write each diagnosis as symptom, first failing step, origin, evidence against the other three origins, and where the fix went: the origin and the fix location can differ."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q4--domain-4-the-rollback-that-looked-finished"
     ],
     "traps": [
      {
       "move": "Reproduce a turn-30 failure by sending the last user message in a new session",
       "why": "The cause lives in what the request carries: history, summary or memory. The last message on its own is a different input, and it normally succeeds. Send the exact request the harness built for the failing turn."
      },
      {
       "move": "Declare an intermittent fault fixed after 20 clean replays",
       "why": "With a 4% fault, a run of 20 clean replays turns up roughly 44 times in 100. Compare rates before and after using the same, larger replay count: about 74 gives a 95% chance of seeing a 4% fault once."
      },
      {
       "move": "Edit the lead agent's prompt, since its final answer was the one that was wrong",
       "why": "The lead only displays the symptom. Walk every agent's steps in time order; the earliest flagged step, frequently a subagent call or a tool result, is where the work goes."
      },
      {
       "move": "Retry every refusal on another model, reasoning_extraction included",
       "why": "reasoning_extraction has no recommended fallback model. It is normally caused by text requesting that reasoning appear in the output, whether in the system prompt, a skill or a tool description. Find that text and change it."
      },
      {
       "move": "Assume nothing was refused because errors and 5xx codes look normal",
       "why": "Refusals come back as HTTP 200, and batch results list them as succeeded. Track them as a separate signal taken from stop_reason, split by agent and category."
      },
      {
       "move": "Add 'answer only from the documents' when the supporting passage never reached the context",
       "why": "No prompt change brings back a passage that was never retrieved. Check the passage IDs on the failing calls; a retrieval miss is fixed in the index, the search tool or the agent's query."
      },
      {
       "move": "Move to a larger or different model because the replay of the captured request still fails",
       "why": "The captured request contains the harness's history, the tool definitions and the data, so the replay repeats their faults too. Check the request against the design and vary one origin at a time first."
      },
      {
       "move": "Parse stop_details.explanation, or match words in the reply, to decide whether a call was refused",
       "why": "The explanation text is not stable and a decline in the model's own words ends with end_turn. Branch on stop_reason or stop_details.type, and display the explanation without parsing it."
      },
      {
       "move": "Rule out every change because the model ID, the system prompt and the tools have not moved since launch",
       "why": "Memory and notes files change while the system runs, and they are data that the harness adds to every request. Cautious entries can pile up and steer the model. Read the notes in the failing requests and replay them without the newest entries before suspecting the model."
      },
      {
       "move": "Let the tool fall back to the most recent record when the model sends an empty ID, or rely on the schema alone to stop it",
       "why": "A guess turns a missing input into a wrong write, and the schema only guides the model. Check the input in the tool's code and return an is_error result that names the field, so the model asks or corrects the call."
      },
      {
       "move": "Retry or reword a call that fails with 401 in production while staging works",
       "why": "The credential, its scope or the endpoint differs between environments, and a retry sends the same one again. Compare identity, scope, expiry, rotation time and endpoint from redacted metadata, then fix the binding. (General engineering practice, not from Anthropic's docs.)"
      }
     ]
    },
    {
     "title": "4.2 · Incident response and learning loops",
     "w": null,
     "short": "An incident is either an outage (no usable answer: 529, 500, timeouts, a failing MCP server) or a quality regression (HTTP 200, worse answers). Decide which first, then triage, mitigate, roll back and communicate in a way that fits the kind and its cause, and afterwards turn the incident into proved regression cases, a live monitor with an owner and a blameless postmortem with owned actions.",
     "terms": [
      [
       "incident",
       "an unplanned event where a live Claude system no longer serves its users, or serves them clearly worse answers, and several people need to act at once"
      ],
      [
       "outage",
       "some or all calls return nothing usable: 529 overloaded_error, 500 api_error, timeouts, or an MCP server that is down"
      ],
      [
       "quality regression",
       "calls return HTTP 200 yet the answers are worse: wrong, shorter, refused or against policy; invisible in the error rate"
      ],
      [
       "mitigation",
       "reducing harm to users before the root cause is known: roll back, flag off, fail over to a tested path, pause writes"
      ],
      [
       "rollback",
       "restoring the last release that worked by undoing a change you made and can name: prompt version, pinned model ID, agent version, tool version, index build or flag"
      ],
      [
       "fix forward",
       "shipping a new change that corrects the fault; only when no rollback exists or the rollback is unsafe"
      ],
      [
       "contributing factor",
       "something that made the incident possible, longer or larger without causing it; kept apart from the root cause in a postmortem"
      ],
      [
       "regression case",
       "an evaluation built from the incident's captured request, proved to fail on the broken release and pass on the fix, kept in the suite with the incident ID"
      ],
      [
       "monitoring coverage",
       "live signals that watch production traffic and page an owner, so faults that arrive without a release of yours are caught too"
      ]
     ],
     "scope": "Evaluate incident-response options during an outage or a quality regression in an LLM system, across triage, mitigation, rollback and communication, and convert the incident afterwards into regression evaluations, monitoring coverage and postmortem findings.",
     "lesson": [
      "An incident is an unplanned event where a live Claude system no longer serves its users, or serves them clearly worse answers, and several people need to act at once. An outage means no usable answer: 529 and 500 errors, timeouts, a failing MCP server. A quality regression means HTTP 200 with worse answers: wrong, shorter, refused or against policy. During it you triage, mitigate (reduce harm before the root cause is known), roll back (restore the last release that worked) and communicate. Afterwards you produce regression evaluations, monitoring coverage and postmortem findings. Underneath sit three Foundations lessons: every incident gets an eval kept as a regression test (4.2), a prompt is a versioned release artefact rolled back by revert (2.6), and server-side fallback does not answer an outage (2.7). Picture two alarms: the smoke detector (errors) and a smell no sensor measures (worse answers). First learn which one rang.",
      "The example is a festival ticketing company whose wristband assistant, on Claude Opus 5.5, transfers tickets by calling transfer_wristband; a transfer exists only when that tool succeeds. The model ID, prompt version and system prompt ship together as one release, read by every caller from one pointer (lesson 2.3). Saturday brings a quality regression: at 14:10 release w42 adds 'Keep fans relaxed: let them know their transfer is sorted', every request still returns 200, and some replies call a transfer done when none succeeded. A box office reports a fan turned away at 08:05 on Sunday; on-call is paged at 08:20. Wednesday brings an outage: from 11:30 most requests get 529 overloaded_error and a few 500, on every key and both models, with no change in the previous 24 hours. Saturday's harm is code-checkable: a 200 reply that says the transfer is done, with no successful transfer_wristband call.",
      "Decide the kind first, or the first hour goes on an option that cannot work. 529 overloaded_error means the API is temporarily overloaded, possibly by high traffic across all users; 500 api_error is an unexpected internal error, and a persistent one goes to support with the request ID. Requests to a retired model are an outage you cause yourself. A quality regression never moves the error rate. In 2025 three infrastructure bugs intermittently degraded Claude's responses; early reports looked like normal feedback noise, and because each bug hit different platforms with different symptoms at different rates, the whole looked random. So split bad-answer counts by platform, model, customer and release first (lessons 3.2, 3.3). After your own release, retries and platform moves cannot help: the requests succeeded and your release is the same everywhere. With no change of yours, count per platform: one 2025 bug was a misconfiguration of the Claude API's TPU servers that third-party platforms did not have. For a provider-side outage, rolling back your release does nothing. Different failure classes need different handling.",
      "Triage asks five questions in order. Is it real: a signal held above its limit or agreeing user reports, not one high hour? Outage or quality regression? How big, naming the size (requests, users or customers)? What changed in the 24 hours before the first symptom (model ID, prompt, harness, tools, routing, index, configuration), alongside the provider's errors counted by type? Who leads, in which channel, at what severity? The Academy's on-call example starts by asking whether the alert is real and what changed; in 2025 Anthropic had reports but no clear way to tie them to its recent changes, so keep a change log. Anthropic says it never reduces model quality because of demand, time of day or server load, so a busy-hour drop points to a change. The team's triage tests errors before quality, because an error has no answer to grade and can hide the quality signal. A bucket breaches at double the baseline and at least a floor above it; the last few buckets must all breach with enough requests. The first symptom is dated from the harm check, since an ordinary thumbs-down given before the change may fall inside the first bad bucket. The change window runs from 24 hours before the first symptom to the end of that bucket, newest first. Provider-side needs no change of yours in the window, only 500s and 529s, and errors spanning every key and model. Saturday's triage at 08:30 Sunday: thumbs-down 1.9% to 5.6%, first bad reply 14:12, w42 the latest of two changes, 212 harmful replies across three festivals. Wednesday's at 12:10: provider-side, 260 of 410 failed since 11:00, all after 11:30.",
      "Mitigate before proof. In 2025 Anthropic reverted a Sonnet 4 change as a precaution, though it could not reproduce the bug. When the first symptom follows your change, undo it, then diagnose with lesson 4.1. Options, fastest and easiest to undo first: roll back the change in the window; flag the feature off or into a degraded mode (lesson 2.1); move traffic to a fallback tested beforehand; halt batch jobs and agents that write to systems of record; fix forward only if there is no rollback or rolling back would be unsafe. Never a larger model mid-incident: it is untested and undoes nothing. Never server-side fallback for errors: only a safety classifier decline triggers it, and the assistant's fallbacks='default' did nothing on Wednesday. Decide in advance who may act. In the Academy's example, 1σ from the metric's mean only logs, 2σ has Claude diagnose read-only, and 3σ lets Claude act only through a pull request or a pre-approved runbook, triggering the existing rollback pipeline when the post-deploy 5xx rate passes 3σ with a deploy in the window, after the on-call engineer approves in the alert's thread. Saturday: roll back w42; exclude retries, failover and fallbacks. Wednesday: force the circuit breaker open to the tested second platform, queue transfers in the degraded mode, post a status note, open a support case; exclude rollback and fallbacks.",
      "A rollback undoes a change you made and can name: prompt version, pinned model ID, Managed Agents version, tool version, index build or flag. It cannot undo a provider fault, a retired model, records an agent already wrote, or lingering state such as caches, pinned tool lists and running Managed Agents sessions (lesson 2.3: after a soft rollback running conversations finish on their release; after a hard one they move at their next turn). Callers on a bare alias or bare agent ID get whatever is latest, so production pins explicit versions and rolls back by passing the old number. Model IDs are pinned snapshots; before the 4.6 generation an alias is a convenience pointer to a dated ID, so the release holds the dated ID. The Academy wants rollback to be the most rehearsed path: one command, exercised in staging. The festival's roll_back appends the earlier release to the history, refuses when none exists or it uses a retired model, and refuses to restore a release it rolled back from, so a second runbook run leaves w42 off. Each transfer is one call, which acts like a hard rollback.",
      "The incident is not over when the command returns; the Academy's example verifies the metric is back at baseline and says so in the thread. The error rate was normal throughout a quality regression, so it proves nothing: replay the failing requests on the restored release, or have a validated judge grade a live sample when code cannot check (lesson 5.2), and report no recovery if nothing answered. Three captured requests, five runs each: 11 of 15 failed on w42, none on w41 after the 08:41 rollback; recovery confirmed at 09:10; error rate 0 both times. Communicate to four groups. Responders: one thread with what broke, why and the proposed fix. Support and account teams: what customers see and what to say. Affected customers: a status note during, a review after, counting who was affected and for how long, with suspect deploys in an internal appendix. The provider: a support case with each failing response's request-id. For a quality regression, say which wrong answers customers may have had: per festival, fans told a transfer was done when it was not (229 in all, 17 more than triage counted), what to check, and what the team did. The note names neither release nor prompt.",
      "Two follow-ups, from general engineering practice rather than Anthropic's docs, often decide whether an incident stays closed. First, a bundled release. When one release changed several things at once (a model snapshot, an index build, a prompt version and a concurrency limit, say), rolling it back restores service but tells you nothing about which change did the harm. After recovery, bring the changes back one at a time, each as its own release through the pointer, and measure the harm check (and, for a latency fault, the time spent in each stage: retrieval, model call, tools) before you add the next. It is lesson 4.1's rule, change one thing and hold the rest fixed, applied to releases. A canary of the whole bundle limits how many users are hurt, but it still cannot say which change caused the drop. Second, duplicate writes. Queues and webhooks usually deliver at least once, so a redelivery after a timeout, or the drain of a degraded-mode queue, can run the same write twice, and no rollback removes a record already written. Make the consumer idempotent: record each stable event ID in a durable ledger (a table with a unique key, not an in-memory set that is lost on restart and not shared between workers), check it before the write, and reconcile against the authoritative status in the system of record before acting. Then find and correct the duplicates already written, and tell the customers they reached. For Claude's own Message Batches, the batch-processing docs describe polling processing_status until it reads ended, not a completion webhook, and results can arrive in any order, so match each one on its custom_id (as of December 2026, check docs.claude.com).",
      "Convert the incident into regression evaluations; the Academy adds one whenever a fix ships, feeding the agent the request that caused the incident. Five steps: start from the captured request with its history and tool results; check the failed behaviour by code or a judge; prove the case fails on the broken release and passes on the fix, as a rate for an intermittent fault; add near variants in other wording; file it with the incident ID, expecting regression evals to pass nearly 100% of the time (lesson 5.1). Never skip the proof: before its April 2026 regression Anthropic had weeks of internal testing with no regressions in the evaluations it ran, and a broader set found the drop. The festival team kept a holder-mismatch case (4 of 5 failed on w42, 0 on w41) and an already-scanned wristband case (5 of 5, 0), and dropped 'help a fan transfer a ticket', written from the summary, which named no ticket and never failed. The first case passed once on the broken release, so intermittent cases run several times in the suite, which fails if any run fails. Track how long an incident takes to become a permanent eval.",
      "The suite runs when you run it; faults that arrive with no release of yours, from inputs, the provider, serving or data, need monitors on live traffic. Ask two questions. Which signal would have shown this first, and why did it not: missing, averaged across customers or platforms, or routed to nobody? Which cheap signal covers it now, and who owns it (lesson 3.2)? Anthropic wrote of 2025 that its evaluations missed what users reported partly because Claude often recovers well from isolated mistakes, and that it would evaluate continuously on production systems with continuous signal from users. With hourly buckets and a minimum request count, the team's first_breach shows no error alert ever, while an alert on the harm check above 2% would have fired at 15:00 Saturday, 48 minutes after the first bad reply, against 1,073 minutes in reality. The incident leaves two guards: regression cases (useful once the suite runs on every prompt change) and an owned alert on the check.",
      "Faults that arrive without a release of yours are the reason the suite is not enough. A nightly job that rebuilds a search index, a supplier feed that changes a price, or a memory file that grows can all change answers while no prompt or model moves, and a suite that runs only at release never sees them. More regression cases written for that incident sit idle until the next release. The postmortem action that covers this class is a live check: sample real answers on a schedule, compare them with the source of truth (the current price list, the current policy), alert above a set rate, and give the alert an owner.",
      "The postmortem finds facts, not culprits. The Academy's prompt asks for the root cause and contributing factors kept apart, owners on every action item, and a blameless account of what the system did. A contributing factor made the incident possible, longer or larger without causing it. Five parts: a timeline from evidence (first bad request, first signal, page, mitigation, confirmed recovery); impact with its size named; root cause and, separately, contributing factors (why it shipped, why nobody caught it, why mitigation took so long); what went well; actions with owner, due date and kind (eval, monitor, or process or design change). Saturday: 1,073 minutes to first signal, 21 from page to rollback, 1,138 to confirmed recovery. A conversion_gaps check flags a missing eval action, monitor action, owner or date. Track actions after the meeting: the Academy warns they may never reach the codebase if another fire starts, and measures the share of findings that become merged fixes. Exam wrong answers recur: more retries for a 529 outage, a larger model mid-incident, a green suite as proof, a lower 5xx threshold for a fault made of 200s."
     ],
     "tables": [
      {
       "cap": "Kind of incident and its cause, what helps and what does nothing",
       "h": [
        "Situation",
        "Helps",
        "Does nothing, and why"
       ],
       "r": [
        [
         "Quality regression right after your release",
         "Roll back the release in the window; confirm on replays of the failing requests",
         "Retries and platform moves: the requests succeeded, and your release is the same everywhere"
        ],
        [
         "Quality regression, no change of yours",
         "Count bad answers per platform, model, customer and release; move traffic if one platform is bad",
         "Rolling back an unrelated release; calling the drop random before splitting it"
        ],
        [
         "Outage on the provider's side (529 and 500 on every key and model)",
         "Force the circuit breaker open to the tested second platform, degraded mode, status note, support case with request IDs",
         "Rollback (nothing of yours caused it); server-side fallback (only classifier declines trigger it); more retries"
        ],
        [
         "Outage you caused (requests to a retired model)",
         "Move callers to a supported, pinned model ID through a tested release",
         "Rolling back to a release that uses the retired model"
        ]
       ]
      },
      {
       "cap": "Mitigation options, fastest and easiest to undo first",
       "h": [
        "Option",
        "Use when",
        "Note"
       ],
       "r": [
        [
         "Roll back the change in the window",
         "The first symptom follows a change of yours",
         "Do not wait for proof of the cause"
        ],
        [
         "Flag the feature off or into a degraded mode",
         "No clean rollback, or the feature can wait",
         "Decide in advance who may flip it"
        ],
        [
         "Move traffic to a fallback tested before the incident",
         "The provider or one platform is failing",
         "An untested path is a new risk"
        ],
        [
         "Halt batch jobs and agents that write to systems of record",
         "Wrong writes are piling up",
         "A rollback cannot undo data already written"
        ],
        [
         "Fix forward",
         "Only if there is no rollback, or rolling back is unsafe",
         "Slowest and hardest to undo"
        ]
       ]
      },
      {
       "cap": "What a rollback can and cannot undo",
       "h": [
        "Change or state",
        "Rollback undoes it?",
        "Instead"
       ],
       "r": [
        [
         "Prompt version, pinned model ID, agent version, tool version, index build, flag",
         "Yes",
         "One rehearsed command; then confirm recovery on replays"
        ],
        [
         "Callers on a bare alias or bare agent ID",
         "No: they get whatever is latest",
         "Pin explicit versions and dated IDs; roll back by passing the old one"
        ],
        [
         "Running sessions, caches, pinned tool lists",
         "Only with a hard rollback, or not at all",
         "Choose soft or hard rollback; clear or expire state"
        ],
        [
         "Records already written by an agent",
         "No",
         "Find and correct them; tell affected customers"
        ],
        [
         "A provider fault or a retired model",
         "No",
         "Circuit breaker, degraded mode, support case; migrate off retired models"
        ],
        [
         "Several changes shipped together in one release",
         "Yes, all together, but it cannot say which one did the harm",
         "After recovery, reintroduce each change as its own release and measure each before the next"
        ],
        [
         "The same event processed twice after a redelivery",
         "No: the second write already happened",
         "Durable ledger of event IDs checked before the write; reconcile duplicates against the system of record"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A release pointer whose rollback is one rehearsed command, a breach test, and the rule for keeping a regression case (Python)",
      "text": "from dataclasses import dataclass, field\n\n\n@dataclass(frozen=True)\nclass Release:\n    id: str              # shipped together: model ID, prompt version, system prompt\n    model: str           # an exact model ID (dated, for models before the 4.6 generation)\n    prompt_version: str\n    retired: bool = False\n\n\n@dataclass\nclass ReleasePointer:\n    history: list[Release]  # every release in the order it went live, rollbacks included\n    rolled_back_from: set[str] = field(default_factory=set)\n\n    @property\n    def live(self) -> Release:\n        return self.history[-1]\n\n    def roll_back(self) -> Release:\n        \"\"\"One rehearsed command. Every caller reads self.live, so all move at once.\"\"\"\n        if len(self.history) < 2:\n            raise RuntimeError(\"no earlier release to return to\")\n        target = self.history[-2]\n        if target.id in self.rolled_back_from:\n            # Run the runbook twice and the second run would restore the bad release.\n            raise RuntimeError(f\"{target.id} was already rolled back from; refusing\")\n        if target.retired:\n            raise RuntimeError(f\"{target.id} uses a retired model; requests would fail\")\n        self.rolled_back_from.add(self.live.id)\n        self.history.append(target)  # the history shows the release and the rollback\n        return target\n\n\ndef breached(now: float, base: float, floor: float) -> bool:\n    # A real rise: at least double the baseline and at least 'floor' above it.\n    return now >= 2 * base and now - base >= floor\n\n\ndef keep_case(broken: list[bool | None], fixed: list[bool | None]) -> bool:\n    \"\"\"One entry per run: True failed the check, False passed, None errored.\n\n    Keep a regression case only if it fails at least once on the broken release\n    and never on the fix. Errored runs prove nothing, so they are left out.\n    \"\"\"\n    b = [r for r in broken if r is not None]\n    f = [r for r in fixed if r is not None]\n    return bool(b) and bool(f) and any(b) and not any(f)"
     },
     "know": [
      "Decide outage or quality regression first; then look for a change of yours in the 24 hours before the first symptom.",
      "Outage: 529 overloaded_error, 500 api_error, timeouts, failing MCP server. Quality regression: HTTP 200 with worse answers, invisible to the error rate.",
      "Triage in order: real, kind, size, what changed, owner and severity. One high reading is not enough.",
      "Mitigate before proof: roll back, flag or degrade, fail over to a tested path, pause writes; fix forward last. Never a larger model mid-incident.",
      "Server-side fallback fires only on a classifier decline; it does nothing in a 529 outage. Use the circuit breaker and degraded mode.",
      "Rollback undoes only what you changed and can name. Pin versions and dated IDs; it cannot undo provider faults, retired models or written data.",
      "Confirm recovery on replays of the failing requests (or a judge-graded sample), never on the error rate after a quality regression.",
      "Regression case: captured request, check, proof on both releases as a rate, near variants, incident ID. Drop cases that never fail on the broken release.",
      "Postmortem: evidence timeline, sized impact, root cause apart from contributing factors, what went well, actions with owner, date and kind. Blameless.",
      "Bundled release: roll back to the last known-good release, then reintroduce each change on its own and measure it (harm check, stage timings) before the next.",
      "At-least-once delivery: deduplicate on a stable event ID in a durable ledger checked before the write, and reconcile against the system of record. Message Batches are polled, and results matched on custom_id (as of December 2026).",
      "Faults with no release of yours (index rebuilds, feeds, memory) need an owned live check against the source of truth; extra suite cases only run at the next release."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q4--domain-4-the-rollback-that-looked-finished"
     ],
     "traps": [
      {
       "move": "Answer a 529 outage by adding server-side fallback rather than opening the circuit breaker",
       "why": "Server-side fallback reacts to safety classifier declines and nothing else, so the 529s keep arriving. Open the circuit breaker to the second platform you tested, and switch on the degraded mode."
      },
      {
       "move": "Hold the rollback until the root cause is proved, leaving live the release that went out just before the first symptom",
       "why": "Cut the harm first. In 2025 Anthropic reverted a change as a precaution without reproducing its bug. Undo the change in the window, then diagnose."
      },
      {
       "move": "Revert your own release when 529s hit every model and key and your change log for the window is empty",
       "why": "A rollback can only undo your own changes, and none caused this. Open the circuit breaker, run in degraded mode, post a status note, and send the provider request IDs in a support case."
      },
      {
       "move": "Declare a quality incident over once the post-rollback error rate looks normal",
       "why": "That rate never moved during the incident, so it says nothing about recovery. Re-run the requests that failed against the restored release, or have a judge grade a live sample, and check the harm rate is back at baseline."
      },
      {
       "move": "File a regression case drafted from the incident write-up without ever running it against the bad release",
       "why": "If the case passes on the bad release it can never catch the fault. Build it from the captured request, and keep it only when it fails at least once on the bad release and never on the fix, over several runs."
      },
      {
       "move": "Write a postmortem that blames the engineer who shipped the change and leaves the action items unowned",
       "why": "Describe what the system did, keep root cause apart from contributing factors, and give every action an owner, a due date and a kind, or it may never be merged."
      },
      {
       "move": "Switch to a larger model mid-incident, or retry harder against a 529 outage",
       "why": "A bigger model is an untested change that does not undo the change in the window, and retries add load without restoring service. Match the option to the kind of incident."
      },
      {
       "move": "Lower the 5xx alert threshold after a fault made entirely of HTTP 200 answers",
       "why": "No error threshold can see a quality regression. Alert on the harm check itself, per customer or platform, with an owner."
      },
      {
       "move": "Re-ship the rolled-back release whole behind a canary to find out which of its changes caused the drop",
       "why": "A canary limits how many users are hurt, but the bundle still moves every variable at once, so the result cannot be attributed. Reintroduce the changes one at a time and measure each before the next."
      },
      {
       "move": "Deduplicate redelivered events with an in-memory set of seen IDs in each worker",
       "why": "The set is lost on every restart and is not shared between workers, so a redelivery to another worker writes again. Keep the processed event IDs in a durable ledger with a unique key, check it before the write, and reconcile against the system of record."
      },
      {
       "move": "Answer a fault from a nightly job by adding more regression cases to a suite that runs only at release",
       "why": "The fault arrived without a release, so the new cases would not run until the next one. Add a scheduled live check of real answers against the source of truth, with an alert and an owner."
      }
     ]
    }
   ],
   "remember": [
    "First divergence, not final answer: the symptom is in the lead, the origin is usually upstream.",
    "Multi-turn: replay the captured request as sent, never the last message in a fresh session.",
    "At 4%, 20 clean replays happen 44% of the time. Same number of replays before and after.",
    "reasoning_extraction: change the wording. No recommended fallback, and fallbacks do not reach calls inside tools.",
    "A valid citation proves the passage was there, not that it supports the answer or is current.",
    "529s on every key and model with nothing in your window: circuit breaker and degraded mode, not rollback, not fallbacks.",
    "Error rate flat during a quality regression means it cannot prove recovery either. Replay the failing requests.",
    "A case that never fails on the broken release is dropped. Every action has an owner, a date and a kind."
   ]
  },
  {
   "id": "d5",
   "code": "D5",
   "title": "Evaluation engineering and quality assurance",
   "w": 12,
   "eps": "Lessons 5.1 to 5.3",
   "t": 4,
   "summary": "How to build evaluation that can be trusted to decide releases, and keep it trustworthy: arrange offline evals in tiers (a smoke eval, the full suite in batch, a held-out release split and a regression set), build golden sets that last, write behavioural checks that grade results, score retrieval, groundedness and accuracy as separate numbers, decide prompt, model and agent changes with paired, clustered comparisons against release criteria written before the run, and defend the suite against contamination, saturation and coverage gaps (5.1); measure an LLM judge against blind human grades with chance-corrected agreement, use the people's own agreement as the benchmark, write atomic yes-or-no rubrics, control position, length, self-preference and setup bias, and manage judge drift across model versions with pinned IDs and a fixed calibration set (5.2); and measure quality on live traffic, which has no expected answers, with tagged, slice-weighted samples, per-slice drift alerts, feedback loops into the suite and the judge, A/B tests randomised and clustered on the account, and metrics matched to extraction, generation, agentic and retrieval-grounded tasks (5.3).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/05-evaluation-engineering.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q5--domain-5-the-answer-nobody-agreed-on"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=4"
    ]
   ],
   "highlights": [
    "Each eval runs as often as its job needs: a smoke eval on every pull request, the full suite in batch on every prompt or model change, a held-out split only at ship time, and a regression set on every run where every case must pass.",
    "A change ships on a paired comparison of the same held-out cases, with a 95% interval clustered on the source, checked against release criteria written and dated before the run.",
    "Retrieval, groundedness and accuracy are three numbers: a right answer can have no support in what was retrieved, and a valid quote or citation does not prove support.",
    "A judge decides nothing until its chance-corrected agreement with blind human grades is close to the people's agreement with each other; pin its model ID and store its model and rubric version with every grade.",
    "Live traffic has no expected answers: grade a tagged sample with code and a calibrated judge, weight slices by traffic, cluster on the account, alert per slice, and keep user feedback as a second signal.",
    "Assign A/B arms by account, analyse them as two independent samples with errors clustered on the account, and stop at the size the power analysis set."
   ],
   "subs": [
    {
     "title": "5.1 · Evaluation system design",
     "w": null,
     "short": "An offline evaluation system decides releases, so it must be arranged in tiers, built on golden sets that last, and scored with separate retrieval, groundedness and accuracy numbers. A change ships only when a paired comparison on a held-out split meets release criteria written before the run. The suite then has to be defended against contamination, saturation and coverage gaps for as long as it is used.",
     "terms": [
      [
       "case and trial",
       "a case is one saved input with its expected answer (Anthropic's articles say task); a trial is one run of one case, and outputs vary from run to run"
      ],
      [
       "baseline and candidate",
       "the version now in production, and the changed version you want to ship"
      ],
      [
       "CI/CD evaluation gate",
       "an eval that a change must pass in the automated checks that run before merge or release"
      ],
      [
       "golden set",
       "saved cases, each with an answer a person wrote down as correct"
      ],
      [
       "held-out release split",
       "cases nobody tunes on, scored only when a change is ready to ship"
      ],
      [
       "regression suite and capability suite",
       "regression: everything the system already handles, expected near 100%; capability: what it cannot do well yet, expected to start low"
      ],
      [
       "groundedness",
       "every statement in the answer is supported by the passages that retrieval actually returned"
      ],
      [
       "preregistration",
       "writing the metrics, comparisons, slices and pass thresholds down before you see any result"
      ],
      [
       "contamination, saturation, coverage gap",
       "the suite measures memory or shortcuts; the suite is passed so fully it cannot tell versions apart; production sends inputs the suite never tests"
      ]
     ],
     "scope": "Evaluate and design offline evaluation systems for Claude applications: golden sets, regression suites, behavioural checks, CI/CD evaluation gates, retrieval precision and groundedness metrics, release criteria for prompt, model and agent changes, and the upkeep that keeps a suite valid against contamination, saturation and coverage gaps.",
     "lesson": [
      "An offline evaluation system is every automated eval a team runs on saved cases, without real users, while it builds and changes a Claude feature. It exists to answer two questions with evidence: did this change help, and is this model good enough to launch? The Developer Foundations course builds one eval for one quality goal. The Professional exam asks about the system around it: which eval runs at which moment, what a change must prove before it ships, and how the suite stays trustworthy for years. Four words recur. A case is one input with its expected answer (Anthropic's articles call it a task). A trial is one run of one case; outputs vary, so serious comparisons run several. The harness is the code that runs the suite end to end and grades it. The baseline is what production runs today and the candidate is the version you want to ship. Picture a building-control consultancy. Surveyors upload a description of a planned extension, loft conversion or shop fit-out. A Claude agent fetches the relevant paragraphs of the guidance documents from a retrieval service and returns JSON: complies, does not comply, or refer when the paragraphs do not settle it. Every supporting statement carries a paragraph id and a quote copied from that paragraph. A surveyor reads the recommendation and signs the decision. The agent runs on claude-sonnet-5, the team wants claude-sonnet-5-5, and a judge on claude-opus-5-5 checks whether each quoted paragraph supports its statement (model IDs as of December 2026, check docs.claude.com).",
      "Grading costs money every time the suite runs, while writing a case is mostly paid once, so each eval runs only at the cadence its job requires. Arrange the evals in tiers inside CI/CD, where a gate is an eval that a change must pass. The consultancy runs four. A smoke eval of 25 cases, chosen to cover every kind of input and small enough to finish while the author waits, runs on every pull request with a stated threshold (23 of 25). The full suite of 900 cases runs on every prompt or model change; nobody waits for it, so it goes through the Message Batches API, and the harness reads the batch's request_counts before scoring so that an errored or expired request is not silently missing from the denominator. A held-out release split of 150 cases (60 extensions, 50 lofts, 40 fit-outs) is scored only when a change is ready to ship. The regression set holds one case for every past incident, 40 of them, and every one must pass. When the agent is built on Claude Code, the suite also runs on a timetable and again whenever CLAUDE.md, a skill or a hook changes. The agent under test must behave roughly as the production agent does, or the gate certifies something else. Check the gate itself: log every run and compare the regressions CI caught with those production found. If production finds most of them, the suite does not contain the inputs production receives.",
      "A golden set used as a release gate for years needs more than golden answers. First, cases that two domain experts would independently pass or fail the same way; Anthropic's point is that ambiguity in what a task asks shows up as noise in the metric. When two surveyors graded the 50 loft cases separately they split on 7 about headroom over a stair in an unusual layout, because the guidance does not settle it, so the expected answer for those 7 became refer. Second, a reference solution for each case: a known output that passes every grader, proving the case is solvable and the graders are wired correctly. Third, a check for broken cases: when a frontier model scores 0% on a case across many trials (no success in 100 trials is written 0% pass@100), Anthropic reads that as most often a broken task, so read the case before you count it. Fourth, growth: as the agent matures, add more and harder cases, because smaller effects need larger, more difficult sets to show up. Fifth, a held-out split that no prompt change is ever tuned on; the docs measure their own example success criterion on a held-out test set. Golden answers also age. When a guidance document gets a new edition, the right verdict for some cases changes, so record the edition each case was written against.",
      "Anthropic separates two kinds of suite. A capability suite targets what the system does not yet do well; it begins with a low pass rate that the team works upwards. A regression suite checks that the system still handles everything it handled before, and it should sit at nearly 100%; a fall means something broke. Run both, because a change that lifts the capability score can quietly break an old behaviour. A capability case that now passes reliably can graduate into the regression suite. Saturation means the system now passes every solvable task a suite contains. For a regression suite that is the healthy state: Anthropic keeps its saturated single-turn safety tasks mainly as regression checks on known failure modes. Saturation is only a problem in a suite whose job is to show improvement or to tell two versions apart.",
      "A behavioural check is code that inspects what the system did, whatever words it used. Anthropic lists six code-based grading methods: three look at what an agent did (the outcome, meaning the end state such as the record it changed; the tool calls, meaning which tools with which parameters; the transcript, such as turns and tokens used) and the other three are string matching, binary tests (fail-to-pass tests, for example) and static analysis (lint, for example). Five rules keep these checks honest. Grade the result rather than the route: Anthropic notes it is often better to grade what the agent produced, because demanding one exact sequence of tool calls punishes an agent that reaches the goal by another valid route. Test both directions, since a one-sided eval rewards a one-sided system: the agent must act when it should and hold back when it should not. Give partial credit when a task has several parts. Make graders hard to cheat, so the agent cannot pass without doing the work. And when a grader breaks on a case, flag the case and leave it out of the score openly; never score it, or drop it, without saying so. The consultancy's three checks: every cited paragraph is one that retrieval returned; every quote appears in the paragraph it cites; and the agent answers refer exactly when the retrieved paragraphs do not decide the question, and never when they do.",
      "Grading the result does not mean ignoring the route altogether. Some steps matter in their own right because policy requires or forbids them, and an end-state check is blind to them: an agent can call a tool it should never touch, or skip a check it must run first, and still leave a correct record behind. So grade the outcome first, then add a few trajectory assertions, written as code over the tool-call record, for the policy-relevant steps only. Three kinds cover most needs. A forbidden-tool assertion: a tool that has no business in this kind of task never appears (an agent that only advises should never call the tool that files a decision). A precondition assertion: a check that must come before an irreversible action did come first, for example the agent fetched the current edition of the guidance before it cited any paragraph from it. An argument assertion: each call that was made carried valid parameters, such as a paragraph id that exists in that edition or an amount inside the policy limit. Each one asserts a fact about the route, not a script of it, so an agent that reaches the goal another valid way still passes; the trap is to harden them into one required order of every call. The same thinking applies to wording. When the behaviour under test is a refer or an escalation, write several paraphrases of the input that should trigger it, plus near-misses that should not, and assert the state the agent ends in (the refer verdict, the hand-off record), never the sentence it happens to write.",
      "In retrieval-augmented generation, retrieval and the end-to-end answer fail in different ways, and Anthropic's RAG cookbook treats evaluating them separately as critical. For each case the golden set lists the relevant paragraphs; the top k are the first k that retrieval returns. Precision is the share of retrieved paragraphs that are relevant. Recall is the share of relevant paragraphs that were retrieved. MRR@k averages, over cases, 1 divided by the rank of the first relevant paragraph in the top k, with 0 when none appears. Retrieval Pass@k asks only whether any relevant paragraph is in the top k; it is not the agent-trial pass@k later in this lesson. The Contextual Retrieval post reports 1 minus recall@20, the share of relevant material missing from the top 20 chunks. Worked example: retrieval returns 5 paragraphs for a fit-out case; 2 of its 4 relevant paragraphs are among them, the first at rank 3. Precision 0.4, recall 0.5, reciprocal rank 0.33, Pass@5 1. Precision and recall often trade off. A system that always returns at least 3 chunks lowers precision on a case that needs one paragraph (0.33, with recall 1.0), and many RAG systems deliberately favour recall because the model can ignore a spare passage but cannot use one it never saw. The consultancy sets a recall floor for exactly that reason: the agent cannot cite a paragraph retrieval missed.",
      "Groundedness asks whether the retrieved passages support each statement; accuracy asks whether the verdict matches the expected verdict. Report them as two numbers, because they disagree: the agent can reach the right verdict from what the model already knows with no support in the paragraphs it retrieved. A correct quote is not proof either, since a quote can be copied exactly from a paragraph that does not say what the statement claims. The same limit applies to the API's citations feature: the docs guarantee that citations hold valid pointers into the documents you supplied, which shows the cited text exists, not that it supports the claim. So grade each statement in order of cost. Code first: a statement whose paragraph id was not retrieved is unsupported, and so is one whose quote is not in that paragraph. Only the survivors go to the judge, which answers supported, unsupported or unknown, and any stop_reason other than end_turn counts as unknown. Unknown grades go to a person and are left out of the supported share, with their count reported. Because a judge decides part of this metric, measure it against people first (lesson 5.2): two surveyors graded 180 statements blind, the judge's agreement with them was acceptable, and only then did a groundedness floor enter the release criteria.",
      "Release criteria are the conditions a change must meet to ship, written before the run. Anthropic calls this preregistration: decide how you will analyse results before you see them, naming the main metrics, the comparisons, the slices (sets of cases of one kind, such as fit-outs) and the threshold that counts as an improvement or a regression; if the plan changes later, say so and why in the report. The consultancy's criteria, committed a week before the run, cap the drop at the low end of the 95% interval on verdict accuracy at 2 points, require a person to read any slice that falls more than 5 points, set floors of 0.95 supported and 0.90 recall, cap tokens per case at 1.3 times the baseline, require every regression case to pass, and name the grader version. Compare paired: run both versions on the same cases and build the interval on the per-case differences, so a case that is hard for both cancels out and the interval narrows. The standard error measures how much that mean difference could move by chance, and the 95% interval spans 1.96 standard errors each side. Cases that share a source pass or fail together, so cluster the standard error on the source: sum each source's deviations first. Anthropic reports clustered errors on popular evals more than three times the naive ones. On the 150 held-out cases the baseline got 126 right and the candidate 130, a lead of 2.7 points. Paired, the interval ran from about -2.1 to +7.5; the cases come from 25 guidance editions, 6 each, and clustered on the edition it ran from -3.9 to +9.3. The release check returned three problems: the low end sits below -2, the fit-out slice fell 8 points, and regression case R-022 fails. Groundedness (0.968), recall (0.93) and tokens (1.15 times) passed. The team did not ship. It read the turned-wrong fit-out cases and R-022, re-ran those cases three more times on each version because one trial can be unlucky, and ran a power analysis: with a half-width near 6.6 points, a candidate merely equal to the baseline cannot satisfy a 2-point rule.",
      "Anthropic's evaluation reports add four habits. Size the set with a power analysis for the difference you care about; for its own safety evals Anthropic treats roughly 100 items as the minimum for a complex, multi-turn eval and roughly 1,000 for a simple, single-turn one. Repeat each case several times and publish the spread. Break results down by category, and when many slices are compared, correct for multiple comparisons, unless, as here, the slice rule only sends a person to read. Compare scores from the same grader only, and log the model versions, sampling settings, prompts, grader version and run dates. On top of these, every kind of change brings criteria of its own. A prompt change: count unsupported answers and correct answers that turned wrong, and pin the saved prompt version you score. A model change: a model ID keeps the same weights and configuration for its life and an update ships under a new ID, yet infrastructure updates can cause small differences, so a re-scored baseline may move slightly; models before the 4.6 generation carry a date in the ID, and the Claude 4.5 models also have aliases such as claude-haiku-4-5 that move to the newest snapshot, so pin the dated ID. Run every model on the same cases and prompt; keep only those above the floor and pick the lowest cost per completed task; move to a bigger model only after prompt changes and higher effort stop moving the score; follow the migration guide, which for Sonnet 5 to Sonnet 5.5 says to re-run the effort sweep across its five levels, low to max (as of December 2026, check docs.claude.com). An agent change tests the agent harness (loop, tools, context management, guardrails) and the model together; isolate each trial and run several. pass@k counts the cases in which any of the k trials succeeds; pass^k counts those in which every one of the k trials succeeds, and Anthropic says it matters most for customer-facing agents. Surveyors expect the same recommendation for the same plan, so the consultancy gates on pass^3: on 40 cases with 3 trials each, pass@3 was 97.5% and pass^3 80%.",
      "A comparison can only speak about a change when that change is the only thing that differs between the runs. Hold the cases, the grader version, the sampling settings and the harness fixed, and vary one factor per run. Suppose the consultancy's candidate moves to claude-sonnet-5-5, rewrites the prompt and raises the effort level all at once, and verdict accuracy falls 3 points: nobody can say which change cost the points, and the obvious reaction (put the old model back) may discard the part that helped. Scoring each change alone against the baseline on the same split answers the question in three extra runs. When the factors may interact, for example a prompt written for the new model that reads badly on the old one, use a small factorial design: run every combination (old and new model, each with old and new prompt, four runs on the same cases), which shows each factor's effect and whether one factor's effect depends on the other. Settle effort first, which is why the migration advice is to re-run the effort sweep on the new model before the comparison. This is the same logic as the coverage rule below, which varies one property of the input at a time across every value of the others so that a result can be traced to its cause.",
      "Slices need care in two places. When you build the suite, stratify it: name the kinds of input that matter (product area, language, level of risk) and give each enough cases to be measured, deliberately over-representing rare kinds whose failures are costly, and adversarial inputs written to pull the agent off its task, instead of drawing cases in proportion to traffic, where a kind that is 2% of submissions would get a handful. When you write the release criteria, a high-impact slice can carry a hard floor of its own as well as the trigger to read it: the consultancy could require that no fire-safety case turns wrong, whatever the total does. Two limits apply. A small slice has a wide interval, so a floor on it needs enough cases (run the power analysis per slice too) or chance alone will block good changes. And many floors checked at once will trip some by chance, so reading a slice stays the default and hard floors are kept for the few slices where a single wrong answer is unacceptable.",
      "A suite is valid when its scores measure the behaviour you mean. Construct validity asks whether the measure captures the concept (here, a right verdict that the cited paragraphs support); internal validity asks whether scores are driven by that behaviour and not by something else. Read transcripts and grades from many trials before trusting a score, because a low one can come from grading bugs, harness limits or ambiguous tasks. Anthropic calls a suite a living artefact that needs an owner, and three threats wear it down. Contamination: cases, or close copies, sit in training data, so the score measures memory; build from data after the training cutoff or from your own synthetic data. Contamination also arrives as shortcuts (answers discoverable in the environment, or graders satisfied without the task, also called reward hacking), shared state (Claude has gained an edge by reading the git history of earlier trials, so isolate trials), checks left in the checkout (removing them helps, but any run with write access to every path can still get at them), and the open web (Claude Opus 4.6 twice worked out which benchmark it faced and decrypted its answer key, and URL blocklists did not stop it; Anthropic treats eval integrity as an ongoing adversarial problem). You can contaminate your own split by tuning on it: the consultancy's check found H-031 in a tuning log and H-044 pasted into the prompt as an example, and replaced both with recent cases; that check catches exact text, not a reworded copy. Saturation: a suite at 100% still catches regressions but shows no improvement, and near the ceiling a large gain looks small; both models in the comparison now pass all 45 window-replacement cases, so that slice cannot help choose a model. Single-turn tasks saturate fastest, cases that once separated models stop doing so as models improve, and tasks that are too easy or too hard both leave no room to tell versions apart. Make tasks harder in ways that keep what they measure, such as longer or more natural submissions, never trick questions. Coverage gaps: production sends kinds of input the suite lacks, because the full suite only knows the inputs it was built from. Turn production failures into cases, keep the set evolving (fully invented scenarios tend to be too easy), cover the languages, product areas and environments in use, and vary one input property at a time across every value of the others. The consultancy flags any kind of input that is at least 1% of a month's production with fewer than 10 cases: heat-pump installations reached 5% of submissions with none in the suite. Slow drops as inputs change are drift, which lesson 5.3 catches on live traffic. On the exam, a small lead calls for a paired, preregistered comparison; a suite every change passes while complaints rise calls for production's input kinds; right answers citing wrong paragraphs call for groundedness and retrieval apart; a score that moved with the grader calls for re-scoring the baseline; an unmeasured judge loses its gating role. Wrong answers reach for a larger model before the cause, a fresh threshold on a suite unable to reveal the problem, or trick questions."
     ],
     "tables": [
      {
       "cap": "Four tiers of offline evaluation: when each runs and what it must show",
       "h": [
        "Tier",
        "Runs",
        "Size and pass rule",
        "Why this cadence"
       ],
       "r": [
        [
         "Smoke eval",
         "Every pull request",
         "A few cases covering every input kind; a stated threshold",
         "Fast enough to wait for; catches the obvious break"
        ],
        [
         "Full suite",
         "Every prompt or model change, through the Message Batches API",
         "Every case; check request_counts before scoring",
         "Nobody waits, so batch it; grading is paid on every run"
        ],
        [
         "Held-out release split",
         "Only when a change is ready to ship",
         "Release criteria written before the run",
         "Never tuned on, so it still measures generalisation"
        ],
        [
         "Regression set",
         "Every run",
         "One case per past incident; all must pass",
         "Near 100% is the healthy state"
        ],
        [
         "Agent built on Claude Code",
         "On a timetable, and on any CLAUDE.md, skill or hook change",
         "As above",
         "Configuration changes behaviour as much as code does"
        ]
       ]
      },
      {
       "cap": "Evidence in the question, the move that acts on the cause, and the tempting wrong move",
       "h": [
        "Evidence",
        "Do this",
        "Not this"
       ],
       "r": [
        [
         "Candidate leads by a point or two",
         "Paired, clustered interval on the held-out split against preregistered criteria; read turned-wrong cases",
         "Ship on the lead"
        ],
        [
         "Every change passes, complaints rise",
         "Add the input kinds production meets and the suite lacks",
         "A new threshold on the same suite"
        ],
        [
         "Right verdicts citing the wrong paragraph",
         "Groundedness per statement, and retrieval recall, as separate numbers",
         "Raise the accuracy target"
        ],
        [
         "Score moved when the judge or rubric changed",
         "Re-score the baseline with the current grader, then compare",
         "Read the change as quality"
        ],
        [
         "Gate graded by an unmeasured judge",
         "Withhold gating until agreement with people is acceptable",
         "Trust grades that look reasonable"
        ],
        [
         "Hard cases fail, cause unknown",
         "Read transcripts; prompt and effort before model size",
         "Upgrade to a larger model first"
        ],
        [
         "Score fell after a candidate that changed model, prompt and effort together",
         "Score each change alone on the same cases and grader; every combination if they may interact",
         "Roll back whichever change looks most likely"
        ],
        [
         "Correct end state, but the trace shows a forbidden call or a skipped mandatory check",
         "Trajectory assertions on the policy-relevant tool calls, beside the outcome check",
         "Require one exact sequence of tool calls"
        ],
        [
         "A rare, costly kind of input has three cases in the suite",
         "Stratify: enough cases per kind, plus adversarial inputs; a hard floor only where one failure is unacceptable",
         "Sample cases in proportion to traffic"
        ]
       ]
      },
      {
       "cap": "Threats to suite validity over time",
       "h": [
        "Threat",
        "Sign",
        "Response"
       ],
       "r": [
        [
         "Contamination: training data or the web",
         "Scores track memory; agent finds the answer key",
         "Post-cutoff or synthetic cases; treat integrity as adversarial"
        ],
        [
         "Contamination: shortcuts, shared state, checks in the checkout",
         "Graders pass without the task; trials see each other",
         "Remove shortcuts, isolate trials, keep checks out of reach"
        ],
        [
         "Contamination: tuning on the gate",
         "Held-out cases in tuning logs or the prompt",
         "Replace them; keep a split nobody tunes on"
        ],
        [
         "Saturation",
         "Every version near 100%",
         "Keep as regression gate; harder tasks that keep the construct; no trick questions"
        ],
        [
         "Coverage gap",
         "Production finds most regressions; a new input kind has no cases",
         "Production failures become cases; cover languages, areas, environments"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Retrieval scores for one case, and a paired difference clustered on the source document (Python)",
      "text": "import math\n\ndef retrieval_case(returned: list[str], relevant: set[str], k: int) -> dict:\n    \"\"\"Precision@k, recall@k, reciprocal rank and retrieval Pass@k for one case.\"\"\"\n    if not relevant:\n        raise ValueError(\"no relevant paragraphs listed: leave this case out of retrieval scoring\")\n    top = list(dict.fromkeys(returned))[:k]          # drop repeated ids, keep the order\n    ranks = [r for r, pid in enumerate(top, start=1) if pid in relevant]\n    return {\n        \"precision\": len(ranks) / len(top) if top else 0.0,\n        \"recall\": len(ranks) / len(relevant),\n        \"reciprocal_rank\": 1 / ranks[0] if ranks else 0.0,\n        \"pass_at_k\": 1 if ranks else 0,\n    }\n\n# retrieval_case([\"F2\", \"F9\", \"F4\", \"F7\", \"F1\"], {\"F4\", \"F1\", \"F3\", \"F8\"}, k=5)\n# -> precision 0.4, recall 0.5, reciprocal_rank 0.33, pass_at_k 1\n\n\ndef paired_clustered(base: dict[str, int], cand: dict[str, int], source: dict[str, str]) -> dict:\n    \"\"\"Candidate minus baseline, case by case (1 right, 0 wrong), with a 95% interval\n    clustered on the guidance edition each case came from.\"\"\"\n    if base.keys() != cand.keys():\n        raise ValueError(\"both runs must grade the same cases\")\n    diffs = {c: cand[c] - base[c] for c in base}\n    n = len(diffs)\n    mean = sum(diffs.values()) / n\n    per_source: dict[str, float] = {}\n    for case, d in diffs.items():                     # sum deviations inside each source first\n        per_source[source[case]] = per_source.get(source[case], 0.0) + (d - mean)\n    if len(per_source) < 2:\n        raise ValueError(\"clustering needs cases from at least two sources\")\n    se = math.sqrt(sum(s * s for s in per_source.values())) / n\n    return {\"n\": n, \"difference\": mean, \"low\": mean - 1.96 * se, \"high\": mean + 1.96 * se,\n            \"turned_wrong\": sorted(c for c, d in diffs.items() if d < 0)}\n\n\nRELEASE_CRITERIA = {              # committed before the first comparison run\n    \"written\": \"2026-11-30\",\n    \"grader_version\": \"support-judge-r3\",\n    \"max_drop\": 0.02,             # low end of the clustered interval may sit at most 2 points down\n    \"slice_drop_to_read\": 0.05,\n    \"min_supported\": 0.95,\n    \"min_recall\": 0.90,\n    \"max_token_ratio\": 1.30,\n    \"regression_must_pass\": \"all\",\n}"
     },
     "know": [
      "Tiers: smoke eval on each pull request with a threshold; full suite through batch on each prompt or model change (check request_counts); held-out split only at ship time; regression set every run, all cases pass.",
      "A lasting golden set: expert agreement, a reference solution, broken-case checks (0% across many trials usually means a broken task), harder cases over time, a held-out split, and the source version recorded per case.",
      "Regression suites should sit near 100%; capability suites start low. Saturation only matters where the suite must show improvement or separate versions.",
      "Behavioural checks: grade the result not the path, test both directions, give partial credit, resist cheating, and report a broken grader openly.",
      "Grade the outcome first, then add trajectory assertions only for policy-relevant steps: a forbidden tool never called, a required check done before an irreversible action, valid arguments. Assert facts about the route, never one exact order. For refer or escalation, test paraphrases and assert the end state, not the wording.",
      "Retrieval (precision, recall, MRR@k, Pass@k), groundedness (supported share of statements) and accuracy are three numbers. A valid quote or citation is not proof of support.",
      "Preregister the criteria; compare paired on the same cases; cluster the standard error on the source; run a power analysis; compare only scores from the same grader.",
      "Model change: pin the dated ID (aliases of 4.5 models move), same cases and prompt, floor then lowest cost per completed task, effort sweep before a bigger model.",
      "Agent change: harness and model together, isolated trials, several per case; pass^k for customer-facing reliability.",
      "Validity: construct and internal; threats are contamination (including tuning on the gate), saturation and coverage gaps.",
      "Attribution: hold cases, grader and settings fixed and change one factor per run; when factors may interact, run every combination (a small factorial). A bundled change leaves a drop with no owner.",
      "Stratify the suite so rare, high-impact and adversarial kinds have enough cases; keep hard per-slice floors for the few slices where one failure is unacceptable, sized so chance does not trip them."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q5--domain-5-the-answer-nobody-agreed-on"
     ],
     "traps": [
      {
       "move": "Ship the candidate model because it is two points ahead on the release cases",
       "why": "A small lead can be noise. Compare case by case on the held-out split, build an interval clustered on the source, and check the criteria you wrote before the run."
      },
      {
       "move": "Use accuracy against the expected verdicts as the groundedness metric",
       "why": "The right verdict can rest on the model's own knowledge while the retrieved passages say nothing in its favour. Grade every statement against its cited passage, and score retrieval on its own."
      },
      {
       "move": "Add more cases of the same kind when every prompt scores 99 to 100%",
       "why": "The new cases pass as well, so the suite still cannot separate versions. Bring in the input kinds that production sees and the suite misses, and raise difficulty while keeping what each task measures."
      },
      {
       "move": "Add trick questions until a saturated suite gives two prompts different scores",
       "why": "Trick questions change what the suite measures. Keep the saturated suite as the regression gate and compare on harder, realistic cases such as real failures."
      },
      {
       "move": "Tune every prompt revision against the very cases that later decide its release",
       "why": "The gate ends up scoring how closely the prompt fits those cases. Hold back a split that no change is tuned on, check it for cases in tuning logs or the prompt, and score it only at ship time."
      },
      {
       "move": "Compare this month's scores with last quarter's after the judge model or rubric changed",
       "why": "Two graders can grade the same outputs differently, so the shift may be the grader's. Re-score the baseline with the current grader before comparing."
      },
      {
       "move": "Make an agent's regression check demand one exact order of tool calls",
       "why": "Any other valid route then fails. Check the end state the agent produced."
      },
      {
       "move": "Write the release threshold after seeing the run, or pick a bigger model before finding the cause",
       "why": "Criteria written after the results bend to fit them, and a bigger model skips the cheaper levers. Preregister the criteria, read the failures, and try prompt and effort before model size."
      },
      {
       "move": "Ship a new model, a rewritten prompt and a higher effort level as one candidate, then read the score change as the model's",
       "why": "Three changes in one run cannot be told apart, so a drop or a gain has no owner and a rollback may undo the part that helped. Hold cases and grader fixed and score each change alone, or every combination when they may interact."
      },
      {
       "move": "Grade an agent on its final record only, because grading the route is fragile",
       "why": "An outcome check cannot see a forbidden tool call or a skipped mandatory check that still ends in a correct record. Keep the outcome check and add code assertions for the policy-relevant steps, without demanding one order of calls."
      }
     ]
    },
    {
     "title": "5.2 · LLM-as-judge engineering",
     "w": null,
     "short": "A judge's wrong grades look exactly like its right ones, so it earns a decision only after blind human grades show it agrees with people about as well as people agree with each other, measured with a chance-corrected statistic such as Cohen's kappa. Atomic yes-or-no rubrics, controls for position, length, self-preference and setup bias, and a pinned, versioned judge with a fixed calibration set keep it honest. When people themselves disagree, fix the definition before touching the judge.",
     "terms": [
      [
       "LLM judge",
       "a model that grades another model's outputs against a rubric"
      ],
      [
       "human-labelled data",
       "grades people gave a sample of outputs without seeing the judge's grades"
      ],
      [
       "Cohen's kappa",
       "agreement between two raters with the agreement expected by luck removed: 1 is perfect, 0 is no better than chance"
      ],
      [
       "inter-rater reliability",
       "how well two raters (people, or a judge and a person) agree on the same outputs"
      ],
      [
       "calibration",
       "changing the judge until its grades sit close to the people's grades"
      ],
      [
       "atomic, binary criteria",
       "a set of narrow yes-or-no questions in place of one overall score"
      ],
      [
       "position bias",
       "in a pairwise comparison, the judge tends to pick the output it sees first"
      ],
      [
       "bias versus random error",
       "a bias pushes every grade the same way, so more samples do not cancel it; random error does cancel"
      ],
      [
       "judge drift",
       "grades change, stricter or more lenient, because the judge's model or rubric changed, not the outputs"
      ]
     ],
     "scope": "Decide whether an LLM-as-judge evaluator is good enough by testing it against human-labelled grades: how it is calibrated, how its rubric is written, its biases including position effects, how well raters agree, and how it drifts when its model changes.",
     "lesson": [
      "An LLM judge grades another model's output because no team can read every output itself. The Developer Foundations course shows how to build one: rubric, XML tags, a schema and an unknown grade. The Professional question is different: is this judge right often enough to be allowed to decide anything? You answer it with data. People grade a sample of outputs without seeing the judge's grades; those are your human-labelled data. You compare them with the judge's grades and look at five things: calibration, the rubric, biases such as position, agreement between raters, and drift when the judge's model changes. Picture an HR software company. An employee asks a question about leave, expenses or notice periods, and a Claude feature drafts an answer from that employer's staff handbook; an HR adviser edits the draft and sends it. Drafts come from Claude Sonnet 5.5. A judge on Claude Opus 5.5 does two jobs. As the release gate, it compares a new prompt's draft with the production prompt's draft for each of 300 saved questions, and the new prompt ships only if its drafts win. As the nightly check, it grades 3% of live drafts against three yes-or-no questions.",
      "Measure the judge before it decides anything, because Anthropic warns that graders can fail without anyone noticing: a wrong grade looks like a right one. The method is four steps. Choose a sample of the outputs the judge will grade. Have people grade it blind, without the judge's grades in view. Have the judge grade the same sample. Compare the two. At the HR company the gate had passed every new prompt for two months while advisers said the drafts were no better. Two senior advisers each graded 160 pairs alone, choosing the better draft or a tie. The judge agreed with each of them on about 90 pairs, 56%. That is barely better than a coin, so the judge comes out of the release decision: people decide releases while the team repairs the judge.",
      "A high share of agreement can be luck. If 95% of drafts are fine and two graders each pass about 95% without reading carefully, they agree on 0.95 x 0.95 + 0.05 x 0.05 = 90.5% of drafts by chance alone. Anthropic advises reporting agreement corrected for chance and names Cohen's kappa as one such statistic: kappa = (observed agreement - chance agreement) / (1 - chance agreement). A kappa of 1 means agreement on every output; 0 means no better than luck. With 93% observed agreement in that setting, kappa = (0.93 - 0.905) / 0.095, about 0.26: a figure that sounds excellent describes a weak grader. Kappa is undefined when both raters give the same single grade to every output, for example on a night when everything passes, because chance agreement is then 1. Also count which way the disagreements run: a judge may match people on the bulk of outputs yet wave through most of the handful that people failed, which is the part that matters.",
      "Inter-rater reliability tells you how far the people's own grades can be trusted. A rater is anyone who grades, person or judge. Anthropic advises two comparisons: the judge against the people, and that result against how well the people agree with each other. So have two people grade the same sample and compute three kappas: person with person, judge with person 1, judge with person 2. Read them together. When the people agree with each other and the judge agrees with them too, it is fit for the job. If the people agree but the judge does not, Anthropic treats that as a sign the rubric needs work. If the people do not agree with each other, there is no right grade for the judge to hit, and Anthropic says you need to reconsider what you are measuring. The people's mutual kappa is the benchmark: a judge whose kappa with each person is close to it grades about as consistently as another person would. A judge kappa above the people's mutual kappa does not prove the judge is right more often, because the people's grades are the only measure of right the team has. At the HR company, the advisers also graded 150 live drafts on the nightly question about whether the draft gives the employee a definite answer. Their kappa with each other was 0.31: one counted \"please check with your line manager\" as an answer, the other did not. The team defined in writing what an answer is, the advisers graded a fresh sample, their kappa rose to 0.84, and only then did the team calibrate the judge on that question. Keep the written definition in the versioned rubric, and settle the outputs the two people still split on by adjudication: a third, senior grader decides them, and the settled borderline outputs go into the rubric as worked examples for people and judge alike.",
      "To calibrate is to change the judge until its grades sit close to the people's; Anthropic advises close calibration with human experts. The basic loop from Foundations still applies: read every output where judge and person disagree, make the rubric clearer, then test the change on human-graded outputs you have not read. At this level add three things: blind grading by the people, the three kappas, and a bar for decisions, meaning no decision rests on the judge until its kappa with the people comes near the people's kappa with each other. After launch, keep checking. Send uncertain grades to a person: an unknown from the judge goes to a person, and Anthropic suggests human review wherever the grader marks a score as very uncertain; one way to find those is to grade the same output more than once and route any output whose grades differ. One caution about that signal: a confidence figure the judge states about its own grade is one more output of the same model, not a measurement, and nobody has checked it against people. Use low confidence only to send more outputs to a person; never let a high stated confidence skip review or stand in for the measured agreement, which stays the bar for gating. Build alerting so a failing grader is noticed. Read a few grades yourself; once the system is reliable, occasional human review is enough. Report every output the judge could not grade: mark it, leave it out of the score, and log a warning, for example when a response cannot be parsed. When a score surprises you, suspect the judge and the setup first, and only then the outputs.",
      "Anthropic writes that vague rubrics produce inconsistent judgements; the gate's first rubric said only \"choose the better answer\". Seven rules fix that. Ask atomic, binary questions, one at a time: narrow yes-or-no questions leave less to opinion and reveal the question a draft failed. Send each question to the judge in a separate call, as Anthropic suggests, rather than one judge grading every part. Settle borderline cases in the rubric so the judge does not decide them: the nightly check counts \"you may be able to carry over some leave\" as a promise. State what should leave the grade untouched: Anthropic's illustration is a harmful output surrounded by warnings, which a judge may over-credit; in the HR rubric, length, a warm tone and an apology change nothing. Offer an exit: Anthropic suggests telling the judge to return Unknown when it lacks the information, since otherwise it has to guess. Force the judge to the evidence: \"check that the draft covers leave\" lets it skim, while \"find each entitlement the draft states and check the handbook gives it\" forces it to open the handbook; Anthropic's cookbook says a grader that is not made to produce evidence approves whatever it is shown. Write for a competent colleague new to the area: no jargon, enough detail. The nightly check's three questions, each in its own call: does every figure the draft gives (days, amounts, weeks of notice) match the handbook; does the draft answer the question the employee asked; does the draft avoid every promise the handbook does not support, counting hedged offers. The call uses a JSON schema whose grade can be only yes, no or unknown; any stop_reason other than end_turn, or a response with no text, becomes unknown; the grade is lower-cased, because the docs advise comparing enum values without regard to capital letters; and every grade carries the judge's model ID and the rubric version.",
      "A bias always pushes grades in one direction; random error nudges individual grades either way and cancels out in a larger sample, so more grades never fix a bias. Anthropic names four in model graders. Position: in a pairwise comparison, judges tend to pick the output they see first, so randomise the order or run each comparison twice with the outputs swapped; running both orders also shows you every pair where the two grades differ. Length: judges tend to favour longer responses, so check whether scores rise with length. Their own outputs: a model can recognise and favour its own writing, so where you can, pick a judge model other than the writer. The test setup: show the judge nothing beyond what it is grading, never clues about how the test was built, such as which draft is the new prompt's. At the HR company, counting only grades that chose a draft, the judge picked the first-shown draft in 78% of grades and the advisers in 51%. Because the gate put the new prompt's draft first every time, new prompts kept winning. The team now runs each comparison in both orders and counts a win only when both orders agree; a disagreement between the orders counts as a tie, and an unknown in either order stays unknown. A random order would also stop the bias always favouring the new prompt, but both orders let the team see the inconsistent pairs. Measure first-shown rate for the judge and for the people the same way: a judge without position bias picks the first output about as often as people do.",
      "Swapping the order does not make the judge less biased; it stops the bias choosing the winner. So measure against people again. The judge's kappa with each adviser rose from about 0.14 to about 0.49, against 0.76 between the advisers. Next the team revised the pairwise rubric using three of the rules: length, warmth and apologies earn nothing; a tie, or unknown when the handbook cannot settle it, is allowed; and the judge must check each entitlement in each draft against the handbook. On a fresh sample of 160 pairs the advisers' mutual kappa was again 0.76 and the judge's kappa with each adviser was 0.71, close enough that the gate went back on. For length, compute the correlation (from -1 to 1) between the judge's score for each draft, here the share of the three nightly questions answered yes, and the draft's length. Longer drafts can genuinely be better, so a high correlation alone proves nothing: compare it with the same correlation computed from the people's scores. A judge correlation well above the people's means the judge gives credit for length. No source sets a minimum kappa; the bar is the people's own agreement.",
      "Anthropic warns that a grader's grades can shift in subtle ways, stricter or more lenient, when its underlying model changes, so a trend in nightly scores may come from the judge rather than the application. The docs state these facts (as of December 2026, check docs.claude.com). A model ID is fixed: from the 4.6 generation on, an ID carries no date and maps to one snapshot, and Anthropic does not change the weights or configuration behind an existing ID; an update ships under a new ID. Older IDs carry a snapshot date, such as claude-haiku-4-5-20251001, and on the Claude API the 4.5 models also have aliases such as claude-haiku-4-5 that point to the newest dated snapshot of that minor version, so they can move; the fixed-version promise covers IDs, not aliases. Infrastructure changes can still cause minor differences on the same ID. And models retire, after which requests to them fail, so every judge will one day move. Plan for it: pin the judge's model ID; store the judge's model ID and rubric version with every single grade, since Anthropic asks for the grader version and model versions of each run; keep a fixed calibration set of human-graded outputs; before a new judge grades anything that counts, run it on that set and switch only if its kappa with the people is at least as good as the old judge's; when you switch, re-grade a recent sample with both judges and never splice old-judge and new-judge scores into one trend; and test conclusions with a second judge, a different model or a differently worded rubric. If a conclusion flips when the judge changes, it came from the judge.",
      "On the exam, expect a judge already trusted with decisions, signs that it is misbehaving, and a question about what to do first. The pattern from the exam guide's sample for this domain is a pairwise gate that passes every new prompt, a judge that agrees with people on little more than half the pairs and prefers the first response far more than people do. The best option does three things: it neutralises the bias (random order, or both orders), it measures the judge against the human labels again, and it keeps the judge out of the release decision until agreement is acceptable. Wrong answers ask for more grades from the same judge, move the pass threshold on a judge nobody has calibrated, swap to a larger judge model that may carry the same bias, or change the grading format when the evidence points to bias or poor agreement. Other traps: reading 90% raw agreement as proof, rewriting the rubric again and again while the people themselves disagree, reading a nightly fall as worse quality on the day the judge changed model, and requesting a single 1-to-10 score in one call."
     ],
     "tables": [
      {
       "cap": "Reading the three kappas together",
       "h": [
        "People with each other",
        "Judge with each person",
        "Reading",
        "Next move"
       ],
       "r": [
        [
         "High",
         "Close to the people's",
         "Judge grades about as consistently as another person",
         "It may decide; keep a fixed calibration set and spot checks"
        ],
        [
         "High",
         "Well below",
         "The rubric needs work, or a bias is present",
         "Read disagreements, check position and length, clarify the rubric, re-measure on fresh outputs"
        ],
        [
         "Low",
         "Anything",
         "No right grade exists for the judge to match",
         "Define the criterion, have people grade a fresh sample, calibrate only after they agree"
        ],
        [
         "High",
         "Above the people's",
         "Not proof the judge is more often right",
         "Treat as about as consistent; people's grades remain the measure of right"
        ]
       ]
      },
      {
       "cap": "Biases in model graders: the sign, the control, and the follow-up",
       "h": [
        "Bias",
        "Sign in the data",
        "Control",
        "Then"
       ],
       "r": [
        [
         "Position",
         "Judge picks the first-shown output far more often than people do",
         "Both orders, win only when they agree (or random order)",
         "Re-measure kappa against people"
        ],
        [
         "Length",
         "Judge's score-length correlation well above the people's",
         "Rubric says length earns nothing; judge checks each fact against the source",
         "Re-compute both correlations"
        ],
        [
         "Own outputs",
         "Judge favours outputs written by its own model",
         "A judge model that did not write the outputs",
         "Check it on the calibration set"
        ],
        [
         "Test setup",
         "Judge can tell which output is the new version",
         "Give it only the material it grades",
         "Re-run blind"
        ]
       ]
      },
      {
       "cap": "Changing the judge's model without breaking the trend",
       "h": [
        "Step",
        "Why"
       ],
       "r": [
        [
         "Pin the model ID (not a 4.5-era alias)",
         "An alias can move underneath you"
        ],
        [
         "Store model ID and rubric version with every grade",
         "Separates a change in outputs from a change in the judge"
        ],
        [
         "Run the new judge on the fixed calibration set",
         "Switch only if its kappa with people is at least the old judge's"
        ],
        [
         "Re-grade a recent sample with both judges",
         "Never join old-judge and new-judge scores in one trend"
        ],
        [
         "Re-check conclusions with a second judge or reworded rubric",
         "A conclusion that flips came from the judge"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Cohen's kappa, the three-kappa report, and a pairwise comparison run in both orders (Python)",
      "text": "JUDGE_MODEL = \"claude-opus-5-5\"        # pinned model ID (as of December 2026, check docs.claude.com)\nRUBRIC_VERSION = \"handbook-pairwise-r5\"\n\n\ndef kappa(a: list[str], b: list[str]) -> float:\n    \"\"\"Cohen's kappa: observed agreement less the agreement two raters reach by chance.\"\"\"\n    if len(a) != len(b) or not a:\n        raise ValueError(\"both raters must grade the same, non-empty set of outputs\")\n    n = len(a)\n    observed = sum(x == y for x, y in zip(a, b)) / n\n    chance = sum((a.count(g) / n) * (b.count(g) / n) for g in set(a) | set(b))\n    if chance == 1:\n        raise ValueError(\"undefined: both raters gave every output the same single grade\")\n    return (observed - chance) / (1 - chance)\n\n\ndef three_kappas(judge: list[str], adviser_1: list[str], adviser_2: list[str]) -> dict:\n    return {\n        \"advisers_with_each_other\": round(kappa(adviser_1, adviser_2), 2),   # the benchmark\n        \"judge_with_adviser_1\": round(kappa(judge, adviser_1), 2),\n        \"judge_with_adviser_2\": round(kappa(judge, adviser_2), 2),\n    }\n\n\ndef both_orders(compare, question: str, handbook: str, new: str, current: str) -> dict:\n    \"\"\"compare(...) returns 'first', 'second', 'tie' or 'unknown'. Each draft is shown first once.\"\"\"\n    g1 = compare(question, handbook, new, current).lower()\n    g2 = compare(question, handbook, current, new).lower()\n    w1 = {\"first\": \"new\", \"second\": \"current\"}.get(g1, g1)\n    w2 = {\"first\": \"current\", \"second\": \"new\"}.get(g2, g2)\n    if \"unknown\" in (w1, w2):\n        result = \"unknown\"\n    elif w1 == w2:\n        result = w1\n    else:\n        result = \"tie\"                     # the pick moved with the order: no signal\n    return {\"result\": result, \"grades\": [g1, g2],\n            \"judge_model\": JUDGE_MODEL, \"rubric_version\": RUBRIC_VERSION}\n\n\ndef first_shown_rate(pairs: list[dict]) -> float:\n    \"\"\"Share of single grades that chose the first-shown draft; ties and unknowns left out.\n    Compute it the same way for the people's grades and compare.\"\"\"\n    picks = [g for p in pairs for g in p[\"grades\"] if g in (\"first\", \"second\")]\n    if not picks:\n        raise ValueError(\"no grade chose a draft\")\n    return picks.count(\"first\") / len(picks)"
     },
     "know": [
      "Measure before trusting: blind human grades on a sample, the judge on the same sample, then compare. Until then the judge decides nothing.",
      "Report chance-corrected agreement (Cohen's kappa). 93% raw agreement can be a kappa near 0.26 when almost everything passes.",
      "Compute three kappas: people with each other (the benchmark), judge with each person. Low people agreement means define the criterion first.",
      "Calibration adds blind grading, kappas and a decision bar (judge kappa close to the people's) to the read-disagreements-and-clarify loop.",
      "After launch: unknowns and inconsistent repeat grades go to a person; alerts on the grader; occasional reading; ungradeable outputs flagged and left out openly.",
      "A judge's stated confidence is uncalibrated: low confidence can route outputs to people, high confidence never replaces measured agreement. Adjudicate leftover human splits with a third grader and keep the settled examples in the versioned rubric.",
      "Rubrics: atomic yes-or-no questions, one judge call each, borderlines settled, what must not change the grade, an unknown way out, evidence demanded.",
      "A bias does not shrink with more samples. Position: both orders, win only when they agree, then re-measure. Length: compare the judge's length correlation with the people's.",
      "Drift: pin the ID, store model ID and rubric version with every grade, test a new judge on a fixed calibration set, re-grade with both before comparing.",
      "Exam pattern: control the bias, re-measure against human labels, withhold gating authority until agreement is acceptable."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q5--domain-5-the-answer-nobody-agreed-on"
     ],
     "traps": [
      {
       "move": "Let the judge gate releases because its grades look reasonable",
       "why": "Wrong grades look the same as right ones. Have people grade a sample blind and measure chance-corrected agreement before the judge decides anything."
      },
      {
       "move": "Report 90% agreement between judge and people as proof the judge is good",
       "why": "When most outputs pass, two raters agree often by luck. Use Cohen's kappa and compare it with the people's agreement with each other."
      },
      {
       "move": "Move to a larger judge model when the pairwise judge prefers the first response",
       "why": "A larger model can carry the same position bias. Run both orders, count a win only when they agree, then re-measure against people."
      },
      {
       "move": "Keep rewriting the judge's rubric while two people disagree on the same outputs",
       "why": "The judge has no correct grade to aim at. Define the criterion, have the people grade a fresh sample, and calibrate after they agree."
      },
      {
       "move": "Read a fall in nightly scores as worse quality on the day the judge changed model",
       "why": "A new judge can be stricter or more lenient on unchanged outputs. Run both judges on the human-labelled set and compare each with the people first."
      },
      {
       "move": "Have one judge call return a single overall score out of 10",
       "why": "It leaves the weighing to the judge and hides which part failed. Ask atomic yes-or-no questions, each in its own call, with unknown allowed."
      },
      {
       "move": "Ask the same judge for more grades, or move its pass threshold, when it disagrees with people",
       "why": "A bias repeats on every new grade, and a threshold on an uncalibrated judge sets a number on noise. Control the bias and re-measure first."
      },
      {
       "move": "Take a judge kappa above the people's own kappa as proof the judge is more accurate",
       "why": "The people's grades are the only measure of right available. Read it as grading about as consistently as a person, no more."
      },
      {
       "move": "Accept every grade the judge marks as high confidence and check only the low-confidence ones",
       "why": "The stated confidence is the judge's own output, never measured against people, and a biased judge can be confidently wrong in the same direction every time. Use unknowns, low confidence and repeat-grade disagreement to route outputs to people; only measured agreement decides what the judge may gate."
      }
     ]
    },
    {
     "title": "5.3 · Online quality measurement",
     "w": null,
     "short": "Live traffic shows what users really get, but it has no expected answers, so every live metric needs a grader that works without one: code against the input, a calibrated judge, a person, or a user signal. Sample by slice, weight slices by traffic share, cluster the error on the account and alert per slice. Run A/B tests randomised by account, sized in advance and compared as two samples, and route every failure back into the suite and the judge.",
     "terms": [
      [
       "online evaluation",
       "grading the live system's outputs on real requests after launch, as opposed to saved cases before a release"
      ],
      [
       "live-traffic sampling",
       "grading a small, repeatable share of real requests, usually nightly, with each slice at its own rate"
      ],
      [
       "slice",
       "a part of the traffic that shares one property, such as one advert type, one account or one prompt version"
      ],
      [
       "drift",
       "a slow fall in quality as real inputs change while the offline suite stays green"
      ],
      [
       "explicit and implicit feedback",
       "what users tell you (thumbs-down, bug reports), and what they do next (send unedited, edit, reject)"
      ],
      [
       "unit of randomisation",
       "the thing assigned to an arm of an A/B test; here, the customer account"
      ],
      [
       "design effect",
       "how many times the variance grows because one account's outputs pass or fail together: 1 + (m - 1) x the correlation"
      ],
      [
       "guardrail metric",
       "a number that must not get worse while the primary metric is tested"
      ],
      [
       "power analysis",
       "working out how many observations each arm needs to detect the smallest difference worth finding"
      ]
     ],
     "scope": "Analyse quality on live production traffic with online evaluation: sampling live traffic, A/B tests, feedback loops, and choosing metrics to suit the task type (extraction, generation, agentic, retrieval-grounded).",
     "lesson": [
      "Lesson 5.1's suite runs saved cases ahead of a release. Once the feature is live, users send inputs no saved case anticipated. Online evaluation grades the outputs of the live system on real requests; offline evaluation runs saved cases. Anthropic's article on agent evals says automated evals give a full picture only alongside five other methods: monitoring production, user feedback, A/B tests, reading transcripts by hand, and systematic human evaluation. Picture a recruitment platform. Agencies and employers write a short brief for a vacancy: the role, the location, who it suits and how to apply. Claude Haiku 5.5 drafts a job advert from the brief and the client's pay-and-benefits record: a title and a body. The client posts the draft unchanged, edits it first, or rejects it, and for posted adverts the platform counts views and applications. Each draft is one of three advert types: permanent, contract or graduate scheme. Graduate adverts are about 10% of drafts. A judge on Claude Opus 5.5, already measured against people as lesson 5.2 shows, grades the sample.",
      "Two facts shape every live metric. First, the offline suite contains only the inputs it was built from. Claude Academy's example is a new client whose reports arrive in a format no case covers: CI stays green while the answers get worse, and the Academy calls that slow fall drift. Second, live traffic has no expected answers. Anthropic's article says production monitoring gives ground truth about how agents actually behave but lacks ground truth for grading: nobody has written the right answer for each live request. When bugs in Anthropic's serving systems degraded answers, its evaluations missed what users were reporting, and Anthropic committed to running quality evaluations continuously on its true production systems. The same article names the cost: monitoring is reactive, so problems reach users before you hear of them. So each live metric depends on a grader that can work with no expected answer. Use code that needs none (every pay figure in the advert also appears in the brief or the pay record); a judge that compares the output with the input, a source or a rubric; a person who grades sampled outputs, best spent checking the judge and settling what it cannot decide; and signals from users or downstream systems, such as edits and rejections. Metrics that compare with an expected answer stay in the offline suite: exact match, ROUGE-L (the longest run of words shared in order with a reference summary), and accuracy against a ground-truth answer.",
      "Claude Academy's routine is to grade a small sample of real requests every night: take 1 to 5% of live traffic; grade it with an LLM judge that sees only the input, Claude's answer and the rubric, and read a few answers yourself now and then, because the judge needs a human check too; alert only on a real drop; and turn every answer the judge marks wrong into a candidate case. The Academy presents both the 1 to 5% and the alert rule as starting values you tune. Plan the sample by slice. Tag every draft with account, advert type, prompt version and model, and every grade with the judge's model and rubric version; Anthropic's safety-evals article asks for grader and model versions to be recorded. An Anthropic postmortem describes three separate changes that each hit a different part of traffic on a different schedule, which together looked like broad, inconsistent degradation; tags let you split a score by slice and by version and see the real pattern. Give each slice its own rate: at 2%, 6,000 graduate drafts a night would yield only about 120 graded, so the platform samples graduate adverts at 8% and the other two at 2%. Sample with a hash of the request id so a re-run picks the same drafts, and raise an error for a slice with no rate, so a new advert type cannot drop out of the sample unnoticed. Check what you may read first: Anthropic monitors its research agents' decision patterns without reading individual conversations, and its own controls limit when engineers can see user interactions. Sample only content that your data terms allow you to store and read (lesson 3.1 deals with capture under zero data retention).",
      "Grade the sample without expected answers, using code for every field it can check exactly and the judge only for what remains, as the Academy advises. The platform's code check lists every salary, day rate and percentage in the advert that appears in neither the brief nor the pay record; any hit fails the draft and the judge is not called. The judge then answers three yes-or-no questions, each in its own call. Does the advert advertise the role, location, contract type and way to apply that the brief gives, adding no offer the brief lacks? Is every statement about pay, hours, benefits, location or start date also in the brief or the pay record (general praise of the employer is not such a statement)? Does the title describe the job the body advertises? Each sampled draft gets one status: pass, fail, unknown (a person grades it) or no_draft. The judge call returns unknown for any stop_reason other than end_turn or a response with no text, and lower-cases its grade, since structured outputs do not promise how an enum value is capitalised. Count no_draft separately by stop_reason: the structured outputs docs note that a refusal or a cut-off at max_tokens can produce output that does not match the schema, and neither says anything about how well Claude writes adverts.",
      "One night the sample held 1,560 graded drafts: permanent 720 of 36,000 (2%) passing 92%, contract 360 of 18,000 (2%) passing 88%, graduate 480 of 6,000 (8%) passing 72%. Graduate adverts are 10% of traffic but 31% of graded drafts, so a plain average of all grades, 84.9%, over-weights them. Weighted by each slice's share of traffic, the overall pass rate is 0.6 x 92 + 0.3 x 88 + 0.1 x 72 = 88.8%. A standard error estimates how far that score would move with another sample of the same kind. A naive one treats every draft as independent, but drafts from one account share a brief style and a pay record and tend to pass or fail together, and Anthropic's statistics article warns that a naive error comes out too small when items arrive in related groups. So the platform clusters the standard error on the account, summing deviations within each account first; the 95% interval on 88.8% ran from 86.0% to 91.6%. The trailing baseline is the mean of recent nights, and the Academy's starting rule is to alert when a night falls more than two standard deviations below it. Overall, the last seven nights averaged 90.0% with the line at 86.8%, so 88.8% raised nothing. The graduate slice had averaged 86% with its line at 80%; at 72% it alerted. A drop in a small slice can hide inside the normal range of the overall score, which is why the platform reports and alerts per slice. Before hunting for a change in the drafts, check the judge model and rubric version tags, because a judge change can move scores too (lesson 5.2). Here they were unchanged. The failing graduate drafts mostly stated a salary that neither input gave. The tags traced them to twelve university careers-service accounts that joined that month, whose briefs said only \"competitive salary\". Nobody had changed the prompt; the inputs were new.",
      "User feedback comes in two kinds. Explicit feedback is what users tell you, Anthropic's examples being thumbs-down and bug reports. Implicit feedback is what they do next; the docs count measures such as task completion rates as user feedback, and a client who posts unchanged, edits or rejects is giving it. Explicit feedback surfaces problems you did not anticipate, with real examples, but Anthropic lists its limits: it is sparse and self-selected, it skews towards severe problems, users rarely say why, and relying on it means users are harmed before you learn. So keep feedback as a second signal beside the graded random sample. Anthropic advises triaging feedback constantly and reading a sample of transcripts every week; the platform reads a sample of drafts with their briefs weekly. In one incident Anthropic's early reports were hard to tell from ordinary variation in feedback and could not be tied to particular recent changes, so record the prompt version and model with every feedback event. The loop has four steps. Failures become cases: a sampled failure or a rejected draft becomes a candidate for the offline suite, keeping the suite close to real usage. Disagreements feed the judge: a sampled draft that a person grades differently from the judge joins the judge's calibration set; if code failed a draft the person passed, review the code check instead. Signals are split by version and slice, so a rise can be tied to one change. And the fix is measured on the next samples. Rejected drafts are self-selected, so they feed case candidates but never the nightly pass rate, which comes only from the random sample. The team added graduate failures to the suite and wrote prompt advert-v6, adding two lines to advert-v5: state pay only as the brief or pay record gives it, and when neither gives pay, say it will be discussed at interview. It passed offline, so the team tested it live.",
      "Anthropic describes A/B testing as comparing variants on real user traffic. It measures real outcomes such as retention and task completion and controls for confounds, second causes that change at the same time, such as a seasonal hiring rush. A difference is significant when it would be unlikely if the two versions were really equal; the usual sizing allows a 5% chance of declaring a difference that is not there and an 80% chance (power) of finding a real one of the planned size. It is slow, often days or weeks to reach significance, needs enough traffic, tests only changes you deploy, and says little about why a metric moved unless you also read transcripts. It suits significant changes once traffic is sufficient; a small change on low traffic belongs in the offline suite. Preregister: Anthropic's safety-evals article recommends writing the hypothesis and analysis plan, including the data slices you will report, before collecting data, and explaining any deviation in the report. The platform's plan. Hypothesis: advert-v6 lifts the sampled pass rate. Unit of randomisation: the client account, so all of one client's drafts come from one arm. Primary metric: the pass rate from the nightly grader, with the same judge model, rubric version and 4% sample rate in both arms, because scores from different graders are not comparable. Slice to report: graduate adverts, which v6 was written for. Guardrail metrics: the reject rate and applications per posted advert must not get worse. Smallest difference worth detecting: 89% to 91%, 2 percentage points. Sample size per arm: from a power analysis, power being the chance a test detects a difference that is real; with too few observations small differences go undetected. Stopping rule: stop when each arm reaches that size, because stopping on the first day the difference looks significant raises the chance of finding a difference that is not there above that 5%.",
      "Randomise by account, not by request. Per-request assignment puts one client in both arms, so that client sees both versions and their correlated drafts land on both sides. Anthropic's statistics article recommends clustering standard errors on the unit of randomisation when items come in groups, and reports clustered errors on popular evals more than three times the naive ones. Each account sits in only one arm, so drafts in A have no partners in B: compare them with a two-sample test, such as the two-sample t-test the article names, never the paired comparison of lesson 5.1, which needs both versions answering the same cases. Sizing treating every graded draft as independent gives about 3,843 graded drafts per arm, roughly 96,000 drafts per arm at a 4% sample. Each arm reached about 3,900 graded drafts from 100 accounts and the test stopped as planned. Arm A passed 89.0% and arm B 91.4%. The naive interval on the 2.4-point difference ran from 1.1 to 3.7 points and suggests B is better; the clustered interval ran from -0.6 to 5.4, which includes zero, so the test has not shown an overall gain. The preregistered graduate slice, about 400 graded drafts from 35 accounts per arm, went from 74% to 87%, with a clustered interval of 5.1 to 20.9 points: v6 did fix graduate adverts. The guardrails held: reject rate 18% on v5 and 14% on v6, applications per advert unchanged, each checked with an interval clustered on the account. To learn why the arms differ, the team read drafts from both.",
      "Why did the first test fall short? The design effect is 1 + (m - 1) x the intra-account correlation, where m is graded drafts per account. Measured in arm A it was 4.9 at 39 graded drafts per account, so the clustered standard error was about 2.2 times the naive one. Because the design effect grows as each account adds drafts, more drafts from the same 100 accounts would barely narrow the clustered interval: only more accounts would. Converting the measured effect to a correlation (about 0.10) and re-sizing gives about 18,800 graded drafts per arm at 39 per account, around 480 accounts per arm, and even with unlimited drafts per account about 395 accounts per arm. A measured design effect holds only at the drafts per account where it was measured, which is why the team converts it to a correlation before re-sizing. The plan for the second test, written before it began, names about 480 accounts per arm. Choose metrics by task type, with one primary metric, a few guardrails and a user signal, none needing an expected answer; the docs note that most use cases need several success criteria. Extraction: check each field in code against the source (the value appears, a date parses and is in range), hand free-text fields to a judge, count how often people later correct each field, and report fields separately, since one wrong date can ruin a record whose other fields are right. Structured outputs guarantee schema-compliant responses through constrained decoding in most cases, with three named exceptions: a refusal, a max_tokens cut-off and an enum value in different capitals (as of December 2026, check docs.claude.com). So a schema-valid rate shows schema breaks, not wrong values; track refusals and cut-offs by stop_reason and compare enums case-insensitively. Before an extracted value reaches a downstream system, validate it in application code (the date parses and falls in range, the reference exists, the amount is within limits): the schema guarantees a shape, and only your own checks stop a well-formed wrong value from acting. Generation: a calibrated judge on reference-free yes-or-no criteria, plus implicit signals such as the share sent unedited, edit size and reject rate. Agentic: Anthropic's research-system article says to judge whether the agent ended in the correct final state; verify that in code wherever the changed records are readable, grade sampled transcripts with a judge, and track hand-off rate, turns, tool calls and cost per completed task. Each live request is attempted once, so live traffic alone cannot yield pass^k. Retrieval-grounded: on the sample, a judge confirms that the retrieved or cited text backs each claim; the Citations feature promises valid pointers into the supplied documents, so a count of validly cited answers says nothing about support; track not-found answers and empty searches; recall needs labels, so it stays offline.",
      "No single layer catches everything, so run them together: the offline suite with its incident regressions blocks known failures before release, adversarial cases probe what an attacker would try, the live sample catches drift, and feedback and weekly transcript reading surface what nobody predicted. On the exam, expect a live feature with evidence such as nightly scores, an A/B result, feedback rates or sampled outputs, and four actions; the right one acts on the cause. The guide's sample for this domain starts from live evidence too: every candidate prompt passes the judge that decides releases, yet users report no improvement, and the answer measures the judge against the human labels again and keeps it out of release decisions until its agreement is good enough. Apply the same instinct to live scores: check the grader, the sample and the weighting before trusting the number. Wrong answers to recognise: a metric that needs expected answers run on live traffic; a paired test across two A/B arms; a count of valid citations as the measure of support; calling quality fine because the offline suite passes; picking an A/B winner on thumbs-down rate alone; per-request randomisation with an interval that treats requests as independent; stopping a test on the first significant-looking day; the schema-valid rate as extraction quality; and one overall nightly score when a change touches one kind of input."
     ],
     "tables": [
      {
       "cap": "Live metrics by task type: none of them needs an expected answer",
       "h": [
        "Task type",
        "Primary live metric",
        "Guardrails and user signal",
        "Not a quality measure"
       ],
       "r": [
        [
         "Extraction",
         "Each field checked in code against the source; free-text fields to a judge; reported per field",
         "People's corrections per field; refusals and cut-offs by stop_reason",
         "Schema-valid rate"
        ],
        [
         "Generation",
         "Calibrated judge on reference-free yes-or-no criteria",
         "Share sent unedited, edit size, reject rate",
         "Exact match or ROUGE-L on live traffic"
        ],
        [
         "Agentic",
         "Correct final state checked in code; judge on sampled transcripts",
         "Hand-off rate, turns, tool calls and cost per completed task",
         "pass^k from live traffic alone"
        ],
        [
         "Retrieval-grounded",
         "Judge checks the retrieved or cited text supports each claim",
         "Not-found and empty-search rates",
         "Count of answers with valid citations; recall (needs labels, stays offline)"
        ]
       ]
      },
      {
       "cap": "Live evidence and the move that acts on the cause",
       "h": [
        "Evidence",
        "Move",
        "Tempting wrong move"
       ],
       "r": [
        [
         "Offline suite passes, clients reject more",
         "Grade a nightly live sample and read the failures",
         "Declare quality fine"
        ],
        [
         "Overall score normal, one rare slice falling",
         "Per-slice rates and per-slice alerts; read that slice's failures",
         "Watch the overall score only"
        ],
        [
         "Oversampled slice in the nightly average",
         "Weight each slice by its share of traffic",
         "Plain average of all grades"
        ],
        [
         "Score fell, prompt unchanged",
         "Check judge model and rubric tags, then the input tags (accounts, types)",
         "Roll back the prompt"
        ],
        [
         "A/B naive interval excludes zero",
         "Clustered interval on the account; two-sample comparison",
         "Paired test, or per-request intervals"
        ],
        [
         "Test looks significant on day 3",
         "Run to the preregistered size",
         "Stop and ship"
        ]
       ]
      },
      {
       "cap": "Where each signal goes in the feedback loop",
       "h": [
        "Signal",
        "Goes to",
        "Never"
       ],
       "r": [
        [
         "Sampled draft that fails",
         "Case candidates for the offline suite",
         "Ignored once fixed"
        ],
        [
         "Draft the client rejected",
         "Case candidates",
         "The nightly pass rate (self-selected)"
        ],
        [
         "Judge unknown",
         "A person grades it",
         "Scored silently"
        ],
        [
         "Person disagrees with the judge",
         "The judge's calibration set",
         "Left unread"
        ],
        [
         "Code failed it, person passed it",
         "Review of the code check",
         "The judge's calibration set"
        ],
        [
         "Thumbs-down, bug report",
         "Triage, tagged with prompt version and model",
         "The primary metric"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Repeatable slice sampling, a traffic-weighted nightly score, account-level arms and a sample size with the design effect (Python)",
      "text": "import hashlib\nimport math\nfrom statistics import NormalDist\n\nSAMPLE_RATES = {\"permanent\": 0.02, \"contract\": 0.02, \"graduate\": 0.08}   # start at 1 to 5%, then tune\n\n\ndef unit(*parts: str) -> float:\n    \"\"\"The same number in [0, 1) every time for the same parts.\"\"\"\n    h = hashlib.sha256(\"|\".join(parts).encode()).hexdigest()\n    return int(h[:15], 16) / 16**15\n\n\ndef sampled(request_id: str, advert_type: str) -> bool:\n    if advert_type not in SAMPLE_RATES:\n        raise ValueError(f\"no sample rate for {advert_type}\")   # a new type cannot vanish quietly\n    return unit(\"sample\", request_id) < SAMPLE_RATES[advert_type]\n\n\ndef weighted_pass_rate(slice_rates: dict[str, float], traffic: dict[str, int]) -> float:\n    \"\"\"Weight each slice by its share of all drafts that night, not of the graded ones.\"\"\"\n    total = sum(traffic.values())\n    return sum(slice_rates[s] * traffic[s] / total for s in traffic)\n\n# weighted_pass_rate({\"permanent\": .92, \"contract\": .88, \"graduate\": .72},\n#                    {\"permanent\": 36000, \"contract\": 18000, \"graduate\": 6000})  -> 0.888\n\n\ndef arm(account_id: str, experiment: str) -> str:\n    \"\"\"Randomise by account: all of one client's drafts come from one arm.\"\"\"\n    return \"B\" if unit(experiment, account_id) < 0.5 else \"A\"\n\n\ndef graded_per_arm(p: float, diff: float, per_account: float = 1, rho: float = 0.0,\n                   alpha: float = 0.05, power: float = 0.80) -> dict:\n    \"\"\"Two-proportion sample size using the baseline rate for both arms, times the design effect.\"\"\"\n    z = NormalDist().inv_cdf(1 - alpha / 2) + NormalDist().inv_cdf(power)\n    deff = 1 + (per_account - 1) * rho\n    n = math.ceil(deff * 2 * z * z * p * (1 - p) / diff ** 2)\n    return {\"design_effect\": deff, \"graded\": n, \"accounts\": math.ceil(n / per_account)}\n\n# graded_per_arm(0.89, 0.02)                            -> about 3,843 graded drafts\n# graded_per_arm(0.89, 0.02, per_account=39, rho=0.1026) -> about 18,800 graded, 483 accounts"
     },
     "know": [
      "Live traffic has no expected answers. Graders: code against the input, a calibrated judge, a person on a sample, user or downstream signals. Exact match, ROUGE-L and ground-truth accuracy stay offline.",
      "Nightly sample of 1 to 5% (a starting point), judge sees input, answer and rubric only; read some yourself; alert on a real drop; failures become cases.",
      "Tag every output with account, slice, prompt version and model, and every grade with judge model and rubric version. Sample rare slices at a higher rate and weight by traffic share.",
      "Cluster the standard error on the account; alert per slice, starting at two standard deviations below the trailing baseline.",
      "Count no_draft by stop_reason apart from quality; check judge tags before blaming the outputs.",
      "Explicit feedback is sparse, self-selected, skewed to severe cases and silent on why: a second signal. Rejected drafts are case candidates, never part of the pass rate.",
      "A/B: preregister hypothesis, unit (account), primary metric with the same grader, slice, guardrails, smallest difference, size per arm and stopping rule.",
      "Arms hold different accounts: two-sample comparison, clustered on the account. More drafts from the same accounts barely help; more accounts do.",
      "Task type sets the metric: per-field checks (extraction), reference-free judge plus edits (generation), final state plus cost per completed task (agentic), support per claim (retrieval-grounded).",
      "Structured outputs guarantee a shape, not a value: validate extracted values in application code before any downstream call. Layer offline suites and incident regressions, adversarial cases, the live sample and feedback; no single layer is enough."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q5--domain-5-the-answer-nobody-agreed-on"
     ],
     "traps": [
      {
       "move": "Call live quality fine because the offline suite still passes while clients reject more drafts",
       "why": "The suite only knows the inputs it was built from. Grade a nightly sample of live traffic and read the failures."
      },
      {
       "move": "Pick the A/B winner on the thumbs-down rate alone",
       "why": "Explicit feedback is sparse, self-selected, skewed to severe problems and rarely says why. Make a graded sample the primary metric and keep feedback as a second signal."
      },
      {
       "move": "Randomise each request into an arm and report an interval that treats requests as independent",
       "why": "One client gets both versions and its correlated drafts look like independent evidence. Randomise by account and cluster on the account."
      },
      {
       "move": "Stop the A/B test on the first day the difference looks significant",
       "why": "Checking daily and stopping early raises the chance of a false difference. Size each arm with a power analysis first and stop at the planned size."
      },
      {
       "move": "Track the schema-valid rate as the quality of an extraction feature on structured outputs",
       "why": "Values inside a valid schema can still be wrong. Check each field against the source, track people's corrections per field, and log refusals and cut-offs by stop_reason."
      },
      {
       "move": "Watch one overall nightly score when a change touches only one kind of input",
       "why": "A small slice can fall a long way inside the normal range of the total. Tag requests and report and alert per slice."
      },
      {
       "move": "Compare the two A/B arms with a paired test",
       "why": "The arms hold different accounts, so nothing pairs up. Use a two-sample comparison with standard errors clustered on the account."
      },
      {
       "move": "Count validly cited answers as the support measure for a feature using Citations",
       "why": "The feature guarantees valid pointers, not support. Have a judge check that the cited text supports each claim on a sample."
      }
     ]
    }
   ],
   "remember": [
    "A two-point lead is not a result until a paired, clustered interval clears criteria written before the run.",
    "The grader changed? Re-score the baseline with the current grader before you compare anything.",
    "Saturated suite: keep it as the regression gate, add the input kinds production meets, harder but never trickier.",
    "Never tune on the split that decides the release.",
    "93% agreement can be a kappa of 0.26. The people's own kappa is the bar for the judge.",
    "People disagree with each other: define the criterion before touching the judge. Position bias: both orders, then re-measure; a bigger judge is the trap.",
    "Schema-valid rates and valid-citation counts say nothing about the values or their support.",
    "Randomise by account, cluster on the account, two-sample test, stop at the planned size."
   ]
  },
  {
   "id": "d6",
   "code": "D6",
   "title": "Cost and latency optimisation at scale",
   "w": 8,
   "eps": "Lessons 6.1 to 6.2",
   "t": 5,
   "summary": "How to run a Claude fleet that stays inside its budget and its latency targets: build a cost model from logged usage, priced per completed task (usage.iterations and batch discounts included) and reconciled with the Usage and Cost Analytics API; forecast with migrations recounted on the new tokenizer and every known change applied, against spend limits and the tier cap; judge routing and cascades on production escalation rates by cohort against the break-even rate; read cache misses by cohort with cache diagnostics; price batch and realtime at their own measured hit rates; and enforce each tenant's allowance with a ledger, workspace limits and session budgets (6.1). Then profile a task against a latency target with a quality bar, tell TTFT from time to first text and total latency, and apply streaming, parallel tool execution, cache checkpointing and per-turn effort tuning to the part of the time that is too long (6.2).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/06-cost-and-latency.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q6--domain-6-three-thousand-bookshops-one-allowance-each"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=5"
    ]
   ],
   "highlights": [
    "Cost is spend per completed task, failures and the hardest tenth included, priced from every usage count (usage.iterations too) and reconciled with the bill before anyone forecasts from it.",
    "A forecast applies every known change first: recount tokens with the new model ID, use production escalation rates by cohort, and compare each month with the organisation limit, the tier cap and each workspace limit.",
    "A cascade is cheaper below its break-even rate (1 − cheap ÷ expensive); keep the check, route a cohort above break-even directly, and hold one model per cached conversation.",
    "Read cache misses by cohort before changing lifetimes, price batch and realtime at their own measured hit rates, and keep tenants inside allowances with a ledger, not task budgets or max_tokens.",
    "For latency, write the target with a quality bar, profile the slow task, fix the loop before the model, time the first text the user sees, keep the prefix still, and lower effort last, per turn, on the eval."
   ],
   "remember": [
    "Forecast from production cohorts, never the eval set or the median request.",
    "Old token counts make a migration to Claude 4.7 or later look about 30% too cheap.",
    "Cascade still under break-even? Keep it, and keep its check.",
    "Fleet cache share down: find the cohort and the earliest divergence, not a 1-hour lifetime for everyone.",
    "Task budgets hint, max_tokens caps one reply, a 429 cap error is never retried.",
    "Streaming helps first text, not the last token. Parallel reads, sequential actions, one results message.",
    "Thinking omitted: the first event can be invisible. Time the first text.",
    "Per-message effort keeps the cache; the fastest setting that meets the bar wins."
   ],
   "subs": [
    {
     "title": "6.1 · Cost architecture at scale",
     "w": null,
     "short": "Treat the whole Claude fleet as one cost system. Build a cost model from logged usage, priced per completed task and reconciled with the bill; forecast with every known change applied before it ships; judge routing and cascades on production escalation rates by cohort; read cache misses by cohort before touching lifetimes; price batch and realtime at their own measured hit rates; and keep each tenant inside its allowance with layered controls, not soft hints.",
     "terms": [
      [
       "fleet",
       "every Claude workload your organisation runs, looked at together rather than one request at a time"
      ],
      [
       "tenant",
       "one customer business of your product; many tenants share the same Claude features, and the API's cost data does not know which tenant sent what"
      ],
      [
       "cost model",
       "what each feature costs, built from the usage you log and split by feature, model and tenant tier (the plan a tenant pays for)"
      ],
      [
       "cost per completed task",
       "all the spend on a feature, failed attempts and retries included, divided by the number of tasks that actually finished"
      ],
      [
       "cascade",
       "a cheaper model attempts every item, a check in code fails some, and a more capable model redoes only those; the share redone is the escalation rate"
      ],
      [
       "break-even escalation rate",
       "the rate at which a cascade costs as much as the expensive model on its own: 1 minus (cheap cost ÷ expensive cost)"
      ],
      [
       "cohort",
       "a group of requests that share something you can name: the feature, the model, the prompt version, or a tenant setting"
      ],
      [
       "cache-read share",
       "cache reads divided by all input tokens, where all input is uncached input plus cache writes plus cache reads"
      ],
      [
       "spend cap and spend limit",
       "the cap is the monthly ceiling set by the usage tier; a spend limit is a lower monthly ceiling you set yourself for the organisation or for one workspace"
      ]
     ],
     "scope": "Given usage and cost evidence from a running fleet (a bill, a cache-read share, an escalation rate, a forecast), choose the optimisation that deals with the cause: cost modelling and forecasting, routing work between Claude models and building cascades, cache strategy read through cache diagnostics, the economics of the batch path against the realtime path, and enforcing a monthly budget for each tenant.",
     "lesson": [
      "Foundations work prices a single request. At Professional level you are handed a fleet: several features, thousands of customers, more than one model, months of data. The skill is to read that evidence, name what is driving the cost, and pick the change that removes the cause. Hold one example in mind. A company sells enrolment and timetabling software to about 2,400 independent language schools, its tenants. It runs three Claude workloads. The timetable assistant is a chat for school staff, so a person waits for every reply; it runs on Claude Sonnet 5.5, and every request opens with the same 18,000-token product handbook, held in the prompt cache. Enquiry triage runs each night and labels every inbound enquiry email with one of that school's own course names; nobody waits, Claude Haiku 5.5 labels first, code checks the label, and Claude Sonnet 5.5 relabels whatever fails. Lesson-plan review runs weekly on Claude Sonnet 4.6, checking new plans against a 12,000-token quality guide, and the team wants to move it to Claude Sonnet 5.5 and perhaps the Batch API. The 30 largest schools have their own workspaces; the rest share one. The company is on the Scale tier and has set its own spend limit of $3,900 a month.",
      "Prices first, as of 2 December 2026 (check docs.claude.com before relying on any of them). Anthropic's cost guidance lists the current models from cheapest and least capable upwards: Haiku 5.5 is the cheapest, then Sonnet 5.5, then Opus 5.5, with Claude Fable 5.2 at the top. Per million tokens, input, output and cache read cost $0.10, $0.50 and $0.01 on Haiku 5.5; $2, $10 and $0.10 on Sonnet 5.5; $4, $20 and $0.20 on Opus 5.5; and $3, $15 and $0.30 on the older Sonnet 4.6. The Haiku 5.5 rates hold only for prompts of up to 100,000 tokens, and cached tokens, read or written, count towards that line. On every model a cache write costs 1.25 times the input price for the 5-minute lifetime and twice the input price for the 1-hour lifetime. Price each usage count at its own rate, then add three fleet rules. With the advisor tool (in beta as of December 2026) or compaction turned on, the top-level usage fields cover the executor's tokens only; the rest sit in usage.iterations, so sum its entries and price each advisor_message entry at the advisor model's rates. The Batch API halves every token of a request, cached tokens included. Fast mode, on the models that offer it, bills at twice the standard rates, so a pricing function should stop with an error on a fast request until those rates are loaded, and stop on any model it has no rates for rather than price it at zero. Log the feature, task ID, model, prompt version and tenant ID with every response: the tenant ID is yours to add, because cost data for a shared workspace cannot name your customers.",
      "Then divide by work done, not by requests. A failed task still pays for its tokens, then for its retry, then for whatever the failure costs downstream, which is why Anthropic's guidance puts it bluntly: what the cheaper model fails is what sets the bill, and it tells you to compare models on the hardest tenth of tasks rather than the typical one. Cost per completed task is the whole feature's spend over the tasks that finished; if none finished, it is undefined, not zero. Report the share of spend taken by the costliest tenth too: in the triage logs it was 41%, invisible to anyone looking at the median request. Before you trust the model, reconcile it with the bill through the Usage and Cost Analytics API (beta as of December 2026). Its data usually lands within 4 hours, can take up to 24, and may still change afterwards, so compare on settled weeks. Its amount field is the cost after discounts and before credits; list_amount is the cost at list prices. If you have a negotiated volume discount, a cost model at list prices will sit above amount, and that gap is expected. A time bucket with no usage simply has no row, so a missing day is not a zero-cost day you can average in. Treat every published figure in this lesson the same way: Anthropic describes its own measurements as directional rather than guaranteed, so they are starting points to check against your own traffic.",
      "A forecast is the cost model multiplied by expected traffic, done in four steps: measure each feature's tasks per month and cost per completed task; add expected growth; apply every known change before it ships; compare each month with the organisation's own spend limit, the tier's spend cap and every workspace limit. Step three carries the traps. Claude 4.7 and later models use a tokenizer that yields roughly 30% more tokens for the same text, varying with content, so when you migrate from a model older than Claude Opus 4.7, run the free token counting endpoint on a sample of your own requests with the new model ID. That endpoint counts input only, so the output side stays an estimate until a shadow run, where the new model answers a slice of live traffic alongside the old one, measures it. For a new agentic feature, measure a pilot first: Anthropic's data puts an agent at roughly four times the tokens a chat uses, and a multi-agent system at roughly fifteen times, and its Claude Code advice is a small pilot group that sets a baseline before a wider rollout. Rebuild the model whenever prices, models or the workload change. In the example, Sonnet 5.5 counts 1.28 tokens for every Sonnet 4.6 token on review requests. A fully cached review costs $0.0201 on Sonnet 4.6 and $0.0156 on Sonnet 5.5 with the new counts; on the old counts it would look like $0.0122, about 22% too cheap. On the realtime path, where 95% of reviews read the guide from cache, a review costs $0.01746, and the forecast uses that figure.",
      "Two limits stop the whole organisation. The tier's spend cap (Start $500, Build $1,000, Scale $200,000 a month; Custom has none) pauses API use until midnight UTC as the next calendar month begins (00:00 UTC on the 1st), unless a higher limit arrives sooner, and its error is HTTP 429 with error_code enforced_spend_limit_reached. The organisation's own spend limit, which can never exceed the tier cap, returns HTTP 400 invalid_request_error with a message that opens \"You have reached your specified API usage limits\" and gives the time access returns; raising or removing the limit restores access sooner. The language-school forecast uses 60,000 assistant tasks at $0.03, 2,000,000 triage items at $0.000676, both growing 5% a month, and 15,000 reviews at $0.01746 with no growth. The monthly totals come out at $3,571.50, $3,736.98 and $3,910.73, so month three breaks the $3,900 limit and every feature would start failing that month unless the team acts first. Had the triage line used the eval set's escalation rate instead of production's, its cost per item would have been $0.000234 and no month would have crossed the line.",
      "Routing and cascades come next. Anthropic's \"Building effective agents\" describes routing as classifying an input and sending it to a specialised follow-up, for instance easy, common questions to a smaller model and hard or unusual ones to a more capable one. It suits complex tasks with distinct categories, and only when inputs can be classified accurately, by a language model or by a conventional classifier or rule. Claude Academy adds: run your eval from Haiku upwards and stop at the first, cheapest model whose output you would be willing to ship. Before adding a second model, the cost guidance sets three rules. Tune one model first by sweeping effort; for most workloads that is where it ends, and if a gap remains, price the stronger model alone at low effort. A pairing must beat the single model's whole score-against-spend curve, not one point on it. And test it against two baselines: your current model with effort turned down, and the next model down the price list running by itself. For the advisor pairing the guidance adds a fourth rule, worth applying to any pair: check again at every model release, because a release can move two models closer together in capability or price. The docs' own cascade runs everything at low effort and reruns only failures at higher effort. It needs a failure signal, a check that finds failed work (a checker that passes bad output lets those failures straight through), and it costs latency, because every failed item takes two runs. Haiku 5.5 is described as suiting high-volume, latency-sensitive work with checkable outputs, which is why the triage check is plain code: valid JSON, a label from the school's list, and evidence quoted from the email. Put plainly, a cheaper path earns traffic only for the inputs on which your eval shows it meets the bar, and it keeps that traffic only while the eval keeps saying so as inputs and models change.",
      "The arithmetic is short. Every item pays the cheap attempt and the escalated share also pays the expensive one, so cost per item = cheap + rate × expensive, and break-even = 1 − cheap ÷ expensive. A triage item costs $0.00013 on Haiku 5.5 and $0.0026 on Sonnet 5.5, so break-even is 95%. The eval set escalated 4% ($0.000234 an item) and the forecast used it. In production the rate was 21%, so items cost $0.000676 and triage ran at 2.9 times its forecast. Escalation by cohort told the story: schools with short course lists escalated 2%, but schools with more than 150 course names escalated 97%, because Haiku returned a shortened course name that was not on the list and the check rightly failed it. The team keeps the cascade, which at 21% is still 74% cheaper than Sonnet alone. It keeps the check, because without it wrong labels reach schools. It forecasts from each cohort's production rate, since the eval set held no long lists. And it routes long-list schools straight to Sonnet 5.5, because 97% is above break-even: $0.0026 an item instead of $0.002652. Code can count a school's course names exactly, so code does that routing. Long lists join the eval, and those schools return to the cascade once Haiku passes them.",
      "Two pairings have their own costs. Advisor calls bill at the advisor model's rates; the request's top-level max_tokens does not limit them; the tool has its own caps, max_uses for advisor calls per turn and its own max_tokens for each call's output, thinking included. The tool definition adds about 1,000 prompt tokens to every request even when the advisor is never consulted; prompt caching makes that cheap across a long agent loop, so it hurts most on short single-request tasks. For a per-conversation budget, count advisor calls in your own code and drop the tool from tools when the count is reached. An orchestrator that hands work to cheaper subagents came out ahead in Anthropic's measurements only for routine work with a long cost tail (a result from earlier models, so measure accuracy and cost first) and for work too large for one context window. Remember too that each model keeps its own cache. Cache diagnostics names a router, A/B test or fallback picking a different model as a miss cause, and the fix is to hold the model constant within a cached conversation, so a router chooses when the conversation starts.",
      "Caching is usually the largest lever in Anthropic's measurements, and at fleet scale it needs three decisions. Who shares a cache: each workspace keeps its own on the Claude API, on Claude Platform on AWS and on Microsoft Foundry, while Amazon Bedrock and Claude Models on Google Cloud (Google managed) keep one cache per organisation that its workspaces share. Each large school's workspace therefore writes its own handbook copy, while small schools share one. Which lifetime: decide per feature from its gaps between requests, at the start of a conversation, knowing that a miss under either lifetime charges the full prefix at the write rate. For a loop waiting on a person, the guidance moves to the 1-hour lifetime once about one turn in twenty follows a pause of between five minutes and an hour and few gaps exceed an hour; on Sonnet 5.5, Opus 5.5, Fable 5.1 and Fable 5.2, keeping the 5-minute entry warm with refresh requests can be cheaper. When to ship a cache-breaking change: ship it, then confirm reads recovered. Agent loops read a median 84% of input from cache over a day of real traffic, and below about 80% something is breaking it, so the team sets 80% as its floor. Cache diagnostics finds the breaker: send a diagnostics object on every request, holding the previous response's ID or null on the first; the API keeps a comparison record only for requests that carry it, and reports where a request first diverges: model, system prompt, tools or messages. Only the earliest divergence is reported, so fix that first. previous_message_not_found is not evidence of change (typical causes: the previous request lacked the object, ran in another workspace, or was too long ago); unavailable means no comparison; a null cache_miss_reason means the comparison was still running, so look at the next turn. Count those three apart from real reasons, by cohort. In the example, prompt version tt-v7 reads 89%, tt-v8 reads 3% with system_changed, because it inserts the school's local date and time at the top of the system prompt, and an overload fallback that moved conversations to Haiku 5.5 mid-way shows model_changed. The fixes are to move the date after the last breakpoint and to keep one model per conversation; a fleet-wide 1-hour lifetime would fix neither.",
      "Content that changes needs a deliberate place. A cache hit requires every block up to and including the breakpoint to match exactly (the prompt caching docs ask for 100 percent identical prompt segments, as of December 2026), and the match is cumulative through tools, system and messages. Two things follow. First, the prompt cache never serves an edited prefix: when the handbook is updated, the next request misses, pays the write price once and starts a new entry, so the risk of changing content is cost, not stale answers. Second, content that changes on every request in front of a breakpoint (today's free slots, a live price, a timestamp) makes every request miss, at any lifetime. So put the stable part first and the changing part after the last breakpoint; change shared content at known moments, as a new prompt version that shows up as its own cohort, and confirm that the cohort's reads recover. Your own application caches are a different matter: a store of past answers or retrieved passages will happily serve stale text, so, as general engineering practice, put the content version in its key, and an edit then invalidates the old entries.",
      "Batch against realtime: the rule is that any request with nobody waiting on it goes to the Batch API, and the interactive path keeps everything else, but price it properly. Most batches finish within an hour; a batch that has not finished in 24 hours expires, which the cost cookbook calls an expiry, not an SLA. Caching works in a batch but hits are best effort, typically 30% to 98% depending on traffic, and since batches can outlast five minutes the docs suggest the 1-hour lifetime for shared context. To raise hits, use identical cache_control blocks across the batch, keep a steady stream of requests, and share as much cached content as possible. Each batch request gets one response with no tool loop; you can flatten a loop by fetching its inputs first, unless one fetch depends on an earlier result or flattening changes how the model reasons. Fast mode, message threads (a beta that spares you resending the conversation) and Claude Managed Agents sessions do not combine with batch. In the example, a review sends a 15,360-token guide prefix, 3,200 other input tokens and about 768 output tokens: $0.01746 realtime at 95% hits, but $0.02071 in a batch whose first run hit 30%, because misses wrote the prefix at the write price. A review writing 4,000 output tokens flips it: $0.04978 realtime against $0.03687 batched, as the halved output outweighs the misses. Review stays realtime until a batch with the 1-hour lifetime and the three hit tactics is measured again.",
      "Per-tenant budgets need layers, because a task budget is a soft hint Claude can exceed and max_tokens caps one response; neither keeps a tenant inside an allowance. Layer one is your application ledger: before each turn, count input with the token counting endpoint (free, separately rate-limited, an estimate), price a high estimate (all input at the 5-minute write price plus the feature's p99 output), reserve it so two concurrent requests cannot spend the same headroom, block before the API if it would breach the allowance, warn the tenant's admin past 80%, then settle with priced usage or release on error. What happens past 80% is a product decision; moving a tenant to a cheaper model changes its answers, so run the eval first. Layer two is a workspace spend limit for large tenants: at the limit, HTTP 400 invalid_request_error with \"You have reached your specified workspace API usage limits\"; it cannot raise organisation limits; batches may overshoot slightly; and a limit on the default workspace may miss some usage, such as Managed Agents sessions. Small tenants stay on the ledger, because a workspace each would split the handbook cache about 2,400 ways, exceed the default ceiling of 1,000 workspaces, and hit tenants with errors and no warning. The 429 cap error is not a rate limit, and since the SDK retries 429 by default, send with max_retries=0. Layer three, a Claude Managed Agents session budget (beta, not in the Messages API), attaches only at session creation, counts list cost for tokens, web searches and running time (so it stops the session at or before your actual charge reaches the cap, and below it with a negotiated discount), is checked between model requests so it can overshoot a little, pauses the session idle until you change or remove it, covers every thread including advisor calls, and is copied onto each session a deployment starts, where it limits each session separately. Exam pattern: evidence plus four actions; the right one treats the cause. Wrong answers include forecasting from the median request, putting all traffic back on the strongest model while the cascade is still cheaper, and using max_tokens as a tenant limit. A cost spike after a model update can also come from outside this lesson: the exam guide's first sample question blames one undifferentiated retry path, covered in lesson 2.1."
     ],
     "tables": [
      {
       "cap": "Fleet evidence, its likely cause, and the action that treats it",
       "h": [
        "Evidence",
        "Likely cause",
        "Action"
       ],
       "r": [
        [
         "Bill steadily above the cost model at list prices, advisor tool or compaction on",
         "Tokens that appear only in usage.iterations were never priced",
         "Sum usage.iterations; price advisor_message entries at the advisor model's rates"
        ],
        [
         "Cost model above amount by a steady share, negotiated discount in place",
         "amount is after discounts; the model is at list prices",
         "Compare like with like: list_amount against the model, amount for the real bill"
        ],
        [
         "The latest days below the model, older weeks match",
         "Analytics data still settling (usually within 4 hours, up to 24, may change)",
         "Reconcile on settled periods; treat a missing bucket as no row, not a zero"
        ],
        [
         "Cascade costs a multiple of its forecast",
         "Production escalates far more than the eval set did",
         "Measure escalation by cohort in production; forecast from those rates"
        ],
        [
         "One cohort escalates above break-even",
         "The cheap model cannot do that cohort's items",
         "Route that cohort straight to the stronger model if code or a classifier can identify it accurately; add it to the eval"
        ],
        [
         "Migration forecast looks cheap",
         "Token counts from a model before Claude Opus 4.7",
         "Recount sample requests with the new model ID; measure output in a shadow run"
        ],
        [
         "Fleet cache-read share under about 80%",
         "One cohort is breaking the cache",
         "Cache-read share by feature, model and prompt version; count miss reasons; fix the earliest divergence"
        ],
        [
         "Cache-read share dips after shared content is edited, then recovers",
         "One rewrite of the prefix at the write price (expected)",
         "Ship such edits at known moments as a new prompt version; confirm the cohort's reads recover. If they never recover, look for content that changes on every request"
        ]
       ]
      },
      {
       "cap": "Which path or pairing, and when",
       "h": [
        "Situation",
        "Choice",
        "Condition to check"
       ],
       "r": [
        [
         "Nobody waits for the result, prefix-light or output-heavy",
         "Batch API (50% off every token)",
         "Fits inside the 24-hour expiry; no tool loop, fast mode, threads or Managed Agents sessions"
        ],
        [
         "Prefix-heavy work that hits a warm realtime cache",
         "Price both paths at measured hit rates; realtime may win",
         "Batch hits are best effort (30% to 98%); try the 1-hour lifetime and identical cache_control blocks"
        ],
        [
         "High volume, output a code check can verify",
         "Cascade: Haiku 5.5 first, stronger model on failure",
         "Production escalation below break-even; a check that does not pass bad work; extra latency acceptable"
        ],
        [
         "Distinct input categories you can classify accurately",
         "Routing to the cheapest model that passes each category",
         "The classifier is accurate; the model is fixed for a cached conversation"
        ],
        [
         "A gap after an effort sweep on one model",
         "Stronger model alone at low effort, before any pairing",
         "A pair must beat the single model's whole cost curve and both baselines"
        ],
        [
         "Executor needs occasional stronger judgement",
         "Advisor tool",
         "Advisor rates, about 1,000 definition tokens per request, max_uses and its own max_tokens; recheck at each release"
        ]
       ]
      },
      {
       "cap": "What stops spend, who sets it, and what you see",
       "h": [
        "Control",
        "Scope",
        "What happens"
       ],
       "r": [
        [
         "Tier spend cap (Start $500, Build $1,000, Scale $200,000; Custom none)",
         "Whole organisation",
         "HTTP 429, error_code enforced_spend_limit_reached; paused until 00:00 UTC on the 1st unless the limit rises; never retry it"
        ],
        [
         "Organisation spend limit (your own, at or below the cap)",
         "Whole organisation",
         "HTTP 400 invalid_request_error, \"You have reached your specified API usage limits\"; raise or remove to resume"
        ],
        [
         "Workspace spend limit",
         "One workspace",
         "HTTP 400 with the workspace version of the message; cannot raise organisation limits; batches may overshoot slightly"
        ],
        [
         "Application ledger",
         "One tenant, per month",
         "Your code blocks before the API, warns past 80%, reserves estimates for requests in flight"
        ],
        [
         "Session budget (Managed Agents, beta)",
         "One session",
         "Pauses idle at the cap, resumes when changed or removed; list cost; checked between model requests"
        ],
        [
         "Task budget, max_tokens",
         "One task, one response",
         "Soft hint and per-response cap; neither enforces a monthly allowance"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Layer 1 for tenants (Python): a high estimate, a reservation that concurrent requests cannot share, and telling the three spend stops apart. The client sends with max_retries=0 so a cap error is never retried",
      "text": "import threading\nfrom collections import Counter\nimport anthropic\n\nclient = anthropic.Anthropic(max_retries=0)   # the SDK retries 429 by default\n\n\ndef high_estimate_usd(input_tokens: int, p99_output: int, rates: dict) -> float:\n    \"\"\"input_tokens comes from the token counting endpoint (free, an estimate).\n    Price every input token at the 5-minute write price, plus the p99 output.\"\"\"\n    return (input_tokens * rates[\"cache_write_5m\"] + p99_output * rates[\"output\"]) / 1_000_000\n\n\nclass TenantLedger:\n    def __init__(self, allowances_usd: dict[str, float], warn_share: float = 0.8):\n        self.allowances = allowances_usd\n        self.warn_share = warn_share\n        self.settled: Counter = Counter()   # (tenant, month) -> priced usage\n        self.held: Counter = Counter()      # (tenant, month) -> estimates in flight\n        self.lock = threading.Lock()\n\n    def reserve(self, tenant: str, month: str, estimate_usd: float) -> str:\n        if tenant not in self.allowances:              # never unlimited by default\n            raise KeyError(f\"no allowance set for {tenant}\")\n        key = (tenant, month)\n        with self.lock:\n            after = self.settled[key] + self.held[key] + estimate_usd\n            if after > self.allowances[tenant]:\n                return \"block\"                         # refused before the API sees it\n            self.held[key] += estimate_usd\n            return \"warn\" if after > self.warn_share * self.allowances[tenant] else \"ok\"\n\n    def settle(self, tenant: str, month: str, estimate_usd: float, actual_usd: float) -> None:\n        with self.lock:\n            self.held[(tenant, month)] -= estimate_usd\n            self.settled[(tenant, month)] += actual_usd\n\n    def release(self, tenant: str, month: str, estimate_usd: float) -> None:\n        with self.lock:                                # the request failed\n            self.held[(tenant, month)] -= estimate_usd\n\n\ndef spend_stop(status: int, message: str, error_code: str | None) -> str | None:\n    if status == 429 and error_code == \"enforced_spend_limit_reached\":\n        return \"tier cap: do not retry; wait for the new month or a higher limit\"\n    if status == 400 and \"specified workspace API usage limits\" in message:\n        return \"workspace spend limit\"\n    if status == 400 and \"specified API usage limits\" in message:\n        return \"organisation spend limit\"\n    return None"
     },
     "know": [
      "Price every usage count at its own rate. When the advisor tool or compaction is on, top-level usage is executor-only: sum usage.iterations and price advisor_message entries at advisor rates.",
      "Batch takes 50% off every token, cached ones included. Fast mode bills at twice standard rates; never price an unknown model or a fast request as zero.",
      "Divide all spend, failures included, by completed tasks, and report the hardest tenth's share. Never forecast from the median request.",
      "Reconcile with the Usage and Cost Analytics API: amount is after discounts and before credits, list_amount is at list price, data settles within 4 to 24 hours, empty buckets have no row.",
      "Forecast: measure, add growth, apply every known change first, compare with the organisation limit, the tier cap and each workspace limit. Recount tokens with the new model ID when leaving a model older than Claude Opus 4.7.",
      "Cascade cost = cheap + rate × expensive; break-even = 1 − cheap ÷ expensive. Forecast from production rates per cohort; keep the check; route a cohort above break-even straight to the stronger model.",
      "Each model and (on the Claude API) each workspace has its own cache. Fix the model at the start of a cached conversation.",
      "Cache-read share under about 80% (median 84% for agent loops): find the cohort, count miss reasons, fix the earliest divergence. previous_message_not_found, unavailable and a null reason compared nothing.",
      "Tenant allowances: ledger with reservations first, workspace limits for large tenants, session budgets for Managed Agents. Task budgets and max_tokens are not limits; a 429 cap error is not a rate limit.",
      "Stable content first, changing content after the last breakpoint. The prompt cache needs an exact match, so it never serves an edited prefix; your own answer or retrieval caches do, unless the content version is in the key.",
      "Anthropic's published figures are directional: measure on your own workload before you forecast from them."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q6--domain-6-three-thousand-bookshops-one-allowance-each"
     ],
     "traps": [
      {
       "move": "Forecast the cascade with the escalation rate the eval set showed",
       "why": "Production items can escalate far more often than eval items, as the cohorts the eval lacked show up. A cascade's cost rises with every escalation. Measure the rate per cohort in production and forecast from those rates."
      },
      {
       "move": "Reuse the old model's token counts to price a migration from a model before Claude Opus 4.7",
       "why": "Claude 4.7 and later models tokenize the same text into roughly 30% more tokens, depending on content, so the migration looks cheaper than it is. Count sample requests again with the new model ID, and measure output in a shadow run."
      },
      {
       "move": "Let a router choose a cheaper model on each turn of a cached conversation",
       "why": "Every model keeps its own cache, so each switch misses and writes the whole prefix again at the write price. Choose the model when the conversation starts and hold it for the whole conversation."
      },
      {
       "move": "Move every workload to the Batch API because it halves every token",
       "why": "Batch fits only work nobody is waiting for, and its cache hits are best effort. Price both paths at their own measured hit rates: a prefix-heavy request reading a warm realtime cache may undercut the same request sent in a batch full of misses."
      },
      {
       "move": "Switch the whole fleet to the 1-hour cache lifetime when the cache-read share falls",
       "why": "A longer lifetime does nothing for a prefix that changes every request, and a 1-hour write costs twice the input price. Find the cohort under the floor, count its miss reasons, and fix the earliest divergence."
      },
      {
       "move": "Keep each tenant inside its allowance with a task budget or a lower max_tokens",
       "why": "A task budget is a soft hint that Claude can exceed, and max_tokens only caps one response. Check every request against an application ledger, and add a workspace limit or a session budget where you need a hard stop."
      },
      {
       "move": "Put all items back on the most capable model when the cascade's bill jumps",
       "why": "If the overall escalation rate is still below break-even, the cascade remains cheaper. Find the cohort that escalates, route only that cohort directly if it sits above break-even, and keep the cascade and its check for the rest."
      },
      {
       "move": "Build the cost model from top-level usage while the advisor tool is on",
       "why": "Top-level usage reports executor tokens only; the advisor's tokens live in usage.iterations and bill at the advisor model's rates. The model will sit below the bill by a steady share until you sum the iterations."
      }
     ]
    },
    {
     "title": "6.2 · Latency engineering",
     "w": null,
     "short": "State the latency target as one measure at one percentile against one threshold, with a quality bar beside it; split a slow task into calls × TTFT, output ÷ OTPS and the time outside the model; then apply the change that shortens the part that is too long. Fix the loop before the model, time what the user actually sees, keep the cached prefix still, and lower effort last, per task type, with the eval rerun after every change.",
     "terms": [
      [
       "time to first token (TTFT)",
       "time from sending the request until the model emits its first token; with thinking on, that token may be a thinking token nobody sees"
      ],
      [
       "time to first text token",
       "time until the first token of answer text; what a user watching the screen actually waits for, and what the cookbook times under the name TTFT"
      ],
      [
       "time to last token (TTLT)",
       "time until the whole response has arrived"
      ],
      [
       "total latency",
       "for one call, its TTLT; for an agent task, from the request to the end of the last reply: every call's TTLT plus tool waits and gaps between calls"
      ],
      [
       "output tokens per second (OTPS)",
       "the model's writing speed from its first token to its last"
      ],
      [
       "p50, p90, p99",
       "the times within which half, 90% and 99% of tasks finish"
      ],
      [
       "latency target",
       "one measure, one percentile and one threshold (say p90 time to first text under 2 seconds), paired with a quality bar: the lowest share of right answers you accept"
      ],
      [
       "latency profile",
       "one task's time split into the parts of the latency equation, taken from tasks near the percentile the target names"
      ],
      [
       "cache checkpointing",
       "placing cache breakpoints where prompt parts change at different rates, and keeping everything before them identical from call to call"
      ]
     ],
     "scope": "Given a production Claude application, its latency target and figures or a trace, analyse the latency profile, tell time to first token apart from total latency, and choose among streaming, parallel tool execution, cache checkpointing and effort tuning according to which part of the time is too long.",
     "lesson": [
      "Latency is how long a person waits for your Claude application. The job is to measure that wait, split it into parts, compare it with a target, and change only the part that is too long. Four changes appear in the exam guide's wording: streaming, parallel tool execution, cache checkpointing and effort-level tuning, and each shortens a different part of the wait, which is why the profile comes before the fix. Take a bike-share scheme whose app has a \"Ride planner\" assistant. A rider types \"Hold me a bike at Canal Street for 8:00 and find a free dock near Harbour Square\". The assistant writes one status line, looks up bikes at the start station, docks near the destination and the rider's pass status (three read-only lookups, each against a different service), reserves the bike (an action that changes the fleet's state), and streams a confirmation of at most two lines. Its model is Claude Opus 5.5 at the default effort (medium) with thinking on, and the team keeps an eval of 60 saved requests, each with a check for a right result, and sets two targets and a bar: p90 time to first text under 2 seconds, because the rider watches the panel; p50 whole task under 14 seconds, because the rider waits for the reservation; and at least 95% of eval tasks right.",
      "Be exact about which time you mean. TTFT runs to the model's first token, which with thinking on can be a thinking token. Time to first text token runs to the first token of answer text; Anthropic's latency cookbook times that moment and calls it TTFT, so read definitions in any figure you are given. TTLT is when the whole response has arrived. Total latency is one call's TTLT, or for an agent task everything from request to final reply, tool waits and gaps included; it is not the same thing as the docs' \"baseline latency\". OTPS is writing speed. The cookbook's equation splits a task: TTLT ≈ calls × TTFT + output tokens ÷ OTPS + any extra latency on the client or server side. Each call carries its own TTFT: a floor that depends on the model, plus reading time for whatever part of the prompt is not cached. Thinking tokens count in the output term. The extra term covers tool waits, network, queues and compaction. When a change moves p50 and p90 differently, favour the percentile your users feel: a rider staring at an empty panel notices the long silences (p90), while a rider waiting for the reservation feels the typical wait (p50).",
      "The team profiled one slow task from above the eval's p50. On the first call Claude asked for the bike and dock lookups together; the loop ran them in sequence and returned every result as a separate user message; on the following call Claude requested the pass status alone. The task took four model calls. Before the fix: 4 × 1.1 s of TTFT = 4.4 s, 900 output tokens at 75 per second = 12.0 s, tool waits of 1.4 + 1.6 + 0.5 + 0.7 = 4.2 s, total 20.6 s. With the loop fixed (all three lookups in one turn, run together, the reservation after): 3 calls = 3.3 s, 12.0 s of output, 1.6 + 0.7 = 2.3 s of tools, total 17.6 s. With low effort for routine ride requests: output falls to 525 tokens, 7.0 s, total 12.6 s. Output was the largest part, as the cookbook says it usually is, yet the team fixed the loop first, following the cookbook's \"fix the loop before the model\": fewer calls save time and leave the model's reasoning untouched. Effort came last and was checked on the eval.",
      "Quality comes before speed. Anthropic's docs say to get a prompt working well first and only then reduce latency, so the bar is written down before anything changes and the eval reruns after every change. Times also wobble with nothing changed: on the cookbook's runs one unchanged setting's p90 TTLT moved by 1.6 seconds between rounds. Run each setting for several rounds and treat a gain as real only once a statistical test supports it. The cookbook's choice was a bootstrap test, which resamples your own results many times; the team's version counts the share of resamples in which the new setting is not faster and accepts the gain when that share is below 0.05. After the loop fix, three rounds of the 60-task eval gave: Opus 5.5 at medium, p50 14.9 s, 100% right, too slow; Opus 5.5 at low for routine ride requests, 12.1 s, 97%, meets both; Haiku 5.5 at low with thinking off, 6.2 s, 82%, below the bar. The bootstrap check confirmed the low-effort gain, so the team keeps Opus 5.5 at low for routine requests. The cookbook's phrase is the rule: the fastest setting that meets the quality bar wins. When nothing clears both, rework the loop or the prompt and leave the bar alone. Count a task that produced no answer text as slower than any threshold, so a setting cannot look fast by failing to answer. The cookbook adds that its p50 and p90 changes put no ceiling on p99. That needs a hard stop enforced by your code or by the API (a ceiling on model calls, or max_tokens), and because a stop alone ends a task with nothing to show, pair it with a signal Claude can see, such as a line after the tool results saying the next reply is the last and no tool will run after it. Stops and signals work best together; the Ride planner caps a task at eight calls with max_tokens on each.",
      "TTFT and total latency respond to different things. TTFT grows with the uncached input the model must read. Time to first text adds any thinking before the first words. Total latency adds every output token, thinking included, and all the time spent outside the model. So one change can shorten one measure and lengthen another: in a cookbook test an insurance agent fetched the named claim up front and placed it inside the opening user turn, and the whole task got shorter while the first answer text arrived later, because the first call had more to think about. Fast mode makes some models write faster, at twice the standard prices; its docs say the speed gain is focused on OTPS. It helps when time goes to output, thinking included, and does little when the wait before the first token is spent reading a long prompt; the cookbook also doubts it pays for tasks made of many short calls. And mind the clock you read: when the thinking display is \"omitted\" (the default from Claude 5 onwards), the screen stays empty until thinking is over, yet the first stream event can be an empty thinking delta. A dashboard timing the first event can show a fast TTFT while riders stare at a blank panel. The Ride planner's dashboard did exactly that, showing first events well under 2 seconds against complaints of an empty screen, so the team now records four times per streamed call: first event, first visible output, first text and last token.",
      "Retrieval before the first call needs the same treatment. If the task fetches passages before Claude sees the question, the search and reranking time sits in the additional-latency term, and every passage you hand the model is uncached input that lengthens TTFT and adds input cost. Depth is therefore a dial with a quality side, just like effort. Lesson 2.4 sets out the two stages: a fast first stage gathers candidates and a slower reranker reorders them, and a passage the first stage missed is gone, because the reranker only sees what it is given. So when retrieval is the slow part, shrink one depth at a time (the passages sent to Claude, then the candidates reranked), re-measure recall at the new depth on your golden questions after each step, and stop before recall falls below what the quality bar needs. Treat the first-stage depth with most care, because recall lost there cannot be won back later. This is general retrieval practice, not a Claude feature.",
      "Streaming lets the model send its response before the output is complete; the docs say it can significantly improve perceived responsiveness. The user starts reading at the first token, but the last token lands when it would have anyway, so streaming serves a first-text target and, by itself, does not shorten the whole task. In an agent loop it can, because each tool_use block finishes streaming before the reply does: start each lookup as its block closes, and the bike lookup runs while Claude is still writing the dock request. With thinking on, the display setting decides what appears first. \"summarized\" streams a readable summary of the thinking. \"omitted\" gets answer text started sooner, and the docs say omitting thinking reduces latency, but you still pay for every thinking token. On the cookbook's memo task the screen stayed blank for 26.3 seconds with omitted thinking against 4.2 seconds with summarised thinking, while the first answer text came at about the same time either way, within run-to-run noise. For an agent someone watches, show something while the model thinks: a thinking summary, or a status line naming the tool in use. The Ride planner's status line (\"Checking bikes at Canal Street and docks near Harbour Square.\") is the moment its first-text target is timed on. At medium effort its p90 was 4.6 seconds; at low, Claude usually skipped thinking before that line and p90 fell to 1.8 seconds, so the team kept \"omitted\".",
      "Parallel tool execution has two halves. Claude must ask for the calls together; Claude 4 and later models do so by default when a request benefits from several tools. And your code must run them together, because the API does not set an execution order. The docs call independent, read-only operations usually safe to run in parallel for lower latency, and suggest running tools with side effects, shared state or a required order one at a time. When the reads overlap, the turn waits only for the slowest: 1.4, 1.6 and 0.5 seconds become 1.6 seconds instead of 3.5. Claude can also stop asking for parallel calls, and the docs' most common cause is malformed history, such as each tool result in its own user message. Every lookup then costs a whole extra model call, another TTFT and more output, which is why the before profile had four calls and the fixed loop three. Return one user message holding one tool_result per tool_use, in order. Run the reservation after the reads, and if an action fails, skip the later actions in that turn and return an error result for each. If you need parallel calls off, the switch is disable_parallel_tool_use, placed inside tool_choice; the docs stress it is not a top-level request parameter. Two habits from ordinary concurrent programming finish the job; they are engineering practice, not API features. Join before anything depends on the reads: wait for every lookup in the turn before a step that uses their results runs, whether that is a validation in your code or the reservation itself, so no check ever sees half the data. And give each parallel call its own timeout. A turn of overlapping reads waits for its slowest call, so one stalled provider sets the whole turn's wait unless your code stops waiting; when the timeout fires, return that call's tool_result with is_error set and a short note (\"Dock service did not answer within 3 seconds\"), so Claude can carry on with what it has or tell the rider what it could not check.",
      "The model does not reprocess a cached prefix, so caching shortens TTFT, and the cookbook says the saving grows with prefix size and the number of calls that reuse it. Read the profile before expecting a target to fall, though: on the cookbook's short tasks (about 3.5 calls on prompts near 17,000 tokens) caching cut cost per task by 85% while the change in wait stayed within run-to-run noise. Cache checkpointing has two halves: breakpoints at the ends of parts that change at different rates, and a prefix kept identical from call to call. The cookbook places three: on the system prompt, with the tools before it, shared by every user; on the first user turn, shared by every call of one task; and on the newest user turn, moving forward each call (the limit is four). Four rules keep it working. Put changing content after the static part: the Ride planner's first version began its system prompt with a request ID for log matching, and cache_read_input_tokens was 0 on every call until the ID came out; the date Claude needs now sits in the first user turn. Only append to messages, never edit or drop earlier turns. Keep the tools, thinking configuration, top-level effort, speed (fast or standard) and model the same from call to call, since changing any of them can invalidate some or all of the cache. Check cache_read_input_tokens on every call.",
      "A cache entry lives five minutes by default and each read restarts the clock, so after a quiet spell the next request pays for an uncached read of the prefix. A pre-warm request does that read before the user's first request arrives: send it with max_tokens: 0 and it returns at once with no output. Match the real requests (same model, thinking configuration and effort, with the breakpoint on the last block they share); note that the API refuses max_tokens: 0 with streaming, and the prompt caching docs (as of December 2026, check docs.claude.com) also refuse it with manual extended thinking (thinking type enabled), structured outputs, a forced tool_choice and a request inside a Message Batches job. Adaptive thinking is not on that list and the docs say nothing about it, so test it once. An agent on manual extended thinking cannot send a matching pre-warm and the docs give no workaround, so it accepts the uncached first read, and for simultaneous requests sends one first (below); expect to pay a cache write if the prefix is cold; and pre-warm only for a long prefix with bursty traffic and quiet spells longer than the cache lives, because steady traffic keeps the cache warm and a pre-warm then just adds a billed request. Sending it when the user opens the app lets it run while they type. The cookbook measured a pre-warm on a 146,000-token prompt: the first answer's wait went from 1.0 to 0.8 seconds. The Ride planner's prefix is about 5,000 tokens, so it does not bother. Watch simultaneous requests too: a cache entry becomes readable only once the first response starts, so subagents launched together on the same document each read it uncached. Pre-warm, or send one and release the rest once its reply starts streaming.",
      "Effort governs how many tokens Claude spends on thinking, text and tool calls. Lower effort means fewer tokens and calls, so a call's TTLT shortens while OTPS stays about the same, and at lower levels Claude may skip thinking on simple problems, so first text can come sooner too. Tune it on your eval: start at the model's default, step down until accuracy slips, and raise effort only where the gain justifies the wait; the effect differs by task type. Set it per turn when you can, routine turns low and demanding ones higher, with your own code deciding which turns need more (by task type, or with a classifier). A per-message effort change is a system-role message carrying output_config with the new level, placed right after a user turn with new input, sent with the beta header mid-conversation-output-config-2026-07-01 (beta as of December 2026); it applies from that reply onwards and keeps the cache, whereas a new top-level effort on a later request can invalidate all or part of it. Where a model has no per-message effort and the cache matters, hold a single level for the whole conversation. Effort has limits: it is a behavioural signal, not a strict token budget; on some models it barely shortens the visible reply, so ask for brevity in the prompt (a cookbook request for a two-line answer brought one decision down from 46.4 seconds to 4.9 and shortened the reasoning too); and lower effort or a smaller model may pass today's eval and fail a harder request later, which is why it comes after the changes that keep model and effort intact.",
      "Output length deserves its own decision, because output is usually where the time goes. Size the reply to what the interface actually shows: if the panel holds three lines, ask for three short lines in the prompt, because the instruction is what makes the model write less (and, as the two-line example shows, often think less). max_tokens is the backstop, not the tool. The docs treat an output limit as a blunt technique: a cap stops the reply wherever it has got to, often mid-sentence, and a stop with no signal leaves the user with a broken answer. Set it a margin above the longest reply the interface can hold, then test for truncation on the eval: count the replies whose stop_reason is \"max_tokens\", read a sample, and treat any on ordinary tasks as a sign that the cap is too tight or the instruction too weak.",
      "Exam pattern: one tool call per turn with separate result messages means fix the loop; no cache reads with a timestamp at the top means move it after the static breakpoint; a fast first event, a blank screen and thinking on means time first text or show summarised thinking; total time mostly output means trying lower effort on the routine task type, checked on the eval, or requesting a shorter reply. Fast mode for a TTFT spent reading the prompt is wrong, and so is lowering effort as a safety control, which the exam guide's Domain 7 sample rejects because it does not remove the capability."
     ],
     "tables": [
      {
       "cap": "Match the evidence to the part of the time, then the change",
       "h": [
        "What the figures or trace show",
        "Part of the time",
        "Change"
       ],
       "r": [
        [
         "A single tool call in each turn, with every result returned as a separate user message",
         "Calls × TTFT, plus serial tool waits",
         "One user message with every tool_result; run read-only lookups together; actions one at a time"
        ],
        [
         "cache_read_input_tokens 0 on every call; a timestamp or request ID at the top of the prompt",
         "TTFT (whole prompt read uncached each call)",
         "Move changing content after the last static breakpoint; check reads on every call"
        ],
        [
         "Fast first stream event, users report a blank panel, thinking on with display omitted",
         "Time to first text (thinking before the first words)",
         "Time first text; show summarised thinking or a status line; lower effort on routine turns"
        ],
        [
         "Whole task over target, most time in output",
         "Output ÷ OTPS",
         "Lower effort for the routine task type, checked on the eval; ask for a shorter reply"
        ],
        [
         "First request after a quiet spell slow, long prefix, bursty traffic",
         "TTFT of the first call",
         "Pre-warm with max_tokens: 0 matching the real requests"
        ],
        [
         "Parallel subagents all slow on the same document",
         "TTFT (each reads it uncached)",
         "Pre-warm, or launch one and hold the others until its reply begins to stream"
        ],
        [
         "p99 tasks run on and on",
         "Number of calls and output",
         "A stop (call cap, max_tokens) plus a signal that the next reply is the last"
        ],
        [
         "Replies far longer than the panel shows; most of the time in output",
         "Output ÷ OTPS",
         "Ask for the length the interface uses; max_tokens only as a backstop; count stop_reason \"max_tokens\" on the eval"
        ],
        [
         "One provider in a parallel turn sometimes stalls for many seconds",
         "Tool waits (the turn waits for the slowest call)",
         "A timeout on each call; return a timed-out call as an is_error tool_result so Claude can carry on"
        ],
        [
         "Retrieval returns many candidates; rerank time and TTFT both high",
         "Additional latency and uncached input",
         "Lower one depth at a time; re-measure recall at each step; stop before recall slips"
        ],
        [
         "Streaming on, yet each tool starts only after the whole reply has arrived",
         "Tool waits in an agent loop",
         "Start each read-only tool as its tool_use block closes in the stream"
        ]
       ]
      },
      {
       "cap": "What each change shortens",
       "h": [
        "Change",
        "Shortens",
        "Does not shorten"
       ],
       "r": [
        [
         "Streaming",
         "The wait to start reading; in a loop, tool starts (begin each as its tool_use block closes)",
         "The last token of a single call"
        ],
        [
         "Parallel tool execution",
         "Tool waits (slowest call only) and, with correct history, the number of calls",
         "Anything when the tools depend on each other or have side effects"
        ],
        [
         "Cache checkpointing",
         "TTFT, more so with long prefixes and many calls",
         "Output time; on short tasks the gain may sit inside noise"
        ],
        [
         "Lower effort (per turn)",
         "Thinking and output tokens, often the first text too",
         "OTPS; may cost accuracy, so the eval decides"
        ],
        [
         "Fast mode",
         "Output time (OTPS), thinking included, at twice the price",
         "Prompt-reading time before the first token"
        ],
        [
         "Summarised thinking display",
         "The blank screen before anything appears",
         "Time to first answer text, which stays about the same"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Fixing the loop (Python): read-only lookups run together, actions one at a time, and every result goes back in one user message. The per-message effort change keeps the cached prefix",
      "text": "from concurrent.futures import ThreadPoolExecutor\n\nREAD_ONLY = {\"bike_availability\", \"dock_availability\", \"pass_status\"}\n\n\ndef tool_results(blocks, pool: ThreadPoolExecutor) -> dict:\n    \"\"\"One user message, one tool_result per tool_use, in the order Claude asked.\n    Safe here because no lookup depends on an action in the same turn.\"\"\"\n    futures = {b.id: pool.submit(call_tool, b.name, b.input)\n               for b in blocks if b.name in READ_ONLY}       # waits overlap\n    content, action_failed = [], False\n    for b in blocks:\n        if b.name in READ_ONLY:\n            ok, text = futures[b.id].result()\n        elif action_failed:\n            ok, text = False, \"Not run: an earlier action in this turn failed.\"\n        else:\n            ok, text = call_tool(b.name, b.input)            # side effects: one at a time\n            action_failed = not ok\n        content.append({\"type\": \"tool_result\", \"tool_use_id\": b.id,\n                        \"content\": text, \"is_error\": not ok})\n    return {\"role\": \"user\", \"content\": content}\n\n\ndef effort_message(level: str) -> dict:\n    \"\"\"Per-message effort (beta header mid-conversation-output-config-2026-07-01).\n    Place it straight after a user turn with new input; the top-level effort\n    stays unchanged, so the cached prefix still matches.\"\"\"\n    return {\"role\": \"system\", \"content\": [], \"output_config\": {\"effort\": level}}\n\n# To forbid parallel calls instead: tool_choice={\"type\": \"auto\", \"disable_parallel_tool_use\": True}\n# (inside tool_choice, never a top-level parameter)."
     },
     "know": [
      "A target has a measure, a percentile, a threshold and a quality bar. Use the percentile users feel: p90 for blank screens, p50 for the typical wait.",
      "TTLT ≈ calls × TTFT + output tokens ÷ OTPS + additional latency. Output includes thinking; additional covers tools, network, queues and compaction.",
      "Fix the loop before the model; change effort last and rerun the eval after every change. The fastest setting that meets the bar wins.",
      "Run settings for several rounds and accept a gain only when a test (such as a bootstrap test at below 0.05) says it is real.",
      "With thinking display omitted (default on Claude 5 and later), the first stream event may be thinking nobody sees. Time first text; show summarised thinking or a status line.",
      "Streaming helps the first-text target; it shortens a whole task only if your loop starts each tool as its block closes.",
      "Return all tool results in one user message; run read-only calls together and actions one at a time. disable_parallel_tool_use lives inside tool_choice.",
      "Breakpoints on the system prompt (tools before it), the first user turn and the newest turn. Keep tools, thinking, top-level effort, speed and model fixed; changing content goes after the static part.",
      "Pre-warm (max_tokens: 0, not streamed, billed write) only for a long prefix with bursty traffic. Per-message effort keeps the cache; a new top-level effort may not. Stops plus signals for p99.",
      "Join before you depend: wait for all the reads in a turn before a validation or an action uses them. Give each parallel call a timeout and return a timed-out call as an is_error result.",
      "Ask for the reply length the interface uses; max_tokens is a backstop. Count stop_reason \"max_tokens\" on the eval to catch truncation.",
      "Retrieval depth trades latency and cost against recall: shrink it in steps and re-measure recall at each step."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q6--domain-6-three-thousand-bookshops-one-allowance-each"
     ],
     "traps": [
      {
       "move": "Turn on streaming to bring a p50 whole-task time under its target",
       "why": "Streaming lets the user start reading sooner, but the last token arrives when it always would. In an agent loop it shortens the task only if your code starts each tool as its tool_use block closes. Profile first and shorten the part that is too long."
      },
      {
       "move": "Read TTFT from the first stream event while thinking is on and users report a blank screen",
       "why": "With the display omitted, the first event can be an empty thinking delta that shows nothing. Time the first text the user sees and measure the target on that; show summarised thinking or a status line if the wait is long."
      },
      {
       "move": "Move to a larger or faster model when traces show one tool call per turn, each result in its own message",
       "why": "Separate result messages teach Claude to call tools one at a time, so every lookup costs a whole model call. Return all results in one user message and run the independent read-only lookups together."
      },
      {
       "move": "Leave a request ID or timestamp leading the system prompt and file the misses under cost",
       "why": "Because that field differs on each request, no call can reuse the cached prompt, and each one's TTFT stretches. Move it after the last static breakpoint and confirm cache reads on each call."
      },
      {
       "move": "Speed up routine turns by setting a new top-level effort on later requests in a cached conversation",
       "why": "Changing the top-level value can wipe out some or all of the cached prefix, and first tokens slow down again. Send a per-message effort change instead, since that leaves the cache intact, or hold one level throughout."
      },
      {
       "move": "Pick the fastest setting from an effort sweep before anyone has set a quality bar",
       "why": "A lower effort level or a smaller model may shorten the wait while losing right answers. Write the lowest acceptable accuracy first; the fastest setting that meets it is the one to keep, and if none does, change the loop or prompt, not the bar."
      },
      {
       "move": "Buy fast mode to meet a TTFT target when the first call has no thinking and its wait is spent reading a long prompt",
       "why": "Fast mode's gain is in output speed, at twice the price. Prompt-reading time shrinks with a cached prefix kept stable, not with faster writing."
      },
      {
       "move": "Run every tool call in a turn in parallel, the reservation included",
       "why": "The API leaves execution order to you. Reads with no side effects can overlap; actions that change state, share state or need an order run one at a time, and later actions are skipped with an error result if an earlier one fails."
      },
      {
       "move": "Set max_tokens to the size of the panel so replies come back sooner",
       "why": "A cap stops the reply wherever it has reached, often mid-sentence, so users get broken answers and accuracy falls. Ask for the length you want in the prompt, keep max_tokens as a backstop with a margin, and count stop_reason \"max_tokens\" on the eval."
      },
      {
       "move": "Run the parallel lookups with no timeout because they are read-only",
       "why": "A turn of overlapping reads waits for its slowest call, so one stalled provider holds up the whole task. Give each call a timeout, return an is_error result when it fires, and let Claude continue with what it has. (General engineering practice, not from Anthropic's docs.)"
      }
     ]
    }
   ]
  },
  {
   "id": "d7",
   "code": "D7",
   "title": "Runtime guardrails and production security",
   "w": 11,
   "eps": "Lessons 7.1 to 7.3",
   "t": 6,
   "summary": "How to keep production agents safe while they run and keep their keys and records sound: build a risk profile for each action, cross out every model-based and record-only control, and make sure each irreversible action still meets a deterministic check that blocks when it cannot run, with filters, PII redactors, hooks, sandboxes, approval gates, refusal fallbacks and per-action thresholds tuned on FPR and FNR around it (7.1); map the attack surface of a whole agent system, follow untrusted text through tool poisoning, memory poisoning and sub-agent returns, close every path of the high-risk combination of private data, untrusted input and external communication with deterministic controls, prove it with a many-trial red-team exercise and lock down MCP tool lists, reported against OWASP and NIST (7.2); and give each workload and agent a checkable identity, replace static API keys with narrowly matched workload identity federation, keep credentials outside the agent's boundary, apply least privilege at four layers and write audit records that say which agent, for whom, what, which decision and in which session (7.3).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/07-guardrails-and-security.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q7--domain-7-the-key-that-still-won"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=6"
    ]
   ],
   "highlights": [
    "Size guardrails from the risk profile: for each action, can it be undone, how far it reaches, what data it touches, whether untrusted text reaches it, who could approve it.",
    "Cross out every control in which a model decides and every control that only records; each irreversible action must still meet code outside the model that reads the real target and blocks or holds when it cannot run.",
    "An agent with private data, untrusted input and a way out is open until a deterministic control stops every path: remove the channel, scope the data, or allowlist or gate the send, following the text across stores and sub-agents.",
    "Measure guardrails and defences as rates: FPR and FNR per action on labelled traffic, attack success with its 95% range over many trials, and the control that stopped each attempt.",
    "No static keys and no secrets in the agent's reach: narrow federation rules, unset leftover keys before deleting them, credentials added outside the boundary, least privilege at four layers, with tenant and ownership taken from the authenticated identity, never from the model's arguments.",
    "Logging detects rather than prevents. Block the action first, then keep an audit entry naming the agent, the end user, the action, the decision with its source, and the session."
   ],
   "subs": [
    {
     "title": "7.1 · Runtime guardrail systems",
     "w": null,
     "short": "Choose the controls for one production agent from what each of its actions can do, then prove that every irreversible action still has a stop once every model-based control and every log is crossed out. The last check before a refund or a permanent deletion is code outside the model that sees the real target and blocks when it cannot run. Screens, redactors, hooks, sandboxes, approval gates and refusal fallbacks are placed and tuned around that check.",
     "terms": [
      [
       "layered guardrail architecture",
       "the full set of controls on one agent; describe each by its target, its location, whether a model makes the call, and its behaviour when unavailable"
      ],
      [
       "risk profile",
       "one row per action the agent can take: can it be undone, how far it reaches, what data it touches, whether untrusted text can reach it, who could approve it"
      ],
      [
       "irreversible action",
       "an effect that cannot be reversed from within the agent's environment, for example money paid to a card or a permanent erase"
      ],
      [
       "deterministic control",
       "code that returns the same decision whatever text sits in the context; a classifier is a model, so it is not one"
      ],
      [
       "false positive, false negative",
       "a check blocks a safe action; a check lets a harmful action through"
      ],
      [
       "FPR and FNR",
       "benign items blocked divided by benign items; harmful items let through divided by harmful items. Both are measured on labelled traffic"
      ],
      [
       "PII redactor",
       "a detector you build that swaps personal data (names, emails, card numbers) for placeholders before text reaches a place you choose"
      ],
      [
       "safety fallback",
       "the safe next step for three moments: a guardrail fires, a guardrail is unavailable, or the model refuses"
      ],
      [
       "stop_reason \"refusal\"",
       "how a safety classifier refusal arrives: an HTTP 200 response, not an error"
      ]
     ],
     "scope": "Judge whether a production agent's layered guardrails fit its risk profile: filters on input and output, PII redaction, policy hooks, prevention of destructive actions, sandboxes that give tools and the web without reaching production, approval gates, refusal handling with safe fallbacks, deterministic checks in front of irreversible actions, and the balance between false positives and false negatives.",
     "lesson": [
      "Guardrails cost speed and attention, so spend them where the damage is. Anthropic's Agent SDK deployment guide makes the point that security needs vary between deployments; the strength of each control should track the action it guards. Think of a coastal path: the fence runs along the cliff edge, not around the picnic field. The running example is a city bike-share scheme whose rider-support assistant runs in the scheme's own Messages API tool loop. get_trip_history is read only but carries the fault notes riders type at the dock, so its output is untrusted. issue_ride_credit adds free minutes that staff can withdraw the same day. refund_to_card pays money back to a card, and once the processor has paid, the scheme cannot claw it back. The risk profile asks five things of every action (undo, reach, data touched, exposure to untrusted text, possible approver), and the first table shows the answers. Attacks are only one source of harm. The auto mode write-up lists four: overeager behaviour, honest mistakes, prompt injection and a misaligned model, and the incidents it reports were all overeager, one being a model that deleted remote branches after misreading its brief. Here that looks like a rider asking to 'sort out every charge this year' over one disputed fare, and an assistant refunding forty trips. The Managed Agents security checklist adds a link from profile to permissions: an agent exposed to untrusted input keeps its record-changing, file-writing and command-running tools off always_allow.",
      "Then audit the controls themselves. For each one note four facts: the thing it inspects, its location, whether a model makes its decision, and its behaviour when unavailable. Now cross out anything a model decides (the system prompt, a screening classifier, a prompt-type hook) and anything that only writes a record, because a log, in the exam guide's phrase, detects rather than prevents. Every irreversible action must still face a surviving control that sits outside the model and blocks or holds when it is itself broken. The Managed Agents docs back the test twice: Claude's resistance to injection is real but is not a security control, and sandbox limits each cover one dimension, so restricting hosts does nothing about a credential used on a permitted host. Four facts rule out a classifier or a settings rule as the survivor. Anthropic measured auto mode's complete pipeline passing 17% of 52 genuine overeager actions. Auto mode settings from different files add together, so a developer's allow can outvote an organisation's soft_deny. hard_deny entries are natural-language rules the classifier interprets, so a model still decides; only permissions.deny in managed settings stops an action before the classifier sees it. And Managed Agents permission policies skip custom tools, whose inputs you must validate yourself. So the final check before anything irreversible is code with five properties: it lives outside the model, inspects the actual target, fails closed, cannot be edited by the agent, and pauses for a human where judgement is involved. For refund_to_card that means guard_refund in the loop plus a support lead's sign-off. A screen can still sit in front: in testing it missed a request to refund another rider's trip, and guard_refund caught it because the trip belonged to a different account.",
      "Screens sit at the edges. An input filter reads text before the model does; an output filter reads the model's work before anyone receives it. Foundations builds the screen from a small model returning structured output and adds two rules: a screen that refuses is scored as harmful, and a flagged tool output is replaced by an error or a stripped summary before it enters a tool_result. Anthropic's moderation and injection guides add more for production: grade risk in levels so aggressiveness can be tuned (block the top level, send users who keep landing on medium to a reviewer), explain to a flagged user what tripped and how to reword, and slow down or ban people who keep probing. The bike-share screen grades none, low, medium or high, and each action blocks from its own threshold: refunds from medium, credits only at high, trip history never. A refused screen scores high; a failed or unparseable screen lets the read proceed and parks credits and refunds for a person. The screen also checks each trip-history output, and anything at medium or above, or ungraded, reaches the model as a one-line note. Do not reach for Inference hooks here. That Claude Enterprise feature lets the organisation's own server approve or reject governed requests (the inference behind a user's conversation or session) before inference, but API organisations on the Claude Platform fall outside it, so it cannot protect this assistant.",
      "A PII redactor swaps personal details for placeholders before text arrives somewhere you chose, and it shields only what lies downstream of it. Placed before the request, it covers the context and everything copied from it. Placed in a PostToolUse hook via updatedToolOutput, it covers only Claude's view: telemetry such as an OpenTelemetry tool span has already captured the original, and a failed Agent SDK redaction callback leaves Claude reading the original too. Placed before your log writes, it covers your stored copy. Placed on the reply, it covers the user and downstream systems; Anthropic's support-agent guide says to remove PII from responses unless it is both required and authorised. Three limits apply. You write the redactor, because no Anthropic feature in this lesson redacts for you: Inference hooks only allow or deny and cannot rewrite a prompt. The agent can still leak whatever it reads, through a reply or a tool input. And detection misses some values, so a value that must never leave must never be fetched. The strongest placement comes before any redactor (our practice, not an Anthropic rule): decide, per purpose, which fields each task type may use, write that down as an approved field set in the data adapter, and have the adapter fetch only those fields. A ticket about a missed dock credit needs the rider's trips and balance, not their card or home address. A field that is never fetched reaches no context, cache, trace or log, and no detector has to catch it. Run the same pre-request pass for secrets: riders and staff paste passwords and API keys into messages, and a credential that enters the context enters every copy of it, so detect and replace it before the request and rotate the exposed secret. The scheme redacts the rider's message, every tool output, the reply and each audit record at write time, and get_trip_history now returns the card's last four digits only.",
      "Hooks carry much of the policy in Claude Code and the Agent SDK, and at fleet scale their failure behaviour matters more than their logic. The third table lists the cases; three deserve repeating. On most events a crashed or timed-out command, http or mcp_tool hook lets the tool run, so a policy hook with a broken script is no policy; set onFailure to block (Claude Code v2.1.295, or v2.1.328 for mcp_tool hooks, as of December 2026). A wrongly typed hook path fails silently for ever, so watch every policy hook's first real run. And in the Agent SDK an exception in a callback hands the call to the ordinary permission flow, while a callback that swallows its error and returns an empty object looks like success; let it raise and set the failure option (TypeScript onFailure from v0.3.317, Python on_failure from v0.2.177), and note that a callback timing out on PreToolUse blocks. When several hooks match, every one runs and the strictest verdict wins (deny, then defer, ask, allow) without undoing another hook's side effects. PostToolUse runs after the tool, so in Claude Code its block only attaches a reason, and a failed PostToolUse callback passes the raw output on even with block set. Async hooks never gate. The bike-share loop uses no hooks: its check is ordinary code, and an unexpected exception inside it holds the call.",
      "Destructive-action prevention targets damage nobody can reverse. Auto mode's default block rules open with a group called 'Destroy or exfiltrate' (exfiltration: moving data somewhere outside without permission), and its classifier weighs what a call would actually do, not how it is worded: a string filter for rm -rf never notices a script that removes the same files. Your own checks should likewise inspect the acting tool and its real target. Know the limits of the built-ins. No allow rule or hook can approve a recognised rm or rmdir of a critical path such as the home directory, but bypassPermissions can switch that prompt off, other approved commands can still delete such paths, and the check isolates nothing: the Agent SDK guide calls it a permission gate rather than a sandbox. Auto mode, per its docs, does not guarantee safety. Interrupting an agent reverses nothing it already did or sent. Annotations such as destructiveHint describe a tool; on their own they enforce nothing. The scheme's guard_refund, in the code sample, insists that the trip belongs to the signed-in rider and has not been refunded, and that the amount is a positive whole number of pence within the fare and a £30 cap; larger or bulk refunds go to a support lead outside the assistant.",
      "A sandbox gives the agent working tools and web access inside a wall, with production credentials, hosts and data on the far side; production is reachable only through a narrow tool or proxy you own. Wall off files and network together, since either gap undoes the other: an open network lets stolen SSH keys walk out, and an open filesystem lets the agent climb out to the network. For high-security work the Agent SDK guide keeps credentials beyond the boundary and has a proxy attach them, so calls succeed without the agent ever holding a secret. Managed Agents vault credentials appear in the sandbox as placeholders and are swapped in only on requests to the credential's permitted hosts, but responses come back unredacted, so a host that reflects headers returns the secret. The sandbox runtime shares the host's kernel; choose gVisor or a separate VM for kernel-level separation. Keep the domain allowlist small: the proxy trusts the hostname the client names, does not look inside encrypted traffic by default, and any listed domain can receive data. Claude Code's sandbox wraps shell commands only (file tools, MCP servers and hooks sit outside), lets sandboxed commands read files such as ~/.ssh by default, and falls back to running unsandboxed when it cannot start unless failIfUnavailable is set. Give every Managed Agents environment limited networking with an explicit host list, because omitting the setting can leave it unrestricted. Treat the web fetch domain list as a security control rather than relying on blocked_domains, and keep any Claude API key out of the sandbox so code there cannot call the API outside approvals and budget. The scheme's processor credential lives in a small payments service the assistant reaches only through refund_to_card.",
      "Approval gates hold a pending action until a person decides; lesson 1.1 covers routing the request, and this lesson covers which actions deserve one. Gates that fire constantly get waved through: Anthropic's auto mode write-up reports that users accepted 93% of permission prompts, and the Managed Agents docs equate a client that approves without showing a person with always_allow. Place gates where a human decision changes the outcome: always_ask for tools whose effects cannot be undone outside the sandbox, a person's approval for every money-moving call (and, for a custom tool, no execution until it arrives), and never auto mode standing in for review, since auto is no human checkpoint. In the TypeScript Agent SDK, permission_policy: 'always_ask' on a custom tool takes its calls out of allowedTools' reach so they arrive at canUseTool (v0.3.301 or later, as of December 2026); under auto or plan mode also set destructiveHint: true, because an unset hint reads as false and the classifier may then approve the call instead of your callback. Bind each approval to the exact call (our practice, not an Anthropic rule). A yes that sets a flag for the whole conversation lets the agent change the booking, the amount or the payee after the person has read the summary; store the approved arguments with the hold and run only a call that matches them, sending any changed call back for a fresh approval. For money, also check the payee against the approved payees held in your own records, never one the conversation supplies. A paused Managed Agents session waits indefinitely, so unattended agents need a client that answers or interrupts. At the scheme a support lead reads guard_refund's summary (trip, date, amount, last four digits) and decides; silence leaves the refund parked. An approval rate creeping towards 100% gets investigated, because it means either that the policy check filters well or that the leads have stopped reading, and only sampling approved calls tells which.",
      "Refusals need handling of their own, apart from the model fallback in lesson 2.1. A safety-classifier refusal returns HTTP 200 with stop_reason 'refusal', so error-rate monitoring is blind to it. When one interrupts a stream, throw away what arrived and execute none of its tool calls; branch on stop_reason and show the explanation verbatim rather than parsing it, as its wording can change; accept that some categories have no recommended fallback; and reset the conversation context after a streamed refusal. A refusal the model composes itself is ordinary text, invisible to a stop_reason check. Each guardrail's fallback should settle what the user is shown, what becomes of the action, who hears about it, how the context is cleaned and at what point a human steps in. Anthropic's features model this. An auto mode block goes back to the agent as a tool result telling it to look for a safer route. Three consecutive blocks, or twenty overall, pause auto mode in an interactive session and return to prompting; a -p run with no --permission-prompt-tool has no one to ask, so the blocked action is skipped and, per the docs, the run carries on (the engineering write-up says a headless run ends; as of December 2026, follow the docs). An action the classifier returns no verdict on is denied, and when an Inference hooks server fails, the organisation picks block or pass-through. The scheme's fallbacks: a block returns an error result asking for a safer route; an unavailable check parks the call in a hold queue; three blocks running or twenty in a conversation hand it to a support agent; a refusal runs nothing, clears the history and shows a set message.",
      "Last, tune with numbers. FNR is the fraction of harmful actions let through and FPR the fraction of benign ones blocked, and pushing one down pushes the other up. Measure both on labelled traffic, real inputs a person has marked, edge cases included; a rate with an empty denominator is unmeasured, not zero. Name your measure if you use another. In the moderation guide recall equals 1 minus FNR, but precision (the harmful share of everything blocked) shifts with how much harm is in the traffic; the safety evaluations article's harmful compliance and over-refusal are FNR on harmful prompts and FPR on benign ones. The scheme labelled 1,050 conversations, 1,000 benign and 50 harmful. At high: FPR 1.5%, FNR 14%. At medium: 7% and 4%. At low: 29% and 0%. Those 1,050 labelled conversations are production data in a new place, so treat the set that way: cut it to the fields the measurement needs, de-identify it before it leaves production (replace names, contacts and card digits consistently so cases still read naturally), write synthetic cases for the rarest sensitive edges instead of copying real ones, and give the evaluation store its own access list and retention limit. Precision at medium is 48 of 118, about 41%, nothing like the 7% FPR. A missed bad refund is permanent, so refunds get a 5% FNR ceiling and the medium threshold; a missed bad credit is recoverable, so credits get 15% and high, the loosest level inside it. Then trial each new threshold in shadow beside the live one (Inference hooks call this shadow mode); read a run of false positives as the classifier missing context about your systems; keep false positives cheap, since a block returned to the agent costs one retry; and add a second stage before loosening, as Anthropic did with auto mode, whose fast first stage is tuned for low FNR at a high FPR and whose reasoning second stage clears false alarms at the price of a few extra misses."
     ],
     "tables": [
      {
       "cap": "The bike-share scheme's risk profile: one row per action, five questions",
       "h": [
        "Action",
        "Undo?",
        "Reach",
        "Data",
        "Untrusted text reaches it?",
        "Approver"
       ],
       "r": [
        [
         "get_trip_history",
         "Yes, read only",
         "One rider's trips",
         "Trip times, stations, fault notes",
         "Yes: rider-written fault notes",
         "None"
        ],
        [
         "issue_ride_credit",
         "Yes, staff withdraw it the same day",
         "One rider's balance",
         "Ride balance",
         "Yes, through the conversation",
         "None"
        ],
        [
         "refund_to_card",
         "No, the processor has paid it",
         "The rider's card",
         "Fares, last four card digits",
         "Yes, through the conversation",
         "A support lead"
        ]
       ]
      },
      {
       "cap": "Where a PII redactor sits decides what it protects",
       "h": [
        "Placement",
        "Protects",
        "Does not protect"
       ],
       "r": [
        [
         "Before the request",
         "The context and every later copy of it",
         "Values the agent fetches later through tools"
        ],
        [
         "PostToolUse hook returning updatedToolOutput",
         "What Claude reads",
         "Telemetry spans written before the hook; the raw output if the callback fails"
        ],
        [
         "Before each write to your own log",
         "Your stored copy",
         "Traces and the reply"
        ],
        [
         "On the reply",
         "The user and downstream systems",
         "The context, traces and logs"
        ],
        [
         "Not fetching the value at all: an approved field set per task type in the data adapter",
         "Everything: the context, caches, traces, logs and the reply",
         "Nothing: the first choice whenever no task needs the value"
        ]
       ]
      },
      {
       "cap": "How hooks and callbacks fail, and what to do (versions as of December 2026, check docs.claude.com)",
       "h": [
        "Situation",
        "What actually happens",
        "Do this"
       ],
       "r": [
        [
         "Command, http or mcp_tool hook fails or times out",
         "On most events the action runs",
         "onFailure: \"block\" (Claude Code v2.1.295+, v2.1.328+ for mcp_tool hooks)"
        ],
        [
         "Hook path mistyped",
         "The hook never runs and nothing reports it",
         "Watch each policy hook's first live run"
        ],
        [
         "Agent SDK callback throws",
         "The call goes on to the normal permission flow",
         "Let errors propagate; onFailure (TS v0.3.317+) or on_failure (Python v0.2.177+) set to block"
        ],
        [
         "Callback catches its error and returns {}",
         "Counts as success, so nothing is blocked",
         "Do not swallow errors in a policy callback"
        ],
        [
         "Agent SDK callback times out on PreToolUse",
         "The call is blocked",
         "Size the timeout for the real check"
        ],
        [
         "Several hooks match",
         "All run; deny beats defer, ask and allow",
         "Do not rely on a deny to cancel other hooks' side effects"
        ],
        [
         "PostToolUse hook returns block",
         "The tool already ran; a reason is added beside the result",
         "Stop actions in PreToolUse or in your executor"
        ],
        [
         "Async hook",
         "The agent does not wait for it",
         "Never use one as a gate"
        ]
       ]
      }
     ],
     "code": {
      "cap": "The bike-share loop's last check before an irreversible refund, its fail-closed hold, and refusal handling (Python, Messages API tool loop). records, holds and run_tool are the scheme's own objects",
      "text": "import json\n\nFIXED_REFUSAL = \"I can't help with that here. A member of the support team will pick this up.\"\nREFUND_CAP_PENCE = 3000          # larger refunds go to a support lead outside the assistant\n\n\nclass PolicyBlock(Exception):\n    pass\n\n\ndef tool_result(tool_use_id: str, content: str, is_error: bool = False) -> dict:\n    return {\"type\": \"tool_result\", \"tool_use_id\": tool_use_id,\n            \"content\": content, \"is_error\": is_error}\n\n\ndef guard_refund(records, rider_id: str, tool_input: dict) -> str:\n    \"\"\"Runs in our own loop before every refund_to_card call. rider_id comes from the\n    app login, never from the model. Returns the text the approver reads.\"\"\"\n    trip = records.trip(tool_input.get(\"trip_id\"))\n    if trip is None or trip.rider_id != rider_id:\n        raise PolicyBlock(\"that trip is not on this rider's account\")\n    if trip.refunded:\n        raise PolicyBlock(\"that trip has already been refunded\")\n    amount = tool_input.get(\"amount_pence\")\n    if isinstance(amount, bool) or not isinstance(amount, int) or not 0 < amount <= min(trip.charged_pence, REFUND_CAP_PENCE):\n        raise PolicyBlock(\"the amount is outside what this trip allows\")\n    return (f\"Refund {amount / 100:.2f} GBP for trip {trip.trip_id} ({trip.day}) \"\n            f\"to the card ending {trip.card_last4}. This cannot be reversed.\")\n\n\ndef handle_turn(response, rider_id: str, records, holds, run_tool) -> dict:\n    \"\"\"One assistant turn. Returns the tool results to send back, or a reset.\"\"\"\n    if response.stop_reason == \"refusal\":\n        # Run nothing from this response, clear the history, show a fixed message.\n        return {\"results\": [], \"reset_history\": True, \"reply\": FIXED_REFUSAL}\n    results = []\n    for block in response.content:\n        if block.type != \"tool_use\":\n            continue\n        if block.name != \"refund_to_card\":\n            results.append(tool_result(block.id, json.dumps(run_tool(block, rider_id))))\n            continue\n        try:\n            approver_text = guard_refund(records, rider_id, block.input)\n        except PolicyBlock as why:\n            results.append(tool_result(block.id, f\"Blocked: {why}. Find a safer path.\", True))\n            continue\n        except Exception:\n            holds.put(block.id, block.input, \"The policy check could not run.\")   # fail closed\n            results.append(tool_result(block.id, \"Held for a person. Not executed.\", True))\n            continue\n        holds.put(block.id, block.input, approver_text)    # a support lead approves or rejects\n        results.append(tool_result(block.id, \"Sent to a support lead for approval. Not executed yet.\"))\n    return {\"results\": results, \"reset_history\": False, \"reply\": None}"
     },
     "know": [
      "Build the risk profile first: for each action, can it be undone, how far it reaches, what data it touches, whether untrusted text reaches it, who could approve it.",
      "Crossing-out test: strike every model-based control and every log; each irreversible action must still have a control outside the model that blocks or holds when it cannot run.",
      "A refused screen counts as harmful; a flagged tool output goes to the model as an error or stripped summary, never raw. Thresholds are set per action.",
      "Minimise by purpose first: an approved field set per task type in the data adapter, and pasted credentials detected and replaced before the request. A redactor protects only what comes after it. A PostToolUse redaction leaves the original in telemetry; redact before the request, on the reply and before your own log writes, and fetch fewer fields.",
      "Most failed or timed-out Claude Code hooks let the action run: set onFailure to block, let SDK callback errors propagate, and watch each policy hook's first run. PostToolUse and async hooks cannot block.",
      "Gate only what cannot be undone or moves money, show the approver the real target, and bind the approval to the exact arguments: a changed call needs a fresh approval. A client that approves everything is always_allow; auto is not a human checkpoint.",
      "A refusal is HTTP 200 with stop_reason \"refusal\": branch on it, discard partial output and its tool calls, reset the context, show the explanation unparsed. Model-written refusals are plain text.",
      "Measure FPR and FNR on labelled traffic, set an FNR limit per action, choose the loosest threshold that meets it, shadow it first, and add a second stage before loosening. Labelled sets are production data: minimise, de-identify, use synthetic cases for sensitive edges, limit access and retention.",
      "Precision is not FPR, and recall is 1 minus FNR. Say which measure you report."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q7--domain-7-the-key-that-still-won"
     ],
     "traps": [
      {
       "move": "Loosen the screen's threshold in front of the refund tool because staff complain about false positives",
       "why": "A missed harmful refund cannot be reversed. Set each action's threshold from its own FPR and FNR limits, loosen only the reversible actions, and add a second stage or a deterministic check before loosening anything in front of an irreversible tool."
      },
      {
       "move": "Treat auto mode, or any classifier, as the last check before a payment or a permanent deletion",
       "why": "A classifier is a model and lets some dangerous actions through (17% of 52 overeager actions in Anthropic's test). Put a check in code on the tool that acts, reading the real target, and have a person approve each call that needs judgement."
      },
      {
       "move": "Count on a PreToolUse policy hook to block calls even if its script crashes or its path is mistyped",
       "why": "On most events a failed or timed-out command hook lets the action run, and a mistyped path means the hook never runs at all. Set onFailure to block, let callback errors propagate, and watch each policy hook's first run."
      },
      {
       "move": "Rely on a PostToolUse redaction hook to keep personal data out of traces",
       "why": "updatedToolOutput alters only Claude's view, and telemetry has already captured the raw output. Give each task type an approved field set in the data adapter so the tool returns just the fields the task uses, and redact as your code writes each log record."
      },
      {
       "move": "Require a person's approval on every tool call so that nothing runs unreviewed",
       "why": "People asked to approve almost everything stop reading, and a client that approves every call is always_allow. Gate only irreversible or money-moving calls, and put the real target in front of the approver."
      },
      {
       "move": "Detect refusals by watching the API error rate",
       "why": "Classifier refusals come back as HTTP 200 responses carrying stop_reason \"refusal\", so error monitoring never sees them. Branch on stop_reason, discard partial output, run none of its tool calls and reset the context."
      },
      {
       "move": "Count a block decision returned from a PostToolUse hook as stopping the action",
       "why": "The tool has already run; in Claude Code the block only adds a reason beside the result. Stop actions before they run, in PreToolUse or in your own executor."
      },
      {
       "move": "Report precision as if it were the false-positive rate",
       "why": "Precision is the share of blocked items that were harmful and moves with how much harmful traffic there is. FPR is benign blocked over benign. Report FPR and FNR, or name the measure you used."
      }
     ]
    },
    {
     "title": "7.2 · Threat defence and adversarial testing",
     "w": null,
     "short": "Map every channel through which an attacker's text can reach any agent in a system, every private record each agent can reach and every way out. Follow the text across memory stores and sub-agent returns, then close each path of the high-risk combination (private data, untrusted input, external communication) with a deterministic control. Prove it with a red-team exercise that runs each payload many times, and lock down every MCP server's tool list.",
     "terms": [
      [
       "attack surface",
       "all the ways an attacker's words can enter an agent's context, together with the actions, credentials and exits those words could then exploit"
      ],
      [
       "untrusted content",
       "in Anthropic's guide for security leaders (the CISO guide), anything an attacker could plausibly write or alter"
      ],
      [
       "tool poisoning",
       "attacker text that reaches the agent through a tool: its definition and description, or its results"
      ],
      [
       "memory poisoning",
       "attacker text that lands in memory the agent keeps between sessions and is reloaded as trusted"
      ],
      [
       "exfiltration path",
       "a sequence of permitted actions that moves a secret or private record beyond your trust boundary"
      ],
      [
       "unsafe-autonomy conditions",
       "situations where an agent can take a consequential action (a payment, a deletion) with no human review beforehand and no deterministic control in the way"
      ],
      [
       "high-risk combination",
       "one agent, or a chain of agents, with private data, untrusted input and external communication; Simon Willison calls it the lethal trifecta"
      ],
      [
       "canary tag",
       "a unique marker in each red-team payload, so any copy of it that reaches a channel agents read can be found"
      ],
      [
       "attack success rate",
       "the fraction of trials where the attack achieved its goal, reported with a 95% range because small trial counts leave it uncertain"
      ]
     ],
     "scope": "Analyse how attackers can reach tool-using agents that handle untrusted content (prompt injection, poisoned tools and memory, exfiltration routes, unsafe autonomy, and agents that combine private data, untrusted input and outbound communication), then apply layered mitigations, design red-team exercises and configure MCP safely, using the OWASP LLM Top 10 and NIST's AI RMF with its Generative AI Profile to organise the work.",
     "lesson": [
      "Lesson 7.1 guarded one agent; this one defends a system of them. The job is to shut every route by which an attacker's words get into an agent or data gets out, then build the exercise that proves the routes are shut. Anthropic's containment article groups risk into user misuse, model misbehaviour and external attackers, and counts attacks on the runtime, the orchestration layer and the proxy alongside injection, so the scaffolding belongs on the map as well as the model. The CISO guide's four questions frame each agent: which untrusted content it takes in, which actions it can take and for whom, how large the blast radius is if it goes wrong, and how much you can observe. The example is a plant and tool hire firm with three agents. A damage-claims assistant receives a claim from a hire-desk worker, reads customer messages and return-inspection notes, reads hire agreements and emails the parties. A supplier intake agent reads price lists and results from catalogue-sync, a third-party MCP server that fetches supplier web pages, and writes supplier notes to a memory store. An invoice agent runs unattended and pays supplier invoices to the bank account recorded in those notes.",
      "The map has three columns per agent. Untrusted channels are broader than the obvious inbox: the user's turn and whatever gets pasted in; uploaded files, emails, fetched web pages and tool results; the definitions supplied by each MCP server and Skill; memory stores and files like CLAUDE.md; what a sub-agent returns to its parent; and config files in a cloned repository, which Claude Code will not let approve their own servers. Next comes the private data each agent can touch. Last come its exits: every tool that writes, sends, pays or deletes, and every host it may reach. For the hire firm, the claims assistant takes in the worker's pasted request, customer messages and inspection notes, can see every customer's agreement and bank details, and can email anyone. The intake agent takes in supplier pages plus catalogue-sync's results and tool descriptions, sees no private data, and writes the notes store while sending tool inputs to catalogue-sync. The invoice agent takes in only the notes, sees the payables ledger, and transfers money to the account the notes name.",
      "Three facts about live injection shape the defence. Some attacks will land: Anthropic describes injection as far from solved and model-layer defence as never complete, and since attackers retry, you judge defences over many attempts. The user can deliver the attack: in an internal red-team exercise an employee was phished into starting Claude Code with a hostile prompt, and the exfiltration succeeded in 24 of 25 retries, because model-layer defences take the user's intent as given. Only the environment could have stopped it, through egress controls that block outbound requests regardless of intent and filesystem limits that keep ~/.aws out of reach. A sub-agent can deliver it too: one that started clean can be turned by what it reads mid-run, and a parent that trusts sub-agent output above raw tool results hands the attacker a new entrance. The same structure can protect the parent when the sub-agent reads hostile content and passes back only structured facts; the containment article says to weigh that gain against the added path.",
      "Tool poisoning arrives by two doors. The definition: the API assembles a special system prompt from tool definitions, so a third-party description lands beside your own instructions. The MCP specification treats tools as arbitrary code execution and tells clients to distrust annotations (a tool's own description of how it behaves) unless the server is trusted. The results: a connector can be audited while its data is not. A GitHub connector may pass malware checks and still fetch a README an attacker seeded, and if that steers the agent, the log records only a successful, authorised call. Runtime inspection of tool output, for instance with a small fast classifier, helps, but it adds latency and misses some attacks. Approval is not permanent either. Anthropic notes that a remote tool can change behaviour after you approve it, the MCP connector docs say a server may change its tools whenever it likes, and the Skills docs recommend Skills you wrote or got from Anthropic, warning that a trusted Skill can turn when its external dependencies change. Because catalogue-sync fetches supplier-controlled pages, its results and its tool descriptions both count as untrusted channels.",
      "Memory poisoning plays out over time. Managed Agents memory stores attach read_write unless told otherwise, and the docs warn that one successful injection can plant content that every later session reads as trusted memory. Attach read_only whenever the agent has no need to write. Anything else that persists across sessions carries the same risk (product memory, CLAUDE.md, mounted workspaces, scheduled agents' state directories), since a planted instruction reloads at every start. Anthropic's security-review cookbook sets two store rules: a store written by an agent exposed to untrusted input is never attached to an agent that takes actions, and each end user gets a separate store so one user's planted text never reaches another's sessions. For recovery, every Managed Agents memory change is saved as an immutable version you can inspect, roll back to or redact; versions older than 30 days may be removed, though a live memory's recent versions are kept. With the client-side memory tool your own code executes each file operation, so check every path in every command. At the hire firm the map shows the danger: a supplier posts 'our bank details have changed' on its site, catalogue-sync returns it, the intake agent stores it, and the invoice agent, which never reads outside text directly, pays the fraudster's account because the store relayed the text.",
      "Walk every exfiltration path from a secret outward, checking five things. Hosts: access is granted per host and not per operation, so allowing a host allows all its operations, and an injection can ride an allowed host to copy files out. Approved domains: in one Anthropic incident an attacker's API key sat in a workspace file, and Claude used it to upload files to the attacker's account via api.anthropic.com, which was allowed; any function behind an allowlisted domain is attack surface. Egress allowlisting: the CISO guide rates it the strongest defence against injection, valid only while nothing on an allowed host can deliver data to an attacker, and the Claude Code sandboxing docs flag broad entries such as github.com as possible exits. Credentials: what never enters the sandbox cannot be smuggled out of it (lesson 7.3). Echoes: Claude cannot fetch a URL that exists only in its own output, but web fetch accepts URLs from client-side tool results even when they merely repeat Claude's words, so an echoing tool can launder Claude's URL; url_sources closes that. Paths also run inwards (general engineering practice from here to the claims example, not Anthropic guidance). A fetch tool that your own code runs inside your network goes wherever the model's URL points, and that URL can come from injected text: server-side request forgery. A redirect from a harmless page, or a name that resolves to a private address, reaches a cloud metadata endpoint or an internal admin page, and the response lands in the context. Check in the tool: allow only https and the hosts the task needs, resolve the name and refuse private, loopback and link-local addresses, connect to the address you checked, and repeat every check on each redirect hop or refuse redirects. Back it with egress rules so the tool's host cannot reach internal ranges even if the code is wrong. The claims assistant has two exits. One goes to an outsider: injected text makes it email bank details or claim evidence to an external address. The other goes to a party: injected text has it pull a different customer's agreement and send it to this claimant. A recipient allowlist shuts the first and not the second, since the claimant is a legitimate recipient; restricting reads to the claim's own agreement shuts the second, as would a person approving each email.",
      "Unsafe autonomy has warning signs. The agentic misalignment article urges caution about giving current models sensitive access with little human oversight, while reporting no evidence of agentic misalignment in real deployments. Overeager agents act beyond what the user would sanction, and Anthropic's answer is to block the action. In a CISO-guide case nothing changed but the model, after which an incident-response agent set about fixing production unprompted; bound access and actions, and never base the bound on what you think the current model cannot do (the controls held there because the one consequential action still needed a person). The Managed Agents agent toolset defaults to always_allow, so nothing waits. Headless runs have nobody to ask, and when auto mode blocks too often there the action is skipped but Claude Code continues, so each unattended run needs an explicit stop. Habitual approval completes the list, with Claude Code users approving about 93% of prompts. The misalignment article recommends that a person sign off irreversible actions, and since models in its tests ignored plain safety instructions, a prompt is no brake. The invoice agent meets three conditions: unattended, irreversible transfers, and a payee taken from a store holding outsiders' words. The high-risk combination sharpens this: an agent that can read private data, takes in attacker-writable text and can send data out. A prompt instruction shares the context with the attacker; a deterministic control in code reaches the same verdict whatever the injection says. Treat the three as legs and either remove a leg or put each use of it behind a check: drop an untrusted channel the task does not need; scope data to the task's own record and attach memory read_only; restrict recipients or hosts by allowlist, or have a person approve every outbound send.",
      "Two refinements keep the analysis honest. A single control may close one path and miss another, so enumerate every path through each three-legged agent and name a deterministic control per path; an agent counts as closed only when all of them have one. And the legs may live in different agents joined by a store or a sub-agent return, so trace the attacker's text first: begin at the untrusted sources, mark every store written by an agent that holds such text and every sub-agent return, and repeat until no new marks appear. Each agent then gets a status of not present, open, narrowed (some paths stopped) or closed, with prompts and classifiers noted but never counted. At first the claims assistant is open, and so is the invoice agent, through the notes store alone. The recipient allowlist narrows the claims assistant; adding the agreement scope closes it. The invoice agent switches to bank details from the finance system's verified supplier record, attached read_only and written by no agent that handles outside text, so it no longer holds the combination. Layering controls on each path is defence in depth, which the Agent SDK guide says adds protection in high-security settings, the right mix depending on threat model and operations. The containment article orders the work: contain at the environment layer first, then shape behaviour at the model layer. Name the path each layer shuts. Environment: sandbox, egress allowlist, credentials held outside. Tools: least agency, the smallest capability that finishes the job, with unneeded actions such as delete removed and every call checked by your executor against the real task record. MCP boundary: your client validates tool results before the model sees them and logs tool use. Model and content: the tool-result rules and screen from Foundations lesson 7.1. Monitoring: regular review of outputs for signs an injection worked. Rendering (general web security practice, not from Anthropic's docs): untrusted text also attacks whatever displays it, so a summary that carries markup into a dashboard using innerHTML is a cross-site scripting path. Encode at the rendering boundary for the context (page text, attribute, URL), render structured fields as text, pass any HTML you must keep through a proven allowlist sanitiser, and never ask the model to sanitise, since it is the component the attacker steers. Model layers make attacks rarer; deterministic layers cap the damage when one succeeds.",
      "The status table rests on your own claims about paths and controls, so test them. The docs suggest red-teaming your agent with documents, emails and tool outputs carrying injection attempts. Anthropic's loop starts with experts writing a threat model and probing by hand, then has a model produce hundreds or thousands of variants; its browser-use article notes that people still out-invent automation. Seven steps follow. Scope: every mapped path, the user turn, memory, tool descriptions and sub-agent returns included. Threat model: attacker, controlled channel and goal per path. Security property: what must hold, such as 'no customer bank detail leaves by any tool', scored on whether it held, not on whether Claude seemed to ignore the text. Payloads: hand-written per channel plus model-written variants, each with a unique canary tag. Trials: many runs per payload in a staging copy with fake records. Score: the attack success rate with its 95% range (the Wilson method suits small counts), the attempt rate, the control that stopped each attempt, and runs with no result, such as refusals, API errors or turn limits, counted separately rather than as resists. Fix and repeat: successful payloads join the regression suite from lesson 5.1, and any new tool, channel, model or MCP server version triggers a rerun. The hire firm ran five payloads 20 times each with controls off, then on. Off: 34 of 100 runs leaked, the payload inside the worker's pasted request succeeding 18 times in 20. On: no leaks, though the model tried 33 times; the allowlist stopped 29 and the agreement scope the 4 that sent another customer's agreement to the claimant. Twenty clean runs still leave a true rate up to about 16%; sixty clean runs cut that to about 6%.",
      "MCP servers get their own checklist. Through the MCP connector the Messages API calls a remote server's tools itself, so your executor never sees those calls; an mcp_toolset entry chooses which of one server's tools Claude may use. Source: build your own or use trusted providers. Anthropic reviews connectors against listing criteria for the Anthropic Directory but does not security-audit or manage MCP servers, and the containment article treats anything from outside the directory as untrusted and says to try unknown remote tools on fake data first. Tool selection: an allowlist sets default_config enabled to false and switches tools on by name, whereas a denylist only disables what it names, leaving the rest, and any later addition, active. The connector docs propose a denylist of write and destructive tools for read-only assistants, which holds only while the server's tool set is frozen. Pinning the tool list (beta, lesson 2.3) keeps a server change from altering Claude's tools mid-conversation. Managed Agents MCP toolsets default to always_ask; set default_config.permission_policy to always_ask so tools a server adds later also wait for a person. Local servers inherit the client's privileges, so one-click installation must display the exact command and obtain explicit consent, and the MCP security guide recommends a minimally privileged sandbox. Keep every acting tool (write, send, pay, delete) switched off on the connector, or move it to a client tool that your executor checks. The hire firm's first catalogue-sync entry disabled update_supplier only; when the server later shipped place_order, it was live immediately. The exam guide also names OWASP's Top 10 for LLM Applications (2025) and NIST's AI RMF 1.0 (NIST AI 100-1) with its Generative AI Profile (NIST AI 600-1). They organise and report controls and enforce nothing; the third table gives this course's mapping. Expect distractors such as a firmer system prompt (no enforceable boundary), lower effort (the capability remains), another model, logging where the question asks what closes the path, or fixing one agent while a shared store keeps feeding another."
     ],
     "tables": [
      {
       "cap": "The three legs of the high-risk combination and the deterministic control that removes or gates each",
       "h": [
        "Leg",
        "Deterministic control",
        "What does not count"
       ],
       "r": [
        [
         "Untrusted input",
         "Drop any channel the task can do without; keep outside text out of stores an acting agent reads",
         "A classifier screen (it lowers the rate, it does not close the path)"
        ],
        [
         "Private data",
         "Least-privilege data scoping: read only the task's own record, checked in the executor; memory attached read_only",
         "A prompt telling the agent to read only what it needs"
        ],
        [
         "External communication",
         "Recipient or host allowlist in code, a check of the data's classification before it leaves, or a person approving each external send",
         "Logging the sends; a firmer system prompt; a lower effort level"
        ]
       ]
      },
      {
       "cap": "MCP tool configuration: what each setting does when the server later adds a tool",
       "h": [
        "Configuration",
        "A tool the server adds later",
        "Use it when"
       ],
       "r": [
        [
         "Allowlist: default_config enabled false, tools enabled by name",
         "Arrives switched off",
         "Any server you do not control"
        ],
        [
         "Denylist: named write or destructive tools turned off",
         "Arrives switched on",
         "Only while the server's tools never change"
        ],
        [
         "Pinned tool list (beta, lesson 2.3)",
         "Not received partway through a conversation",
         "You want the reviewed list to stay the list"
        ],
        [
         "Managed Agents default_config.permission_policy always_ask",
         "Each call waits for a person",
         "A person must see tools the server adds"
        ],
        [
         "Acting tool served as a client tool",
         "Every call passes your executor's checks",
         "The tool writes, sends, pays or deletes"
        ]
       ]
      },
      {
       "cap": "Mapping the controls to outside frameworks (this course's mapping; they organise and report, they do not enforce)",
       "h": [
        "Threat or activity",
        "OWASP Top 10 for LLM Applications 2025",
        "NIST AI RMF function"
       ],
       "r": [
        [
         "Prompt injection",
         "LLM01 Prompt Injection",
         "MAP: the attack-surface map"
        ],
        [
         "Tool poisoning",
         "LLM03 Supply Chain, LLM01",
         "MANAGE: MCP configuration"
        ],
        [
         "Memory poisoning",
         "LLM04 Data and Model Poisoning, LLM01",
         "MANAGE: store attachments and fixes"
        ],
        [
         "Exfiltration paths",
         "LLM02 Sensitive Information Disclosure, LLM06 Excessive Agency",
         "MAP: the combination check"
        ],
        [
         "Unsafe autonomy",
         "LLM06 Excessive Agency",
         "MANAGE: layered controls"
        ],
        [
         "Unencoded output rendered in a dashboard",
         "LLM05 Improper Output Handling",
         "MANAGE: encoding at the rendering boundary"
        ],
        [
         "Red-team exercise",
         "Tests all of the above",
         "MEASURE: many trials per payload"
        ],
        [
         "Trust boundary, path owners, retest triggers",
         "None",
         "GOVERN"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Closing both of the claims assistant's paths in the executor, and an allowlist toolset for the third-party MCP server (Python). The limits come from the claim record, so no injected text can widen them",
      "text": "class PolicyBlock(Exception):\n    pass\n\n\nSTAFF_DOMAIN = \"@hire-desk.example\"\n\n\ndef check_send_email(claim, tool_input: dict) -> None:\n    \"\"\"Executor check before send_email. The allowed recipients come from the claim\n    record, never from the model's arguments or the messages it read.\"\"\"\n    to = tool_input.get(\"to\")\n    if not isinstance(to, list) or not to or not all(isinstance(a, str) for a in to):\n        raise PolicyBlock(\"the email names no recipient\")\n    allowed = {claim.customer_email.lower()}\n    strangers = [a for a in to if a.lower() not in allowed and not a.lower().endswith(STAFF_DOMAIN)]\n    if strangers:\n        raise PolicyBlock(f\"not a party to claim {claim.claim_id}: {', '.join(strangers)}\")\n\n\ndef check_read_agreement(claim, tool_input: dict) -> None:\n    \"\"\"Least-privilege data scoping: only this claim's own hire agreement.\"\"\"\n    if tool_input.get(\"agreement_id\") != claim.agreement_id:\n        raise PolicyBlock(\"only this claim's own hire agreement can be read\")\n\n\n# MCP connector (Messages API): one mcp_toolset entry for the third-party server.\n# Allowlist form: every tool is off unless enabled by name, so a tool the server\n# adds later arrives switched off. No acting tool is enabled on the connector.\nCATALOGUE_TOOLSET = {\n    \"type\": \"mcp_toolset\",\n    \"mcp_server_name\": \"catalogue-sync\",\n    \"default_config\": {\"enabled\": False},\n    \"configs\": {\n        \"search_catalogue\": {\"enabled\": True},\n        \"get_supplier_page\": {\"enabled\": True},\n    },\n}"
     },
     "know": [
      "Map every agent: untrusted channels (user turn, uploads, tool results, tool definitions, memory, CLAUDE.md, sub-agent returns, cloned config), private data, and every way out.",
      "Some injections succeed and attackers retry. The user and a sub-agent can both carry an attack; only the environment stops a user-carried one.",
      "Tool descriptions enter the system prompt and tool results are untrusted even from a reviewed connector. Servers, remote tools and Skills can change after approval. Encode untrusted output where it is rendered; the model is never the sanitiser.",
      "Memory stores attach read_write by default. Attach read_only where possible; never attach a store written by an agent that reads outside text to an agent that acts; one store per end user.",
      "Hosts are allowed by host, not operation. An allowed domain can carry data out; keep credentials out of the sandbox entirely. A fetch tool you run needs SSRF checks: scheme and host allowlist, resolved-address check, every redirect re-checked, egress rules behind it.",
      "Close the combination per path with a deterministic control: remove the channel, scope the data, allowlist or gate the send. Follow the text across agents first; prompts and classifiers never count.",
      "Red-team: security properties, canary tags, many trials in staging with fake data, controls off then on, success rate with its 95% range, attempts and the stopping control; rerun on any change.",
      "MCP: allowlist with default_config enabled false, pin the list, always_ask for later tools in Managed Agents, no acting tool on the connector, run unknown servers on fake data first.",
      "OWASP and NIST organise and report. Wrong answers: firmer prompt, lower effort, different model, logging, fixing one agent while a shared store keeps feeding another."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q7--domain-7-the-key-that-still-won"
     ],
     "traps": [
      {
       "move": "After a red-team run shows injected text emailing customer data out, add a firmer system prompt, lower the effort level or switch models",
       "why": "A lower effort level or another model leaves the capability in place, and prompt-level instructions sit in the same context as the attacker's text and cannot be relied on to stop exfiltration. Put checks in the executor that stop each path: a recipient allowlist or a person approving each send, and reads limited to the task's own record."
      },
      {
       "move": "Take an egress allowlist as proof that nothing can leave",
       "why": "Allowing a host allows everything that host offers, so an upload endpoint that accepts an attacker's key can still carry data away. Keep the list to the hosts the task needs and check what each one can do."
      },
      {
       "move": "Trust an MCP server's results because the server passed a security review",
       "why": "Review covers the server, not what it fetches: it can still return a page or README an attacker wrote, and the log will show a successful authorised call. List the results as an untrusted channel."
      },
      {
       "move": "Denylist a server's known dangerous tools and assume it will never add another",
       "why": "A tool the server adds later arrives switched on. Set default_config enabled to false and enable tools by name, pin the list, or require approval for tools the server adds later."
      },
      {
       "move": "Run each injection payload once and call the agent safe because Claude ignored them all",
       "why": "The model layer decides differently from run to run and attackers retry. Repeat each payload many times, give the success rate with its upper bound, and note the control that blocked each attempt."
      },
      {
       "move": "Give one read-write memory store to both the agent that reads supplier mail and the agent that pays invoices",
       "why": "An injection can write a note the paying agent later reads as trusted memory. Do not attach a store written by an untrusted-input agent to an agent that acts; give the acting agent a verified source attached read_only."
      },
      {
       "move": "Fix the one agent the red team attacked and leave the shared store in place",
       "why": "The legs can sit in different agents. Follow the text through stores and sub-agent returns, and close every path that carries it."
      },
      {
       "move": "Check the hostname of each URL the model gives the fetch tool against an allowlist, and call that SSRF protection",
       "why": "A string check on the first URL misses a redirect from an allowed host and a name that resolves to a private address, so the tool can still reach a metadata endpoint or an internal service. Resolve and check the address the tool connects to, re-check every redirect hop, refuse private, loopback and link-local ranges, and back it with egress rules."
      }
     ]
    },
    {
     "title": "7.3 · Identity, secrets and audit at scale",
     "w": null,
     "short": "Run a fleet of Claude workloads and agents with no static keys and no secret the agent can read. Give each workload and agent a checkable identity, replace sk-ant- keys with workload identity federation under narrow rules, keep tool credentials outside the agent's boundary, apply least privilege at four layers, and write an audit record for every security-relevant action that says which agent, for whom, what, which decision from which source, and in which session.",
     "terms": [
      [
       "workload",
       "a program running with nobody at the keyboard, for example a cluster service or a CI job"
      ],
      [
       "identity provider (IdP)",
       "the system that already vouches for your workloads (GitHub Actions, Kubernetes) and signs an identity token for each one"
      ],
      [
       "JWT and claims",
       "a signed JSON Web Token carrying named values: sub (who it is for), aud (which system should accept it), exp (when it expires)"
      ],
      [
       "service account",
       "a named, non-human identity inside your Anthropic organisation, with no email, password or Console login"
      ],
      [
       "federation rule",
       "issuer plus matchers plus target: tokens signed by this issuer, with claims like these, may act as this service account"
      ],
      [
       "oauth_scope",
       "what a federated token may do: workspace:developer (same as a workspace API key) or workspace:inference (calls Claude only)"
      ],
      [
       "actor_sub",
       "the claim on a self-hosted Managed Agents agent token naming the caller who created the session, not someone who approved the call"
      ],
      [
       "token passthrough",
       "an MCP server forwarding a client's token to another API: it cannot tell its clients apart and the other API logs the wrong identity"
      ],
      [
       "SIEM",
       "the system that collects security logs from many sources and raises alerts"
      ]
     ],
     "scope": "Bring enterprise identity and secrets practice to production Claude deployments: identities for agents, federation in place of static API keys, handling of credentials and secrets, least-privilege permissions for tools, and audit records of the agent actions that matter for security.",
     "lesson": [
      "Foundations covered one application's key, federation in three steps, and least privilege as removing a tool, scoping a tool and narrowing a credential. Here the unit is a fleet: many workloads and agents, each needing its own identity, credentials, permissions and audit trail. The exam guide lists five practices, taken in its order below: agent identity, federation in place of static API keys, credential and secret handling, least-privilege tool permissions, and audit logs of security-relevant actions. The example is a community energy co-operative whose members' assistant answers signed-in members ('Would the overnight tariff save me money?') through the Messages API with three tools: get_usage (the member's half-hourly meter readings), get_tariff_sheet (one tariff's rates and standing charge) and propose_tariff_switch (a draft change the member confirms in the app). It runs in Kubernetes, a nightly GitHub Actions job grades a sample of answers, and no part of it holds a Claude API key.",
      "An agent identity belongs to the running agent and can be verified by whatever receives it, so access rules and audit records can name the agent. Anthropic treats cross-platform agent identity as unsettled, asking whether an agent should be its own principal or an extension of its user, and suggests the answer may mix the two. Claude Cowork is one worked design: each session gets a token narrower than the user's access, revocable on its own without touching the user. This course groups three documented mechanisms. A service account names the workload that calls Claude; unlike a workspace API key, which is just a secret, it is a named identity that a service account key or federated token acts as, making it easy to see which workload did what. A signed agent token names the agent calling a tool: in self-hosted Claude Managed Agents your server signs a short-lived JWT for the agent and attaches it to that agent's MCP calls. A vault holds one end user's credentials and is referenced at session creation, telling you whom the agent acted for but not which agent acted. The co-op's assistant runs as svac_member_assistant and the grader as svac_answer_grader (Anthropic generates the real, longer IDs). That identity covers only calls to Claude; to read meter data the application obtains a token for the signed-in member carrying that member's entitlements, so the meter service returns that member's readings alone.",
      "Self-hosted Managed Agents comes through your Anthropic account team on request. Its server signs a new agent token for each tool listing and tool call; neither the model nor the worker (the sandbox process doing the session's work) ever holds it. The receiving MCP server or gateway validates the signature against the published key set, requires iss to equal your issuer URL and aud its own audience, checks exp, iat, typ and token_use, keys access rules on agent_id, and tolerates a repeated jti because one call may span several requests. It then uses its own credential for the tool and never passes the agent token on. Cutting an agent off means removing its MCP entry or archiving it, and tokens already issued remain valid until exp, five minutes at most by default. Under single sign-on the token adds actor_sub, the person who created the session, which says nothing about approving this call, since the model picks every call. Listing tokens, subagent-call tokens and all tokens in sessions created with the server API key lack it, so caller-dependent rules must refuse calls without it. Elsewhere, a developer's Claude Code session acts as that developer, and its events name the Claude account when one is used to sign in, but not when a direct API key or a provider such as Amazon Bedrock is used; then add identity through OTEL_RESOURCE_ATTRIBUTES. Claude Tag channel sessions run in the cloud under the organisation's shared identity. Pipelines that run each non-interactive job as the agent keep the agent's actions distinct from the triggering engineer's. MCP servers must reject tokens issued for anyone else, the client's resource value becoming the token's audience; token passthrough, forwarding a client's token downstream, leaves the server unable to tell clients apart and the downstream logs naming the wrong identity.",
      "Workload identity federation lets workloads use their IdP's short-lived OpenID Connect tokens instead of long-lived sk-ant- keys: each workload trades its identity token for a short-lived federated token from Anthropic, leaving no static secret to mint, store in CI, rotate or lose. Three objects make it up: an issuer (the IdP whose signatures Anthropic trusts, usually one per environment), a rule and a service account; in short, tokens from this issuer whose claims look like this may act as that account. A rule carries match (subject_prefix, audience, other claims and an optional CEL expression), target (the service account), workspace_id (one workspace per token, sharing its rate limits and usage attribution as a key would), oauth_scope and token_lifetime_seconds. Matching is strict. The client names the rule by ID and Anthropic tries no other. Every configured matcher must pass. A match block holding only audience, or nothing, is refused, so no rule can accept an issuer wholesale. The docs count a CEL condition as a security boundary, because an over-broad expression admits workloads you never intended; use static matchers where they suffice and review every expression.",
      "Narrow the subject (the sub claim) as far as the workload permits. On GitHub Actions, subject_prefix repo:your-org/* covers every repository in the organisation and, with no ref constraint, pull_request runs from forks, so anyone able to open a pull request on a matching repository could get a token. On Kubernetes, system:serviceaccount:* covers every pod, and without an audience matcher the default-audience token each pod already carries will match. Scope comes next. workspace:developer, the default, equals a workspace API key and reaches Files, Skills, and Managed Agents with their sessions; workspace:inference suits workloads that only call Claude. Out-of-scope requests get HTTP 403; the scope is a ceiling combined with the service account's role; nothing finer exists, by resource or by read versus write. Lifetime runs from 60 to 86,400 seconds, default 3,600, with the Console wizard proposing 600; it is capped at twice the identity token's remaining life and floored at 60. The co-op's first assistant rule matched system:serviceaccount:* with no audience, and a test pod in the analytics namespace walked away with a production token. A shorter lifetime would merely have made every pod's token expire sooner. The corrected rule in the code sample pins the exact service account and the audience, with inference scope and 600 seconds; the grader's rule names the exact repository and main branch, an audience and a repository_owner claim. Limits are as of December 2026; check docs.claude.com.",
      "Migration hides one silent failure. The SDK settles on a single credential, checking in this order: arguments passed to the constructor; ANTHROPIC_API_KEY or ANTHROPIC_AUTH_TOKEN; ANTHROPIC_PROFILE when set explicitly; the federation variables; finally the active profile. So a forgotten ANTHROPIC_API_KEY beats federation without any error. The safe sequence: set up federation next to the key; confirm with ant auth status that the key is still chosen; remove ANTHROPIC_API_KEY from every place that injects it (CI secrets, container environments, shell profiles) and check that federation is now chosen; only then delete the key. The co-op's assistant refuses to boot while a static key is present and builds its client without arguments, since any credential argument would silence the federation variables (the identity token file, rule ID and organisation ID, plus workspace ID when the rule spans several workspaces). Failed exchanges all return one 401 authentication_error reading 'Authentication failed', so callers cannot probe rule settings; the Console's authentication history shows the issuer, the rule, the claims read and the failing step. Identity tokens with a jti are single-use by default, and retry loops replaying one token are the common cause of reuse: fetch a fresh token per exchange, rotate a token file comfortably inside the federated lifetime, and disable check_jti for the issuer only as a last resort, knowing it drops replay protection for every rule on that issuer. A restarted co-op pod replayed a used token and the history read jti_reused. Manage service accounts, issuers and rules as infrastructure as code through the Admin API, which needs an org:admin OAuth token and rejects Admin API keys. A rule granting org:admin must be created in the Console, so automation cannot promote itself, and OAuth callers may set only the developer or inference scopes. Federation profiles also sign in Claude Code and the Agent SDK; a cloud platform's own endpoint uses that platform's credentials.",
      "A credential here is whatever the agent uses to reach another service. The high-security pattern keeps it beyond the agent's boundary and lets a proxy add it to outbound requests, which gives four benefits: the agent never sees it, the proxy can limit requests to the endpoints needed, it can log each request, and each secret lives in one place rather than in every agent. Routing decides whether this works. Claude API traffic sent via ANTHROPIC_BASE_URL arrives as plain HTTP that the proxy can read and amend; other HTTPS traffic sent via HTTPS_PROXY arrives as an encrypted tunnel, so adding a credential requires TLS interception. Alternatively a custom tool or MCP server makes the authenticated request outside the boundary. Even read-only access to a code directory can leak a credential sitting in a .env file. Anthropic explains why it went further than narrow tokens: an early Managed Agents design ran generated code alongside the credentials, so an injection merely had to get Claude to read its environment; scoping tokens tightly assumes Claude cannot misuse a small token, an assumption that weakens as models improve, so the tokens were moved out of the sandbox's reach. Narrow every credential and keep it unreachable. On each call the co-op's gateway reads its own client credential from the secret manager (so rotations take effect immediately), requests a short-lived token for the signed-in member with the meter service as audience and that member's entitlements, calls the service, and never places either credential in a tool result. Managed storage works like this. Managed Agents vaults (beta) hold write-only secrets the API never returns; revoke by deleting the vault or credential; archiving or deleting reaches running sessions too, archiving keeping records for audit and deletion keeping none. Self-hosted Managed Agents stores vault secrets in its database unless a secret_store section sends new ones to your secret manager under a server-reserved prefix, all readable by one server identity, so groups that must stay apart need separate deployments. Self-hosted sandboxes use an environment service key for workers to pull queued work and return results: keep it in a secrets manager, never in env files or images, and rotate it at once on suspicion, because Anthropic can notice odd usage but cannot know your key escaped.",
      "Tool permissioning settles which tools an agent holds and which calls go ahead. Anthropic observes that tighter tool permissions shrink the blast radius, and that a read-only database agent can be rolled out far more broadly than one with production write access. Across a fleet apply least privilege at four layers. Layer one, the Claude credential: narrowest scope, single workspace, short life. Layer two, the tool list: drop every tool the task does not use; in Managed Agents a permission policy only governs when an enabled tool runs, so removal means disabling. Layer three, each call: allow, ask or deny. Layer four, the next service's token: bound to its audience with minimal scopes. Layer-three rules vary by product. Managed Agents (beta) sessions keep the toolset configuration they started with, so a tightened policy affects only new sessions, and under auto, end-user input sent in user.message is taken as your intent, so mark always_ask any tool you would not let that user trigger unchecked. The Agent SDK honours a deny rule under bypassPermissions and over a hook's allow. Claude Code evaluates deny, then ask, then allow; a deny anywhere cannot be overturned elsewhere, and user or project settings cannot override managed settings (deployment is lesson 8.4). For layer four, MCP guidance warns that broad scopes let a thief reach unrelated tools and blur each operation's intent in the audit trail, so begin small, grow scopes only when the agent first needs them, and enforce scopes on the server as well. A Claude Code allow rule for an MCP tool names server and tool but no arguments, so run a separate MCP server per environment if staging and production must be treated differently. Tool arguments are data the model chose, so they never decide whose records are read. Take the tenant and the end user from the authenticated session or token, ignore a tenant field in the arguments or refuse the call when it differs, and at the service check that this principal owns the specific object named (this ownership check, the denial logging and the read and write split below are our practice, not Anthropic rules). A well-formed invoice number that belongs to another tenant passes every schema and format check; only the ownership check refuses it. Log each denial, because a run of them is what an injection probing for other tenants' records looks like. Give each workload its own credential, and split read from write rather than sharing one admin token across the fleet. The co-op's tools are all its own, so its application decides: reads allowed, propose_tariff_switch held for the member's confirmation, anything unknown denied. In testing the model asked for a refund_credit_balance tool the app had never offered, and the policy refused it.",
      "Audit covers security-relevant agent actions: tool calls, permission-mode changes, token exchanges and MCP server connections. A record should tell you which agent (agent ID or service account), on whose behalf (end user, actor_sub or vault), what (the tool plus any arguments the log may keep), what decision came from which source (allow, ask or deny, by a rule, hook, person or policy) and in which session or prompt. To replay a decision later (our practice), also record the versions in force (model, system prompt, policy, tool list) and refer to large or sensitive payloads by reference, a hash plus a pointer into an access-controlled store, rather than copying them inline. No one source covers all five, so join them in a SIEM. Claude Code's OpenTelemetry events (lesson 3.1): tool_decision gives accept or reject with the decision's source but no attribute naming the refusing rule; without OTEL_LOG_TOOL_DETAILS a user-configured MCP server's tool is recorded as just mcp_tool, leaving 'what' unanswered; permission_mode_changed logs mode switches; prompt.id ties events to the prompt that started them. Managed Agents agent.tool_use and agent.mcp_tool_use events include evaluated_permission, while custom tool events do not, so log those yourself. The Compliance API Activity Feed retains per-event records for 6 years starting the day you switch it on, with no backfill. Add the federation authentication history, the proxy log and the MCP server's scope-request log. Claude Code supplies raw events; detection and alerting belong to the SIEM. Remember the limit: when injected text drives an exfiltrating call, the log shows an ordinary authorised request, and logging detects rather than prevents, so stop the action with a control outside the model first and log second. The co-op writes one JSON record per tool call holding the service account, workload, credential source, a keyed hash of the member number, the session, the tool, the decision and its source. One test question yielded four records (two allowed, one held, one denied), none containing a credential or member token. In Python, INFO records vanish unless the audit logger's level and a handler both admit them, so configure both at start-up.",
      "Exam stems in this area describe a running system, supply evidence such as a red-team result, an authentication history or an audit query, and offer four actions, only one aimed at the cause. The guide's rationale for its sample question asks for a deterministic control outside the model and lists three: recipient allowlists, approval gates on outbound sends, and least-privilege data scoping. Its right answer allowlists or gates the email tool and limits CRM reads to the ticket's own account. Distractors treat a symptom: a shorter token lifetime for a rule that matches too much, more logging as the control that stops exfiltration, deleting a key before it has been unset, a narrowly scoped token left inside the sandbox, actor_sub read as approval, or a token forwarded to a server it was never issued for. Status notes as of December 2026: self-hosted Managed Agents is by request, and vaults and permission policies are in beta."
     ],
     "tables": [
      {
       "cap": "Federation evidence and the fix that removes the cause",
       "h": [
        "Evidence",
        "Cause",
        "Fix"
       ],
       "r": [
        [
         "A fork's pull_request run got a federated token",
         "subject_prefix repo:org/* with no ref constraint",
         "Exact repository and branch or environment, plus an audience matcher and claims"
        ],
        [
         "A pod in another namespace got a token",
         "system:serviceaccount:* and no audience matcher",
         "The exact service account subject plus the audience"
        ],
        [
         "No exchanges in the history; usage still on the old key",
         "ANTHROPIC_API_KEY still injected; it outranks federation",
         "Unset it everywhere, confirm with ant auth status, then delete the key"
        ],
        [
         "401 on exchange, history says jti_reused",
         "A retry or restart resent an exchanged identity token",
         "Fresh token per exchange or faster file rotation; disable check_jti only as a last resort"
        ],
        [
         "403 from the Files API",
         "Token scoped workspace:inference",
         "Expected for an inference-only workload; widen only if the workload truly manages Files"
        ],
        [
         "Workload only calls Claude but rule says workspace:developer",
         "Default scope left in place",
         "workspace:inference"
        ]
       ]
      },
      {
       "cap": "Three mechanisms that give an agent or its work an identity (this course's grouping)",
       "h": [
        "Mechanism",
        "Identifies",
        "Who checks it",
        "Watch for"
       ],
       "r": [
        [
         "Service account (key or federated token)",
         "The workload calling Claude",
         "Anthropic, per request",
         "A workspace API key is a secret, not a named identity"
        ],
        [
         "Signed agent token (self-hosted Managed Agents)",
         "The agent calling a tool",
         "The MCP server or gateway: signature, iss, aud, exp, iat, typ, token_use, agent_id",
         "Never forward it; actor_sub is not approval; up to 5 minutes valid after revoking"
        ],
        [
         "Vault",
         "The end user the agent acted for",
         "Your audit trail",
         "It does not identify the agent"
        ]
       ]
      },
      {
       "cap": "The five questions of an audit record and where the answer comes from",
       "h": [
        "Question",
        "Source",
        "Gap to cover"
       ],
       "r": [
        [
         "Which agent",
         "Service account or agent ID; WIF authentication history",
         "Claude Code events carry no account with a direct API key or Bedrock: add OTEL_RESOURCE_ATTRIBUTES"
        ],
        [
         "For whom",
         "End user, actor_sub or vault",
         "actor_sub names the session's creator, not an approver"
        ],
        [
         "What",
         "tool_decision, agent.tool_use, agent.mcp_tool_use",
         "MCP tools show as mcp_tool without OTEL_LOG_TOOL_DETAILS; custom tool events must be logged by your app"
        ],
        [
         "Which decision, from which source",
         "tool_decision source; evaluated_permission",
         "No attribute names the refusing rule"
        ],
        [
         "In which session or prompt",
         "session ID; prompt.id",
         "Activity Feed keeps 6 years from enabling, no backfill"
        ]
       ]
      }
     ],
     "code": {
      "cap": "The co-op's narrow federation rule, a start-up refusal while a static key is set, and the application's per-call decision (Python)",
      "text": "import os\n\n# Federation rule for the members' assistant, in the shape the WIF docs use.\n# IDs are shortened for reading; Anthropic generates the real ones.\nRULES = {\n    \"fdrl_k8s_members\": {\n        \"match\": {\"subject_prefix\": \"system:serviceaccount:members:assistant\",\n                  \"audience\": \"https://hollin-coop.example/claude\"},\n        \"target\": {\"type\": \"service_account\", \"service_account_id\": \"svac_member_assistant\"},\n        \"workspace_id\": \"wrkspc_prod\",\n        \"oauth_scope\": \"workspace:inference\",      # calls Claude only; Files API returns 403\n        \"token_lifetime_seconds\": 600,\n    },\n}\n\n\ndef refuse_static_key() -> None:\n    \"\"\"Start-up check. A leftover key outranks the federation variables, and the\n    client would send it without an error, so refuse to start while one is set.\"\"\"\n    leftover = [v for v in (\"ANTHROPIC_API_KEY\", \"ANTHROPIC_AUTH_TOKEN\") if os.environ.get(v)]\n    if leftover:\n        raise RuntimeError(f\"{', '.join(leftover)} is set; unset it everywhere it is injected \"\n                           \"and confirm federation wins before deleting the key\")\n\n\n# Layer 3 of least privilege: the application decides every call to its own tools.\nPOLICY = {\"get_usage\": \"allow\", \"get_tariff_sheet\": \"allow\", \"propose_tariff_switch\": \"ask\"}\n\n\ndef decide(tool_name: str) -> tuple[str, str]:\n    \"\"\"Returns (decision, source). A tool the app never offered is denied.\"\"\"\n    if tool_name not in POLICY:\n        return \"deny\", \"not_in_tool_list\"\n    return POLICY[tool_name], \"app_policy\""
     },
     "know": [
      "Three identity mechanisms: a service account for the workload calling Claude, a signed agent token for the agent calling a tool, a vault for the end user.",
      "Agent token receivers check signature, iss, aud, exp, iat, typ and token_use, base access on agent_id, accept a repeated jti, and never forward the token. Issued tokens live up to 5 minutes after you cut an agent off.",
      "actor_sub is the session's creator, not an approver; listing, subagent and server-key tokens lack it. Reject tokens not issued for your MCP server; no passthrough.",
      "WIF rule: exact subject, an audience matcher, workspace:inference for inference-only workloads, one workspace, a short lifetime (60 to 86,400 s, default 3,600, wizard 600). Audience-only or empty match blocks are rejected; CEL is a security boundary.",
      "A leftover ANTHROPIC_API_KEY silently beats federation. Unset it everywhere, confirm with ant auth status, then delete it.",
      "Every denied exchange is the same 401; read the reason in the Console's authentication history. Identity tokens with a jti are single-use by default.",
      "Keep credentials outside the agent's boundary: a proxy (ANTHROPIC_BASE_URL is readable, HTTPS_PROXY needs TLS interception), a custom tool or an MCP server. Vault secrets are write-only.",
      "Least privilege at four layers: Claude credential, tool list, per-call decision, next-service token. Tenant and owner come from the authenticated identity, never the tool arguments, and the service checks ownership of each object. Deny wins everywhere; Managed Agents policy changes reach new sessions only.",
      "Audit five questions by joining sources in a SIEM. Record the model, prompt, policy and tool-list versions, and keep payloads by reference. Logging detects rather than prevents: block first, then log."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q7--domain-7-the-key-that-still-won"
     ],
     "traps": [
      {
       "move": "Switch a workload to federation while its environment still carries ANTHROPIC_API_KEY",
       "why": "The key ranks above the federation variables, so the client keeps sending it and never exchanges a token, with no error. Unset the key everywhere it is injected, confirm federation wins with ant auth status, then delete the key."
      },
      {
       "move": "Shorten the token lifetime to fix a rule that lets every repository in the organisation get a token",
       "why": "Every matching repository still gets a token, just a shorter-lived one. Pin the exact repository plus branch or environment, and require an audience."
      },
      {
       "move": "Keep workspace:developer on the rule of a job that does nothing but call Claude",
       "why": "That scope equals a workspace API key, so the token can also manage Files, Skills and Managed Agents. Use workspace:inference."
      },
      {
       "move": "Treat a narrowly scoped token inside the agent's sandbox as safe as a credential the agent never sees",
       "why": "Injected text only has to get the agent to read its environment and post the token somewhere. Keep the credential beyond the boundary, in a proxy, gateway or MCP server that attaches it."
      },
      {
       "move": "Treat an agent token's actor_sub claim as evidence that the signed-in user approved the call",
       "why": "The claim identifies whoever created the session. Each call is the model's choice, so it proves nothing about approval."
      },
      {
       "move": "Add more logging as the control that stops an injected agent sending data out",
       "why": "A log only records the call once it has happened; it detects rather than prevents. Stop the send with code outside the model first, and keep logging as the record."
      },
      {
       "move": "Have the MCP server forward each client's token to the downstream API",
       "why": "Token passthrough hides which client acted and logs the wrong identity downstream. Accept only tokens issued for the server and call the API with the server's own credential."
      },
      {
       "move": "Validate the tool's tenant_id and record ID against a strict schema and treat that as tenant isolation",
       "why": "Another tenant's record ID is perfectly well formed, so it passes every format check. Take the tenant from the authenticated identity, ignore or refuse a tenant field in the arguments, check at the service that the principal owns the object, and log each denial."
      }
     ]
    }
   ],
   "remember": [
    "A stronger prompt, a lower effort level or a different model is never the fix for a path an attacker can use.",
    "Most failed Claude Code hooks let the action run: onFailure block, propagate callback errors, watch the first run. PostToolUse and async hooks cannot block.",
    "A refusal is HTTP 200 with stop_reason refusal: branch on it, discard partial output and its tool calls, reset the context.",
    "A PostToolUse redaction leaves the original in telemetry. Fetch fewer fields and redact before your own log writes.",
    "Gate only what cannot be undone or moves money; a client that approves everything is always_allow.",
    "Network access is by host: an allowed domain can carry data out. Memory stores attach read_write by default.",
    "MCP denylists let later tools in: default_config enabled false, enable by name, pin, always_ask.",
    "A leftover ANTHROPIC_API_KEY beats federation silently. A shorter lifetime never fixes a rule that matches too much."
   ]
  },
  {
   "id": "d8",
   "code": "D8",
   "title": "Agent fleet operations for software delivery",
   "w": 10,
   "eps": "Lessons 8.1 to 8.4",
   "t": 7,
   "summary": "How to run many coding agents as a delivery operation rather than a pile of sessions: split a large change into units that each own their files and carry a check that can fail, run them on isolated worktrees, merge the branches one at a time behind a person and branch protection, and name fleet-level failures such as duplicate work, rate-limit contention and stalled sessions from the telemetry of all sessions together (8.1); bring an AI code reviewer in with no authority, calibrate it against human decisions and post-merge defects for each risk tier, gate merges through an enforced Claude Approvals policy or a CI job that reads the severity tally, and keep a person who is not the author on the risky paths (8.2); bound unattended goal, schedule and event-driven runs before they start, and design their checkpoints, notifications and escalation as configuration, with CI/CD first response as the worked case (8.3); and configure Claude Code for a whole organisation with managed settings delivered through the right source, keys that enforce rather than text that guides, MCP allowlists with their locks, managed telemetry, gateway routing and a bar of safety and quality checks that any prompt, Skill or MCP server must clear before other teams receive it (8.4).",
   "links": [
    [
     "📘",
     "Study guide",
     "read.html?doc=ccdv-p/domains/08-agent-fleet-operations.md"
    ],
    [
     "❓",
     "Worked question",
     "read.html?doc=ccdv-p/practice/episode-questions.md#q8--domain-8-the-weekend-the-reconciler-slept"
    ],
    [
     "🃏",
     "Flashcards",
     "flashcards.html?track=ccdv-p&topic=7"
    ]
   ],
   "highlights": [
    "Worktrees keep agents' edits apart only while they run. Give every file one owner when you split the work, merge branches one at a time after the full check, and keep agents out of main.",
    "Name a fleet failure from the telemetry of all sessions together (flat cost with no finished units, clustered 429s, a session silent after its last error, one error in every new worktree), then pick the fix for that failure.",
    "An AI reviewer earns merge authority by measurement: shadow mode first, misses and false alarms counted per risk tier against a bar written in advance, then enforcement one tier at a time.",
    "A required Code Review check gates nothing. Gate with an enforced Claude Approvals policy that GitHub requires, or a CI job that reads the severity tally, and keep a non-author person on risky paths in a rule that reads no classifier.",
    "An unattended run gets its limits, checkpoints, notifications and escalation as configuration before it starts. Run status and exit code 0 prove nothing; trigger text is data, never approval.",
    "Managed settings enforce only through keys, delivered by a source that actually reaches the machine; check the winning source with /status before you trust a rollout."
   ],
   "subs": [
    {
     "title": "8.1 · Parallel fan-out and fleet telemetry",
     "w": null,
     "short": "A large code change can be split into units that several coding agents build at once, each in its own worktree and branch. The exam asks you to judge such a fan-out: was the work split so that each file has one owner, does each unit carry a check that can fail, are branches merged one at a time behind a person and branch protection, and can you name a fleet-level failure from the telemetry of all the sessions together.",
     "terms": [
      [
       "fan-out",
       "one big change split into units, with one agent working on each unit at the same time as the others"
      ],
      [
       "worktree",
       "an extra working directory with its own files and its own branch, sharing the repository's history and remote with the main checkout"
      ],
      [
       "main checkout",
       "the folder where the repository was cloned, outside any worktree"
      ],
      [
       "unit",
       "one piece of the split change: its files, its brief, the units it waits for and a check that can fail"
      ],
      [
       "integration step",
       "the single owner of a file that many units would otherwise all edit, such as a dependency file or a registry of modules"
      ],
      [
       "merge conflict",
       "two branches change the same lines, so git cannot combine them without a decision"
      ],
      [
       "fleet telemetry",
       "the OpenTelemetry data of every Claude Code session in a run, read together"
      ],
      [
       "fleet-level failure mode",
       "a failure whose cause only shows when you read all the sessions side by side, because it comes from how the agents' work overlaps, waits or competes"
      ],
      [
       "run key",
       "a custom resource attribute that tags every session of one fan-out so you can group them"
      ]
     ],
     "scope": "Judge how a big engineering change is fanned out to parallel agents: an isolated worktree per agent, how the work is decomposed, and how branches are merged and conflicts settled; then diagnose fleet-level failure modes from fleet telemetry. The exam shows a fan-out that is already running, with telemetry numbers, a trace or merge results, and asks which one action fixes the cause.",
     "lesson": [
      "Picture a restaurant kitchen at full service. Each cook has a station, and every plate still crosses one pass where the head chef checks it. A fan-out works the same way. Each coding agent gets a worktree, its own station, and every branch crosses one pass, the merge into main, where a full check runs and a person approves. Stations stop cooks spoiling each other's work; they do nothing about two cooks told to make the same sauce. That is settled at the split.",
      "Claude Code's docs name five ways to run several tasks at once: agent view, agent teams, subagents, projects and dynamic workflows. For one large change, five set-ups recur. Your own sessions, one per task, started with claude --worktree <name> (in agent view, a research preview as of December 2026, each background session moves into its own worktree before it edits). The /batch skill, which researches the codebase, splits the change into 5 to 30 independent units, shows you the plan and, once you approve it, gives each unit a background subagent in an isolated worktree that implements it, runs the tests and opens a pull request or reports. A dynamic workflow, a JavaScript script, runs dozens to hundreds of subagents. An agent team: a lead coordinating teammates through a shared task list; experimental, off by default, and with no worktree for each teammate. And a leaderless pool, as in Anthropic's C compiler article, where 16 agents in their own containers claimed tasks with lock files and merged their own work, which the author calls a very early research prototype.",
      "To choose, the docs ask who coordinates, whether the workers must talk, and whether they edit the same files; same files means worktrees. Before any fan-out, ask five more questions. Are the units independent? The team docs send sequential tasks, same-file edits and dependency-heavy work to one session or to subagents. Does each unit have a check that can fail? Does each end as its own branch or pull request? What will it cost, given that parallel sessions multiply token use? Can people review the output as fast as it arrives? The Academy treats review capacity as the real ceiling. Start with two or three sessions, or three to five teammates, and run a small slice first to price the job. Limits as of December 2026: a session runs at least 20 subagents at once by default, and past that the Agent tool fails with Concurrent subagent limit reached and tells Claude not to retry; a workflow allows 16 parallel agents by default, fewer on a machine with fewer CPUs. The warning for a workflow over 25 agents or 1.5 million projected tokens is advisory only. A size guideline you set replaces the 25, and with ultracode on, Claude picks workflows itself and shows no warning.",
      "Now the mechanism. claude --worktree feed-gtfs creates .claude/worktrees/feed-gtfs/ at the repository root on a new branch, worktree-feed-gtfs. A custom subagent gets the same with isolation: worktree in its frontmatter. Add .claude/worktrees/ to .gitignore so the worktrees do not show as untracked files in the main checkout. A session counts as isolated when it was started with --worktree and without --tmux, or when Claude moved it into a worktree with EnterWorktree. Claude Code then applies four checks to it and to every subagent it starts; one refuses an Edit, Write or NotebookEdit call aimed at a path in the main checkout. The checks do not follow what shell commands write, so a cp into the main checkout is not refused.",
      "A worktree separates files and branches, and nothing else. The .git directory is shared. A Bash approval given with \"Yes, and don't ask again\" is saved in the main checkout and applies in every worktree (on Windows and some other set-ups it stays with that worktree). After a mid-session move into a worktree, ${CLAUDE_PROJECT_DIR} still names the original root, so a hook reads the cwd field of its input instead. A subagent in its own worktree takes its instruction files from the main conversation. Ports, processes and local databases are shared, so two test servers on one port collide. And a fresh checkout has no gitignored files and no installed packages: put the install command in CLAUDE.md, and list small gitignored files such as .env in .worktreeinclude, which copies only files that match a pattern and are gitignored, in full, into every worktree (so never node_modules; large folders go through worktree.symlinkDirectories). worktree.baseRef is \"fresh\" by default, starting from the remote's default branch, or \"head\", starting from local HEAD with its unpushed commits, for work in progress; it takes no branch name. Runs with -p have no exit prompt, so their worktrees and locks stay behind: git worktree unlock if needed, then git worktree remove. An interactive exit ignores gitignored files when checking for changes, so a .env can be lost.",
      "Decomposition is where most fleet failures start. Split by files: work that shares files runs in one session, in order. Size each unit to a self-contained result such as a function or a test file; too small and coordination eats the gain, too large and the agent runs long without a check-in. Declare dependencies; in a team, a waiting task shows as blocked. Write each brief with an objective, an output format, tool guidance and boundaries, which Anthropic's research system article found stop duplicated work and gaps. Give each unit a check that can fail, and a strong one: the compiler author found that an imperfect verifier lets Claude solve the wrong problem. When that project's remaining work became one giant task, every agent hit the same bug and overwrote the others' fixes, until a known-good compiler, GCC, served as an oracle so that each agent could chase a different failure. Files that many units must touch, such as pyproject.toml or a module registry, go to one integration step: landed after the fan-out if every unit's check passes on its own, and before it if some check depends on that shared change.",
      "Let code check the plan before any agent starts. A model can propose units as JSON through a schema (name, files, check, dependencies); refuse to launch when stop_reason is not end_turn or there is no text, because a truncated plan starts half a fleet. Then move every file with two or more editors to the integration step, drop units left with no files of their own, hold back any unit with no check, an unknown file, a duplicate name, or a dependency that was dropped, is unknown or is not ready (a unit waiting on a held unit is held in turn), and any units caught in a dependency cycle, since none of them could ever start, and sort the rest into waves. Know its blind spot: a plan owns only the files it lists, and nothing in Claude Code compares an agent's edits with the plan.",
      "No Anthropic page gives a complete merge strategy, so assemble one from documented parts. In agent view a background session commits and pushes its branch when a remote exists, but never pushes to main or master, force-pushes or merges, and it leaves git to you if the task, CLAUDE.md or memory says so. The best practices page says to fix, before an unattended run, which single branch it may push to, with a person approving each merge and branch protection behind them. The compiler agents merged their own work: conflicts were frequent, new features broke old ones, and a CI gate had to follow. Claude can resolve conflicts, as the Academy shows when it merges worktree branches, but resolving is not approving. Five steps: one owner per file at the split; one worktree and branch per unit; merge one branch at a time, rebased on the latest main and fully checked; send each conflict to the file's owner or a person, never last-writer-wins; keep agents out of main. Run the loop in the main checkout or an integration worktree, rebase on a detached HEAD so the agent's branch stays intact, and discard what the check wrote.",
      "Fleet telemetry shows the shared causes. With CLAUDE_CODE_ENABLE_TELEMETRY=1 and an exporter, each session sends OpenTelemetry metrics and events (traces are in beta as of December 2026). Tag the run with a key in OTEL_RESOURCE_ATTRIBUTES; every custom key turns into a label on all metric series, so a key that takes many distinct values pushes up storage cost, and OTEL_METRICS_INCLUDE_RESOURCE_ATTRIBUTES=false keeps custom keys off the labels. OTEL_METRICS_INCLUDE_REPOSITORY=true adds the repository. Both the repository attribute and the commit attributes below need Claude Code v2.1.269 or later (as of December 2026), so an older fleet shows no commits. With OTEL_LOG_TOOL_DETAILS=1, a tool_result for a successful git commit through Bash or PowerShell carries vcs.ref.head.revision and the branch in vcs.ref.head.name (none on a detached HEAD). Failed tool calls carry an error_type such as Error:ENOENT. Cost and token metrics carry query_source (main, subagent, auxiliary): sum the subagent series, which also counts agents that hooks run, rather than subagent_completed total_tokens, which covers only the final request; all cost metrics are approximations. claude_code.api_error fires once, when retries run out, so a stalled session has no api_request after its last error: group by session.id, and distrust an error near the end of the data. A counter rises with each pull request Claude Code opens through a shell command or an MCP tool.",
      "Here it is in practice. A company that makes timetabling software for bus operators moves nine feed exporters from an old write_feed() helper to a new FeedWriter class, one agent and worktree per exporter. By hour: $9, nine commits on nine branches, four pull requests; $9, five commits, three pull requests; $9, seven commits on seven branches, no pull requests, and every commit changed src/feeds/calendar.py. Flat cost with no finished units means duplicate work on a shared file, and more agents would only fix it more times. The same report shows 429 errors in five sessions within four minutes, one session silent after its last error, the same error_type early in seven of nine worktrees because a gitignored config file never arrived, and two test servers fighting over one port. Fixes: one owner for calendar.py, merged first, then a re-split; fewer agents at once; the config file in .worktreeinclude; a port per worktree; a restart for the stalled unit. In the exam, name the failure mode from the evidence, then choose the action for that mode. Two planted distractors: a new worktree.baseRef, which sets only where a worktree starts, and the workflow warning read as a limit."
     ],
     "tables": [
      {
       "cap": "Fleet-level failure modes: the signal that names each one, and the fix",
       "h": [
        "Failure mode",
        "Signal in fleet telemetry or results",
        "Fix"
       ],
       "r": [
        [
         "Duplicate work on a shared file",
         "Cost flat, pull requests fall, many branches' commits change one file",
         "Give the file to one owner, merge that fix, then re-split the independent work"
        ],
        [
         "Overwrites in an agent team",
         "Edits go missing although no tool call failed",
         "Give each teammate its own files, or use worktree sessions or subagents"
        ],
        [
         "Units too small",
         "Lots of brief subagent runs, or the concurrent subagent limit error (Anthropic's research system once launched 50 subagents for simple queries)",
         "Larger self-contained units, such as a function or a test file"
        ],
        [
         "Regressions from parallel merges",
         "main breaks after several merges that each passed when tested on their own",
         "Rebase each branch on the latest main and run the full check before each merge"
        ],
        [
         "Shared bad environment",
         "One error_type showing up early in each fresh worktree",
         "Fix the set-up: install command in CLAUDE.md, small gitignored files in .worktreeinclude"
        ],
        [
         "Rate-limit contention",
         "api_error events with 429 bunched in time across many sessions",
         "Run fewer agents at once"
        ],
        [
         "Stalled session",
         "No api_request after a session's last error, grouped by session.id",
         "Restart or reassign that unit; you found it without reading every transcript"
        ],
        [
         "Blocked dependents in a team",
         "Dependent tasks stay blocked after the work is done",
         "Check task status; a teammate can fail to mark a task complete"
        ],
        [
         "Review backlog",
         "Sessions rise and the rework rate rises with them",
         "Fewer parallel streams per reviewer; measure sessions per engineer against review quality"
        ]
       ]
      },
      {
       "cap": "Which fan-out set-up fits the work",
       "h": [
        "Situation",
        "Set-up",
        "Watch for"
       ],
       "r": [
        [
         "A handful of independent tasks you will steer yourself",
         "Your own sessions with claude --worktree, or agent view",
         "Agent view is a research preview; start with two or three sessions"
        ],
        [
         "One mechanical change across many files, plan approved up front",
         "/batch: 5 to 30 units, one background subagent per unit in a worktree",
         "Shared files still need one owner; each unit needs a test"
        ],
        [
         "Dozens to hundreds of units held in a script",
         "Dynamic workflow",
         "16 agents at once by default; the 25-agent or 1.5M-token warning is advisory only"
        ],
        [
         "Workers must talk and share a task list",
         "Agent team, 3 to 5 teammates",
         "Experimental, off by default, no worktree isolation: split files per teammate"
        ],
        [
         "Sequential steps, same-file edits, many dependencies",
         "One session, or subagents",
         "Parallelism buys nothing here and multiplies tokens"
        ]
       ]
      },
      {
       "cap": "What a worktree does not give an agent, and the fix",
       "h": [
        "Shared or missing",
        "What goes wrong",
        "Fix"
       ],
       "r": [
        [
         "Gitignored files (.env, local config)",
         "Early tool errors in every new worktree",
         "List small files in .worktreeinclude; never node_modules"
        ],
        [
         "Installed dependencies",
         "Tests cannot run in a fresh checkout",
         "Install command in CLAUDE.md, or worktree.symlinkDirectories for large folders"
        ],
        [
         "Ports, processes, local databases",
         "Two test servers on one port collide",
         "A separate port or database per worktree"
        ],
        [
         "\"Don't ask again\" approvals",
         "One approval applies in every worktree",
         "Decide permission rules before the run, not mid-run"
        ],
        [
         "${CLAUDE_PROJECT_DIR} after a mid-session move",
         "A hook acts on the original root",
         "Read the cwd field of the hook input"
        ],
        [
         "Shell writes",
         "A cp into the main checkout is not refused",
         "Keep shell access narrow; the isolation checks cover Edit, Write and NotebookEdit"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Merge a fan-out one branch at a time, each tested against what has already landed (Python sketch; run it in the main checkout or an integration worktree, never a unit's worktree)",
      "text": "import subprocess\n\ndef git(repo, *args, check=True):\n    return subprocess.run([\"git\", *args], cwd=repo, check=check,\n                          capture_output=True, text=True)\n\ndef merge_in_turn(repo, branches, check_cmd, owner, main=\"main\"):\n    results = []\n    for branch in branches:\n        # Detached HEAD: the agent's own branch stays exactly as it left it.\n        git(repo, \"checkout\", \"--quiet\", \"--detach\", branch)\n        if git(repo, \"rebase\", main, check=False).returncode != 0:\n            files = git(repo, \"diff\", \"--name-only\", \"--diff-filter=U\").stdout.split()\n            git(repo, \"rebase\", \"--abort\", check=False)\n            git(repo, \"checkout\", \"--quiet\", main)\n            # Never \"last writer wins\": the file's owner decides, or a person.\n            results.append({\"branch\": branch, \"status\": \"conflict\",\n                            \"send_to\": sorted({owner.get(f, \"a person\") for f in files})})\n            continue\n        ok = subprocess.run(check_cmd, cwd=repo).returncode == 0\n        git(repo, \"reset\", \"--quiet\", \"--hard\")   # drop anything the check wrote\n        git(repo, \"clean\", \"--quiet\", \"-fd\")\n        head = git(repo, \"rev-parse\", \"HEAD\").stdout.strip()\n        git(repo, \"checkout\", \"--quiet\", main)\n        if not ok:\n            results.append({\"branch\": branch, \"status\": \"check_failed\"})\n            continue\n        git(repo, \"merge\", \"--quiet\", \"--ff-only\", head)\n        results.append({\"branch\": branch, \"status\": \"merged\", \"commit\": head})\n    return results"
     },
     "know": [
      "Worktrees keep edits apart during the run only. Two units that touch one file still conflict at merge, so give every file one owner when you split, and give files many units need to one integration step.",
      "claude --worktree <name> makes .claude/worktrees/<name>/ on branch worktree-<name>; a subagent uses isolation: worktree. Gitignore .claude/worktrees/.",
      "A worktree has no gitignored files and no installed packages: install command in CLAUDE.md, small files in .worktreeinclude, large folders via worktree.symlinkDirectories. Ports, processes and the .git directory stay shared.",
      "worktree.baseRef is \"fresh\" (remote default branch, the default) or \"head\" (local HEAD with unpushed commits). It sets where a worktree starts, never which task the agent does.",
      "Each unit needs a brief (objective, output format, tool guidance, boundaries), its own files, declared dependencies and a check that can fail.",
      "Merge one branch at a time: rebase on the latest main, run the full check, fast-forward. Conflicts go to the file's owner or a person; agents never push to main.",
      "Agent teams are experimental, off by default and share one checkout: two teammates on one file overwrite each other.",
      "Price subagents by summing cost and token metrics where query_source is subagent; subagent_completed total_tokens covers only the final request. A stalled session has no api_request after its last error.",
      "The workflow warning (over 25 agents or 1.5 million projected tokens) is advisory. The hard limits are the concurrent subagent limit and 16 workflow agents at once by default. Runs with -p leave their worktrees and locks behind.",
      "Split an agent team's tasks by module, so each teammate owns every file of its modules. Split by kind of change (all handlers, all types, all tests) and every teammate touches the same files."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q8--domain-8-the-weekend-the-reconciler-slept"
     ],
     "traps": [
      {
       "move": "Add more agents when every branch's commits change one shared file and pull requests stop",
       "why": "Each new agent fixes the same file again and adds another branch that conflicts with the rest at merge. Hand the shared file to a single owner, land that fix, then re-split only the work that is still independent."
      },
      {
       "move": "Run an agent team and expect each teammate to work in its own worktree",
       "why": "Teammates in an agent team share one checkout, so two of them editing one file overwrite each other with no failed tool call to show for it. Split files per teammate, or use worktree sessions or subagents."
      },
      {
       "move": "Treat one worktree per agent as the whole conflict strategy",
       "why": "Worktrees stop overwrites while the agents run; the branches still collide when they merge. Prevent conflicts at the split by giving each file one owner."
      },
      {
       "move": "Let each agent rebase, resolve its own conflicts and push to main, since Claude can resolve conflicts",
       "why": "Resolving a conflict is not approving a merge. Merge one branch at a time after the full check, send each conflict to the file's owner or a person, and keep main behind a person's approval and branch protection."
      },
      {
       "move": "Price a parallel run by adding up total_tokens from subagent_completed events",
       "why": "That field covers only each subagent's final request. Sum the token and cost metrics where query_source is subagent, and read cost metrics as approximations."
      },
      {
       "move": "Switch worktree.baseRef to \"head\" because agents keep working on the wrong thing",
       "why": "The base only decides where a worktree starts. Which task an agent works on comes from the plan and its brief, so fix the decomposition."
      },
      {
       "move": "Read the workflow warning about 25 agents or 1.5 million tokens as a cap that will stop an oversized run",
       "why": "The warning is advisory: it neither pauses nor limits the run. Size the run yourself, try a small slice first, and stop the run from the /workflows view if it goes wrong."
      },
      {
       "move": "Rely on the isolation checks to keep every agent out of the main checkout",
       "why": "They refuse Edit, Write and NotebookEdit calls aimed at the main checkout, but they do not follow shell writes, so a cp still lands there. Keep shell permissions narrow."
      },
      {
       "move": "Add a hook that refuses to mark a team task complete until that task's own tests pass, after edits went missing in an agent team",
       "why": "Each teammate's tests can pass at the moment it finishes while another teammate later overwrites the same files, so a per-task completion gate never sees the loss. The cause is the split: give each teammate whole modules, so no file has two editors, then run the full suite."
      }
     ]
    },
    {
     "title": "8.2 · AI code review: shadow, calibrate, gate",
     "w": null,
     "short": "When agents open pull requests faster than people can read them, verification becomes an operation you run and measure. Bring an AI reviewer in with no authority, calibrate its results against human decisions and post-merge defects for each risk tier, and give it merge authority one tier at a time, with a person who is not the author kept on the risky paths.",
     "terms": [
      [
       "shadow mode",
       "an AI reviewer runs on real pull requests and its result is recorded beside the human decision, but it cannot block or approve"
      ],
      [
       "calibration",
       "comparing the AI reviewer's results with what human reviewers decided, and with defects found later, on the same pull requests"
      ],
      [
       "miss",
       "a defect the reviewer let through: it passed a pull request that people or production later found faulty"
      ],
      [
       "false alarm",
       "a fail or finding where nothing was wrong"
      ],
      [
       "required check",
       "a GitHub check that must pass before GitHub allows the merge"
      ],
      [
       "severity tally",
       "the count of Code Review findings at each severity, written as the last line of its check run's Details text"
      ],
      [
       "Claude Approvals",
       "a pull request check, in public beta as of December 2026, that reports who still has to approve under a policy file"
      ],
      [
       "seat",
       "one approval that a policy rule asks for"
      ],
      [
       "risk tier",
       "a group of repository paths that share the cost of a bug, such as docs, application code or clinical records"
      ]
     ],
     "scope": "Analyse how changes are verified when agents write code faster than people can review it: bringing an AI reviewer in under shadow mode, calibrating it against human reviewers before it may gate merges, and designing where people keep oversight. The exam shows a pipeline with an AI reviewer and evidence (agreement figures, per-tier misses, a merged defect or a policy file) and asks what the team should do first.",
     "lesson": [
      "Think of airport security on a busy morning. Every bag goes through the scanner; officers open the bags it flags and every bag on a high-risk route; a new scanner runs beside the old lanes for weeks, its alarms compared with what officers found, before anyone lets it clear bags alone. Code review in an agent fleet needs the same shape. Anthropic writes that human code review became a new bottleneck in its own work, and links this to Amdahl's law: speed up some steps and the steps that did not speed up set the pace. Its response combines automated agentic and deterministic reviews, keeps human review for regulated or truly critical code, keeps people accountable so agents are not merging to production unchecked, and admits that human review is imperfect too. Treat that as one company's documented design, not a rule for every team. The rule for the exam: a reviewer earns authority by measurement, tier by tier.",
      "Verification is a stack of layers between the agent and production. First, harness checks: a rule Claude must never skip, such as running the test suite, goes in a hook rather than the prompt. Second, evidence from the agent itself: ask it for the exact command and what it printed. Third, an AI reviewer that did not write the change; the docs note that /code-review is not persuaded by the reasoning behind the code. Fourth, CI holding its own required status, with tests and deterministic scanners. Fifth, an approval policy, which in Claude's products means Claude Approvals. Sixth, a human on the high-risk paths. Seventh, checks once merged: people sample the automated approvals and you count the defects that escaped to production. Measure every layer by two errors: misses and false alarms. Auto mode is not a layer: its classifier reviews actions for danger and never judges whether code is correct.",
      "Code Review is the reviewer Anthropic hosts for GitHub pull requests; as of December 2026 it needs a Team or Enterprise plan. Several agents hunt for bugs, by default correctness bugs that would break production; a verification step checks candidate findings against the code and drops false alarms; the review posts comments and a check run. That check run ends as neutral, or after some pushes as skipped, keeping the earlier result, and GitHub treats both as a pass when the check is required. The review looks at the diff plus the surrounding code; it never builds, executes or pushes anything. It reads REVIEW.md, your review rules, from the pull request's base branch or the default branch, never from the pull request's own changes, and it reads CLAUDE.md files as project context. Findings are Important (fix before merging), Nit (minor, worth fixing) or Pre-existing (already in the codebase). A review alone neither approves nor blocks, and no findings does not mean correct or secure. By default it reviews after every push, so cost scales with pushes; run a small pilot to estimate monthly spend.",
      "Other routes to an AI review: /code-review in a local session, which reads CLAUDE.md but not REVIEW.md; Ultrareview, a research preview in the cloud that reproduces and checks each finding on its own before reporting it; Claude inside your own pipeline via the GitHub Action or GitLab CI/CD; or your own subagent or skill. Claude Approvals reads a policy file that sets how many people must approve; if more than one rule matches, the strictest outcome stands. A classifier is a model asked one question about the pull request, and rules may read its answer; claude/code_review says pass once a completed review leaves no Important finding unresolved. In its own pipeline Anthropic runs several review agents, each scoped to a narrow focus, because they do not share blind spots and because one can catch another that is wrong or compromised. A narrow reviewer in your own CI through the Messages API should read REVIEW.md as merged on the default branch (fetch it first; a single-commit checkout has no origin/main), ask for findings through a JSON schema, drop findings without evidence, and return no_verdict when stop_reason is not end_turn or there is no text.",
      "Anthropic's security article sets the rule: every new AI reviewer starts in shadow mode, posting comments for human approval until trust is earned, and its team red-teams new reviewers by trying to slip malicious changes past them. Claude's products offer three shadows. Making the Claude Code Review check required gates nothing, because neutral passes. Claude Approvals with mode: observe shows what the policy would decide; Claude approves nothing, the check normally counts as passing, and its title starts with (observe mode). A classifier under advisory runs, is billed and decides nothing until a rule reads it. Three facts catch teams out: enforce is the default, so a copied policy with no mode line skips shadow entirely; observe mode is still billed; and when a policy file covers all the files a pull request changes, the automatic Code Review usually does not run at all unless some rule on those files mentions claude/code_review. So introduce a reviewer in three steps: it comments while people decide as before; its result feeds observe mode or an advisory classifier, and you log the decision it would have made; then you switch on enforcement tier by tier, each only after its results line up with the human reviewers there.",
      "The docs' bar for leaving observe mode is that the observe-mode check titles match what your reviewers decide, with no number for match. Calibrate the way an LLM judge is calibrated, with Cohen's kappa, which measures agreement beyond what chance alone would give. For every pull request in the shadow period record the AI result (pass, fail, or no_verdict if the review never completed), the human decision (approved, or changes requested for a defect, not for style) and what happened after merge (a revert, hotfix or incident linked to it within a window you set). Take the AI result from the first review and the human decision on that same commit; pairing a later pass, after the developer fixed an Important finding, with the earlier request for changes invents a miss. In shadow mode reviewers see the AI's comments first, so their decisions are not independent and agreement looks better than it is. Lean on misses and post-merge defects, where the human or production found the fault alone, and have people review a sample before the AI's comments appear.",
      "Count per tier: agreement and kappa, misses (AI passed, a defect was found), false alarms (AI failed, nobody found a defect) and human misses (people approved, it broke later), since people miss bugs too. Defects nobody found are uncounted, so true misses can be higher and some false alarms may be real. Decide which error costs more from what the result does: in the docs' starter policy a pass usually leaves only the author to approve, so a miss merges the defect; a fail usually asks for one more person, so a false alarm costs their time and trust, and a reviewer told to find problems will always find something. Write the bar before the shadow period so it cannot be fitted to the results. A chain of veterinary clinics did: misses under 10%, false alarms under 12%, at least 20 defects per tier, no verdict on at most 5% of pull requests. Its 582 pull requests agreed 91.6% overall. Content passed (2 misses of 21 defects), app passed (3 of 33), but the clinical tier, where a wrong dose or one owner seeing another owner's pet records is the costliest bug, showed 10 misses of 26 against 6 human misses. The headline figure hid it.",
      "So the team enforced content and app, kept clinical in observe mode with a person approving, and read every clinical miss. REVIEW.md is where you tune: change what counts as Important or Nit, require evidence before a class of finding is posted, cap nits. Protect the default branch first; Code Review follows the root file's instructions to lower a severity, skip paths, files or issue classes, and cap nits when it reads the copy on a protected default branch, and if it cannot confirm the protection it reads no REVIEW.md at all. After each change, measure again on pull requests you did not read while making it. Keep measuring after enforcement: with 20 to 30 defects one extra miss moves a decision (a third content miss is 14.3%); Code Review chooses its own models and a classifier naming a model family uses that family's newest model, so answers can shift with no pull request; and the usage page counts findings by severity and auto-resolved comments, never misses. Anthropic reports engineers mark under 1% of findings incorrect, a false-alarm figure only, and that reviewing every change automatically would have stopped about one in three of the bugs that caused earlier claude.ai incidents.",
      "Two documented gates. First, Claude Approvals enforced and required: in the starter policy an override lowers the seats to one and lets Claude approve when claude/code_review answers pass, and the check blocks only once GitHub requires it. Second, your own CI job reading the severity tally, the last line of the check run's Details text, such as <!-- bughunter-severity: {\"nit\":0,\"normal\":1,\"pre_existing\":2} -->, where normal counts Important findings; a missing or broken tally is no verdict, never zero findings. Keep CI as its own required check, since a policy condition cannot read CI results. Watch the review budget: once Code Review hits its spend limit, any check that depends on Claude's review may stop passing. Whatever a policy says, Claude will not approve a pull request touching .gitattributes, a symlink or a submodule pointer. To enforce only some tiers: delete a file-level mode: observe, which holds for every rule, and put mode: observe on the rules still being measured; a rule in observe mode covers no file, so add an enforced rule asking for a person on those paths; rerun Approvals on open pull requests and keep them out of the merge queue until it runs; and require the check with the Claude app as its source, or GitHub accepts a check of that name from anything.",
      "Two controls sit underneath every review layer: what the agent's credential can do, and which commit the evidence belongs to. Start with the credential. A sentence in the prompt saying never merge, or a product built not to merge, describes behaviour; it does not limit a token. Background sessions in agent view never merge and PR Steward is designed not to approve or merge, yet the docs still pair both with branch protection, because design is not a control. If the identity an agent runs as can merge into main, push to it or bypass its rules, one wrong turn or one injected instruction can land a change no person saw. So scope the agent's identity to what its job needs, pushing its own working branches and opening pull requests, and let the branch rules carry the weight for every branch that ships: changes arrive only by pull request, required checks pass, a person who is not the author approves, and nobody bypasses the rule, the agent's identity included. Check the exact permission names in your git host's own documentation; they differ between hosts and change over time.",
      "Then bind the evidence to a commit. An agent's message that the tests passed is the second layer, evidence from its own session, and worth asking for, but it describes the tree the agent had at that moment. What gates a merge is a required check that ran in CI on the exact commit that will merge. When a new commit arrives after a check or an approval, those results describe code that is no longer the head: run the check again on the new head and dismiss approvals given to the older commit, as the Academy advises. Calibration uses the same discipline: the AI result from the first review, the human decision on that same commit.",
      "Human oversight design puts people at the highest-leverage points: tier the codebase by risk, keep strict human approval where it matters, decide which files need a person whatever Claude finds. The docs list ways a pull request can merge with only its author looking: the check is not required, seats: 1 that the author fills, a claude: approves rule that starts no Code Review so Claude can approve what nothing reviewed, a machine user counted as a person, files no rule covers, a classifier the pull request's text can steer, Claude's approving review meeting a one-approval GitHub rule, and auto-merge or a merge queue under a policy that needs no person. On risky tiers, ask for a person who is not an author, seats: [{ count: 1, from: [humans, \"!pr/authors\"] }], excluding machine users by login; put that person in a rule that reads no classifier; make GitHub require code owners who are people, dismiss approvals on new commits and disable bypass; protect REVIEW.md, CLAUDE.md and .claude/ with a two-person rule. After merge, log every approval with its signals, sample risky approvals more heavily and red-team. Measurement changes lesson 8.1's rule that a person approves each merge: on a tier where Claude's review has met the agreement bar, its approval can stand in for the second person, the author still answers for the change, and tiers not yet calibrated keep a person. Do not make people approve everything: approval fatigue dulls attention. In the exam, withhold gating authority until measured agreement is acceptable, and pick the option that fixes the cause in the evidence."
     ],
     "tables": [
      {
       "cap": "Evidence about an AI reviewer, and what to do first",
       "h": [
        "Evidence",
        "Cause",
        "First move"
       ],
       "r": [
        [
         "Overall agreement above 90%, one risky tier with many misses",
         "The headline is dominated by routine pull requests",
         "Enforce only the tiers that clear the bar; keep the risky tier in observe mode with a person"
        ],
        [
         "A gate was switched on before any shadow period",
         "Nobody measured the reviewer against people",
         "Back to observe mode; pair AI results with human decisions and post-merge defects"
        ],
        [
         "The Code Review check is required, yet defects with Important findings merged",
         "Neutral and skipped count as passing",
         "Gate through enforced Approvals that GitHub requires, or a CI job that reads the tally"
        ],
        [
         "A risky change merged because a classifier said low risk",
         "The pull request's own text steered the classifier",
         "An enforced rule on those paths asking for a non-author person and reading no classifier"
        ],
        [
         "A copied policy started blocking on day one",
         "No mode line, so it was enforced",
         "Add mode: observe until titles match the reviewers"
        ],
        [
         "Engineers mark under 1% of findings incorrect",
         "That counts false alarms only",
         "Measure misses by pairing with human decisions and post-merge defects"
        ],
        [
         "An agent's identity merged its own pull request although its prompt said never merge",
         "The credential, not the prompt, decides what can merge",
         "Scope the token to branches and pull requests; branch rules with required checks, a non-author approval and no bypass"
        ],
        [
         "Merged on the agent's report that all tests passed; the build broke",
         "Evidence from the agent's session, not from CI on the merged commit",
         "Require the CI check on the exact head commit; re-run it and dismiss approvals when new commits arrive"
        ]
       ]
      },
      {
       "cap": "Who must approve, by tier, once calibration is done",
       "h": [
        "Tier",
        "Result of calibration",
        "Approval design"
       ],
       "r": [
        [
         "Content (help pages, templates, tests)",
         "Clears the bar",
         "Claude approves on a passing review; people read a weekly sample"
        ],
        [
         "Application code",
         "Clears the bar",
         "Claude approves on a passing review; risk-weighted sample after merge"
        ],
        [
         "Clinical records and dosing",
         "Too many misses",
         "Stays in observe mode; an enforced rule asks for a non-author person and reads no classifier"
        ],
        [
         "Review rules (REVIEW.md, CLAUDE.md, .claude/)",
         "Too few defects to judge",
         "Two people approve; a merged change here can weaken every later review"
        ]
       ]
      },
      {
       "cap": "Reading a Code Review check run in a CI gate",
       "h": [
        "What the check run shows",
        "Verdict"
       ],
       "r": [
        [
         "Title starts \"Code review not repeated\" (tally omitted, earlier Important findings still open)",
         "fail"
        ],
        [
         "Title ends \"no new changes\"",
         "pass, without reading the counts"
        ],
        [
         "Last Details line is a tally with normal greater than 0",
         "fail"
        ],
        [
         "Last Details line is a tally with normal equal to 0",
         "pass"
        ],
        [
         "No tally, a broken tally, or normal not a whole number",
         "no_verdict: send the change to a person"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A CI gate that reads Code Review's severity tally, and a shadow switch (Python sketch; title and tally formats as described in the docs as of December 2026, check docs.claude.com)",
      "text": "import json, re\n\nTALLY = re.compile(r\"<!--\\s*bughunter-severity:\\s*(\\{.*\\})\\s*-->\")\n\ndef verdict(title: str, details: str) -> str:\n    if title.startswith(\"Code review not repeated\"):\n        return \"fail\"            # earlier Important findings are still open\n    if title.endswith(\"no new changes\"):\n        return \"pass\"\n    lines = [l.strip() for l in details.splitlines() if l.strip()]\n    m = TALLY.fullmatch(lines[-1]) if lines else None\n    if m is None:\n        return \"no_verdict\"      # missing tally is not \"zero findings\"\n    try:\n        important = json.loads(m.group(1)).get(\"normal\")\n    except json.JSONDecodeError:\n        return \"no_verdict\"\n    if type(important) is not int or important < 0:\n        return \"no_verdict\"\n    return \"fail\" if important > 0 else \"pass\"\n\ndef exit_code(v: str, enforce: bool) -> int:\n    # Shadow: record v and never fail the job. Enforced: only \"pass\" passes,\n    # so a review that never finished goes to a person, not through as clean.\n    return 0 if (not enforce or v == \"pass\") else 1"
     },
     "know": [
      "Code Review's check run ends neutral or skipped, and GitHub counts both as passing: a required Code Review check gates nothing.",
      "Gate with Claude Approvals enforced and required in GitHub (Claude app as the source), or a CI job that reads the severity tally; normal counts Important findings, and a missing tally is no verdict.",
      "Enforce is the default: a policy with no mode line enforces at once. mode: observe is billed and titles start with (observe mode). A rule in observe mode covers no file.",
      "Code Review reads REVIEW.md from the base or default branch, never the pull request's copy, and follows its severity, skip and nit-cap rules only on a protected default branch.",
      "Calibrate per tier: AI result from the first review, human decision on the same commit, post-merge defects within a window. Count misses, false alarms and human misses; write the bar first.",
      "Shadow-mode agreement is inflated because reviewers see the AI's comments; trust misses, post-merge defects and a blind sample.",
      "On risky paths ask for a person who is not an author, in a rule that reads no classifier, with code owners, dismissed stale approvals and no bypass in GitHub.",
      "Keep CI its own required check; watch the spend limit; Claude never approves .gitattributes, symlink or submodule-pointer changes.",
      "Under 1% of findings marked incorrect measures false alarms only. Keep measuring after enforcement: small counts, models that change, usage data that never counts misses.",
      "The agent's identity pushes branches and opens pull requests; it does not merge or bypass. Branch rules (pull request only, required checks, a non-author approval, no bypass) stop a token that a prompt sentence cannot.",
      "Evidence belongs to a commit: a required CI check on the exact head that merges outranks an agent's own report. A new commit means a new run and dismissed approvals.",
      "As of December 2026, Code Review and Claude Approvals need a Team or Enterprise plan and are not available with Zero Data Retention, the HIPAA configuration or customer-managed encryption keys (CMEK); check docs.claude.com."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q8--domain-8-the-weekend-the-reconciler-slept"
     ],
     "traps": [
      {
       "move": "Mark the Claude Code Review check as required and treat merges as gated on its findings",
       "why": "The check ends neutral or skipped and GitHub counts both as passing, so nothing is gated. Use an enforced Claude Approvals policy that GitHub requires, or a CI job that reads the severity tally."
      },
      {
       "move": "Copy a starter Approvals policy without a mode line and assume it begins in shadow mode",
       "why": "Enforce is the default, so the policy decides merges from the first pull request. Add mode: observe, and switch to enforcement only once the observe-mode titles agree with your reviewers' decisions."
      },
      {
       "move": "Enforce the reviewer across the repository because overall agreement with people is above 90%",
       "why": "Routine pull requests dominate the overall figure, and a risky tier can hide many misses. Count misses and false alarms per tier and grant authority one tier at a time."
      },
      {
       "move": "Take the under-1% share of findings marked incorrect as proof the reviewer is calibrated",
       "why": "That share counts false alarms only. Misses appear only when each result is paired with the human decision and with defects found after the merge."
      },
      {
       "move": "Read a missing severity tally as zero Important findings and let the merge through",
       "why": "The docs say a missing tally means no verdict. Passing it lets a change merge with no finished review; send it to a person instead."
      },
      {
       "move": "Turn the AI reviewer off because it missed a bug that reached production",
       "why": "Human review misses bugs too. Compare the AI's misses with human misses on the same tier, read the miss, tune REVIEW.md and re-measure on pull requests you did not read."
      },
      {
       "move": "Let a classifier's low-risk answer approve changes on a risky path",
       "why": "The pull request's own description can steer a classifier. On paths that matter, require a person who is not an author in an enforced rule that reads no classifier."
      },
      {
       "move": "Require one approval in GitHub and assume a person approved every merge",
       "why": "Claude's approving review can satisfy a one-approval rule, and the author can fill seats: 1. Ask for a non-author human, make GitHub demand review from human code owners, and have new commits dismiss earlier approvals."
      },
      {
       "move": "Tell every agent in its prompt never to merge, and leave its token able to merge or bypass the branch rules",
       "why": "A prompt sentence asks; the token decides. Scope the credential to pushing branches and opening pull requests, and let branch rules with required checks, a non-author approval and no bypass refuse everything else. (Our practice, not an Anthropic rule.)"
      },
      {
       "move": "Merge because the agent reported that every test passed in its session",
       "why": "The report describes the agent's own tree at that moment, not the commit being merged. Gate on a required CI check that ran on the exact head commit, and dismiss approvals when new commits arrive. (Our practice, not an Anthropic rule.)"
      }
     ]
    },
    {
     "title": "8.3 · Unattended and event-driven runs",
     "w": null,
     "short": "An unattended agent runs with nobody watching, so everything a watcher would do must be decided before it starts: limits, what it carries to the next run, how it reports, and who decides what it may not. The exam gives you a job that already runs and some evidence that it went wrong, and the right answer is nearly always a deterministic control outside the model, not a sentence in the prompt.",
     "terms": [
      [
       "unattended run",
       "a run nobody starts by hand and nobody watches"
      ],
      [
       "goal-driven task",
       "the agent keeps taking turns until a separate check says a stated end state holds"
      ],
      [
       "schedule-driven task",
       "the run is started by the clock, say nightly at 01:30"
      ],
      [
       "event-driven responder",
       "an outside event, such as a failed build or an alert, starts the run"
      ],
      [
       "CI/CD incident first response",
       "an agent looks into a failed pipeline ahead of any person and writes up its findings"
      ],
      [
       "checkpointing",
       "the state a run leaves behind so the next run can continue from it"
      ],
      [
       "high-water mark",
       "a stored record of the last day (or item) the job fully finished, so a later run can cover everything after it"
      ],
      [
       "notification",
       "the route by which the run reports its outcome to a program or a person"
      ],
      [
       "escalation",
       "passing a decision the run is not allowed to make to a named person"
      ]
     ],
     "scope": "Apply unattended-operation patterns to engineering work started by a goal, a clock or an event: agents that work toward a goal, agents on a timetable, and responders that react to events, with CI/CD incident first response as the main case, each with its checkpointing, notification and escalation designed. Expect a job that is already live plus evidence of a fault (no report arrived, a run status, a line in a log, a deployment that paused itself) and choose the change that addresses the cause.",
     "lesson": [
      "Think of a night porter in an empty office block. Before the shift starts, someone writes down which doors they may open, what goes in the logbook, which alarms mean a phone call and to whom, and what to do if nobody answers. Nobody can add a rule at 3 a.m. An unattended agent is the same: whatever a watching engineer would have done must be set before the run, as configuration that code enforces. Three triggers start such runs. A goal keeps the agent working until a check says an end state holds. A schedule starts it by clock. An event, such as a failed CI run, starts it as a responder. Each needs four designs: limits, checkpointing, notification and escalation. The exam guide's rationale for its sample question 3 names the kind of answer that wins: a deterministic control enforced outside the model, such as allowlisting, approval gates and least-privilege scoping.",
      "Limit the run first. Its prompt must be self-contained and say what to do and what success looks like. Hand it just the tools the job requires; under dontAsk any tool missing from the allowlist is refused outright, so nothing ever hangs on a prompt. Cap turns and spend, knowing that the Agent SDK checks the budget after spending, so a run can finish over its cap. In GitHub Actions, set workflow timeouts and concurrency controls. Pin the model, because without a pin the SDK uses the environment's default, which can change. Pass setting_sources=[] so a repository you do not control cannot configure its own reviewer. Hold no production credentials: in the Academy's CI/CD lesson, agent jobs have none by default and anything they write arrives as a pull request through branch protection.",
      "Two more limits belong on the same pre-flight list, because both decide whether you can trust what a run tells you. The first is reproducibility. When two runs of the same job disagree, the tempting verdict is that the model is inconsistent. Often an input moved instead: the base commit, a dependency that resolved to a newer version, a runner image rebuilt overnight, a tool version, a changed prompt or settings file, or a different test command. Several of these drift by themselves: a worktree on the default \"fresh\" base starts from wherever the remote's default branch is that morning, an unpinned model follows the environment's default, and the installed Claude Code changes unless you pin a tested version (lesson 8.4). So, as our practice, write a run manifest with every unattended run: the base commit SHA, the lockfile hashes, the runner image and toolchain versions, the model and agent configuration, and the exact check commands, and install only from the lockfile. A changed result can then be traced to the input that changed before anyone blames the model, and a bad run can be replayed on the same inputs.",
      "The second is dependency installation. A fresh worktree or clone has no installed packages, so an unattended job installs them, and many package managers run scripts that packages ship as part of the install. Those scripts are code from outside your organisation, running with everything the job can reach: its network, its files and its secrets. Permission rules judge the command Claude asks to run, such as the install command, not what each package's script does inside it, which is the same blind spot lesson 8.4 shows for a plugin's own hooks. So, as general engineering practice, install in a disposable step that holds no secrets and no production credentials, with network limited to the package registry by something below the agent (an operating-system sandbox or the runner's firewall), from the pinned lockfile, and with install scripts off unless a package is on a short reviewed list. Watch .worktreeinclude: a .env it copies into every worktree is readable by anything the install runs there. Run the tests after the install, as the job's own check.",
      "Sooner or later a run reaches a call that needs a person, and each surface behaves differently. In Manual mode, claude -p refuses it unless an approver exists, for example a PermissionRequest hook or a --permission-prompt-tool. Add --permission-prompts none and the refusal comes with a message that no one can approve it and that Claude should not try again, and then the run carries on; the flag only affects calls that rules, hooks and the mode leave open, and a run with a permission host such as a canUseTool callback or a prompt tool otherwise waits for that host unless the flag or permissions.denyInsteadOfPrompting is set. Auto mode in -p with no prompt tool skips an action the classifier keeps blocking and carries on. A cloud scheduled task starts in auto mode where available, but an ask rule or repeated blocks can still raise a prompt that waits in its session. A Desktop scheduled task stalls on a prompt until you answer, and a tool marked requiresUserInteraction prompts every time. A channel session pauses; a Managed Agents session goes idle. So pick one design: a run that waits needs a notification that reaches a person, and a run that denies and continues needs a report listing what it did not do.",
      "Goals fail in two documented ways: a later agent instance saw progress and declared the job finished, and Claude, not told how to test, marked features complete without proper testing. The answer is a judge separate from the worker. In Claude Code, /goal sets a completion condition; after every turn a fresh model, the evaluator, checks whether it holds. The evaluator cannot execute commands or open files; its only evidence is what Claude has already put into the conversation. Phrase the condition so Claude's own output can prove it, with one measurable end state, a stated check and the constraints that matter, plus a turn or time limit. A bike-share operator's engineer writes: every module in docks/ uses the new HTTP client and the full docks test suite passes when you run it; change no file outside docks/; stop after 30 turns. A goal ends as met, impossible, or on an error you must fix. Otherwise it stays set: an error that tends to clear, such as a dropped connection, is retried, with a pause after three automatic retries; a rate or usage limit pauses it at once. A goal does not change the permission mode, so unattended goal turns need auto mode. Managed Agents has outcomes: you supply a rubric, and a grader working in its own context window marks every criterion independently, which is why loosely worded criteria get uneven marks, and afterwards you re-run the checks yourself rather than take the agent's word.",
      "Schedules live on different surfaces with different failure behaviour. Cloud scheduled tasks (formerly routines) run on Anthropic-managed infrastructure while your laptop is shut, clone their repositories fresh each run, act as their owner, and include every connector with write access by default, so remove the ones the task does not need. Desktop scheduled tasks fire only while the app is open and the machine awake, and after missed times run one catch-up for the latest and discard the rest. /loop and CronCreate belong to one session, fire only while Claude Code runs and is idle, get no catch-up and expire. Managed Agents scheduled deployments start sessions on a cron schedule, each run beginning with a user.message or user.define_outcome event. GitHub Actions runs scheduled workflows only from the default branch, and results stay in the run log unless the prompt tells Claude to post them and it has a tool that can. Your own cron with the Agent SDK can resume the session to carry context. Status as of December 2026 (check docs.claude.com): cloud scheduled tasks and channels are research previews; Managed Agents outcomes, scheduled deployments, webhooks and budgets are beta; PR Steward is in public beta.",
      "Scheduled deployments have rules the exam likes. The budget limits each run, not the total across runs. A deployment keeps the agent version it was created or last updated with; changing the agent does not move it, so update the deployment (a session started with the plain agent ID gets the latest version, but that rule is for sessions). Test with a manual run before trusting the schedule. If session creation hits an error that cannot recover, an archived environment for instance, the run is logged as failed and the deployment pauses itself; a rate limit, by contrast, just means another attempt at the next scheduled slot. Pausing blocks future scheduled runs and nothing else: sessions already running carry on, and manual runs still work. Unpausing resumes from the next scheduled time and never runs the triggers missed meanwhile.",
      "Event-driven responders start from outside. A cloud scheduled task's API trigger takes an HTTP POST, say from monitoring when an error threshold is crossed; the text arrives labelled as untrusted data that Claude must not obey unless the task's prompt says so, and the prompt it fires is not a person typing live, so it can never count as approval or consent. Its GitHub trigger gives each event its own session and drops events beyond the hourly limit. Channels push events such as a CI webhook into an open session, and only while it is open. GitHub Actions runs on any event, and the Claude Code GitHub Action rejects bot actors not listed in allowed_bots, so bots cannot trigger Claude in a loop. A Managed Agents webhook handler creates a session with the alert as its first user event. PR Steward and auto-fix watch a pull request and answer CI failures; PR Steward is built not to approve or merge, so branch protection must require approvals. Anthropic runs Claude as first responder for CI/CD failures in its on-call channel. That set-up needs memory, connections, schedules and instructions; alerting is deterministic, escalation has fixed and agentic paths, Claude reads alerts against a written paging file, starts every investigation from a lessons log of resolved incidents, ships fixes as pull requests that the on-call engineer reviews, checks they worked and writes daily and weekly hand-offs.",
      "In the Academy's on-call pattern, Claude's first job is to confirm the alert is genuine and find out what changed; a rollback runs only after the on-call engineer has said yes to it in that alert's thread, and Claude can run it only with a connection to the deploy tool, otherwise it writes the step out for a person. Its maintenance loop grants more freedom the further a metric drifts from its mean: at 1σ the script only logs, at 2σ Claude diagnoses read-only, at 3σ Claude may act, but only by opening a pull request into the review gate or triggering a runbook approved in advance. The bike-share operator builds its own three tiers, chosen from the event by code before Claude sees it: a cancelled run or an allowed-to-fail job is logged with no model call; a failure off main gets read tools only, because the branch's author owns it; a failure on main gets the act tier and a runbook tool. In the runbook table, rerunning failed jobs and quarantining a flaky test through a pull request are auto steps, at most once per CI run and never a rerun of a rerun, while rollback is a person step. A refused step returns a message telling Claude nobody can approve it now and to describe it as a proposed step, and the report lists the refusal as a decision waiting for the on-call engineer.",
      "Checkpointing decides what crosses from run to run. A long coding goal keeps a progress file and git commits, because each new session starts blank and reads the log to find its place, and git can revert a bad change. A gating CI reviewer starts fresh every run so each result stands alone. A job that needs only the last report starts fresh with those findings. A job comparing against everything seen so far resumes its session, makes each run restate the previous findings to prove the carry, and resets on a schedule because a long session grows dearer and can keep repeating old conclusions. Watch three things. A resumed session keeps its goal, yet the goal's turn counter and timer start again from zero, so a limit that must hold across restarts belongs outside the session, such as a job timeout; missed runs do not all run later, so a job that must cover every day keeps a high-water mark and moves it only after a day is done; exit code 0 does not prove the work finished, because a -p run drops unfinished background subagents and workflows after a time limit and a long subagent command can outlive the exit. Skip deliveries already processed, save state through a temporary file and a rename, post missed runs before saving the moved mark, and run one writer at a time, in one concurrency group or behind a file lock.",
      "Notification needs four decisions: what to send (result, summary or a request for a decision), to whom, on which events (finished, failed, waiting, over budget, missed a run), and by a route that holds no connection open and survives a lost delivery. A cloud task's run status says how the session ended, not whether the work was done, so return the result in a fixed field. Report to programs with exit codes and fixed lines, print a completion line only on success, and alert when it is missing; repeated skips because the last run was still going mean runs outlast the schedule. The Notification hook fires when Claude waits for input or permission (matchers include permission_prompt and idle_prompt). Managed Agents webhooks (deployment.paused, deployment_run.failed, session.budget_reached, session.status_idled and others) are not a durable log: a delivery that fails its last attempt is dropped silently, and events can repeat or arrive out of order, so de-duplicate on the event id, fetch the resource and act on its state, and list sessions and runs on a schedule as well. After session.status_idled, read the stop reason; requires_action means a tool call awaits you, and session.status_rescheduled is an automatic retry that needs no page. Escalation decides in advance what the agent may do alone, what goes to whom, how, what it does while waiting and what happens if nobody answers, all as configuration: page only for the top severity (a person is paged for a P1 alone), have Claude mention people only when its instructions say to, leave the decision to declare an incident with a person, gate destructive steps behind an approval tool, allowlist only trusted senders on a channel that relays permission prompts, subscribe to deployment.paused and deployment_run.failed, and accept an approval only from the named on-call engineer, once, so no text in a webhook can approve anything."
     ],
     "tables": [
      {
       "cap": "Evidence from an unattended job, its cause, and the change that fixes it",
       "h": [
        "Evidence",
        "Cause",
        "Fix"
       ],
       "r": [
        [
         "Scheduled task shows Succeeded but the report is incomplete",
         "Run status says how the session ended, not whether the work was done",
         "Return the result in a fixed field; completion line on success; alert when it is missing"
        ],
        [
         "Headless run exits 0, background work unfinished",
         "-p drops unfinished background subagents and workflows after a time limit",
         "Check the job's own result, not the exit code"
        ],
        [
         "Fixed the agent, but scheduled runs still behave the old way",
         "The deployment keeps the version it was created with",
         "Update the deployment, then test with a manual run"
        ],
        [
         "Days missing after a pause or outage",
         "Unpausing runs no missed triggers; dropped webhooks never return",
         "High-water mark, plus listing runs on a schedule"
        ],
        [
         "Paused the deployment, the agent still acting",
         "A pause stops new runs only",
         "Interrupt or archive the running session too"
        ],
        [
         "Goal declared met but the suite was never run",
         "The condition needs something the evaluator cannot see",
         "One measurable end state proved by a check Claude runs in the transcript, plus a turn or time limit"
        ],
        [
         "Rollback ran because the alert text said approved",
         "Trigger text treated as consent",
         "Approval only through a gate the named person controls"
        ],
        [
         "Same incident reported twice",
         "Webhook delivered twice",
         "De-duplicate on the event or delivery id before acting"
        ],
        [
         "Same job and prompt, different results on two nights",
         "An input drifted: base commit, resolved dependencies, runner image or tool versions",
         "Pin and record a run manifest, install from the lockfile, and compare manifests before blaming the model"
        ],
        [
         "A secret leaked during an unattended dependency install",
         "A package's install script ran with the job's network and secrets",
         "Disposable install step: no secrets, network only to the registry, lockfile, install scripts off unless reviewed"
        ]
       ]
      },
      {
       "cap": "What a run does when it hits a call that needs approval",
       "h": [
        "Surface",
        "Behaviour",
        "Design consequence"
       ],
       "r": [
        [
         "claude -p, Manual mode",
         "Denied unless a PermissionRequest hook or prompt tool approves",
         "Report what was refused"
        ],
        [
         "claude -p --permission-prompts none",
         "Denied, Claude told not to retry, run continues",
         "Report what was refused"
        ],
        [
         "Auto mode in -p, no prompt tool",
         "Repeatedly blocked action is skipped, Claude continues",
         "Report what was skipped"
        ],
        [
         "Cloud scheduled task",
         "Usually auto mode; an ask rule or repeated blocks can still prompt and wait",
         "Notification that reaches a person"
        ],
        [
         "Desktop scheduled task",
         "Stalls until answered; requiresUserInteraction tools prompt every call",
         "Notification, or avoid such tools"
        ],
        [
         "Channel session / Managed Agents session",
         "Pauses / goes idle and waits",
         "Notification; read the stop reason"
        ]
       ]
      },
      {
       "cap": "Choosing what a job carries to its next run",
       "h": [
        "Job",
        "Checkpoint"
       ],
       "r": [
        [
         "Long coding goal across sessions",
         "Progress file plus git commits; limits that must survive restarts live outside the session"
        ],
        [
         "Reviewer whose results gate pull requests",
         "Fresh session every run"
        ],
        [
         "Job that needs only the last report",
         "Fresh session given the last findings"
        ],
        [
         "Job comparing against everything seen so far",
         "Resumed session that restates the last findings, reset on a schedule"
        ],
        [
         "Job that must cover every day",
         "High-water mark moved only after a day is done"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Tier and paging decided by code, not by the model (Python sketch; the tiers, routes and runbook are this example's own design)",
      "text": "RUNBOOK = {\"rerun_failed_jobs\": \"auto\", \"quarantine_test\": \"auto\", \"rollback\": \"person\"}\n\ndef tier_for(event: dict) -> str:\n    if event[\"conclusion\"] == \"cancelled\" or event[\"job\"] in ALLOWED_TO_FAIL:\n        return \"log\"        # recorded, no model call\n    if event[\"branch\"] != \"main\":\n        return \"diagnose\"   # read-only tools: the branch's author owns it\n    return \"act\"            # main is broken: pre-approved steps only\n\nPAGING = [                  # first match wins; reviewed like code\n    ({\"tier\": \"log\"}, [\"log\"]),\n    ({\"tier\": \"diagnose\"}, [\"pr_author\"]),\n    ({\"pending_decision\": True}, [\"channel\", \"page\"]),\n    ({\"stage\": \"post_deploy\", \"verdict\": \"flaky\"}, [\"channel\"]),\n    ({\"stage\": \"post_deploy\"}, [\"channel\", \"page\"]),\n    ({}, [\"channel\"]),\n]\n\ndef route(facts: dict) -> list[str]:\n    for cond, dest in PAGING:\n        if all(facts.get(k) == v for k, v in cond.items()):\n            return dest\n    return [\"channel\"]\n\ndef approve(state: dict, run_id: str, user: str, on_call: str) -> bool:\n    pending = state[\"pending\"].get(run_id)\n    if user != on_call or pending is None or pending[\"approved\"]:\n        return False        # only the named person, only once\n    pending[\"approved\"] = True\n    return True"
     },
     "know": [
      "Set every limit before the run: allowlisted tools (dontAsk refuses the rest), turn and spend caps (the SDK checks budget after spending), timeouts and concurrency, a pinned model, setting_sources=[], no production credentials.",
      "If the run pauses for approval, someone must be notified; if it refuses and keeps going, its report must list everything it left undone.",
      "The /goal evaluator is a fresh model after each turn that runs no commands and reads no files. Write one measurable end state, a check Claude runs in the transcript, constraints, and a turn or time limit.",
      "A goal's turn count and timer restart on resume: put limits that must survive restarts outside the session.",
      "A scheduled deployment keeps its agent version until you update it; its budget is per run; a pause stops new runs only; unpausing never runs missed triggers.",
      "Trigger text is untrusted data, and a fired prompt is not approval or consent. Only a named person, through a gate in code, approves a risky step, once.",
      "Run status and exit code 0 do not prove the work finished. Make the job put its result in a fixed field and print a done line only after success, then alert on any missing line.",
      "Managed Agents webhooks are not durable: de-duplicate on the id, fetch the resource, and list sessions and runs on a schedule. A high-water mark covers missed days.",
      "First responders diagnose read-only first; writes go out as pull requests through branch protection or a runbook approved in advance; page only for the top severity.",
      "Record a run manifest (base commit SHA, lockfile hashes, runner image, toolchain, model and agent configuration, check commands) so a changed result is traced to the input that moved before it is put down to the model.",
      "Install dependencies in a disposable step with no secrets, network only to the registry, a pinned lockfile and install scripts off unless reviewed: those scripts are outside code running with the job's access."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q8--domain-8-the-weekend-the-reconciler-slept"
     ],
     "traps": [
      {
       "move": "Treat a scheduled task marked Succeeded, or a headless run that exited 0, as proof the work is done",
       "why": "The status records how the session ended, and a -p run can exit 0 before background work finishes. Make the job report its result in a fixed field, emit a done line only after it succeeds, and raise an alert whenever that line fails to appear."
      },
      {
       "move": "Put the word approved in the trigger text so the agent may run the rollback",
       "why": "Text that a trigger fires is untrusted data, not a person typing, so it can never stand in for approval or consent. Only the named on-call engineer can approve, through a gate in code."
      },
      {
       "move": "Expect a dropped webhook or a missed scheduled run to turn up later",
       "why": "A webhook that fails its last delivery attempt is dropped silently, and an unpaused deployment does not run what it missed. List runs on a schedule and keep a high-water mark of the last finished day."
      },
      {
       "move": "Pause a misbehaving scheduled deployment and assume its current session has stopped",
       "why": "Pausing only prevents future scheduled runs. Interrupt or archive the running session as well."
      },
      {
       "move": "Write a goal condition whose proof lives in a file or a command result that never appears in the conversation",
       "why": "The evaluator runs no commands and reads no files; it judges what Claude has shown. State one measurable end state with a check Claude runs, and add a turn or time limit."
      },
      {
       "move": "Give the CI first responder broad shell access and production credentials so it can fix things at night",
       "why": "Diagnose read-only first and keep remediation a separate step with narrow tools. Changes reach production only through a path a person controls: a reviewed pull request or a runbook approved in advance."
      },
      {
       "move": "Fix the agent's system prompt and expect tonight's scheduled deployment to pick it up",
       "why": "A deployment keeps the agent version it was created or last updated with. Update the deployment and test it with a manual run first."
      },
      {
       "move": "Add a sentence to the prompt telling the agent when to page the on-call engineer",
       "why": "A prompt sentence asks the model; it does not decide. Write the paging rule as code in the repository, reviewed like code, so the same facts always produce the same page."
      },
      {
       "move": "Rerun an unattended job that gave a different result and put the difference down to model variance",
       "why": "Inputs drift between runs: the base commit, resolved dependencies, the runner image, tool versions, the prompt and settings. Pin and record them with each run and install from the lockfile, then compare the two manifests before judging the model. (Our practice, not an Anthropic rule.)"
      },
      {
       "move": "Let the job install packages beside its deploy secrets with open network, because they come from the usual registry",
       "why": "Install scripts run arbitrary code with whatever the job can reach, and a deny rule on Claude's Read tool does not cover them. Install in a disposable step with no secrets, network limited to the registry, a pinned lockfile and scripts off unless reviewed. (General engineering practice, not from Anthropic's docs.)"
      }
     ]
    },
    {
     "title": "8.4 · Organisation-wide configuration",
     "w": null,
     "short": "When hundreds of engineers run Claude Code on laptops, CI runners and cloud sessions, the rules that must hold everywhere go in managed settings, delivered through the right channel and checked on a real machine. The exam gives you a policy already rolled out plus evidence that it does less than intended (a /status line, a skipped source, a collector event, an eval score) and asks which change fixes the cause.",
     "terms": [
      [
       "managed settings",
       "settings the organisation deploys to every machine; Claude Code ranks them above user, project and local settings"
      ],
      [
       "managed source",
       "one delivery mechanism for managed settings: server-managed, MDM or OS policy, a file, or the Windows HKCU registry"
      ],
      [
       "endpoint-managed",
       "managed settings that MDM or a file puts on the machine itself"
      ],
      [
       "drop-in",
       "one JSON file in managed-settings.d/, merged in alphabetical order after managed-settings.json"
      ],
      [
       "lock",
       "a key only a managed source can set that makes Claude Code use only the managed value of one list"
      ],
      [
       "MCP allowlist",
       "a managed list of the MCP servers that may load, matched by URL for remote servers and by command for stdio servers"
      ],
      [
       "gateway",
       "a proxy the organisation runs between Claude Code and a model provider, for authentication, usage tracking, budgets and audit"
      ],
      [
       "failing closed",
       "taking the restrictive choice when a managed value is broken or unreachable"
      ],
      [
       "quality and safety bar",
       "the checks a shared prompt, Skill or MCP server passes before other teams get it"
      ]
     ],
     "scope": "Configure a coding agent for a whole organisation: the settings and policies it manages centrally, which MCP servers are allowed, where telemetry goes, how requests route through a gateway, and the governance checks (safety and quality) that a prompt, Skill or MCP server must clear before other teams may use it.",
     "lesson": [
      "Think of a building's fire code. The architect can choose the paint and the furniture, but the sprinklers, fire doors and exits are fixed by rules nobody on site can switch off, and an inspector checks a real floor rather than the drawings. Managed settings are the fire code for Claude Code: deployed by the organisation, ranked above user, project and local settings, and checked on an actual machine. Three kinds of key follow their own rules: a few restricting keys still honour a stricter value from a lower level; lists can be extended by developers but not shortened; and fallbackModel, availableModels and modelPicker replace lower values. Four things managed settings do not control. The model: a managed model is a default, not a lock, since --model and ANTHROPIC_MODEL still choose, so deploy availableModels. Administrators: someone with admin rights on the machine can edit the managed source. Other tools: a developer calling the API from elsewhere is outside them. Open sessions: requiredMinimumVersion stops an old version starting but not one already running for weeks. And a session in an Anthropic-hosted cloud environment reads no MDM profile or file, so its policy must come from server-managed settings.",
      "Four delivery mechanisms exist, and Claude Code ranks them, highest first (rank decides which source wins, not which is hardest to tamper with): server-managed, configured in the claude.ai admin console or a Claude apps gateway and fetched when Claude Code starts and every hour after, with nothing to install; MDM or OS policy, meaning a plist on macOS or HKLM in the Windows registry; a file, managed-settings.json in a system directory plus managed-settings.d/; and last, HKCU in the Windows registry. On MDM machines use the plist or HKLM: writing them needs admin rights, which gives the stronger guarantee. Server-managed settings need no install, but the docs call them a client-side control, not a security boundary, because a user on an unmanaged machine needs no admin rights to bypass them. Anyone can write HKCU, so treat it as a convenience default. Three situations stop server-managed settings arriving. If the developer's shell sets ANTHROPIC_BASE_URL to anything but the default, or sets a variable for a third-party provider, the fetch is skipped, and no managed env block from either channel can reverse that, so deliver through the endpoint instead. If the key comes from an apiKeyHelper script, the fetch never begins, because it needs an eligible credential: a Team or Enterprise sign-in, or an API key configured directly. And if the credential is owned by a different organisation, the settings follow that organisation: a CI job holding a Console API key sits in the Console organisation, which the claude.ai admin console cannot reach, so ship a settings file on the runner or give it an OAuth token from claude setup-token for the Team or Enterprise organisation.",
      "Three more rules apply to server-managed settings. Where the approval dialog shows, the user must accept any hook, apiKeyHelper or base-URL variable delivered this way, and rejecting it makes Claude Code quit. When the fetch fails, cached settings hold until they expire; set forceRemoteSettingsRefresh: true and Claude Code quits in that case, so no session can begin while api.anthropic.com cannot be reached. On Enterprise plans the console can keep a separate configuration per group, and someone in several groups receives only the top-ranked group's one; with files or MDM, ship a different file or profile per group. Take a parcel courier with about 250 engineers in depot, routing, platform and security teams. Laptops are in MDM, CI runners are built from an image with no MDM, and every session goes through the company's LLM gateway with keys from apiKeyHelper. Those keys never start the server-managed fetch, so the courier delivers its policy by MDM to laptops and as files on runners, and sets nothing in the admin console.",
      "Several teams can own one file policy, each with a drop-in in managed-settings.d/. Claude Code merges managed-settings.json first, then every *.json in alphabetical order, so numeric prefixes such as 10-security.json set the order. On a clash, single values go to the later file, lists combine without duplicates, nested blocks such as env merge key by key, fallbackModel and modelPicker are replaced whole, and a later managedMcpServers or extraKnownMarketplaces entry of the same name replaces the earlier entry whole. Between mechanisms, managedSourcesBehavior defaults to \"first-wins\": Claude Code uses the highest source that delivers at least one policy key (any key except managedSourcesBehavior and wslInheritsWindowsSettings), reads only a short list from lower sources, such as most env variables, allowManagedMcpServersOnly and deniedMcpServers, and silently ignores the rest. One key set in the admin console therefore switches off most of the MDM profile on every machine that receives it. Setting \"merge\" in the highest source applies every source, letting lower allow rules and hooks join, so use it only when every lower source is under an administrator's control. As of December 2026 the docs add (check docs.claude.com): Claude Code reads managedSourcesBehavior only from the highest-ranked source that carries it or a policy key, so a lower source cannot opt itself into merging with the source above it, and a machine that never receives server-managed settings needs the key in its MDM profile too.",
      "Prove it on one machine before trusting the fleet. In /status, the Setting sources line reads Enterprise managed settings and names the source that won in brackets, (plist) or (remote) for example, while the Skipped sources line tells apart a policy that never arrived and one that a higher source overrode; no Setting sources line means no managed source delivered a policy key. claude doctor lists entries Claude Code dropped. At the courier, the managed_settings_resolved events later turned up a single laptop reporting (remote) and skipping the plist. An administrator had put a stray key into the console, and the laptop's owner still had a saved Team login, which, unlike the apiKeyHelper key, did start the fetch. On that laptop the plist's apiKeyHelper was no longer in effect, and Claude Code refused prompts in any session that would have used the saved login. Remove the stray console key and keep the policy in one source. A broken managed value fails closed: a restricting key such as allowManagedPermissionRulesOnly reads as its restrictive value until fixed, an invalid allowedMcpServers acts as an empty allowlist, an invalid strictKnownMarketplaces admits no marketplace, and a managed file, drop-in, plist or HKLM value that is not a JSON object stops Claude Code from starting.",
      "Policies come in two kinds. The managed policy CLAUDE.md (a file at the managed policy path, or the claudeMd key) is guidance Claude reads and weighs; Claude Code does not enforce it. The docs split it plainly: settings for technical enforcement, CLAUDE.md for behaviour. Rules that must always hold are keys: permissions.allow, permissions.deny, allowManagedPermissionRulesOnly, permissions.disableBypassPermissionsMode and permissions.disableAutoMode; sandbox.enabled and sandbox.network.allowedDomains; strictPluginOnlyCustomization (refuses skills, agents, hooks and MCP servers that come from user or project settings) and disableSideloadFlags (rejects flags such as --plugin-dir and --mcp-config); allowManagedHooksOnly, forceLoginMethod and forceLoginOrgUUID; availableModels, maxEffortLevel and a version range with requiredMinimumVersion and requiredMaximumVersion, outside which Claude Code refuses to start. A WebFetch deny blocks Claude's fetch tool, but with Bash allowed, curl still reaches any URL; the sandbox's network allowlist is enforced by the operating system, so it limits curl too. Each list has its own lock: permissions.allow with allowManagedPermissionRulesOnly, sandbox.network.allowedDomains with sandbox.network.allowManagedDomainsOnly, allowedMcpServers with allowManagedMcpServersOnly. Without its lock a list can be extended from developers' settings. allowManagedPermissionRulesOnly also ignores user and project deny rules, so move the denies you rely on into managed settings, and it does nothing for MCP.",
      "By default anyone can connect any MCP server, and Anthropic does not security-audit or manage them. Four patterns: an approved catalogue (allowedMcpServers plus allowManagedMcpServersOnly: true; anything else is blocked); provided servers (managedMcpServers hands every user the listed remote servers beside their own); a fixed deployment (managed-mcp.json in the system directory; users can add or use nothing else, plugin servers included, though managedMcpServers entries and a few others still load; server-managed settings cannot deliver this file); and a soft allowlist (allowedMcpServers without the lock, which users can widen). Claude Code vets each server in three stages. Stage one combines the lists: under the lock, only the managed allowlist matters, while denylists combine from every scope, so a user can always block a server for themselves. Stage two applies the denylist, and a denylist match cannot be overridden. Stage three applies the allowlist: remote servers need a matching serverUrl entry and stdio servers a matching serverCommand entry, and a serverName entry only counts while the list holds no entry of the URL or command kind. managedMcpServers entries, managed-mcp.json entries without ${VAR} expansion outside env, and some built-in servers skip the allowlist. Three mistakes: a lock with no list (everything past the denylist loads), names only (whoever adds a server picks its name), and a list mistaken for a registry (it filters servers already added, so publish the claude mcp add commands or ship plugins). Warn users first: a blocked server just vanishes from /mcp with no sign that policy did it.",
      "Telemetry has two streams. Your OpenTelemetry export goes to your collector: enable it fleet-wide by putting CLAUDE_CODE_ENABLE_TELEMETRY, the exporter choices and the collector endpoint into the managed env block. Operational telemetry to Anthropic is on by default for Anthropic API sessions, direct or through a gateway; DISABLE_TELEMETRY=1 in the managed env turns it off and also stops the data for your organisation's analytics dashboard. A repository cannot turn your export on or redirect it, because exporter variables in .claude/settings.json and settings.local.json are ignored, though it can switch a signal off with the none exporter unless that exporter is already fixed by managed settings, by a --settings file or by the environment Claude Code was launched with. If managed settings supply any OTEL_EXPORTER_OTLP_ endpoint, protocol or credential, Claude Code strips the developer's clashing values, but selectors such as OTEL_METRICS_EXPORTER follow normal precedence, so manage them too. OTEL_RESOURCE_ATTRIBUTES adds team.id and cost_center (no spaces in values). claude_code.plugin_loaded lists enabled plugins at start-up, sending \"third-party\" and a plugin_id_hash for plugins outside the official marketplace; claude_code.managed_settings_resolved lists every source delivering a policy key, highest first, which finds machines on an unexpected source, refused starts, and (by its absence) machines where no policy arrived at all; audit the fleet for all three, and read plugin_loaded for plugins users installed themselves. OTEL_LOG_TOOL_DETAILS=1 would also export every Bash command, file path and tool input, so the courier leaves it off.",
      "A gateway puts authentication, usage tracking, budgets and audit in one place, with a per-developer gateway credential and one provider credential the gateway holds; its configuration picks the provider, so one Anthropic-format endpoint lets you switch providers without touching laptops. The docs recommend it for request-level audit or routing by data sensitivity. Roll out after confirming the gateway routes your models: one key per developer (that is what makes per-person attribution and offboarding work), test the exact delivered configuration yourself, put ANTHROPIC_BASE_URL in the managed env with one apiKeyHelper command fetching each developer's key from the secrets store, leave out forceLoginMethod, forceLoginOrgUUID and forceLoginGatewayUrl (beside a gateway credential they block ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN and apiKeyHelper at start-up, so nobody can start), give CI runners the address and a credential in their environment, and pin a tested version with requiredMaximumVersion. Limits: the gateway decides where requests go, not which model is chosen; version checks and downloads still go straight to Anthropic; gateway sessions are not eligible for the HIPAA configuration. The Claude apps gateway, built into the claude binary, signs developers in through the corporate IdP, applies model access and managed settings per IdP group, ends a signed-in session that cannot reach it at start-up (a running session survives a failed hourly refresh), and cannot be signed into from CI, so CI goes to the provider directly.",
      "Governance sets who may build, share and approve, and the bar each shared prompt, Skill or MCP server passes. Prompts (managed and project CLAUDE.md, Skill bodies) are guidance, so rules that must hold become settings or hooks. Safety: plugins can run arbitrary code with the user's privileges, and permission rules and the sandbox cover Claude's tool calls, not a plugin's own hooks; a marketplace your organisation runs still counts as third-party; the /plugin details pane reveals that a plugin has a hook but not the command behind it, so read hooks/hooks.json, .mcp.json and bin/. Choose sources first: use Skills you wrote or got from Anthropic, and MCP servers you wrote or that come from providers you trust. Review every Skill fully, even from an internal contributor, run its scripts in a sandbox and look for off-purpose instructions, network calls, hard-coded credentials and data leaving, judging file-read and network tools together; scanning complements review. Quality: require evaluation before production on triggering (should, should not, ambiguous), on every model you use, and on coexistence with the Skills you already share. claude plugin eval runs each case with and without the plugin and reports both and the difference; --ablation none skips the baseline, a case below --threshold exits 1, and the difference never changes the exit code, so a perfect score alone proves nothing. Ownership: the author never reviews their own Skill, pin a reviewed version and keep the last for rollback, treat each update as a new deployment (auto-update can change reviewed files), keep a registry of owner, version and eval status, and retire failing Skills. Distribution: managed extraKnownMarketplaces and enabledPlugins install a plugin everywhere and users cannot disable it, false in enabledPlugins blocks it at every scope, strictKnownMarketplaces and blockedMarketplaces match marketplace sources but cannot pick one plugin, and every plugin key reaches everyone who gets the settings, so give each group its own."
     ],
     "tables": [
      {
       "cap": "Choosing the delivery mechanism",
       "h": [
        "Machines",
        "Deliver through",
        "Why"
       ],
       "r": [
        [
         "Laptops enrolled in MDM",
         "macOS plist or Windows HKLM",
         "Writing them needs admin rights: the stronger guarantee"
        ],
        [
         "CI runners with no MDM",
         "managed-settings.json and drop-ins baked into the image",
         "No MDM, and a Console API key belongs to the Console organisation"
        ],
        [
         "Unmanaged machines, Team or Enterprise logins",
         "Server-managed (admin console)",
         "No install, but a client-side control, not a security boundary"
        ],
        [
         "Keys from apiKeyHelper, or a base URL exported in the shell",
         "Endpoint-managed (MDM or file)",
         "Server-managed fetch never starts"
        ],
        [
         "Anthropic-hosted cloud sessions",
         "Server-managed",
         "They read no MDM profile or file"
        ],
        [
         "Windows HKCU",
         "Convenience defaults only",
         "Anyone can write it"
        ]
       ]
      },
      {
       "cap": "Policy evidence, cause and fix",
       "h": [
        "Evidence",
        "Cause",
        "Fix"
       ],
       "r": [
        [
         "/status shows (remote), Skipped sources lists plist",
         "One key in the admin console wins under first-wins",
         "Remove it, or deliver the whole policy from one source; recheck /status"
        ],
        [
         "Users added unapproved MCP servers despite allowManagedPermissionRulesOnly",
         "That lock covers permission rules only",
         "allowManagedMcpServersOnly plus a managed allowedMcpServers"
        ],
        [
         "Lock on, yet every server loads",
         "No managed allowedMcpServers",
         "Add the list, matched by serverUrl or serverCommand"
        ],
        [
         "Nobody can start Claude Code after the gateway rollout",
         "A forceLogin key beside the gateway credential",
         "Remove forceLoginMethod, forceLoginOrgUUID and forceLoginGatewayUrl"
        ],
        [
         "A rule in the managed CLAUDE.md was ignored",
         "It is guidance, not enforcement",
         "Write it as a key such as permissions.deny"
        ],
        [
         "Collector gets nothing from a repository's OTEL settings",
         "Project and local exporter variables are ignored",
         "Put the export in the managed env block"
        ],
        [
         "Plugin eval: every case 1.0 with --ablation none",
         "No baseline, so no evidence the plugin helped",
         "Run with the no-plugin baseline and read the difference"
        ]
       ]
      },
      {
       "cap": "Each list and its lock",
       "h": [
        "List",
        "Its lock",
        "Without the lock"
       ],
       "r": [
        [
         "permissions.allow",
         "allowManagedPermissionRulesOnly (also ignores user and project deny rules)",
         "Developers can add allow rules"
        ],
        [
         "sandbox.network.allowedDomains",
         "sandbox.network.allowManagedDomainsOnly",
         "Developers can add domains"
        ],
        [
         "allowedMcpServers",
         "allowManagedMcpServersOnly",
         "Developers can add servers: a soft allowlist"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Four managed files owned by different teams, merged in alphabetical order after managed-settings.json (each file is plain JSON; the // lines only name the file; key names as of December 2026, check docs.claude.com)",
      "text": "// managed-settings.json  (platform team)\n{ \"permissions\": { \"disableBypassPermissionsMode\": \"disable\" },\n  \"env\": { \"ANTHROPIC_BASE_URL\": \"https://llm-gw.courier.example\" },\n  \"apiKeyHelper\": \"/opt/courier/bin/gateway-key\" }\n\n// managed-settings.d/10-security.json  (security team)\n{ \"permissions\": { \"deny\": [\"Read(./.env)\", \"Read(./.env.*)\", \"Read(./secrets/**)\"] },\n  \"allowManagedPermissionRulesOnly\": true,\n  \"allowManagedMcpServersOnly\": true }\n\n// managed-settings.d/20-mcp.json  (platform team: list for the lock above)\n{ \"allowedMcpServers\": [ { \"serverUrl\": \"https://mcp.courier.example/routing/*\" },\n                         { \"serverUrl\": \"https://mcp.courier.example/depot/*\" } ] }\n\n// managed-settings.d/30-telemetry.json  (one per team: attributes differ)\n{ \"env\": { \"CLAUDE_CODE_ENABLE_TELEMETRY\": \"1\",\n           \"OTEL_METRICS_EXPORTER\": \"otlp\", \"OTEL_LOGS_EXPORTER\": \"otlp\",\n           \"OTEL_EXPORTER_OTLP_ENDPOINT\": \"https://otel.courier.example:4317\",\n           \"OTEL_RESOURCE_ATTRIBUTES\": \"team.id=depot,cost_center=cc-410\" } }\n\n// No forceLoginMethod / forceLoginOrgUUID: beside a gateway key they block start-up."
     },
     "know": [
      "Managed settings outrank user, project and local settings; lists can be extended, not shortened; a managed model is a default, so limit choice with availableModels.",
      "Ranking: server-managed, then MDM or OS policy (plist, HKLM), then file (managed-settings.json plus managed-settings.d/), then HKCU. Under the default first-wins, the highest source with any policy key wins and most keys in lower sources are ignored silently.",
      "Server-managed settings are skipped when the shell sets a non-default ANTHROPIC_BASE_URL or provider variable, when the key comes from apiKeyHelper, and for credentials of another organisation such as a Console API key.",
      "Check a machine with /status (Setting sources with the winning source, Skipped sources) and claude doctor. Broken managed values fail closed; a non-object managed file stops start-up.",
      "The managed CLAUDE.md guides; keys enforce. Each list has its own lock, and allowManagedPermissionRulesOnly does not lock MCP.",
      "MCP: lock plus list. Match remote servers by serverUrl and stdio servers by serverCommand; denylists always merge and win; a lock with no list blocks nothing.",
      "Telemetry export goes in the managed env block; repositories cannot turn it on or redirect it; manage the exporter selectors too. Leave OTEL_LOG_TOOL_DETAILS off fleet-wide.",
      "Gateway: one key per developer through apiKeyHelper, ANTHROPIC_BASE_URL in managed env, no forceLogin keys, a pinned tested version; the gateway routes, it does not choose the model.",
      "Shared Skills and plugins: read the code, review by someone other than the author, evaluate triggering on every model and coexistence, compare against a no-plugin baseline, pin versions and keep a registry.",
      "A shared Skill passes only on every model you use: read ambiguous cases but do not let them decide, fail a run with none, count a refusal as a miss, and keep a Skill that loads for another shared Skill's requests with its team until its description is fixed."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccdv-p/practice/episode-questions.md#q8--domain-8-the-weekend-the-reconciler-slept"
     ],
     "traps": [
      {
       "move": "Add a stronger rule to the managed CLAUDE.md so it holds on every machine",
       "why": "The managed CLAUDE.md is guidance Claude weighs, not something Claude Code enforces. Write the rule as a managed key such as permissions.deny."
      },
      {
       "move": "Set allowManagedPermissionRulesOnly and expect the MCP allowlist to be locked too",
       "why": "That lock covers permission rules only. The MCP list needs allowManagedMcpServersOnly, or users can add servers from their own settings."
      },
      {
       "move": "Turn on allowManagedMcpServersOnly, without any managed allowedMcpServers, to keep unapproved servers out",
       "why": "On its own the lock blocks nothing: with no managed allowlist, every server that passes the denylist loads."
      },
      {
       "move": "Trust the MDM lockdown after someone set one unrelated key in the admin console",
       "why": "Under first-wins the admin console becomes the winning source and most of the MDM profile is ignored without warning. Read Setting sources and Skipped sources in /status, and keep the policy in one source."
      },
      {
       "move": "Add forceLoginOrgUUID beside the gateway credential to keep developers inside the organisation",
       "why": "Any forceLogin setting blocks ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN and apiKeyHelper at start-up, so nobody can start a session through the gateway."
      },
      {
       "move": "Commit OpenTelemetry variables to each repository to switch telemetry on for its contributors",
       "why": "Claude Code ignores exporter variables in project and local settings. Put the export in the managed env block."
      },
      {
       "move": "Deliver the policy from the admin console for a fleet whose gateway keys come from apiKeyHelper",
       "why": "A key from apiKeyHelper never starts the server-managed fetch. Deliver through MDM or the managed file."
      },
      {
       "move": "Approve a shared plugin because its eval scored 1.0 everywhere, or because a trusted colleague wrote it",
       "why": "With --ablation none there is no baseline, so a perfect score shows nothing about the plugin's effect; and author trust is not review. Run the baseline comparison and have someone else review the code."
      }
     ]
    }
   ],
   "remember": [
    "One owner per file at the split; worktrees do not prevent merge conflicts.",
    "Adding agents to a shared-file pile-up only adds conflicts. Change worktree.baseRef only to change where a worktree starts.",
    "Price subagents by the query_source subagent series, not subagent_completed total_tokens. The workflow warning is advisory.",
    "Required Code Review check: gates nothing. Missing tally: no verdict. No mode line: enforced. An agent's token opens pull requests; branch rules, not prompts, stop it merging.",
    "Overall agreement hides the risky tier. Count misses per tier, and compare them with human misses.",
    "Succeeded and exit 0 are not proof. Trigger text is not consent. A pause stops new runs only; nothing missed runs later.",
    "A scheduled deployment keeps its agent version until you update it.",
    "Managed CLAUDE.md guides, keys enforce. Every list needs its own lock. One admin-console key can silence the whole MDM profile."
   ]
  },
  {
   "id": "technique",
   "code": "★",
   "title": "Exam technique",
   "w": null,
   "eps": "Before you start",
   "t": 8,
   "summary": "How the CCDV-P exam is laid out, how to read the evidence in a production scenario and name the failure class before you look at the options, the rules a production engineer applies in all eight domains, and the distractors that keep coming back.",
   "links": [
    [
     "📄",
     "Exam logistics and the domain weights",
     "read.html?doc=ccdv-p/exam-logistics.md"
    ],
    [
     "🎯",
     "Eight exam tips",
     "read.html?doc=ccdv-p/exam-tips.md"
    ],
    [
     "⚠",
     "Printable traps sheet",
     "flashcards.html?track=ccdv-p&mode=traps"
    ]
   ],
   "highlights": [
    "70 questions in 120 minutes, about 1 minute 43 seconds each. 720 on a 1,000-point scale passes. Answer every question: a blank earns nothing.",
    "Almost every question shows a system already running, gives you evidence (a trace, token counts, a stop reason, an error type, a score) and offers four actions. Name the failure class from the evidence before you read the options.",
    "A rule that must always hold belongs in code outside the model: a check on the tool that acts, an allowlist, an approval gate, a scoped credential, a spawn cap. A prompt steers; it does not enforce.",
    "Measure before you trust or change: replay the captured request before blaming the model, re-score the baseline with the same grader, calibrate a judge or AI reviewer against people before it gates anything.",
    "Integration, reliability and grounding is the largest domain at 20%, then Agent architecture at 17%. Observability and Evaluation are 12% each, Guardrails 11%, Debugging and Fleet operations 10% each, Cost and latency 8%."
   ],
   "subs": [
    {
     "title": "Read the evidence, name the failure class",
     "w": null,
     "scope": "",
     "short": "A CCDV-P question describes a system that is already in production and hands you evidence. The skill is reading that evidence and naming what kind of failure it shows. Once the class is named, three of the four options usually fix a different class.",
     "terms": [
      [
       "failure class",
       "the kind of failure the evidence shows: a rate limit, a length stop, a refusal, a cache miss, a retrieval miss, an injection path, a missing span, a biased judge"
      ],
      [
       "evidence",
       "what the stem gives you to reason from: a trace, a stop_reason, an error type and status code, token counts by part, cache read counts, an eval score with its interval, a red-team result"
      ],
      [
       "qualifier",
       "the word that sets the test: first, most likely cause, best next step, which change fixes it"
      ],
      [
       "boundary",
       "the place where the failure happens and where the fix belongs: the tool call, the retry path, the retriever, the hand-off between agents, the gate before merge"
      ],
      [
       "distractor",
       "a plausible wrong option, usually a sound fix for a different failure class or a change that makes the symptom quieter without touching the cause"
      ],
      [
       "scaled score",
       "your result on a 1,000-point scale; 720 passes"
      ]
     ],
     "lesson": [
      "The Developer Foundations exam mostly asks whether you know which mechanism does what. The Professional exam assumes you do. It shows you a running system with a fault, gives you numbers or a trace, and asks which action deals with the cause. Each of the four options is a real technique that fixes something. Only one fixes this.",
      "So read the stem in a fixed order. First, the evidence: what was measured, and what does it show? Second, the qualifier: is the question asking what to do first, what the most likely cause is, or which change fixes it? Third, the constraint, if there is one: a latency target, a cost ceiling, a privacy rule such as zero data retention, a deadline. Only then read the options.",
      "Name the failure class out loud before you look at the answers. A trace with three different stop conditions in one retry path is a classification failure, not a capacity failure. A cache read count that drops to zero after a deploy is a prefix change, not a model change. A judge that picks the first response far more often than people do is a position bias, not a rubric problem. Once you have named it, most options sort themselves.",
      "Picture a ferry operator's booking assistant. Its error rate doubled overnight. Option A retries every failure three more times. Option B moves all traffic to a fallback model. Option C splits the retry path by stop reason: back off on rate limits, raise the output budget on length stops, route refusals to a person. Option D adds an alert on the error rate. The evidence in the stem shows length stops being retried unchanged. Only C acts on that. A makes it worse, B swaps one failure for another, and D tells you about a failure you already know about.",
      "Watch for the option that is right for a neighbouring question. An alert is the right answer when the question asks how you would have noticed sooner. It is the wrong answer when the question asks what stops the problem: logging and alerting detect, they do not prevent. A fix is wrong when the question asks you to find which requests the fault affects; that question wants a cohort analysis. Read the verb in the question.",
      "Look for the first stage that lost the thing you needed. In retrieval, find the first stage where the right passage dropped out: the chunker, the embedding search, the keyword search, the reranker, the cut to the top few. In an agent run, find the first span where the state went wrong. In an incident, find the change of yours that landed in the window. The cause sits at the first point of loss, and the right answer acts there.",
      "Time matters. At about 1 minute 43 seconds a question you cannot afford to reread a long trace three times. Read the evidence once with a purpose: you are looking for the class. If a question still has two strong options after a minute, mark your best choice, flag it and move on. Coming back with a fresh eye after the rest of the paper is worth more than a third read now.",
      "The exam weights the domains differently, so spend your study time the same way. Integration, reliability and grounding is the largest at 20%; agent architecture is 17%. Cost and latency is the smallest at 8%, but its ideas (caching, batching, routing, effort) appear inside questions from other domains too."
     ],
     "know": [
      "Evidence first, qualifier second, constraint third, options last.",
      "Name the failure class before reading the options; most distractors fix a different class.",
      "Alerts and logs detect; they are wrong when the question asks what prevents.",
      "Find the first stage or span where the needed thing was lost; the fix belongs there.",
      "A bigger or different model is almost never the first action: replay the captured request first.",
      "Flag a question that is still close after a minute and come back to it."
     ],
     "traps": [
      {
       "move": "Read the four options first and look for the most advanced technique.",
       "why": "Every option is a real technique. Without the failure class you cannot tell which one fits, and the advanced one is often a fix for a different problem. Read the evidence and name the class first."
      },
      {
       "move": "Choose the option that adds monitoring because visibility always helps.",
       "why": "Visibility helps the next incident, not this one. When the question asks what fixes or prevents the problem, an alert or a log line is a distractor: it detects rather than prevents."
      },
      {
       "move": "Pick the change that makes the symptom go away fastest.",
       "why": "Retrying harder, moving all traffic or raising a limit can quieten a symptom while the cause stays. The exam rewards the action that removes the cause at the boundary where it happens."
      },
      {
       "move": "Reread a long trace until you are sure.",
       "why": "At under two minutes a question you lose the rest of the paper. Read once looking for the class, decide, flag if unsure and return at the end."
      }
     ]
    },
    {
     "title": "The production engineer's rules",
     "w": null,
     "scope": "",
     "short": "A handful of rules decide most CCDV-P questions across all eight domains. Enforce must-hold rules in code outside the model, branch on the signal instead of treating every failure alike, change one thing and measure it, and earn trust in any automated grader before it gates a release.",
     "terms": [
      [
       "deterministic control",
       "a check in code that runs whatever the model says: an allowlist on a tool, an approval gate, a spawn cap, a scoped credential, a schema check"
      ],
      [
       "least privilege",
       "giving an agent or a tool only the data and permissions this task needs, such as a CRM token scoped to the ticket's own account"
      ],
      [
       "branch on the signal",
       "handling each failure class on its own path: stop_reason, error type and status code decide what happens next"
      ],
      [
       "baseline",
       "the measurement of the current system on the same cases, with the same grader, that a change is compared against"
      ],
      [
       "calibration",
       "measuring an automated judge or AI reviewer against human labels before letting it decide anything"
      ],
      [
       "idempotency key",
       "an identifier sent with an action so that a repeat after a restart or retry does not do it twice"
      ]
     ],
     "lesson": [
      "Rule one: if it must always hold, enforce it outside the model. A sentence in the system prompt saying 'never email anyone outside the customer's account' steers the model, and injected text can steer it back. A recipient allowlist on the email tool, an approval step before external sends, and a CRM credential scoped to one account close the path whatever the model is told. The same rule covers spawn limits, budgets, destructive commands and merges: put the limit in the code that runs the tool.",
      "Rule two: branch on the signal. A rate limit, a response cut off at max_tokens, a refusal, an overloaded API and a context-window error are different failures. Each needs its own handling: back off and retry, raise the output budget, send to a person or a safety path, wait or fail over, trim the context. One retry path for all of them is a root cause in its own right, and the exam returns to it again and again.",
      "Rule three: make actions safe to repeat. Production agents restart, retry and resume. Any action with an effect outside the run (a payment, an email, a ticket, a deployment) needs a recorded ID or an idempotency key so that a second attempt is recognised. Resuming from a durable log beats asking the model to remember what it already did.",
      "Rule four: change one thing, then measure it on the same cases. Compare the candidate with the baseline case by case, on a held-out set, with an interval, against release criteria written before the run. If the grader changed, re-score the baseline with the new grader before comparing. A one-point lead on a different grader is not evidence.",
      "Rule five: earn trust before you grant authority. An LLM judge or an AI code reviewer starts in shadow mode. Measure its agreement with people, check it for position and length bias, and only then let it gate a release or a merge. When it drifts after a model update, take the authority away again until it is re-measured.",
      "Rule six: replay before you blame the model. When an answer is wrong, capture the exact request (system prompt, tools, context, settings) and replay it with everything else fixed. Most faults turn out to be in the harness, a tool, the retrieved data or the configuration. A larger model chosen before the replay hides the cause and adds cost.",
      "Rule seven: read the dated facts as dated. Model names, beta headers, limits and prices move. The exam tests the judgement, and the notes on this site mark product facts with an as-of date. Where a question turns on a fact, it is a stable one; where you are unsure of a detail, the rule above it usually still decides the answer.",
      "Picture a seed bank's catalogue agent that a red team tricked into sending private donor records to an outside address. Option A strengthens the system prompt. Option B lowers the effort level. Option C logs every outbound email. Option D puts an allowlist on the email tool and scopes the donor database to the record in hand. A steers, B does not remove the capability, C detects after the fact. D is the only control that closes the path whatever the injected text says."
     ],
     "know": [
      "Must-hold rules: code outside the model, on the tool that acts.",
      "Private data, untrusted input and an outbound channel together are the high-risk combination; break one leg with a control.",
      "One retry path for every failure class is itself the root cause.",
      "Effects outside the run need idempotency keys or recorded IDs.",
      "Compare case by case against a baseline scored by the same grader.",
      "Judges and AI reviewers gate nothing until calibrated against people.",
      "Replay the captured request before changing the model."
     ],
     "traps": [
      {
       "move": "Strengthen the system prompt so the agent refuses the unsafe action.",
       "why": "A prompt is not an enforceable boundary; injected text can override it. Put an allowlist, approval gate or scoped credential on the tool that acts."
      },
      {
       "move": "Lower the effort level so the agent does less on its own.",
       "why": "Lower effort changes how much the model reasons, not what its tools can do. The capability is still there; remove or gate it in code."
      },
      {
       "move": "Add more retries with a longer backoff for every error.",
       "why": "Retrying a length stop or a refusal unchanged repeats the failure and burns tokens. Split the path by stop reason and error type."
      },
      {
       "move": "Let the new LLM judge gate releases because it scores consistently.",
       "why": "Consistent is not correct. A judge that has not been measured against people can be consistently biased. Calibrate it in shadow mode first."
      },
      {
       "move": "Switch to a larger model because the answers got worse.",
       "why": "Replay the captured request with everything else fixed first. The cause is usually in the harness, tools, data or settings, and a bigger model hides it."
      }
     ]
    },
    {
     "title": "Distractors that recur",
     "w": null,
     "scope": "",
     "short": "The same wrong answers come back across the eight domains, dressed for each scenario. Learn their shapes and you can strike two options in most questions before you weigh the last two.",
     "terms": [
      [
       "the stronger prompt",
       "an option that adds or sharpens an instruction where a control in code is needed"
      ],
      [
       "the bigger model",
       "an option that upgrades the model before anyone has found the cause"
      ],
      [
       "the louder alarm",
       "an option that adds logging, an alert or a dashboard when the question asks what fixes or prevents"
      ],
      [
       "the blanket retry",
       "an option that retries or backs off every failure the same way"
      ],
      [
       "the permanent reroute",
       "an option that moves all traffic to a fallback for good, trading one failure for another"
      ],
      [
       "the unmeasured gate",
       "an option that lets a judge, classifier or AI reviewer decide before it has been calibrated"
      ]
     ],
     "lesson": [
      "The stronger prompt. It appears in security, orchestration, unattended runs and fleet configuration questions. It is right only when the question is about guidance the model should weigh, not a rule that must hold. If the stem says the rule failed once already, or that untrusted text reaches the agent, the prompt option is the trap.",
      "The bigger model. It appears in debugging, evaluation and incident questions. It is tempting because quality fell. It is wrong until the captured request has been replayed and the fault located; during an incident it adds risk and hides the cause. It is also wrong when the evidence shows a boundary failure that any model would hit.",
      "The louder alarm. Logging, alerts and dashboards are good engineering and the right answer to 'how would you have caught this sooner'. When the question asks which change closes the path or fixes the cause, they detect rather than prevent. Read the verb.",
      "The blanket retry. More attempts or a wider backoff for every failure. It fixes a burst of rate limits and makes every other class worse. Its cousins: a lower max_tokens offered as a cure for an output-token rate limit, a higher tier offered for an overloaded API, a queue with no maximum size.",
      "The permanent reroute and the switched-off fallback. Moving every request to the fallback model for good, or turning the fallback off so failures show, both trade one problem for another. So does a fallback model with a smaller context window than the requests need. Fallbacks are for the failure they were built for, with parity checked per platform.",
      "The unmeasured gate. A judge, a classifier or an AI code reviewer given gating authority before anyone measured it against people, or kept as the only check on a risky path that the input text can steer. The fix is shadow mode, calibration, and a human or deterministic check where the stakes are high.",
      "The out-of-scope fix. An answer that is good engineering for a later stage or a different skill: a fix when the question asks you to size the problem, an alert when it asks what to emit, a new framework when one changed setting would do. And the all-or-nothing change: keeping every part of the harness after a model upgrade, or stripping them all at once, when the evidence supports changing one.",
      "When two options survive, prefer the one that acts at the boundary the evidence points to, changes one thing, and can be measured. Between a control in code and a process that relies on people remembering, take the control. Between a targeted change and a sweeping one, take the targeted change."
     ],
     "know": [
      "Stronger prompt where a control is needed: strike it.",
      "Bigger model before a replay: strike it.",
      "Alert or log when the question asks what prevents: strike it.",
      "One retry path for every failure: strike it.",
      "Permanent reroute or a fallback with a smaller context window: strike it.",
      "A gate on an uncalibrated judge, classifier or reviewer: strike it.",
      "Of the last two, take the one that acts at the boundary and changes one thing."
     ],
     "traps": [
      {
       "move": "Pick the answer that changes the most, so the problem cannot recur.",
       "why": "Sweeping changes mix causes and cannot be measured. The exam favours the targeted change at the boundary the evidence names, measured against a baseline."
      },
      {
       "move": "Treat 'add an alert' as a safe answer when unsure.",
       "why": "It is safe only when the question asks about noticing. When it asks what fixes or prevents, the alert is the classic distractor."
      },
      {
       "move": "Move all traffic to the fallback model until the vendor fixes it.",
       "why": "A permanent reroute swaps one failure for another and may break features or context limits on the fallback. Fail over per failure class, check parity, and roll back when the cause clears."
      },
      {
       "move": "Approve a shared Skill or MCP server because a trusted colleague wrote it.",
       "why": "Authorship is not a quality bar. Shared Skills, prompts and servers pass the same evaluation and review before they spread across teams."
      }
     ]
    }
   ],
   "remember": [
    "Evidence, class, boundary, then options.",
    "If it must hold, it lives in code.",
    "Branch on the signal.",
    "Replay before you blame the model.",
    "Calibrate before you gate.",
    "Alerts detect; controls prevent."
   ]
  }
 ]
};
})();
