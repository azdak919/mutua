/** SPDX-License-Identifier: Apache-2.0 */
/**
 * Place page — peer start + official source + soft depth (base|enriched).
 */
(async function () {
  'use strict';
  var host = document.getElementById('jurisdiction-view');
  var id = new URLSearchParams(location.search).get('id');
  var entry = null;
  var support = null;
  var copy = {
    fr: {
      local: 'Loi applicable',
      scope: 'Portée',
      subdivision: 'Province, État ou région',
      national: 'Pays',
      law: 'Loi de référence',
      confirm: 'À préciser',
      start: 'Commencer',
      source: 'Source officielle',
      depth: 'Couverture',
      base: 'Structure de base (complétée pour le parcours)',
      enriched: 'Données locales enrichies',
      depthHelp: 'Même parcours partout. « Enrichi » signifie que la communauté a déjà documenté ce lieu plus en profondeur — ce n’est pas un rang.',
      missingTitle: 'Territoire introuvable',
      missingText: 'Ce territoire n’est pas encore offert.',
      back: 'Voir tous les territoires',
      support: 'Se faire accompagner'
    },
    en: {
      local: 'Local framework',
      scope: 'Scope',
      subdivision: 'Province, state or region',
      national: 'Country',
      law: 'Reference law',
      confirm: 'To confirm',
      start: 'Start',
      source: 'Official source',
      depth: 'Coverage',
      base: 'Base structure (completed for the journey)',
      enriched: 'Locally enriched data',
      depthHelp: 'Same journey everywhere. “Enriched” means the community already documented this place more deeply — not a rank.',
      missingTitle: 'Place not found',
      missingText: 'This place is not available yet.',
      back: 'See all places',
      support: 'Get support'
    }
  };
  // Langues sans service de traduction : dictionnaires intégrés, relus à la main.
  var MORE = {
    es: { local: 'Marco local', scope: 'Ámbito', subdivision: 'Provincia, estado o región', national: 'País', law: 'Ley de referencia', confirm: 'Por confirmar', start: 'Empezar', source: 'Fuente oficial', depth: 'Cobertura', base: 'Estructura básica (completa para el recorrido)', enriched: 'Datos locales ampliados', depthHelp: '', missingTitle: 'Territorio no encontrado', missingText: 'Este territorio aún no está disponible.', back: 'Ver todos los territorios', support: 'Recibir acompañamiento', soon: 'Próximamente' },
    de: { local: 'Örtlicher Rahmen', scope: 'Geltungsbereich', subdivision: 'Provinz, Bundesstaat oder Region', national: 'Land', law: 'Maßgebliches Gesetz', confirm: 'Noch zu bestätigen', start: 'Loslegen', source: 'Offizielle Quelle', depth: 'Abdeckung', base: 'Grundstruktur (vollständig für den Ablauf)', enriched: 'Erweiterte örtliche Daten', depthHelp: '', missingTitle: 'Gebiet nicht gefunden', missingText: 'Dieses Gebiet ist noch nicht verfügbar.', back: 'Alle Gebiete ansehen', support: 'Begleitung finden', soon: 'Demnächst' },
    it: { local: 'Quadro locale', scope: 'Ambito', subdivision: 'Provincia, stato o regione', national: 'Paese', law: 'Legge di riferimento', confirm: 'Da confermare', start: 'Inizia', source: 'Fonte ufficiale', depth: 'Copertura', base: 'Struttura di base (completa per il percorso)', enriched: 'Dati locali arricchiti', depthHelp: '', missingTitle: 'Territorio non trovato', missingText: 'Questo territorio non è ancora disponibile.', back: 'Vedi tutti i territori', support: 'Farsi accompagnare', soon: 'Prossimamente' },
    nl: { local: 'Lokaal kader', scope: 'Reikwijdte', subdivision: 'Provincie, staat of regio', national: 'Land', law: 'Toepasselijke wet', confirm: 'Nog te bevestigen', start: 'Beginnen', source: 'Officiële bron', depth: 'Dekking', base: 'Basisstructuur (volledig voor het traject)', enriched: 'Uitgebreide lokale gegevens', depthHelp: '', missingTitle: 'Gebied niet gevonden', missingText: 'Dit gebied is nog niet beschikbaar.', back: 'Alle gebieden bekijken', support: 'Begeleiding vinden', soon: 'Binnenkort' },
    pt: { local: 'Quadro local', scope: 'Âmbito', subdivision: 'Província, estado ou região', national: 'País', law: 'Lei de referência', confirm: 'A confirmar', start: 'Começar', source: 'Fonte oficial', depth: 'Cobertura', base: 'Estrutura base (completa para o percurso)', enriched: 'Dados locais enriquecidos', depthHelp: '', missingTitle: 'Território não encontrado', missingText: 'Este território ainda não está disponível.', back: 'Ver todos os territórios', support: 'Obter acompanhamento', soon: 'Em breve' }
  };
  Object.keys(MORE).forEach(function (k) { copy[k] = MORE[k]; });
  copy.fr.soon = 'Bientôt'; copy.en.soon = 'Coming soon';
  var CHROME = {
    'Skip to content': { es: 'Ir al contenido', de: 'Zum Inhalt', it: 'Vai al contenuto', nl: 'Naar de inhoud', pt: 'Ir para o conteúdo' },
    'How it works': { es: 'Cómo funciona', de: 'So funktioniert es', it: 'Come funziona', nl: 'Hoe het werkt', pt: 'Como funciona' },
    'Places': { es: 'Territorios', de: 'Gebiete', it: 'Territori', nl: 'Gebieden', pt: 'Territórios' },
    'Help': { es: 'Ayuda', de: 'Hilfe', it: 'Aiuto', nl: 'Hulp', pt: 'Ajuda' },
    'Get started': { es: 'Empezar', de: 'Loslegen', it: 'Inizia', nl: 'Beginnen', pt: 'Começar' },
    'Licences': { es: 'Licencias', de: 'Lizenzen', it: 'Licenze', nl: 'Licenties', pt: 'Licenças' },
    'Source code': { es: 'Código fuente', de: 'Quellcode', it: 'Codice sorgente', nl: 'Broncode', pt: 'Código-fonte' }
  };
  var READY = ['fr', 'en', 'es', 'de', 'it', 'nl', 'pt'];
  var NAMES = { fr: 'Français', en: 'English', es: 'Español', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', pt: 'Português', ga: 'Gaeilge', mt: 'Malti', lb: 'Lëtzebuergesch', sv: 'Svenska', fi: 'Suomi', nn: 'Norsk nynorsk', nb: 'Norsk bokmål', el: 'Ελληνικά', tr: 'Türkçe', ar: 'العربية', zgh: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', hi: 'हिन्दी', mr: 'मराठी', fil: 'Filipino', tl: 'Filipino', gd: 'Gàidhlig', cy: 'Cymraeg', haw: 'ʻŌlelo Hawaiʻi', af: 'Afrikaans', zu: 'isiZulu', xh: 'isiXhosa', st: 'Sesotho', tn: 'Setswana', nso: 'Sepedi', ts: 'Xitsonga', ss: 'siSwati', ve: 'Tshivenḓa', nr: 'isiNdebele', bg: 'Български', cs: 'Čeština', da: 'Dansk', et: 'Eesti', hr: 'Hrvatski', hu: 'Magyar', lt: 'Lietuvių', lv: 'Latviešu', pl: 'Polski', ro: 'Română', sk: 'Slovenčina', sl: 'Slovenščina', he: 'עברית', id: 'Bahasa Indonesia', is: 'Íslenska', ja: '日本語', ko: '한국어', ru: 'Русский', th: 'ไทย', vi: 'Tiếng Việt', zh: '中文' };
  var ui = 'fr';
  var wanted = 'fr';
  function jurLangs(en) {
    var l = en.languages || {};
    var first = (en.ui_languages || ['fr'])[0];
    return { official: l.official || [first], 'default': l['default'] || first };
  }
  function langOptions(en) {
    var out = [];
    jurLangs(en).official.concat(['en', 'fr']).forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); });
    return out;
  }
  function chooseLang(en) {
    var opts = langOptions(en);
    var q = new URLSearchParams(location.search).get('lang');
    var s = '';
    try { s = localStorage.getItem('mutua-ui-lang:' + en.id) || ''; } catch (_) {}
    if (q && opts.indexOf(q) >= 0) return q;
    if (s && opts.indexOf(s) >= 0) return s;
    return jurLangs(en)['default'];
  }
  function applyLang(next) {
    wanted = next;
    ui = READY.indexOf(next) >= 0 ? next : 'en';
    var root = document.documentElement;
    if (ui !== wanted) root.setAttribute('data-lang-fallback', wanted); else root.removeAttribute('data-lang-fallback');
    window.MutuaLangStatus = { wanted: wanted, ui: ui, uiFallback: ui !== wanted };
    MutuaDesign.applyLocale(ui === 'fr' ? 'fr' : 'en');
    if (ui !== 'fr' && ui !== 'en') {
      document.querySelectorAll('[data-fr][data-en]').forEach(function (node) {
        var t = CHROME[node.getAttribute('data-en')];
        if (t && t[ui]) node.textContent = t[ui];
      });
    }
    root.lang = ui;
    root.dir = 'ltr';
    render();
  }
  function renderLangSelect(en) {
    var opts = langOptions(en);
    document.querySelectorAll('[data-locale-toggle]').forEach(function (button) {
      button.hidden = true;
      var sel = document.createElement('select');
      sel.id = 'jur-lang';
      sel.className = 'h-8 rounded-md border bg-background px-2 text-[0.8rem]';
      sel.setAttribute('aria-label', 'Language');
      opts.forEach(function (x) {
        var o = document.createElement('option');
        o.value = x; o.textContent = NAMES[x] || x; o.setAttribute('lang', x);
        if (x === wanted) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () {
        try { localStorage.setItem('mutua-ui-lang:' + en.id, sel.value); } catch (_) {}
        applyLang(sel.value);
      });
      button.parentNode.insertBefore(sel, button);
    });
  }
  function localName(en) {
    if (ui === 'fr' || ui === 'en' || !window.MutuaPlaces) return MutuaPlaces.name(en);
    if (en.id.indexOf('-') < 0 && en.id !== 'au') {
      try { return new Intl.DisplayNames([ui], { type: 'region' }).of(String(en.country).toUpperCase()); } catch (_) {}
    }
    return (en.names && (en.names[ui] || en.names.en)) || MutuaPlaces.name(en);
  }
  function localCountry(en) {
    if (!window.MutuaPlaces || en.id.indexOf('-') < 0) return '';
    if (ui === 'fr' || ui === 'en') return MutuaPlaces.country(en.country);
    try { return new Intl.DisplayNames([ui], { type: 'region' }).of(String(en.country).toUpperCase()); } catch (_) { return MutuaPlaces.country(en.country); }
  }
  function depthInfo(entry) {
    var ds = (entry.pack && entry.pack.depth_signal) || {};
    var l = copy[ui];
    return (ds.label === 'enriched') ? l.enriched : l.base;
  }
  function render() {
    var l = copy[ui] || copy.en;
    var e = MutuaDesign.escapeHtml;
    if (!entry) return;
    var name = localName(entry);
    var law = window.MutuaPlaces ? MutuaPlaces.law(entry, ui) : entry.law_name;
    var country = localCountry(entry);
    var studio = 'https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(entry.id);
    var src = entry.source_url || '';
    var soon = entry.publication && entry.publication.visible_in_studio === false;
    document.title = name + ' — Mutua';
    var crumb = document.getElementById('crumb');
    if (crumb) crumb.textContent = name;
    host.className = 'mt-6';
    host.innerHTML =
      '<h1 class="text-3xl font-semibold tracking-tight md:text-5xl">' + e(name) + '</h1>' +
      (country ? '<p class="mt-2 text-lg text-muted-foreground">' + e(country) + '</p>' : '') +
      '<div class="mt-6 flex flex-wrap gap-2">' +
      (soon ? '' : '<a class="btn h-11 px-6" href="' + e(studio) + '">' + l.start + '</a>') +
      (src ? '<a class="btn h-11 px-5" data-variant="outline" href="' + e(src) + '" rel="noopener" target="_blank">' + l.source + ' ↗</a>' : '') +
      '</div>' +
      '<dl class="mt-10 grid gap-5 rounded-xl border bg-card p-6 sm:grid-cols-2">' +
      '<div><dt class="text-sm text-muted-foreground">' + l.scope + '</dt><dd class="mt-1 font-medium">' + e(entry.id.indexOf('-') > 0 ? l.subdivision : l.national) + '</dd></div>' +
      '<div><dt class="text-sm text-muted-foreground">' + l.law + '</dt><dd class="mt-1 font-medium">' + e(law || l.confirm) + '</dd></div>' +
      (soon && entry.soon_reason ? '<div class="sm:col-span-2"><dt class="text-sm text-muted-foreground">' + l.soon + '</dt><dd class="mt-1">' + e(entry.soon_reason[ui] || entry.soon_reason.en || '') + '</dd></div>' : '') +
      (support && support.url ? '<div class="sm:col-span-2"><dt class="text-sm text-muted-foreground">' + l.support + '</dt><dd class="mt-1 font-medium"><a class="underline underline-offset-4" href="' + e(support.url) + '" rel="noopener" target="_blank">' + e((MutuaDesign.locale === 'en' && support.name_en) || support.name) + ' ↗</a></dd></div>' : '') +
      '</dl>' +
      (soon ? '' : '<section class="mt-10" aria-labelledby="orientation-title"><h2 id="orientation-title" class="text-xl font-semibold"></h2><div id="orientation-host" class="orientation-host mt-4" hidden></div></section>');
    renderOrientation(entry, studio);
  }
  // Noms génériques des types (mêmes libellés que les dictionnaires du Studio).
  var TYPE_NAMES = {
    fr: { worker: 'Coopérative de travail', consumer: 'Coopérative de consommateurs ou d’usagers', multi_stakeholder: 'Coopérative multipartite', producer: 'Coopérative de producteurs' },
    es: { worker: 'Cooperativa de trabajo', consumer: 'Cooperativa de consumo o de usuarios', multi_stakeholder: 'Cooperativa de múltiples partes interesadas', producer: 'Cooperativa de productores' },
    de: { worker: 'Arbeitergenossenschaft', consumer: 'Verbraucher- oder Nutzergenossenschaft', multi_stakeholder: 'Multi-Stakeholder-Genossenschaft', producer: 'Produzentengenossenschaft' },
    it: { worker: 'Cooperativa di lavoro', consumer: 'Cooperativa di consumo o di utenza', multi_stakeholder: 'Cooperativa multistakeholder', producer: 'Cooperativa di produttori' },
    nl: { worker: 'Werknemerscoöperatie', consumer: 'Consumenten- of gebruikerscoöperatie', multi_stakeholder: 'Multistakeholdercoöperatie', producer: 'Producentencoöperatie' },
    pt: { worker: 'Cooperativa de trabalho', consumer: 'Cooperativa de consumo ou de utentes', multi_stakeholder: 'Cooperativa multissetorial', producer: 'Cooperativa de produtores' }
  };
  var GENERIC_EN = ['Worker co-operative', 'Consumer / user co-operative', 'Multi-stakeholder co-operative', 'Producer co-operative'];
  var orientationData = null;
  function renderOrientation(en, studio) {
    var box = document.getElementById('orientation-host');
    if (!box || !orientationData || !window.MutuaOrient) return;
    window.MutuaOrientation = orientationData;
    var leaf = MutuaOrient.leafOf(en.id);
    var t = MutuaOrient.textFor(en.id, ui);
    // Loi à forme unique (ex. AT, eGen) : aucun choix de type, donc pas de questionnaire.
    if (!leaf || !t || !(leaf.types || []).length) { var sec = box.closest('section'); if (sec) sec.hidden = true; return; }
    document.getElementById('orientation-title').textContent = t.ui.hubTitle;
    MutuaOrient.mount(box, {
      jur: en.id, lang: ui, title: t.ui.title,
      labelOf: function (tid) {
        var ty = leaf.types.find(function (x) { return x.id === tid; });
        if (!ty) return tid;
        if (ty.labels && ty.labels[ui]) return ty.labels[ui];
        if (GENERIC_EN.indexOf(ty.label) >= 0 && TYPE_NAMES[ui] && TYPE_NAMES[ui][ty.ir]) return TYPE_NAMES[ui][ty.ir];
        return ty.label;
      },
      goLabel: t.ui.hubGo,
      goHref: function (tid) { return studio + '&type=' + encodeURIComponent(tid); }
    });
  }
  function renderMissing() {
    var l = copy[MutuaDesign.locale] || copy.fr;
    host.className = 'mt-6 rounded-xl border border-dashed p-8';
    host.innerHTML = '<h1 class="text-2xl font-semibold">' + l.missingTitle + '</h1><p class="mt-2 text-muted-foreground">' + l.missingText +
      '</p><a class="btn mt-4 h-9 px-4" data-variant="outline" href="territoires.html">' + l.back + '</a>';
  }
  try {
    var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
    entry = (registry.jurisdictions || []).find(function (item) { return item.id === id; });
    // Anciens liens : Australie au-<état> → aus-<état> (au seul = Union africaine).
    if (!entry && id && /^au-[a-z]+$/.test(id)) {
      id = 'aus-' + id.slice(3);
      entry = (registry.jurisdictions || []).find(function (item) { return item.id === id; });
    }
    if (!entry) throw new Error('not-found');
    try {
      var acc = await MutuaDesign.fetchJson('assets/data/accompagnement.json');
      support = (acc.entries || {})[entry.id] || null;
    } catch (_) { support = null; }
    try { orientationData = await MutuaDesign.fetchJson('assets/data/orientation.json'); } catch (_) { orientationData = null; }
    wanted = chooseLang(entry);
    renderLangSelect(entry);
    applyLang(wanted);
  } catch (_) {
    renderMissing();
  }
  document.addEventListener('mutua:locale', function () { if (!entry) renderMissing(); });
})();
