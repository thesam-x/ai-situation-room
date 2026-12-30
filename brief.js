// /brief: an X post draft built from the latest dataset (data hook, 3 bullets, lab anchor link). Display and copy only; it never posts.
(function(){
const U = window.U, D = window.AID, esc = U.esc, SITE = 'https://ai-situation-room.vercel.app/';
const t = U.todayET(), from = U.shiftDay(t, -6);
const wk = U.uniq.filter(i => i.date >= from && i.date <= t);
const cnt = {}, last = {}; wk.forEach(i => { cnt[i.lab] = (cnt[i.lab] || 0) + 1; if(!last[i.lab] || i.date > last[i.lab].date) last[i.lab] = i; });
const labs = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || last[b].date.localeCompare(last[a].date));
const short = s => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > 120 ? s.slice(0, 117).replace(/\s+\S*$/, '') + '…' : s; };
// 3 bullets: the newest item from each of the three most active labs (one per lab)
const picks = labs.slice(0, 3).map(l => last[l]);
const span = `${U.fmtD(from).replace(/, \d{4}$/, '')}–${U.fmtD(t).replace(/, \d{4}$/, '')}`;
const top = labs[0];
const hook = wk.length ? `Frontier AI, ${span}: ${wk.length} dated, sourced items across ${labs.length} labs. Most active: ${U.SHORT[top]} (${cnt[top]}).` : `Frontier AI, ${span}: no new dated items in the dataset this week.`;
const lines = [hook, ''].concat(picks.map(i => `• ${String(i.text).toLowerCase().startsWith(String(U.SHORT[i.lab]).toLowerCase()) ? '' : U.SHORT[i.lab] + ': '}${short(i.text)}${i.qualifier ? ' (reported)' : ''}`));
if(top) lines.push('', `Full lab card: ${SITE}#${top.replace(/_/g, '-')}`);
const draft = lines.join('\n');
const ta = document.getElementById('bdraft'); ta.value = draft;
// X counts every link as 23 characters
const xlen = s => s.replace(/https?:\/\/\S+/g, 'x'.repeat(23)).length;
const upd = () => { const n = xlen(ta.value); document.getElementById('bcount').textContent = `${n} characters (X counts links as 23)${n > 280 ? ' · over 280: needs X Premium for a long post, or trim it' : ''}`; };
ta.addEventListener('input', upd); upd();
document.getElementById('bsub').textContent = `Dataset as of ${U.fmtD(D.meta.as_of)}${(window.AISR_SITE_META || {}).updatedAtLabel ? ` · refreshed ${window.AISR_SITE_META.updatedAtLabel}` : ''} · window ${span} (ET)`;
document.getElementById('bsrc').innerHTML = picks.map(i => `<div class="fact"><b>${esc(U.SHORT[i.lab])}</b> · ${U.fmtD(i.date)} ${i.qualifier ? '<span class="vbadge rep2">REPORTED</span>' : '<span class="vbadge ver">VERIFIED</span>'}<div>${esc(i.text)}</div><div>${i.url ? `<a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.src || 'source')} ↗</a>` : ''}</div></div>`).join('') || '<div class="note">No items in the last 7 days.</div>';
document.getElementById('bcopy').onclick = async () => { const m = document.getElementById('bmsg'); try { await navigator.clipboard.writeText(ta.value); m.textContent = 'Copied'; } catch(e){ ta.select(); m.textContent = 'Select and copy the text above'; } setTimeout(() => { m.textContent = ''; }, 2500); };
window.__briefReady = true;
})();
