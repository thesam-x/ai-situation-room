# Refreshing the Find my AI stack catalog

Use this on the **11 AM ET** routine run (skip at 9 PM) once v1.10 is in production, or whenever a vendor price change or a notable new tool warrants an update. This is a catalog re-check, not a redesign. Feature or layout changes still go to a preview first and wait for Sam's OK.

Canonical source: the root of this repository.

No secrets belong in this file or in the catalog.

## Files this procedure touches

| File | Role |
|---|---|
| `data/stack-tools.js` | Catalog (`window.STACK_TOOLS`) and catalog meta (`window.STACK_META`, also called catalog_meta). Edit by hand (or via a careful script). |
| `tools/check-stack-data.js` | Validator. Run after every edit. Exits non-zero if the file does not parse or a required field / date is wrong. |

Do not edit `data/ai-data.js` or `data/markets.js` here. Lab model names shown on quiz cards are read at runtime from `data/ai-data.js`, which the existing labs refresh already updates. The quiz picks up a new model automatically; you do not need to copy model names into the catalog.

## Catalog shape

`window.STACK_META` (catalog_meta):

- `updated` — `YYYY-MM-DD`, the date of this catalog re-check (even if no price changed).
- `tools_count` — integer, must equal `STACK_TOOLS.length`.
- `last_change` — `YYYY-MM-DD` of the most recent entry in any tool's `price_history`, or the same as `updated` if the catalog has never recorded a change. Do not invent a change date.
- `checkedLabel` — short footer phrase (optional to revise; leave it unless the month changes).
- `demoNote` — **must not exist in production.** It is only for the v1.10 preview.

Each tool must keep the existing fields (`id`, `name`, `vendor`, `url`, `src`, `cat`, `roles`, `tasks`, `free`, `fromUSD`, `autonomy`, `fits`, `price`, `why`, `first`, and optional `lab` / `compliance`) plus:

- `checked` — `YYYY-MM-DD`, the day this tool's pricing page (`src`) was opened and the listed price confirmed (or still "See vendor").
- `price_history` — optional array of `{date, from, to}` (`date` is `YYYY-MM-DD`; `from` / `to` are the previous and new `price` strings). Append only when the published price actually changed. Never rewrite history.

## Credible sources

Open the URL in each tool's `src` field (the vendor's own pricing or product page). If `src` redirects, follow it and, if the canonical pricing URL has changed, update `src`. Do not take prices from resellers, blogs, or memory. If the page is unavailable, leave `price` as it is, do not bump `checked`, and note the miss in the run log.

"See vendor" stays "See vendor" when there is still no public price. Do not guess a number. If a vendor that previously said "See vendor" now publishes a price, fill in `price` and `fromUSD` (lowest published paid tier per month, or `0` for a free-only product) and append a `price_history` entry (`from: "See vendor"`).

## Steps for an 11 AM catalog re-check

1. **Parse first.** From the site root:

   ```bash
   node tools/check-stack-data.js
   ```

   If this fails before you edit anything, stop and fix the file; do not layer a refresh on a broken catalog.

2. **Review each tool.** For every entry in `STACK_TOOLS`, open `src`. Compare the published plan names and starting prices with the current `price`, `fromUSD`, and `free` flags.

   - If the page matches: set `checked` to today's date (`YYYY-MM-DD`) and leave `price` / `fromUSD` / `free` alone.
   - If the published price (or free-tier flag, or "See vendor" status) changed: append `{date: "YYYY-MM-DD", from: "<old price string>", to: "<new price string>"}` to `price_history` (create the array if needed), then update `price`, `fromUSD`, and `free` to match the page, and set `checked` to today.
   - If only wording changed but the offer is the same (for example a typo fix), you may tidy `price` without a history entry; still set `checked` to today.

3. **New tools (rare).** Add a tool only when it is clearly relevant to an existing quiz role (manager, clinician, small-business owner, developer, marketing/sales, teacher/student, lawyer/finance, researcher, creator, or the general "something else" path) and has an official site plus a pricing or product page you can cite. Follow the existing field conventions. Do not add unrelated businesses or anything personal about Sam. Do not add a tool just because it is trending.

4. **Bump catalog_meta.** Set `STACK_META.updated` to today. Set `tools_count` to `STACK_TOOLS.length`. If any `price_history` entry was appended, set `last_change` to the most recent such date (should be today). Leave `last_change` alone if no published price changed.

5. **Validate.**

   ```bash
   node tools/check-stack-data.js
   ```

   Do not deploy if this exits non-zero.

6. **Stamp and deploy** with the same full-manifest production procedure as the rest of the 11 AM run (`tools/stamp-updated-at.py`, then `tools/deploy-prod.md`). Include the updated `data/stack-tools.js` in that one deployment; never deploy the catalog alone.

## Demo-only data (do not reintroduce)

The v1.10 preview copy (`site-refresh-demo`) had one made-up ChatGPT change and a `STACK_META.demoNote` so the "Price changed" chip could be shown. That data was stripped before this file was added to `site-tw`. Do not reintroduce `demo_only` history entries, a $22 ChatGPT Plus price, or `STACK_META.demoNote` into this catalog or production.

## Don'ts

- Don't invent prices, free tiers, or compliance claims.
- Don't put tokens, keys, or personal information in the catalog.
- Don't change quiz scoring, copy, or layout as part of a routine re-check.
- Don't skip the validator or deploy a partial file set.
