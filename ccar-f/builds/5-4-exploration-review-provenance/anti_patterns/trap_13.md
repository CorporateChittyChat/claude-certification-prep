## 13. 5.4 • m1–m4, q2

BUGGY — No state manifest, so a crash loses all progress

FIXED — Load nextSteps

Pseudocode

    BUGGY   restart_from_zero()
    FIXED   resume(manifest["nextSteps"][0])
