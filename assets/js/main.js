/* Adilet Abdykamat portfolio — shared behaviour: language switching,
   mobile navigation and the "Copy email" action. No dependencies. */

(function () {
  'use strict';

  var SUPPORTED_LANGS = ['kk', 'en', 'ru'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'portfolio-lang';

  var dict = null;
  var lang = DEFAULT_LANG;

  /* ---------- Translation helpers ---------- */

  function t(path) {
    var value = dict;
    var parts = path.split('.');
    for (var i = 0; i < parts.length; i++) {
      if (value == null || typeof value !== 'object') {
        return path;
      }
      value = value[parts[i]];
    }
    return typeof value === 'string' ? value : path;
  }

  function detectLang() {
    var stored = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      /* Storage may be unavailable (private mode); fall back silently. */
    }
    return SUPPORTED_LANGS.indexOf(stored) !== -1 ? stored : DEFAULT_LANG;
  }

  function saveLang(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (err) {
      /* Ignore: language will simply not persist. */
    }
  }

  function loadDict(requestedLang) {
    return fetch('i18n/' + requestedLang + '.json').then(function (response) {
      if (!response.ok) {
        throw new Error('Failed to load ' + requestedLang + '.json: ' + response.status);
      }
      return response.json();
    });
  }

  function applyTranslations() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    }

    var attrNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < attrNodes.length; j++) {
      attrNodes[j].setAttribute('aria-label', t(attrNodes[j].getAttribute('data-i18n-aria')));
    }

    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var k = 0; k < altNodes.length; k++) {
      altNodes[k].setAttribute('alt', t(altNodes[k].getAttribute('data-i18n-alt')));
    }

    var page = document.documentElement.getAttribute('data-page') || 'home';
    document.documentElement.lang = lang;
    document.title = t('titles.' + page);

    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', t('descriptions.' + page));
    }

    var select = document.getElementById('lang-select');
    if (select) {
      select.value = lang;
    }
  }

  function hideTranslationError() {
    var banner = document.getElementById('i18n-error-banner');
    if (banner) {
      banner.remove();
    }
  }

  function showTranslationError() {
    if (document.getElementById('i18n-error-banner')) {
      return;
    }
    var banner = document.createElement('div');
    banner.className = 'i18n-error-banner';
    banner.id = 'i18n-error-banner';
    banner.setAttribute('role', 'alert');
    var messages = [
      ['kk', 'Аудармалар жүктелмеді. Сайтты веб-сервер арқылы ашыңыз (мысалы: python -m http.server 8080) немесе бетті қайта жүктегіңіз.'],
      ['en', 'Translations could not be loaded. Please open this site through a web server (for example: python -m http.server 8080) or reload the page.'],
      ['ru', 'Не удалось загрузить переводы. Откройте сайт через веб-сервер (например: python -m http.server 8080) или перезагрузите страницу.']
    ];
    for (var i = 0; i < messages.length; i++) {
      var p = document.createElement('p');
      p.lang = messages[i][0];
      p.textContent = messages[i][1];
      banner.appendChild(p);
    }
    document.body.insertBefore(banner, document.body.firstChild);
  }

  var langRequestId = 0;

  function setLang(requestedLang) {
    if (SUPPORTED_LANGS.indexOf(requestedLang) === -1) {
      return;
    }
    var requestId = ++langRequestId;
    loadDict(requestedLang)
      .then(function (data) {
        if (requestId !== langRequestId) {
          return; /* a newer language request replaced this one */
        }
        dict = data;
        lang = requestedLang;
        saveLang(lang);
        hideTranslationError();
        applyTranslations();
      })
      .catch(function () {
        if (requestId !== langRequestId) {
          return;
        }
        if (!dict) {
          showTranslationError(); /* keep the built-in English text */
          return;
        }
        applyTranslations(); /* keep the previous language, reset the selector */
      });
  }

  function initLanguage() {
    var select = document.getElementById('lang-select');
    lang = detectLang();
    setLang(lang);
    if (select) {
      select.addEventListener('change', function () {
        setLang(select.value);
      });
    }
  }

  /* ---------- Mobile navigation ---------- */

  function initNavigation() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) {
      return;
    }

    function close() {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var isOpen = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        close();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        close();
        toggle.focus();
      }
    });
  }

  /* ---------- Copy email ---------- */

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function showCopyStatus(message) {
    var status = document.getElementById('copy-status');
    if (!status) {
      return;
    }
    status.textContent = message;
    status.classList.remove('is-visible');
    void status.offsetWidth; /* restart the CSS transition */
    status.classList.add('is-visible');
    window.setTimeout(function () {
      status.classList.remove('is-visible');
    }, 4000);
  }

  function getEmail() {
    var field = document.getElementById('email-fallback');
    return field ? field.value : '';
  }

  function copyEmail() {
    var email = getEmail();
    var finish = function (ok) {
      showCopyStatus(ok ? t('contact.copied') : t('contact.copyFailed'));
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(email)
        .then(function () {
          finish(true);
        })
        .catch(function () {
          finish(fallbackCopy(email));
        });
    } else {
      finish(fallbackCopy(email));
    }
  }

  function initCopyEmail() {
    var button = document.getElementById('copy-email-btn');
    if (button) {
      button.addEventListener('click', copyEmail);
    }
  }

  /* ---------- Start ---------- */

  initLanguage();
  initNavigation();
  initCopyEmail();
})();