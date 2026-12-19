---
title: QPAN Leaderboard
colorFrom: green
colorTo: yellow
sdk: docker
app_port: 7860
pinned: false
---

Shared leaderboard API for the QPAN Quiz (https://trustydev212.github.io/QPANK67/).

- `GET /api/lb/exam`, `GET /api/lb/survival`: top 50.
- `POST /api/lb`: submit a score (validated server-side).

Attach a Storage Bucket at `/data` to keep scores across restarts.
