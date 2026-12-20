/* CCAR-F study notes for learn.html.
   Structure follows Anthropic's CCAR-F exam guide (v1.1, effective November 2026): 5 domains, 30 task statements.
   The guide gives weights per domain only, so skills carry no weight. Explanations are written for this project from the
   exam guide's task statements and Anthropic's documentation; traps restate recurring distractor patterns in our own
   words. No exam item is reproduced. Product facts carry an as-of date: confirm at docs.claude.com.
   Sub-skill fields: title, w (null), short (the idea in a nutshell), terms [[term, plain meaning]], scope, lesson [paragraphs],
   tables [{cap, h, r}], code {cap, text}, know [bullets], build [label, url] (the worked question), traps [{move, why}]. */
(function(){
window.LEARN_DATA = window.LEARN_DATA || {};
window.LEARN_DATA["ccar-f"] = {
 "title": "CCAR-F study notes",
 "name": "Claude Certified Architect – Foundations",
 "intro": "Every task statement in the CCAR-F exam guide: lesson, decision tables, traps and a worked question.",
 "asOf": "4 December 2026",
 "guide": [
  "📄",
  "Official exam guide (v1.1, November 2026)",
  "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf"
 ],
 "glance": [
  [
   "Items",
   "60, multiple choice and multiple response"
  ],
  [
   "Time",
   "120 minutes"
  ],
  [
   "Scenarios",
   "4, drawn from a bank of 6"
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
 "exam": "ccar-f/practice/mock-exam-player.html",
 "flash": "flashcards.html?track=ccar-f",
 "path": "path.html?track=ccar-f",
 "repo": "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccar-f",
 "overview": [
  [
   "▶",
   "Start here · Why most people fail the CCAR-F exam (3 min)",
   "https://youtu.be/_ZGCvPUaPEU"
  ],
  [
   "📄",
   "Exam logistics and the six scenarios",
   "read.html?doc=ccar-f/exam-logistics.md"
  ],
  [
   "🎯",
   "Six exam tips",
   "read.html?doc=ccar-f/exam-tips.md"
  ]
 ],
 "domains": [
  {
   "id": "d1",
   "code": "D1",
   "title": "Agentic architecture and orchestration",
   "w": 27,
   "eps": "Lessons 1.1 to 1.7",
   "t": 0,
   "summary": "How an agent actually runs: the loop your code drives from stop_reason, a coordinator with isolated subagents, what goes into a subagent's prompt, the rules that code must enforce instead of a prompt, hooks, how to split big work, and when to resume, fork or restart a session.",
   "links": [
    [
     "▶",
     "Watch Lesson 1.1 · Agentic loops (39 min)",
     "https://youtu.be/zWmoAmQ8yEc"
    ],
    [
     "▶",
     "Watch Lesson 1.2 · Multi-agent orchestration (31 min)",
     "https://youtu.be/rN8Ca94FFv0"
    ],
    [
     "▶",
     "Watch Lesson 1.3 · Subagent invocation and context passing (14 min)",
     "https://youtu.be/5alGdyop_0g"
    ],
    [
     "▶",
     "Watch Lessons 1.4 and 1.5 · Enforcement, handoff and hooks (8 min)",
     "https://youtu.be/hzUY5_b5FcU"
    ],
    [
     "▶",
     "Watch Lessons 1.6 and 1.7 · Task decomposition and session resumption (11 min)",
     "https://youtu.be/EGyku36yqec"
    ],
    [
     "📘",
     "Study guide",
     "read.html?doc=ccar-f/domains/01-agentic-architecture.md"
    ],
    [
     "⌨",
     "Build 1.1: the agent loop and its anti-patterns (Python, free mock mode)",
     "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccar-f/builds/1-1-agentic-loops"
    ],
    [
     "⌨",
     "Build 1.3: subagent context passing (JavaScript, runs offline)",
     "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccar-f/builds/1-3-subagent-context"
    ]
   ],
   "highlights": [
    "The loop continues on stop_reason 'tool_use' and stops on 'end_turn'. Text in the reply, phrases such as 'done' and iteration counts are not stop signals.",
    "Subagents start blank. They see only what the coordinator writes into their prompt, and they talk only to the coordinator.",
    "When coverage is missing but every subagent did its job, the fault is the coordinator's decomposition or its handoff.",
    "If one failure costs money, security or compliance, enforce the rule in code (a gate or a hook). A prompt only raises the odds.",
    "Known steps: prompt chaining. Unknown scope: adaptive decomposition. Stale tool results: a fresh session with a structured summary."
   ],
   "subs": [
    {
     "title": "1.1 · Agentic loops",
     "video": [
      "Watch Lesson 1.1 (39 min)",
      "https://youtu.be/zWmoAmQ8yEc"
     ],
     "w": null,
     "short": "Claude cannot run a tool; it asks, your code runs it and returns the result. The loop that does this is plain control flow in code, and the stop_reason field is the only signal that decides whether it runs again. Continue on 'tool_use', stop on 'end_turn'.",
     "terms": [
      [
       "agentic loop",
       "the code that sends a request, runs any tools Claude asks for, appends the results and repeats until Claude has finished"
      ],
      [
       "stop_reason",
       "the field on every response that says why Claude stopped; the authoritative, deterministic signal for the loop"
      ],
      [
       "tool_use block",
       "the part of an assistant message that asks for a tool: an id, the tool name and the input"
      ],
      [
       "tool_result block",
       "the part of a user message that answers one request: the matching tool_use_id, the content, and is_error when the tool failed"
      ],
      [
       "stateless API",
       "the Messages API keeps nothing between calls, so every request carries the whole conversation"
      ],
      [
       "model-driven decision-making",
       "Claude reads the context and chooses which tool to call next, instead of following a sequence the developer hard-coded"
      ],
      [
       "safety cap",
       "a high iteration limit that stops a runaway loop and logs a warning; it never decides the work is finished"
      ],
      [
       "client tool / server tool",
       "a client tool runs in your application (the loop exists for these); a server tool runs on Anthropic's side and its result comes back inside the response"
      ]
     ],
     "scope": "Design and implement the agentic loop: send the request, inspect stop_reason, execute requested tools, append their results to the conversation, and repeat. Know model-driven tool selection versus pre-configured sequences, and the three anti-patterns for deciding when to stop.",
     "lesson": [
      "On its own, Claude gives one response to one request. To act, it needs tools: functions in your code that you describe in the request with a name, a description and an input schema. Claude never executes them. Its reply asks for a call, your code runs the function, and your code sends the result back. An agent is Claude plus its tools plus the code that keeps this exchange going. That code is the agentic loop, and it is ordinary deterministic control flow: not a prompt technique, not a retry loop and not a chatbot taking turns.",
      "The loop has four steps. One: send a request containing the system prompt, the tool definitions and the full message history. Two: read stop_reason on the response. Three: if it is 'tool_use', append Claude's whole reply to the history as an assistant message, run every tool it asked for, append a user message containing one tool_result per request, and go back to step one. Four: if it is 'end_turn', Claude has finished; return the final text.",
      "The Messages API remembers nothing between calls, so your application is the memory. Every request carries the whole conversation in order. Step three is where loops fail. If the tool result is not appended, the model never sees what the tool returned and has nothing new to reason about. It will often ask for the same tool again. Roles matter too: the request for a tool sits in an assistant message, and the result goes back in a user message, because to Claude a tool result is input arriving from outside. Each tool_result quotes the tool_use_id it answers.",
      "Claude chooses which tool to call, and in what order, from the context. Picture a bike-hire company's support agent. A rider writes that the dock would not release a bike and asks whether they were charged. Nobody scripted that combination, yet the agent can check the dock, then look up the payment, across two turns of the same loop. This is model-driven decision-making, and the exam prefers it to a fixed tool sequence because it adapts to cases nobody planned for. The exception is business logic that must hold every time, such as a refund limit, a security check or a regulatory step. That is enforced in code (task statement 1.4), and the model chooses everything else.",
      "Three anti-patterns recur when code decides the loop is over. First, checking for text: 'if the first content block is text, we are done'. Claude often returns a sentence such as 'Let me check that booking' together with a tool_use block, so the code exits with a half-finished reply and the tool never runs. Second, parsing Claude's words for 'done' or 'task complete'. Language is ambiguous; 'I have finished checking the dock' is not 'I have finished'. Third, a fixed iteration count as the main stop. A task that needs twelve turns is cut off at ten; a task that needs three wastes calls. A cap is acceptable only as a safety net against a runaway agent: set it well above normal use, log a warning, and treat a hit as a bug to investigate.",
      "A fourth mistake is about cost. History grows every turn, so it is tempting to drop old tool results or replace the history with a home-made summary. A missing result makes the request invalid (the API reports tool_use ids without tool_result blocks immediately after), and a summary makes Claude reason from your guess instead of the data. Shrink, do not omit: have the tool return less, keep every block, and use prompt caching or context compaction for long runs.",
      "The API also enforces how the messages are built. The tool_result message must come immediately after the assistant turn that asked. If Claude asks for several tools in one turn, run all of them and return all the results together in one user message. Inside that message the tool_result blocks come first, with any text after them; text added out of habit can produce an empty end_turn. When a tool fails, do not crash and do not hide it: return a tool_result with is_error set to true and a message Claude can act on. Treat tool output as untrusted text and validate the arguments Claude supplies.",
      "The exam guide tests two values: tool_use and end_turn. Current docs list more (as checked for our Lesson 1.1 video, October 2026; confirm at docs.claude.com): pause_turn (a long server-tool turn should continue: append the response unchanged and send again), max_tokens (the output was cut off, possibly mid tool call), stop_sequence, refusal (Claude declined, returned as a normal HTTP 200, so error monitoring will not see it) and model_context_window_exceeded (treat like max_tokens). The production rule is: anything other than end_turn means 'not finished, find out why'. Do not assume every other value is a tool call. Stop reasons are also not errors; a 429 or a 500 belongs in an error handler. The SDK's tool runner packages this same loop, and its max_iterations setting is the same safety net, not a stop signal."
     ],
     "tables": [
      {
       "cap": "What the loop does with each stop_reason",
       "h": [
        "stop_reason",
        "Meaning",
        "The loop"
       ],
       "r": [
        [
         "tool_use",
         "Claude wants one or more tools run",
         "Append the assistant turn, run every tool, append the results, send again"
        ],
        [
         "end_turn",
         "Claude has finished",
         "Return the final text"
        ],
        [
         "pause_turn",
         "A server-tool turn is not finished",
         "Append the response unchanged and send again"
        ],
        [
         "max_tokens",
         "The output hit your limit and was cut off",
         "Raise the limit or continue; never treat it as a tool call or a finished answer"
        ],
        [
         "refusal",
         "Claude declined; arrives as HTTP 200",
         "Handle in the loop: read the details, decide whether to retry"
        ],
        [
         "model_context_window_exceeded",
         "The response filled the context window",
         "Treat like max_tokens truncation"
        ]
       ]
      },
      {
       "cap": "Symptom to cause",
       "h": [
        "What you see",
        "Likely cause",
        "Fix"
       ],
       "r": [
        [
         "Stops early with 'Let me check that'",
         "Checking for text or parsing phrases",
         "Branch on stop_reason"
        ],
        [
         "Never stops; hits the safety cap",
         "Results not appended, or tool_choice forces a tool every turn",
         "Append results; let Claude answer without a tool"
        ],
        [
         "400: tool_use ids without tool_result blocks",
         "A result is missing, misplaced or split across messages",
         "One user message, straight after the assistant turn, one result per id"
        ],
        [
         "Empty reply with end_turn after tool results",
         "Text added after the tool results",
         "Send the results on their own"
        ],
        [
         "Answer ends mid-sentence",
         "max_tokens",
         "Raise the limit or continue the response"
        ],
        [
         "Claude retries a failing tool again and again",
         "An error message that says only 'failed'",
         "Return is_error with what went wrong and what to try"
        ]
       ]
      }
     ],
     "code": {
      "cap": "The loop (Python). The cap is a safety net, not the stop signal",
      "text": "MAX_TURNS = 20  # safety net only\nmessages = [{\"role\": \"user\", \"content\": question}]\n\nfor turn in range(MAX_TURNS):\n    resp = client.messages.create(\n        model=MODEL_ID, max_tokens=1024,\n        system=SYSTEM, tools=TOOLS, messages=messages)\n    messages.append({\"role\": \"assistant\", \"content\": resp.content})\n\n    if resp.stop_reason == \"end_turn\":\n        return final_text(resp)\n\n    if resp.stop_reason == \"tool_use\":\n        results = []\n        for block in resp.content:          # every tool_use, not just the first\n            if block.type == \"tool_use\":\n                results.append(run_tool(block))   # tool_result with block.id\n        messages.append({\"role\": \"user\", \"content\": results})\n        continue\n\n    handle_other(resp)   # pause_turn, max_tokens, refusal: find out why\n\nlog.warning(\"safety cap hit: investigate\")"
     },
     "know": [
      "Continue on stop_reason 'tool_use'; terminate on 'end_turn'. That check is the fix for almost every loop question.",
      "Append the assistant turn first, then one user message with a tool_result for every tool_use_id. Parallel results go in the same message.",
      "The Messages API is stateless: the full history goes in every request, and tool results must be in it.",
      "Text and tool_use blocks can arrive in the same response, so text is never a completion signal.",
      "An iteration cap is a safety net against runaway loops. It does not fix a loop that exits early, and it is never the primary stop.",
      "Prefer model-driven tool selection to a hard-coded sequence, except where a rule needs deterministic enforcement in code.",
      "Do not drop or summarise tool results to save tokens. Have the tool return less; use caching or compaction.",
      "A failed tool returns is_error: true with an actionable message; the loop carries on.",
      "The exam guide tests tool_use and end_turn. In production, treat any value other than end_turn as 'not finished, check why'. A refusal is HTTP 200.",
      "The SDK tool runner and managed agents run this same loop for you; you still need to understand the manual loop."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q1--domain-1-the-half-finished-reply"
     ],
     "traps": [
      {
       "move": "Treat the reply as final when its first content block is text",
       "why": "Claude can return a sentence and a tool request together. The tool never runs and the user gets half an answer. Branch on stop_reason."
      },
      {
       "move": "Fix an agent that stops too early by adding an iteration cap",
       "why": "A cap stops loops that run away. It does nothing for a premature exit. Correct the stop_reason check."
      },
      {
       "move": "Stop after a fixed number of turns as the main control",
       "why": "It cuts off long tasks and pads short ones. Use stop_reason; keep a high cap only as a logged safety net."
      },
      {
       "move": "Scan Claude's reply for 'done' or 'task complete'",
       "why": "Natural language is ambiguous: 'finished with the first file' is not finished. stop_reason is unambiguous."
      },
      {
       "move": "Drop old tool results, or swap the history for your own summary, to save tokens",
       "why": "The API holds no memory, so the model loses its evidence and a tool_use without its result is rejected. Keep every block and shrink what the tool returns."
      },
      {
       "move": "Hard-code the order: always lookup, then refund, then email",
       "why": "That discards model-driven selection, so the agent cannot adapt. Let the model choose, and enforce only the must-hold rule in code."
      },
      {
       "move": "Force a tool on every turn with tool_choice so no reply is plain text",
       "why": "It changes behaviour without fixing the completion check, and a loop that must always call a tool can never reach end_turn."
      },
      {
       "move": "Treat every non-end_turn response as a tool call",
       "why": "max_tokens means truncated and refusal means declined. Feeding those back as if tools ran produces nonsense. Handle each value."
      }
     ]
    },
    {
     "title": "1.2 · Multi-agent orchestration: coordinator and subagents",
     "video": [
      "Watch Lesson 1.2 (31 min)",
      "https://youtu.be/rN8Ca94FFv0"
     ],
     "w": null,
     "short": "A coordinator sits at the hub and specialist subagents are the spokes. Every message goes through the coordinator, and each subagent starts with nothing but the prompt it is given. When a whole area is missing from the output, look at how the coordinator split the task.",
     "terms": [
      [
       "coordinator",
       "the agent that receives the task, splits it, chooses and briefs subagents, aggregates their results, handles errors and routes information"
      ],
      [
       "subagent",
       "a specialist agent with its own context, instructions and tools that returns its result to the coordinator"
      ],
      [
       "hub-and-spoke",
       "the pattern in which all communication between subagents routes through the coordinator"
      ],
      [
       "isolated context",
       "a subagent does not inherit the coordinator's history, system prompt or other subagents' results, and keeps no memory between invocations"
      ],
      [
       "decomposition",
       "the coordinator's split of the task into subtasks; whatever it leaves out is never researched"
      ],
      [
       "dynamic selection",
       "choosing only the subagents a query needs instead of running the full pipeline every time"
      ],
      [
       "scope partitioning",
       "giving each subagent distinct subtopics or source types so work is not duplicated"
      ],
      [
       "iterative refinement loop",
       "the coordinator checks the synthesis for gaps, re-delegates targeted queries and re-runs synthesis until coverage is sufficient"
      ]
     ],
     "scope": "Orchestrate multi-agent systems with a coordinator and subagents: hub-and-spoke communication, isolated subagent context, the coordinator's role in decomposition, delegation, aggregation and subagent selection, and the risk of an overly narrow decomposition.",
     "lesson": [
      "One agent doing everything runs into three limits. Its context fills with every search result and document. Independent jobs queue behind each other. And one set of instructions covering research, analysis and writing does each a little worse than a specialist would. Splitting the work across subagents gives each its own clean context, lets independent jobs run at the same time, gives each a focused system prompt, and lets you restrict tools per role.",
      "The pattern the exam tests is hub-and-spoke. The coordinator receives the task and decomposes it. It decides which subagents to invoke, passes each the context it needs, aggregates what comes back, handles errors and routes information between them. Subagents take instructions from the coordinator and return results only to the coordinator. A search subagent does not hand its findings sideways to the synthesis subagent; the coordinator receives them and decides what synthesis gets.",
      "Routing everything through one hub buys three things. Observability: every message passes one point, so it can be logged and traced there. Consistent error handling: when a subagent times out, one recovery policy applies, not a different one in each agent. Controlled information flow: the coordinator decides exactly what each subagent sees. An option that lets subagents message each other directly 'to save a hop' gives up all three, and on this exam it is wrong even when it is sold as efficiency.",
      "Isolation is the most misunderstood rule. A subagent does not inherit the coordinator's conversation. It cannot see the coordinator's system prompt, earlier messages, other subagents' results or any shared memory, because no shared memory exists. It also remembers nothing between invocations: call it a second time with 'carry on from before' and it has nothing to carry on from. So the coordinator must put every fact, constraint and prior result a subagent needs into that subagent's prompt. Say a gym chain asks why members cancel, and tells the coordinator to look only at the last twelve months. If the coordinator leaves the date range out of the survey-analysis prompt, that subagent will analyse five years of data, and it will have done nothing wrong.",
      "A coordinator that only dispatches is not doing its job. It has four responsibilities. Dynamic selection: analyse the query and invoke only the subagents it needs; a one-line factual question may need search alone, and running unneeded subagents costs time and API calls whether or not you cache their output. Scope partitioning: give each subagent distinct subtopics or source types (news for one, internal survey data for another) so two subagents do not return the same material. Iterative refinement: read the synthesis for gaps, send targeted follow-up queries to search and analysis, re-run synthesis, and stop when coverage is sufficient or a round limit is reached. Central routing: all of it through the hub. It is also fine for the coordinator to answer directly when it already holds what is needed; delegation has a cost.",
      "The narrow-decomposition failure has a clear fingerprint: entire categories are missing, yet what is present is deep and accurate. The gym coordinator splits 'why do members cancel?' into price and opening hours. Search and analysis do those two thoroughly. Synthesis combines everything it receives. The report says nothing about equipment, class timetables or moving house, because no subagent was asked. Each subagent executed correctly, so the root cause is what the coordinator assigned. Better queries, a stronger synthesis model or more subagents with the same narrow briefs do not help. The fix is a decomposition that covers the breadth of the topic before anything is spawned.",
      "The general habit is to debug upwards. When a subagent's output is wrong or thin, check what the coordinator sent it before blaming what came back: missing facts, missing constraints, missing earlier results, or a subtopic never assigned. Almost every multi-agent symptom points back at the coordinator.",
      "Current products go further than the exam guide. As checked for our Lesson 1.2 video (October 2026; confirm at docs.claude.com), Claude Code and the Agent SDK have a 'fork' subagent that starts with a copy of the conversation, allow subagents to spawn their own subagents a few layers deep, and include a SendMessage tool. The exam guide describes the standard case: custom subagents start fresh and communicate through the coordinator. Answer with that rule. Do not confuse this fork with fork_session (1.3 and 1.7), which branches a session."
     ],
     "tables": [
      {
       "cap": "Symptom to cause in a multi-agent system",
       "h": [
        "Symptom",
        "Root cause",
        "Fix"
       ],
       "r": [
        [
         "Whole categories missing, the rest is excellent",
         "Narrow decomposition",
         "Broaden the coordinator's split before spawning"
        ],
        [
         "A subagent ignores a constraint the user gave",
         "The constraint was never put in its prompt",
         "Pass it explicitly"
        ],
        [
         "Second call 'forgot' the first",
         "No memory between invocations",
         "Pass the earlier findings back in"
        ],
        [
         "Two subagents return the same findings",
         "No scope partitioning",
         "Assign distinct subtopics or source types"
        ],
        [
         "A simple lookup is slow and costly",
         "Full pipeline for every query",
         "Dynamic subagent selection"
        ],
        [
         "Data moves between agents and nobody can trace it",
         "Direct subagent-to-subagent messaging",
         "Route through the coordinator"
        ],
        [
         "Total time is the sum of every subagent",
         "Spawned across separate turns",
         "Emit the calls in one response (1.3)"
        ]
       ]
      }
     ],
     "know": [
      "Hub-and-spoke: all inter-subagent communication, error handling and information routing goes through the coordinator.",
      "The three benefits of the hub: observability, consistent error handling, controlled information flow.",
      "Subagents have isolated context: no inherited history, no shared memory, no memory between invocations.",
      "The coordinator decomposes, delegates, aggregates and decides which subagents to invoke based on the query's complexity.",
      "Dynamic selection beats always running the full pipeline; unneeded subagents cost latency and calls even if cached.",
      "Partition scope by subtopic or source type to minimise duplicate work.",
      "Refinement loop: evaluate synthesis for gaps, re-delegate targeted queries, re-invoke synthesis, stop on coverage or a round limit.",
      "Scope gaps with good depth elsewhere mean the decomposition was too narrow. Trace the failure to its origin.",
      "Recovery policy for a failed subagent lives in the coordinator, not in each subagent.",
      "Current docs mention forks, nesting and SendMessage; the exam tests isolation and the hub."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q1--domain-1-the-half-finished-reply"
     ],
     "traps": [
      {
       "move": "Blame the synthesis or search subagent when the report misses whole categories",
       "why": "Subagents research what they are assigned. If nobody was assigned a category, nobody could cover it. Fix the coordinator's decomposition."
      },
      {
       "move": "Assume the subagent knows what was said earlier in the coordinator's conversation",
       "why": "Context is isolated. A subagent sees only its prompt. Put every fact and constraint it needs there."
      },
      {
       "move": "Let subagents message each other directly to cut a hop",
       "why": "It bypasses observability, the single error policy and control of context. Keep routing through the coordinator."
      },
      {
       "move": "Run every query through every subagent and cache the unused results",
       "why": "Unneeded subagents still add latency and API calls. Have the coordinator select only what the query needs."
      },
      {
       "move": "Fix thin coverage with better search queries or a stronger synthesis model",
       "why": "The queries were right for what was assigned, and synthesis cannot write up research that never happened. Broaden the decomposition."
      },
      {
       "move": "Add more subagents to close the gap",
       "why": "More subagents with the same narrow assignments produce more of the same. The split is the problem, not the headcount."
      },
      {
       "move": "Turn on shared memory so subagents can see each other's results",
       "why": "There is no shared memory between subagents. The coordinator passes results explicitly."
      },
      {
       "move": "Give each subagent its own failure-recovery rules",
       "why": "That produces a different policy in every corner. The coordinator applies one consistent policy."
      }
     ]
    },
    {
     "title": "1.3 · Subagent invocation, context passing and spawning",
     "video": [
      "Watch Lesson 1.3 (14 min)",
      "https://youtu.be/5alGdyop_0g"
     ],
     "w": null,
     "short": "The coordinator spawns subagents with the Task tool, which must be in its allowedTools. Whatever a subagent needs goes into its prompt in full, with each claim kept next to its source. Independent subagents are spawned in one response, and briefs state goals and quality criteria, not step-by-step procedures.",
     "terms": [
      [
       "Task tool",
       "the mechanism a coordinator uses to spawn a subagent; current docs call it Agent, with Task kept as an alias"
      ],
      [
       "allowedTools",
       "the list of tools in an agent's options; it must include 'Task' for a coordinator to invoke subagents"
      ],
      [
       "AgentDefinition",
       "a subagent's configuration: a description (when to use it), a system prompt, and tool restrictions for its role"
      ],
      [
       "context passing",
       "putting the information a subagent needs, including earlier agents' findings, directly into its prompt"
      ],
      [
       "structured metadata",
       "source URL, document name, page number and similar fields kept separate from the claim so attribution survives the handoff"
      ],
      [
       "parallel spawning",
       "emitting several Task calls in a single coordinator response so independent subagents run at the same time"
      ],
      [
       "fork_session",
       "an option that creates an independent branch from an existing session's analysis baseline"
      ],
      [
       "goal-based brief",
       "a subagent prompt that states what to achieve and how good is good enough, leaving the method to the subagent"
      ]
     ],
     "scope": "Configure subagent invocation and spawning: the Task tool and the allowedTools requirement, AgentDefinition (description, system prompt, tool restrictions), explicit context passing with structured data that preserves attribution, parallel spawning in one response, goal-oriented coordinator prompts, and fork-based session management.",
     "lesson": [
      "Task statement 1.2 describes the architecture; 1.3 is the wiring. The coordinator spawns a subagent by calling the Task tool, and its allowedTools must include 'Task'. This is a yes-or-no requirement: without Task in allowedTools the coordinator cannot invoke any subagent, however well each one is defined, so three well-defined subagents and no Task tool means zero delegation. When delegation never happens, check the tool list actually sent and look for real subagent calls in the run. Current docs name the tool Agent, with Task still accepted, and describe allowedTools as an auto-approve list: leaving Agent off does not remove the tool, but every spawn then goes to the permission callback, which denies it in an unattended run (course notes, checked 6 October 2026; confirm at docs.claude.com). The outcome is the same, no subagent runs, and the exam guide says Task and allowedTools, so answer in those words.",
      "Each subagent type is described by an AgentDefinition. The description tells the coordinator when to use it, so write it like a job advert: what it does and when to call it. A vague description sends work to the wrong specialist. The system prompt carries its instructions and expertise. The tool restrictions scope it to its role: a web researcher gets search, a document reader gets file reading, a reviewer gets read-only tools. A short, relevant tool list improves tool choice and limits what can go wrong.",
      "Because context is isolated, the subagent's prompt is its only input. Rule one: include complete findings from prior agents. If synthesis needs the web results and the document analysis, the coordinator pastes both into the synthesis prompt. Rule two: use a structured format that separates content from metadata. The claim is content. The source URL, document name and page number are metadata. Keep them in separate fields of the same record so each claim still points to its evidence after the handoff.",
      "Only a subagent's final message returns to the coordinator; its tool calls and their results stay inside it. So the coordinator can pass on only what the subagent chose to report. Each research brief must therefore name the fields to return, such as claim, source URL and title for the web researcher, and claim, document name and page for the reader. If a brief does not ask, the reply may be prose with no page numbers in it.",
      "Here is the failure the exam likes. A school-inspection briefing system has a web researcher and a document reader that both return well-sourced findings. The coordinator forwards the claims to the synthesis subagent but drops the source fields. The briefing reads well and cites nothing. Tightening the synthesis prompt cannot help, because the subagent cannot cite what it never received, and giving it its own search tool only makes it redo the research. To locate the fault, compare what the workers returned with the exact payload synthesis received. If the sources are present upstream and absent downstream, the coordinator's handoff is the defect.",
      "Parallel spawning is a latency question. When subtasks do not depend on each other, the coordinator emits multiple Task calls in a single response and the subagents run together; the wait is roughly the slowest one. One call per turn means each subagent waits for the previous one to return, so the times add up. A step that depends on the others, such as synthesis, starts after they have all returned.",
      "Write coordinator prompts as goals and quality criteria, not step-by-step procedures. 'Find current sources on class sizes, each with a URL and a publication date, and flag anything you could not verify' lets the researcher adapt when one site has nothing useful. 'Search these three sites, in this order, with these exact queries' fails on the first input the author did not foresee. Goals are not vagueness: the quality criteria double as the checklist the coordinator uses to judge what comes back.",
      "Fork-based session management lets a coordinator explore divergent approaches from a shared analysis baseline, for example two testing strategies after one codebase analysis. Each branch is independent: neither sees the other's results. Resume continues a session; fork branches from it. In the current SDK the two are paired: you pass the session to resume together with fork_session set to true, and the branch gets a new session id (the CLI pairs --fork-session with --resume or --continue). Two different things share the word fork: fork_session branches a whole session, while a 'fork' subagent in current Claude Code copies the conversation into a subagent. The exam's standard case is still the subagent that starts fresh."
     ],
     "tables": [
      {
       "cap": "What to check when a multi-agent run goes wrong",
       "h": [
        "Symptom",
        "Inspect",
        "Usual fix"
       ],
       "r": [
        [
         "No subagent is ever invoked",
         "The coordinator's allowedTools",
         "Add 'Task'"
        ],
        [
         "Wrong specialist picked",
         "The AgentDefinition descriptions",
         "Say what each does and when to use it"
        ],
        [
         "Subagent lacks a fact or constraint",
         "The prompt the coordinator wrote",
         "Pass it explicitly"
        ],
        [
         "Report has unsourced claims",
         "Worker output versus synthesis input",
         "Keep source metadata with each claim in the handoff"
        ],
        [
         "Independent jobs run one after another",
         "Whether the Task calls were in one response",
         "Emit them together"
        ],
        [
         "Subagent stalls on unexpected input",
         "A procedural brief",
         "State the goal and the quality criteria"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A finding that keeps claim and source together (JSON)",
      "text": "{\n  \"findings\": [\n    {\n      \"claim\": \"Average class size rose from 27 to 31 over three years\",\n      \"source_url\": \"https://example.org/class-size-report\",\n      \"document_name\": \"District class-size report\",\n      \"page_number\": 9,\n      \"retrieved_by\": \"document_reader\"\n    }\n  ]\n}"
     },
     "know": [
      "The Task tool spawns subagents; allowedTools must include 'Task' or the coordinator cannot invoke any. (Current name: Agent.)",
      "AgentDefinition: description, system prompt, tool restrictions per subagent type.",
      "Subagent context must be provided explicitly in the prompt. Nothing is inherited and no memory is shared between invocations.",
      "Pass complete prior findings directly in the prompt, for example search results and document analysis to the synthesis subagent.",
      "Separate content from metadata (source URL, document name, page number) so attribution is preserved.",
      "Only the subagent's final message returns, so tell it which fields to return.",
      "Spawn independent subagents in parallel: multiple Task calls in a single coordinator response, not across turns.",
      "Coordinator prompts state research goals and quality criteria, not procedures, so subagents can adapt.",
      "fork_session branches from a shared baseline to explore divergent approaches; resume continues the same line.",
      "Unsourced synthesis with well-sourced workers is a context-passing failure in the coordinator."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q1--domain-1-the-half-finished-reply"
     ],
     "traps": [
      {
       "move": "Define the subagents and assume the coordinator can now delegate",
       "why": "Without 'Task' in allowedTools it cannot invoke any of them, however well they are defined (in current SDKs each spawn goes to the permission callback and is denied in an unattended run). Add the tool."
      },
      {
       "move": "Rewrite the synthesis subagent's prompt to demand citations",
       "why": "It cannot cite sources it was never given. The coordinator stripped the metadata; pass findings as structured data with their sources."
      },
      {
       "move": "Give the synthesis subagent web search so it can find the sources again",
       "why": "That duplicates the research and may find different sources. Preserve attribution in the handoff instead."
      },
      {
       "move": "Pass a short prose summary of earlier findings to save tokens",
       "why": "Summaries drop the link between claim and source and merge distinct claims. Pass complete findings in structured form."
      },
      {
       "move": "Spawn one subagent per coordinator turn for independent tasks",
       "why": "The waits add up for no benefit. Emit multiple Task calls in a single response."
      },
      {
       "move": "Write the brief as an exact step-by-step procedure so the subagent cannot stray",
       "why": "A fixed procedure breaks on unexpected input. Give the goal and quality criteria and let it choose the method."
      },
      {
       "move": "Use fork_session to continue yesterday's single investigation",
       "why": "Fork creates a separate branch for divergent approaches. To continue the same line, resume."
      },
      {
       "move": "Expect parallel branches created by a fork to see each other's results",
       "why": "Branches are independent after the fork. Collect and compare their outputs explicitly."
      }
     ]
    },
    {
     "title": "1.4 · Workflow enforcement and handoff",
     "video": [
      "Watch Lessons 1.4 and 1.5 (8 min)",
      "https://youtu.be/hzUY5_b5FcU"
     ],
     "w": null,
     "short": "A prompt can ask for an order of steps; only code can guarantee it. Where one failure costs money, security or compliance, block the downstream tool until the prerequisite has completed. Split multi-part requests, answer them in one reply, and hand a human a summary that stands on its own.",
     "terms": [
      [
       "prompt-based guidance",
       "an instruction in the system prompt; followed most of the time, with a failure rate above zero"
      ],
      [
       "programmatic enforcement",
       "a rule applied in code (a hook, a prerequisite gate, a check inside the tool) that holds every time"
      ],
      [
       "prerequisite gate",
       "a check that blocks a tool from running until an earlier step has completed, such as a verified customer ID"
      ],
      [
       "deterministic compliance",
       "a requirement that must hold on every run, not most runs"
      ],
      [
       "multi-concern request",
       "one message containing several distinct issues that each need investigating"
      ],
      [
       "structured handoff",
       "a self-contained summary for the person taking over: customer ID, what happened, root cause, amount, recommended action"
      ],
      [
       "routing classifier",
       "a component that decides which agent or queue gets a request; it does not control the order of steps inside an agent"
      ]
     ],
     "scope": "Implement multi-step workflows with enforcement and handoff: programmatic prerequisites versus prompt-based ordering, when deterministic compliance is required, decomposing multi-concern requests, and compiling structured handoff summaries for human agents who cannot see the transcript.",
     "lesson": [
      "Some workflows have steps that must happen in a set order. There are two ways to get that order. Prompt-based guidance writes it in the system prompt: 'always verify the account holder before issuing a credit'. Programmatic enforcement writes it in code: a hook, a prerequisite gate or a check inside the tool that blocks the later step until the earlier one has completed. Task statement 1.4 is about telling these apart and knowing when each is enough.",
      "A prompt instruction is probabilistic. The model follows it most of the time, and now and then it skips a step, reorders two, or reads the instruction loosely. Firmer wording, capital letters and few-shot examples of the right sequence all raise the success rate. None of them makes it 100%. A gate is code, so it is deterministic: whatever the model decides, the wrong order cannot execute.",
      "The decision rule is the cost of a single failure. Financial operations (refunds, credits, transfers), security operations (identity verification, access control) and compliance operations (regulatory checks) need programmatic enforcement, because one miss is a loss, a breach or a violation. Low-stakes preferences such as formatting, tone or the order of sections can stay in the prompt; an occasional miss costs nothing. On the exam, when the scenario involves money, security or compliance and asks for a guarantee, the answer is enforcement in code.",
      "Take a water company's support agent with get_customer, lookup_bill and issue_credit. Logs show that in a small share of cases it issues a credit without confirming who is asking, even though the system prompt says to verify first. The fix is a gate on issue_credit: it checks that get_customer returned a verified customer ID in this session and that the credit names the same customer. If so, the tool runs. If not, it returns an error saying the account is not verified and that get_customer must be called first. The model cannot talk its way past the gate, and the error tells it the next step. Verification from an earlier case or another account gives no authority. Where several clients can reach the service, enforce the rule in the service as well.",
      "Notice what does not fix it. Stronger instructions and few-shot examples leave a failure rate. A routing classifier sends refund-type requests to a particular agent or queue, but the failure is in the order of tool calls inside the agent, so routing does not touch it. Reviewing the ledger afterwards finds the problem once the money has gone.",
      "Customers often raise several things at once: 'my bill doubled, I am moving house next month, and can I switch to monthly payments?'. The pattern is to decompose the message into distinct items, investigate each in parallel using shared context (the verified account applies to all three), and synthesise one unified reply. Handling the items one at a time across separate replies, or answering the first and forgetting the rest, are both wrong. Parallel investigation does not relax a gate: a credit still waits for its prerequisite even if the other branches have finished.",
      "When the agent cannot resolve something and escalates mid-process, the human who picks it up does not have the conversation transcript. The handoff summary is all they get, so it must be self-contained: the customer ID, a summary of what was asked and what the agent has tried, the root cause analysis (marked as unconfirmed if it is), the exact amount involved, and a recommended action. A link to the chat, or 'please help' with an ID, sends the reviewer back to the customer to ask everything again.",
      "Beyond the guide: current hook references also describe subagent lifecycle events (SubagentStart and SubagentStop) for logging spawns and validating a subagent's result before the coordinator uses it. The exam guide scopes hooks to tool-call interception and PostToolUse, so treat the lifecycle events as background."
     ],
     "tables": [
      {
       "cap": "Prompt or code?",
       "h": [
        "The rule",
        "One failure means",
        "Use"
       ],
       "r": [
        [
         "Verify identity before a refund or credit",
         "Money to the wrong person",
         "Prerequisite gate"
        ],
        [
         "Run the regulatory check before a transfer",
         "A compliance violation",
         "Prerequisite gate or hook"
        ],
        [
         "Amounts above a limit need a person",
         "An unapproved payout",
         "Hook that blocks and escalates"
        ],
        [
         "Reply in short paragraphs",
         "An untidy reply",
         "Prompt"
        ],
        [
         "List the cheapest option first",
         "A less helpful reply",
         "Prompt"
        ]
       ]
      },
      {
       "cap": "What a handoff summary contains",
       "h": [
        "Field",
        "Why the reviewer needs it"
       ],
       "r": [
        [
         "Customer ID",
         "To open the right account"
        ],
        [
         "Conversation summary",
         "What was asked and what has been tried"
        ],
        [
         "Root cause analysis",
         "The agent's assessment, flagged if unconfirmed"
        ],
        [
         "Refund or credit amount",
         "The exact figure, not 'a refund'"
        ],
        [
         "Recommended action",
         "A concrete next step"
        ]
       ]
      }
     ],
     "know": [
      "Prompt guidance is probabilistic; programmatic enforcement (hooks, prerequisite gates) is deterministic.",
      "When deterministic compliance is required, prompt instructions alone have a non-zero failure rate.",
      "A programmatic prerequisite blocks the downstream tool until the earlier step has completed, for example no process_refund until get_customer has returned a verified customer ID.",
      "A gate's error should tell the model what to do next, so the agent recovers instead of stalling.",
      "Stronger prompts, few-shot examples and routing classifiers do not give a guarantee for a high-stakes ordering rule.",
      "Multi-concern request: decompose into distinct items, investigate in parallel with shared context, synthesise one unified resolution.",
      "Human agents lack the transcript. The handoff carries customer ID, summary, root cause, amount and recommended action.",
      "Low-stakes preferences can stay in the prompt; a gate there is needless overhead."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q2--domain-1-the-refund-that-skipped-the-check"
     ],
     "traps": [
      {
       "move": "Strengthen the system prompt: 'ALWAYS verify before refunding'",
       "why": "Emphasis raises the odds but the model is still probabilistic. A financial step needs a gate that blocks the tool."
      },
      {
       "move": "Add few-shot examples of the correct verify-then-refund sequence",
       "why": "Examples guide the model and still allow a skipped check. Only code gives a deterministic guarantee."
      },
      {
       "move": "Add a routing classifier that sends refund requests to a specialist pipeline",
       "why": "Routing decides who handles the request. The failure is the order of tool calls inside the agent. Gate the tool."
      },
      {
       "move": "Audit refunds afterwards and claw back the wrong ones",
       "why": "Detection after the side effect is not prevention. Block the call before it executes."
      },
      {
       "move": "Handle a three-part request one item per reply",
       "why": "It strings the customer along and later items get lost. Decompose, investigate in parallel, send one unified reply."
      },
      {
       "move": "Escalate with a link to the chat and the refund amount",
       "why": "The reviewer cannot open the transcript. Send a self-contained summary with all the fields."
      },
      {
       "move": "Put every rule, including formatting, behind a gate to be safe",
       "why": "Low-stakes preferences do not need deterministic enforcement. Use a gate where one failure is costly."
      }
     ]
    },
    {
     "title": "1.5 · Agent SDK hooks",
     "video": [
      "Watch Lessons 1.4 and 1.5 (8 min) · this skill starts at 2:34",
      "https://youtu.be/hzUY5_b5FcU?t=154"
     ],
     "w": null,
     "short": "A hook is code that sits between the model and its tools. Intercepting the outgoing call lets you block or redirect an action before it happens; a PostToolUse hook lets you clean the result before the model reads it. Use hooks when a rule must hold every time.",
     "terms": [
      [
       "hook",
       "code the SDK runs at a fixed point in the tool lifecycle; it applies the same rule on every call"
      ],
      [
       "tool-call interception (PreToolUse)",
       "a hook that runs before a tool executes and can block the call, modify its input or redirect to another workflow"
      ],
      [
       "PostToolUse",
       "a hook that runs after a tool executes and before the model processes the result; it can transform that result"
      ],
      [
       "data normalisation",
       "converting results from different tools into one consistent format, such as ISO 8601 dates and plain-word statuses"
      ],
      [
       "heterogeneous formats",
       "the same kind of value arriving in different shapes: Unix timestamps, ISO strings, regional dates, numeric or one-letter codes"
      ],
      [
       "matcher",
       "the filter that decides which tools a hook applies to; MCP tool names include the server prefix"
      ],
      [
       "side effect",
       "something a tool changes in the outside world, such as a payment; it cannot be undone by editing the result afterwards"
      ]
     ],
     "scope": "Apply Agent SDK hooks: PostToolUse hooks that intercept tool results and normalise heterogeneous data before the model processes them, hooks that intercept outgoing tool calls to block policy-violating actions and redirect them, and the choice of hooks over prompts when compliance must be guaranteed.",
     "lesson": [
      "The model's choices are probabilistic. A hook is deterministic code that runs inside that probabilistic system, between the model and the tools it calls. Hooks are how the programmatic enforcement of 1.4 is built in the Agent SDK, and they also clean up data. There are two positions, and the exam tests which is which.",
      "A hook that intercepts the outgoing tool call (PreToolUse) runs before the tool executes. It sees the tool name and the arguments. It can let the call through, block it, rewrite its input, or redirect it to another workflow such as a human review queue. A blocked tool never runs, so there is no side effect to undo. A PostToolUse hook runs after the tool has executed and before the model processes the result. It can replace what the model sees. It cannot stop what has already happened.",
      "PostToolUse is for normalisation. An insurer's claims agent uses three MCP tools. The policy tool returns dates as Unix seconds and status as numbers. The claims tool returns ISO 8601 strings and words. The garage tool returns day/month/year dates and a single letter. Left alone, the model has to interpret each shape again on every turn, and its readings vary: a day and month get swapped, or 'P' is read as 'paid' when it means 'pending'. A PostToolUse hook converts every result to one contract before the model reads it: ISO 8601 dates, plain-word statuses, amounts as decimals with a currency code. Keep the status map per tool, and turn an unknown code into an explicit error to investigate, not a guess.",
      "Interception is for policy. A hook on the payout tool blocks any payout above the set limit and routes the case to a person. A hook on the transfer tool blocks the call until the required check has passed in this session, and its reason tells the agent to run the check first. A hook on a discount tool pauses anything above the allowed rate for a manager. Test the boundary: a limit of 'above 500' allows exactly 500.",
      "The decision framework is one line. If a rule must be followed 100% of the time, use a hook. If it is a preference and an occasional miss is acceptable, use the prompt. The question is never whether prompts are 'good enough' in general; it is whether the consequence of one failure justifies a guarantee. A hook for reply formatting is overhead with no benefit.",
      "The same reasoning applies to normalisation. 'Tell the model in the system prompt how to read each format' leaves the interpretation to the model on every turn. A hook does the conversion once, in code, the same way each time.",
      "Current SDK details, as checked for our hooks lesson (September and October 2026; confirm at docs.claude.com): hooks are registered by event in the SDK options with a matcher on the tool name. A PreToolUse hook returns a permission decision of allow, deny, ask or defer, with a reason, and can supply updatedInput. A PostToolUse hook returns updatedToolOutput, which works for built-in and MCP tools. The exam guide names PostToolUse and describes the other as tool-call interception. Hooks also exist for session events, and the course's practice questions use one of them, PreCompact (beyond the guide; course notes, checked against the hooks reference in September 2026). It fires just before Claude Code compacts the conversation: with the matcher manual when someone types /compact, or auto when the context reaches the auto-compact size. It receives the transcript path, the trigger and any instructions given to /compact, so it can archive the full transcript before the summary throws detail away. Exit code 2, or a block decision in its JSON output, stops the compaction, and PostCompact fires afterwards carrying the summary. The pattern is the same as for tools: a 'pre' event can inspect and block, a 'post' event can only react."
     ],
     "tables": [
      {
       "cap": "The two hook positions",
       "h": [
        "",
        "Tool-call interception (PreToolUse)",
        "PostToolUse"
       ],
       "r": [
        [
         "Runs",
         "Before the tool executes",
         "After the tool executes, before the model reads the result"
        ],
        [
         "Sees",
         "The tool name and arguments",
         "The tool's response"
        ],
        [
         "Can",
         "Block, rewrite the input, redirect to another workflow",
         "Replace the result the model sees"
        ],
        [
         "Cannot",
         "Transform a result that does not exist yet",
         "Undo an action that has already happened"
        ],
        [
         "Use for",
         "Limits, prerequisites, approvals",
         "Normalising dates, statuses, currencies"
        ]
       ]
      },
      {
       "cap": "Hook or prompt?",
       "h": [
        "Requirement",
        "Mechanism",
        "Guarantee"
       ],
       "r": [
        [
         "Must be followed every time",
         "Hook",
         "Deterministic"
        ],
        [
         "Preferred; an occasional miss is harmless",
         "Prompt",
         "Probabilistic"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Sketch of the two callbacks (Python-style pseudocode; check field names in the current hooks guide)",
      "text": "def block_large_payout(call):            # before the tool runs\n    if call.tool == \"issue_payout\" and call.input[\"amount\"] > LIMIT:\n        return deny(\"Above limit: route to human review\")\n    return {}                              # no objection\n\ndef normalise(result):                     # after the tool runs\n    data = result.response\n    data[\"date\"] = to_iso8601(data[\"date\"])\n    data[\"status\"] = STATUS_WORDS[result.tool].get(\n        data[\"status\"], \"error: unknown status code\")\n    return replace_output(data)"
     },
     "know": [
      "PostToolUse intercepts tool results for transformation before the model processes them.",
      "Interception of outgoing tool calls enforces compliance: block the violating call and redirect, for example to human escalation.",
      "PostToolUse runs after execution, so it cannot prevent the action. Blocking belongs before execution.",
      "Normalise heterogeneous formats (Unix timestamps, ISO 8601, numeric status codes) from different MCP tools in a PostToolUse hook.",
      "A pre-execution hook sees the call, not the result, so it cannot normalise results.",
      "Hooks give deterministic guarantees; prompt instructions give probabilistic compliance.",
      "Choose hooks over prompts when the business rule requires guaranteed compliance; keep prompts for preferences.",
      "A blocked call should return a reason the model can act on (verify first, or escalated to review).",
      "Beyond the guide: PreCompact runs before /compact (matcher manual) or auto-compaction (matcher auto), can archive the transcript and can block with exit code 2; PostCompact only sees the summary."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q2--domain-1-the-refund-that-skipped-the-check"
     ],
     "traps": [
      {
       "move": "Use a PostToolUse hook to stop transfers that skipped the compliance check",
       "why": "It fires after the transfer has gone. It can flag, not prevent. Block in a hook that runs before execution."
      },
      {
       "move": "Add detailed instructions and examples to the system prompt for a 100% requirement",
       "why": "Prompts give probabilistic compliance. A guaranteed rule needs a hook."
      },
      {
       "move": "Let the model work out each tool's date and status format",
       "why": "It re-interprets on every turn and sometimes misreads. Normalise once in a PostToolUse hook."
      },
      {
       "move": "Normalise tool results in a hook that runs before the tool",
       "why": "Before execution there is no result to convert. Result transformation belongs in PostToolUse."
      },
      {
       "move": "Rewrite the result after an over-limit refund so the agent sees it as declined",
       "why": "The model's view changes; the ledger does not. The refund still happened. Block it beforehand."
      },
      {
       "move": "Add a hook to enforce markdown formatting",
       "why": "A formatting preference does not need a deterministic guarantee. That is what the prompt is for."
      },
      {
       "move": "Send every result to a human queue to tidy the formats",
       "why": "That leaves automatic results inconsistent and slows everything. Convert in code."
      }
     ]
    },
    {
     "title": "1.6 · Task decomposition strategies",
     "video": [
      "Watch Lessons 1.6 and 1.7 (11 min)",
      "https://youtu.be/EGyku36yqec"
     ],
     "w": null,
     "short": "Use a fixed chain of prompts when the steps are known, and let the plan adapt when the scope is not. For many files, review each one in its own pass and then run a separate cross-file pass, because one big pass spreads attention too thin.",
     "terms": [
      [
       "prompt chaining",
       "a fixed sequential pipeline: each step takes the previous step's output, and the sequence does not change"
      ],
      [
       "dynamic adaptive decomposition",
       "the agent generates and re-orders subtasks based on what each step discovers"
      ],
      [
       "attention dilution",
       "inconsistent depth when too many items share one pass: early items examined closely, later ones skimmed"
      ],
      [
       "per-file local pass",
       "a pass that analyses one file on its own, with the model's full attention"
      ],
      [
       "cross-file integration pass",
       "a separate pass over the per-file findings that checks data flow, interfaces and consistent judgements across files"
      ],
      [
       "adaptive investigation plan",
       "a prioritised plan that is revised as dependencies and findings appear"
      ]
     ],
     "scope": "Design task decomposition for complex workflows: fixed sequential pipelines (prompt chaining) versus dynamic adaptive decomposition, per-file local analysis plus a cross-file integration pass for large reviews, and adaptive plans for open-ended tasks such as adding tests to a legacy codebase.",
     "lesson": [
      "Decomposition is how complex work is cut into pieces an agent can do well. There are two patterns, and choosing the wrong one degrades results in predictable ways. A fixed sequential pipeline, also called prompt chaining, runs predetermined steps in order. Dynamic adaptive decomposition generates the next subtasks from what the previous step found.",
      "In a chain, each step takes the previous step's output and the sequence never changes. It suits predictable, structured work whose steps are known in advance: multi-aspect reviews, document processing, data extraction, standard compliance checks. The same input follows the same path, so results are consistent, each stage can be logged, and when something is missed you can trace which stage lost it. Its weakness is that it cannot respond to surprises. If the second step discovers something the plan did not anticipate, the third step still does only what it was written to do.",
      "With adaptive decomposition the plan changes as the agent learns. Take 'add comprehensive tests to a legacy payroll module'. Nobody knows the dependencies at the start, so nobody can write the steps. The agent first maps the structure: directories, modules, dependencies. It identifies high-impact areas: heavily used code, recurring bugs, untested critical paths. It writes a prioritised plan. Then, while testing the overtime calculation, it finds that the result depends on an untested holiday-calendar rule, so it moves the calendar tests ahead and revises the rest. This suits open-ended investigation: legacy code, debugging an unfamiliar system, security audits, research. The price is predictability: run time and cost vary with what is found, and debugging the run is harder.",
      "Match the pattern to the task, not to what sounds more advanced. An adaptive plan for a release checklist with fixed stages adds uncertainty for nothing. A fixed chain for an investigation whose root cause is unknown stops at its last predefined stage with the question still open. Running independent steps at the same time does not make a plan adaptive; it is still a fixed plan.",
      "Attention dilution is what happens when too many items share one pass. Depth becomes uneven. The first few files get line references and specific fixes. Later files get a sentence each, and an obvious bug in file eleven goes unmentioned. The clearest sign is contradiction: a pattern flagged as a problem in one file is approved, in identical form, in another. The cause is structural, the amount of material competing in one pass, so the fix is structural too.",
      "Split a large review into per-file local analysis passes plus a separate cross-file integration pass. Each local pass uses the same rubric on one file and records findings in a structured form. The integration pass then reads those findings with the relevant interfaces and looks at what no single file shows: data flowing between modules (one returns pence, another expects pounds), API contracts, import chains, and whether the same pattern was judged the same way everywhere. Local passes can run in parallel; integration waits for all of them.",
      "Three tempting fixes do not work. A more capable model, a larger context window and a longer, sterner prompt each leave every file in one pass. A window that can hold more files does not review them more evenly. Batching files into groups helps inside each group but, without an integration pass across all the groups, anything that crosses a batch boundary is still missed.",
      "The same idea covers customer requests in 1.4 (split the concerns, then unify) and research in 1.2 (the coordinator's decomposition). In every case, ask two questions: are the steps known in advance, and does each item get focused attention before the relationships between items are checked?"
     ],
     "tables": [
      {
       "cap": "Which pattern fits",
       "h": [
        "Task",
        "Pattern",
        "Why"
       ],
       "r": [
        [
         "Multi-file code review with a standard rubric",
         "Prompt chaining: per-file passes, then integration",
         "Steps are known; consistency matters"
        ],
        [
         "Extracting set fields from documents",
         "Prompt chaining",
         "Fields and format are fixed in advance"
        ],
        [
         "Standard compliance check",
         "Prompt chaining",
         "Same stages every time"
        ],
        [
         "Adding tests to a legacy codebase",
         "Adaptive decomposition",
         "Dependencies appear during the work"
        ],
        [
         "Debugging an unfamiliar system",
         "Adaptive decomposition",
         "The root cause is unknown; the plan must follow the evidence"
        ],
        [
         "Open-ended research or a security audit",
         "Adaptive decomposition",
         "Scope is not known at the start"
        ]
       ]
      }
     ],
     "know": [
      "Prompt chaining for predictable multi-aspect reviews; dynamic decomposition for open-ended investigation.",
      "A chain is consistent and easy to debug and monitor, and cannot adapt to unexpected findings.",
      "Adaptive plans generate subtasks from what each step discovers; they are less predictable in time and cost.",
      "Large code reviews: per-file local analysis passes plus a separate cross-file integration pass, to avoid attention dilution.",
      "Signs of attention dilution: detail on early files, shallow notes later, identical code judged differently in two files.",
      "A bigger model, a larger context window or a more detailed prompt does not fix attention dilution.",
      "Batching without a cross-file integration pass misses cross-batch issues.",
      "Open-ended task: map the structure, identify high-impact areas, make a prioritised plan, adapt as dependencies are discovered."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q2--domain-1-the-refund-that-skipped-the-check"
     ],
     "traps": [
      {
       "move": "Fix uneven review depth by switching to a model with a larger context window",
       "why": "Fitting more files in one pass is the problem, not the cure. Give each file its own pass and add an integration pass."
      },
      {
       "move": "Add 'review every file with equal care' to the prompt, repeated at the end",
       "why": "An instruction does not change how much material competes in one pass. The fix is structural."
      },
      {
       "move": "Review the files in batches of five and merge the notes",
       "why": "Each batch improves, but issues that cross batches go unseen. Add a dedicated cross-file integration pass."
      },
      {
       "move": "Use adaptive decomposition for a structured task with known steps",
       "why": "It makes time and output depend on what each step finds, for no gain. A fixed pipeline is more reliable."
      },
      {
       "move": "Use a fixed pipeline for an open-ended investigation",
       "why": "It cannot respond to what it finds. Use an adaptive plan that re-prioritises as dependencies appear."
      },
      {
       "move": "Start writing tests for a legacy codebase file by file, in directory order",
       "why": "That ignores structure and impact. Map the code, find the high-impact areas, plan by priority, then adapt."
      }
     ]
    },
    {
     "title": "1.7 · Session state, resumption and forking",
     "video": [
      "Watch Lessons 1.6 and 1.7 (11 min) · this skill starts at 3:58",
      "https://youtu.be/EGyku36yqec?t=238"
     ],
     "w": null,
     "short": "A session keeps every tool result it ever saw, including ones that are now out of date. Resume when the context is still mostly valid, fork to compare alternatives from a sound baseline, and start a new session with a structured summary when the old results are stale.",
     "terms": [
      [
       "session",
       "one conversation with an agent that you can return to; its history holds the reasoning and every tool result"
      ],
      [
       "--resume <session-name>",
       "continues a specific named session with its full history"
      ],
      [
       "fork_session",
       "creates an independent branch from a session's analysis baseline; the original is unchanged"
      ],
      [
       "stale tool result",
       "a result that describes a file or system as it was, when it has since changed"
      ],
      [
       "stale context problem",
       "an agent reasoning from old results still in its history, alongside newer ones that contradict them"
      ],
      [
       "summary injection",
       "starting a new session and supplying a structured summary of findings that still hold"
      ],
      [
       "targeted re-analysis",
       "re-reading only the files that changed, and what depends on them, instead of everything"
      ]
     ],
     "scope": "Manage session state: resume named sessions with --resume, use fork_session for parallel exploration from a shared baseline, tell a resumed session which files changed, and choose a fresh session with an injected summary when prior tool results are stale.",
     "lesson": [
      "Long work, such as a multi-day review, a hard debugging job or extended research, builds up state. The session history holds the user's requests, the agent's reasoning and every tool result. A tool result is evidence from the moment it was captured: the file as it was when the agent read it. The file system and the transcript then change independently. Session management is the choice of what to do with that accumulated state, and there are three options.",
      "Resume continues a specific named session: --resume with the session name restores the whole conversation. Use it when the prior context is mostly still valid and you are following the same line of investigation. If a small, isolated change has happened since, resume and say so: name the files that changed and the conclusions that may be affected, and ask for a targeted re-read. Do not leave the agent to discover the change, and do not make it explore everything again. (Current CLI, as checked for our lesson: a session is named at start with --name or later with /rename, and --continue picks the most recent conversation in the directory; use the explicit name when several investigations could be 'the latest'.)",
      "Fork creates independent branches from a shared analysis baseline. After one analysis of a codebase, you can branch to compare two refactoring approaches or two testing strategies. Each branch has its own session and adds to its own conversation; neither sees the other's conclusions, and the original can still be resumed. Collect the outputs and compare them yourself. Fork is for divergence. For a single follow-up on the same investigation, resume. A session fork copies conversation history, not your working directory: if both branches will edit code, give them separate working trees. In the current SDK, fork_session is set together with resume.",
      "The stale context problem is the centre of this task statement. Suppose a reviewer spends Monday analysing a 60-file payroll service, and most of the findings rest on two core rule files. Overnight a developer rewrites those two files. On Tuesday the session is resumed. The old contents of the two files are still in the history as tool results. The agent recommends a fix that was made last night, or cites a function that no longer exists. Asked about one of the files, it answers sometimes from the old read and sometimes from a new one.",
      "Re-reading the changed files inside the resumed session helps, but it is not the most reliable answer when much of the earlier reasoning depended on them. A new read is added to the history; it does not replace the earlier message. Both versions remain and both can influence later answers, especially on questions that only touch the changed files indirectly. Forking does not help either, because a fork copies the same transcript, stale results included.",
      "The reliable choice is a new session with a structured summary. Carry over only what you can still support: the goal, the baseline revision, the findings that still hold, the list of changed files and the checks still pending. Mark conclusions that depended on the changed files for re-validation. The new session has no stale tool results. It reads the current versions of the changed files, follows any dependencies whose conclusions may have shifted, and combines the new findings with the preserved ones. The exam guide puts it plainly: starting a new session with a structured summary is more reliable than resuming with stale tool results.",
      "Targeted re-analysis is the efficiency half of the same idea. If two files of sixty changed, re-read those two and what depends on them. Throwing away every finding and re-exploring the whole codebase wastes work that is still valid. Widen the target only if a shared dependency turns out to have broader impact.",
      "Staleness is not only edited source files. A dependency upgrade or a changed API can invalidate old findings while the files look the same, and a long session can become so cluttered with irrelevant tool output that a clean start with a summary serves better. The test is always the same: is the evidence in the history still valid for the direction you want to go?"
     ],
     "tables": [
      {
       "cap": "Resume, fork or start fresh",
       "h": [
        "Situation",
        "Choose",
        "Why"
       ],
       "r": [
        [
         "Continuing yesterday's work; nothing changed",
         "--resume <session-name>",
         "The context is valid and the full history is useful"
        ],
        [
         "One small file changed; the rest holds",
         "Resume, name the file, ask for targeted re-analysis",
         "Most context is valid; the agent must be told what changed"
        ],
        [
         "Comparing two refactoring or testing approaches",
         "fork_session",
         "Independent branches from one shared baseline"
        ],
        [
         "Core files changed that most findings rest on",
         "New session with a structured summary",
         "Stale tool results would cause contradictions"
        ],
        [
         "Dependencies were upgraded",
         "New session with a structured summary",
         "Many findings may be invalid indirectly"
        ],
        [
         "Long session cluttered with irrelevant output",
         "New session with a structured summary",
         "A clean baseline restores focus"
        ]
       ]
      }
     ],
     "know": [
      "--resume <session-name> continues a specific prior conversation; use it when prior context is mostly valid.",
      "fork_session creates independent branches from a shared analysis baseline to explore divergent approaches.",
      "When resuming after code changes, tell the agent which files changed so it can do targeted re-analysis.",
      "A new session with a structured summary is more reliable than resuming with stale tool results.",
      "A resumed history keeps old tool results; a new read is added beside them, not in place of them.",
      "A fork inherits the transcript, stale results included, so it does not solve staleness.",
      "Targeted re-analysis of changed files beats full re-exploration.",
      "Symptoms of stale context: recommending fixes already made, citing code that no longer exists, contradictory answers about changed files."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q2--domain-1-the-refund-that-skipped-the-check"
     ],
     "traps": [
      {
       "move": "Resume after the core files changed and trust the newest read to replace the old one",
       "why": "The old results stay in the history and still influence answers. Start a new session with a structured summary and re-read the changed files."
      },
      {
       "move": "Fork the session to get a clean view of the changed files",
       "why": "A fork copies the transcript, stale results and all. Fork is for comparing approaches, not for clearing stale data."
      },
      {
       "move": "Start again and re-analyse the whole codebase so nothing stale survives",
       "why": "It repeats work that is still valid. Carry verified findings in a summary and re-analyse only what changed."
      },
      {
       "move": "Resume without mentioning that files changed",
       "why": "The agent reasons from what it read earlier. Name the changed files and ask for targeted re-analysis."
      },
      {
       "move": "Use fork_session to continue a single line of investigation",
       "why": "That splits one piece of work across sessions. Resume to continue; fork to diverge."
      },
      {
       "move": "Paste the entire old transcript into the new session as its summary",
       "why": "That carries the stale tool results across. Inject a structured summary of findings that still hold."
      }
     ]
    }
   ],
   "remember": [
    "tool_use continues, end_turn stops.",
    "Subagents know only their prompt.",
    "Must always hold: code, not a prompt.",
    "Stale results: fresh session plus summary."
   ]
  },
  {
   "id": "d2",
   "code": "D2",
   "title": "Tool design and MCP integration",
   "w": 18,
   "eps": "Lessons 2.1 to 2.5",
   "t": 1,
   "summary": "How an agent comes to pick the right tool and recover when one fails: descriptions the model can choose from, error responses that say what to do next, small role-scoped tool sets with the right tool_choice, MCP servers wired at the right scope, and the built-in tool that fits each job.",
   "links": [
    [
     "▶",
     "Watch Domain 2 overview ·Tool contracts, errors, scoping and MCP (11 min)",
     "https://youtu.be/LYwXRTEsmJI"
    ],
    [
     "▶",
     "Watch Lessons 2.1 and 2.3 · Tool interfaces, distribution and tool_choice (10 min)",
     "https://youtu.be/ISqMs35FzcM"
    ],
    [
     "▶",
     "Watch Lesson 2.2 · Structured error responses (8 min)",
     "https://youtu.be/Wuv38uT2NlY"
    ],
    [
     "▶",
     "Watch Lessons 2.4 and 2.5 · MCP servers and built-in tools (12 min)",
     "https://youtu.be/LxcBuF6cUhA"
    ],
    [
     "📘",
     "Study guide",
     "read.html?doc=ccar-f/domains/02-tool-design-and-mcp.md"
    ]
   ],
   "highlights": [
    "The description is how the model selects a tool. When two thin descriptions misroute, expand them first; examples, routers and merged tools come later, if at all.",
    "A failed tool call returns isError with a category, a retryable flag and a plain explanation. A query that ran and matched nothing is a success, not an error.",
    "Give each agent a few tools scoped to its role. For a frequent simple need, add one narrow cross-role tool and keep complex cases with the coordinator.",
    "Shared servers go in .mcp.json with ${VAR} for secrets; personal ones go in ~/.claude.json. Try a community server before building your own.",
    "Grep searches contents, Glob matches paths, Edit comes first, Read then Write is the fallback, and exploration goes step by step."
   ],
   "subs": [
    {
     "title": "2.1 · Tool interfaces and descriptions",
     "video": [
      "Watch Lessons 2.1 and 2.3 (10 min)",
      "https://youtu.be/ISqMs35FzcM"
     ],
     "w": null,
     "short": "The model chooses a tool by reading its description, so a thin description is a selection bug. Say what the tool does, what it takes, what it returns, where it stops and when to use its neighbour instead. Rename, split and a system-prompt review come after that.",
     "terms": [
      [
       "tool description",
       "the plain-language text the model reads to decide whether and how to call a tool; the main selection mechanism"
      ],
      [
       "misrouting",
       "the model calling the wrong one of two or more tools because their descriptions both fit the request"
      ],
      [
       "boundary statement",
       "a line in a description that says when not to use this tool and which tool to use instead"
      ],
      [
       "input/output contract",
       "the stated shape of what a tool accepts and what it returns"
      ],
      [
       "tool splitting",
       "replacing one generic tool with several purpose-specific tools, each with its own contract"
      ],
      [
       "tool renaming",
       "changing a name (and description) so it no longer overlaps with another tool, without touching the code behind it"
      ],
      [
       "keyword-sensitive instruction",
       "system-prompt wording that echoes a tool's subject and so pulls requests towards that tool"
      ],
      [
       "parameter provenance",
       "a note in the description saying where an argument must come from, such as the result of an earlier tool call"
      ]
     ],
     "scope": "Design tool interfaces the model can choose between reliably: descriptions that separate each tool's purpose, inputs, outputs and limits from its neighbours; renaming and splitting to remove overlap; and checking the system prompt for wording that overrides good descriptions.",
     "lesson": [
      "A tool is a function your code exposes, with a name, a description and an input schema. When Claude decides which tool to call, the description is what it reads. It is not optional metadata. With several tools on offer, a one-line description such as \"Looks up appointment details\" gives the model no way to tell that tool from a similar one.",
      "Take a vet clinic's booking agent with two tools, find_pet_record (\"Looks up pet details\") and find_appointment (\"Looks up appointment details\"). An owner asks whether Milo is due in on Thursday. Both descriptions fit, both tools accept a name, and the agent calls find_pet_record about a third of the time. This is misrouting. The model is working correctly on what it was given; what it was given does not separate the two tools.",
      "A description that selects reliably carries five things: the purpose in one unambiguous sentence; the inputs with their types, formats and which are required; example requests the tool handles well; edge cases and limits (what it does not return, what happens outside its range); and explicit boundaries against its neighbours. For find_appointment that means: takes a visit reference in the form V-12345 or an owner's phone number; returns date, time, vet and status for upcoming and past visits; use for any question about when a visit is or was; does not return medical history, for that use find_pet_record. Several sentences is normal. Current guidance (checked 4 December 2026) asks for at least three or four per tool.",
      "When names themselves overlap, rename. The exam guide's example is analyze_content sitting next to analyze_document with near-identical descriptions; renaming the first to extract_web_results, with a web-specific description, removes the overlap at the interface and leaves the implementation alone.",
      "When one tool does too many jobs, split it. A generic tool has a broad description, and a broad description fits many requests badly. The guide's example splits a generic analyze_document into extract_data_points, summarize_content and verify_claim_against_source, each with a defined input and output contract. At the clinic, manage_booking becomes book_visit, reschedule_visit and cancel_visit. The opposite move, consolidating several tools into one, is a legitimate design choice too, but it is a larger change and belongs to the question of tool count in task 2.3.",
      "Descriptions do not work alone. The system prompt is read alongside them, and wording there can create associations nobody intended. \"Always check the pet's record before proceeding\" makes any message that mentions a pet look like a job for find_pet_record, however well find_appointment is described. After changing descriptions, reread the system prompt for lines that name or echo a tool's subject, and rephrase them.",
      "A description can also say where an argument must come from. \"visit_id must be the id returned by find_appointment; do not construct one from the owner's message\" prevents invented identifiers at the point where the model decides, which a server-side check can only catch afterwards. Keep the server-side check as well.",
      "Order of fixes matters on the exam. When two tools in a small set are being confused because their descriptions are thin, the first step is to expand the descriptions: low effort, large effect, aimed at the cause. Few-shot examples in the system prompt add tokens and treat the symptom. A routing layer that parses the user's message and pre-selects a tool is over-engineered as a first step and replaces the model's language understanding with keyword matching. Merging the tools is a redesign. And know the limit: better descriptions fix a workable set in which two tools read alike. They do not rescue an agent that simply holds too many tools."
     ],
     "tables": [
      {
       "cap": "What a selectable description contains",
       "h": [
        "Element",
        "What it gives the model",
        "Clinic example"
       ],
       "r": [
        [
         "Purpose",
         "What the tool is for, unambiguously",
         "Finds a booked visit and its status"
        ],
        [
         "Inputs",
         "Types, formats, required and optional",
         "Visit reference V-12345 or owner phone number"
        ],
        [
         "Example requests",
         "The questions it answers well",
         "\"When is Milo's next visit?\""
        ],
        [
         "Edge cases and limits",
         "What it does not do or return",
         "No medical history; past visits up to two years"
        ],
        [
         "Boundaries",
         "When to use the neighbour instead",
         "For vaccinations and notes, use find_pet_record"
        ]
       ]
      },
      {
       "cap": "Misrouting: which fix, and when",
       "h": [
        "Fix",
        "Effort",
        "When it is the right answer"
       ],
       "r": [
        [
         "Expand both descriptions",
         "Low",
         "First step whenever thin or overlapping descriptions cause the confusion"
        ],
        [
         "Rename the tool",
         "Low",
         "The names themselves read alike"
        ],
        [
         "Split a generic tool",
         "Medium",
         "One tool covers several distinct jobs"
        ],
        [
         "Review the system prompt",
         "Low",
         "Descriptions are good and selection is still skewed towards one tool"
        ],
        [
         "Few-shot examples, a routing layer, merging tools",
         "Higher",
         "Not as a first step; they treat the symptom or add a component"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Thin versus selectable (tool definitions)",
      "text": "// Thin: both fit \"is Milo due in on Thursday?\"\n{ \"name\": \"find_pet_record\",  \"description\": \"Looks up pet details\" }\n{ \"name\": \"find_appointment\", \"description\": \"Looks up appointment details\" }\n\n// Selectable\n{\n  \"name\": \"find_appointment\",\n  \"description\": \"Finds a booked visit by visit reference (format V-12345) or by the owner's phone number. Returns date, time, vet and status for upcoming and past visits. Use for any question about when a visit is or was. Does NOT return medical history or vaccinations: use find_pet_record for those.\",\n  \"input_schema\": {\n    \"type\": \"object\",\n    \"properties\": {\n      \"visit_ref\":   { \"type\": \"string\", \"description\": \"Visit reference, e.g. V-12345\" },\n      \"owner_phone\": { \"type\": \"string\", \"description\": \"Owner's phone number, digits only\" }\n    }\n  }\n}"
     },
     "know": [
      "Tool descriptions are the primary mechanism the model uses for tool selection; minimal descriptions make selection among similar tools unreliable.",
      "A good description states purpose, input formats, example requests, edge cases and limits, and boundaries against similar tools.",
      "Ambiguous or overlapping descriptions cause misrouting; the first fix is to expand and differentiate them.",
      "Renaming removes overlap at the interface (analyze_content to extract_web_results) without changing the implementation.",
      "Splitting turns one generic tool into purpose-specific tools with defined input and output contracts (analyze_document into extract_data_points, summarize_content, verify_claim_against_source).",
      "Keyword-sensitive system-prompt instructions can override well-written descriptions; review the prompt after every description change.",
      "A description can state where a parameter's value must come from, which reduces invented arguments.",
      "Few-shot examples, a routing classifier and tool consolidation are not the first step for a description problem.",
      "Better descriptions do not fix a tool set that is too large; count the tools before choosing the fix."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q3--domain-2-the-look-alike-tools"
     ],
     "traps": [
      {
       "move": "Add several few-shot examples to the system prompt showing the right tool for each kind of request",
       "why": "That spends tokens on the symptom. The descriptions still do not separate the tools. Expand the descriptions first."
      },
      {
       "move": "Put a routing layer in front of the model that reads the message for keywords and pre-selects the tool",
       "why": "Over-engineered as a first step: it replaces the model's language understanding with keyword matching and adds a component to maintain. Fix the descriptions."
      },
      {
       "move": "Merge the two confused tools into one lookup tool that accepts any identifier",
       "why": "Consolidation can be a sound design, but it is a rebuild, not a first step, when the cause is two thin descriptions."
      },
      {
       "move": "Rewrite the descriptions and leave the system prompt as it was",
       "why": "A line such as \"always check the record first\" can still pull requests to one tool. Reread the prompt for wording that echoes a tool and rephrase it."
      },
      {
       "move": "Keep one generic tool with a long description listing everything it can do",
       "why": "A broad description fits many requests loosely. Split it into purpose-specific tools, each with its own contract."
      },
      {
       "move": "Rely on server-side validation alone to stop the model inventing an identifier",
       "why": "Validation catches the bad call after it is made. Say in the description where the value must come from, and keep the validation as a second layer."
      },
      {
       "move": "Rewrite all the descriptions when one agent holds eighteen tools and selection is poor",
       "why": "That is a tool-count problem, not a description problem. Distribute or consolidate the tools (task 2.3)."
      }
     ]
    },
    {
     "title": "2.2 · Structured error responses",
     "video": [
      "Watch Lesson 2.2 (8 min)",
      "https://youtu.be/Wuv38uT2NlY"
     ],
     "w": null,
     "short": "A failed tool call should tell the agent what kind of failure it was, whether sending the same call again can work, and what to do instead. The isError flag marks the result as a failure; category, retryable flag and a plain explanation carry the rest. A query that ran and found nothing is a success.",
     "terms": [
      [
       "isError",
       "the MCP flag on a tool result that tells the model the tool ran and failed, so the text is not read as data"
      ],
      [
       "protocol error",
       "a JSON-RPC error returned when the request itself is wrong (unknown tool, malformed call); no tool ran"
      ],
      [
       "tool execution error",
       "a normal tool result with isError true: the tool ran and something inside it failed"
      ],
      [
       "errorCategory",
       "application-level metadata naming the kind of failure: transient, validation, business or permission"
      ],
      [
       "isRetryable",
       "a boolean answering one question: will sending this exact call again work?"
      ],
      [
       "access failure",
       "the tool could not reach the data source, so it does not know whether the data exists"
      ],
      [
       "valid empty result",
       "the query ran successfully and matched nothing; a correct answer, not an error"
      ],
      [
       "local recovery",
       "a subagent retrying its own transient failures before involving the coordinator"
      ],
      [
       "partial results",
       "what did succeed, passed up alongside the failure so the coordinator can still decide"
      ]
     ],
     "scope": "Return tool failures in a form the agent can act on: the isError flag, a category (transient, validation, business, permission), a retryable flag and a human-readable description; separate access failures from valid empty results; and in multi-agent systems recover locally and propagate only what cannot be resolved, with partial results and what was attempted.",
     "lesson": [
      "When a tool call fails, the response decides whether the agent recovers sensibly or flails. A uniform message such as \"Operation failed\" carries no information: not what went wrong, not whether a retry could help, not what to try instead. The agent then guesses, and guesses usually mean retrying something that cannot succeed or escalating something that needed no escalation.",
      "MCP reports failure at two layers. A protocol error is a JSON-RPC error response: the tool name does not exist, the request is malformed, or the server itself has a fault. There is no result because no tool ran, and the fix lies in the client or the schema, not in the agent's recovery. A tool execution error is different: the tool was found and ran, and something failed inside it, such as a downstream service timing out or a business rule rejecting the request. The server returns an ordinary result with isError set to true and the detail in content. The model reads it and reasons about what to do. The isError flag is what stops the model treating \"could not reach the reservations system\" as if it were the reservation data.",
      "Execution errors fall into four categories, and each needs a different recovery. Transient errors (timeouts, service unavailable, rate limits) mean the request was fine and the system was briefly out of reach: retry after a delay. Validation errors (wrong format, missing field, out-of-range value) mean the arguments were wrong: correct them and call again. Business errors (a policy limit, a rule conflict) mean the request is technically valid and not allowed: do not retry, take another path, usually escalation. Permission errors (access denied, insufficient credentials) mean the caller is not allowed: escalate or use an identity that has access.",
      "MCP's result envelope defines only content, structuredContent and isError. The category, the retry flag and the explanation are metadata you add; the exam guide names them errorCategory, isRetryable and a human-readable description. The guide also asks for a retriable-false flag and a customer-friendly explanation on business rule violations, so the agent can tell the person why something cannot be done instead of saying only that it failed.",
      "Read isRetryable narrowly. It answers one question: will sending this same call again work? Only a transient error says yes. For the other three something must change first: the input, the request, or the caller. False therefore means \"not this call again\", not \"stop\". A hotel agent whose late-checkout waiver is refused because it exceeds the desk limit should not try again; it should explain the limit and hand the request to a duty manager. An agent that sent a booking reference in the wrong format should fix the format and call again by itself.",
      "The distinction this task statement turns on is between an access failure and a valid empty result. In an access failure the tool could not reach the source, so it does not know the answer; the data may exist. That is an error and needs a retry decision. In a valid empty result the query ran and matched nothing; that is a successful call whose answer is \"none found\". If a tool returns the same empty list in both cases, the agent cannot tell them apart. It retries a lookup that already worked, then escalates a question that had an answer. The fix is in the tool's response: isError false with a count of zero for the empty result, isError true with a transient category for the access failure.",
      "In multi-agent systems the rule is to recover locally and propagate selectively. A subagent handles its own transient failures with a bounded retry. It reports to the coordinator only what it could not resolve, and when it does it includes what it tried and the partial results it has: three of five sources answered, two timed out after two attempts each, here is what the three said. The coordinator can then decide whether to proceed, re-delegate or tell the user about the gap.",
      "Two anti-patterns bracket that rule. One is silent suppression: catching the failure and returning an empty result marked as success, which leaves the coordinator unable to tell \"found nothing\" from \"could not search\". The other is the opposite: ending the whole workflow because one call failed. Both force a decision on missing information. The same reasoning rules out a third habit, hiding long retry loops inside the tool so a customer-facing call hangs: a bounded retry inside the tool is fine, but it complements a structured error and does not replace it."
     ],
     "tables": [
      {
       "cap": "Four categories, four recoveries",
       "h": [
        "Category",
        "Typical causes",
        "isRetryable",
        "What the agent does"
       ],
       "r": [
        [
         "Transient",
         "Timeout, service unavailable, rate limit",
         "true",
         "Send the same call again after a delay"
        ],
        [
         "Validation",
         "Wrong format, missing field, out of range",
         "false",
         "Correct the input and call again"
        ],
        [
         "Business",
         "Policy limit, rule conflict",
         "false",
         "Take another path, usually escalation; explain why"
        ],
        [
         "Permission",
         "Access denied, insufficient credentials",
         "false",
         "Escalate or use an identity with access"
        ]
       ]
      },
      {
       "cap": "Could not look, or looked and found nothing",
       "h": [
        "",
        "Access failure",
        "Valid empty result"
       ],
       "r": [
        [
         "What happened",
         "The source could not be reached",
         "The query ran and matched nothing"
        ],
        [
         "isError",
         "true",
         "false"
        ],
        [
         "Does the data exist?",
         "Unknown",
         "No, for these criteria"
        ],
        [
         "Agent's next step",
         "Decide whether to retry",
         "Report \"none found\" and carry on"
        ]
       ]
      },
      {
       "cap": "The two MCP error layers",
       "h": [
        "Layer",
        "Trigger",
        "Shape",
        "Fix it in"
       ],
       "r": [
        [
         "Protocol error",
         "Unknown tool, malformed request, server fault",
         "JSON-RPC error with code and message; no result",
         "The client or the tool schema"
        ],
        [
         "Tool execution error",
         "The tool ran and failed inside",
         "Result with isError: true and detail in content",
         "The agent's recovery, guided by the metadata"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A business error and a valid empty result (MCP tool results)",
      "text": "// Business rule violation: do not retry, explain, escalate\n{\n  \"isError\": true,\n  \"content\": [{ \"type\": \"text\", \"text\": \"Late checkout fee waiver refused\" }],\n  \"structuredContent\": {\n    \"errorCategory\": \"business\",\n    \"isRetryable\": false,\n    \"description\": \"Waivers above the front-desk limit need a duty manager. Tell the guest this needs approval and hand over with the booking reference and the amount.\"\n  }\n}\n\n// Valid empty result: the search worked and found nothing\n{\n  \"isError\": false,\n  \"content\": [{ \"type\": \"text\", \"text\": \"No reservation matches that surname and arrival date. The search completed.\" }],\n  \"structuredContent\": { \"resultCount\": 0 }\n}"
     },
     "know": [
      "The MCP isError flag tells the agent that a tool call failed, so the model reasons about recovery instead of reading the text as data.",
      "Four categories: transient (timeouts, unavailability), validation (invalid input), business (policy violations), permission (access denied).",
      "Uniform errors such as \"Operation failed\" prevent appropriate recovery decisions.",
      "Structured metadata is errorCategory, an isRetryable boolean and a human-readable description; it prevents wasted retries.",
      "Business rule violations carry a not-retryable flag and a customer-friendly explanation so the agent can communicate properly.",
      "Only transient errors are retryable as sent. Not retryable means change something first, not abandon the task.",
      "An access failure needs a retry decision; a valid empty result is a successful query with no matches and must not be retried.",
      "Subagents recover locally from transient failures and propagate only unresolved errors, with partial results and what was attempted.",
      "Never return an empty result as success to hide a failure, and never end a whole workflow on one failed call.",
      "Protocol errors (unknown tool, malformed request) are a client or schema problem; the model's recovery works on execution errors."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q4--domain-2-the-empty-search"
     ],
     "traps": [
      {
       "move": "Raise the retry limit so the agent tries the empty lookup a few more times",
       "why": "An empty result from a successful query will be empty every time. The tool must mark it as a success with zero matches so the agent stops."
      },
      {
       "move": "Return \"Operation failed\" for every failure to keep the tool simple",
       "why": "Without a category, a retryable flag and a description the agent cannot tell a timeout from a policy refusal, so it cannot choose a recovery."
      },
      {
       "move": "Retry a refund or waiver that was refused for exceeding a policy limit",
       "why": "A business rule gives the same answer every time. Mark it not retryable, explain it in customer-friendly terms and route to an alternative such as escalation."
      },
      {
       "move": "Mark a validation error retryable because the agent can recover from it",
       "why": "Retryable asks whether the same call would work. It would not. The category tells the agent to correct the input and send a new call."
      },
      {
       "move": "Read isRetryable false as \"abandon the task\"",
       "why": "It means \"not this call again\". Validation errors are fixed by the agent; business and permission errors continue by another route."
      },
      {
       "move": "Have a subagent catch the timeout and return an empty list marked as success",
       "why": "The coordinator then cannot tell \"nothing found\" from \"could not search\". Return a structured error with what was tried and any partial results."
      },
      {
       "move": "Send every subagent failure straight up to the coordinator",
       "why": "Transient failures should be retried where they happen. Propagate only what local recovery could not resolve."
      },
      {
       "move": "Add a system-prompt rule telling the agent not to retry lookups",
       "why": "That hides the symptom and blocks retries that are justified. The tool's response has to distinguish an access failure from a valid empty result."
      }
     ]
    },
    {
     "title": "2.3 · Tool distribution and tool_choice",
     "video": [
      "Watch Lessons 2.1 and 2.3 (10 min) · this skill starts at 2:11",
      "https://youtu.be/ISqMs35FzcM?t=131"
     ],
     "w": null,
     "short": "The more tools an agent holds, the less reliably it picks the right one, and tools outside its role get misused. Give each agent a small set scoped to its job, constrain generic tools, add a narrow cross-role tool for a frequent simple need, and use tool_choice to guarantee a tool call or a first step.",
     "terms": [
      [
       "tool distribution",
       "the decision about which agent in a multi-agent system holds which tools"
      ],
      [
       "tool overload",
       "selection getting less reliable as the number of available tools grows"
      ],
      [
       "cross-specialisation misuse",
       "an agent using a tool that belongs to another role, such as a writing agent running its own searches"
      ],
      [
       "constrained alternative",
       "a narrower tool that replaces a generic one, such as load_document in place of fetch_url"
      ],
      [
       "scoped cross-role tool",
       "a deliberately limited version of another role's capability, given to an agent for a high-frequency simple need"
      ],
      [
       "tool_choice: auto",
       "the default; the model decides whether to call a tool or answer in text"
      ],
      [
       "tool_choice: any",
       "the model must call a tool and chooses which one"
      ],
      [
       "forced tool selection",
       "tool_choice {\"type\": \"tool\", \"name\": \"...\"}; the model must call that named tool"
      ],
      [
       "least privilege",
       "each agent and tool can do exactly what the role needs and nothing more"
      ]
     ],
     "scope": "Decide which agent holds which tools and how the model must treat them on a request: small role-scoped tool sets, constrained replacements for generic tools, scoped cross-role tools for high-frequency needs with complex cases routed through the coordinator, and tool_choice set to auto, any or a forced tool.",
     "lesson": [
      "Selection gets harder with every tool added. The exam guide's illustration is an agent given 18 tools instead of 4 or 5: the decision becomes more complex and the error rate rises. Treat the numbers as an illustration, not a limit. Current docs (checked 4 December 2026) place noticeable degradation at larger counts and offer tool search for big libraries; the principle is the same at any size.",
      "Relevance matters as much as count. An agent that holds tools outside its specialisation tends to use them. In a newsroom pipeline with a research agent, a document-analysis agent and a drafting agent, give the drafting agent a web search tool and it will start searching for itself instead of writing from the findings it was passed. That duplicates work, fills its context and sidesteps the checks the research agent applies. So restrict each subagent's tool set to its role. The coordinator typically holds the delegation tool and little else.",
      "Not every large tool set should be split by role. If many of the tools are variations of one job, splitting just moves the pile to another agent. Consolidate them into one tool whose parameter names the operation, for example a single transform tool with an enum of operations in place of a dozen near-identical ones. The model then chooses among a few tools and picks the operation inside the call. Nothing is lost, and current tool guidance recommends the same thing. Moving tools onto a second MCP server does not help at all: the model sees every connected server's tools as one flat list.",
      "Generic tools should be replaced with constrained ones where the role is narrow. A fetch_url tool can retrieve anything. A load_document tool that validates the address as a document can retrieve only what the document-analysis agent needs. The purpose is clearer in the description, the misuse is impossible rather than discouraged, and side effects are fewer. This is least privilege applied to tool design. Consolidation reduces how many tools there are; constraint reduces what a tool can reach. They do not conflict.",
      "Sometimes an agent needs another role's capability often. The naive design sends every such request to the coordinator, which delegates, waits and passes the answer back. Each trip costs round trips and latency, and for a simple lookup that is waste. The better pattern is a scoped cross-role tool: a deliberately limited version of the capability, handed directly to the agent that needs it, for the frequent simple case only. The guide's example is a verify_fact tool on the synthesis agent. Complex cases, those needing several sources or judgement, still go through the coordinator. Scope it in the schema, not just the description: if the tool accepts one claim and one already-collected source id, the agent cannot use it to run open searches.",
      "Here is that schema, and what strict mode will accept. The verify_fact tool takes two string properties, claim and source_id, where source_id carries a pattern such as ^SRC-[0-9]{4}$, both are required and additionalProperties is false, so a call can hold one claim and one already-collected source and nothing else: no query, no URL, no list. With strict: true the API holds Claude's input to that schema. Strict tool use supports enum, pattern and an array minItems of 0 or 1, but a schema sent as written with maxItems, maxLength, minimum or maximum is rejected with a 400 error (course notes; confirm at docs.claude.com). So 'one claim per call' is a single string field, not an array with maxItems: 1, and a limit the schema cannot express, such as how many checks one report may run, belongs in the code that executes the tool.",
      "tool_choice controls how the model treats the tools on a request. With auto, the default, the model decides whether to call a tool or reply in text; that suits ordinary conversation. With any, the model must call a tool and chooses which; use it when you need structured output and there are several possible schemas, for example an extraction step that must pick one of three document schemas and must never reply in prose. With a forced tool, {\"type\": \"tool\", \"name\": \"extract_metadata\"}, the model must call that tool; use it to guarantee a mandatory first step.",
      "Forced selection fixes the order of the first step only. Force extract_metadata on the first request, then process the following steps in later turns with auto so the model can choose among the enrichment tools. A prompt instruction saying \"always extract metadata first\" is a request the model may skip; the forced choice is a guarantee.",
      "The exam guide tests auto, any and forced selection for those jobs. Current docs (checked 4 December 2026) also list none, note that any and forced make the response begin with the tool call (no text first), and say that some newer models, and manual extended thinking on any model, reject any and forced selection with a 400 error; the documented route there is auto with strict tool use or structured outputs. Know that for real work. On the exam, answer with the guide's three."
     ],
     "tables": [
      {
       "cap": "Diagnose the tool set before choosing the fix",
       "h": [
        "What you see",
        "The fix"
       ],
       "r": [
        [
         "A workable set in which two tools read alike",
         "Sharpen the descriptions (task 2.1)"
        ],
        [
         "One agent holding tools for several different jobs",
         "Distribute by role: a small set per agent"
        ],
        [
         "Many tools that are variations of one job",
         "Consolidate into one tool with an enum or action parameter"
        ],
        [
         "A tool that can reach more than the role needs",
         "Replace it with a constrained alternative"
        ],
        [
         "A frequent, simple need for another role's capability",
         "A scoped cross-role tool; complex cases via the coordinator"
        ]
       ]
      },
      {
       "cap": "tool_choice settings",
       "h": [
        "Setting",
        "What the model must do",
        "Use it when"
       ],
       "r": [
        [
         "{\"type\": \"auto\"} (default)",
         "May call a tool or answer in text",
         "General operation where a conversational reply is sometimes right"
        ],
        [
         "{\"type\": \"any\"}",
         "Must call some tool; chooses which",
         "Structured output is required and there are several schemas"
        ],
        [
         "{\"type\": \"tool\", \"name\": \"...\"}",
         "Must call the named tool",
         "A mandatory first step; later turns return to auto"
        ]
       ]
      },
      {
       "cap": "What a strict tool schema can and cannot carry (course notes; confirm at docs.claude.com)",
       "h": [
        "Limit you want",
        "How to express it"
       ],
       "r": [
        [
         "A fixed set of values",
         "enum"
        ],
        [
         "An identifier format such as SRC-0042",
         "pattern"
        ],
        [
         "No extra fields",
         "additionalProperties: false"
        ],
        [
         "One claim per call",
         "A single string field, not an array with maxItems: 1 (maxItems is rejected with a 400)"
        ],
        [
         "A length or numeric range (maxLength, minimum, maximum)",
         "Rejected under strict mode; check it in the tool's code"
        ],
        [
         "How many checks a report may run",
         "Count in the code that runs the tool"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Force the first step, then hand control back",
      "text": "# Turn 1: metadata must come first\nfirst = client.messages.create(\n    model=MODEL_ID, max_tokens=1024, tools=tools, messages=messages,\n    tool_choice={\"type\": \"tool\", \"name\": \"extract_metadata\"},\n)\n# ...run the tool, append the assistant turn and the tool_result...\n\n# Later turns: the model picks among the enrichment tools\nnxt = client.messages.create(\n    model=MODEL_ID, max_tokens=1024, tools=tools, messages=messages,\n    tool_choice={\"type\": \"auto\"},\n)"
     },
     "know": [
      "Too many tools (the guide's example is 18 instead of 4-5) degrades selection reliability by increasing decision complexity.",
      "Agents with tools outside their specialisation tend to misuse them, such as a synthesis agent attempting web searches.",
      "Scoped tool access: each agent gets only the tools its role needs, with limited cross-role tools for specific high-frequency needs.",
      "Replace generic tools with constrained alternatives, such as load_document that validates document URLs in place of fetch_url.",
      "A scoped cross-role tool (verify_fact on the synthesis agent) handles the frequent simple case; complex cases still route through the coordinator.",
      "tool_choice auto lets the model answer in text; any guarantees a tool call; forced selection guarantees a specific tool.",
      "Use forced selection to make a specific tool run first (extract_metadata before enrichment), then handle later steps in follow-up turns.",
      "Use any when the model must return structured output from one of several schemas rather than conversational text.",
      "Variations of one job are consolidated into a parameterised tool; splitting the tools across more MCP servers changes nothing.",
      "Constrain a scoped tool in its schema, so the limit is structural rather than a request in the description.",
      "Under strict: true, enum, pattern and minItems of 0 or 1 work; maxItems, maxLength, minimum and maximum are rejected with a 400. Limits the schema cannot express go in the tool's code."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q3--domain-2-the-look-alike-tools"
     ],
     "traps": [
      {
       "move": "Give one agent all eighteen tools so it never has to hand work to another agent",
       "why": "Selection reliability falls as the set grows. Distribute tools by role into small sets."
      },
      {
       "move": "Give the drafting agent the search tools as well, in case it needs to look something up",
       "why": "Agents use tools they hold. It will research instead of writing. Keep search with the research role and add only a narrow scoped tool if a simple need is frequent."
      },
      {
       "move": "Route every simple verification through the coordinator to keep the roles pure",
       "why": "Each trip adds round trips and latency. A scoped cross-role tool handles the frequent simple case; only complex checks go through the coordinator."
      },
      {
       "move": "Give the synthesis agent the full web search toolset to cut the round trips",
       "why": "That over-provisions the agent and invites misuse. Give it a constrained tool for the simple case only: least privilege."
      },
      {
       "move": "Leave tool_choice on auto and tell the model in the prompt to always use the extraction tool",
       "why": "On auto the model may reply in text. The guide's answer is any to guarantee a tool call, or forced selection for a specific tool."
      },
      {
       "move": "Use tool_choice any to make sure extract_metadata runs before the enrichment tools",
       "why": "any guarantees some tool, not that one. Force the named tool on the first request, then continue with auto."
      },
      {
       "move": "Keep forced selection on for every turn of the conversation",
       "why": "The model would call the same tool each turn. Force only the mandatory first step and process the rest in follow-up turns."
      },
      {
       "move": "Hand a subagent a general fetch_url tool for loading reports",
       "why": "It can fetch anything. A constrained load_document that validates document addresses does the job and nothing else."
      }
     ]
    },
    {
     "title": "2.4 · MCP servers in Claude Code and agent workflows",
     "video": [
      "Watch Lessons 2.4 and 2.5 (12 min)",
      "https://youtu.be/LxcBuF6cUhA"
     ],
     "w": null,
     "short": "Shared MCP servers are configured in the project's .mcp.json, with ${VAR} expansion so no secret is committed; personal and experimental servers live in ~/.claude.json. All servers' tools are available together, resources expose catalogues so the agent need not explore, and a community server is the first choice for a standard integration.",
     "terms": [
      [
       "MCP server",
       "a program that exposes tools, resources and prompts to Claude over the Model Context Protocol"
      ],
      [
       ".mcp.json",
       "project-scoped MCP configuration in the repository root; version-controlled and shared with the team"
      ],
      [
       "~/.claude.json",
       "user-level configuration in the home directory; personal, not shared"
      ],
      [
       "environment variable expansion",
       "${VAR} (or ${VAR:-default}) in .mcp.json, replaced at load time with the value from each developer's environment"
      ],
      [
       "connection-time discovery",
       "tools from every configured server being listed when Claude connects, and all available together"
      ],
      [
       "MCP resource",
       "read-only content a server exposes, such as a schema or a documentation index, so the agent can see what exists"
      ],
      [
       "content catalogue",
       "a listing of what data is available: issue summaries, documentation hierarchy, database tables"
      ],
      [
       "community server",
       "an existing, maintained MCP server for a standard product, used instead of writing your own"
      ]
     ],
     "scope": "Integrate MCP servers into Claude Code and agents: project scope versus user scope, environment variable expansion for credentials, simultaneous access to all configured servers' tools, resources for content catalogues, detailed MCP tool descriptions so the agent does not default to built-in tools, and community servers before custom ones.",
     "lesson": [
      "An MCP server connects Claude to an outside system: a tracker, a database, an internal API. Where you configure it decides who gets it. Project scope is a .mcp.json file in the repository root. It is version-controlled, so everyone who clones the repository gets the same servers. Use it for shared team tooling. User scope is ~/.claude.json in your home directory. It is personal, never committed and not shared; use it for experimental servers and personal integrations.",
      "A logistics team whose developers all need the issue tracker and the shipment database puts both servers in .mcp.json. The one developer trialling a code-search server puts it in her own ~/.claude.json until it is worth proposing to the team. Configure the tracker in ~/.claude.json instead and every other developer simply does not have it, and nothing tells them why.",
      "Credentials do not go in the shared file. .mcp.json supports environment variable expansion: write ${GITHUB_TOKEN} and each developer's own token is substituted when the configuration loads. The file holds names, not values, so it is safe to commit; each person authenticates as themselves; rotating a token changes no file; and no secret enters the repository's history. A private repository is not a secret store. Current docs (checked 4 December 2026) allow expansion in command, args, env, url and headers, and a second form, ${VAR:-default}, which falls back to a default when the variable is unset. An unset ${VAR} with no default does not stop the rest of the configuration loading: Claude Code warns and carries on (course notes, checked 6 October 2026), so do not count on a missing token to fail visibly.",
      "An entry in .mcp.json takes one of two shapes, both in the code below. A remote server declares \"type\": \"http\" and a url (plus headers if it needs them). A local server declares a command and its args and talks over stdio, standard input and output. An entry with a url and no type is a configuration error: Claude Code reads it as a stdio server, skips it and tells you to add the type, so a teammate who copies only the address gets no tools from that server.",
      "Tools from all configured servers are discovered at connection time and are available to the agent simultaneously. There is no activation step and no single \"current\" server; within one task the agent can use the tracker's tools and the database's tools together. The cost is that every server adds to what the model must choose from, so connect what the work needs.",
      "MCP resources are for showing, tools are for acting. A resource exposes a content catalogue up front: issue summaries, a documentation hierarchy, a database schema. Without one, an agent discovers what exists by exploratory calls, listing tables and then describing each. With a schema resource it already knows and goes straight to the query it needs. Expose catalogues as resources; keep tools for queries and changes. Current state (course notes, checked 6 October 2026): the MCP specification calls resources application-driven. The server lists them, but the host application decides when one is attached to the model's context, so the agent sees a resource only when the host shows it; Claude Code does this through @server:resource mentions and a resource-listing tool. On the exam, keep the guide's framing: a resource exposes the catalogue up front so the agent skips exploratory calls.",
      "MCP tools compete with built-in tools for selection, and the description decides the contest. Built-in tools such as Grep are described in detail. If a more capable MCP tool arrives with \"Searches code\", the agent keeps using Grep. The fix is the one from task 2.1: describe the MCP tool's capabilities and outputs in detail, including when it is the better choice. Adding a system-prompt rule, or removing the built-in tool, is the wrong lever; the first is unreliable and the second breaks the work Grep still does well. Put the essentials first: Claude Code cuts a tool description that runs past its length limit, and the model sees only the text before the cut (course notes, checked 14 November 2026), so the first sentence should say what the tool does and when to prefer it.",
      "Build or use? For a standard integration such as Jira, GitHub or Slack, evaluate an existing community server first. It already covers the common operations, others maintain it, and it costs you no development time. Reserve a custom server for team-specific workflows, business logic that must live in the tool, or internal systems that nothing else covers. Scripting the service's REST API through Bash, or exporting its data to files, gives up discoverable tools and clean credential handling.",
      "The exam guide tests two scopes, project and user, and says tools are discovered at connection time and available at once. Current Claude Code docs (checked 4 December 2026) describe three scopes: local, the default, private to you in one project and stored in ~/.claude.json; project, in .mcp.json; and user, across all your projects, also in ~/.claude.json. When the same server is defined twice, local wins over project, which wins over user. Claude Code also uses tool search by default, loading a tool's full definition only when needed. On the exam, use the guide's framing: .mcp.json shared, ~/.claude.json personal."
     ],
     "tables": [
      {
       "cap": "Where a server is configured",
       "h": [
        "File",
        "Scope",
        "Shared?",
        "Put here"
       ],
       "r": [
        [
         ".mcp.json (project root)",
         "Project",
         "Yes, via version control",
         "Servers the whole team needs, with ${VAR} for tokens"
        ],
        [
         "~/.claude.json (home directory)",
         "User",
         "No",
         "Personal and experimental servers"
        ]
       ]
      },
      {
       "cap": "Resource or tool",
       "h": [
        "",
        "MCP resource",
        "MCP tool"
       ],
       "r": [
        [
         "Purpose",
         "Show what data exists",
         "Do something: query, create, update"
        ],
        [
         "Examples",
         "Issue summaries, documentation tree, database schema",
         "run_query, create_issue, update_status"
        ],
        [
         "Effect",
         "Fewer exploratory calls",
         "Actions and live lookups"
        ]
       ]
      },
      {
       "cap": "Build or use",
       "h": [
        "Situation",
        "Choice"
       ],
       "r": [
        [
         "Standard integration (Jira, GitHub, Slack)",
         "Evaluate a community server first"
        ],
        [
         "Team-specific workflow the community server cannot do",
         "Build a custom server"
        ],
        [
         "Proprietary internal system with no existing server",
         "Build a custom server"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Shared server, no committed secret (.mcp.json)",
      "text": "{\n  \"mcpServers\": {\n    \"tracker\": {\n      \"type\": \"http\",\n      \"url\": \"https://mcp.tracker.example/mcp\",\n      \"headers\": { \"Authorization\": \"Bearer ${TRACKER_TOKEN}\" }\n    },\n    \"shipments-db\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"shipments-mcp-server\"],\n      \"env\": { \"DATABASE_URL\": \"${SHIPMENTS_DATABASE_URL}\" }\n    }\n  }\n}"
     },
     "know": [
      "Project scope is .mcp.json (shared team tooling, version-controlled); user scope is ~/.claude.json (personal or experimental).",
      "Environment variable expansion in .mcp.json, such as ${GITHUB_TOKEN}, manages credentials without committing secrets.",
      "Tools from all configured MCP servers are discovered at connection time and available simultaneously.",
      "MCP resources expose content catalogues (issue summaries, documentation hierarchies, database schemas) and cut exploratory tool calls.",
      "Resources give visibility into data; tools perform actions.",
      "Enhance MCP tool descriptions with capabilities and outputs so the agent does not prefer a built-in tool such as Grep over a more capable MCP tool.",
      "Choose an existing community MCP server for standard integrations such as Jira; build custom only for team-specific workflows.",
      "A private repository does not make a committed token safe; every clone and the history carry it.",
      "Current docs add a local scope and precedence local, project, user; the exam guide's two-scope answer is the one to give.",
      "A remote server in .mcp.json needs \"type\": \"http\" plus url; a local one needs command and args (stdio). A url with no type is read as stdio and skipped.",
      "An unset ${VAR} with no default only produces a warning; the rest of the configuration still loads.",
      "Long tool descriptions are cut at a length limit in Claude Code, so put what the tool does and when to use it at the start."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q3--domain-2-the-look-alike-tools"
     ],
     "traps": [
      {
       "move": "Put the team's Jira server in ~/.claude.json so each developer can configure it",
       "why": "That file is personal and unshared; nobody else gets the server. Team-wide servers belong in .mcp.json in the project root."
      },
      {
       "move": "Paste the token into .mcp.json because the repository is private",
       "why": "Every clone and the history then carry the secret. Reference ${TOKEN} and let each developer set the value locally."
      },
      {
       "move": "Build a custom MCP server for Jira so it has exactly the endpoints the team wants",
       "why": "A standard integration has community servers. Evaluate those first and build only for workflows they cannot handle."
      },
      {
       "move": "Add a system-prompt rule, or remove Grep, so the agent uses the MCP search tool",
       "why": "The agent chooses from descriptions. Expand the MCP tool's description to explain what it does, what it returns and when it beats Grep."
      },
      {
       "move": "Let the agent call list and describe tools repeatedly to learn what data exists",
       "why": "Those are wasted exploratory calls. Expose the catalogue, such as the schema, as an MCP resource."
      },
      {
       "move": "Assume the agent can only use one MCP server at a time and must switch between them",
       "why": "All configured servers' tools are discovered at connection and available together."
      },
      {
       "move": "Commit an experimental server to .mcp.json to try it out",
       "why": "That pushes an untested server to the whole team. Trial it in your own ~/.claude.json first."
      },
      {
       "move": "Add the team's remote MCP server to .mcp.json with just its url, since the address is all it needs",
       "why": "Without \"type\": \"http\" Claude Code reads the entry as a stdio server, skips it and asks for the type. A remote entry needs type http and the url; a local one needs command and args."
      }
     ]
    },
    {
     "title": "2.5 · Built-in tools: Read, Write, Edit, Bash, Grep, Glob",
     "video": [
      "Watch Lessons 2.4 and 2.5 (12 min) · this skill starts at 5:40",
      "https://youtu.be/LxcBuF6cUhA?t=340"
     ],
     "w": null,
     "short": "Grep searches what files contain; Glob matches what files are called. Edit makes a targeted change by unique text match, with Read then Write as the fallback. Explore a codebase step by step from an entry point, and trace renamed exports before trusting a search.",
     "terms": [
      [
       "Grep",
       "content search: finds patterns inside files, such as function names, error messages or imports"
      ],
      [
       "Glob",
       "path matching: finds files by name, extension or directory pattern, such as **/*.test.tsx"
      ],
      [
       "Read",
       "loads a file's full contents into context"
      ],
      [
       "Write",
       "saves a complete file, new or replacing the old"
      ],
      [
       "Edit",
       "replaces one exact piece of text in a file; needs that text to be unique"
      ],
      [
       "Bash",
       "runs shell commands: tests, builds, git and other tooling"
      ],
      [
       "anchor text",
       "the exact string Edit looks for; if it appears more than once, Edit fails"
      ],
      [
       "incremental exploration",
       "Grep for an entry point, Read it, follow imports, and read only what each step justifies"
      ],
      [
       "wrapper or barrel module",
       "a module that re-exports a function, sometimes under a new name, so callers never mention the original"
      ]
     ],
     "scope": "Choose the right built-in tool: Grep for content, Glob for paths, Read and Write for whole files, Edit for targeted changes with Read plus Write as the fallback when the match is not unique; build understanding of a codebase incrementally; and trace function usage through wrapper modules.",
     "lesson": [
      "Claude Code and the Agent SDK ship six built-in tools for working with a codebase. Read loads a whole file. Write saves a whole file. Edit changes one piece of text. Bash runs commands. Grep searches inside files. Glob finds files by path. Each has one job, and the wrong choice costs time, context or both.",
      "The distinction tested most is Grep against Glob. Grep searches file contents for a pattern: every caller of calculateOvertime, the source of an error message, every file that imports a module. Glob matches file paths by naming pattern: **/*.test.tsx for the test files, src/payroll/**/*.ts for one area's TypeScript. A caller is text inside a file, so it is a Grep question. A test file is a naming convention, so it is a Glob question. Glob cannot find callers because a path says nothing about what the file calls. Prefer these tools to shell equivalents through Bash; they are purpose-built and their use is visible to permission rules.",
      "For changes, Edit is the default. You give it the exact existing text and the replacement, and it changes only that. It depends on the text being unique in the file. If the anchor appears three times, Edit cannot know which one you mean and fails. That is a safety feature. The exam guide's fallback is Read the full file, then Write the complete modified version. That always works, and it costs a whole file of context for what is often a one-line change, which is why it is the fallback and not the habit. Write also suits new files and genuine full rewrites.",
      "How you explore matters as much as which tool you use. Reading every file before you know what is relevant is the expensive mistake: a few hundred files fill the window with code unrelated to the task, and reasoning degrades. Build understanding incrementally. Grep for the entry point, such as the function name or the text of the error. Read the file that the search points to. Follow its imports and Read the next file only when the last one gives a reason. Grep again as new names appear.",
      "A payroll developer chasing a wrong overtime figure starts from the error text in the logs. One Grep finds the file that raises it. Reading that file shows it imports a rates module. Reading the rates module shows the faulty rounding. Three focused steps, three files in context, instead of the whole repository.",
      "Wrappers hide callers. A function is often defined in one module and re-exported by another, sometimes under a new name, through an index or barrel file. Files that import it under the new name never contain the original name, so a single Grep for the original misses them. Trace it properly: find the definition; Read the defining module and the wrappers to list every exported name; then Grep for each name across the codebase. The guide states this as identifying all exported names first, then searching for each.",
      "The same reasoning gives the sequence for a deprecation: Grep for the function name to find the callers; Glob for the test files that sit beside those callers by naming convention, because a test that reaches the function through its source module may never mention the function's name; then Grep again for any wrapper names. Starting with Glob finds nothing, because the function's name is not in any path.",
      "The exam guide tests Read then Write as the fallback when Edit cannot find unique anchor text. Current Claude Code also offers two cheaper moves that stay on Edit: widen the matched text with surrounding lines until it is unique, or use the replace-all option when every occurrence should change. In real work try those first. On the exam, the named fallback is Read plus Write, and Edit-first is the rule either way.",
      "A version note to recognise, not to answer with. Current state (course notes, checked 14 October 2026): on macOS, Linux and WSL, current Claude Code leaves Glob and Grep out of the default tool set and searches with find and grep through the Bash tool instead; naming Grep and Glob in --tools or --allowedTools when the session starts brings them back. The exam guide lists them as built-in tools, so on the exam treat Grep and Glob as built-in."
     ],
     "tables": [
      {
       "cap": "Which built-in tool",
       "h": [
        "You need to…",
        "Tool",
        "Why"
       ],
       "r": [
        [
         "Find every caller of a function",
         "Grep",
         "A call is text inside files"
        ],
        [
         "Find where an error message comes from",
         "Grep",
         "The message is file content"
        ],
        [
         "Find all test files (**/*.test.tsx)",
         "Glob",
         "It is a naming pattern in the path"
        ],
        [
         "Understand one file",
         "Read",
         "Loads the full contents"
        ],
        [
         "Change one line",
         "Edit",
         "Targeted change by unique text match"
        ],
        [
         "Change text that appears several times, where Edit cannot match uniquely",
         "Read, then Write",
         "The fallback when no unique anchor exists"
        ],
        [
         "Create a new file",
         "Write",
         "Saves a complete file"
        ],
        [
         "Run the tests or a build",
         "Bash",
         "Executes commands"
        ]
       ]
      },
      {
       "cap": "Exploring a codebase",
       "h": [
        "Incremental (do this)",
        "Everything up front (avoid)"
       ],
       "r": [
        [
         "Grep for the entry point",
         "Read every source file first"
        ],
        [
         "Read the file the search found",
         "Context fills with unrelated code"
        ],
        [
         "Follow imports; read only what the last step justifies",
         "Earlier findings get squeezed out"
        ],
        [
         "Grep again for new and re-exported names",
         "Indirect callers still missed"
        ]
       ]
      }
     ],
     "know": [
      "Grep is for content search: function names, error messages, import statements.",
      "Glob is for file path pattern matching: names and extensions, such as **/*.test.tsx.",
      "Read and Write are full-file operations; Edit is a targeted modification using unique text matching.",
      "When Edit fails because the text is not unique, the guide's fallback is Read the file then Write the modified version.",
      "Edit comes first; Read plus Write for every change wastes context.",
      "Build understanding incrementally: Grep to find entry points, Read to follow imports and trace flows; do not read all files up front.",
      "To trace usage across wrapper modules, identify all exported names first, then search for each name across the codebase.",
      "Callers by Grep, their sibling tests by Glob, wrapper names by Grep again.",
      "Bash runs commands; prefer the purpose-built search tools to shell equivalents."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q4--domain-2-the-empty-search"
     ],
     "traps": [
      {
       "move": "Glob for *calculateOvertime* to find every caller of the function",
       "why": "Glob matches paths, not contents. Callers are text inside files: use Grep."
      },
      {
       "move": "Grep for .test.tsx to collect the test files",
       "why": "It may catch mentions, but path patterns are Glob's job. Use Glob with **/*.test.tsx."
      },
      {
       "move": "Read all the source files first so the whole codebase is understood before starting",
       "why": "That fills the context with unrelated code. Grep for the entry point, then Read only what each step justifies."
      },
      {
       "move": "Use Read then Write for every modification because it never fails",
       "why": "It spends a whole file of context on small changes. Try Edit first; Read plus Write is the fallback."
      },
      {
       "move": "Keep retrying the same Edit after it fails on a non-unique match",
       "why": "The same anchor fails every time. The guide's fallback is Read the file and Write the corrected version."
      },
      {
       "move": "Grep once for the original function name and treat the result as the full caller list",
       "why": "Callers that import a renamed re-export never mention the original name. List every exported name, then Grep for each."
      },
      {
       "move": "Start a deprecation by Globbing for the function name, then Grep the results",
       "why": "The function's name is not in any path, so Glob finds nothing. Grep for callers first, then Glob for their test files."
      }
     ]
    }
   ],
   "remember": [
    "The description selects the tool.",
    "Empty is not failed; retry only transient.",
    "Few tools, scoped to the role.",
    "Grep contents, Glob paths, Edit first."
   ]
  },
  {
   "id": "d3",
   "code": "D3",
   "title": "Claude Code configuration and workflows",
   "w": 20,
   "eps": "Lessons 3.1 to 3.6",
   "t": 2,
   "summary": "Where each instruction lives and when it loads: the CLAUDE.md levels, commands and skills, path-scoped rules, plan mode against direct execution, how to refine a result with evidence, and running Claude Code inside a CI pipeline.",
   "links": [
    [
     "▶",
     "Watch Lessons 3.1 to 3.3 · CLAUDE.md, commands and skills, path rules (26 min)",
     "https://youtu.be/FsKOIbR1WzM"
    ],
    [
     "▶",
     "Watch Lessons 3.4 to 3.6 · Plan mode, iterative refinement and CI/CD (30 min)",
     "https://youtu.be/0i9JsoRGhE8"
    ],
    [
     "📘",
     "Study guide",
     "read.html?doc=ccar-f/domains/03-claude-code-configuration.md"
    ]
   ],
   "highlights": [
    "Inside the repository is shared through git. Under your home directory is yours alone. The same rule covers CLAUDE.md, commands, skills and rules.",
    "CLAUDE.md is always loaded and advisory. A skill loads on demand. A hook or a permission rule is what enforces.",
    "One file type spread across many folders needs a glob in .claude/rules/, not a CLAUDE.md in every folder.",
    "Open task: plan mode. Closed task: direct execution. If the requirement already states the complexity, plan from the start.",
    "In CI: -p so the job cannot hang, JSON with a schema so a script can read it, and a separate session to review."
   ],
   "subs": [
    {
     "title": "3.1 · CLAUDE.md hierarchy, scope and modular files",
     "video": [
      "Watch Lessons 3.1 to 3.3 (26 min)",
      "https://youtu.be/FsKOIbR1WzM"
     ],
     "w": null,
     "short": "CLAUDE.md is read at three levels: user (only you), project (the whole team, through git) and directory (one folder). Put each instruction at the level of the people who need it, split large files with @ imports and .claude/rules/, and use /memory to see what a session loaded.",
     "terms": [
      [
       "CLAUDE.md",
       "a Markdown file of instructions that Claude Code reads at the start of a session"
      ],
      [
       "user level",
       "~/.claude/CLAUDE.md in your home directory; applies to you in every project and is never in version control"
      ],
      [
       "project level",
       "CLAUDE.md at the repository root or .claude/CLAUDE.md; committed, so everyone who clones or pulls gets it"
      ],
      [
       "directory level",
       "a CLAUDE.md inside a subfolder; applies when working in that folder"
      ],
      [
       "@ import",
       "a line that is @ followed by a file path; the named file is pulled into the CLAUDE.md that references it"
      ],
      [
       ".claude/rules/",
       "a folder of topic-specific rule files used instead of one large CLAUDE.md"
      ],
      [
       "/memory",
       "the command the exam guide uses to check which memory files are loaded; it reports and loads nothing"
      ],
      [
       "CLAUDE.local.md",
       "a personal, usually git-ignored file beside a CLAUDE.md for your own notes on that project (current docs)"
      ]
     ],
     "scope": "Configure CLAUDE.md files with the right hierarchy, scope and modular organisation: user, project and directory levels, what is and is not shared through version control, @ imports, topic files in .claude/rules/, and /memory for diagnosis.",
     "lesson": [
      "A CLAUDE.md file holds standing instructions, and its location decides who receives them. The user-level file sits in your home directory at ~/.claude/CLAUDE.md. It follows you into every project and nobody else ever sees it, because it is outside every repository. The project-level file sits in the repository, either as CLAUDE.md at the root or as .claude/CLAUDE.md, and both locations are valid. It is committed, so every developer who clones or pulls gets it without doing anything. A directory-level file is a CLAUDE.md inside a subfolder, and it applies to work in that folder.",
      "Match the level to the audience. Personal taste goes at user level: a liking for short answers, a private scratch folder. Standards the whole team must follow go at project level: naming, error handling, testing requirements, the review checklist. Conventions that belong to one package and would be noise elsewhere go in that package's folder. The most tested fault in this task statement is a mismatch: a team standard kept at user level.",
      "The symptom is always the same. Claude follows the conventions for someone who has been on the team for months and produces inconsistent work for someone who joined last week, on the same repository and the same branch. Nothing is broken in the tool. The conventions were written into the first person's home directory, version control never carried them, and the new starter's sessions never had them. The fix is to move those instructions into the project-level file and commit it.",
      "Large files are hard to maintain, and two mechanisms keep them modular. The first is the @ import: a line made of @ and a path, such as @./standards/logging.md, which pulls that file in. A package's CLAUDE.md can import only the standards its maintainers know are relevant, so a shared standard lives in one place and is not copied. The exam guide names this the @import syntax; in the file you write @ followed by the path. The second mechanism is the .claude/rules/ folder, where each topic has its own file, for example testing.md, api-conventions.md and deployment.md, instead of one monolithic file.",
      "Be clear about what each mechanism changes. An import tidies the source, but the imported text still loads with the file that names it, so the session carries the same amount. A rule file with no frontmatter also loads in every session. Only a rule file with a paths field loads conditionally, and that is task statement 3.3.",
      "When behaviour differs between sessions or between developers, check what was loaded before changing any wording. The exam guide tests /memory for this: it shows which memory files are loaded so you can see that a file is missing or that an unexpected one is present. It is a diagnostic. It does not load, reload or activate anything; files load by their level and location. Current docs (checked 4 December 2026) also describe /context, which lists the memory files loaded at launch. On the exam, the answer is /memory.",
      "Current docs add detail that explains several distractors. All applicable files are joined into the context, broadest scope first, and nothing declares a winner when two instructions contradict each other. CLAUDE.md shapes behaviour but is not a hard enforcement layer. A rule that must hold on every run, such as a blocked path or a required formatter, belongs in settings.json permissions or a hook, which the client enforces whatever the model decides. The two systems differ in exactly this way: settings.json has a strict precedence chain, managed policy over local over project over user, with managed always winning, while CLAUDE.md files are concatenated and a contradiction may resolve either way. So an option claiming that the more specific CLAUDE.md wins, or that user level overrides project level, is wrong; move the rule into settings.json or a hook. When a hook carries the rule, its matcher names the tool or tools (Edit|Write), and an optional if field uses permission-rule syntax, Tool(specifier), to match the tool and its arguments together: Edit(src/**) runs the hook only for files under src/, Edit(*.ts) only for TypeScript files, and with no if field the hook runs on every call the matcher accepts (course notes; confirm at code.claude.com). After /compact, the project-root file is read again from disk, while subfolder files and path-scoped rules return only when a matching file is next touched."
     ],
     "tables": [
      {
       "cap": "Which level for which instruction",
       "h": [
        "Level",
        "Location",
        "Shared through git?",
        "Use it for"
       ],
       "r": [
        [
         "User",
         "~/.claude/CLAUDE.md",
         "No",
         "Your own preferences in every project"
        ],
        [
         "Project",
         "CLAUDE.md at the root, or .claude/CLAUDE.md",
         "Yes",
         "Team standards every developer must get"
        ],
        [
         "Directory",
         "CLAUDE.md in a subfolder",
         "Yes",
         "Conventions for one package only"
        ],
        [
         "Topic files",
         ".claude/rules/*.md",
         "Yes",
         "One focused file per topic instead of a monolith"
        ]
       ]
      },
      {
       "cap": "Two systems, two conflict rules",
       "h": [
        "",
        "CLAUDE.md files",
        "settings.json"
       ],
       "r": [
        [
         "What happens to several files",
         "Joined into the context, broadest scope first",
         "Merged by precedence"
        ],
        [
         "Who wins a contradiction",
         "Nobody is guaranteed to; either may be followed",
         "Managed policy, then local, then project, then user"
        ],
        [
         "Use it for",
         "Guidance the model weighs",
         "Rules the client must enforce (permissions; hooks)"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A project CLAUDE.md that imports its standards",
      "text": "# CLAUDE.md (repository root, committed)\n\nThis service tracks parcels. Run tests with: npm test\n\nShared standards:\n\n@./standards/naming.md\n@./standards/error-handling.md\n\n# packages/api/CLAUDE.md imports only what the API needs:\n# @../../standards/rest-conventions.md"
     },
     "know": [
      "Three levels: user (~/.claude/CLAUDE.md), project (root CLAUDE.md or .claude/CLAUDE.md), directory (a CLAUDE.md in a subfolder).",
      "User-level instructions apply only to that user and are never shared through version control.",
      "New team member, same repository, conventions ignored: the instructions are at user level. Move them to project level.",
      "An @ import references another file so a CLAUDE.md stays modular; each package imports only the standards relevant to it.",
      ".claude/rules/ holds topic files such as testing.md, api-conventions.md and deployment.md as an alternative to one large file.",
      "/memory verifies which memory files are loaded and helps diagnose behaviour that differs across sessions. It loads nothing.",
      "Imports and unscoped rule files do not reduce context. Only path-scoped rules load conditionally.",
      "CLAUDE.md is guidance. A rule that must always hold goes in settings.json permissions or a hook.",
      "Contradicting instructions in two files have no guaranteed winner; remove the contradiction instead of relying on order.",
      "settings.json precedence: managed policy > local > project > user, managed always wins. CLAUDE.md has no precedence, so move a rule that must win into settings or a hook."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q5--domain-3-the-conventions-that-stayed-at-home"
     ],
     "traps": [
      {
       "move": "Tell the new developer to run /memory so the configuration loads",
       "why": "/memory only reports what is loaded. The conventions are in a colleague's user-level file, which git never shared. Move them to the project-level CLAUDE.md."
      },
      {
       "move": "Ask every developer to copy the team standards into their own ~/.claude/CLAUDE.md",
       "why": "That creates one drifting copy per person and still misses the next starter. Team standards belong in the committed project file."
      },
      {
       "move": "Put a CLAUDE.md in every folder to cover a convention that applies across the codebase",
       "why": "A directory file is bound to its folder. A project-wide convention goes at project level, and a file-type convention goes in a path-scoped rule."
      },
      {
       "move": "Split a huge CLAUDE.md into @ imports to cut the tokens each session uses",
       "why": "Imported files still load with the file that references them. Imports help maintenance. To load less, scope rules by path."
      },
      {
       "move": "Rely on the more specific CLAUDE.md to override the broader one when they disagree",
       "why": "Files are joined, not ranked, and a contradiction may be resolved either way. Remove the conflict, or enforce the rule in settings or a hook."
      },
      {
       "move": "Write 'never edit files in /migrations' in CLAUDE.md as the safeguard",
       "why": "CLAUDE.md is advice the model usually follows. A rule that must hold on every run needs a permission deny rule or a hook."
      },
      {
       "move": "Keep everything in one long root CLAUDE.md under headings",
       "why": "It becomes hard to maintain and every session carries all of it. Use topic files in .claude/rules/ and imports per package."
      },
      {
       "move": "Rely on the user-level CLAUDE.md to override the project-level one for your own sessions",
       "why": "CLAUDE.md files are joined, not ranked: neither user nor project is guaranteed to win a contradiction. Precedence exists only in settings.json (managed > local > project > user), so a rule that must win goes there or in a hook."
      }
     ]
    },
    {
     "title": "3.2 · Custom slash commands and skills",
     "video": [
      "Watch Lessons 3.1 to 3.3 (26 min) · this skill starts at 11:08",
      "https://youtu.be/FsKOIbR1WzM?t=668"
     ],
     "w": null,
     "short": "Commands and skills in the repository are shared through git; the same folders under your home directory are personal. A skill's frontmatter can isolate its output (context: fork), limit its tools (allowed-tools) and ask for its argument (argument-hint). Skills are on demand; CLAUDE.md is always loaded.",
     "terms": [
      [
       "slash command",
       "a saved prompt you run by typing /name; a flat Markdown file whose filename is the command name"
      ],
      [
       "skill",
       "a folder holding a SKILL.md with instructions for one workflow, plus optional supporting files"
      ],
      [
       "project scope",
       ".claude/commands/ or .claude/skills/ inside the repository; version-controlled and shared"
      ],
      [
       "user scope",
       "~/.claude/commands/ or ~/.claude/skills/; personal and not shared"
      ],
      [
       "frontmatter",
       "the block of settings between --- lines at the top of SKILL.md"
      ],
      [
       "context: fork",
       "runs the skill in an isolated sub-agent context so its output stays out of the main conversation"
      ],
      [
       "allowed-tools",
       "the exam guide: restricts the tools available while the skill runs"
      ],
      [
       "argument-hint",
       "the exam guide: prompts the developer for the required parameter when the skill is invoked without one"
      ]
     ],
     "scope": "Create and configure custom slash commands and skills: project scope against user scope, SKILL.md frontmatter (context: fork, allowed-tools, argument-hint), personal variants, and the choice between a skill and CLAUDE.md.",
     "lesson": [
      "Scope works exactly as it does for CLAUDE.md. A command file in .claude/commands/ inside the repository is committed, so every developer has it after a clone or a pull. A command file in ~/.claude/commands/ is yours alone. If a team wants one /review command that runs its standard checklist for everyone, the file goes in the project folder. Writing the checklist into CLAUDE.md does not create a command, and a commands array in a configuration file is not a mechanism that exists.",
      "Skills live in .claude/skills/, one folder per skill, with a SKILL.md file inside as the entry point. The folder name is the skill name. A loose Markdown file placed directly in .claude/skills/ creates nothing. Current docs (checked 4 December 2026) treat commands and skills as one system: a file in .claude/commands/ is the older format and still works, and the skills format adds supporting files and lets Claude load a skill by matching its description.",
      "The exam guide names three frontmatter options. The first is context: fork. A skill that runs inline puts everything it produces into the main conversation. For a codebase analysis that prints long file listings, or a brainstorm that generates and rejects ten alternatives, that output crowds the context and weakens later answers. With context: fork the skill runs in an isolated sub-agent context, and only its result comes back.",
      "The second is allowed-tools. The exam guide describes it as restricting tool access during the skill's execution, for example limiting a skill to file write operations so that it cannot take a destructive action, or limiting an analysis skill to reading. The third is argument-hint, which the guide describes as prompting the developer for required parameters when they invoke the skill without arguments, such as the module path to analyse.",
      "Know the gap between the guide and the product, because it explains wording you may see. Current docs (checked 4 December 2026) say allowed-tools lists tools Claude can use without asking permission while the skill is active, and argument-hint is the hint shown during autocomplete. In current Claude Code the way to take tools away is disallowed-tools or permission deny rules. The docs also list description, which is what Claude matches a request against. On the exam, answer with the guide's wording: allowed-tools restricts, argument-hint prompts.",
      "The choice between a skill and CLAUDE.md is a choice about timing. CLAUDE.md is always loaded, so it suits universal standards that apply to every task. A skill is invoked on demand, so it suits a task-specific workflow: a release check, a migration procedure, an incident write-up. Put a workflow in CLAUDE.md and every unrelated session pays for it. Put an always-on convention in a skill and it is absent until someone invokes it.",
      "To adapt a team skill for yourself without affecting anyone, create a personal variant under ~/.claude/skills/ with a different name. A different name avoids clashing with the shared one. Names do clash in two documented ways: when a skill and a file in .claude/commands/ share a name, the skill wins; and a personal skill with the same name as the team skill overrides the team version for the developer who made it, so that person silently stops running the shared workflow. A new name is what keeps the variant separate. Editing the project copy changes the workflow for the whole team, which is rarely what a personal preference should do."
     ],
     "tables": [
      {
       "cap": "Where a command or skill goes",
       "h": [
        "Need",
        "Location",
        "Scope"
       ],
       "r": [
        [
         "A command the whole team gets on clone",
         ".claude/commands/<name>.md",
         "Project, shared through git"
        ],
        [
         "A configurable team workflow",
         ".claude/skills/<name>/SKILL.md",
         "Project, shared through git"
        ],
        [
         "A command only you use",
         "~/.claude/commands/<name>.md",
         "User, not shared"
        ],
        [
         "Your own variant of a team skill",
         "~/.claude/skills/<other-name>/SKILL.md",
         "User, not shared"
        ],
        [
         "A standard that applies to every task",
         "CLAUDE.md or .claude/rules/",
         "Always loaded"
        ],
        [
         "A skill and a command, or a personal and a team skill, with the same name",
         "The skill beats the command; the personal skill overrides the team one for its owner",
         "Avoid: give a variant its own name"
        ]
       ]
      },
      {
       "cap": "The three frontmatter options in the exam guide",
       "h": [
        "Option",
        "Effect (exam guide)",
        "Typical use"
       ],
       "r": [
        [
         "context: fork",
         "Isolated sub-agent context; output does not pollute the main session",
         "Verbose analysis, exploratory brainstorming"
        ],
        [
         "allowed-tools",
         "Restricts tool access during the skill",
         "Read-only analysis; write-only generation with no shell"
        ],
        [
         "argument-hint",
         "Prompts for the required parameter when none is given",
         "A skill that needs a path, an id or a name"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A skill that analyses a module in isolation (.claude/skills/map-module/SKILL.md)",
      "text": "---\ndescription: Map one module's structure, dependencies and risks\ncontext: fork\nallowed-tools: Read, Grep, Glob\nargument-hint: [module-path]\n---\n\nMap the module at $ARGUMENTS.\nList its entry points, what it imports and what imports it.\nReturn a summary of no more than 30 lines."
     },
     "know": [
      ".claude/commands/ is project-scoped and shared through version control; ~/.claude/commands/ is personal.",
      "Skills live in .claude/skills/<name>/SKILL.md; the three tested frontmatter options are context: fork, allowed-tools and argument-hint.",
      "context: fork runs the skill in an isolated sub-agent context so verbose or exploratory output stays out of the main conversation.",
      "allowed-tools (exam guide): restricts tool access during the skill, for example to prevent destructive actions.",
      "argument-hint (exam guide): prompts the developer for required parameters when the skill is invoked without arguments.",
      "Skill: on-demand, task-specific workflow. CLAUDE.md: always-loaded, universal standards.",
      "A personal variant goes in ~/.claude/skills/ under a different name so teammates are unaffected.",
      "Same name: a skill beats a command, and your personal skill shadows the team skill for you only. Give a variant its own name.",
      "A team command must be in the repository; a file in a home directory reaches nobody else.",
      "Current docs describe allowed-tools as pre-approval and argument-hint as an autocomplete hint; answer the exam with the guide's wording."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q5--domain-3-the-conventions-that-stayed-at-home"
     ],
     "traps": [
      {
       "move": "Create the team's /review command in ~/.claude/commands/ and ask everyone to copy it",
       "why": "User-scoped commands are personal and not in version control. Put it in .claude/commands/ in the repository so a clone delivers it."
      },
      {
       "move": "Write the review checklist into the root CLAUDE.md so it is always available",
       "why": "CLAUDE.md holds always-on context and defines no command. The checklist would load in every unrelated session. Make it a command or a skill."
      },
      {
       "move": "Let a verbose codebase-analysis skill run inline in the main conversation",
       "why": "Its listings and excerpts fill the context and degrade later answers. Add context: fork so it runs in isolation and returns a summary."
      },
      {
       "move": "Put the team's naming conventions in a skill",
       "why": "A skill is absent until invoked. Conventions that apply to every edit must be always loaded: CLAUDE.md or .claude/rules/."
      },
      {
       "move": "Edit the shared project skill to suit your own way of working",
       "why": "That changes it for every teammate. Create a personal variant in ~/.claude/skills/ with a different name."
      },
      {
       "move": "Add an instruction in the skill body saying 'do not modify files'",
       "why": "That is a request. The exam guide's mechanism for limiting what a skill can do is allowed-tools in the frontmatter."
      },
      {
       "move": "Register commands in a .claude/config.json file with a commands array",
       "why": "No such mechanism exists. Commands are Markdown files in a commands folder; skills are folders with a SKILL.md."
      }
     ]
    },
    {
     "title": "3.3 · Path-specific rules",
     "video": [
      "Watch Lessons 3.1 to 3.3 (26 min) · this skill starts at 16:28",
      "https://youtu.be/FsKOIbR1WzM?t=988"
     ],
     "w": null,
     "short": "A rule file in .claude/rules/ can carry YAML frontmatter with a paths field of glob patterns, so it loads only for matching files. That keeps irrelevant rules out of context and lets one file cover a file type scattered across many folders.",
     "terms": [
      [
       "path-specific rule",
       "a file in .claude/rules/ that loads only when Claude works on files matching its paths patterns"
      ],
      [
       "YAML frontmatter",
       "the settings block between --- lines at the top of the rule file"
      ],
      [
       "paths",
       "the frontmatter field listing the glob patterns that activate the rule"
      ],
      [
       "glob pattern",
       "a pattern describing a set of file paths, such as terraform/**/* or **/*.test.tsx"
      ],
      [
       "**",
       "the part of a glob that matches across any number of folder levels"
      ],
      [
       "co-located tests",
       "test files stored beside the source files they test, so they are spread through the codebase"
      ],
      [
       "conditional loading",
       "bringing a rule into context only when it is relevant, which saves tokens and avoids interference"
      ]
     ],
     "scope": "Apply path-specific rules for conditional convention loading: .claude/rules/ files with YAML frontmatter paths globs, why they load only for matching files, and when they beat a directory-level CLAUDE.md.",
     "lesson": [
      "The root CLAUDE.md loads in every session. A directory-level CLAUDE.md covers one folder. Neither handles a common case well: a convention that belongs to a kind of file, wherever that file sits. Path-specific rules handle it. A rule file in .claude/rules/ starts with YAML frontmatter whose paths field lists glob patterns, and the rule loads only when Claude is working on a file that matches.",
      "The first benefit is relevance. A rule about database migrations has nothing to say while someone edits a stylesheet. If it sat in the root file it would be in the context anyway, using tokens and competing for attention with the rules that do apply. Scoped by path, it stays out until a migration file is touched. In a large project with many kinds of convention, this keeps each session's context small and on topic.",
      "The second benefit is reach. In a glob, ** matches across folder levels, so **/*.test.tsx matches every test file in the repository at any depth. A pattern such as terraform/**/* matches everything under one folder. One rule file can list several patterns, for example both **/*.test.ts and **/*.spec.ts.",
      "This is why path rules beat directory-level files for conventions that span folders. Suppose tests sit beside the code they test in sixty folders. A directory-level CLAUDE.md is bound to its own folder, so covering every test would need sixty copies. Each new folder needs another copy, each change must be made sixty times, and the copies drift apart. One rule file with one glob has none of those problems.",
      "Choose by what the convention is attached to. Attached to the whole project: root CLAUDE.md. Attached to one package folder: that folder's CLAUDE.md. Attached to a file type or a path pattern that crosses folders: a path-specific rule. A procedure someone runs on demand: a skill.",
      "The official sample question on this topic adds one more distinction. A skill per code type looks tidy, but a skill has to be invoked by a person or chosen by the model. When the requirement says conventions must apply automatically according to the file being edited, the mechanism has to be deterministic matching on the path, and that is the glob in the rule's frontmatter. Likewise, putting every area's conventions under headings in the root file relies on the model inferring which section applies.",
      "One wording note. The exam guide says path-scoped rules load only when editing matching files. Current docs (checked 4 December 2026) say they load when Claude reads, writes or edits a matching file. An answer that says 'when editing matching files' is still the correct one."
     ],
     "tables": [
      {
       "cap": "Where a convention belongs",
       "h": [
        "The convention is attached to",
        "Use",
        "Loads"
       ],
       "r": [
        [
         "All code in the project",
         "Root CLAUDE.md",
         "Every session"
        ],
        [
         "One package folder",
         "CLAUDE.md in that folder",
         "When working in that folder"
        ],
        [
         "A file type across many folders",
         ".claude/rules/ file with paths globs",
         "Only for matching files"
        ],
        [
         "A procedure run now and then",
         "A skill",
         "When invoked"
        ]
       ]
      }
     ],
     "code": {
      "cap": "One rule file for every test, wherever it lives (.claude/rules/testing.md)",
      "text": "---\npaths: [\"**/*.test.ts\", \"**/*.test.tsx\"]\n---\n# Test conventions\n\n- One behaviour per test; the name reads as a sentence\n- Build data with the factories in test/factories/\n- Mock at the network boundary, never inside a module\n\n# A folder-scoped rule would use, for example:\n# paths: [\"terraform/**/*\"]"
     },
     "know": [
      "Rule files in .claude/rules/ take YAML frontmatter with a paths field of glob patterns for conditional activation.",
      "A path-scoped rule loads only when matching files are being edited, which reduces irrelevant context and token use.",
      "paths: [\"terraform/**/*\"] scopes a rule to one tree; **/*.test.tsx applies it to a file type in any folder.",
      "Glob rules beat directory-level CLAUDE.md files when a convention spans many directories, such as co-located test files.",
      "A directory-level CLAUDE.md is bound to its folder; covering scattered files means one copy per folder and inevitable drift.",
      "A rule file without frontmatter loads in every session, like the root file.",
      "'Automatically, by file path' means a glob rule, not a skill (needs invoking) and not headings in the root file (needs inference).",
      "The guide says 'when editing'; current docs say on read, write or edit of a matching file."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q5--domain-3-the-conventions-that-stayed-at-home"
     ],
     "traps": [
      {
       "move": "Place a CLAUDE.md with the test conventions in every folder that holds tests",
       "why": "Dozens of copies to keep identical, and every new folder needs one more. One .claude/rules/ file with a **/*.test.* glob covers them all."
      },
      {
       "move": "Add the Terraform and test conventions to the root CLAUDE.md under clear headings",
       "why": "They load in every session, whatever is being edited, and Claude has to infer which section applies. Scope each set with a paths glob."
      },
      {
       "move": "Create a skill per code type that carries that type's conventions",
       "why": "A skill must be invoked or chosen by the model. Automatic application by file path needs the deterministic match of a path-scoped rule."
      },
      {
       "move": "Use a directory-level CLAUDE.md because the convention is 'about tests'",
       "why": "The deciding fact is where the files are. If they are spread across the codebase, a folder-bound file cannot reach them."
      },
      {
       "move": "Drop a rule file into .claude/rules/ without frontmatter and expect it to load only for its topic",
       "why": "Without a paths field the rule loads for every session. The glob is what makes it conditional."
      },
      {
       "move": "Scope a rule with paths: [\"tests/**/*\"] when tests sit beside their source files",
       "why": "That pattern matches one folder tree. Co-located tests need a file-type pattern such as **/*.test.tsx."
      }
     ]
    },
    {
     "title": "3.4 · Plan mode or direct execution",
     "video": [
      "Watch Lessons 3.4 to 3.6 (30 min) · this skill starts at 1:00",
      "https://youtu.be/0i9JsoRGhE8?t=60"
     ],
     "w": null,
     "short": "Use plan mode when the task is open: large-scale change, several valid approaches, an architectural decision, many files. Use direct execution when the task is closed: known change, clear scope. Combine them for migrations, and send noisy discovery to the Explore subagent.",
     "terms": [
      [
       "plan mode",
       "Claude explores and proposes an approach without changing files; you approve before anything is edited"
      ],
      [
       "direct execution",
       "Claude makes the change straight away, with no planning phase"
      ],
      [
       "architectural decision",
       "a choice such as service boundaries or module dependencies that later work depends on"
      ],
      [
       "well-scoped change",
       "a change whose location, cause and fix are already known"
      ],
      [
       "Explore subagent",
       "a helper that does discovery in its own context and returns a summary to the main conversation"
      ],
      [
       "context window exhaustion",
       "running out of usable context because verbose output has filled it"
      ],
      [
       "plan then execute",
       "plan mode for investigation and design, then direct execution to apply the agreed approach"
      ]
     ],
     "scope": "Decide when to use plan mode and when to use direct execution, when to combine them, and when to use the Explore subagent to keep discovery output out of the main conversation.",
     "lesson": [
      "Plan mode is built for complex tasks. In it, Claude reads the codebase, traces dependencies and designs an approach before committing to any change, so exploration is safe and a wrong direction costs a discussion rather than a rewrite. The exam guide lists the signals: large-scale changes, multiple valid approaches, architectural decisions and multi-file modifications.",
      "Its examples are worth memorising as types. Restructuring a monolith into microservices needs decisions about service boundaries and dependencies. A library migration affecting 45 or more files needs one consistent strategy. A choice between integration approaches with different infrastructure requirements needs the options compared before one is built. In each case you cannot write the right change until you understand the existing code.",
      "Direct execution is for simple, well-scoped changes: a single-file bug fix with a clear stack trace, a date validation condition, one extra validation check in one function. The location, the cause and the fix are known. A plan exists to settle decisions, and here there are none to settle, so planning only adds time and tokens.",
      "The deciding quality is openness, not difficulty. A hard bug with a known cause in one function is closed: execute. A feature that sounds small but could be built three ways and touches several modules is open: plan. Ask whether there is a design decision to make and whether you know every place the change lands.",
      "Decide before you start. When the requirement itself states the complexity, such as dozens of files or decisions about boundaries, plan mode is the choice from the first step. Starting in direct execution and switching only if trouble appears means discovering dependencies late and redoing work. Writing very detailed instructions up front and executing directly has the same flaw: it assumes you already know the right structure without having explored the code.",
      "The two modes combine. Use plan mode to investigate and design, then direct execution to implement the agreed plan. A library migration shows it well: in plan mode, find every file that uses the old library, map the differences and settle the replacement pattern; then execute, applying that one pattern file by file. Deciding the pattern once is what keeps the result consistent.",
      "Discovery is noisy. File listings, search results and code excerpts pile up in the conversation, and on a multi-phase task they can exhaust the context window before implementation begins. The Explore subagent runs the discovery in its own isolated context and returns a summary. The main conversation keeps the findings and none of the bulk.",
      "Current docs (as given in the course notes, checked 6 October 2026) list the ways into plan mode: start with claude --permission-mode plan, press Shift+Tab until the status shows plan mode, or prefix a prompt with /plan. The exam tests the decision, not the keystrokes."
     ],
     "tables": [
      {
       "cap": "Which mode for which task",
       "h": [
        "Task",
        "Mode"
       ],
       "r": [
        [
         "Split a monolith into services",
         "Plan mode"
        ],
        [
         "Migrate a library across 45+ files",
         "Plan mode, then direct execution"
        ],
        [
         "Choose between two integration approaches with different infrastructure",
         "Plan mode"
        ],
        [
         "Understand an unfamiliar codebase before changing it",
         "Plan mode, with the Explore subagent for discovery"
        ],
        [
         "Fix a bug in one file with a clear stack trace",
         "Direct execution"
        ],
        [
         "Add a date validation check to one function",
         "Direct execution"
        ],
        [
         "Change one configuration value",
         "Direct execution"
        ]
       ]
      }
     ],
     "know": [
      "Plan mode: large-scale changes, multiple valid approaches, architectural decisions, multi-file modifications.",
      "Direct execution: simple, well-scoped changes such as a single-file fix with a clear stack trace or one validation check.",
      "Plan mode allows safe exploration and design before committing to changes, which prevents costly rework.",
      "The test is ambiguity, not difficulty.",
      "If the requirement states the complexity, choose plan mode up front; do not wait for it to 'emerge'.",
      "Combine: plan mode for investigation, direct execution for implementing the planned approach.",
      "The Explore subagent isolates verbose discovery output and returns summaries, preserving the main context.",
      "Use the Explore subagent on multi-phase tasks to prevent context window exhaustion.",
      "Over-planning a trivial change adds overhead without reducing risk."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q6--domain-3-the-review-that-repeats-itself"
     ],
     "traps": [
      {
       "move": "Start in direct execution and switch to plan mode only if unexpected complexity appears",
       "why": "The complexity was stated in the requirement. Late discovery of dependencies means rework. Enter plan mode first."
      },
      {
       "move": "Use direct execution with very detailed upfront instructions for a restructuring",
       "why": "That assumes you already know the right structure. Plan mode exists to explore the code and design the approach before changing it."
      },
      {
       "move": "Make changes incrementally and let the implementation reveal the service boundaries",
       "why": "Boundaries are an architectural decision. Finding them by trial costs rework across many files. Explore and decide in plan mode."
      },
      {
       "move": "Use plan mode for every change to be safe",
       "why": "A one-function fix with a clear stack trace has no design decision. Planning it adds time and tokens for nothing. Execute directly."
      },
      {
       "move": "Run the whole discovery phase in the main conversation",
       "why": "Listings and excerpts fill the window and degrade later work. Send discovery to the Explore subagent and keep the summary."
      },
      {
       "move": "Treat a 30-file library migration as direct execution because each edit is simple",
       "why": "Each edit is simple only once the pattern is decided. Plan the pattern, then execute it file by file."
      },
      {
       "move": "Pick plan mode because the bug is difficult",
       "why": "Difficulty is not the test. If the cause, location and fix are known, the task is closed and direct execution fits."
      }
     ]
    },
    {
     "title": "3.5 · Iterative refinement",
     "video": [
      "Watch Lessons 3.4 to 3.6 (30 min) · this skill starts at 9:43",
      "https://youtu.be/0i9JsoRGhE8?t=583"
     ],
     "w": null,
     "short": "Match the technique to the problem: concrete input and output examples when prose is read inconsistently, tests first for complex changes, the interview pattern for unfamiliar domains. Send interacting problems in one message and independent ones in sequence.",
     "terms": [
      [
       "iterative refinement",
       "improving a result over several rounds of specific feedback"
      ],
      [
       "input/output example",
       "an exact input paired with the exact output you expect"
      ],
      [
       "test-driven iteration",
       "writing the test suite first, then sharing failures so each round has an objective target"
      ],
      [
       "interview pattern",
       "asking Claude to question you about requirements and risks before it implements"
      ],
      [
       "interacting problems",
       "problems where fixing one changes what the right fix for another is"
      ],
      [
       "independent problems",
       "problems whose fixes do not affect one another"
      ],
      [
       "edge case",
       "an unusual input such as a null, an empty list or a boundary value"
      ]
     ],
     "scope": "Apply iterative refinement: concrete examples, test-driven iteration, the interview pattern, specific test cases for edge cases, and the choice between one detailed message and sequential fixes.",
     "lesson": [
      "The first answer is rarely the final one, and how you respond decides how quickly it improves. The weakest response is to describe the problem again in more words. Prose is interpreted, and a longer description is still interpreted. The techniques in this task statement replace interpretation with evidence.",
      "Concrete input and output examples are the most effective way to communicate an expected transformation when a prose description is being read inconsistently. If you ask for date strings to be normalised and each run does it differently, show two or three pairs: this exact input, this exact output. The model works out the pattern and applies it to new cases. Two or three well-chosen pairs, including the awkward case, are enough.",
      "Test-driven iteration suits complex work. Write the test suite first, covering expected behaviour, edge cases and performance requirements. Then iterate by sharing the failures. A failing assertion says exactly what was expected and what happened, so each round has an objective target, and the model can run the tests and see for itself when it is done. Keep the tests as the specification: the code changes to pass them, and they are not loosened to make a failure go away.",
      "The same idea fixes a single edge case. If a migration script mishandles null values, do not ask for the whole script again and do not ask the model to think harder. Give one specific test case: an input containing the nulls and the output you expect. A targeted fix keeps the parts that already work. Full regeneration puts them at risk again.",
      "The interview pattern is for domains you do not know well. Before any implementation, ask Claude to question you about requirements, constraints and failure cases. For a caching layer it will ask about invalidation, expiry, consistency and what happens when the cache is unavailable: considerations an expert would raise and you might not have anticipated. Your answers become the specification.",
      "Do not mix up the interview pattern and examples. Examples are for when you know exactly what you want and it is being misread. The interview is for when you do not yet know what you should want. Using the interview when the transformation is already known wastes rounds; using examples in an unfamiliar domain fixes the format and leaves the gaps.",
      "Finally, how many issues per message. When problems interact, put them all in one detailed message, because the model needs every constraint in view to produce one coherent fix. If a change to an error format also changes what is logged and what a client library expects, fixing them one by one produces fixes that undo each other. When problems are independent, fix them one at a time and check each result before the next."
     ],
     "tables": [
      {
       "cap": "Which technique first",
       "h": [
        "The situation",
        "The technique"
       ],
       "r": [
        [
         "A prose description is interpreted differently each time",
         "2-3 concrete input/output examples"
        ],
        [
         "A complex change with edge cases and performance needs",
         "Write tests first; iterate on the failures"
        ],
        [
         "One edge case is handled wrongly",
         "A specific test case: example input and expected output"
        ],
        [
         "An unfamiliar domain; you may be missing requirements",
         "The interview pattern"
        ],
        [
         "Several problems whose fixes affect each other",
         "One detailed message with all of them"
        ],
        [
         "Several unrelated problems",
         "Fix them sequentially, verifying each"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Feedback that needs no interpretation",
      "text": "Fix the normaliser. Do not rewrite the rest of the file.\n\nInput:    \"3/4/26\"       Expected: \"2026-04-03\"\nInput:    \"03 Apr 2026\"  Expected: \"2026-04-03\"\nInput:    null           Expected: null   (keep nulls; never \"\")"
     },
     "know": [
      "Concrete input/output examples are the most effective way to convey a transformation when prose is interpreted inconsistently.",
      "Provide 2-3 examples to clarify the requirement; they set a pattern the model generalises.",
      "Test-driven iteration: write tests for expected behaviour, edge cases and performance first, then share the failures.",
      "For an edge case such as null values in a migration, give a specific test case with example input and expected output.",
      "The interview pattern has Claude ask questions to surface considerations you had not anticipated, before implementing.",
      "Use the interview in unfamiliar domains (cache invalidation strategies, failure modes); use examples when the target is known.",
      "Interacting issues: one detailed message. Independent issues: sequential iteration.",
      "A targeted fix preserves working code; regenerating everything reintroduces variation.",
      "Adding emphasis or 'think harder' gives the model no new information."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q6--domain-3-the-review-that-repeats-itself"
     ],
     "traps": [
      {
       "move": "Rewrite the description with more precise wording when results are inconsistent",
       "why": "More precise prose is still interpreted. Show two or three exact input and output pairs instead."
      },
      {
       "move": "Describe the null problem in detail and ask for the whole script to be regenerated",
       "why": "Regeneration discards what worked and keeps the ambiguity. Give a test case with the null input and the expected output, and ask for that fix."
      },
      {
       "move": "Add 'think harder about edge cases' and request a rewrite",
       "why": "It carries no new information about what correct looks like. A concrete failing case does."
      },
      {
       "move": "Fix it by hand and carry on",
       "why": "The model never learns the requirement, so the same mistake returns in the next piece of generated code. Give it the case."
      },
      {
       "move": "Send interacting fixes one message at a time",
       "why": "Each fix is made without sight of the others and may undo them. Problems that interact go in one detailed message."
      },
      {
       "move": "Batch every unrelated issue into one long message",
       "why": "Independent issues are clearer fixed one at a time, each verified before the next, so a regression is easy to trace."
      },
      {
       "move": "Use the interview pattern when you already know the exact transformation",
       "why": "There is nothing to surface. The model is misreading a known target, and examples fix that."
      },
      {
       "move": "Loosen a failing test so the suite passes",
       "why": "The tests are the specification. Change the implementation, not the requirement."
      }
     ]
    },
    {
     "title": "3.6 · Claude Code in CI/CD pipelines",
     "video": [
      "Watch Lessons 3.4 to 3.6 (30 min) · this skill starts at 16:23",
      "https://youtu.be/0i9JsoRGhE8?t=983"
     ],
     "w": null,
     "short": "A pipeline has no keyboard, so run Claude Code with -p. Ask for JSON that follows a schema so a script can post findings. Give the run its project context through CLAUDE.md, review in a separate session from the one that wrote the code, and pass prior findings back in to avoid duplicates.",
     "terms": [
      [
       "-p / --print",
       "the flag that runs Claude Code non-interactively: process the prompt, print the result, exit"
      ],
      [
       "--output-format json",
       "returns the run's output as JSON instead of prose"
      ],
      [
       "--json-schema",
       "requires the output to follow a JSON Schema, so every finding has the same fields"
      ],
      [
       "non-interactive (headless)",
       "a run with nobody present to answer prompts"
      ],
      [
       "session context isolation",
       "reviewing in a session that does not hold the reasoning of the session that generated the code"
      ],
      [
       "independent review instance",
       "a separate Claude Code invocation used only to review"
      ],
      [
       "prior findings",
       "the results of the previous review run, supplied so the next run does not repeat them"
      ],
      [
       "fixtures",
       "prepared test data and helpers that tests are expected to reuse"
      ],
      [
       "anthropics/claude-code-action@v1",
       "the GitHub Action that runs Claude Code inside a workflow job (beyond the exam guide)"
      ],
      [
       "interactive or automation mode",
       "no prompt input: the action waits for an @claude mention; a prompt input: it runs on the event that started the workflow"
      ],
      [
       "claude_args",
       "the one action input that carries every CLI flag, such as --append-system-prompt, --allowedTools and --max-turns"
      ],
      [
       "git worktree",
       "a second working directory for the same repository, on its own branch, so parallel sessions do not overwrite each other's files"
      ]
     ],
     "scope": "Integrate Claude Code into CI/CD: the -p flag, structured output with --output-format json and --json-schema, CLAUDE.md as project context, independent review sessions, and avoiding duplicate findings and duplicate tests.",
     "lesson": [
      "Claude Code is interactive by default: it expects someone at a keyboard. In a pipeline there is nobody, so a plain claude \"...\" command waits for input that never comes and the job hangs. The -p flag, also written --print, is the documented way to run non-interactively. Claude Code processes the prompt, writes the result to standard output and exits. If logs show the job waiting for interactive input, the flag is missing.",
      "Know the wrong fixes by name, because the exam offers them. There is no CLAUDE_HEADLESS environment variable and no --batch flag. Redirecting standard input from /dev/null is a shell workaround, not the supported way to run headless.",
      "In CI the reader is a program. To post each finding as an inline comment on the right line of a pull request, the pipeline needs fields it can rely on: file, line, severity, message. --output-format json makes the output JSON, and --json-schema makes it follow your schema. Together they give machine-parseable structured findings. Asking for JSON in the prompt alone gives output that usually parses and sometimes does not.",
      "A CI run needs the same project knowledge a developer's session has, and CLAUDE.md is the mechanism that provides it. Document the testing standards, the criteria for a test that is worth having, the fixtures that are available and the review criteria. With that context, generated tests use the project's fixtures and follow its patterns. Without it, they are generic and low in value.",
      "Review in a separate session. The session that generated the code holds the reasoning behind each decision, and it tends to accept what it has already justified. An independent review instance sees only the code and judges it on its merits. The cause is carried-over context, not a weaker model and not a full window, so the fix is a fresh invocation, not a bigger model. The same idea returns in Domain 4 as multi-instance review.",
      "Reviews re-run on every push, and without care each run repeats itself. Include the prior review findings in the context and instruct Claude to report only new issues and issues that are still unaddressed. Otherwise developers see the same comments again after every commit and stop reading them. Test generation has the same problem: provide the existing test files so the run suggests what is missing and not scenarios the suite already covers.",
      "Pick the API by whether someone is waiting. A pre-merge check blocks developers, so it needs real-time calls. An overnight technical-debt report or a weekly audit can use the Message Batches API at half the cost, because results within 24 hours are acceptable. The official sample question on this splits the two workloads; it does not move both.",
      "Current docs add headless controls beyond the guide's list (as given in the course notes, checked 14 November 2026; confirm at code.claude.com). --append-system-prompt adds your rules to the default prompt, while --system-prompt replaces it and drops the built-in tool guidance. --max-turns caps agentic turns. --allowedTools limits what runs without a permission prompt. --bare skips discovery of CLAUDE.md, hooks and MCP servers for speed, so a run that depends on CLAUDE.md must not use it. With a schema, the validated data is in the structured_output field of the JSON result.",
      "Beyond the guide, and worth knowing: readers who sat the exam report four or five questions on GitHub Actions, which the guide never names. Anthropic's pipeline integration is the action anthropics/claude-code-action@v1. It runs Claude Code headlessly inside a workflow job, is built on the Agent SDK and accepts the same flags as a claude -p run. Its mode follows one input. Leave prompt out and it runs in interactive mode: it waits for the trigger phrase, @claude by default, in an issue or pull request comment and answers there. Set prompt and it runs in automation mode, starting on whatever event fired the workflow, such as a pull request opening or a cron schedule. Claude reads CLAUDE.md as project context on every run, with or without a prompt, so CLAUDE.md never stands in for a missing prompt.",
      "Every CLI flag travels in one input, claude_args, written as you would write the flags on the command line: --append-system-prompt to add review criteria without replacing the default prompt, --allowedTools, --max-turns, --model, --mcp-config. There is no separate action input for a system prompt, a tool allowlist or a turn cap. With a plain-text prompt Claude starts with no shell and no GitHub API access: it gets only the tools the workflow grants, through --allowedTools in claude_args or a permissions.allow rule in the settings input. In automation mode the result goes to the workflow run log unless the prompt says where to post and Claude holds a tool that can post there. Workflows written before v1 used other names: custom_instructions is now --append-system-prompt inside claude_args, direct_prompt is now prompt, and the mode input is gone because the action works the mode out.",
      "Two setup details turn up as distractors. actions/checkout is the step that puts the repository on the runner; without it there are no files to read, although Claude can still read the pull request itself through the action's GitHub tools. The credential is a repository secret, passed as anthropic_api_key for an API key or claude_code_oauth_token for a subscription token, never a literal in the YAML. The workflow's permissions block limits what can be written back, and the action needs id-token: write for its default GitHub App sign-in. (Course notes, checked against the Claude Code GitHub Actions docs again in December 2026; confirm at code.claude.com.)",
      "Also beyond the guide, and in the course's practice questions: parallel sessions on git worktrees. A worktree is a second working directory for the same repository, with its own branch and the same history. claude --worktree <name> creates one under .claude/worktrees/<name>/ on a branch called worktree-<name> and starts the session inside it; git worktree add does the same by hand, with a path and branch you choose. Three sessions extracting three services from one monolith then never touch each other's files, and each has a full context budget of its own. Nothing locks a file the sessions share: they coordinate by order, so the first merges and the next rebases onto that result before it edits the shared file. A custom subagent can run in a worktree of its own with isolation: worktree in its frontmatter. (Course notes, checked against the worktrees docs in September 2026; confirm at code.claude.com.)"
     ],
     "tables": [
      {
       "cap": "CI problem and the fix",
       "h": [
        "Problem",
        "Fix"
       ],
       "r": [
        [
         "The job hangs waiting for input",
         "Run with -p (--print)"
        ],
        [
         "A script cannot reliably parse the review",
         "--output-format json with --json-schema"
        ],
        [
         "Generated tests ignore the project's fixtures and standards",
         "Document them in CLAUDE.md"
        ],
        [
         "The review misses flaws in code the same session wrote",
         "Review in an independent session"
        ],
        [
         "The same comments appear after every push",
         "Pass prior findings; report only new or unaddressed issues"
        ],
        [
         "Suggested tests duplicate existing ones",
         "Provide the existing test files in context"
        ],
        [
         "Cost of a nightly, non-blocking analysis",
         "Message Batches API; keep blocking checks real-time"
        ]
       ]
      },
      {
       "cap": "Claude Code GitHub Action (v1): what each setting decides",
       "h": [
        "Setting",
        "Effect"
       ],
       "r": [
        [
         "No prompt input",
         "Interactive mode: waits for @claude in a comment and replies there"
        ],
        [
         "prompt input set",
         "Automation mode: runs on the workflow's event (a pull request, a schedule)"
        ],
        [
         "claude_args",
         "Every CLI flag: --append-system-prompt, --allowedTools, --max-turns, --model, --mcp-config"
        ],
        [
         "--allowedTools in claude_args, or permissions.allow in settings",
         "The tools Claude may use, including any tool that posts comments"
        ],
        [
         "actions/checkout step",
         "Puts the repository's files on the runner"
        ],
        [
         "anthropic_api_key or claude_code_oauth_token",
         "Taken from a repository secret, never written into the file"
        ],
        [
         "Pre-v1 inputs",
         "custom_instructions became --append-system-prompt; direct_prompt became prompt; mode was removed"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A review step that cannot hang and that a script can read, then the same idea as a GitHub Actions job",
      "text": "# generation and review are separate invocations: no shared session\nclaude -p \"Review the diff in this pull request for security issues.\nPrevious findings: $(cat prior-findings.json)\nReport only new issues and previous ones that are still present.\" \\\n  --output-format json \\\n  --json-schema \"$(cat review-schema.json)\" > review.json\n\n# .github/workflows/review.yml (excerpt): automation mode, because prompt is set\non:\n  pull_request:\n    types: [opened, synchronize]\njobs:\n  review:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      pull-requests: write\n      id-token: write\n    steps:\n      - uses: actions/checkout@v6          # the repository's files on the runner\n      - uses: anthropics/claude-code-action@v1\n        with:\n          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}   # a secret, never a literal\n          prompt: \"Review this pull request against the checklist in CLAUDE.md and comment on each finding.\"\n          claude_args: |\n            --append-system-prompt \"Report only critical findings.\"\n            --allowedTools \"mcp__github_inline_comment__create_inline_comment,Read,Grep,Glob\"\n            --max-turns 10"
     },
     "know": [
      "-p (or --print) runs Claude Code non-interactively; it is the fix for a CI job that hangs waiting for input.",
      "--output-format json and --json-schema enforce structured output in CI so findings can be posted as inline PR comments.",
      "CLAUDE.md gives a CI run its project context: testing standards, fixture conventions, review criteria.",
      "The session that generated code is less effective at reviewing it than an independent review instance.",
      "On re-review after new commits, include prior findings and ask for only new or still-unaddressed issues.",
      "Provide existing test files so test generation avoids duplicating covered scenarios.",
      "Document what makes a valuable test and which fixtures exist to cut low-value generated tests.",
      "CLAUDE_HEADLESS and --batch do not exist; stdin redirection is a workaround, not the answer.",
      "Blocking pre-merge checks stay real-time; overnight or weekly jobs can use the Message Batches API.",
      "Current docs: --append-system-prompt adds to the default prompt, --system-prompt replaces it; --bare skips CLAUDE.md.",
      "Beyond the guide: anthropics/claude-code-action@v1 runs in interactive mode with no prompt input (waits for @claude) and in automation mode with one (runs on the workflow event). CLAUDE.md is read on every run but never replaces the prompt.",
      "All CLI flags go in claude_args. Claude has no shell or GitHub tools until --allowedTools (or settings permissions.allow) grants them, so it cannot post without a granted tool.",
      "actions/checkout puts the files on the runner; the key is a repository secret (anthropic_api_key or claude_code_oauth_token). Pre-v1: custom_instructions is now --append-system-prompt, direct_prompt is now prompt.",
      "Parallel sessions: one git worktree each (claude --worktree <name>). Nothing locks shared files: the first merges, the next rebases. A subagent can use isolation: worktree."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q6--domain-3-the-review-that-repeats-itself"
     ],
     "traps": [
      {
       "move": "Set CLAUDE_HEADLESS=true or add --batch to stop the pipeline waiting for input",
       "why": "Neither exists. The documented non-interactive mode is the -p (--print) flag."
      },
      {
       "move": "Redirect stdin from /dev/null so the job no longer waits",
       "why": "That is a shell workaround that does not put Claude Code into its supported non-interactive mode. Use -p."
      },
      {
       "move": "Ask in the prompt for 'valid JSON only' and parse the text",
       "why": "A prompt request is not enforcement. Use --output-format json with --json-schema so the structure is guaranteed for the script."
      },
      {
       "move": "Have the session that wrote the code review it before it exits",
       "why": "It carries the reasoning behind its own choices and is less likely to question them. Run the review as an independent invocation."
      },
      {
       "move": "Switch the reviewer to a larger model to make self-review more critical",
       "why": "The weakness is shared context, not capability. A fresh session with the same model reviews better than the authoring session."
      },
      {
       "move": "Re-run the full review on every push and post everything it finds",
       "why": "Developers get the same comments repeatedly and stop trusting them. Pass the prior findings and ask for only new or unaddressed issues."
      },
      {
       "move": "Review only the latest commit's diff to avoid repeats",
       "why": "That hides earlier findings that are still unaddressed. Review the pull request with the prior findings in context."
      },
      {
       "move": "Move the blocking pre-merge check to the Message Batches API for the saving",
       "why": "Batch results can take up to 24 hours with no latency guarantee. Developers are waiting. Batch the overnight work only."
      },
      {
       "move": "Leave the action's prompt input empty because CLAUDE.md already holds the review instructions",
       "why": "With no prompt the action runs in interactive mode and waits for an @claude mention, so nothing runs when the pull request opens. CLAUDE.md is read as context on every run but does not replace the prompt. Set prompt for automation mode."
      },
      {
       "move": "Look for a system_prompt or allowed_tools input on the v1 action",
       "why": "v1 has no separate inputs for those. Pass the flags as one string in claude_args: --append-system-prompt, --allowedTools, --max-turns."
      },
      {
       "move": "Set a prompt asking for review comments and expect them to appear on the pull request",
       "why": "With a plain-text prompt Claude has no shell or GitHub tools until the workflow grants them, so the result lands in the run log. Grant the posting tool with --allowedTools in claude_args or permissions.allow in settings."
      },
      {
       "move": "Write the API key into the workflow file because the repository is private",
       "why": "Every clone and the history then carry the key. Store it as a repository secret and pass it as anthropic_api_key (or claude_code_oauth_token for a subscription)."
      },
      {
       "move": "Run three Claude Code sessions in one checkout to split the monolith in parallel",
       "why": "They edit the same working files and overwrite each other. Give each session its own worktree (claude --worktree <name>); nothing locks shared files, so merge one and rebase the next onto it."
      }
     ]
    }
   ],
   "remember": [
    "In the repo: shared. In home: yours.",
    "CLAUDE.md advises; hooks and permissions enforce.",
    "Scattered file type: a glob rule.",
    "Open: plan. Closed: execute. CI: -p."
   ]
  },
  {
   "id": "d4",
   "code": "D4",
   "title": "Prompt engineering and structured output",
   "w": 20,
   "eps": "Lessons 4.1 to 4.6",
   "t": 3,
   "summary": "How to get output you can rely on: criteria the model can apply, a few examples with reasoning, a tool schema for the shape, validation and targeted retries for the meaning, batch processing for work nobody is waiting on, and independent, multi-pass review.",
   "links": [
    [
     "▶",
     "Watch Lessons 4.1 to 4.3 · Explicit criteria, few-shot and schemas (31 min)",
     "https://youtu.be/rsEmlAkrscM"
    ],
    [
     "▶",
     "Watch Lessons 4.4 to 4.6 · Validation and retry, batch, multi-pass review (29 min)",
     "https://youtu.be/VkVqMaKbpsM"
    ],
    [
     "📘",
     "Study guide",
     "read.html?doc=ccar-f/domains/04-prompt-engineering-and-structured-output.md"
    ]
   ],
   "highlights": [
    "\"Be conservative\" and \"only high-confidence findings\" are moods. Name the categories to report and skip, the trigger for each, and a code example per severity.",
    "Inconsistent output: two to four targeted few-shot examples with reasoning, before more instructions.",
    "Tool use with a JSON schema removes syntax errors, not semantic ones. Let fields be null so the model does not invent values.",
    "Retry with the document, the failed extraction and the exact error. A retry cannot produce information the source lacks.",
    "Batch is half price, up to 24 hours and has no SLA: blocking work stays synchronous. Review with an independent instance, per file and then across files."
   ],
   "subs": [
    {
     "title": "4.1 · Explicit criteria",
     "video": [
      "Watch Lessons 4.1 to 4.3 (31 min) · this skill starts at 1:13",
      "https://youtu.be/rsEmlAkrscM?t=73"
     ],
     "w": null,
     "short": "A prompt improves precision when it names what to report, what to skip and what triggers each finding. Moods such as \"be conservative\" or \"only high-confidence findings\" change nothing. One noisy category costs trust in all of them, so switch it off while you repair it.",
     "terms": [
      [
       "explicit criterion",
       "a rule the model can apply: a named category plus the condition that triggers a finding"
      ],
      [
       "vague instruction",
       "a mood with no rule behind it: be conservative, be careful, use your judgement, only high-confidence findings"
      ],
      [
       "false positive",
       "a finding that is reported and is wrong"
      ],
      [
       "precision",
       "the share of reported findings that are correct"
      ],
      [
       "skip list",
       "the categories the prompt tells the reviewer to leave alone, such as minor style and patterns local to a file"
      ],
      [
       "severity criteria",
       "the definition of each severity level, written as real code examples rather than prose"
      ],
      [
       "confidence-based filtering",
       "keeping only the findings the model says it is sure of; unreliable because self-reported confidence is poorly calibrated"
      ],
      [
       "category disablement",
       "turning one finding category off while its criteria are rewritten, so the rest of the report stays trusted"
      ]
     ],
     "scope": "Design prompts with explicit criteria so that precision rises and false positives fall: specific report-and-skip criteria instead of general caution, severity levels defined with code examples, and temporary removal of a high false-positive category while its prompt is improved.",
     "lesson": [
      "Take a logistics firm that has Claude review every pull request on its parcel-routing service. The review prompt ends with \"be conservative and only report issues you are confident about\". Developers still get a report where two real bugs sit among nine remarks about comment wording. The instruction did nothing, because it does not say what an issue is.",
      "A vague instruction is a mood. \"Conservative\" means one thing in a security review and another in a style review, and the model has no way to tell which you meant. \"High-confidence\" asks the model to grade itself on a scale it cannot calibrate. An explicit criterion is a rule: a category and a trigger. The exam guide's own contrast is the model to copy: not \"check that comments are accurate\" but \"flag a comment only when the behaviour it claims contradicts what the code does\".",
      "Write both lists. Report: bugs and security vulnerabilities. Skip: minor style preferences and patterns that are local to one file or team. A prompt with only a report list leaves the model free to add style remarks, because nothing told it not to.",
      "Define severity with code. \"Critical: could cause failures or data loss\" must be interpreted afresh on each run, so the same defect is critical on Monday and major on Tuesday. Put a real snippet under each level instead: user input concatenated into a SQL string under critical, two naming styles in one module under minor. Classification becomes consistent because the model is matching against examples, not reading adjectives.",
      "False positives have a cost beyond the wasted minute. Trust attaches to the report as a whole. If the firm's \"documentation mismatch\" findings are wrong four times in ten, developers learn that the tool cries wolf and stop reading its security findings as well, even if those are almost always right. A category with a high false-positive rate undermines confidence in the accurate ones.",
      "So the repair has an order. Disable the noisy category now. Trust in the remaining categories recovers at once, because the wrong flags are gone. Then rework that category's criteria with concrete examples of what counts and what does not, measure its precision on a known set of changes, and switch it back on only when the number is acceptable. Keeping every category live while you tune one of them keeps the damage going.",
      "Confidence still has a use, but a later one. Once criteria define what a valid finding is, a self-reported confidence can route the doubtful findings to a person (task statement 4.6). It cannot replace the criteria. The order is criteria first, routing second."
     ],
     "tables": [
      {
       "cap": "From mood to rule",
       "h": [
        "Vague instruction",
        "Explicit criterion"
       ],
       "r": [
        [
         "Check that comments are accurate.",
         "Flag a comment only when the behaviour it claims contradicts what the code does."
        ],
        [
         "Be conservative.",
         "Report bugs and security vulnerabilities. Skip minor style and patterns local to one file."
        ],
        [
         "Only report high-confidence findings.",
         "Report a finding only if it matches one of the listed categories and you can quote the line that triggers it."
        ],
        [
         "Critical means it could cause serious problems.",
         "Critical: user input reaches a SQL string unescaped (snippet shown). Minor: mixed naming styles in one module (snippet shown)."
        ]
       ]
      },
      {
       "cap": "A category with too many false positives",
       "h": [
        "Step",
        "Why"
       ],
       "r": [
        [
         "Disable the category",
         "Wrong flags stop at once and trust in the other categories returns."
        ],
        [
         "Rewrite its criteria with code examples",
         "The category was noisy because it had no rule to apply."
        ],
        [
         "Measure precision on known cases",
         "A number, not a feeling, decides when it is ready."
        ],
        [
         "Re-enable it",
         "Only once its findings are worth reading."
        ]
       ]
      }
     ],
     "code": {
      "cap": "Review criteria the model can apply",
      "text": "Report:\n- Bugs: logic that gives a wrong result or crashes.\n- Security: injection, missing authorisation, secrets in code.\n- Comments: ONLY when the comment claims behaviour the code\n  does not have.\n\nSkip:\n- Formatting, naming taste, import order.\n- Patterns used consistently in this file.\n\nSeverity, by example:\n  critical  query = \"SELECT * FROM parcels WHERE id = \" + raw_id\n  major     retry loop with no upper bound on attempts\n  minor     parcelId and parcel_id in the same module"
     },
     "know": [
      "Specific categorical criteria beat general caution. \"Be conservative\" and \"only report high-confidence findings\" do not improve precision.",
      "A criterion is a category plus a trigger, for example a comment flagged only when its claim contradicts the code.",
      "State what to skip as well as what to report: minor style and local patterns are the usual skip list.",
      "Severity levels need a concrete code example each. Prose definitions are classified inconsistently.",
      "High false positives in one category undermine trust in the accurate categories too.",
      "Temporarily disable the high false-positive category, improve its prompt, then re-enable it.",
      "Self-reported confidence is poorly calibrated. Use it for routing after criteria exist, not as the filter.",
      "A bigger model or a second filtering pass does not supply the missing rule."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q7--domain-4-the-invented-field"
     ],
     "traps": [
      {
       "move": "Add \"only report high-confidence findings\" to the review prompt",
       "why": "It is a vague instruction resting on an uncalibrated number, so precision does not move. Name the categories to report and skip, and the trigger for each."
      },
      {
       "move": "Tell the model to be more conservative",
       "why": "The model has no rule that says what conservative means here. Replace the mood with explicit criteria and examples."
      },
      {
       "move": "Keep every category switched on while you tune the noisy one",
       "why": "The wrong flags keep arriving and developers keep ignoring the whole report. Disable the failing category, fix it, then re-enable it."
      },
      {
       "move": "Describe each severity level in a careful sentence",
       "why": "Prose has to be interpreted on every run. Give one real code example per level so classification is consistent."
      },
      {
       "move": "Move the review to a larger model and keep the prompt",
       "why": "A stronger model still has no definition of what to flag. The defect is in the criteria, not the capacity."
      },
      {
       "move": "Add a second pass that drops any finding the model scores below 0.8",
       "why": "That is confidence-based filtering under another name. Confidence can route findings to a person once criteria exist; it cannot stand in for them."
      },
      {
       "move": "List only what to report and trust the model to leave the rest",
       "why": "Without a skip list, style and local-pattern remarks keep appearing. Write both lists."
      }
     ]
    },
    {
     "title": "4.2 · Few-shot prompting",
     "video": [
      "Watch Lessons 4.1 to 4.3 (31 min) · this skill starts at 10:41",
      "https://youtu.be/rsEmlAkrscM?t=641"
     ],
     "w": null,
     "short": "When detailed instructions still give uneven output, show two to four targeted examples, each with the reasoning for the choice. Examples fix format drift, inconsistent calls on borderline cases and empty fields for data that sits in an unusual place. The reasoning is what lets the model generalise.",
     "terms": [
      [
       "few-shot prompting",
       "putting a small number of worked examples in the prompt: an input, the output you want and why"
      ],
      [
       "targeted example",
       "an example chosen because it covers a case the model is getting wrong"
      ],
      [
       "reasoning",
       "the sentence in an example that says why this output was chosen over a plausible alternative"
      ],
      [
       "generalisation",
       "handling a new pattern correctly because the principle was learned, not just the listed cases"
      ],
      [
       "contrast pair",
       "an acceptable pattern shown beside a genuine issue, so the model learns where the line is"
      ],
      [
       "ambiguous case",
       "an input where two actions are both plausible, such as a request that could go to either of two tools"
      ],
      [
       "varied document structure",
       "the same information appearing as a table, a sentence, a footnote, an inline citation or a bibliography"
      ],
      [
       "informal measurement",
       "a value written loosely in the source, such as \"just under four metres\""
      ]
     ],
     "scope": "Apply few-shot prompting to make output consistent and to raise its quality: two to four targeted examples for ambiguous scenarios with reasoning, examples that show the exact output format, examples that separate acceptable patterns from real issues, and examples drawn from varied document structures to cure empty extractions and reduce hallucination.",
     "lesson": [
      "A surveying firm uses Claude to pull room dimensions, defects and recommendations out of property survey reports. The prompt lists every field in detail. The output is still uneven. Some runs return bullet points and some return prose. Damp in a cellar is \"severe\" in one report and \"moderate\" in the next. Reports that give a ceiling height in a table are extracted well; reports that say \"the ceiling is just under two and a half metres\" come back with the field empty.",
      "All three are few-shot problems. Few-shot examples are the most effective technique for consistently formatted, actionable output when detailed instructions alone produce inconsistent results. Instructions describe the target. Examples are the target. Adding a fourth paragraph of instructions to a prompt that already has three rarely changes anything.",
      "Use examples on three signals. First, format drift: show the exact shape you want, for a code review that means location, issue, severity and suggested fix in the same order every time. Second, inconsistent judgement on ambiguous cases, such as which tool an unclear request should go to, or whether an untested branch is a coverage gap worth reporting. Third, empty or null fields for information the document does contain, which nearly always means the information is in a structure the model was not shown.",
      "Build two to four examples and aim them at the failures. One example does not establish a pattern. A long list costs tokens on every call and adds little. The exam guide says two to four; Anthropic's current prompting guidance (checked 4 December 2026) suggests a few more can help. The exam answer is the guide's figure, and the durable rule is few and targeted.",
      "Put the reasoning in. An example that says only \"input, output\" teaches a surface match. An example that adds \"the height is given in words in the second paragraph; convert it to metres as 2.4 and keep the original phrase in the notes field\" teaches a method. Reasoning that explains why one action was chosen over a plausible alternative is what enables generalisation to patterns you never listed.",
      "Examples reduce false positives when they show both sides. Give the reviewer one acceptable pattern and one real defect of the same kind, each with a line of reasoning. The model learns the boundary rather than a list of forbidden strings, so it stops flagging the harmless case and still catches a new variant of the harmful one.",
      "Examples also reduce hallucination in extraction. When the model has seen correct extraction from a table and from a paragraph, from an inline citation and from a bibliography, from a methodology section and from details buried in the discussion, it knows where values can live. It finds them instead of leaving the field empty or inventing something plausible. Informal measurements are the classic case: show how \"about three and a half metres\" should be recorded.",
      "Know what examples do not fix. Malformed JSON is a job for tool use with a schema. A value invented for a field the document lacks is a job for a nullable field. Totals that do not add up need validation and a retry with the error. Wrong tool selection is first a tool-description problem. Matching the technique to the symptom is itself a tested skill."
     ],
     "tables": [
      {
       "cap": "Symptom to technique",
       "h": [
        "Symptom",
        "First fix"
       ],
       "r": [
        [
         "Output format changes between runs",
         "Few-shot examples of the exact format"
        ],
        [
         "Borderline cases judged differently each time",
         "Few-shot examples with reasoning"
        ],
        [
         "Empty field, though the data is in narrative text",
         "Few-shot examples from varied document structures"
        ],
        [
         "Too many false positives on one pattern",
         "A contrast pair: acceptable versus genuine issue"
        ],
        [
         "Malformed JSON",
         "Tool use with a JSON schema"
        ],
        [
         "Invented value for missing information",
         "Optional or nullable schema field"
        ],
        [
         "Wrong tool chosen",
         "Better tool descriptions first, then examples"
        ],
        [
         "Line items do not sum to the total",
         "Validation and retry with the error"
        ]
       ]
      }
     ],
     "code": {
      "cap": "One example, with the reasoning that makes it generalise",
      "text": "<example>\nSource: \"The rear reception room is a little over four\nmetres long. No width was taken as the room was full\nof furniture.\"\nOutput:\n  room: rear reception\n  length_m: 4.0\n  length_as_written: \"a little over four metres\"\n  width_m: null\nReasoning: the length is stated informally in a sentence,\nso record the nearest figure and keep the wording. The\nreport says the width was not measured, so it is null,\nnot estimated from the length.\n</example>"
     },
     "know": [
      "Few-shot examples are the first fix when detailed instructions give inconsistent output.",
      "Use 2 to 4 targeted examples (the exam guide's figure). Aim them at the cases that fail.",
      "Each example shows reasoning: why this action rather than the plausible alternative.",
      "Reasoning lets the model generalise to new patterns instead of matching only the listed cases.",
      "Show the output format in the examples: location, issue, severity, suggested fix.",
      "Pair acceptable patterns with genuine issues to cut false positives while keeping detection.",
      "Show varied document structures: inline citations and bibliographies, methodology sections and embedded details, tables and narrative.",
      "Examples from varied formats fix empty or null extraction of fields whose data is present.",
      "Few-shot examples reduce hallucination in extraction, including informal measurements.",
      "Examples do not fix malformed JSON, fabricated values for absent data or arithmetic mismatches."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q7--domain-4-the-invented-field"
     ],
     "traps": [
      {
       "move": "Add more detailed instructions describing the format again",
       "why": "The prompt already describes it and the output still drifts. Show the format in two to four examples."
      },
      {
       "move": "Add an example for every variant you can think of",
       "why": "Coverage by volume costs tokens on every call and still misses the next variant. Use a few targeted examples whose reasoning teaches the principle."
      },
      {
       "move": "Give input and output pairs with no explanation",
       "why": "The model matches surface features and fails on anything new. Include why the output was chosen over the alternative."
      },
      {
       "move": "Use a confidence threshold to settle inconsistent borderline calls",
       "why": "Confidence is poorly calibrated and leaves the ambiguity where it was. Show the correct call on those cases, with reasoning."
      },
      {
       "move": "Add a retry that re-extracts whenever a field comes back empty",
       "why": "The same prompt meets the same narrative text and misses it again. Show an example of extraction from that structure."
      },
      {
       "move": "Convert every document to tables before extraction",
       "why": "It adds a fragile step and changes the source. The model can read narrative text once an example shows it how."
      },
      {
       "move": "Show only examples of defects to flag",
       "why": "With no acceptable pattern for contrast, the model over-flags. Pair each genuine issue with a harmless look-alike."
      },
      {
       "move": "Lower the temperature to make the output consistent",
       "why": "Temperature narrows variation on identical input. It does not teach a format or a judgement across different inputs. Examples do."
      }
     ]
    },
    {
     "title": "4.3 · Structured output with tool use and JSON schemas",
     "video": [
      "Watch Lessons 4.1 to 4.3 (31 min) · this skill starts at 19:10",
      "https://youtu.be/rsEmlAkrscM?t=1150"
     ],
     "w": null,
     "short": "Define an extraction tool whose input schema is the shape you want and read the data from the tool_use block: that removes JSON syntax errors. tool_choice decides whether a tool must be called. A schema cannot make the content right, so let fields be null, add \"unclear\" and \"other\", and validate meaning separately.",
     "terms": [
      [
       "tool use (tool_use)",
       "the model replies by calling a tool; the call's arguments are structured data that follow the tool's JSON schema"
      ],
      [
       "JSON schema",
       "the definition of the output's fields, their types and which are required"
      ],
      [
       "tool_choice",
       "the request setting that controls whether the model may, must or must specifically call a tool"
      ],
      [
       "auto",
       "the default with tools: the model may call a tool or answer in text"
      ],
      [
       "any",
       "the model must call one of the tools and chooses which"
      ],
      [
       "forced tool selection",
       "tool_choice of type tool with a name: the model must call that tool"
      ],
      [
       "syntax error",
       "output that cannot be parsed or does not fit the schema: bad brackets, missing field, wrong type"
      ],
      [
       "semantic error",
       "output that parses and is wrong: sums that do not match, a value in the wrong field, an invented value"
      ],
      [
       "nullable field",
       "a field allowed to be null, so the model can say the source did not contain the value"
      ]
     ],
     "scope": "Enforce structured output with tool use and JSON schemas: extraction tools with schemas as input parameters, the three tool_choice behaviours and when each applies, the limit that schemas remove syntax errors but not semantic ones, and schema design with nullable fields, \"unclear\" and \"other\" plus detail, alongside normalisation rules in the prompt.",
     "lesson": [
      "An insurer wants claim forms, repair estimates and medical notes turned into records its claims system can load. Asked in prose to \"reply in JSON\", the model usually does, and now and then adds a sentence before the brace or drops a comma. At volume, \"now and then\" is a broken import every day.",
      "Tool use with a JSON schema is the most reliable approach to schema-compliant output. Define a tool, say extract_claim, whose input_schema is the record you want. The model answers by calling the tool, and you read the fields from the tool_use block of the response. The tool never has to do anything; it exists to give the output a shape. This removes syntax errors: unbalanced brackets, trailing commas, missing required fields, wrong types.",
      "tool_choice decides whether that call happens. With auto, the default when tools are present, the model may answer in text, for instance to say a scan is unreadable, and your parser receives nothing. With any, the model must call a tool but chooses which: the right setting when you have extract_claim_form, extract_estimate and extract_medical_note and do not know which kind of document has arrived. With forced selection, {\"type\": \"tool\", \"name\": \"extract_metadata\"}, the model must call that tool: use it when one extraction has to run before the enrichment steps.",
      "Three details catch people out. any guarantees a tool call, not the correct tool, and the order of the tools array carries no priority. tool_choice applies to one request, so after a forced first step the next request goes back to auto, or the model is made to call the same tool again. And a forced call replaces any text reply, so the model cannot explain itself first.",
      "The exam guide tests those three behaviours. Current docs (checked 4 December 2026) add to them: a fourth value, {\"type\": \"none\"}, which blocks tool calls and is the default when no tools are passed; strict: true on a tool definition, which guarantees the tool input matches the schema; a note that forced tool use is not supported on every model and setting, where auto with strict tools is the fallback; and that forcing a tool skips thinking and any text before the call. Answer exam questions with the guide's three, and check the docs before you build.",
      "Now the limit. A schema fixes syntax and nothing else. A record can be perfectly valid and say that three line items of 120, 80 and 45 total 300. It can put the incident date in the policy start field when both are strings. It can contain a policy number the form never showed. These semantic errors pass every schema check and land in the claims system. They need validation logic, which is task statement 4.4.",
      "Schema design decides whether the model is able to tell the truth. If repair_invoice_number is required and the claimant attached no invoice, the model has two options: break the schema or invent a number. It will invent. Make every field that a document may lack optional or nullable and keep required for what is always present. This is the main defence against fabrication, and it is structural: it works where \"do not guess\" in the prompt does not.",
      "Enums need the same escape routes. Add \"unclear\" for sources that are ambiguous in fact, such as a note that could describe either a burst pipe or a slow leak. Add \"other\" with a companion detail string when the categories must be able to grow, so an unlisted claim type is recorded rather than forced into the nearest label. Review the detail values and promote the common ones.",
      "Finally, put format normalisation rules in the prompt beside the schema. The schema says the field is a string. The prompt says dates are ISO 8601 and amounts are decimals with no currency symbol, whatever the source used. Source formatting is inconsistent; the conventions for handling it belong in words."
     ],
     "tables": [
      {
       "cap": "tool_choice: three behaviours the exam tests",
       "h": [
        "Setting",
        "The model…",
        "Use when"
       ],
       "r": [
        [
         "{\"type\": \"auto\"} (default)",
         "may call a tool or reply in text",
         "A conversational answer is acceptable. Not when output must be structured."
        ],
        [
         "{\"type\": \"any\"}",
         "must call a tool, chooses which",
         "Several extraction schemas and the document type is unknown."
        ],
        [
         "{\"type\": \"tool\", \"name\": \"…\"}",
         "must call the named tool",
         "One step must run first, for example metadata before enrichment."
        ]
       ]
      },
      {
       "cap": "What the schema does and does not catch",
       "h": [
        "Error",
        "Kind",
        "Caught by"
       ],
       "r": [
        [
         "Missing bracket, trailing comma",
         "Syntax",
         "Tool use with a schema"
        ],
        [
         "Required field absent, wrong type",
         "Syntax",
         "Tool use with a schema"
        ],
        [
         "Line items do not sum to the total",
         "Semantic",
         "Validation code"
        ],
        [
         "Value placed in the wrong field",
         "Semantic",
         "Validation code"
        ],
        [
         "Value invented for missing information",
         "Semantic",
         "Nullable fields to prevent it; validation and review to detect it"
        ]
       ]
      }
     ],
     "code": {
      "cap": "An extraction tool that lets the model be honest",
      "text": "{\n  \"name\": \"extract_claim\",\n  \"description\": \"Record the fields of one insurance claim document.\",\n  \"input_schema\": {\n    \"type\": \"object\",\n    \"properties\": {\n      \"claim_reference\": { \"type\": \"string\" },\n      \"incident_date\": { \"type\": \"string\", \"description\": \"ISO 8601 date\" },\n      \"repair_invoice_number\": { \"type\": [\"string\", \"null\"] },\n      \"claim_type\": {\n        \"type\": \"string\",\n        \"enum\": [\"water\", \"fire\", \"theft\", \"unclear\", \"other\"]\n      },\n      \"claim_type_detail\": {\n        \"type\": [\"string\", \"null\"],\n        \"description\": \"Free text, only when claim_type is other\"\n      }\n    },\n    \"required\": [\"claim_reference\", \"incident_date\", \"claim_type\"]\n  }\n}"
     },
     "know": [
      "Tool use with a JSON schema is the most reliable route to schema-compliant output; it eliminates JSON syntax errors.",
      "Read the structured data from the tool_use block of the response.",
      "auto: the model may return text instead of calling a tool. any: it must call a tool but chooses which. Forced: it must call the named tool.",
      "Use any to guarantee structured output when several extraction schemas exist and the document type is unknown.",
      "Force a specific tool, such as extract_metadata, to make one extraction run before enrichment steps; return to auto afterwards.",
      "Strict schemas do not prevent semantic errors: sums that do not match, values in wrong fields, invented values.",
      "Make fields optional or nullable when the source may lack the information, so the model does not fabricate to satisfy a required field.",
      "Add \"unclear\" to enums for ambiguous cases and \"other\" plus a detail string for extensible categories.",
      "Put format normalisation rules in the prompt alongside the schema.",
      "The guide names three tool_choice behaviours; current docs also list none and strict: true. Answer the exam with the guide."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q7--domain-4-the-invented-field"
     ],
     "traps": [
      {
       "move": "Mark every field required so the extracted data is complete",
       "why": "A required field with nothing behind it makes the model invent a value. Make fields nullable where the source may be silent."
      },
      {
       "move": "Rely on tool_choice auto to deliver structured output",
       "why": "With auto the model may reply in text and skip the tool. Use any, or force the tool, when a tool call is required."
      },
      {
       "move": "Assume a strict schema means the extraction is correct",
       "why": "The schema guarantees shape. Totals, field placement and invented values still need validation."
      },
      {
       "move": "Force one specific tool when the document type is unknown",
       "why": "Every document is pushed through the same schema whether it fits or not. Use any so the model picks the matching extraction tool."
      },
      {
       "move": "Tell the model in the prompt never to invent values and leave the fields required",
       "why": "The schema still demands a value, and the schema wins. Change the schema so null is allowed."
      },
      {
       "move": "Go back to asking for JSON in the prompt to get more control",
       "why": "Prompted JSON has no structural guarantee and brings syntax errors back. Keep tool use and fix the schema design."
      },
      {
       "move": "Close the enum to the known categories so the output stays tidy",
       "why": "A document outside the list is forced into a wrong label. Add \"other\" with a detail field and \"unclear\"."
      },
      {
       "move": "Keep forcing the same tool on every turn of the workflow",
       "why": "tool_choice is per request; forcing it again makes the model repeat the call. Force the first step, then return to auto."
      }
     ]
    },
    {
     "title": "4.4 · Validation, retry and feedback loops",
     "video": [
      "Watch Lessons 4.4 to 4.6 (29 min) · this skill starts at 1:01",
      "https://youtu.be/VkVqMaKbpsM?t=61"
     ],
     "w": null,
     "short": "Schemas catch syntax; your code must catch meaning. On a validation failure, retry with the original document, the failed extraction and the specific error. A retry cannot produce information the source does not contain, so those cases go to null or to a person. Fields such as calculated_total, conflict_detected and detected_pattern make problems visible.",
     "terms": [
      [
       "semantic validation",
       "checking that values make sense: sums agree, dates are in order, each value is in the right field"
      ],
      [
       "retry-with-error-feedback",
       "a follow-up request that includes the document, the failed extraction and the exact validation error"
      ],
      [
       "limit of retry",
       "the point where retrying cannot help because the needed information is not in what the model was given"
      ],
      [
       "calculated_total",
       "the model's own sum of the line items, extracted beside the document's stated total"
      ],
      [
       "stated_total",
       "the total as printed in the source document"
      ],
      [
       "conflict_detected",
       "a boolean the model sets when the source contradicts itself"
      ],
      [
       "detected_pattern",
       "a field on each finding naming the code construct that triggered it"
      ],
      [
       "dismissal analysis",
       "grouping the findings that developers reject by detected_pattern to find the criteria that need rework"
      ]
     ],
     "scope": "Implement validation, retry and feedback loops for extraction quality: follow-up requests carrying the document, failed extraction and specific errors; recognising when a retry cannot succeed; detected_pattern fields for analysing dismissed findings; and self-correcting designs such as calculated_total beside stated_total and conflict_detected flags.",
     "lesson": [
      "A charity's finance team runs staff expense reports through an extraction pipeline. Report one lists five receipts that add up to 870.00 but states a total of 920.00. Report two has no cost centre anywhere on it. Both fail validation. They are different failures and need different handling.",
      "Start with the split from 4.3. Schema syntax errors, such as malformed JSON, a missing required field or a wrong type, are eliminated by tool use. Semantic validation errors have the right structure and the wrong content: values that do not sum, a date range that runs backwards, a value in the wrong field. No schema can state that two numbers must agree, so this checking lives in your code, typically JSON Schema or Pydantic for structure plus validators for the business rules.",
      "When validation fails, retry with error feedback. The follow-up request contains three things: the original document, so the model can look again; the failed extraction, so it can see what it produced; and the specific validation error, so it knows what to look for. \"Line items sum to 870.00 but stated_total is 920.00; re-check that every receipt was captured\" sends the model back to find the sixth receipt. A retry that only says \"try again\" gives it no new information, and it tends to reproduce the same answer.",
      "Now the limit, which is the idea this task statement tests hardest. A retry lets the model re-read what it was given. It succeeds for format mismatches, structural output errors, misplaced values and missed items. It is ineffective when the required information is simply absent from the source, or exists only in another document that was not provided. Report two has no cost centre. Asking five times produces either five nulls or, worse, a plausible invention. Return null if the schema allows it and send the record to a person.",
      "So classify before retrying: is this failure fixable from the document or not? Fixable failures get one or two retries with the error. Unfixable ones skip the loop. Either way the loop is bounded; a record that still fails after a couple of attempts goes to human review rather than round again.",
      "You can also design the extraction to check itself. Ask for calculated_total, the model's own sum of the lines, alongside stated_total, the figure printed on the document. A discrepancy now shows up inside the record, with no second system needed to notice it. Add a conflict_detected boolean for sources that contradict themselves, such as a claim form that gives two different travel dates: the model extracts both and raises the flag instead of silently choosing one. Detection and resolution are separate jobs. The flag makes the problem visible; a person or a documented rule resolves it.",
      "The same thinking improves review prompts over time. Give every structured finding a detected_pattern field that names the construct that triggered it, for example \"broad exception handler\" or \"shadowed variable in closure\". When developers dismiss findings, group the dismissals by that field. A pattern that is dismissed nine times in ten tells you exactly which criterion to rewrite and which contrast example to add. Without the field you only know that people are unhappy.",
      "Current SDK features (checked 4 December 2026), such as strict tool inputs and helpers that parse a response straight into a typed object, move the structural check to the platform. They do not remove the need for semantic validation. The platform enforces the schema, your validators enforce the business rules, and the retry loop handles failures of the second kind."
     ],
     "tables": [
      {
       "cap": "Will a retry help?",
       "h": [
        "Failure",
        "Retry?",
        "What to do"
       ],
       "r": [
        [
         "Date in the wrong format",
         "Yes",
         "Retry with the error naming the expected format"
        ],
        [
         "Value extracted into the wrong field",
         "Yes",
         "Retry with the error naming both fields"
        ],
        [
         "Line items do not sum to the stated total",
         "Yes",
         "Retry with both figures; the model looks for the missed item"
        ],
        [
         "Field empty because the document never states it",
         "No",
         "Return null and route to human review"
        ],
        [
         "Value exists only in another document not supplied",
         "No",
         "Supply that document or route to review"
        ],
        [
         "The source contradicts itself",
         "No",
         "Extract both values, set conflict_detected, route to review"
        ]
       ]
      }
     ],
     "code": {
      "cap": "The retry message carries three things",
      "text": "retry = (\n    f\"Original document:\\n{document}\\n\\n\"\n    f\"Your extraction:\\n{json.dumps(failed)}\\n\\n\"\n    \"Validation error: line items sum to 870.00 but \"\n    \"stated_total is 920.00. Re-read the document, capture \"\n    \"every receipt and return the corrected extraction.\"\n)\n\n# Self-checking record after the corrected retry\n{\n  \"calculated_total\": 920.00,\n  \"stated_total\": 920.00,\n  \"conflict_detected\": false,\n  \"cost_centre\": null\n}"
     },
     "know": [
      "Tool use removes schema syntax errors; semantic errors (values that do not sum, wrong field placement) need separate validation.",
      "Retry-with-error-feedback: the original document, the failed extraction and the specific validation error.",
      "A retry without the specific error tends to repeat the mistake.",
      "Retries work for format mismatches and structural output errors.",
      "Retries are ineffective when the information is absent from the source or exists only in a document that was not provided.",
      "For absent information, return null where allowed and route to human review; do not keep retrying.",
      "Extract calculated_total alongside stated_total to flag discrepancies inside the record.",
      "Add conflict_detected booleans for inconsistent source data; extract both values rather than picking one.",
      "Add detected_pattern to findings so dismissed findings can be analysed by the construct that triggered them.",
      "Bound the retry loop and send persistent failures to a person."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q8--domain-4-the-retry-that-cannot-work"
     ],
     "traps": [
      {
       "move": "Retry until the missing field is filled",
       "why": "If the source does not contain the value, more attempts give nulls or inventions. Return null and route the record to human review."
      },
      {
       "move": "Resend the same prompt, since output varies between runs",
       "why": "With no error attached the model has nothing new to act on. Send the document, the failed extraction and the specific error."
      },
      {
       "move": "Send every validation failure straight to human review",
       "why": "Format and structural failures are fixable in one retry with the error. Reserve people for what the model cannot put right."
      },
      {
       "move": "Treat a passing schema check as a correct extraction",
       "why": "Schemas check shape. Totals, date order and field placement need semantic validation."
      },
      {
       "move": "Let the model pick the more likely value when the document contradicts itself",
       "why": "That hides the conflict behind a guess. Extract both values, set conflict_detected and route the case."
      },
      {
       "move": "Tell the model to find the missing value by reading more carefully",
       "why": "Careful reading cannot recover what is not on the page, and the pressure invites fabrication. Classify the failure first."
      },
      {
       "move": "Count dismissed findings in total and leave it there",
       "why": "A total says people are unhappy, not why. Record detected_pattern and analyse dismissals by pattern."
      },
      {
       "move": "Retry with only the error message to save tokens",
       "why": "Without the original document the model cannot re-examine the source. All three parts go in the follow-up."
      }
     ]
    },
    {
     "title": "4.5 · Batch processing",
     "video": [
      "Watch Lessons 4.4 to 4.6 (29 min) · this skill starts at 11:01",
      "https://youtu.be/VkVqMaKbpsM?t=661"
     ],
     "w": null,
     "short": "The Message Batches API costs half as much and may take up to 24 hours, with no latency guarantee and no mid-request tool calls. Use it for work nobody is waiting on and keep blocking work synchronous. Match results by custom_id, resubmit only the failures with a change, and tune the prompt on a sample first.",
     "terms": [
      [
       "Message Batches API",
       "the asynchronous route: many requests submitted together, results collected later, at half the cost"
      ],
      [
       "synchronous API",
       "one request, one answer, returned while the caller waits"
      ],
      [
       "blocking workflow",
       "work that a person or a pipeline is held up by until the result arrives, such as a pre-merge check"
      ],
      [
       "latency-tolerant workload",
       "work whose results are used later, such as an overnight report or a weekly audit"
      ],
      [
       "processing window",
       "the maximum time a batch may take: up to 24 hours"
      ],
      [
       "latency SLA",
       "a promise to deliver within a stated time; the batch API gives none"
      ],
      [
       "custom_id",
       "the identifier you put on each batch request so its result can be matched to it"
      ],
      [
       "first-pass success rate",
       "the share of requests that succeed on the first submission"
      ]
     ],
     "scope": "Design efficient batch processing: the facts of the Message Batches API, matching the API to the workflow's latency needs, calculating submission frequency from an SLA, handling failures by custom_id with appropriate changes, and refining prompts on a sample before a large run.",
     "lesson": [
      "A software company runs two Claude jobs. One checks each pull request for licence problems before it can merge; a developer sits and waits. The other audits all third-party dependencies overnight and the compliance lead reads the result at nine. The finance director has heard that batch processing is half price and wants both moved.",
      "The facts the exam tests about the Message Batches API are five. It saves 50% against synchronous calls. It has a processing window of up to 24 hours. It has no guaranteed latency SLA, so \"usually done in under an hour\" is an observation, not something to design on. It does not support multi-turn tool calling within a single request: an item cannot run a tool mid-request and continue from the result. And every request carries a custom_id that ties its result back to it.",
      "From those facts comes one rule: synchronous for blocking workflows, batch for latency-tolerant ones. The pre-merge check blocks a person, so a result that might take a day is unacceptable at any price. The overnight audit loses nothing by waiting and costs half as much. The director gets the saving on one job, not two.",
      "Hybrid proposals fail for the same reason. \"Batch it and poll for completion\" still leaves the developer waiting for an unbounded time. \"Batch it with a timeout that falls back to a real-time call\" adds machinery in order to design around best-case timing, when the simple answer is to use the right API for each job. And \"avoid batch because results come back out of order\" misreads the feature: results are matched by custom_id, so order does not matter.",
      "The tool limit shapes pipeline design. If a step needs your own tool to run part-way through, such as a lookup in the dependency register whose result changes what happens next, that step cannot live inside one batch item. Run it synchronously, or resolve the lookup before submission and put its result in the prompt. Current docs (checked 4 December 2026) treat Anthropic-run server tools differently from tools your code executes; the guide's statement is the exam answer.",
      "SLA questions are arithmetic on the worst case. Suppose documents arrive all day and each must be processed within 30 hours. Allow the full 24 for processing. That leaves 6 hours for a document to wait for the next submission, so batches must go at least every 6 hours, and every 4 hours gives a margin: a document waits at most 4 hours, then at most 24, and is done by hour 28. The guide's own example is exactly this, 4-hour windows for a 30-hour SLA. With a 36-hour promise the same sum leaves 12 hours, so 8-hourly submissions are safe.",
      "Failures are handled per item. Read the results, collect the custom_id of each failure, and resubmit only those, with a change that addresses the cause. A document that exceeded the context limit will exceed it again unless it is chunked. Resubmitting the whole batch pays a second time for every request that already worked.",
      "The cheapest failure is the one that never happens. Before a large run, refine the prompt on a small sample that covers the range of documents and edge cases, and only then submit the volume. A higher first-pass success rate means fewer resubmissions, and each resubmission cycle can cost up to another day.",
      "For reference, not for recall: current docs (checked 4 December 2026) give a batch limit of 100,000 requests or 256 MB, say most batches finish in under an hour, mark unfinished requests as expired at 24 hours, and keep results for 29 days. An expired request is one more failure to resubmit."
     ],
     "tables": [
      {
       "cap": "Which API for which job",
       "h": [
        "Workload",
        "Is anyone waiting?",
        "API"
       ],
       "r": [
        [
         "Pre-merge check on a pull request",
         "Yes, the developer",
         "Synchronous"
        ],
        [
         "Review comments during an open review",
         "Yes",
         "Synchronous"
        ],
        [
         "Overnight technical-debt or dependency report",
         "No, read next morning",
         "Batch"
        ],
        [
         "Weekly audit",
         "No",
         "Batch"
        ],
        [
         "Nightly test generation",
         "No",
         "Batch"
        ],
        [
         "A step that must call your own tool mid-request",
         "Not the point",
         "Synchronous for that step"
        ]
       ]
      },
      {
       "cap": "Submission frequency from an SLA",
       "h": [
        "Promise",
        "Minus 24 h window",
        "Safe submission interval"
       ],
       "r": [
        [
         "30 hours",
         "6 hours left",
         "Every 4 hours (6 leaves no margin)"
        ],
        [
         "36 hours",
         "12 hours left",
         "Every 8 hours"
        ],
        [
         "24 hours or less",
         "Nothing left",
         "Batch cannot back this promise"
        ]
       ]
      }
     ],
     "code": {
      "cap": "custom_id ties each result to its request",
      "text": "batch = client.messages.batches.create(\n    requests=[\n        {\n            \"custom_id\": f\"dep-audit-{pkg.id}\",\n            \"params\": {\n                \"model\": MODEL_ID,\n                \"max_tokens\": 2048,\n                \"messages\": [{\"role\": \"user\", \"content\": pkg.text}],\n            },\n        }\n        for pkg in packages\n    ]\n)\n\n# later: collect failures only\nfailed = [\n    r.custom_id\n    for r in client.messages.batches.results(batch.id)\n    if r.result.type != \"succeeded\"\n]\n# resubmit only `failed`, chunking any that were too long"
     },
     "know": [
      "Message Batches API: 50% cost saving, up to a 24-hour processing window, no guaranteed latency SLA.",
      "Batch suits non-blocking, latency-tolerant work: overnight reports, weekly audits, nightly test generation.",
      "Batch is wrong for blocking workflows such as pre-merge checks, however large the saving.",
      "No multi-turn tool calling within a single batch request: tools cannot run mid-request and return results.",
      "custom_id correlates each request with its result; result order does not matter.",
      "Plan to the 24-hour maximum, not to typical completion times.",
      "SLA arithmetic: a 30-hour promise with a 24-hour window means submitting every 4 hours.",
      "Resubmit only failed items, identified by custom_id, with a change such as chunking an oversized document.",
      "Refine the prompt on a sample set before the full run to raise first-pass success and cut resubmission cost.",
      "Polling or timeout fallbacks do not make batch suitable for blocking work."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q8--domain-4-the-retry-that-cannot-work"
     ],
     "traps": [
      {
       "move": "Move every workflow to batch for the 50% saving",
       "why": "A blocking check could wait up to a day with no guarantee. Batch only latency-tolerant work and keep blocking work synchronous."
      },
      {
       "move": "Batch the pre-merge check and poll until it completes",
       "why": "Polling tells you when it finishes; it does not make it finish sooner. The developer is still blocked."
      },
      {
       "move": "Batch with a timeout that falls back to a real-time call",
       "why": "It adds complexity to design around best-case timing. Match each workflow to the right API instead."
      },
      {
       "move": "Rely on batches usually finishing within the hour",
       "why": "There is no latency SLA. Design for the 24-hour maximum."
      },
      {
       "move": "Avoid batch because results may come back in a different order",
       "why": "Results are matched by custom_id, so order is irrelevant. This is a misconception, not a constraint."
      },
      {
       "move": "Resubmit the whole batch when some documents fail",
       "why": "You pay again for every success. Resubmit only the failed custom_ids."
      },
      {
       "move": "Resubmit a failed oversized document unchanged",
       "why": "It fails again for the same reason. Change it first, for example by chunking."
      },
      {
       "move": "Submit once every 6 hours for a 30-hour SLA",
       "why": "A document can wait 6 hours and then take 24, which uses the whole 30 with no margin. Submit every 4 hours."
      }
     ]
    },
    {
     "title": "4.6 · Multi-instance and multi-pass review",
     "video": [
      "Watch Lessons 4.4 to 4.6 (29 min) · this skill starts at 18:37",
      "https://youtu.be/VkVqMaKbpsM?t=1117"
     ],
     "w": null,
     "short": "A model reviewing its own work in the same session keeps the reasoning that produced it and tends to agree with itself. Use an independent instance that sees only the output. Split a large review into per-file passes and a separate cross-file integration pass. Have findings carry a confidence so review can be routed, and calibrate before relying on it.",
     "terms": [
      [
       "self-review",
       "the generating session is asked to check its own output, with its original reasoning still in context"
      ],
      [
       "independent review instance",
       "a separate Claude invocation that receives the output without the generator's reasoning"
      ],
      [
       "attention dilution",
       "uneven depth when one pass covers too much: thorough on some files, thin on others"
      ],
      [
       "per-file pass",
       "one invocation reviewing one file for local issues"
      ],
      [
       "integration pass",
       "a separate pass over the whole change for cross-file data flow and contradictions"
      ],
      [
       "verification pass",
       "a pass that checks findings and reports a confidence for each"
      ],
      [
       "calibrated routing",
       "sending findings to the developer or to human review using thresholds checked against labelled examples"
      ]
     ],
     "scope": "Design multi-instance and multi-pass review: why self-review is limited, using a second independent instance without the generator's reasoning, splitting large multi-file reviews into per-file passes plus an integration pass, and running verification passes that report confidence for calibrated routing.",
     "lesson": [
      "A platform team has Claude write database migration scripts and then asks, in the same conversation, \"now check that for mistakes\". The check nearly always comes back clean. Two weeks later a migration drops a column that another service still reads.",
      "That is the self-review limitation. The session that generated the script still holds the reasoning behind every choice in it. Asked to review, it re-reads its own argument and finds it persuasive. A model retains reasoning context from generation, which makes it less likely to question its own decisions in the same session.",
      "Stronger wording does not fix this, and neither does more thinking. \"Review very carefully\" is addressed to the same context. Extended thinking gives that context more room to reason from the same starting point. The exam guide is explicit: an independent review instance, without the prior reasoning context, is more effective at catching subtle issues than self-review instructions or extended thinking.",
      "So the reviewer is a second instance. It receives the migration script and the review criteria and nothing else: no conversation history, no explanation from the author. It has to judge what is on the page, which is what a human reviewer on another team would do.",
      "The second problem is size. A pull request touches eleven files and one review pass reads them all together. The result is recognisable: detailed comments on the first few files, a line or two on the rest, an obvious bug missed in the middle, and a retry pattern flagged in one file while identical code in another is approved. This is attention dilution, and it produces contradictory findings as well as shallow ones.",
      "The fix is to split the review into focused passes. First, a per-file pass for each file, looking only for local issues, so every file gets a whole invocation's attention and the same depth. Then a separate integration pass that looks across files: how data flows from one module to the next, whether a caller and a callee agree on a contract, and whether the per-file findings contradict each other.",
      "Two tempting alternatives are wrong. A higher-tier model with a larger context window can hold all eleven files, but capacity is not attention, and it still spreads its effort unevenly. Running three full-PR reviews and keeping only the issues that appear in at least two of them looks rigorous but suppresses real bugs that are caught intermittently. Asking developers to submit smaller pull requests moves the burden to people without improving the system.",
      "Finally, routing. In a verification pass, have the model report a confidence beside each finding. That lets you send clear findings straight to the developer and doubtful ones to a person. Treat the number as a ranking aid until it has been checked: compare reported confidence with actual correctness on labelled examples and set the threshold from that. Uncalibrated confidence driving automatic decisions repeats the mistake from 4.1.",
      "The extra instances and passes cost more than a single review. Spend it where a missed defect is expensive, such as CI gates, financial extraction and compliance checks, and remember that per-file passes are independent, so they can run in parallel."
     ],
     "tables": [
      {
       "cap": "Symptom to architecture",
       "h": [
        "Symptom",
        "Cause",
        "Fix"
       ],
       "r": [
        [
         "The generator's own review finds nothing",
         "It kept its reasoning",
         "Independent review instance with no generator context"
        ],
        [
         "Deep comments on some files, thin on others",
         "Attention dilution",
         "Per-file passes"
        ],
        [
         "A pattern flagged in one file and approved in another",
         "Attention dilution",
         "Per-file passes plus an integration pass"
        ],
        [
         "Bugs that only appear across files are missed",
         "No cross-file view",
         "Separate integration pass on data flow"
        ],
        [
         "Reviewers drown in uncertain findings",
         "No routing",
         "Confidence per finding, thresholds calibrated on labelled cases"
        ]
       ]
      }
     ],
     "know": [
      "Self-review is limited: the model keeps its generation reasoning and is less likely to question its own decisions.",
      "An independent instance without the prior reasoning catches subtle issues better than self-review instructions or extended thinking.",
      "Give the reviewer the output and the criteria, not the generator's conversation.",
      "Single-pass review of many files causes attention dilution: uneven depth, missed bugs, contradictory findings.",
      "Split into per-file passes for local issues plus a separate integration pass for cross-file data flow.",
      "A larger context window does not fix attention quality.",
      "Requiring agreement across repeated full runs suppresses real issues that are caught only sometimes.",
      "Verification passes report a confidence with each finding so review can be routed.",
      "Calibrate confidence thresholds on labelled examples before routing on them."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q8--domain-4-the-retry-that-cannot-work"
     ],
     "traps": [
      {
       "move": "Ask the generating session to review its own output carefully",
       "why": "It still holds the reasoning that produced the mistake and tends to confirm it. Use a second instance that sees only the output."
      },
      {
       "move": "Turn on extended thinking in the generating session for the review",
       "why": "More reasoning from the same context does not remove the bias. Independence does."
      },
      {
       "move": "Switch to a higher-tier model with a larger context window for the big review",
       "why": "Holding all the files is not the same as attending to them evenly. Split into per-file passes and an integration pass."
      },
      {
       "move": "Run the full review three times and keep only issues found at least twice",
       "why": "Real bugs that are caught intermittently are voted out. Focused passes give consistent depth instead."
      },
      {
       "move": "Require developers to split large pull requests before review",
       "why": "It shifts work to people and leaves the review design unchanged. Fix the architecture."
      },
      {
       "move": "Do per-file passes and stop there",
       "why": "Cross-file data flow and contradictions between findings are invisible to a single-file review. Add the integration pass."
      },
      {
       "move": "Pass the generator's full conversation to the reviewer for context",
       "why": "That hands over the same reasoning and the same bias. The reviewer gets the artefact and the criteria only."
      },
      {
       "move": "Auto-approve anything the reviewer rates above 0.9 confidence",
       "why": "Raw self-reported confidence is uncalibrated. Check it against labelled cases, then set thresholds."
      }
     ]
    }
   ],
   "remember": [
    "Criteria, not moods.",
    "Show two to four, with the why.",
    "Schema fixes shape; code checks meaning.",
    "Batch waits; reviewers must be independent."
   ]
  },
  {
   "id": "d5",
   "code": "D5",
   "title": "Context management and reliability",
   "w": 15,
   "eps": "Lessons 5.1 to 5.6",
   "t": 4,
   "summary": "What the model has in front of it and what happens when something goes wrong: keeping facts through long conversations, escalating for the right reasons, passing errors up with detail, exploring big codebases without losing findings, placing human reviewers where they count, and keeping every claim tied to its source.",
   "links": [
    [
     "▶",
     "Watch Lessons 5.1 to 5.3 · Context, escalation and error propagation (31 min)",
     "https://youtu.be/LGQWVo2pxIo"
    ],
    [
     "▶",
     "Watch Lessons 5.4 to 5.6 · Codebase exploration, human review and provenance (35 min)",
     "https://youtu.be/BgBaKGcwXkQ"
    ],
    [
     "📘",
     "Study guide",
     "read.html?doc=ccar-f/domains/05-context-management-and-reliability.md"
    ],
    [
     "⌨",
     "Build 5.4 to 5.6: exploration, review and provenance (Python, runs offline)",
     "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccar-f/builds/5-4-exploration-review-provenance/"
    ]
   ],
   "highlights": [
    "A summary keeps the gist and drops the numbers. Amounts, dates and reference numbers live in a case facts block that is never summarised.",
    "Escalate on three triggers: the customer asks for a human, the policy has a gap, or the agent cannot make progress. Mood and the model's own confidence score are not triggers.",
    "A failed search and an empty search are different answers. Errors travel up with their type, what was tried, partial results and alternatives.",
    "Context degradation is caused by noise, not by a full window. Findings go in a scratchpad file; noisy digging goes to subagents.",
    "One overall accuracy figure can hide a document type that fails. Break it down, calibrate on labelled data, and keep sampling the confident pile."
   ],
   "subs": [
    {
     "title": "5.1 · Preserving context in long conversations",
     "video": [
      "Watch Lessons 5.1 to 5.3 (31 min) · this skill starts at 1:13",
      "https://youtu.be/LGQWVo2pxIo?t=73"
     ],
     "w": null,
     "short": "Summarising a long conversation loses the exact figures a transaction depends on. Keep those in a structured case facts block that goes into every prompt and is never summarised, trim tool results before they enter the history, and put key findings at the start of long inputs.",
     "terms": [
      [
       "context window",
       "everything the model reads on one request: instructions, the conversation so far, tool results and documents"
      ],
      [
       "progressive summarisation",
       "replacing older turns with a shorter summary, again and again, to free room"
      ],
      [
       "case facts block",
       "a small structured block of transactional facts (amounts, dates, reference numbers, statuses) that your code includes in every prompt, outside the summarised history"
      ],
      [
       "context layer",
       "a part of the prompt kept apart from the conversation history, for example the case facts or a per-issue record"
      ],
      [
       "lost in the middle",
       "the tendency of a model to handle the start and end of a long input reliably and to miss or under-weight what sits in the middle"
      ],
      [
       "tool result trimming",
       "cutting a tool's output down to the fields the task needs before it is added to the history"
      ],
      [
       "stateless API",
       "the Messages API holds no memory between calls, so each request must carry the conversation"
      ],
      [
       "upstream agent",
       "an agent whose output becomes another agent's input"
      ]
     ],
     "scope": "Manage conversation context so that critical information survives long interactions: the risks of progressive summarisation, position effects in long inputs, tool results that pile up, complete history on each request, a persistent case facts block, per-issue structured data, trimmed tool outputs, key findings first, and structured, metadata-rich output from upstream agents.",
     "lesson": [
      "The context window is everything the model reads on one request. Managing it means deciding what goes in. Three kinds of system depend on that decision: long support conversations, pipelines where one agent's output feeds another, and extraction over long documents. When it goes wrong the failure is quiet. The agent does not crash. It simply stops knowing the amount it promised.",
      "Start with summarisation. A long conversation cannot grow for ever, so systems replace older turns with a summary. A summary is built to keep the meaning and drop the detail, and in transactional work the detail is the point. Picture a broadband provider's support agent. In turn two the customer says they were promised a £38.40 credit on account BB-20417 by 14 May. Ten turns and one summary later, the history says the customer is waiting for a credit. The amount, the account and the date have gone, and so has the expectation the customer stated. The exam guide names exactly these casualties: numerical values, percentages, dates and customer-stated expectations.",
      "The fix is structural. Your code extracts transactional facts as they appear (amounts, dates, order or account numbers, statuses) into a persistent case facts block, and includes that block in every prompt, outside the part of the history that gets summarised. The block is never summarised, so it cannot lose precision. When a session covers more than one problem, each issue gets its own structured entry in a separate context layer, with its own identifiers, amounts and status. That stops the late-delivery order's numbers from merging with the billing dispute's numbers when the history is compressed.",
      "Summarisation exists because of a tension. The Messages API is stateless: it remembers nothing between calls, so each request has to carry the conversation, and leaving earlier messages out costs the model its grip on what has been said. Yet the history grows every turn. The case facts block resolves the tension. The precise facts are held separately, so the chatty remainder can be summarised without harm. Cutting turns out at will, on the hope that nothing important was in them, is not a strategy.",
      "Tool results are the second leak, and a larger one than most people expect. A single account lookup can return forty or more fields: audit timestamps, internal codes, routing identifiers. A refund conversation needs perhaps five. The rest are re-sent and re-read on every later turn, so they consume tokens far out of proportion to their value. Trim each result to the relevant fields before it is added to the history, either inside the tool or in a PostToolUse hook. Trimming afterwards is too late, because a result that has entered the history is carried forward from then on.",
      "Position matters as well. Models process the beginning and the end of a long input reliably and may omit findings from the middle. When you combine results from several sources into one input, put a short key-findings summary at the top and organise the detail under explicit section headings. This is a change to the shape of the input. An instruction to read everything carefully leaves every finding where it was.",
      "Finally, look upstream. In a multi-agent pipeline a research subagent that returns its full reasoning chain and raw page content spends the synthesis agent's limited budget on text it cannot use. Change the upstream agent so that it returns structured data: key facts, citations and relevance scores. Require metadata with each item, such as dates, source locations and methodological context, because the downstream agent needs those to combine findings accurately.",
      "One related fact: prompt caching exists and lowers the cost of re-sending an unchanged prefix. The exam guide places its implementation details out of scope, so for the exam it is enough to know what it is for. Read the current mechanics at docs.claude.com when you build."
     ],
     "tables": [
      {
       "cap": "Symptom and structural fix",
       "h": [
        "What you see",
        "The cause",
        "The fix"
       ],
       "r": [
        [
         "The agent says \"your credit\" instead of the exact amount and date",
         "Summarisation compressed the turn that held the figures",
         "Persistent case facts block, outside the summarised history"
        ],
        [
         "Two issues' order numbers get mixed up",
         "One shared summary for several issues",
         "A structured entry per issue in a separate context layer"
        ],
        [
         "Context fills after a handful of lookups",
         "Full tool payloads carried in the history",
         "Trim to the relevant fields before the result enters the history"
        ],
        [
         "The synthesis misses a finding from the fourth of seven sources",
         "The finding sat in the middle of a long input",
         "Key findings first, detail under explicit headings"
        ],
        [
         "The synthesis agent runs out of room",
         "Upstream agents return reasoning and raw content",
         "Upstream agents return key facts, citations, scores and metadata"
        ],
        [
         "The agent contradicts something said earlier",
         "Earlier messages were left out of the request",
         "Send the complete conversation history each time"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A case facts block, rebuilt by code and placed in every prompt",
      "text": "<case_facts>            <!-- never summarised -->\n{\n  \"customer_id\": \"BB-20417\",\n  \"issues\": [\n    { \"id\": \"credit-1\",\n      \"type\": \"promised_credit\",\n      \"amount\": \"GBP 38.40\",\n      \"promised_by\": \"2026-05-14\",\n      \"status\": \"not_applied\",\n      \"customer_expects\": \"credit on the May bill\" },\n    { \"id\": \"fault-1\",\n      \"type\": \"line_fault\",\n      \"ticket\": \"F-77102\",\n      \"reported\": \"2026-05-09\",\n      \"status\": \"engineer_booked\" }\n  ]\n}\n</case_facts>\n<history_summary> ... </history_summary>\n<latest_turns> ... </latest_turns>"
     },
     "know": [
      "Progressive summarisation loses numerical values, percentages, dates and customer-stated expectations.",
      "A persistent case facts block holds transactional facts in every prompt, outside the summarised history, and is never summarised.",
      "Multi-issue sessions need one structured entry per issue (IDs, amounts, statuses) in a separate context layer.",
      "The API is stateless: pass the complete conversation history on each request to keep the conversation coherent.",
      "Tool results accumulate and cost tokens out of proportion to their relevance (forty fields returned, five needed).",
      "Trim tool output to the relevant fields before it enters the history, in the tool or in a PostToolUse hook.",
      "Lost in the middle: start and end are processed reliably; the middle may be skipped.",
      "The position fix is structural: key findings summary first, detail under explicit section headings.",
      "Subagents include metadata (dates, source locations, methodological context) in structured output.",
      "Upstream agents return key facts, citations and relevance scores, not verbose content and reasoning chains, when downstream budgets are tight."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q9--domain-5-the-vanishing-credit"
     ],
     "traps": [
      {
       "move": "Tell the summariser to keep every amount, date and reference number word for word",
       "why": "It is a request, and each round of summarising is another chance to lose a figure. Hold the facts in a case facts block that is never summarised."
      },
      {
       "move": "Move to a model with a larger context window so nothing needs summarising",
       "why": "Sessions and tool output grow to fill any window, and a fuller window makes position effects worse. Structure the context instead."
      },
      {
       "move": "Add a line telling the model to read the whole input with equal care",
       "why": "The lost-in-the-middle effect comes from where information sits. Move the key findings to the start and add section headings."
      },
      {
       "move": "Keep full tool results in the history in case the model needs a field later",
       "why": "Thirty-five unused fields are re-read every turn. Trim before the result enters the history; the tool can be called again if another field is needed."
      },
      {
       "move": "Drop the oldest messages from the request to save tokens",
       "why": "The API is stateless, so what you leave out the model never sees. Summarise the conversational part and keep the facts in their own block."
      },
      {
       "move": "Pass each subagent's full reasoning to the synthesis agent so nothing is lost",
       "why": "The reasoning spends the downstream budget and buries the findings. Return structured facts with citations, scores and metadata."
      },
      {
       "move": "Keep one running summary for a customer with three separate issues",
       "why": "The issues' figures blend together. Give each issue its own structured entry with its own IDs, amounts and status."
      }
     ]
    },
    {
     "title": "5.2 · Escalation and resolving ambiguity",
     "video": [
      "Watch Lessons 5.1 to 5.3 (31 min) · this skill starts at 12:10",
      "https://youtu.be/LGQWVo2pxIo?t=730"
     ],
     "w": null,
     "short": "Hand over to a person when the customer asks for one, when the policy has a gap or needs an exception, or when the agent has tried and cannot make progress. Sentiment and the model's own confidence score are poor guides. When a lookup returns several matching customers, ask for another identifier.",
     "terms": [
      [
       "escalation",
       "handing a conversation or a decision from the agent to a person"
      ],
      [
       "escalation trigger",
       "the condition that should cause a hand-over"
      ],
      [
       "policy gap",
       "a request the written policy does not cover or covers ambiguously; a person must decide"
      ],
      [
       "policy violation",
       "a request the policy clearly refuses; the agent can give that answer itself"
      ],
      [
       "first-contact resolution",
       "the share of cases settled in the first conversation, without a hand-over"
      ],
      [
       "self-reported confidence",
       "a score the model gives for how sure it is of its own answer"
      ],
      [
       "few-shot examples",
       "a handful of sample cases in the prompt, each shown with the right decision"
      ],
      [
       "disambiguation",
       "asking for a further identifier when a search returns more than one match"
      ]
     ],
     "scope": "Design escalation and ambiguity resolution: the appropriate triggers, immediate hand-over on an explicit request versus offering to resolve a straightforward issue, why sentiment and self-reported confidence are unreliable proxies for complexity, explicit criteria with few-shot examples in the system prompt, and clarification rather than heuristic selection when a lookup returns several matches.",
     "lesson": [
      "A support agent has two ways to fail. It can hand over cases it could have closed, which wastes people's time and drags down first-contact resolution. Or it can hold on to cases it has no business deciding, which produces wrong answers with confidence. Escalation design is about putting the line in the right place and making the agent able to see it.",
      "There are three appropriate triggers. The first is an explicit request: the customer says they want a person. The agent honours it at once, in that reply, without investigating first and without asking for a chance to help. The second is a policy exception or gap: the request sits outside what the documented policy covers, or the policy is ambiguous about it. The agent cannot write policy mid-conversation, so a person decides. The third is inability to make meaningful progress: the agent has genuinely tried and is stuck, for example because a tool keeps failing after local retries or the case needs access the agent does not have.",
      "Note the wording of the second trigger in the exam guide: policy exceptions and gaps, not just complex cases. Complexity alone is not a reason to escalate. And a gap is different from a violation. Take a gym chain whose policy lets members freeze a membership for injury with a doctor's note. A member who asks for a refund of last year's fees is asking for something the policy plainly refuses, and the agent can say no. A member who asks to freeze for a six-month overseas work posting is asking about something the policy never mentions. That is a gap, and it goes to a person. The exam guide's own example is a customer asking for a competitor's price to be matched when the policy only addresses the company's own price adjustments.",
      "Two signals are tempting and unreliable. Sentiment measures how upset the customer is, and upset does not track difficulty. A furious member whose direct debit was taken twice has a simple case: apologise, refund the duplicate, confirm. A calm, courteous member asking for the overseas freeze has the hard one. The model's self-reported confidence is the other. It is poorly calibrated: models are often sure of themselves on precisely the cases they are getting wrong, and hesitant on cases with an obvious answer. An agent routed by that score escalates the easy work and keeps the hard work, which is the failure pattern the exam describes.",
      "Frustration needs a more careful rule than escalate or do not escalate. If the customer is frustrated and the issue is within the agent's capability, the agent acknowledges the frustration and offers the resolution. If the customer then repeats that they would rather have a person, the agent hands over. If the customer asked for a person at the outset, there is nothing to offer first.",
      "Ambiguity in tool results follows the same spirit of not guessing. A search for a customer by name can return three records. The agent asks for another identifier, such as an email address, a postcode or an order number. It does not choose the most recently active record or the one with the most orders. A wrong choice exposes one person's details to another or applies a refund to the wrong account.",
      "When calibration is poor, the proportionate first fix is in the prompt: explicit escalation criteria in the system prompt, with few-shot examples showing when to escalate and when to resolve. The examples address the root cause, which is an unclear decision boundary. A separately trained classifier or a sentiment pipeline is infrastructure reached for before the cheap fix has been tried. Rules that must hold without exception, such as a refund ceiling, belong in code (Domain 1, task 1.4); the judgement about when a person is needed is taught with criteria and examples.",
      "A hand-over should carry its own context. The person receiving it may not have the transcript, so the agent passes a structured summary: who the customer is, what the issue is, what was found and tried, and the recommended next step. That keeps the work already done from being repeated."
     ],
     "tables": [
      {
       "cap": "Escalate or resolve",
       "h": [
        "Situation",
        "Right move",
        "Why"
       ],
       "r": [
        [
         "\"I want to speak to a person\" in the first message",
         "Hand over now",
         "An explicit request is honoured immediately, with no investigation first"
        ],
        [
         "Angry customer, simple fix within the agent's reach",
         "Acknowledge and offer the fix",
         "Frustration is not complexity"
        ],
        [
         "Same customer repeats that they want a person",
         "Hand over",
         "They were offered a resolution and declined it"
        ],
        [
         "Request the policy clearly refuses",
         "Decline and explain",
         "A violation has a documented answer"
        ],
        [
         "Request the policy does not mention or is ambiguous about",
         "Hand over",
         "A gap needs a human decision"
        ],
        [
         "Tool still failing after the agent's own retries",
         "Hand over with what was tried",
         "No meaningful progress is possible"
        ],
        [
         "Three customer records match the name",
         "Ask for another identifier",
         "Picking by a heuristic risks the wrong account"
        ]
       ]
      }
     ],
     "know": [
      "Three appropriate triggers: an explicit request for a human, a policy exception or gap, and inability to make meaningful progress.",
      "Complexity on its own is not a trigger. A gap is escalated; a clear violation is answered.",
      "An explicit request for a human is honoured immediately, without first attempting investigation.",
      "Frustrated but resolvable: acknowledge, offer the resolution, and escalate only if the customer reiterates the preference.",
      "Sentiment does not correlate with case complexity.",
      "Self-reported confidence is poorly calibrated: over-confident on hard cases, under-confident on easy ones.",
      "Several matching customers: ask for additional identifiers. Never select by most recent, most active or any other heuristic.",
      "The first fix for poor calibration is explicit criteria plus few-shot examples in the system prompt.",
      "A classifier or sentiment pipeline comes after prompt work, not before.",
      "Hand-overs carry a structured summary so the person does not start from nothing."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q9--domain-5-the-vanishing-credit"
     ],
     "traps": [
      {
       "move": "Have the agent rate its confidence from 1 to 10 and route low scores to a person",
       "why": "The score is poorly calibrated, and the agent is already wrongly confident on the hard cases. Use explicit criteria with few-shot examples."
      },
      {
       "move": "Escalate automatically when negative sentiment crosses a threshold",
       "why": "Sentiment measures mood, not difficulty. It sends easy angry cases to people and keeps calm policy gaps with the agent."
      },
      {
       "move": "Train a classifier on past tickets to predict which requests need a person",
       "why": "It needs labelled data and new infrastructure before the proportionate fix, a clearer prompt, has been tried."
      },
      {
       "move": "Try a quick resolution first when the customer has asked for a human, to protect the resolution rate",
       "why": "An explicit request is honoured at once. Offering to help first is for frustration without such a request."
      },
      {
       "move": "Pick the most recently active record when several customers match",
       "why": "Any heuristic can choose the wrong person, which is a privacy breach or a wrong action. Ask for another identifier."
      },
      {
       "move": "Escalate every case that looks complicated",
       "why": "Complexity is not a trigger. Escalate for a human request, a policy gap or exception, or no progress."
      },
      {
       "move": "Let the agent grant a reasonable exception when the policy is silent",
       "why": "The agent does not make policy. Silence or ambiguity in the policy is a gap, and a gap goes to a person."
      }
     ]
    },
    {
     "title": "5.3 · Error propagation across agents",
     "video": [
      "Watch Lessons 5.1 to 5.3 (31 min) · this skill starts at 20:20",
      "https://youtu.be/LGQWVo2pxIo?t=1220"
     ],
     "w": null,
     "short": "A subagent that fails tells the coordinator the failure type, what it attempted, any partial results and possible alternatives. It tries to recover locally first. A failed search and a search that found nothing are reported differently, and the final synthesis says where coverage is thin.",
     "terms": [
      [
       "error propagation",
       "how a failure in one agent reaches the agent that depends on it"
      ],
      [
       "structured error context",
       "an error report with fields: failure type, what was attempted, partial results, alternatives"
      ],
      [
       "transient failure",
       "a temporary fault such as a timeout or rate limit; a retry may work"
      ],
      [
       "access failure",
       "the tool could not reach the data at all, so nothing is known"
      ],
      [
       "valid empty result",
       "the query ran successfully and matched nothing; that is the answer"
      ],
      [
       "silent suppression",
       "catching an error and returning an empty result marked as success"
      ],
      [
       "local recovery",
       "the subagent retrying or falling back by itself before reporting upward"
      ],
      [
       "coverage annotation",
       "a note in the final output saying which areas are well supported and which have gaps, and why"
      ]
     ],
     "scope": "Implement error propagation in multi-agent systems: structured error context that lets the coordinator choose a recovery, the difference between access failures and valid empty results, why generic statuses hide useful context, why silent suppression and whole-workflow termination are both anti-patterns, local recovery before propagation, and coverage annotations in synthesis output.",
     "lesson": [
      "In a coordinator-and-subagents system the coordinator only knows what its subagents tell it. When a subagent fails, the quality of its report decides whether the system recovers sensibly, stops for no good reason, or produces a confident report with a hole in it.",
      "Use a due-diligence research system as the example. The coordinator sends five subagents to five sources for a report on a supplier. The one querying the companies registry times out. A useful report from that subagent has four parts. The failure type, because the response differs: a transient fault may clear on retry, a validation fault needs a corrected query, a business fault means a rule was broken, a permission fault will not clear until access changes. What was attempted: the tool, the query and its parameters, because the coordinator cannot adjust a query it cannot see. Partial results, because two filings retrieved before the timeout are still two filings. And alternatives the subagent can suggest from its knowledge of the source: a narrower date range, a mirror of the registry, a different search key.",
      "With that context the coordinator has real choices. It can retry the same query, retry a modified one, switch to an alternative source, continue with the partial results, or escalate. Without it, it has none.",
      "Two responses to failure are anti-patterns, and they sit at opposite extremes. Silent suppression is the first: the subagent catches the timeout and returns an empty list with a success status. The coordinator concludes that the registry was searched and had nothing. It does not retry and does not look elsewhere, and the final report omits the supplier's filings without any sign that something is missing. This is the more dangerous of the two because no one downstream can detect it. The second is terminating the whole workflow because one subagent failed. Four subagents finished their work, and all of it is discarded when a targeted recovery would probably have succeeded.",
      "A third answer is tempting because half of it is right: retry with backoff inside the subagent and, when retries are exhausted, return a generic status such as \"search unavailable\". Retrying locally is correct. The generic status is the problem. It hides the query, the partial results and the alternatives from the only agent that can act on them.",
      "The distinction the exam tests most directly is between an access failure and a valid empty result. An access failure means the tool never reached the data: a timeout, a refused connection, a permission denial. Nothing has been learned, and the coordinator must decide whether to retry. A valid empty result means the query ran and matched nothing. That is a real answer and needs no retry. Report them identically and you get one of two faults: failed searches treated as \"none found\" and never retried, or genuine empty results retried again and again.",
      "Responsibility is split. The subagent attempts local recovery for transient failures, with its own retries and fallbacks, and propagates only the errors it cannot resolve, including what it attempted and anything it gathered. That keeps retry logic out of the coordinator. The coordinator's job is the decision that needs the wider view.",
      "The last piece is honesty in the output. When synthesis combines findings and one source was unavailable, the report carries coverage annotations: these findings are well supported by several sources; this section is limited because the registry could not be reached. A reader can then tell an unavailable source from an irrelevant topic. Leaving the section out says nothing, and silence reads as completeness."
     ],
     "tables": [
      {
       "cap": "Failed or empty",
       "h": [
        "",
        "Access failure",
        "Valid empty result"
       ],
       "r": [
        [
         "What happened",
         "Timeout, connection error or permission denial; the query did not run",
         "The query ran and matched nothing"
        ],
        [
         "What is known",
         "Nothing",
         "There are no matches"
        ],
        [
         "Status to report",
         "Error, with failure type and whether a retry may help",
         "Success, with an empty result and a plain message"
        ],
        [
         "Coordinator's next step",
         "Decide: retry, modify, switch source, proceed with partial results",
         "Accept the answer; do not retry"
        ]
       ]
      },
      {
       "cap": "Failure type and usual response",
       "h": [
        "Failure type",
        "Example",
        "Usual response"
       ],
       "r": [
        [
         "Transient",
         "Timeout, rate limit",
         "Retry locally, then report if it persists"
        ],
        [
         "Validation",
         "Malformed query or parameter",
         "Correct the input and try again"
        ],
        [
         "Business",
         "A rule forbids the action",
         "Do not retry; use an alternative or escalate"
        ],
        [
         "Permission",
         "Access denied",
         "Do not retry; needs an authorisation change or another source"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Structured error context from a subagent, and a valid empty result for contrast",
      "text": "// Access failure after local retries\n{\n  \"status\": \"error\",\n  \"failure_type\": \"transient\",\n  \"attempted\": {\n    \"tool\": \"search_registry\",\n    \"query\": \"Hallam Freight Ltd filings\",\n    \"date_range\": \"2021-2026\",\n    \"retries\": 3\n  },\n  \"partial_results\": [\n    { \"doc\": \"Annual accounts 2024\", \"retrieved\": true }\n  ],\n  \"alternatives\": [\n    \"Narrow the range to 2024-2026\",\n    \"Query the registry mirror\",\n    \"Search by company number instead of name\"\n  ]\n}\n\n// Valid empty result: the query ran\n{\n  \"status\": \"success\",\n  \"results\": [],\n  \"message\": \"Query executed. No filings match.\"\n}"
     },
     "know": [
      "Structured error context has four parts: failure type, what was attempted, partial results, potential alternatives.",
      "Failure types: transient, validation, business, permission. Each calls for a different response.",
      "An access failure needs a retry decision; a valid empty result is an answer and is not retried.",
      "Silent suppression (an empty result marked as success) hides the gap from everyone downstream.",
      "Terminating the whole workflow on one failure throws away completed work.",
      "A generic status such as \"search unavailable\" hides the context the coordinator needs.",
      "Subagents recover locally from transient failures and propagate only what they cannot resolve.",
      "A propagated error always includes what was attempted and any partial results.",
      "Synthesis output carries coverage annotations: well supported versus gaps caused by unavailable sources."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q10--domain-5-the-quiet-timeout"
     ],
     "traps": [
      {
       "move": "Catch the timeout and return an empty result set marked as successful",
       "why": "The coordinator reads it as \"searched, nothing found\" and never recovers. Return structured error context instead."
      },
      {
       "move": "Send the exception to a top-level handler that stops the whole workflow",
       "why": "One failure discards every other subagent's finished work. Let the coordinator assess it and recover."
      },
      {
       "move": "Retry with backoff, then return a generic \"search unavailable\" status",
       "why": "The retry is right; the generic status hides the query, the partial results and the alternatives."
      },
      {
       "move": "Retry a search that ran and returned no matches",
       "why": "A valid empty result is the answer. Retrying a query that will always be empty wastes time."
      },
      {
       "move": "Have the coordinator own every retry for every subagent",
       "why": "Transient faults are handled where they occur. The subagent recovers locally and reports only what persists."
      },
      {
       "move": "Leave the affected section out of the final report so it reads cleanly",
       "why": "A silent omission looks like complete coverage. Annotate the gap and its cause."
      },
      {
       "move": "Throw away the documents gathered before the failure, since the task failed",
       "why": "Partial results are still results. Return them with the error so the coordinator can use them."
      }
     ]
    },
    {
     "title": "5.4 · Context in large codebase exploration",
     "video": [
      "Watch Lessons 5.4 to 5.6 (35 min) · this skill starts at 1:11",
      "https://youtu.be/BgBaKGcwXkQ?t=71"
     ],
     "w": null,
     "short": "In a long exploration the model starts describing typical patterns instead of the specific classes it found, because discovery output has buried its early findings. Keep findings in a scratchpad file, send noisy digging to subagents, summarise between phases, use /compact, and export state to a manifest so a crash does not cost the session.",
     "terms": [
      [
       "context degradation",
       "the model losing its hold on earlier findings in a long session: inconsistent answers and generic descriptions replace specifics"
      ],
      [
       "scratchpad file",
       "a file where the agent records key findings and which it re-reads later; it lives outside the conversation"
      ],
      [
       "subagent delegation",
       "handing a specific investigation to a separate agent with its own context, which returns a summary"
      ],
      [
       "context isolation",
       "keeping one agent's verbose working output out of another agent's context"
      ],
      [
       "phase summary",
       "a short record of what one exploration phase found, placed in the first prompt of the next phase's subagents"
      ],
      [
       "/compact",
       "the Claude Code command that summarises the conversation so far to free context; it accepts optional focus instructions"
      ],
      [
       "state manifest",
       "a structured export of an agent's state (explored paths, findings, next steps) saved to a known location"
      ],
      [
       "crash recovery",
       "resuming after a failure by loading the manifest and injecting it into agent prompts"
      ]
     ],
     "scope": "Manage context during large codebase exploration: recognising context degradation, scratchpad files that persist key findings across context boundaries, subagents that isolate verbose exploration while the main agent coordinates, summaries injected between phases, structured state exports and a manifest for crash recovery, and /compact for sessions filling with discovery output.",
     "lesson": [
      "Exploring an unfamiliar codebase is about the most context-hungry thing an agent does. Every step produces bulk: file contents, search hits, directory listings. Over a long session that bulk causes a specific failure the exam expects you to recognise from its symptom.",
      "The symptom is a drift from the specific to the generic, together with inconsistent answers. Early in a session on a logistics codebase the agent tells you that ShipmentPlanner in planning/planner.py calls RateCache.lookup before CarrierClient.quote. Two hours and many files later you ask about the same flow and it tells you the service follows a typical planner pattern with a cache in front of an external client. The precise finding has not been deleted. It sits far back in the context under a great deal of newer output, and the model is no longer using it. This is context degradation.",
      "Because the cause is noise and not a shortage of room, a larger context window does not cure it. More room fills with the same discovery output. The remedies all work by keeping the important findings out of the pile, or keeping the pile out of the main context.",
      "The first remedy is a scratchpad file. The agent records key findings as it goes (class names, file paths, call chains, open questions) and refers back to the file when later questions come up. The file is outside the conversation, so it holds its precision however long the session runs. Set this up at the start of any extended exploration. It is a working method, not a rescue.",
      "The second is subagent delegation. The main agent spawns a subagent for a specific question, such as finding every test file for the planner or tracing what the refund flow depends on. The subagent reads and searches as verbosely as it needs to in its own context and returns a compact structured summary. The main agent's context keeps only the conclusions and stays fit for high-level coordination. People tend to think of subagents as a way to run things in parallel. In this task statement their value is isolation.",
      "Exploration often runs in phases: map the architecture, then examine particular components. A subagent starts with a fresh context and does not see the parent's conversation, so before spawning the next phase the main agent summarises the key findings of the last one and injects that summary into each new subagent's initial context. Without it the new subagents rediscover what is already known. Handing each of them the full transcript is the opposite mistake: it brings the noise along.",
      "In Claude Code, /compact reduces context usage during an extended session by summarising the conversation so far. It is the right tool when the context is filling with verbose discovery output, and it works better used before the session is in trouble. You can give it focus instructions saying what the summary should keep. Whatever the summary leaves out is no longer in the context, which is one more reason for durable findings to live in the scratchpad file.",
      "Long sessions also end badly sometimes: a crash, a dropped connection, an exhausted context. Design for it with structured state persistence. Each agent exports its state to a known location: what it has explored, what it found, which phase it is in and what comes next. On resume, the coordinator loads the manifest and injects the state into the agents' prompts, and work continues from where it stopped. Restarting from a blank session to shake off degradation, with nothing saved, loses everything that was learned. Current Claude Code can also resume a session with its history; the exam guide's answer for crash recovery is the manifest."
     ],
     "tables": [
      {
       "cap": "Which tool for which problem",
       "h": [
        "Problem",
        "Tool",
        "How it helps"
       ],
       "r": [
        [
         "Answers drift to \"typical patterns\"",
         "Scratchpad file",
         "Findings are kept outside the conversation and re-read when needed"
        ],
        [
         "Main context fills with file dumps and search hits",
         "Subagent delegation",
         "Noisy work happens in an isolated context; only a summary comes back"
        ],
        [
         "Next-phase subagents repeat earlier exploration",
         "Phase summary injected into their first prompt",
         "They start with the architecture already known"
        ],
        [
         "Context filling with discovery output in Claude Code",
         "/compact",
         "The conversation is summarised to free context"
        ],
        [
         "Session crashes part-way",
         "State manifest at a known location",
         "The coordinator reloads state and injects it into agent prompts"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A state manifest the coordinator loads on resume",
      "text": "{\n  \"session\": \"explore-shipment-planning\",\n  \"phase\": 2,\n  \"explored\": [\n    \"planning/planner.py\",\n    \"planning/rate_cache.py\",\n    \"carriers/client.py\"\n  ],\n  \"findings\": {\n    \"call_chain\": \"ShipmentPlanner -> RateCache.lookup -> CarrierClient.quote\",\n    \"risk\": \"RateCache has no expiry for surcharge changes\",\n    \"tests\": \"planner covered; carriers/client.py has none\"\n  },\n  \"next_steps\": [\n    \"Trace error handling in CarrierClient.quote\",\n    \"List callers of RateCache.invalidate\"\n  ],\n  \"scratchpad\": \"notes/exploration.md\"\n}"
     },
     "know": [
      "Context degradation shows as inconsistent answers and references to \"typical patterns\" instead of the specific classes found earlier.",
      "It comes from accumulated verbose output, not from a token limit. A larger window does not fix it.",
      "Scratchpad files persist key findings across context boundaries; the agent refers back to them for later questions.",
      "Subagents investigate specific questions and return summaries, so the main agent keeps high-level coordination.",
      "The main value of subagents here is context isolation, not speed.",
      "Summarise one phase's key findings before spawning the next phase's subagents, and inject the summary into their initial context.",
      "Subagents do not inherit the parent's conversation history.",
      "/compact reduces context usage in extended sessions; it takes optional focus instructions.",
      "Crash recovery: each agent exports structured state to a known location; the coordinator loads the manifest on resume and injects it into agent prompts.",
      "Restarting without saved state loses the accumulated findings."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q9--domain-5-the-vanishing-credit"
     ],
     "traps": [
      {
       "move": "Switch to a larger context window to stop the generic answers",
       "why": "Degradation is noise burying earlier findings, not a lack of room. Keep findings in a scratchpad file."
      },
      {
       "move": "Restart the session and ask the agent to explore more efficiently",
       "why": "Everything learned is lost and the same noise will build up again. Persist findings first, then inject them."
      },
      {
       "move": "Load the whole codebase structure into the first prompt",
       "why": "That fills the context with bulk before any question is asked. Explore step by step and record what matters."
      },
      {
       "move": "Expect phase-two subagents to know what phase one found",
       "why": "A subagent starts with an isolated context. Summarise the findings and put the summary in its first prompt."
      },
      {
       "move": "Give each new subagent the full transcript so nothing is missed",
       "why": "The transcript carries the noise and may exceed the subagent's budget. Pass a summary of key findings."
      },
      {
       "move": "Have the main agent read every file itself to stay close to the code",
       "why": "Its context fills with discovery output and coordination suffers. Delegate specific investigations and keep the summaries."
      },
      {
       "move": "Save /compact for when the context is completely full",
       "why": "By then quality has already dropped. Use it as discovery output accumulates, and keep durable findings in the scratchpad."
      }
     ]
    },
    {
     "title": "5.5 · Human review and confidence calibration",
     "video": [
      "Watch Lessons 5.4 to 5.6 (35 min) · this skill starts at 12:15",
      "https://youtu.be/BgBaKGcwXkQ?t=735"
     ],
     "w": null,
     "short": "An overall accuracy figure can hide a document type or field that fails badly. Measure accuracy by document type and field, calibrate field-level confidence against labelled data, send the most uncertain items to reviewers, and keep sampling the automated high-confidence extractions.",
     "terms": [
      [
       "aggregate accuracy",
       "one accuracy figure across all documents and fields"
      ],
      [
       "segment",
       "a slice of the workload, such as one document type or one field"
      ],
      [
       "field-level confidence",
       "a confidence score the model outputs for each extracted field, not one per document"
      ],
      [
       "calibration",
       "checking confidence scores against known correct answers so that a threshold means a known accuracy"
      ],
      [
       "labelled validation set",
       "documents with verified correct extractions, used to measure accuracy and calibrate thresholds"
      ],
      [
       "stratified random sampling",
       "drawing a random sample from each group (document type, field, confidence band) so every group is checked"
      ],
      [
       "novel error pattern",
       "a kind of mistake that was not present when the system was validated"
      ],
      [
       "review routing",
       "deciding which extractions a person checks"
      ]
     ],
     "scope": "Design human review workflows and confidence calibration for extraction: aggregate accuracy masking weak segments, accuracy analysed by document type and field before review is reduced, field-level confidence scores calibrated on labelled validation sets, stratified random sampling of high-confidence extractions for error-rate measurement and novel pattern detection, and routing low-confidence or ambiguous and contradictory sources to limited reviewers.",
     "lesson": [
      "Human review is how an extraction system stays trustworthy, and reviewers are always in short supply. The design question is where to spend them. This task statement gives a method, and the exam tests each step by offering the shortcut that skips it.",
      "The first shortcut is trusting one number. An insurer's claims extraction reports 97% accuracy overall, and someone proposes automating everything the model is confident about. Break the figure down. Typed online claim forms make up most of the volume and are read almost perfectly. Handwritten paper forms, photographed repair estimates and forms in other languages are a small share of the volume, and on those the amount and date fields may be wrong a third of the time or more. The average is dominated by the easy majority. The weak segments are hidden, and they are often the ones where a mistake costs most.",
      "So the rule is to analyse accuracy by document type and by field, and to verify consistent performance across all segments, before reducing human review. A segment earns automation by its own record.",
      "The second shortcut is treating the model's confidence as a measured probability. Have the model output a confidence score for each field, since a document can have a clearly printed claimant name and a smudged total. Then calibrate. Run the system over a labelled validation set, where the correct values are known, and compare stated confidence with actual accuracy for each field and document type. You may find that 0.9 on dates is right 95 times in 100 while 0.9 on amounts is right 80 times in 100. The review thresholds are set from that evidence, per segment. A raw score with no calibration is a guess about a guess.",
      "With calibrated thresholds, route. Extractions with low model confidence go to a person. So do extractions from ambiguous or contradictory source documents, such as a form whose stated total disagrees with its line items, whatever the score says. Reviewer capacity is limited, so the queue is ordered by uncertainty and the most doubtful items are seen first. Sharing reviewers evenly across all documents spends most of their time confirming extractions that were fine.",
      "The third shortcut is assuming that whatever was automated stays correct. High-confidence extractions flow through with nobody looking. If a supplier changes its form layout and the model begins misreading a field with high confidence, nothing in the low-confidence queue will reveal it. Stratified random sampling of high-confidence extractions is the safeguard: draw a random sample from each stratum (document type, field, confidence band), have people verify it, and track the error rate. It does two jobs. It measures the ongoing error rate in the automated stream, and it detects novel error patterns that the original validation never contained.",
      "Put in order, the method is: measure by segment; calibrate field-level confidence on labelled data; set thresholds and route the uncertain and the contradictory to people; sample the automated stream continuously; and only then reduce review, segment by segment, where accuracy has been shown to hold. The opposite extreme, insisting that a person reviews every extraction for ever, is not the answer either. It ignores that reviewer capacity is the scarce resource the whole design exists to protect."
     ],
     "tables": [
      {
       "cap": "What one overall figure can hide (illustrative)",
       "h": [
        "Document type",
        "Share of volume",
        "Amount field accuracy"
       ],
       "r": [
        [
         "Typed online forms",
         "94%",
         "99%"
        ],
        [
         "Handwritten paper forms",
         "3%",
         "64%"
        ],
        [
         "Photographed repair estimates",
         "2%",
         "71%"
        ],
        [
         "Forms in other languages",
         "1%",
         "58%"
        ],
        [
         "All documents",
         "100%",
         "about 97%"
        ]
       ]
      },
      {
       "cap": "Where each extraction goes",
       "h": [
        "Extraction",
        "Route"
       ],
       "r": [
        [
         "Above the calibrated threshold, in a segment with validated accuracy",
         "Automated, and included in stratified random sampling"
        ],
        [
         "Below the calibrated threshold",
         "Human review, most uncertain first"
        ],
        [
         "Source document ambiguous or contradictory",
         "Human review, whatever the confidence score"
        ],
        [
         "Segment with no validated accuracy yet",
         "Human review until it is measured"
        ]
       ]
      }
     ],
     "know": [
      "Aggregate accuracy (for example 97% overall) may mask poor performance on specific document types or fields.",
      "Validate accuracy by document type and field segment before automating high-confidence extractions.",
      "Have the model output field-level confidence scores.",
      "Calibrate review thresholds using labelled validation sets; a raw score is not an accuracy rate.",
      "The same score can mean different accuracy on different fields and document types.",
      "Stratified random sampling of high-confidence extractions measures the ongoing error rate and detects novel error patterns.",
      "Sampling only low-confidence items misses errors in the stream nobody reviews.",
      "Route low-confidence extractions and ambiguous or contradictory source documents to human review.",
      "Prioritise limited reviewer capacity on the most uncertain items; do not spread it evenly.",
      "Reduce review only on segments that show consistent, validated accuracy."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q10--domain-5-the-quiet-timeout"
     ],
     "traps": [
      {
       "move": "Overall accuracy is 97%, so automate every extraction above the confidence threshold",
       "why": "The average hides weak document types and fields. Break accuracy down by segment first."
      },
      {
       "move": "Use the model's raw confidence scores as the routing threshold",
       "why": "Raw scores are uncalibrated and mean different things per field. Calibrate against a labelled validation set."
      },
      {
       "move": "Sample only the low-confidence extractions for checking",
       "why": "Those are reviewed already. Novel errors in the automated stream are found only by sampling high-confidence items."
      },
      {
       "move": "Share reviewer time evenly across all documents",
       "why": "Most of it goes on extractions that were right. Send the most uncertain and the contradictory first."
      },
      {
       "move": "Raise the confidence threshold from 95% to 99% and automate",
       "why": "A stricter uncalibrated number is still uncalibrated, and the weak segments are still unmeasured."
      },
      {
       "move": "Keep a human on every extraction permanently, to be safe",
       "why": "It ignores limited reviewer capacity. Validated segments can be automated with sampling; people go where uncertainty is."
      },
      {
       "move": "Validate once at launch and then stop checking the automated stream",
       "why": "Document formats change. Ongoing stratified sampling is what catches a new error pattern."
      }
     ]
    },
    {
     "title": "5.6 · Provenance and uncertainty in synthesis",
     "video": [
      "Watch Lessons 5.4 to 5.6 (35 min) · this skill starts at 22:02",
      "https://youtu.be/BgBaKGcwXkQ?t=1322"
     ],
     "w": null,
     "short": "Every finding travels with its source, excerpt and date, and the synthesis agent keeps those links when it combines findings. When credible sources disagree, both values are reported with attribution. Dates stop a trend being mistaken for a contradiction, and each kind of content is rendered in the form that suits it.",
     "terms": [
      [
       "provenance",
       "where a claim came from: the source, the passage that supports it and when it was published or collected"
      ],
      [
       "claim-source mapping",
       "a structured record linking one claim to its source URL, document name, relevant excerpt and date"
      ],
      [
       "synthesis",
       "the step that combines findings from several agents into one output"
      ],
      [
       "conflict annotation",
       "presenting conflicting values side by side, each with its source, instead of choosing one"
      ],
      [
       "temporal data",
       "publication or data-collection dates attached to a finding"
      ],
      [
       "source characterisation",
       "how the source itself describes the finding, for example as an estimate or a projection"
      ],
      [
       "methodological context",
       "how the source produced its figure: sample, period, definition"
      ],
      [
       "contested finding",
       "a finding on which credible sources disagree"
      ]
     ],
     "scope": "Preserve information provenance and handle uncertainty in multi-source synthesis: attribution lost when findings are compressed, structured claim-source mappings preserved and merged through synthesis, conflicting statistics annotated with attribution rather than one value selected, publication and collection dates in structured outputs, reports that separate well-established from contested findings, and rendering each content type appropriately.",
     "lesson": [
      "A research system is only as trustworthy as its ability to say where each statement came from. Provenance means that every claim in the final report can be traced to a source, a passage and a date. It is easy to have at the start of a pipeline and easy to lose in the middle.",
      "It is lost at summarisation steps. A subagent finds that 41% of rural clinics reported staff vacancies, in a health board survey collected in March 2026. The synthesis agent combines that with twenty other findings and writes that many clinics are short of staff. The sentence is fluent and cannot be checked. Compression removed the figure, the source and the date together, because nothing held them together.",
      "The remedy is to carry provenance as data. Each subagent outputs structured claim-source mappings: the claim, the source URL, the document name, the relevant excerpt that supports it, and the publication or data-collection date. Downstream agents are required to preserve these mappings and merge them when they combine findings, so the final report can cite each claim. If the subagents return prose, attribution is already lost before synthesis starts.",
      "Sources will disagree. One credible report puts regional vacancy rates at 12% and another at 8%. The tempting moves are to keep the newer one, keep the better-known publisher, or average them. Each replaces two attributed facts with one unattributed guess. The right handling is to annotate the conflict: both values, each with its source and date, and any visible reason for the difference. The same applies inside the pipeline. A document-analysis subagent that finds conflicting values completes its analysis with both included and explicitly annotated. It does not settle the matter itself. The coordinator decides how to reconcile them before the findings pass to synthesis.",
      "Dates do a specific job. A figure of 8% from 2024 data and one of 12% from 2026 data are not a contradiction. They are a change over time. Without dates the system cannot tell the difference, and it may flag consistent findings as conflicting or drop one. So subagents are required to include publication or collection dates in their structured outputs, and those dates are kept through to the report.",
      "A good report also shows how firm each finding is. It has explicit sections separating well-established findings from contested ones, and it keeps each source's own characterisation and methodological context: an estimate stays an estimate, and a survey of 400 clinics is described as that. A finding supported by three independent sources and a finding from one report should not read as equally certain.",
      "Finally, form follows content. Financial data is rendered as tables, where figures can be compared. News is rendered as prose, which carries sequence and cause. Technical findings are rendered as structured lists. Converting everything to one uniform format, whether all prose or all tables, makes at least two of the three harder to use.",
      "This task statement connects to 5.3. Coverage annotations report where a source could not be reached; conflict annotations report where sources disagree. In both cases the system states its uncertainty in the output and leaves the reader able to judge."
     ],
     "tables": [
      {
       "cap": "When two credible sources disagree",
       "h": [
        "Tempting move",
        "What it does",
        "Do this instead"
       ],
       "r": [
        [
         "Keep the most recent figure",
         "Discards a credible source and hides that there was a disagreement",
         "Report both, each with source and date"
        ],
        [
         "Average the two",
         "Invents a number neither source reported",
         "Report both, each with source and date"
        ],
        [
         "Keep the better-known publisher",
         "Substitutes reputation for evidence",
         "Report both, with each source's method notes"
        ],
        [
         "Have the analysis subagent choose",
         "Settles the conflict where no one can see it",
         "Complete the analysis with the conflict annotated; the coordinator decides"
        ],
        [
         "Treat every difference as a conflict",
         "Misreads a trend as a contradiction",
         "Check the dates first"
        ]
       ]
      },
      {
       "cap": "Render by content type",
       "h": [
        "Content",
        "Form",
        "Why"
       ],
       "r": [
        [
         "Financial data",
         "Table",
         "Figures line up for comparison"
        ],
        [
         "News and developments",
         "Prose",
         "Sequence and cause read naturally"
        ],
        [
         "Technical findings",
         "Structured list",
         "Discrete items with a clear hierarchy"
        ]
       ]
      }
     ],
     "code": {
      "cap": "A claim-source mapping, and a conflict left for the coordinator",
      "text": "{\n  \"claim\": \"41% of rural clinics reported at least one vacancy\",\n  \"source_url\": \"https://example.org/workforce-survey-2026\",\n  \"document\": \"Rural Workforce Survey 2026\",\n  \"excerpt\": \"...41% of responding clinics reported one or more unfilled posts...\",\n  \"collected\": \"2026-03\",\n  \"method\": \"survey of 400 clinics\"\n}\n\n{\n  \"measure\": \"regional vacancy rate\",\n  \"conflict\": true,\n  \"values\": [\n    { \"value\": \"12%\", \"document\": \"Health Board Annual Review\",\n      \"published\": \"2026-06\", \"period\": \"FY 2025-26\" },\n    { \"value\": \"8%\", \"document\": \"Workforce Institute Brief\",\n      \"published\": \"2025-02\", \"period\": \"calendar 2024\" }\n  ],\n  \"note\": \"Different periods; may be a change over time.\"\n}"
     },
     "know": [
      "Source attribution is lost when findings are compressed without preserving claim-source mappings.",
      "Subagents output structured claim-source mappings: source URL, document name, relevant excerpt, and date.",
      "The synthesis agent preserves and merges the mappings; it does not paraphrase them away.",
      "Conflicting statistics from credible sources are annotated with source attribution. No value is selected arbitrarily.",
      "A document-analysis agent completes its work with conflicting values included and annotated; the coordinator decides how to reconcile before synthesis.",
      "Publication or data-collection dates are required in structured outputs so temporal differences are not read as contradictions.",
      "Reports separate well-established findings from contested ones.",
      "Original source characterisations and methodological context are preserved.",
      "Render by type: financial data as tables, news as prose, technical findings as structured lists."
     ],
     "build": [
      "Worked question",
      "read.html?doc=ccar-f/practice/episode-questions.md#q10--domain-5-the-quiet-timeout"
     ],
     "traps": [
      {
       "move": "Keep the most recent source when two credible figures conflict",
       "why": "It discards a credible value and hides the disagreement. Report both with their sources and dates."
      },
      {
       "move": "Average the two figures and note that sources vary",
       "why": "The average is a number nobody reported. Show both values with attribution."
      },
      {
       "move": "Hold every report with a conflict until a person resolves it",
       "why": "Nothing needs resolving to publish honestly. Annotate both values and let the reader judge."
      },
      {
       "move": "Let the synthesis agent paraphrase freely and add a source list at the end",
       "why": "A list at the end does not say which source supports which claim. Preserve claim-source mappings through synthesis."
      },
      {
       "move": "Treat two different figures for one measure as a data-quality problem",
       "why": "They may come from different periods. Require dates so a trend is not read as a contradiction."
      },
      {
       "move": "Have the document-analysis subagent pick the more plausible value and move on",
       "why": "The choice becomes invisible. Complete the analysis with the conflict annotated and let the coordinator reconcile it."
      },
      {
       "move": "Convert the whole report to prose for a consistent style",
       "why": "Uniform format hides comparisons. Use tables for financial data, prose for news and lists for technical findings."
      },
      {
       "move": "State every finding with the same confidence",
       "why": "A single-source estimate and a triple-confirmed figure are not equal. Separate established from contested and keep the source's own wording."
      }
     ]
    }
   ],
   "remember": [
    "Facts in a block, not in the summary.",
    "Three triggers: asked, gap, stuck.",
    "Failed is not empty. Say which.",
    "Break down accuracy; keep the source with the claim."
   ]
  },
  {
   "id": "technique",
   "code": "★",
   "title": "Exam technique",
   "w": null,
   "eps": "Before you start",
   "t": 5,
   "summary": "How the exam is laid out, how to choose between two plausible answers, the rules an architect applies in every domain, and the distractors that keep coming back.",
   "links": [
    [
     "▶",
     "Watch: why most people fail the CCAR-F exam (3 min)",
     "https://youtu.be/_ZGCvPUaPEU"
    ],
    [
     "⚠",
     "Printable traps sheet",
     "flashcards.html?track=ccar-f&mode=traps"
    ]
   ],
   "highlights": [
    "60 items in 120 minutes: two minutes each, set in 4 scenarios drawn from a bank of 6. Each item states how many answers to select. 720 on a 100 to 1,000 scale passes.",
    "Fix the root cause, at the right size. The exam rewards the proportionate first step over the impressive rebuild.",
    "If a rule must always hold, enforce it in code (a hook, a prerequisite gate, a schema). Use prompts and examples for judgement.",
    "The exam assumes you have built with Claude and met these problems. Spend the most study time on Domain 1, the largest slice at 27%."
   ],
   "subs": [
    {
     "title": "Strike, compare, pick",
     "w": null,
     "scope": "",
     "short": "Most items offer one option that hides or hands on the problem, one that tears everything down, and two plausible ones. Strike the first two, read the qualifier in the stem, and choose the option that fixes the root cause at the right size.",
     "terms": [
      [
       "scenario",
       "a production setting that frames a group of questions; the exam shows 4 drawn from a bank of 6"
      ],
      [
       "qualifier",
       "the word in the stem that sets the test: first, most effective, best, most likely, root cause"
      ],
      [
       "multiple response",
       "an item where more than one option is correct; the item states how many to select"
      ],
      [
       "distractor",
       "a plausible wrong option built on a common misconception"
      ],
      [
       "root cause",
       "the thing that, once changed, makes the symptom stop; as opposed to something that masks the symptom"
      ],
      [
       "proportionate",
       "the smallest change that fully solves the stated problem"
      ],
      [
       "scaled score",
       "your result on a 100 to 1,000 scale; 720 passes"
      ]
     ],
     "lesson": [
      "The exam has 60 items in 120 minutes, which is two minutes each. The items sit inside scenarios: a customer support agent, code generation with Claude Code, a multi-agent research system, developer productivity tooling, Claude Code in continuous integration, and structured data extraction. Four of the six appear in any sitting. Read each scenario once, carefully, because its tools and targets are reused by every question under it.",
      "Some items ask for one answer and some for several, and each item states how many to select. On a multiple-response item, test every option against the scenario on its own merits. Two correct options do not need to relate to each other.",
      "Most items have the same anatomy. One option does nothing useful or moves the problem somewhere else: suppress the error, ask the user to check, filter the output afterwards. One option is drastic: stop the workflow, rebuild the pipeline, merge every tool into one. Strike both. Then read the qualifier. \"First step\" and \"most effective\" are different tests. A first step is the cheap, high-leverage fix that should be tried before anything larger. \"Root cause\" items ask you to read the evidence in the stem, usually a log, and blame the component the evidence points at.",
      "Between the last two, prefer the one that removes the cause over the one that manages the symptom, and the one sized to the problem over the one that adds infrastructure. If you are over time, choose, flag the item and move on. The pass mark is a scaled 720, so no single item decides the result. The score report afterwards shows percent correct per domain, so a weak domain cannot hide behind a strong one. Give Domain 1 the most preparation: it is the largest at 27%."
     ],
     "know": [
      "60 items, 120 minutes, 4 scenarios from a bank of 6, multiple choice and multiple response, 720 on a 100 to 1,000 scale.",
      "Each item states how many responses to select.",
      "Strike: suppress, defer, hand to the user, filter afterwards, stop everything, rebuild everything.",
      "\"First step\" means the cheapest fix that addresses the cause, before any new component.",
      "\"Root cause\" means the component the stem's evidence points to, not a downstream one that is behaving correctly.",
      "Flag slow items after choosing; do not leave any blank."
     ],
     "traps": [
      {
       "move": "Pick the most sophisticated architecture on offer",
       "why": "The exam rewards the proportionate fix. A classifier, a routing layer or a rebuild is wrong when a description or a criterion has not been tried."
      },
      {
       "move": "Blame the agent that produced the final output",
       "why": "Read the logs in the stem. If the coordinator handed out the wrong subtasks, the subagents that did them correctly are not the cause."
      }
     ]
    },
    {
     "title": "The architect's rules",
     "w": null,
     "scope": "",
     "short": "Five rules settle most items across all five domains: fix the root cause, enforce in code what must always hold, take the proportionate first step, match the mechanism to the scope, and rely on explicit signals instead of inference.",
     "terms": [
      [
       "deterministic enforcement",
       "a control in code that always applies: a hook, a prerequisite gate, a schema"
      ],
      [
       "probabilistic compliance",
       "the model following a prompt instruction most of the time, which is not a guarantee"
      ],
      [
       "prerequisite gate",
       "code that blocks a tool call until an earlier step has returned"
      ],
      [
       "scope",
       "who or what a configuration applies to: one user, the whole project, one directory, files matching a pattern"
      ],
      [
       "explicit signal",
       "a field designed to be read by code, such as stop_reason or a structured error"
      ],
      [
       "explicit context passing",
       "putting what a subagent needs into its prompt, because it inherits nothing"
      ]
     ],
     "lesson": [
      "Rule one: fix the root cause. When tool selection is unreliable and the descriptions are a line each, the cause is the descriptions. When a report misses half a topic and the coordinator's log shows narrow subtasks, the cause is the decomposition. Options that add a filter, a reminder or a second pass over the symptom lose to the option that changes the thing producing it.",
      "Rule two: if it must always hold, enforce it in code. Identity verification before a refund, a spending ceiling, a required order of steps: these get a hook or a prerequisite gate, because a prompt instruction is followed most of the time and that is not enough when an error costs money. The other half of the rule matters as much. Where the task is judgement, such as when to escalate or how severe a finding is, the tools are explicit criteria and few-shot examples. Code for guarantees, prompts for judgement.",
      "Rule three: take the proportionate first step. Better tool descriptions before a routing classifier. Explicit criteria before a larger model. Few-shot examples before fine-grained infrastructure. A scoped tool for the common case before giving an agent every tool. The larger option is not wrong for ever; it is wrong first.",
      "Rule four: match the mechanism to the scope. Team-wide instructions go in the project configuration, not one person's user configuration. Conventions for a kind of file, wherever it lives, go in a path-scoped rule with a glob, not in a directory file. A shared MCP server is configured at project scope with credentials from environment variables. Many configuration items are answered by asking who needs this and where it applies.",
      "Rule five: rely on explicit signals and explicit context. The loop continues or ends on stop_reason, not on the wording of the reply. A failed tool returns a structured error with its type and whether a retry may help, not an empty result. A subagent receives the facts it needs in its prompt, because it does not inherit the coordinator's history. Whenever an option asks the system to infer something that could have been stated, prefer the option that states it."
     ],
     "know": [
      "Root cause over symptom patch.",
      "Deterministic enforcement (hooks, prerequisite gates, schemas) for rules that must always hold; prompts and examples for judgement.",
      "Proportionate first step: descriptions before a classifier, criteria before a bigger model.",
      "Mechanism matches scope: project versus user configuration, path rules versus directory files.",
      "Explicit signals: stop_reason for loop control, structured errors for failures, explicit context for subagents.",
      "Least privilege: give an agent the tools its role needs, not every tool.",
      "State uncertainty in the output: coverage gaps and conflicting sources are annotated, not hidden."
     ],
     "traps": [
      {
       "move": "Strengthen the system prompt for a rule that must never be broken",
       "why": "A stronger instruction is still followed only most of the time. Enforce it with a hook or a prerequisite gate."
      },
      {
       "move": "Write a hard-coded rule for a decision that needs judgement",
       "why": "Rigid code cannot weigh a case it did not anticipate. Give the model explicit criteria and examples."
      },
      {
       "move": "Put a team convention in your own user-level configuration",
       "why": "Nobody else receives it. Shared behaviour belongs at project scope, in version control."
      }
     ]
    },
    {
     "title": "Distractors that recur",
     "w": null,
     "scope": "",
     "short": "A handful of wrong answers appear in every domain: a bigger model, a bigger context window, a sentiment or confidence score, an iteration cap, one more line in the system prompt, a separate classifier, an empty result that hides a failure, and one prompt that does everything.",
     "terms": [
      [
       "iteration cap",
       "a fixed limit on loop turns; a safety net, never the main way a loop decides it has finished"
      ],
      [
       "self-reported confidence",
       "the model's own rating of how sure it is; poorly calibrated"
      ],
      [
       "silent suppression",
       "returning an empty or default result in place of an error"
      ],
      [
       "mega-prompt",
       "one prompt asked to do several unrelated jobs at once"
      ],
      [
       "over-engineering",
       "adding a component before trying the simple fix that addresses the cause"
      ]
     ],
     "lesson": [
      "Learn the recurring distractors once and you will strike them in seconds. A bigger model or a bigger context window is offered whenever quality is poor. It is almost never the answer, because the stems describe structural faults: vague criteria, thin tool descriptions, missing context, a history full of noise. More capacity fills with the same problem.",
      "Sentiment scores and self-reported confidence are offered whenever something needs routing. Sentiment measures mood, not difficulty. The model's confidence in its own answer is poorly calibrated. Routing uses explicit criteria, and for extraction it uses field-level confidence that has been calibrated against labelled data.",
      "An iteration cap is offered as the fix for a loop that stops early or runs on. A cap is a safety net against runaway loops. The loop is controlled by stop_reason. \"Add it to the system prompt\" is offered for rules that need a guarantee; those go in code. A separate classifier or routing layer is offered where a clearer prompt or description has not been tried.",
      "Two more deserve care. Returning an empty result when a tool failed looks tidy and keeps the pipeline moving, and it turns an unknown into a false answer. And one mega-prompt that reviews everything, or one pass over fourteen files, dilutes attention; the exam prefers focused passes that are then combined."
     ],
     "know": [
      "Bigger model, bigger window: structure is the cause, capacity is not the cure.",
      "Sentiment and self-reported confidence: unreliable proxies.",
      "Iteration cap: a safeguard, not loop control.",
      "\"Add it to the system prompt\": not a guarantee.",
      "Separate classifier or routing layer: over-engineered as a first step.",
      "Empty result marked as success: hides a failure.",
      "One mega-prompt or single pass: split into focused passes.",
      "Giving one agent every tool: scope tools to the role."
     ],
     "traps": [
      {
       "move": "\"Raise the iteration limit so the agent can finish\"",
       "why": "If the loop stops early, the bug is in how it decides to stop. Check stop_reason."
      },
      {
       "move": "\"Have the model rate its own confidence and act on the score\"",
       "why": "The score is poorly calibrated. Use explicit criteria, or calibrate against labelled data."
      },
      {
       "move": "\"Retry, then report 'unavailable'\"",
       "why": "Half right, which is why it tempts. The generic status hides what the coordinator needs to recover."
      }
     ]
    }
   ],
   "remember": [
    "Strike two, compare two.",
    "Root cause, right size.",
    "Guarantees in code; judgement in prompts.",
    "State it; do not infer it."
   ]
  }
 ]
};
})();
