#!/usr/bin/env python3
"""Refresh data/markets.js for the AI Situation Room Markets tab.

Source: Yahoo Finance public, keyless JSON endpoints (no API key, no login):
  - /v8/finance/chart/<SYM>?range=2y&interval=1d   -> price, day change %, daily closes for 7D/1M/3M/6M/1Y changes
  - /ws/fundamentals-timeseries/.../timeseries/<SYM>?type=trailingMarketCap -> latest reported market cap (+ its date)
  - /v8/finance/chart/<CCY>=X                       -> FX to convert non-USD market caps to USD for tiering
Market cap, in order (first one that returns a value wins; logged per ticker as capSrc):
  1. yahoo-timeseries  the fundamentals-timeseries trailingMarketCap above (empty for every ticker since Dec 7, 2026)
  2. yahoo-quote       backup: /v7/finance/quote?symbols=... (one batched call; needs a Yahoo cookie from fc.yahoo.com
                       plus a crumb from /v1/test/getcrumb; free, keyless). marketCap is in the listing currency.
  3. carried-forward   the cap (and its capLocal/capCcy/capDate) from the previous snapshot in api/_markets.json
                       (or data/markets.js), so a failed fetch never blanks a cap that was known before
Nothing is estimated: any value that cannot be fetched is written as null and shown as a dash.

Usage:  python3 tools/refresh-markets.py            (writes data/markets.js next to index.html)
Daily:  cron, e.g.  30 17 * * 1-5  cd /path/site-tw && python3 tools/refresh-markets.py && <deploy>
"""
from __future__ import annotations
import json, time, datetime, urllib.request, urllib.parse, urllib.error, http.cookiejar, sys
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
UNIV = json.loads((Path(__file__).parent / "markets-universe.json").read_text())
UA = {"User-Agent": "Mozilla/5.0 (compatible; ai-situation-room-refresh/1.0)"}
ET = ZoneInfo("America/New_York")

def get(url, tries=3):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20) as r:
                return json.loads(r.read().decode())
        except Exception as e:
            err = e; time.sleep(1.5 * (i + 1))
    print(f"  ! {url[:90]} -> {err}", file=sys.stderr); return None

PERIODS = [("7d", 7), ("1m", 30), ("3m", 90), ("6m", 180), ("1y", 365)]   # label key, calendar-day lookback
TOL_DAYS = 7   # the nearest close must be within this many days of the lookback date, else null (dash)

def changes(price, ts, closes, ref_ts, gmtoff=0):
    """% change from the daily close nearest to (ref - N days) to the current price; None if history is too short."""
    out, base = {}, {}
    pts = [(t, c) for t, c in zip(ts, closes) if c is not None and t is not None]
    for key, days in PERIODS:
        target = ref_ts - days * 86400
        if not price or not pts or pts[0][0] > target + TOL_DAYS * 86400:   # history starts after the lookback date
            out[key] = None; base[key] = None; continue
        t, c = min(pts, key=lambda p: abs(p[0] - target))
        if abs(t - target) > TOL_DAYS * 86400:
            out[key] = None; base[key] = None; continue
        out[key] = (price / c - 1) * 100
        base[key] = datetime.datetime.fromtimestamp(t + gmtoff, datetime.timezone.utc).strftime("%Y-%m-%d")   # exchange-local trading date
    return out, base

