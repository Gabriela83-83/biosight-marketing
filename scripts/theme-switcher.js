(function () {
  'use strict';
  var STORAGE_KEY = 'biosight_theme';
  var THEMES = [
    { id: 'falcon', label: 'Falcon', swatch: 'linear-gradient(135deg, #2a2118, #906a38)' },
    { id: 'falcon-light', label: 'Falcon Light', swatch: 'linear-gradient(135deg, #fff5e7, #c79c75)' },
    { id: 'biosight', label: 'Biosight', swatch: 'linear-gradient(135deg, #0b1a2a, #2fd4a0)' },
    { id: 'pearl', label: 'Pearl', swatch: 'linear-gradient(135deg, #e6f4ee, #69a79e)' },
    { id: 'aurora', label: 'Aurora', swatch: 'linear-gradient(135deg, #eee8fc, #8c79bd)' },
    { id: 'imperial', label: 'Imperial', swatch: 'linear-gradient(135deg, #fce4eb, #c56a86)' }
  ];
  function normalizeTheme(value) {
    return THEMES.some(function (theme) { return theme.id === value; }) ? value : 'biosight';
  }
  function updateUI(theme) {
    var label = document.querySelector('.selected-theme');
    var chosen = THEMES.find(function (item) { return item.id === theme; });
    if (label) label.textContent = chosen.label;
    document.querySelectorAll('.theme-option').forEach(function (option) {
      var active = option.getAttribute('data-theme') === theme;
      option.classList.toggle('active', active);
      option.setAttribute('aria-pressed', String(active));
      option.querySelector('.theme-selected').textContent = active ? '✓' : '';
    });
  }
  function applyTheme(theme) {
    var normalized = normalizeTheme(theme);
    document.documentElement.classList.remove.apply(document.documentElement.classList, THEMES.map(function (item) { return 'theme-' + item.id; }));
    document.documentElement.classList.add('theme-' + normalized);
    try { localStorage.setItem(STORAGE_KEY, normalized); } catch (error) { /* Browser storage may be disabled. */ }
    updateUI(normalized);
  }
  function init() {
    var wrapper = document.querySelector('.theme-switcher');
    if (!wrapper) {
      wrapper = document.createElement('div');
      wrapper.className = 'theme-switcher';
      wrapper.innerHTML = '<div class="theme-dropdown"><button class="theme-selector" type="button" aria-expanded="false" aria-controls="theme-menu"><span class="selected-theme">Biosight</span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="theme-menu" id="theme-menu" role="group" aria-label="Website theme" hidden></div></div>';
      (document.querySelector('[data-settings-slot="theme"]') || document.body).appendChild(wrapper);
    }
    var selector = wrapper.querySelector('.theme-selector');
    var menu = wrapper.querySelector('.theme-menu');
    function setOpen(open, restoreFocus) {
      menu.style.removeProperty('display');
      menu.hidden = !open;
      menu.classList.toggle('open', open);
      selector.setAttribute('aria-expanded', String(open));
      if (restoreFocus) selector.focus();
    }
    THEMES.forEach(function (theme) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'theme-option';
      button.setAttribute('data-theme', theme.id);
      button.setAttribute('aria-pressed', 'false');
      var swatch = document.createElement('span');
      swatch.className = 'theme-color';
      swatch.style.background = theme.swatch;
      swatch.setAttribute('aria-hidden', 'true');
      var name = document.createElement('span');
      name.className = 'theme-name';
      name.textContent = theme.label;
      var check = document.createElement('span');
      check.className = 'theme-selected';
      check.setAttribute('aria-hidden', 'true');
      button.append(swatch, name, check);
      button.addEventListener('click', function () {
        applyTheme(theme.id);
        setOpen(false, true);
      });
      menu.appendChild(button);
    });
    selector.addEventListener('click', function () { setOpen(menu.hidden); });
    wrapper.addEventListener('keydown', function (event) {
      var buttons = Array.from(menu.querySelectorAll('button'));
      if (event.key === 'Escape' && !menu.hidden) {
        event.preventDefault(); event.stopPropagation(); setOpen(false, true); return;
      }
      if (!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
      event.preventDefault();
      var index = buttons.indexOf(document.activeElement);
      setOpen(true);
      if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = buttons.length - 1;
      else if (index === -1) index = event.key === 'ArrowUp' ? buttons.length - 1 : 0;
      else index = (index + (event.key === 'ArrowUp' ? -1 : 1) + buttons.length) % buttons.length;
      buttons[index].focus();
    });
    document.addEventListener('click', function (event) {
      if (!wrapper.contains(event.target)) setOpen(false);
    });
    document.addEventListener('biosight:panel-open', function (event) {
      if (event.detail !== 'settings') setOpen(false);
    });
    var stored;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (error) { stored = null; }
    var initial = THEMES.find(function (item) {
      return document.documentElement.classList.contains('theme-' + item.id);
    });
    applyTheme(initial ? initial.id : (stored || 'biosight'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
