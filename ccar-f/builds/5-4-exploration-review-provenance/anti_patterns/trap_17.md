## 17. 5.5 • cs5, r3–r4

BUGGY — Ambiguous or contradictory sources routed by score

FIXED — Route conflicts first

Pseudocode

    BUGGY   accept_if_confident(x)
    FIXED   review_first(x) if ambiguous(x) else route(x)
