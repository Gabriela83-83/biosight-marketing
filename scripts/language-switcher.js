(function () {
    var STORAGE_KEY = 'biosight_language';
    var LANGS = [
        { id: 'en', label: 'English', code: 'EN' },
        { id: 'it', label: 'Italiano', code: 'IT' },
        { id: 'ar', label: 'Arabic', code: 'AR' }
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
            option.classList.toggle('active', option.getAttribute('data-lang') === lang);
        });
    }

    function buildMenu(container) {
        var selector = container.querySelector('.language-selector');
        var menu = container.querySelector('.language-menu');

        if (!selector || !menu) return;

        menu.innerHTML = '';
        LANGS.forEach(function (lang) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'language-option';
            btn.setAttribute('data-lang', lang.id);

            var name = document.createElement('span');
            name.className = 'lang-name';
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
                menu.classList.remove('open');
            });

            menu.appendChild(btn);
        });

        selector.addEventListener('click', function () {
            menu.classList.toggle('open');
        });

        document.addEventListener('click', function (event) {
            if (!container.contains(event.target)) {
                menu.classList.remove('open');
            }
        });
    }

    function init() {
        var switcher = ensureSwitcher().querySelector('.language-dropdown');
        if (switcher) {
            buildMenu(switcher);
        }

        var stored = null;
        try {
            stored = localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            stored = null;
        }
        if (stored) {
            updateUI(stored);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
