/* Learning-path data for path.html. Lesson fields: id, title, mins (estimated), links ([icon, label, url]),
   t = flashcard topic index in flashcards-data.js (for the weak-area readout), opt = optional (not needed for
   the certificate). examMap turns the mock exam's domain keys into flashcard topic indexes. Video lengths were
   read from the playlists on 2026-10-23 (CCAR-F on 2026-12-20); reading and build times are estimates. */
window.PATH_DATA = {
"ccao-f": {
  "title": "CCAO-F", "name": "Claude Certified Associate – Foundations",
  "who": "For people who use Claude at work without writing code.",
  "exam": "ccao-f/practice/mock-exam-player.html", "flash": "flashcards.html?track=ccao-f",
  "playlist": "https://www.youtube.com/playlist?list=PLFbwN1bk0S4c",
  "outcomes": [
    "Write prompts that name the role, context, audience and format, and split big jobs into chains",
    "Spot the four tells of a fabricated fact, and know when a qualified human must sign",
    "Pick the right Claude capability, model tier and effort level, and tune before you switch",
    "Find the one workflow step where Claude pays off, and pitch it honestly",
    "Set up projects with fenced knowledge and keep the setup healthy",
    "Apply the seven high-stakes areas, up-front disclosure and the data-policy gate",
    "Diagnose a weak output or a stale set-up: name the gap or the layer that changed, then fix that"
  ],
  "prereqs": ["You use Claude at work; no code needed", "About 4–5 hours in total, in 20-minute lessons", "Nothing to install: videos on YouTube, notes and guides on this site"],
  "examMap": {"Domain 1": 0, "Domain 2": 1, "Domain 3": 2, "Domain 4": 3, "Domain 5": 4, "Domain 6": 5},
  "sections": [
    {"title": "Before you start", "lessons": [
      {"id": "ao-00", "title": "EP 00 · Before you book: five things to know", "mins": 14, "t": 7,
       "links": [["📖", "Exam technique notes", "learn.html?track=ccao-f#technique"], ["▶", "Watch (4 min)", "https://youtu.be/NmGsB9LPrB0"], ["📄", "Exam logistics", "read.html?doc=ccao-f/exam-logistics.md"], ["🎯", "Five exam tips", "read.html?doc=ccao-f/exam-tips.md"]]},
      {"id": "ao-bonus", "title": "Bonus · Why people fail the CCAO-F exam, and how to fix it", "mins": 66, "opt": true,
       "links": [["▶", "Watch (66 min)", "https://youtu.be/27VlyAMSqO8"]]}
    ]},
    {"title": "The six domains (exam guide from 7 December 2026)", "lessons": [
      {"id": "ao-d1", "title": "Domain 1 · Task definition and prompting", "mins": 20, "t": 0,
       "links": [["📖", "Study notes", "learn.html?track=ccao-f#d1"], ["▶", "Watch EP 01 (7 min)", "https://youtu.be/iF-ohGig97A"], ["📘", "Study guide", "read.html?doc=ccao-f/domains/01-prompting.md"], ["❓", "Worked question Q1", "read.html?doc=ccao-f/practice/episode-questions.md#q1--domain-1-the-format-lottery"], ["🃏", "Flashcards", "flashcards.html?track=ccao-f"]]},
      {"id": "ao-d2", "title": "Domain 2 · Output evaluation and quality control (the biggest slice)", "mins": 26, "t": 1,
       "links": [["📖", "Study notes", "learn.html?track=ccao-f#d2"], ["▶", "Watch EP 02, part A (7 min)", "https://youtu.be/pIaL_jCyt4g"], ["▶", "Watch EP 03, part B (6 min)", "https://youtu.be/BNgWy2hHvz8"], ["📘", "Study guide", "read.html?doc=ccao-f/domains/02-output-evaluation.md"], ["❓", "Worked questions Q2 and Q3", "read.html?doc=ccao-f/practice/episode-questions.md#q2--domain-2a-the-statistic-and-the-hour"]]},
      {"id": "ao-d3", "title": "Domain 3 · Capability, model and context selection", "mins": 19, "t": 2,
       "links": [["📖", "Study notes", "learn.html?track=ccao-f#d3"], ["▶", "Watch EP 04 (6 min)", "https://youtu.be/6xZXW6I6gl0"], ["📘", "Study guide", "read.html?doc=ccao-f/domains/03-product-and-model-selection.md"], ["❓", "Worked question Q4", "read.html?doc=ccao-f/practice/episode-questions.md#q4--domain-3-the-shallow-analysis"]]},
      {"id": "ao-d4", "title": "Domain 4 · Workflow design and integration", "mins": 20, "t": 3,
       "links": [["📖", "Study notes", "learn.html?track=ccao-f#d4"], ["▶", "Watch EP 05 (7 min)", "https://youtu.be/tzEhyG-QbTE"], ["📘", "Study guide", "read.html?doc=ccao-f/domains/04-workflow-integration.md"], ["❓", "Worked question Q5", "read.html?doc=ccao-f/practice/episode-questions.md#q5--domain-4-the-impressive-rebuild"]]},
      {"id": "ao-d5", "title": "Domain 5 · Configuration and knowledge management", "mins": 19, "t": 4,
       "links": [["📖", "Study notes", "learn.html?track=ccao-f#d5"], ["▶", "Watch EP 06 (6 min)", "https://youtu.be/2yhNNgyyDO8"], ["📘", "Study guide", "read.html?doc=ccao-f/domains/05-configuration-and-knowledge.md"], ["❓", "Worked question Q6", "read.html?doc=ccao-f/practice/episode-questions.md#q6--domain-5-the-weekly-report-setup"]]},
      {"id": "ao-d6", "title": "Domain 6 · Responsible use, data protection and governance", "mins": 19, "t": 5,
       "links": [["📖", "Study notes", "learn.html?track=ccao-f#d6"], ["▶", "Watch EP 07 (6 min)", "https://youtu.be/p5fpyypMERM"], ["📘", "Study guide", "read.html?doc=ccao-f/domains/06-governance-risk-responsible-use.md"], ["❓", "Worked question Q7", "read.html?doc=ccao-f/practice/episode-questions.md#q7--domain-6-the-launch-question"]]},
      {"id":"ao-d7", "title":"Troubleshooting · now tested inside Domains 1 and 5", "mins":19,"t":6,"links":[["📖", "Study notes: prompt diagnosis (D1)", "learn.html?track=ccao-f#d1"],["📖", "Study notes: configuration lifecycle (D5)", "learn.html?track=ccao-f#d5"],["▶", "Watch EP 08 (6 min)", "https://youtu.be/vfaFaZmeXBg"],["📘", "Study guide", "read.html?doc=ccao-f/domains/07-troubleshooting-and-optimization.md"],["❓", "Worked question Q8", "read.html?doc=ccao-f/practice/episode-questions.md#q8--domain-1-the-inconsistent-answers"]]}
    ]},
    {"title": "Exam rehearsal", "lessons": [
      {"id": "ao-cards", "title": "All 61 flashcards, then the traps sheet", "mins": 25, "t": 7,
       "links": [["🃏", "Flashcards", "flashcards.html?track=ccao-f"], ["⚠", "Traps and tricks sheet", "flashcards.html?track=ccao-f&mode=traps"]]},
      {"id": "ao-deck", "title": "Recap deck: revision slides (laid out in the earlier seven-domain order)", "mins": 15,
       "links": [["🗂", "Recap deck (PDF)", "ccao-f/assets/ccaof-recap-deck.pdf"]]},
      {"id": "ao-exam", "title": "Timed mock exam: 30 questions in 60 minutes", "mins": 60, "exam": true,
       "links": [["▶", "Sit the mock exam", "ccao-f/practice/mock-exam-player.html"], ["⏱", "Rehearse the 7 December pace (51 min)", "ccao-f/practice/mock-exam-player.html?min=51"], ["📝", "Answers explained", "read.html?doc=ccao-f/practice/mock-exam-answers.md"]]}
    ]}
  ]
},
"ccdv-f": {
  "title": "CCDV-F", "name": "Claude Certified Developer – Foundations",
  "who": "For people who build with Claude: the API, agents, tools and MCP, and Claude Code.",
  "exam": "ccdv-f/practice/mock-exam-player.html", "flash": "flashcards.html?track=ccdv-f",
  "playlist": "https://www.youtube.com/playlist?list=PLHvgccck0QgI",
  "outcomes": [
    "Choose and cost a model on your own labelled data, and use caching, batches and extended thinking where they pay",
    "Decide between a workflow and an agent, and enforce budgets and gates in code",
    "Use the Messages API well: streaming events, batches, retries by error class, provider details in configuration",
    "Engineer prompts and context: varied examples, untrusted text as data, validated schemas, compaction",
    "Write tool descriptions and MCP servers the model picks correctly",
    "Configure Claude Code: settings precedence, CLAUDE.md and rules, hooks, skills and headless CI",
    "Ship prompt changes only behind an eval set, with an LLM judge calibrated against human labels"
  ],
  "prereqs": ["Python or TypeScript basics", "An API key for the EP 01–04 builds; EP 05–09 run without one", "About 9 hours including the hands-on builds"],
  "examMap": {"Model selection": 0, "Agents & workflows": 1, "The Messages API": 2, "Prompt & context engineering": 3, "Tools & MCP": 4, "Settings & CLAUDE.md": 5, "Claude Code: hooks, skills, headless": 6, "Requirements & build life cycle": 7, "Eval, testing & debugging": 8},
  "sections": [
    {"title": "Before you start", "lessons": [
      {"id": "dv-00", "title": "EP 00 · The exam: format, eligibility, the eight domains", "mins": 11, "t": 9,
       "links": [["▶", "Watch (6 min)", "https://youtu.be/alqhsExgcR8"], ["📄", "Exam logistics: what changed on 7 December 2026", "read.html?doc=ccdv-f/exam-logistics.md"], ["📘", "Track overview and episode map", "read.html?doc=ccdv-f/README.md"]]}
    ]},
    {"title": "The episodes: watch, then build", "lessons": [
      {"id": "dv-01", "title": "EP 01 · Model selection and cost optimisation", "mins": 38, "t": 0,
       "links": [["▶", "Watch (8 min)", "https://youtu.be/Vm1Gmjkb3fM"], ["📖", "Study notes", "learn.html?track=ccdv-f#d5"], ["⌨", "Build: ep01-models (Python)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep01-models"]]},
      {"id": "dv-02", "title": "EP 02 · Agents and workflows", "mins": 39, "t": 1,
       "links": [["▶", "Watch (9 min)", "https://youtu.be/2WyMrBTmmUs"], ["📖", "Study notes", "learn.html?track=ccdv-f#d1"], ["⌨", "Build: ep02-agents (TypeScript)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep02-agents"]]},
      {"id": "dv-03", "title": "EP 03 · The Messages API: streaming, images and batches", "mins": 39, "t": 2,
       "links": [["▶", "Watch (9 min)", "https://youtu.be/iMBVThGLJi0"], ["📖", "Study notes", "learn.html?track=ccdv-f#d2"], ["⌨", "Build: ep03-messages (Python)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep03-messages"]]},
      {"id": "dv-04", "title": "EP 04 · Prompt and context engineering", "mins": 48, "t": 3,
       "links": [["▶", "Watch (8 min)", "https://youtu.be/HS6K4A7Gl5o"], ["📖", "Study notes", "learn.html?track=ccdv-f#d6"], ["⌨", "Build: ep04-prompting (Python)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting"], ["❓", "PRACTICE.md", "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep04-prompting/PRACTICE.md"]]},
      {"id": "dv-05", "title": "EP 05 · Tools and MCP", "mins": 48, "t": 4,
       "links": [["▶", "Watch (8 min)", "https://youtu.be/T0pDaobW79c"], ["📖", "Study notes", "learn.html?track=ccdv-f#d8"], ["⌨", "Build: ep05-tools-mcp (TypeScript, no key)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep05-tools-mcp"], ["❓", "PRACTICE.md", "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep05-tools-mcp/PRACTICE.md"]]},
      {"id": "dv-06", "title": "EP 06 · Settings and CLAUDE.md", "mins": 38, "t": 5,
       "links": [["▶", "Watch (8 min)", "https://youtu.be/3dEtqvjJEoc"], ["📖", "Study notes", "learn.html?track=ccdv-f#d2"], ["⌨", "Build: ep06-config-checker (TypeScript, no key)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep06-config-checker"], ["❓", "PRACTICE.md", "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep06-config-checker/PRACTICE.md"]]},
      {"id": "dv-07", "title": "EP 07 · Claude Code: permission modes, hooks, subagents, skills", "mins": 50, "t": 6,
       "links": [["▶", "Watch (10 min)", "https://youtu.be/meUspuAi6HY"], ["📖", "Study notes", "learn.html?track=ccdv-f#d3"], ["⌨", "Build: ep07-guard-hook (TypeScript, no key)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep07-guard-hook"], ["❓", "PRACTICE.md", "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep07-guard-hook/PRACTICE.md"]]},
      {"id": "dv-08", "title": "EP 08 · Requirements, the build life cycle and the seams", "mins": 39, "t": 7,
       "links": [["▶", "Watch (9 min)", "https://youtu.be/S_wwjrwVpQg"], ["📖", "Study notes", "learn.html?track=ccdv-f#d2"], ["⌨", "Build: ep08-gate-checker (Python, no key)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep08-gate-checker"], ["❓", "PRACTICE.md", "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep08-gate-checker/PRACTICE.md"]]},
      {"id": "dv-09", "title": "EP 09 · Eval, testing and debugging", "mins": 49, "t": 8,
       "links": [["▶", "Watch (9 min)", "https://youtu.be/4vvEK4fWEXw"], ["📖", "Study notes", "learn.html?track=ccdv-f#d4"], ["⌨", "Build: ep09-failure-checker (TypeScript, no key)", "https://github.com/chittychat-studio/ccdvf-course/tree/main/ep09-failure-checker"], ["❓", "PRACTICE.md", "https://github.com/chittychat-studio/ccdvf-course/blob/main/ep09-failure-checker/PRACTICE.md"]]},
      {"id": "dv-10", "title": "EP 10 · Prompt injection and AI security", "mins": 8, "t": 3,
       "links": [["▶", "Watch (8 min)", "https://youtu.be/Z5FIb8Y5G5A"], ["📖", "Study notes", "learn.html?track=ccdv-f#d7"], ["🃏", "Flashcards: EP 04 and EP 05 topics", "flashcards.html?track=ccdv-f"]]},
      {"id": "dv-wrap", "title": "Wrap-up · Certificate and score proof, tips and traps per domain, speed round", "mins": 54, "t": 9,
       "links": [["▶", "Watch (54 min)", "https://youtu.be/KzK9R89sMtM"], ["📖", "Exam technique notes", "learn.html?track=ccdv-f#technique"]]}
    ]},
    {"title": "Exam rehearsal", "lessons": [
      {"id": "dv-cards", "title": "All 60 flashcards, then the traps sheet", "mins": 25, "t": 9,
       "links": [["🃏", "Flashcards", "flashcards.html?track=ccdv-f"], ["⚠", "Traps and tricks sheet", "flashcards.html?track=ccdv-f&mode=traps"]]},
      {"id": "dv-exam", "title": "Timed mock exam: 30 questions in 60 minutes", "mins": 60, "exam": true,
       "links": [["▶", "Sit the mock exam", "ccdv-f/practice/mock-exam-player.html"], ["⏱", "Rehearse the 7 December pace (51 min)", "ccdv-f/practice/mock-exam-player.html?min=51"], ["📝", "Answers explained", "read.html?doc=ccdv-f/practice/mock-exam-answers.md"]]}
    ]}
  ]
},
"ccar-f": {
  "title": "CCAR-F", "name": "Claude Certified Architect – Foundations",
  "who": "For people who design Claude-powered systems: agents, tools and MCP, Claude Code for a team, and reliability.",
  "exam": "ccar-f/practice/mock-exam-player.html", "flash": "flashcards.html?track=ccar-f",
  "playlist": "https://www.youtube.com/playlist?list=PLAn8gbZHOszE",
  "outcomes": [
    "Build agent loops that run on stop_reason, and enforce must-hold rules in code with gates and hooks",
    "Design coordinator and subagent systems, and pass each subagent the context it needs in its prompt",
    "Write tool descriptions, structured errors and MCP configurations that an agent uses correctly",
    "Configure Claude Code for a team: CLAUDE.md scope, commands and skills, path rules, plan mode and CI",
    "Get reliable structured output with explicit criteria, examples, schemas, validation loops and batches",
    "Keep long-running work reliable: preserve key facts, escalate on the right triggers and report errors with context",
    "Trace every claim to its source and send low-confidence results to a person"
  ],
  "prereqs": ["You have built with the Claude API, the Agent SDK, Claude Code or MCP; about six months helps", "About 12 hours in total, in lessons of 15 to 60 minutes", "Nothing to install for the notes; the three optional builds run free offline"],
  "examMap": {"Domain 1": 0, "Domain 2": 1, "Domain 3": 2, "Domain 4": 3, "Domain 5": 4},
  "sections": [
    {"title": "Before you start", "lessons": [
      {"id": "ar-00", "title": "Start here · Why most people fail the CCAR-F exam, and the exam format", "mins": 15, "t": 5,
       "links": [["▶", "Watch (3 min)", "https://youtu.be/_ZGCvPUaPEU"], ["📖", "Exam technique notes", "learn.html?track=ccar-f#technique"], ["📄", "Exam logistics and the six scenarios", "read.html?doc=ccar-f/exam-logistics.md"], ["🎯", "Six exam tips", "read.html?doc=ccar-f/exam-tips.md"]]}
    ]},
    {"title": "The five domains", "lessons": [
      {"id": "ar-11", "title": "1.1 · Agentic loops", "mins": 54, "t": 0,
       "links": [["▶", "Watch Lesson 1.1 (39 min)", "https://youtu.be/zWmoAmQ8yEc"], ["📖", "Study notes", "learn.html?track=ccar-f#d1"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/01-agentic-architecture.md"], ["⌨", "Build: 1-1-agentic-loops (Python, free mock mode)", "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccar-f/builds/1-1-agentic-loops"], ["❓", "Worked questions Q1 and Q2", "read.html?doc=ccar-f/practice/episode-questions.md"], ["🃏", "Flashcards", "flashcards.html?track=ccar-f&topic=0"]]},
      {"id": "ar-12", "title": "1.2 · Multi-agent orchestration: coordinator and subagents", "mins": 46, "t": 0,
       "links": [["▶", "Watch Lesson 1.2 (31 min)", "https://youtu.be/rN8Ca94FFv0"], ["📖", "Study notes", "learn.html?track=ccar-f#d1"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/01-agentic-architecture.md"]]},
      {"id": "ar-13", "title": "1.3 · Subagent invocation and context passing", "mins": 26, "t": 0,
       "links": [["▶", "Watch Lesson 1.3 (14 min)", "https://youtu.be/5alGdyop_0g"], ["📖", "Study notes", "learn.html?track=ccar-f#d1"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/01-agentic-architecture.md"], ["⌨", "Build: 1-3-subagent-context (JavaScript, runs offline)", "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccar-f/builds/1-3-subagent-context"]]},
      {"id": "ar-14", "title": "1.4 and 1.5 · Workflow enforcement, handoff and Agent SDK hooks", "mins": 38, "t": 0,
       "links": [["▶", "Watch Lessons 1.4 and 1.5 (8 min)", "https://youtu.be/hzUY5_b5FcU"], ["📖", "Study notes", "learn.html?track=ccar-f#d1"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/01-agentic-architecture.md"]]},
      {"id": "ar-16", "title": "1.6 and 1.7 · Task decomposition, session state and resumption", "mins": 31, "t": 0,
       "links": [["▶", "Watch Lessons 1.6 and 1.7 (11 min)", "https://youtu.be/EGyku36yqec"], ["📖", "Study notes", "learn.html?track=ccar-f#d1"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/01-agentic-architecture.md"]]},
      {"id": "ar-d2", "title": "Domain 2 overview · Tool contracts, errors, scoping and MCP (2.1 to 2.5)", "mins": 31, "t": 1,
       "links": [["▶", "Watch Domain 2 overview (11 min)", "https://youtu.be/LYwXRTEsmJI"], ["📖", "Study notes", "learn.html?track=ccar-f#d2"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/02-tool-design-and-mcp.md"], ["❓", "Worked questions Q3 and Q4", "read.html?doc=ccar-f/practice/episode-questions.md"], ["🃏", "Flashcards", "flashcards.html?track=ccar-f&topic=1"]]},
      {"id": "ar-21", "title": "2.1 and 2.3 · Tool interfaces, tool distribution and tool_choice", "mins": 25, "t": 1,
       "links": [["▶", "Watch Lessons 2.1 and 2.3 (10 min)", "https://youtu.be/ISqMs35FzcM"], ["📖", "Study notes", "learn.html?track=ccar-f#d2"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/02-tool-design-and-mcp.md"]]},
      {"id": "ar-22", "title": "2.2 · Structured error responses", "mins": 18, "t": 1,
       "links": [["▶", "Watch Lesson 2.2 (8 min)", "https://youtu.be/Wuv38uT2NlY"], ["📖", "Study notes", "learn.html?track=ccar-f#d2"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/02-tool-design-and-mcp.md"]]},
      {"id": "ar-24", "title": "2.4 and 2.5 · MCP servers and the built-in tools", "mins": 27, "t": 1,
       "links": [["▶", "Watch Lessons 2.4 and 2.5 (12 min)", "https://youtu.be/LxcBuF6cUhA"], ["📖", "Study notes", "learn.html?track=ccar-f#d2"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/02-tool-design-and-mcp.md"]]},
      {"id": "ar-d3", "title": "3.1 to 3.3 · CLAUDE.md scope, commands and skills, path rules", "mins": 51, "t": 2,
       "links": [["▶", "Watch Lessons 3.1 to 3.3 (26 min)", "https://youtu.be/FsKOIbR1WzM"], ["📖", "Study notes", "learn.html?track=ccar-f#d3"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/03-claude-code-configuration.md"], ["❓", "Worked questions Q5 and Q6", "read.html?doc=ccar-f/practice/episode-questions.md"], ["🃏", "Flashcards", "flashcards.html?track=ccar-f&topic=2"]]},
      {"id": "ar-34", "title": "3.4 to 3.6 · Plan mode, iterative refinement and CI/CD", "mins": 55, "t": 2,
       "links": [["▶", "Watch Lessons 3.4 to 3.6 (30 min)", "https://youtu.be/0i9JsoRGhE8"], ["📖", "Study notes", "learn.html?track=ccar-f#d3"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/03-claude-code-configuration.md"]]},
      {"id": "ar-d4", "title": "4.1 to 4.3 · Explicit criteria, few-shot examples and schemas", "mins": 56, "t": 3,
       "links": [["▶", "Watch Lessons 4.1 to 4.3 (31 min)", "https://youtu.be/rsEmlAkrscM"], ["📖", "Study notes", "learn.html?track=ccar-f#d4"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/04-prompt-engineering-and-structured-output.md"], ["❓", "Worked questions Q7 and Q8", "read.html?doc=ccar-f/practice/episode-questions.md"], ["🃏", "Flashcards", "flashcards.html?track=ccar-f&topic=3"]]},
      {"id": "ar-44", "title": "4.4 to 4.6 · Validation and retry, batch processing, multi-pass review", "mins": 54, "t": 3,
       "links": [["▶", "Watch Lessons 4.4 to 4.6 (29 min)", "https://youtu.be/VkVqMaKbpsM"], ["📖", "Study notes", "learn.html?track=ccar-f#d4"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/04-prompt-engineering-and-structured-output.md"]]},
      {"id": "ar-d5", "title": "5.1 to 5.3 · Preserving context, escalation and error propagation", "mins": 53, "t": 4,
       "links": [["▶", "Watch Lessons 5.1 to 5.3 (31 min)", "https://youtu.be/LGQWVo2pxIo"], ["📖", "Study notes", "learn.html?track=ccar-f#d5"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/05-context-management-and-reliability.md"], ["❓", "Worked questions Q9 and Q10", "read.html?doc=ccar-f/practice/episode-questions.md"], ["🃏", "Flashcards", "flashcards.html?track=ccar-f&topic=4"]]},
      {"id": "ar-54", "title": "5.4 to 5.6 · Codebase exploration, human review and provenance", "mins": 58, "t": 4,
       "links": [["▶", "Watch Lessons 5.4 to 5.6 (35 min)", "https://youtu.be/BgBaKGcwXkQ"], ["📖", "Study notes", "learn.html?track=ccar-f#d5"], ["📘", "Study guide", "read.html?doc=ccar-f/domains/05-context-management-and-reliability.md"], ["⌨", "Build: 5-4-exploration-review-provenance (Python, runs offline)", "https://github.com/CorporateChittyChat/claude-certification-prep/tree/main/ccar-f/builds/5-4-exploration-review-provenance/"]]}
    ]},
    {"title": "Exam rehearsal", "lessons": [
      {"id": "ar-cards", "title": "All 53 flashcards, then the traps sheet", "mins": 25, "t": 5,
       "links": [["🃏", "Flashcards", "flashcards.html?track=ccar-f"], ["⚠", "Traps and tricks sheet", "flashcards.html?track=ccar-f&mode=traps"]]},
      {"id": "ar-exam", "title": "Timed mock exam: 30 questions in 60 minutes", "mins": 60, "exam": true,
       "links": [["▶", "Sit the mock exam", "ccar-f/practice/mock-exam-player.html"], ["📝", "Answers explained", "read.html?doc=ccar-f/practice/mock-exam-answers.md"]]}
    ]}
  ]
},
"ccar-p": {
 "title": "CCAR-P",
 "name": "Claude Certified Architect – Professional",
 "who": "For senior architects who deliver production Claude systems: design, integration, evaluation, governance and team enablement.",
 "exam": "ccar-p/practice/mock-exam-player.html",
 "flash": "flashcards.html?track=ccar-p",
 "outcomes": [
  "Decide what Claude does and what people keep, by reversibility, stakes and accountability, and choose the pattern, surface and runtime that fit the constraints",
  "Choose the model tier, prompting technique, caching and context strategy that meet every latency, cost and quality limit",
  "Integrate Claude with least privilege, the right retrieval and connection mechanism, and reliable retries without duplicate effects",
  "Build evaluations from the business process, correct a biased judge, compare configurations fairly and trace a failure to its cause",
  "Place guardrails and human checkpoints, control the injection surface, and evidence compliance obligations",
  "Spot undeliverable commitments, write decision records with explicit trade-offs and hand over a complete operating package",
  "Roll out Claude Code and the Agent SDK across teams with central settings, permissions, hooks and human ownership of code"
 ],
 "prereqs": [
  "You design or run production systems built on Claude; the Architect – Foundations material is recommended first",
  "About 14 hours in total, in lessons of 15 to 25 minutes",
  "Nothing to install: every lesson is reading, a worked question and flashcards"
 ],
 "examMap": {
  "Domain 1": 0,
  "Domain 2": 1,
  "Domain 3": 2,
  "Domain 4": 3,
  "Domain 5": 4,
  "Domain 6": 5,
  "Domain 7": 6
 },
 "sections": [
  {
   "title": "Before you start",
   "lessons": [
    {
     "id": "ap-00",
     "title": "Start here · The exam format, the binding constraint and the recurring traps",
     "mins": 20,
     "t": 7,
     "links": [
      [
       "📖",
       "Exam technique notes",
       "learn.html?track=ccar-p#technique"
      ],
      [
       "📄",
       "Exam logistics and the domain weights",
       "read.html?doc=ccar-p/exam-logistics.md"
      ],
      [
       "🎯",
       "Seven exam tips",
       "read.html?doc=ccar-p/exam-tips.md"
      ]
     ]
    }
   ]
  },
  {
   "title": "The seven domains",
   "lessons": [
    {
     "id": "ap-11",
     "title": "1.1 · Delegation: Claude, people or both",
     "mins": 25,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d1-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/01-solution-design-and-architecture.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccar-p/practice/episode-questions.md#q1--domain-1-three-library-services-one-set-of-fines-rules"
      ]
     ]
    },
    {
     "id": "ap-12",
     "title": "1.2 · End-to-end architecture and the part that fails first",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d1-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/01-solution-design-and-architecture.md"
      ]
     ]
    },
    {
     "id": "ap-13",
     "title": "1.3 · Choosing the architectural pattern",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d1-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/01-solution-design-and-architecture.md"
      ]
     ]
    },
    {
     "id": "ap-14",
     "title": "1.4 · Multi-agent orchestration and where it breaks",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d1-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/01-solution-design-and-architecture.md"
      ]
     ]
    },
    {
     "id": "ap-16",
     "title": "1.6 · Business value pillars, cost and SLA ceilings",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d1-5"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/01-solution-design-and-architecture.md"
      ]
     ]
    },
    {
     "id": "ap-17",
     "title": "1.7 · Deployment surface and agent runtime",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d1-6"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/01-solution-design-and-architecture.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p&topic=0"
      ]
     ]
    },
    {
     "id": "ap-21",
     "title": "2.1 · Model tier selection",
     "mins": 25,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d2-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/02-models-prompting-and-context.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccar-p/practice/episode-questions.md#q2--domain-2-the-assistant-that-filled-the-gap"
      ]
     ]
    },
    {
     "id": "ap-22",
     "title": "2.2 · System prompt diagnosis and revision",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d2-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/02-models-prompting-and-context.md"
      ]
     ]
    },
    {
     "id": "ap-23",
     "title": "2.3 · Prompting technique selection",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d2-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/02-models-prompting-and-context.md"
      ]
     ]
    },
    {
     "id": "ap-24",
     "title": "2.4 · Context composition and token economics",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d2-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/02-models-prompting-and-context.md"
      ]
     ]
    },
    {
     "id": "ap-25",
     "title": "2.5 · Cache breakpoints and reusable packaging",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d2-5"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/02-models-prompting-and-context.md"
      ]
     ]
    },
    {
     "id": "ap-26",
     "title": "2.6 · Reasoning effort and context lifecycle",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d2-6"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/02-models-prompting-and-context.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p&topic=1"
      ]
     ]
    },
    {
     "id": "ap-31",
     "title": "3.1 · Least-privilege tool configuration",
     "mins": 25,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccar-p/practice/episode-questions.md#q3--domain-3-the-refund-that-arrived-twice"
      ]
     ]
    },
    {
     "id": "ap-32",
     "title": "3.2 · Authentication and authorisation posture",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ]
     ]
    },
    {
     "id": "ap-33",
     "title": "3.3 · Relieving the binding performance constraint",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ]
     ]
    },
    {
     "id": "ap-34",
     "title": "3.4 · Instrumentation and monitoring gaps",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ]
     ]
    },
    {
     "id": "ap-35",
     "title": "3.5 · Retrieval architecture selection",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-5"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ]
     ]
    },
    {
     "id": "ap-37",
     "title": "3.7 · Connection mechanism selection",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-6"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ]
     ]
    },
    {
     "id": "ap-38",
     "title": "3.8 · Progressive discovery or monolithic context loading",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-7"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ]
     ]
    },
    {
     "id": "ap-39",
     "title": "3.9 · Production reliability controls",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d3-8"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/03-integration.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p&topic=2"
      ]
     ]
    },
    {
     "id": "ap-41",
     "title": "4.1 · Evaluation coverage gaps",
     "mins": 25,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d4-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/04-evaluation-testing-and-optimisation.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccar-p/practice/episode-questions.md#q4--domain-4-the-right-passage-the-wrong-day"
      ]
     ]
    },
    {
     "id": "ap-42",
     "title": "4.2 · Deriving evaluations from business processes",
     "mins": 15,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d4-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/04-evaluation-testing-and-optimisation.md"
      ]
     ]
    },
    {
     "id": "ap-47",
     "title": "4.7 · LLM-as-judge design and bias",
     "mins": 15,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d4-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/04-evaluation-testing-and-optimisation.md"
      ]
     ]
    },
    {
     "id": "ap-43",
     "title": "4.3 · Experimental design for configuration comparison",
     "mins": 15,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d4-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/04-evaluation-testing-and-optimisation.md"
      ]
     ]
    },
    {
     "id": "ap-44",
     "title": "4.4 · Root-cause isolation from logs and traces",
     "mins": 15,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d4-5"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/04-evaluation-testing-and-optimisation.md"
      ]
     ]
    },
    {
     "id": "ap-45",
     "title": "4.5 · Cost and latency optimisation",
     "mins": 15,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d4-6"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/04-evaluation-testing-and-optimisation.md"
      ]
     ]
    },
    {
     "id": "ap-48",
     "title": "4.8 · Model version migration",
     "mins": 15,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d4-7"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/04-evaluation-testing-and-optimisation.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p&topic=3"
      ]
     ]
    },
    {
     "id": "ap-51",
     "title": "5.1 · Guardrail placement",
     "mins": 25,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d5-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/05-governance-safety-and-risk.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccar-p/practice/episode-questions.md#q5--domain-5-the-sailing-that-moved-itself"
      ]
     ]
    },
    {
     "id": "ap-56",
     "title": "5.6 · Prompt injection surface and controls",
     "mins": 15,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d5-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/05-governance-safety-and-risk.md"
      ]
     ]
    },
    {
     "id": "ap-52",
     "title": "5.2 · Risk assessment and ranking",
     "mins": 15,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d5-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/05-governance-safety-and-risk.md"
      ]
     ]
    },
    {
     "id": "ap-53",
     "title": "5.3 · Human-in-the-loop checkpoints",
     "mins": 15,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d5-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/05-governance-safety-and-risk.md"
      ]
     ]
    },
    {
     "id": "ap-54",
     "title": "5.4 · Architectural controls for compliance obligations",
     "mins": 15,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d5-5"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/05-governance-safety-and-risk.md"
      ]
     ]
    },
    {
     "id": "ap-55",
     "title": "5.5 · Bias source identification and mitigation",
     "mins": 15,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d5-6"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/05-governance-safety-and-risk.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p&topic=4"
      ]
     ]
    },
    {
     "id": "ap-63",
     "title": "6.3 · Commitments the architecture cannot meet",
     "mins": 25,
     "t": 5,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d6-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/06-stakeholder-communication-and-lifecycle.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccar-p/practice/episode-questions.md#q6--domain-6-the-note-that-was-reliable"
      ]
     ]
    },
    {
     "id": "ap-62",
     "title": "6.2 · Architecture decision records",
     "mins": 15,
     "t": 5,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d6-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/06-stakeholder-communication-and-lifecycle.md"
      ]
     ]
    },
    {
     "id": "ap-64",
     "title": "6.4 · Operational handoff completeness",
     "mins": 15,
     "t": 5,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d6-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/06-stakeholder-communication-and-lifecycle.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p&topic=5"
      ]
     ]
    },
    {
     "id": "ap-71",
     "title": "7.1 · Packaging and distributing Claude Code workflows",
     "mins": 25,
     "t": 6,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d7-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/07-developer-productivity-and-enablement.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccar-p/practice/episode-questions.md#q7--domain-7-the-hook-that-never-fired"
      ]
     ]
    },
    {
     "id": "ap-72",
     "title": "7.2 · Agent SDK and Claude Code configuration",
     "mins": 15,
     "t": 6,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d7-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/07-developer-productivity-and-enablement.md"
      ]
     ]
    },
    {
     "id": "ap-74",
     "title": "7.4 · Accountability for AI-generated code",
     "mins": 15,
     "t": 6,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccar-p#d7-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccar-p/domains/07-developer-productivity-and-enablement.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p&topic=6"
      ]
     ]
    }
   ]
  },
  {
   "title": "Exam rehearsal",
   "lessons": [
    {
     "id": "ap-cards",
     "title": "All 67 flashcards, then the traps sheet",
     "mins": 30,
     "t": 7,
     "links": [
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccar-p"
      ],
      [
       "⚠",
       "Traps and tricks sheet",
       "flashcards.html?track=ccar-p&mode=traps"
      ]
     ]
    },
    {
     "id": "ap-exam",
     "title": "Timed mock exam: 70 questions in 120 minutes, the real length",
     "mins": 120,
     "exam": true,
     "links": [
      [
       "▶",
       "Sit the mock exam",
       "ccar-p/practice/mock-exam-player.html"
      ],
      [
       "📝",
       "Answers explained",
       "read.html?doc=ccar-p/practice/mock-exam-answers.md"
      ]
     ]
    }
   ]
  }
 ]
},
"ccdv-p": {
 "title": "CCDV-P",
 "name": "Claude Certified Developer – Professional",
 "who": "For senior and staff engineers who own Claude systems in production: orchestration, reliability, observability, evaluation, cost, security and coding-agent fleets.",
 "exam": "ccdv-p/practice/mock-exam-player.html",
 "flash": "flashcards.html?track=ccdv-p",
 "outcomes": [
  "Design multi-agent orchestration, durable state and context policies that hold up in long production runs",
  "Make Claude services resilient: retries, rate limits, throughput, production MCP change management and grounded retrieval",
  "Instrument, monitor and trace Claude systems so a failing run can be found and explained from its telemetry",
  "Diagnose complex production failures and run incidents that end in fixes, tests and lasting learning",
  "Engineer evaluations, calibrate LLM judges and measure quality online without fooling yourself",
  "Cut cost and latency at fleet scale without giving up quality",
  "Enforce runtime guardrails, defend agents against injection and abuse, and manage identity, secrets and audit",
  "Run fleets of coding agents for delivery: parallel work, verification and review, unattended runs and organisation-wide settings"
 ],
 "prereqs": [
  "You build and run Claude-powered systems in production; the CCDV-F material on this site is a good foundation",
  "About 10 hours in total, in lessons of 15 to 30 minutes",
  "Nothing to install: every lesson is reading, a worked question and flashcards"
 ],
 "examMap": {
  "Domain 1": 0,
  "Domain 2": 1,
  "Domain 3": 2,
  "Domain 4": 3,
  "Domain 5": 4,
  "Domain 6": 5,
  "Domain 7": 6,
  "Domain 8": 7
 },
 "sections": [
  {
   "title": "Before you start",
   "lessons": [
    {
     "id": "dp-00",
     "title": "Start here · The exam format, how production scenarios are decided and the recurring traps",
     "mins": 20,
     "t": 8,
     "links": [
      [
       "📖",
       "Exam technique notes",
       "learn.html?track=ccdv-p#technique"
      ],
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
     ]
    }
   ]
  },
  {
   "title": "The eight domains",
   "lessons": [
    {
     "id": "dp-11",
     "title": "1.1 · Multi-agent orchestration",
     "mins": 25,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d1-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/01-agent-architecture-and-orchestration.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q1--domain-1-the-score-that-went-up"
      ]
     ]
    },
    {
     "id": "dp-12",
     "title": "1.2 · Durable execution and state management",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d1-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/01-agent-architecture-and-orchestration.md"
      ]
     ]
    },
    {
     "id": "dp-13",
     "title": "1.3 · Architecture selection at scale",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d1-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/01-agent-architecture-and-orchestration.md"
      ]
     ]
    },
    {
     "id": "dp-14",
     "title": "1.4 · Context and memory architecture",
     "mins": 15,
     "t": 0,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d1-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/01-agent-architecture-and-orchestration.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=0"
      ]
     ]
    },
    {
     "id": "dp-21",
     "title": "2.1 · Reliability engineering for Claude services",
     "mins": 25,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d2-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/02-integration-reliability-and-grounding.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q2--domain-2-the-inspection-reports-that-waited-for-every-retry"
      ]
     ]
    },
    {
     "id": "dp-22",
     "title": "2.2 · Scale and throughput management",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d2-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/02-integration-reliability-and-grounding.md"
      ]
     ]
    },
    {
     "id": "dp-23",
     "title": "2.3 · Production MCP and change management",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d2-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/02-integration-reliability-and-grounding.md"
      ]
     ]
    },
    {
     "id": "dp-24",
     "title": "2.4 · Retrieval and knowledge grounding at scale",
     "mins": 15,
     "t": 1,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d2-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/02-integration-reliability-and-grounding.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=1"
      ]
     ]
    },
    {
     "id": "dp-31",
     "title": "3.1 · Telemetry and instrumentation",
     "mins": 25,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d3-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/03-observability-and-monitoring.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q3--domain-3-the-chapters-that-never-arrived"
      ]
     ]
    },
    {
     "id": "dp-32",
     "title": "3.2 · Production monitoring and alerting",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d3-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/03-observability-and-monitoring.md"
      ]
     ]
    },
    {
     "id": "dp-33",
     "title": "3.3 · Trace analysis at scale",
     "mins": 15,
     "t": 2,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d3-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/03-observability-and-monitoring.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=2"
      ]
     ]
    },
    {
     "id": "dp-41",
     "title": "4.1 · Complex failure diagnosis",
     "mins": 25,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d4-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/04-debugging-and-incident-response.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q4--domain-4-the-rollback-that-looked-finished"
      ]
     ]
    },
    {
     "id": "dp-42",
     "title": "4.2 · Incident response and learning loops",
     "mins": 15,
     "t": 3,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d4-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/04-debugging-and-incident-response.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=3"
      ]
     ]
    },
    {
     "id": "dp-51",
     "title": "5.1 · Evaluation system design",
     "mins": 25,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d5-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/05-evaluation-engineering.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q5--domain-5-the-answer-nobody-agreed-on"
      ]
     ]
    },
    {
     "id": "dp-52",
     "title": "5.2 · LLM-as-judge engineering",
     "mins": 15,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d5-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/05-evaluation-engineering.md"
      ]
     ]
    },
    {
     "id": "dp-53",
     "title": "5.3 · Online quality measurement",
     "mins": 15,
     "t": 4,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d5-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/05-evaluation-engineering.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=4"
      ]
     ]
    },
    {
     "id": "dp-61",
     "title": "6.1 · Cost architecture at scale",
     "mins": 25,
     "t": 5,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d6-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/06-cost-and-latency.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q6--domain-6-three-thousand-bookshops-one-allowance-each"
      ]
     ]
    },
    {
     "id": "dp-62",
     "title": "6.2 · Latency engineering",
     "mins": 15,
     "t": 5,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d6-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/06-cost-and-latency.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=5"
      ]
     ]
    },
    {
     "id": "dp-71",
     "title": "7.1 · Runtime guardrail systems",
     "mins": 25,
     "t": 6,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d7-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/07-guardrails-and-security.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q7--domain-7-the-key-that-still-won"
      ]
     ]
    },
    {
     "id": "dp-72",
     "title": "7.2 · Threat defence and adversarial testing",
     "mins": 15,
     "t": 6,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d7-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/07-guardrails-and-security.md"
      ]
     ]
    },
    {
     "id": "dp-73",
     "title": "7.3 · Identity, secrets and audit at scale",
     "mins": 15,
     "t": 6,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d7-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/07-guardrails-and-security.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=6"
      ]
     ]
    },
    {
     "id": "dp-81",
     "title": "8.1 · Parallel fan-out and fleet telemetry",
     "mins": 25,
     "t": 7,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d8-1"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/08-agent-fleet-operations.md"
      ],
      [
       "❓",
       "Worked question",
       "read.html?doc=ccdv-p/practice/episode-questions.md#q8--domain-8-the-weekend-the-reconciler-slept"
      ]
     ]
    },
    {
     "id": "dp-82",
     "title": "8.2 · AI code review: shadow, calibrate, gate",
     "mins": 15,
     "t": 7,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d8-2"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/08-agent-fleet-operations.md"
      ]
     ]
    },
    {
     "id": "dp-83",
     "title": "8.3 · Unattended and event-driven runs",
     "mins": 15,
     "t": 7,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d8-3"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/08-agent-fleet-operations.md"
      ]
     ]
    },
    {
     "id": "dp-84",
     "title": "8.4 · Organisation-wide configuration",
     "mins": 15,
     "t": 7,
     "links": [
      [
       "📖",
       "Study notes",
       "learn.html?track=ccdv-p#d8-4"
      ],
      [
       "📘",
       "Study guide",
       "read.html?doc=ccdv-p/domains/08-agent-fleet-operations.md"
      ],
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p&topic=7"
      ]
     ]
    }
   ]
  },
  {
   "title": "Exam rehearsal",
   "lessons": [
    {
     "id": "dp-cards",
     "title": "All 52 flashcards, then the traps sheet",
     "mins": 30,
     "t": 8,
     "links": [
      [
       "🃏",
       "Flashcards",
       "flashcards.html?track=ccdv-p"
      ],
      [
       "⚠",
       "Traps and tricks sheet",
       "flashcards.html?track=ccdv-p&mode=traps"
      ]
     ]
    },
    {
     "id": "dp-exam",
     "title": "Timed mock exam: 70 questions in 120 minutes, the real length",
     "mins": 120,
     "exam": true,
     "links": [
      [
       "▶",
       "Sit the mock exam",
       "ccdv-p/practice/mock-exam-player.html"
      ],
      [
       "📝",
       "Answers explained",
       "read.html?doc=ccdv-p/practice/mock-exam-answers.md"
      ]
     ]
    }
   ]
  }
 ]
}};
