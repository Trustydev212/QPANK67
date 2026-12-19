"""QPAN Quiz shared leaderboard (FastAPI, JSON file storage).

Data is written to /data (a Hugging Face Storage Bucket mounted on the Space) when it is
writable, otherwise to a temporary folder that is lost when the Space restarts.
"""
import json
import os
import re
import threading
import time
import unicodedata

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

MODES = {"exam": {"total": 30}, "survival": {"total": None}}
TOP_N = 50
MAX_PER_Q = 200          # base 100 + speed 50 + combo 50
DOUBLE_USES = 2          # x2 power-up uses in survival
RATE_SECONDS = 8


def pick_dir():
    for d in (os.environ.get("LB_DIR"), "/data", "/tmp/qpan"):
        if not d:
            continue
        try:
            os.makedirs(d, exist_ok=True)
            probe = os.path.join(d, ".probe")
            with open(probe, "w") as f:
                f.write("ok")
            os.remove(probe)
            return d
        except OSError:
            continue
    raise RuntimeError("no writable directory")


DATA_DIR = pick_dir()
PERSISTENT = DATA_DIR.startswith("/data")
lock = threading.Lock()
last_post = {}


def path(mode):
    return os.path.join(DATA_DIR, f"lb_{mode}.json")


def load(mode):
    try:
        with open(path(mode), encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, dict) else {}
    except (OSError, ValueError):
        return {}


def save(mode, data):
    tmp = path(mode) + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)
    try:
        os.replace(tmp, path(mode))
    except OSError:  # some mounted filesystems do not support rename
        with open(path(mode), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False)


def ranked(data):
    rows = list(data.values())
    rows.sort(key=lambda r: (-r["score"], -(r["correct"] / max(r["total"], 1)), r["dur"], r["ts"]))
    return rows


def clean_name(name):
    name = unicodedata.normalize("NFC", name or "")
    name = re.sub(r"[\x00-\x1f\x7f<>]", "", name)
    name = re.sub(r"\s+", " ", name).strip()
    return name


class Entry(BaseModel):
    mode: str
    pid: str
    name: str
    score: int
    correct: int
    total: int
    streak: int = 0
    dur: int = 0


app = FastAPI(title="QPAN leaderboard")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["GET", "POST"], allow_headers=["Content-Type"])


@app.get("/")
def health():
    return {"ok": True, "persistent": PERSISTENT}


@app.get("/api/lb/{mode}")
def get_board(mode: str):
    if mode not in MODES:
        raise HTTPException(404, "unknown mode")
    with lock:
        rows = ranked(load(mode))[:TOP_N]
    return {"mode": mode, "rows": rows, "updated": int(time.time() * 1000)}


@app.post("/api/lb")
def post_score(e: Entry, request: Request):
    if e.mode not in MODES:
        raise HTTPException(400, "unknown mode")
    if not re.fullmatch(r"p[a-z0-9]{6,24}", e.pid):
        raise HTTPException(400, "bad player id")
    name = clean_name(e.name)
    if not (2 <= len(name) <= 24) or not re.search(r"\w", name):
        raise HTTPException(400, "bad name")
    fixed_total = MODES[e.mode]["total"]
    if fixed_total and e.total != fixed_total:
        raise HTTPException(400, "bad total")
    if not (0 <= e.correct <= e.total <= 1000) or e.score < 0 or e.dur < 0:
        raise HTTPException(400, "bad numbers")
    max_score = e.correct * MAX_PER_Q + (DOUBLE_USES * MAX_PER_Q if e.mode == "survival" else 0)
    if e.score > max_score or (e.correct > 0 and e.score < 100) or e.streak > e.correct:
        raise HTTPException(400, "implausible score")
    if e.dur < e.correct:  # at least one second per correct answer
        raise HTTPException(400, "too fast")

    ip = (request.headers.get("x-forwarded-for") or (request.client.host if request.client else "")).split(",")[0].strip()
    now = time.time()
    key = ip + "|" + e.pid
    if now - last_post.get(key, 0) < RATE_SECONDS:
        raise HTTPException(429, "too many requests")
    last_post[key] = now
    if len(last_post) > 5000:
        for k in [k for k, t in last_post.items() if now - t > 60]:
            last_post.pop(k, None)

    row = {"pid": e.pid, "name": name, "score": e.score, "correct": e.correct, "total": e.total,
           "streak": e.streak, "dur": e.dur, "ts": int(now * 1000)}
    with lock:
        data = load(e.mode)
        prev = data.get(e.pid)
        best = False
        if prev is None or e.score > prev["score"]:
            data[e.pid] = row
            best = prev is not None
        else:
            prev["name"] = name  # keep the latest display name
        rows = ranked(data)
        if len(rows) > 500:
            rows = rows[:500]
            data = {r["pid"]: r for r in rows}
        save(e.mode, data)
    rank = next((i + 1 for i, r in enumerate(rows) if r["pid"] == e.pid), 0)
    return {"rank": rank, "best": best, "rows": rows[:TOP_N]}
