/** SPDX-License-Identifier: Apache-2.0 */
(function () {
  'use strict';
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  // Les 39 langues de l’interface du Studio. fr et en viennent des attributs data-fr / data-en ;
  // les autres de assets/i18n/site/<langue>.js (clé : texte anglais), chargé à la demande.
  var LANGS = {
    fr: 'Français', en: 'English', es: 'Español', ca: 'Català', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands',
    pt: 'Português', ar: 'العربية', bg: 'Български', cs: 'Čeština', da: 'Dansk', el: 'Ελληνικά', et: 'Eesti',
    fi: 'Suomi', ga: 'Gaeilge', he: 'עברית', hi: 'हिन्दी', hr: 'Hrvatski', hu: 'Magyar', id: 'Bahasa Indonesia',
    is: 'Íslenska', ja: '日本語', ko: '한국어', lt: 'Lietuvių', lv: 'Latviešu', mt: 'Malti', nb: 'Norsk bokmål',
    nn: 'Norsk nynorsk', pl: 'Polski', ro: 'Română', ru: 'Русский', sk: 'Slovenčina', sl: 'Slovenščina',
    sv: 'Svenska', th: 'ไทย', tr: 'Türkçe', vi: 'Tiếng Việt', zh: '中文'
  };
  var RTL = { ar: true, he: true };
  var scriptSrc = (document.currentScript && document.currentScript.src) || '';
  var I18N_BASE = scriptSrc ? scriptSrc.replace(/design-system\/mutua\.js(\?.*)?$/, 'i18n/site/') : 'assets/i18n/site/';
  function pickLanguage(value) {
    var v = String(value || '').toLowerCase().split('-')[0];
    if (v === 'no') v = 'nb';
    return Object.prototype.hasOwnProperty.call(LANGS, v) ? v : '';
  }
  var requestedLocale = params.get('lang');
  var stored = '';
  try { stored = localStorage.getItem('mutua-lang') || ''; } catch (_) {}
  var language = pickLanguage(requestedLocale) || pickLanguage(stored) || 'fr';
  // locale reste « fr » ou « en » pour les scripts de page qui n’ont que ces deux langues.
  var locale = language === 'fr' ? 'fr' : 'en';
  root.lang = language;
  if (RTL[language] || params.get('dir') === 'rtl') root.dir = 'rtl';

  function table(l) { return (window.MutuaSiteI18n && window.MutuaSiteI18n[l]) || null; }
  var loading = {};
  function loadTable(l, done) {
    if (table(l) || l === 'fr' || l === 'en') { done(); return; }
    if (loading[l]) { loading[l].push(done); return; }
    loading[l] = [done];
    var s = document.createElement('script');
    s.src = I18N_BASE + l + '.js';
    s.onload = s.onerror = function () { var cbs = loading[l]; delete loading[l]; cbs.forEach(function (cb) { cb(); }); };
    document.head.appendChild(s);
  }
  /** Texte dans la langue choisie : t('English text', 'Texte français', { n: 3 }). */
  function t(en, fr, vars) {
    var out = language === 'fr' ? (fr != null ? fr : en) : (language === 'en' ? en : ((table(language) || {})[en] || en));
    if (vars) Object.keys(vars).forEach(function (k) { out = out.split('{' + k + '}').join(String(vars[k])); });
    return out;
  }

  function applyLocale(next) {
    var l = pickLanguage(next) || 'fr';
    if (l !== 'fr' && l !== 'en' && !table(l)) { loadTable(l, function () { applyLocale(l); }); }
    language = l;
    locale = l === 'fr' ? 'fr' : 'en';
    root.lang = l;
    root.dir = RTL[l] || params.get('dir') === 'rtl' ? 'rtl' : 'ltr';
    var tab = table(l);
    if (l !== 'fr' && l !== 'en' && !tab) root.setAttribute('data-lang-loading', l); else root.removeAttribute('data-lang-loading');
    document.querySelectorAll('[data-fr][data-en]').forEach(function (node) {
      var en = node.getAttribute('data-en');
      node.textContent = l === 'fr' ? node.getAttribute('data-fr') : (l === 'en' || !tab ? en : (tab[en] || en));
    });
    document.querySelectorAll('[data-fr-placeholder][data-en-placeholder]').forEach(function (node) {
      var en = node.getAttribute('data-en-placeholder');
      node.placeholder = l === 'fr' ? node.getAttribute('data-fr-placeholder') : (l === 'en' || !tab ? en : (tab[en] || en));
    });
    document.querySelectorAll('select[data-locale-select]').forEach(function (sel) {
      sel.value = l;
      sel.setAttribute('aria-label', t('Language', 'Langue'));
    });
    document.querySelectorAll('[data-locale-toggle]').forEach(function (button) {
      button.textContent = locale === 'fr' ? 'English' : 'Français';
      button.setAttribute('lang', locale === 'fr' ? 'en' : 'fr');
    });
    document.dispatchEvent(new CustomEvent('mutua:locale', { detail: { locale: locale, language: l } }));
  }

  /** Remplace le bouton Français/English par une liste des 39 langues (sauf page Fiche, qui a la sienne). */
  function languageSelects() {
    if (document.getElementById('jurisdiction-view')) return;
    document.querySelectorAll('[data-locale-toggle]').forEach(function (button) {
      var sel = document.createElement('select');
      sel.setAttribute('data-locale-select', '');
      sel.id = 'site-lang';
      sel.className = 'h-8 max-w-[9.5rem] rounded-md border bg-background px-2 text-[0.8rem]';
      Object.keys(LANGS).forEach(function (code) {
        var o = document.createElement('option');
        o.value = code; o.textContent = LANGS[code]; o.setAttribute('lang', code);
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () {
        try { localStorage.setItem('mutua-lang', sel.value); } catch (_) {}
        try { var u = new URL(location.href); u.searchParams.set('lang', sel.value); history.replaceState(null, '', u); } catch (_) {}
        applyLocale(sel.value);
      });
      button.parentNode.replaceChild(sel, button);
    });
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('mutua-theme', theme); } catch (_) {}
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.innerHTML = theme === 'dark' ? '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>' : '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
      button.setAttribute('aria-label', theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre');
    });
  }

  function boot() {
    languageSelects();
    applyLocale(language);
    var saved = null;
    try { saved = localStorage.getItem('mutua-theme'); } catch (_) {}
    applyTheme(saved || 'light');
    document.querySelectorAll('[data-nav-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        var nav = document.getElementById(button.getAttribute('aria-controls'));
        var open = nav && nav.dataset.open !== 'true';
        if (nav) nav.dataset.open = String(open);
        button.setAttribute('aria-expanded', String(open));
      });
    });
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
      });
    });
    document.querySelectorAll('[data-locale-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        applyLocale(locale === 'fr' ? 'en' : 'fr');
      });
    });
  }

  async function fetchJson(url) {
    var response;
    try {
      response = await fetch(url, { cache: 'no-store' });
    } catch (error) {
      throw new Error(locale === 'fr' ? 'Connexion impossible.' : 'Unable to connect.');
    }
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.json();
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  function formatDate(value) {
    if (!value) return locale === 'fr' ? 'Non vérifié' : 'Not verified';
    var date = new Date(value);
    if (Number.isNaN(date.valueOf())) return value;
    return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-CA' : 'en-CA', { dateStyle: 'medium' }).format(date);
  }

  window.MutuaDesign = {
    version: '1.0.0',
    fetchJson: fetchJson,
    escapeHtml: escapeHtml,
    formatDate: formatDate,
    get locale() { return locale; },
    get language() { return language; },
    languages: LANGS,
    t: t,
    applyLocale: applyLocale,
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
