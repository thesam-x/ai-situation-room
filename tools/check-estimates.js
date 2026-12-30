#!/usr/bin/env node
/*
 * Stale-estimate check for AI Situation Room.
 *
 *   node tools/check-estimates.js            # check data/ai-data.js against today's date in America/New_York
 *   node tools/check-estimates.js --today 2027-01-20     # pretend it is another day (testing)
 *   node tools/check-estimates.js --strict   # text-date warnings also fail
 *   node tools/check-estimates.js --json     # machine-readable result
 *   node tools/check-estimates.js --file path/to/ai-data.js
 *
 * Exit code 0 = no open estimate is past its window. Exit code 1 = at least one stale or malformed
 * estimate. Do NOT deploy while it exits 1; resolve or update the listed items first (see tools/refresh-labs.md).
 *
 * What it checks (D.forecast in data/ai-data.js):
 *  ERROR  forecast horizon / window_end already passed
 *  ERROR  an open item (D.forecast.items_by_lab) has no window_end, or window_end is before today (ET)
 *  ERROR  an item's own horizon string ends before today
 *  ERROR  a resolved item (D.forecast.resolved) lacks outcome, resolved_date, resolution or a source URL
 *  WARN   a date written in an open item's title/estimate is before today (explicit dates, "Month D",
 *         or "late/mid/early Month"; months with no year are read as the next occurrence after the item's
 *         window_start). Review these: past events belong in `reasoning`, or the item should be resolved.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const STRICT = args.includes('--strict'), JSON_OUT = args.includes('--json');
const FILE = opt('--file') || path.join(__dirname, '..', 'data', 'ai-data.js');
const etToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const TODAY = opt('--today') || etToday();
if (!/^\d{4}-\d{2}-\d{2}$/.test(TODAY)) { console.error('bad --today'); process.exit(2); }

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(FILE, 'utf8'), sandbox, { filename: FILE });
const D = sandbox.window.AID;
if (!D || !D.forecast) { console.error('no forecast data in ' + FILE); process.exit(2); }

const errors = [], warns = [];
const E = (lab, title, msg) => errors.push({ lab, title, msg });
const W = (lab, title, msg) => warns.push({ lab, title, msg });
const isoOk = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const MONS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const pad = n => String(n).padStart(2, '0');
const lastDay = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const iso = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
const horizonEnd = h => { const m = String(h || '').match(/to\s+(\d{4}-\d{2}-\d{2})/); return m ? m[1] : null; };
const horizonStart = h => { const m = String(h || '').match(/(\d{4}-\d{2}-\d{2})\s+to/); return m ? m[1] : null; };

// ---- date mentions in free text -> [{text, date}]
const MON_RX = '(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';
function mentions(text, base) {
  const out = [], used = [];
  const mon = s => MONS.indexOf(s.slice(0, 3).toLowerCase()) + 1;
  const by = new Date(base + 'T00:00:00Z'), by_y = by.getUTCFullYear(), by_m = by.getUTCMonth() + 1;
  const inferYear = (m, d) => { // next occurrence on/after the base date
    let y = by_y; const dd = d || lastDay(y, m);
    if (iso(y, m, dd) < base) y += 1; return y; };
  let rest = text;
  const take = (rx, fn) => { rest = rest.replace(rx, (...a) => { const r = fn(...a); if (r) out.push(r); return ' '.repeat(a[0].length); }); };
  take(/\b(\d{4})-(\d{2})-(\d{2})\b/g, (m0, y, mo, d) => ({ text: m0, date: `${y}-${mo}-${d}` }));
  take(new RegExp(`\\b${MON_RX}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b`, 'g'), (m0, mo, d, y) => ({ text: m0, date: iso(+y, mon(mo), +d) }));
  take(new RegExp(`\\b${MON_RX}\\s+(\\d{4})\\b`, 'g'), (m0, mo, y) => ({ text: m0, date: iso(+y, mon(mo), lastDay(+y, mon(mo))) }));
  take(new RegExp(`\\b${MON_RX}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?!\\s*(?:%|B\\b|T\\b|M\\b|billion|million|tokens))`, 'g'), (m0, mo, d) => { const m = mon(mo); if (+d < 1 || +d > 31) return null; return { text: m0, date: iso(inferYear(m, +d), m, +d), inferred: true }; });
  take(new RegExp(`\\b(?:late|mid|early|end of|the end of)[ -]${MON_RX}\\b`, 'gi'), (m0, mo) => { const m = mon(mo); return { text: m0, date: iso(inferYear(m, null), m, lastDay(inferYear(m, null), m)), inferred: true }; });
  return out;
}

// ---- forecast-level checks
const F = D.forecast;
const hEnd = F.window_end || horizonEnd(F.horizon);
if (!hEnd) E('(all)', 'forecast', 'forecast.horizon has no end date'); else if (hEnd < TODAY) E('(all)', 'forecast', `forecast horizon ended ${hEnd}; set a new horizon (today to +3 months) and re-validate every estimate`);

let open = 0;
for (const [lab, items] of Object.entries(F.items_by_lab || {})) {
  for (const f of items) {
    open++;
    const t = f.title || '(untitled)';
    if (!f.title || !f.estimate || !f.confidence) E(lab, t, 'missing title, estimate or confidence');
    if (!(f.related_sources || []).length) E(lab, t, 'no related_sources');
    if (f.status && f.status !== 'open') E(lab, t, `status is "${f.status}" but the item is in items_by_lab; move it to forecast.resolved`);
    const we = f.window_end;
    if (!isoOk(we)) E(lab, t, 'missing window_end (YYYY-MM-DD): the last day this estimate can still be true or false');
    else if (we < TODAY) E(lab, t, `window ended ${we} (today ${TODAY} ET): check what happened, then move it to forecast.resolved (with outcome, date, source) or rewrite it with a window that starts today`);
    const he = horizonEnd(f.horizon); if (he && he < TODAY) E(lab, t, `item horizon ended ${he}`);
    const base = isoOk(f.window_start) ? f.window_start : (horizonStart(f.horizon) || F.checked || TODAY);
    for (const m of mentions(`${f.title}. ${f.estimate}`, base)) {
      if (m.date < TODAY) W(lab, t, `text mentions "${m.text}"${m.inferred ? ' (year inferred)' : ''} = ${m.date}, which is before today (${TODAY})`);
    }
  }
}
let resolved = 0;
for (const r of F.resolved || []) {
  resolved++;
  const miss = ['outcome', 'resolution', 'resolved_date', 'resolution_source_url'].filter(k => !r[k]);
  if (miss.length) E(r.lab, r.title, `resolved item is missing ${miss.join(', ')}`);
  else if (!/^https?:\/\//.test(r.resolution_source_url)) E(r.lab, r.title, 'resolution_source_url is not a URL');
  else if (!isoOk(r.resolved_date) || r.resolved_date > TODAY) E(r.lab, r.title, `resolved_date ${r.resolved_date} is not a past date`);
}

const failed = errors.length > 0 || (STRICT && warns.length > 0);
if (JSON_OUT) console.log(JSON.stringify({ today: TODAY, file: FILE, open, resolved, errors, warnings: warns, ok: !failed }, null, 2));
else {
  console.log(`check-estimates: ${open} open, ${resolved} resolved estimates; today (ET) = ${TODAY}; horizon end = ${hEnd}`);
  for (const e of errors) console.log(`  ERROR [${e.lab}] ${e.title}\n         ${e.msg}`);
  for (const w of warns) console.log(`  WARN  [${w.lab}] ${w.title}\n         ${w.msg}`);
  console.log(failed ? `FAIL: ${errors.length} error(s)${STRICT ? `, ${warns.length} warning(s) (strict)` : ''}. Do not deploy until fixed (see tools/refresh-labs.md, "Estimates").` : `OK${warns.length ? ` (${warns.length} warning(s) to review)` : ''}`);
}
process.exit(failed ? 1 : 0);
