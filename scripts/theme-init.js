(function () {
  var STORAGE_KEY = 'biosight_theme';
  var THEMES = ['falcon', 'falcon-light', 'biosight', 'pearl', 'aurora', 'imperial'];
  var theme = 'biosight';

  try {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored && THEMES.indexOf(stored) !== -1) {
      theme = stored;
    }
  } catch (e) {
    // ignore storage errors
  }

  // An explicit theme link also repairs a stale saved selection.
  var requested = new URLSearchParams(window.location.search).get('theme');
  if (THEMES.indexOf(requested) !== -1) {
    theme = requested;
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
    var url = new URL(window.location.href);
    url.searchParams.delete('theme');
    window.history.replaceState(null, '', url.href);
  }

  var root = document.documentElement;
  root.classList.remove(
    'theme-falcon',
    'theme-falcon-light',
    'theme-biosight',
    'theme-pearl',
    'theme-aurora',
    'theme-imperial'
  );
  root.classList.add('theme-' + theme);
})();
