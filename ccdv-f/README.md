# CCDV-F — Claude Certified Developer – Foundations

Study material for Anthropic's developer-track Claude certification, written by someone who sat and passed it. Where the [CCAO-F track](../ccao-f/) is for people who use Claude at work without writing code, this one is for people who build with it: the API, agents, tools and MCP, and Claude Code.

Episode 00 covers the exam itself: format, eligibility, the eight domains and what to expect on the day. Then one domain per episode: a concept walkthrough, a hands-on build you can run yourself, and a practice question in the exam's own style. EP 10 covers prompt injection and AI security, and the wrap-up closes the series with tips and traps per domain. Twelve videos in all.

> Independent study material — not affiliated with or endorsed by Anthropic. All practice questions are original, written for this project. None are from the real exam. Exam details change; confirm the current exam guide before you book.

## From 7 December 2026

The exam guide changed on 7 December 2026 (v1.1): 70 items of which 60 are scored, the same 120 minutes, and new weights. Applications and Integration falls from 33.1% to 20%. Eval, Testing and Debugging rises from 2.6% to 10%, Claude Code from 3.1% to 8%, Agents and Workflows to 17% and Prompt and Context Engineering to 15%. The full table, the pacing and the booking rules are in [exam-logistics.md](exam-logistics.md).

The episodes still map to the same eight domains. The v1.1 guide names some topics the videos do not cover: the streaming event order, retries by error class with an idempotency guard, the Files API, Claude Managed Agents against a self-hosted harness, LLM-judge calibration, prompt-cache breakpoint placement, grounding with citations and "not found", API key handling, and choosing among a Skill, plugin, Rules file, hook, subagent or slash command. The [study notes](https://certprep.cardzo.co.in/learn.html?track=ccdv-f) cover each one, and the mock exam has a question on most of them.

## Where the material lives

- **Study notes:** [learn.html?track=ccdv-f](https://certprep.cardzo.co.in/learn.html?track=ccdv-f) — the eight domains and 24 skills of the guide that applies from 7 December 2026, split into what to know and the exam traps, each linked to its episode and build.
- **Exam facts:** [exam-logistics.md](exam-logistics.md) — format, what changed on 7 December 2026, pacing, booking and retakes.

The developer track is code-first, so its runnable material lives in its own repo:

- **Companion code:** [chittychat-studio/ccdvf-course](https://github.com/chittychat-studio/ccdvf-course) — one folder per episode, each with a README (how to run it) and, from EP 04 on, a `PRACTICE.md` with hands-on exercises and original practice questions.
- **Videos:** [CCDV-F Exam Prep playlist](https://www.youtube.com/playlist?list=PLHvgccck0QgI) — 12 videos: EP 00–10 and a wrap-up

## Episodes

| Episode | Domain | Companion code | Language | Needs an API key? |
|---|---|---|---|---|
| EP 00 | The exam: format, eligibility, the eight domains | — | — | — |
| EP 01 | Model selection and optimization | [`ep01-models`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep01-models) | Python | Yes |
| EP 02 | Agents and workflows | [`ep02-agents`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep02-agents) | TypeScript | Yes |
| EP 03 | Applications and integration, part 1: the Messages API | [`ep03-messages`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep03-messages) | Python | Yes, except `image_cost.py` |
| EP 04 | Prompt and context engineering | [`ep04-prompting`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep04-prompting) | Python | Yes, except `check_offline.py` |
| EP 05 | Tools and MCP | [`ep05-tools-mcp`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep05-tools-mcp) | TypeScript | No |
| EP 06 | Applications and integration, part 2: settings and CLAUDE.md | [`ep06-config-checker`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep06-config-checker) | TypeScript | No |
| EP 07 | Claude Code: permission modes, hooks, subagents, skills and plugins | [`ep07-guard-hook`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep07-guard-hook) | TypeScript | No |
| EP 08 | Applications and integration, part 3: requirements, the build life cycle and the seams | [`ep08-gate-checker`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep08-gate-checker) | Python | No |
| EP 09 | Eval, testing and debugging | [`ep09-failure-checker`](https://github.com/chittychat-studio/ccdvf-course/tree/main/ep09-failure-checker) | TypeScript | No |
| EP 10 | Prompt injection and AI security for Claude apps | — (no build; the lesson is applied in EP 04, 05 and 07) | — | — |
| Wrap-up | Certificate and score proof, tips and traps per domain, speed round | — | — | — |

## How to use it

1. **Read** the domain in the [study notes](https://certprep.cardzo.co.in/learn.html?track=ccdv-f).
2. **Watch** the episode for the concept and the exam trap.
3. **Run** the episode's folder in the companion repo. Keep your API key in `.env`, never in code; episodes 05–09 run without a key.
4. **Practice** with that folder's `PRACTICE.md` (EP 04 onward).
5. **Test yourself** with the mock exam below once you've covered the episodes.

## Practice

- [Mock exam](practice/mock-exam.md) — 30 original questions, one topic per episode. Answers and explanations in [mock-exam-answers.md](practice/mock-exam-answers.md).
- **[Interactive exam player](https://certprep.cardzo.co.in/ccdv-f/practice/mock-exam-player.html)** — the same 30 questions as a timed exam simulator (60:00 countdown, strikethrough, flag-for-review, per-topic results with links to each episode's code). Opens in the browser; nothing to install. ([source](practice/mock-exam-player.html))

## A note on product facts

Model ids, prices and limits are deliberately not hard-coded in the companion code — they change. Read them from [Anthropic's documentation](https://docs.claude.com) on the day you run each build.
