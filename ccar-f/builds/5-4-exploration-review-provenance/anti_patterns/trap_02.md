## 2. 5.4 • sp6, q2

BUGGY — Restarting the session without saving state

FIXED — Persist state before restart

Pseudocode

    BUGGY   restart()
    FIXED   save(state); restart(); load(state)