def chart(sym):
    # 2y of daily closes so the 1Y lookback date is always inside the window when the history exists
    j = get(f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?range=2y&interval=1d")
    try: res = j["chart"]["result"][0]
    except Exception: return None
    m = res["meta"]; raw = res.get("indicators", {}).get("quote", [{}])[0].get("close") or []
    ts = res.get("timestamp") or []
    closes = [c for c in raw if c is not None]
    price = m.get("regularMarketPrice")
    day = m.get("regularMarketChangePercent")
    if day is None and price and len(closes) >= 2: day = (price / closes[-2] - 1) * 100
    ref = m.get("regularMarketTime") or (ts[-1] if ts else int(time.time()))
    chg, base = changes(price, ts, raw, ref, m.get("gmtoffset") or 0)
    return {"name": m.get("longName") or m.get("shortName"), "price": price, "currency": m.get("currency"),
            "day_pct": day, "chg": chg, "base": base, "exchange": m.get("fullExchangeName"), "time": m.get("regularMarketTime")}

def mcap(sym):
    p2 = int(time.time()); p1 = p2 - 45 * 86400
    j = get(f"https://query1.finance.yahoo.com/ws/fundamentals-timeseries/v1/finance/timeseries/{urllib.parse.quote(sym)}?type=trailingMarketCap&period1={p1}&period2={p2}")
    try:
        pts = [p for p in j["timeseries"]["result"][0]["trailingMarketCap"] if p]
        last = pts[-1]; return {"value": last["reportedValue"]["raw"], "currency": last.get("currencyCode") or "USD", "date": last.get("asOfDate")}
    except Exception: return None

BACKUP_UA = {"User-Agent": "Mozilla/5.0 (compatible; ai-situation-room-refresh/1.0)", "Accept": "*/*"}   # Accept: application/json gets HTTP 406 from getcrumb
QUOTE_BATCH = 50   # symbols per /v7/finance/quote call

def _yahoo_quote_session():
    """Cookie jar + crumb for the Yahoo quote endpoint. Returns (opener, crumb) or (None, None)."""
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    for i in range(3):
        try:
            try: op.open(urllib.request.Request("https://fc.yahoo.com", headers=BACKUP_UA), timeout=20).read()
            except urllib.error.HTTPError: pass   # fc.yahoo.com answers 404 but still sets the cookie
            with op.open(urllib.request.Request("https://query2.finance.yahoo.com/v1/test/getcrumb", headers=BACKUP_UA), timeout=20) as r:
                crumb = r.read().decode().strip()
            if crumb and "{" not in crumb and len(crumb) < 40: return op, crumb
        except Exception as e:
            err = e
        time.sleep(1.5 * (i + 1))
    print("  ! backup market-cap source: could not get a Yahoo crumb", file=sys.stderr)
    return None, None

def quote_caps(symbols):
    """Backup market caps from Yahoo /v7/finance/quote (batched). Returns {sym: {value, currency, date}}."""
    out = {}
    op, crumb = _yahoo_quote_session()
    if not crumb: return out
    for i in range(0, len(symbols), QUOTE_BATCH):
        batch = symbols[i:i + QUOTE_BATCH]
        url = ("https://query2.finance.yahoo.com/v7/finance/quote?symbols=" + ",".join(urllib.parse.quote(x) for x in batch)
               + "&crumb=" + urllib.parse.quote(crumb))
        j = None
        for k in range(3):
            try:
                with op.open(urllib.request.Request(url, headers=BACKUP_UA), timeout=30) as r:
                    j = json.loads(r.read().decode()); break
            except Exception as e:
                err = e; time.sleep(1.5 * (k + 1))
        if j is None:
            print(f"  ! backup market-cap batch {i // QUOTE_BATCH + 1} -> {err}", file=sys.stderr); continue
        for q in ((j.get("quoteResponse") or {}).get("result") or []):
            v = q.get("marketCap")
            if not isinstance(v, (int, float)) or v <= 0: continue
            t = q.get("regularMarketTime")
            date = datetime.datetime.fromtimestamp(t + (q.get("gmtOffSetMilliseconds") or 0) / 1000, datetime.timezone.utc).strftime("%Y-%m-%d") if t else None
            out[q.get("symbol")] = {"value": float(v), "currency": q.get("currency") or "USD", "date": date}
        time.sleep(0.5)
    return out

def previous_caps():
    """Caps from the previous snapshot (api/_markets.json, else data/markets.js) for carry-forward."""
    for p in (ROOT / "api" / "_markets.json", ROOT / "data" / "markets.js"):
        try:
            txt = p.read_text()
            d = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
            return {r["t"]: r for r in d.get("rows", []) if r.get("cap") is not None}, p
        except Exception:
            continue
    return {}, None

FX = {}
def to_usd(v, ccy):
    if v is None: return None
    if not ccy or ccy == "USD": return v
    if ccy not in FX:
        c = chart(f"{ccy}=X"); FX[ccy] = c["price"] if c and c.get("price") else None   # units of ccy per 1 USD
    return v / FX[ccy] if FX.get(ccy) else None

TIERS = [(1e12, ">$1T"), (5e11, "$500B–1T"), (1e11, "$100–500B"), (5e10, "$50–100B"), (1e10, "$10–50B"), (1e9, "$1–10B"), (0, "<$1B")]
def tier(v):
    if v is None: return None
    return next(lbl for lim, lbl in TIERS if v >= lim)

PREV_CAPS, PREV_PATH = previous_caps()
SYMS = [sym for sym, _ in UNIV["tickers"]]

rows, missing, charts, primary = [], [], {}, {}
for sym, seg in UNIV["tickers"]:
    charts[sym] = chart(sym); primary[sym] = mcap(sym); time.sleep(0.25)

# backup source only for tickers the primary source left empty
need_backup = [s for s in SYMS if not primary[s]]
BACKUP = quote_caps(need_backup) if need_backup else {}
cap_sources = {"yahoo-timeseries": 0, "yahoo-quote": 0, "carried-forward": 0, "none": 0}

for sym, seg in UNIV["tickers"]:
    c = charts[sym]
    m, src = primary[sym], "yahoo-timeseries"
    cap_usd = to_usd(m["value"], m["currency"]) if m else None
    if cap_usd is None and sym in BACKUP:
        b = BACKUP[sym]; b_usd = to_usd(b["value"], b["currency"])
        if b_usd is not None: m, src, cap_usd = b, "yahoo-quote", b_usd
    prev = PREV_CAPS.get(sym)
    if cap_usd is None and prev is not None:
        m, src, cap_usd = {"value": prev.get("capLocal"), "currency": prev.get("capCcy"), "date": prev.get("capDate")}, "carried-forward", prev["cap"]
    if cap_usd is None: m, src = None, "none"
    cap_sources[src] += 1
    row = {"t": sym, "seg": seg, "name": (c or {}).get("name"), "price": (c or {}).get("price"), "ccy": (c or {}).get("currency"),
           "day": (c or {}).get("day_pct"), **{k: ((c or {}).get("chg") or {}).get(k) for k, _ in PERIODS}, "y1": ((c or {}).get("chg") or {}).get("1y"), "base": (c or {}).get("base"), "cap": cap_usd, "capLocal": m["value"] if m else None,
           "capCcy": m["currency"] if m else None, "capDate": m["date"] if m else None, "tier": tier(cap_usd),
           "ex": (c or {}).get("exchange"), "mt": (c or {}).get("time"), "note": UNIV.get("notes", {}).get(sym),
           "url": f"https://finance.yahoo.com/quote/{urllib.parse.quote(sym)}/"}
    gaps = [k for k in ("price", "day", *[k for k, _ in PERIODS], "cap") if row[k] is None]
    if gaps: missing.append({"t": sym, "missing": gaps})
    rows.append(row); print(f"{sym:10} {seg:9} price={row['price']} day={row['day'] and round(row['day'],2)} y1={row['y1'] and round(row['y1'],1)} cap={row['cap'] and round(row['cap']/1e9,1)}B {row['tier']} capsrc={src}")

now = datetime.datetime.now(ET)
us_times = [r["mt"] for r in rows if r.get("mt") and r.get("ccy") == "USD"]
mkt = datetime.datetime.fromtimestamp(max(us_times), ET) if us_times else None
out = {"asOf": now.isoformat(timespec="minutes"), "asOfLabel": now.strftime("%b %-d, %Y, %-I:%M %p ET"),
       "pricesAsOfLabel": mkt.strftime("%b %-d, %Y, %-I:%M %p ET") if mkt else None,
       "source": "Yahoo Finance (public chart and fundamentals-timeseries endpoints, delayed)" + ("; market caps: Yahoo Finance quote endpoint (backup)" if cap_sources["yahoo-quote"] else ""),
       "periods": [{"key": k, "label": k.upper(), "days": d} for k, d in PERIODS], "periodRule": f"Change from the daily close nearest to each lookback date (within {TOL_DAYS} days) to the latest price; dash if the history is shorter.",
       "segments": UNIV["segments"], "tiers": [lbl for _, lbl in TIERS], "fx": FX, "rows": rows, "missing": missing,
       "unicorns": UNIV["unicorns"], "unicornNotes": UNIV.get("unicorn_notes", [])}
# ticker list for the live-quotes function (api/quotes.js); currency lets it convert to USD
(ROOT / "api").mkdir(exist_ok=True)
(ROOT / "api" / "_markets.json").write_text(json.dumps(out, ensure_ascii=False) + "\n")   # gated copy served by /api/markets
(ROOT / "api" / "_tickers.json").write_text(json.dumps([[r["t"], r.get("ccy") or "USD"] for r in rows]) + "\n")
(ROOT / "data" / "markets.js").write_text("// Generated by tools/refresh-markets.py. Do not edit by hand.\nwindow.MARKETS = " + json.dumps(out, ensure_ascii=False, indent=0) + ";\n")
for k, _ in PERIODS: print(f"missing {k.upper()}: {sum(1 for r in rows if r[k] is None)}")
print(f"\nwrote data/markets.js: {len(rows)} tickers, {len(missing)} with gaps, as of {out['asOfLabel']}")
print("market-cap sources: " + ", ".join(f"{k}={v}" for k, v in cap_sources.items())
      + f" (carry-forward snapshot: {PREV_PATH.relative_to(ROOT) if PREV_PATH else 'none found'})")
for m in missing: print("  gap:", m)
