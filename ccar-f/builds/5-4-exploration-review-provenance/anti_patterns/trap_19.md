## 19. 5.5 • s6

BUGGY — Proportional sampling with no per-stratum minimum

FIXED — Enforce a minimum

Pseudocode

    BUGGY   n = round(size * .02)
    FIXED   n = min(size, max(30, round(size * .02)))
