# CCAR-F — Claude Certified Architect – Foundations

Study material for Anthropic's architect-track Claude certification. The [CCAO-F track](../ccao-f/) is for people who use Claude at work without writing code, and the [CCDV-F track](../ccdv-f/) is for people who build with it. This one is for people who design the system: agent loops, multi-agent orchestration, tools and MCP, Claude Code for a team, structured output and reliability.

The notes follow Anthropic's exam guide: five domains and 30 task statements, one lesson per task statement. The video series covers all 30 task statements in 16 videos: the introduction, five for Domain 1, four for Domain 2 (an overview, 2.1 with 2.3, 2.2, and 2.4 with 2.5) and two each for Domains 3, 4 and 5. Every task statement has written notes, and each skill's page in the study notes links to the video that teaches it.

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic. All practice questions are original, written for this project. None are from the real exam. Exam details change; confirm the current exam guide before you book.

## What this exam tests

The foundations exams ask whether you can use Claude well. This one asks whether you can **design** with it. It assumes you have built something with Claude and run into the problems it asks about. Two people can both drive across town, but only the one who has built an engine can tell you why the car stalls.

## Where the material lives

- **Study notes:** [learn.html?track=ccar-f](https://certprep.cardzo.co.in/learn.html?track=ccar-f) — every task statement with its lesson, decision tables, what to know and the exam traps.
- **Journey:** [path.html?track=ccar-f](https://certprep.cardzo.co.in/path.html?track=ccar-f) — the lessons in order with time estimates, readiness and the completion certificate.
- **Videos:** [CCAR-F playlist](https://www.youtube.com/playlist?list=PLAn8gbZHOszE) — 16 videos, covering every task statement.
- **Exam facts:** [exam-logistics.md](exam-logistics.md) and [exam-tips.md](exam-tips.md).

## Domains, guides and videos

| Domain | Weight | Study guide | Videos |
|---|---|---|---|
| 1. Agentic Architecture & Orchestration | 27% | [01-agentic-architecture.md](domains/01-agentic-architecture.md) | Five: 1.1, 1.2, 1.3, 1.4 with 1.5, and 1.6 with 1.7 |
| 2. Tool Design & MCP Integration | 18% | [02-tool-design-and-mcp.md](domains/02-tool-design-and-mcp.md) | Four: an overview of all five task statements, 2.1 with 2.3, 2.2, and 2.4 with 2.5 |
| 3. Claude Code Configuration & Workflows | 20% | [03-claude-code-configuration.md](domains/03-claude-code-configuration.md) | Two: 3.1 to 3.3, and 3.4 to 3.6 |
| 4. Prompt Engineering & Structured Output | 20% | [04-prompt-engineering-and-structured-output.md](domains/04-prompt-engineering-and-structured-output.md) | Two: 4.1 to 4.3, and 4.4 to 4.6 |
| 5. Context Management & Reliability | 15% | [05-context-management-and-reliability.md](domains/05-context-management-and-reliability.md) | Two: 5.1 to 5.3, and 5.4 to 5.6 |

## Lessons mapped to videos

| Task statement | Lesson | Video | Build |
|---|---|---|---|
| — | Why most people fail the CCAR-F exam, and how to avoid it | [Watch (3 min)](https://youtu.be/_ZGCvPUaPEU) | — |
| 1.1 | Agentic loops | [Watch (39 min)](https://youtu.be/zWmoAmQ8yEc) | [`builds/1-1-agentic-loops/`](builds/1-1-agentic-loops/) |
| 1.2 | Multi-agent orchestration: coordinator and subagents | [Watch (31 min)](https://youtu.be/rN8Ca94FFv0) | — |
| 1.3 | Subagent invocation and context passing | [Watch (14 min)](https://youtu.be/5alGdyop_0g) | [`builds/1-3-subagent-context/`](builds/1-3-subagent-context/), with [practice questions](builds/1-3-subagent-context/practice-questions.md) |
| 1.4 | Workflow enforcement and handoff | [Watch (8 min)](https://youtu.be/hzUY5_b5FcU), shared with 1.5 | — |
| 1.5 | Agent SDK hooks: intercepting calls and normalising tool results | [Watch from 2:34](https://youtu.be/hzUY5_b5FcU?t=154), shared with 1.4 | — |
| 1.6 | Task decomposition | [Watch (11 min)](https://youtu.be/EGyku36yqec), shared with 1.7 | — |
| 1.7 | Session state, resumption and forking | [Watch from 3:58](https://youtu.be/EGyku36yqec?t=238), shared with 1.6 | — |
| 2.1 to 2.5 | Domain 2 overview: tool contracts, errors, scoping and MCP | [Watch (11 min)](https://youtu.be/LYwXRTEsmJI) | — |
| 2.1 | Tool interfaces and descriptions | [Watch (10 min)](https://youtu.be/ISqMs35FzcM), shared with 2.3 | — |
| 2.2 | Structured error responses | [Watch (8 min)](https://youtu.be/Wuv38uT2NlY) | — |
| 2.3 | Tool distribution and tool_choice | [Watch from 2:11](https://youtu.be/ISqMs35FzcM?t=131), shared with 2.1 | — |
| 2.4 | MCP servers in Claude Code and agent workflows | [Watch (12 min)](https://youtu.be/LxcBuF6cUhA), shared with 2.5 | — |
| 2.5 | Built-in tools: Read, Write, Edit, Bash, Grep, Glob | [Watch from 5:40](https://youtu.be/LxcBuF6cUhA?t=340), shared with 2.4 | — |
| 3.1 | CLAUDE.md hierarchy, scope and modular files | [Watch from the start](https://youtu.be/FsKOIbR1WzM) (26 min video, shared with 3.2 and 3.3) | — |
| 3.2 | Custom slash commands and skills | [Watch from 11:08](https://youtu.be/FsKOIbR1WzM?t=668) | — |
| 3.3 | Path-specific rules | [Watch from 16:28](https://youtu.be/FsKOIbR1WzM?t=988) | — |
| 3.4 | Plan mode or direct execution | [Watch from 1:00](https://youtu.be/0i9JsoRGhE8?t=60) (30 min video, shared with 3.5 and 3.6) | — |
| 3.5 | Iterative refinement | [Watch from 9:43](https://youtu.be/0i9JsoRGhE8?t=583) | — |
| 3.6 | Claude Code in CI/CD pipelines | [Watch from 16:23](https://youtu.be/0i9JsoRGhE8?t=983) | — |
| 4.1 | Explicit criteria | [Watch from 1:13](https://youtu.be/rsEmlAkrscM?t=73) (31 min video, shared with 4.2 and 4.3) | — |
| 4.2 | Few-shot prompting | [Watch from 10:41](https://youtu.be/rsEmlAkrscM?t=641) | — |
| 4.3 | Structured output with tool use and JSON schemas | [Watch from 19:10](https://youtu.be/rsEmlAkrscM?t=1150) | — |
| 4.4 | Validation, retry and feedback loops | [Watch from 1:01](https://youtu.be/VkVqMaKbpsM?t=61) (29 min video, shared with 4.5 and 4.6) | — |
| 4.5 | Batch processing | [Watch from 11:01](https://youtu.be/VkVqMaKbpsM?t=661) | — |
| 4.6 | Multi-instance and multi-pass review | [Watch from 18:37](https://youtu.be/VkVqMaKbpsM?t=1117) | — |
| 5.1 | Preserving context in long conversations | [Watch from 1:13](https://youtu.be/LGQWVo2pxIo?t=73) (31 min video, shared with 5.2 and 5.3) | — |
| 5.2 | Escalation and resolving ambiguity | [Watch from 12:10](https://youtu.be/LGQWVo2pxIo?t=730) | — |
| 5.3 | Error propagation across agents | [Watch from 20:20](https://youtu.be/LGQWVo2pxIo?t=1220) | — |
| 5.4 | Context in large codebase exploration | [Watch from 1:11](https://youtu.be/BgBaKGcwXkQ?t=71) (35 min video, shared with 5.5 and 5.6) | [`builds/5-4-exploration-review-provenance/`](builds/5-4-exploration-review-provenance/): Python lab and interactive quiz for 5.4 to 5.6 |
| 5.5 | Human review and confidence calibration | [Watch from 12:15](https://youtu.be/BgBaKGcwXkQ?t=735) | — |
| 5.6 | Provenance and uncertainty in synthesis | [Watch from 22:02](https://youtu.be/BgBaKGcwXkQ?t=1322) | — |

The playlist was last counted on 20 December 2026: 16 videos, each checked against its captions for the task statements and start times shown here. If a video is added or replaced, update `path-data.js`, the domain `links` and the skill's `video` in `learn-data-ccar-f.js`, and this table, then re-check the playlist total (see the repository's CLAUDE.md, step 1).

## Running the builds

Every build runs **free by default**. The builds use local examples or mocks, so you can follow along without an account or API key. See the README in each build for its offline test command.

If you want to call the real API:

- The API is billed through the **Claude Console**, separately from a claude.ai subscription. **You do not need a Pro plan for this course.** Buy a small amount of API credits instead, and set a monthly spend limit first.
- **Use Haiku only.** It is the smallest model family and plenty for learning. Confirm the exact model id on the Console's Models page on the day.
- Keep your key in `.env` (git-ignored). Never commit it or show it in a screenshot.

## How to use it

1. **Read** the task statement in the [study notes](https://certprep.cardzo.co.in/learn.html?track=ccar-f).
2. **Watch** the lesson video, and **run** the build for lessons 1.1, 1.3 and 5.4 to 5.6.
3. **Answer** the worked question for the domain before you open its reveal: [episode-questions.md](practice/episode-questions.md).
4. **Revise** with the [flashcards](https://certprep.cardzo.co.in/flashcards.html?track=ccar-f) and the traps sheet.
5. **Test yourself** with the mock exam once you have covered all five domains.

## Practice

- [Worked questions](practice/episode-questions.md) — two per domain, each with a full trap analysis.
- [Mock exam](practice/mock-exam.md) — 30 original scenario questions, weighted like the real blueprint (8, 5, 6, 6, 5). Answers and explanations in [mock-exam-answers.md](practice/mock-exam-answers.md).
- **[Interactive exam player](https://certprep.cardzo.co.in/ccar-f/practice/mock-exam-player.html)** — the same 30 questions as a timed sitting (60:00 countdown, strikethrough, flag for review, per-domain results linked to each study guide).

## A note on product facts

SDK option names, CLI flags, file locations and limits change. The notes say what the exam guide tests and add an as-of date wherever current documentation says more. Check [Anthropic's documentation](https://docs.claude.com) on the day; the design judgement is the durable part.
