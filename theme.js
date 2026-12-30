(function () {
  var root = document.documentElement;
  var key = root.getAttribute('data-theme-key') || 'theme';
  var btn = document.getElementById('themeBtn');

  function current() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function apply(t) {
    if (t !== 'light' && t !== 'dark') t = 'dark';
    root.setAttribute('data-theme', t);
    root.style.colorScheme = t;
    root.style.backgroundColor = t === 'light' ? '#f3f5f9' : '#07070c';
    try { localStorage.setItem(key, t); } catch (e) {}
    if (btn) {
      var toLight = t === 'dark';
      btn.setAttribute('aria-label', toLight ? 'Switch to light theme' : 'Switch to dark theme');
      btn.title = toLight ? 'Light theme' : 'Dark theme';
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  }

  if (btn) {
    btn.addEventListener('click', function () {
      apply(current() === 'light' ? 'dark' : 'light');
      if(window.AISR_TRACK) AISR_TRACK.action('theme', current());
    });
  }
  apply(current());
  window.__setTheme = apply;
  // color themes (accent palettes) layered on light or dark; saved on this device
  var COLORS = ['sky','ocean','violet','rose','berry','sunrise','gold','forest','graphite'];
  var sel = document.getElementById('colorSel');
  function setColor(c) {
    if (COLORS.indexOf(c) < 0) c = '';
    if (c) root.setAttribute('data-color', c); else root.removeAttribute('data-color');
    try { if (c) localStorage.setItem('aisr-color', c); else localStorage.removeItem('aisr-color'); } catch (e) {}
    if (sel) sel.value = c;
    window.dispatchEvent(new CustomEvent('themechange', { detail: current() }));
  }
  if (sel) { sel.value = root.getAttribute('data-color') || ''; sel.addEventListener('change', function () { setColor(sel.value); if(window.AISR_TRACK) AISR_TRACK.action('theme', sel.value || 'default'); }); }
  window.__setColor = setColor;
})();
