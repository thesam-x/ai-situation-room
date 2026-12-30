// Apples-to-apples benchmark table (Compare tab). Data: data/bench-matrix.js from tools/build-bench-matrix.py.
(function(){
const BM = window.BENCH_MATRIX, U = window.U, esc = U.esc;
if(!BM) return;
const st = {sort: 'eci', dir: -1, lab: 'all', top8: false, pins: []};
const rkey = r => r.lab + '|' + r.model;
// top model per lab = highest ECI (Epoch's composite); labs without ECI fall back to the most reported cells, then GPQA
function topPerLab(){
  const by = {};
  BM.rows.forEach(r => { const cur = by[r.lab]; const score = x => [x.cells.eci ? x.cells.eci.v : -1, Object.keys(x.cells).length, x.cells.gpqa ? x.cells.gpqa.v : -1];
    if(!cur){ by[r.lab] = r; return; } const a = score(r), b = score(cur); for(let i = 0; i < 3; i++){ if(a[i] !== b[i]){ if(a[i] > b[i]) by[r.lab] = r; return; } } });
  return new Set(Object.values(by).map(rkey));
}
const TOP = topPerLab();
const KIND = {independent: ['INDEPENDENT', 'Epoch ran every model on the same harness'], leaderboard: ['LEADERBOARD', 'Independent public leaderboard, same protocol for every model'], self: ['SELF-REPORTED', 'Vendor numbers from release posts; settings differ by vendor']};
const fmt = (c, col) => col.unit === 'Elo' || col.unit === 'index' ? c.v.toFixed(col.unit === 'Elo' ? 0 : 1) : `${c.v.toFixed(1)}%`;
const tip = (c, col, row) => [`${row.model} · ${col.label}`, col.setting, c.eff ? `Reasoning effort used: ${c.eff}` : (col.kind === 'self' ? 'Effort/harness: as chosen by the vendor' : 'Effort: not specified by the source'),
  c.se != null ? `± ${c.se} (standard error)` : '', c.lo != null ? `95% CI ${c.lo}–${c.hi}` : '', c.date ? `Date: ${c.date}` : '', c.srcName ? `Source: ${c.srcName}` : (c.src ? `Source: ${c.src}` : '')].filter(Boolean).join('\n');
function cell(row, col){
  const c = row.cells[col.key];
  if(!c) return `<td class="r nr" data-l="${esc(col.label)}" title="Not reported for this model in the source">n/r</td>`;
  const best = colBest[col.key] === c.v;
  const inner = `${fmt(c, col)}${c.eff && c.eff !== 'max' ? `<sup>${esc(c.eff)}</sup>` : ''}${c.self ? '<sup class="selfm" aria-label="self-reported">*</sup>' : ''}`;
  return `<td class="r${best ? ' best' : ''}" data-l="${esc(col.label)}" title="${esc(tip(c, col, row))}">${c.src && col.kind === 'self' ? `<a href="${esc(c.src)}" target="_blank" rel="noopener">${inner}</a>` : inner}</td>`;
}
let colBest = {};
function rowsSorted(){
  const list = BM.rows.filter(r => (st.lab === 'all' || r.lab === st.lab) && (!st.top8 || TOP.has(rkey(r))));
  const key = st.sort;
  return list.sort((a,b) => {
    if(key === 'model') return st.dir * a.model.localeCompare(b.model);
    const va = a.cells[key]?.v, vb = b.cells[key]?.v;
    if(va == null && vb == null) return a.model.localeCompare(b.model);
    if(va == null) return 1; if(vb == null) return -1;   // n/r always last
    return st.dir === -1 ? vb - va : va - vb;
  });
}
function table(){
  colBest = {}; BM.columns.forEach(c => { const vs = BM.rows.map(r => r.cells[c.key]?.v).filter(v => v != null); colBest[c.key] = vs.length ? Math.max(...vs) : null; });
  const arrow = k => st.sort === k ? (st.dir === -1 ? ' ▼' : ' ▲') : '';
  const aria = k => st.sort === k ? (st.dir === -1 ? 'descending' : 'ascending') : 'none';
  const head = `<tr><th scope="col" aria-sort="${aria('model')}"><button type="button" class="sorth" data-bsort="model">Model${arrow('model')}</button></th>${BM.columns.map(c => `<th scope="col" class="r k-${c.kind}" aria-sort="${aria(c.key)}" title="${esc(c.label + ' — ' + c.setting)}"><button type="button" class="sorth" data-bsort="${c.key}">${esc(c.label)}${arrow(c.key)}</button><div class="kb ${c.kind}">${KIND[c.kind][0]}</div></th>`).join('')}</tr>`;
  const pin = r => { const on = st.pins.includes(rkey(r)), full = st.pins.length >= 3 && !on; return `<button type="button" class="pinbtn${on ? ' on' : ''}" data-pin="${esc(rkey(r))}" aria-pressed="${on}"${full ? ' disabled title="Up to 3 pins"' : ` title="${on ? 'Unpin' : 'Pin to compare'}"`} aria-label="${on ? 'Unpin' : 'Pin'} ${esc(r.model)}">${on ? '★' : '☆'}</button>`; };
  const body = rowsSorted().map(r => `<tr${st.pins.includes(rkey(r)) ? ' class="pinned"' : ''}><th scope="row" data-l="Model">${pin(r)}<span class="dlab" style="--c:${(window.HQ && HQ[r.lab]) ? HQ[r.lab].color : 'var(--acc)'}">${esc(U.SHORT[r.lab] || r.lab)}</span> <span class="bmn">${esc(r.model)}</span></th>${BM.columns.map(c => cell(r, c)).join('')}</tr>`).join('');
  return `<table class="bmx${st.top8 ? ' top8' : ''}"><thead>${head}</thead><tbody>${body}</tbody></table>`;
}
// pinned comparison: each pinned model vs #1 in that column (highest value among all models in the matrix)
function pinned(){
  const rows = st.pins.map(k => BM.rows.find(r => rkey(r) === k)).filter(Boolean);
  if(!rows.length) return `<div class="pinhint d">☆ Pin 2–3 models in the table to compare them against #1 in each column.</div>`;
  const cols = BM.columns.filter(c => c.kind !== 'self');
  const leader = c => BM.rows.filter(r => r.cells[c.key]).sort((a,b) => b.cells[c.key].v - a.cells[c.key].v)[0];
  const head = `<tr><th scope="col">Pinned</th>${cols.map(c => `<th scope="col" class="r">${esc(SHORTC[c.key] || c.label)}</th>`).join('')}</tr>`;
  const lead = `<tr class="p1"><th scope="row">#1 in column</th>${cols.map(c => { const l = leader(c); return l ? `<td class="r"><b>${fmt(l.cells[c.key], c)}</b><div class="d">${esc(l.model)}</div></td>` : '<td class="r nr">n/r</td>'; }).join('')}</tr>`;
  const body = rows.map(r => `<tr><th scope="row"><span class="dlab" style="--c:${(window.HQ && HQ[r.lab]) ? HQ[r.lab].color : 'var(--acc)'}">${esc(U.SHORT[r.lab] || r.lab)}</span> ${esc(r.model)} <button type="button" class="pinbtn on" data-pin="${esc(rkey(r))}" aria-pressed="true" aria-label="Unpin ${esc(r.model)}">★</button></th>${cols.map(c => { const v = r.cells[c.key], l = leader(c); if(!v) return '<td class="r nr">n/r</td>';
      const d = Math.round((v.v - l.cells[c.key].v) * 10) / 10, u = c.unit === '%' ? ' pts' : '';
      return `<td class="r"><b>${fmt(v, c)}</b><div class="pd ${d === 0 ? 'lead' : 'down'}">${d === 0 ? '#1' : `${d}${u}`}</div></td>`; }).join('')}</tr>`).join('');
  return `<div class="tblwrap"><table class="bmx pintbl"><thead>${head}</thead><tbody>${lead}${body}</tbody></table></div><div class="d">${rows.length < 2 ? 'Pin at least one more model (up to 3). ' : ''}Deltas are each pinned model's score minus the #1 score in that column (independent columns only).</div>`;
}
function draw(root){ root.querySelector('#bm-table').innerHTML = table(); root.querySelector('#bm-pins').innerHTML = pinned(); const tb = root.querySelector('#bm-top8'); if(tb){ tb.classList.toggle('on', st.top8); tb.setAttribute('aria-pressed', st.top8); }
  root.querySelectorAll('[data-pin]').forEach(b => b.onclick = () => { const k = b.dataset.pin, i = st.pins.indexOf(k); if(i >= 0) st.pins.splice(i, 1); else if(st.pins.length < 3) st.pins.push(k); draw(root); const again = root.querySelector(`#bm-table [data-pin="${CSS.escape(k)}"]`); if(again) again.focus(); });
  root.querySelectorAll('[data-bsort]').forEach(b => b.onclick = () => { const k = b.dataset.bsort; if(st.sort === k) st.dir *= -1; else { st.sort = k; st.dir = k === 'model' ? 1 : -1; } draw(root); }); }
function render(){
  const host = document.getElementById('v-compare'); if(!host) return;
  let root = document.getElementById('bm-sec');
  if(!root){ root = document.createElement('section'); root.id = 'bm-sec'; root.className = 'bmsec'; host.prepend(root); }
  const labs = [...new Set(BM.rows.map(r => r.lab))];
  const nInd = BM.columns.filter(c => c.kind !== 'self').length;
  root.innerHTML = `<h2>Benchmarks · apples to apples</h2>
   <div class="sub">${BM.rows.length} models (every text model in the dataset) × ${BM.columns.length} benchmarks. Click a column header to sort; n/r = not reported and always sorts last. Hover a cell for its setting, effort, date and source.</div>
   <details class="bmnote" id="bm-note"><summary>How parity is enforced</summary><ul>
     <li><b>Same metric, same harness per column.</b> The first five columns are run by Epoch AI on its own harness for every model (same prompts, scorer and settings; mean accuracy across runs, pass@1-style, no tools unless Epoch's standard setup for that benchmark provides them). ARC-AGI-2 and WebDev Arena come from their independent public leaderboards via Epoch. ECI is Epoch's composite index (a scale, not a percentage).</li>
     <li><b>Same reasoning setting rule.</b> Each model is shown at the highest reasoning effort evaluated (max › xhigh › high …). A small superscript marks cells below "max" (some vendors' top setting is called "high").</li>
     <li><b>No dropping, no filling.</b> Every model stays as a row; missing values are n/r. No score is estimated or carried over from a different version.</li>
     <li><b>Independent vs self-reported.</b> Columns tagged INDEPENDENT or LEADERBOARD are third-party measurements. Terminal-Bench 4.0 is <b>SELF-REPORTED*</b> by vendors with their own harness and effort settings, so it is kept separate and is not comparable to the other columns.</li>
   </ul></details>
   <div class="toolbar"><div class="tgroup"><label class="tl" for="bm-lab">Lab</label><select id="bm-lab"><option value="all">All labs</option>${labs.map(l => `<option value="${esc(l)}">${esc(U.SHORT[l] || l)}</option>`).join('')}</select></div>
     <button type="button" class="tbtn sm" id="bm-top8" aria-pressed="false" title="One row per lab: its highest-ECI model">Top model per lab (8 rows)</button>
     <button type="button" class="sharebtn" data-share="compare" aria-label="Share image of the top model per lab table">📷 Share</button>
     <span class="d">Independent data: <a href="${esc(BM.sourceUrl)}" target="_blank" rel="noopener">${esc(BM.source)} ↗</a> · built ${esc(BM.builtLabel)} · column sources: ${BM.columns.filter(c => c.src).map(c => `<a href="${esc(c.src)}" target="_blank" rel="noopener">${esc(c.label)}</a>`).join(', ')}</span></div>
   <div id="bm-pins" class="bmpins"></div>
   <div class="tblwrap bm-wrap" id="bm-table"></div>
   <div class="d" style="margin:4px 0 14px">Highest value per column is outlined. ${esc(BM.excluded || '')}</div>`;
  root.querySelector('#bm-lab').onchange = e => { st.lab = e.target.value; draw(root); };
  root.querySelector('#bm-top8').onclick = () => { st.top8 = !st.top8; if(st.top8){ st.lab = 'all'; root.querySelector('#bm-lab').value = 'all'; st.sort = 'eci'; st.dir = -1; } draw(root); };
  draw(root);
}
// ---------- Shared parity helpers (Dashboard cards, Compare, Model progression) ----------
// Fixed rows, fixed order: every independent column of the matrix (vendor self-reported columns excluded).
const PCOLS = BM.columns.filter(c => c.kind !== 'self');
const SHORTC = {gpqa:'GPQA', aime:'AIME', fm13:'FM T1–3', fm4:'FM T4', sqa:'SimpleQA', arc2:'ARC-AGI-2', wda:'WebDev', eci:'ECI'};
const fmtP = (c, col) => c ? fmt(c, col) : 'n/r';
const unitNote = col => col.unit === 'Elo' ? 'Elo' : col.unit === 'index' ? 'index' : '%';
const rowOf = (lab, model) => BM.rows.find(r => r.lab === lab && r.model === model);
// best model per lab per column (highest value; all parity columns are higher-is-better)
function labBest(lab){
  return PCOLS.map(col => { let best = null;
    BM.rows.filter(r => r.lab === lab).forEach(r => { const c = r.cells[col.key]; if(c && (!best || c.v > best.cell.v)) best = {row: r, cell: c}; });
    return {col, row: best && best.row, cell: best && best.cell}; });
}
const ptip = (b) => b.cell ? tip(b.cell, b.col, b.row) : `${b.col.label}: not reported for any of this lab's models in the source (${b.col.setting})`;
function parityList(lab){
  return `<div class="plist" role="table" aria-label="Independent benchmarks, best model per row">${labBest(lab).map(b => `<div class="pb${b.cell ? '' : ' nr'}" role="row" data-pcol="${b.col.key}"${b.cell ? ` data-pv="${b.cell.v}"` : ''} title="${esc(ptip(b))}">
     <span class="pbn" role="cell">${esc(b.col.label)}</span><span class="pbm" role="cell">${b.row ? esc(b.row.model) : ''}</span><b class="pbs" role="cell">${fmtP(b.cell, b.col)}</b></div>`).join('')}</div>
   <div class="cr">Independent only: same harness or leaderboard for every lab (Epoch AI). Best model per row; n/r = not reported. Hover for setting, effort, date and source.</div>`;
}
// compact 8-cell grid for one matrix row (used per model in Model progression)
function modelGrid(r){
  return `<div class="pgrid" role="table" aria-label="${esc(r.model)} independent benchmarks"><div class="pgm">${esc(r.model)}</div>${PCOLS.map(col => { const c = r.cells[col.key];
    return `<div class="pgc${c ? '' : ' nr'}" title="${esc(c ? tip(c, col, r) : `${col.label}: not reported`)}"><span>${SHORTC[col.key] || esc(col.label)}</span><b>${fmtP(c, col)}</b></div>`; }).join('')}</div>`;
}
// vendor list, collapsed
function vendorDetails(list, renderItem, open){
  return `<details class="vend"${open ? ' open' : ''}><summary>Vendor-reported (not comparable) · ${list.length}</summary><div class="vbody">${list.length ? list.map(renderItem).join('') : '<div class="it d">None in dataset.</div>'}
    <div class="cr">Reported by the labs or third parties with their own harnesses and settings; not comparable across labs or with the rows above.</div></div></details>`;
}
// match a matrix row to a dataset model (longest name-part prefix within the lab)
const base = s => String(s).replace(/\s*\(.*$/, '').trim();
function datasetModel(lab, name){
  const D = window.AID; let best = null, bl = 0; const bb = base(name);
  (D.labs[lab] ? D.labs[lab].models : []).forEach(m => String(m.name).split(/\s+\/\s+|,\s+/).map(base).filter(Boolean).forEach(p => { if(bb.startsWith(p) && p.length > bl){ best = m; bl = p.length; } }));
  return best;
}
window.BM = {render, state: st, topPerLab: () => TOP, rkey, PCOLS, SHORTC, labBest, parityList, modelGrid, vendorDetails, datasetModel, fmt: fmtP, tip, rowOf, data: BM};
})();
