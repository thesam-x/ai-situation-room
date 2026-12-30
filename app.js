(function(){
const U = window.U, V = window.V, D = window.AID, HQ = window.HQ, M = U.months, NOW = U.NOW, esc = U.esc;
const $ = s => document.querySelector(s);
const CATS = [['models','Models'],['bench','Benchmarks'],['econ','Economics'],['prod','Products'],['news','News'],['compute','Compute']];
const state = {cats: new Set(CATS.map(c => c[0])), labs: new Set(U.LABS.map(l => l.id)), sort: 'default', open: new Set(), view: 'dash', newOnly: false, tab: {}};
const anchorOf = id => String(id).replace(/_/g, '-');
const labByAnchor = a => (U.LABS.find(l => anchorOf(l.id) === a) || {}).id || null;
const COMPUTE = V.computeHits();

// ---------- small helpers ----------
const meta = (date, url, name, q) => `<div class="meta">${date ? U.fmtD(date) : '<span class="unkb">NO DATE</span>'}${url ? ` · <a href="${esc(url)}" target="_blank" rel="noopener">${esc(name || hostOf(url))} ↗</a>` : ''}${q ? U.rep(q) : ''}</div>`;
function hostOf(u){ try { return new URL(u).hostname.replace('www.',''); } catch(e){ return 'source'; } }
const byDateDesc = (a, b) => String(b || '').localeCompare(String(a || ''));
const latestOf = f => Array.isArray(f) ? f.slice().sort((a,b) => byDateDesc(a.date, b.date))[0] : f;
const relDate = m => m.release_date && m.release_date.date;
const totalItems = id => M.reduce((a, _, i) => a + (U.labActivity(id, i) || 0), 0);
const latestRelease = l => l.models.map(relDate).filter(Boolean).sort(byDateDesc)[0] || '';
const heatBg = n => n ? U.heatColor(Math.min(10, 1.2 + n*1.6), .9) : 'rgba(255,255,255,.04)';

// ---------- card sections ----------
// ---------- "New (last 7 days)" window: today in America/New_York, plus the 6 days before ----------
const etToday = () => new Intl.DateTimeFormat('en-CA', {timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
function shiftDay(ymd, n){ const [y, m, d] = ymd.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); }
function newWindow(){ const t = etToday(); return {from: shiftDay(t, -6), to: t}; }
const inNew = d => { if(!state.newOnly) return true; if(!d) return false; const w = newWindow(), x = String(d).slice(0, 10); return x >= w.from && x <= w.to; };
const EMPTY_NEW = '<div class="it d newempty">Nothing new in the last 7 days.</div>';
const TABS = [['news','News','news'], ['econ','Economics','econ'], ['prod','Products & features','prod'], ['compute','Compute & chips','compute']];

function econLine(label, f){
  if(!f) return '';
  if(U.isUnknown(f.value)) return `<div class="it"><b class="k">${label}:</b> <span class="unkb">UNKNOWN</span>${f.note ? `<div class="d">${esc(f.note)}</div>` : ''}</div>`;
  return `<div class="it"><b class="k">${label}:</b> ${esc(U.val(f.value))}${meta(f.date, f.source_url, f.source_name, f.qualifier)}</div>`;
}
// expanded Economics: same layout as V.econ, but filtered to the 7-day window when the toggle is on
const ECON_LABELS = [['revenue','Revenue'],['latest_funding','Latest funding'],['valuation','Valuation'],['ipo_status','IPO status'],['usage_metrics','Usage'],['users','Users'],['profitability','Profitability'],['commercial_footprint','Commercial footprint']];
function econFull(l){
  return ECON_LABELS.filter(([k]) => l.economics[k]).map(([k, n]) => {
    const f = l.economics[k], list = (Array.isArray(f) ? f : [f]).filter(x => x && inNew(x.date));
    return list.length ? U.fact(Array.isArray(f) ? list : list[0], n) : '';
  }).join('');
}
function econCount(l){
  return Object.values(l.economics).reduce((a, f) => a + (Array.isArray(f) ? f : [f]).filter(x => x && (!state.newOnly || inNew(x.date))).length, 0);
}
function sec(cls, title, inner, extra){ return `<div class="sec s-${cls}"><h4><span>${title}</span>${extra ? `<small>${extra}</small>` : ''}</h4>${inner}</div>`; }
function card(l){
  const h = HQ[l.id], open = state.open.has(l.id), g = U.maxGap(l.id), fc = U.fc(l.id)[0], nw = state.newOnly;
  const allModels = nw ? l.models.filter(m => inNew(relDate(m))) : l.models;
  const models = open ? allModels : allModels.filter(relDate).sort((a,b) => byDateDesc(relDate(a), relDate(b))).slice(0, 2);
  const mHtml = (open ? V.models(Object.assign({}, l, {models: allModels})) : models.map(m => { const r = m.release_date; return `<div class="it"><b class="k">${esc(m.name)}</b><span class="st ${esc(m.status)}">${esc(U.pretty(m.status))}</span> <span class="d">${esc(U.pretty(m.role))}</span>${meta(r.date, r.source_url, r.source_name, r.qualifier)}</div>`; }).join('')) || (nw ? EMPTY_NEW : '');
  const bl = nw ? l.benchmarks.filter(b => inNew(b.date)) : l.benchmarks;
  const vItem = b => `<div class="it"><div class="bench"><span>${esc(b.benchmark)} <span class="d">· ${esc(b.model)}</span></span><span class="s">${U.isUnknown(b.score) ? '<span class="unkb">UNKNOWN</span>' : esc(b.score)}</span></div>${open && b.note ? `<div class="d">${esc(b.note)}</div>` : ''}${meta(b.date, b.source_url, b.source_name)}</div>`;
  // independent rows are a standing snapshot (not a dated feed), so the 7-day filter only narrows the vendor-reported list
  const bHtml = (window.BM ? BM.parityList(l.id) : '') + (window.BM ? BM.vendorDetails(bl, vItem) : bl.map(vItem).join(''));
  const e = l.economics;
  let eHtml;
  if(open) eHtml = nw ? econFull(l) : V.econ(l);
  else eHtml = [['Revenue', latestOf(e.revenue)], ['Funding', latestOf(e.latest_funding)], ['Valuation', latestOf(e.valuation)], ['IPO', latestOf(e.ipo_status)]].filter(([,f]) => !nw || (f && inNew(f.date))).map(([k,f]) => econLine(k, f)).join('');
  eHtml = eHtml || (nw ? EMPTY_NEW : '');
  const allProds = nw ? l.products_and_devices.filter(p => inNew(p.date)) : l.products_and_devices;
  const allFeats = nw ? l.features.filter(f => inNew(f.date)) : l.features;
  const prods = open ? allProds : allProds.slice(0, 3);
  const feats = open ? allFeats : allFeats.slice(0, 2);
  const pHtml = prods.map(p => `<div class="it"><b class="k">${esc(p.name)}</b>${U.isUnknown(p.status) ? ' <span class="unkb">UNKNOWN</span>' : `<span class="st ${esc(p.status)}">${esc(U.pretty(p.status))}</span>`}${open && p.note ? `<div class="d">${esc(p.note)}</div>` : ''}${meta(p.date, p.source_url, hostOf(p.source_url))}</div>`).join('')
    + feats.map(f => U.isUnknown(f.value) ? `<div class="it">Feature: <span class="unkb">UNKNOWN</span></div>` : `<div class="it">${esc(U.val(f.value))}${meta(f.date, f.source_url, f.source_name, f.qualifier)}</div>`).join('') || (nw ? EMPTY_NEW : '');
  const allNews = l.recent_news.filter(n => inNew(n.date)).slice().sort((a,b) => byDateDesc(a.date, b.date));
  const news = allNews.slice(0, open ? 99 : 4);
  const nHtml = news.map(n => `<div class="it">${esc(n.headline)}${meta(n.date, n.source_url, n.source_name, n.qualifier)}</div>`).join('') || (nw ? EMPTY_NEW : '');
  const comp = COMPUTE.filter(c => c.lab === l.id && inNew(c.date));
  const cHtml = comp.length ? comp.map(c => `<div class="it">${esc(open || c.text.length < 170 ? c.text : c.text.slice(0, 168) + '…')}${meta(c.date, c.url, c.name, c.q)}</div>`).join('') : (nw ? EMPTY_NEW : '<div class="it d">No compute or chip items for this lab in the dataset.</div>');
  const strip = `<div class="mstrip">${M.map((m,i) => { const n = U.labActivity(l.id, i); return m.forecast ? '<i class="f" aria-hidden="true"></i>' : `<i class="act-hit" tabindex="0" role="button" aria-haspopup="dialog" data-act-lab="${l.id}" data-act-m="${i}" aria-label="${n || 0} dated sourced item${n===1?'':'s'} for ${esc(U.SHORT[l.id])} in ${esc(m.label)}. Show details." style="background:${heatBg(n)}">${n || ''}</i>`; }).join('')}</div><div class="mlab">${M.map(m => `<span>${esc(m.label.slice(0,3))}</span>`).join('')}</div>`;
  const hide = CATS.filter(([k]) => !state.cats.has(k)).map(([k]) => 'hidecat-' + k).join(' ');
  // tab panels
  const counts = {news: allNews.length, econ: econCount(l), prod: allProds.length + allFeats.length, compute: comp.length};
  const bodies = {news: [nHtml, open || nw ? '' : `${news.length} of ${l.recent_news.length}`], econ: [eHtml, ''],
    prod: [pHtml, open || nw ? '' : `${prods.length + feats.length} of ${l.products_and_devices.length + l.features.length}`], compute: [cHtml, '']};
  const avail = TABS.filter(([, , cat]) => state.cats.has(cat));
  let act = state.tab[l.id] || 'news';
  if(!avail.some(([k]) => k === act)) act = avail.length ? avail[0][0] : '';
  const a = anchorOf(l.id);
  const tabBar = avail.length ? `<div class="ctabs" role="tablist" aria-label="${esc(l.name)} sections">${avail.map(([k, label, cat]) => `<button type="button" role="tab" class="ctab s-${cat}${k === act ? ' on' : ''}" id="ct-${a}-${k}" data-ctab="${k}" data-lab="${l.id}" aria-selected="${k === act}" aria-controls="cp-${a}-${k}" tabindex="${k === act ? 0 : -1}">${window.ICON ? window.ICON(k) : ''}${label} <span class="ctn">(${counts[k]})</span></button>`).join('')}</div>` : '';
  const panels = avail.map(([k, , cat]) => `<div class="sec ctpanel s-${cat}" role="tabpanel" id="cp-${a}-${k}" aria-labelledby="ct-${a}-${k}" tabindex="0"${k === act ? '' : ' hidden'}>${bodies[k][1] ? `<div class="ctextra"><small>${bodies[k][1]}</small></div>` : ''}${bodies[k][0]}</div>`).join('');
  return `<article class="card ${hide}" style="--c:${h.color}" id="card-${l.id}">
   <span class="labanchor" id="${a}" aria-hidden="true"></span>
   <div class="hd"><div><h3>${esc(l.name)}<a class="copylink" href="#${a}" data-copylink="${a}" title="Copy link to ${esc(l.name)}" aria-label="Copy link to ${esc(l.name)}">#<span class="cp-t" aria-live="polite"></span></a></h3><div class="hq">${esc(h.city)} · ${esc(l.parent)}</div></div>${g ? `<button type="button" class="gapchip" data-bts="${l.id}" aria-haspopup="dialog" aria-expanded="false" title="What does the gap score mean?">◐ Gap ${g}/10</button>` : ''}</div>
   ${strip}
   ${sec('models', nw ? 'Models released · last 7 days' : 'Latest models', mHtml, nw ? `${allModels.length} in window` : (open ? `${l.models.length} tracked` : `${Math.min(2, models.length)} of ${l.models.length}`))}
   ${sec('bench', 'Key benchmarks · independent', bHtml, window.BM ? `${BM.PCOLS.length} fixed rows` : '')}
   ${tabBar}${panels}
   ${open ? sec('outlook', '3-month outlook · ESTIMATE, not a fact', V.outlook(l)) + sec('btsx', '◐ Beneath the Surface', V.bts(l)) :
     (fc ? `<div class="outl"><span class="fcl">3-MONTH ESTIMATE · NOT A FACT</span> · ${esc(fc.title)} <span class="d">(confidence: ${esc(fc.confidence)})</span></div>` : '') + (U.fcDone(l.id)[0] ? (r => `<div class="outl resolved"><span class="rsl">RESOLVED</span> · ${esc(U.fmtD(r.resolved_date))} · ${esc(r.resolution.split('. ')[0].replace(/\.$/, ''))} <span class="d">· was: ${esc(r.title)} · <a href="${esc(r.resolution_source_url)}" target="_blank" rel="noopener">${esc(r.resolution_source_name || 'source')} ↗</a></span></div>`)(U.fcDone(l.id)[0]) : '')}
   <button class="more" data-exp="${l.id}">${open ? 'Show less ▲' : 'Full details ▼'}</button>
  </article>`;
}
function renderGrid(){
  let labs = U.LABS.filter(l => state.labs.has(l.id));
  const s = state.sort;
  if(s === 'name') labs.sort((a,b) => a.name.localeCompare(b.name));
  if(s === 'release') labs.sort((a,b) => byDateDesc(latestRelease(a), latestRelease(b)));
  if(s === 'activity') labs.sort((a,b) => totalItems(b.id) - totalItems(a.id));
  if(s === 'gap') labs.sort((a,b) => U.maxGap(b.id) - U.maxGap(a.id));
  $('#grid').innerHTML = labs.map(card).join('') || '<div class="note">No labs selected. <button type="button" class="qbtn" data-qempty="labs">Show all labs</button></div>';
  $('#grid').querySelectorAll('[data-exp]').forEach(b => b.onclick = () => { const id = b.dataset.exp; state.open.has(id) ? state.open.delete(id) : state.open.add(id); renderGrid(); if(!state.open.has(id)) document.getElementById('card-' + id).scrollIntoView({block:'nearest'}); });
  $('#grid').querySelectorAll('[data-bts]').forEach(b => b.onclick = e => { e.stopPropagation(); if(gapPop && gapPop.btn === b) closeGapPop(true); else openGapPop(b); });
  gapPop = null; markTopScores();
  $('#expAll').textContent = state.open.size === U.LABS.length ? 'Collapse all' : 'Expand all';
}
// ---------- heat strip ----------
// 4-step heatmap: 0 muted · 1–2 low · 3–9 medium · 10+ high
const heatStep = n => !n ? 'h0' : n <= 2 ? 'h1' : n <= 9 ? 'h2' : 'h3';
function heatTable(){
  const COLS = U.heatColumns();
  const th = (m, i) => {
    const label = `${m.label.replace(' 20',' ’')}${i===NOW?' · NOW':''}${m.forecast?' · est.':''}`;
    const cls = `${m.forecast?'f':''} ${i===NOW?'now':''}`.trim();
    if(m.forecast) return `<th class="${cls}">${label}</th>`;
    return `<th class="${cls} act-hit" tabindex="0" role="button" aria-haspopup="dialog" data-act-m="${i}" aria-label="${esc(m.label)}${i===NOW?' (now)':''} activity. Show all items for this month.">${label}</th>`;
  };
  const td = (l, m, i) => {
    const n = U.labActivity(l.id, i);
    if(m.forecast) return '<td class="c f">—</td>';
    return `<td class="c ${heatStep(n)} ${n?'':'z'} act-hit" tabindex="0" role="button" aria-haspopup="dialog" data-act-lab="${l.id}" data-act-m="${i}" aria-label="${n} dated sourced item${n===1?'':'s'} for ${esc(U.SHORT[l.id])} in ${esc(m.label)}. Show details.">${n}</td>`;
  };
  return `<table class="heat"><thead><tr><th class="lab">Lab</th>${COLS.map(c => c.kind === 'total' ? `<th class="tot" title="Total dated, sourced items through ${esc(M[NOW] ? M[NOW].label : '')}">Total</th>` : th(M[c.i], c.i)).join('')}</tr></thead><tbody>${U.LABS.map(l => `<tr><td class="lab" style="--c:${HQ[l.id].color}">${esc(U.SHORT[l.id])}</td>${COLS.map(c => c.kind === 'total' ? `<td class="c tot">${totalItems(l.id)}</td>` : td(l, M[c.i], c.i)).join('')}</tr>`).join('')}</tbody></table>
  <div class="heatlegend" aria-hidden="true"><span>Shading:</span><i class="h0">0</i><i class="h1">1–2</i><i class="h2">3–9</i><i class="h3">10+</i><i class="hf">est.</i></div>
  <div class="heatnote">Numbers are counts, not scores: items from the dataset's timeline, news, model release dates and economics facts, with near-duplicate entries on the same day merged. Total = all months through now. ${esc(U.coverageHeatNote())}</div>
  <button type="button" class="sharebtn" data-share="heat" aria-label="Share image of the activity table">📷 Share</button>`;
}
// ---------- timeline ----------
// filters: labs (multi) and type (Models · Funding/IPO · Compute); jump buttons and the opening scroll are computed from today's months
const TL_TYPES = [['rel','Models'],['fund','Funding/IPO'],['compute','Compute']];
const TL_RX = {rel: /launch|introduc|releas|open weights|open-weight|preview|available|model|Grok \d|GPT|Claude|Gemini|Qwen|Muse|Llama|Mistral Large|V4/i,
  fund: /rais|fund|valuation|IPO|Series|invest|revenue|shares|acqui|listing|price range|trading on/i,
  compute: /\bcompute\b|Colossus|\bNVIDIA\b|\bGPUs?\b|\bTPUs?\b|\bchips?\b|datacenter|data center|AMD|TSMC|Broadcom|Micron|infrastructure|Ascend|T-Head/i};
const tl = {labs: new Set(U.LABS.map(l => l.id)), types: new Set(), opened: false};
const tlType = t => TL_TYPES.map(([k]) => k).filter(k => TL_RX[k].test(t));
const tlKeep = (lab, text) => tl.labs.has(lab) && (!tl.types.size || tlType(text).some(k => tl.types.has(k)));
const monSpan = (a, b) => a === b ? a.mon : `${a.mon}–${b.mon}`;
function tlJumps(){
  const past = M.filter(m => !m.forecast), fc = M.filter(m => m.forecast);
  const recentN = Math.min(4, past.length), early = past.slice(0, past.length - recentN), recent = past.slice(past.length - recentN);
  const out = [];
  if(early.length) out.push({k: 'early', idx: 0, label: monSpan(early[0], early[early.length-1]) + ' ’' + early[0].label.slice(-2), title: `Jump to ${early[0].label} – ${early[early.length-1].label}`});
  if(recent.length) out.push({k: 'recent', idx: M.indexOf(recent[0]), label: `${recent[0].mon}–Now`, title: `Jump to ${recent[0].label} – ${M[NOW].label} (now)`});
  if(fc.length) out.push({k: 'est', idx: M.indexOf(fc[0]), label: `3-Mo Estimates (${monSpan(fc[0], fc[fc.length-1])})`, title: `Jump to the estimate window, ${fc[0].label} – ${fc[fc.length-1].label}`});
  return out;
}
function tlScrollTo(idx, smooth){
  const strip = $('#v-timeline .tstrip'); if(!strip) return;
  const col = strip.querySelectorAll('.tcol')[idx]; if(!col) return;
  strip.scrollTo({left: Math.max(0, col.offsetLeft - strip.offsetLeft - 4), behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto'});
}
function renderTimeline(){
  const FULLMON = {Jan:'January', Feb:'February', Mar:'March', Apr:'April', May:'May', Jun:'June', Jul:'July', Aug:'August', Sep:'September', Oct:'October', Nov:'November', Dec:'December'};
  const MONTHRX = Object.fromEntries(M.filter(m => m.forecast).map(m => [m.key, new RegExp(`\\b(${m.mon}|${FULLMON[m.mon]})\\b`, 'i')]));
  const fcMonths = M.filter(m => m.forecast), lastFc = fcMonths[fcMonths.length - 1] || M[M.length - 1];
  const nowLabel = U.fmtD(D.meta.as_of).replace(/, \d{4}$/, '');
  const startLabel = U.fmtD(D.meta.coverage_window.start).replace(/, \d{4}$/, '');
  const fcs = U.LABS.flatMap(l => U.fc(l.id)), placed = new Set();
  const fcKeep = f => tlKeep(f.lab, f.title + ' ' + f.estimate);
  const cols = M.map((m, i) => {
    if(!m.forecast){
      const all = D.timeline.filter(t => t.date.startsWith(m.key)), ev = all.filter(t => tlKeep(t.lab, t.headline)).sort((a,b) => a.date.localeCompare(b.date));
      const empty = all.length ? '<div class="note">No entries match these filters.</div>' : `<div class="note">No timeline entries${i === 0 ? ` (window starts ${esc(startLabel)})` : ''}.</div>`;
      return `<div class="tcol ${i===NOW?'now':''}" data-tm="${m.key}"><h3>${m.label}${i===NOW?' · NOW':''}<span>${ev.length}${ev.length !== all.length ? ` of ${all.length}` : ''} sourced</span></h3>${ev.map(t => `<div class="tev lab-${t.lab}" style="--c:${HQ[t.lab].color}"><div class="w"><b>${esc(U.SHORT[t.lab])}</b> · ${U.fmtD(t.date)}</div>${esc(t.headline)}${U.rep(t.qualifier)}<div class="meta"><a href="${esc(t.source_url)}" target="_blank" rel="noopener">${esc(t.source_name)} ↗</a></div></div>`).join('') || empty}</div>`;
    }
    const its = fcs.filter(f => !placed.has(f) && MONTHRX[m.key].test(f.title + ' ' + f.estimate)); its.forEach(f => placed.add(f));
    const shown = its.filter(fcKeep);
    return `<div class="tcol f" data-tm="${m.key}"><h3>${m.label}<span class="fcl">ESTIMATE</span></h3>${fcItems(shown) || `<div class="note">${its.length ? 'No estimates match these filters.' : 'No estimate tied to this month.'}</div>`}</div>`;
  });
  const rest = fcs.filter(f => !placed.has(f)).filter(fcKeep);
  cols.push(`<div class="tcol f"><h3>${esc(nowLabel)} – ${esc(lastFc.mon)} ${esc(lastFc.label.split(' ')[1])}<span class="fcl">ESTIMATE</span></h3><div class="note" style="margin-bottom:6px">Estimates not tied to a specific month.</div>${fcItems(rest)}</div>`);
  const jumps = tlJumps();
  const filters = `<div class="toolbar tlbar">
    <div class="tgroup"><span class="tl" id="tlJumpL">Jump to</span><div class="seg2" role="group" aria-labelledby="tlJumpL">${jumps.map(j => `<button type="button" data-tjump="${j.idx}" title="${esc(j.title)}">${esc(j.label)}</button>`).join('')}</div></div>
    <div class="tgroup"><span class="tl" id="tlTypeL">Type</span><div class="chips" role="group" aria-labelledby="tlTypeL"><button type="button" class="chip ${tl.types.size ? '' : 'on'}" data-ttype="all" aria-pressed="${!tl.types.size}">All types</button>${TL_TYPES.map(([k, n]) => `<button type="button" class="chip ${tl.types.has(k) ? 'on' : ''}" data-ttype="${k}" aria-pressed="${tl.types.has(k)}">${n}</button>`).join('')}</div></div>
    <div class="tgroup"><span class="tl" id="tlLabL">Labs</span><span class="qsel" role="group" aria-label="Quick select timeline labs"><button type="button" class="qbtn" data-tlall aria-disabled="${tl.labs.size === U.LABS.length}">All</button></span><div class="chips" role="group" aria-labelledby="tlLabL">${U.LABS.map(l => `<button type="button" class="chip ${tl.labs.has(l.id) ? 'on' : ''}" data-tlab="${l.id}" aria-pressed="${tl.labs.has(l.id)}" style="--c:${HQ[l.id].color}"><span class="sw"></span>${esc(U.SHORT[l.id])}</button>`).join('')}</div></div>
  </div>`;
  const keepLeft = $('#v-timeline .tstrip') ? $('#v-timeline .tstrip').scrollLeft : null;
  $('#v-timeline').innerHTML = `<h2>Timeline · ${esc(M[0].label)} → Now → ${esc(lastFc.label)}</h2><div class="sub">Sourced events from the dataset (left), then the 3-month window (hatched). Hatched columns are <b class="fcl">ESTIMATES, NOT FACTS</b>, each with a confidence label. Scroll sideways →</div>${filters}<div class="tstrip">${cols.join('')}</div><div class="heatwrap" style="margin-top:12px"><div class="hsum">Activity per lab per month — count of dated, sourced items</div>${heatTable()}</div>`;
  const v = $('#v-timeline');
  v.querySelectorAll('[data-tjump]').forEach(b => b.onclick = () => tlScrollTo(+b.dataset.tjump, true));
  v.querySelectorAll('[data-ttype]').forEach(b => b.onclick = () => { const k = b.dataset.ttype; if(k === 'all') tl.types.clear(); else tl.types.has(k) ? tl.types.delete(k) : tl.types.add(k); renderTimeline(); });
  v.querySelectorAll('[data-tlab]').forEach(b => { const k = b.dataset.tlab;
    b.onclick = e => { if(e.altKey){ tl.labs = new Set([k]); } else tl.labs.has(k) ? tl.labs.delete(k) : tl.labs.add(k); renderTimeline(); };
    b.ondblclick = e => { e.preventDefault(); tl.labs = new Set([k]); renderTimeline(); }; b.title = SOLO_TIP; });
  v.querySelectorAll('[data-tlall]').forEach(b => b.onclick = () => { tl.labs = new Set(U.LABS.map(l => l.id)); renderTimeline(); });
  if(keepLeft != null && tl.opened) v.querySelector('.tstrip').scrollLeft = keepLeft;
}
// open on last month, NOW and the estimate window (date-driven: the month before NOW)
function timelineOpen(){ requestAnimationFrame(() => { tlScrollTo(Math.max(0, NOW - 1), false); tl.opened = true; }); }
const fcItems = its => its.map(f => `<div class="tev lab-${f.lab}" style="--c:${HQ[f.lab].color}"><div class="w"><b>${esc(U.SHORT[f.lab])}</b> · confidence: ${esc(f.confidence)}</div><b style="color:var(--heading)">${esc(f.title)}</b><div class="d">${esc(f.estimate)}</div></div>`).join('');
// ---------- BTS ----------
const bst = {mode: 'all', lab: null};
function renderBts(){
  let items = U.bts.slice().sort((a,b) => b.gap_score - a.gap_score);
  const labsWith = U.LABS.filter(l => U.btsBy(l.id).length);
  if(bst.mode === 'lab' && !bst.lab) bst.lab = labsWith[0] && labsWith[0].id;
  const total = items.length, hi = items.filter(b => b.gap_score >= 6).length;
  if(bst.mode === 'high') items = items.filter(b => b.gap_score >= 6);
  if(bst.mode === 'lab') items = items.filter(b => b.lab === bst.lab);
  const seen = new Set();
  $('#v-bts').innerHTML = `<h2>◐ Beneath the Surface · narrative vs. observed signal</h2><div class="sub">Each item pairs a dated public claim with a later, sourced signal. The gap meter (0–10) is <b>analytic judgment</b> from the dataset, not a fact.</div>
  <div class="toolbar"><div class="tgroup"><span class="tl" id="btsFL">Show</span><div class="seg2" id="btsf" role="group" aria-labelledby="btsFL">
    <button type="button" data-bf="all" class="${bst.mode==='all'?'on':''}" aria-pressed="${bst.mode==='all'}">All <span class="cnt">${total}</span></button>
    <button type="button" data-bf="high" class="${bst.mode==='high'?'on':''}" aria-pressed="${bst.mode==='high'}">High divergence (6+) <span class="cnt">${hi}</span></button>
    <button type="button" data-bf="lab" class="${bst.mode==='lab'?'on':''}" aria-pressed="${bst.mode==='lab'}">By lab</button></div></div>
    ${bst.mode === 'lab' ? `<div class="tgroup"><span class="tl" id="btsLL">Lab</span><div class="chips" role="group" aria-labelledby="btsLL">${labsWith.map(l => `<button type="button" class="chip ${l.id===bst.lab?'on':''}" data-blab="${l.id}" aria-pressed="${l.id===bst.lab}" style="--c:${HQ[l.id].color}"><span class="sw"></span>${esc(U.SHORT[l.id])} <span class="cnt">${U.btsBy(l.id).length}</span></button>`).join('')}</div></div>` : ''}
  </div>
  <div class="btsgrid">${items.map(b => { const anchor = seen.has(b.lab) ? '' : `id="bts-${b.lab}"`; seen.add(b.lab); return `<div class="btsbox" ${anchor} data-bts-i="${U.bts.indexOf(b)}">${V.btsOne(b)}<button type="button" class="sharebtn" data-share="bts" data-bts-i="${U.bts.indexOf(b)}" aria-label="Share image of the ${esc(U.SHORT[b.lab])} Beneath the Surface card">📷 Share</button></div>`; }).join('') || '<div class="note">No items match.</div>'}</div>`;
  $('#v-bts').querySelectorAll('[data-bf]').forEach(b => b.onclick = () => { bst.mode = b.dataset.bf; renderBts(); });
  $('#v-bts').querySelectorAll('[data-blab]').forEach(b => b.onclick = () => { bst.lab = b.dataset.blab; renderBts(); });
}
// ---------- X posts ----------
function pick(o, ks){ for(const k of ks){ const v = k.split('.').reduce((a, p) => a && a[p], o); if(v) return v; } return ''; }
function renderX(posts, srcName){
  posts = (posts || []).filter(p => p && typeof p === 'object');
  if(!posts.length){ $('#xpanel').classList.remove('has'); return; }
  $('#xsub').textContent = `${posts.length} post${posts.length===1?'':'s'} from ${srcName || 'X Posts file'} · links only, no embeds`;
  $('#xitems').innerHTML = posts.map(p => {
    const name = pick(p, ['author_name','author.name','name','display_name','author']), handle = pick(p, ['author_handle','handle','username','author.username','screen_name']);
    const date = pick(p, ['date','created_at','posted_at','timestamp']), text = String(pick(p, ['text','snippet','content','full_text','body']));
    const url = pick(p, ['url','post_url','link','permalink']), safe = /^https?:\/\//.test(url) ? url : '';
    return `<div class="xp"><div class="a">${esc(typeof name === 'string' ? name : '')} ${handle ? `<span>@${esc(String(handle).replace(/^@/,''))}</span>` : ''}</div><div class="d">${esc(U.fmtD(String(date)))}</div><div class="t">${esc(text.length > 240 ? text.slice(0,238) + '…' : text)}</div>${safe ? `<a href="${esc(safe)}" target="_blank" rel="noopener">Open post on X ↗</a>` : ''}</div>`;
  }).join('');
  $('#xpanel').classList.add('has');
}
const XP = window.XPOSTS || {posts: []};
renderX(XP.posts, XP.source_file); // embedded by build.py; re-run it after X Posts drops a posts file

// ---------- toolbar ----------
$('#catChips').innerHTML = CATS.map(([k,n]) => `<button class="chip on" data-cat="${k}">${n}</button>`).join('');
$('#labChips').innerHTML = U.LABS.map(l => `<button class="chip on" data-lab="${l.id}" style="--c:${HQ[l.id].color}"><span class="sw"></span>${esc(U.SHORT[l.id])}</button>`).join('');
const SOLO_TIP = 'Click to toggle · Alt/Option-click or double-click to show only this one';
const GROUPS = {cats: {attr: 'cat', all: () => CATS.map(c => c[0])}, labs: {attr: 'lab', all: () => U.LABS.map(l => l.id)}};
const syncChips = () => {
  Object.entries(GROUPS).forEach(([g, G]) => {
    document.querySelectorAll(`[data-${G.attr}]`).forEach(b => { const on = state[g].has(b.dataset[G.attr]); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const n = state[g].size, total = G.all().length;
    document.querySelectorAll(`[data-qall="${g}"]`).forEach(b => b.setAttribute('aria-disabled', n === total));
    document.querySelectorAll(`[data-qnone="${g}"]`).forEach(b => b.setAttribute('aria-disabled', n === 0));
  });
};
const applyChips = () => { if(q.has('pm')) pst.mode = q.get('pm'); if(q.has('plab')) pst.lab = q.get('plab'); if(q.has('range')) pst.range = q.get('range'); if(q.has('bench')) pst.bench = q.get('bench');
  window.P.render(pst); syncChips(); renderGrid(); };
Object.entries(GROUPS).forEach(([g, G]) => {
  document.querySelectorAll(`[data-${G.attr}]`).forEach(b => {
    const k = b.dataset[G.attr]; b.title = SOLO_TIP;
    const solo = () => { state[g] = new Set([k]); applyChips(); };
    b.onclick = e => { if(e.altKey){ e.preventDefault(); return solo(); } state[g].has(k) ? state[g].delete(k) : state[g].add(k); applyChips(); };
    b.ondblclick = e => { e.preventDefault(); solo(); };
    b.onkeydown = e => { if(e.altKey && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); solo(); } };
  });
  document.querySelectorAll(`[data-qall="${g}"]`).forEach(b => b.onclick = () => { state[g] = new Set(G.all()); applyChips(); });
  document.querySelectorAll(`[data-qnone="${g}"]`).forEach(b => b.onclick = () => { state[g] = new Set(); applyChips(); });
});
$('#grid').addEventListener('click', e => { if(e.target.closest('[data-qempty]')){ state.labs = new Set(GROUPS.labs.all()); applyChips(); } });
$('#sortSel').onchange = e => { state.sort = e.target.value; renderGrid(); };
$('#expAll').onclick = () => { if(state.open.size === U.LABS.length) state.open.clear(); else U.LABS.forEach(l => state.open.add(l.id)); renderGrid(); };

// ---------- card tabs (News · Economics · Products & features · Compute & chips) ----------
function selectTab(lab, key, focus){
  state.tab[lab] = key;
  if(window.AISR_TRACK) AISR_TRACK.lab(anchorOf(lab), key);
  const cardEl = document.getElementById('card-' + lab); if(!cardEl) return;
  cardEl.querySelectorAll('[role="tab"]').forEach(t => { const on = t.dataset.ctab === key; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if(on && focus) t.focus(); });
  cardEl.querySelectorAll('[role="tabpanel"]').forEach(pn => { pn.hidden = pn.id !== 'cp-' + anchorOf(lab) + '-' + key; });
}
$('#grid').addEventListener('click', e => { const t = e.target.closest('[data-ctab]'); if(t) selectTab(t.dataset.lab, t.dataset.ctab, false); });
$('#grid').addEventListener('keydown', e => {
  const t = e.target.closest && e.target.closest('[role="tab"]'); if(!t) return;
  const tabs = [...t.parentElement.querySelectorAll('[role="tab"]')], i = tabs.indexOf(t); let j = -1;
  if(e.key === 'ArrowRight') j = (i + 1) % tabs.length;
  else if(e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
  else if(e.key === 'Home') j = 0;
  else if(e.key === 'End') j = tabs.length - 1;
  if(j < 0) return;
  e.preventDefault(); selectTab(t.dataset.lab, tabs[j].dataset.ctab, true);
});

// ---------- copy-link control on each lab header ----------
function labUrl(a){ const u = new URL(location.href); u.hash = a; return u.href; }
$('#grid').addEventListener('click', e => {
  const b = e.target.closest('[data-copylink]'); if(!b) return;
  e.preventDefault();
  const a = b.dataset.copylink, url = labUrl(a), tip = b.querySelector('.cp-t');
  const done = ok => { tip.textContent = ok ? ' copied' : ' ' + url; b.classList.add('done'); setTimeout(() => { tip.textContent = ''; b.classList.remove('done'); }, 1800); };
  const fallback = () => { try { history.replaceState(null, '', '#' + a); } catch(err){} done(false); };
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(() => done(true), fallback); else fallback();
});

// ---------- "New (last 7 days)" toggle ----------
function syncNewBtn(){
  const b = $('#newOnly'); if(!b) return;
  b.setAttribute('aria-pressed', state.newOnly); b.classList.toggle('on', state.newOnly);
  const w = newWindow();
  b.title = state.newOnly ? `Showing items dated ${U.fmtD(w.from)} – ${U.fmtD(w.to)}. Click to show everything.` : `Show only items dated ${U.fmtD(w.from)} – ${U.fmtD(w.to)}`;
  const note = $('#newNote');
  if(note){ note.hidden = !state.newOnly; note.textContent = state.newOnly ? `Showing items dated ${U.fmtD(w.from)} – ${U.fmtD(w.to)} (last 7 days, ET). Independent benchmark rows are a standing snapshot and stay as they are.` : ''; }
  try { const u = new URL(location.href); if(state.newOnly) u.searchParams.set('new', '7d'); else u.searchParams.delete('new'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch(err){}
}
function setNewOnly(on){ state.newOnly = !!on; syncNewBtn(); renderGrid(); }
if($('#newOnly')) $('#newOnly').onclick = () => { setNewOnly(!state.newOnly); if(window.AISR_TRACK) AISR_TRACK.action('new-7d', state.newOnly ? 'on' : 'off'); };

// ---------- lab anchors: #openai … #alibaba-qwen ----------
function headerOffset(){ const t = document.getElementById('top'); return (t ? t.offsetHeight : 0) + 10; }
function scrollToLab(id, smooth){
  const c = document.getElementById('card-' + id); if(!c) return false;
  window.scrollTo({top: Math.max(0, c.getBoundingClientRect().top + window.scrollY - headerOffset()), behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto'});
  c.classList.remove('lab-flash'); void c.offsetWidth; c.classList.add('lab-flash'); setTimeout(() => c.classList.remove('lab-flash'), 1800);
  return true;
}
function labFromHash(){ let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch(e){} return labByAnchor(h); }
function goLabHash(smooth){
  const id = labFromHash(); if(!id) return false;
  if(state.view !== 'dash') setView('dash');
  if(window.AISR_TRACK) AISR_TRACK.lab(anchorOf(id));
  if(!state.labs.has(id)){ state.labs.add(id); applyChips(); }   // a lab filter must not hide the linked card
  // scroll after render (cards are built by JS) and again once layout settles (fonts, images)
  requestAnimationFrame(() => { scrollToLab(id, smooth); setTimeout(() => scrollToLab(id, false), 250); });
  return true;
}
function setView(v){
  state.view = v; if(window.AISR_TRACK) AISR_TRACK.tab(v); document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  document.querySelectorAll('.view').forEach(s => s.classList.toggle('open', s.id === 'v-' + v)); window.scrollTo(0, 0);
  if(v === 'timeline' && !tl.opened) timelineOpen();
  document.dispatchEvent(new CustomEvent('aisr:view', {detail: v}));
}
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => setView(b.dataset.v));
$('#methBtn').onclick = () => $('#modal').classList.add('open');
$('#modal').onclick = e => { if(e.target.id === 'modal') $('#modal').classList.remove('open'); };

// ---------- methodology ----------
$('#methBox').innerHTML = `<h3>Methodology</h3>
<p><b>Data.</b> Everything here comes from X Posts' dataset (as of ${U.fmtD(D.meta.as_of)}; window ${U.fmtD(D.meta.coverage_window.start)} – ${U.fmtD(D.meta.coverage_window.end)}). Every item shows its date and source; items marked unknown stay unknown. Dataset notes:</p>
<ul>${D.meta.methodology.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<p><b>Benchmarks</b> are mostly company-reported and not directly comparable across labs.</p>
<p><b>Activity strip</b> = a plain count of dated, sourced items per lab and month (timeline, news, model release dates, economics facts), with near-duplicate entries on the same day merged. It is a count, not a score or a judgment of importance.</p>
<p><b>Estimates</b> (${esc(U.fmtD(D.meta.as_of))} – end of ${esc(U.months.filter(m => m.forecast).slice(-1).map(m => m.label)[0] || '')}) are hatched and labeled ESTIMATE, not a fact. They come from the dataset's forecast items, each with reasoning and a confidence label.</p>
<p><b>Beneath the Surface</b> compares a dated public claim with a later observed signal, both sourced. The gap score (0–10) is analytic judgment.</p>
<p><b>Compute &amp; chips</b> lists dataset items that mention compute, chips or infrastructure. The dataset has no US–China export-control items; a short, clearly labeled cross-reference from the sibling World Situation Room is shown for context only.</p>
<p><b>HQ locations</b> are public reference locations, not part of the dataset.</p>
<p><b>X posts</b> appear as linked cards (author, date, snippet) once X Posts provides a posts file; no embeds. The panel is hidden until then.</p>
<button class="tbtn" onclick="document.getElementById('modal').classList.remove('open')">Close</button>`;

// ---------- activity tooltip + details modal ----------
const TYPE_ORDER = ['rel','fund','pol','tal','other'];
const actTip = $('#actTip');
const actModal = $('#actModal');
const actBox = actModal && actModal.querySelector('.box');
const actTitle = $('#actModalTitle');
const actBody = $('#actModalBody');
let actPrevFocus = null;
let actTipAnchor = null;

function actItems(lab, m){ return U.monthItems(m, lab || undefined); }
function actCounts(items){
  const byType = {}, byLab = {};
  items.forEach(it => {
    const c = U.itemCat(it);
    byType[c] = (byType[c] || 0) + 1;
    byLab[it.lab] = (byLab[it.lab] || 0) + 1;
  });
  return {byType, byLab};
}
function actTypeLine(byType){
  return TYPE_ORDER.filter(c => byType[c]).map(c => `${U.CATNAME[c] || c}: ${byType[c]}`).join(' · ');
}
function actLabLine(byLab){
  return U.LABS.filter(l => byLab[l.id]).map(l => `${U.SHORT[l.id]}: ${byLab[l.id]}`).join(' · ');
}
function actScope(lab, m){
  const month = M[m];
  const items = actItems(lab, m);
  const counts = actCounts(items);
  const who = lab ? U.SHORT[lab] : null;
  const title = who ? `${who} · ${month.label}` : month.label;
  const n = items.length;
  const countLine = `${n} dated, sourced item${n===1?'':'s'}`;
  return {month, items, counts, who, title, n, countLine};
}
function hideActTip(){
  if(!actTip) return;
  actTip.classList.remove('show');
  actTip.hidden = true;
  actTipAnchor = null;
}
function showActTip(anchor){
  if(!actTip || !anchor || actModal.classList.contains('open')) return;
  const m = +anchor.dataset.actM;
  if(!Number.isInteger(m) || !M[m] || M[m].forecast) return hideActTip();
  const lab = anchor.dataset.actLab || '';
  const s = actScope(lab, m);
  const lines = [];
  if(s.who && Object.keys(s.counts.byType).length) lines.push(`<div class="act-tip-b">${esc(actTypeLine(s.counts.byType))}</div>`);
  if(!s.who && s.n){
    lines.push(`<div class="act-tip-b">By lab · ${esc(actLabLine(s.counts.byLab))}</div>`);
    const tl = actTypeLine(s.counts.byType);
    if(tl) lines.push(`<div class="act-tip-b">By type · ${esc(tl)}</div>`);
  }
  actTip.innerHTML = `<div class="act-tip-k">${esc(s.title)}</div><div class="act-tip-n">${esc(s.countLine)}</div>${lines.join('')}<div class="act-tip-hint">Click or press Enter for the full list</div>`;
  actTip.hidden = false;
  actTip.classList.add('show');
  actTipAnchor = anchor;
  placeActTip(anchor);
}
function placeActTip(anchor){
  if(!actTip || actTip.hidden) return;
  const r = anchor.getBoundingClientRect();
  const pad = 8;
  // measure after show
  const t = actTip.getBoundingClientRect();
  let left = r.left + r.width/2 - t.width/2;
  let top = r.top - t.height - 8;
  if(top < pad) top = r.bottom + 8;
  left = Math.max(pad, Math.min(left, window.innerWidth - t.width - pad));
  if(top + t.height > window.innerHeight - pad) top = Math.max(pad, window.innerHeight - t.height - pad);
  actTip.style.left = Math.round(left) + 'px';
  actTip.style.top = Math.round(top) + 'px';
}
function actFocusables(){
  return [...actBox.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(el => !el.hidden && el.offsetParent !== null || el === actBox.querySelector('.act-close'));
}
function openActModal(lab, m, from){
  if(!actModal || !M[m] || M[m].forecast) return;
  const s = actScope(lab, m);
  actTitle.textContent = s.title;
  const breakParts = [];
  if(!s.who && s.n) breakParts.push(`By lab · ${esc(actLabLine(s.counts.byLab))}`);
  const tl = actTypeLine(s.counts.byType);
  if(tl) breakParts.push(s.who ? esc(tl) : `By type · ${esc(tl)}`);
  const list = s.items.length ? `<ul class="act-list">${s.items.map(it => {
    const typ = U.CATNAME[U.itemCat(it)] || 'Other';
    const src = it.url ? `<a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.src || 'source')} ↗</a>` : '';
    return `<li class="act-item">
      <div class="act-item-meta"><time datetime="${esc(it.date)}">${esc(U.fmtD(it.date))}</time> · ${esc(U.SHORT[it.lab] || it.lab)} · <span class="act-type" data-cat="${esc(U.itemCat(it))}">${esc(typ)}</span>${U.rep(it.qualifier)}</div>
      <div class="act-item-title">${esc(it.text)}</div>
      ${src ? `<div class="meta">${src}</div>` : ''}
    </li>`;
  }).join('')}</ul>` : `<p class="act-empty">No dated, sourced items${s.who ? ` for ${esc(s.who)}` : ''} in ${esc(s.month.label)}.</p>`;
  actBody.innerHTML = `<p class="act-modal-sub">${esc(s.countLine)}. Near-duplicate entries on the same day are merged. Items come from the timeline, news, model release dates and economics facts.</p>
    ${breakParts.length ? `<div class="act-break">${breakParts.join('<br>')}</div>` : ''}
    ${list}`;
  hideActTip();
  actPrevFocus = from || document.activeElement;
  actModal.hidden = false;
  actModal.classList.add('open');
  document.body.classList.add('act-lock');
  const closeBtn = actModal.querySelector('.act-close');
  (closeBtn || actBox).focus();
}
function closeActModal(){
  if(!actModal || !actModal.classList.contains('open')) return;
  actModal.classList.remove('open');
  actModal.hidden = true;
  document.body.classList.remove('act-lock');
  const back = actPrevFocus;
  actPrevFocus = null;
  if(back && typeof back.focus === 'function') back.focus();
}
function actFromEvent(e){
  const hit = e.target.closest && e.target.closest('.act-hit');
  if(!hit || hit.classList.contains('f')) return null;
  const m = +hit.dataset.actM;
  if(!Number.isInteger(m) || !M[m] || M[m].forecast) return null;
  return {hit, lab: hit.dataset.actLab || '', m};
}
function initActExplore(){
  if(!actTip || !actModal) return;
  document.addEventListener('pointerover', e => {
    if(e.pointerType === 'touch') return;
    const t = actFromEvent(e);
    if(t) showActTip(t.hit);
  });
  document.addEventListener('pointerout', e => {
    const t = actFromEvent(e);
    if(!t) return;
    const next = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.act-hit');
    if(next === t.hit) return;
    if(actTipAnchor === t.hit) hideActTip();
  });
  document.addEventListener('focusin', e => {
    const t = actFromEvent(e);
    if(t) showActTip(t.hit);
  });
  document.addEventListener('focusout', e => {
    const t = actFromEvent(e);
    if(!t) return;
    const next = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.act-hit');
    if(next === t.hit) return;
    if(actTipAnchor === t.hit) hideActTip();
  });
  document.addEventListener('click', e => {
    const t = actFromEvent(e);
    if(t){ e.preventDefault(); openActModal(t.lab, t.m, t.hit); return; }
    if(e.target === actModal) closeActModal();
  });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ if(actModal.classList.contains('open')){ e.preventDefault(); closeActModal(); } else hideActTip(); return; }
    if(actModal.classList.contains('open') && e.key === 'Tab'){
      const els = actFocusables();
      if(!els.length){ e.preventDefault(); (actModal.querySelector('.act-close') || actBox).focus(); return; }
      const i = els.indexOf(document.activeElement);
      if(e.shiftKey && (i <= 0)){ e.preventDefault(); els[els.length-1].focus(); }
      else if(!e.shiftKey && (i === -1 || i === els.length-1)){ e.preventDefault(); els[0].focus(); }
      return;
    }
    const t = actFromEvent(e);
    if(t && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); openActModal(t.lab, t.m, t.hit); }
  });
  actModal.querySelectorAll('.act-close').forEach(b => b.addEventListener('click', closeActModal));
  window.addEventListener('scroll', hideActTip, true);
  window.addEventListener('resize', () => { if(actTipAnchor) placeActTip(actTipAnchor); else hideActTip(); });
}

// ---------- Dashboard: delta strip (3 cards, all computed from the dataset) ----------
const MONEY_RX = /\bcompute\b|Colossus|NVIDIA|\bGPUs?\b|\bTPUs?\b|\bchips?\b|data ?center|infrastructure/i;
function deltaCards(){
  const t = etToday(), f7 = shiftDay(t, -6), f30 = shiftDay(t, -29);
  const wk = U.uniq.filter(i => i.date >= f7 && i.date <= t), cnt = {}, last = {};
  wk.forEach(i => { cnt[i.lab] = (cnt[i.lab] || 0) + 1; if(!last[i.lab] || i.date > last[i.lab].date) last[i.lab] = i; });
  const ranked = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || last[b].date.localeCompare(last[a].date));
  const top = ranked[0], ties = ranked.filter(l => l !== top && cnt[l] === cnt[top]);
  const card1 = top ? `<div class="dcard2" style="--c:${HQ[top].color}"><div class="dk">Top signal · last 7 days</div>
     <div class="dv"><a href="#${anchorOf(top)}">${esc(U.SHORT[top])}</a> <span class="dn2">${cnt[top]} items</span></div>
     <div class="dt">${esc(last[top].text.length > 150 ? last[top].text.slice(0, 148) + '…' : last[top].text)}</div>
     <div class="dm2">${U.fmtD(last[top].date)}${last[top].url ? ` · <a href="${esc(last[top].url)}" target="_blank" rel="noopener">${esc(last[top].src || hostOf(last[top].url))} ↗</a>` : ''} ${U.badge(last[top].qualifier)}</div>
     <div class="dh">Most dated, sourced items ${esc(U.fmtD(f7).replace(/, \d{4}$/, ''))} – ${esc(U.fmtD(t).replace(/, \d{4}$/, ''))} (ET)${ties.length ? `; tied with ${ties.map(l => esc(U.SHORT[l])).join(', ')}, shown by latest item` : ''}.</div></div>`
    : `<div class="dcard2"><div class="dk">Top signal · last 7 days</div><div class="dt">No dated items in the last 7 days.</div></div>`;
  const cap = U.uniq.filter(i => i.date >= f30 && i.date <= t && (i.cats.includes('fund') || MONEY_RX.test(i.text)) && U.moneyAll(i.text).length).sort((a, b) => b.date.localeCompare(a.date))[0];
  const card2 = cap ? (() => { const m = U.moneyAll(cap.text)[0]; return `<div class="dcard2" style="--c:${HQ[cap.lab].color}"><div class="dk">Capital / compute mover</div>
     <div class="dv">${esc(U.fmtUSD(m.v))} <span class="dn2">${esc(U.SHORT[cap.lab])}</span></div>
     <div class="dt">${esc(cap.text.length > 150 ? cap.text.slice(0, 148) + '…' : cap.text)}</div>
     <div class="dm2">${U.fmtD(cap.date)}${cap.url ? ` · <a href="${esc(cap.url)}" target="_blank" rel="noopener">${esc(cap.src || hostOf(cap.url))} ↗</a>` : ''} ${U.badge(cap.qualifier)}</div>
     <div class="dh">Most recent funding, IPO, valuation or compute item with a dollar figure (last 30 days).</div></div>`; })()
    : `<div class="dcard2"><div class="dk">Capital / compute mover</div><div class="dt">No capital or compute item with a dollar figure in the last 30 days.</div></div>`;
  let card3 = `<div class="dcard2"><div class="dk">Epoch ECI leader</div><div class="dt">No ECI scores in the benchmark matrix.</div></div>`;
  if(window.BM){
    const col = BM.PCOLS.find(c => c.key === 'eci'), rows = BM.data.rows.filter(r => r.cells.eci).sort((a, b) => b.cells.eci.v - a.cells.eci.v);
    if(col && rows.length){ const a = rows[0], b = rows.find(r => r.lab !== a.lab);
      card3 = `<div class="dcard2" style="--c:${HQ[a.lab].color}"><div class="dk">Epoch ECI leader</div>
       <div class="dv">${esc(a.model)} <span class="dn2 tnum">${BM.fmt(a.cells.eci, col)}</span></div>
       <div class="dt"><a href="#${anchorOf(a.lab)}">${esc(U.SHORT[a.lab])}</a>${b ? ` · +${(a.cells.eci.v - b.cells.eci.v).toFixed(1)} vs next lab, ${esc(b.model)} (${BM.fmt(b.cells.eci, col)})` : ''}</div>
       <div class="dm2"><a href="${esc(col.src || BM.data.sourceUrl)}" target="_blank" rel="noopener">${esc(BM.data.source)} ↗</a> · built ${esc(BM.data.builtLabel)} ${U.badge('')}</div>
       <div class="dh">Epoch Capabilities Index: independent composite, same harness for every model.</div></div>`; }
  }
  return `<div class="deltastrip" aria-label="What changed">${card1}${card2}${card3}</div>`;
}
// ---------- Dashboard: highlight the top independent score in each row across the visible lab cards ----------
function markTopScores(){
  const best = {};
  document.querySelectorAll('#grid .plist .pb[data-pv]').forEach(r => { const k = r.dataset.pcol, v = +r.dataset.pv; if(best[k] == null || v > best[k]) best[k] = v; });
  document.querySelectorAll('#grid .plist .pb').forEach(r => { const on = r.dataset.pv != null && +r.dataset.pv === best[r.dataset.pcol];
    r.classList.toggle('ptop', on); const s = r.querySelector('.pbs'); if(s){ s.querySelectorAll('.topm').forEach(x => x.remove()); if(on) s.insertAdjacentHTML('afterbegin', '<span class="topm" aria-label="Top score among the labs shown" title="Top score among the labs shown">▲</span>'); } });
}
// ---------- Dashboard: "Gap X/10" popover ----------
let gapPop = null;
function closeGapPop(focus){ if(!gapPop) return; const b = gapPop.btn; gapPop.el.remove(); b.setAttribute('aria-expanded', 'false'); gapPop = null; if(focus) b.focus(); }
function openGapPop(btn){
  closeGapPop(false);
  const lab = btn.dataset.bts, items = U.btsBy(lab).slice().sort((a, b) => b.gap_score - a.gap_score), b0 = items[0]; if(!b0) return;
  const el = document.createElement('div');
  el.className = 'gappop'; el.id = 'gappop-' + lab; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', `${U.SHORT[lab]} gap score explained`);
  el.innerHTML = `<div class="gp-h"><b>Gap ${b0.gap_score}/10</b> · ${esc(U.SHORT[lab])}<button type="button" class="gp-x" aria-label="Close">×</button></div>
    <p>The gap score is <b>analytic judgment</b> from the dataset, not a fact: how far a dated public claim sits from a later, sourced signal (${esc(b0.gap_score_scale)}). The badge shows this lab's highest score${items.length > 1 ? ` of ${items.length} items` : ''}.</p>
    <div class="gp-c"><span class="d">Claim · ${U.fmtD(b0.claim_date)}</span> ${esc(b0.claim.length > 160 ? b0.claim.slice(0, 158) + '…' : b0.claim)}</div>
    <div class="gp-c"><span class="d">Observed · ${U.fmtD(b0.observed_date)}</span> ${esc(b0.observed_signal.length > 160 ? b0.observed_signal.slice(0, 158) + '…' : b0.observed_signal)}</div>
    <button type="button" class="tbtn sm gp-go">Open in Beneath the Surface →</button>`;
  btn.closest('.hd').appendChild(el); btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-controls', el.id);
  gapPop = {el, btn};
  el.querySelector('.gp-x').onclick = () => closeGapPop(true);
  el.querySelector('.gp-go').onclick = () => { closeGapPop(false); bst.mode = 'all'; renderBts(); setView('bts'); const t = document.getElementById('bts-' + lab); if(t) t.scrollIntoView({block: 'start'}); };
  el.querySelector('.gp-go').focus();
}
document.addEventListener('keydown', e => { if(e.key === 'Escape' && gapPop) closeGapPop(true); });
document.addEventListener('click', e => { if(gapPop && !e.target.closest('.gappop') && !e.target.closest('.gapchip')) closeGapPop(false); });

// ---------- init ----------
$('#heat').innerHTML = heatTable();
$('#deltas').innerHTML = deltaCards();
if($('#sortAct')) $('#sortAct').textContent = `Most items (${M[0].mon}–${M[NOW].mon})`;
if(window.innerWidth < 700) $('#heatBox').open = false;
V.renderCompare(); if(window.BM) BM.render(); V.renderCompute(); renderTimeline(); renderBts();
initActExplore();
const pst = {mode:'solo', lab:'openai', range:'recent', bench:null, order:'old', tier:'all', mini:'lab'};
window.AISR_PST = pst;
// URL hooks: ?v=dash|compare|timeline|bts|compute &exp=<lab>|all &cats=models,econ &labs=openai,xai &sort=gap &meth=1
const q = new URLSearchParams(location.search);
if(q.has('cats')) state.cats = new Set(q.get('cats').split(','));
if(q.has('labs')) state.labs = new Set(q.get('labs').split(','));
if(q.has('sort')){ state.sort = q.get('sort'); $('#sortSel').value = state.sort; }
if(q.get('exp') === 'all') U.LABS.forEach(l => state.open.add(l.id)); else if(q.has('exp')) state.open.add(q.get('exp'));
if(q.has('pm')) pst.mode = q.get('pm'); if(q.has('plab')) pst.lab = q.get('plab'); if(q.has('range')) pst.range = q.get('range'); if(q.has('bench')) pst.bench = q.get('bench');
window.P.render(pst);
syncChips(); renderGrid();
if(q.has('v')) setView(q.get('v'));
// tab anchors: #delivery (or any #dd-<section>) opens the Agent-Driven Delivery tab
const hashView = () => { const h = location.hash.slice(1); if(!h) return; const v = h.startsWith('dd-') ? 'delivery' : h.split('/')[0]; if(document.getElementById('v-' + v)){ setView(v); if(h.startsWith('dd-')) setTimeout(() => { const t = document.getElementById(h); if(t) window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - document.getElementById('top').offsetHeight - 8); }, 0); } };
hashView(); window.addEventListener('hashchange', () => { if(!goLabHash(true)) hashView(); });
if(q.get('new') === '7d') setNewOnly(true); else syncNewBtn();
if(labFromHash()){
  goLabHash(false);
  // keep the linked card in place while the page finishes loading
  window.addEventListener('load', () => { const id = labFromHash(); if(id) scrollToLab(id, false); });
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const id = labFromHash(); if(id) setTimeout(() => scrollToLab(id, false), 0); });
}
if(q.has('meth')) $('#modal').classList.add('open');
if(window.AISR_TRACK) AISR_TRACK.tab(state.view);   // the view the visit starts on (repeat of a hash/?v= view is ignored)
window.__ready = true;
})();
