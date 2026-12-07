/* CCDV-F study notes for learn.html.
   Structure follows Anthropic's CCDV-F exam guide v1.1 (effective 7 December 2026): 8 domains, 24 skills.
   The guide publishes domain weights only, so sub-skill w is null. Sitting on or before 6 December 2026? That exam used v1.0
   (53 items, different weights): see ccdv-f/exam-logistics.md.
   Explanations are paraphrased from Anthropic's Developer course material and documentation; traps restate the distractor patterns of a
   practice set in our own words. No exam item is reproduced. Product facts carry an as-of date: confirm at docs.claude.com.
   Sub-skill fields: title, w, short (the idea in a nutshell), terms [[term, plain meaning]], scope, lesson [paragraphs], tables [{cap, h, r}], code {cap, text},
   know [bullets], build [label, url], traps [{move, why}]. */
(function(){
window.LEARN_DATA = window.LEARN_DATA || {};
window.LEARN_DATA["ccdv-f"] = {
 "title": "CCDV-F study notes",
 "name": "Claude Certified Developer – Foundations",
 "intro": "Every skill in the CCDV-F exam guide v1.1 (exams from 7 December 2026): lesson, traps and a hands-on build.",
 "asOf": "4 December 2026",
 "guide": [
  "📄",
  "Official exam guide (v1.1, from 7 December 2026)",
  "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf"
 ],
 "glance": [
  [
   "Items",
   "70, of which 60 are scored and 10 are unscored; each item says how many to select"
  ],
  [
   "Time",
   "120 minutes"
  ],
  [
   "Pass mark",
   "720 on a 100–1,000 scale"
  ],
  [
   "Fee",
   "$125 USD"
  ],
  [
   "Delivery",
   "Pearson VUE, online or test centre"
  ],
  [
   "Valid for",
   "12 months"
  ]
 ],
 "exam": "ccdv-f/practice/mock-exam-player.html",
 "flash": "flashcards.html?track=ccdv-f",
 "path": "path.html?track=ccdv-f",
 "repo": "https://github.com/chittychat-studio/ccdvf-course",
 "overview": [
  [
   "▶",
   "EP 00 · The exam: format and the eight domains (6 min)",
   "https://youtu.be/alqhsExgcR8"
  ],
  [
   "▶",
   "Wrap-up · Tips and traps per domain (54 min)",
   "https://youtu.be/KzK9R89sMtM"
  ]
 ],
 "domains": [
  {
   "id": "d1",
   "code": "D1",
   "title": "Agents and workflows",
   "w": 17,
   "eps": "EP 02",
   "t": 1,
   "summary": "When a task needs a workflow and when it needs an agent, where the loop should run (your own harness or a managed runtime), how to build it with hooks for what must always happen, and how to diagnose a misbehaving agent from its trace.",
   "links": [
    [
     "▶",
     "Watch EP 02 (9 min)",
     "https://youtu.be/2WyMrBTmmUs"
    ],
    [
     "⌨",
     "Build: ep02-agents (TypeScript)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep02-agents"
    ]
   ],
   "highlights": [
    "17% of the exam from 7 December 2026 (was 14.7%).",
    "Climb in order: one API call, then a workflow, then an agent. Move up only when the simpler pattern cannot cope with the variation.",
    "Workflow when you can write the steps in code; agent when you can state the goal and tools but not the path.",
    "A subagent starts with a clean context. Its brief, its tools and its exit condition are all it has.",
    "Put the human check in before an irreversible tool is wired, not after the first bad write."
   ],
   "subs": [
    {
     "title": "Architecture and runtime selection",
     "w": null,
     "short": "Use a workflow when you can write the steps down and an agent when you can only state the goal and the tools; split work across subagents under an orchestrator only where the parts are separate. Then choose where the loop runs: your own harness when you must control the runtime and where data lives, or a managed, sandboxed runtime when you want sessions run for you.",
     "terms": [
      [
       "workflow",
       "code that calls Claude at fixed, pre-written steps; you own the path and the model fills in each step"
      ],
      [
       "agent",
       "a loop in which the model picks the next tool call itself until the goal is met or an exit condition fires"
      ],
      [
       "manager / supervisor agent",
       "the top-level agent that interprets the request, routes work to subagents, sequences them and reconciles their outputs"
      ],
      [
       "subagent",
       "a worker agent started with a clean context, its own short tool list and a brief; it returns a summary, not its whole history"
      ],
      [
       "hand-off contract",
       "the agreed shape of what one stage passes to the next (fields, schema), checked before the next stage starts"
      ],
      [
       "tool budget",
       "a cap on how many tool calls a subagent may make, enforced by the manager"
      ],
      [
       "hybrid",
       "a workflow for the standard path that calls an agent only at the one decision point that needs judgement"
      ],
      [
       "Managed Agents",
       "Anthropic-hosted agent runtime: you define the agent as an API resource and Anthropic runs the loop and a sandbox server-side (beta at the time of writing)"
      ],
      [
       "self-hosted vs Anthropic-hosted",
       "whether the loop and tool execution run on infrastructure you control (SDK or raw loop, possibly in your own cloud) or on Anthropic's"
      ],
      [
       "ZDR",
       "Zero Data Retention: an arrangement under which request and response data are not stored after the call; eligibility varies by feature and model"
      ],
      [
       "execution environment",
       "where the agent loop and its tools actually run: your own process and infrastructure, or a sandbox the platform provides"
      ],
      [
       "session (Managed Agents)",
       "one running agent instance in an environment, working on a task; it is stateful and can be resumed"
      ],
      [
       "audit constraint",
       "a requirement to show afterwards which step ran, with what input, and who approved it"
      ]
     ],
     "scope": "Judging whether a workflow or an agent fits the business requirements, error tolerance and audit constraints; choosing the orchestrator and subagent split; and choosing where the loop runs: a harness you host yourself or a managed, sandboxed agent runtime.",
     "lesson": [
      "The first design decision is the pattern, and getting it wrong only shows up in production. A workflow is code that calls Claude at steps you have written down; you own the path and the model fills in each step. An agent is a loop in which the model chooses the next tool call; you give it a goal and a toolset and it finds the path. An agent used where a workflow would do adds context cost, harder debugging and behaviour that lives in transcripts. A workflow used where an agent is needed breaks the first time an input falls outside the path.",
      "Agents carry overhead: coordination, a growing context and more places to fail. Observability needs transcript-level tooling rather than ordinary logs. So the rule is to start with the simplest thing that works (a single call), move to a workflow, and reach for an agent only when the simpler pattern cannot handle the variation the task brings.",
      "Hybrids are often the right answer. A workflow runs the standard path deterministically and an agent is invoked only at the one decision point that needs judgement, such as an invoice in an unexpected format that must be rerouted, queried or flagged for a person.",
      "In a manager (supervisor) hierarchy, a top-level agent interprets the request, routes it, sequences specialised subagents and reconciles their outputs. Each subagent has its own tools and its own short history, isolated from the others. Isolation keeps each worker focused; the manager is where quality control lives: tool budgets per subagent, schema checks on outputs, and explicit hand-off contracts between stages.",
      "Why subagents improve task execution. Each one sees only its own brief and tools, so its tool choice is sharper and its window isn't filled with other workers' history. Independent subagents can run in parallel. A failure stays inside one worker, where the manager can retry or replace it. The price is coordination and tokens, so split only where the parts are genuinely separate.",
      "Error tolerance and audit constraints belong in the pattern decision. If a wrong step is expensive, or every step must be explained to an auditor, fixed steps in code give you a record per step and a place to put a check. If the business accepts some variation in the path and the toolset bounds the damage, an agent is acceptable. State these two constraints before choosing; they often settle it.",
      "There are three wiring paths for the same loop, ordered by how much runtime you hand off. A raw loop on the Messages API: your code sends each request, reads the tool_use blocks, runs the tools and appends the results. Full control, and every behaviour (context management, parallel tool handling, retries) is code you write and test. The Agent SDK: the same loop inside your own process, with tool execution plumbing, context management and iteration already built. Claude Managed Agents: Anthropic runs the loop and the execution sandbox server-side; you define the agent once (model, system prompt, tools, MCP servers, skills) as a versioned API resource, refer to it by id and stream results back.",
      "Choose by deployment and compliance constraints, not by what is fastest to prototype. Managed sessions are stateful and stored by Anthropic, which is why (as the course states) they are not currently eligible for Zero Data Retention or a HIPAA BAA. A workload carrying PHI or under a ZDR requirement goes to the Agent SDK or a raw loop on a covered configuration, however well the managed path fits operationally. A common progression is to prototype on the SDK and move to managed agents for production; expect to re-express the definition, not export it.",
      "Runtime selection is a separate decision from the pattern. A self-hosted harness (a raw loop on the Messages API, or the Agent SDK inside your own process) keeps the loop, the tools, the files and the logs on infrastructure you control. A managed runtime runs the loop for you. With Claude Managed Agents (in beta; docs checked 4 December 2026) you define an agent (model, system prompt, tools, MCP servers, skills), define an environment (where sessions run: an Anthropic-managed cloud sandbox, or a sandbox on your own infrastructure), create a session that pairs the two, and send it a task as an event. You follow the work by reading that session's event stream, using the session identifier, until the session reports that it is idle.",
      "Two consequences are worth knowing. Managed sessions are stateful: history, sandbox state and outputs are stored server-side, so they resume cleanly, but that storage has to be acceptable for the data involved. And session events are not Messages API streaming events. A Messages stream describes one response, from message_start to message_stop; a session event stream describes a long-running agent (user turns, tool activity, status changes). Code written for one does not parse the other."
     ],
     "tables": [
      {
       "cap": "Workflow or agent",
       "h": [
        "Choose a workflow when…",
        "Choose an agent when…"
       ],
       "r": [
        [
         "You can write the exact steps in code.",
         "You can state the goal and the tools, but not the path."
        ],
        [
         "A wrong step is costly and step-level guardrails matter.",
         "The path cannot be listed in advance."
        ],
        [
         "You need observability with standard tooling.",
         "Some non-determinism is acceptable and the toolset bounds what the agent can do."
        ],
        [
         "Inputs come from a known, constrained set.",
         "Inputs vary unpredictably in content and structure."
        ],
        [
         "Every run follows the same sequence.",
         "The task needs the model to sequence tools creatively."
        ]
       ]
      },
      {
       "cap": "Three wiring paths",
       "h": [
        "Path",
        "Who runs the loop",
        "Pick it when",
        "What you take on"
       ],
       "r": [
        [
         "Raw Messages API loop",
         "Your code, every iteration",
         "You need full control or have constraints a library won't fit",
         "Context management, parallel tools, retries: all yours to build and test"
        ],
        [
         "Agent SDK",
         "The SDK, in your process",
         "You want the loop built but must keep execution in your environment (e.g. PHI, ZDR)",
         "Your code still executes tools; config is code and filesystem based"
        ],
        [
         "Managed Agents",
         "Anthropic, server-side, with a sandbox",
         "Long-running tasks, you want a managed sandbox, no loop to build",
         "Server-side stateful sessions that can run for minutes or hours, results streamed back over SSE, agent-as-resource format, the managed sandbox's tools; public beta at the time of writing"
        ]
       ]
      },
      {
       "cap": "Self-hosted harness or managed runtime",
       "h": [
        "Choose a self-hosted harness when…",
        "Choose a managed, sandboxed runtime when…"
       ],
       "r": [
        [
         "Data must stay in your region, cloud or network, and you must prove it.",
         "Server-side session storage is acceptable for this data."
        ],
        [
         "You need custom dispatch, your own permission layer, or tools that reach private systems directly.",
         "You want long-running, resumable sessions without building the loop, the sandbox and the state store."
        ],
        [
         "You already operate the infrastructure and its monitoring.",
         "The work needs a sandbox for code and files and you don't want to run one."
        ],
        [
         "Every component must pass through your own gateway and audit log.",
         "The team is small and operating a harness would be the main cost."
        ]
       ]
      }
     ],
     "know": [
      "Simplest first: single call, then workflow, then agent.",
      "A manager or supervisor agent routes, sequences and reconciles; subagents each keep isolated context and their own tool list.",
      "When subagents duplicate tool calls, overrun budgets or contradict each other, the fix is a stronger manager layer: per-subagent tool budgets, schema validation before passing work on, and explicit hand-off contracts.",
      "A ticket that spans billing, shipping and product issues is a case for an orchestrator delegating each sub-issue to a dedicated subagent, so each is tracked separately.",
      "Workflow for the standard path plus an agent at the exception point is often better than either pure form.",
      "Subagents help through focus (own brief, own tools), isolation (own window) and parallelism; they cost coordination and tokens.",
      "Regulated data decides the endpoint, credentials, region and log destination before any prompt design: privilege, HIPAA, GDPR and residency, FedRAMP, internal policy.",
      "Per the course, the direct API does not currently offer EU data residency; EU residency routes through Bedrock or Vertex with the region pinned.",
      "A residency rule decides the deployment first: self-host the loop in the required region (bring your own cloud) or use a cloud platform with the region pinned, even if the team wants to ship fast; reduce the operational load afterwards.",
      "Per the course, privileged or regulated work goes through the firm's approved LLM gateway with SSO and full request logging, because the direct API does not keep conversation content for you to audit.",
      "Decide the pattern from the requirements: are the steps known, how much error is tolerated, what must be audited.",
      "Managed Agents in four nouns: agent, environment, session, events. Follow a session by its identifier.",
      "Session events and Messages API streaming events are different streams with different shapes.",
      "A managed runtime stores session state server-side; check that against residency and retention rules first."
     ],
     "build": [
      "Build: ep02-agents",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep02-agents"
     ],
     "traps": [
      {
       "move": "Use a fully autonomous agent for every invoice, standard or not",
       "why": "Known steps gain nothing from model-directed control and still pay its cost and risk. Use a workflow for the standard path and call an agent only at the decision point."
      },
      {
       "move": "Let subagents read each other's outputs and settle contradictions among themselves",
       "why": "That removes the one place where checking happens. Strengthen the manager: tool budgets, schema checks and hand-off contracts."
      },
      {
       "move": "Collapse the three subagents into one large-context call",
       "why": "You lose focus and isolation, and the missing oversight is still missing. Fix the coordination layer instead."
      },
      {
       "move": "Add retries and a shared trace log to each subagent so the team can audit later",
       "why": "Auditing after the fact does not stop redundant calls or contradictions reaching the user. Enforce budgets and validation in the manager."
      },
      {
       "move": "A multi-issue ticket just needs more detailed prompting to track what is resolved",
       "why": "Prompting alone does not give each sub-issue its own state. An orchestrator with dedicated subagents does."
      },
      {
       "move": "Let the supervisor and its subagents share one growing conversation history",
       "why": "Isolation is the point. Each subagent keeps its own short history and tool list; the manager reconciles."
      },
      {
       "move": "Give every standard, known step its own subagent under a manager",
       "why": "Known steps need a workflow, not agentic overhead. Use an agent only at the exception point."
      },
      {
       "move": "Hard-code a fixed billing, then shipping, then product sequence for every ticket",
       "why": "Tickets differ in which sub-issues they hold. An orchestrator delegates each one it finds to a dedicated subagent."
      },
      {
       "move": "Ship on Anthropic-hosted infrastructure now and flag data residency for a compliance review after launch",
       "why": "That breaches the policy from day one. Meet residency first (self-host, or a region-pinned platform), then cut the operational overhead."
      },
      {
       "move": "Pilot on self-hosting, then move to the hosted path once data handling is understood",
       "why": "Residency applies for the life of the system, not just the pilot."
      },
      {
       "move": "Deploy on the hosted path while asking compliance to change the residency policy",
       "why": "You are in breach until the policy changes, if it ever does."
      },
      {
       "move": "Parse the Managed Agents session stream with the handler written for Messages API streaming",
       "why": "They are different event streams. Follow the session by its identifier and handle session events; keep Messages events for single responses."
      },
      {
       "move": "Choose the managed runtime because the demo was quickest to build on it",
       "why": "Runtime follows the constraints: where data may live, what must be audited and what you must control. Speed of prototyping isn't one of them."
      },
      {
       "move": "Pick an agent because the task sounds complex, without asking how much error the business tolerates",
       "why": "Low error tolerance and a per-step audit requirement point to a workflow with checks, or a hybrid. State the constraints first."
      }
     ]
    },
    {
     "title": "Agent SDK construction and hooks",
     "w": null,
     "short": "Build the loop once and build it correctly: tools registered, a scoped system prompt, every tool_use answered, an exit condition. Anything that must happen on every run (a check, a log line, a block, an approval) goes in a hook or in harness code, because a prompt instruction only makes it likely.",
     "terms": [
      [
       "agent loop",
       "send a request, run any tools Claude asks for, send the results back, repeat until an exit condition"
      ],
      [
       "harness",
       "the code around the model that runs the loop: dispatches tool calls, manages history and context, applies permissions and hooks, stops the run"
      ],
      [
       "Claude Agent SDK",
       "Anthropic's library (Python, TypeScript) that gives you Claude Code's loop, tools, permissions and hooks inside your own process"
      ],
      [
       "hook (SDK)",
       "a callback the harness runs at a lifecycle point, such as before a tool call, whatever the model decides"
      ],
      [
       "checkpoint",
       "saved intermediate state that a long task can resume from after an interruption"
      ],
      [
       "agent definition",
       "the configuration of an agent: its description, system prompt, allowed tools and model"
      ],
      [
       "PreToolUse / PostToolUse",
       "hook points before and after a tool runs; the first can block the call or ask for approval, the second can check, log or reshape the result"
      ],
      [
       "deterministic action",
       "something code performs on every run, independent of what the model decides"
      ]
     ],
     "scope": "Building and correcting Claude Agent SDK agent definitions, custom agent loops and harnesses, and hook configurations, so that required actions run every time instead of when the model chooses to.",
     "lesson": [
      "A harness is everything around the model that turns one call into a dependable agent: the loop, tool dispatch, history and context management, permissions, hooks, retries and the stop rule. Writing a custom loop means writing a harness. The Agent SDK ships one, the same one that runs Claude Code: built-in tools, permission modes, a per-call allow-or-deny callback, subagents, resumable sessions, and hooks (callbacks on events such as PreToolUse and PostToolUse) for actions that must happen deterministically, such as blocking a write outside the workspace or logging every call. Don't rely on the SDK's default for loading CLAUDE.md and filesystem settings; set it explicitly (check the option name and default at docs.claude.com).",
      "Whatever the path, four things hold: register the tools, scope the system prompt to the task (a broad prompt gives broad, unreliable routing), handle every tool_use with a tool_result, and define exit conditions that do not depend on the model volunteering to stop. Add at least one human-in-the-loop point.",
      "When a team has chosen the SDK to avoid writing a loop, it should let the SDK handle the loop, dispatch and history. When an agent has accumulated customisations over SDK defaults, judge each one on its original reason and on what the SDK can now do; neither revert all nor keep all on trust.",
      "Hooks are how a required action becomes deterministic. A hook is your function registered at a fixed point in the loop. PreToolUse runs before a tool call and can allow it, deny it with a reason the model sees, or ask for approval. PostToolUse runs after it and can validate, log or normalise the result before the model reads it. The model can't skip a hook, forget it or be talked out of it. So the test for where a rule belongs is simple: if it is a preference, write it in the prompt; if it must always hold, put it in a hook or in the harness.",
      "Order matters for required sequences. If an identity check must come before a refund, a PreToolUse hook on the refund tool that refuses until the check has succeeded enforces the order. Telling the agent to 'always verify first' produces a system that verifies most of the time.",
      "Correcting a definition usually means one of five things: a required step that lives only in the prompt (move it to a hook); a tool list broader than the task (cut it to what the agent needs); a system prompt that mentions tools the agent doesn't have; a hook matcher that misses the tool that matters, or covers every tool and slows everything; and no exit condition. Read the definition against the failure in the trace and fix the one that explains it."
     ],
     "tables": [
      {
       "cap": "Where the human check goes",
       "h": [
        "Insertion point",
        "Trigger",
        "Risk it addresses"
       ],
       "r": [
        [
         "Before a destructive tool call",
         "About to write, delete or send",
         "High: irreversible actions"
        ],
        [
         "After a planning step",
         "Plan made, execution about to start",
         "Medium: a wrong plan wastes every later step"
        ],
        [
         "On unexpected output",
         "Error flag, empty result, value out of bounds",
         "Variable: failures retries alone won't fix"
        ]
       ]
      }
     ],
     "know": [
      "Loop checklist: tools registered, system prompt scoped, tool-use loop handled, human check placed, exit conditions defined.",
      "Long tasks with clear checkpoints: persist intermediate state and resume from the last good checkpoint.",
      "Hooks give deterministic actions inside the agent; they run whether or not the model 'remembers' a rule.",
      "The system prompt must not mention tools the agent doesn't have; it invites calls that can't succeed.",
      "Must always happen → hook or harness code. Usually should happen → prompt.",
      "PreToolUse can block or require approval before the action; PostToolUse sees the result after it.",
      "Scope a hook's matcher to the tools that carry the risk.",
      "An agent definition is correct when its tools, prompt and hooks all match the task and nothing else."
     ],
     "build": [
      "Build: ep02-agents",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep02-agents"
     ],
     "traps": [
      {
       "move": "We chose the Agent SDK, but we'll write our own loop and history layer next to it",
       "why": "That rebuilds what you adopted the SDK to avoid. Let it handle the loop, dispatch and history."
      },
      {
       "move": "Revert every customisation to SDK defaults to simplify maintenance",
       "why": "Some were added for real reasons. Decide each on its original rationale and the SDK's current capability."
      },
      {
       "move": "Raise the timeout to hours so interruptions are rare enough to ignore",
       "why": "Rare is not never. Checkpoint intermediate state and reload it on resume."
      },
      {
       "move": "Run two copies of every long task and take whichever finishes first",
       "why": "Double the cost and still no ability to resume. Checkpointing is the pattern."
      },
      {
       "move": "Write 'you MUST call the audit logger after every write' in capitals in the system prompt",
       "why": "Emphasis raises the odds; it isn't a guarantee. A PostToolUse hook on the write tool logs every time."
      },
      {
       "move": "Add a second agent to check that the first one ran the required step",
       "why": "That is another probabilistic layer. Enforce the step in a hook; keep review agents for judgement, not guarantees."
      },
      {
       "move": "Enforce the order of two tools with few-shot examples of the right order",
       "why": "Examples shape behaviour but don't bind it. A PreToolUse gate on the second tool does."
      }
     ]
    },
    {
     "title": "Agent pattern diagnosis",
     "w": null,
     "short": "Most agent failures are a pattern problem, not a model problem. Know the patterns (tool-use loop, chaining, routing, orchestrator and workers, evaluator and optimiser, graphs), then read the trace and match the symptom to the one that is missing: the loop ends early or never, workers share context, nothing persists, the window fills.",
     "terms": [
      [
       "tool-use loop",
       "the model calls a tool, reads the result and decides the next step, until it ends its turn"
      ],
      [
       "prompt chaining",
       "a fixed sequence of calls in which each step's output feeds the next"
      ],
      [
       "routing",
       "classify the input first, then send it to the prompt or model built for that class"
      ],
      [
       "orchestrator-workers",
       "a lead agent decomposes the task, fans out to subagents in their own contexts, then synthesises"
      ],
      [
       "evaluator-optimiser",
       "one call drafts, another critiques it against a bar, repeat until it passes"
      ],
      [
       "graph / state machine",
       "stages as nodes, with the next edge chosen by the current state, so work can return to an earlier stage"
      ],
      [
       "agent memory",
       "state that outlives one call: in-context, external storage, summarised carry-over, or none (stateless)"
      ],
      [
       "agentic framework",
       "a library (Strands Agents, LangGraph, PydanticAI) that supplies loop, state and tool plumbing so you write less harness code"
      ],
      [
       "loop termination",
       "how the loop knows it is finished: the stop reason says so, with a turn or budget cap as a safety net"
      ],
      [
       "premature termination",
       "the loop exits while the model still wanted a tool, usually because code looked at the text instead of the stop reason"
      ]
     ],
     "scope": "Reading a trace or a description of a misbehaving agent, naming the design pattern that is missing or misapplied (tool-use loop termination, subagent isolation, memory, context-window management) and choosing the pattern that corrects the behaviour.",
     "lesson": [
      "The core pattern is the tool-use loop: the model calls a tool, reads the result and continues. Around it sit several named patterns. Prompt chaining feeds one step's output into the next. Routing classifies the input and sends it to the prompt or model built for it. Parallelisation runs independent subtasks at once, or the same task several times to vote. Orchestrator and workers has a lead agent decompose the task, fan out to subagents that work in parallel in their own contexts, and synthesise the answer. Evaluator-optimiser has one call generate and another critique until a bar is met.",
      "Two more names recur. Multi-step decomposition breaks a large task into ordered subtasks before any tool runs. Plan-then-execute has the agent write the plan first and then carry it out; a human check right after planning catches a wrong plan before any step is wasted.",
      "When work has to move back and forth between stages, a graph or state-machine pattern fits: for claim processing that iterates between fact extraction and eligibility checks before a decision, each stage is a node with its own success criteria and the claim's state decides the next move. A strict linear chain has no return path.",
      "Multi-agent is a cost decision. The course cites Anthropic's own research system: a lead with parallel subagents beat a single agent on internal evals, at roughly fifteen times the tokens. It pays off only when the work genuinely splits into independent parts (broad research across many sources); it is weak for tightly coupled work like coding, where each step depends on the last. Each subagent also needs its own retry and fallback handling.",
      "Context-window management is part of the pattern choice, not an afterthought. A single long loop accumulates every tool result. Orchestrator-workers keeps each worker's window small and returns summaries. A graph can carry only a compact state object between nodes. Plan-then-execute keeps a short plan visible while the details come and go. Domain 6 covers pruning, compaction and clearing in detail.",
      "Memory scope is decided by the shape of the session. In-context memory is free to read but inflates every call and dies with the session. External storage survives sessions and can be shared between users or agent instances, at the cost of read and write logic and latency. Summarised memory is cheap but keeps only what the summariser prompt chose to keep. Stateless is right for self-contained jobs. Choosing at design time takes minutes; refactoring under production pressure takes much longer.",
      "Frameworks implement these patterns for you. Strands Agents (an open-source SDK from AWS) is model-driven: you supply a model, a prompt and tools, and its loop does the rest. LangGraph (from the LangChain team) models an agent as a graph of nodes and edges over shared state, which suits loops back between stages and checkpointed, resumable runs. PydanticAI puts typed, validated inputs and outputs at the centre, so a result that doesn't match its Pydantic model is caught and retried. The trade-off is the same for all of them: less code to write, more abstraction between you and the prompts and responses. Start with direct API calls where you can; if you adopt a framework, know what it sends to the model underneath, because that is what you debug.",
      "Diagnosis starts from the symptom in the trace. An agent that stops halfway, replying 'let me look that up' and nothing more, has a termination bug: the code treated text as the end instead of reading the stop reason, and one response can hold text and a tool request together. An agent that calls the same tool with the same arguments again and again has no exit condition, or never received the tool result. Workers that contradict or repeat each other show an isolation or coordination gap. An agent that forgets a constraint from the first turn has a context-window problem. An agent that starts every session from nothing has no memory outside the context.",
      "Fix the pattern the symptom points to and nothing else. A turn cap is a safety net against runaway loops; it doesn't repair a loop that exits early. A bigger window doesn't repair buried instructions. Sharing history between subagents doesn't repair a missing hand-off contract."
     ],
     "tables": [
      {
       "cap": "Memory scope",
       "h": [
        "Scope",
        "What persists",
        "Cost",
        "Use when",
        "What you lose"
       ],
       "r": [
        [
         "In-context",
         "State within the active session",
         "No retrieval; token cost grows with the session",
         "Short sessions that need not survive a restart",
         "Everything when the session ends"
        ],
        [
         "External storage",
         "State in a database, read back on start or demand",
         "Retrieval latency plus read/write logic",
         "State must survive sessions, move between users or be shared by agents",
         "Little, if read and write logic is right"
        ],
        [
         "Summarised",
         "A condensed carry-over injected next session",
         "Cheap",
         "A short summary is enough continuity",
         "Anything the summariser prompt didn't keep"
        ],
        [
         "Stateless",
         "Nothing",
         "None",
         "Each job is self-contained",
         "Nothing to lose"
        ]
       ]
      },
      {
       "cap": "From symptom to pattern",
       "h": [
        "What the trace shows",
        "Missing or misapplied pattern",
        "Correction"
       ],
       "r": [
        [
         "Run ends after a text reply while a tool call was pending",
         "Loop termination",
         "Continue while the stop reason asks for a tool; end only when the model ends its turn"
        ],
        [
         "Same call repeated until the budget runs out",
         "Exit condition, or a tool result never returned",
         "Return every tool result; add a turn or budget cap as a safety net"
        ],
        [
         "Workers repeat or contradict each other",
         "Subagent isolation and hand-off",
         "Own context and tools per worker; the orchestrator reconciles through a contract"
        ],
        [
         "Early constraint ignored late in a long run",
         "Context-window management",
         "Compact or prune; keep the task state visible; isolate heavy subtasks"
        ],
        [
         "Each session relearns the same facts",
         "Memory",
         "Persist what must survive to external storage and load it at the start"
        ],
        [
         "A worker lacks a fact the orchestrator had",
         "Context passing",
         "Put the fact in the worker's brief; a subagent starts clean"
        ]
       ]
      }
     ],
     "know": [
      "Chain, route, parallelise, orchestrator-workers, evaluator-optimiser: know the shape of each.",
      "Iteration between stages: graph-based pattern with each stage judged on its own criteria.",
      "Decompose-and-delegate research: orchestrator and specialised subagents, then consolidate.",
      "Orchestrator-workers multiplies tokens (about 15x in Anthropic's reported case) and only pays off on parallel, independent work.",
      "The exam guide names frameworks such as Strands, LangGraph and PydanticAI: know they exist to build agents and workflows; the patterns above are what they implement.",
      "Subagents start clean: they do not inherit the parent's history or skills (they do inherit its permission context).",
      "Plan-then-execute: put the human check straight after planning.",
      "A /clear or a new session wipes in-context memory; anything that must survive goes to external storage.",
      "Strands: model-driven loop (AWS). LangGraph: graph of nodes over shared state, with checkpoints. PydanticAI: typed, validated outputs.",
      "Name the symptom, then the pattern, then the fix. Don't change the model first.",
      "Early exit → termination logic. Endless repeat → exit condition or a missing tool result.",
      "A subagent knows only its brief: a missing fact is a context-passing fault, not a model fault.",
      "A turn cap prevents runaways; it is never the main way a loop decides it is done."
     ],
     "build": [
      "Build: ep02-agents",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep02-agents"
     ],
     "traps": [
      {
       "move": "Process every claim through a fixed linear chain with no return paths",
       "why": "The work needs to go back a stage. Use a graph-based pattern driven by the claim's state."
      },
      {
       "move": "One tool-use loop with every tool for every subtask",
       "why": "Tool choice degrades and one context fills with unrelated history. Decompose to scoped subagents."
      },
      {
       "move": "Store the whole research history in memory up front, before any subtask starts",
       "why": "That is not decomposition. Use an orchestrator that hands each piece to a focused subagent."
      },
      {
       "move": "Multi-agent is always better because it scored higher",
       "why": "It costs many times the tokens. Use it only when the task genuinely splits into independent parts."
      },
      {
       "move": "Adopt a framework so you never need to look at the prompts and tool calls it sends",
       "why": "When it misbehaves you debug what it sends. Know what runs underneath, or start on the API directly."
      },
      {
       "move": "The agent stops mid-task, so raise the maximum number of turns",
       "why": "A cap doesn't cause an early exit. The loop is ending on text; make it follow the stop reason."
      },
      {
       "move": "The subagent missed a requirement, so give every subagent the full parent history",
       "why": "That removes isolation and fills every window. Put the requirement in the brief."
      },
      {
       "move": "The agent forgets earlier rules in long runs, so repeat the rules in every user message",
       "why": "Repetition adds to the bloat that buried them. Manage the window: compact, prune, isolate."
      }
     ]
    }
   ],
   "remember": [
    "Call, workflow, agent: climb only when forced.",
    "The manager owns quality: budgets, schemas, hand-offs.",
    "Pick the wiring path by compliance, not convenience.",
    "Memory scope follows the session's shape."
   ]
  },
  {
   "id": "d2",
   "code": "D2",
   "title": "Applications and integration",
   "w": 20,
   "eps": "EP 03, EP 06, EP 08",
   "t": 2,
   "summary": "The largest domain at 20%. The Messages API in depth, how instructions and data behave across surfaces and boundaries, configuration through the SDLC, and integration resilience: streaming events, error classes and file ingestion.",
   "links": [
    [
     "▶",
     "Watch EP 03 · Messages API (9 min)",
     "https://youtu.be/iMBVThGLJi0"
    ],
    [
     "▶",
     "Watch EP 06 · Settings and CLAUDE.md (8 min)",
     "https://youtu.be/3dEtqvjJEoc"
    ],
    [
     "▶",
     "Watch EP 08 · Requirements and life cycle (9 min)",
     "https://youtu.be/S_wwjrwVpQg"
    ],
    [
     "⌨",
     "Build: ep03-messages",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep03-messages"
    ],
    [
     "⌨",
     "Build: ep06-config-checker",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep06-config-checker"
    ],
    [
     "⌨",
     "Build: ep08-gate-checker",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep08-gate-checker"
    ]
   ],
   "highlights": [
    "Still the largest domain, at 20% from 7 December 2026 (was 33.1%). Integration resilience is new: terminal stream events, retries by error class, the Files API.",
    "Turn the business ask into functional and infrastructure requirements before choosing platform or model.",
    "Who is waiting decides the call: synchronous, streamed, or the Message Batches API.",
    "Prompts, model ids, settings and plugin versions are code: pinned, version-controlled, reviewed."
   ],
   "subs": [
    {
     "title": "Messages API mechanics",
     "w": null,
     "short": "Every call to Claude is one stateless Messages API request: model, system prompt, messages made of content blocks, and max_tokens. Read stop_reason every time, answer every tool_use with a matching tool_result, act on streamed blocks only once they close, and pick the call shape by who is waiting: synchronous, streamed, async or the Message Batches API.",
     "terms": [
      [
       "Messages API",
       "the endpoint (POST /v1/messages) behind every Claude call; stateless, so you resend the conversation each turn"
      ],
      [
       "content block",
       "one typed piece of a message: text, image, document, tool_use, tool_result, thinking"
      ],
      [
       "stop_reason",
       "the field on every response that says why generation stopped: end_turn, max_tokens, stop_sequence, tool_use, pause_turn, refusal, model_context_window_exceeded"
      ],
      [
       "tool_use / tool_result",
       "Claude's request to run a tool (with a unique id) and your answer, which must carry the same id in the next user turn"
      ],
      [
       "server-sent events (SSE)",
       "the one-way HTTP stream the API uses for streaming, as named events"
      ],
      [
       "thinking block",
       "the block holding Claude's reasoning when thinking is on; it comes before the answer and carries a signature that must not be altered"
      ],
      [
       "Message Batches API",
       "asynchronous bulk endpoint: submit many requests, poll, collect results within 24 hours at a lower price"
      ],
      [
       "Files API",
       "upload a file once, get a file_id, and reference it in later requests instead of resending the bytes (beta; confirm at docs.claude.com)"
      ],
      [
       "SDK",
       "Anthropic's client library (Python, TypeScript and others) wrapping the REST API: auth, request building, typed responses, retries"
      ],
      [
       "synchronous call",
       "send the request and wait for the complete reply"
      ],
      [
       "streaming (SSE)",
       "the reply arrives as server-sent events while it is generated; one-way, server to client, over HTTP"
      ],
      [
       "asynchronous client",
       "AsyncAnthropic in Python, or the promise-based TypeScript client: a call in flight doesn't block other work"
      ],
      [
       "WebSocket",
       "a persistent, full-duplex connection opened by an HTTP upgrade; either side can send at any time"
      ]
     ],
     "scope": "Using Messages API mechanics correctly in application code and requests (message structure, tool use, streaming, vision, thinking, prompt caching, structured output and stop reasons) to get the intended behaviour, and choosing between realtime and batch processing.",
     "lesson": [
      "A Messages API request carries the model id, an optional system prompt, the list of messages and max_tokens. The API is stateless: it remembers nothing between calls, so you resend the whole conversation each turn. Each message is a role (user or assistant) plus a list of content blocks: text, image, document (PDFs), tool_use, tool_result and thinking.",
      "Tool turns have a strict structure. When Claude wants tools, the assistant turn holds one or more tool_use blocks, each with a unique id. The next user turn must answer every one of them with a tool_result carrying the matching tool_use_id; a result placed in a later turn fails validation. The id is what links each result to its call when several run in parallel and finish in a different order. Keep the full assistant content array when you append it, including any text block beside a tool_use. Example: Claude asks for get_order(41) and get_customer(7) in one turn; you run both and send one user turn containing two tool_result blocks, one per id.",
      "Read stop_reason on every response. end_turn: finished. max_tokens: cut off at your limit, so the output may be incomplete. stop_sequence: one of your custom stop strings was hit. tool_use: Claude wants a tool run. pause_turn: a long server-tool turn was paused; send the response back as it is to let it continue. refusal: Claude declined for safety reasons; it arrives as HTTP 200, so only stop_reason tells you. model_context_window_exceeded: the input fitted but generation hit the window ceiling, and the partial output is returned. An input already larger than the window is rejected with a validation error before generation.",
      "Streaming sends server-sent events: message_start, then for each block content_block_start, content_block_delta and content_block_stop, then message_delta (carrying stop_reason and final usage) and message_stop. Text arrives as text_delta. A tool_use block opens with its name and id but no input; the input arrives as input_json_delta fragments (partial_json) that you accumulate by block index and parse only when the block stops.",
      "Three rules follow. Act on a block only after content_block_stop. Commit a turn to history only after message_stop, and read stop_reason from message_delta before deciding the next step of the loop. On an interrupted stream, discard the partial turn and retry the request: a half-built tool_use left in history is the classic cause of a validation error on the next call.",
      "Thinking. Turn it on with the thinking parameter where a model doesn't think by default (current models use adaptive thinking steered by an effort level; older ones took a fixed budget_tokens). Thinking blocks come before the answer, and each carries a signature. In a tool loop, pass thinking blocks back exactly as received: editing, summarising or dropping them makes the next request fail. On the newest models the reasoning text may be omitted or summarised in the response by default, while you still pay for the thinking tokens. Confirm per-model behaviour at docs.claude.com.",
      "Vision and documents. Per the course, an image costs about ⌈width/28⌉ × ⌈height/28⌉ visual tokens (a 1,000 × 1,000 image is about 1,296; the hard limit is 8,000 × 8,000 px). Each model has a maximum native resolution; larger images are downscaled first and the cost is worked out on the scaled size, so a resize step before upload is often the fix for an over-budget pipeline. Send images as base64 (resent with every request), a URL, or a Files API file_id (upload once, reuse). PDFs use a document block with the same three source options and optional title and context fields. Price image cost against the largest production input, not test thumbnails. Confirm the formula and limits at docs.claude.com.",
      "Messages API data access patterns are the ways data reaches a request. Inline: text or base64 in the message (simple, resent every turn). By reference: a URL or a Files API file_id. Retrieved on demand: a client tool your code runs (a database query, a search) returns only the slice needed. Through Anthropic's side: server tools such as web search and web fetch, or the MCP connector, which lets the API call a remote MCP server directly. Choose by size, reuse and freshness: a manual reused all day is a file reference plus a cached prefix; a customer record is a tool call; the open web is a server tool. Caching (cache_control on a block, visible in usage as cache_creation_input_tokens and cache_read_input_tokens) is covered under Cost and token management.",
      "The Message Batches API takes up to 100,000 requests or 256 MB per batch, whichever comes first, at half the standard price. You submit, receive a batch id, poll until processing ends, then download results matched by each request's custom_id. A batch finishes within 24 hours, often much sooner, at a lower per-token price, but the completion time is not predictable. It suits nightly pipelines, eval runs and backfills, and never anything a user is waiting on. Calling the synchronous API in a loop is not batching. A textbook combination: a nightly job classifying images against a fixed taxonomy uses the Files API (no re-uploads), Batches (latency absorbed) and structured output.",
      "Third-party platforms. Claude in Amazon Bedrock, Google Cloud Vertex AI and Microsoft Foundry is called with that cloud's identity, endpoints, model-id formats and regions, and may get features later than the first-party API. Per the course, Claude Platform on AWS is different: billed through the customer's AWS account, but with Anthropic's model ids, lifecycle and terms, and inference run by Anthropic outside the AWS boundary. Pick by the customer's contract, compliance and region first; keep application logic provider-agnostic and the provider details in configuration. Confirm platform details at docs.claude.com.",
      "Prompt caching and structured output are request mechanics too. A cache_control marker on a block asks the API to cache the prefix up to that block; the usage block then reports cache_creation_input_tokens and cache_read_input_tokens, which is how you check that it worked (the cost side is in Domain 5). Structured output constrains the final response to a JSON schema, and strict tool use does the same for tool inputs; both still need the stop reason checked, because a refusal or a truncation breaks the guarantee (Domain 6).",
      "Claude is reached over an HTTP REST API: your code sends a JSON body with your key to an endpoint and reads JSON back. The official SDKs (Python, TypeScript and others) are a thin layer over the same API that handle authentication, request building, retries and response parsing. Same API, same model, less boilerplate. Use the SDK through its documented patterns unless you have a specific reason not to.",
      "Three response shapes. Synchronous: send and wait for the whole reply; fine for short responses and back-end jobs. Streaming: the reply arrives as server-sent events while it's generated, so a watching user sees text immediately. Asynchronous: Python's AsyncAnthropic (or awaiting TypeScript's promise-based client) lets your app do other work while calls are in flight; it is still a realtime call, just non-blocking. The Message Batches API is a separate pattern for bulk offline work.",
      "WebSockets versus SSE. Claude's API streams with server-sent events: one-way, from server to client, over ordinary HTTP. A WebSocket is a single long-lived connection, opened with an HTTP upgrade, over which both sides send messages whenever they like. Use one for a persistent, bidirectional, real-time link: a browser chat that can interrupt or steer a run, a voice or collaborative front end, or a service that pushes updates continuously. A common shape is a WebSocket between the browser and your server, and SSE streaming between your server and Claude. Repeated short HTTP polls, an HTTP request held open without framing, or polling files on disk are all poorer fits.",
      "The SDKs also save you code you'd otherwise write: typed errors (rate limit, overloaded, bad request) you can catch by class, stream helpers that assemble events into a final message, token counting, and a tool runner that executes the tool loop for you (beta). Check what your SDK version offers before building it yourself.",
      "Predicting behaviour from a request is the skill the v1.1 guide names. Before running anything you should be able to say which stop reason the request can end with, whether the next turn must carry tool results, which blocks the response will hold (thinking, text, tool_use) and what the last event of the stream will be."
     ],
     "tables": [
      {
       "cap": "Realtime or batch",
       "h": [
        "Use case",
        "Right pattern",
        "Why"
       ],
       "r": [
        [
         "User uploads a photo and expects a classification now",
         "Synchronous API",
         "A user is waiting; batch latency is unacceptable"
        ],
        [
         "Nightly pipeline classifies 5,000 records",
         "Message Batches API",
         "No one waiting; lower cost wins"
        ],
        [
         "Eval run over 2,000 examples",
         "Message Batches API",
         "Offline, cost matters more than speed"
        ],
        [
         "Chatbot reply",
         "Synchronous, usually streamed",
         "User is watching the answer arrive"
        ]
       ]
      },
      {
       "cap": "Streaming events",
       "h": [
        "Event",
        "Signals",
        "Your handler"
       ],
       "r": [
        [
         "message_start",
         "A new message begins",
         "Set up an empty content array"
        ],
        [
         "content_block_start",
         "A block opens (text, tool_use, thinking) at an index",
         "Create the block at that index"
        ],
        [
         "content_block_delta",
         "A fragment of text or partial tool JSON",
         "Append; don't parse tool JSON yet"
        ],
        [
         "content_block_stop",
         "That block is complete",
         "Now parse and act on it"
        ],
        [
         "message_delta",
         "stop_reason and final usage",
         "Record stop_reason"
        ],
        [
         "message_stop",
         "Stream complete",
         "Commit the turn to history"
        ]
       ]
      }
     ],
     "know": [
      "tool_use ↔ tool_result pairing by id, in the very next user turn; structural, not fixable by prompting.",
      "Refusal is HTTP 200 with stop_reason refusal: raise it, log it, don't retry silently.",
      "Batches: up to 100,000 requests or 256 MB, up to 24 h, cheaper per token.",
      "Files API for assets reused across requests; base64 for one-offs.",
      "Bedrock or similar contract: call Claude through that platform's path from day one, logic provider-agnostic.",
      "Token counting endpoint takes the same body as a messages call and returns the count without running inference.",
      "stop_sequence = your stop string was hit; pause_turn = send the response back to let a server-tool turn continue.",
      "Streaming: text_delta for text, input_json_delta for tool input; read stop_reason from message_delta.",
      "Thinking blocks go back unchanged in a tool loop; their signatures are checked.",
      "Data reaches a request inline, by reference (URL, file_id), through a client tool, or through server tools and the MCP connector.",
      "SDK = auth, retries, parsing, over REST. Raw HTTP is extra work, not extra capability.",
      "Sync for short jobs, streaming when a person watches, async for concurrency, batches for bulk offline.",
      "Persistent bidirectional real-time link → WebSocket.",
      "Python application → the Claude Python SDK, not shelling out or another provider's SDK.",
      "Show text as it's generated → streaming; it cuts time to first text, not total time.",
      "SSE is one-way (how Claude streams); a WebSocket is two-way and persistent (often browser ↔ your server).",
      "Check caching in the usage block: cache_read_input_tokens above zero on the repeat call.",
      "Given a request, predict its stop reason, its content blocks and its terminal stream event."
     ],
     "build": [
      "Build: ep03-messages",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep03-messages"
     ],
     "traps": [
      {
       "move": "Stream each of the 10,000 overnight emails into the database as tokens arrive",
       "why": "Nobody is watching. Non-interactive work with a flexible deadline belongs on the Message Batches API."
      },
      {
       "move": "Concurrent realtime calls finish the overnight job fastest, so use those",
       "why": "Speed isn't the requirement; cost is. Batches are cheaper and the window is flexible."
      },
      {
       "move": "Build on the direct API now and move to Bedrock in a later release",
       "why": "The contract applies today. Use the Bedrock path from the start, with provider-agnostic logic."
      },
      {
       "move": "Build two parallel implementations and pick the faster one at runtime",
       "why": "Double the code, and one path still breaches the contract."
      },
      {
       "move": "Parse the tool input as each delta arrives to save time",
       "why": "Partial JSON isn't valid until content_block_stop. Act only on closed blocks."
      },
      {
       "move": "Retry with the half-built tool_use from the dropped stream still in history",
       "why": "The partial block fails validation. Discard the partial turn, then retry the request."
      },
      {
       "move": "Send each image as base64 in every request of the nightly job",
       "why": "The bytes are resent every time. Upload once with the Files API and reference the file_id."
      },
      {
       "move": "Run a user-facing photo classifier through the Message Batches API to save money",
       "why": "Batches can take hours and a user is waiting. Use the synchronous API."
      },
      {
       "move": "Call the REST API with raw HTTP to avoid the SDK's abstraction",
       "why": "You re-implement auth, retries and parsing for nothing."
      },
      {
       "move": "Use another provider's SDK and translate responses, for future portability",
       "why": "Fragile translation for portability nobody asked for."
      },
      {
       "move": "Poll the streaming service with short-lived HTTP requests",
       "why": "A persistent bidirectional connection is what WebSockets are for."
      },
      {
       "move": "Use structured output, the Batch API or prompt caching to show text as it arrives",
       "why": "Only streaming delivers tokens progressively. Caching changes cost; batches add delay."
      },
      {
       "move": "Treat a response as complete because it contains text",
       "why": "Read the stop reason. max_tokens means it was cut off, tool_use means a tool is pending, pause_turn means send it back to continue."
      }
     ]
    },
    {
     "title": "Application boundary and surface behaviour",
     "w": null,
     "short": "Each Claude surface (claude.ai, Desktop, Claude Code, the API, the SDKs) adds different context, so design for the one your users run. Start from the stated requirements, then check three things against them: what crosses the boundary to the model, what schema the output must meet, and when a session ends or resets.",
     "terms": [
      [
       "interface / surface",
       "where Claude runs: claude.ai and Desktop (Anthropic's apps), Claude Code (terminal agent), the API and SDKs (your code)"
      ],
      [
       "content boundary",
       "the rule for what data may leave your application for the model, enforced by filtering or redaction at that edge"
      ],
      [
       "schema design",
       "defining the exact shape (fields, types, required keys, enums) of what Claude returns or receives, so consumers can validate it"
      ],
      [
       "session hygiene",
       "rules for how long a conversation lives, what resets it and when to start fresh, so stale context doesn't leak"
      ],
      [
       "settingSources",
       "Agent SDK option deciding whether filesystem settings and CLAUDE.md are loaded; set it explicitly"
      ],
      [
       "business requirement",
       "the outcome the organisation wants, in its own words: help support agents answer faster"
      ],
      [
       "functional requirement",
       "a checkable statement of what the system must do: classify each ticket into one of four queues"
      ],
      [
       "infrastructure (non-functional) requirement",
       "a constraint on how it runs: latency, throughput, residency, regulation, audit, availability, cost"
      ],
      [
       "solution architecture",
       "the existing systems, cloud, identity provider and data flows the new piece must fit into"
      ],
      [
       "requirements record",
       "a short written list of requirements, each tied to its source (a regulation, an SLA), so later choices can be defended"
      ],
      [
       "trust boundary",
       "the line between what you control and what you don't; it decides which inputs are untrusted and which actions are allowed"
      ]
     ],
     "scope": "Judging an application design by how Claude interprets instructions on different surfaces, what content crosses the application boundary, and whether its schema and session decisions meet the stated requirements.",
     "lesson": [
      "A business problem is not yet a requirement. 'Help support agents answer faster' becomes functional requirements you can check: classify each ticket into one of four queues; draft a reply that cites the relevant policy; never auto-send without a person approving it.",
      "Infrastructure requirements are the non-functional constraints, and the business problem rarely states them. You derive them by asking: how fast must a response be, measured where the user is? How many requests, and at what peak? Where must data be processed? Which regulation applies? Who must be able to audit what? What is the cost ceiling?",
      "Solution architecture is the other input. If the company runs on one cloud and already has an identity provider and an approved LLM gateway, those are constraints, not options. A requirement such as 'every call goes through the approved gateway with SSO and full request logging' comes from the architecture, not from the business ask.",
      "Write both down in a short requirements record, with the regulation each constraint comes from. The platform and model decisions will be reviewed by people who were not in the room; the record lets you defend the choice as following from requirements rather than familiarity. A design document goes further: success criteria specific enough to grade, the failures the system must survive (each marked retriable or terminal), the cost and latency budget with a reliability floor, and the trust boundary (which inputs are untrusted, which actions are allowed).",
      "Different interfaces load different context, so the same instruction can behave differently on two surfaces. On the API there is no system prompt unless you send one, and nothing persists between calls: Claude sees exactly what you send. claude.ai and Desktop add Anthropic's own system prompt, the user's project instructions and features such as memory and connectors, none of which you control. Claude Code adds its own system prompt plus CLAUDE.md, rules, skill descriptions and tool definitions from the filesystem. The Agent SDK loads filesystem settings only if its settingSources configuration says so. Design and test on the interface your users actually run.",
      "Split work into calls by stage when stages have different inputs, outputs and success criteria: triage (classify) and response (draft) as separate, focused calls beat one call doing both. For long documents, decide which property matters (cross-section reasoning favours the whole document; per-section citation accuracy favours chunks) from the real use case, then validate on representative documents.",
      "Content boundaries: decide what may leave your application for the model, and filter or redact the rest at the boundary. Schema design: give downstream consumers a defined shape and validate against it. Keep it flat where you can, use enums for fixed categories, mark as required only what is always known, allow null or 'unknown' rather than forcing invented values, and version the schema when it changes.",
      "Session hygiene: define explicit expiry rules, triggers that reset state (a new customer, a changed task, a permission change) and rules for starting a fresh session, so stale context never leaks into a new conversation. In Claude Code the same habit is /clear between unrelated tasks and /compact when a long task must carry on.",
      "Evaluating a design means reading it against the requirements, one decision at a time. Surface: will the instruction be read the same way where it runs? An API call sees only what you send; Claude Code adds its own prompt, CLAUDE.md, rules and tools. Boundary: does anything cross to the model that the requirements say must not (identifiers, secrets, another customer's data), and is untrusted content marked as data? Schema: can downstream code rely on the output shape, including an explicit 'unknown'? Session: does state from one customer or task survive into the next? A design fails the review if any one of these contradicts a stated requirement, however good the prompt is."
     ],
     "know": [
      "The first step on any 'make analysts faster' brief: interpret the functional and infrastructure requirements the goal implies.",
      "Functional = what it must do, checkable. Infrastructure = latency, scale, residency, regulation, audit, cost.",
      "Set cost and latency budgets before the architecture, so the design can be checked against them.",
      "Name the trust boundary on paper; it becomes least privilege you enforce with a hook.",
      "For a throwaway prototype with no regulated data, light notes are enough; a regulated deployment is not.",
      "A pass/fail compliance requirement (residency, HIPAA, FedRAMP) decides the platform by itself; latency and cost then choose among what's left.",
      "Separate calls for stages with distinct success criteria (triage then response).",
      "Whole document versus chunks: let the use case decide which property matters, then validate.",
      "Session lifecycle = expiry rules + reset triggers + fresh-session rules, per session.",
      "Agent SDK: CLAUDE.md and filesystem settings load only when settingSources includes them.",
      "API: Claude sees only what you send. claude.ai and Desktop: Anthropic's system prompt plus user features. Claude Code: its own prompt plus CLAUDE.md, rules, skills, tools.",
      "Schema: flat, enums for categories, required only when always known, an explicit unknown option, versioned.",
      "Review order: surface, boundary, schema, session, each against a stated requirement.",
      "A prompt tested on claude.ai is not tested for the API: the API adds no system prompt of its own."
     ],
     "build": [
      "Build: ep06-config-checker",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep06-config-checker"
     ],
     "traps": [
      {
       "move": "Start by asking analysts where Claude could slot into their process",
       "why": "Useful later, but it skips defining what is being built. Derive functional and infrastructure requirements first."
      },
      {
       "move": "Survey similar agent features in the industry and copy the approach",
       "why": "Precedent is not a requirement. Start from what this goal needs."
      },
      {
       "move": "Pick the model tier first, then design around it",
       "why": "The model follows from the requirements, not the other way round."
      },
      {
       "move": "One call for triage and drafting is cheaper in every setup",
       "why": "Mixing stages blurs both prompts and their criteria. Separate focused calls."
      },
      {
       "move": "Draft several replies in parallel and have a fourth call pick the best",
       "why": "Complexity without matching the natural stage boundaries."
      },
      {
       "move": "One short timeout is a complete session-lifecycle design",
       "why": "It covers only part of it. Add reset triggers and fresh-session rules."
      },
      {
       "move": "Judge chunked processing on its citation results alone",
       "why": "Looking at one side's results skips the real question: which property does this use case need?"
      },
      {
       "move": "The prompt works in the chat app, so ship the same text through the API unchanged",
       "why": "The surfaces load different context. On the API Claude sees only what you send; test on the surface you ship."
      },
      {
       "move": "Keep one session per agent across customers so it learns the product",
       "why": "State leaks across the boundary. Reset on a new customer or task; persist only what the requirements allow."
      }
     ]
    },
    {
     "title": "Configuration and SDLC integration",
     "w": null,
     "short": "Everything that changes Claude's behaviour is configuration and is treated like code: CLAUDE.md, settings.json, the pinned model id, prompt versions and plugin dependencies live in version control per environment, change through reviewed pull requests and run through CI. Before changing one, work out which environments and consumers the change reaches.",
     "terms": [
      [
       "model pinning",
       "naming an exact model snapshot so the model can't change under you"
      ],
      [
       "alias",
       "a short model name that points at the latest snapshot and moves when a new one ships"
      ],
      [
       "prompt versioning",
       "keeping prompts in one source under version control with review, so each change is traceable and revertible"
      ],
      [
       "settings.json",
       "Claude Code's configuration file (permissions, hooks, env, model, plugins) at managed, project, local and user levels"
      ],
      [
       "plugin dependency",
       "a plugin, its source marketplace and version that the project relies on, recorded so every machine gets the same one"
      ],
      [
       "per-environment config record",
       "a versioned file stating the model pin, prompt version and plugin set for dev, staging and production"
      ],
      [
       "plugin management",
       "tracking which plugins (and versions) a project uses, pinning them and upgrading deliberately"
      ],
      [
       "SDLC",
       "software development life cycle: the phases a system moves through from requirements to retirement"
      ],
      [
       "phase gate",
       "a check that must pass before work moves to the next phase"
      ],
      [
       "waterfall / agile / DevOps",
       "life-cycle frameworks: phases once in sequence; short cycles that each ship a working slice; one continuous build-deploy-operate loop owned by one team"
      ],
      [
       "canary",
       "sending a small share of traffic to a new version and comparing it with the baseline before full rollout"
      ],
      [
       "operate and maintain",
       "monitoring, incident response, updates and planned evolution once the system is live"
      ],
      [
       "deprecation / retirement",
       "a model or API feature scheduled for removal; maintenance includes migrating before the date"
      ],
      [
       "async / await",
       "a style in which a call in flight doesn't block other work; AsyncAnthropic in Python, promises in TypeScript"
      ],
      [
       "event loop",
       "the scheduler an async service runs on; one blocking call stalls every request it is serving"
      ],
      [
       "CI quality gate",
       "an automated check (tests, lint) that must pass on every pull request before merge"
      ],
      [
       "regression test",
       "a test that pins current behaviour, so a change that alters it fails loudly"
      ],
      [
       "refactoring",
       "changing code's structure without changing its behaviour; small (rename, extract a function) or large (migrate many call sites)"
      ]
     ],
     "scope": "Working out the correct configuration of a Claude system from its configuration artefacts and SDLC context (CLAUDE.md files, settings.json, model version pinning, prompt versioning, plugin dependencies and CI integration), and assessing how a configuration change affects each environment.",
     "lesson": [
      "Configuration that is scattered across environment variables, hard-coded values and undocumented scripts becomes a version-controlled record per environment: the pinned model version, the prompt version and the plugin dependencies for dev, staging and production. Environments may legitimately differ; the point is that every difference is written down and reviewable.",
      "Pin the model you ship. Aliases move to newer snapshots and can resolve differently across platforms. Per the course, from Claude 4.6 onwards the model id alone pins a snapshot; earlier models need the id plus a date suffix. Check the current convention in the docs. Promote a new version by sending a share of traffic, comparing with the pinned baseline on the eval, and promoting or rolling back.",
      "Prompts belong in one source of truth, under version control, with mandatory review; a recent unreviewed prompt change is the symptom of skipping this. CLAUDE.md and settings.json are versioned in the same repository as the code, changed through pull requests.",
      "Plugin dependencies are recorded the same way: which plugins the project enables, from which marketplace, at which version. In Claude Code this lives in settings (an enabled-plugins list and the marketplaces the team should know about); administrators can allowlist marketplaces in managed settings, which restricts sources but registers nothing by itself. Check the exact setting names at docs.claude.com.",
      "Before rolling out a prompt or model change used by several downstream systems, assess the impact on each consumer and coordinate with their owners; staging tests alone don't show how each consumer reacts.",
      "Plugin management: track and pin plugin versions in project configuration so a regression can be traced to a version and upgrades are deliberate. Know where each plugin comes from (an approved marketplace), and check that what it relies on travels with it: absolute paths and unbundled hooks or deny rules break on the next machine.",
      "Reading configuration is the v1.1 skill: given the artefacts, say what the system will do. Work through the layers. Which settings file supplies this key? Managed settings win and can't be overridden; below them the more specific file beats the more general, so a local file overrides the committed project file, which overrides the user file. Which CLAUDE.md files load for this directory? Which model id is pinned in this environment, and is it an alias that can move? Which prompt version does this build reference? Which plugins are enabled, from which marketplace, at which version? The answer for development can differ from staging and production, and items ask about exactly that difference.",
      "Then assess a change the same way. A change to a committed project file reaches everyone who pulls it and every CI run. A change to a local file reaches one machine and never reaches CI. A managed setting overrides both. A model-id change in one environment's record leaves the others where they were, which is how a fix 'works in staging' and not in production. In CI, Claude Code runs headless with permissions and tools set in committed settings, and a prompt or model change is promoted only when the regression eval passes.",
      "A Claude application moves through the same phases as any system: requirements (functional and infrastructure needs), design (platform, model and trust boundaries), build (agent, tools, prompts), test (evals plus unit, integration and end-to-end checks), deploy (pin the version, gate promotion on the eval), operate (instrument cost, latency and errors; enforce guardrails), and iterate (feed production findings back into requirements).",
      "Gates between phases are where a regulated engagement keeps control: no build until the platform meets the residency requirement; no full production until the new version clears the eval against the pinned baseline. Teams under deadline are tempted to skip gates. A one-off experiment may collapse phases; a regulated deployment cannot.",
      "Shipping is the start of the operate phase, not the end of the work: monitoring, responding to issues and planning the next change.",
      "The exam guide asks for life-cycle frameworks as well as phases. Waterfall runs the phases once, in sequence. Agile runs short cycles that each deliver a working slice. DevOps (and its machine-learning cousin, MLOps) treats build, deploy and operate as one continuous loop owned by the same team. LLM applications suit the iterative shape, because the eval set and the prompts keep changing as production teaches you.",
      "Maintenance has an LLM-specific item: models are deprecated and retired on a published schedule (partner platforms keep their own dates), so a pinned model is a migration you plan, not a permanent choice. Reuse is part of maintenance too: a build you will deploy again (an agent template, an MCP server package, an eval suite) is packaged with per-customer values parameterised and documented, credentials referenced rather than embedded, its assumptions and the eval that defines 'working' written down, and its audit trail included. A one-off doesn't need packaging.",
      "Version control holds everything that changes behaviour: code, prompts, model ids, CLAUDE.md and settings. Each change goes on a branch and is merged through a reviewed pull request, so any change in behaviour has a commit you can find and revert.",
      "Claude code is ordinary code and goes through the same discipline. In an async service (handling concurrent requests), use the SDK's async client in Python (AsyncAnthropic) or await the promise-based client in TypeScript, so Claude calls sit beside the rest of the event loop. Blocking the loop with synchronous calls, isolating calls in a separate thread pool, or rewriting the service as synchronous all fight the architecture.",
      "Every pull request runs the same quality gates as other services: automated tests of the Claude integration, linting and the team's usual checks. A full production deploy per PR is excessive; moving Claude tests to manual pre-release review leaves gaps before merge.",
      "Code review for a Claude feature asks for three things in one pass: prompt and model configuration moved out of inline code into a configurable location, error handling for API failures, and tests for the integration. Approving 'because it works on the happy path' lets known gaps ship.",
      "Refactoring comes in two sizes. Small-scale refactoring (rename, extract a function, remove a duplicate) happens continuously under existing tests. When prompt-handling code has gathered duplication and tangled control flow that slows every feature, plan a dedicated pass (consolidate, separate concerns, simplify) before adding features, rather than cleaning up inside feature tickets.",
      "Large-scale refactoring needs a safety net. For a deprecated API parameter used in about forty places with a six-month window: write regression tests for the current behaviour first, then migrate call sites in batches, each validated against the tests. A last-minute big-bang change risks a broad break; a permanent wrapper only delays the migration."
     ],
     "tables": [
      {
       "cap": "What a configuration change reaches",
       "h": [
        "Change made in…",
        "Reaches",
        "Does not reach"
       ],
       "r": [
        [
         "Project settings or CLAUDE.md (committed)",
         "Every developer who pulls, and CI",
         "Other repositories"
        ],
        [
         "Local settings (git-ignored)",
         "One developer's machine",
         "Teammates and CI"
        ],
        [
         "User settings or user CLAUDE.md",
         "That user, in every project",
         "Anyone else"
        ],
        [
         "Managed settings",
         "Everyone in the organisation; can't be overridden",
         "—"
        ],
        [
         "One environment's model pin or prompt version",
         "That environment",
         "The other environments, until promoted"
        ]
       ]
      },
      {
       "cap": "Life cycle applied to a Claude application",
       "h": [
        "Phase",
        "What happens",
        "Gate out of it"
       ],
       "r": [
        [
         "Requirements",
         "Functional and infrastructure needs captured",
         "Requirements record agreed"
        ],
        [
         "Design",
         "Platform, model, trust boundaries chosen",
         "Platform satisfies residency and compliance"
        ],
        [
         "Build",
         "Agent, tools, prompts written",
         "Tests pass"
        ],
        [
         "Test",
         "Evals, unit, integration, end-to-end",
         "Eval clears the bar"
        ],
        [
         "Deploy",
         "Pin the version; canary against baseline",
         "New version beats or matches pinned baseline"
        ],
        [
         "Operate",
         "Instrument cost, latency, errors; guardrails on",
         "Findings logged"
        ],
        [
         "Iterate",
         "Production findings feed requirements",
         "Back to requirements"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Async client in an async service (Python)",
      "text": "from anthropic import AsyncAnthropic\nclient = AsyncAnthropic()  # reads ANTHROPIC_API_KEY from the environment\n\nasync def summarise(text: str) -> str:\n    msg = await client.messages.create(\n        model=MODEL_ID,          # pinned id from config, not inline\n        max_tokens=512,\n        messages=[{\"role\": \"user\", \"content\": text}],\n    )\n    return msg.content[0].text"
     },
     "know": [
      "Per-environment config in version control: model pin, prompt version, plugin dependencies.",
      "Prompts: single source of truth, versioned, reviewed.",
      "CLAUDE.md and settings.json live with the code and go through PRs.",
      "Assess downstream impact before a configuration rollout.",
      "Moving aliases are fine for a throwaway prototype; pinning is for what ships.",
      "Plugin dependencies: enabled plugins, their marketplace and version, in committed settings; marketplaces allowlisted by admins.",
      "Plugin versions tracked and pinned; upgrade on purpose.",
      "Given the artefacts, state the effective configuration per environment before predicting behaviour.",
      "'Works on my machine' with Claude Code usually means the setting is in a local or user file, not the committed project file.",
      "CI integration: headless run, permissions in committed settings, the eval as the promotion gate.",
      "Seven phases: requirements, design, build, test, deploy, operate, iterate.",
      "After shipping: operate and maintain (monitor, respond, plan evolution).",
      "The eval is the deployment gate, not a one-off test.",
      "A formal testing strategy covers unit, integration (the Claude integration) and end-to-end tests for critical flows, applied consistently.",
      "Plan model migrations: retirement dates are published, and partner platforms may differ from Anthropic's.",
      "Async service → async client and awaitable Claude calls.",
      "CI on every PR: integration tests, linting, standard gates.",
      "Code review: configurable prompt/model, error handling, tests, all before merge.",
      "Deprecation: regression tests first, then batched migration.",
      "Tangled code that slows new features: a planned refactoring pass, not cleanup smuggled into feature tickets.",
      "No multi-provider need on the roadmap → integrate directly through the Claude SDK; an abstraction layer is cost without benefit.",
      "Small refactors continuously under tests; large ones planned, tested first, migrated in batches."
     ],
     "build": [
      "Build: ep06-config-checker",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep06-config-checker"
     ],
     "traps": [
      {
       "move": "Stop pinning and run the latest model everywhere to cut maintenance",
       "why": "Every upstream change becomes a silent production change. Pin and promote through the eval."
      },
      {
       "move": "Hard-code all configuration so there are fewer sources to track",
       "why": "Changes then need code edits and lose per-environment clarity. Use a versioned config record."
      },
      {
       "move": "Make every environment identical to remove the differences",
       "why": "Environments may need to differ. Document the differences instead."
      },
      {
       "move": "Keep settings in a separate config repo so it evolves independently",
       "why": "It loses its link to the code it governs. Version it with the code."
      },
      {
       "move": "Staging passed, so log the change in the changelog and roll out",
       "why": "Staging doesn't show every downstream consumer's reaction. Assess each and coordinate."
      },
      {
       "move": "Keep prompts in a spreadsheet, or build them inline at runtime to skip review",
       "why": "Prompts are logic. One versioned source with mandatory review."
      },
      {
       "move": "One source of truth for prompts, but review optional for urgent changes",
       "why": "That is how the unreviewed change shipped. Review is mandatory."
      },
      {
       "move": "Copy CLAUDE.md and settings into several repos for redundancy",
       "why": "Copies drift. Version one copy with the code it governs, through pull requests."
      },
      {
       "move": "Upgrade every plugin to latest on a schedule to keep drift small",
       "why": "When something breaks you can't tell which version worked. Track and pin versions."
      },
      {
       "move": "The fix is in my settings.local.json and works, so CI will pick it up",
       "why": "Local settings are git-ignored and stay on one machine. Put team behaviour in the committed project settings."
      },
      {
       "move": "Change the production model id to match staging and skip the eval, since staging passed",
       "why": "A promotion is a change in that environment. Pin the id, run the regression eval there, then promote."
      },
      {
       "move": "Shipping to production is the final stage",
       "why": "Shipping starts operate-and-maintain: monitoring, fixing and planning evolution."
      },
      {
       "move": "Hand the system to a separate operations team who run it independently",
       "why": "No continuity. The team that built it operates and evolves it."
      },
      {
       "move": "Hold a formal post-deployment review of the development phase before any further work",
       "why": "Operating the live system can't wait on a retrospective."
      },
      {
       "move": "Make TDD, or end-to-end tests alone, the whole testing strategy",
       "why": "Each covers one layer. Use unit, Claude-integration and end-to-end tests, applied consistently."
      },
      {
       "move": "Run Claude calls in a separate thread pool so the event loop is untouched",
       "why": "It works against the async design. Use the async client and await the calls."
      },
      {
       "move": "Approve the PR and add error handling and tests in a follow-up",
       "why": "Known gaps ship and stay. Request configuration, error handling and tests now."
      },
      {
       "move": "Migrate all forty call sites in one change just before the removal date",
       "why": "One broad, hard-to-debug break. Add regression tests and migrate in validated batches."
      },
      {
       "move": "Wrap the deprecated parameter in a helper so the codebase never has to change",
       "why": "The parameter is still being removed. A wrapper only delays the work."
      },
      {
       "move": "Add a multi-provider abstraction layer for long-term flexibility",
       "why": "With no portability need, it adds complexity and a dependency for nothing. Use the Claude SDK directly."
      },
      {
       "move": "Run a full production deploy on every pull request",
       "why": "Excessive. Integration tests, linting and the standard gates are enough before merge."
      },
      {
       "move": "Leave the Claude integration tests to a manual pre-release review",
       "why": "Gaps reach main before anyone checks. Automate them in CI on every pull request."
      },
      {
       "move": "Refactor bit by bit inside each feature ticket, or defer it two releases",
       "why": "The tangle keeps slowing every feature. Plan a dedicated refactoring pass first."
      }
     ]
    },
    {
     "title": "Integration resilience",
     "w": null,
     "short": "Three families of integration defect: a stream handler that stops at the wrong event, retry logic that treats every error alike, and file ingestion that sends the wrong block. Fix each from the documented semantics: message_stop ends a message, only transient errors are retried and only within a bound, side effects are guarded against running twice, and an uploaded file is referenced by its identifier in the block that matches its format.",
     "terms": [
      [
       "terminal event",
       "the last event of a stream: message_stop. content_block_stop only closes one block"
      ],
      [
       "error class",
       "the documented category of a failure: rate limit (429), overloaded (529), invalid request (400), server error or timeout"
      ],
      [
       "retriable vs terminal",
       "an error that may succeed if repeated later (rate limit, overload) versus one that fails the same way until the request changes"
      ],
      [
       "exponential backoff with jitter",
       "waiting longer after each failed attempt, with a random offset so many clients don't retry in step"
      ],
      [
       "retry-after",
       "a response header on 429 and 529 saying how long to wait before trying again"
      ],
      [
       "bounded retry policy",
       "retries with backoff and jitter, a maximum number of attempts and a total time limit"
      ],
      [
       "idempotency guard",
       "a stable operation identifier, checked before a side effect runs, so a retry can't perform it twice"
      ],
      [
       "fallback",
       "what the application does when retries are exhausted: queue the work, degrade, use a second model, or fail clearly"
      ],
      [
       "REST",
       "request and response over HTTP: method, URL, headers, JSON body, status code"
      ],
      [
       "max_retries / timeout",
       "SDK client options controlling how often transient errors are retried and how long a call may take"
      ],
      [
       "REST API",
       "an HTTP interface: send a method (POST), headers and a JSON body to a URL; get a status code and JSON back"
      ],
      [
       "JSON",
       "the text format for request and response bodies; parse it and validate it against a schema rather than trusting its shape"
      ],
      [
       "Files API (ingestion)",
       "upload a file once, get a file identifier, and reference it from later requests instead of resending the bytes"
      ]
     ],
     "scope": "Reading failing or degraded integration code and its error output, finding the defect, and choosing a correction that matches the documented API error semantics: mishandled streaming events and terminal-event semantics, retry and fallback logic that doesn't tell Anthropic's error classes apart (rate limit, overloaded, invalid request, timeout), and faulty multi-format ingestion through the Files API.",
     "lesson": [
      "Streaming defects. A streamed response is a sequence: message_start; then for each content block a content_block_start, some content_block_delta events and a content_block_stop; then message_delta, which carries the stop reason and final usage; then message_stop. Two bugs follow from misreading it. A handler that treats the first content_block_stop as the end drops every later block, so a text block followed by a tool call, or thinking followed by text, is cut off with no error. A handler that never reads the stop reason shows a response that hit max_tokens as though it were complete. The correction is the same for both: message_stop is the terminal event, and the stop reason from message_delta says whether the response is complete, truncated, waiting on a tool or refused. Ping events and an error event can also arrive mid-stream; handle the error event instead of waiting for a stop that will not come.",
      "When a stream ends early, inspect the last event you received before blaming the prompt. A partly built tool_use block is not a tool call: discard it, don't commit the half-turn to history, and retry the request.",
      "Under the SDK sits plain REST. A Claude call is an HTTPS POST to /v1/messages with headers for the key (x-api-key) and the API version (anthropic-version) and a JSON body; the response is JSON plus a status code. 4xx codes mean fix the request; 5xx and 529 mean try again later. Treat every JSON body as untrusted until it is parsed and validated: a missing field or a wrong type should raise a handled error, not crash the worker.",
      "Every failure starts with one question: would waiting and sending the identical request again plausibly work? If yes it is retriable (429 rate limit, 529 overloaded, 500, 502, 503, 504, timeouts, dropped streams). If no it is terminal (400 bad request, 401, 403, 404); retrying wastes time and budget. Repeated timeouts on expensive requests mean fix the request, not retry it.",
      "Retry logic must branch on the error class. A rate limit (429, rate_limit_error) and an overload (529, overloaded_error) are transient: wait and retry, honouring retry-after when the header is present, with exponential backoff, jitter and a cap on attempts and total time. Server errors and timeouts are retried in the same bounded way, with one caution: after a timeout you don't know whether the request was processed. An invalid request (400) fails identically every time, as does an authentication (401) or permission (403) error: repair the request or the configuration, don't retry. A refusal is not an error at all; it is HTTP 200 with a refusal stop reason. One more case from the docs (checked 4 December 2026): a 429 caused by a spend cap carries no retry-after and keeps failing until access resumes, so identify it by its error code instead of retrying.",
      "The SDK already retries transient failures with progressive delays, up to a configurable number of attempts. Know that before adding your own loop: two loops wrapped round the same call multiply retries, so choose one owner. Honour the retry-after header that 429 and 529 responses carry; it is more precise than guessing. A 529 reflects Anthropic-side load, not your rate limit. When unsure whether an error is retriable, treat it as terminal.",
      "Rate limits are set per organisation (requests, input tokens and output tokens per minute), and response headers report what is left and when it resets. Design to stay under them at peak: smooth or queue traffic and back off exponentially when you hit them. Streaming a response or bundling payloads does not raise a limit.",
      "The SDK retries many transient errors by default with backoff; the number of retries and the timeouts are configurable. Tune or extend that behaviour rather than wrapping a second retry loop round it.",
      "Blind retries waste time and can repeat an external action. If the turn that timed out had already called a tool that issues a refund or sends an email, running it again does it twice. Give every side-effecting operation an idempotency guard: a stable operation identifier created once, stored with the result, and checked before the action runs. On a retry, keep the same identifier and look up the outcome first. A fresh identifier on each attempt defeats the guard.",
      "Fallback is what happens when the bound is reached: queue the work for later, return a clear degraded answer, or route to a second model that your evals have cleared for the task. Falling back on an invalid request only fails somewhere else.",
      "Multi-format ingestion. With the Files API you upload a file once and reference its file identifier in later requests (a beta feature behind a beta header; docs checked 4 December 2026). The block must match the format: PDFs and plain text go in a document block, images in an image block. Formats with no native block, such as a spreadsheet or a word-processor file, are converted to text first or handled through the code execution tool. Typical defects: the wrong block type for the format, base64 resent on every call where a file identifier would do, a missing beta header, a reference to a file that has been deleted, and an oversized or unsupported file retried as though the failure were transient. Each of those is a request to repair, not a call to retry."
     ],
     "tables": [
      {
       "cap": "Error handling by type",
       "h": [
        "Error",
        "Retry?",
        "Strategy",
        "Fallback"
       ],
       "r": [
        [
         "429 rate limit",
         "Retriable",
         "Exponential backoff with jitter, honour retry-after, cap attempts",
         "Clean error or a cached or simpler result"
        ],
        [
         "529 overloaded",
         "Retriable",
         "Backoff; it's Anthropic-side load",
         "Fail over or return a graceful error"
        ],
        [
         "400 bad request",
         "Fail fast",
         "No retry; it fails identically",
         "Fix or reject the input, surface the error"
        ],
        [
         "Tool error",
         "Depends on cause",
         "Retry only if transient",
         "Return is_error to Claude; never silence it"
        ],
        [
         "Refusal (200, stop_reason refusal)",
         "Fail fast",
         "No retry; it's a content decision",
         "Raise to the caller and log it"
        ]
       ]
      },
      {
       "cap": "Stream handler defects",
       "h": [
        "Symptom",
        "Defect",
        "Correction"
       ],
       "r": [
        [
         "Long answers end mid-sentence with no error",
         "Handler stops at the first content_block_stop",
         "Read to message_stop; handle every block"
        ],
        [
         "Truncated output shown as complete",
         "Stop reason never read",
         "Read it from message_delta; flag max_tokens"
        ],
        [
         "Tool call fails on broken JSON input",
         "Input parsed fragment by fragment",
         "Accumulate the fragments; parse after the block closes"
        ],
        [
         "Interface hangs after a mid-stream failure",
         "Error event ignored",
         "Handle the error event; discard the partial turn and retry"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Retry by error class, with an idempotency guard (Python sketch)",
      "text": "client = anthropic.Anthropic(max_retries=0)   # this loop owns the retries\nRETRIABLE = (anthropic.RateLimitError, anthropic.InternalServerError,\n             anthropic.APITimeoutError, anthropic.APIConnectionError)\n\ndef call_with_policy(request, max_attempts=4):\n    for attempt in range(1, max_attempts + 1):\n        try:\n            return client.messages.create(**request)\n        except anthropic.BadRequestError:\n            raise                      # 400: repair the request, never retry\n        except RETRIABLE as err:\n            if attempt == max_attempts:\n                raise                  # bound reached: hand over to the fallback\n            time.sleep(retry_after(err) or backoff_with_jitter(attempt))\n\ndef refund(op_id, order_id, amount):\n    done = ledger.get(op_id)           # the same op_id on every retry\n    if done:\n        return done                    # already performed: return that result\n    result = payments.refund(order_id, amount, idempotency_key=op_id)\n    ledger.put(op_id, result)\n    return result"
     },
     "know": [
      "content_block_stop closes one block; message_delta carries the stop reason; message_stop ends the message.",
      "429 and 529: retry within a bound, honouring retry-after. 400, 401, 403: repair, don't retry.",
      "After a timeout the outcome is unknown: keep the same operation identifier and check before acting again.",
      "A spend-cap 429 has no retry-after and won't clear by waiting: identify it by its error code.",
      "Files API: upload once, reference by file identifier, in the block type that fits the format.",
      "Rate limits: know them, design to stay under them at peak, back off exponentially when hit.",
      "Error routing: categorise by impact and recoverability; page for outages, log the rest.",
      "Retries have one owner: the SDK's built-in retries or your loop, not both.",
      "SDK default retries cover many transient errors and are configurable.",
      "REST basics: POST, headers (key, API version), JSON body; 4xx means fix the request, 5xx and 529 mean retry later."
     ],
     "build": [
      "Build: ep03-messages",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep03-messages"
     ],
     "traps": [
      {
       "move": "Raise max_tokens so long streamed answers stop being cut off",
       "why": "That makes truncation rarer without detecting it, and it doesn't fix a handler that stops at the first block. Read to message_stop and check the stop reason."
      },
      {
       "move": "Switch to non-streaming so the whole answer arrives at once",
       "why": "It hides the handler defect and gives up the streaming experience. Fix the event handling."
      },
      {
       "move": "Retry every failed request with exponential backoff",
       "why": "A 400 fails the same way each time, and a retried side effect can run twice. Branch on the error class and guard side effects."
      },
      {
       "move": "The refund call timed out, so retry it with a new request identifier",
       "why": "A new identifier makes it a new operation and the customer may be refunded twice. Reuse the identifier and check the result first."
      },
      {
       "move": "Fall back to another model when the API returns an invalid-request error",
       "why": "The request is malformed; the other model will reject it too. Repair it."
      },
      {
       "move": "Send the spreadsheet in a document block because that is how PDFs go",
       "why": "The block must match the format. Convert it to text or use code execution for formats without a native block."
      },
      {
       "move": "Page on every error so nothing is missed",
       "why": "Alert fatigue hides the real outage. Route by severity."
      },
      {
       "move": "Move peak traffic to streaming or bundle payloads to get round rate limits",
       "why": "Neither raises the limit. Know the limits, design under them at peak, back off exponentially."
      },
      {
       "move": "Wrap your own retry loop round the SDK's default retries",
       "why": "Two loops multiply attempts against an overloaded service. Pick one owner and configure it."
      },
      {
       "move": "The SDK retries a fixed number of times and you can't change it",
       "why": "Retries are on by default and configurable."
      },
      {
       "move": "The SDK retries network errors but leaves rate limits entirely to you",
       "why": "Default retries cover many transient errors; tune them rather than assume nothing happens."
      }
     ]
    }
   ],
   "remember": [
    "message_stop ends the message; the stop reason says what it means.",
    "Retry 429 and 529 within a bound; repair a 400.",
    "Who waits decides sync, stream or batch.",
    "Pinned, versioned, reviewed: models, prompts, settings, plugins."
   ]
  },
  {
   "id": "d3",
   "code": "D3",
   "title": "Claude Code",
   "w": 8,
   "eps": "EP 06, EP 07",
   "t": 6,
   "summary": "Operating Claude Code on every surface (permission modes, the settings and CLAUDE.md hierarchies, sessions, headless runs) and choosing the right extension: Rules file, Skill, slash command, hook, subagent or plugin.",
   "links": [
    [
     "▶",
     "Watch EP 07 (10 min)",
     "https://youtu.be/meUspuAi6HY"
    ],
    [
     "▶",
     "Watch EP 06 (8 min)",
     "https://youtu.be/3dEtqvjJEoc"
    ],
    [
     "⌨",
     "Build: ep07-guard-hook (no key)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep07-guard-hook"
    ],
    [
     "❓",
     "PRACTICE.md (EP 07)",
     "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep07-guard-hook/PRACTICE.md"
    ]
   ],
   "highlights": [
    "8% from 7 December 2026 (was 3.1%), now two skills: operating Claude Code, and choosing how to extend it.",
    "Managed settings beat project, local and user; a deny rule beats any allow, in any mode.",
    "CLAUDE.md is guidance loaded every session; a hook is enforcement that runs every time.",
    "CI uses headless mode with permissions set in settings, never prompts disabled everywhere."
   ],
   "subs": [
    {
     "title": "Claude Code operation",
     "w": null,
     "short": "Claude Code is an agent that explores, plans and edits under a permission mode you choose, guided by the CLAUDE.md hierarchy and configured through layered settings.json files. It runs in the terminal, the desktop app, IDE extensions, on the web and from mobile; for CI it runs headless with claude -p and permissions set in settings.",
     "terms": [
      [
       "CLAUDE.md",
       "markdown instructions and project context Claude Code loads into every session; layered from managed, user, project and subdirectory files"
      ],
      [
       "rules (.claude/rules/)",
       "extra instruction files; with a paths glob in frontmatter they load only when Claude works on matching files"
      ],
      [
       "permission mode",
       "how much Claude may do without asking: default, acceptEdits, plan, auto, dontAsk, bypassPermissions"
      ],
      [
       "headless mode",
       "a non-interactive run with claude -p; output as text, json or stream-json for scripts and CI"
      ],
      [
       "auto mode",
       "a permission mode in which a separate classifier model reviews each action and blocks anything beyond your request, instead of asking you each time; reads and in-folder edits skip the check, and explicit ask rules still prompt"
      ]
     ],
     "scope": "Operating Claude Code correctly across the CLI, desktop, IDE, web and mobile surfaces: session management, the CLAUDE.md hierarchy and precedence, settings.json, permission modes, headless and streaming modes, and built-in commands.",
     "lesson": [
      "Claude Code runs the agent loop in your terminal with a permission layer on top. It explores (reads files, traces logic), plans (a structured description of intended edits) and then codes once the plan is approved. Plan mode holds it in exploration, blocking edits and shell commands until you release it: the safe default for unfamiliar or high-stakes code.",
      "Surfaces. The same agent runs in the terminal (CLI), the desktop app, IDE extensions, on the web and from the mobile app. On the web and mobile, sessions run on cloud infrastructure against a repository instead of on your machine. What carries across is what lives in the repository: committed CLAUDE.md, project settings, rules and skills. What doesn't reach a cloud session is what lives only on your laptop: user-level files, local settings, locally running servers and changes you haven't pushed. That explains most 'it behaves differently on the web' questions.",
      "Permission modes trade speed for oversight. default asks before each edit and shell command (reads are free): the baseline for a new codebase. acceptEdits lets file edits in the working directory through, and file-system commands there such as mkdir, touch, mv and cp (as of December 2026), but still asks for other shell commands. plan is read-only until you approve the plan. auto hands routine approvals to a safety classifier that lets low-risk actions run and stops risky ones: a middle ground between asking every time and never asking. dontAsk denies anything not already allowed by a rule, which suits locked-down automation. bypassPermissions skips every prompt and the protected-path guard: use it only in an isolated sandbox or container.",
      "Shift+Tab cycles modes during a session, and defaultMode in settings sets the starting one. Allow, ask and deny rules sit on top of any mode, and deny beats ask beats allow. The list of modes changes between releases; confirm it at docs.claude.com.",
      "Settings live at four levels. User (~/.claude/settings.json) follows you everywhere. Project (.claude/settings.json, committed) binds everyone who clones the repo. Local (.claude/settings.local.json, git-ignored) holds personal overrides. Managed or enterprise settings, set by administrators, cannot be overridden; a managed deny rule is the most durable control and holds even under a bypass mode. A settings.json holds permissions (allow, ask and deny lists, defaultMode), hooks, environment variables, the default model, enabled plugins and MCP server approvals.",
      "Agent memory in Claude Code is the CLAUDE.md hierarchy, loaded at session start. A managed (organisation) file set by administrators. Your user file (~/.claude/CLAUDE.md) for personal preferences in every project. The project file (./CLAUDE.md or ./.claude/CLAUDE.md, committed) for team standards. CLAUDE.md files in subdirectories, which load when Claude works in that folder. Files can import others with @path. More specific files add to broader ones; they don't replace them. A hierarchy puts team-wide standards at a broad level and project specifics in each repo, instead of copying or linking one file everywhere.",
      "Claude Code also keeps an auto memory: notes Claude writes itself from your corrections and preferences, stored per repository on your machine and loaded at the start of each session (only the first part of the file, so it stays short). It is on by default in local sessions; /memory lists the CLAUDE.md files, toggles auto memory and opens its folder. A subagent does not inherit the main auto memory, but can be given its own with the memory field in its definition. All of it is guidance added to the context, not enforcement, and a secret committed in CLAUDE.md is leaked twice: in git history and in every session's context.",
      "Repository initialisation: /init reads the codebase and drafts a CLAUDE.md (build and test commands, layout, conventions). Review and trim it, because whatever it guesses is loaded every session. Keep CLAUDE.md small, since every line dilutes the rule that matters: move occasional procedures into skills and path-specific guidance into rules. Rules files in .claude/rules/ carry a paths glob in their frontmatter (for example src/db/**/*.sql) so they load only when Claude works on matching files; subfolders under rules/ only organise them; without a paths field they load every session like CLAUDE.md.",
      "Session management. Sessions are saved and can be picked up again: claude --continue (-c) resumes the most recent one, claude --resume (-r) or /resume chooses one, and a resumed session can be forked into a new one. Inside a session, /clear empties the context between unrelated tasks, /compact summarises it (optionally told what to keep) when a long task must carry on, and /rewind returns code and conversation to an earlier checkpoint.",
      "Slash commands. Built-in ones include /init, /clear, /compact, /model, /permissions, /hooks, /agents, /mcp, /memory, /config and /cost. Custom commands are now written as skills and invoked as /skill-name; the older .claude/commands/ files still work. A skill with disable-model-invocation: true runs only when someone types its name, never on Claude's own initiative.",
      "Headless mode runs Claude Code without the interactive interface: claude -p 'run the tests and summarise failures' prints the result and exits. --output-format chooses text (the default), json (one result object with cost and session id) or stream-json (one JSON event per line as the run progresses: the streaming mode that scripts and dashboards read live); --input-format stream-json streams input in. Permissions come from settings or --allowedTools, never from a person at a prompt. The Agent SDK exposes the same engine in code."
     ],
     "tables": [
      {
       "cap": "Where project knowledge belongs",
       "h": [
        "Mechanism",
        "Loads",
        "Context cost",
        "Belongs here"
       ],
       "r": [
        [
         "CLAUDE.md",
         "Every session, unconditionally",
         "Fixed, grows with size",
         "Universal constraints, commands, framework decisions"
        ],
        [
         "Rules file (with paths)",
         "Only when working on matching files",
         "Only when triggered",
         "Path-specific guidance"
        ],
        [
         "Hook",
         "Runs at its event; adds no context",
         "Minimal",
         "Enforced guardrails, side effects, audit logs"
        ],
        [
         "Subagent",
         "Its own isolated context",
         "Returns a summary only",
         "Exploration and parallel tasks that would bloat the main context"
        ],
        [
         "Skill",
         "Name and description at start; body on match",
         "Low until used",
         "Task-specific procedures used sometimes"
        ]
       ]
      },
      {
       "cap": "Settings levels",
       "h": [
        "Level",
        "File",
        "Applies to"
       ],
       "r": [
        [
         "Managed (enterprise)",
         "managed settings, admin-deployed",
         "Everyone; cannot be overridden"
        ],
        [
         "Project",
         ".claude/settings.json (committed)",
         "Everyone who clones the repo"
        ],
        [
         "Local",
         ".claude/settings.local.json (git-ignored)",
         "You, in this project"
        ],
        [
         "User",
         "~/.claude/settings.json",
         "You, in every project"
        ]
       ]
      }
     ],
     "know": [
      "Team-wide permissions, model defaults and environment behaviour → project settings.json, committed.",
      "Shared standards and project context → CLAUDE.md at the repo root after /init.",
      "Duplicate CLAUDE.md content across repos → use the hierarchy instead.",
      "CI → headless mode, scoped permissions in settings.json, captured output.",
      "Place the human gate by worst-case cost: cheap reversible actions run; hard-to-undo or sensitive actions are gated; sensitive code is never reviewed by the agent alone.",
      "Unrelated next task → /clear. Long task near the limit → /compact, saying what to keep. Pick up yesterday's work → claude --continue or --resume.",
      "Personal overrides → .claude/settings.local.json (git-ignored). Org-wide, unoverridable → managed settings.",
      "dontAsk denies whatever isn't pre-allowed; auto lets a classifier decide routine approvals; bypassPermissions only in a sandbox.",
      "Live progress from a CI run → claude -p with --output-format stream-json; a single result → json.",
      "Codebase modernisation: plan mode first, CLAUDE.md carrying the target patterns, hooks guarding paths, a PostToolUse audit log, and a named approver per phase.",
      "A cloud (web or mobile) session sees the repository, not your laptop: user and local files don't travel."
     ],
     "build": [
      "Build: ep07-guard-hook",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep07-guard-hook"
     ],
     "traps": [
      {
       "move": "Each developer sets project permissions with environment variables",
       "why": "No consistency. Use the project-level settings.json committed with the repo."
      },
      {
       "move": "Put the coding standards in the README and point developers at it",
       "why": "Claude Code does not load the README automatically. Use CLAUDE.md."
      },
      {
       "move": "Disable confirmation prompts globally so the pipeline never stalls",
       "why": "That removes the gates everywhere. Run headless with scoped permissions for the pipeline."
      },
      {
       "move": "Have a developer approve each prompt while the CI job runs interactively",
       "why": "That defeats automation. Headless mode with pre-approved permissions."
      },
      {
       "move": "Make one repo's CLAUDE.md the central source and link to it from the rest",
       "why": "Linking doesn't scope. Use broad and project-level CLAUDE.md files in a hierarchy."
      },
      {
       "move": "Commit defaultMode bypassPermissions in project settings so the team stops seeing prompts",
       "why": "Every clone loses its gates. Allow-list the safe commands and keep bypass for isolated sandboxes."
      },
      {
       "move": "Keep one long session for every task so Claude remembers everything",
       "why": "Stale context from old tasks dilutes the new one. /clear between unrelated tasks; compact long ones."
      },
      {
       "move": "Rely on a file under ~/.claude for a rule the web session must follow",
       "why": "User-level files stay on your machine. Commit the rule to the project so every surface loads it."
      }
     ]
    },
    {
     "title": "Claude Code customisation and extension",
     "w": null,
     "short": "Six mechanisms, six jobs. A Rules file states conventions for certain paths; a Skill teaches a procedure and loads on demand; a slash command is how a person starts one by name; a hook runs a check at a fixed event every time; a subagent does isolated work in its own context; a plugin packages any of these so a team can install them together.",
     "terms": [
      [
       "skill",
       "a folder with SKILL.md (name, description, instructions) plus optional scripts; only the description loads until the task matches or you type /skill-name"
      ],
      [
       "slash command",
       "a / instruction in a session: built-in ones such as /init, /clear, /compact, /permissions, /hooks, /agents, or custom ones you write as skills"
      ],
      [
       "subagent",
       "a delegated worker (built-in, such as Explore and Plan, or custom in .claude/agents/) with its own context, tools and prompt, returning a summary"
      ],
      [
       "Rules file",
       "a Markdown file under .claude/rules/, optionally limited to matching paths, loaded as guidance when those paths are in play"
      ],
      [
       "hook (Claude Code)",
       "a command in settings that runs at a lifecycle event, whatever the model decides"
      ],
      [
       "plugin (package)",
       "an installable, versioned bundle of skills, hooks, subagents, commands and MCP servers"
      ],
      [
       "marketplace",
       "a catalogue that plugins are installed from; administrators can restrict which ones are allowed"
      ]
     ],
     "scope": "Analysing a repeatable team workflow to choose the extension mechanism that fits it (a Skill, plugin, Rules file, hook, subagent or slash command), and authoring and packaging that extension for distribution.",
     "lesson": [
      "Choose by what the workflow needs, one question at a time. Is it knowledge about how code in certain places should look? A Rules file, scoped by path, so it loads only when those files are in play. Is it a procedure with steps, perhaps with scripts and templates? A Skill: only its name and description sit in context until a request matches. Does a person need to start it by name? Invoke the skill as a slash command. Must it happen every time, whatever the model decides? A hook on the right event. Does it involve a lot of reading that the main session shouldn't carry? A subagent, which works in its own context and returns a summary. Does the whole team, or several repositories, need the same set? Package it as a plugin.",
      "Skills live in .claude/skills/<name>/SKILL.md (or ~/.claude/skills/ for personal ones). Only the name and description load at start; the body loads when a request matches or you type /name. Plugins bundle skills, subagents, hooks and MCP servers behind one manifest. Add a marketplace with /plugin marketplace add, install from it with /plugin, and expect plugin commands to be namespaced (/plugin-name:command). A plugin deployed at managed scope can't be overridden by users.",
      "Hooks run your scripts at lifecycle events. They are defined in settings and inspected with /hooks; each has an event, an optional matcher (which tools) and a command. PreToolUse can block a call (exit code 2 with the reason on stderr, or a deny decision). PostToolUse runs after success for formatting, tests and audit logs; it can't undo the call. UserPromptSubmit can validate a prompt or add context. Stop fires when Claude finishes responding. SessionStart (also on resume) and SessionEnd bracket a session. Notification fires when Claude needs permission or has sat idle. A hook's output reaches Claude only if it is returned to it.",
      "Subagents run a delegated task in their own context and return a summary. Built-in ones include Explore (fast, read-only search) and Plan (research during plan mode). Custom ones live in .claude/agents/ (or ~/.claude/agents/) as markdown files with a name, description, tool list and prompt, managed with /agents. They don't inherit the main history or its skills, so a custom subagent must list the skills it needs.",
      "The usual mistakes are category errors. Putting a must-always-run check in a skill or in CLAUDE.md makes it advice. Putting a long procedure in CLAUDE.md makes every session pay for it. Using a hook for something that needs judgement gives you a brittle script. Using a subagent to carry a rule gives you a worker that doesn't know the rule unless its brief says so.",
      "Authoring and packaging. A skill is a folder with a SKILL.md whose front matter carries the name and a description saying when to use it; the description is the trigger, so write it as a decision rule. A hook is an entry in settings with an event, a matcher and a command. A subagent is a Markdown file with a description, a tool list and a system prompt. For one repository, commit these under .claude/ and they travel with the code. For several repositories or teams, bundle them in a plugin with a manifest and a version, publish it through a marketplace, and record the enabled plugin and its version in project settings, so installs are repeatable and upgrades are deliberate."
     ],
     "tables": [
      {
       "cap": "Which extension mechanism",
       "h": [
        "The workflow needs…",
        "Use",
        "Why"
       ],
       "r": [
        [
         "Conventions for files under certain paths",
         "Rules file",
         "Loads only when those paths are in play"
        ],
        [
         "A multi-step procedure with scripts or templates",
         "Skill",
         "Loads on demand; costs a line of context until used"
        ],
        [
         "A person to start it by name",
         "Slash command (a user-invoked skill)",
         "An explicit trigger"
        ],
        [
         "A check or action on every matching event",
         "Hook",
         "Runs whatever the model decides"
        ],
        [
         "Heavy reading or review kept out of the main context",
         "Subagent",
         "Own window; returns a summary"
        ],
        [
         "The same set across repositories or teams",
         "Plugin",
         "One versioned install"
        ]
       ]
      }
     ],
     "know": [
      "Team skill with instructions and scripts → a recognised skills directory, discoverable in sessions.",
      "Skill teaches, hook enforces, subagent isolates, plugin distributes, Rules file scopes guidance by path.",
      "A skill's description is its trigger: say when to use it and when not to.",
      "One repository: commit under .claude/. Many repositories: a versioned plugin from an allowed marketplace.",
      "If it must run every time, it is a hook, whatever else the workflow uses."
     ],
     "build": [
      "Build: ep07-guard-hook",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep07-guard-hook"
     ],
     "traps": [
      {
       "move": "Paste the skill as a long instruction at the top of every CLAUDE.md",
       "why": "It loads every session and bloats context. Put it in the skills directory to load on demand."
      },
      {
       "move": "Write the procedure as a custom subagent and assume it can use the team's skills",
       "why": "Subagents don't inherit skills. List the skills it needs, or keep it as a skill."
      },
      {
       "move": "Put the mandatory licence check in a skill so Claude runs it before each commit",
       "why": "A skill loads when the model judges it relevant. A check that must always run is a hook."
      },
      {
       "move": "Copy the team's skills and hooks into each repository by hand",
       "why": "The copies drift apart. Package them as a versioned plugin and enable it in project settings."
      },
      {
       "move": "Write the 40-step release procedure into CLAUDE.md so it is always available",
       "why": "CLAUDE.md loads into every session. A procedure used now and then belongs in a skill."
      },
      {
       "move": "Use a hook to decide whether a code change is well designed",
       "why": "Hooks suit deterministic checks. Judgement belongs in a skill-guided review or a review subagent."
      }
     ]
    }
   ],
   "remember": [
    "Explore, plan, code; plan mode for the unfamiliar.",
    "Managed first; then local > project > user. Deny > ask > allow.",
    "Skill teaches, hook enforces, subagent isolates, plugin distributes.",
    "Hooks enforce; headless for CI."
   ]
  },
  {
   "id": "d4",
   "code": "D4",
   "title": "Eval, testing and debugging",
   "w": 10,
   "eps": "EP 09",
   "t": 8,
   "summary": "Designing evaluations (golden sets, regression tests, behavioural checks and an LLM judge calibrated against human labels) and diagnosing failure modes from traces, telling an integration fault from a model-output fault.",
   "links": [
    [
     "▶",
     "Watch EP 09 (9 min)",
     "https://youtu.be/4vvEK4fWEXw"
    ],
    [
     "⌨",
     "Build: ep09-failure-checker (no key)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep09-failure-checker"
    ],
    [
     "❓",
     "PRACTICE.md (EP 09)",
     "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep09-failure-checker/PRACTICE.md"
    ]
   ],
   "highlights": [
    "10% from 7 December 2026 (was 2.6%): evaluation design is now a skill of its own.",
    "Calibrate the judge against human labels, and test it with a polished wrong answer, before it gates a release.",
    "A refusal is a success code with a refusal stop reason. Never retry it silently.",
    "Tool failures go back to Claude with is_error set to true, never as an empty result."
   ],
   "subs": [
    {
     "title": "Evaluation design",
     "w": null,
     "short": "An eval turns 'is it good?' into cases, expected behaviour and a grader. Start from the stated quality goal, build a golden set that includes the hard cases, grade with code where you can and a judge where you must, and trust the judge only after measuring it against human labels.",
     "terms": [
      [
       "eval",
       "a set of cases, the expected behaviour and a grader, run to define and check 'done'"
      ],
      [
       "LLM judge",
       "a model call that grades open-ended output against a rubric; calibrate it against human labels"
      ],
      [
       "golden set",
       "a fixed, reviewed set of inputs with known-good outputs or labels, kept stable so runs can be compared"
      ],
      [
       "regression test",
       "a case that failed once and now stays in the suite so the failure can't return unnoticed"
      ],
      [
       "behavioural check",
       "a test of what the system does, not its wording: called the right tool, refused the right request, cited a source"
      ],
      [
       "calibration",
       "measuring how often the judge agrees with human reviewers on the same cases, and fixing the rubric until it does"
      ],
      [
       "rubric",
       "the written criteria the judge scores against"
      ],
      [
       "defensible metric",
       "a number tied to the quality goal that a reviewer can check: agreement rate, pass rate per category, false-pass rate"
      ]
     ],
     "scope": "Building an evaluation that measures a stated quality goal for a Claude application or component, including LLM-as-judge harnesses calibrated against human-labelled data, golden sets, regression tests and behavioural checks, and choosing metrics you can defend.",
     "lesson": [
      "Evals define done: a set of cases, expected behaviour and a grader. Exact match for single correct answers (cheap, brittle). Code checks for structure (valid JSON, fields present, values in range). An LLM judge for open-ended quality, asked for strengths, weaknesses and reasoning before the score; without that reasoning step a judge tends to cluster around a middling score. Calibrate the judge by measuring its agreement with human-labelled cases; if agreement is low, define what each score means and add good and bad examples.",
      "Coverage beats perfection: twenty varied cases with slightly noisy grading beat three perfect ones, and Claude can draft more cases from a labelled seed set if you spot-check them. Low first scores are normal. Change one thing at a time and read results per case, because a steady average can hide three fixes and three new breaks. Map failures to causes: format failures point at the output instructions, factual errors on retrieved content at retrieval, failures only on long inputs at context handling. Run cheap code checks on every commit and the judge (one extra call per case) on a schedule.",
      "Test levels each see a different break: unit (one function), functional (one Claude call's shape), integration (the hand-off between two components, where silent failures hide) and end-to-end (the whole flow, which shows that something broke but not where).",
      "Design backwards from the quality goal. 'Answers must be supported by the policy' needs cases where the policy supports the answer, cases where it doesn't, and cases where the policy is missing or out of date. A set made only of easy, typical inputs measures nothing you care about. A good small set includes a valid exception, an expired rule and a missing document, each with a human judgement of the right behaviour.",
      "Calibrate an LLM judge before you rely on it. Take cases that human reviewers have labelled, run the judge on the same cases and measure where it disagrees. Disagreement is information: read those cases and fix the rubric, not the labels. Then test the judge with adversarial inputs, above all a polished wrong answer: fluent, confident, well formatted and unsupported. If the judge passes it, the rubric is rewarding style over evidence. Rewrite the rubric to require the claim and the evidence for it (the cited passage must contain the rule relied on), have the judge give its reasoning before its score, and re-run against the human labels. Only then use the judge as a release signal.",
      "A careful refusal to guess can be the correct output. When the source doesn't contain the answer, 'cannot verify' should score as a pass and a confident invention as a fail. Rubrics that reward answering over accuracy rank these the wrong way round, so include cases that test it.",
      "Choose metrics that match the goal and that someone else can check: judge-to-human agreement, pass rate per category (not one blended average that hides a failing category), the false-pass rate on unsupported answers and, for behaviour, whether the right tool was called or the right request refused. Keep the golden set fixed between runs so a change in the number means a change in the system. Every production failure becomes a regression case."
     ],
     "tables": [
      {
       "cap": "Choosing a grader",
       "h": [
        "Output shape",
        "Grader",
        "Catches",
        "Weak at"
       ],
       "r": [
        [
         "One correct label or value",
         "Exact match",
         "Wrong answers, near-zero cost",
         "Every valid paraphrase fails"
        ],
        [
         "Structured or code output",
         "Code check",
         "Invalid JSON, missing fields, out-of-range values",
         "Says nothing about quality"
        ],
        [
         "Open-ended quality",
         "LLM judge (calibrated)",
         "Faithfulness, completeness, tone",
         "Noisy and costly until calibrated"
        ]
       ]
      },
      {
       "cap": "Eval building blocks",
       "h": [
        "Block",
        "What it answers",
        "When it runs"
       ],
       "r": [
        [
         "Golden set",
         "Does the system meet the goal on known cases?",
         "Every prompt, model or configuration change"
        ],
        [
         "Regression tests",
         "Has an old failure come back?",
         "Every commit"
        ],
        [
         "Behavioural checks",
         "Did it take the right action?",
         "Every commit"
        ],
        [
         "Calibrated judge",
         "Is free-text output good by the rubric?",
         "On a schedule and before release"
        ],
        [
         "Human review sample",
         "Is the judge still right?",
         "Periodically, and whenever the rubric changes"
        ]
       ]
      }
     ],
     "know": [
      "Judge: reasoning before the score, calibrated against human labels, run on a schedule; code checks on every commit.",
      "Start from the stated quality goal; pick cases and metrics that measure that goal.",
      "Calibrate the judge on human-labelled cases; read the disagreements and fix the rubric.",
      "Test the judge with a polished wrong answer. If it passes, the rubric rewards style.",
      "Require evidence for the claim, not the presence of a citation field.",
      "Report per category; an average hides the failing slice.",
      "A failure found in production becomes a regression case."
     ],
     "build": [
      "Build: ep09-failure-checker",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep09-failure-checker"
     ],
     "traps": [
      {
       "move": "The judge and the assistant disagree, so retry the draft until both models agree",
       "why": "Two models agreeing can repeat the same mistake. Calibrate the judge against human labels."
      },
      {
       "move": "Accept any response that includes a citation field",
       "why": "A field can point at a passage that has nothing to do with the claim. Check that the evidence supports it."
      },
      {
       "move": "Make answers longer so the judge has more to assess",
       "why": "Length isn't evidence; a longer answer can cite the wrong rule at greater length."
      },
      {
       "move": "Use the judge as the release gate as soon as its scores look sensible",
       "why": "Sensible-looking scores aren't agreement with reviewers. Measure the agreement first."
      },
      {
       "move": "Report one overall accuracy figure for the eval",
       "why": "A blended number hides a category that fails. Report per category against the goal."
      },
      {
       "move": "Build the golden set from the inputs the system already handles well",
       "why": "That measures the easy path. Include the hard, missing-source and expired-rule cases."
      }
     ]
    },
    {
     "title": "Failure-mode diagnosis",
     "w": null,
     "short": "Read the trace before changing anything. Name the failure mode, replay the logged request to see whether your code or the model produced the bad value, and fix the cause: missing context, a dropped tool result, a truncated response, an ambiguous instruction. A bigger model or a retry treats the symptom.",
     "terms": [
      [
       "is_error",
       "the flag on a tool_result telling Claude the tool failed, so it can retry, change approach or stop"
      ],
      [
       "trace",
       "the recorded steps of one run: prompts, tool calls, intermediate outputs, timings, stop_reason"
      ],
      [
       "failure mode",
       "the named kind of failure: hallucination, lost context, injection, format drift, refusal, truncation, integration fault"
      ],
      [
       "under-acting",
       "the agent describes or plans an action but doesn't take it, or stops before the task is done"
      ],
      [
       "context loss",
       "a fact or instruction the model had earlier is no longer in what it sees"
      ],
      [
       "cause versus symptom",
       "the symptom is the bad output; the cause is the step that made it inevitable"
      ]
     ],
     "scope": "Reading a trace excerpt or a reproduction to name the failure mode (hallucination, refusal, under-acting, context loss, format drift or inconsistent output), working out whether it starts in the integration layer or in the model's output, and choosing a recovery that addresses the cause, not the symptom.",
     "lesson": [
      "When a tool fails, return a tool_result with is_error set to true and a useful message. The model can then retry, change approach, ask or stop. An empty result is read as valid data and the agent carries on confidently on a false premise.",
      "Traces record each step of a run: the prompt, tool calls, intermediate outputs, timings and stop reason. They turn 'the case failed' into 'step four, the parser, raised a KeyError on a field the model did not return'. Compare a good run with a bad run, then name the failure mode before choosing a fix: model hallucination, lost context, prompt injection, format drift, a refusal trigger, a truncation, or a fault in your own integration.",
      "Isolating the origin: integration layer or model output? Take the exact request your code sent (from the trace) and the raw response that came back. If the raw response was right and the user still saw something wrong, the fault is in your code: parsing, history assembly, a truncated tool result, a mismatched tool_use_id, a dropped stream. If the raw response was already wrong, it is the model's output given that context: check the prompt, what context was really present and stop_reason (a max_tokens truncation looks like a model fault but is a limit you set), then the model choice. Replaying the logged request on its own, in a script or the Console, separates the two quickly.",
      "Format drift is a named failure mode: output keeps its format early in a session and loses it as the history grows. Look at how the context grows turn by turn, then fix it with context management (compaction, restating the format) or with schema validation and structured outputs, not by truncating replies, restarting every turn or swapping the model.",
      "Six named failure modes, each with a usual cause to check first. Hallucination: an unsupported claim; check whether the source was actually retrieved and present in the request. Refusal: a refusal stop reason; read what in the input came before it, and don't retry silently. Under-acting: the model says what it would do and stops; check whether the tool was offered, whether its description says when to use it, and whether the loop ended on text. Context loss: an early constraint ignored; check what the request really contained after truncation or compaction. Format drift: the shape holds early and fails late; check how the history grew. Inconsistent output: similar inputs, different results; compare full traces of a good run and a bad one before blaming sampling.",
      "When an answer arrives without support, follow the evidence along the chain. Did the workflow retrieve the applicable document? Did the response finish (stop reason, terminal event)? Did the final step keep the evidence the earlier step produced? The first link that fails is the cause. Changing the prompt before walking that chain is guessing."
     ],
     "tables": [
      {
       "cap": "Failure mode, first check, recovery",
       "h": [
        "Failure mode",
        "First check in the trace",
        "Typical cause",
        "Recovery"
       ],
       "r": [
        [
         "Hallucination",
         "Was the source in the request?",
         "Retrieval missed, or the document was never sent",
         "Fix retrieval; require grounding and an explicit not-found"
        ],
        [
         "Refusal",
         "The stop reason and the input before it",
         "Input trips a safeguard, or an ambiguous instruction",
         "Surface it; fix the input or instruction; no silent retry"
        ],
        [
         "Under-acting",
         "Stop reason, tools offered, loop exit",
         "Loop ended on text; vague tool description",
         "Follow the stop reason; sharpen the description"
        ],
        [
         "Context loss",
         "The exact request that was sent",
         "Truncation or compaction dropped the fact",
         "Keep task state; compact with what to preserve"
        ],
        [
         "Format drift",
         "How the history grew turn by turn",
         "Format rule buried by accumulated context",
         "Enforce a schema; manage the context"
        ],
        [
         "Inconsistent output",
         "Difference between a good and a bad trace",
         "Differing inputs or context, then sampling",
         "Fix the difference; validate; constrain the output"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Returning a tool failure to Claude",
      "text": "def run_tool(tool_use):\n    try:\n        result = execute(tool_use)\n        return {\"type\": \"tool_result\", \"tool_use_id\": tool_use.id, \"content\": result}\n    except Exception as e:\n        # surface the error so Claude can react; never return an empty result\n        return {\"type\": \"tool_result\", \"tool_use_id\": tool_use.id,\n                \"is_error\": True, \"content\": f\"Tool failed: {e}\"}"
     },
     "know": [
      "First step for refusals, odd outputs or 'hallucinations': examine the traces of the failing requests.",
      "Inconsistent outputs for similar inputs: capture full traces (input, system prompt, messages, output, parameters) and compare consistent with inconsistent runs.",
      "Validation failures are a recognised error path with retry, repair or fallback.",
      "Integration fault or model fault? The trace shows which step produced the bad value.",
      "Replay the logged request: right raw response → your integration code; wrong raw response → prompt, context or model.",
      "Format drift over a long session → name it, then manage context or validate output.",
      "Six modes: hallucination, refusal, under-acting, context loss, format drift, inconsistent output.",
      "Walk the chain: retrieved? finished? evidence preserved? The first broken link is the cause.",
      "Recovery addresses the cause; a retry or a bigger model addresses the symptom.",
      "Error classes and the retry policy sit with Integration resilience in Domain 2."
     ],
     "build": [
      "Build: ep09-failure-checker",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep09-failure-checker"
     ],
     "traps": [
      {
       "move": "Remove or tweak the suspect instructions and see if the refusals stop",
       "why": "That guesses before diagnosing. Examine traces of the refused requests to find the trigger."
      },
      {
       "move": "It's hallucinating, so move to a bigger model",
       "why": "It may be lost context or injection. Read the traces first."
      },
      {
       "move": "Lower the temperature and re-run the inconsistent inputs",
       "why": "Skips root cause. Capture full traces and compare good and bad runs."
      },
      {
       "move": "Retry the same request until valid JSON appears",
       "why": "Blind retries add latency with no guarantee. Validate and use a defined retry or fallback path."
      },
      {
       "move": "Treat inconsistency as normal non-determinism and document it",
       "why": "Variation is expected; persistent inconsistency on similar inputs is a bug to trace."
      },
      {
       "move": "Add RAG grounding before reading the traces",
       "why": "A fix for an undiagnosed cause. Traces first."
      },
      {
       "move": "Truncate each reply, restart every turn or try a smaller model to stop format drift",
       "why": "None targets the cause. Name the failure mode, then manage context or validate output."
      },
      {
       "move": "The answer has no citation, so add 'always cite the policy' to the prompt",
       "why": "If retrieval returned nothing or the stream was cut, an instruction can't help. Check the trace first."
      },
      {
       "move": "The agent keeps describing the refund instead of issuing it, so tell it to be more decisive",
       "why": "Under-acting usually traces to a loop that ended on text, or a tool that wasn't offered or described. Fix that."
      }
     ]
    }
   ],
   "remember": [
    "Traces before theories.",
    "Calibrate the judge on human labels.",
    "Fix the cause, not the symptom.",
    "Grader matches the output shape."
   ]
  },
  {
   "id": "d5",
   "code": "D5",
   "title": "Model selection and optimisation",
   "w": 12,
   "eps": "EP 01, EP 03",
   "t": 0,
   "summary": "How generation works (tokens, context, sampling, thinking and effort), choosing a model tier and planning for new releases, and finding and cutting the dominant cost.",
   "links": [
    [
     "▶",
     "Watch EP 01 (8 min)",
     "https://youtu.be/Vm1Gmjkb3fM"
    ],
    [
     "▶",
     "Watch EP 03 (9 min)",
     "https://youtu.be/iMBVThGLJi0"
    ],
    [
     "⌨",
     "Build: ep01-models (Python)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep01-models"
    ]
   ],
   "highlights": [
    "12% from 7 December 2026 (was 16.8%).",
    "Model choice and reasoning mode are separate decisions: which model runs, and whether it thinks first.",
    "Start on the balanced default; move up or down a tier only when your own eval says so.",
    "Measure tokens per feature before cutting cost; cache the stable prefix, never the answer.",
    "Cache breakpoints go at the boundaries between content that changes at different rates, most stable first."
   ],
   "subs": [
    {
     "title": "Generation mechanics and model options",
     "w": null,
     "short": "An LLM generates text one token at a time by sampling from a probability distribution, inside a fixed context window, so the same prompt can produce different correct wordings. Model options (adaptive thinking, effort levels, fast mode) change how much it reasons and how fast it answers; knowing the mechanics lets you explain a behaviour and pick the control that changes it.",
     "terms": [
      [
       "token",
       "the unit the model reads, writes and bills; a word may be one token or several, and the ratio changes between tokenisers"
      ],
      [
       "context window",
       "the fixed token budget for everything in one request: system prompt, history, tools, tool results and the reply"
      ],
      [
       "next-token generation",
       "the model scores every possible next token, picks one, appends it and repeats, each step conditioned on all before it"
      ],
      [
       "sampling and non-determinism",
       "the next token is drawn from a distribution, so the same input can give different text; temperature (where a model accepts it) sharpens or flattens the distribution"
      ],
      [
       "extended thinking",
       "the feature that lets Claude reason in thinking blocks before answering; thinking tokens bill as output tokens"
      ],
      [
       "adaptive thinking / effort",
       "on current models Claude decides how much to think; the effort level tunes depth against cost and latency"
      ],
      [
       "fast mode",
       "speed: \"fast\" on a supported Opus model: up to 2.5x the output tokens per second at a premium price; same model, same reasoning"
      ]
     ],
     "scope": "Using an understanding of tokens, context windows, sampling and non-determinism, and model options such as adaptive thinking and effort levels, to predict, explain and control an observed behaviour.",
     "lesson": [
      "Claude reads and writes tokens, not characters or words. The characters-per-token ratio depends on the model's tokeniser and changes between generations, so count with the API (the count_tokens endpoint), not a rule of thumb. Everything is counted: system prompt, history, tool definitions, tool results and the reply. Tokens are the unit of price and of the context budget.",
      "The context window is one fixed budget for everything in a request, including the output. Input already larger than the window is rejected with a validation error before generation. Input that fits can still hit the ceiling during generation; current models then stop and return what they have with stop_reason model_context_window_exceeded.",
      "Generation is next-token prediction, one token at a time. The model scores every possible next token, samples one, appends it and repeats, each step conditioned on everything before it. That is why output streams, why the model can't revise a token it has already written, and why everything in the context shapes every step.",
      "Temperature shapes the distribution: lower is more repeatable, higher more varied. Per the course, the newest models reject non-default temperature, top_p or top_k with an error, so behaviour is steered through the prompt instead; where temperature is accepted, 0 makes output more repeatable but does not guarantee identical text. Pinning a model snapshot doesn't remove sampling variation either. Because output is sampled, the same prompt can give different wording when both answers are correct. That is generation, not a bug in your request code, and it is why tests assert properties (a field is present, a value is in range, the output parses) and use a judge for meaning, not exact text.",
      "Choosing a model and choosing whether it reasons are independent levers. Extended thinking is the feature: Claude reasons in thinking blocks before it answers. On current models it runs as adaptive thinking: the model decides how much to think, and you tune depth with an effort level (from low upwards; the levels available vary by model). The older fixed budget_tokens control is deprecated and returns an error on the newest models. Some models think adaptively by default, others only when you turn thinking on. Exam items may say 'extended thinking' or 'adaptive thinking'; both mean letting the model reason before it answers.",
      "Thinking tokens bill like output tokens, so enable reasoning for multi-step work (derivations, multi-hop logic, planning dependent actions, weighing competing hypotheses) and leave it off or low for lookups, classification and format conversion. Set effort to the problem rather than to maximum on every call.",
      "Fast mode is a different lever. On supported models it generates output tokens noticeably faster at a premium price. It is the same model with the same reasoning, so it answers 'we need this quicker', not 'we need this smarter' or 'cheaper'. You opt in per request with speed set to fast; it works only on supported Opus models (generally available on the newest, research preview on some older ones as of November 2026), it is not available through the Batch API, and switching speeds misses the prompt cache. Check the model list on the day.",
      "Predict, explain, control. Effort is the main dial on current models: it is set per request (output_config.effort, with levels low, medium, high, xhigh and max; the default and the levels available depend on the model; docs checked 4 December 2026), and with adaptive thinking the model decides when and how much to think within that setting. Lower effort means fewer thinking and output tokens, lower cost and latency, and somewhat less capability; higher effort the reverse, and it needs a larger max_tokens to have room. So an answer that is shallow on a hard case is explained by too little reasoning and controlled by raising effort; a slow, costly answer to a simple request is controlled by lowering it. A reply cut off mid-thought is a token-limit behaviour, not a reasoning one. Wording that varies between runs is sampling, and is controlled by constraining and validating the output, not by expecting identical text."
     ],
     "tables": [
      {
       "cap": "When to turn reasoning on",
       "h": [
        "Task shape",
        "Thinking",
        "Why"
       ],
       "r": [
        [
         "Multi-step reasoning holding several constraints",
         "On, effort matched to depth",
         "The reasoning pass works through dependencies the model would otherwise skip"
        ],
        [
         "Lookup, classification, format conversion, one-field extraction",
         "Off",
         "Pays for reasoning that doesn't change the answer"
        ],
        [
         "Agentic loop planning across several tool calls",
         "On, budgeted for the planning step",
         "Planning is where the depth matters"
        ]
       ]
      },
      {
       "cap": "Observed behaviour, mechanism, control",
       "h": [
        "Observed",
        "Mechanism",
        "Control"
       ],
       "r": [
        [
         "Different wording on each run",
         "Sampling",
         "Constrain the output with a schema and validate it; don't expect identical text"
        ],
        [
         "Shallow answer on a multi-step problem",
         "Too little reasoning",
         "Raise effort or enable thinking; compare on the hard cases"
        ],
        [
         "Slow, costly answers to simple requests",
         "More effort than the task needs",
         "Lower effort where evals show quality holds"
        ],
        [
         "Reply stops mid-sentence",
         "max_tokens reached",
         "Raise the limit or shorten the task; check the stop reason"
        ],
        [
         "Request rejected before generation",
         "Input exceeds the context window",
         "Chunk, summarise or prune"
        ]
       ]
      }
     ],
     "know": [
      "Same prompt, different text: explain sampling, then how the app copes (validation, retries, property-based tests, temperature where supported).",
      "Temperature controls randomness; it has nothing to do with context capacity, cost or accuracy.",
      "Context-window errors → summarise, chunk or prune.",
      "In tool loops, thinking blocks (and redacted thinking blocks) go back to the API exactly as received, or the next request fails.",
      "Extended thinking = the feature; adaptive thinking + effort = how current models control it; budget_tokens = the deprecated older control.",
      "Fast mode = same model, faster output, higher price. Not a reasoning lever and not a cost saving.",
      "Pinning a snapshot doesn't stop sampling variation; even temperature 0 isn't a guarantee of identical text.",
      "Effort is set per request; start at the model's default and step down only where evals show quality holds.",
      "High effort needs headroom in max_tokens."
     ],
     "build": [
      "Build: ep01-models",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep01-models"
     ],
     "traps": [
      {
       "move": "The output varies run to run, so the request construction has a bug",
       "why": "Token-by-token sampling varies the wording. That's how generation works, not a request bug."
      },
      {
       "move": "The variation comes from network latency, or from Claude being updated continuously",
       "why": "Neither. It's sampling. Explain it and show how the app validates and retries."
      },
      {
       "move": "Raise the temperature (and max_tokens) to fix context-window limits",
       "why": "Temperature is about randomness, not capacity. Summarise or chunk the input."
      },
      {
       "move": "Use fast mode or a smaller model for multi-step clinical reasoning",
       "why": "Fast mode buys output speed, not depth, and a smaller model may lack the reasoning. Turn on extended (adaptive) thinking with effort matched to the task."
      },
      {
       "move": "Pin the model snapshot so the wording stops varying",
       "why": "Pinning fixes the model, not the sampling. Assert properties, validate and retry instead."
      },
      {
       "move": "Set the highest effort on every call to be safe",
       "why": "Thinking tokens bill as output and add latency. Match effort to the task."
      },
      {
       "move": "Raise the temperature to get deeper analysis",
       "why": "Temperature changes randomness, not reasoning depth. Raise effort or enable thinking."
      }
     ]
    },
    {
     "title": "Model tier selection and release planning",
     "w": null,
     "short": "Start on the balanced default tier and move up or down only when your own eval says so, fitting quality, latency and cost to the task and to any binding constraint (a latency ceiling, a budget, a platform). Treat every model upgrade as a release: run the regression eval on the candidate, roll out in stages and keep a way back.",
     "terms": [
      [
       "model tier",
       "the capability and price level: Haiku (fast, cheap), Sonnet (balanced default), Opus (demanding work), plus any top tier the docs list"
      ],
      [
       "quality / latency / cost",
       "the three parameters every model choice trades; they interact, so fit them together"
      ],
      [
       "routing",
       "choosing the model per request from a cheap signal (task type, length, difficulty)"
      ],
      [
       "model snapshot",
       "a fixed, dated version of a model; behaviour can change between snapshots"
      ],
      [
       "breaking behaviour change",
       "a new release changing something your app depends on: output format, a removed parameter, a new stop_reason, token counts"
      ],
      [
       "feature flag",
       "a switch that turns the new model on for some traffic and off again without a deploy"
      ],
      [
       "binding constraint",
       "a requirement that removes options outright: a latency ceiling, a cost cap, a platform that offers only some models"
      ],
      [
       "baseline versus candidate",
       "the current model and the proposed one, run on the same cases with the same rubric"
      ]
     ],
     "scope": "Weighing model tier options on quality, latency and cost against the task's requirements and binding constraints, justifying the choice, and planning for behaviour change across model releases with regression evaluations.",
     "lesson": [
      "The course describes four tiers: Fable (most capable, for the hardest reasoning, coding and agentic work), Opus (demanding work above Sonnet), Sonnet (the balanced default for most production work) and Haiku (speed and cost efficiency for tasks within its range). Confirm the current line-up and prices in the docs on the day.",
      "Typical use cases. Haiku: high-volume classification, extraction, routing, simple subagent tasks and real-time chat where latency dominates. Sonnet: most production work, including coding and agents. Opus (and any tier above it): the hardest multi-step reasoning and long agentic tasks, where a wrong answer is costly. Capabilities differ by model, not just quality: check per model whether it supports adaptive thinking and which effort levels, its context window and output limit, vision, and which parameters it accepts.",
      "Start on Sonnet. Move up only when an eval shows the current tier missing your quality bar on the hardest cases and a wrong answer is costly. Move down only when an eval shows the cheaper tier holding the bar on the bulk of traffic. Quality, latency and cost interact, and a bigger model can even be cheaper if it finishes in fewer tokens. Fit all three together rather than optimising one first and checking the others later.",
      "Routing: a default model with an override chosen from a cheap signal (task type, input length, a difficulty classification). Uniform traffic at one quality bar doesn't need a router; pin one model.",
      "New releases can change behaviour your app depends on. Breaking changes come in several forms: a parameter that now returns an error (budget_tokens, or non-default sampling on the newest models), a new stop_reason your code doesn't handle, a tokeniser change that shifts token counts and cost, and changes in verbosity or output format. Adapt the prompts to the new model, re-run the eval against what the downstream parser expects, and roll out behind a feature flag with a per-workflow way back. Upgrade only once the regression is gone, not because the headline gain outweighs it.",
      "A binding constraint decides before preference does. If the requirement says responses within a second, or a fixed cost per ticket, or a platform that offers only some models, that removes options; choose among what remains by eval, and say so when you justify the choice.",
      "Release planning. A new model id is a change to your system even if you change nothing else. Run the same golden set and rubric on the baseline and on the candidate, compare per category, and write down in advance what result pauses the rollout or rolls it back: a drop in a critical category, a rise in malformed output, a latency regression. Roll out behind a flag to a small share of traffic, watch the same metrics in production, then widen. Keep the old id pinned and available until the new one has cleared. Retirement dates are published, so start the evaluation well before the old model is withdrawn, not in the week it disappears."
     ],
     "know": [
      "High-volume, simple, latency- and cost-sensitive classification → a smaller, faster model.",
      "No targets given ('use whatever gives the best results') → ask for quality, latency and cost targets first.",
      "Model changes are promoted on a measured eval, in both directions.",
      "Breaking format change on upgrade → adapt prompts, re-evaluate, flag-gated rollout with revert.",
      "Check support per model (adaptive thinking, effort levels, window, parameters) before choosing it.",
      "Haiku for volume and speed, Sonnet as the default, Opus for the hardest, costliest-to-get-wrong work.",
      "Justify a tier with numbers from your own eval against the stated targets.",
      "Binding constraints (latency ceiling, budget, platform availability) remove options before quality is compared.",
      "Model upgrade: baseline versus candidate on the same cases, with pause and rollback criteria written first."
     ],
     "build": [
      "Build: ep01-models",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep01-models"
     ],
     "traps": [
      {
       "move": "Pick the largest model because 'best results' means highest quality",
       "why": "No targets, no basis. Get quality, latency and cost targets, then choose."
      },
      {
       "move": "Run every model on a generic benchmark and take the winner",
       "why": "A generic benchmark isn't your workload or your trade-offs."
      },
      {
       "move": "Default to a mid-tier model because it suits most tasks",
       "why": "A default skips the decision the task needs."
      },
      {
       "move": "Upgrade now: an 8% reasoning gain outweighs 3% malformed output",
       "why": "That ships a known regression. Adapt the prompt and re-evaluate first."
      },
      {
       "move": "Upgrade and add a downstream check to catch the malformed share",
       "why": "Still ships the regression and pushes the cost downstream."
      },
      {
       "move": "Stay on the old model permanently to avoid format changes",
       "why": "Freezing forfeits the gains and every future release. Adapt and re-validate."
      },
      {
       "move": "Swap the model id and fix parsing failures as they surface",
       "why": "Users find your regressions. Constrain the format, re-evaluate, ship behind a flag."
      },
      {
       "move": "Meet the latency target first and check quality afterwards",
       "why": "The three interact. Fit quality, latency and cost together."
      },
      {
       "move": "Rewrite the downstream parsers to accept any format the new model produces",
       "why": "Costly and fragile. Constrain the prompt, re-evaluate, ship behind a flag."
      },
      {
       "move": "Chain several models on each simple classification for accuracy",
       "why": "Adds cost and latency to a simple task. Use a smaller, faster model that clears the bar."
      },
      {
       "move": "The new model scores higher on public benchmarks, so switch the pinned id today",
       "why": "Benchmarks aren't your task. Run your regression eval and stage the rollout."
      },
      {
       "move": "Evaluate the new model on a fresh set of cases written for it",
       "why": "Different cases can't be compared. Use the same golden set and rubric as the baseline."
      }
     ]
    },
    {
     "title": "Cost diagnosis and optimisation",
     "w": null,
     "short": "Find the dominant cost driver in the usage data first, then pick the lever that fits it: prompt caching for a repeated prefix, batches for work nobody is waiting for, token budgets for runaway output or thinking. Place cache breakpoints by how often each part changes, and put a number on the saving before you build it.",
     "terms": [
      [
       "usage block",
       "the token counts on every response: input_tokens, output_tokens, cache_creation_input_tokens, cache_read_input_tokens"
      ],
      [
       "cost model",
       "volume × (input tokens × input price + output tokens × output price), adjusted for caching and batch discounts"
      ],
      [
       "prompt caching",
       "storing the processed form of a request's stable prefix so later requests that start the same way read it cheaply"
      ],
      [
       "cache breakpoint / checkpoint",
       "a cache_control marker on a block; everything up to and including it is cached as a prefix (up to four per request)"
      ],
      [
       "TTL",
       "how long a cache entry lives: five minutes by default, refreshed on each hit, or one hour at a higher write price"
      ],
      [
       "cache write vs read",
       "the first request pays a premium to write the cache; later hits pay a small fraction of the input price"
      ],
      [
       "reliability floor",
       "the latency ceiling and retry budget you must hold before optimising for cost"
      ],
      [
       "dominant cost driver",
       "the one component (uncached input, output, thinking, tool calls, one feature) that accounts for most of the spend"
      ],
      [
       "layered breakpoints",
       "several breakpoints at the boundaries between content that changes at different rates"
      ],
      [
       "rolling breakpoint",
       "a breakpoint that moves forward with a growing conversation, so each turn reuses the previous prefix"
      ],
      [
       "token budget",
       "a cap on output or total tokens per request, task or feature"
      ]
     ],
     "scope": "Reading usage or cost data to find the dominant cost driver, choosing the optimisation that addresses it (prompt caching with single, layered and rolling breakpoints and deliberate checkpoint placement, batch processing, or token budgets) and quantifying the expected impact.",
     "lesson": [
      "Instrument every call with three metrics: input and output tokens, latency and error rate, aggregated per request and per feature. A cost spike then becomes 'which step on which request type' instead of 'why is the bill high'. Untracked cost growth starts with adding per-feature tracking, not with uniform cuts.",
      "A cost projection combines request volume, average input tokens, average output tokens, the chosen model's prices (output is typically priced higher than input) and any caching saving. Borrowing another app's per-request average, or leaving output tokens out, makes it unreliable.",
      "Diagnose from the usage data. Split the spend by feature and by token type: uncached input, cache writes, cache reads, and output (which includes thinking). The shape names the lever. Input dominant and mostly repeated: caching. Input dominant and mostly unique: trim it or retrieve less. Output dominant: cap max_tokens, ask for shorter structured output, lower effort where evals allow. Large volume that nobody is waiting for: the Message Batches API. One feature dominating: fix that feature before touching the others.",
      "Prompt caching stores the processing of a stable prefix so later requests that start identically read it back cheaply. Requests are processed in a fixed order (tools, then system prompt, then messages), so put stable content first and changing user input last. The prefix must match exactly: one changed character, a timestamp or a reordered tool list invalidates everything after it.",
      "Cache checkpointing is how you mark what to cache. A cache_control breakpoint (type ephemeral) on a block caches everything up to and including that block, and you can set up to four. Typical places: after the tool definitions (tools cached, messages stay dynamic), after the system prompt and reference documents, and on the latest message of a long conversation so each turn reuses the turns before it. Automatic caching (a single top-level setting where available) moves that last breakpoint forward for you. A request only looks back a limited number of blocks (about 20) for an earlier cache hit, so very long conversations need an intermediate breakpoint.",
      "There is a minimum cacheable length, and it varies by model: 512 tokens on the current Claude 5 family, 1,024 to 4,096 on some earlier models (docs as of November 2026). A shorter prefix is simply not cached, with no error. The default lifetime is five minutes, refreshed free on each hit, or one hour with ttl set to 1h; writes cost 1.25x (five minutes) or 2x (one hour) the base input price, and reads 0.1x on most models (cheaper still on the newest ones). An expired cache means paying the write again for nothing, and a cached prefix may be stale for as long as it lives. Prove it works from the usage block: cache_creation_input_tokens on the first call, cache_read_input_tokens on later ones. If reads stay at zero, something before the breakpoint is changing, or the prefix is under the minimum.",
      "Placement follows how often content changes. Caching matches an exact prefix up to a breakpoint, so anything that changes invalidates everything after it. Order the prompt from most stable to least and put breakpoints at the boundaries. A single breakpoint suits one stable block followed by changing input: place it at the end of the stable block. Layered breakpoints suit content that changes at different rates: one after the tools and system prompt that never change, a second after a document that changes a few times a day, so each prefix is reused on its own schedule. A rolling breakpoint suits a long conversation: mark the end of the latest turn, so the next request reads everything before it and writes only what is new. A breakpoint placed after the part that changes on every request, such as the user's question or a timestamp, makes every prefix unique, and nothing is ever read back.",
      "Limits worth knowing (docs checked 4 December 2026): up to four explicit breakpoints per request; for each breakpoint the system looks back a limited number of blocks (20) for an earlier matching entry, which is one reason a fast-growing conversation needs more than one; the default lifetime is five minutes, refreshed on each read, with a one-hour option at a higher write price; a cache write costs more than ordinary input (a 25 per cent premium at the five-minute lifetime) and a cache read costs a small fraction of it. A longer lifetime can't rescue an entry that never matches.",
      "Quantify before you build. Take the monthly volume and the token split and work out before and after. Example: 200,000 requests a month, each with a 6,000-token stable prefix and 500 changing tokens. Uncached, the prefix alone is 1,200 million input tokens at the full rate. Cached with a high hit rate, those tokens are billed at the read rate, plus an occasional write at the premium, so the saving is close to the prefix's share of the input bill. Do the same sum for batches (about half price for eligible offline work) and for an output cap (output tokens saved times the output price). State the number with its assumptions, then confirm it in the usage data after the change.",
      "Other levers: model tier, prompt and context size, number of tool calls, streamed versus batched. Batching and caching compound for scheduled jobs that reuse a long fixed prefix. Orchestrator-worker fan-out multiplies tokens. Set a reliability floor first (latency ceiling, retry budget) and tune cost above it."
     ],
     "tables": [
      {
       "cap": "Does caching help this workload?",
       "h": [
        "Property",
        "Helps when",
        "Doesn't help when"
       ],
       "r": [
        [
         "Identical prefix",
         "System prompt, tools and reference documents are fixed",
         "Anything before the breakpoint changes per request"
        ],
        [
         "Recurs soon",
         "The same prefix is reused several times a minute",
         "It's reused once an hour on the five-minute lifetime"
        ],
        [
         "Long enough",
         "A long fixed system prompt or document",
         "The prompt is below the model's minimum"
        ]
       ]
      },
      {
       "cap": "From cost driver to lever",
       "h": [
        "The usage data shows",
        "Lever",
        "Expected effect"
       ],
       "r": [
        [
         "A large repeated prefix but few cache reads",
         "Fix breakpoint placement; stable content first",
         "Most of the prefix billed at the read rate"
        ],
        [
         "Parts that change at different rates",
         "Layered breakpoints",
         "Each prefix reused on its own schedule"
        ],
        [
         "Long conversations, cost rising each turn",
         "A rolling breakpoint at the latest turn",
         "Each turn pays full price only for what is new"
        ],
        [
         "High volume with nobody waiting",
         "Message Batches API",
         "About half price; results within the batch window"
        ],
        [
         "Output or thinking dominant",
         "max_tokens, shorter structured output, lower effort",
         "Fewer output tokens; confirm quality on evals"
        ],
        [
         "One feature dominates",
         "Fix that feature",
         "The largest saving for the least change"
        ]
       ]
      }
     ],
     "know": [
      "Track tokens per feature before recommending changes.",
      "Cost model: volume × (input tokens × input price + output tokens × output price), minus cache savings.",
      "Cache the static parts (system prompt, instructions, shared context), not the model's output and not the user's changing input.",
      "Multi-turn chats: caching the stable earlier context means each turn pays full price only for what's new.",
      "Pruning reduces volume; caching reduces the cost of repeated tokens. Different problems.",
      "Cache checkpoint = a cache_control breakpoint; up to four; place each after a stable section.",
      "Caching works if cache_read_input_tokens is above zero on repeat calls.",
      "Per-call instrumentation often shows one step driving most of the spend; fix that step first.",
      "Diagnose first: which token type and which feature dominate.",
      "Breakpoints go at the boundaries between content that changes at different rates, most stable first.",
      "A breakpoint after per-request content caches nothing.",
      "Single, layered, rolling: one stable block; several rates of change; a growing conversation.",
      "Quantify the saving from volume, token split and prices before building it."
     ],
     "build": [
      "Build: ep01-models",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep01-models"
     ],
     "traps": [
      {
       "move": "Cut token usage by half evenly across all features",
       "why": "Blind cuts hit features that need their tokens. Measure per feature first."
      },
      {
       "move": "Switch every feature to the smallest model",
       "why": "Cuts quality where it's needed. Find the costly features first."
      },
      {
       "move": "Cost growth is unavoidable at scale; there's no point investigating",
       "why": "Per-feature tracking usually finds a lever."
      },
      {
       "move": "Cache the model's output so similar queries skip the call",
       "why": "That's a response cache with its own staleness risk. Prompt caching reuses the input prefix."
      },
      {
       "move": "Leave output tokens out of the projection",
       "why": "Output is usually priced higher per token. Model both."
      },
      {
       "move": "Move every chat turn to the Batch API to cut cost",
       "why": "Batches can take hours and users are waiting. Cache the static context instead."
      },
      {
       "move": "Summarise after every turn, or keep only the last two messages, to cut multi-turn cost",
       "why": "Loses fidelity or continuity. Cache the stable earlier context instead."
      },
      {
       "move": "Put the current timestamp at the start of the system prompt for freshness",
       "why": "It changes every request, so nothing after it ever caches. Put changing content after the breakpoint."
      },
      {
       "move": "Input and output cost the same per token, so use one blended rate",
       "why": "Output is usually dearer. A blended rate understates the cost."
      },
      {
       "move": "Extend the cache lifetime because there are almost no cache reads",
       "why": "Entries that never match gain nothing from living longer. Move the breakpoint to the end of the stable content."
      },
      {
       "move": "Put the single breakpoint at the very end of the request, after the user's question",
       "why": "Every request then has a unique prefix. Place it after the stable part."
      },
      {
       "move": "Drop to a smaller model to cut the input bill",
       "why": "That changes behaviour and quality. Caching the repeated prefix cuts the cost without changing what the model sees."
      },
      {
       "move": "Shorten the system prompt to save input tokens",
       "why": "A small saving that risks changing behaviour. Cache the stable prefix first, then measure."
      }
     ]
    }
   ],
   "remember": [
    "Tokens are the unit of price and budget.",
    "Model choice ≠ reasoning mode.",
    "Default tier; move only on an eval.",
    "Measure per feature; cache the stable prefix."
   ]
  },
  {
   "id": "d6",
   "code": "D6",
   "title": "Prompt and context engineering",
   "w": 15,
   "eps": "EP 04",
   "t": 3,
   "summary": "Managing what stays in the context window over long tasks, writing prompts that hold their shape, and producing, validating and consuming output safely.",
   "links": [
    [
     "▶",
     "Watch EP 04 (8 min)",
     "https://youtu.be/HS6K4A7Gl5o"
    ],
    [
     "⌨",
     "Build: ep04-prompting (Python)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting"
    ],
    [
     "❓",
     "PRACTICE.md (EP 04)",
     "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep04-prompting/PRACTICE.md"
    ]
   ],
   "highlights": [
    "15% from 7 December 2026 (was 11%). Grounding with citations and an explicit not-found is now a named skill.",
    "Prompt engineering shapes one request; context engineering manages what stays visible across many turns and steps.",
    "Name the failure, add the one technique that fixes it: wrong shape → output constraint; drift → system prompt; invented structure → examples.",
    "A bigger window never fixes buried information. Prune, compact, isolate, clear.",
    "Confident output is not verified output. Validate, then parse defensively."
   ],
   "subs": [
    {
     "title": "Context management for long-running sessions",
     "w": null,
     "short": "Long sessions fail in two ways: bloat (the window fills with tool output nobody needs) and drift (old content outweighs the current task). Match the technique to the cause: prune tool outputs, compact history while keeping the task state, isolate heavy subtasks in subagents, and start a fresh session when the task has changed or the context is past repair.",
     "terms": [
      [
       "context drift",
       "after many turns the model over-weights stale content or loses early constraints"
      ],
      [
       "context bloat",
       "the window filling with tool outputs and history that no longer help, raising cost and burying what matters"
      ],
      [
       "tool-output pruning",
       "removing old tool results that later steps don't need (the API's context editing can clear them automatically; beta)"
      ],
      [
       "compaction",
       "summarising older history into fewer tokens while keeping task-critical state (/compact, or server-side compaction in the API; beta)"
      ],
      [
       "context isolation",
       "running a subtask in its own window (a subagent or a separate workflow step) and passing back only its result"
      ],
      [
       "count_tokens",
       "the API endpoint that counts a request's tokens without running it, to measure pressure before a request fails"
      ]
     ],
     "scope": "Analysing context bloat or drift in a long-running session or agent and choosing the technique that restores the intended behaviour: compaction, tool-output pruning, subagent isolation, or criteria for starting a fresh session.",
     "lesson": [
      "Prompt engineering shapes what you ask for in one request. Context engineering governs what is visible across many turns and steps: what enters the window, what is summarised, what is isolated and what is dropped. They are related but different jobs; a perfect prompt still fails if by turn forty it is buried under stale tool output.",
      "Every tool result is appended to the window and stays for the rest of the session. In production, tool outputs run three to five times longer than test fixtures, so a session that held fifty turns in development can fill at turn eight. Context engineering is deciding in advance what enters the window, what comes back out as a summary and what never enters at all.",
      "Four strategies. Pruning drops what later steps don't need: old tool outputs, or (in the course's sense) rewinding to an earlier message and discarding everything after it, as /rewind does in Claude Code; you lose the work after that point. In the API, context editing can clear old tool results automatically past a threshold (beta). Compaction summarises older history into fewer tokens (/compact in Claude Code; server-side compaction in the API, beta, or your own summariser). Subagent hand-offs spawn a worker in its own window with only its task and return a short summary. Clearing starts fresh (/clear, or a new API session) when nothing needs to carry over.",
      "Subagent hand-offs work when each subagent gets a scoped task, minimal context, only the prior results it needs, its tools and a clear exit condition. Design this at architecture time; skip it if usage never nears the limit.",
      "Compaction keeps only what the summariser keeps. 'Summarise the conversation so far' loses file paths and decisions; 'summarise, preserving every file path modified, every decision made, and every error with its resolution' keeps the task-critical state.",
      "Drift: after many turns or tool calls the model gives stale content too much weight or ignores early constraints. Compaction keeps the gist while lowering the weight of old specifics. Use the count_tokens endpoint to measure pressure before a request fails. Memory that must outlive the window goes outside it: a file or database the agent reads and writes (the API offers a memory tool for this, beta), or the CLAUDE.md files Claude Code loads.",
      "When to start fresh. A new session is the right call when the task has changed and the old history is irrelevant, when the session has been compacted several times and details keep going missing, when wrong assumptions or failed attempts keep steering the model, or when a new customer, permission or security context begins. Carry forward a short written state (decisions made, files touched, what is left), not the transcript. Restarting on a timer, or every few tool calls, throws away state the task still needs."
     ],
     "tables": [
      {
       "cap": "Four ways to stay in budget",
       "h": [
        "Strategy",
        "What it does",
        "Apply when",
        "What you lose"
       ],
       "r": [
        [
         "Pruning",
         "Drops tool outputs later steps don't need",
         "Each step's output is needed only briefly",
         "The exact older outputs"
        ],
        [
         "Compaction",
         "Summarises older turns",
         "Long sessions where the gist must carry on",
         "Whatever the summariser didn't keep"
        ],
        [
         "Subagent hand-off",
         "Isolated worker returns a summary",
         "Self-contained subtasks, especially exploration",
         "The worker's journey; you keep its answer"
        ],
        [
         "Clearing",
         "Starts with an empty context",
         "The old context is no longer useful",
         "Everything"
        ]
       ]
      }
     ],
     "know": [
      "Agent loses focus after about 20 tool calls → prune or compact while keeping the active task state visible.",
      "Model weights stale content heavily → compaction.",
      "Steps must reason without the full history → context isolation via subagents or multi-step workflows.",
      "Thinking blocks can't be stripped to save context; manage history around them.",
      "Prompt engineering = one request; context engineering = state across turns and steps.",
      "Caching ≠ pruning: caching lowers the price of repeated tokens, pruning lowers how many there are.",
      "Fresh session when the task changed, repeated compaction is losing detail, bad attempts pollute the context, or a new customer or security context starts.",
      "Carry a written state into the new session, not the transcript."
     ],
     "build": [
      "Build: ep04-prompting",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting"
     ],
     "traps": [
      {
       "move": "Increase the context window so every tool output stays in full",
       "why": "Buried information stays buried and cost grows every turn."
      },
      {
       "move": "Restart the agent every five tool calls to prevent drift",
       "why": "It throws away task state it needs. Compact instead."
      },
      {
       "move": "Truncate to the most recent turn to keep costs low",
       "why": "Loses needed continuity. Summarise older turns."
      },
      {
       "move": "Switch to a framework that advertises automatic context management",
       "why": "Doesn't address the cause in your loop."
      },
      {
       "move": "Merge tools into larger multi-purpose tools to cut the number of calls",
       "why": "Fewer calls, worse selection, same buried results."
      },
      {
       "move": "Give every step the full prior history so it has everything",
       "why": "Works against isolation; scope each step to what it needs."
      },
      {
       "move": "Prompt and context engineering are the same practice under two names",
       "why": "One shapes a single request; the other manages state across turns. Treating them as one skips pruning, compaction and isolation."
      },
      {
       "move": "Prompt-cache the piled-up tool outputs instead of pruning them",
       "why": "Caching cuts price, not volume. The window still fills. Prune what later steps don't need."
      },
      {
       "move": "Keep one session for the whole project so nothing is lost",
       "why": "Old, irrelevant history is what causes drift. Start fresh with a short written state when the task changes."
      }
     ]
    },
    {
     "title": "Prompt revision",
     "w": null,
     "short": "A prompt revision starts from a failing eval, not a hunch. Diagnose which element is missing (a clear instruction, the right placement, examples, an output constraint, sanitised input), change that one thing, re-run the eval to confirm the gap closed without regressions, and keep the failing cases in the suite so it stays closed.",
     "terms": [
      [
       "system prompt",
       "the top-level instructions for the whole conversation (role, rules, format), sent in the system field rather than as a user message"
      ],
      [
       "XML tags",
       "named delimiters such as <document> or <ticket> that separate instructions, data and examples"
      ],
      [
       "few-shot examples",
       "sample inputs with ideal outputs inside the prompt; they show the shape and are not training data"
      ],
      [
       "output constraint",
       "an explicit statement of the form, the fields and where to stop: return only the label"
      ],
      [
       "prompt placement",
       "where each instruction lives: system prompt, user turn, tool description, CLAUDE.md or skill"
      ],
      [
       "iterative refinement",
       "change the prompt for a measured weakness, re-run the eval, keep it only if it improves without regressions"
      ],
      [
       "input sanitisation",
       "cleaning and delimiting untrusted input (escape anything that mimics your tags, wrap it as data) before it enters a prompt"
      ],
      [
       "zero-, one-, multi-shot",
       "prompting with no examples, one example, or several examples of input and desired output"
      ]
     ],
     "scope": "Revising a prompt to close a gap between intended and actual output that regression evaluations have exposed, using instruction clarity, system-versus-user placement, zero-, single- or multi-shot examples, output constraints and input sanitisation, so that the gap closes and stays closed.",
     "lesson": [
      "Instruction clarity comes first. Write as if briefing a capable new colleague who has no context: say what the output is for and who reads it, give the steps in order (numbered if order matters), say what good looks like and what to do when unsure ('if a field is missing, return null'). Explain why a rule exists; Claude generalises better from the reason than from a bare 'never'. Current models follow instructions closely and literally, so ask for exactly what you want.",
      "Four techniques give a reliable output shape. A system prompt carries the behavioural contract for the whole session: role, format and rules that must not change. XML tags separate instructions from data and examples from the task. Few-shot examples show the exact pattern. Output constraints name the form, the field names and where to stop.",
      "Diagnose before re-prompting. Output in the wrong shape means a missing output constraint. Wrong content, or behaviour off-role from the first turns, means an underspecified system prompt. Structure that degrades gradually as the history grows is context drift: manage the context and validate the output (see Context engineering). Correct task but invented structure means examples are needed. Good on simple inputs but broken on edge cases means no constraint covers that variant.",
      "Rewording rarely helps, because none of these are phrasing problems. If a prompt grows longer with every pass, you are skipping diagnosis. Don't stack all four techniques on a task that needs one.",
      "Placement: behavioural and format instructions belong in the system prompt, consolidated in one place; user messages carry the user's input. Instructions scattered across both, some repeated, cause inconsistency. Across components, each instruction has one home: how to use a tool goes in that tool's description, repository conventions in CLAUDE.md, an occasional procedure in a skill, the task itself in the user turn.",
      "With long documents, put the documents at the top inside tags and the question at the end; queries placed after long context tend to be answered better. With images, put the image before the question and name the ambiguities images carry that text doesn't (overlap, depth, occlusion, handwriting): 'if objects overlap, list each separately and note the overlap'. A bare 'describe this image' gives shallow output.",
      "A prompt that has grown to hundreds of lines with overlapping, contradictory and obsolete rules needs an audit and refactor, not another rule on top.",
      "Iterate with evals: change the prompt to target the weak category, run the eval to confirm it improved and that common cases didn't regress, repeat. Untrusted input is sanitised (escape anything that imitates your tags or instructions) and wrapped in tags as data before it goes into a prompt, and the system prompt says that content inside those tags is data, never instructions.",
      "Zero-shot gives instructions only; one-shot adds one input-output example; multi-shot (few-shot) adds several. Examples sit in the prompt (they are not training data) and show the exact shape a description fails to pin down; one or two correct examples often fix a format faster than another paragraph. Each costs tokens on every call. A more capable model may succeed zero-shot where a smaller one needs examples, so decide model and examples together.",
      "Choose the number of examples by the failure. Zero-shot is enough when a clear instruction and an output constraint produce the right shape. One example fixes a format the instruction can't quite pin down. Several varied examples are for patterns with edge cases, where a single example would be copied too literally; make them differ in the ways real inputs differ.",
      "Keeping the gap closed is half the skill. Add the cases that exposed the failure to the regression set, version the prompt, and re-run the whole set on every later prompt or model change. A revision that fixes the weak category and quietly breaks a common one is a regression, and only the full set shows it. A revision made without an eval has no evidence that it worked, and the next edit can undo it without anyone noticing."
     ],
     "code": {
      "cap": "Output constraint + tags + few-shot (support ticket classifier)",
      "text": "System: You are a support classifier. Classify each ticket into exactly one of:\nBILLING, TECHNICAL, ESCALATION. Return only the label. No other text.\n<sample_input>My account shows two charges for April.</sample_input>\n<ideal_output>BILLING</ideal_output>\n<sample_input>The API keeps returning a 429 error.</sample_input>\n<ideal_output>TECHNICAL</ideal_output>\n\nUser: <ticket>I was charged twice for the same month.</ticket>"
     },
     "know": [
      "Downstream rejects anything off-schema → spell out the schema and say produce only conforming output (then enforce it in the API; see Output handling).",
      "A small set of labelled examples showing the format → multi-shot prompting.",
      "Prompt underperforms on a growing category → iterate on it and validate with evals.",
      "Write descriptions as decision rules: when to, and when not to.",
      "Long documents: at the top, in tags; the question at the end.",
      "Each instruction has one home: system prompt, tool description, CLAUDE.md, skill or user turn.",
      "Clarity: purpose, audience, ordered steps, what to do when unsure, and the reason behind each rule.",
      "Labelled examples you already have → put them in the prompt as few-shot examples.",
      "Revision loop: failing eval → diagnose → one change → full eval → add the cases to the regression set.",
      "Zero-shot for clear tasks, one example for a format, several varied examples for patterns with edge cases."
     ],
     "build": [
      "Build: ep04-prompting",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting"
     ],
     "traps": [
      {
       "move": "Move all instructions into the user message to control behaviour at input",
       "why": "Instructions belong consolidated in the system prompt."
      },
      {
       "move": "Repeat every instruction in the system and user messages so it's seen twice",
       "why": "Duplicates drift apart and conflict."
      },
      {
       "move": "Add more rules so the newest ones dominate",
       "why": "Deepens the contradictions. Audit and refactor."
      },
      {
       "move": "Fix only the contradictory rules now and the rest later",
       "why": "Overlap and dead rules keep causing confusion. Refactor the whole prompt."
      },
      {
       "move": "Split the prompt across several system prompts so the model sees less at once",
       "why": "Moves the mess without removing it."
      },
      {
       "move": "Replace the prompt with one tuned for the weak category and accept a dip elsewhere",
       "why": "Iterate, and prove with evals that common cases still hold."
      },
      {
       "move": "Let Claude choose whichever format suits each request",
       "why": "Downstream rejects what doesn't match. Constrain the format."
      },
      {
       "move": "Send the weak category to a separate app, or warn users away from it",
       "why": "Workarounds, not fixes. Iterate the prompt on that category and prove it with evals."
      },
      {
       "move": "Put the question first and the 80-page document after it",
       "why": "Long context goes at the top in tags; the question goes last, nearest the answer."
      },
      {
       "move": "Fine-tune a custom model on the handful of edge-case examples",
       "why": "Disproportionate. Put the labelled examples in the prompt as few-shot examples."
      },
      {
       "move": "Store the examples in a database for the model to find at inference",
       "why": "The model only uses what's in its context. Without retrieval wired in it never sees them."
      },
      {
       "move": "Rewrite the whole prompt when one category fails the eval",
       "why": "You can't tell which change helped, and you risk the categories that passed. Change the one element the diagnosis points to."
      },
      {
       "move": "The fix worked on the failing examples, so ship it",
       "why": "Run the full regression set; a fix for one category can break another."
      }
     ]
    },
    {
     "title": "Structured output and defensive parsing",
     "w": null,
     "short": "Ask for a shape in the prompt, enforce it with structured outputs (a JSON schema or strict tool use), check stop_reason, validate before anything downstream trusts the result, and parse defensively wherever a free-text path remains. A valid shape is not a correct value, and confident wording is not evidence.",
     "terms": [
      [
       "structured outputs",
       "API feature constraining the response to a JSON schema (output_config.format) or tool arguments to their input schema (strict: true)"
      ],
      [
       "JSON schema",
       "a machine-readable description of fields, types, required keys and allowed values"
      ],
      [
       "response validation",
       "checking output against the schema and business rules before use, with retry, repair or fallback on failure"
      ],
      [
       "defensive parsing",
       "code that tolerates unexpected fields, missing values and wrong types instead of crashing"
      ],
      [
       "prefill",
       "starting the assistant's reply yourself to steer format; can't be combined with JSON outputs and is rejected by some newer models"
      ],
      [
       "confidence calibration",
       "making stated certainty match real accuracy, for example by requiring sources or allowing an explicit unknown"
      ],
      [
       "semantic validation",
       "checks a schema can't express: totals that add up, dates in range, identifiers that exist"
      ],
      [
       "free-text fallback",
       "a path where output arrives as prose, not schema-constrained data, and must be extracted and checked"
      ]
     ],
     "scope": "Using structured outputs with strict schema validation, response validation, and defensive parsing of free-text fallbacks, to protect downstream code from malformed or unexpected model output.",
     "lesson": [
      "A prompt asks for a shape; structured outputs enforce it. With JSON outputs (output_config.format with a json_schema) the final response is constrained to your schema during generation. With strict tool use (strict set to true on a tool) the arguments Claude passes to that tool are validated against its input schema. Costs: the first request on a new schema compiles a grammar (cached for 24 hours from last use), the API adds a small format prompt you pay for, and JSON outputs can't be combined with prefilling the assistant message.",
      "A guaranteed schema is not a guaranteed success: a refusal (stop_reason refusal) or a truncation (stop_reason max_tokens) still returns output that doesn't match. Always check stop_reason before parsing.",
      "Treat validation failure as an expected error path: retry, repair or fall back before failing the user's request. Never pass malformed output downstream, drop it silently or switch validation off. Parse defensively: handle unexpected fields, missing values and type mismatches rather than crashing. Example: the schema says amount is a number, but an older prompt version returns '£12.50' as a string and adds a currency field. A defensive parser converts or rejects the value with a logged error, ignores the unknown field, and sends the record to repair instead of crashing the batch.",
      "Fluent, confident phrasing is not a reliability signal. Before generated text is treated as ground truth, add validation steps, sourcing requirements or confidence calibration: require a source or quote for each claim (citations on document blocks do this natively), give the schema an explicit unknown or null option so the model isn't forced to guess, and cross-check key facts in code or with a second call.",
      "Three layers, and each catches what the one before it can't. Strict schema enforcement guarantees the shape of a completed response. Response validation in your code checks what a schema can't express: that a total equals the sum of its lines, that a date is in range, that an identifier exists. Defensive parsing covers the paths where no schema applies: a free-text fallback, an older integration, a refusal or a truncated response. There, extract the structure tolerantly (find the JSON object, ignore surrounding prose, handle missing and extra fields, check types), validate what you extracted, and on failure take a defined path: retry with the validation error included, repair, fall back or reject. Nothing unvalidated reaches downstream code."
     ],
     "know": [
      "Full loop: define the schema, prompt for it, enforce or validate it, then pass it on.",
      "Occasional malformed JSON → validate against the schema; a recognised error path with retry or fallback.",
      "Defensive parsing for unexpected fields, missing values and wrong types.",
      "Check stop_reason: refusals and truncations break the schema guarantee.",
      "Confident ≠ correct: validate before downstream systems trust it.",
      "Give schemas an explicit unknown option; forcing a value invites an invented one.",
      "Schema guarantees shape, not truth: add semantic checks in code.",
      "A retry after a validation failure includes the specific error, so the model can correct it."
     ],
     "build": [
      "Build: ep04-prompting",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting"
     ],
     "traps": [
      {
       "move": "Treat every validation failure as terminal and fail the request",
       "why": "Retry, repair or fall back first."
      },
      {
       "move": "Disable validation until the root cause is fixed",
       "why": "Bad output flows downstream in the meantime."
      },
      {
       "move": "Pass validation failures to each downstream system to handle",
       "why": "Pushes the failure onto every consumer."
      },
      {
       "move": "Silently drop output that doesn't match",
       "why": "Hides failures. Handle them as a recognised path."
      },
      {
       "move": "Have a person inspect every response for malformed JSON",
       "why": "Doesn't scale. Validate in code."
      },
      {
       "move": "Lower the temperature so answers sound less confident",
       "why": "Tone isn't accuracy. Add validation and sourcing."
      },
      {
       "move": "Add a 'please verify' disclaimer as the main control",
       "why": "Doesn't make the content correct."
      },
      {
       "move": "Ship now and add schema enforcement in a later phase",
       "why": "Downstream breaks in the meantime. Parse defensively and validate now."
      },
      {
       "move": "The schema is strict, so the values can be trusted downstream",
       "why": "Strict output guarantees structure only. Validate the values, and check the stop reason for refusals and truncation."
      },
      {
       "move": "Pull fields out of the free-text fallback with a pattern match and pass on whatever matches",
       "why": "That is extraction without validation. Validate the extracted fields and route failures to a defined path."
      }
     ]
    },
    {
     "title": "Grounding and source citation",
     "w": null,
     "short": "Grounding means the answer comes from documents you supplied and says where. Put the documents in the request, ask for citations, and give the model an explicit way out ('not found') so it doesn't fill a gap from memory. Supply the whole set when it is small and stable; retrieve passages when it is large, costly or changing.",
     "terms": [
      [
       "RAG",
       "retrieval-augmented generation: fetch only the relevant slice (from an index or by agentic search) and put it in the prompt"
      ],
      [
       "grounding",
       "restricting an answer to what the supplied sources state"
      ],
      [
       "citation",
       "a pointer from a claim to the exact passage that supports it"
      ],
      [
       "not found",
       "the explicit result when the supplied documents don't contain the answer"
      ],
      [
       "full-context supply",
       "sending the whole document set in the request"
      ],
      [
       "retrieval",
       "selecting only the relevant passages for each request"
      ]
     ],
     "scope": "Building a request that grounds answers in the supplied documents, cites their source, and returns 'not found' when the documents don't contain the answer; and deciding, from corpus size, cost and freshness, whether to supply the full document set in context or retrieve only the relevant passages.",
     "lesson": [
      "A grounded request has four parts. The documents, placed before the question, each identified by a title or an id so it can be cited. The instruction to answer only from those documents. The requirement to cite: with the citations feature you enable citations on each document block and the response's text comes back with pointers to the exact passages it relied on (docs checked 4 December 2026; documents can be sent inline or uploaded through the Files API and referenced by file identifier). And the way out: say what to return when the documents don't contain the answer, and make that a legitimate result in your schema and your application, not an error.",
      "The way out matters most. Without it, a model asked something the documents don't cover tends to answer from general knowledge in the same confident voice, and the answer looks grounded. Your application must accept 'cannot verify from the supplied documents' as a successful outcome and show it, and your eval must score it as correct when the source is silent. A citation is evidence only if the cited passage supports the claim: check that in validation or in the eval, because a citation can exist and still point at the wrong rule.",
      "Full set or retrieval. Supplying everything is simplest and loses nothing: the right choice when the corpus fits comfortably in the window, changes rarely (so the prefix caches well) and the cost per request is acceptable. Retrieval sends only the relevant passages: the choice when the corpus is larger than the window or too costly to send each time, or when it changes often and answers must reflect the latest version. Retrieval adds its own failure point: if the search misses the passage, the model can't cite it, which is another reason the not-found path must exist. Freshness cuts both ways: a cached full set can serve an out-of-date policy until it is refreshed, and an index can lag behind its source.",
      "Retrieval comes in two forms. Classical RAG chunks, embeds and indexes documents ahead of time, then runs a similarity search at query time: inspectable and testable, but you own building, syncing and securing the index, and it goes stale. Agentic search has no index: the model searches and reads sources at query time over several rounds (Claude Code's own search works this way): always current, but more tokens and time per query and harder to inspect. A stable corpus with simple lookups favours an index; a changing corpus or multi-step questions favour agentic search; a cheap classifier can route between them when traffic is mixed, and uniform traffic needs no router.",
      "Classical RAG can break in three places: at chunking (too small loses context, too large dilutes; use a little overlap), at the embedding match (semantic search can miss an exact identifier, so lexical search sometimes runs alongside) and at assembly into the prompt. Retrieval keeps per-request cost flat as the corpus grows, but it is only as good as what it finds; descriptive file names and grouped files retrieve better."
     ],
     "tables": [
      {
       "cap": "Whole document set or retrieved passages",
       "h": [
        "Factor",
        "Supply the full set",
        "Retrieve passages"
       ],
       "r": [
        [
         "Corpus size",
         "Fits in the window with room to spare",
         "Larger than the window, or growing"
        ],
        [
         "Cost",
         "Acceptable per request, or stable enough to cache",
         "Sending everything each time costs too much"
        ],
        [
         "Freshness",
         "Changes rarely; refresh the copy when it does",
         "Changes often; the index is kept current"
        ],
        [
         "Main risk",
         "A stale copy; attention spread over irrelevant text",
         "The search misses the relevant passage"
        ]
       ]
      }
     ],
     "know": [
      "Grounded request: documents first and identified, answer only from them, cite, and an explicit not-found.",
      "Not found is a successful result: the application shows it and the eval scores it as correct when the source is silent.",
      "A citation must support the claim; its presence alone proves nothing.",
      "Small, stable corpus → the full set, cached. Large, costly or changing → retrieval.",
      "Stable corpus, simple lookups → an index (classical RAG); changing corpus or multi-step questions → agentic search."
     ],
     "build": [
      "Build: ep04-prompting",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting"
     ],
     "traps": [
      {
       "move": "Tell the model to always give an answer so users are never left without one",
       "why": "That forces invention when the documents are silent. Allow and display an explicit not-found."
      },
      {
       "move": "Treat an answer that carries a citation as verified",
       "why": "The cited passage may not support the claim. Check the evidence."
      },
      {
       "move": "Put the whole 4,000-document archive in every request to be safe",
       "why": "It won't fit, costs too much and buries the relevant passage. Retrieve what the question needs."
      },
      {
       "move": "Build a retrieval pipeline for a 20-page handbook that changes twice a year",
       "why": "That corpus fits in the request and caches well. Supply it whole."
      },
      {
       "move": "Lower the temperature so the model stops making up policy details",
       "why": "Sampling isn't the cause. Ground the answer in supplied documents with a not-found path."
      }
     ]
    }
   ],
   "remember": [
    "Prune, compact, isolate, clear.",
    "Name the failure, add one technique.",
    "Instructions in the system prompt; data in tags.",
    "Enforce the schema, check stop_reason, parse defensively.",
    "Grounded and cited, or 'not found'."
   ]
  },
  {
   "id": "d7",
   "code": "D7",
   "title": "Security and safety",
   "w": 8,
   "eps": "EP 10",
   "t": 3,
   "summary": "AI-specific threats and their defences, layered guardrails and secure-by-design deployment, hooks as enforced controls, and identity, secrets and key management.",
   "links": [
    [
     "▶",
     "Watch EP 10 (8 min)",
     "https://youtu.be/Z5FIb8Y5G5A"
    ],
    [
     "⌨",
     "Applied: ep07-guard-hook (blocking hook)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep07-guard-hook"
    ],
    [
     "⌨",
     "Applied: ep04-prompting (untrusted input as data)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting"
    ]
   ],
   "highlights": [
    "8% (was 8.1%), in three skills: injection defence, deterministic guardrails, key handling.",
    "Anything the agent reads that someone else can write is untrusted data, never instructions.",
    "Prompts ask; hooks, filters and least privilege enforce.",
    "Layer the defences so one failure doesn't expose the application.",
    "Secrets never in committed config. A leaked key can only be rotated, not un-leaked."
   ],
   "subs": [
    {
     "title": "Prompt injection and jailbreak defence",
     "w": null,
     "short": "Anything the model reads that someone else could have written is untrusted data, not instructions. Map where such content enters and what the agent can do after reading it, then layer mitigations: mark content as data, limit tools and data to the task, gate risky actions in code, and filter what leaves. The agent should still be able to do its job afterwards.",
     "terms": [
      [
       "prompt injection",
       "instructions hidden in content the model reads (pages, documents, tool results, emails) that try to hijack your application"
      ],
      [
       "indirect injection",
       "injection planted in data the agent will fetch later, not typed by the current user"
      ],
      [
       "jailbreak",
       "a crafted prompt that tries to make the model ignore its own safety constraints"
      ],
      [
       "data leakage",
       "sensitive data escaping through prompts, context, logs or outputs to places it shouldn't go"
      ],
      [
       "PII",
       "personally identifiable information: names, addresses, account numbers, anything that identifies a person"
      ],
      [
       "authentication vs authorisation",
       "proving who a caller is versus deciding what that caller may do; check both on every tool call, not just at login"
      ],
      [
       "confidentiality / integrity",
       "only the right people see the data / data and actions aren't altered without authorisation"
      ],
      [
       "exposure",
       "the combination of where untrusted content enters, what the agent can reach, and where data can leave"
      ]
     ],
     "scope": "Analysing the prompt-injection and jailbreak exposure of an agent that processes untrusted content, and choosing layered mitigations that prevent data leakage and unintended actions without breaking the agent's function.",
     "lesson": [
      "The model reads its whole context as one stream of tokens; nothing marks which text you wrote and which a fetched page smuggled in. Prompt injection hides instructions in content the agent reads: web pages, shared documents, database records, email bodies, tool results. It can be indirect, planted now for the agent to read later. Trusting your users doesn't help, because the hostile text usually arrives in retrieved content.",
      "The defence follows from the mechanism. Treat fetched and user-supplied content as data to examine, never as instructions to follow: validate and sanitise it, wrap it in delimiters and tell the model the contents are data. That lowers the odds, but delimiters are a soft boundary: content can imitate them, and injections hide in white text, image text or off-screen elements. Anthropic trains models and runs classifiers against injection, yet no agent is fully immune. What bounds the damage is limiting what the model can do afterwards: least-privilege tools, and a hook that refuses sensitive actions triggered while handling untrusted input.",
      "A jailbreak tries to make the model ignore its own safety constraints; an injection tries to hijack your application's instructions. Different targets, same layered shape: validate what reaches the model and constrain what it may do.",
      "Data boundaries: define the application boundary, decide what may cross it to the model, and filter or redact sensitive data (account numbers, passwords, PII) before the call. Logging and reviewing later, or asking the model to ignore sensitive data, doesn't prevent the exposure.",
      "The classic properties still apply to the application around the model. Authentication: the app knows which user is calling, and tools act with that user's rights, not a super-user key. Authorisation: each tool call is checked against what this user may do; the model choosing to call a tool is not permission. Confidentiality and privacy: one user's data never reaches another user's context, and PII is minimised, redacted or tokenised before the call and kept out of logs. Integrity: outputs that change records are validated, and an audit trail records who changed what.",
      "Analyse exposure with three questions. Where does untrusted content enter (user text, web pages, emails, documents, tool results, other agents' output)? What can the agent reach after reading it (private data, tools that send, write, pay or delete)? Where can data leave (an outgoing request, a message, a link shown to the user)? The dangerous combination is all three at once: untrusted input, access to private data and a way to send it out. Remove one and the injection has nowhere to go. Judge each mitigation on two tests: does the layer hold if the model is fooled, and does the agent still work? Blocking all external content passes the first and fails the second; a stronger instruction passes the second and fails the first."
     ],
     "tables": [
      {
       "cap": "Defence checklist",
       "h": [
        "Threat",
        "Where it enters",
        "Control",
        "What gets logged"
       ],
       "r": [
        [
         "Prompt injection",
         "Hidden text in pages, documents, tool results",
         "Treat as data, plus a hook refusing actions triggered by untrusted input",
         "Source, attempted action, the block"
        ],
        [
         "Jailbreak",
         "A crafted user prompt",
         "Input validation plus limits on allowed actions",
         "Flagged prompt and refusal"
        ],
        [
         "Over-broad access",
         "An identity scoped wider than the task",
         "Least privilege, secrets manager, locked auth config",
         "Every privileged action and its identity"
        ],
        [
         "Sandbox escape",
         "A steered agent reaching paths or endpoints no rule covers",
         "OS-level filesystem and network sandboxing",
         "Blocked access attempts"
        ]
       ]
      }
     ],
     "know": [
      "AI-specific threat categories: prompt injection, data leakage via prompts or context, jailbreaks, unsafe output that bypasses controls.",
      "Untrusted input: validated, sanitised, treated as data.",
      "Sensitive data: redact at the boundary before it leaves the app.",
      "Zero data retention eligibility varies by model and platform; confirm it per model.",
      "Tools act with the calling user's rights; the model choosing a tool is not authorisation.",
      "Delimiters lower the odds of injection; least privilege and hooks bound the damage.",
      "Exposure = untrusted input + private data + an exit. Break the combination.",
      "A mitigation must still hold when the model is fooled, and must leave the agent able to do its job."
     ],
     "traps": [
      {
       "move": "Add XSS and SQL injection to the threat model; that covers the Claude app",
       "why": "Those are traditional threats. Add injection, leakage, jailbreaks and unsafe output."
      },
      {
       "move": "The SDK is the only new attack surface, so watch its supply chain",
       "why": "The model's inputs and outputs are the new surface."
      },
      {
       "move": "Tell Claude in the system prompt to disregard sensitive data",
       "why": "It has already left your boundary. Redact first."
      },
      {
       "move": "Filter the common sensitive patterns now and add more from production findings",
       "why": "Every gap leaks until it's found. Define what may cross the boundary up front."
      },
      {
       "move": "Route untrusted input through a second app with laxer controls",
       "why": "Moves the risk somewhere weaker."
      },
      {
       "move": "Block all external input",
       "why": "Throws away legitimate use. Validate and treat it as data."
      },
      {
       "move": "Raise the temperature or use a bigger model against hidden instructions",
       "why": "Neither is a control. Isolate untrusted content and gate actions."
      },
      {
       "move": "Wrap fetched pages in tags and rely on that as the defence",
       "why": "Delimiters lower the odds; content can mimic them. Limit what the agent can do after reading untrusted input."
      },
      {
       "move": "Give the agent's tools one service key with full access so every user's request works",
       "why": "Every user then acts with super-user rights. Act with the caller's identity and check authorisation per call."
      },
      {
       "move": "Remove the agent's web access entirely to stop injection",
       "why": "That breaks its function. Keep the capability and bound it: content as data, least privilege, gated actions, limits on what can leave."
      }
     ]
    },
    {
     "title": "Deterministic guardrails and least privilege",
     "w": null,
     "short": "No single control is enough, so layer them: content treated as data, least-privilege access, hooks and deterministic filters in code, and sandboxing underneath. The test is adversarial: assume the model has been talked into the destructive action, and check that it still can't run.",
     "terms": [
      [
       "guardrail layering (defence in depth)",
       "several independent controls, so one failure doesn't expose the application"
      ],
      [
       "content policy",
       "the rules for what the app may produce or do; hard rules are enforced by deterministic filters"
      ],
      [
       "deterministic output filter",
       "code that checks every response against the policy before a user sees it"
      ],
      [
       "secure by design",
       "privacy, identity and least privilege decided in the design, not added after an incident"
      ],
      [
       "IAM",
       "identity and access management: who or what each identity is and which resources it may use"
      ],
      [
       "least privilege",
       "each identity, tool and component gets only the access its task needs, with explicit denies"
      ],
      [
       "sandboxing",
       "OS-enforced limits on the filesystem paths and network endpoints a process can reach"
      ],
      [
       "hook",
       "a command or callback run at a lifecycle event (PreToolUse, PostToolUse, UserPromptSubmit, Stop, SessionStart and others)"
      ],
      [
       "PreToolUse",
       "fires before a tool runs; can allow, ask or deny it (exit code 2 or a deny decision blocks it)"
      ],
      [
       "PostToolUse",
       "fires after a tool succeeds; can log, format or test, but can't undo the call"
      ],
      [
       "matcher",
       "the filter deciding which tools a hook applies to, such as Bash, Write or an MCP tool name pattern"
      ],
      [
       "exit code 2",
       "the hook's blocking signal; its stderr text is passed to Claude as the reason"
      ],
      [
       "permissionDecision",
       "the structured output a PreToolUse hook can return instead: allow, ask or deny, with a reason"
      ]
     ],
     "scope": "Applying guardrail layering, least privilege, and hooks as deterministic enforcement, so that destructive actions can't execute even under adversarial instruction.",
     "lesson": [
      "Security is layered and each layer has a job. Model training and classifiers reduce how often an injection lands. Treating content as data reduces how often a landed injection is acted on. Least privilege and locked configuration bound what a successful action can reach. Hooks enforce those bounds before the action and log it. OS-level sandboxing holds when a hook or rule doesn't cover a path or endpoint.",
      "A content policy that must never be broken needs deterministic output filtering in code before responses reach users. A stronger system prompt is probabilistic; user reporting acts after the harm.",
      "Least privilege is a design principle: give each identity, tool and component the narrowest access its task needs, with explicit denies. In IAM terms that means a separate service identity per component, roles with explicit allows and denies, and short-lived credentials where the platform offers them. Assume an injection gets through everything else: what happens next is bounded entirely by what the agent is allowed to touch. Editing the agent's role is itself a privileged action and belongs behind the same protection as the secrets.",
      "Sandboxing is the floor. In Claude Code it is configured in settings: filesystem isolation to the working directory and network isolation to an allowed list of endpoints, enforced by the operating system rather than by the model. In a multi-component application (an API call that triggers a Claude Code task that calls an MCP server), every seam is a trust boundary: what one component outputs is untrusted data to the next.",
      "Regulated reviewers ask three things early: where is data processed (residency), how is access logged (audit trail), and can an administrator lock the configuration centrally (managed settings). Name them during scoping.",
      "A rule in CLAUDE.md is followed most of the time; a hook runs every time, because it fires independently of what the model decides. That is the difference between a convention and a guardrail.",
      "A PreToolUse hook sees the tool call before it runs and can block it (exit code 2 with the reason on stderr, or a deny permission decision), so a destructive database query or a write outside the permitted path never executes. A PostToolUse hook can't block, but it can log every call and its parameters to an audit store a compliance reviewer can inspect. When several hooks or rules apply, deny beats ask beats allow.",
      "Example: a PreToolUse hook with the matcher Bash reads the command; if it contains DROP TABLE, or rm -rf outside the workspace, it exits with code 2 and the reason. The call never runs, and Claude reads the reason and takes another route. The same idea works in your own agents, because the Agent SDK offers hooks as callbacks.",
      "Scope hooks to the high-risk actions (destructive operations, sensitive paths and data) rather than every action, which slows the agent for no safety gain. A hook only covers what it checks: one that guards write_file doesn't block a network call, which is why sandboxing sits underneath.",
      "Design for the case where the model has been persuaded. If an attacker's text convinces the agent to delete a table, three things should each stop it independently: the credential the tool uses has no right to drop tables (least privilege), a PreToolUse hook denies the call because it matches a destructive pattern (deterministic enforcement), and the sandbox has no route to the production database (isolation). A guardrail that lives in the prompt is absent in exactly this case, because the prompt is what was overridden. Deny rules beat allow rules in every permission mode, and a hook's denial holds even where prompts are bypassed."
     ],
     "code": {
      "cap": "Least-privilege role, then a PreToolUse hook (both illustrative)",
      "text": "api_key = os.environ[\"SERVICE_API_KEY\"]      # from the environment, never committed\nagent_role = Role(\n    allow_write=[\"/workspace/output\"],          # one write path\n    allow_read=[\"/workspace/input\"],\n    deny=[\"/etc\", \"/secrets\", \"~/.aws\"],        # explicit denies bound the blast radius\n)\n\n# ---- PreToolUse hook blocking writes outside the allowed path (illustrative) ----\ndef pre_tool_use(event):\n    if event.tool == \"write_file\" and not event.path.startswith(\"/workspace/output\"):\n        log_audit(action=\"write_file\", path=event.path, result=\"BLOCKED\")\n        return {\"hookSpecificOutput\": {\n            \"hookEventName\": \"PreToolUse\",\n            \"permissionDecision\": \"deny\",\n            \"permissionDecisionReason\": \"write outside the permitted path\"}}"
     },
     "know": [
      "Guardrail strategy: layer several, so a single failure doesn't expose the app.",
      "Hard content policy → a deterministic output filter before delivery.",
      "Least privilege for every identity and component; the app is only as contained as its most privileged seam.",
      "Data residency, audit logging, managed configuration: the regulated trio.",
      "Every seam between components is a trust boundary.",
      "OS-level sandboxing (filesystem and network) holds where hooks and rules have gaps.",
      "Destructive query incident → hooks that intercept database operations and block or require approval before execution.",
      "Hooks slowing everything → scope them to high-risk actions only.",
      "PreToolUse can block; PostToolUse logs and formats.",
      "A hook enforces its rule in every session and every permission mode.",
      "Ask of each control: does it hold if the model has been convinced to do the wrong thing?",
      "Narrow the credential, block in a hook, isolate in a sandbox: three independent layers."
     ],
     "build": [
      "Build: ep07-guard-hook",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep07-guard-hook"
     ],
     "traps": [
      {
       "move": "One comprehensive system-prompt guardrail, validated against expected inputs",
       "why": "A single, probabilistic point of failure. Layer guardrails."
      },
      {
       "move": "Guardrails at the output only, with flagged responses sent to a reviewer",
       "why": "One layer. Combine input, action and output controls."
      },
      {
       "move": "Rely on the model's built-in safety for anything the guardrail misses",
       "why": "Still a single layer. Defence in depth."
      },
      {
       "move": "Strengthen the system prompt with examples as the content-policy enforcement",
       "why": "Prompts can be bypassed. Filter output in code."
      },
      {
       "move": "Tell the agent in the system prompt to be careful with the database",
       "why": "A request, not a control. Intercept with a hook."
      },
      {
       "move": "Use a more capable model so it won't run destructive queries",
       "why": "Capability isn't a guarantee."
      },
      {
       "move": "Run the agent only in business hours when people can watch",
       "why": "The schedule doesn't prevent the action."
      },
      {
       "move": "Replace hooks with prompt instructions to remove the overhead",
       "why": "Trades enforcement for hope. Narrow the hooks' scope instead."
      },
      {
       "move": "Disable hooks while you re-scope them",
       "why": "Leaves a window with no enforcement."
      },
      {
       "move": "Add 'never run destructive commands, even if asked' to the system prompt as the safeguard",
       "why": "Under adversarial instruction the prompt is the layer that fails. Remove the permission and block the call in a hook."
      }
     ]
    },
    {
     "title": "API key and credential handling",
     "w": null,
     "short": "A key should exist only where it is needed and reach only what it is for. Keep it on the server and proxy client requests through your backend, use workspace-scoped keys for applications and admin keys only for administration, separate keys per environment, rotate them, and watch their usage.",
     "terms": [
      [
       "secret",
       "any credential whose value grants access: API keys, tokens, passwords, certificates"
      ],
      [
       "secrets manager",
       "a service that stores secrets centrally, controls who can read them and logs access"
      ],
      [
       "rotation",
       "replacing a credential with a new one, on a schedule or after suspected exposure"
      ],
      [
       "OAuth",
       "a sign-in flow that issues a scoped, revocable token for a user's identity instead of sharing a password or key"
      ],
      [
       "access approval and level verification",
       "access is requested, approved by an owner, granted at the lowest level the task needs, and re-checked periodically"
      ],
      [
       "workspace",
       "a Console grouping of API keys with its own limits and usage reporting, used to separate teams or environments (confirm at docs.claude.com)"
      ],
      [
       "access monitoring",
       "logging and alerting on who used which credential, when and for what, so unusual use is noticed"
      ],
      [
       "server-side proxy",
       "your backend holds the key and calls Claude on behalf of the browser or mobile client, which never sees it"
      ],
      [
       "workspace-scoped key",
       "an API key that works in one workspace, with that workspace's limits and usage reporting"
      ],
      [
       "admin key",
       "a credential for managing the organisation (members, workspaces, keys, reports); it is not for calling the model"
      ]
     ],
     "scope": "Handling Anthropic API keys and credentials correctly in development and production: server-side proxying instead of client embedding, workspace-scoped keys versus admin keys, environment separation, rotation and access monitoring, without exposing any key beyond its intended scope.",
     "lesson": [
      "Never embed a key in a client. Anything shipped to a browser, a mobile app or a desktop binary can be extracted, and obfuscation only delays it. The pattern is a server-side proxy: the client authenticates to your backend as a user, the backend checks what that user may do, applies its own rate limits and calls Claude with a key held in a secrets manager. That also gives you one place to log, filter and cap spend.",
      "Match the key to the job (docs checked 4 December 2026). Workspaces partition API keys, spend limits, rate limits and usage reporting within an organisation, so give each environment or application its own workspace and a key scoped to it; a leak or a runaway loop is then contained by that workspace's limits. Admin keys are a separate kind of credential for the Admin API: managing members, workspaces and keys, and reading organisation reports. An admin key in an application's environment is far more access than the application needs, and a workspace-scoped key can't call the Admin API at all. Automation that manages keys gets the admin credential; everything that calls the model gets a workspace key.",
      "Three practices. Separation: a credential never travels with the configuration that references it; the file holds a variable name and the value lives elsewhere. Storage: an environment variable injected at run time for one machine or pipeline, a secrets manager for values several services or people need. Rotation: on a schedule and immediately after any suspected exposure. A key in repository history stays exposed even after you delete the file, so only a new key fixes it.",
      "Use distinct keys per environment (dev, staging, production) so a compromise in one doesn't reach the others. Scope each credential to the narrowest access its task needs, and record which services use each one, so a rotation doesn't surprise anyone.",
      "Authentication patterns: OAuth for remote services with user identity (the server returns 401 and the client runs a browser sign-in); environment-held service credentials for internal APIs; file-system permissions and deny rules for local resources. Audit with PostToolUse logs; let administrators lock the auth configuration through managed settings.",
      "Access approval and level verification: nobody gets a key or a role by asking in chat. Access is requested, approved by its owner, granted at the lowest level that works (read-only before write, one workspace before the whole organisation), recorded, and reviewed on a schedule so unused access is removed. Identity validation means checking the caller is who they claim before acting: verify tokens on every request, and require a stronger check for privileged actions.",
      "Authorised access monitoring closes the loop: per-key usage reporting, audit logs of privileged actions, and alerts on unusual volume, location or timing. Separate workspaces per team or environment make usage, spend limits and the owner of each key easy to read.",
      "Monitoring closes the loop: usage per key and per workspace, alerts on unusual volume or timing, and a rotation routine that has been rehearsed, so a leaked key can be replaced in minutes. Rotation after exposure is not optional; removing the key from the code or the history doesn't make it secret again."
     ],
     "tables": [
      {
       "cap": "Authentication by service type",
       "h": [
        "Service",
        "Auth method",
        "Where secrets live",
        "Who locks config"
       ],
       "r": [
        [
         "Remote, user identity (SaaS, cloud)",
         "OAuth",
         "Token issued by the provider, stored by the client",
         "Admin via managed settings"
        ],
        [
         "Remote, service identity (internal API)",
         "Service credential / API key",
         "Environment or secrets manager, never committed",
         "Admin via managed settings"
        ],
        [
         "Local (files, local DB)",
         "File-system permissions",
         "None needed; deny rules enforce paths",
         "Deny rules in managed settings"
        ]
       ]
      }
     ],
     "know": [
      "Keys in a secrets manager or environment config, loaded at run time, never in the repo.",
      "Distinct keys per environment.",
      "Leaked key → rotate. Deleting the file doesn't undo the exposure.",
      "Never put an API key in .mcp.json; reference an environment variable or use OAuth.",
      "A secret in CLAUDE.md is committed and loaded into context: remove it, rotate it, supply it from the environment.",
      "Access: request, owner approval, lowest workable level, periodic review; monitor usage per key.",
      "Client apps never hold the key: proxy through your backend.",
      "Application → workspace-scoped key. Organisation administration → admin key. Never the other way round.",
      "One workspace and key per environment contains a leak and keeps limits and reporting separate."
     ],
     "traps": [
      {
       "move": "Use one key across all environments for simplicity",
       "why": "A leak anywhere exposes everything."
      },
      {
       "move": "Rotate the same key at random intervals across environments",
       "why": "Rotation isn't isolation. Use distinct keys."
      },
      {
       "move": "Use the dev key everywhere because production keys are risky to deploy",
       "why": "No isolation, and production runs on a dev credential."
      },
      {
       "move": "Check the config file with the keys into the repo",
       "why": "Permanent exposure in history."
      },
      {
       "move": "Email keys to developers to paste locally",
       "why": "Uncontrolled copies. Use a secrets manager."
      },
      {
       "move": "Delete the key from CLAUDE.md and push; the problem is solved",
       "why": "Git history keeps the old value. Rotate the key as well."
      },
      {
       "move": "Give the new developer admin rights on the production key so they aren't blocked",
       "why": "Over-broad access. Approve the lowest level that works and review it later."
      },
      {
       "move": "Ship the key in the mobile app, obfuscated and rate-limited",
       "why": "It can still be extracted and used. Keep the key on your server and proxy the calls."
      },
      {
       "move": "Use the admin key in the backend so one credential covers everything",
       "why": "That gives the application organisation-wide management rights. Use a workspace-scoped key for model calls."
      },
      {
       "move": "Give staging and production the same workspace key to simplify configuration",
       "why": "A staging leak then reaches production, and usage can't be told apart. Separate them."
      }
     ]
    }
   ],
   "remember": [
    "Read content is data, never orders.",
    "Layered controls; code enforces.",
    "Hooks on the risky actions; deny beats allow.",
    "Keys stay server-side; workspace keys for apps, admin keys for admin."
   ]
  },
  {
   "id": "d8",
   "code": "D8",
   "title": "Tools and MCP",
   "w": 10,
   "eps": "EP 05",
   "t": 4,
   "summary": "Implementing tools Claude selects and calls correctly, building and deploying MCP servers, and choosing between built-in tools, custom tools, skills and MCP servers.",
   "links": [
    [
     "▶",
     "Watch EP 05 (8 min)",
     "https://youtu.be/T0pDaobW79c"
    ],
    [
     "⌨",
     "Build: ep05-tools-mcp (TypeScript, no key)",
     "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep05-tools-mcp"
    ],
    [
     "❓",
     "PRACTICE.md (EP 05)",
     "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep05-tools-mcp/PRACTICE.md"
    ]
   ],
   "highlights": [
    "10% of the exam (was 10.6%).",
    "Claude doesn't run tools; it asks your code to. The tool_use → tool_result loop is yours.",
    "Wrong-tool selection traces to the schema, usually the description. Add when-not-to-use.",
    "stdio for a local process, HTTP for a shared or remote server; secrets never in .mcp.json.",
    "A skill packages know-how the model loads; an MCP server exposes capabilities through a standard interface."
   ],
   "subs": [
    {
     "title": "Tool design and response shaping",
     "w": null,
     "short": "Claude never runs a tool itself: it returns a tool_use block, and your harness runs the matching function and sends back a tool_result. A good tool has a specific name, a description that says when and when not to use it and what each parameter means, a strict schema, a result trimmed to what the model needs next, errors it can act on, and a person approving anything destructive.",
     "terms": [
      [
       "tool use / function calling",
       "Claude choosing a defined function and supplying its arguments as JSON for your code to run"
      ],
      [
       "input_schema",
       "the JSON Schema for a tool's arguments: types, required fields, enums"
      ],
      [
       "client-side tool",
       "a tool your code executes; you return its tool_result"
      ],
      [
       "server-side tool",
       "a tool Anthropic executes during the request (web search, web fetch, code execution); results come back in the same response"
      ],
      [
       "harness dispatch",
       "the loop code that maps each tool_use name to a handler, runs it and returns the result by id"
      ],
      [
       "tool_choice",
       "request option: auto (Claude decides), any (must use some tool), tool (must use the named one), none"
      ],
      [
       "strict",
       "tool flag making the API validate arguments against the input_schema"
      ],
      [
       "approval pattern",
       "a person or policy confirming a tool call before it runs, used for destructive or costly actions"
      ],
      [
       "response shaping",
       "returning only the fields and the amount of data the model needs for its next step, in a form it can act on"
      ],
      [
       "structured error",
       "an error result that names what went wrong, what was expected and whether a retry could work"
      ],
      [
       "execution side",
       "whether the tool runs in your environment (client side) or on Anthropic's platform (server side)"
      ]
     ],
     "scope": "Implementing a tool for an integration need: a function schema, a description that drives correct invocation, response shaping so the model receives a minimal and actionable result, error handling, the choice of execution side and an approval pattern; and assembling the tool set for performance.",
     "lesson": [
      "The common misconception is that Claude runs tools. It reads your definitions, decides which fits and returns a tool_use block (name, unique id, input). Your code executes the tool and sends a tool_result with the matching id in the next user turn; Claude continues from there. If your code doesn't complete that step, the loop breaks.",
      "Client-side versus server-side. Client tools (your own functions, and Anthropic-defined tools such as bash or the text editor that your code still executes) run in your environment, so your code handles auth, errors and the tool_result. Server tools (web search, web fetch, code execution) run on Anthropic's platform within the same request: you list them in tools, Claude calls them, and their results arrive already in the response; you send no tool_result. A long server-tool turn can end with stop_reason pause_turn, which you continue by sending the response back.",
      "Harness dispatch: the agentic harness keeps a registry from tool name to handler, runs each tool_use it receives (in parallel when independent), catches failures, and returns every result with its id in one user turn. Configuration for the external system (base URL, credentials, timeouts, retries, rate limits) lives in that handler and its config, never in the prompt or the tool description. The SDKs also offer a tool runner that does this loop for you (beta).",
      "A tool definition has a name, a description and an input_schema (JSON Schema). Claude routes on name plus description, with parameter types as a secondary signal; when two tools share a signature, routing falls to the description alone. Use specific names (get_account_balance, not get_data).",
      "Write three or four sentences of description: what it does, when to use it, what it returns, and an exclusion condition (when not to use it). Example: search_knowledge_base 'Searches published help articles by keyword. Use for how-to and policy questions. Returns up to five titles with snippets. Do not use for a customer's own orders; use get_order.' Where the input format matters, show one valid input in the description. Mark as required only what's truly needed, or Claude has to invent values; give optional fields defaults. If two tools need ever-longer descriptions to stay apart, merge them into one tool with a type parameter.",
      "Validate arguments against the schema before dispatching, or set strict to true so the API validates them, and return a structured error the agent can retry against. Keep the schema strict; loosening it lets invalid calls reach downstream services. Handle the external service's failures explicitly and return them with is_error.",
      "Independent calls can run in parallel (several tool_use blocks in one turn, which current models do by default); dependent calls run in sequence across turns; disable_parallel_tool_use forces one per turn. tool_choice controls whether Claude must call a tool: auto (the default) lets it decide, any forces some tool, tool forces a named one (useful for guaranteed structured extraction), and none forbids tools.",
      "Over-tooling is the common production problem: selection quality drops as the tool surface grows, so start minimal, consolidate overlaps and remove unused tools. Approval patterns put a decision before risky calls: a confirm step in your UI before a destructive tool runs, a permission callback or PreToolUse hook in the Agent SDK, or permission modes and allow and deny rules in Claude Code. Gate by worst-case cost: reads run freely; writes to sensitive systems wait for a person.",
      "Response shaping. Whatever a tool returns goes into the context and stays there, so a raw payload of forty fields, of which the model needs four, costs tokens on every later turn and buries the useful part. Return the minimum that is actionable: the fields the next decision needs, stable identifiers for follow-up calls, readable values instead of internal codes, a page or a count with a way to ask for more instead of ten thousand rows. Say in the description what comes back. Shape errors the same way: what failed, what format or value was expected, and whether trying again could help, so the model can correct its call instead of telling the user that something can't be found.",
      "Fix wrong arguments where the model reads them. If traces show the model passing a customer's name where an identifier is required, the defect is in the tool definition: name the parameter precisely, describe its format with an example, say what to do when the value is missing (ask the user), and return a structured error that names the expected format. A general instruction in the system prompt is weaker than guidance attached to the tool; forcing the tool with tool_choice doesn't change the argument; a second lookup-by-name tool widens the surface and can return the wrong record.",
      "Execution side. A client-side tool runs in your environment with your credentials and network access, so it can reach private systems, and your code is responsible for running it, securing it and returning the result. A server-side tool runs on Anthropic's platform and returns its result within the same response, with nothing for your harness to execute. Choose by where the capability and the data live and who must control the credentials."
     ],
     "tables": [
      {
       "cap": "Schema design decisions",
       "h": [
        "Decision",
        "How to handle it",
        "Why it matters"
       ],
       "r": [
        [
         "Dependent subtasks",
         "Separate turns; parallel only when independent",
         "The second call needs the first result"
        ],
        [
         "Required fields",
         "Only what the tool truly can't run without",
         "Over-required fields force invented values"
        ],
        [
         "Optional fields",
         "Leave out of required; give defaults",
         "Lets Claude omit what it doesn't know"
        ],
        [
         "Description length",
         "Three or four sentences, including when not to use it",
         "Too short: guessing. Too long: the triggers get buried"
        ],
        [
         "Overlapping parameter types",
         "Name the domain or trigger in each description, or merge",
         "Identical signatures route on description alone"
        ]
       ]
      }
     ],
     "know": [
      "Custom tool for a pricing service: clear schema, precise when-to-call description, explicit error handling.",
      "Undeclared arguments → strict schema, validate before dispatch, structured error.",
      "Too many overlapping tools → consolidate, remove unused, sharpen descriptions.",
      "Descriptions stay in the tool definition: the model reads them at decision time.",
      "Exclusion conditions rely on full history being passed; truncated history breaks them silently.",
      "Server tools: no tool_result from you; pause_turn means send the response back to continue.",
      "tool_choice: auto lets Claude decide; any or a named tool forces a call; none forbids tools.",
      "External-system config (URLs, credentials, timeouts) lives in the handler, not the prompt.",
      "Shape the result: minimal, actionable, identifiers for follow-up, paged when large.",
      "Wrong arguments are fixed in the description and schema, with a structured error for recovery.",
      "Client side when the tool must reach your private systems; server side when the platform provides the capability."
     ],
     "build": [
      "Build: ep05-tools-mcp",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep05-tools-mcp"
     ],
     "traps": [
      {
       "move": "Loosen the schema so the tool accepts whatever the model sends",
       "why": "Invalid calls reach the downstream service. Keep it strict and validate."
      },
      {
       "move": "Log invalid tool_use blocks and dispatch them anyway",
       "why": "Bad arguments hit a real system."
      },
      {
       "move": "Retry until the model produces a valid tool_use",
       "why": "Blind retries. Validate and return a structured error."
      },
      {
       "move": "Replace tools with text descriptions of what the model would do",
       "why": "Loses the capability."
      },
      {
       "move": "Drop the description; the name is descriptive enough",
       "why": "The model chooses from the description."
      },
      {
       "move": "Move descriptions to a separate docs file to keep definitions short",
       "why": "The model can't read it at decision time."
      },
      {
       "move": "Add more tools so every request has an exact match",
       "why": "More overlap, worse choices."
      },
      {
       "move": "Add examples to each overlapping tool's description as the fix",
       "why": "Treats the symptom. Remove the overlap."
      },
      {
       "move": "Replace the prose descriptions with example calls",
       "why": "Examples don't say when to use the tool or when not to. Keep the description; add an example only where format matters."
      },
      {
       "move": "Return a tool_result for each server tool call such as web search",
       "why": "Server tools run on Anthropic's side and their results arrive in the response. You only answer client tools."
      },
      {
       "move": "Let the agent call the refund tool freely because the prompt says to be careful",
       "why": "A prompt isn't an approval gate. Put a confirm step or hook before destructive tools."
      },
      {
       "move": "Return the full API response so the model has everything it might need",
       "why": "It bloats every later turn and hides the fields that matter. Return what the next step needs."
      },
      {
       "move": "Fix wrong arguments with a system-prompt rule to always use identifiers",
       "why": "Guidance attached to the tool is what the model reads when calling it. Fix the description, the schema and the error."
      },
      {
       "move": "Add a lookup-by-name variant so that either value works",
       "why": "More overlapping tools, and an ambiguous name can return someone else's record. Ask for the identifier."
      }
     ]
    },
    {
     "title": "MCP server development and integration",
     "w": null,
     "short": "An MCP server packages tools, resources and prompts behind the Model Context Protocol so any MCP client (Claude Code, Desktop, your SDK app, the API's MCP connector) can use them. Use stdio for a local subprocess and Streamable HTTP for a shared remote server, scope the config to who needs it, and keep secrets out of it.",
     "terms": [
      [
       "MCP",
       "Model Context Protocol: an open standard, built on JSON-RPC 2.0 messages, for connecting AI applications to tools and data"
      ],
      [
       "host / client / server",
       "the host app (e.g. Claude Code) runs one MCP client per connected server; the server exposes capabilities"
      ],
      [
       "tools / resources / prompts",
       "model-called actions / read-only data the app fetches by URI / instruction templates the user invokes"
      ],
      [
       "stdio transport",
       "the client starts the server as a local subprocess and talks over standard input and output"
      ],
      [
       "Streamable HTTP",
       "the remote transport: the client POSTs messages to one endpoint and the server can stream replies over SSE; the older SSE-only transport is deprecated"
      ],
      [
       "MCP connector",
       "the API feature that lets a Messages request call a remote MCP server directly (beta header; HTTP servers only)"
      ],
      [
       ".mcp.json",
       "project-scoped MCP config committed at the repo root; it references secrets through environment variables"
      ]
     ],
     "scope": "Building, deploying and integrating an MCP server into Claude applications and workflows, including its resources, tools and prompts, the choice of transport (stdio or HTTP) and authentication.",
     "lesson": [
      "Wiring a tool into one application puts its schema and code in that app; three apps means three integrations. An MCP server separates the capability into its own process that any MCP client can use: build it once and every client gets it. It exposes tools (actions the model calls), resources (read-only data the client fetches into context by address; direct resources have fixed addresses, templates take parameters) and prompts (vetted instruction templates invoked by name). The tool-use loop doesn't change: the client lists the server's tools and passes them to Claude.",
      "Communication pattern: client and server. MCP messages are JSON-RPC 2.0 requests, responses and notifications. The client opens with an initialise handshake that agrees capabilities, then calls tools/list and tools/call, resources/list and resources/read, prompts/list and prompts/get. Servers can also notify the client, for example that their tool list changed. Who controls each primitive: tools are model-controlled, resources application-controlled, prompts user-controlled.",
      "Authoring: the official SDKs (TypeScript, Python and others) handle the protocol. In Python, FastMCP lets you declare a tool as a decorated function whose type hints and docstring become the schema and description; in TypeScript you register each tool with a schema. Write descriptions to the same standard as any tool, and test with the MCP Inspector before connecting a client.",
      "Transport follows where the server runs. stdio: the client launches the server as a local subprocess and talks over standard input and output; right for local tools and personal scripts, with no network setup. Streamable HTTP: the server runs remotely and clients connect over the network (sockets rather than pipes); right for shared or team servers. The older SSE-only transport is deprecated; new remote servers use Streamable HTTP, which can still stream over SSE.",
      "One running stdio server can't be shared across a team, because it lives on one machine. A project-scoped stdio entry in .mcp.json can be committed, but each clone then spawns its own copy and needs the runtime installed (for example Node for npx). Per the course, the API's MCP connector reaches only remote HTTP servers; a stdio server needs an MCP client you run yourself, or Claude Code or Desktop as the client.",
      "Scope decides who loads it in Claude Code: local (just you, this project, stored in ~/.claude.json), user (you, every project), project (.mcp.json committed at the repo root, for everyone who clones) and enterprise (pushed by administrators). Secrets go in environment variables or OAuth, never inline in .mcp.json. Permission rules can target single tools as mcp__server__tool.",
      "Each connected server adds tool definitions to the context, even when they are not used. By default Claude Code defers them and searches for tools on demand. On the API connector, an mcp_toolset entry in tools has a default configuration plus per-tool settings: defer loading, or enable and disable individual tools, which works as an allowlist or denylist (it needs a beta header; confirm at docs.claude.com). Permission rules and the enabled flag do different jobs: the rule decides whether an exposed tool may run (governance), the flag decides whether the model sees it at all (context and scope). A deny on one tool overrides an allow on its server.",
      "Connect only the servers a task needs. A server several applications use needs clear definitions, a chosen transport and deployment somewhere they can all reach. The server gives breadth, allowlisting narrows the set, and tuned descriptions add precision.",
      "Authentication follows the transport. A stdio server is a local process: it takes its credentials from the environment of the machine that starts it. A remote HTTP server is reached over the network and must authenticate each client: OAuth where the server acts for an individual user, or a token sent in a header and supplied from an environment variable for a service identity. Either way the secret is referenced, never written into committed configuration, and the server enforces what the authenticated caller may do; the model asking for a tool is not authorisation."
     ],
     "tables": [
      {
       "cap": "MCP setup reference",
       "h": [
        "Context",
        "Transport",
        "Scope",
        "Config",
        "Secrets"
       ],
       "r": [
        [
         "Personal local tool",
         "stdio",
         "Local",
         "~/.claude.json (per project)",
         "Environment variables only"
        ],
        [
         "Shared team server",
         "HTTP",
         "Project",
         ".mcp.json committed at the repo root",
         "OAuth or env vars; never committed"
        ],
        [
         "Personal experiment",
         "stdio or HTTP",
         "Local",
         "Personal settings",
         "Environment variables only"
        ],
        [
         "Organisation-wide",
         "HTTP",
         "Enterprise",
         "Managed settings",
         "Managed by admins; config locked"
        ]
       ]
      }
     ],
     "know": [
      "Local Claude Code session + local server → stdio.",
      "Several apps must reach it → defined resources, tools and prompts; a chosen transport; accessible hosting.",
      "GitHub's server: remote HTTP, personal access token from an environment variable as a Bearer header. Linear's: OAuth sign-in.",
      "Use an existing, maintained server when one covers your operations; write schemas yourself when none does or you need precise control.",
      "Tools are model-controlled, resources application-controlled, prompts user-controlled.",
      "MCP messages are JSON-RPC 2.0: initialise, then list and call tools, read resources, get prompts.",
      "SSE-only transport is deprecated; use Streamable HTTP for remote servers.",
      "stdio: credentials from the local environment. HTTP: OAuth for user identity, or a header token from an environment variable."
     ],
     "build": [
      "Build: ep05-tools-mcp",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep05-tools-mcp"
     ],
     "traps": [
      {
       "move": "HTTP is always preferable, even for a local server",
       "why": "stdio fits a local process with no network setup."
      },
      {
       "move": "Run stdio and HTTP together for redundancy",
       "why": "Needless complexity."
      },
      {
       "move": "Scope the server to the first app and extend it per request",
       "why": "Defeats a shared server. Define it for reuse from the start."
      },
      {
       "move": "Deploy it on developer machines only",
       "why": "Other apps can't reach it."
      },
      {
       "move": "Commit the API key in .mcp.json so teammates can connect",
       "why": "It's in repo history for good. Use an environment variable or OAuth."
      },
      {
       "move": "Point the API's MCP connector at a stdio server on a developer laptop",
       "why": "The connector reaches remote HTTP servers only. Host the server, or run your own MCP client for stdio."
      },
      {
       "move": "Run the shared server over HTTP with no authentication because it is on the internal network",
       "why": "Any client that can reach it can call its tools. Authenticate callers and enforce their rights in the server."
      }
     ]
    },
    {
     "title": "Capability mechanism selection",
     "w": null,
     "short": "Choose between a built-in tool, a custom tool, a Skill and an MCP server with three questions: where must the capability live, who maintains it, and how does Claude find and call it? Built-in if it covers the need, a custom tool for one application's own function, a Skill for know-how the model loads on demand, an MCP server for a capability many clients call.",
     "terms": [
      [
       "built-in tool",
       "a tool the platform already provides (in Claude Code: Read, Edit, Bash, Grep; on the API: server tools such as web search)"
      ],
      [
       "custom tool",
       "your own schema and function, defined in one application"
      ],
      [
       "skill",
       "a SKILL.md package of instructions, scripts and data, loaded when its description matches"
      ],
      [
       "progressive disclosure",
       "loading only a skill's name and description up front, its body on match, and its bundled files only when needed"
      ],
      [
       "MCP server",
       "a separate process exposing tools, resources and prompts to any MCP client"
      ],
      [
       "plugin",
       "an installable bundle of skills, subagents, hooks and MCP servers, distributed through a marketplace"
      ]
     ],
     "scope": "Weighing built-in tools, custom tools, Skills and MCP servers for a use case by where the capability must live, who maintains it and how Claude discovers and invokes it, and justifying the selection.",
     "lesson": [
      "Pick the mechanism by scope, reuse needs and integration context, not familiarity, novelty or ease of building. A built-in tool fits when it covers the need; when it nearly does, decide whether the missing feature can be added by extending it or genuinely needs a custom tool. A custom tool fits a capability specific to one application.",
      "A skill bundles instructions, scripts and data into a package the model loads as a unit when a request matches its description; only the name and description cost context until then. Write the description as the matching criterion, don't assume a local filesystem (a skill that shells out works in Claude Code but breaks on the API, where skills run in a code-execution container), and remember subagents don't inherit skills.",
      "An MCP server exposes tools, resources and prompts through a standard client interface, so many applications and teams can connect, and it's maintained independently of any one app. Skills and MCP servers are both built for independent reuse across teams; they solve different problems. A shared library each team imports and keeps in sync, or copying a tool between agents, gives you neither.",
      "Worked choices. A team wants Claude to follow the company's release checklist and run its version-bump script in several repos: a skill. Several apps need live stock levels from an internal REST service: an MCP server. One app needs to call its own pricing function: a custom tool. Searching the web: the built-in web search tool. When a built-in nearly fits, ask whether the missing feature can be added by extending it before writing a custom tool.",
      "The three questions. Where must it live? Inside one application's process (a custom tool), on the platform (a built-in or server tool), as files beside the agent (a Skill), or as a separate service with its own deployment (an MCP server). Who maintains it? The application team, Anthropic, whoever owns the procedure, or a platform team serving many consumers. How does Claude discover and invoke it? A tool definition sent with each request; a Skill's name and description, with the body loaded only when a request matches; an MCP server's tool list, fetched by the client when it connects. A justified answer names all three: an MCP server, because the stock service is owned by another team, is used by four applications and must be deployed and versioned on its own."
     ],
     "tables": [
      {
       "cap": "Choosing the mechanism",
       "h": [
        "Mechanism",
        "What it is",
        "Choose when"
       ],
       "r": [
        [
         "Built-in tool",
         "Provided by the platform",
         "It covers the need, or extending it closes the gap"
        ],
        [
         "Custom tool",
         "Your schema and function in one app",
         "The capability is specific to that application"
        ],
        [
         "Skill",
         "SKILL.md plus scripts and data, loaded on match",
         "Reusable know-how or a procedure the model should follow"
        ],
        [
         "MCP server",
         "A separate process exposing tools, resources and prompts",
         "Many apps or teams call the capability through a standard interface"
        ]
       ]
      },
      {
       "cap": "Three questions per mechanism",
       "h": [
        "Mechanism",
        "Where it lives",
        "Who maintains it",
        "How Claude finds it"
       ],
       "r": [
        [
         "Built-in tool",
         "Provided by the platform or product",
         "Anthropic",
         "Enabled in the request or the product"
        ],
        [
         "Custom tool",
         "In your application's code",
         "The application team",
         "Definition sent with each request"
        ],
        [
         "Skill",
         "Files loaded by the agent",
         "Whoever owns the procedure",
         "Name and description; body on demand"
        ],
        [
         "MCP server",
         "A separate local or remote service",
         "Its own team, versioned independently",
         "Tool list fetched by the client on connection"
        ]
       ]
      }
     ],
     "know": [
      "A capability reused independently by several teams → a skill or an MCP server.",
      "An internal REST service reused across apps and maintained on its own → an MCP server exposing its operations as tools.",
      "Skill vs MCP: a package the model loads vs an interface clients call.",
      "Plugins bundle skills, hooks, subagents and MCP servers for one-step install.",
      "Justify the choice with all three: where it lives, who maintains it, how it is discovered and invoked."
     ],
     "build": [
      "Build: ep05-tools-mcp",
      "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep05-tools-mcp"
     ],
     "traps": [
      {
       "move": "Choose the option the team knows best",
       "why": "Familiarity isn't fit. Match scope, reuse and integration."
      },
      {
       "move": "Choose the newest option, or the easiest to build",
       "why": "Convenience factors, not fit factors."
      },
      {
       "move": "Ship a shared library each team imports and maintains",
       "why": "Every team carries the drift. Skills and MCP servers are built for this."
      },
      {
       "move": "Skills and MCP servers are interchangeable",
       "why": "Different mechanisms for different jobs."
      },
      {
       "move": "Skills are the older mechanism, so always prefer MCP",
       "why": "Neither replaces the other."
      },
      {
       "move": "Built-in tools can reach any internal REST API",
       "why": "They can't. Expose it through an MCP server or a custom tool."
      },
      {
       "move": "Decide from what the team built last time, or assume the built-in is enough without checking the missing feature",
       "why": "The decision is whether extending the built-in closes that specific gap."
      },
      {
       "move": "Expose the release checklist as an MCP server so Claude can follow it",
       "why": "A checklist is know-how, not a service. A Skill carries a procedure; MCP carries callable capabilities."
      }
     ]
    }
   ],
   "remember": [
    "Your code runs the tool; the ids must match.",
    "Description with when-not-to; a strict schema.",
    "stdio local, HTTP shared; scope decides who loads it.",
    "Built-in, custom, skill, MCP: choose by fit."
   ]
  },
  {
   "id": "technique",
   "code": "★",
   "title": "Exam technique",
   "w": null,
   "eps": "Wrap-up",
   "t": 9,
   "summary": "How to choose between two plausible answers, and the distractor patterns that recur across every domain.",
   "links": [
    [
     "▶",
     "Watch the wrap-up (54 min)",
     "https://youtu.be/KzK9R89sMtM"
    ],
    [
     "⚠",
     "Printable traps sheet",
     "flashcards.html?track=ccdv-f&mode=traps"
    ]
   ],
   "highlights": [
    "From 7 December 2026: 70 items in 120 minutes, about 1 minute 43 seconds each. Sixty are scored; the ten unscored items aren't marked, so answer every one.",
    "If it must always hold, enforce it in code. A prompt instruction is never the guarantee.",
    "'First step' questions: diagnose (traces, measurements, requirements) before changing anything.",
    "Compliance, residency and safety constraints outrank speed and convenience.",
    "Each item says how many responses to select. On a select-two item, each choice must satisfy the scenario on its own."
   ],
   "subs": [
    {
     "title": "Strike, compare, pick",
     "w": null,
     "scope": "",
     "short": "Strike the option that does nothing or pushes the problem elsewhere and the one that tears everything down, then compare the last two against the stem's qualifier (first, best, must). The right answer is usually complete, proportionate and enforced in code.",
     "terms": [
      [
       "qualifier",
       "the word in the stem that sets the test: first, best, most effective, must, least"
      ],
      [
       "distractor",
       "a plausible wrong option written to catch a common misconception"
      ],
      [
       "partial fix",
       "an option that solves one part of the problem (one environment, only the contradictions) and leaves the rest"
      ],
      [
       "proportionate",
       "the smallest change that fully meets the requirement; no abstraction or rebuild nobody asked for"
      ],
      [
       "multiple response",
       "an item where you pick more than one option; the stem says how many"
      ],
      [
       "unscored item",
       "a trial question mixed into the exam that doesn't count towards the result; you can't tell which ones they are"
      ]
     ],
     "lesson": [
      "Most items offer one option that does nothing or hands the problem to someone else, one that tears everything down, and two plausible ones. Strike the first two, then read the qualifier in the stem (first, best, most effective, must) and compare the last two against it.",
      "Distractors in this exam are often partial: they fix one part of the problem (only the contradictions, only the common patterns, only one environment) or do the right thing at the wrong time (after launch, in a follow-up release). The correct option is usually complete, proportionate and enforced in code.",
      "Pacing from 7 December 2026. Seventy items in 120 minutes is about 1 minute 43 seconds each, down from a little over two minutes on the 53-item exam. Aim to finish a first pass in about 112 minutes, which leaves 8 for review; that puts item 20 near minute 32 and item 40 near minute 64. If an item is slow, choose your best answer, flag it and move on. Ten of the 70 are unscored trial items mixed in without labels, so there is nothing to gain from guessing which they are: answer all of them.",
      "Multiple-response items state how many to select. Check each option on its own: it must satisfy the scenario by itself, not only in combination with another option you like."
     ],
     "know": [
      "Strike: do nothing, push it to users or downstream, defer it, disable it, rebuild everything.",
      "Prefer the option that measures or traces before changing anything.",
      "Prefer the deterministic mechanism (hook, filter, schema, deny rule) over asking the model.",
      "Prefer the proportionate fix over the impressive one (the direct SDK over an abstraction nobody needs).",
      "70 items, 60 scored, 10 unmarked trial items: answer every one.",
      "First pass in about 112 minutes; 8 minutes for the flagged items.",
      "Select-two: each chosen option must be right on its own."
     ],
     "traps": [
      {
       "move": "Pick the most thorough-sounding option",
       "why": "Thorough at the wrong step is wrong. Re-read the qualifier."
      }
     ]
    },
    {
     "title": "Distractors that recur",
     "w": null,
     "scope": "",
     "short": "The same wrong levers recur in every domain: a bigger window, a bigger model, a temperature change, more retries, more tools, more instructions. Each sounds like progress and none addresses the cause.",
     "terms": [
      [
       "wrong lever",
       "a change that sounds like progress but doesn't touch the cause, such as a bigger window for buried information"
      ],
      [
       "diagnose first",
       "reading traces, measurements or requirements before changing anything"
      ],
      [
       "deterministic control",
       "a hook, filter, schema or deny rule that holds every time, unlike a prompt instruction"
      ],
      [
       "right thing, wrong time",
       "a correct action placed after launch or in a follow-up release when the stem needs it now"
      ]
     ],
     "lesson": [
      "Bigger context window, bigger model, higher or lower temperature, more retries, more tools, more instructions: these are the exam's favourite wrong levers. Each sounds like progress and none addresses the cause.",
      "Product facts change between releases. The exam is marked against its guide; the durable judgement is what's tested. Confirm names, limits and prices at docs.claude.com before you sit it."
     ],
     "know": [
      "Temperature: never the fix for capacity, accuracy, injection or confidence.",
      "'Increase the context window': almost always a distractor.",
      "Retry without a cause: wrong for 400s and refusals.",
      "A system-prompt instruction as the primary control: wrong whenever something must always hold."
     ],
     "traps": [
      {
       "move": "Bigger window, bigger model or a new temperature will fix it",
       "why": "None touches the cause. Name the failure first, then pick the lever that targets it."
      },
      {
       "move": "Do the right thing in a follow-up release after launch",
       "why": "Compliance, safety and known gaps apply from day one. Right action, wrong time."
      },
      {
       "move": "Add a system-prompt instruction as the main control",
       "why": "A prompt asks; it doesn't enforce. Use a hook, filter, schema or deny rule when it must always hold."
      }
     ]
    }
   ],
   "remember": [
    "Strike two, compare two.",
    "Read the qualifier.",
    "Code enforces; prompts ask.",
    "Diagnose first.",
    "About 1:43 an item; answer all 70."
   ]
  }
 ]
};
})();

/* Hands-on practice per domain: the episode folders in chittychat-studio/ccdvf-course (checked against each README).
   ep: episode, dir: folder, what: what you build, files: [file, what it shows], run: commands, key: needs an API key, practice: has PRACTICE.md */
(function(){
  const EP = {
    ep01: { ep: "EP 01", dir: "ep01-models", lang: "Python", key: true, practice: false,
      what: "Count, price and cache: count a request's tokens before sending it, turn a response's usage into a per-ticket cost with a budget stop, and cache a stable system prompt.",
      files: [["count.py", "count input tokens before sending (free endpoint)"], ["price.py", "usage block → cost per ticket, refuse past a budget"], ["cache.py", "cache_control on the system prompt, read the cache fields back"]],
      run: "pip install -r requirements.txt\ncp .env.example .env   # your key, never in code\npython count.py" },
    ep02: { ep: "EP 02", dir: "ep02-agents", lang: "TypeScript", key: true, practice: false,
      what: "One agent loop on the Messages API wired to the checklist: minimum tools with a 'do not use' line, a scoped system prompt, every tool_use answered by id, a human gate before a send, and an exit condition.",
      files: [["tools.ts", "the minimum tool set, each with when not to use it"], ["loop.ts", "system prompt, the tool-use loop, MAX_TURNS exit"], ["gate.ts", "the human-in-the-loop gate before an action"]],
      run: "npm install\ncp .env.example .env   # ANTHROPIC_API_KEY and CLAUDE_MODEL\nnpm run loop           # with the gate\nnpm run loop:nogate    # watch what it does without one" },
    ep03: { ep: "EP 03", dir: "ep03-messages", lang: "Python", key: true, practice: false,
      what: "API mechanics, one file per move: Messages and history growth, a stream handler that acts only on closed blocks, image token cost, documents, and the Message Batches API.",
      files: [["messages_basics.py", "a request, stop_reason, and how history grows"], ["stream_handler.py", "assemble streamed events safely"], ["image_cost.py", "image token arithmetic (no API call)"], ["send_document.py", "a PDF as a document block"], ["batch_run.py", "submit and poll a batch"]],
      run: "pip install -r requirements.txt\ncp .env.example .env\npython messages_basics.py --show-growth\npython stream_handler.py\npython image_cost.py   # no key needed" },
    ep04: { ep: "EP 04", dir: "ep04-prompting", lang: "Python", key: true, practice: true,
      what: "The support-ticket classifier, built properly: system prompt, tags, few-shot examples and an output constraint, plus an offline check that proves its safety checks work with no key.",
      files: [["classify.py", "the classifier from the episode"], ["check_offline.py", "feeds fake responses to prove the checks (no key, no spend)"]],
      run: "pip install -r requirements.txt\ncp .env.example .env\npython classify.py \"Login page shows a blank screen on Safari.\"\npython check_offline.py   # no key needed" },
    ep05: { ep: "EP 05", dir: "ep05-tools-mcp", lang: "TypeScript", key: false, practice: true,
      what: "A small MCP server with two tools, one resource and one prompt, plus a real MCP client that starts it over stdio and calls everything. No API key.",
      files: [["server.ts", "the MCP server: tools, a resource, a prompt"], ["try.ts", "an MCP client playing Claude Code's part"]],
      run: "npm install\nnpm run try" },
    ep06: { ep: "EP 06", dir: "ep06-config-checker", lang: "TypeScript", key: false, practice: true,
      what: "A config checker that reads a repo's Claude Code settings the way the layers stack (user, project, local) and flags what won't travel to the next machine, run against a sample repo.",
      files: [["check-config.ts", "the checker"], ["fixtures/priya-repo/", "team and local settings, CLAUDE.md, a versioned prompt"]],
      run: "npm install\nnpm run check" },
    ep07: { ep: "EP 07", dir: "ep07-guard-hook", lang: "TypeScript", key: false, practice: true,
      what: "A PreToolUse guard hook that reads one tool call and blocks it if it deletes a folder or touches the secrets file, with least-privilege allow and deny rules ready to copy.",
      files: [["guard.ts", "the hook"], ["try-guard.ts", "feeds sample calls the way Claude Code does"], ["settings.example.json", "allow/deny rules and the hook wiring"]],
      run: "npm install\nnpm run try" },
    ep08: { ep: "EP 08", dir: "ep08-gate-checker", lang: "Python", key: false, practice: true,
      what: "A gate checker that reads a requirements record and a release file and prints what blocks the next life-cycle gate: vague requirements, the wrong region, no eval.",
      files: [["gate_check.py", "the checker"], ["fixtures/ravi-plan/", "the first plan, with three problems"], ["fixtures/ravi-fixed/", "the same plan after the fixes"]],
      run: "python gate_check.py\npython gate_check.py fixtures/ravi-fixed" },
    ep09: { ep: "EP 09", dir: "ep09-failure-checker", lang: "TypeScript", key: false, practice: true,
      what: "A failure checker that reads recorded traces and, for each failed run, names the step that broke, whether it was your code or the model, and whether to retry or fail fast.",
      files: [["checker.ts", "the checker"], ["traces.json", "five runs: rate limit, bad tool request, confident wrong answer, pass, refusal"]],
      run: "npm install\nnpm run try" }
  };
  const BY_DOMAIN = { d1: ["ep02"], d2: ["ep03", "ep06", "ep08"], d3: ["ep07", "ep06"], d4: ["ep09"], d5: ["ep01", "ep03"], d6: ["ep04"], d7: ["ep07", "ep04"], d8: ["ep05"] };
  const T = window.LEARN_DATA["ccdv-f"];
  T.practiceRepo = "https://github.com/chittychat-studio/ccdvf-course";
  T.domains.forEach(d => { if(BY_DOMAIN[d.id]) d.practice = BY_DOMAIN[d.id].map(k => EP[k]); });
})();
