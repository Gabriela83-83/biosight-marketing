(function () {
  'use strict';
  function init() {
    var shell = document.querySelector('.settings-shell');
    if (!shell) return;
    var toggle = shell.querySelector('.settings-toggle');
    var panel = shell.querySelector('.settings-panel');
    if (!toggle || !panel) return;
    function closePanel(restoreFocus) {
      var wasOpen = !panel.hidden;
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      panel.querySelectorAll('.theme-menu, .language-menu').forEach(function (menu) {
        menu.classList.remove('open');
        if (menu.classList.contains('theme-menu')) { menu.hidden = true; menu.style.removeProperty('display'); }
      });
      panel.querySelectorAll('[aria-expanded]').forEach(function (button) {
        button.setAttribute('aria-expanded', 'false');
      });
      if (wasOpen && restoreFocus) toggle.focus();
    }
    toggle.addEventListener('click', function () {
      if (!panel.hidden) { closePanel(true); return; }
      document.dispatchEvent(new CustomEvent('biosight:panel-open', { detail: 'settings' }));
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      var firstControl = panel.querySelector('button:not([disabled])');
      if (firstControl) firstControl.focus();
    });
    document.addEventListener('click', function (event) {
      if (!shell.contains(event.target)) closePanel(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) closePanel(true);
    });
    document.addEventListener('biosight:panel-open', function (event) {
      if (event.detail !== 'settings') closePanel(false);
    });
    // Pointer clicks do not focus buttons in every browser. Closing on blur
    // can hide a theme option before its click event is delivered. Outside
    // clicks and Escape already provide explicit ways to dismiss the panel.
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
