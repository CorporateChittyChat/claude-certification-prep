# Exam traps and repairs

## 1. 5.4 • d5–d6, sp2, q3

BUGGY — A bigger context window to fix degradation

FIXED — Write exact paths

## 2. 5.4 • sp6, q2

BUGGY — Restarting the session without saving state

FIXED — Persist state before restart

## 3. 5.4 • hook, sp2

BUGGY — Pre-loading the whole codebase structure into the initial context (practice option)

FIXED — Search on demand

## 4. 5.4 • sp5

BUGGY — Scratchpad started late, as an emergency fix

FIXED — Write on step one

## 5. 5.4 • sp4

BUGGY — Scratchpad holding summaries instead of specific names, paths and chains

FIXED — Keep class names and paths

## 6. 5.4 • ra2, q1

BUGGY — Coordinator doing all exploration itself

FIXED — Delegate discovery

## 7. 5.4 • ra5, q4

BUGGY — Subagents treated as mainly for parallelism

FIXED — Isolate context

## 8. 5.4 • ra4

BUGGY — Subagents returning raw verbose output to the coordinator

FIXED — Return only keyFindings, filePaths and classNames

## 9. 5.4 • b2, q1

BUGGY — Expecting phase 2 subagents to inherit phase 1 history (cold start)

FIXED — Inject concise summaries

## 10. 5.4 • b3, q1

BUGGY — Pasting the full transcript into every subagent

FIXED — Inject the phase objective and architecture summary only

## 11. 5.4 • c2, c5, q3

BUGGY — `/compact` only at the context limit

FIXED — Compact proactively

## 12. 5.4 • c3–c4

BUGGY — Relying on the `/compact` summary to keep details it wasn't told to keep

FIXED — Keep a separate scratchpad

## 13. 5.4 • m1–m4, q2

BUGGY — No state manifest, so a crash loses all progress

FIXED — Load nextSteps

## 14. 5.5 • v3–v6, q5

BUGGY — Automating from the aggregate accuracy

FIXED — Validate each segment

## 15. 5.5 • cs2, q5

BUGGY — Raw, uncalibrated confidence scores

FIXED — Compare predictions with labels

## 16. 5.5 • cs4–cs5, q8

BUGGY — One threshold for every field

FIXED — Choose a cutoff for each field

## 17. 5.5 • cs5, r3–r4

BUGGY — Ambiguous or contradictory sources routed by score

FIXED — Route conflicts first

## 18. 5.5 • s3, s7, q7

BUGGY — Sampling only low-confidence extractions

FIXED — Sample automated items

## 19. 5.5 • s6

BUGGY — Proportional sampling with no per-stratum minimum

FIXED — Enforce a minimum

## 20. 5.5 • pq2, q6

BUGGY — Spreading reviewer capacity evenly

FIXED — Prioritise uncertainty

## 21. 5.5 • pq3, q6

BUGGY — Reviewing in arrival order

FIXED — Use a heap

## 22. 5.5 • l1–l2

BUGGY — Reducing review before validating (jumping to step 5)

FIXED — Validate before cutting review

## 23. 5.5 • q5a

BUGGY — Practice distractors: review everything, raise to 99%, "retrain for overconfidence"

FIXED — Diagnose weak segments

## 24. 5.6 • ad1–ad3, q10

BUGGY — Synthesis paraphrasing without claim-source mappings

FIXED — Carry mappings through synthesis

## 25. 5.6 • ad5

BUGGY — Subagents returning unstructured prose

FIXED — Return structured evidence

## 26. 5.6 • ad6

BUGGY — Well-established and contested findings stated with equal confidence

FIXED — Separate contested claims

## 27. 5.6 • cn2, q9

BUGGY — Picking the most recent source in a conflict

FIXED — Keep both values

## 28. 5.6 • cn2, q9

BUGGY — Averaging conflicting values

FIXED — Annotate the disagreement

## 29. 5.6 • cn2

BUGGY — Picking the more authoritative publisher

FIXED — Compare methods

## 30. 5.6 • cn4–cn5, tg1–tg4, q11

BUGGY — Missing dates, so trends read as contradictions

FIXED — Require dates

## 31. 5.6 • f1–f2, q13

BUGGY — One uniform format for all content

FIXED — Match format to content

## 32. 5.6 • ar1–ar4, q12

BUGGY — The analysis agent resolving a conflict itself

FIXED — Escalate to the coordinator
