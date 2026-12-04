# CCAR-F mock exam — 30 questions

Thirty original scenario questions across the five CCAR-F domains, weighted like the exam guide (8, 5, 6, 6, 5). Treat it as a 60-minute sitting: two minutes per question, the same pace as the real exam's 60 items in 120 minutes.

> **Original practice material written for this project. These questions are not from the real exam, and doing well here is practice, not a prediction.**

**How to sit it:** no notes, 60 minutes, write your letters down, then mark against [mock-exam-answers.md](mock-exam-answers.md). Or take it in the **[interactive player](https://certprep.cardzo.co.in/ccar-f/practice/mock-exam-player.html)**: timed, with per-domain results.

---

### Domain 1 — Agentic architecture and orchestration

**1.** A parcel-tracking support agent works for simple questions but sometimes replies only 'Let me look that up for you' and stops. Its loop ends as soon as the first content block of a response is text. Which change fixes the defect?

- A. Raise the loop's iteration limit so that longer tracking tasks have enough turns to finish their tool calls
- B. Branch on stop_reason: run the requested tools and continue on 'tool_use', and end the loop only on 'end_turn'
- C. Set tool_choice so that Claude must call a tool on every turn and can never return a plain text block first
- D. Search each reply for wording such as 'I have finished' and end the loop only when such a phrase appears

**2.** To cut token spend on long support cases, a developer changes the agent loop so that tool results older than three turns are removed from the message history before each request. Soon afterwards the agent starts repeating lookups it has already made, and some requests are rejected. What is the best correction?

- A. Replace the removed results with a short summary written by the application so that the gist is preserved
- B. Keep the removal but add an instruction telling the agent not to repeat lookups it has already performed
- C. Store the removed results on the server side of the Messages API and refer to them by their tool_use ids
- D. Keep every tool result in the history and reduce what each tool returns, using caching for the stable prefix

**3.** A multi-agent research system is asked for a report on 'causes of delay in urban bus services'. The finished report covers traffic congestion and roadworks in depth, with strong sources, and says nothing about driver shortages, vehicle breakdowns or boarding times. Logs show every subagent completed its assigned work without errors. Where should you look first?

- A. At the coordinator's decomposition, which assigned only two of the topic's areas to the research subagents
- B. At the synthesis subagent, which should have noticed the missing areas and researched them before writing
- C. At the web search subagent's queries, which were too narrow to surface the other causes of delay
- D. At the document analysis subagent's tool access, which may not have included sources on staffing and fleet

**4.** A coordinator has three subagents defined with clear descriptions, system prompts and scoped tools. In testing it never invokes any of them. Instead it writes replies such as 'I will ask the document analyst to review this' and then answers from its own knowledge. No errors are logged. What is the most likely cause?

- A. The subagents' descriptions are too similar, so the coordinator cannot decide which specialist to choose
- B. The subagents do not share the coordinator's conversation history, so it cannot hand the task to them
- C. The coordinator's allowedTools does not include 'Task', so it has no mechanism for spawning subagents
- D. The coordinator's prompt gives goals instead of a step-by-step procedure for when to call each subagent

**5.** A lender's support agent can call verify_identity, get_account and release_funds. The system prompt states that identity must be verified before any release, and includes two examples of the correct order. Monitoring shows funds released without verification in roughly 1 case in 40. The compliance team requires that this never happens. Which change meets the requirement?

- A. Move the verification rule to the top of the system prompt and add several more examples of the correct sequence
- B. Add a routing step that classifies release requests and sends them to an agent specialised in identity checks
- C. Add a nightly job that finds releases made without verification and flags them for the compliance team
- D. Block release_funds in code until verify_identity has returned a verified ID for the same customer in this session

**6.** A travel agent built with the Agent SDK uses three MCP tools. One returns departure times as Unix timestamps, one as ISO 8601 strings and one as day/month/year text with single-letter status codes. The agent sometimes swaps day and month or misreads a status. The team wants every result the model sees to follow one format. What should they implement?

- A. A hook that intercepts each outgoing tool call and rewrites its arguments into a single agreed date format
- B. A PostToolUse hook that converts each tool's result into one date and status format before the model processes it
- C. A system prompt section that documents each tool's formats so the model can convert them correctly itself
- D. A final review step in which a second model instance checks the dates in the reply before it is sent

**7.** A team asks an agent to 'add meaningful test coverage' to a ten-year-old inventory service that has no tests and no documentation. Nobody on the team knows how its modules depend on each other. Which approach to decomposing the work fits best?

- A. Write tests for each file in directory order, using the same fixed three-step prompt chain for every file
- B. Ask for all the tests in a single pass so that the agent can keep the whole service in view at once
- C. Map the structure, identify high-impact areas, make a prioritised plan and revise it as dependencies emerge
- D. Split the files evenly across parallel subagents and merge whatever tests each of them produces at the end

**8.** On Tuesday an agent analysed a 70-file billing service in a named Claude Code session; most findings rested on two tariff modules. On Wednesday a developer rewrote those two modules. On Thursday the session is resumed and the agent recommends a change that was already made and quotes a function that no longer exists. The other 68 files are unchanged. What is the most reliable way to continue?

- A. Start a new session with a structured summary of the findings that still hold, and re-analyse the two changed modules
- B. Keep the resumed session and ask the agent to read the two modules again so the new contents replace the old ones
- C. Use fork_session on the resumed session so that the new branch starts from a clean view of the two modules
- D. Start a new session with no summary and have the agent analyse all 70 files again so nothing stale remains

---

### Domain 2 — Tool design and MCP integration

**9.** A library's help agent has two tools: search_catalogue ("Searches the library") and search_loans ("Searches library records"). When a member asks "is my copy of Dune overdue?", the agent calls search_catalogue about half the time and reports that the book is available. Each agent holds only four tools. What should the team do first?

- A. Add ten worked examples to the system prompt, each pairing a member question with the tool that should handle it
- B. Add a pre-processing step that scans each message for words like "overdue" and selects the tool in code
- C. Rewrite both descriptions: what each searches, the identifiers it takes, what it returns and when to use the other
- D. Replace the two tools with a single search tool that accepts any query and decides internally which records to look in

**10.** A travel agent's find_booking tool returns an empty list both when the booking system times out and when no booking matches the reference. In production the agent retries empty lookups three times and then hands the traveller to a person, even when the traveller simply mistyped a reference. Which change addresses the root cause?

- A. Return a successful zero-count result when nothing matches, and isError: true with a transient category on a timeout
- B. Lower the retry limit from three to one so that less time is wasted before the traveller is handed to a person
- C. Add an instruction to the system prompt telling the agent never to retry a booking lookup that comes back empty
- D. Catch the timeout inside the tool and return an empty list so that the agent always receives a well-formed result

**11.** In a research pipeline, the report-writing agent returns to the coordinator every time it needs to confirm a date or a figure. That adds two or three round trips per section, and logs show most of these checks are simple lookups against sources already collected. A few need fresh searching across several sources. What is the best design?

- A. Give the writing agent the research agent's full set of search and fetch tools so it never has to ask
- B. Tell the writing agent in its prompt to batch all its checks and send them to the coordinator at the end
- C. Move the research agent's tools onto a second MCP server that both agents are connected to
- D. Give the writer a scoped verification tool for simple lookups, and route complex checks through the coordinator

**12.** A team of twelve developers wants Claude Code to reach the company's issue tracker. A maintained community MCP server exists for that tracker. Each developer has a personal access token. How should the integration be configured?

- A. Each developer adds the server to their own ~/.claude.json, so that tokens stay on their own machines
- B. Add the community server to .mcp.json and reference the token as ${TRACKER_TOKEN}, set locally by each developer
- C. Add the server to .mcp.json with a shared service token written in the file, since the repository is private
- D. Build a custom MCP server that exposes only the tracker endpoints the team uses, and commit its configuration

**13.** An engineer asks an agent to retire the function applyLegacyDiscount. The repository has several thousand files. Reading pricing/index.ts later shows the function is also re-exported as applyDiscount. The engineer needs every file that uses it and the test files for those callers. Which approach is right?

- A. Glob for *applyLegacyDiscount* to list the callers, then Read each matching file to confirm how the function is used
- B. Read every file under src so that no indirect use is missed, then list the callers and their tests from what was read
- C. Grep for the name, read the export surfaces for other names, Grep for those, then Glob for the callers' test files
- D. Grep once for applyLegacyDiscount and treat the matching files as the complete list of callers and tests

---

### Domain 3 — Claude Code configuration and workflows

**14.** A monorepo has a 900-line root CLAUDE.md covering testing, API design, deployment and three packages' own standards. Maintainers say it is hard to keep current, and the payments package keeps receiving guidance written for the mobile package. The team wants the standards to stay shared through git. Which reorganisation fits best?

- A. Move the whole file into each maintainer's ~/.claude/CLAUDE.md so that each person can trim it down to the parts they need
- B. Keep the single file, add a table of contents at the top and tell Claude to read only the section for the package in use
- C. Split it into topic files in .claude/rules/ and give each package a CLAUDE.md that uses @ imports for the standards relevant to it
- D. Turn each section into a skill, so that a developer invokes the standards they want at the start of every session

**15.** A team has a skill that surveys a module and lists every file, import and risk it finds. After it runs, Claude's later answers in the same session become vaguer, and developers notice the conversation is full of file listings. The team also wants the skill unable to change any file. Which configuration fits?

- A. Move the skill's instructions into the root CLAUDE.md so that they load once at the start of the session instead of every time the skill runs
- B. Keep the skill inline and add a line to its body telling Claude to keep the output short and not to modify any files while it runs
- C. Move the skill to ~/.claude/skills/ so that its output is kept in each developer's personal scope and away from the shared session
- D. Add context: fork so the skill runs in an isolated sub-agent context, and set allowed-tools to the read and search tools only

**16.** A repository keeps each component's Storybook file beside the component, so files ending in .stories.tsx are spread across about eighty folders. The team wants one set of story conventions applied automatically whenever one of those files is being edited, and not loaded when other files are edited. What is the most maintainable approach?

- A. Create one file in .claude/rules/ with frontmatter paths: ["**/*.stories.tsx"] that holds the story conventions
- B. Add the story conventions to the root CLAUDE.md under a 'Stories' heading and let Claude judge when the section applies
- C. Place a CLAUDE.md holding the story conventions in each of the eighty folders that contain a story file
- D. Create a /story-conventions skill that developers invoke before they start editing a story file

**17.** A team must replace its date library across 52 files. The two libraries treat time zones and immutability differently, and nobody has yet listed which modules depend on the old behaviour. How should the work be approached with Claude Code?

- A. Use direct execution, changing a few files at a time and adjusting the approach as differences between the two libraries come to light
- B. Use direct execution with one long prompt that sets out in advance exactly how every call to the old library must be rewritten
- C. Use plan mode to find the usages, map the differences and agree one replacement pattern, then apply that pattern with direct execution
- D. Start in direct execution and move to plan mode only if a file turns out to depend on the old library in an unexpected way

**18.** A developer asks Claude Code to convert log lines into a structured record. She has explained the mapping in prose three times, each time more carefully, and each run produces a slightly different field layout. She knows exactly what the record should look like. What should she do next?

- A. Ask Claude to interview her about the logging requirements before it tries the conversion again
- B. Rewrite the explanation once more, defining every field name and type in formal technical language
- C. Ask Claude to regenerate the whole converter and to think more carefully about consistency
- D. Give two or three log lines, each paired with the exact record she expects, and ask Claude to follow them

**19.** A pipeline step asks Claude Code to implement a change and then, in the same session, to review what it wrote. The reviews rarely find anything, yet human reviewers keep finding real defects in the same code. The pipeline also has trouble posting findings on the right lines, because the review arrives as free text. Which redesign addresses both problems?

- A. Keep one session, but add an instruction telling Claude to be far more critical of its own code and to answer in JSON
- B. Run the review as a separate claude -p invocation with --output-format json and a --json-schema for the findings
- C. Keep one session and switch it to a larger model, so that the review has more capacity to notice its own mistakes
- D. Run the review step three times in the same session and post whatever findings the three passes have in common

---

### Domain 4 — Prompt engineering and structured output

**20.** A team's automated pull-request reviewer covers four categories: bugs, security, test gaps and naming. About half of its naming findings are wrong, and developers have started ignoring the whole report, including security findings that are nearly always right. Adding "only report findings you are highly confident in" to the prompt changed nothing. What should the team do next?

- A. Raise the bar further by telling the model to be conservative and to report an issue only when it is certain
- B. Add a second pass in which the model scores each finding and drop every finding scored below 0.8
- C. Disable the naming category for now and rewrite its criteria with explicit triggers and code examples
- D. Move the reviewer to a more capable model while keeping the current prompt and all four categories active

**21.** An extraction prompt for building-survey reports lists every field with a detailed description. Dimensions given in tables are extracted correctly. When a report states them in a sentence, such as "the hall is roughly five metres by two", the fields come back empty. The data is in the document. What is the most effective first change?

- A. Add two to four examples showing correct extraction from narrative sentences and informal measurements, with the reasoning
- B. Add a longer instruction telling the model that dimensions may also appear in sentences and must never be left empty
- C. Mark the dimension fields as required in the schema so that the model is unable to return them empty
- D. Add an automatic retry that re-runs the same extraction prompt whenever a dimension field comes back empty

**22.** An intake service receives scanned post that may be an invoice, a delivery note or a contract. There is one extraction tool per document type, each with its own JSON schema. With the default tool_choice, about 3% of responses are a paragraph of text describing the document, which breaks the downstream loader. Which change guarantees structured output while still letting the model pick the right schema?

- A. Keep the default setting and add a system prompt line saying that every response has to be a tool call
- B. Set tool_choice to {"type": "any"} so the model must call one of the extraction tools and chooses which one
- C. Set tool_choice to force the invoice tool, because invoices are the most common document type received
- D. Drop the tools and ask for JSON in the prompt, parsing the text reply and retrying whenever parsing fails

**23.** An expense pipeline validates each extraction. Report A fails because its line items sum to 640.00 while the stated total is 700.00. Report B fails because the approver's name is missing, and the scanned report has no approver anywhere on it. Reviewer time is limited. How should the pipeline handle the two failures?

- A. Retry both with the same prompt, because output varies between runs and a second attempt may pass
- B. Send both to human review, because a validation failure means the extraction cannot be trusted
- C. Retry both, telling the model for report B to read the scan more carefully and find the approver
- D. Retry A with the document, the failed extraction and the sum error; route B to review with a null approver

**24.** A document-processing service promises customers that every uploaded contract is analysed within 36 hours. Uploads arrive throughout the day and the analysis needs no tool calls. To halve the cost, the team moves the work to the Message Batches API. How often should batches be submitted?

- A. Once every 24 hours, since each batch is processed within 24 hours of being submitted
- B. Every 8 hours, so the wait for the next batch plus a full 24-hour window stays inside 36 hours
- C. Every 12 hours, so the wait for the next batch plus a 24-hour window comes to exactly 36 hours
- D. Whenever a contract arrives, since most batches complete in well under an hour in practice

**25.** A team uses Claude to generate infrastructure templates. After generating each template, the same conversation is asked to "review the template above for security problems"; it rarely reports any, yet auditors keep finding open network rules. Which change is most likely to catch these issues?

- A. Have a second, independent instance review each template without the generating conversation's context
- B. Reword the review request in the same conversation to demand a stricter, line-by-line security check
- C. Enable extended thinking for the review turn in the same conversation so it reasons for longer
- D. Ask the same conversation to rate its confidence in the template and regenerate when the rating is low

---

### Domain 5 — Context management and reliability

**26.** An engineer has spent three hours using Claude Code to map how a payroll system calculates overtime. Early on, the agent named the exact classes and the order they call each other. Now, asked the same question, it answers that the module “uses a standard calculator-and-rules pattern” and gives a different call order from before. There are two more modules still to explore. What should the engineer do?

- A. Start a fresh session with a larger context window and ask the agent to map the overtime module again from the beginning
- B. Record key findings in a scratchpad file it re-reads, and delegate the remaining modules to summarising subagents
- C. Paste the full session transcript into a new session so that none of the earlier discovery output is lost
- D. Add an instruction telling the agent to cite specific class names and to stop describing code in general terms

**27.** An energy supplier's support agent can issue goodwill credits and rebook engineer visits. Its written policy covers credits for missed appointments. A customer writes calmly: "My neighbour's supplier pays a loyalty bonus after five years. I've been with you for seven. Can you do the same?" The policy document does not mention loyalty bonuses. What should the agent do?

- A. Explain that no loyalty bonus exists and close the request, since anything the policy does not offer is refused by default
- B. Offer a small goodwill credit instead, since the agent has that tool and the customer has been loyal for seven years
- C. Escalate to a person with a summary of the request, because the policy is silent on it and the agent cannot set policy
- D. Carry on, because the customer is calm and the agent's own confidence in handling the request is high

**28.** A coordinator sends four subagents to research a planning application. The subagent querying the land registry returns {"status": "success", "results": []}. The final report states that no covenants affect the site. Logs later show the registry API timed out on every attempt. What should the subagent have returned?

- A. A structured error: the failure was transient, the query it ran, partial results so far, and other sources to try
- B. An exception raised to the top-level handler, so that the whole research run stops and a person can restart it later
- C. A status of "registry unavailable" once its retries were exhausted, with no further detail, so the coordinator is not misled
- D. The same empty success result, with the coordinator instructed to treat every empty result from any source as suspicious

**29.** A team extracts fields from supplier invoices. Overall field accuracy on last month's audit was 96%. They plan to stop human review for every extraction where the model reports confidence above 0.9. Before doing so, which step matters most?

- A. Raise the cut-off to 0.97, so that only the extractions the model is most certain about skip human review
- B. Ask the model to explain its confidence for each field, and automate only extractions with a convincing explanation
- C. Keep reviewers on a random 10% of the low-confidence extractions to confirm the queue is being handled correctly
- D. Check accuracy by invoice type and by field, and calibrate the 0.9 threshold against a labelled validation set

**30.** A research system writes a weekly housing brief with no human step. This week one subagent returns "average rents rose 9%" and another returns "average rents rose 5%". Both come from credible bodies. Neither finding includes a date or a link. The synthesis agent currently keeps whichever figure arrived last. Which change best improves the brief?

- A. Have the synthesis agent average the two figures and add a sentence noting that estimates differ between sources
- B. Have subagents return each claim with its source, excerpt and date, and report both figures with that attribution
- C. Have the synthesis agent keep the figure from the larger organisation, since its data is more likely to be complete
- D. Pause the brief whenever two figures differ, and resume only after a researcher has decided which one is correct
