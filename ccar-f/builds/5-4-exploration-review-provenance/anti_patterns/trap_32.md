## 32. 5.6 • ar1–ar4, q12

BUGGY — The analysis agent resolving a conflict itself

FIXED — Escalate to the coordinator

Pseudocode

    BUGGY   analyst.pick(values)
    FIXED   coordinator.decide(annotated_values)
