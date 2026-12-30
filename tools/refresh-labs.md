# Refreshing lab data (AI Situation Room)

Use this during a routine run (twice a day, around 11 AM and 9 PM ET, alongside the Markets refresh) or whenever new lab news warrants an update. The header stamp (`vX.Y · Updated … ET`) is rewritten at the end of every successful run by `tools/stamp-updated-at.py`. Sam approved (Nov 11, 2026) the scheduled routine deploying lab-data refreshes straight to production; manual non-routine content or feature changes still go to preview first and wait for his OK.

Canonical source: the root of this repository.

## Files this procedure touches

| File | Role |
|---|---|
| `data/ai-data.js` | Canonical lab dataset (`window.AID`). Edit by hand (or via a careful script). JSON assigned to `window.AID`, no trailing comments inside the object. |
| `tools/bench-models.json` | Maps ASR model names to Epoch AI "Model version" ids for the comparable-benchmark matrix. Update when a new model is added. |
| `data/bench-matrix.js` | Generated. Do not edit by hand. Rebuild with `python3 tools/build-bench-matrix.py`. |
| `data/delivery-brief.js` | Weekly editorial brief (`window.DELIVERY_BRIEF`). Facts (dates, prices, scores, sources) must resolve from `data/ai-data.js` by lab + model name. Never type a figure here that is not in the dataset. Update `week` / `weekLabel` / `asOf` when the brief itself is rewritten. |
| `data/site-meta.js` | Header stamp (`window.AISR_SITE_META`). Written by `tools/stamp-updated-at.py`. Do not edit by hand. |
| `data/ai-data.js` → `forecast` | 3-month estimates. Open ones live in `forecast.items_by_lab`, resolved ones in `forecast.resolved`. See "Estimates" below. Checked by `node tools/check-estimates.js --strict` before every deploy. |
| `data/x-posts.js` | Optional 𝕏 panel. Only changes if a posts file is dropped next to `../data.json` and `python3 build.py` is run. Not part of the twice-daily lab pass unless new posts arrived. |

Do not edit `data/markets.js` here; that is owned by `tools/refresh-markets.py` / `tools/daily-markets-deploy.sh`.

## Scope and hard exclusions

Labs in `meta.labs_in_scope` (and only these): `openai`, `anthropic`, `google_deepmind`, `xai`, `meta`, `mistral`, `deepseek`, `alibaba_qwen`.

Never add unrelated businesses or anything personal about Sam or his other projects.

## Credible sources

Same rule as `AID.meta.methodology`:

- Official lab blogs, help centers, model cards, API docs, and investor filings.
- Epoch AI (`https://epoch.ai/benchmarks`, `https://epoch.ai/data`, the Benchmarking Hub zip used by `build-bench-matrix.py`).
- Reputable contemporaneous reporting: TechCrunch, Reuters, CNBC, Bloomberg, AP, WSJ.

If a landscape site (frontierterm.com, agix.com, wheresthe.ai, etc.) does not supply a citable primary figure, use the official or reputable-media source instead. Nothing is invented. If a figure was not found in sources reviewed on this run, mark it unknown (see below).

## Fact shape (keep these fields)

Every fact needs a date and a source URL when the value is known.

Common object:

```json
{
  "value": "…",
  "date": "2026-11-11",
  "source_url": "https://…",
  "source_name": "OpenAI",
  "note": "optional context",
  "qualifier": "reported"
}
```

- `qualifier`: set to `"reported"` when the figure comes from media and is not confirmed in an official company post. The UI renders this as **REPORTED** ("Reported by media, not confirmed by the company"). Omit `qualifier` for official sources.
- Unknown: `"value": "unknown"`, `"date": null`, `"source_url": null`, `"source_name": null`, plus a `note` explaining what was looked for and not found. The UI treats a value matching `/^unknown\b/i` as **UNKNOWN**.
- News items: `{date, headline, source_url, source_name}` and optional `qualifier` / `note`.
- Vendor/lab-card benchmarks in `labs.*.benchmarks[]`: `{model, benchmark, score, date, source_url, source_name, note?}`. Company-reported scores stay here (and surface under "Vendor-reported (not comparable)"). Independent comparable scores live in `data/bench-matrix.js`.
- Models in `labs.*.models[]`: `name`, `role`, `status`, `release_date`, and when known `api_id`, `pricing_per_million_tokens_usd`, `context_window`, `notes`.
- Economics in `labs.*.economics`: `revenue`, `latest_funding`, `valuation`, `ipo_status`, `usage_metrics`, `profitability` — each a fact object or a list of fact objects (prepend newer entries; the dashboard shows the latest by date when collapsed).
- Products / features: keep the existing field names (`name`, `status`, `date`, `source_url`, plus `note` as used today).

After adding dated items, update `AID.meta.as_of` to today's date (`YYYY-MM-DD`) and set `coverage_window.end` to the same day. Leave `coverage_window.start` at `2026-05-10` unless the window is intentionally redesigned. Timeline events stay inside that window; earlier flagship or funding context is allowed when dated.

**Month columns (automatic since Dec 11, 2026).** The "Activity per lab per month" table, the card activity strips and the Timeline tab build their month columns in the browser from today's date in America/New_York (`util.js`): every month from `coverage_window.start` through the current month, with the current month marked NOW and real counts, followed by the next 3 months as hatched estimate columns. Nothing needs editing at a month boundary; do not hard-code month lists. The forecast items in `forecast.items_by_lab` are the dataset's own estimates for its stated `horizon`; the hatched columns only place those estimates by month name and never turn them into facts.

## Steps for a routine run

