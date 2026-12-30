// Shared helpers + derived metrics for the AI Situation Room. Reads window.AID (X Posts' dataset, unmodified).
(function(){
const D = window.AID, U = {};
U.esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
U.fmtD = d => { if(!d) return ''; const p = String(d).slice(0,10).split('-'); if(p.length < 2 || isNaN(+p[1])) return String(d); return p.length === 3 ? `${MON[+p[1]-1]} ${+p[2]}, ${p[0]}` : `${MON[+p[1]-1]} ${p[0]}`; };
// Month columns roll over automatically: every month from the coverage start (May 2026) through the
// current month in America/New_York, then the next 3 months as hatched estimate columns.
U.todayET = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
U.months = [];
{
  const startKey = String((D.meta.coverage_window && D.meta.coverage_window.start) || '2026-05-10').slice(0, 7);
  const nowKey = U.todayET().slice(0, 7);
  let [y, mo] = startKey.split('-').map(Number);
  const [ny, nm] = nowKey.split('-').map(Number);
  const endIdx = Math.max(ny * 12 + nm - 1, y * 12 + mo - 1) + 3; // current month + 3 estimate months
  for(let idx = y * 12 + mo - 1; idx <= endIdx; idx++){
    const yy = Math.floor(idx / 12), mm = idx % 12, key = `${yy}-${String(mm+1).padStart(2,'0')}`;
    U.months.push({key, label: `${MON[mm]} ${yy}`, mon: MON[mm], forecast: key > nowKey});
  }
}
U.NOW = U.months.map(m => m.forecast).lastIndexOf(false); // last non-estimate month = current month
// Activity table column order: past months … NOW, then the Total summary column, then the hatched estimate months.
U.heatColumns = () => { const out = []; U.months.forEach((m, i) => { out.push({kind: 'month', i}); if(i === U.NOW) out.push({kind: 'total'}); }); if(U.NOW < 0) out.unshift({kind: 'total'}); return out; };
U.LABS = D.meta.labs_in_scope.map(id => D.labs[id]);
U.LABNAME = Object.fromEntries(U.LABS.map(l => [l.id, l.name]));
U.SHORT = {openai:'OpenAI',anthropic:'Anthropic',google_deepmind:'Google DeepMind',xai:'xAI (SpaceXSI)',meta:'Meta SL',mistral:'Mistral AI',deepseek:'DeepSeek',alibaba_qwen:'Alibaba / Qwen'};
U.isUnknown = v => v == null || (typeof v === 'string' && /^unknown\b/i.test(v.trim()));
U.pretty = s => String(s).replace(/_/g, ' ');
U.val = v => {
  if(v == null) return 'unknown';
  if(Array.isArray(v)) return v.map(U.val).join('; ');
  if(typeof v === 'object') return Object.entries(v).map(([k,x]) => `${U.pretty(k)}: ${typeof x === 'number' ? '$'+x : U.val(x)}`).join(' · ');
  return String(v);
};
U.src = (url, name, date) => {
  const d = date ? `<span class="d">${U.fmtD(date)}</span> ` : '';
  return url ? `${d}<a href="${U.esc(url)}" target="_blank" rel="noopener">${U.esc(name || 'source')} ↗</a>` : (d || '');
};
U.rep = q => q ? `<span class="rep" title="Reported by media, not confirmed by the company">${U.esc(String(q).toUpperCase())}</span>` : '';
U.fact = (f, label) => {
  if(!f) return '';
  const list = Array.isArray(f) ? f : [f];
  return list.map(x => {
    if(U.isUnknown(x.value)) return `<div class="fact unk">${label ? `<b>${U.esc(label)}:</b> ` : ''}<span class="unkb">UNKNOWN</span>${x.note ? ` <span class="d">— ${U.esc(x.note)}</span>` : ''}</div>`;
    return `<div class="fact">${label ? `<b>${U.esc(label)}:</b> ` : ''}${U.esc(U.val(x.value))}${U.rep(x.qualifier)}${x.note ? `<div class="d">${U.esc(x.note)}</div>` : ''}<div>${U.src(x.source_url, x.source_name, x.date)}</div></div>`;
  }).join('');
};
U.first = f => Array.isArray(f) ? f[0] : f;
U.flagship = l => l.models[0];

// ---------- derived activity heat ----------
const RX = {
  rel: /launch|introduc|releas|open weights|open-weight|preview|available|Grok \d|GPT|Claude|Gemini|Qwen|Muse|Llama|Mistral Large|V4/i,
  fund: /rais|fund|valuation|IPO|Series|invest|revenue|shares|acqui|earnings|stake|price range|listing/i,
  pol: /regulat|policy|government|\blaw\b|antitrust|AI Act|court|lawsuit|Pentagon|sanction|export control|senat|congress|ministry/i,
  tal: /\bhire|hiring|poach|talent|joins|depart|chief scientist|steps down|appoint/i
};
U.CATS = ['rel','fund','pol','tal'];
U.CATNAME = {overall:'Overall', rel:'Model releases', fund:'Funding', pol:'Policy/regulation', tal:'Talent', other:'Other'};
U.CATCOL = {rel:'#3ad1ff', fund:'#ffb020', pol:'#b07cff', tal:'#5bd6a5'};
const items = []; // {lab, date, cat:Set, text, url, src}
const add = (lab, date, text, url, src, cats, qualifier) => { if(!date || !/^\d{4}-\d{2}/.test(date)) return; items.push({lab, date: date.slice(0,10), text, url, src, cats, qualifier: qualifier || ''}); };
const classify = t => U.CATS.filter(c => RX[c].test(t));
D.timeline.forEach(t => add(t.lab, t.date, t.headline, t.source_url, t.source_name, classify(t.headline), t.qualifier));
U.LABS.forEach(l => {
  l.recent_news.forEach(n => add(l.id, n.date, n.headline, n.source_url, n.source_name, classify(n.headline), n.qualifier));
  l.models.forEach(m => { const r = m.release_date; if(r && !U.isUnknown(r.value) && r.date) add(l.id, r.date, `${m.name} release`, r.source_url, r.source_name, ['rel'], r.qualifier); });
  Object.values(l.economics).forEach(e => (Array.isArray(e) ? e : [e]).forEach(f => { if(f && f.date && !U.isUnknown(f.value)) add(l.id, f.date, U.val(f.value), f.source_url, f.source_name, ['fund'], f.qualifier); }));
});
U.items = items;
// de-duplicate per lab: the timeline and news lists often describe the same event in different words
const words = t => new Set(String(t).toLowerCase().match(/[a-z0-9$.]+/g) || []);
const uniq = []; 
items.slice().sort((x,y) => x.date.localeCompare(y.date)).forEach(it => {
  const w = words(it.text);
  const dup = uniq.find(o => o.lab === it.lab && o.date === it.date && [...w].filter(t => o.w.has(t)).length / Math.max(1, Math.min(w.size, o.w.size)) > 0.5);
  if(dup){ it.cats.forEach(c => { if(!dup.cats.includes(c)) dup.cats.push(c); }); if(it.qualifier && !dup.qualifier) dup.qualifier = it.qualifier; return; }
  uniq.push(Object.assign({w}, it, {cats: it.cats.slice()}));
});
U.uniq = uniq;
U.labItems = (lab, m) => uniq.filter(it => it.lab === lab && it.date.startsWith(U.months[m].key));
U.labActivity = (lab, m) => U.months[m].forecast ? null : U.labItems(lab, m).length;
U.monthItems = (m, lab) => {
  const month = U.months[m];
  if(!month) return [];
  return uniq.filter(it => it.date.startsWith(month.key) && (!lab || it.lab === lab)).slice().sort((a,b) => b.date.localeCompare(a.date) || a.lab.localeCompare(b.lab));
};
U.itemCat = it => (it.cats && it.cats[0]) || 'other';
U.coverageHeatNote = () => {
  const start = D.meta.coverage_window && D.meta.coverage_window.start;
  const asOf = D.meta.as_of;
  const startFull = U.fmtD(start);
  const asOfFull = U.fmtD(asOf);
  const startMo = startFull.split(' ')[0] || 'May';
  const cur = U.months[U.NOW] || {};
  const endMo = cur.mon || asOfFull.split(' ')[0] || 'Nov';
  const startDay = startFull.replace(/, \d{4}$/, '') || startFull;
  const endDay = asOfFull.replace(/, \d{4}$/, '') || asOfFull;
  const fc = U.months.filter(m => m.forecast).map(m => m.mon);
  const fcTxt = fc.length > 1 ? `${fc[0]}–${fc[fc.length-1]}` : fc.join('');
  return `${startMo} starts ${startDay}; ${endMo} runs to ${endDay}. Hatched months (${fcTxt}) are the estimate window, so they have no counts.`;
};
U.heatColor = (s, a) => {
  const stops = [[0,[13,42,69]],[2,[31,111,139]],[4,[244,211,94]],[6,[242,140,40]],[8,[230,57,70]],[10,[255,26,77]]];
  let i = 0; while(i < stops.length-2 && s > stops[i+1][0]) i++;
  const [s0,c0] = stops[i], [s1,c1] = stops[i+1], t = Math.max(0, Math.min(1, (s-s0)/(s1-s0)));
  const c = c0.map((v,k) => Math.round(v + (c1[k]-v)*t));
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
};
// ---------- v1.12 shared helpers ----------
U.words = words;
// same event = same lab, same day, more than half of the shorter text's words shared (the rule the activity counts use)
U.sameEvent = (a, b) => { if(a.lab !== b.lab || String(a.date).slice(0,10) !== String(b.date).slice(0,10)) return false; const wa = words(a.text), wb = words(b.text); return [...wa].filter(t => wb.has(t)).length / Math.max(1, Math.min(wa.size, wb.size)) > 0.5; };
U.shiftDay = (ymd, n) => { const [y, m, d] = ymd.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
// dollar figures written in the dataset ("$900.9 billion", "$3.1B", "$1.25 trillion") -> USD number; first match only when idx omitted
U.moneyAll = t => { const out = []; const rx = /\$\s?([\d][\d,]*(?:\.\d+)?)\s*(trillion|billion|million|T|B|M)\b/gi; let m; while((m = rx.exec(String(t)))){ const k = m[2].toLowerCase()[0]; out.push({v: parseFloat(m[1].replace(/,/g,'')) * (k === 't' ? 1e12 : k === 'b' ? 1e9 : 1e6), raw: m[0], i: m.index}); } return out; };
U.fmtUSD = v => v >= 1e12 ? `$${+(v/1e12).toFixed(2)}T` : v >= 1e9 ? `$${+(v/1e9).toFixed(1)}B` : `$${+(v/1e6).toFixed(0)}M`;
U.asOf = D.meta.as_of;
U.siteMeta = window.AISR_SITE_META || {};
U.dataLabel = () => U.siteMeta.updatedAtLabel || U.fmtD(D.meta.as_of);
// VERIFIED = company / official or independent source; REPORTED = media report (dataset qualifier)
U.badge = q => q ? '<span class="vbadge rep2">REPORTED</span>' : '<span class="vbadge ver">VERIFIED</span>';
U.bts = D.narrative_vs_reality;
U.btsBy = lab => U.bts.filter(b => b.lab === lab);
U.maxGap = lab => Math.max(0, ...U.btsBy(lab).map(b => b.gap_score));
U.fc = lab => (D.forecast.items_by_lab[lab] || []);
U.fcDone = lab => ((D.forecast.resolved || []).filter(r => r.lab === lab).sort((a, b) => String(b.resolved_date).localeCompare(String(a.resolved_date))));
window.U = U;
})();
