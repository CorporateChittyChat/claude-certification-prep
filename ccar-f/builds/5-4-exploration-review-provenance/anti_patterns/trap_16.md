## 16. 5.5 • cs4–cs5, q8

BUGGY — One threshold for every field

FIXED — Choose a cutoff for each field

Pseudocode

    BUGGY   score >= 0.9
    FIXED   score >= cut[kind, field]
