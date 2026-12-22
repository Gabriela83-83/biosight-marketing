(function () {
    var STORAGE_KEY = 'biosight_language';
    var LANGS = [
        { id: 'en', label: 'English', code: 'EN' },
        { id: 'it', label: 'Italiano', code: 'IT' },
        { id: 'ar', label: 'العربية', code: 'AR' }
    ];

    function ensureSwitcher() {
        var existing = document.querySelector('.language-switcher');
        if (existing) return existing;

        var wrapper = document.createElement('div');
        wrapper.className = 'language-switcher';
        wrapper.innerHTML =
            '<div class="language-dropdown">' +
            '  <button class="language-selector" type="button">' +
            '    <span class="selected-language">English</span>' +
            '    <svg class="chevron-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '      <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
            '    </svg>' +
            '  </button>' +
            '  <div class="language-menu"></div>' +
            '</div>';

        var mount = document.querySelector('[data-settings-slot="language"]') || document.body;
        mount.appendChild(wrapper);
        return wrapper;
    }

    function updateUI(lang) {
        var label = document.querySelector('.language-switcher .selected-language');
        if (label) {
            var item = LANGS.find(function (t) { return t.id === lang; });
            label.textContent = item ? item.label : 'English';
        }
        var options = document.querySelectorAll('.language-switcher .language-option');
        options.forEach(function (option) {
            var active = option.getAttribute('data-lang') === lang;
            option.classList.toggle('active', active);
            option.setAttribute('aria-pressed', String(active));
        });
    }

    function buildMenu(container) {
        var selector = container.querySelector('.language-selector');
        var menu = container.querySelector('.language-menu');

        if (!selector || !menu) return;

        selector.setAttribute('aria-expanded', 'false');
        selector.setAttribute('aria-controls', 'language-menu');
        menu.id = 'language-menu';
        menu.setAttribute('role', 'group');
        function closeMenu() {
            menu.classList.remove('open');
            selector.setAttribute('aria-expanded', 'false');
        }
        menu.innerHTML = '';
        LANGS.forEach(function (lang) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'language-option';
            btn.setAttribute('data-lang', lang.id);

            var name = document.createElement('span');
            name.className = 'lang-name';
            name.lang = lang.id;
            name.dir = 'auto';
            name.textContent = lang.label;

            var code = document.createElement('span');
            code.className = 'lang-code';
            code.textContent = lang.code;

            btn.appendChild(name);
            btn.appendChild(code);

            btn.addEventListener('click', function () {
                if (window.i18n) {
                    window.i18n.setLanguage(lang.id);
                }
                try {
                    localStorage.setItem(STORAGE_KEY, lang.id);
                } catch (e) {
                    // ignore
                }
                updateUI(lang.id);
                closeMenu();
                selector.focus();
            });

            menu.appendChild(btn);
        });

        selector.addEventListener('click', function () {
            var open = menu.classList.toggle('open');
            selector.setAttribute('aria-expanded', String(open));
        });

        container.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && menu.classList.contains('open')) {
                event.preventDefault();
                event.stopPropagation();
                closeMenu();
                selector.focus();
            }
        });
        document.addEventListener('click', function (event) {
            if (!container.contains(event.target)) closeMenu();
        });
    }

    function init() {
        var switcher = ensureSwitcher().querySelector('.language-dropdown');
        if (switcher) {
            buildMenu(switcher);
        }

        updateUI(window.i18n ? window.i18n.getCurrentLanguage() : 'en');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
