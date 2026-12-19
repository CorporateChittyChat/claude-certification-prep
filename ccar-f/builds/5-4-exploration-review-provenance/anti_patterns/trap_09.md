## 9. 5.4 • b2, q1

BUGGY — Expecting phase 2 subagents to inherit phase 1 history (cold start)

FIXED — Inject concise summaries

Pseudocode

    BUGGY   spawn(task)
    FIXED   spawn(task, summary)
