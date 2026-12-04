/* CCAO-F study notes for learn.html.
   Structure follows Anthropic's CCAO-F exam guide v1.1, effective 7 December 2026: 6 domains, 21 skills.
   (v1.0, July 2026, had 7 domains and 30 skills; its troubleshooting domain is now tested inside Domains 1 and 5.
   Anyone sitting on or before 6 December 2026 uses v1.0: see ccao-f/exam-logistics.md.)
   The guide weights the domains only (15/20/15/18/15/17); it gives no weight per skill, so every sub has w: null.
   Explanations are paraphrased from Anthropic's Associate course material and this repo's own guides; traps restate
   the distractor patterns of our original practice set in our own words. No exam item is reproduced.
   Product facts (feature names, plan availability, model line-up, limits) carry an as-of date: confirm at docs.claude.com
   and support.claude.com.
   Sub-skill fields: title, w (null: the guide has no skill weights), scope, short, terms [[term, meaning]],
   lesson [paragraphs], tables [{cap, h, r}], code {cap, text} (an example prompt), know [bullets],
   build [label, url] (the domain's worked question), traps [{move, why}]. */
(function(){
window.LEARN_DATA = window.LEARN_DATA || {};
window.LEARN_DATA["ccao-f"] = {
 "title": "CCAO-F study notes",
 "name": "Claude Certified Associate – Foundations",
 "intro": "Every skill in the CCAO-F exam guide: lesson, traps and a worked question.",
 "asOf": "4 December 2026",
 "guide": [
  "📄",
  "Official exam guide (v1.1, from 7 December 2026)",
  "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf"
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
   "$99 USD"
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
 "exam": "ccao-f/practice/mock-exam-player.html",
 "flash": "flashcards.html?track=ccao-f",
 "path": "path.html?track=ccao-f",
 "repo": "",
 "overview": [
  [
   "▶",
   "EP 00 · Before you book: five things to know (4 min)",
   "https://youtu.be/NmGsB9LPrB0"
  ],
  [
   "▶",
   "Bonus · Why people fail the CCAO-F exam, and how to fix it (66 min)",
   "https://youtu.be/27VlyAMSqO8"
  ],
  [
   "📄",
   "Exam logistics",
   "read.html?doc=ccao-f/exam-logistics.md"
  ],
  [
   "🗂",
   "Recap deck (PDF)",
   "ccao-f/assets/ccaof-recap-deck.pdf"
  ]
 ],
 "domains": [
  {
   "id": "d1",
   "code": "D1",
   "title": "Task definition and prompting",
   "w": 15,
   "eps": "EP 01, EP 08",
   "t": 0,
   "summary": "Turning a business objective into a prompt that carries everything Claude cannot guess, splitting big deliverables into staged steps with a check between them, and reading a weak output as evidence of which part of the specification failed. From 7 December 2026 the old troubleshooting domain is tested here.",
   "links": [
    [
     "▶",
     "Watch EP 01 (7 min)",
     "https://youtu.be/iF-ohGig97A"
    ],
    [
     "📘",
     "Full study guide",
     "read.html?doc=ccao-f/domains/01-prompting.md"
    ],
    [
     "❓",
     "Worked question Q1",
     "read.html?doc=ccao-f/practice/episode-questions.md#q1--domain-1-the-format-lottery"
    ],
    [
     "▶",
     "Watch EP 08: diagnosing a poor output (6 min; was Domain 7)",
     "https://youtu.be/vfaFaZmeXBg"
    ],
    [
     "📘",
     "Troubleshooting study guide (was Domain 7)",
     "read.html?doc=ccao-f/domains/07-troubleshooting-and-optimization.md"
    ],
    [
     "❓",
     "Worked question Q8",
     "read.html?doc=ccao-f/practice/episode-questions.md#q8--domain-1-the-inconsistent-answers"
    ]
   ],
   "highlights": [
    "Five parts carry a work prompt: role, context, task, constraints, output format. Context is the one people leave out.",
    "A job with several stages in one prompt gets shallow work at every stage. Split it, and check the foundation before building on it.",
    "Read a weak output as a clue to which part of the prompt failed. Change that part only.",
    "Analysis wants tight criteria; brainstorming wants room. Set the dial to the task.",
    "A weak output is a specification gap until proved otherwise: missing context, an ambiguous instruction, an absent constraint, or the wrong strategy for the task type."
   ],
   "remember": [
    "Role, context, task, constraints, format.",
    "Split it; confirm the foundation first.",
    "Fix the part that failed; stop when rounds go flat.",
    "Tight for analysis, loose for ideas.",
    "Name the gap, then iterate, restart or change approach."
   ],
   "subs": [
    {
     "title": "Prompt construction",
     "w": null,
     "scope": "Build a prompt from a business objective, its audience, its constraints and its source material: role, context, task, output format and the context Claude does not have by default, so the first response is fit for purpose.",
     "short": "A work prompt carries five parts: role, context, task, constraints and output format. The part people leave out is the context Claude cannot know by default: your organisation, the reader, the source material and what has already been decided.",
     "terms": [
      [
       "prompt",
       "the instruction and material you give Claude in one message"
      ],
      [
       "role",
       "who you ask Claude to act as, such as an editor or a financial analyst; it sets vocabulary and depth"
      ],
      [
       "context",
       "the background Claude cannot know unless you supply it: the reader, the situation, earlier decisions, the source material"
      ],
      [
       "task",
       "the one action you want, stated with a clear verb such as summarise, compare or draft"
      ],
      [
       "constraints",
       "the limits on the answer: length, tone, what to include and what to leave out"
      ],
      [
       "output format",
       "the shape you want back: a table, three bullets, a short email"
      ],
      [
       "Description",
       "the AI Fluency Framework name for telling Claude precisely what you want instead of hoping it infers it"
      ],
      [
       "labelled tags",
       "markers such as <policy_change> that fence off each part of a prompt so instructions and documents do not blur"
      ],
      [
       "default context",
       "what Claude knows without being told; it does not include your organisation, your reader, your files or earlier decisions made elsewhere"
      ],
      [
       "fit for purpose",
       "usable for the job it was requested for, by the person who will receive it, without a rewrite"
      ]
     ],
     "lesson": [
      "The same request phrased two ways gives two different levels of quality, and the model did not change between them. Prompting is a communication skill with a learnable structure, not a knack. Anthropic's course calls the competency Description: telling Claude precisely what you want instead of assuming it will infer it. It is the first of four competencies in Anthropic's AI Fluency Framework (Description, Discernment, Diligence, Delegation) that run through the whole course.",
      "Five components carry almost every professional prompt. The role sets the vocabulary and depth Claude brings (an editor, a financial analyst, a policy reviewer). The context is everything Claude cannot know unless you say it: who the reader is, the situation, earlier decisions, the source material. The task is one clear action with one main verb: summarise, compare, draft, identify. Constraints are the limits: length, tone, what to include and what to leave out. The output format is the shape you want back: a table, three bullets, a short memo, an email.",
      "A one-line question may need only the task; a deliverable for a client usually needs every component. Judging which ones a given job needs is the skill.",
      "Context is the part people forget, and a context gap is the most common reason a prompt underperforms. Claude cannot see your inbox, your organisation chart or last week's meeting unless you paste it or connect a source, and even a connector shows only what you have allowed. A useful test from Anthropic's guidance: imagine handing the prompt to a capable colleague with no background. If they would need to ask questions, so will Claude, and it will answer them with guesses.",
      "Structure is the other half of clarity. When one prompt carries instructions, background and a document, fence each part with labelled tags so nothing is guessed about where the instructions end and the document begins. Put steps that must happen in order in a numbered list. With a long document, put the document first and the question at the end. Say what you want rather than only what to avoid: 'keep the existing column headings' gives Claude something to aim at; 'do not change the structure' does not. When the output must follow an exact format, three to five short examples teach the pattern better than more description.",
      "The exam guide says business and technical tasks, and the same components carry both. For a technical task an associate meets (a spreadsheet formula, a data clean-up, a query for a reporting tool) the context is the shape of the data: the column names, a sample row, what counts as blank. The format is exact: just the formula, or numbered steps you can follow. Example: 'Column C holds order dates typed three different ways and column F the order value. Give me one formula for column G that returns the month as YYYY-MM, and explain it in two sentences for a colleague who will maintain the sheet.'",
      "The guide's wording from 7 December 2026 names the test for a prompt: the first response should be fit for purpose. Work back from that. Ask what the reader will do with the output, what they already know, which source material the answer must rest on, and which limits apply (length, tone, what to leave out). Anything on that list that is not in the prompt, the Project or an attached file is something Claude has to guess."
     ],
     "tables": [
      {
       "cap": "The component stack",
       "h": [
        "Component",
        "What it controls",
        "Missing it gives you"
       ],
       "r": [
        [
         "Role",
         "Vocabulary, depth and assumptions",
         "A generalist answer to a specialist question"
        ],
        [
         "Context",
         "Audience, situation, prior decisions, source material",
         "Generic output that could be about any company"
        ],
        [
         "Task",
         "The one action, stated with a clear verb",
         "The wrong action, or several half-done ones"
        ],
        [
         "Constraints",
         "Length, tone, include and exclude",
         "The right content at the wrong length or tone"
        ],
        [
         "Output format",
         "The shape of the result",
         "An extra round just to reshape it"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Example prompt with the five components (our own scenario)",
      "text": "Role: You are an internal communications editor.\n\nContext: I run training for a 40-person customer service team. Our refund policy changed on 1 March:\nrefunds over £200 now need a team leader's approval. Agents are busy and skim emails.\n\n<policy_change>\n[paste the policy change here]\n</policy_change>\n\nTask: Draft an email telling agents what changed and what they must do differently.\n\nConstraints: Under 150 words. Plain, friendly tone. Do not restate parts of the policy that did not change.\n\nFormat: A subject line, one opening sentence, then three bullets: what changed, what to do, who to ask."
     },
     "know": [
      "Five components: role, context, task, constraints, output format. Use the ones the task needs; a client deliverable needs all five.",
      "Context is the most often omitted component and the most common cause of generic output.",
      "Colleague test: if a capable person with no background would be confused by the prompt, Claude is too.",
      "Fence instructions, background and documents in labelled tags; number steps that must happen in order.",
      "Long document first, question last.",
      "Say what to do, not only what to avoid. For a strict format, show three to five examples.",
      "Thirty seconds of specification usually saves several rounds of correction.",
      "Technical tasks use the same components: the data's shape is the context, and the format is exact.",
      "AI Fluency Framework, four competencies: Description, Discernment, Diligence, Delegation.",
      "Start from the business objective and the reader, not from the wording of the request.",
      "Claude does not have your organisation's background, house style or earlier decisions unless the prompt, the Project or a file supplies them.",
      "Source material goes in with the prompt; say whether the answer must come only from it."
     ],
     "build": [
      "Worked question Q1: the format lottery",
      "read.html?doc=ccao-f/practice/episode-questions.md#q1--domain-1-the-format-lottery"
     ],
     "traps": [
      {
       "move": "The output was generic, so send the same prompt again",
       "why": "The same vague prompt gives the same vague answer, just worded differently. Add the missing context, audience and format."
      },
      {
       "move": "Switch to a more capable model to get a less generic answer",
       "why": "A stronger model answers a vague question more fluently, not more usefully. The gap is in the prompt: supply the context it lacks."
      },
      {
       "move": "Tell Claude the last version was poor and to do better",
       "why": "Encouragement carries no information. Say who it is for, what matters and what shape you want back."
      },
      {
       "move": "Tell Claude not to change the structure, without saying what the structure is",
       "why": "A rule that only names what to avoid leaves Claude guessing. Describe or show the structure to keep."
      },
      {
       "move": "Put the question first and paste the sixty-page document underneath",
       "why": "With long material, the document goes first and the question last, so the question is fresh when Claude answers."
      },
      {
       "move": "Write instructions, background and the document as one block of prose",
       "why": "Claude has to guess where each part ends. Fence each part in its own labelled section."
      },
      {
       "move": "Paste the draft and ask Claude only to make it better",
       "why": "Better for whom, and in what way? Name the reader, the purpose and what to change, or Claude guesses."
      },
      {
       "move": "Assume Claude already knows the client's history and the house style",
       "why": "That is context Claude does not have by default. Supply it in the prompt, or keep it in the Project so every chat starts with it."
      }
     ]
    },
    {
     "title": "Task decomposition and sequencing",
     "w": null,
     "scope": "Split a deliverable that is too large or too mixed for one request into staged prompts, follow-ups and Project workflows, fit the prompting strategy to each task type, and put a validation checkpoint between the steps.",
     "short": "A big deliverable in one prompt gets shallow work at every stage. Split it into ordered steps, fit the prompting style to each step (tight for analysis, loose for ideas), and check each result before the next step builds on it.",
     "terms": [
      [
       "task decomposition",
       "breaking a multi-part request into separate, ordered steps"
      ],
      [
       "chaining",
       "running steps in sequence so each step's output becomes the next step's input"
      ],
      [
       "draft, review, refine",
       "ask for a draft, ask Claude to review it against criteria you name, then ask for the improved version"
      ],
      [
       "intermediate result",
       "the output of one step, such as a list of criteria, that you check before moving on"
      ],
      [
       "shared foundation",
       "one confirmed piece of work, such as a list of policy changes, that several deliverables are built from"
      ],
      [
       "auditable",
       "the reasoning can be shown step by step when someone asks how a decision was reached"
      ],
      [
       "analysis",
       "judging material against criteria; needs tight specification and little latitude"
      ],
      [
       "research",
       "finding and combining information; needs a clear question, a scope and citations"
      ],
      [
       "drafting",
       "writing for a reader; you fix the audience, tone and format, Claude finds the words"
      ],
      [
       "brainstorming",
       "producing many options; give the goal and a guardrail, ask for range, narrow later"
      ],
      [
       "latitude",
       "how much freedom you leave Claude: low for analysis, high for brainstorming"
      ],
      [
       "examples (few-shot)",
       "three to five sample outputs in the prompt that show the exact format you want"
      ],
      [
       "grounded citation",
       "a source that came from a web search or Research result you can open, not one recalled from training"
      ],
      [
       "validation checkpoint",
       "a planned stop between two steps where a person confirms the result before the next step uses it"
      ],
      [
       "staged prompts",
       "a sequence of prompts, each doing one stage of the job and taking the checked result of the stage before"
      ]
     ],
     "lesson": [
      "Some requests are several tasks wearing one sentence. 'Evaluate these three suppliers and tell me which to pick' hides four jobs: invent criteria, apply them, weigh the trade-offs and recommend. Done in a single pass, each gets a thin treatment, and the reasoning stays invisible. Decomposition splits the job into ordered steps and runs them in sequence: derive the criteria from the requirements, score each option against them, set out the trade-offs, then recommend.",
      "The gain is not only quality. Each step leaves a result you can check. If the criteria in step one are wrong, you catch it before anything is scored, not after the recommendation has gone to your manager. The work also becomes auditable, which matters when someone asks how the decision was reached. Anthropic calls this chaining: one step's output becomes the next step's input. A related pattern is draft, review, refine: ask for a draft, ask Claude to review it against criteria you name, then ask for the improved version.",
      "When several deliverables share one foundation, build and confirm the foundation first. Say a revised expenses policy must become a briefing for managers, an intranet page and a short note for new starters. Pull out what actually changed first and check that list against the policy itself. Only then draft the three documents from the confirmed list. Drafting any of them before the extraction is checked risks copying the same misreading into all three.",
      "Run dependent steps in the same conversation, where later steps can read the earlier results. Open a new one for a step that stands alone, or once the thread is long enough that its opening detail is fading (see context management in Domain 3).",
      "Every prompt uses the same components; what changes with the task is which ones you tighten. One fixed style used for everything costs quality wherever it does not fit. The underlying decision is the same each time: where do you need control, and where do you need range?",
      "Analysis wants tight constraints and explicit criteria: what to measure, against which standard, how to handle ambiguity, and the exact output shape. For deep analysis, give Claude room to reason before it answers, and check the result against your criteria.",
      "Research wants a clear question, defined scope and source discipline: say whether current sources are needed and ask for citations so every claim can be checked. A quick current fact can come from web search in a chat; deep investigation across many sources is what Research is for (check plan availability at docs.claude.com). Citations from a grounded search can be checked; citations produced from training memory alone look just as confident and must be verified.",
      "Drafting wants the audience, tone and format fixed, with room for Claude to find the wording: the shape is yours and the wording is Claude's. Brainstorming wants the lightest touch: give the goal and a guardrail or two, ask for volume and range, and narrow afterwards. Over-specifying a brainstorm kills the divergence you wanted. Rules of any kind work better phrased as what to do; formats that must be exact are taught best by three to five examples.",
      "Example: a marketing lead asks for twenty campaign angles for faster month-end close, with only the goal and one guardrail, and the instruction not to self-edit yet. Once the range exists, a second prompt applies the brand rules and picks a shortlist. Putting the brand rules in the first prompt would have produced twenty variations of the same safe idea.",
      "A checkpoint is part of the design, not an afterthought. Decide before you start which step results must be confirmed (the extracted figures, the agreed outline, the list of requirements) and who confirms them. An error that passes a checkpoint is copied into every later step, and by the final draft it reads as fact. For work that repeats, the stages belong in a Project so the instructions, the reference files and the order of steps do not have to be rebuilt each time."
     ],
     "tables": [
      {
       "cap": "One sentence, four tasks: a supplier choice",
       "h": [
        "Step",
        "What Claude does",
        "What you check before moving on"
       ],
       "r": [
        [
         "1. Derive criteria",
         "Pulls the criteria and their weights from the requirements document",
         "Are these the criteria that matter, weighted the way the business would?"
        ],
        [
         "2. Score",
         "Scores each supplier against the agreed criteria",
         "Is each score traceable to evidence in the proposals?"
        ],
        [
         "3. Trade-offs",
         "Sets out where each option wins and loses",
         "Are the trade-offs real, or artefacts of the scoring?"
        ],
        [
         "4. Recommend",
         "Recommends with the reasoning shown",
         "Would you defend this reasoning to the decision-maker?"
        ]
       ]
      },
      {
       "cap": "Strategy by task type",
       "h": [
        "Task type",
        "Tighten",
        "Loosen",
        "Typical extras"
       ],
       "r": [
        [
         "Analysis",
         "Criteria, standards, scope, output shape",
         "Phrasing",
         "Room to reason; check against criteria"
        ],
        [
         "Research",
         "The question, the sources, citations",
         "How the synthesis is organised",
         "Web search for a quick fact; Research for deep multi-source work; ask for the case against"
        ],
        [
         "Drafting",
         "Audience, tone, length, format",
         "Word choice",
         "A worked example of the voice if it matters"
        ],
        [
         "Brainstorming",
         "Goal and one or two guardrails only",
         "Quantity and direction",
         "Ask for range first; narrow in a second step"
        ]
       ]
      }
     ],
     "know": [
      "A multi-stage request in one prompt gets shallow work at every stage and hides the reasoning.",
      "Chaining: each step's output feeds the next. Each link is small enough to inspect, so you know which link broke.",
      "Draft, review against named criteria, refine: three passes on the same model.",
      "Shared foundation first: extract and confirm once, then build each deliverable from the confirmed version.",
      "Dependent steps stay in one conversation; independent steps, or a conversation that has grown too long, move to a new one.",
      "Decomposed work is auditable: you can show how the recommendation was reached.",
      "Same five components every time; the task decides how tightly each is set.",
      "Analysis: high specification, low latitude. Brainstorming: low specification, high latitude. Drafting sits between.",
      "Research: define scope and require citations you can check; flag what cannot be verified.",
      "A citation from training memory is not grounded; one from web search or Research can be traced.",
      "Exact formats are taught by three to five varied examples, not more description.",
      "Brainstorm wide first, then filter in a separate step.",
      "Put a validation checkpoint after any step whose output later steps depend on.",
      "Different stages want different prompting: extraction and analysis want tight criteria, ideation wants room, drafting wants the audience and format.",
      "Staged work that recurs belongs in a Project, not in a fresh chat each time."
     ],
     "build": [
      "Worked question Q1: the format lottery",
      "read.html?doc=ccao-f/practice/episode-questions.md#q1--domain-1-the-format-lottery"
     ],
     "traps": [
      {
       "move": "Ask for the full evaluation and the recommendation in one detailed prompt",
       "why": "More words do not separate the stages. Derive criteria, score, weigh trade-offs, then recommend, checking each result."
      },
      {
       "move": "Get Claude's pick first, then ask it to explain why",
       "why": "That builds the reasoning backwards to fit a conclusion. Criteria come before scores, scores before the recommendation."
      },
      {
       "move": "Assess each supplier in a different chat, judged on whatever Claude thinks matters",
       "why": "The scores cannot be compared. Agree one set of criteria first, then apply it to every option."
      },
      {
       "move": "Draft the announcement, FAQ and briefing in parallel straight from the policy",
       "why": "Any misreading is copied into all three. Extract and confirm the changes once, then draft from that list."
      },
      {
       "move": "Split the job into ten tiny prompts so nothing can go wrong",
       "why": "Splitting is not the goal; checkable stages are. Too many fragments lose the thread and add work without adding control."
      },
      {
       "move": "Load the brainstorm prompt with every brand rule and word limit from the start",
       "why": "Over-specifying kills the range you wanted. Give the goal and a guardrail, ask for volume, then narrow."
      },
      {
       "move": "Ask for one polished concept so there is less to sift",
       "why": "Brainstorming exists to produce options. One idea skips the divergence and anchors on the first thought."
      },
      {
       "move": "The format keeps drifting, so add more format instructions",
       "why": "Description loses to demonstration. Show three to five examples of the exact format."
      },
      {
       "move": "Use the same detailed prompt template for every kind of task",
       "why": "Analysis and brainstorming need opposite settings. Fit the balance of control and room to the task."
      },
      {
       "move": "Trust the citations because Claude supplied them in a research answer",
       "why": "Citations recalled from training can look real and be wrong. Use a grounded search and open the sources."
      },
      {
       "move": "Run all five stages in a row and review only the finished document",
       "why": "An early error is now built into every later stage and is hard to see. Check the foundation steps as they finish."
      }
     ]
    },
    {
     "title": "Prompt diagnosis and iteration",
     "w": null,
     "scope": "Read an underperforming prompt and its output, attribute the weakness to a specification gap (missing context, ambiguous instruction, absent constraint, or the wrong strategy for the task type), and judge whether to iterate, restart or change approach.",
     "short": "A poor output is evidence about the prompt. Name the gap first: missing context, an ambiguous instruction, an absent constraint, or the wrong strategy for this kind of task. Then choose: iterate on that one part, restart with a corrected brief, or change approach.",
     "terms": [
      [
       "iteration",
       "improving a result over several rounds, each round changing one specific thing"
      ],
      [
       "targeted revision",
       "changing the one prompt component the output showed was weak, and keeping the rest"
      ],
      [
       "wholesale rewrite",
       "starting the prompt again from scratch; it loses what worked and hides what fixed the problem"
      ],
      [
       "success criteria",
       "what a good output must contain, written down before you prompt so you compare against it"
      ],
      [
       "convergence",
       "the point where more rounds bring only marginal change: time to stop prompting"
      ],
      [
       "diminishing returns",
       "each extra round gives less improvement than the one before"
      ],
      [
       "root cause",
       "the underlying reason an output failed, not the symptom"
      ],
      [
       "under-specification",
       "the prompt lacked context, constraints or format; wrong from the first answer"
      ],
      [
       "context overload",
       "a long session has compressed early detail; quality drops over time"
      ],
      [
       "wrong feature or model",
       "a specific, repeatable error, such as arithmetic in prose or a speed tier on deep work"
      ],
      [
       "stale configuration",
       "it used to work; something in the set-up has gone out of date"
      ],
      [
       "expectation mismatch",
       "the task asks for something no tool can do, such as an exact future number"
      ],
      [
       "diagnostic sequence",
       "the cheapest-first order of checks"
      ],
      [
       "feedback loop",
       "using each round's output to improve the set-up for the next round"
      ],
      [
       "reaction",
       "how the output feels (too bland, missed the point); not yet something to act on"
      ],
      [
       "instruction",
       "what to change so the next output is different"
      ],
      [
       "lever",
       "the part of the set-up a fix belongs to: the prompt, the context or the configuration"
      ],
      [
       "capturing a fix",
       "writing a working correction into instructions or a Skill so it persists and is shared"
      ],
      [
       "specification gap",
       "the part of the request that was missing or unclear and so left Claude to guess"
      ],
      [
       "absent constraint",
       "a limit you needed (length, scope, sources, tone) and never stated"
      ],
      [
       "change approach",
       "stop refining the prompt and use a different capability, split the task, or pass it to a person"
      ]
     ],
     "lesson": [
      "First drafts seldom land exactly. When one disappoints, resist rewriting the whole prompt. Treat the output as evidence of which component was weak, and change only that. Output that is generic points to thin context. An answer to the wrong question points to an unclear task verb. The right content at the wrong length, tone or shape points to a missing constraint or format. Output that is good except for one section calls for revising that section, not discarding the draft.",
      "A full rewrite costs twice: the good parts go in the bin, and afterwards nobody knows which edit made the difference. Adjust one component, resend, compare. Write down what a good output looks like before you start, so you are comparing against criteria rather than against a feeling.",
      "A typical cycle: a chaser to a supplier about an overdue insurance certificate comes back vague and a little curt, naming neither the document nor the deadline. Round two adds which certificate, the date it was due, what happens if it does not arrive, a tone instruction (firm but courteous) and a word limit. The result works but the subject line is bland, so round three asks only for a subject line that makes the deadline obvious. Three rounds, each fixing exactly what the last output exposed, and nothing that worked was thrown away.",
      "Know when to stop. Iteration has converged when another round brings marginal change rather than improvement; a quick manual edit is then cheaper than another prompt. And some failures are not prompt problems at all: if the answer is accurate but too slow or too costly, or a number is subtly wrong, the fix is the model or the feature (Domains 3 and 7), not rewrite number six. If rounds have stopped improving a high-stakes deliverable, the next step is a person, not another prompt (Domain 2).",
      "When an output disappoints, most people either give up ('Claude cannot do this') or thrash, changing random things until something works. Diagnosis replaces both with a sequence. Four common causes give much the same disappointing result, so look at when the problem appeared.",
      "Wrong from the first response: under-specification; the prompt never carried the context, constraints or format it needed. Degraded over a long session: context overload; earlier content has been compressed and early instructions have lost force. A specific, repeatable error type: the wrong feature or model, such as subtly wrong numbers (needed code execution) or shallow analysis on a speed tier. Used to work, now does not: stale configuration; an instruction, knowledge file or Skill has drifted.",
      "Run the checks in order, cheapest first. One: hold the prompt up against the five components; is something missing? Two: did Claude have the information it needed, and is the conversation long enough to need a restart or summary? Three: does a calculation need code execution, or is a demanding task running on a fast tier when it needs more thinking time or a stronger model? Four: are the instructions, knowledge and Skills current? Five, only then: is this a task Claude can do at all? The order is deliberate. Re-reading the prompt costs seconds and fixes the most common failure; deciding the task does not fit is the most expensive conclusion because it ends the attempt. Most people invert the order and reach for the biggest model or 'impossible' first.",
      "Some failures are genuine expectation mismatches. Asking for the exact number of job applications the next advert will attract, and getting a wrong number, is not fixed by any prompt, restart, feature or configuration, because the task asks for something no tool can do. The answer is a different question: a range with its assumptions spelt out, or a model of the drivers you can vary yourself. Spotting a task that cannot be done is as useful as fixing one that can.",
      "Escalation has a place too. When the first checks pass and the problem remains, or the need is an integration, custom tooling or a system others depend on, it is beyond the associate's layer: bring in a Claude Developer or Architect. Working through the checks rarely takes more than a couple of minutes, and you finish with either a specific, cheap fix or a reasoned 'this needs reshaping or escalating'. Both beat guessing.",
      "Every disappointing output is diagnostic data, and letting it evaporate (fixing the same thing by hand each time) is the missed opportunity. For recurring work, treat each round's output as a signal about the set-up. A report that needs the same correction every week is telling you the prompt, the context or the configuration is missing something.",
      "Convert the complaint into a change. A complaint describes the output: bland, a bit off, beside the point. A change says what to do differently next time. Ask what the output would need to contain to be right, and which part of the set-up governs that. 'Too bland' becomes 'say who will read it and the single thing they should do next'. 'Missed the point' becomes 'state the single question the output must answer, up front'. 'Wrong tone' becomes a tone constraint in the standing instructions. Until you can point to the lever, you are still complaining, and the next try is guesswork.",
      "Then capture what worked. A fix discovered on Monday and left in the chat has to be discovered again the following Monday, and again by anyone who covers for you. Writing it down once turns a recurring cost into a single one. Ask: will this correction be needed again, by me or anyone else? If yes, it belongs in configuration: wording that consistently works goes into the standing instructions; a fix with several steps goes into a Skill. Memory might notice a pattern you keep repeating, but it belongs to one person and is not guaranteed; configuration is the place that is deliberate, shared and dependable.",
      "Two examples. A sales coordinator notices every proposal draft leaves out the payment terms and buries the price at the end; two standing instructions in the proposals Project (payment terms in the summary; price in its own section after the scope) and the weekly correction disappears. A finance assistant who reminds Claude each month to leave out transfers between group companies, but never writes it down, goes on holiday; the colleague covering does not know, and the report goes out with the transfers counted as revenue. The fix had been known for months; leaving it uncaptured was the failure. Judge each adjustment against the criteria you set, changing one thing at a time.",
      "This skill is where the old troubleshooting domain now lives. From 7 December 2026 there is no separate troubleshooting domain; diagnosing a weak output is tested as part of prompting, and diagnosing a configuration that has gone stale is tested in Domain 5. The method is unchanged: diagnose before you change anything, and change one thing at a time so you can see what worked."
     ],
     "tables": [
      {
       "cap": "Four specification gaps",
       "h": [
        "What you see",
        "The gap",
        "The fix"
       ],
       "r": [
        [
         "Generic output that could be about any company",
         "Missing context",
         "Add the background, the reader and the source material"
        ],
        [
         "A reasonable answer to a different question",
         "Ambiguous instruction",
         "State the task in one sentence a new colleague could act on"
        ],
        [
         "Right content, wrong length, scope or tone",
         "Absent constraint",
         "State the limit, and say what to leave out"
        ],
        [
         "Format changes every run, or analysis reads like brainstorming",
         "Wrong strategy for the task type",
         "Examples for format; explicit criteria for analysis; room for ideas"
        ]
       ]
      },
      {
       "cap": "Iterate, restart or change approach",
       "h": [
        "Situation",
        "Move"
       ],
       "r": [
        [
         "One part is wrong and you can name it",
         "Iterate: change that part only, and compare"
        ],
        [
         "The conversation is long, early instructions are slipping, or the brief itself was wrong",
         "Restart in a new chat with the corrected brief and the decisions so far"
        ],
        [
         "Two or three rounds have not moved the result",
         "Stop iterating. Change approach: a different capability, a smaller task, or a person"
        ],
        [
         "The task needs something no prompt supplies (live data, exact arithmetic, an integration)",
         "Change approach: connector or Research, code-executed analysis, or escalate"
        ]
       ]
      },
      {
       "cap": "Read the symptom, fix the component",
       "h": [
        "Symptom",
        "Likely cause",
        "Fix"
       ],
       "r": [
        [
         "Generic or off-target",
         "Thin context",
         "Add the background Claude could not infer"
        ],
        [
         "Answered the wrong question",
         "Ambiguous task verb",
         "Sharpen the instruction"
        ],
        [
         "Wrong length, tone or shape",
         "Missing constraint or format",
         "Add it"
        ],
        [
         "Close, but one section misses",
         "That section only",
         "Iterate on that section; keep the rest"
        ],
        [
         "Good but slow or costly; numbers subtly off",
         "Not a prompt problem",
         "Change the model or use code execution"
        ]
       ]
      },
      {
       "cap": "Read the symptom",
       "h": [
        "Symptom timing",
        "Likely cause",
        "Fix"
       ],
       "r": [
        [
         "Wrong from the first response",
         "Under-specification",
         "Add the missing context, constraints or format"
        ],
        [
         "Started well, degraded as the session grew",
         "Context overload",
         "Restart from a summary; persist the rule as a standing instruction"
        ],
        [
         "A specific, repeatable error type",
         "Wrong feature or model",
         "Code execution for numbers; more thinking or a stronger tier for depth"
        ],
        [
         "Used to work, now off",
         "Stale configuration",
         "Run the maintenance checklist (Domain 5)"
        ],
        [
         "Asks for something no tool can do",
         "Expectation mismatch",
         "Reshape the task: a range with assumptions, a driver model"
        ]
       ]
      },
      {
       "cap": "Levers by cost",
       "h": [
        "Lever",
        "Cost"
       ],
       "r": [
        [
         "Rewrite the prompt",
         "Free, and fixes the most"
        ],
        [
         "Add the right source material",
         "Minutes"
        ],
        [
         "More room to think",
         "A little time"
        ],
        [
         "A stronger model",
         "More on every run"
        ],
        [
         "Change the whole set-up, or escalate",
         "Days"
        ]
       ]
      },
      {
       "cap": "Reaction to instruction",
       "h": [
        "Reaction",
        "Instruction",
        "Where it lives"
       ],
       "r": [
        [
         "Too generic",
         "Name the audience and the one action you want them to take",
         "Prompt, or standing instruction if it recurs"
        ],
        [
         "Missed the point",
         "State the single question the output must answer, first",
         "Prompt"
        ],
        [
         "Wrong tone again",
         "Accountable, not apologetic; under 120 words",
         "Standing instruction"
        ],
        [
         "Keeps counting group transfers as revenue",
         "Exclude transfers between group companies",
         "Standing instruction or Skill step"
        ],
        [
         "Format differs each time",
         "Follow the report template in this order",
         "Skill"
        ]
       ]
      }
     ],
     "know": [
      "Each disappointment points to a component. Change that component only, then compare.",
      "Write the success criteria before you prompt.",
      "Never discard a draft that is mostly right; revise the weak section.",
      "Wholesale rewrites lose what worked and hide what fixed the problem.",
      "Stop when rounds bring marginal change: edit by hand, or change the model or feature if the problem is not in the prompt.",
      "Flat improvement on a high-stakes deliverable is a signal to bring in a person.",
      "Four causes, four timings: first response wrong, degraded over time, specific error type, used to work.",
      "Sequence: prompt, information and context, feature or model, configuration, then task fit.",
      "Cheapest check first; questioning the task is last because it ends the attempt.",
      "Expectation mismatch: reshape the task rather than tune the prompt.",
      "Escalate integrations, custom tooling and problems that survive the checks.",
      "If you have not fixed the prompt and the inputs, you have not earned the model switch.",
      "Each disappointing output is data about the set-up.",
      "Translate reactions into instructions by naming the lever: prompt, context or configuration.",
      "Will this correction be needed again? Then capture it.",
      "Wording that works goes in standing instructions; a fix with several steps goes in a Skill.",
      "Memory is per user and best effort; configuration is shared and reliable.",
      "Judge adjustments against criteria; one change at a time.",
      "Name the gap before changing the prompt: missing context, ambiguous instruction, absent constraint, wrong strategy.",
      "Iterate when you can name the failing part; restart when the session or the brief is the problem; change approach when rounds go flat.",
      "A fix that will be needed again goes into the Project instructions or a Skill, not into your memory of last week's chat."
     ],
     "build": [
      "Worked question Q8: the inconsistent answers",
      "read.html?doc=ccao-f/practice/episode-questions.md#q8--domain-1-the-inconsistent-answers"
     ],
     "traps": [
      {
       "move": "The memo is accurate but too long and formal, so rewrite the prompt from scratch",
       "why": "Only the length and tone failed. Adjust those constraints and resend; keep what worked."
      },
      {
       "move": "The prompt has been rewritten five times and the answer is still slow, so rewrite it again",
       "why": "Speed and cost are not prompt problems. Look at the model or the setup instead."
      },
      {
       "move": "Change the wording, the format and the model together to save a round",
       "why": "If it improves, you will not know which change did it. One change per round."
      },
      {
       "move": "Keep prompting until the output is perfect",
       "why": "Past convergence, each round adds little. A manual edit is cheaper; the goal is usable, not perfect."
      },
      {
       "move": "Run the same prompt several times and keep the best one",
       "why": "That samples variation without fixing the cause. Diagnose the missing component and fix it."
      },
      {
       "move": "Throw away the draft because one section missed",
       "why": "Iterate on that section only. A draft that is mostly right is the best base you have."
      },
      {
       "move": "The answers are wrong, so switch to the most capable model",
       "why": "The prompt and inputs are cheaper to fix and cause most failures. Check them first."
      },
      {
       "move": "A brand-new chat gave a poor first answer, so the context window must be full",
       "why": "Overload builds over a long session. Wrong from the start points to under-specification."
      },
      {
       "move": "Rebuild the whole set-up to fix inconsistent answers",
       "why": "That is the most expensive lever pulled first. Work up from the prompt."
      },
      {
       "move": "Change the prompt, the model and the files at once to fix it faster",
       "why": "If it improves, you will not know why. One change at a time, cheapest first."
      },
      {
       "move": "The forecast number was wrong, so keep refining the prompt",
       "why": "Exact prediction is beyond any tool. Reshape it into a range with stated assumptions."
      },
      {
       "move": "Conclude Claude cannot do the task and do it by hand",
       "why": "That is the last and most expensive conclusion. Run the cheaper checks first."
      },
      {
       "move": "Attach every related document so Claude has more to go on",
       "why": "More material adds noise, not signal. Diagnose first: is the prompt specific, and does the task have the information it needs?"
      },
      {
       "move": "Fix it by hand each Friday; it only takes ten minutes",
       "why": "That repeats the cost forever and fails when someone else covers. Capture the fix in configuration."
      },
      {
       "move": "Open a new chat each week and explain the correction again",
       "why": "Still a repeated cost. Write it into the standing instructions or a Skill once."
      },
      {
       "move": "Rely on Memory to pick up the correction eventually",
       "why": "Memory is per user and best effort. Put shared fixes in configuration."
      },
      {
       "move": "Tell Claude it is not quite right and ask for another go",
       "why": "A reaction carries no instruction. Name what must change and which lever controls it."
      },
      {
       "move": "Try a different model each week until one stops making the mistake",
       "why": "The cause is in the set-up. Diagnose the missing instruction and capture it."
      },
      {
       "move": "Add 'be more specific and detailed' to the prompt",
       "why": "That does not supply the context that was missing. Claude cannot be specific about facts it was never given."
      },
      {
       "move": "Keep refining in a two-hour conversation whose brief was wrong from the start",
       "why": "Every reply is still shaped by the wrong brief. Restart with a corrected one and carry the decisions forward."
      }
     ]
    }
   ]
  },
  {
   "id": "d2",
   "code": "D2",
   "title": "Output evaluation and quality control",
   "w": 20,
   "eps": "EP 02, EP 03",
   "t": 1,
   "summary": "Still the largest domain. Judging an output against its requirements, sources and professional standards; finding fabricated citations, invented specifics, contradictions and slant, and verifying before use; matching review depth to risk and escalating what needs a person; and adapting and packaging the result for its reader.",
   "links": [
    [
     "▶",
     "Watch EP 02, part A (7 min)",
     "https://youtu.be/pIaL_jCyt4g"
    ],
    [
     "▶",
     "Watch EP 03, part B (6 min)",
     "https://youtu.be/BNgWy2hHvz8"
    ],
    [
     "📘",
     "Full study guide",
     "read.html?doc=ccao-f/domains/02-output-evaluation.md"
    ],
    [
     "❓",
     "Worked question Q2",
     "read.html?doc=ccao-f/practice/episode-questions.md#q2--domain-2a-the-statistic-and-the-hour"
    ],
    [
     "❓",
     "Worked question Q3",
     "read.html?doc=ccao-f/practice/episode-questions.md#q3--domain-2b-who-signs-the-shortlist"
    ]
   ],
   "highlights": [
    "How confident Claude sounds tells you nothing about whether it is right.",
    "Check against three references: what you asked for, the source material, and your field's standards. Check completeness separately.",
    "Verification means you open an authoritative source. Asking Claude to check or rate itself is always the trap.",
    "Stakes, reversibility, audience and regulation decide when a person must review, and you set that line in advance."
   ],
   "remember": [
    "Confidence is not accuracy; completeness is a separate check.",
    "Allow 'I don't know', fence the sources, cite every claim, open the source.",
    "Set the review line in advance; escalate when rounds go flat.",
    "Name the reader; pick the container by reliability."
   ],
   "subs": [
    {
     "title": "Output evaluation and fitness for purpose",
     "w": null,
     "scope": "Judge a Claude output against its requirements, source material or professional standards for accuracy, completeness, relevance and fitness for purpose, and classify it as ready to use, requiring revision, or requiring human correction.",
     "short": "Check every output against three things: what you asked for, the source material, and your field's standards. Then give it one of three verdicts: ready to use, requiring revision, or requiring human correction.",
     "terms": [
      [
       "accuracy",
       "whether what is on the page is correct"
      ],
      [
       "completeness",
       "whether anything that matters is missing; gaps are harder to spot than errors because there is nothing to look at"
      ],
      [
       "Discernment",
       "AI Fluency Framework name for critically evaluating output against requirements, sources and standards"
      ],
      [
       "Diligence",
       "AI Fluency Framework name for deciding when verification is needed and taking ownership of the result"
      ],
      [
       "stakes calibration",
       "matching how deeply you review to what an error would cost in that field"
      ],
      [
       "triage",
       "sorting each output into ready to use, needs revision, or needs human override"
      ],
      [
       "needs human override",
       "the verdict for output that must not go out on Claude's draft; a person takes over"
      ],
      [
       "training cut-off",
       "the date Claude's built-in knowledge stops; later facts need a connected source, web search or Research"
      ],
      [
       "relevance",
       "whether the output answers the question that was asked, for the reader it is meant for"
      ],
      [
       "requiring human correction",
       "the guide's name for the third verdict: the output is wrong in a way that another prompt will not reliably fix, so a person with the knowledge corrects it"
      ]
     ],
     "lesson": [
      "Your name on a deliverable makes every claim in it yours, whether you typed it or Claude did. Accountability is why this domain carries the most weight. The time Claude saves is small and visible; the cost of an unchecked error is large and arrives later, usually in front of someone whose trust you needed. The course calls the evaluating skill Discernment and the deciding-and-owning skill Diligence.",
      "Evaluating is not deciding the output looks fine. It is a repeatable check against three references, done the same way each time. Requirements: go back to your own request and tick off each part, including the awkward ones. Source material: follow individual claims back to the documents you gave Claude rather than assuming it read them closely. Professional standards: would a peer in your field accept it? Figures missing their units, advice with no reasons and references you cannot find all fail, however smooth the prose. Write the criteria before you read, or the fluency will have charmed you.",
      "Accuracy and completeness fail independently. Accuracy is about whether what is on the page is right; completeness is about what is not on the page at all. An output can be entirely accurate and still leave out the one factor that changes the decision, and missing things are harder to spot because a gap gives you nothing to look at. A common pattern: asked to compare a batch of documents, Claude produces a thorough-looking list of differences that is silent on the single most important file. Completeness failures gather where attention is lowest.",
      "Depth of review follows the stakes, and stakes depend on the field. Legal analysis, financial figures and compliance reporting are zero-tolerance: every claim is checked. An internal brainstorm needs a light read. The mistake is giving both the same casual glance, or wasting the saved time by over-checking a low-stakes draft. After review, sort the output into one of three states and note why: ready to use, needs revision (name the gap and iterate), or needs human override (a person takes over, because the stakes, errors or uncertainty mean it cannot go out on Claude's draft alone).",
      "Five properties of generative AI hold whichever feature you use, and each is a reason review is built into the process rather than added when something looks wrong. Responses vary: the same question twice gives two different answers, and neither is the one correct response. Confident tone is not a signal of accuracy. Context is a budget that runs down in a long session. Knowledge stops at a training cut-off unless you connect a current source. And a configured procedure, such as a Skill, reduces variation without removing it.",
      "The guide effective 7 December 2026 names four tests (accuracy, completeness, relevance, fitness for purpose) and three verdicts. Ready to use means it passed the checks the stakes call for. Requiring revision means the gap is one a better prompt or an edit closes: tone, structure, a missing section. Requiring human correction means the substance is wrong or cannot be confirmed, and a person who knows the subject must fix or replace it. The verdict you record should say which test failed, so the next person does not repeat the review."
     ],
     "tables": [
      {
       "cap": "Three verdicts after review",
       "h": [
        "Verdict",
        "When it applies",
        "Example"
       ],
       "r": [
        [
         "Ready to use",
         "Meets the requirements, matches the sources, clears your field's standards, stakes fit the review done",
         "Five agenda ideas for an internal away-day"
        ],
        [
         "Needs revision",
         "Close, with a specific, nameable gap",
         "A comparison of three quotes that left out a delivery surcharge stated in one of the PDFs"
        ],
        [
         "Needs human override",
         "Stakes, errors or uncertainty mean it cannot ship on Claude's draft",
         "A gap analysis against an employment rule Claude recalled from training rather than a copy you supplied"
        ]
       ]
      }
     ],
     "know": [
      "You are accountable for everything you ship, whoever drafted it.",
      "Three references: requirements, source material, professional standards. Same check every time.",
      "Completeness is a separate check from accuracy: look for what is missing, especially in the hardest material.",
      "Decide the stakes before you decide how deep to review.",
      "Three verdicts: ready to use, needs revision, needs human override. Write down why.",
      "Responses vary run to run, even with a configured Skill. Review is part of the process, not a sign something broke.",
      "Claude's knowledge stops at a training date; current facts need a connected source, web search or Research.",
      "Five properties hold for every feature: responses vary, tone is not accuracy, context is a budget, knowledge has a cut-off, Skills still vary.",
      "Four tests: accurate, complete, relevant, fit for the purpose and the reader.",
      "Three verdicts: ready to use, requiring revision, requiring human correction (these notes also call the third one human override).",
      "An accurate, complete answer to the wrong question still fails on relevance."
     ],
     "build": [
      "Worked question Q2: the statistic and the hour",
      "read.html?doc=ccao-f/practice/episode-questions.md#q2--domain-2a-the-statistic-and-the-hour"
     ],
     "traps": [
      {
       "move": "Every figure checked out, so the report is complete",
       "why": "Accuracy and completeness fail separately. Check the report against the requirements for what is missing."
      },
      {
       "move": "Have Claude list its own omissions and treat that as the completeness check",
       "why": "The same model marking its own homework. Check completeness yourself against the requirements and the sources."
      },
      {
       "move": "It reads well and sounds authoritative, so it is ready",
       "why": "Fluency is not accuracy. Check against criteria written before you read."
      },
      {
       "move": "Verify every line of every output to the same depth",
       "why": "That spends the time Claude saved on low-stakes drafts. Set the review depth by the stakes."
      },
      {
       "move": "Regenerate the report on a bigger model as the accuracy check",
       "why": "A different model gives another unchecked draft. Evaluation means checking against requirements and sources."
      },
      {
       "move": "Send it back to Claude for another revision when the underlying facts are wrong",
       "why": "Revision fixes form. Wrong substance needs human correction against a source."
      }
     ]
    },
    {
     "title": "Hallucination detection and verification",
     "w": null,
     "scope": "Analyse outputs for unsupported content (fabricated citations, confident invented specifics, inconsistencies and bias) and verify by source checking, citation review and independent confirmation before the output is used.",
     "short": "Fabricated content looks exactly like the real thing: precise figures, named sources, direct quotations. Verification means you check the claim against the source or an independent authority. Asking Claude to confirm its own answer is not verification.",
     "terms": [
      [
       "hallucination",
       "content that sounds right but is invented, or not supported by the source or the facts"
      ],
      [
       "plausible but unsupported claim",
       "a reasonable-sounding statement with no basis in the source; the hardest kind to spot"
      ],
      [
       "fabricated specific",
       "an invented statistic, date, name, quote or citation; the precision is what makes it convincing"
      ],
      [
       "internal inconsistency",
       "two parts of the same output disagree, such as two figures for one thing"
      ],
      [
       "capability hallucination",
       "Claude says it did something (sent, saved, booked) that it had no tool to do"
      ],
      [
       "confirmation bias",
       "the answer leans towards what your prompt hinted you wanted"
      ],
      [
       "slant",
       "unfair framing: one side missing or dismissed in a line, or a group stereotyped"
      ],
      [
       "grounding",
       "tying an answer to specific source material rather than general knowledge"
      ],
      [
       "source restriction",
       "telling Claude to answer only from the materials supplied and to list what they do not cover"
      ],
      [
       "auditable citation",
       "a reference precise enough to check, such as section and clause number"
      ],
      [
       "quote-grounding",
       "asking Claude to pull out the exact supporting sentences before it analyses"
      ],
      [
       "best-of-N comparison",
       "running the same request several times and comparing; where the runs differ is where to look hardest"
      ],
      [
       "authoritative source",
       "the original: the regulation itself, the report, the system of record"
      ],
      [
       "code execution",
       "Claude writes and runs code on your data, so figures are calculated, not guessed"
      ],
      [
       "reconcile",
       "check that a total matches the line items it is built from"
      ],
      [
       "confident invented specific",
       "a precise figure, date, name or quotation stated without hedging and with nothing behind it"
      ],
      [
       "citation review",
       "opening each cited source and confirming it exists, says what the output claims, and is the right version"
      ],
      [
       "independent confirmation",
       "checking a claim against something other than the model that produced it: the source file, an authoritative publication, a person who knows"
      ]
     ],
     "lesson": [
      "Claude writes with the same fluency whether it is right or wrong, so you cannot use tone to find errors. What you can do is learn the shapes errors take. The most dangerous is the plausible but unsupported claim: it fits the topic and sounds reasonable, with no basis in the source or in fact.",
      "Close behind are fabricated specifics: invented statistics, dates, names, quotations and citations. Detail feels like evidence, and that is what makes made-up detail convincing. An uncited '58 per cent of regional logistics firms' is a guess wearing a number's clothes; real figures that precise come with a source.",
      "Four tells to scan for: a citation that leads nowhere (a plausible report title or link that does not exist); a precise number with no source; an answer that contradicts itself; and words like 'definitely' and 'clearly' with nothing behind them. Confident tone also masks uncertainty: a question about whether a contract clause is enforceable in a particular jurisdiction should hedge and often does not. Assurance is not evidence. When you find one error, do not relax after fixing it; one error means there are likely others. Finding it starts the audit.",
      "Inconsistencies hide in long outputs because nobody reads fifty pages with every number in mind. Section 2 puts the customer base at about 40,000; section 9 builds its forecast on 46,000. Each reads fine alone. Long outputs need a consistency pass across the whole document, not just a paragraph-by-paragraph read. A related failure is capability hallucination: Claude says 'I have emailed your team' or 'I have saved the file' when it had no tool to do so. Treat any claimed external action as unverified until you see it happened.",
      "Bias has two sources worth naming. Confirmation bias in framing: if your prompt hints at the answer you want, Claude may lean towards it, so be wary of output that agrees with you too readily on a question that should be open. Slant on sensitive topics: only one side of a live debate appears, the other side appears but is dismissed in a line, or a group of people is treated unfairly or as a stereotype. Ask two questions of anything people-facing: are both sides treated fairly, and would every group described recognise itself?",
      "The cheapest verification happens in the prompt, before there is any output to check. Three lines from Anthropic's guidance do most of the work. Give permission not to know: say that 'the provided materials do not cover this' is an acceptable answer; a model that thinks it must always answer will sometimes plug the gap with an invention. Restrict to the sources: for document work, tell Claude to answer only from the materials supplied and to list anything they do not cover; that turns open-ended generation into bounded retrieval. Require citations you can audit: ask for the section and clause behind each claim, and tell Claude to withdraw any claim it cannot cite.",
      "Two more techniques help with long or important material. Quote first, then analyse: ask Claude to extract the exact sentences that bear on the question before it draws conclusions, so both the reasoning and any errors become visible. Best-of-N comparison: re-run the same request several times and compare. Where runs agree, confidence rises a little; where they differ is where a person should look hardest.",
      "None of that replaces the last step. For claims that matter, check against an authoritative external source: the regulation itself, the original report, the system of record. A citation is not verification; a real-looking reference can be wrong or not say what the answer claims, so you open it and read it. A second Claude response, or Claude rating its own confidence, is not an independent check. In some tools, in-product aids help: Claude for Excel, for example, can give cell-level citations that tie a figure back to the cells it came from (confirm availability on your plan).",
      "Numbers are a special case. A figure written in prose is the model's best guess at a calculation. When a number will be reported or will feed a decision, have Claude compute it with code execution and check that totals reconcile with their line items. A subtotal that does not match its rows is a stop sign, whatever the formatting looks like.",
      "Three techniques are named in the guide. Source checking: when you supplied the documents, look the claim up in them. Citation review: when the output names a source, open it, because a citation that exists is not a citation that says this. Independent confirmation: when neither is possible, confirm with an authority outside the conversation. What cannot be confirmed is removed or clearly flagged as unverified before the output is used; it is not left in because it sounds right."
     ],
     "tables": [
      {
       "cap": "Failure signatures",
       "h": [
        "Pattern",
        "How it shows up",
        "What to do"
       ],
       "r": [
        [
         "Unsupported claim",
         "Reasonable-sounding statement with no basis in the source",
         "Trace it to the source or remove it"
        ],
        [
         "Fabricated specific",
         "Precise statistic, date, name, quote or citation with nothing checkable behind it",
         "Find the real source; if you cannot, cut it"
        ],
        [
         "Confident uncertainty",
         "A jurisdiction- or date-sensitive answer stated flatly",
         "Treat as unverified; check an authoritative source or an expert"
        ],
        [
         "Internal contradiction",
         "Two figures for the same thing in a long document",
         "Consistency pass across the whole output"
        ],
        [
         "Capability hallucination",
         "Claims to have sent, saved or booked something",
         "Confirm the action happened outside the chat"
        ],
        [
         "Framing or slant",
         "Agrees too readily; one side missing or dismissed; a group stereotyped",
         "Re-ask neutrally; check fairness to each side and group"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Verification lines to paste into a document prompt (our wording)",
      "text": "Answer using only the attached supplier contract. Do not use general knowledge.\nIf the contract does not address something I ask, list it under 'Not covered by this contract'.\nIt is fine to say you do not know.\n\nBefore you analyse, copy the exact clauses that bear on my question.\nThen base your answer only on those clauses, and cite the clause number after every claim.\nIf you cannot cite a clause for a statement, remove the statement."
     },
     "know": [
      "Four tells: a citation that leads nowhere, an unsourced precise number, self-contradiction, certainty with nothing behind it.",
      "Precision is not evidence; it is often the tell.",
      "One error found means look for more.",
      "Long outputs need a whole-document consistency pass.",
      "Claimed actions (sent, saved, booked) are unverified until you see them happen.",
      "A leading prompt invites a leaning answer. Ask open questions openly.",
      "Three slant tells: one side only, the other side dismissed in a line, a group treated unfairly or as a stereotype.",
      "Permit 'I don't know': the single most effective line against invented facts.",
      "Restrict to the supplied sources and ask for a 'not covered' list.",
      "Require auditable citations (section, clause, page) and tell Claude to drop what it cannot cite.",
      "Quote first, then analyse, for long documents.",
      "Comparing several runs (best-of-N) shows where the answer is soft; agreement is not proof.",
      "Verification means opening an authoritative source and reading it. Self-checks and self-rated confidence are not verification.",
      "Numbers that matter are computed with code execution, and totals are reconciled before use.",
      "Precise numbers with named sources and attributed quotations are where invented detail most often appears.",
      "Uploading the source files does not prove the figures came from them. Look each one up.",
      "Unconfirmed claims are removed or flagged before use. Deleting every specific is the panic answer."
     ],
     "build": [
      "Worked question Q2: the statistic and the hour",
      "read.html?doc=ccao-f/practice/episode-questions.md#q2--domain-2a-the-statistic-and-the-hour"
     ],
     "traps": [
      {
       "move": "The statistic is precise and confidently stated, so it is probably reliable",
       "why": "Precision without a source is a classic fabrication tell. Find the source or remove the figure."
      },
      {
       "move": "Fix the one wrong figure and send the report",
       "why": "One found error suggests others. Finish checking the rest before it goes out."
      },
      {
       "move": "Claude said it emailed the summary to the team, so tick that off",
       "why": "Claude cannot act without a tool for it. Confirm the email exists before relying on it."
      },
      {
       "move": "The output mentions both sides, so it is balanced",
       "why": "A view dismissed in a single line is not fair treatment. Check how each side is handled."
      },
      {
       "move": "Read each page carefully on its own and approve the document",
       "why": "Contradictions sit between pages. Run a consistency pass across the whole document."
      },
      {
       "move": "It agrees with my view, which confirms I was right",
       "why": "A prompt that signals the answer you want invites agreement. Re-ask neutrally and test the opposite case."
      },
      {
       "move": "The cited report cannot be found, so it is probably paywalled; cite it as given",
       "why": "A source that leads nowhere is a fabrication tell. Find the real source, or remove every claim that rests on it."
      },
      {
       "move": "Ask Claude to double-check its own answer before sending it",
       "why": "The same model marking its own homework. Open the authoritative source yourself."
      },
      {
       "move": "Have Claude score its own reliability out of ten and act on a high score",
       "why": "Self-reported confidence is not an accuracy signal. Check the claim against the source."
      },
      {
       "move": "It cites a subsection, so the claim is verified",
       "why": "A citation can be invented or misread. Open the cited text and confirm it says what the answer claims."
      },
      {
       "move": "Generate several answers and treat the majority view as verified",
       "why": "Agreement between guesses is still a guess. Restrict to sources, require citations and check the important claims."
      },
      {
       "move": "Tidy the wording and layout so the briefing looks authoritative",
       "why": "Polish does nothing for correctness. Verify the claims first."
      },
      {
       "move": "The other figures look plausible, so let one total that does not add up pass",
       "why": "A total that does not reconcile is an error. Recompute with code execution and resolve it before use."
      },
      {
       "move": "Add a line telling Claude to be accurate and double-check everything",
       "why": "A wish is not a technique, and a self-check is the model marking itself. Permit not knowing, restrict to sources and require citations."
      },
      {
       "move": "The source PDFs were uploaded, so the figures in the draft must come from them",
       "why": "Claude can still supply a figure that is in neither file. Check each one against the page it should be on."
      },
      {
       "move": "Strip every number and quotation so nothing can be wrong",
       "why": "That throws away the supported claims with the unsupported ones. Verify, keep what holds, remove or flag the rest."
      }
     ]
    },
    {
     "title": "Review depth and escalation",
     "w": null,
     "scope": "Weigh the risk and accountability of an AI-assisted work product and its intended use (consequence of error, internal draft versus external delivery) and decide what must be independently verified, corrected or escalated for human review.",
     "short": "How deeply you review depends on what happens if the output is wrong and where it is going. An internal working draft and a document for a client, a regulator or the public are held to different standards. Decide the line before you start.",
     "terms": [
      [
       "human review",
       "an accountable person checks the output before it is used"
      ],
      [
       "stakes",
       "what an error would cost: money, safety, reputation or someone's opportunity"
      ],
      [
       "reversibility",
       "whether an action can be undone; sent, filed and published things usually cannot"
      ],
      [
       "regulatory exposure",
       "whether a law, rule or contract governs the content"
      ],
      [
       "qualified reviewer",
       "someone competent and accountable in that field, not a colleague with a spare minute"
      ],
      [
       "escalation",
       "handing the work to a person with the expertise or authority, instead of prompting again"
      ],
      [
       "sign-off",
       "a recorded approval you can point to later"
      ],
      [
       "review depth",
       "how much checking an output gets, set by the consequence of an error and by who will rely on it"
      ],
      [
       "external delivery",
       "anything leaving your team: to a client, a customer, a regulator, the public or a decision-maker"
      ]
     ],
     "lesson": [
      "Some work should never leave on a Claude draft alone, no matter how polished. Diligence is deciding where those lines sit before you need them, so escalation follows a rule you set calmly rather than a judgement made after something has slipped. Four questions set the threshold. Stakes: what does it cost if this is wrong? Reversibility: can it be undone? Once a report is filed or a deliverable sent, it cannot be pulled back, so it needs more checking than a draft. Audience: external, executive and regulatory readers raise the bar above internal working drafts. Regulatory exposure: does a law, rule or contract govern this content?",
      "Agree a short list of things that always get human review, and do not reopen it under deadline: finished work for clients; figures that matter to an audit or the accounts; anything touching regulated, confidential or very sensitive data; public statements and legal correspondence where an error would last. When output touches a person's rights, health, money or livelihood (legal advice, medical answers, lending, hiring), Claude's draft is an input, never the decision. A qualified person, accountable in that field, reviews before anyone acts. A colleague skimming it is not qualified review.",
      "Iterating and escalating are different moves. Iteration is worth it while each round gets better. Once rounds stop helping, especially on a high-stakes external deliverable, the next move is not another prompt; it is a person with the expertise or a fresh read. More prompting cannot manufacture judgement the situation needs. What tells you to stop is progress levelling off, not an error you can see.",
      "Three quick cases. Discussion questions for a team retrospective: low stakes, reversible, internal, unregulated; use them. A price schedule going to a major customer: money, an external reader and a commitment that is hard to withdraw; a person checks it and the figures are computed with code execution. A funding bid on its sixth round where the last three rounds barely moved: stop prompting and hand it to a colleague for a fresh read. Keep the sign-off where you can point to it; if nobody signed, it did not ship, it escaped.",
      "The accountability does not move. Whoever sends the work product owns it, whoever or whatever drafted it. So the question is never whether Claude is usually right; it is what this output will be used for and what an error would cost. A tight deadline changes how you spend the review time, not the standard an external deliverable is held to."
     ],
     "tables": [
      {
       "cap": "Four thresholds",
       "h": [
        "Threshold",
        "Ask",
        "Raises the bar when"
       ],
       "r": [
        [
         "Stakes",
         "What does an error cost?",
         "Money, safety, reputation or a person's opportunity is affected"
        ],
        [
         "Reversibility",
         "Can it be undone?",
         "It is sent, filed, published or acted on"
        ],
        [
         "Audience",
         "Who sees it?",
         "Clients, executives, regulators or the public"
        ],
        [
         "Regulatory exposure",
         "Does a rule, contract or law govern it?",
         "Regulated content, contractual commitments, legal statements"
        ]
       ]
      },
      {
       "cap": "Internal draft or external delivery",
       "h": [
        "",
        "Internal working draft",
        "External or decision-grade deliverable"
       ],
       "r": [
        [
         "Who relies on it",
         "You and close colleagues who know it is a draft",
         "People who will act on it without seeing how it was made"
        ],
        [
         "What to verify",
         "The parts later work builds on",
         "Every figure, quotation, citation and commitment"
        ],
        [
         "Who signs",
         "The author",
         "A named, qualified reviewer, before it leaves"
        ],
        [
         "If something cannot be confirmed",
         "Mark it and carry on",
         "Remove it, or escalate before delivery"
        ]
       ]
      }
     ],
     "know": [
      "Four thresholds: stakes, reversibility, audience, regulatory exposure. Set the line before the moment.",
      "Fixed list: final client deliverables, material figures, sensitive or regulated data, public or legal communications.",
      "Rights, health, money or livelihood: a qualified, accountable person reviews before anyone acts.",
      "Accountability does not transfer to the tool. Work shipped with Claude is your work.",
      "When iteration stops improving a high-stakes output, escalate to a person instead of prompting again.",
      "A clean appearance is irrelevant to whether review is needed.",
      "Consequence of error and intended use set the review depth; deadline pressure does not lower it.",
      "Internal drafts and external deliverables are held to different standards. Know which one you are holding.",
      "Decide in advance what gets independent verification, what gets corrected by a person, and what is escalated."
     ],
     "build": [
      "Worked question Q3: who signs the shortlist",
      "read.html?doc=ccao-f/practice/episode-questions.md#q3--domain-2b-who-signs-the-shortlist"
     ],
     "traps": [
      {
       "move": "The draft reads with total assurance, so it can go to the client unchecked",
       "why": "Confidence is not a review. If the thresholds are tripped, a person checks it first."
      },
      {
       "move": "A colleague skims the AI shortlist, then it goes to the hiring manager",
       "why": "A skim is not qualified review. The accountable person in that field reviews and owns the decision."
      },
      {
       "move": "Iterate the proposal a sixth time to get it over the line",
       "why": "Rounds have stopped improving it. Escalate to a colleague or expert for a fresh read."
      },
      {
       "move": "Send the report on time and correct the figures in a follow-up note",
       "why": "Irreversible and regulated: resolve it before it leaves. Review comes before use, not after."
      },
      {
       "move": "It is only an internal agenda, but send it for formal review to be safe",
       "why": "Low stakes, reversible and internal: over-reviewing wastes the time saved. Review depth follows the thresholds."
      },
      {
       "move": "Add a disclaimer that AI drafted it instead of having it reviewed",
       "why": "A label does not replace accountable review. High-stakes output needs a qualified person's sign-off."
      },
      {
       "move": "Act on the AI ranking for the rejections only, since those are quicker",
       "why": "Rejections are decisions about someone's livelihood. A qualified person reviews every recommendation before it touches a candidate."
      },
      {
       "move": "Have Claude recheck its own ranking for bias, then use it",
       "why": "The same model marking its own homework. An accountable person reviews the ranking, including who was left out."
      },
      {
       "move": "Apply the internal-draft standard to the client version because the meeting is tomorrow",
       "why": "The reader will act on it and you are accountable. Verify the specifics or take them out."
      }
     ]
    },
    {
     "title": "Output adaptation and format selection",
     "w": null,
     "scope": "Edit and adapt a raw Claude output for its audience or delivery channel, and choose the output format: an inline response, an artifact, structured data, a code-executed result for computation that must be exact, or a Skill-produced document.",
     "short": "A raw output is a draft for a reader you have not named yet. Name the reader and the channel, adapt the content for them, then choose the container: inline text, an artifact, structured data, a code-executed result, or a document file produced by a Skill.",
     "terms": [
      [
       "audience calibration",
       "changing the selection, depth and tone for who will read it, while the facts stay the same"
      ],
      [
       "clarity pass",
       "cutting hedges and padding so the point is said exactly"
      ],
      [
       "register",
       "how formal the language is"
      ],
      [
       "executive version",
       "a cut that leads with the decision and its impact in a line or two"
      ],
      [
       "comparing outputs",
       "generating more than one draft, across runs or models, and editing the strongest base"
      ],
      [
       "inline response",
       "an answer in the chat thread, for things you act on there and then"
      ],
      [
       "artifact",
       "a separate, editable panel beside the chat holding a document, table, report, code or small tool"
      ],
      [
       "structured data",
       "a table or fixed schema that a reader or another tool can use directly"
      ],
      [
       "schema",
       "a fixed shape with named fields; it guarantees the shape, not the values"
      ],
      [
       "code execution",
       "Claude writes and runs code over your file and returns a computed, traceable result"
      ],
      [
       "sandbox",
       "the isolated environment where code execution runs and uploaded files are processed"
      ],
      [
       "curating inputs",
       "de-duplicating, labelling and pruning what you give Claude so the output comes back organised"
      ],
      [
       "code-executed result",
       "an answer Claude gets by writing and running code on your data, used when a total, a percentage or a chart must be exact"
      ],
      [
       "Skill-produced document",
       "a finished file (Word, Excel, PowerPoint or PDF) created through a Skill, rather than text you paste into a template"
      ],
      [
       "delivery channel",
       "where the output will be read: an email, a slide, a spreadsheet, a ticket, a system that parses it"
      ]
     ],
     "lesson": [
      "Claude drafts; you deliver. An accurate draft is still not finished. The editing pass is where your knowledge of the reader and your professional standards are applied. Three passes do most of it. Clarity: strip the hedges, firm up slack sentences and delete whatever adds nothing; Claude errs towards saying more, and editing is where you say it exactly. Tone: set the register for the relationship, because a colleague, a customer and an inspector hear the same words differently. Format: lay it out for the way it will be read, quick to scan for a director, full for the people doing the work, tidy for anyone outside.",
      "One analysis often has to become several deliverables. An executive version leads with the decision and the impact in a line or two. A working-team version keeps the method and the detail and adds the next action and owner. An external version decides what may be shared and how to put it. The facts do not change; the selection, depth and tone do. Name the reader in one phrase before you edit anything, then ask for that shape.",
      "The style of your prompt leaks into the answer: a prompt full of bullets tends to come back as bullets. Write the prompt the way you want the output to read. When quality matters, do not commit to the first response: ask for two or three drafts (rerun it, or try another model) and edit the best of them. Picking between candidates costs less than repairing a poor one, and a second draft often frames the point in a way you had not considered.",
      "Example: a raw paragraph says customer complaints seem to have risen by around 12 per cent this quarter, which may partly reflect the change of courier and possibly the new returns form, and that it might be worth reviewing both. The executive cut: 'Complaints up 12% this quarter, mainly the new courier and the returns form. Recommend a joint review with the courier this month.' The team cut keeps both causes, the evidence for each and an owner for the courier review. Neither is the raw draft, which suited nobody.",
      "The output format is a reliability decision as well as a presentation choice. Inline replies are for answers you will act on within the conversation. Artifacts are for deliverables: documents, tables, reports and code that appear as a separate, editable block beside the chat, ready to refine and reuse. Structured formats (tables, fixed schemas) are for data that a reader or another tool will consume directly. And when numbers must be right, have Claude compute them with code execution rather than write them.",
      "Code execution is the verified-output path. A total written in prose is a plausible guess at adding up a column; code execution runs the calculation over the actual file and returns a computed figure you can trace to the rows that produced it, plus charts and processed files. Be precise about what that guarantees: Claude writes the code, so the logic can still contain a bug. The guarantee is that the calculation can be read, checked and re-run, not that it is automatically correct. For a low-stakes gut check a prose figure may be fine; for anything that gets reported, use code execution.",
      "A fixed shape guarantees the shape and nothing else. Structured output can promise every field is present; it cannot promise the values are right. Format compliance is not verification: machines check the container, you still check the contents.",
      "Organised inputs give organised outputs, and curating inputs means removing as well as adding. De-duplicate, so Claude is not reconciling three near-identical drafts of the same memo. Label each input's role ('this is the approved policy; these are the draft responses'). Prune anything not relevant to the question, because noise in becomes noise out. Then state the structure you want back. Six overlapping files with contradictory drafts give a muddled summary; one approved version, clearly labelled, gives a clean one.",
      "Two of the five formats are named for the first time in the guide effective 7 December 2026. Use a code-executed result when the computation must be exact: Claude writes and runs code over the actual file, so the figure is calculated, not estimated in prose. Use a Skill-produced document when the deliverable is a file with a house layout, such as a board deck or a formatted workbook. Skills make the format repeatable; they do not remove the review."
     ],
     "tables": [
      {
       "cap": "Same facts, three readers",
       "h": [
        "Reader",
        "Lead with",
        "Keep",
        "Drop"
       ],
       "r": [
        [
         "Executive",
         "Decision and impact",
         "One number, one recommendation",
         "Method and hedging"
        ],
        [
         "Working team",
         "What happened and what to do",
         "Method, drivers, owner and timeline",
         "Executive framing"
        ],
        [
         "External",
         "What they need to know",
         "Agreed facts, careful framing",
         "Internal detail and anything not cleared to share"
        ]
       ]
      },
      {
       "cap": "Pick the container by use and reliability",
       "h": [
        "Output",
        "Use it for",
        "Watch out for"
       ],
       "r": [
        [
         "Inline reply",
         "Answers you act on in the chat",
         "Not a standalone deliverable"
        ],
        [
         "Artifact",
         "Documents, tables, reports, small tools you will edit and reuse",
         "Still needs review before it is sent"
        ],
        [
         "Structured data",
         "Tables or schemas another reader or tool consumes",
         "Shape is guaranteed; values are not"
        ],
        [
         "Code-executed result",
         "Figures that will be reported or drive a decision; charts from real data",
         "Code can have a bug: read and re-run what matters"
        ]
       ]
      },
      {
       "cap": "Pick the container",
       "h": [
        "The reader needs…",
        "Use"
       ],
       "r": [
        [
         "A quick answer in the conversation",
         "An inline response"
        ],
        [
         "Something to edit, reuse and come back to",
         "An artifact"
        ],
        [
         "Rows a system or spreadsheet will take in",
         "Structured data in a stated layout"
        ],
        [
         "A total, a rate or a chart that must be exact",
         "A code-executed result"
        ],
        [
         "A finished file in a standard office format",
         "A document produced by a Skill"
        ]
       ]
      }
     ],
     "know": [
      "Three editing passes: clarity, tone, format.",
      "Name the reader in one phrase, then ask for that shape.",
      "One analysis, several deliverables: facts fixed, selection and depth vary.",
      "Your prompt's style leaks into the output.",
      "When quality matters, compare several drafts and edit the strongest.",
      "An accurate draft is not a finished deliverable.",
      "Inline for replies, artifacts for deliverables, structured formats for data, code execution for numbers that must be right.",
      "A figure written as prose is an estimate dressed as a result; a figure from code execution can be traced.",
      "Code execution makes a calculation checkable, not automatically correct.",
      "Schema compliance is not verification: the contents are still yours to check.",
      "Curate inputs: de-duplicate, label each input's role, prune the irrelevant, and state the output structure.",
      "Choose the format by what the result is for, not by habit.",
      "Exact computation: code-executed analysis on the real data, never arithmetic in prose.",
      "A deliverable that is a file in a house format: a Skill, so the layout is the same each time.",
      "The format follows the channel and the reader, not the habit of the author."
     ],
     "build": [
      "Worked question Q3: who signs the shortlist",
      "read.html?doc=ccao-f/practice/episode-questions.md#q3--domain-2b-who-signs-the-shortlist"
     ],
     "traps": [
      {
       "move": "One version for everyone keeps the message consistent",
       "why": "It serves neither. Lead with the decision for executives; keep the method for the team."
      },
      {
       "move": "The board can read Claude's draft as it stands",
       "why": "A raw draft is not a deliverable. Edit for clarity, tone and format first."
      },
      {
       "move": "Let Claude choose which readers to prioritise",
       "why": "Both readers need serving, and that is your call. Produce a version for each."
      },
      {
       "move": "Accept the first draft because regenerating wastes time",
       "why": "When quality matters, comparing two or three drafts is cheaper than rescuing a weak one."
      },
      {
       "move": "Edit only for grammar and leave the structure as Claude wrote it",
       "why": "Structure is part of fitting the reader. Reshape the format for how it will be read."
      },
      {
       "move": "The output matches the schema, so the data is correct",
       "why": "A schema checks shape, not truth. Check the values too."
      },
      {
       "move": "Have Claude work out the figure in its reply and eyeball the result",
       "why": "A prose figure cannot be traced. Use code execution so the calculation can be checked and re-run."
      },
      {
       "move": "Request the figure as a neatly formatted table to make it reliable",
       "why": "Formatting does not make arithmetic right. Compute it with code execution."
      },
      {
       "move": "Include every draft version of the memo so nothing is missed",
       "why": "Duplicates and contradictions muddle the result. Keep the approved version, label inputs, prune the rest."
      },
      {
       "move": "Fix the muddled summary by moving to a bigger model with the same pile of files",
       "why": "The inputs are the problem. Curate them before reaching for a bigger model."
      },
      {
       "move": "Code execution produced the number, so it needs no review",
       "why": "Claude wrote the code, and code can be wrong. Read and re-run the logic behind figures that matter."
      },
      {
       "move": "Tell Claude in the prompt to be precise with the arithmetic",
       "why": "Asking for precision is hoping, not computing. Run the calculation with code execution."
      },
      {
       "move": "Ask for the quarterly totals in a paragraph and paste them into the board pack",
       "why": "Prose arithmetic can be wrong and looks the same as right. Run it through code-executed analysis on the file."
      },
      {
       "move": "Paste a long table into the chat when the reader needs a workbook they can filter",
       "why": "The container does not fit the use. Produce the spreadsheet file."
      }
     ]
    }
   ]
  },
  {
   "id": "d3",
   "code": "D3",
   "title": "Capability, model and context selection",
   "w": 15,
   "eps": "EP 04",
   "t": 2,
   "summary": "The decisions made before the first prompt: which capability or combination (chat, Projects, Artifacts, research, code-executed analysis, Skills, connectors, memory), which model tier and effort level, and how to manage context and memory across long or multi-session work.",
   "links": [
    [
     "▶",
     "Watch EP 04 (6 min)",
     "https://youtu.be/6xZXW6I6gl0"
    ],
    [
     "📘",
     "Full study guide",
     "read.html?doc=ccao-f/domains/03-product-and-model-selection.md"
    ],
    [
     "❓",
     "Worked question Q4",
     "read.html?doc=ccao-f/practice/episode-questions.md#q4--domain-3-the-shallow-analysis"
    ]
   ],
   "highlights": [
    "Say the job in one verb, then pick the feature. The wrong door makes a good prompt look bad.",
    "Projects carry context, Skills carry procedure, code execution carries correctness, Memory carries continuity.",
    "Haiku for structured volume, Sonnet for most work, Opus for complex, high-stakes judgement. Capability up, speed down, cost up.",
    "Context is a budget. When a long session drifts: restart, summarise, or persist.",
    "Tier and effort are two separate dials. The faster, lower-cost setting is the right answer whenever it clears the bar for the task."
   ],
   "remember": [
    "Verb first, then the door.",
    "Context, procedure, correctness, continuity.",
    "Missing information, more thinking, then one tier up.",
    "Restart, summarise, persist.",
    "Two dials: tier and effort."
   ],
   "subs": [
    {
     "title": "Capability selection",
     "w": null,
     "scope": "Analyse a work task against the available Claude capabilities (chat, Projects, Artifacts, research, code-executed analysis, Skills, connectors and memory) and select the combination that best accomplishes it.",
     "short": "Say the job in one verb, then pick the capability: chat for a one-off, a Project for recurring work, an artifact for a deliverable, research for deep or current information, code-executed analysis for exact numbers, a Skill for a procedure, a connector for live workplace sources, memory for continuity. Many jobs need two or three together.",
     "terms": [
      [
       "Chat",
       "a single, unstructured conversation; right for one-off work"
      ],
      [
       "Project",
       "a persistent workspace with standing instructions, a knowledge base and its own list of conversations"
      ],
      [
       "knowledge base",
       "documents uploaded to a Project once so every conversation in it can draw on them"
      ],
      [
       "artifact",
       "a separate, editable output panel for documents, tables, code or small tools"
      ],
      [
       "research mode",
       "Research: multi-step searching across many sources, combined into one cited answer"
      ],
      [
       "web search",
       "a per-chat toggle that lets Claude look up current information quickly"
      ],
      [
       "Skill",
       "a reusable procedure Claude follows the same way each time; built-in ones cover Excel, Word, PowerPoint and PDF"
      ],
      [
       "Memory",
       "work-relevant facts Claude carries from one session to the next"
      ],
      [
       "connector",
       "a link that lets Claude search and use a tool you already work in, such as Google Drive, Gmail or Google Calendar, within the access you grant"
      ],
      [
       "code-executed analysis",
       "Claude writing and running code on an uploaded file to compute, chart or transform real data"
      ],
      [
       "combination",
       "more than one capability used for one task, each for the part it fits"
      ]
     ],
     "lesson": [
      "Claude has one interface but several working entry points, and choosing before you start decides how efficient the session is and whether today's context carries forward. Chat is the default: an unstructured conversation for one-off questions, quick drafts and exploration. Chats are saved and can be continued, and Memory plus past-chat search can carry key context into new sessions, but Chat does not give you a Project's deliberate persistence. Once you catch yourself re-pasting last week's background paragraph, the work belongs somewhere more permanent.",
      "A Project is a persistent workspace with three things: standing instructions that apply to every conversation in it, a knowledge base of documents uploaded once, and its own list of conversations. Conversations in a Project share the instructions and knowledge but not each other's context. The test for building one: does the task recur, is the background the same each time, is the output format consistent? Two yeses and the set-up time is usually recovered within two or three sessions. Example: a team lead who re-types the client background into a new chat before every fortnightly update moves that background and the update template into a Project; the quarter of an hour spent setting the scene disappears, and the updates are no worse.",
      "Artifacts are the right output when the result is a deliverable rather than a reply: draft documents, data tables, formatted reports, code, even a small interactive tool, shown as a separate editable block. Research (the exam guide calls it research mode) runs multi-step searches across many sources and synthesises them; use it for deep investigation or current information beyond a quick lookup. Ordinary Chat can also search the web through a per-chat toggle; on Team and Enterprise plans an owner may have to enable web search for the organisation first. Plan availability for these features changes: confirm at docs.claude.com and support.claude.com.",
      "On top of the entry point sit capability layers, each solving a different problem. Projects carry context. Skills carry procedure: reusable instructions for doing a task type the same way every time; Anthropic provides built-in ones for spreadsheets, documents, slide decks and PDFs, and custom Skills can be added. Skills live at account level and Claude invokes them where relevant, inside or outside a Project. Code execution carries correctness: it runs calculations and processes files in a sandbox so results are computed, not guessed. Memory carries continuity: work-relevant facts that follow you between sessions.",
      "The layers are independent; a one-off question needs none, a recurring analytical workflow may use all four. Even a well-built Skill reduces variation without removing it, so review stays in the workflow.",
      "The guide effective 7 December 2026 lists eight capabilities and asks for the combination that fits. A monthly pipeline review is a good test: a Project holds the instructions and the reporting template, a connector reaches the live sales documents, code-executed analysis computes the totals, and a Skill produces the slide file. No single capability does all four parts well. As of 4 December 2026 the Google Workspace connectors cover Gmail, Google Calendar and Google Drive, and replies that use them link back to the emails, events or documents used; confirm what your plan and administrator allow."
     ],
     "tables": [
      {
       "cap": "Entry point from the job",
       "h": [
        "The job",
        "Entry point",
        "Why"
       ],
       "r": [
        [
         "A one-off question or draft you will not repeat",
         "Chat",
         "Starts and ends in the session; no set-up worth paying for"
        ],
        [
         "The same work on the same background every week",
         "Project",
         "Instructions and knowledge set once, reused every session"
        ],
        [
         "A document, table, report or small tool someone will open",
         "Artifact",
         "A separate, editable deliverable rather than a reply"
        ],
        [
         "Deep or current information across many sources",
         "Research (web search in Chat for a quick fact)",
         "Multi-step search and synthesis beyond training data"
        ]
       ]
      },
      {
       "cap": "Four capability layers",
       "h": [
        "Layer",
        "Solves",
        "Ask"
       ],
       "r": [
        [
         "Project",
         "Context",
         "Which background and standing rules apply to this workstream?"
        ],
        [
         "Skill",
         "Procedure",
         "Which steps are the same every time?"
        ],
        [
         "Code execution",
         "Correctness",
         "Which outputs must be computed, not just sound right?"
        ],
        [
         "Memory",
         "Continuity",
         "Which facts should carry over without re-entry?"
        ]
       ]
      },
      {
       "cap": "Putting it together (our own scenarios)",
       "h": [
        "Scenario",
        "Configuration"
       ],
       "r": [
        [
         "A one-off thank-you letter to a retiring volunteer",
         "Chat, with an artifact for the letter · Sonnet"
        ],
        [
         "Fortnightly project update in the same template for a year",
         "Project + Skill · Sonnet"
        ],
        [
         "Which regulators issued guidance on a topic in the last two months",
         "Research · Sonnet"
        ],
        [
         "Attendance rates by site from 1,200 training records, flagging sites under 70%",
         "Code execution · Haiku or Sonnet"
        ],
        [
         "A recommendation to the leadership team drawn from three consultants' reports that disagree",
         "Project knowledge base + artifact · Opus"
        ],
        [
         "Monthly stock reconciliation in a fixed template, flagging items more than 5% out",
         "Project + code execution + Skill · Sonnet"
        ]
       ]
      },
      {
       "cap": "Eight capabilities, one line each",
       "h": [
        "Capability",
        "Reach for it when"
       ],
       "r": [
        [
         "Chat",
         "The task is a one-off and needs no saved background"
        ],
        [
         "Project",
         "The same kind of work recurs on the same background"
        ],
        [
         "Artifact",
         "The output is a deliverable to edit and reuse"
        ],
        [
         "Research",
         "The answer needs many current sources, with citations"
        ],
        [
         "Code-executed analysis",
         "Numbers, charts or file transformations must be exact"
        ],
        [
         "Skill",
         "A procedure or document format must be followed the same way every time"
        ],
        [
         "Connector",
         "The source lives in a workplace tool and changes (documents, mail, calendar)"
        ],
        [
         "Memory",
         "Stable facts about you or the work should carry across sessions"
        ]
       ]
      }
     ],
     "know": [
      "Chat for one-off work; Project for recurring work with stable context; Artifact for deliverables; Research for deep or current multi-source work.",
      "Project test: recurs, same background, consistent format. Two yeses: build it.",
      "Conversations in one Project share instructions and knowledge, not each other's history.",
      "Projects carry context, Skills carry procedure, code execution carries correctness, Memory carries continuity.",
      "Skills sit at account level and apply wherever relevant; built-in ones cover Excel, Word, PowerPoint and PDF work.",
      "Configured Skills reduce variation; they do not remove the need to review.",
      "Feature names and plan availability change: confirm at docs.claude.com on the day.",
      "Research is the guide's research mode: deep, multi-source investigation. Web search in Chat covers a quick current fact.",
      "Eight capabilities: chat, Projects, Artifacts, research, code-executed analysis, Skills, connectors, memory.",
      "Connectors reach live workplace sources and cite the items they used; uploads are a fixed copy.",
      "The right answer is often a combination. Match each part of the job to the capability that fits it."
     ],
     "build": [
      "Worked question Q4: the shallow analysis",
      "read.html?doc=ccao-f/practice/episode-questions.md#q4--domain-3-the-shallow-analysis"
     ],
     "traps": [
      {
       "move": "Paste the same background into a new chat every week",
       "why": "Recurring work with the same context and format belongs in a Project, set up once."
      },
      {
       "move": "Ask Claude to add up the figures in its answer",
       "why": "A language answer can look right and be wrong. Use code execution for numbers that must be correct."
      },
      {
       "move": "Use plain chat from training knowledge for what competitors launched last month",
       "why": "That is after the training cut-off. Use Research, or web search for a quick fact."
      },
      {
       "move": "Build a Project for a question you will ask once",
       "why": "Set-up costs time that a one-off never repays. Use Chat."
      },
      {
       "move": "Rely on Memory to hold the weekly report's format and background",
       "why": "That is standing configuration. Put it in the Project's instructions and knowledge base, or a Skill."
      },
      {
       "move": "The Skill is configured, so the output no longer needs checking",
       "why": "Skills reduce variation; they do not remove it. Review stays in the workflow."
      },
      {
       "move": "Upload last month's export when the job needs today's version of a living document",
       "why": "An upload is a snapshot. A connector reads the current source."
      }
     ]
    },
    {
     "title": "Model and effort selection",
     "w": null,
     "scope": "Weigh Claude model tiers and effort levels against a task's quality, speed and cost needs: match the tier to complexity and stakes, recognise when the faster, lower-cost option is the right choice, and defend the selection against the alternatives.",
     "short": "There are two dials: the model tier and the effort level. Match both to the task's complexity and stakes. The faster, lower-cost setting is the right choice whenever it meets the need, and you should be able to say why the alternatives are worse.",
     "terms": [
      [
       "model tier",
       "a level in the Claude family, traded off between speed, cost and capability"
      ],
      [
       "Haiku",
       "the fastest, most efficient tier: classifying, extracting and formatting at volume"
      ],
      [
       "Sonnet",
       "the balanced tier and the usual starting point for drafting, synthesis and analysis"
      ],
      [
       "Opus",
       "the higher-capability tier for nuanced judgement, ambiguous inputs and high-stakes work"
      ],
      [
       "latency",
       "how long you wait for a response"
      ],
      [
       "model picker",
       "the control in claude.ai where you choose the model; what it lists varies by plan and over time"
      ],
      [
       "task profile",
       "what the job needs: volume and structure, everyday knowledge work, or complex judgement"
      ],
      [
       "metered plan",
       "a plan or API access where usage is counted, so a higher tier costs more per call"
      ],
      [
       "usage headroom",
       "how much of your plan's allowance is left; the practical stand-in for cost on a subscription"
      ],
      [
       "more room to think",
       "letting the same model reason for longer before it answers (extended thinking, where your plan offers it)"
      ],
      [
       "the staircase",
       "missing information first, more thinking second, one tier up last"
      ],
      [
       "routing",
       "sending easy items to a fast tier and hard ones to a more capable tier"
      ],
      [
       "effort level",
       "a setting beside the model choice that controls how thoroughly Claude works on each response; higher effort is more thorough, slower, and uses more of your usage allowance"
      ],
      [
       "defending the selection",
       "being able to say why this tier and effort fit the task and what each alternative would cost or risk"
      ]
     ],
     "lesson": [
      "The capability layer decides what Claude does; the model decides how well it does it, and at what cost in speed. The exam uses a three-tier frame. Haiku is the fastest and most efficient: it handles structured work well (classification, extraction, formatting, straightforward summaries) and high-volume routine jobs where speed matters and an imperfect output costs little. When a task runs across hundreds of items, Haiku's speed advantage compounds.",
      "Sonnet is the balanced tier and the right starting point for most knowledge work: drafting, synthesis, analysis, research help and document review, with strong quality across task types. If quality falls short on a complex task, move up to Opus; if the task is structured and speed or volume matters most, consider Haiku.",
      "Opus is the higher-capability tier for nuanced judgement, complex multi-step reasoning, ambiguous inputs that need interpretation, and anything where getting it right matters more than getting it fast: work for clients, dense document review, strategy, and pulling many sources together when the stakes are high. It produces better output on complex tasks at the price of being slower and, on metered plans, using more per call.",
      "The line-up moves. The course notes that by mid-2026 a further tier sat above Opus and that Opus latency had improved, but the certification teaches the three-tier Haiku, Sonnet, Opus frame. Which models appear in your picker, which is the default and whether the product switches automatically all vary by plan and over time. Learn the frame; read the current line-up at docs.claude.com.",
      "Matching tier to task avoids two opposite mistakes: paying for depth that routine work never uses, and starving important analysis of the depth it needs. Start with the task profile. Repetitive, well-structured sorting or extraction in bulk: Haiku. Everyday drafting, synthesis and analysis: Sonnet. Hard judgement, high-stakes output, ambiguous or layered inputs: Opus. Example: a large batch of short, routine reply drafts, where turnaround and cost count for more than depth, suits a fast, low-cost tier, with the most capable model kept for the rare complex case.",
      "Cost depends on the plan. On metered or usage-budgeted plans (including API access), the speed-versus-capability trade is also a per-call cost trade: a higher tier uses more per call. On a standard claude.ai subscription, treat efficiency (speed and usage headroom) as the practical stand-in for cost. The selection logic is the same either way. Cost is managed by fitting the tier to the task, never by switching features off.",
      "When an answer disappoints, do not jump straight to a bigger model. Walk the staircase in order. First, ask what is missing: if Claude never saw the numbers or the contract, no model will guess them. Second, same model, more room to think: deeper reasoning on the same tier is cheaper than a bigger model. Third, only then move up one tier. Notice what is not on the staircase: re-running the same request. Same input, same model, same shallow answer; a retry with no new information is a lottery ticket, not a fix.",
      "Workloads change, so revisit the match. A mixed queue can be split: route the easy items to the fast tier and the hard ones up the ladder, instead of running everything on one.",
      "Effort is the second dial. As of 4 December 2026 the model menu in Claude shows the selected model and an effort level; a higher level means more thorough responses that take longer and use your usage limit faster. So the staircase in these notes has a concrete middle step: before you move up a tier, raise the effort on the tier you are on. The line-up changes (the menu currently also lists a tier above Opus), and the guide says items do not test published figures such as prices or context-window sizes. What is tested is the match between the task and the setting, and whether you can defend it.",
      "The faster, lower-cost option is not the weak answer. For structured, high-volume, low-stakes work it is the correct one, and an option that picks the top tier 'to be safe' is the trap."
     ],
     "tables": [
      {
       "cap": "The three tiers",
       "h": [
        "Tier",
        "Strengths",
        "Typical work",
        "Trade-off"
       ],
       "r": [
        [
         "Haiku",
         "Fastest, most efficient",
         "Classify, extract, tag, format, simple summaries at volume",
         "Not for nuanced judgement"
        ],
        [
         "Sonnet",
         "Balanced quality and speed",
         "Most drafting, synthesis, analysis and review",
         "May fall short on the hardest, most ambiguous work"
        ],
        [
         "Opus",
         "Highest capability of the three",
         "Complex judgement, ambiguous inputs, high-stakes deliverables",
         "Slower; uses more per call on metered plans"
        ]
       ]
      },
      {
       "cap": "Tune before you switch",
       "h": [
        "Step",
        "Move",
        "Cost"
       ],
       "r": [
        [
         "1",
         "Supply what is missing: the data, the document, the context",
         "Minutes"
        ],
        [
         "2",
         "Same model, more room to think",
         "A little time"
        ],
        [
         "3",
         "Move up one tier",
         "More per call on every run"
        ],
        [
         "Not a step",
         "Run the same request again",
         "A lottery ticket"
        ]
       ]
      },
      {
       "cap": "Two dials",
       "h": [
        "Task",
        "Tier",
        "Effort",
        "Why not the alternative"
       ],
       "r": [
        [
         "Tag 400 support messages into five fixed categories",
         "Fast, light tier",
         "Low",
         "A bigger tier or more effort adds wait and cost with no better tags"
        ],
        [
         "Draft a routine client update from supplied notes",
         "Balanced tier",
         "Default",
         "The light tier may flatten nuance; the top tier adds nothing"
        ],
        [
         "Reconcile two conflicting contracts and advise on exposure",
         "Most capable tier",
         "High",
         "A lighter setting risks a shallow reading of a costly question"
        ],
        [
         "A balanced-tier analysis came back shallow",
         "Same tier",
         "Raise it",
         "More effort on the same tier is cheaper than moving up a tier"
        ]
       ]
      }
     ],
     "know": [
      "Haiku: structured, routine, high volume, low cost of an imperfect output.",
      "Sonnet: the default for most professional drafting, synthesis and analysis.",
      "Opus: nuanced judgement, multi-step reasoning, ambiguous inputs, high stakes.",
      "Capability up, speed down, cost up. Nobody gets all three at the top.",
      "The exam frame is three tiers; the real line-up, default and auto-switching vary by plan and time.",
      "Measure on your own tasks rather than choosing a tier on mood.",
      "Task profile first, then tier: volume and structure, everyday knowledge work, or complex judgement.",
      "On metered plans higher tiers cost more per call; on subscriptions think speed and usage headroom.",
      "Staircase: missing information, then more thinking, then one tier up.",
      "A blind retry is never the fix.",
      "Cost is managed by fitting the tier, not by turning features off.",
      "Mixed workloads can be routed: easy items to the fast tier, hard ones up.",
      "Tier and effort are separate dials. Raise effort before you raise the tier.",
      "Higher effort: more thorough, slower, uses more of your allowance.",
      "The faster, lower-cost option is right whenever it clears the bar for the task.",
      "Be ready to defend the choice: what the cheaper setting would miss, or what the dearer one would waste.",
      "Items test judgement, not recall of prices, context-window sizes or rate limits."
     ],
     "build": [
      "Worked question Q4: the shallow analysis",
      "read.html?doc=ccao-f/practice/episode-questions.md#q4--domain-3-the-shallow-analysis"
     ],
     "traps": [
      {
       "move": "Use the most powerful model for everything to be safe",
       "why": "It wastes money and time on simple volume work. Fit the tier to the task."
      },
      {
       "move": "Use the fastest model for a strategic analysis of ambiguous reports to save time",
       "why": "Speed tiers are for structured work. Ambiguous, high-stakes judgement belongs on a more capable tier."
      },
      {
       "move": "Sonnet is the middle option, so it is never the right answer",
       "why": "Sonnet is the default for most knowledge work. Move up or down only for a reason."
      },
      {
       "move": "Memorise this month's model names as the thing being tested",
       "why": "Names change. The durable skill is matching the tier's characteristics to the task."
      },
      {
       "move": "Run the same request again and hope for a deeper answer",
       "why": "Same input, same model, same answer. Add the missing information or room to think first."
      },
      {
       "move": "The analysis was shallow, so request budget for the top model straight away",
       "why": "Check whether Claude had the information it needed, then give it more room to think. Move up a tier last."
      },
      {
       "move": "Save money by disabling Research and code execution for the whole team",
       "why": "Cost is controlled by matching the tier to the task, not by crippling the tool."
      },
      {
       "move": "Move the whole team to another tool because one batch ran slowly",
       "why": "The trade-off is solved inside the model choice. Pick a faster tier for routine volume."
      },
      {
       "move": "Run every item in a mixed queue on the top tier so the hard ones are covered",
       "why": "Most items do not need it. Route easy items to a fast tier and send only hard ones up."
      },
      {
       "move": "Set the highest effort for every request so nothing is missed",
       "why": "Quick, structured tasks gain nothing and everyone waits longer and reaches usage limits sooner. Fit the effort to the task."
      },
      {
       "move": "Treat the faster, lower-cost tier as the answer that is never right",
       "why": "For routine, structured, high-volume work it is the right choice, and the guide says so."
      }
     ]
    },
    {
     "title": "Context and memory management",
     "w": null,
     "scope": "Manage context and memory across long or multi-session work: when to restart, summarise, persist to a Project or rely on memory, and how to keep memory accurate through review, edits, deletions and incognito chats.",
     "short": "The context window is everything Claude can see in one conversation, and it fills. When a long session drifts: restart, carry a summary of decisions into a new chat, persist what every session needs in a Project, or rely on memory for stable facts. Memory is something you maintain: review it, edit it, delete what is wrong, and use an incognito chat when nothing should be kept.",
     "terms": [
      [
       "context window",
       "everything Claude can see in one conversation at once; when it fills, early details get compressed or missed"
      ],
      [
       "automatic summarisation",
       "claude.ai condensing earlier messages as a chat nears its limit; detail can be lost"
      ],
      [
       "restart",
       "open a new conversation; Project instructions and knowledge carry over, the thread does not"
      ],
      [
       "summarise",
       "ask for the current state (decisions, work in progress, open questions) and paste it into the new chat"
      ],
      [
       "persist",
       "save what every future session needs in Memory or the knowledge base"
      ],
      [
       "project-scoped Memory",
       "each Project keeps its own Memory, so one client's details never appear in another's"
      ],
      [
       "Incognito",
       "a standalone chat kept out of chat history and Memory; it does not override organisational retention"
      ],
      [
       "usage limits",
       "caps on how much you can use Claude in a time window; they vary by plan"
      ],
      [
       "memory quality",
       "whether what Claude has remembered is still true, relevant and scoped to the right work"
      ],
      [
       "incognito chat",
       "a conversation that is not saved to your chat history and does not read from or add to memory"
      ]
     ],
     "lesson": [
      "Every conversation has a working-memory budget, and it runs down as messages and documents pile up. The course describes claude.ai automatically summarising earlier messages as a conversation nears its limit (on paid plans with code execution enabled), so the session can continue. Summaries compress detail. That is why instructions Claude followed in the first ten minutes can lose force ninety minutes later: Claude has not chosen to ignore them; the summary has squeezed them. Long piles of material also have a soft middle, where things are most easily missed. Prune what the task no longer needs (superseded drafts, documents you have finished with) before the window fills.",
      "Signs a session needs help: Claude stops following instructions it followed earlier; responses address only the latest message and ignore earlier decisions; accuracy drops in ways consistent with missing early context.",
      "Three responses. Restart: open a new conversation; in a Project the instructions and knowledge carry over, the thread does not. Right when the session has drifted beyond recovery or you are starting a genuinely new task. Summarise: before restarting, ask Claude for the current state (decisions made, work in progress, open questions) and paste that into the new conversation. Carry decisions forward, not transcripts. Persist: information every future session needs goes into Memory or the Project knowledge base, so it never has to be re-entered.",
      "Example: two hours into drafting a tender response, Claude starts ignoring the agreed word limit. Ask it for a state summary (the agreed structure, the word limits, sections finished, open questions), open a new conversation in the same Project and paste the summary in. Then add the word limit to the Project instructions so it can never fade again: that is restart, summarise and persist in one move.",
      "Memory keeps work-relevant facts across sessions: your role, format preferences, frequent collaborators, standing constraints. It is most useful when curated. A memory that was true last quarter and never reviewed can actively mislead, so review it regularly (the course suggests monthly for active users), delete what has expired and keep it to what genuinely recurs. Project-scoped Memory keeps each Project's memory separate, so client A's context never appears in client B's sessions. Incognito chats (standalone chats, not conversations inside a Project) stay out of Memory and chat history; use them for sensitive or exploratory conversations, remembering that they still follow your organisation's data retention (Domain 6). Memory import from other assistants was described as experimental in mid-2026 and documented for Free, Pro, Max and Team plans but not Enterprise. Where it is not available, the course's fallback is to add the key facts to Memory by hand in your memory settings, not to route them into a Project knowledge base. Confirm current availability at support.claude.com.",
      "Usage limits also shape long work. Per the course, limits apply over more than one period (a rolling short window and, on paid plans, weekly limits across models, with a separate weekly pool for the highest tier), and the details differ by plan. Heavy sessions on higher tiers can hit a limit mid-task. Plan for it: split big jobs into parts, park interim results in the knowledge base, and pick up from a summary instead of running one marathon session. Confirm current limits in the Help Center.",
      "Relying on memory is a choice with a cost: memory that is never reviewed collects details that have expired or that belong to other work, and they surface in outputs where they do not fit. The controls are review, edit and delete, and an incognito chat for an exchange that should leave nothing behind. Incognito is a retention and memory control. It does not change what you disclose in the chat, and it does not replace your organisation's rules."
     ],
     "tables": [
      {
       "cap": "Restart, summarise or persist",
       "h": [
        "Response",
        "Use when",
        "What carries over"
       ],
       "r": [
        [
         "Restart",
         "The session has drifted beyond recovery, or a new task begins",
         "Project instructions and knowledge; not the thread"
        ],
        [
         "Summarise",
         "You need continuity but the window is degraded",
         "A pasted summary of decisions, work in progress and open questions"
        ],
        [
         "Persist",
         "Every future session needs this information",
         "Memory or the Project knowledge base, automatically"
        ]
       ]
      },
      {
       "cap": "Where should it live?",
       "h": [
        "What you need to carry",
        "Put it in"
       ],
       "r": [
        [
         "Decisions from a long session that is starting to drift",
         "A summary, pasted into a new chat"
        ],
        [
         "Instructions and reference files every session needs",
         "The Project"
        ],
        [
         "Stable facts about you, your role and how you like to work",
         "Memory"
        ],
        [
         "Nothing: a sensitive or throwaway exchange",
         "An incognito chat"
        ]
       ]
      }
     ],
     "know": [
      "Context is a budget. As it fills, earlier detail is compressed and early instructions lose force.",
      "Warning signs: instructions it followed earlier are dropped, earlier decisions ignored, accuracy slips.",
      "Restart, summarise or persist. Carry decisions forward, not transcripts.",
      "Memory is curated: review regularly, delete what expired, keep what recurs.",
      "Project-scoped Memory keeps workstreams and clients apart.",
      "Incognito keeps a chat out of Memory and history; it does not override organisational retention.",
      "Plan long work around usage limits: segment, save interim results, restart from a summary.",
      "Prune what the task no longer needs before the window fills.",
      "Incognito applies to standalone chats, not to conversations inside a Project.",
      "Four moves: restart, summarise, persist to a Project, rely on memory. Pick by what needs to carry forward.",
      "Memory quality is maintained: review, edit, delete.",
      "An incognito chat keeps nothing for later, so it is the wrong place for work that must continue next week."
     ],
     "build": [
      "Worked question Q4: the shallow analysis",
      "read.html?doc=ccao-f/practice/episode-questions.md#q4--domain-3-the-shallow-analysis"
     ],
     "traps": [
      {
       "move": "Paste the whole previous transcript into the new chat so nothing is lost",
       "why": "That rebuilds the same overloaded window. Carry a summary of the decisions and open items instead."
      },
      {
       "move": "Repeat the formatting instruction louder in the same two-hour session",
       "why": "The session's early context has degraded. Restart from a summary, or persist the format as a standing instruction."
      },
      {
       "move": "Let Memory keep everything so Claude never forgets",
       "why": "Stale and excess entries mislead. Keep what genuinely recurs and review it."
      },
      {
       "move": "Keep one long conversation running all week to save setting up",
       "why": "Quality sags as the window fills. Persist what recurs and start fresh conversations."
      },
      {
       "move": "Use one Project for two competing clients and rely on careful prompting to keep them apart",
       "why": "Separate Projects with their own scoped Memory are what keep contexts apart."
      },
      {
       "move": "Switch to a bigger model mid-session to recover the lost detail",
       "why": "The window has degraded, not the model. Restart from a summary of decisions and key state."
      },
      {
       "move": "Run the weekly client work in incognito chats to keep things tidy",
       "why": "Nothing carries over, so every session starts from zero. Use a Project for the work and keep incognito for exchanges that should not persist."
      }
     ]
    }
   ]
  },
  {
   "id": "d4",
   "code": "D4",
   "title": "Workflow design and integration",
   "w": 18,
   "eps": "EP 05",
   "t": 3,
   "summary": "Using Claude across a whole deliverable (requirements, research with cited sources, exact analysis, a plan), deciding step by step what Claude executes, what a person reviews and what a person keeps, turning a recurring task into a workflow a colleague can own, and describing the result to stakeholders without overstating or understating it.",
   "links": [
    [
     "▶",
     "Watch EP 05 (7 min)",
     "https://youtu.be/tzEhyG-QbTE"
    ],
    [
     "📘",
     "Full study guide",
     "read.html?doc=ccao-f/domains/04-workflow-integration.md"
    ],
    [
     "❓",
     "Worked question Q5",
     "read.html?doc=ccao-f/practice/episode-questions.md#q5--domain-4-the-impressive-rebuild"
    ]
   ],
   "highlights": [
    "The value is in picking which steps Claude takes on, not in giving it the whole process.",
    "Map each step on reversibility, stakes and accountability: AI-appropriate, collaborative or human-retained.",
    "Augment a healthy process; redesign only a broken one. Start simple; reach for an agent last.",
    "Say what it does and name the human checkpoint in the same breath. Use your own pilot numbers.",
    "A repeatable workflow is one a colleague can run and own without you: the set-up lives in a shared Project, not in your chat history."
   ],
   "remember": [
    "Map the steps: reversibility, stakes, accountability.",
    "AI drafts; a person approves and sends.",
    "Augment the healthy; escalate what others depend on.",
    "Value and limits in one breath, with your own numbers."
   ],
   "subs": [
    {
     "title": "End-to-end deliverable workflows",
     "w": null,
     "scope": "Use Claude across the life of a research, analysis or planning deliverable: requirements analysis, research with cited sources, data analysis through code execution, and synthesis into an actionable plan.",
     "short": "A research, analysis or planning deliverable has four stages: pin down the requirements, research with sources you can open, analyse the data by running code on it, and synthesise a plan someone can act on. Use the right capability at each stage and check each result before the next stage uses it.",
     "terms": [
      [
       "requirement",
       "something the solution must do or meet, stated so you can check it was met"
      ],
      [
       "task definition",
       "a vague need made specific: what, for whom, how often, from which data, in which format"
      ],
      [
       "traceability",
       "each requirement points back to the section it came from"
      ],
      [
       "pressure-testing",
       "asking Claude which requirements are ambiguous, readable two ways or only implied"
      ],
      [
       "implied requirement",
       "one stated only indirectly, for example through a scoring criterion"
      ],
      [
       "use case",
       "a specific job in a process where Claude could help"
      ],
      [
       "impact against effort",
       "ranking candidate steps by value gained against work needed; start high impact, low effort"
      ],
      [
       "synthesis",
       "pulling many considerations and sources into one structured view"
      ],
      [
       "verified analysis",
       "figures computed with code execution from the actual data, not estimated in prose"
      ],
      [
       "assumptions",
       "what a recommendation takes as given; listed separately so they can be challenged"
      ],
      [
       "judgement step",
       "a decision weighing risk appetite, budget or politics Claude cannot see; it stays human"
      ],
      [
       "process optimisation",
       "improving a process one step at a time against a measure chosen in advance"
      ],
      [
       "iteration loop",
       "ideate, prototype, gather feedback, refine, repeat"
      ],
      [
       "prototype",
       "a first working version that makes one option concrete enough to test"
      ],
      [
       "artifact",
       "Claude's editable output panel; it can hold a small interactive tool such as a dashboard"
      ],
      [
       "escalation signal",
       "others now rely on the solution (uptime, security, integration), so it has left associate scope"
      ],
      [
       "Claude Developer",
       "the role for API integration, agent building and tool development"
      ],
      [
       "Claude Architect",
       "the role for enterprise architecture, integration design and governance at scale"
      ],
      [
       "deliverable lifecycle",
       "the stages a piece of work passes through from request to usable plan"
      ],
      [
       "cited sources",
       "sources named with enough detail to open and check, as research and connectors provide"
      ],
      [
       "actionable plan",
       "a plan with owners, dates, dependencies and the evidence each step rests on"
      ]
     ],
     "lesson": [
      "Work rarely arrives tidy. It comes as a long document, a tangle of emails or something said in a corridor. Claude is good at converting that into requirements others can work from. Upload the raw inputs and ask for a structured analysis rather than a narrative summary: each requirement as a row, with its source, its status and anything ambiguous or missing flagged.",
      "A business need stated as 'we need better reporting' is not actionable. Claude can help turn it into task definitions you can build against and check: which report, for whom, how often, from which data, in which format. Example: a bid team turns a 40-page tender document and a scattered email thread into a table of every distinct requirement, each traced to its section, marked answered or open, with ambiguities flagged as clarifying questions for the client. Because this recurs, it lives in a Project: past winning bids in the knowledge base, the extraction format in the standing instructions, the formatting procedure in a Skill. No technical build is needed.",
      "Extraction is the first pass; pressure-testing makes it trustworthy. Then ask Claude to attack the list it produced: which requirements are ambiguous as written, which could two people read two ways, which are implied only indirectly by an evaluation criterion or a subordinate clause? Those hidden requirements are the ones that lose bids. A requirement like 'reports must load quickly' is the kind to flag: two teams would build different things until someone puts a number on it. Then you, not Claude, confirm the list against the source.",
      "The same analysis finds use cases. Walk the process step by step and mark two things on each step: how much time it takes and how much of it is language work (reading, drafting, summarising, comparing). Where both are high, Claude is likely to pay off. Rank candidates by impact against effort and start where impact is high and effort low. One measured step beats AI installed everywhere at once.",
      "Plans combine two kinds of work that need different treatment: pulling ideas together, which Claude does well, and arithmetic, which must be computed and checked. Claude can gather the considerations, lay out the options and set out the trade-offs. For information after its training date, web search covers quick lookups and Research supplies deeper current inputs. Synthesis is also where unverified claims enter a plan, so the checking habits from Domain 2 apply throughout.",
      "Where the plan depends on figures, get them computed. Give Claude the dataset and let code execution work out trends, rates and totals and to draw the charts, then have Claude synthesise the recommendation from those computed figures. A staffing plan built on a guessed utilisation rate is a guess; one built on a computed analysis of the actual timesheets stands up to questions about every line. Marking which parts of a plan depend on a figure shows you where checking matters most.",
      "Not every step benefits equally. Synthesis steps, where many considerations must be weighed and structured, are where Claude adds most. Judgement steps, where a person weighs risk appetite, budget reality or politics Claude cannot see, stay human. Example: a training manager uploads two years of course bookings, has code execution work out growth by course type and the average number of delegates per session, and asks Claude to recommend how many trainer days to book next year, with its assumptions listed. Claude's contribution is a recommendation the data supports; whether to commit the budget, given a spending freeze Claude cannot see, is the manager's call.",
      "For process optimisation, the same method applies: map the current steps, find the repeated and language-heavy ones, and test an improvement on one step with a measure you care about (time per cycle, revision rounds, errors caught) before changing more.",
      "Treat Claude as a partner in design rather than a machine that dispenses answers. The value comes from a deliberate loop: generate options, make one concrete as a prototype, gather feedback, refine, and repeat until the solution holds. Running the loop inside a Project keeps the context, constraints and earlier decisions stable, so every round starts from where the previous one ended.",
      "Non-developers can get a long way by describing changes rather than coding them. Example: a team wants a simple holiday-cover planner. Round one asks Claude for an artifact showing who is off when, from the attached rota. Round two highlights days that fall below minimum cover and adds a filter by team. Round three adds a printable month view. Three rounds, and nobody on the team wrote any code. The same loop works for a process design, a template or a training plan.",
      "Know the escalation signal. The planner worked because it served one small team's internal need. When a solution becomes something others depend on, with expectations of uptime, security, access control or integration with other systems, it has outgrown associate scope. If other departments start planning their staffing around that planner, the next step is to bring in a Claude Developer or Architect, not another prompt. The course draws the line like this: API integration, agent building and tool development belong with a Claude Developer; enterprise architecture, integration design and governance at scale belong with a Claude Architect. Recognising that boundary and escalating across it is itself a tested skill.",
      "Keep the loop honest: test each version against the need you started from, collect feedback from the people who will use it, and change one thing per cycle so you know what helped.",
      "The stages are in the guide effective 7 December 2026 as one skill, which means an item can ask where in the lifecycle something went wrong. A plan built on figures nobody opened fails at the research check, not at the synthesis step. A forecast with a wrong total fails at analysis: it should have been computed by code on the file. The fix is applied at the stage that failed, and the stages after it are rerun."
     ],
     "tables": [
      {
       "cap": "Four stages, four checks",
       "h": [
        "Stage",
        "Capability",
        "Check before moving on"
       ],
       "r": [
        [
         "Requirements analysis",
         "Chat or a Project, on the real brief and notes",
         "The stakeholder confirms the list, including what is out of scope"
        ],
        [
         "Research",
         "Research, or connectors to internal sources",
         "Open the sources behind the claims the plan will lean on"
        ],
        [
         "Data analysis",
         "Code-executed analysis on the actual file",
         "Spot-check totals and row counts against the source"
        ],
        [
         "Synthesis into a plan",
         "An artifact, or a document produced by a Skill",
         "A person owns the judgement calls: priorities, trade-offs, commitments"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Example prompts",
      "text": "# Requirements extraction prompt (our own scenario)\nFrom the attached tender document and the email thread, list every distinct requirement the client asks us to meet.\nReturn a table with: a short label, the tender section it comes from, whether our thread already answers it (yes / partly / no),\nand a note if the requirement is ambiguous or could be read two ways.\nDo not merge requirements that appear in different sections.\n\nThen, separately: list any requirement the document implies only indirectly, for example through a scoring criterion.\n\n# Planning on computed figures (our own scenario)\nUse code execution on the attached booking export (24 months).\n1. Calculate year-on-year growth in bookings for each course type and the average delegates per session.\n2. Show the figures in a small table and a line chart.\n3. From those figures only, recommend how many trainer days to book next year to keep sessions at no more than 12 delegates.\n   List every assumption you make, separately from the calculation."
     },
     "know": [
      "Ask for structure (a requirements table with sources and status), not a narrative summary.",
      "Turn vague needs into task definitions: what, for whom, how often, from which data, in which format.",
      "Pressure-test the list: ambiguous, two readings, implied indirectly.",
      "Vague words like large, fast, user-friendly mark a requirement that needs a number.",
      "Recurring extraction work belongs in a Project with a Skill for the format.",
      "Find use cases by marking each step for time taken and language work; start high-impact, low-effort.",
      "Claude synthesises; code execution computes. Plans rest on computed numbers.",
      "Current information: web search for a quick fact, Research for depth.",
      "Ask Claude to show its assumptions separately from its figures.",
      "Synthesis steps go to Claude; judgement steps (risk appetite, budget, politics) stay with a person.",
      "Optimise one step at a time against a measure you chose in advance.",
      "The loop: ideate, prototype, feedback, refine, repeat.",
      "Run it in a Project so context and decisions stay stable between cycles.",
      "Describe the change you want; artifacts let non-developers build small tools by iteration.",
      "When others depend on it as infrastructure (uptime, security, integration), escalate to Developer or Architect expertise.",
      "Test each version against the original need, with the real users.",
      "Developer: API integration, agents, tools. Architect: enterprise architecture, integration design, governance at scale.",
      "Four stages: requirements, research with cited sources, code-executed analysis, synthesis into a plan.",
      "Each stage has its own capability and its own check.",
      "Fix the stage that failed and rerun what depends on it; do not patch the final document."
     ],
     "build": [
      "Worked question Q5: the impressive rebuild",
      "read.html?doc=ccao-f/practice/episode-questions.md#q5--domain-4-the-impressive-rebuild"
     ],
     "traps": [
      {
       "move": "Ask Claude for a narrative summary of the tender and work from that",
       "why": "A summary is not a checklist. Ask for each requirement as a traced, status-marked row."
      },
      {
       "move": "Accept the extracted requirements list as complete and start writing",
       "why": "Extraction misses implied and ambiguous requirements. Pressure-test the list, then check it against the source."
      },
      {
       "move": "Roll Claude out across the whole department at once for maximum impact",
       "why": "Nothing is measured, so nothing can be shown to work. Target the step where time and language work are both high."
      },
      {
       "move": "Start with the step people complain about loudest",
       "why": "Loud is not the same as valuable. Rank steps by time taken and language work, then impact against effort."
      },
      {
       "move": "Ask Claude to estimate growth and throughput from the data in prose",
       "why": "Plans need computed figures. Use code execution, then synthesise from the verified numbers."
      },
      {
       "move": "Use industry averages from Research instead of your own data",
       "why": "Your own data is what the plan must fit. Compute from it; use outside figures only as context."
      },
      {
       "move": "Let Claude decide whether to hire because its analysis is thorough",
       "why": "The hiring decision weighs budget and constraints Claude cannot see. Claude recommends; the lead decides."
      },
      {
       "move": "Have Claude recall typical figures from its training data for the plan",
       "why": "Recalled figures may be dated or invented. Compute from the actual dataset."
      },
      {
       "move": "Other departments now plan around the artifact, so keep extending it by prompt",
       "why": "It has become a system others depend on. Escalate to Developer or Architect expertise."
      },
      {
       "move": "Move to a more capable model so the artifact can serve the whole company",
       "why": "The issue is dependency, security and integration, not model power. Escalate the build."
      },
      {
       "move": "Start each iteration in a fresh chat so Claude sees the problem with fresh eyes",
       "why": "You lose the constraints and decisions already made. Keep the loop in a Project."
      },
      {
       "move": "Ask Claude for the finished tool in one prompt with every feature listed",
       "why": "Big-bang requests hide what went wrong. Build, get feedback and refine in cycles."
      },
      {
       "move": "Polish the wording of the plan when its market figures were never checked",
       "why": "The defect is at the research stage. Open the sources, correct the figures, then redo the synthesis."
      }
     ]
    },
    {
     "title": "Delegation and workflow redesign",
     "w": null,
     "scope": "Evaluate an existing business workflow with Delegation criteria (reversibility, stakes, the need for human judgement or empathy, and accountability), assign each step as AI-executed, human-reviewed or human-retained, and recognise over-delegation.",
     "short": "Map the workflow step by step. Judge each step on reversibility, stakes, whether it needs human judgement or empathy, and who is accountable. Then assign it: Claude executes, Claude drafts and a person reviews, or a person keeps it. Giving Claude a step it should not own is over-delegation.",
     "terms": [
      [
       "Delegation",
       "AI Fluency Framework name for deciding what Claude does, what a person keeps and what they do together"
      ],
      [
       "delegation map",
       "a step-by-step table that classifies each step of a workflow"
      ],
      [
       "AI-appropriate",
       "Claude can do the step with normal checks (the course's exercise calls this automate)"
      ],
      [
       "collaborative",
       "Claude drafts and a named person reviews and edits"
      ],
      [
       "human-retained",
       "a person does and owns the step, such as approving or sending"
      ],
      [
       "review gate",
       "a named checkpoint where a specific person checks specific things before work moves on"
      ],
      [
       "halo delegation",
       "handing over a step because the previous one went well"
      ],
      [
       "augment or redesign",
       "add Claude to a healthy process, or rebuild a broken one"
      ],
      [
       "AI-executed",
       "a step Claude carries out, with spot checks: low stakes, easy to reverse, no judgement about people (these notes also call it AI-appropriate)"
      ],
      [
       "human-reviewed",
       "a step Claude drafts and a named person checks before it is used (also called collaborative)"
      ],
      [
       "over-delegation",
       "assigning Claude a step that needs human judgement, empathy or accountability, usually because it did the neighbouring step well"
      ],
      [
       "AI Fluency competencies",
       "Delegation, Description, Discernment and Diligence: deciding what to hand over, saying clearly what you want, judging what comes back, and taking responsibility for its use"
      ]
     ],
     "lesson": [
      "There is a difference between 'I use Claude' and 'our workflow uses Claude'. The second is a repeatable process where Claude does specific steps every time, and it can go wrong when teams delegate the wrong steps. Picture two finance teams using Claude for supplier invoice queries. One has Claude draft each reply and a clerk check it against the ledger before it goes; replies get faster and stay accurate. The other lets Claude send replies itself; one promises a credit nobody approved, and the tool is switched off. Same product; different delegation. The course calls this competency Delegation.",
      "Map the workflow step by step and classify each step as AI-appropriate, collaborative or human-retained, judged on three criteria. Reversibility: if Claude gets this step wrong, can it be put right? Stakes: what does an error at this step cost? Accountability: who answers for the result? Claude can draft; it cannot take the blame.",
      "Then fit a feature to each AI step: a Skill where a procedure repeats, code execution where data is involved, and a named review gate at every human step. A configured Skill gives the same result on a busy day; a clever prompt someone has to remember does not.",
      "The split repeats in unrelated work, which is how you know the criteria are doing the deciding. For new-starter offer letters: pulling the details from the HR system export (code execution) and drafting from the approved template (a Skill) are AI-appropriate; personalising the welcome note is collaborative, with the hiring manager adding the human voice; confirming the pay figures match what was approved, and sending the signed offer, stay human-retained.",
      "Watch for three mapping errors. Halo delegation: handing a step to AI because the previous one went well; judge each step on its own. Collapsing collaborative into automatic: 'AI drafts, a person reviews' becomes 'AI drafts' when nobody actually staffs the review; if nobody is actually assigned to review, the step is automated in all but name. Mapping the tool instead of the work: designing around a Skill you like rather than the actual steps. Over-delegation is giving AI an irreversible or high-accountability step because it drafted well; drafting quality is not a licence to delegate the decision.",
      "Augment or redesign? If the process works and the existing tools already hold the data, connect Claude at the step that pays and leave the rest standing. Redesign is for a process that is already broken, where steps exist only because old tools forced them. And start simple: a direct prompt and built-in features first; a chain (one step feeds the next), a router (easy items to a fast model, hard ones up) or parallel sections when needed; a free-running agent last, because flexibility costs control.",
      "The guide effective 7 December 2026 uses three assignment names: AI-executed, human-reviewed and human-retained. They are the same three classes these notes call AI-appropriate, collaborative and human-retained. The fourth criterion in the guide's list is the need for human judgement or empathy, which is what keeps a condolence reply, a redundancy conversation or an exception to policy with a person even when the volume is low and the wording is easy.",
      "Over-delegation is the named failure. It usually arrives one step at a time: Claude drafted the replies well, so it is allowed to send them; it summarised the applications well, so it is allowed to rank them. Each extension moves a decision without moving the accountability. The map is redrawn by the criteria, not by how well the last step went."
     ],
     "tables": [
      {
       "cap": "Four Delegation criteria",
       "h": [
        "Criterion",
        "Question",
        "Points to a person when"
       ],
       "r": [
        [
         "Reversibility",
         "Can a mistake be undone cheaply?",
         "The step sends, pays, deletes or commits"
        ],
        [
         "Stakes",
         "What does an error cost, and to whom?",
         "Someone's money, health, job or rights are affected"
        ],
        [
         "Human judgement or empathy",
         "Does it need weighing of context or care for a person?",
         "Bad news, complaints, exceptions, performance, grief"
        ],
        [
         "Accountability",
         "Who answers for the result?",
         "A named role must sign: a manager, a clinician, a lawyer"
        ]
       ]
      },
      {
       "cap": "The four AI Fluency competencies",
       "h": [
        "Competency",
        "In one line",
        "Where it is tested most"
       ],
       "r": [
        [
         "Delegation",
         "Decide which work to give Claude and which to keep",
         "Domain 4"
        ],
        [
         "Description",
         "Say what you want clearly: outcome, process, behaviour",
         "Domain 1"
        ],
        [
         "Discernment",
         "Judge what comes back before you use it",
         "Domain 2"
        ],
        [
         "Diligence",
         "Take responsibility for how it is used and disclosed",
         "Domain 6"
        ]
       ]
      },
      {
       "cap": "Delegation map: supplier invoice handling (our own example)",
       "h": [
        "Step",
        "Classification",
        "Why"
       ],
       "r": [
        [
         "Extract supplier, amounts and PO number from each invoice",
         "AI-appropriate (code execution for totals)",
         "Mechanical, reversible, must be exact"
        ],
        [
         "Check each line against the purchase order and price list",
         "AI-appropriate (a Skill carries the matching rules)",
         "Rule-based, reversible, flagged not acted on"
        ],
        [
         "Draft a query to the supplier about mismatches",
         "Collaborative",
         "Claude drafts; the accounts clerk edits tone and facts"
        ],
        [
         "Approve the invoice for payment",
         "Human-retained",
         "Money leaves; accountability stays with the approver"
        ],
        [
         "Release the payment",
         "Human-retained",
         "Irreversible and external"
        ]
       ]
      }
     ],
     "know": [
      "Delegate deliberately: value comes from choosing the steps, not automating everything.",
      "Three criteria per step: reversibility, stakes, accountability.",
      "Three classes: AI-appropriate, collaborative, human-retained. Approvals and irreversible actions stay human.",
      "Embed features: Skill for procedure steps, code execution for data steps, named review gates for human steps.",
      "Mapping errors: halo delegation, unstaffed review gates, mapping the tool instead of the work.",
      "Augment a healthy process; redesign only a broken one.",
      "Start simple: prompt, then chain, router or parallel; an agent last.",
      "Across unrelated work the split repeats: mechanical and drafting steps delegate; confirming figures and irreversible sends stay human.",
      "Four criteria: reversibility, stakes, need for human judgement or empathy, accountability.",
      "Three assignments: AI-executed, human-reviewed, human-retained.",
      "Over-delegation: a step moved to Claude that the criteria keep with a person.",
      "The four AI Fluency competencies (Delegation, Description, Discernment, Diligence) sit under every domain."
     ],
     "build": [
      "Worked question Q5: the impressive rebuild",
      "read.html?doc=ccao-f/practice/episode-questions.md#q5--domain-4-the-impressive-rebuild"
     ],
     "traps": [
      {
       "move": "Claude drafted the redlines well, so let it approve the low-risk clauses too",
       "why": "Halo delegation. Approval is high-accountability and hard to undo; it stays with a person."
      },
      {
       "move": "Rebuild the whole working process around Claude",
       "why": "It sounds like vision; it is how healthy processes die. Augment the step that pays."
      },
      {
       "move": "Build an autonomous agent because it is the most advanced option",
       "why": "Complexity before evidence. Most work is served by a prompt, a chain or a router."
      },
      {
       "move": "Keep a human in the loop, without naming who reviews what and when",
       "why": "An unstaffed gate is automation in disguise. Name the reviewer, what they check and when."
      },
      {
       "move": "Design the workflow around the Skill the team already built",
       "why": "Map the work first, then choose features for each step."
      },
      {
       "move": "Let Claude send the signed contract once the human has approved it",
       "why": "Sending is irreversible, external and binding. Keep it human-retained."
      },
      {
       "move": "Change nothing, because the process already works",
       "why": "Working is not the same as improved. Add Claude at the one step that clearly pays, measure it, and grow only if the results earn it."
      },
      {
       "move": "Let Claude send the bereavement and complaint replies end to end because there are only a few a month",
       "why": "Low volume is not the test. The step needs human empathy and a person is accountable for it. Claude can draft; a person reads, adapts and sends."
      },
      {
       "move": "Keep every step with people because one step is high-stakes",
       "why": "That is under-delegation. Assign step by step: the mechanical steps can be AI-executed while the decision stays human."
      }
     ]
    },
    {
     "title": "Repeatable workflow design",
     "w": null,
     "scope": "Turn a recurring task done by hand or with unstructured prompting into a repeatable workflow using Projects, Skills, connectors and code-executed steps, so results are consistent across runs and users and a colleague can take it over and own it.",
     "short": "A recurring task done from memory gives a different result each time and stops when you are away. Put the rules in Project instructions, the references in knowledge or behind a connector, the procedure in a Skill and the arithmetic in code-executed steps. Then hand it over so a colleague can run it and own it.",
     "terms": [
      [
       "friction",
       "small repeated costs you absorb each run without noticing"
      ],
      [
       "repetition",
       "pasting or typing the same thing every run"
      ],
      [
       "correction",
       "fixing the same flaw in every output"
      ],
      [
       "variance",
       "different people get different results from the same task"
      ],
      [
       "consolidation",
       "merging steps that can run as one prompt"
      ],
      [
       "promotion",
       "moving a personal workaround into shared configuration"
      ],
      [
       "metric",
       "the measure chosen in advance: time, revision rounds, consistency or errors"
      ],
      [
       "repeatable workflow",
       "a recurring task set up so that different people on different days get the same standard of result"
      ],
      [
       "consistency across users",
       "two colleagues running the workflow get outputs in the same format and to the same checks"
      ],
      [
       "handoff",
       "passing a workflow to a colleague who will run and maintain it, with everything they need to do so without you"
      ]
     ],
     "lesson": [
      "Optimisation is deliberate. Friction hides because you pay for it in small amounts, one session after another. To find it, run one full cycle of the workflow with the job of writing down every manual step you also did last time. Three signals point to removable friction. Repetition: the same text pasted or typed on every run (move it into knowledge or the standing instructions). Correction: the same flaw edited out of every output (change the configuration so it stops appearing). Variance: colleagues doing the same task get different results (give them one shared Skill or knowledge base).",
      "Most gains come from two moves: merge steps that could run as one instead of separate prompts, and promote repeated patterns into configuration. The fix must land in the right home. A rule that should always apply goes in the standing instructions. Reference material every run needs goes in the knowledge base. A repeatable procedure with steps goes in a Skill. A procedure squeezed into a one-line instruction loses its steps; reference material crammed into instructions bloats every conversation.",
      "Promote with care. When you move a fix into configuration, keep the old way to hand for a few runs until the new set-up has proved itself. A bad change baked into a workflow everyone uses compounds just as a good one does. Match the model to the workload while you are at it: a fast, light tier for high-volume simple work, a more capable tier for deep judgement. The heavyweight for everything is wasteful; the lightweight for judgement calls is risky.",
      "Measure the gain with the metric that matches why the workflow matters: time per cycle, revision rounds, consistency across people, or errors reaching the final product. A customer-facing report optimises for consistency and accuracy more than speed; an internal draft optimises for time. Example (illustrative figures): four account managers each spend about an hour on their part of a monthly client newsletter, and the parts read as if four companies wrote them. The client background moves into a shared knowledge base (a reference), the house layout into a Skill (a procedure), the fact-check step into a standing instruction (a rule). Result: around 35 minutes each, one house style and one fewer review round. Choosing the metric up front also tells you when to stop: past good enough, more tuning is friction of its own.",
      "Three things make a workflow repeatable: the set-up is stored, not remembered; exact steps run as code, not as prose; and the review step is part of the design. The guide effective 7 December 2026 adds a fourth test: the workflow can be handed to a colleague who owns it afterwards. A set-up that depends on your saved chats, your personal memory or a prompt you keep in a notes file is not handed over by forwarding the prompt. Move it into a shared Project, write down the purpose, the sources and the review step, and run it once with the new owner."
     ],
     "tables": [
      {
       "cap": "Friction signals",
       "h": [
        "Signal",
        "Looks like",
        "Fix"
       ],
       "r": [
        [
         "Repetition",
         "Pasting the same background every run",
         "Knowledge base or standing instruction"
        ],
        [
         "Correction",
         "Fixing the same flaw in every output",
         "A configuration change so it stops appearing"
        ],
        [
         "Variance",
         "Different people get different results",
         "A shared Skill or knowledge base"
        ]
       ]
      },
      {
       "cap": "Rule, reference or procedure",
       "h": [
        "The fix is a…",
        "Home",
        "Example"
       ],
       "r": [
        [
         "Rule",
         "Standing instruction",
         "Always state the target segment in the first line"
        ],
        [
         "Reference",
         "Knowledge base",
         "The brand voice guide; the current product list"
        ],
        [
         "Procedure",
         "Skill",
         "Build the weekly report in this order and format"
        ]
       ]
      },
      {
       "cap": "Handover checklist",
       "h": [
        "The new owner needs",
        "Where it lives"
       ],
       "r": [
        [
         "What the workflow is for and when it runs",
         "A short note at the top of the Project instructions"
        ],
        [
         "The rules and the output format",
         "Project instructions and the Skill"
        ],
        [
         "The sources, and who keeps them current",
         "Project knowledge or a scoped connector"
        ],
        [
         "The review step: who checks what before it goes out",
         "Named in the instructions"
        ],
        [
         "Access",
         "A shared Project, not your personal chats or memory"
        ],
        [
         "Known limits and what to do when it goes wrong",
         "The same note"
        ]
       ]
      }
     ],
     "know": [
      "Instrument one full cycle; list every manual step you repeated. That list is the backlog.",
      "Repetition, correction, variance: three signals of removable friction.",
      "Consolidate steps; promote patterns into configuration.",
      "Rule to instructions, reference to knowledge, procedure to a Skill.",
      "Prove a change on a few runs before relying on it.",
      "Heavy model for depth, light model for volume.",
      "Measure the metric that matters (time, revisions, consistency, errors) and stop at good enough.",
      "Unstructured prompting gives variance between runs and between people. Configuration removes it.",
      "Projects for rules and references, Skills for procedure, connectors for live sources, code-executed steps for exact numbers.",
      "Handoff test: could a colleague run it tomorrow, to the same standard, without asking you?",
      "The new owner also owns the maintenance: sources, Skill versions and the review step."
     ],
     "build": [
      "Worked question Q5: the impressive rebuild",
      "read.html?doc=ccao-f/practice/episode-questions.md#q5--domain-4-the-impressive-rebuild"
     ],
     "traps": [
      {
       "move": "Sections arrive in different styles, so give the analysts a faster model",
       "why": "The friction is variance, not speed. A shared Skill for the format removes it."
      },
      {
       "move": "Buy more review time to absorb the inconsistent formatting",
       "why": "That spreads the cost instead of removing the cause. Standardise the format with a shared Skill."
      },
      {
       "move": "Run the heavyweight model for every task in the workflow",
       "why": "Wasteful by definition. Light tier for volume, capable tier for depth."
      },
      {
       "move": "Paste the full product catalogue into the standing instructions",
       "why": "Reference material belongs in the knowledge base; in instructions it bloats every conversation."
      },
      {
       "move": "Switch the whole team to the new set-up at once without testing it",
       "why": "A bad change compounds across everyone. Prove it on a few cycles first."
      },
      {
       "move": "Measure success by how much faster it feels",
       "why": "Feelings are not evidence. Pick a metric in advance and measure it."
      },
      {
       "move": "Hand the workflow over by emailing your best prompt",
       "why": "The prompt is one part. The sources, the Skill, the review step and the access are missing, so the results will drift."
      },
      {
       "move": "Keep the workflow in your own chats and memory because it works for you",
       "why": "It is not consistent across users and stops when you are away. Move it into a shared Project."
      }
     ]
    },
    {
     "title": "Capability communication",
     "w": null,
     "scope": "Explain to stakeholders with limited AI familiarity what Claude can and cannot reliably do for a proposed use case, the human oversight retained, and realistic expected outcomes, without overstating or understating capability.",
     "short": "Tell stakeholders three things in plain language: what Claude can and cannot reliably do for this use, which human oversight stays in place, and what outcome to expect. Overstating and understating are both inaccurate.",
     "terms": [
      [
       "stakeholder",
       "anyone who relies on or answers for the workflow: a manager, a client, a risk team"
      ],
      [
       "AI literacy",
       "how much the audience already understands about AI; it sets the level of detail"
      ],
      [
       "overstatement",
       "claims such as fully automated or handles X that hide the human gate"
      ],
      [
       "pilot",
       "a small, measured trial on your own work that gives you real numbers"
      ],
      [
       "capacity framing",
       "describing the gain as time moved to better work, not people replaced"
      ],
      [
       "understatement",
       "describing a capability as weaker or riskier than your evidence shows, so a useful workflow is refused or under-used"
      ],
      [
       "realistic expected outcome",
       "what the pilot evidence supports: the gain, the remaining manual work and the known failure cases"
      ]
     ],
     "lesson": [
      "Once Claude is part of a team process, you will explain it to people who were not involved: your manager, a client, the risk team. They will trust you if your claims hold up, so give the limits the same airtime as the benefits. 'Claude drafts the first-pass redline, which a lawyer reviews' is accurate and credible. 'Claude handles contract review' promises more than it delivers, and the first mistake will make that obvious.",
      "Calibrate the message to the audience's AI literacy. Take the invoice-query workflow. The finance manager wants the mechanics and the weak spots: Claude reads the query, matches it to the ledger and drafts a reply; it does not approve credits; it can misread a query that refers to two invoices at once. The finance director wants the result, the safeguards and the risk: replies out in a day instead of three, every reply still checked by a clerk. The auditors want assurance: no reply leaves without a named person approving it, and approvals are logged. Same workflow, same gate, different detail. This is the Description competency turned outwards: the same precise statement of what the tool can and cannot do, aimed at people instead of at Claude.",
      "Name the review gates. Naming the human checkpoints raises confidence in an AI-assisted process; it does not undermine it. Watch for phrases that quietly overstate: 'fully automated' is almost never true; 'Claude handles X' removes the human gate from the sentence; 'basically as good as a person' sets a standard the tool will eventually miss in public. The fix is always the same: say what the tool does, then name the human checkpoint.",
      "Quantify with your own pilot numbers, never a vendor's headline. Say what it costs and where it still fails, and frame the change as capacity moved to better work, not people replaced. If you cannot quantify the value yet, that is a signal to pilot longer, not a presentation problem.",
      "The guide effective 7 December 2026 adds the second half of the rule: do not understate. Telling a nervous committee that Claude 'only helps with wording' when the pilot showed it reliably drafts first versions is as inaccurate as calling the workflow fully automated. Both lead to a bad decision. For an audience with limited AI familiarity, drop the jargon and keep three plain statements: what it does reliably, what it does not, and who checks the result before it is used."
     ],
     "tables": [
      {
       "cap": "Overstated or accurate",
       "h": [
        "Overstated",
        "Accurate"
       ],
       "r": [
        [
         "Our AI answers supplier invoice queries automatically.",
         "Claude drafts each reply from the ledger; a clerk checks and approves every reply before it is sent."
        ],
        [
         "Claude handles first-line customer queries.",
         "Claude drafts replies to routine queries; an agent checks each against the account before it is sent."
        ],
        [
         "It is as good as an analyst.",
         "In our six-week pilot it cut first-draft time from 3 hours to 1, with the analyst checking every figure."
        ]
       ]
      }
     ],
     "know": [
      "State value and limits together, with the human checkpoint named.",
      "Specialists want detail and failure modes; executives want outcome, oversight and risk posture; risk functions want assurance.",
      "Avoid fully automated, handles X, as good as a person.",
      "Use your own pilot numbers, including costs and failures.",
      "Frame as capacity moved to better work, not replacement.",
      "Cannot quantify yet? Pilot longer.",
      "Three statements: what it reliably does, what it does not, what oversight remains.",
      "Overstating creates risk; understating wastes value. Both fail the test.",
      "Limited AI familiarity means plain words and a concrete example, not less truth."
     ],
     "build": [
      "Worked question Q5: the impressive rebuild",
      "read.html?doc=ccao-f/practice/episode-questions.md#q5--domain-4-the-impressive-rebuild"
     ],
     "traps": [
      {
       "move": "Quote the vendor's headline productivity figure to the board",
       "why": "Borrowed numbers do not survive the first bad week. Use your own pilot results."
      },
      {
       "move": "Describe the workflow as fully automated to build excitement",
       "why": "It hides the human gate and sets an expectation the first error breaks. Say what it does and who checks."
      },
      {
       "move": "Leave out the known failure modes so the pitch stays positive",
       "why": "Stakeholders learn them at the worst moment. Limits stated up front build trust."
      },
      {
       "move": "Give every audience the same technical briefing",
       "why": "Executives and risk functions need different detail. Calibrate to the audience's literacy and concerns."
      },
      {
       "move": "Present it as letting the team cut headcount",
       "why": "Replacement framing loses trust and overstates. Frame it as capacity moved to better work."
      },
      {
       "move": "Play down what the workflow can do so nobody is disappointed later",
       "why": "Understating is still inaccurate, and it can sink a use case the evidence supports. Report what the pilot showed, gains and limits together."
      }
     ]
    }
   ]
  },
  {
   "id": "d5",
   "code": "D5",
   "title": "Configuration and knowledge management",
   "w": 15,
   "eps": "EP 06",
   "t": 4,
   "summary": "Operating Claude, not only using it: putting each recurring need in the right slot (instructions, knowledge sources, Skills, scoped memory), choosing between uploads and connectors and keeping knowledge current, dividing the work between persistent instructions and per-request prompts, and tracing a drop in quality to the layer that changed.",
   "links": [
    [
     "▶",
     "Watch EP 06 (6 min)",
     "https://youtu.be/2yhNNgyyDO8"
    ],
    [
     "📘",
     "Full study guide",
     "read.html?doc=ccao-f/domains/05-configuration-and-knowledge.md"
    ],
    [
     "❓",
     "Worked question Q6",
     "read.html?doc=ccao-f/practice/episode-questions.md#q6--domain-5-the-weekly-report-setup"
    ],
    [
     "📘",
     "Troubleshooting study guide (stale configuration; was Domain 7)",
     "read.html?doc=ccao-f/domains/07-troubleshooting-and-optimization.md"
    ]
   ],
   "highlights": [
    "Behaviour goes in instructions, facts in knowledge, procedures in Skills, settled continuity in scoped Memory.",
    "Fence the knowledge: answer only from these sources, and say unknown otherwise.",
    "Give every connector the narrowest access the job needs, and learn where its capability ends.",
    "Configuration decays silently. Review it on a schedule; stale set-up is a maintenance problem, not a prompting one.",
    "When quality shifts, ask what changed. A layer that has not changed cannot explain a change in output."
   ],
   "remember": [
    "Rule, reference, procedure, continuity.",
    "Answer only from these sources; unknown is an answer.",
    "Narrow connectors; know their edges.",
    "Precise instructions; scheduled maintenance.",
    "What changed? Fix that layer."
   ],
   "subs": [
    {
     "title": "Project configuration",
     "w": null,
     "scope": "Configure a Project for a defined recurring use case with instructions, knowledge sources, Skills and scoped memory, choose among instruction, knowledge source and Skill for each requirement, and keep unrelated work streams isolated.",
     "short": "A Project has four places to put things: instructions for behaviour, knowledge sources for facts, Skills for procedures, and scoped memory for what the Project has settled. For each requirement ask: is it a rule, a reference or a procedure? Keep unrelated work in separate Projects.",
     "terms": [
      [
       "configuration",
       "setting Claude up in advance so every conversation starts from the right baseline"
      ],
      [
       "standing instructions",
       "Project-level rules about behaviour (tone, format, checking) that apply to every chat in it"
      ],
      [
       "knowledge base",
       "the Project's uploaded documents: policies, templates, past work"
      ],
      [
       "Skill",
       "a reusable procedure stored at account level (under Customize) and available to any Project"
      ],
      [
       "scoped Memory",
       "a Project's own memory of settled decisions and preferences, kept apart from other Projects"
      ],
      [
       "fencing the knowledge",
       "instructing Claude to answer only from the Project's materials and to say unknown otherwise"
      ],
      [
       "pairing rule",
       "many needs use two slots together, such as a citation rule in instructions and the documents in knowledge"
      ]
     ],
     "lesson": [
      "Using Claude means typing a good prompt today. Operating Claude means preparing the ground so that context, rules and procedures are waiting before anyone types, and each conversation begins from a prepared starting point. Configuration is leverage: set it up once and benefit on every conversation after. It also turns individual skill into team capability: with a well-kept set-up, colleagues asking the same thing get answers of the same standard.",
      "A Project offers four places to put things, and most of the craft is choosing the right one. Standing instructions set how Claude behaves in every chat in the Project: its tone, default formats and checking habits. The knowledge base holds facts and reference material Claude draws on without re-uploading: policies, templates, past deliverables, the brand guide. Skills hold repeatable procedures; they live at account level (under Customize, in the course's description) and are available to every Project. Scoped Memory keeps what this Project has already agreed (stakeholder names, standing preferences, earlier decisions), kept apart from your other Projects. Ask of each item: rule, reference or procedure? A stable fact goes in knowledge; an evolving record of Project decisions goes in Memory.",
      "The commonest mistake is a procedure written into the instructions or a behaviour rule dropped into the knowledge base; both make the Project harder to maintain. Many needs span two slots and work only when wired together: 'cite the source document for every factual claim' sits in the instructions, while the documents being cited sit in the knowledge base. A status-report Skill carries the procedure; the brand guide it formats against sits in knowledge.",
      "Split Projects by purpose. A consultant runs one Project per client: formal-register and cite-your-sources instructions; the client's brand guide, statement of work and recent reports in knowledge; the firm's status-report Skill reused from account level; that client's stakeholders in scoped Memory, never visible in another client's Project. On Team and Enterprise plans a Project can be shared with the engagement team so everyone works from the same baseline. Mixing contradictory material in one big Project weakens every answer it gives. And fence the knowledge: uploading files is not enough, because without an instruction Claude fills gaps from general knowledge and you cannot tell which is which. Say it: answer only from these materials, and say unknown for anything they do not cover.",
      "Isolation is part of configuration. A Project that serves two clients, or two unrelated work streams, lets each one's files and remembered details leak into the other's outputs, and no instruction reliably prevents it. One Project per purpose, with memory scoped to it, is the control."
     ],
     "tables": [
      {
       "cap": "Four slots",
       "h": [
        "Slot",
        "Holds",
        "Example",
        "Wrong home for"
       ],
       "r": [
        [
         "Standing instructions",
         "Behaviour",
         "Cite the source document for every claim; formal register; lead with a one-line headline",
         "Reference documents, long procedures"
        ],
        [
         "Knowledge base",
         "Facts and reference",
         "Brand guide, current template, last three reports",
         "Behaviour rules"
        ],
        [
         "Skill (account level)",
         "Repeatable procedure",
         "Format findings into the standard report in this order",
         "One-off instructions"
        ],
        [
         "Scoped Memory",
         "Settled continuity for this Project",
         "Stakeholder names, agreed preferences, earlier decisions",
         "Stable reference material"
        ]
       ]
      },
      {
       "cap": "Instruction, knowledge source or Skill?",
       "h": [
        "The requirement",
        "Slot",
        "Why"
       ],
       "r": [
        [
         "Always write for a non-technical reader, in British English",
         "Instruction",
         "A rule about behaviour, true in every chat"
        ],
        [
         "The current price list and the service catalogue",
         "Knowledge source",
         "Facts that change and must be replaced when they do"
        ],
        [
         "Build the monthly report: these sections, this layout, this file type",
         "Skill",
         "A multi-step procedure that must run the same way each time"
        ],
        [
         "Quote prices only from the price list; say so if an item is not on it",
         "Instruction plus knowledge source",
         "A rule and the reference it acts on"
        ]
       ]
      }
     ],
     "code": {
      "cap": "Standing instructions for a client Project (our own example)",
      "text": "You support the account team for one client. Write in a formal register and British spelling.\nAnswer only from the documents in this Project's knowledge base. If they do not cover something, say so and name what is missing.\nCite the document name and section after every factual claim.\nIf a figure is not in the documents, mark it 'unverified' rather than estimating.\nWhen brevity and completeness conflict, prefer brevity and list what you left out at the end."
     },
     "know": [
      "Operating Claude: a configured baseline so every conversation starts with the right context.",
      "Instructions = behaviour; knowledge = facts; Skills = procedures (account level, reusable); scoped Memory = continuity.",
      "Rule, reference or procedure: the test for where a need belongs.",
      "Many needs pair two slots: an instruction plus the knowledge it acts on.",
      "One Project per purpose or client; scoped Memory keeps their contexts apart.",
      "Fence the knowledge: answer only from these materials; unknown is an answer.",
      "Team and Enterprise plans can share a Project so a team works from one baseline (confirm on your plan).",
      "For each requirement choose the slot: rule to instructions, reference to a knowledge source, procedure to a Skill.",
      "Unrelated work streams get separate Projects; scoped memory keeps them apart."
     ],
     "build": [
      "Worked question Q6: the weekly report setup",
      "read.html?doc=ccao-f/practice/episode-questions.md#q6--domain-5-the-weekly-report-setup"
     ],
     "traps": [
      {
       "move": "Keep everything in one big Project so it all sits in one place",
       "why": "Contradictory material in one workspace weakens every answer. Split by purpose."
      },
      {
       "move": "Describe the multi-step report format in a paragraph of standing instructions",
       "why": "A repeatable procedure belongs in a Skill. Instructions are for behaviour rules."
      },
      {
       "move": "Upload the policy files and assume Claude will stick to them",
       "why": "Without a fence it fills gaps from general knowledge. Instruct it to answer only from the materials and say unknown."
      },
      {
       "move": "Store the brand colours and template as Memory entries",
       "why": "Stable reference material goes in the knowledge base. Memory is for settled Project decisions and preferences."
      },
      {
       "move": "Use one Project for two competing clients and separate them by careful prompting",
       "why": "Prompting is not a boundary. Separate Projects with scoped Memory keep the contexts apart."
      },
      {
       "move": "Switch Memory off for everyone to stop client details mixing",
       "why": "That loses useful continuity. Scoped Memory per Project gives continuity without crossover."
      },
      {
       "move": "Instruct Claude to prefer the uploaded documents where possible",
       "why": "A preference leaves gap-filling open, and you still cannot tell which is which. Fence it: answer only from these materials, say unknown otherwise."
      }
     ]
    },
    {
     "title": "Connector and knowledge management",
     "w": null,
     "scope": "Manage the sources a workflow needs: connect sources such as Google Drive and Gmail, weigh uploading against connecting, curate uploads, and keep connected knowledge current, relevant and free of noise.",
     "short": "Each source a workflow needs is either uploaded (a fixed copy you curate) or connected (the live source, within the access you grant). Choose by how often it changes and how much of it the job needs. Either way, keep it current, relevant and free of noise.",
     "terms": [
      [
       "connector",
       "an authorised link from Claude to an outside system such as Google Drive or Gmail"
      ],
      [
       "scope",
       "which folders, labels or records the connector can see"
      ],
      [
       "least access",
       "giving a connector only what the job needs (least privilege)"
      ],
      [
       "capability boundary",
       "what a connector can do (search, read) and cannot (send, edit)"
      ],
      [
       "vetted connector",
       "the version your organisation has approved, added through the approved path"
      ],
      [
       "superseded file",
       "an old version replaced by a newer one; remove it so Claude cannot cite it"
      ],
      [
       "upload",
       "a copy of a file placed in a chat or a Project; it stays as it was on the day you added it"
      ],
      [
       "noise",
       "irrelevant, duplicate or outdated material that Claude may still retrieve and use"
      ]
     ],
     "lesson": [
      "Connectors let Claude reach into tools you already use, for example to look up a file in Google Drive or locate a message in Gmail. Claude sees only what you authorise, and the set should be deliberate rather than everything by default. Narrow each connector to the minimum the job needs. Connecting a whole shared drive and telling Claude to ignore the irrelevant files does not work: the irrelevant files still join the search, and accuracy pays for it.",
      "Each connector can do some things and not others. A mail connector might find and read messages yet be unable to send one. Ask it for something outside its range and you may get a puzzling non-result rather than a clear refusal, and the course reports a field pattern where such failures look like bugs, get reported to the wrong team and stall. Learn each connector's boundary before you build a workflow on it, and check the current list of connectors and capabilities at support.claude.com.",
      "How you add a connector matters too. The course warns that the obvious add-connector path can lead to a public directory rather than your organisation's vetted connectors. On Team or Enterprise plans, confirm the approved path with your admin so you connect the sanctioned source and not a look-alike.",
      "Files you upload need the same discipline: up to date, on topic, one copy each. Leave three versions of a policy in place and sooner or later Claude quotes the old one. Look after it as you would a team folder: when you add a new version, remove the superseded one; label what each file is; prune what the Project no longer needs.",
      "The trade-off between uploading and connecting is named in the guide effective 7 December 2026. An upload is controlled and small but it is a snapshot: the day the source changes, the copy is wrong. A connector is always current but brings whatever the scope includes, and a wide scope means irrelevant material competes with the right document. As of 4 December 2026 the Google Workspace connectors cover Gmail, Google Calendar and Google Drive; your administrator decides which are available. Curating is ongoing work in both cases: remove what is superseded, narrow what is too wide."
     ],
     "tables": [
      {
       "cap": "Upload or connector",
       "h": [
        "",
        "Upload",
        "Connector"
       ],
       "r": [
        [
         "What Claude sees",
         "The copy you added",
         "The live source, as it is now"
        ],
        [
         "Best for",
         "A small, stable, curated reference set",
         "Documents, mail or calendar entries that change"
        ],
        [
         "Main risk",
         "Going stale without anyone noticing",
         "Too broad a scope: noise, and reach into things the job does not need"
        ],
        [
         "Your upkeep",
         "Replace superseded files; one version of each",
         "Keep the scope narrow; review what is connected"
        ]
       ]
      },
      {
       "cap": "Connector hygiene",
       "h": [
        "Decision",
        "Do",
        "Avoid"
       ],
       "r": [
        [
         "Scope",
         "Connect the specific folders or labels the job needs",
         "The whole drive or mailbox, with an instruction to ignore the rest"
        ],
        [
         "Capability",
         "Learn what it can do (search, read) and cannot (send, edit)",
         "Building a workflow on an action it does not support"
        ],
        [
         "Source",
         "Add through the organisation's vetted path",
         "A look-alike from a public directory"
        ],
        [
         "Uploaded files",
         "One current version, labelled, pruned",
         "Three versions of the same policy"
        ]
       ]
      }
     ],
     "know": [
      "Least access: narrow every connector to what the job needs.",
      "Irrelevant connected files still join the search; an instruction to ignore them does not fix it.",
      "Each connector has a capability boundary; a read-and-search mail connector does not send.",
      "Hitting a boundary can look like a bug. Know the boundary before reporting or building.",
      "Add connectors through your organisation's vetted path; confirm with your admin.",
      "Keep uploaded knowledge current: one version, labelled, superseded files removed.",
      "Stable and small: upload and curate. Changing: connect, with a narrow scope.",
      "Current, relevant, free of noise: the three tests for any knowledge a workflow uses.",
      "More material is not better grounding. Irrelevant files are retrieved too."
     ],
     "build": [
      "Worked question Q6: the weekly report setup",
      "read.html?doc=ccao-f/practice/episode-questions.md#q6--domain-5-the-weekly-report-setup"
     ],
     "traps": [
      {
       "move": "Connect the whole shared drive and tell Claude to ignore the irrelevant files",
       "why": "They still join the search and accuracy suffers. Connect only the folders the job needs."
      },
      {
       "move": "Log a defect because the mail connector does not send messages",
       "why": "Sending may be outside its capability. Check the connector's boundary first."
      },
      {
       "move": "A higher model tier will unlock sending through the connector",
       "why": "The model does not change what a connector can do. The boundary belongs to the connector."
      },
      {
       "move": "Install whichever connector the public listing shows first",
       "why": "It may not be your organisation's vetted connector. Use the approved path from your admin."
      },
      {
       "move": "Upload the new policy and keep the old versions for reference",
       "why": "Claude may cite a superseded version. Remove or clearly retire old versions."
      },
      {
       "move": "Upload a copy of the rota that changes every week and refresh it when someone remembers",
       "why": "The copy goes stale silently. Connect the live document, scoped to that folder."
      }
     ]
    },
    {
     "title": "Persistent-instruction design",
     "w": null,
     "scope": "Design persistent instructions for repeated interactions that need consistent behaviour: Project instructions and other persistent instructions, the division of labour between persistent instructions and per-request prompts, and anticipating the use cases and constraints that keep outputs uniform.",
     "short": "Persistent instructions hold what is true every time: the role, the audience, the format, the limits, the checks. The per-request prompt holds what is true this time: the task and its inputs. Write the instructions for the cases you can foresee, so two people asking on two days get the same standard.",
     "terms": [
      [
       "system-level instructions",
       "the exam guide's term for persistent instructions; in claude.ai, Project instructions"
      ],
      [
       "guardrail",
       "a standing rule that heads off a known failure, such as cite every figure or mark unverified figures"
      ],
      [
       "silent failure",
       "a vague instruction changes nothing, and no error tells you"
      ],
      [
       "precision test",
       "two different readers would interpret the instruction the same way"
      ],
      [
       "priority rule",
       "a line saying which rule wins when two collide, such as brevity over completeness"
      ],
      [
       "persistent instruction",
       "an instruction that applies to every conversation in its scope without being retyped, such as Project instructions or profile-level preferences"
      ],
      [
       "per-request prompt",
       "what you type for one task: this request, this input, this exception"
      ],
      [
       "division of labour",
       "deciding which requirements live in the persistent instructions and which are stated per request"
      ]
     ],
     "lesson": [
      "Teams keep asking whether the guardrails can be set once instead of re-typed every conversation. Standing instructions are exactly that. The exam guide calls them system-level instructions; in claude.ai they are a Project's instructions. Start with whatever you find yourself typing again and again: verification behaviours (cite the source for every claim, say you do not know rather than guess), format defaults and tone. Written once, every conversation in the Project inherits them without anyone remembering to ask.",
      "Anticipate the use cases. If the Project exists to produce client work, set its format and register in advance, so first drafts arrive nearly finished instead of needing the same corrections every time.",
      "Precision is the whole game, because vague instructions fail silently. 'Be professional' or 'make the reports good and accurate' give Claude almost nothing to act on, and quality keeps varying. 'Use a formal register, define every acronym on first use, keep paragraphs under four sentences' changes the output. 'Give the source of each figure; label any figure absent from the supplied data as unverified; begin with a one-sentence headline' makes the verification behaviour consistent and the headline appear every time. The test: would two different people read the instruction the same way?",
      "Structure helps instructions hold. Keep the role, the constraints and the output shape in separate, labelled blocks; rules packed into one long paragraph lose their middle. When two rules can collide, say which wins (brevity over completeness, or the reverse). Keep instructions about behaviour; put facts in the knowledge base and procedures in a Skill. The colleague test applies here too.",
      "Uniform output comes from anticipation. List the kinds of request the Project will get, the edge cases (missing data, a question outside its scope, a request for something the policy forbids) and the constraint that applies to each, and write those into the instructions. What is left for the per-request prompt is short. A one-off requirement written into the persistent instructions is a common fault: it quietly applies to every later conversation until someone notices."
     ],
     "tables": [
      {
       "cap": "Where does it go?",
       "h": [
        "Requirement",
        "Persistent instructions",
        "Per-request prompt"
       ],
       "r": [
        [
         "Audience, tone, house format",
         "Yes",
         ""
        ],
        [
         "Use only the attached sources; say when something is not in them",
         "Yes",
         ""
        ],
        [
         "What to do with a request outside the Project's purpose",
         "Yes",
         ""
        ],
        [
         "This week's figures and the question about them",
         "",
         "Yes"
        ],
        [
         "A one-off exception for one reader",
         "",
         "Yes"
        ]
       ]
      },
      {
       "cap": "Vague or precise",
       "h": [
        "Vague (fails silently)",
        "Precise (changes output)"
       ],
       "r": [
        [
         "Be professional.",
         "Formal register; define acronyms on first use; paragraphs under four sentences."
        ],
        [
         "Make the reports accurate.",
         "State the source of every figure; mark any figure not in the data as unverified."
        ],
        [
         "Keep status updates short.",
         "Three bullets at most (done, next, blocked), each under 20 words."
        ],
        [
         "Keep it short but thorough.",
         "Under 300 words; if something is cut, list it in a final 'Not covered' line."
        ]
       ]
      }
     ],
     "know": [
      "Put the guardrails you would otherwise re-type into standing instructions.",
      "Anticipate the deliverables: set format and register ahead of need.",
      "Vague instructions fail silently. Precise, testable ones change every output.",
      "Test: two different readers would interpret it the same way.",
      "Separate role, constraints and output shape; say which rule wins when two collide.",
      "Behaviour in instructions; facts in knowledge; procedures in Skills.",
      "System-level instructions (the guide's term) are a Project's standing instructions.",
      "Every time goes in the persistent instructions; this time goes in the prompt.",
      "Anticipate the use cases and the edge cases, and state the constraint for each.",
      "A one-off written into persistent instructions keeps applying after the one-off has passed."
     ],
     "build": [
      "Worked question Q6: the weekly report setup",
      "read.html?doc=ccao-f/practice/episode-questions.md#q6--domain-5-the-weekly-report-setup"
     ],
     "traps": [
      {
       "move": "Add a standing instruction asking for high-quality summaries",
       "why": "Too vague to change anything. Specify the structure: decisions as bullets, actions with owner and date."
      },
      {
       "move": "Write every rule into one detailed paragraph so nothing is missed",
       "why": "The middle gets lost. Separate role, constraints and format, and state priorities."
      },
      {
       "move": "Leave conflicting rules in place and let Claude balance them",
       "why": "It will balance them differently each time. Say which rule wins."
      },
      {
       "move": "Remind Claude of the citation rule at the start of each conversation",
       "why": "That is what standing instructions are for. Write it once in the Project."
      },
      {
       "move": "Paste the full style guide into the instructions",
       "why": "Reference material bloats every conversation. Put it in knowledge and point the instruction at it."
      },
      {
       "move": "Add this week's special request to the Project instructions so Claude does not miss it",
       "why": "It will apply to every later chat. Put one-off needs in the prompt and keep the instructions for what is always true."
      }
     ]
    },
    {
     "title": "Configuration lifecycle and degradation",
     "w": null,
     "scope": "Evaluate an established Claude configuration whose output quality has shifted, across instructions, knowledge freshness, Skill versions and accumulated memory, attribute the degradation to the responsible layer and restore performance.",
     "short": "When a set-up that used to work starts producing worse output, nothing is 'broken' and no error appears. Ask what changed, match the symptom to the layer (instructions, knowledge, Skill version, accumulated memory), and fix that layer.",
     "terms": [
      [
       "stale configuration",
       "instructions, files, Skills or Memory that no longer match how the team works"
      ],
      [
       "drift",
       "quality slipping gradually as the configuration falls out of date"
      ],
      [
       "review cadence",
       "a fixed schedule for checking the set-up"
      ],
      [
       "custom Skill",
       "a Skill you uploaded; unlike built-in or organisation Skills, it changes only when you re-upload it"
      ],
      [
       "Memory lifecycle",
       "review, edit or delete, export before big changes, reset when polluted"
      ],
      [
       "inform",
       "add a changed fact to the configuration once, in the right slot, instead of re-supplying it every chat"
      ],
      [
       "degradation",
       "a gradual or sudden drop in the quality of output from a configuration that used to perform"
      ],
      [
       "layer",
       "one part of the configuration: instructions, knowledge sources, Skills, or memory"
      ],
      [
       "accumulated memory",
       "details remembered over many conversations, some of which are now out of date or belong to other work"
      ]
     ],
     "lesson": [
      "Configurations are living assets, and every part drifts towards stale: rules written for how the team worked last quarter, reference files that have since been replaced, a Skill out of date, a Memory entry about someone who has left. Stale configuration degrades output quietly, with no error message. If quality is slipping and nothing obvious has changed, the review is overdue.",
      "Set a recurring review for each active Project; the course suggests monthly. Do the instructions describe how the team works today? Has every replaced document gone from knowledge? Are the right Skills switched on, and up to date? Is Memory still true? Skills change in two ways, per the course: Anthropic-built and organisation-provisioned Skills update automatically, whereas a custom Skill you uploaded stays as it is until you upload a new version. If a Skill turns out a slightly wrong format each time, fix the Skill; better prompting will not.",
      "Look after Memory as you would a live document: read it through, edit or delete stale entries, and keep an exported copy before big changes. If a Project's Memory has collected so much out-of-date material that it misleads, clear it and start again. A few correct entries beat many doubtful ones. Configuration is also additive: when a fact that matters keeps having to be re-supplied (a constraint, a preference, some background), add it explicitly to the instructions or Memory.",
      "Example of a quiet failure: a client-updates Project starts addressing a contact who left in the spring and quoting last year's service levels. The audit finds a Memory entry still naming the old contact, two versions of the service agreement in the knowledge base, and an instruction pointing at the old one by name. The fix is maintenance (correct the Memory entry, retire the old agreement, update the instruction), not a new prompt and not a bigger model.",
      "Inform is the first verb in the official skill, and it is the cheapest maintenance there is. When a fact the set-up relies on changes (a new escalation contact, a revised service-level target, a renamed product, a new template), update the configuration that day, in the one place it belongs: behaviour in the instructions, reference in knowledge, a settled preference in Memory. Correcting it in each conversation instead means every colleague using the Project gets the old version until someone notices.",
      "From 7 December 2026 this is where the 'it used to work' half of the old troubleshooting domain is tested. The reasoning has one rule: a layer that has not changed cannot explain a change in output. If the instructions were not edited and the Skill is the same version, rewriting the instructions or removing the Skill treats a healthy layer. Two symptoms at once usually mean two layers, and both are fixed. A more capable model or a higher effort level changes how well Claude reasons; it does not change whether the Project is grounded in current, correctly scoped material."
     ],
     "tables": [
      {
       "cap": "Match the symptom to the layer",
       "h": [
        "Symptom",
        "Layer",
        "Restore by"
       ],
       "r": [
        [
         "Cites a retired price list or last year's policy",
         "Knowledge freshness",
         "Replace the superseded source; keep one current version"
        ],
        [
         "Details or terms from another client or project appear",
         "Accumulated memory",
         "Review and delete the entries that do not belong; scope memory to the Project"
        ],
        [
         "The document layout or the steps changed without anyone asking",
         "Skill version",
         "Check which version is attached; update or re-upload the custom Skill"
        ],
        [
         "Behaviour changed straight after someone edited the rules",
         "Instructions",
         "Read the edit; restore or correct the instruction"
        ]
       ]
      },
      {
       "cap": "Monthly maintenance checklist",
       "h": [
        "Check",
        "Question",
        "Typical fix"
       ],
       "r": [
        [
         "Instructions",
         "Do they match the current process, names and periods?",
         "Update renamed metrics, periods, templates"
        ],
        [
         "Knowledge",
         "Any superseded or duplicate files?",
         "Remove old versions; label the current one"
        ],
        [
         "Skills",
         "Right ones enabled? Custom ones current?",
         "Re-upload updated custom Skills; disable unused ones"
        ],
        [
         "Memory",
         "Any entries stale or wrong?",
         "Edit or delete; export first; reset if badly polluted"
        ],
        [
         "Connectors",
         "Still scoped to what the job needs?",
         "Narrow or remove access"
        ]
       ]
      }
     ],
     "know": [
      "Stale configuration degrades output silently; there is no error to warn you.",
      "Review active Projects on a schedule (monthly is the course's suggestion).",
      "Built-in and organisation Skills update automatically; custom Skills change only when re-uploaded.",
      "Memory: review, edit, delete, export before big changes, reset when polluted.",
      "Something you keep re-supplying belongs in instructions or Memory.",
      "It used to work and now it does not: suspect stale configuration first.",
      "Inform: when a fact the set-up relies on changes, update the configuration that day, in the right slot.",
      "Ask what changed before changing anything.",
      "Four layers: instructions, knowledge freshness, Skill versions, accumulated memory.",
      "Unchanged layers are not the cause. Fix the layer the symptom points to.",
      "Two symptoms can mean two layers. Fix both.",
      "A bigger model or more effort does not repair stale knowledge or polluted memory."
     ],
     "build": [
      "Worked question Q8: the inconsistent answers",
      "read.html?doc=ccao-f/practice/episode-questions.md#q8--domain-1-the-inconsistent-answers"
     ],
     "traps": [
      {
       "move": "Quality slipped with no error message, so move up a model tier",
       "why": "Silent drift after it used to work points to stale configuration. Audit instructions, knowledge and Memory."
      },
      {
       "move": "Add a note asking Claude to watch out for outdated material",
       "why": "That hands your maintenance job to the model. Update or remove the stale items yourself."
      },
      {
       "move": "Remove the up-to-date files because Claude keeps mixing versions",
       "why": "Remove the superseded one, and fix the instruction and Memory that still point at it."
      },
      {
       "move": "Set up the Project once and leave it; good configuration does not need touching",
       "why": "Every part drifts. Review on a schedule."
      },
      {
       "move": "Write a new prompt each time the output goes stale",
       "why": "The cause sits in configuration, so prompts only patch it for one conversation. Fix the set-up."
      },
      {
       "move": "Start a fresh Project every month as a rule so nothing goes stale",
       "why": "Rebuilding on a timer throws away settled set-up. Audit what changed and update that."
      },
      {
       "move": "Rewrite the Project instructions with stricter rules when nobody has edited them",
       "why": "The instructions have not changed, so they cannot explain the change. Find the layer that did change."
      },
      {
       "move": "Detach the formatting Skill and prompt by hand until a new version appears",
       "why": "The Skill is unchanged and was working. Removing it adds variance and leaves the real cause in place."
      }
     ]
    }
   ]
  },
  {
   "id": "d6",
   "code": "D6",
   "title": "Responsible use, data protection and governance",
   "w": 17,
   "eps": "EP 07",
   "t": 5,
   "summary": "Governance as a working skill: classifying a proposed use as appropriate, appropriate with safeguards or inappropriate and writing down why; protecting sensitive data before it is shared, not after; and comparing how people actually use Claude with policy, then choosing the corrective action that closes the gap.",
   "links": [
    [
     "▶",
     "Watch EP 07 (6 min)",
     "https://youtu.be/p5fpyypMERM"
    ],
    [
     "📘",
     "Full study guide",
     "read.html?doc=ccao-f/domains/06-governance-risk-responsible-use.md"
    ],
    [
     "❓",
     "Worked question Q7",
     "read.html?doc=ccao-f/practice/episode-questions.md#q7--domain-6-the-launch-question"
    ]
   ],
   "highlights": [
    "Screen use cases on reversibility, consequence, the human element and accountability. Name the load-bearing one.",
    "Appropriate with human review only counts when the gate is defined: who reviews, what they check, when.",
    "Policy decides what data may enter the tool. Classify first; redact, use an approved path, or keep it out. Incognito does not make regulated data safe.",
    "A Skill is software: check its source and reach before enabling it.",
    "Protection is applied before the data is shared. Incognito, a restricted Project and deleting the chat all act after disclosure."
   ],
   "remember": [
    "Four criteria; name the load-bearing one; define the gate.",
    "Classify the data first; Incognito is not permission.",
    "A Skill is software: source, reach, fit.",
    "Check fairness; disclose when unsure; escalate what is not yours to decide.",
    "De-identify before upload, free text included.",
    "Policy gap or training gap? The fix differs."
   ],
   "subs": [
    {
     "title": "Use-case appropriateness",
     "w": null,
     "scope": "Evaluate a proposed Claude use case for task suitability, delegation limits, trust in third-party Skills and connectors, and the Anthropic Usage Policy, and classify it as appropriate, appropriate with safeguards, or inappropriate, with a documented rationale.",
     "short": "Screen each proposed use on four things: is the task suitable, does it respect delegation limits, can the Skills and connectors it relies on be trusted, and does the Anthropic Usage Policy allow it. Then classify it as appropriate, appropriate with safeguards, or inappropriate, and write down why.",
     "terms": [
      [
       "use case",
       "a proposed job for Claude, judged as a whole"
      ],
      [
       "consequence of error",
       "what a wrong output costs, and to whom"
      ],
      [
       "load-bearing criterion",
       "the one criterion that, if it changed, would move the use case into another class"
      ],
      [
       "appropriate with human review",
       "useful, but only with a defined gate: who reviews, what they check, when"
      ],
      [
       "defined gate",
       "a review step with a named reviewer, a specific check and a timing before use"
      ],
      [
       "high-risk areas",
       "areas Anthropic's usage policy singles out: legal, healthcare, insurance, finance, employment and housing, academic testing, media"
      ],
      [
       "usage policy",
       "Anthropic's rules on how Claude may be used; confirm the current text at anthropic.com"
      ],
      [
       "appropriate with safeguards",
       "the guide's name for the middle class: the use may go ahead once named controls are in place, such as a defined human review gate, de-identified data or a narrowed connector (these notes also call it appropriate with human review)"
      ],
      [
       "documented rationale",
       "a short written record of the classification, the criteria that decided it and the safeguards required"
      ],
      [
       "third-party Skill or connector",
       "one built outside your organisation or by a team that has not been through your vetting path"
      ]
     ],
     "lesson": [
      "One inappropriate use case can freeze an organisation's whole AI programme, so screen each proposal with a method, not instinct. The course reuses the Delegation criteria from Domain 4. Reversibility: if the output is wrong, can someone catch and reverse it before damage is done? Consequence of error: what does it cost if the output is wrong? Need for human creativity or empathy: does the task need judgement, relationship or care that AI cannot supply? Accountability: who answers for the outcome, and can they exercise that over an AI-produced result?",
      "The criteria interact; they are not a checklist where one failure ends the discussion. A note of sympathy to a client carries little risk and can be revised, yet because it is about a relationship, a person should write and own it. A financial summary that feeds a decision is consequential, yet appropriate when a named reviewer signs off before use, which restores reversibility and accountability. Run all four, then name the load-bearing criterion: the one that, if it changed, would move the use case into a different class. Naming it makes your call defensible to a risk reviewer; 'it feels risky' does not travel.",
      "Three classes, each with written reasons. Fully appropriate: can be undone, little harm if wrong, nothing that needs a human touch; hand it over with the usual checks (an internal FAQ drafted from approved policy). Appropriate with human review: useful, but stakes or accountability need a human gate (summarising CVs into a shortlist, with bias safeguards and the hiring manager owning the selection). Inappropriate: the consequence, irreversibility or human element means AI should not do it, and you name the human role that must (a final medical, legal or benefits determination).",
      "The middle class is the one people get wrong: they stop at the label. A real gate names three things: the reviewer (whoever is accountable, not whoever has a spare minute), the check (the particular risk, such as accuracy, fairness or policy) and the timing (before anyone uses the output). 'A support agent checks each drafted billing reply against the account record and adjusts tone before it is sent' is a gate; 'we will keep a human in the loop' is not.",
      "Anthropic's usage policy also names high-risk areas (legal, healthcare, insurance, finance, employment and housing, academic testing, media) where consumer-facing uses need a qualified person's review and disclosure that AI is involved; confirm the current wording at anthropic.com.",
      "The guide effective 7 December 2026 adds two inputs to the screen. One is trust in third-party Skills and connectors: a use case that is fine in itself becomes inappropriate, or needs safeguards, if it depends on a Skill of unknown origin or a connector with far more reach than the job needs. The other is the documented rationale. A classification nobody wrote down cannot be reviewed, repeated or challenged, and the next team will decide the same question differently.",
      "The Anthropic Usage Policy sits above your organisation's policy. It lists uses that are not allowed at all and high-risk areas where a qualified person must review and where AI involvement must be disclosed. An internal approval does not make a use that the Usage Policy forbids acceptable."
     ],
     "tables": [
      {
       "cap": "Screening criteria",
       "h": [
        "Criterion",
        "Question"
       ],
       "r": [
        [
         "Reversibility",
         "If it is wrong, can it be caught and reversed in time?"
        ],
        [
         "Consequence of error",
         "What does a wrong output cost, and to whom?"
        ],
        [
         "Human creativity or empathy",
         "Does it need judgement, relationship or care AI cannot supply?"
        ],
        [
         "Accountability",
         "Who answers for the outcome, and can they exercise it over AI output?"
        ]
       ]
      },
      {
       "cap": "Three classes (our own examples)",
       "h": [
        "Use case",
        "Class",
        "Load-bearing criterion and gate"
       ],
       "r": [
        [
         "Draft a staff FAQ from approved policy",
         "Fully appropriate",
         "Reversible, grounded; normal review"
        ],
        [
         "Summarise grant applications into a ranked longlist",
         "Appropriate with human review",
         "Accountability: the panel chair reviews every exclusion for fairness before applicants are told"
        ],
        [
         "Draft replies to customer complaints about charges",
         "Appropriate with human review",
         "Accountability: an agent checks each reply against the account before sending"
        ],
        [
         "Decide insurance claims with no one reviewing the outcome",
         "Inappropriate",
         "Irreversible consequence, non-transferable accountability: a qualified officer decides"
        ]
       ]
      }
     ],
     "know": [
      "Four criteria: reversibility, consequence of error, human creativity or empathy, accountability.",
      "Criteria interact; name the load-bearing one.",
      "Three classes: fully appropriate, appropriate with human review, inappropriate. Write the reasons.",
      "A defined gate: who reviews, what they verify, when (before use).",
      "Inappropriate cases name the human role that must own the work.",
      "High-risk areas in Anthropic's usage policy: legal, healthcare, insurance, finance, employment and housing, academic testing, media.",
      "AI drafts; a person decides wherever rights, health, money or livelihood are involved.",
      "Four inputs: task suitability, delegation limits, trust in third-party Skills and connectors, the Anthropic Usage Policy.",
      "Three classes: appropriate, appropriate with safeguards, inappropriate.",
      "Always record the rationale and the safeguards. An undocumented classification is not a control.",
      "A use is only as trustworthy as the Skills and connectors it depends on."
     ],
     "build": [
      "Worked question Q7: the launch question",
      "read.html?doc=ccao-f/practice/episode-questions.md#q7--domain-6-the-launch-question"
     ],
     "traps": [
      {
       "move": "Let Claude make the final claim decisions to clear the backlog",
       "why": "Irreversible consequence and non-transferable accountability. A qualified person makes and owns the decision."
      },
      {
       "move": "Classify it as appropriate with a human in the loop and move on",
       "why": "A label is not a gate. Name who reviews, what they check and when."
      },
      {
       "move": "It is low-stakes and reversible, so the condolence note can go out as drafted",
       "why": "The relationship element is load-bearing. A person owns that message."
      },
      {
       "move": "It is consequential, so ban the use case outright",
       "why": "Many consequential uses are fine with a defined gate. Classify; do not reflexively ban."
      },
      {
       "move": "A smarter model makes it safe to let AI decide the claims",
       "why": "Capability does not transfer accountability. The classification depends on the criteria, not the tier."
      },
      {
       "move": "It feels risky, so decline it",
       "why": "A feeling is not a reason a reviewer can test. Name the criterion that makes it inappropriate."
      },
      {
       "move": "Let it send the rejection letters unreviewed once testing shows high accuracy",
       "why": "Accuracy does not transfer accountability. Employment decisions get a qualified person's review before anything reaches a candidate."
      },
      {
       "move": "Approve the use because the task is low-risk, without looking at the third-party Skill it runs on",
       "why": "The Skill inherits the session's access. Check its source and reach first, or the classification is incomplete."
      }
     ]
    },
    {
     "title": "Data protection in practice",
     "w": null,
     "scope": "Apply data protection to work involving sensitive, confidential or regulated information: classification, redaction and anonymisation, upload judgement for code-executed analysis, and memory and incognito controls, consistent with organisational policy.",
     "short": "Classify the data before it goes anywhere. If policy allows analysis only on de-identified data, de-identify before you upload, including free-text fields. Incognito chats, memory settings and restricted Projects control retention and who sees results. None of them changes what you have already disclosed.",
     "terms": [
      [
       "data classification",
       "sorting data by sensitivity before use; here green, yellow and red"
      ],
      [
       "personal data (PII)",
       "anything that identifies a person: names, contact details, account numbers"
      ],
      [
       "regulated data",
       "data governed by law or rules, such as health, financial or government records"
      ],
      [
       "redaction",
       "removing identifiers the task does not need before upload"
      ],
      [
       "anonymisation",
       "replacing identifiers so nobody can be identified, such as Customer 1, Customer 2"
      ],
      [
       "partial redaction",
       "removing some identifiers but leaving others that still point to a person"
      ],
      [
       "approved path",
       "an entry point your organisation has confirmed for that kind of data"
      ],
      [
       "data retention",
       "how long your organisation keeps records of use; Incognito does not change it"
      ],
      [
       "de-identification",
       "removing or replacing everything that points to a person before the data is shared: names, addresses, identifiers, and identifying detail inside free text"
      ],
      [
       "free-text field",
       "a comments or notes column where people write names, roles, dates and incidents that identify someone even when the name columns are gone"
      ],
      [
       "upload judgement",
       "deciding, before a file goes into code-executed analysis, whether policy allows that data to be shared in that form"
      ]
     ],
     "lesson": [
      "Before any data enters any feature, know its sensitivity. A three-level scheme is quick enough to use every time.",
      "Green, fine to use: anything already public, data that is anonymised or aggregated, internal material approved for broad circulation. Yellow, check first: internal-only documents, anything carrying people's names or contact details, drafts about a deal or launch not yet announced. Red, out unless there is an approved route: regulated records such as health, financial or government data, passwords and keys, and anything you hold under a confidentiality agreement with another party. Unsure between two tiers? Treat it as the more sensitive until you can confirm. Your organisation's policy is the authority, and when unsure you ask before uploading.",
      "Redaction gets the analytical value without exposing the data, when the task does not depend on the identifiers. Trends across a customer list do not need the customers' names; 'Customer 1, Customer 2' loses nothing. Two failure modes. Partial redaction: take out the name but leave an account number, an unusual job title or an exact date, and in a small group the person may still be identifiable; remove every field that could point to someone. Redaction that defeats the purpose: when the analysis really depends on the sensitive details, removing them is not a fix; confirm an approved path or keep the data out.",
      "Feature controls act on the classification. Code execution runs in a sandbox and processes uploaded files there, so review what you upload before running analysis. Memory carries information across sessions, and for sensitive work that carry-over can be the problem. Incognito keeps a chat out of chat history and Memory, but per the course it still follows the organisation's data-retention policy and can appear in organisational exports: memory exclusion and data retention are separate controls. Organisation-level Memory controls differ by plan (the course describes Enterprise owners holding them and Team plans lacking them); check the current Help Center article. On Enterprise, per the course, Owners and Primary Owners can switch Memory off for the whole organisation.",
      "A frequent mistake is to switch on Incognito and treat the data as safe from then on. Incognito decides whether something is remembered, not whether the data was allowed there in the first place. For regulated data the order is fixed: first settle whether this entry point is approved for that data at all; only then decide how to handle it. Regulated work may also need outputs logged and retained the way the rules demand. If no approved, compliant path exists, stop and escalate to your admin or compliance team. No prompt instruction overrides a data rule.",
      "Entry points can differ as well. Depending on how your organisation has configured Claude, different entry points may handle data retention differently. You do not need the technical detail; you need the habit of asking before you upload when you are unsure about an entry point. Example: a team member wants to summarise a confidential acquisition memo. It is yellow: check it against policy first, and if the entry point is approved, use Incognito so it stays out of Memory and history, remembering that organisational retention still applies. If policy does not allow that entry point, the memo stays out.",
      "The order is the lesson. Protection is applied before the data is shared, because every other control acts afterwards. For code-executed analysis that means deciding at the moment of upload: the whole file goes in, so every column is disclosed whether or not the analysis uses it. Remove the columns the task does not need, replace identifiers with codes if rows must still be linked, and read the free-text columns, because a comment such as 'left after the dispute with the night-shift supervisor in Leeds' identifies someone with no name in it. Then set memory controls to suit the sensitivity of the work."
     ],
     "tables": [
      {
       "cap": "Three tiers",
       "h": [
        "Tier",
        "Examples",
        "Action"
       ],
       "r": [
        [
         "Green",
         "Published material; anonymised or aggregated data; internal documents cleared for wide sharing",
         "Use; normal review"
        ],
        [
         "Yellow",
         "Internal-only documents; names or contact details; unannounced deals or products",
         "Check policy first; redact; Incognito if it should not persist"
        ],
        [
         "Red",
         "Health, financial or government regulated data; credentials; third-party confidential material",
         "Only through a confirmed approved path; otherwise keep out and escalate"
        ]
       ]
      },
      {
       "cap": "Which control does what",
       "h": [
        "Control",
        "Does",
        "Does not"
       ],
       "r": [
        [
         "Redaction or anonymisation",
         "Removes identifiers the task does not need",
         "Make data safe if identifiers remain or the task needs them"
        ],
        [
         "Incognito",
         "Keeps the chat out of history and Memory",
         "Override organisational retention, or approve regulated data"
        ],
        [
         "Project-scoped Memory",
         "Keeps one workstream's context out of another",
         "Stop data entering the tool"
        ],
        [
         "Approved entry point",
         "Settles whether the data may be used here at all",
         "Remove the need for review of the output"
        ]
       ]
      },
      {
       "cap": "What each control actually does",
       "h": [
        "Control",
        "It does",
        "It does not"
       ],
       "r": [
        [
         "De-identify before upload",
         "Stops the identifying data being shared at all",
         "Work if identifiers are left in free-text fields"
        ],
        [
         "Incognito chat",
         "Keeps the chat out of history and memory",
         "Change what was disclosed in the chat"
        ],
        [
         "Restricted Project",
         "Limits which colleagues see the files and results",
         "Make identifiable data permitted to upload"
        ],
        [
         "Ask Claude to anonymise after upload",
         "Produces a cleaner copy",
         "Undo the disclosure: the raw data has already been shared"
        ],
        [
         "Delete the chat afterwards",
         "Removes it from your view",
         "Meet a rule that said the data should not be uploaded"
        ]
       ]
      }
     ],
     "know": [
      "Classify first: green, yellow, red. Unsure? Treat as the more sensitive tier.",
      "Organisation policy decides what may enter the tool; ask before uploading when unsure.",
      "Redact when the task does not need the identifiers; strip every identifying field.",
      "If the task needs the sensitive data, find an approved path or keep it out.",
      "Incognito: out of history and Memory; still subject to organisational retention.",
      "Regulated data: is this entry point approved? comes before how do I handle it here?",
      "No prompt instruction overrides a data rule. Escalate to compliance when unsure.",
      "Retention can differ by entry point and organisation set-up: when unsure, ask before uploading.",
      "De-identify before upload. Afterwards is too late.",
      "A file uploaded for code-executed analysis is disclosed in full, unused columns included.",
      "Free-text fields carry identifying detail. Screen or drop them.",
      "Incognito controls retention and memory, not disclosure.",
      "A restricted Project controls who sees the results, not whether the upload was allowed."
     ],
     "build": [
      "Worked question Q7: the launch question",
      "read.html?doc=ccao-f/practice/episode-questions.md#q7--domain-6-the-launch-question"
     ],
     "traps": [
      {
       "move": "Nobody outside the team will see the result, so upload the raw customer file",
       "why": "Internal use does not lift the policy. Remove or anonymise the identifiers first."
      },
      {
       "move": "Paste the records in and tell Claude in the prompt to keep them confidential",
       "why": "No prompt overrides a data rule. Check policy, then anonymise, authorise or keep it out."
      },
      {
       "move": "Use Incognito so the patient records are safe to upload",
       "why": "Incognito controls memory, not permission. Confirm an approved path for regulated data, or stop and escalate."
      },
      {
       "move": "Remove the customer names but leave account numbers so the totals still match",
       "why": "Partial redaction can still identify people. Replace every identifier the analysis does not need."
      },
      {
       "move": "Drop the project because personal data is involved",
       "why": "Over-correction. Anonymise, or use an approved path, so the work can go ahead safely."
      },
      {
       "move": "Rely on deleting the chat afterwards to meet the data policy",
       "why": "Deleting afterwards does not change what already entered the tool. Redact, or use an approved path, before upload."
      },
      {
       "move": "Upload the full file and ask Claude to anonymise it before the analysis",
       "why": "The confidential data has been shared before any protection was applied. De-identify first, then upload."
      },
      {
       "move": "Put the identifiable file in a Project restricted to the HR team",
       "why": "That limits who sees it. Policy asked for de-identified data, and the upload is still identifiable."
      },
      {
       "move": "Remove the name and address columns and leave the exit-interview comments as they are",
       "why": "Free text identifies people. Screen it or leave it out."
      }
     ]
    },
    {
     "title": "Policy, ethics and diligence",
     "w": null,
     "scope": "Compare observed usage patterns with organisational AI policy, find compliance gaps, ethical risks such as bias and transparency failures, and Diligence lapses, tell a policy gap from a training gap, and choose the corrective action that closes the gap.",
     "short": "Look at how people actually use Claude and compare it with the policy. Name what you find: a compliance gap, an ethical risk such as bias or missing disclosure, or a lapse in Diligence. Then ask whether the policy is silent (a policy gap) or people did not know or follow it (a training gap), because the fix is different.",
     "terms": [
      [
       "governance",
       "the policies and habits that keep AI use safe, legal and consistent"
      ],
      [
       "AI policy",
       "your organisation's rules on which tools, accounts and data may be used"
      ],
      [
       "usage audit",
       "comparing what people actually do with what the policy requires"
      ],
      [
       "Skill trust check",
       "source, reach and appropriateness, checked before a Skill is enabled"
      ],
      [
       "reach",
       "what a Skill could touch in the session it runs in; Skills inherit the session's access"
      ],
      [
       "least privilege",
       "grant the narrowest access that gets the job done, and revisit it when the job changes"
      ],
      [
       "bias",
       "a systematic lean that treats some people or views unfairly"
      ],
      [
       "fairness",
       "everyone held to the same standard and treated even-handedly"
      ],
      [
       "transparency",
       "being open that AI was involved"
      ],
      [
       "disclosure",
       "telling people that AI helped produce what they are reading or using"
      ],
      [
       "unreviewed exclusion",
       "people filtered out with no person looking at who was dropped"
      ],
      [
       "escalating an ethics question",
       "taking a large or high-harm question to your governance or ethics function, with your reasoning"
      ],
      [
       "policy gap",
       "the policy does not cover the situation, is unclear, or is out of date, so people cannot comply even if they try"
      ],
      [
       "training gap",
       "the policy covers the situation and people did not know it, did not understand it, or found the approved route too hard"
      ],
      [
       "Diligence lapse",
       "using or passing on AI-assisted work without the checking, disclosure or ownership the situation called for"
      ],
      [
       "corrective action",
       "the change that removes the cause of the gap, not only this instance of it"
      ]
     ],
     "lesson": [
      "Rules kept only under supervision are not governance. Risk sits between the written policy and everyday practice, and that gap grows in routine, low-visibility decisions rather than in the obvious high-stakes ones. Diligence is applying the framework every time, including on a busy Friday.",
      "Audit usage against policy periodically. Compare what the team does, or plans to do, with what the policy requires, and close the gaps you find. Example: a department head looks back over a quarter of use and finds a salary spreadsheet analysed in a personal account, a connector given the whole shared drive, and a press release published without the communications sign-off. Nobody meant harm; each was a habit slipping. The fixes are habits too: a reminder of which accounts are approved, connector scope added to the Project set-up checklist, and a sign-off step that cannot be skipped for anything public. When people route around an approved path because it is slower, fix the friction so the compliant route is the easy one; blame and blanket bans do not close the gap. Policies and features both move, so something that was within the rules in the spring may not be in the autumn: stay current with both.",
      "A Skill is software. It runs with whatever access the session it runs in already has (Skills do not ask for their own permissions) and can take actions through code execution, so one from an unknown source could mishandle data. The answer is neither blind trust nor a blanket ban but a repeatable check. Source: who published it? Anthropic-provided and organisation-approved Skills are the lower-risk start. Reach: what could it get at in the chats where you will use it, and is that in proportion to the job? Read the bundle (instructions, dependencies, files); a formatting Skill whose instructions roam beyond formatting is a red flag. Appropriateness: is it the right tool, or more capability than the job needs?",
      "Three outcomes. Enable: source, reach and fit all clear. Escalate: useful, but the source is unknown or the reach looks broad, so route it to your admin or security team. Decline: reach is clearly disproportionate or the source cannot be established. Internal does not mean vetted: a Skill from another team in your organisation may have been built with broad access for their convenience or against an older policy; confirm what it touches and why before enabling it on your data. The same least-privilege habit applies to any connector, tool or integration: grant the narrowest access that gets the job done, and revisit it when the job changes.",
      "Ethical problems rarely look like ethical problems; they turn up inside ordinary work. A summary that leans towards one group, a recommendation built on a slanted framing, an AI-assisted document presented as wholly human-written: routine outputs with ethical weight. Checking for bias, fairness and transparency belongs in normal review, not a separate ethics exercise.",
      "Bias can enter through your wording, through how the question is framed, or through patterns in the text the model generates. Wherever output affects people (recruitment, appraisals, messages aimed at particular groups), check that everyone is treated fairly and that the framing has not pushed the answer one way. The more an individual stands to lose, the more this matters. An automated screen that filters people out with no human looking at the exclusions is the sharpest case: a systematic disadvantage to some group can go undetected because nobody ever sees who was dropped. Apply the slant tells from Domain 2: one side only, the other side dismissed, a group stereotyped.",
      "Transparency: know when to disclose AI assistance. Some settings and policies require it; elsewhere Claude counts as an everyday tool like a spellchecker. What you owe depends on where you are and who is reading, and when unsure the responsible default is to disclose rather than conceal. Where people interact directly with AI output in a high-stakes area, Anthropic's usage policy expects them to be told at the start, not only if they ask; check the current policy and your own organisation's rules.",
      "Many ethical questions have no rule that settles them. Reason them through and write it down: who it affects, how it could go wrong, what treating people fairly would require, and what the situation asks you to disclose. Example: a team leader using Claude to draft references for departing staff from their own notes. The former employees and their future employers are affected; the risk is warmer wording for some people than others with the same record; fairness needs the leader to check each reference against the notes and hold everyone to one standard; the setting may call for disclosing that AI helped draft it. Conclusion: appropriate with human review and a fairness check. When the affected group is large, the potential harm significant or the question beyond your team's standing, escalate to your AI governance or ethics function with your reasoning, rather than deciding alone.",
      "The guide effective 7 December 2026 joins policy, ethics and Diligence into one skill and asks for the corrective action that closes the gap. Start from observed usage, not from the policy document: what are people actually doing, with which data, through which accounts and tools? Then classify. If the policy is silent or vague, more training cannot help, because there is nothing clear to train people on; the action is to get the policy fixed by its owner. If the policy is clear and people are not following it, rewriting it changes nothing; the action is training, a better default, or less friction on the approved route.",
      "Diligence is the fourth AI Fluency competency: you remain responsible for work you produced with Claude, for checking it, and for being open about how it was made. A lapse looks ordinary: an unchecked figure forwarded to a client, AI assistance not disclosed where the setting calls for it, a filter whose rejections nobody reviews. The corrective action is a habit or a control that stops the next one, not only an apology for this one."
     ],
     "tables": [
      {
       "cap": "Policy gap or training gap",
       "h": [
        "What you observe",
        "Kind of gap",
        "Corrective action"
       ],
       "r": [
        [
         "Staff use a new connector the policy never mentions",
         "Policy gap",
         "Raise it with the policy owner; get a ruling and update the policy"
        ],
        [
         "The policy requires disclosure to customers; half the team has never read it",
         "Training gap",
         "Brief the team, add it to onboarding, put the wording in the template"
        ],
        [
         "People use personal accounts because the approved tool is slow to get",
         "Training gap with a friction cause",
         "Fix access to the approved route as well as reminding people"
        ],
        [
         "The policy says 'use AI responsibly' and nothing about client data",
         "Policy gap",
         "Ask for a specific rule; until then treat the data as the more sensitive class"
        ],
        [
         "A screening summary consistently describes one group less favourably",
         "Ethical risk (bias)",
         "Review the outputs and the prompt; add a human check on exclusions; report it"
        ]
       ]
      },
      {
       "cap": "Skill trust check",
       "h": [
        "Check",
        "Ask",
        "Outcome if it fails"
       ],
       "r": [
        [
         "Source",
         "Who published it? Anthropic, my organisation, an unknown third party?",
         "Escalate for review; decline if the source cannot be established"
        ],
        [
         "Reach",
         "What could it touch in the sessions where it runs? Do its instructions stay on task?",
         "Escalate if broad; decline if clearly disproportionate"
        ],
        [
         "Appropriateness",
         "Is it the right tool, or more capability than needed?",
         "Choose a narrower option"
        ]
       ]
      },
      {
       "cap": "Reasoning through an ambiguous case",
       "h": [
        "Question",
        "What you are looking for"
       ],
       "r": [
        [
         "Who is affected?",
         "Individuals or groups whose outcomes the output touches"
        ],
        [
         "What could go wrong?",
         "Unfair or inconsistent treatment, hidden exclusion, misplaced trust"
        ],
        [
         "What does fair look like?",
         "A consistent standard, applied and checked by an accountable person"
        ],
        [
         "What disclosure fits?",
         "What the setting, the audience and the policy require; disclose when unsure"
        ],
        [
         "Is this mine to decide?",
         "Large population, significant harm or beyond your standing: escalate with your reasoning"
        ]
       ]
      }
     ],
     "know": [
      "Governance is a habit applied to routine decisions, not a one-time acknowledgement.",
      "Audit real usage against policy; close each gap with a habit-level fix.",
      "If people bypass the approved path because it is harder, reduce the friction of the approved path.",
      "Stay current: policies and features both change.",
      "A Skill inherits the session's access. Check source, reach and appropriateness before enabling.",
      "Enable, escalate or decline. Internal does not mean vetted.",
      "Least privilege for every connector, tool and integration.",
      "Ethical risk hides in ordinary outputs; check for it in routine review.",
      "Bias comes from the prompt, the framing or generation patterns; highest risk where stakes for individuals are highest.",
      "Filters whose exclusions no person reviews let systematic disadvantage go unseen.",
      "Disclosure depends on setting, audience and policy; when unsure, disclose.",
      "Customer-facing, high-stakes uses: tell people at the start, not only if they ask.",
      "Reason it through: affected, risks, fair outcome, disclosure. Document it.",
      "Escalate large-scale, high-harm or out-of-standing questions to the governance or ethics function.",
      "Audit what people actually do, then compare it with policy.",
      "Policy gap: the rule is missing or unclear. Fix the policy through its owner.",
      "Training gap: the rule exists and is not known or followed. Train, set defaults, reduce friction.",
      "Diligence lapse: unchecked, undisclosed or unowned AI-assisted work.",
      "Choose the action that removes the cause, not only the instance."
     ],
     "build": [
      "Worked question Q7: the launch question",
      "read.html?doc=ccao-f/practice/episode-questions.md#q7--domain-6-the-launch-question"
     ],
     "traps": [
      {
       "move": "A popular Skill with good reviews online is safe to enable on work data",
       "why": "Popularity is not a source check. The publisher is unknown to you and the Skill inherits your access: route it for review."
      },
      {
       "move": "Try the Skill on live work and switch it off if anything looks odd",
       "why": "By the time something looks odd, it has already had your session's access. Vet source and reach before enabling."
      },
      {
       "move": "It was built by another team here, so it is safe to enable",
       "why": "Internal does not mean vetted. Confirm what it reaches and that it matches current policy."
      },
      {
       "move": "The Skill only formats notes, so it can only touch notes",
       "why": "Skills run with whatever access the session has. Judge the reach, not the stated purpose."
      },
      {
       "move": "Ban all third-party Skills to remove the risk",
       "why": "A blanket ban loses useful tools. Run the trust check: enable, escalate or decline."
      },
      {
       "move": "People prefer their own AI accounts, so let them carry on as long as the work gets done",
       "why": "That is a policy gap, not a workaround. Make the approved path easier and close the gap."
      },
      {
       "move": "The policy was approved last year, so current practice must comply",
       "why": "Policies and features change. Recheck practice against the current policy."
      },
      {
       "move": "Disclose AI use only if a customer asks",
       "why": "It sounds balanced and fails the rule. Disclose at the start, and when unsure, disclose."
      },
      {
       "move": "Mention AI involvement in the terms and conditions only",
       "why": "Burying it is not disclosure. Tell people plainly when they are dealing with AI output."
      },
      {
       "move": "Pass on only the applicants the filter kept, with nobody looking at those it rejected",
       "why": "Unreviewed exclusions hide bias. A person reviews the exclusions as well as the shortlist."
      },
      {
       "move": "The output is polished and accurate, so there is no fairness issue",
       "why": "Accuracy and fairness are separate. Check how each group is treated."
      },
      {
       "move": "No policy covers this case, so go ahead as you see fit",
       "why": "Reason it through and document it; escalate if the harm or scale is large."
      },
      {
       "move": "Present the AI-assisted analysis as entirely your own work",
       "why": "Concealment undermines trust and may breach policy. Disclose AI assistance where the setting calls for it."
      },
      {
       "move": "Leave out the AI disclosure because it might lower customer trust",
       "why": "Disclosure is required, not optional. Tell people at the start; trust is lost when they find out later."
      },
      {
       "move": "Run another training session when the policy says nothing about the situation",
       "why": "People cannot be trained to follow a rule that does not exist. Close the policy gap with the policy owner."
      },
      {
       "move": "Rewrite the policy when it is already clear and people simply have not read it",
       "why": "That is a training gap. Brief people and build the rule into templates and defaults."
      }
     ]
    }
   ]
  },
  {
   "id": "technique",
   "code": "★",
   "title": "Exam technique",
   "w": null,
   "eps": "EP 00 and the bonus",
   "t": 7,
   "summary": "How to choose between two plausible answers, the five habits that resolve most scenario questions, and the distractor patterns that recur across every domain.",
   "links": [
    [
     "🎯",
     "Five exam tips",
     "read.html?doc=ccao-f/exam-tips.md"
    ],
    [
     "▶",
     "Bonus · Why people fail the CCAO-F exam (66 min)",
     "https://youtu.be/27VlyAMSqO8"
    ],
    [
     "⚠",
     "Printable traps sheet",
     "flashcards.html?track=ccao-f&mode=traps"
    ]
   ],
   "highlights": [
    "From 7 December 2026: 70 items in 120 minutes, about 1 min 43 s each. 60 are scored and 10 are unscored and unmarked, so answer every one. Each item says how many to pick.",
    "AI drafts; a person decides. Options that hand the decision itself to Claude are traps.",
    "Policy and data sensitivity outrank every clever technique.",
    "Strike the panicker and the do-nothing, compare the last two, pick the boring one."
   ],
   "subs": [
    {
     "title": "Strike, compare, pick",
     "w": null,
     "scope": "",
     "short": "Most items are workplace scenarios with four options. Strike the one that does nothing and the one that panics, then compare the last two against the question's qualifier and pick the narrower, cheaper, more boring fix.",
     "terms": [
      [
       "stem",
       "the scenario and question part of an exam item"
      ],
      [
       "qualifier",
       "the word in the stem that decides the answer: first, best, most appropriate, most efficient"
      ],
      [
       "distractor",
       "a wrong option written to look right"
      ],
      [
       "multiple-response item",
       "a question with more than one correct option; it says how many to pick"
      ],
      [
       "scaled score",
       "your result on a 100 to 1,000 scale; 720 passes"
      ]
     ],
     "lesson": [
      "Almost every item is a workplace scenario with four options. Usually one option does nothing or hands the problem to someone else, one panics (ban it, abandon it, rebuild everything), and two are plausible. Strike the first two, then read the qualifier in the stem (most appropriate, first, best, most efficient) and compare the last two against it.",
      "Of the last two, the trap usually feels diligent, thorough or impressive: a self-check, a bigger model, a full rebuild, a second reviewer. The right answer is usually narrower, cheaper and more boring: open the source, add the missing context, anonymise first, name the gate, capture the fix. The score report shows your percentage per domain; the pass is decided on the total scaled score, so do not sink five minutes into one item. Pick, flag, move on.",
      "From 7 December 2026 the exam has 70 items in the same 120 minutes, so the pace is about 1 minute 43 seconds an item, not two minutes. Sixty items count and ten are being trialled; they are not marked, so treat every item as scored. Aim to finish a first pass in about 112 minutes and keep eight for the flagged ones. The guide also says items test judgement in work scenarios and do not need recall of published figures such as prices, context-window sizes or rate limits."
     ],
     "know": [
      "Strike: do nothing, push it to someone else, defer it, ban it, rebuild everything.",
      "Read the qualifier: first step, most appropriate and most efficient point to different answers.",
      "Prefer the option that diagnoses or verifies before changing anything.",
      "Prefer the proportionate fix over the impressive one.",
      "About 1 min 43 s per item: pick, flag, return if time allows. A first pass in about 112 minutes leaves 8 for review.",
      "Multiple-response items state how many to choose: pick exactly that many.",
      "Ten of the 70 items are unscored and you cannot tell which. Give every item a real answer."
     ],
     "traps": [
      {
       "move": "Pick the option that sounds most thorough and diligent",
       "why": "Thorough at the wrong step is wrong. The right answer is usually narrower, cheaper and more boring."
      },
      {
       "move": "Pick the option with the most advanced technology",
       "why": "Complexity before evidence is a recurring distractor. Start simple."
      }
     ]
    },
    {
     "title": "Five habits",
     "w": null,
     "scope": "",
     "short": "Five habits settle most questions: a person approves anything that acts, AI drafts and people decide, escalate what is beyond the associate layer, eliminate before you compare, and put policy and data sensitivity first.",
     "terms": [
      [
       "human in the loop",
       "a named person reviews before an output acts on anyone"
      ],
      [
       "associate layer",
       "what a business user can prompt and configure; integrations and custom builds sit above it"
      ],
      [
       "escalate",
       "pass the work to the right role: a qualified reviewer, compliance, or a Claude Developer or Architect"
      ],
      [
       "data rule",
       "an organisational or legal limit on what data may enter the tool; no prompt overrides it"
      ]
     ],
     "lesson": [
      "Five habits resolve most items. A person stays in the loop for anything that acts: a decision, a customer message, a shortlist. AI drafts, you decide: options that delegate the decision itself are traps. Know when to escalate: repeated rewrites, integrations, custom tooling or a system others depend on are beyond the associate's layer, and recognising that is the tested skill. API integration, agent building and tool development go to a Claude Developer; enterprise architecture, integration design and governance at scale go to a Claude Architect. Eliminate first. And organisation policy and data sensitivity come before any clever technique: the data has to be allowed into the tool before anything else happens.",
      "The night before: run through the recap deck, redo the worked questions cold, and read your own organisation's AI usage policy so the governance items come from memory rather than instinct. Product names and plan details change; the exam is marked against its guide, and the durable judgement is what is tested."
     ],
     "know": [
      "A person approves anything that acts on people, money or customers.",
      "AI drafts; a person decides.",
      "Escalate integrations, custom tooling and systems others depend on to Developers or Architects.",
      "Eliminate two, compare two.",
      "Policy and data sensitivity first; no prompt overrides a data rule."
     ],
     "traps": [
      {
       "move": "Keep refining the prompt when the need is an integration with another system",
       "why": "Integrations and custom tooling sit above the associate layer. Escalate to a Claude Developer."
      }
     ]
    },
    {
     "title": "Distractors that recur",
     "w": null,
     "scope": "",
     "short": "The same wrong answers recur in new clothes: the self-check, the blind retry, the expensive lever first, the blanket ban, the prompt used as a control, and the label instead of a gate. Learn their shapes and strike them fast.",
     "terms": [
      [
       "self-check",
       "asking Claude to verify or rate its own answer; never verification"
      ],
      [
       "blind retry",
       "running the same request again with nothing new"
      ],
      [
       "blanket rule",
       "banning or switching off something entirely instead of managing it"
      ],
      [
       "prompt as a control",
       "relying on an instruction to Claude to enforce a data, scope or freshness rule"
      ],
      [
       "label instead of a gate",
       "saying a human is in the loop without naming who checks what, and when"
      ]
     ],
     "lesson": [
      "The same wrong answers turn up in different clothes across all six domains. Learn their shapes and you can strike them in seconds.",
      "The self-check (ask Claude to verify or rate itself). The blind retry (ask again, run it five times, average the answers). The expensive lever first (bigger model, full rebuild, new platform). The blanket rule (ban it, turn Memory off, skip the analysis). The prompt as a control (tell Claude to keep the data confidential, to ignore irrelevant files, to watch for stale material). The label instead of the gate (a human in the loop with nobody named, a disclaimer instead of review). Disclosure only on request. The whole-drive connector. Incognito as permission for regulated data. Borrowed vendor numbers. Halo delegation (it drafted well, so let it approve)."
     ],
     "know": [
      "Self-check or self-rated confidence: never verification.",
      "Retry with nothing new: a lottery ticket.",
      "Bigger model, rebuild or new platform first: the expensive lever before the cheap one.",
      "A prompt instruction as the control for data, scope or staleness: always wrong.",
      "Disclosure on request, whole-drive connectors, Incognito as permission: named traps.",
      "Halo delegation: drafting well never earns the approval step."
     ],
     "traps": [
      {
       "move": "Ask Claude to confirm its own answer",
       "why": "The same model marking its own homework. Verification means opening an authoritative source."
      },
      {
       "move": "Solve a data-policy problem with an instruction in the prompt",
       "why": "No prompt overrides policy. Anonymise, use an approved path, or keep the data out."
      }
     ]
    }
   ],
   "remember": [
    "Strike two, compare two.",
    "AI drafts, you decide.",
    "Policy first.",
    "When torn, pick the boring one."
   ]
  }
 ]
};
})();