1. **Scan since `AID.meta.as_of`.** For each lab, check the official blog/newsroom and Epoch, then a pass over the reputable outlets above. Record only what a source actually says.
2. **Update `data/ai-data.js`.** Add or revise models, news (newest first in `recent_news`), economics, products/features, and vendor-reported benchmarks. Mark media-only items `qualifier: "reported"`. Mark missing figures unknown; do not guess.
3. **Comparable benchmarks.** If a new model needs an Epoch row, add it to `tools/bench-models.json` (follow the existing name-mapping style). Then rebuild the matrix:

   ```bash
   python3 tools/build-bench-matrix.py
   ```

   This downloads Epoch's Benchmarking Hub zip (CC BY 4.0), writes `data/bench-matrix.js`, and fills independent columns (GPQA Diamond, OTIS Mock AIME, FrontierMath T1–3 and T4, SimpleQA Verified, ARC-AGI-2, WebDev Arena, Epoch ECI). Vendor Terminal-Bench 4.0 cells are pulled from `data/ai-data.js` and marked self-reported. No match becomes `null` (shown as n/r). Nothing is estimated.
4. **Delivery brief (optional, usually weekly).** Only rewrite `data/delivery-brief.js` when the week has changed or a model update affects delivery. Point `headlineSources` / `modelUpdates` at lab + model names that exist in the dataset. If a figure is not in the dataset, leave it to render as unknown. Since Dec 11, 2026 the file holds issue history: `window.DELIVERY_BRIEFS` (oldest first; issue #1 = Week of Nov 10, 2026, issue #2 = Week of Dec 7, 2026) and `window.DELIVERY_BRIEF` = the latest issue, which the page shows by default and the Issue switcher lists. To publish a new week, append the new issue object to `window.DELIVERY_BRIEFS` and keep earlier issues unchanged; never overwrite an old issue. `headlineSources` entries may be `{lab, model}` (model release date) or `{lab, kind: "news", match, label}` (a `recent_news` item). Check that every issue's `outlook` titles still match a current estimate (`title` or `previous_titles`) or a `forecast.resolved` title.
5. **Stamp the header time** (always, even if the pass found no new facts — the review itself is the update):

   ```bash
   python3 tools/stamp-updated-at.py
   ```

   This rewrites `data/site-meta.js` with the current America/New_York time (`updatedAt` + `updatedAtLabel`, same style as Markets: `Nov 11, 2026, 9:00 PM ET`). The stamp mechanism is unchanged: `updatedAt` (ISO, ET offset) and `updatedAtLabel` are still written the same way. Since v1.11 the page header reads `updatedAt` and shows a relative time computed live in the browser, `vX.Y · Updated X ago` (minutes / hours / days, days rounded to the nearest), re-computed every minute; the exact ET time (`updatedAtLabel`) is the stamp's hover tooltip. Nothing else needs to change in this procedure.
6. **Do not add a `releases.js` entry** unless this run also ships a product/feature change. Lab-data refreshes only move the stamp, not the version.
7. **Deploy and verify.** Build the deploy manifest with `python3 tools/build-manifest.py --src . --out /tmp/asr-upload`. Routine runs deploy to production (target production) for project ai-situation-room via the Vercel connector; for manual feature changes, deploy a preview and reassign `ai-situation-room-preview.vercel.app` instead. Verify on the deployed site:

   - `GET /` returns 200 and the header stamp shows `Updated X ago` matching the age of `updatedAt` in `data/site-meta.js` (hover shows `updatedAtLabel`).
   - `GET /data/site-meta.js` and `GET /releases.js` return 200.
   - `GET /api/markets-status` still returns 200 with the current `asOf`.

   Feature or design changes (not routine data refreshes) still need Sam's yes before production.

The Markets script (`tools/daily-markets-deploy.sh`, including the `--no-deploy` path) also calls `stamp-updated-at.py` after a successful `refresh-markets.py`, so a markets-only run moves the same header stamp.


## Estimates (3-month forecast items) and the stale check

Every run, before building or deploying, run:

```bash
node tools/check-estimates.js --strict
```

Exit 0 = nothing is past its window. Exit 1 = at least one open estimate is stale or malformed; the output lists each item and why. **Do not deploy until it exits 0.**

For each listed item, check what actually happened (official source or TechCrunch/Reuters/CNBC/Bloomberg/AP/WSJ), then do one of:

1. **It happened or clearly did not happen**: remove it from `forecast.items_by_lab.<lab>` and add it to `forecast.resolved` with `status: "resolved"`, `outcome` (`happened`, `missed` or `superseded`), `resolution` (one or two plain sentences), `resolved_date` (YYYY-MM-DD), `resolution_source_name` and `resolution_source_url`, keeping its original `title`, `estimate`, `reasoning`, `confidence`. The lab card then shows a RESOLVED line with the outcome and the source link.
2. **It is still open but the window moved**: rewrite `estimate`/`reasoning` honestly hedged, set `window_start` to today, `window_end` to the new end (the last day it can still be true or false; never earlier than today), `checked` to today, and keep the old title in `previous_titles` if you changed the title. Put past events in `reasoning`, not in `title`/`estimate` (the check reads those two for dates).
3. **You cannot support a fresh estimate**: delete it (it is better to show none than a stale one) and say so in the run report.

Also re-read every other open estimate against the items added in this run, so none contradicts newer data. Open estimates must have `window_end` (YYYY-MM-DD), `window_start`, `checked`, `related_sources`. When the forecast horizon (`forecast.horizon`, `forecast.window_end`) is less than about a month away, extend it to today + 3 months and re-validate all items. Titles referenced by `data/delivery-brief.js` (`outlook`) must stay matchable: keep the title, or put the old one in `previous_titles`, or move the item to `forecast.resolved`.
