/** SPDX-License-Identifier: MPL-2.0 */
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
      noneText: 'Essayez un autre mot, ou proposez un nouveau territoire.',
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
  function t(key) { return copy[MutuaDesign.locale][key]; }
  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  function level(entry) {
    if (!entry.subdivision && /coordination/i.test((entry.names && entry.names.en) || '')) return 'coordination';
    return entry.subdivision ? 'subnational' : 'national';
  }
  function localizedName(entry) {
    var locale = window.MutuaDesign.locale;
    return (entry.names && (entry.names[locale] || entry.names.en || entry.names.fr)) || entry.id;
  }
  function countryLabel(code) {
    try {
      return typeof Intl.DisplayNames === 'function'
        ? new Intl.DisplayNames([MutuaDesign.locale], { type: 'region' }).of(code)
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
  function sourceUrl(entry) {
    return entry.source_url || (entry.law && entry.law.source_url) || '';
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
      return normalize([entry.id, entry.country, entry.leaf_path, localizedName(entry), entry.law_name].join(' ')).includes(f.q);
    });
    state.limit = 100;
    updateUrl(f);
    render();
  }
  function renderPlace(entry) {
    var meta = level(entry) === 'subnational'
      ? t('subdivision') + (entry.subdivision ? ' · ' + entry.subdivision : '')
      : level(entry) === 'coordination' ? t('coordination') : t('national');
    var src = sourceUrl(entry);
    var depth = depthLabel(entry);
    var actions = '<a class="m-button" href="' + studioUrl(entry) + '">' + t('open') + '</a>';
    if (src) {
      actions += ' <a class="m-button m-button--quiet" href="' + MutuaDesign.escapeHtml(src) +
        '" rel="noopener" target="_blank">' + t('source') + ' ↗</a>';
    }
    return '<li class="m-place">' +
      '<div><a class="m-place__name" href="jurisdiction.html?id=' + encodeURIComponent(entry.id) + '">' +
      MutuaDesign.escapeHtml(localizedName(entry)) + '</a>' +
      '<div class="m-place__meta">' + MutuaDesign.escapeHtml(meta) +
      (entry.law_name ? ' · ' + MutuaDesign.escapeHtml(entry.law_name) : '') +
      ' · <span class="m-hint">' + MutuaDesign.escapeHtml(depth) + '</span>' +
      '</div></div>' +
      '<div class="m-actions">' + actions + '</div></li>';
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
      ui.results.innerHTML = '<div class="m-empty"><h3>' + t('noneTitle') + '</h3><p>' + t('noneText') +
        '</p><a href="contribute.html#jurisdiction">' + t('contribute') + '</a></div>';
    } else {
      Array.from(groups.keys()).sort().forEach(function (country) {
        var details = document.createElement('details');
        details.className = 'm-country';
        details.open = groups.size <= 12 || !!(ui.query && ui.query.value);
        details.innerHTML = '<summary>' + MutuaDesign.escapeHtml(countryLabel(country)) +
          '<span class="m-country__count">' + groups.get(country).length + '</span></summary>' +
          '<ul class="m-place-list">' + groups.get(country).map(renderPlace).join('') + '</ul>';
        ui.results.appendChild(details);
      });
    }
    ui.results.setAttribute('aria-busy', 'false');
    ui.count.textContent = state.filtered.length + (state.filtered.length === 1 ? t('place') : t('places')) +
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
      state.all = registry.jurisdictions || [];
      filter();
    } catch (error) {
      ui.results.setAttribute('aria-busy', 'false');
      ui.results.innerHTML = '<div class="m-alert m-alert--danger"><h3>Catalogue indisponible</h3>' +
        '<p>Réessayez plus tard ou ouvrez le dépôt sur GitHub.</p></div>';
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
