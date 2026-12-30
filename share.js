// Share cards: 1200×675 PNGs drawn client-side on a canvas, always in the light palette (independent of the page theme).
// Every number on a card comes from the same dataset the page shows. Nothing is uploaded; the image is copied or downloaded.
(function(){
const U = window.U, D = window.AID, HQ = window.HQ || {}, esc = U.esc;
const W = 1200, H = 675, F = '"Inter","Segoe UI",system-ui,-apple-system,Arial,sans-serif';
const C = {bg: '#f3f5f9', card: '#ffffff', line: '#dde3ec', text: '#1a2233', head: '#10141f', mut: '#5a6578', acc: '#0a6f99', ver: '#0c7a54', verBg: '#e3f4ec', rep: '#8a5500', repBg: '#fbf0dc', bts: '#4c1d95', btsBg: '#ede7fb',
  h0: '#e9edf3', h1: '#d3e6fb', h2: '#a6cdf6', h3: '#5b9fe6', h0t: '#4f5a6e', ht: '#0b1d38', up: '#0d7a52', down: '#c02828'};
const BRAND = 'ai-situation-room.vercel.app';
function rr(x, y, w, h, r, ctx){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function wrap(ctx, text, x, y, maxW, lh, maxLines){
  const words = String(text).split(/\s+/); let line = '', n = 0;
  for(let i = 0; i < words.length; i++){ const t = line ? line + ' ' + words[i] : words[i];
    if(ctx.measureText(t).width > maxW && line){ n++; if(maxLines && n >= maxLines){ let l = line; while(ctx.measureText(l + '…').width > maxW && l.length) l = l.slice(0, -1); ctx.fillText(l + '…', x, y); return y + lh; } ctx.fillText(line, x, y); y += lh; line = words[i]; } else line = t; }
  if(line){ ctx.fillText(line, x, y); y += lh; } return y;
}
function badge(ctx, x, y, kind, label){
  const txt = label || (kind === 'rep' ? 'REPORTED' : 'VERIFIED'); ctx.font = `700 13px ${F}`; const w = ctx.measureText(txt).width + 16;
  ctx.fillStyle = kind === 'rep' ? C.repBg : kind === 'bts' ? C.btsBg : C.verBg; rr(x, y, w, 22, 11, ctx); ctx.fill();
  ctx.fillStyle = kind === 'rep' ? C.rep : kind === 'bts' ? C.bts : C.ver; ctx.fillText(txt, x + 8, y + 16); return x + w + 8;
}
function frame(title, sub, badges){
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = C.card; rr(24, 24, W - 48, H - 48, 18, ctx); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.arc(58, 62, 6, 0, 7); ctx.fill();
  ctx.fillStyle = C.mut; ctx.font = `700 14px ${F}`; ctx.fillText('AI SITUATION ROOM', 72, 67);
  ctx.fillStyle = C.head; ctx.font = `800 34px ${F}`; ctx.fillText(title, 48, 112);
  ctx.fillStyle = C.mut; ctx.font = `500 17px ${F}`; ctx.fillText(sub, 48, 140);
  let bx = W - 48; (badges || []).slice().reverse().forEach(b => { ctx.font = `700 13px ${F}`; const w = ctx.measureText(b[1] || (b[0] === 'rep' ? 'REPORTED' : 'VERIFIED')).width + 16; bx -= w; badge(ctx, bx, 50, b[0], b[1]); bx -= 8; });
  ctx.strokeStyle = C.line; ctx.beginPath(); ctx.moveTo(48, H - 72); ctx.lineTo(W - 48, H - 72); ctx.stroke();
  ctx.fillStyle = C.acc; ctx.font = `700 16px ${F}`; ctx.fillText(BRAND, 48, H - 44);
  return {cv, ctx};
}
const foot = (ctx, txt) => { ctx.fillStyle = C.mut; ctx.font = `500 14px ${F}`; ctx.textAlign = 'right'; ctx.fillText(txt, W - 48, H - 44); ctx.textAlign = 'left'; };
const isReported = q => !!q;
// ---------- card builders ----------
function heat(){
  const M = U.months, cols = U.heatColumns();
  const items = U.uniq.filter(it => M.some((m, i) => !m.forecast && it.date.startsWith(m.key)));
  const nRep = items.filter(it => isReported(it.qualifier)).length;
  const {cv, ctx} = frame('Activity per lab per month', `Count of dated, sourced items · data as of ${U.fmtD(D.meta.as_of)}`, [['ver', `VERIFIED ${items.length - nRep}`], ['rep', `REPORTED ${nRep}`]]);
  const x0 = 48, y0 = 170, lw = 190, cw = (W - 96 - lw) / cols.length, rh = 46;
  ctx.font = `700 14px ${F}`; ctx.fillStyle = C.mut;
  cols.forEach((c, j) => { const x = x0 + lw + j * cw; const lbl = c.kind === 'total' ? 'Total' : M[c.i].mon + (c.i === U.NOW ? ' · NOW' : M[c.i].forecast ? ' est.' : '');
    ctx.fillStyle = c.kind !== 'total' && c.i === U.NOW ? '#c0392b' : C.mut; ctx.textAlign = 'center'; ctx.fillText(lbl, x + cw / 2, y0); });
  ctx.textAlign = 'left';
  U.LABS.forEach((l, r) => { const y = y0 + 14 + r * rh;
    ctx.fillStyle = (HQ[l.id] || {}).color || C.acc; ctx.fillRect(x0, y + 8, 5, rh - 16);
    ctx.fillStyle = C.head; ctx.font = `700 17px ${F}`; ctx.fillText(U.SHORT[l.id], x0 + 14, y + rh / 2 + 6);
    cols.forEach((c, j) => { const x = x0 + lw + j * cw + 3, w = cw - 6;
      if(c.kind === 'total'){ const t = M.reduce((a, _, i) => a + (U.labActivity(l.id, i) || 0), 0); ctx.strokeStyle = C.line; ctx.beginPath(); ctx.moveTo(x - 2, y + 4); ctx.lineTo(x - 2, y + rh - 4); ctx.stroke(); ctx.fillStyle = C.head; ctx.font = `800 18px ${F}`; ctx.textAlign = 'center'; ctx.fillText(t, x + w / 2, y + rh / 2 + 6); ctx.textAlign = 'left'; return; }
      const m = M[c.i];
      if(m.forecast){ ctx.save(); rr(x, y + 4, w, rh - 8, 6, ctx); ctx.clip(); ctx.fillStyle = '#eef6f2'; ctx.fillRect(x, y, w, rh); ctx.strokeStyle = 'rgba(12,122,84,.25)'; ctx.lineWidth = 3; for(let k = -rh; k < w; k += 9){ ctx.beginPath(); ctx.moveTo(x + k, y + rh); ctx.lineTo(x + k + rh, y); ctx.stroke(); } ctx.restore(); return; }
      const n = U.labActivity(l.id, c.i); ctx.fillStyle = !n ? C.h0 : n <= 2 ? C.h1 : n <= 9 ? C.h2 : C.h3; rr(x, y + 4, w, rh - 8, 6, ctx); ctx.fill();
      ctx.fillStyle = n ? C.ht : C.h0t; ctx.font = `700 16px ${F}`; ctx.textAlign = 'center'; ctx.fillText(n, x + w / 2, y + rh / 2 + 6); ctx.textAlign = 'left'; });
  });
  foot(ctx, 'Hatched = estimate window, no counts');
  return cv;
}
function compare(){
  const BM = window.BM, keys = ['eci', 'gpqa', 'arc2', 'fm13', 'sqa'], cols = keys.map(k => BM.PCOLS.find(c => c.key === k)).filter(Boolean);
  const top = BM.topPerLab(), rows = BM.data.rows.filter(r => top.has(BM.rkey(r))).sort((a, b) => (b.cells.eci ? b.cells.eci.v : -1) - (a.cells.eci ? a.cells.eci.v : -1));
  const {cv, ctx} = frame('Top model per lab · independent benchmarks', `${BM.data.source} · built ${BM.data.builtLabel} · n/r = not reported`, [['ver', 'VERIFIED · INDEPENDENT']]);
  const x0 = 48, y0 = 182, lw = 430, cw = (W - 96 - lw) / cols.length, rh = 50;
  const best = {}; cols.forEach(c => { const v = rows.map(r => r.cells[c.key] && r.cells[c.key].v).filter(v => v != null); best[c.key] = v.length ? Math.max(...v) : null; });
  ctx.font = `700 15px ${F}`; ctx.fillStyle = C.mut; ctx.fillText('Lab · model', x0, y0); ctx.textAlign = 'right'; cols.forEach((c, j) => ctx.fillText(BM.SHORTC[c.key] || c.label, x0 + lw + (j + 1) * cw - 10, y0)); ctx.textAlign = 'left';
  rows.forEach((r, i) => { const y = y0 + 14 + i * rh; if(i % 2 === 0){ ctx.fillStyle = '#f6f8fb'; ctx.fillRect(x0, y, W - 96, rh); }
    ctx.fillStyle = (HQ[r.lab] || {}).color || C.acc; ctx.fillRect(x0, y + 10, 5, rh - 20);
    ctx.fillStyle = C.mut; ctx.font = `600 15px ${F}`; ctx.fillText(U.SHORT[r.lab], x0 + 14, y + 31); ctx.fillStyle = C.head; ctx.font = `700 18px ${F}`; ctx.fillText(r.model.length > 28 ? r.model.slice(0, 27) + '…' : r.model, x0 + 170, y + 32);
    cols.forEach((c, j) => { const cell = r.cells[c.key], x = x0 + lw + (j + 1) * cw - 10; ctx.textAlign = 'right';
      if(!cell){ ctx.fillStyle = C.mut; ctx.font = `500 16px ${F}`; ctx.fillText('n/r', x, y + 32); }
      else { const top1 = cell.v === best[c.key]; ctx.fillStyle = top1 ? C.ver : C.head; ctx.font = `${top1 ? 800 : 600} 18px ${F}`; ctx.fillText((top1 ? '▲ ' : '') + BM.fmt(cell, c), x, y + 32); }
      ctx.textAlign = 'left'; }); });
  foot(ctx, '▲ = top among these 8 · highest-ECI model per lab');
  return cv;
}
function prog(lab){
  const P = window.P, BM = window.BM, L = D.labs[lab], st = (window.AISR_PST || {});
  let ms = L.models.filter(m => P.relD(m)).sort((a, b) => P.relD(a).localeCompare(P.relD(b)));
  if(st.tier === 'flag') ms = ms.filter(P.isFlag);
  ms = ms.slice(-6);
  const anyRep = ms.some(m => m.release_date && m.release_date.qualifier);
  const {cv, ctx} = frame(`${L.name} · model progression`, `Dated releases from the dataset · independent scores: ${BM.data.source}`, [['ver', 'VERIFIED']].concat(anyRep ? [['rep', 'REPORTED']] : []));
  const x0 = 48, y0 = 190, colW = (W - 96) / Math.max(1, ms.length), c = (HQ[lab] || {}).color || C.acc;
  ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + colW / 2, y0 + 16); ctx.lineTo(x0 + colW * (ms.length - .5), y0 + 16); ctx.stroke(); ctx.lineWidth = 1;
  let prev = null;
  ms.forEach((m, i) => { const x = x0 + i * colW, cx = x + colW / 2;
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx, y0 + 16, 9, 0, 7); ctx.fill();
    ctx.textAlign = 'center'; ctx.fillStyle = C.mut; ctx.font = `600 15px ${F}`; ctx.fillText(U.fmtD(P.relD(m)), cx, y0 + 52);
    ctx.fillStyle = C.head; ctx.font = `800 19px ${F}`; wrap(ctx, m.name.split(' / ')[0], cx, y0 + 82, colW - 16, 23, 2);
    ctx.fillStyle = C.mut; ctx.font = `500 14px ${F}`; ctx.fillText(U.pretty(m.role).slice(0, 26), cx, y0 + 140);
    const e = P.pv(lab, m, 'eci'), g = P.pv(lab, m, 'gpqa');
    ctx.fillStyle = C.head; ctx.font = `700 17px ${F}`; ctx.fillText(e != null ? `ECI ${e.toFixed(1)}` : 'ECI n/r', cx, y0 + 186); ctx.fillText(g != null ? `GPQA ${g.toFixed(1)}%` : 'GPQA n/r', cx, y0 + 212);
    if(e != null && prev != null){ const d = Math.round((e - prev) * 10) / 10; ctx.font = `800 15px ${F}`; const t = `${d > 0 ? '▲ +' : d < 0 ? '▼ ' : '= '}${d} ECI`; const w = ctx.measureText(t).width + 18; ctx.fillStyle = d > 0 ? C.verBg : d < 0 ? '#fde8e8' : '#eef1f6'; rr(cx - w / 2, y0 + 228, w, 26, 13, ctx); ctx.fill(); ctx.fillStyle = d > 0 ? C.up : d < 0 ? C.down : C.mut; ctx.fillText(t, cx, y0 + 246); }
    if(e != null) prev = e; ctx.textAlign = 'left'; });
  foot(ctx, `Δ = vs previous model with an ECI score · as of ${U.fmtD(D.meta.as_of)}`);
  return cv;
}
const ownSource = (b, name) => { const k = {openai: /OpenAI/i, anthropic: /Anthropic/i, google_deepmind: /Google|DeepMind/i, xai: /xAI|SpaceX/i, meta: /Meta/i, mistral: /Mistral/i, deepseek: /DeepSeek/i, alibaba_qwen: /Alibaba|Qwen/i}[b.lab]; return k && k.test(name || ''); };
function bts(i){
  const b = U.bts[i]; if(!b) return null;
  const {cv, ctx} = frame(`Beneath the Surface · ${U.LABNAME[b.lab]}`, 'Narrative vs. observed signal · the gap score is analytic judgment, not a fact', [['bts', `GAP ${b.gap_score}/10`]]);
  const colW = (W - 96 - 24) / 2, y0 = 168;
  [[0, 'THE NARRATIVE', b.claim_date, b.claim, b.claim_source_name], [1, 'OBSERVED SIGNAL', b.observed_date, b.observed_signal, b.observed_source_name]].forEach(([k, h, d, t, src]) => {
    const x = 48 + k * (colW + 24); ctx.fillStyle = k ? '#fdf1f1' : '#f2effc'; rr(x, y0, colW, 360, 12, ctx); ctx.fill();
    ctx.fillStyle = k ? C.down : C.bts; ctx.font = `800 14px ${F}`; ctx.fillText(h, x + 18, y0 + 30);
    ctx.fillStyle = C.mut; ctx.font = `600 15px ${F}`; ctx.fillText(U.fmtD(d), x + 18, y0 + 54);
    ctx.fillStyle = C.head; ctx.font = `500 19px ${F}`; wrap(ctx, t, x + 18, y0 + 86, colW - 36, 26, 9);
    ctx.fillStyle = C.mut; ctx.font = `600 14px ${F}`; ctx.fillText(String(src || '').slice(0, 40), x + 18, y0 + 340);
    badge(ctx, x + colW - 120, y0 + 324, ownSource(b, src) ? 'ver' : 'rep'); });
  foot(ctx, `Gap meter ${b.gap_score}/10 · both sides dated and sourced`);
  return cv;
}
function movers(){
  const m = window.MK && window.MK.movers && window.MK.movers(); if(!m) return null;
  const {cv, ctx} = frame(`AI stocks · top movers (${m.per})`, `Snapshot ${m.asOf} · prices may be delayed · not investment advice`, [['ver', 'MARKET DATA']]);
  const cards = [['TOP GAINER', m.up.t, m.up.name, m.up[window.MK.state.per]], ['TOP LAGGARD', m.dn.t, m.dn.name, m.dn[window.MK.state.per]]].concat(m.seg ? [['LEADING SEGMENT', m.seg.name, `average of ${m.seg.n} companies`, m.seg.avg]] : []);
  const cw = (W - 96 - 24 * (cards.length - 1)) / cards.length;
  cards.forEach(([h, big, sub, v], i) => { const x = 48 + i * (cw + 24), y = 190; ctx.fillStyle = '#f6f8fb'; rr(x, y, cw, 330, 14, ctx); ctx.fill();
    ctx.fillStyle = C.mut; ctx.font = `800 15px ${F}`; ctx.fillText(h, x + 22, y + 38);
    ctx.fillStyle = C.head; ctx.font = `800 ${String(big).length > 14 ? 30 : 46}px ${F}`; wrap(ctx, big, x + 22, y + 100, cw - 44, 40, 2);
    ctx.fillStyle = v >= 0 ? C.up : C.down; ctx.font = `800 44px ${F}`; ctx.fillText(`${v >= 0 ? '+' : ''}${v.toFixed(Math.abs(v) >= 100 ? 0 : 1)}%`, x + 22, y + 220);
    ctx.fillStyle = C.mut; ctx.font = `500 17px ${F}`; wrap(ctx, sub || '', x + 22, y + 264, cw - 44, 22, 2); });
  foot(ctx, 'Source: Yahoo Finance snapshot');
  return cv;
}
function stackCard(o){
  const {cv, ctx} = frame(`My AI stack · ${o.role}`, o.sum.join(' · ').slice(0, 110), [['ver', 'VENDOR PRICES']]);
  const picks = o.picks.slice(0, 6), cw = (W - 96 - 24) / 2, rh = 128;
  picks.forEach((p, i) => { const x = 48 + (i % 2) * (cw + 24), y = 166 + Math.floor(i / 2) * (rh + 10);
    ctx.fillStyle = '#f6f8fb'; rr(x, y, cw, rh, 12, ctx); ctx.fill(); ctx.fillStyle = (HQ[p.lab] || {}).color || C.acc; ctx.fillRect(x, y + 14, 5, rh - 28);
    ctx.fillStyle = C.mut; ctx.font = `700 13px ${F}`; ctx.fillText(String(p.job).toUpperCase(), x + 20, y + 28);
    ctx.fillStyle = C.head; ctx.font = `800 24px ${F}`; ctx.fillText(p.name, x + 20, y + 60); ctx.fillStyle = C.mut; ctx.font = `500 16px ${F}`; ctx.fillText(p.vendor, x + 20, y + 84);
    ctx.fillStyle = C.text; ctx.font = `600 15px ${F}`; wrap(ctx, p.price, x + 20, y + 110, cw - 40, 18, 1); });
  foot(ctx, `Prices checked ${o.checked} on vendor sites · not an endorsement`);
  return cv;
}
// ---------- modal: preview, download, copy ----------
function show(cv, name, title){
  let m = document.getElementById('shareModal'); if(m) m.remove();
  m = document.createElement('div'); m.id = 'shareModal'; m.className = 'sharemodal';
  const url = cv.toDataURL('image/png');
  m.innerHTML = `<div class="box" role="dialog" aria-modal="true" aria-labelledby="shareT" tabindex="-1"><div class="act-modal-hd"><h3 id="shareT">${esc(title)}</h3><button type="button" class="act-close" data-sclose aria-label="Close">×</button></div>
    <img src="${url}" alt="${esc(title)} (1200 × 675 image)" width="1200" height="675">
    <div class="sharebar"><a class="tbtn" href="${url}" download="${esc(name)}.png">Download PNG</a><button type="button" class="tbtn" data-scopy>Copy image</button><span class="d" data-smsg aria-live="polite">1200 × 675 · light theme</span></div></div>`;
  document.body.appendChild(m); const prev = document.activeElement; m.querySelector('.box').focus();
  const close = () => { m.remove(); if(prev && prev.focus) prev.focus(); };
  m.querySelectorAll('[data-sclose]').forEach(b => b.onclick = close); m.onclick = e => { if(e.target === m) close(); };
  m.addEventListener('keydown', e => { if(e.key === 'Escape'){ e.preventDefault(); close(); } });
  m.querySelector('[data-scopy]').onclick = () => copy(cv, m.querySelector('[data-smsg]'));
  window.__lastShare = {name, w: cv.width, h: cv.height, url};
}
function copy(cv, msgEl){
  cv.toBlob(async blob => { try { await navigator.clipboard.write([new ClipboardItem({'image/png': blob})]); if(msgEl) msgEl.textContent = 'Image copied'; }
    catch(e){ const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'ai-situation-room.png'; a.click(); if(msgEl) msgEl.textContent = 'Copy not allowed here, so the PNG was downloaded'; } }, 'image/png');
}
const SHARE = {
  build: (kind, arg) => kind === 'heat' ? heat() : kind === 'compare' ? compare() : kind === 'prog' ? prog(arg) : kind === 'bts' ? bts(+arg) : kind === 'movers' ? movers() : null,
  open(kind, arg){ const cv = SHARE.build(kind, arg); if(!cv) return; if(window.AISR_TRACK) AISR_TRACK.action('share-png'); const names = {heat: 'activity-heatmap', compare: 'top-model-per-lab', prog: `progression-${arg}`, bts: `beneath-the-surface-${(U.bts[+arg] || {}).lab}`, movers: 'top-movers'};
    show(cv, 'aisr-' + names[kind], {heat: 'Activity per lab per month', compare: 'Top model per lab', prog: 'Model progression', bts: 'Beneath the Surface', movers: 'Top movers'}[kind]); },
  stack(o, msgEl){ const cv = stackCard(o); if(window.AISR_TRACK) AISR_TRACK.action('share-png'); show(cv, 'aisr-my-ai-stack', 'My AI stack'); copy(cv, document.querySelector('#shareModal [data-smsg]') || msgEl); }
};
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-share]'); if(!b) return; e.preventDefault(); e.stopPropagation();
  SHARE.open(b.dataset.share, b.dataset.share === 'prog' ? b.dataset.lab : b.dataset.btsI); }, true);
window.SHARE = SHARE;
})();
