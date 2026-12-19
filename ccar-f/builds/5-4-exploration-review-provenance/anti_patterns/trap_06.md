## 6. 5.4 • ra2, q1

BUGGY — Coordinator doing all exploration itself

FIXED — Delegate discovery

Pseudocode

    BUGGY   main.read_all()
    FIXED   main.collect(worker.search())
