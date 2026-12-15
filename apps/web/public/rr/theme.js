// Light / dark switch. Loaded in <head> so the saved choice applies before the page paints.
(function () {
  var KEY = 'rr-theme', root = document.documentElement, saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function current() { return root.getAttribute('data-theme') || (mq && mq.matches ? 'dark' : 'light'); }
  function sync(btn) {
    var dark = current() === 'dark', ja = root.lang === 'ja';
    var label = ja ? (dark ? 'ライトモードに切り替え' : 'ダークモードに切り替え') : (dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('aria-label', label); btn.title = label; btn.setAttribute('data-mode', dark ? 'dark' : 'light');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme');
    if (!btn) return;
    sync(btn);
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      sync(btn);
    });
    if (mq && mq.addEventListener) mq.addEventListener('change', function () { sync(btn); });
  });
})();
