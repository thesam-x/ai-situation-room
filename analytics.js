// Visitor analytics: Vercel Web Analytics (cookieless, aggregate only). Loaded in <head> before the insights script.
// - Real page views, referrers and countries come from /_vercel/insights/script.js.
// - Custom events are not part of the Hobby plan, so tab visits and key actions are recorded as virtual page views
//   on made-up paths: /tab/<view>, /lab/<lab>, /lab/<lab>/<section>, /action/<name>. They never replace real URLs.
// - Nothing personal is sent: no handles, ids, free text or answers; the URL hash and query are removed.
// - Opt out on this browser: open the site with ?notrack=1 (undo with ?notrack=0).
(function(){
  var ORIGIN = location.origin, MAX_BUF = 60;
  var NO = false;
  try {
    var q = new URLSearchParams(location.search).get('notrack');
    if(q === '1') localStorage.setItem('aisr-notrack', '1'); else if(q === '0') localStorage.removeItem('aisr-notrack');
    NO = localStorage.getItem('aisr-notrack') === '1';
  } catch(e){}

  var cur = null;                       // path being sent right now (only set around a synchronous va('pageview') call)
  var buf = [], ready = false, last = {};
  window.va = window.va || function(){ (window.vaq = window.vaq || []).push(arguments); };
  // beforeSend runs for every event the insights script sends
  window.vaq = window.vaq || [];
  window.vaq.push(['beforeSend', function(ev){
    if(NO) return null;
    if(cur === '#drop') return null;    // priming call, see flush()
    try {
      var u = new URL(ev.url, ORIGIN);
      u.hash = '';
      if(cur){ u.pathname = cur; u.search = ''; }
      ev.url = u.href;
    } catch(e){}
    return ev;
  }]);

  function send(path){
    if(typeof window.va !== 'function') return;
    cur = path;
    try { window.va('pageview', {}); } catch(e){}
    cur = null;
  }
  function flush(){
    if(ready) return;
    ready = true;
    if(!window.vai) { buf = []; return; }           // script blocked or not enabled: do nothing
    // The first window.va('pageview') call attaches the document referrer; the real page view already did that,
    // so spend that one on a call that beforeSend drops.
    cur = '#drop'; try { window.va('pageview', {}); } catch(e){} cur = null;
    buf.forEach(send); buf = [];
  }
  window.addEventListener('load', flush);           // deferred insights script has run by now

  function track(path, kind){
    if(NO) return;
    if(kind && last[kind] === path) return;          // same tab/lab twice in a row counts once
    if(kind) last[kind] = path;
    if(ready){ send(path); return; }
    if(buf.length < MAX_BUF) buf.push(path);
  }
  var seg = function(s){ return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40); };
  var VIEWS = {dash:'dashboard', stack:'find-my-ai-stack', compare:'compare', prog:'model-progression', timeline:'timeline', bts:'beneath-the-surface', compute:'compute-chips', delivery:'agent-driven-delivery', markets:'markets'};
  var SECTIONS = {news:'news', econ:'economics', prod:'products-features', compute:'compute-chips'};
  window.AISR_TRACK = {
    tab: function(v){ if(VIEWS[v]) track('/tab/' + VIEWS[v], 'tab'); },
    lab: function(anchor, section){ var a = seg(anchor); if(!a) return; if(section){ if(SECTIONS[section]) track('/lab/' + a + '/' + SECTIONS[section], 'lab'); } else track('/lab/' + a, 'lab'); },
    action: function(name, detail){ var n = seg(name); if(!n) return; track('/action/' + n + (detail ? '/' + seg(detail) : '')); }
  };
  // Sign in with X: count the click only, never who
  document.addEventListener('click', function(e){ var a = e.target && e.target.closest && e.target.closest('a[href*="/api/auth/x/login"]'); if(a) window.AISR_TRACK.action('signin-x'); }, true);
})();
