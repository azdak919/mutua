/** SPDX-License-Identifier: Apache-2.0 */
/**
 * Atlas — peer equity: every place equal.
 * Soft transparency: base | enriched. Official source always one click when known.
 */
(function () {
  'use strict';
  var state = { all: [], filtered: [], limit: 100 };
  var ui = {};
  var copy = {
    fr: {
      subdivision: 'Région',
      coordination: 'Coordination',
      national: 'Pays',
      open: 'Commencer',
      source: 'Source officielle',
      base: 'Structure de base',
      enriched: 'Données locales',
      noneTitle: 'Aucun territoire trouvé',
      noneText: 'Essayez un autre mot, ou dites-nous quel territoire ajouter.',
      contribute: 'Proposer un territoire',
      place: ' territoire',
      places: ' territoires',
      group: ' pays',
      groups: ' pays'
    },
    en: {
      subdivision: 'Region',
      coordination: 'Coordination',
      national: 'Country',
      open: 'Start',
      source: 'Official source',
      base: 'Base structure',
      enriched: 'Local data',
      noneTitle: 'No place found',
      noneText: 'Try another word, or propose a new place.',
      contribute: 'Propose a place',
      place: ' place',
      places: ' places',
      group: ' country',
      groups: ' countries'
    }
  };
  function lang() { return MutuaDesign.language || MutuaDesign.locale; }
  // Autres langues : la table du site, clé = texte anglais (assets/i18n/site/<langue>.js).
  function t(key) {
    var l = lang();
    if (l === 'fr' || l === 'en' || !MutuaDesign.t) return copy[MutuaDesign.locale][key];
    return MutuaDesign.t(copy.en[key]);
  }
  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  function level(entry) {
    if (!entry.subdivision && /coordination/i.test((entry.names && entry.names.en) || '')) return 'coordination';
    return entry.subdivision ? 'subnational' : 'national';
  }
  function localizedName(entry) {
    if (window.MutuaPlaces) return MutuaPlaces.name(entry);
    var locale = window.MutuaDesign.locale;
    return (entry.names && (entry.names[locale] || entry.names.en || entry.names.fr)) || entry.id;
  }
  function countryLabel(code) {
    try {
      return typeof Intl.DisplayNames === 'function'
        ? new Intl.DisplayNames([lang()], { type: 'region' }).of(code)
        : code;
    } catch (_) { return code; }
  }
  function studioUrl(entry) {
    return 'https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(entry.id);
  }
  function depthLabel(entry) {
    var ds = (entry.pack && entry.pack.depth_signal) || entry.depthSignal || {};
    var label = ds.label || 'base';
    return label === 'enriched' ? t('enriched') : t('base');
  }
  function inTest(entry) {
    var ds = (entry.pack && entry.pack.depth_signal) || {};
    var langs = entry.languages || {};
    return (entry.publication && entry.publication.visible_in_studio === false) ||
      ds.label !== 'enriched' || langs.doc_ready === false;
  }
  function statusBadge(entry) {
    var fr = MutuaDesign.locale === 'fr';
    var testing = inTest(entry);
    return '<span class="badge ml-2" data-variant="' + (testing ? 'outline' : 'primary') +
      '" data-status="' + (testing ? 'test' : 'ready') + '">' + (testing ? MutuaDesign.t('In testing', 'En test') : MutuaDesign.t('Ready', 'Prêt')) + '</span>';
  }
  function sourceUrl(entry) {
    return entry.source_url || (entry.law && entry.law.source_url) || '';
  }
  /**
   * Open-source flags: lipis/flag-icons (MIT) for countries;
   * Wikimedia Commons SVGs for major subdivisions.
   */
  var SUBDIVISION_FLAG = {
    'ca-qc': 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Flag_of_Quebec.svg',
    'ca-on': 'https://upload.wikimedia.org/wikipedia/commons/8/88/Flag_of_Ontario.svg',
    'ca-mb': 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Flag_of_Manitoba.svg',
    'ca-bc': 'https://upload.wikimedia.org/wikipedia/commons/b/b8/Flag_of_British_Columbia.svg',
    'ca-ab': 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Flag_of_Alberta.svg',
    'ca-sk': 'https://upload.wikimedia.org/wikipedia/commons/b/bb/Flag_of_Saskatchewan.svg',
    'aus-nsw': 'https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_New_South_Wales.svg',
    'aus-vic': 'https://upload.wikimedia.org/wikipedia/commons/0/08/Flag_of_Victoria_%28Australia%29.svg',
    'aus-qld': 'https://upload.wikimedia.org/wikipedia/commons/0/04/Flag_of_Queensland.svg',
    'aus-wa': 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Flag_of_Western_Australia.svg',
    'aus-sa': 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Flag_of_South_Australia.svg',
    'aus-tas': 'https://upload.wikimedia.org/wikipedia/commons/4/46/Flag_of_Tasmania.svg',
    'aus-act': 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Flag_of_the_Australian_Capital_Territory.svg',
    'aus-nt': 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_the_Northern_Territory.svg',
    'us-ny': 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_New_York.svg',
    'us-ca': 'https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_California.svg',
    'gb-ews': 'https://upload.wikimedia.org/wikipedia/commons/b/be/Flag_of_England.svg',
    'gb-sct': 'https://upload.wikimedia.org/wikipedia/commons/1/10/Flag_of_Scotland.svg',
  };
  function flagMarkup(entry) {
    var id = String(entry.id || '').toLowerCase();
    var sub = SUBDIVISION_FLAG[id];
    var cc = String(entry.country || '').toLowerCase();
    if (cc === 'uk') cc = 'gb';
    if (sub) {
      return '<img class="h-6 w-8 shrink-0 rounded-sm border object-cover" src="' + MutuaDesign.escapeHtml(sub) +
        '" width="28" height="21" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">';
    }
    if (/^[a-z]{2}$/.test(cc) || cc === 'eu') {
      var src = 'https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/' +
        (cc === 'eu' ? 'eu' : cc) + '.svg';
      return '<img class="h-6 w-8 shrink-0 rounded-sm border object-cover" src="' + MutuaDesign.escapeHtml(src) +
        '" width="28" height="21" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">';
    }
    return '';
  }
  function readFilters() {
    return { q: normalize(ui.query.value), level: ui.level ? ui.level.value : '' };
  }
  function updateUrl(filters) {
    var params = new URLSearchParams(location.search);
    if (filters.q) params.set('q', filters.q); else params.delete('q');
    if (filters.level) params.set('level', filters.level); else params.delete('level');
    params.delete('grade');
    params.delete('ready');
    history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : ''));
  }
  function filter() {
    var f = readFilters();
    state.filtered = state.all.filter(function (entry) {
      if (f.level && level(entry) !== f.level) return false;
      if (!f.q) return true;
      var c = window.MutuaPlaces ? MutuaPlaces.country(entry.country) : countryLabel(entry.country);
      return normalize([entry.id, entry.country, c, entry.leaf_path, localizedName(entry), entry.law_name].concat(Object.values(entry.names || {})).join(' ')).includes(f.q);
    });
    state.limit = 100;
    updateUrl(f);
    render();
  }
  function renderPlace(entry) {
    var e = MutuaDesign.escapeHtml;
    var law = window.MutuaPlaces ? MutuaPlaces.law(entry) : (entry.law_name || '');
    var src = sourceUrl(entry);
    var soon = entry.publication && entry.publication.visible_in_studio === false;
    var actions = soon
      ? '<span class="text-sm text-muted-foreground">' + MutuaDesign.t('Coming soon', 'Bientôt') + '</span>'
      : '<a class="btn h-9 px-4" href="' + studioUrl(entry) + '">' + t('open') + '</a>';
    if (src) {
      actions += '<a class="btn h-9 px-3" data-variant="ghost" href="' + e(src) +
        '" rel="noopener" target="_blank">' + t('source') + ' ↗</a>';
    }
    return '<li data-jur="' + e(entry.id) + '" class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">' +
      '<div class="flex min-w-0 items-center gap-3">' + flagMarkup(entry) +
      '<div class="min-w-0"><a class="font-medium hover:underline" href="jurisdiction.html?id=' + encodeURIComponent(entry.id) + '">' +
      e(localizedName(entry)) + '</a>' + statusBadge(entry) +
      (law ? '<p class="truncate text-sm text-muted-foreground">' + e(law) + '</p>' : '') +
      '</div></div>' +
      '<div class="flex shrink-0 items-center gap-1">' + actions + '</div></li>';
  }
  function render() {
    var visible = state.filtered.slice(0, state.limit);
    var groups = new Map();
    visible.forEach(function (entry) {
      var key = entry.country || '—';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(entry);
    });
    ui.results.innerHTML = '';
    if (!visible.length) {
      ui.results.innerHTML = '<div class="rounded-xl border border-dashed p-8 text-center"><h3 class="font-semibold">' + t('noneTitle') + '</h3><p class="mt-1 text-sm text-muted-foreground">' + t('noneText') +
        '</p><a class="btn mt-4 h-9 px-4" data-variant="outline" href="mailto:charles@tison.pro?subject=Mutua%20%E2%80%93%20territoire">' + t('contribute') + '</a></div>';
    } else {
      Array.from(groups.keys()).sort(function (a, b) {
        var c = window.MutuaPlaces ? MutuaPlaces.country : countryLabel;
        return String(c(a)).localeCompare(String(c(b)), lang());
      }).forEach(function (country) {
        var details = document.createElement('details');
        details.className = 'group rounded-xl border bg-card px-5';
        details.open = groups.size <= 12 || !!(ui.query && ui.query.value);
        details.innerHTML = '<summary class="flex items-center justify-between gap-3 py-4 font-semibold">' + MutuaDesign.escapeHtml(window.MutuaPlaces ? MutuaPlaces.country(country) : countryLabel(country)) +
          '<span class="badge rounded-full bg-muted text-muted-foreground">' + groups.get(country).length + '</span></summary>' +
          '<ul class="m-0 list-none divide-y border-t p-0">' + groups.get(country).map(renderPlace).join('') + '</ul>';
        ui.results.appendChild(details);
      });
    }
    ui.results.setAttribute('aria-busy', 'false');
    if (lang() !== 'fr' && lang() !== 'en') ui.count.textContent = MutuaDesign.t('Places: {n} · Countries: {g}', null, { n: state.filtered.length, g: groups.size });
    else ui.count.textContent = state.filtered.length + (state.filtered.length === 1 ? t('place') : t('places')) +
      ' · ' + groups.size + (groups.size === 1 ? t('group') : t('groups'));
    ui.more.hidden = state.limit >= state.filtered.length;
  }
  async function boot() {
    ui = {
      query: document.getElementById('atlas-query'),
      level: document.getElementById('atlas-level'),
      results: document.getElementById('atlas-results'),
      count: document.getElementById('atlas-count'),
      more: document.getElementById('atlas-more')
    };
    var params = new URLSearchParams(location.search);
    if (ui.query) ui.query.value = params.get('q') || '';
    if (ui.level) ui.level.value = params.get('level') || '';
    try {
      var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
      // N’afficher que les territoires offerts dans le Studio (publication.json : visible_in_atlas et visible_in_studio).
      state.all = (registry.jurisdictions || []).filter(function (entry) {
        return !(entry.publication && (entry.publication.visible_in_atlas === false || entry.publication.visible_in_studio === false));
      });
      filter();
    } catch (error) {
      ui.results.setAttribute('aria-busy', 'false');
      ui.results.innerHTML = '<p class="text-sm text-destructive">' + MutuaDesign.t('List unavailable. Please try again shortly.', 'Liste indisponible. Réessayez dans un instant.') + '</p>';
      ui.count.textContent = '—';
    }
    var controls = [ui.query, ui.level].filter(Boolean);
    controls.forEach(function (control) {
      control.addEventListener('input', filter);
      control.addEventListener('change', filter);
    });
    var clear = document.getElementById('atlas-clear');
    if (clear) {
      clear.addEventListener('click', function () {
        if (ui.query) ui.query.value = '';
        if (ui.level) ui.level.value = '';
        filter();
        if (ui.query) ui.query.focus();
      });
    }
    if (ui.more) ui.more.addEventListener('click', function () { state.limit += 100; render(); });
    document.addEventListener('mutua:locale', function () { if (state.all.length) render(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
