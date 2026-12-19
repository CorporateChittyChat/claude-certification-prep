## 21. 5.5 • pq3, q6

BUGGY — Reviewing in arrival order

FIXED — Use a heap

Pseudocode

    BUGGY   queue.pop(0)
    FIXED   heapq.heappop(queue)
