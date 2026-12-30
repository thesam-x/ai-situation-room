#!/usr/bin/env python3
"""Write data/site-meta.js with the current time in America/New_York.

The header stamp on index.html reads updatedAtLabel from this file
(and the version from releases.js). Call this after any markets or lab
data refresh so the stamp moves automatically.

Usage:
  python3 tools/stamp-updated-at.py
  python3 tools/stamp-updated-at.py --iso 2026-11-11T11:20-05:00 --label "Nov 11, 2026, 11:20 AM ET"
"""
from __future__ import annotations
import argparse, datetime, json
from pathlib import Path
from zoneinfo import ZoneInfo

ET = ZoneInfo("America/New_York")
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "site-meta.js"


def format_now(now: datetime.datetime) -> tuple[str, str]:
    off = now.strftime("%z")  # -0500
    iso = now.strftime("%Y-%m-%dT%H:%M") + off[:3] + ":" + off[3:]
    label = now.strftime("%b %-d, %Y, %-I:%M %p ET")
    return iso, label


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--iso", help="updatedAt value (default: now in ET, minutes precision)")
    ap.add_argument("--label", help="updatedAtLabel value (default: formatted from now, or from --iso)")
    args = ap.parse_args()
    if args.iso and args.label:
        iso, label = args.iso, args.label
    elif args.iso:
        raw = args.iso
        # accept markets-style "2026-11-11T11:20-05:00"
        try:
            now = datetime.datetime.fromisoformat(raw)
        except ValueError:
            raise SystemExit(f"could not parse --iso {raw!r}")
        if now.tzinfo is None:
            now = now.replace(tzinfo=ET)
        else:
            now = now.astimezone(ET)
        iso, label = format_now(now)
        iso = raw  # keep the caller's exact iso
        if args.label:
            label = args.label
    else:
        iso, label = format_now(datetime.datetime.now(ET))
    payload = {"updatedAt": iso, "updatedAtLabel": label}
    text = (
        "// Written by tools/stamp-updated-at.py. Do not edit by hand.\n"
        "window.AISR_SITE_META = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
    )
    OUT.write_text(text)
    print(f"wrote {OUT.relative_to(ROOT)}: {label}")


if __name__ == "__main__":
    main()
