// AI Situation Room — "Find my AI stack" quiz. Runs entirely in the browser: no network calls. The only storage is the optional
// "Save & track price drops" snapshot (localStorage, after Sign in with X), which stays on this device.
(function(){
const T = window.STACK_TOOLS || [], META = window.STACK_META || {}, esc = (window.U && window.U.esc) || (s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const root = document.getElementById('v-stack'); if(!root) return;
const SHORT = (window.U && window.U.SHORT) || {};

const ROLES = [
  ['mgr','Manager / executive','🧭'],['doc','Doctor / clinician','🩺'],['owner','Small business owner','🏪'],['dev','Developer','💻'],
  ['mkt','Marketing / sales','📣'],['edu','Teacher / student','🎓'],['law','Lawyer / finance','⚖️'],['res','Researcher','🔬'],
  ['creator','Creator','🎬'],['other','Something else','✨']];
const TASKS = {
  email:'Email & messages', meetings:'Meeting notes', writing:'Writing & editing', research:'Research & quick answers', docs:'Docs, slides & wikis',
  data:'Spreadsheets & numbers', automate:'Automate repetitive work', code:'Code & build apps', notes_clin:'Clinical notes / charting',
  evidence:'Clinical evidence lookup', lit:'Literature review', contracts:'Contract review & drafting', legal_research:'Legal research',
  books:'Bookkeeping & invoices', support:'Customer support', sales:'Sales & CRM', social:'Social & marketing content', design:'Design & images',
  video:'Video & audio', lessons:'Lesson plans & grading', study:'Studying & tutoring', translate:'Translation', store:'Online store'};
const ROLE_TASKS = {
  mgr:['email','meetings','docs','data','research','writing','automate'],
  doc:['notes_clin','evidence','lit','email','writing','research'],
  owner:['email','books','support','social','sales','store','automate','docs','design'],
  dev:['code','automate','docs','research','meetings','writing'],
  mkt:['social','sales','writing','design','video','email','meetings'],
  edu:['lessons','study','docs','research','writing','translate'],
  law:['contracts','legal_research','books','email','docs','meetings'],
  res:['lit','research','data','writing','code','meetings'],
  creator:['video','design','social','writing','store','translate'],
  other:['email','writing','research','meetings','docs','automate','design','study']};
const BUDGETS = [['free','Free only','Free plans or free tiers'],['u30','Under $30 / month','Roughly one or two paid plans'],['u100','Under $100 / month','A few paid tools'],['co','My company pays','Business and enterprise tools too']];
const ECOS = [['google','Google Workspace / Gmail'],['microsoft','Microsoft 365 / Outlook / Teams'],['slack','Slack'],['zoom','Zoom'],['apple','Apple devices'],['none','None of these / not sure']];
const AUTON = [['1','Just a chat helper','I ask, it answers. Nothing happens without me.'],['2','Drafts I approve','It prepares emails, notes and docs; I review before anything goes out.'],['3','Agents that act for me','It can run tasks and workflows on its own, within limits I set.']];
const PRIV = [['none','Nothing special','Everyday work information.'],['conf','Confidential client or company data','Contracts, finances, client files, unreleased plans.'],['hipaa','Patient health information (HIPAA)','Anything that identifies a patient.']];
const JOBS = {assistant:'General assistant', suite:'Inside apps you already use', meetings:'Notes & meetings', writing:'Writing & docs', research:'Research', automation:'Automation & agents', build:'Coding & app building', role:'For your role', create:'Design & media'};
const JOB_ORDER = ['assistant','suite','meetings','writing','research','automation','build','role','create'];
const LABN = {openai:'OpenAI', anthropic:'Anthropic', google_deepmind:'Google DeepMind', xai:'xAI', mistral:'Mistral AI', meta:'Meta', deepseek:'DeepSeek', alibaba_qwen:'Alibaba / Qwen'};
const STEPS = [['r','Your role'],['t','Top tasks'],['b','Budget'],['e','Apps you use'],['a','Autonomy'],['p','Privacy']];
const AUT_LBL = {1:'Chat helper', 2:'Drafts you approve', 3:'Can act on its own'};
const ROLE_SUB = {mgr:'Email, meetings, docs and reports', doc:'Charting, evidence and patient letters', owner:'Invoices, support, sales and posts', dev:'Code, automation and docs',
  mkt:'Content, campaigns and CRM', edu:'Lessons, grading and study help', law:'Contracts, research and bookkeeping', res:'Literature, data and writing', creator:'Video, design and social', other:'A general mix of everyday work'};
const SINGLE = {r:1, b:1, a:1, p:1};
const SAMPLES = {dev: {r:'dev', t:['code','automate','docs'], b:'u30', e:['google','slack'], a:'3', p:'none'}, mgr: {r:'mgr', t:['email','meetings','docs'], b:'co', e:['microsoft','zoom'], a:'2', p:'conf'}};
const SAVE_KEY = 'aisr-stack-saved';

// Lab ids used when a recommended tool is a model-family assistant (or a close sibling).
// x.lab wins when present; this map covers tools that should still show a current model.
const FAMILY_LAB = {
  chatgpt:'openai', claude:'anthropic', claudecode:'anthropic',
  gemini:'google_deepmind', gworkspace:'google_deepmind', gnotebook:'google_deepmind',
  grok:'xai', lechat:'mistral'
};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function isoDate(v){
  if(!v) return '';
  if(typeof v === 'string'){
    const m = v.match(/^(\d{4}-\d{2}-\d{2})/);
    return (m && v !== 'unknown') ? m[1] : '';
  }
  if(typeof v === 'object') return isoDate(v.date || v.value);
  return '';
}
function fmtMD(iso){ const s = isoDate(iso); if(!s) return ''; const [y,m,d] = s.split('-').map(Number); return (MONTHS[m-1]||'') + ' ' + d; }
function fmtMDY(iso){ const s = fmtMD(iso); return s ? s + ', ' + isoDate(iso).slice(0,4) : ''; }
function isUnreleased(st){
  st = String(st||'').toLowerCase();
  return /in_training|not_released|announced_not_confirmed|not_confirmed_shipped|superseded|legacy/.test(st);
}
function latestModel(labId){
  const lab = window.AID && window.AID.labs && window.AID.labs[labId];
  if(!lab || !Array.isArray(lab.models) || !lab.models.length) return null;
  const ranked = lab.models.map(m => {
    const date = isoDate(m && m.release_date);
    if(!date || isUnreleased(m.status)) return null;
    const st = String(m.status||'').toLowerCase();
    const role = String(m.role||'').toLowerCase();
    let rank = 1;
    if(/generally_available|open_weights/.test(st)) rank += 2;
    if(/restricted|limited_preview|preview/.test(st)) rank -= 1;
    if(/flagship/.test(role)) rank += 1;
    return {name: m.name, date, rank};
  }).filter(Boolean);
  if(!ranked.length) return null;
  ranked.sort((a,b) => b.date.localeCompare(a.date) || b.rank - a.rank);
  return ranked[0];
}
function recentChange(x){
  const hist = Array.isArray(x.price_history) ? x.price_history : [];
  const cutoff = Date.now() - 14*24*60*60*1000;
  let best = null;
  hist.forEach(h => {
    const d = isoDate(h && h.date);
    if(!d) return;
    const t = Date.parse(d + 'T00:00:00');
    if(!Number.isFinite(t) || t < cutoff) return;
    if(!best || d > best.date) best = {date:d, from:h.from, to:h.to, demo_only:!!h.demo_only};
  });
  return best;
}
function catalogLine(){
  const n = META.tools_count || T.length;
  const d = fmtMDY(META.updated) || META.checkedLabel || '';
  const sm = window.AISR_SITE_META || {}, dl = sm.updatedAtLabel || '';
  const demo = META.demoNote ? `<div class="stk-demo">${esc(META.demoNote)}</div>` : '';
  return `<div class="stk-cat">Catalog prices checked ${esc(d || 'date unknown')} · ${n} tools${dl ? ` · site data updated ${esc(dl)}` : ''}</div>${demo}`;
}


let S = {r:'', t:[], b:'', e:[], a:'', p:''}, step = 0, showing = 'quiz', intent = 0, advT = null;
// keys 1–9 and 0 pick the 1st–10th option of the current step
document.addEventListener('keydown', e => {
  if(showing !== 'quiz' || !root.classList.contains('open') || e.altKey || e.ctrlKey || e.metaKey) return;
  if(e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'radio' && e.target.type !== 'checkbox') return;
  if(!/^[0-9]$/.test(e.key)) return;
  const n = e.key === '0' ? 9 : +e.key - 1, inp = root.querySelectorAll('#stkForm .stk-opt input')[n]; if(!inp || inp.disabled) return;
  e.preventDefault(); intent = Date.now(); inp.click();
});
function savedGet(){ try { return JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch(e){ return null; } }
// price changes since the saved snapshot (compares the published starting price per tool; no alerts are sent)
function savedDiff(sv){
  return (sv && sv.tools || []).map(o => { const x = T.find(t => t.id === o.id); if(!x) return null;
    if(o.fromUSD != null && x.fromUSD != null && x.fromUSD !== o.fromUSD) return {x, from: o.price, to: x.price, drop: x.fromUSD < o.fromUSD};
    if(o.price !== x.price) return {x, from: o.price, to: x.price, drop: false};
    return null; }).filter(Boolean);
}
function savedLine(){
  const sv = savedGet(); if(!sv) return '';
  const ch = savedDiff(sv), drops = ch.filter(c => c.drop);
  return `<div class="stk-saved" role="status">★ Saved stack from ${esc(fmtMDY(sv.savedAt))} (${sv.tools.length} tools): ${ch.length ? `${drops.length} price drop${drops.length === 1 ? '' : 's'}, ${ch.length - drops.length} other change${ch.length - drops.length === 1 ? '' : 's'} since you saved — ${ch.map(c => `<b>${esc(c.x.name)}</b> ${esc(c.from)} → ${esc(c.to)}`).join('; ')}` : 'no published price changes since you saved'}. <a href="#${esc(sv.hash)}">Open</a> · <button type="button" class="linkbtn" id="stkForget">Forget</button></div>`;
}

// ---------- scoring ----------
function budgetOK(x){
  if(S.b === 'co') return true;
  if(x.free) return true;
  if(S.b === 'free') return false;
  if(x.fromUSD == null) return S.b === 'u100' && x.cat === 'role'; // no public price: only for bigger budgets
  const lim = S.b === 'u30' ? 30 : 100;
  return x.fromUSD != null && x.fromUSD < lim;
}
function score(x){
  if(!budgetOK(x)) return -1e9;
  const eco = S.e.filter(e => e !== 'none');
  let s = 0;
  if(x.roles.includes(S.r)) s += 3; else if(x.roles.includes('*')) s += 1; else return -1e9;
  const hits = x.tasks.filter(k => S.t.includes(k)).length; s += hits * 2.5;
  if(x.cat === 'suite'){ if(!x.fits.some(f => eco.includes(f))) return -1e9; s += 2.5; }
  else if(x.fits.some(f => eco.includes(f))) s += 1.5;
  const a = +S.a || 2;
  if(x.cat === 'automation' && a === 1) return -1e9;
  if(a === 3 && x.autonomy === 3) s += 1.5;
  if(a === 1 && x.autonomy === 1) s += 0.5;
  if(S.p === 'hipaa' && x.tasks.includes('notes_clin') && !x.compliance) return -1e9;
  if(S.p !== 'none' && x.compliance) s += 2;
  if((S.b === 'free' || S.b === 'u30') && x.free) s += 0.5;
  if(S.b === 'co' && x.fromUSD == null) s += 0.3;
  return s + (x.lab ? 0.1 : 0);
}
function recommend(){
  const sc = T.map(x => ({x, s:score(x), hits:x.tasks.filter(k => S.t.includes(k))})).filter(o => o.s > -1e8);
  const by = (f) => sc.filter(f).sort((a,b) => b.s - a.s);
  const out = [], has = id => out.some(o => o.x.id === id), add = o => { if(o && !has(o.x.id) && out.length < 6) out.push(o); };
  add(by(o => o.x.cat === 'assistant')[0]);
  const eco = S.e.filter(e => e !== 'none');
  if(eco.length) add(by(o => o.x.cat === 'suite' && o.hits.length)[0]);
  S.t.forEach(k => add(by(o => o.hits.includes(k) && !has(o.x.id) && o.x.cat !== 'assistant')[0]));
  if(+S.a === 3 && !out.some(o => o.x.autonomy === 3 && o.x.cat !== 'assistant')) add(by(o => o.x.cat === 'automation' && !has(o.x.id))[0]);
  by(o => o.hits.length && !has(o.x.id)).forEach(o => { if(out.length < 5) add(o); });
  by(o => !has(o.x.id)).forEach(o => { if(out.length < 3) add(o); });
  return out;
}
function tryFirst(picks){
  const p = picks.find(o => o.hits.includes(S.t[0]) && o.x.cat !== 'assistant') || picks.find(o => o.x.cat !== 'assistant') || picks[0];
  return p ? `<b>${esc(p.x.name)}:</b> ${esc(p.x.first)}` : '';
}

// ---------- hash (share link) ----------
const enc = () => 'stack/' + new URLSearchParams({r:S.r, t:S.t.join(','), b:S.b, e:S.e.join(','), a:S.a, p:S.p}).toString().replace(/%2C/g, ',');
function dec(h){
  const q = new URLSearchParams(h.replace(/^#?stack\/?/, '')); const n = {r:q.get('r')||'', t:(q.get('t')||'').split(',').filter(Boolean), b:q.get('b')||'', e:(q.get('e')||'').split(',').filter(Boolean), a:q.get('a')||'', p:q.get('p')||''};
  if(!ROLES.some(r => r[0] === n.r)) return null;
  n.t = n.t.filter(k => (ROLE_TASKS[n.r] || []).includes(k)).slice(0, 3);
  if(!BUDGETS.some(b => b[0] === n.b)) n.b = 'u30';
  n.e = n.e.filter(e => ECOS.some(x => x[0] === e));
  if(!AUTON.some(a => a[0] === n.a)) n.a = '2';
  if(!PRIV.some(p => p[0] === n.p)) n.p = 'none';
  return n;
}

// ---------- rendering ----------
const opt = (type, name, val, label, hint, on, extra) => `<label class="stk-opt${on ? ' on' : ''}"><input type="${type}" name="${name}" value="${esc(val)}"${on ? ' checked' : ''}${extra||''}><span class="stk-ol">${label}</span>${hint ? `<span class="stk-oh">${esc(hint)}</span>` : ''}</label>`;
function stepBody(){
  const k = STEPS[step][0];
  if(k === 'r') return q('What best describes your work?', '', `<div class="stk-grid" role="radiogroup" aria-label="Role">${ROLES.map(([v,l,i]) => opt('radio','r',v,`<span class="stk-ic" aria-hidden="true">${i}</span>${esc(l)}`,ROLE_SUB[v],S.r===v)).join('')}</div>`);
  if(k === 't'){ const list = ROLE_TASKS[S.r] || ROLE_TASKS.other; const full = S.t.length >= 3;
    return q('What do you want help with most?', 'Pick up to 3.', `<div class="stk-grid" role="group" aria-label="Tasks">${list.map(v => opt('checkbox','t',v,esc(TASKS[v]),'',S.t.includes(v), full && !S.t.includes(v) ? ' disabled' : '')).join('')}</div><div class="stk-count" aria-live="polite">${S.t.length} of 3 selected</div>`); }
  if(k === 'b') return q('What can you spend each month?', 'Starting prices are what the vendor published; many tools also have free tiers.', `<div class="stk-grid c2" role="radiogroup" aria-label="Budget">${BUDGETS.map(([v,l,h]) => opt('radio','b',v,esc(l),h,S.b===v)).join('')}</div>`);
  if(k === 'e') return q('Which of these do you already use?', 'Pick any. We favor tools that work where you already are.', `<div class="stk-grid c2" role="group" aria-label="Apps you use">${ECOS.map(([v,l]) => opt('checkbox','e',v,esc(l),'',S.e.includes(v))).join('')}</div>`);
  if(k === 'a') return q('How much should the AI do on its own?', '', `<div class="stk-grid c1" role="radiogroup" aria-label="Autonomy">${AUTON.map(([v,l,h]) => opt('radio','a',v,esc(l),h,S.a===v)).join('')}</div>`);
  if(k === 'p') return q('Any privacy or compliance needs?', '', `<div class="stk-grid c1" role="radiogroup" aria-label="Privacy">${PRIV.map(([v,l,h]) => opt('radio','p',v,esc(l),h,S.p===v)).join('')}</div>`);
}
const q = (title, hint, body) => `<fieldset class="stk-fs"><legend class="stk-q" id="stkQ" tabindex="-1">${esc(title)}</legend>${hint ? `<div class="stk-hint">${esc(hint)}</div>` : ''}${body}</fieldset>`;
const valid = i => { const k = STEPS[i][0]; return k === 't' ? S.t.length > 0 : k === 'e' ? true : !!S[k]; };
const doneUpTo = () => { let i = 0; while(i < STEPS.length && valid(i)) i++; return i; };

function intro(){
  return `<div class="stk-hero"><h2>✦ Find my AI stack</h2><div class="sub">Six quick questions, then a starter set of AI tools that fit your role, budget and the apps you already use. <b class="stk-priv">🔒 Your answers stay in this browser: nothing is sent or tracked, and nothing is saved unless you choose Save.</b></div>${catalogLine()}${savedLine()}</div>`;
}
function renderQuiz(focus){
  const reach = doneUpTo();
  root.innerHTML = intro() + `<div class="stk-panel">
    <ol class="stk-steps" aria-label="Quiz steps">${STEPS.map(([k,l],i) => `<li><button type="button" class="stk-step${i===step?' on':''}${i<step||valid(i)&&i<=reach?' done':''}" data-go="${i}" ${i>reach?'disabled':''} aria-current="${i===step?'step':'false'}"><span class="n">${i+1}</span><span class="l">${esc(l)}</span></button></li>`).join('')}</ol>
    <div class="stk-bar" aria-hidden="true"><span style="width:${Math.round((step)/STEPS.length*100)}%"></span></div>
    <form class="stk-body stk-in" id="stkForm" novalidate>${stepBody()}
      <div class="stk-nav"><button type="button" class="tbtn" id="stkBack" ${step===0?'disabled':''}>← Back</button><span class="spacer"></span>${step === 0 ? `<span class="stk-sample">Preview sample <button type="button" class="linkbtn" data-sample="dev">Developer</button> or <button type="button" class="linkbtn" data-sample="mgr">Executive</button> stack →</span>` : ''}<span class="stk-sc">Step ${step+1} of ${STEPS.length}</span><button type="submit" class="stk-go" id="stkNext" ${valid(step)?'':'disabled'}>${step===STEPS.length-1?'Show my stack →':'Next →'}</button></div>
      <div class="stk-keys d">Tip: press 1–9 or 0 to pick an option.${SINGLE[STEPS[step][0]] && step < STEPS.length - 1 ? ' Single-choice steps move on by themselves.' : ''}</div>
    </form></div>${foot()}`;
  const f = root.querySelector('#stkForm');
  root.querySelectorAll('[data-sample]').forEach(b => b.onclick = () => { const x = SAMPLES[b.dataset.sample]; S = {r:x.r, t:x.t.slice(), b:x.b, e:x.e.slice(), a:x.a, p:x.p}; if(window.AISR_TRACK) AISR_TRACK.action('stack-sample'); showResults(true); });
  f.addEventListener('pointerdown', e => { if(e.target.closest('.stk-opt')) intent = Date.now(); });
  f.addEventListener('change', e => {
    const i = e.target; if(!i.name) return;
    if(i.type === 'radio'){ S[i.name] = i.value; if(i.name === 'r') S.t = S.t.filter(k => ROLE_TASKS[i.value].includes(k)); }
    else { const arr = S[i.name]; if(i.checked){ if(i.name === 'e' && i.value === 'none') S.e = ['none']; else { if(i.name === 'e') S.e = S.e.filter(x => x !== 'none'); if(!S[i.name].includes(i.value)) S[i.name].push(i.value); } } else S[i.name] = arr.filter(x => x !== i.value); }
    const name = i.name, val = i.value; renderQuiz(false);
    const again = root.querySelector(`input[name="${name}"][value="${val}"]`); if(again) again.focus();
    // single-choice steps move on ~250 ms after a click or number key (arrow keys inside the group do not auto-advance)
    if(i.type === 'radio' && SINGLE[name] && Date.now() - intent < 1500){ intent = 0; clearTimeout(advT);
      if(step < STEPS.length - 1) advT = setTimeout(() => { if(showing === 'quiz' && STEPS[step][0] === name && valid(step)){ step++; renderQuiz(true); } }, 250);
      else { const nx = root.querySelector('#stkNext'); if(nx) setTimeout(() => nx.focus(), 0); } }
  });
  f.addEventListener('submit', e => { e.preventDefault(); if(!valid(step)) return; if(step < STEPS.length - 1){ step++; renderQuiz(true); } else { if(window.AISR_TRACK) AISR_TRACK.action('stack-complete'); showResults(true); } });
  root.querySelector('#stkBack').onclick = () => { if(step > 0){ step--; renderQuiz(true); } };
  root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { step = +b.dataset.go; renderQuiz(true); });
  if(focus){ const lg = root.querySelector('#stkQ'); if(lg) lg.focus({preventScroll:true}); }
}
// why this lab's model: its best independent ECI and GPQA from the Epoch matrix, with rank among the 8 labs
function whyModel(lab){
  const BMx = window.BM; if(!BMx || !lab) return '';
  const part = key => { const col = BMx.PCOLS.find(c => c.key === key); if(!col) return null; const all = (window.U ? window.U.LABS : []).map(l => ({lab: l.id, b: BMx.labBest(l.id).find(x => x.col.key === key)})).filter(x => x.b && x.b.cell).sort((a, b) => b.b.cell.v - a.b.cell.v);
    const me = all.find(x => x.lab === lab); if(!me) return null; return {col, b: me.b, rank: all.indexOf(me) + 1, n: all.length}; };
  const e = part('eci'), g = part('gpqa'); if(!e && !g) return '<div class="stk-why2 d">Independent scores: not reported for this lab in the Epoch matrix.</div>';
  const bit = x => x ? `${esc(x.col.key === 'eci' ? 'ECI' : 'GPQA')} <b>${esc(BMx.fmt(x.b.cell, x.col))}</b> <span class="d">(#${x.rank} of ${x.n} labs · ${esc(x.b.row.model)})</span>` : '';
  return `<div class="stk-why2" title="Independent scores, Epoch AI, best model per lab · built ${esc(BMx.data.builtLabel)}">Why this model family: ${[bit(e), bit(g)].filter(Boolean).join(' · ')}</div>`;
}
const rlabel = () => (ROLES.find(r => r[0] === S.r) || [,''])[1];
function card(o, job){
  const x = o.x;
  const lab = x.lab ? `<button type="button" class="stk-lab" data-lab="${esc(x.lab)}">See ${esc(LABN[x.lab] || SHORT[x.lab] || x.lab)} on the dashboard →</button>` : '';
  const labId = x.lab || FAMILY_LAB[x.id];
  const model = labId ? latestModel(labId) : null;
  const modelLine = model ? `<div class="stk-model">Latest model: <b>${esc(model.name)}</b>${model.date ? ' · released ' + esc(fmtMDY(model.date)) : ''}</div>${whyModel(labId)}` : '';
  const checked = fmtMD(x.checked);
  const checkedLbl = checked ? `<span class="stk-checked">Price checked ${esc(checked)}</span>` : '';
  const chg = recentChange(x);
  const chgChip = chg ? `<span class="stk-chgwrap"><button type="button" class="stk-chg" aria-expanded="false" aria-label="${chg.demo_only ? 'Demo price change details' : 'Price change details'}">Price changed</button><span class="stk-chgtip" role="tooltip"><b>${chg.demo_only ? 'Demo example (not a real vendor change)' : 'Price changed ' + esc(fmtMD(chg.date))}</b><div>Was: ${esc(chg.from || '—')}</div><div>Now: ${esc(chg.to || x.price || '—')}</div></span></span>` : '';
  return `<article class="stk-card stk-in" role="listitem" aria-label="${esc(job + ': ' + x.name)}">
    <div class="stk-job">${esc(job)}</div>
    <div class="stk-ch"><h4>${esc(x.name)}</h4><span class="stk-vd">${esc(x.vendor)}</span></div>
    ${modelLine}
    <p class="stk-why">${esc(x.why)}</p>
    ${o.hits.length ? `<div class="stk-tags">${o.hits.map(k => `<span>${esc(TASKS[k])}</span>`).join('')}</div>` : ''}
    <div class="stk-price"><b>${x.fromUSD == null && !x.free ? 'See vendor' : 'Price'}</b> ${esc(x.price === 'See vendor' ? 'No public price; ask the vendor.' : x.price)}${x.free ? ' <span class="stk-free">FREE TIER</span>' : ''}</div>
    <div class="stk-price-meta">${checkedLbl}${chgChip}</div>
    <div class="stk-meta"><span title="How much this tool can do on its own">⚙ ${esc(AUT_LBL[x.autonomy])}</span>${x.compliance ? `<span class="stk-comp" title="As stated by the vendor; confirm with your compliance team">🛡 ${esc(x.compliance)}</span>` : ''}</div>
    <div class="stk-links"><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Official site ↗</a>${lab}</div>
  </article>`;
}
function showResults(push){
  showing = 'results';
  const picks = recommend();
  if(push){ try { history.replaceState(null, '', '#' + enc()); } catch(e){} }
  const groups = JOB_ORDER.map(j => [j, picks.filter(o => o.x.cat === j)]).filter(g => g[1].length);
  const eco = S.e.filter(e => e !== 'none').map(e => ECOS.find(x => x[0] === e)[1].split(' /')[0]);
  const sum = [rlabel(), (BUDGETS.find(b => b[0] === S.b)||[,''])[1], eco.length ? 'uses ' + eco.join(', ') : '', (AUTON.find(a => a[0] === S.a)||[,''])[1].toLowerCase(), S.p === 'hipaa' ? 'HIPAA' : S.p === 'conf' ? 'confidential data' : ''].filter(Boolean);
  const warn = S.p === 'hipaa' ? `<div class="stk-warn">🩺 <b>Patient data:</b> only enter patient information into a tool your organization has a signed BAA with. We show HIPAA/BAA notes only where the vendor publishes them; confirm with your compliance team. General assistants are listed for non-patient work (reading, writing, research).</div>`
    : S.p === 'conf' ? `<div class="stk-warn">🔐 <b>Confidential data:</b> use business or enterprise plans and read each vendor’s data-use terms before uploading client or company files.</div>` : '';
  root.innerHTML = intro() + `<div class="stk-panel stk-res">
    <div class="stk-rh"><div><div class="tl">Your stack</div><h3>${picks.length} tools for a ${esc(rlabel().toLowerCase())}</h3><div class="stk-sum">${sum.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>
      <div class="stk-acts"><button type="button" class="tbtn" id="stkEdit">✎ Edit answers</button><button type="button" class="tbtn" id="stkCopy">🔗 Copy share link</button><button type="button" class="tbtn" id="stkPng">🖼 Copy Stack Card PNG</button><button type="button" class="tbtn" id="stkSave">★ Save &amp; Track Price Drops</button><button type="button" class="tbtn" id="stkReset">↺ Start over</button><span class="stk-copied" id="stkCopied" aria-live="polite"></span></div></div>
    <div class="stk-first"><div class="tl">What to try first this week</div><div>${tryFirst(picks)}</div></div>
    ${warn}
    <div class="stk-cards" role="list">${groups.map(([j, os]) => os.map(o => card(o, JOBS[j])).join('')).join('')}</div>
    <div class="stk-share">The share link stores your answers only in the part after <code>#</code>, which browsers don’t send to any server.</div>
  </div>${foot()}`;
  root.querySelector('#stkEdit').onclick = () => { showing = 'quiz'; step = 0; renderQuiz(true); };
  root.querySelector('#stkReset').onclick = () => { S = {r:'', t:[], b:'', e:[], a:'', p:''}; step = 0; showing = 'quiz'; try { history.replaceState(null, '', '#stack'); } catch(e){} renderQuiz(true); };
  root.querySelector('#stkCopy').onclick = async () => {
    const url = location.href.split('#')[0] + '#' + enc(), m = root.querySelector('#stkCopied');
    try { await navigator.clipboard.writeText(url); m.textContent = 'Link copied'; } catch(e){ window.prompt('Copy this link:', url); }
    setTimeout(() => { m.textContent = ''; }, 2500);
  };
  root.querySelector('#stkPng').onclick = () => { if(window.SHARE) window.SHARE.stack({role: rlabel(), sum, picks: picks.map(o => ({name: o.x.name, vendor: o.x.vendor, job: JOBS[o.x.cat] || '', price: o.x.price, lab: o.x.lab || FAMILY_LAB[o.x.id] || ''})), checked: fmtMDY(META.updated)}, root.querySelector('#stkCopied')); };
  root.querySelector('#stkSave').onclick = () => saveStack(picks);
  root.querySelectorAll('[data-lab]').forEach(b => b.onclick = () => {
    const t = document.querySelector('#tabs [data-v="dash"]'); if(t) t.click();
    setTimeout(() => { const c = document.getElementById('card-' + b.dataset.lab); if(c){ const top = document.getElementById('top'); window.scrollTo({top: c.getBoundingClientRect().top + window.scrollY - (top ? top.offsetHeight : 0) - 8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); c.classList.add('stk-flash'); setTimeout(() => c.classList.remove('stk-flash'), 1600); } }, 30);
  });
  bindChgTips();
  const h = root.querySelector('.stk-rh h3'); if(h && push){ h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); }
}
// Save & track: only after Sign in with X; stored on this device only (no account storage and no alerts exist yet)
async function authState(){
  if(window.MKAUTH && (window.MKAUTH.signedIn || window.MKAUTH.configured)) return window.MKAUTH;
  try { const r = await fetch('/api/auth/me', {credentials: 'same-origin', headers: {'Accept': 'application/json'}}); if(r.ok){ const j = await r.json(); return {configured: !!j.configured, signedIn: !!j.signedIn}; } } catch(e){}
  return {configured: false, signedIn: false};
}
async function saveStack(picks){
  const m = root.querySelector('#stkCopied'), a = await authState();
  if(!a.signedIn){
    if(a.configured){ m.innerHTML = `Sign in with X to save. <a href="/api/auth/x/login?return=${encodeURIComponent('/#' + enc())}">Sign in with X →</a>`; }
    else m.textContent = 'Saving needs Sign in with X, which is not available on this page.';
    return;
  }
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({savedAt: new Date().toISOString().slice(0, 10), hash: enc(), tools: picks.map(o => ({id: o.x.id, price: o.x.price, fromUSD: o.x.fromUSD}))}));
    m.textContent = 'Saved on this device. Price changes since now will show here next time.'; } catch(e){ m.textContent = 'This browser blocked saving.'; }
}
document.addEventListener('click', e => { if(e.target && e.target.id === 'stkForget'){ try { localStorage.removeItem(SAVE_KEY); } catch(err){} const el = root.querySelector('.stk-saved'); if(el) el.remove(); } });
function placeChgTip(w){
  const tip = w.querySelector('.stk-chgtip');
  const btn = w.querySelector('.stk-chg');
  if(!tip || !btn) return;
  tip.style.left = '0px';
  tip.style.right = 'auto';
  tip.style.top = 'calc(100% + 8px)';
  tip.style.bottom = 'auto';
  const pad = 8;
  const tr = tip.getBoundingClientRect();
  let shift = 0;
  if(tr.right > window.innerWidth - pad) shift = (window.innerWidth - pad) - tr.right;
  if(tr.left + shift < pad) shift = pad - tr.left;
  tip.style.left = shift + 'px';
  const tr2 = tip.getBoundingClientRect();
  if(tr2.bottom > window.innerHeight - pad){
    tip.style.top = 'auto';
    tip.style.bottom = 'calc(100% + 8px)';
  }
}
function bindChgTips(){
  const closeAll = except => {
    root.querySelectorAll('.stk-chgwrap.open').forEach(w => {
      if(w === except) return;
      w.classList.remove('open');
      const b = w.querySelector('.stk-chg');
      if(b) b.setAttribute('aria-expanded', 'false');
    });
  };
  root.querySelectorAll('.stk-chgwrap').forEach(w => {
    const btn = w.querySelector('.stk-chg');
    if(!btn) return;
    w.addEventListener('mouseenter', () => placeChgTip(w));
    btn.addEventListener('focus', () => placeChgTip(w));
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const next = !w.classList.contains('open');
      closeAll(w);
      w.classList.toggle('open', next);
      btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      if(next) placeChgTip(w);
    });
  });
  if(!bindChgTips._doc){
    bindChgTips._doc = true;
    document.addEventListener('click', e => {
      if(!e.target.closest || !e.target.closest('.stk-chgwrap')){
        document.querySelectorAll('#v-stack .stk-chgwrap.open').forEach(w => {
          w.classList.remove('open');
          const b = w.querySelector('.stk-chg');
          if(b) b.setAttribute('aria-expanded', 'false');
        });
      }
    });
    document.addEventListener('keydown', e => {
      if(e.key !== 'Escape') return;
      document.querySelectorAll('#v-stack .stk-chgwrap.open').forEach(w => {
        w.classList.remove('open');
        const b = w.querySelector('.stk-chg');
        if(b) b.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function foot(){
  const n = T.length, sv = T.filter(x => x.fromUSD == null && !x.free).length;
  return `<div class="stk-foot"><b>Prices checked ${esc(fmtMDY(META.updated) || META.checkedLabel || 'date unknown')}</b> on each vendor’s own website (${n} tools; ${sv} have no public price and say “See vendor”). Prices change often and promos may apply, so confirm before you buy.
  This is general guidance, not an endorsement, and not medical, legal or financial advice. AI Situation Room is independent and not affiliated with any vendor listed; links go to the vendors’ own sites.</div>`;
}
function fromHash(){
  const h = location.hash.slice(1);
  if(!h.startsWith('stack')) return;
  const n = h.length > 6 ? dec(h) : null;
  if(n && n.t.length){ S = n; showResults(false); } else if(showing !== 'quiz') renderQuiz(false);
}
renderQuiz(false); fromHash(); window.addEventListener('hashchange', fromHash);
})();
