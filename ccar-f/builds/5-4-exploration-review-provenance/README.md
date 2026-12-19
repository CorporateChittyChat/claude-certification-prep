# CCAR-F 17 • Codebase exploration, human review and provenance

[Take the interactive quiz](https://certprep.cardzo.co.in/ccar-f/builds/5-4-exploration-review-provenance/Practice.html) · [Practice sheet](PRACTICE.md) · [32 exam traps and fixes](anti_patterns/README.md)

This independent ccc-studio lab covers tasks 5.4–5.6. All questions are original practice, with Q0, Q5 and Q9 adapted from lesson scenarios. No real exam questions are included.
All fixtures are made-up teaching data. Each offline agent is a teaching stand-in, not the Claude API. Use Python 3.11+ from this folder. No installation or account needed.

## 5.4 Save progress
Run the first command and inspect state/manifest.json. The next task should be the refund trace. Resume and compare SCRATCHPAD.md with the original. The attention simulation uses only the last 100 characters.

    python -m exploration.coordinator --crash-after 1
    python -m exploration.coordinator --resume
    python -m exploration.demo_degradation

## 5.5 Route fields
Inspect the three standard thresholds. Compare proportional sampling at 2% with the minimum of 30 where enough records exist. Find the high-confidence errors from the new layout. The simulated labels use rounded shares, so totals vary from the illustrated aggregate.

    python -m review.demo_new_layout

## 5.6 Protect evidence
Remove publicationDate and confirm the mapping fails. Compare growth periods. Explain why the coordinator gets both figures.

    python -m provenance.synthesis
    python -m unittest discover -v

|Term|Meaning|
|---|---|
|Manifest|Structured checkpoint|
|Stratum|Group sampled separately|
|Calibration|Observed correctness at a predicted score|
|Provenance|Claim linked to dated evidence|

## Optional paid comparison
Set an API spending limit and supply ANTHROPIC_API_KEY via the environment. Running python -m real.explore_haiku --accept-two-paid-calls requests two paid Haiku responses. Implemented, not verified with a paid call.

Checked 2026-12-20 • [Subagents](https://code.claude.com/docs/en/sub-agents) • [Commands](https://code.claude.com/docs/en/commands) • [Citations](https://platform.claude.com/docs/en/build-with-claude/citations) • [Messages](https://platform.claude.com/docs/en/api/messages/create)

Open Practice.html in a browser to answer 14 questions offline. Read expected-output.txt for worked examples. The workbook uses fictional figures. Distinct URLs alone do not establish that publishers are independent. Check authors, methods and original datasets before relying on the simplified evidence labels.
