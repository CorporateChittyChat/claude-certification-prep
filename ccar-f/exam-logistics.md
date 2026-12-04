# CCAR-F exam logistics

**As of 4 December 2026**, read from Anthropic's exam guide (version 1.1, effective November 2026). These details change. Always confirm against the official certification page before booking: https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification

| | |
|---|---|
| Certification | Claude Certified Architect – Foundations (CCAR-F) |
| Items | 60 |
| Item format | Multiple choice and multiple response. Each item says how many responses to select |
| Structure | 4 scenarios, drawn at random from a bank of 6 |
| Length | 120 minutes |
| Passing score | 720 on a scale of 100 to 1,000 |
| Fee | $125 USD per attempt |
| Validity | 12 months from the date the credential is awarded |
| Delivery | Proctored by Pearson: online (OnVUE) or at a test centre |
| Language | English or Japanese, chosen when you schedule |
| Result | Pass or fail with a scaled score, plus percent correct by domain |
| Audience | Solution architects with about six months of hands-on work with the Claude API, the Agent SDK, Claude Code and MCP |

**Availability:** the exam is offered through the Anthropic Partner Academy. You sign in there and are sent on to Pearson to schedule and pay.

## Did this exam change on 7 December 2026?

No. Three exams switch guides on 7 December 2026: Associate – Foundations, Developer – Foundations and Architect – Professional. Architect – Foundations keeps its blueprint for this cycle: the same five domains, the same weights, 60 items and 120 minutes. Version 1.1 of its guide (November 2026) changed registration, identification and support wording only.

If you also plan to sit Architect – Professional, see [the CCAR-P note](../ccar-p/README.md): that exam does change.

## The five domains

| Domain | Weight | About how many of 60 |
|---|---|---|
| 1. Agentic Architecture & Orchestration | 27% | 16 |
| 2. Tool Design & MCP Integration | 18% | 11 |
| 3. Claude Code Configuration & Workflows | 20% | 12 |
| 4. Prompt Engineering & Structured Output | 20% | 12 |
| 5. Context Management & Reliability | 15% | 9 |

There are 30 task statements across the five domains. The [study notes](https://certprep.cardzo.co.in/learn.html?track=ccar-f) have one lesson per task statement.

## The six scenarios

Every question sits inside a scenario. You get four of these six, so prepare for all of them.

| Scenario | What you are building | Main domains |
|---|---|---|
| 1. Customer support resolution agent | An Agent SDK agent for returns, billing disputes and account issues, with MCP tools for customer lookup, order lookup, refunds and escalation. Target: 80% or better first-contact resolution, and knowing when to escalate | 1, 2, 5 |
| 2. Code generation with Claude Code | Claude Code in a team's daily work: custom slash commands, CLAUDE.md, plan mode versus direct execution | 3, 5 |
| 3. Multi-agent research system | A coordinator delegating to search, document analysis, synthesis and report subagents, producing cited reports | 1, 2, 5 |
| 4. Developer productivity with Claude | An Agent SDK agent that explores codebases and automates routine work with the built-in tools and MCP servers | 2, 3, 1 |
| 5. Claude Code for continuous integration | Claude Code in a CI/CD pipeline: automated review, test generation, pull request feedback, few false positives | 3, 4 |
| 6. Structured data extraction | Extraction from unstructured documents, validated with JSON schemas, with edge cases handled and downstream systems fed | 4, 5 |

## What the format means for how you study

Sixty items in 120 minutes is two minutes each. The stems are longer than the Associate exam's because each one carries production detail: a log excerpt, a percentage, a constraint. The detail is there to rule options out, so read it.

Each item offers plausible options. The wrong ones are usually real techniques used in the wrong place: a bigger model where the tool descriptions are the fault, a prompt instruction where a rule needs code, an iteration cap where the loop reads the wrong signal. That is why every lesson in this track names its traps.

720 on the scaled range means you can miss some items and still pass. Do not spend five minutes on one. Choose your best answer, flag it and move on.

## Booking, changing and retaking

- Register on the Partner Academy, confirm your exam profile, then continue to Pearson to pick online or test centre, a date and a time.
- The name on your registration must match your government photo ID exactly. You can correct it yourself once, before you confirm your profile.
- Online (OnVUE) appointments can be changed or cancelled up to one hour before. Test centre appointments need 48 hours. Later changes forfeit the fee.
- For an online sitting, run Pearson's system test on the computer and network you will actually use.
- Retakes: wait 14 days after a first failed attempt, 30 days after a second and 90 days after a third. At most four attempts in a rolling twelve months. The fee applies each time.
- Renewal: the credential lasts 12 months. Renewing on time is a free, non-proctored assessment on the Partner Academy. If it lapses, you sit the full exam again.
- Exam content is confidential. You accept a non-disclosure agreement before the exam starts. Nothing in this project reproduces exam items.

> Independent study material. Not affiliated with, endorsed by or approved by Anthropic.
