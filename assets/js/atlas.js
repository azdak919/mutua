/** SPDX-License-Identifier: MPL-2.0 */
(function () {
  'use strict';
  var state = { all: [], filtered: [], limit: 100 };
  var ui = {};
  var copy = {
    fr: { subdivision: 'Subdivision', coordination: 'Coordination', national: 'National', depth: 'profondeur', ready: 'Studio prêt', incomplete: 'Studio incomplet', journey: 'parcours', open: 'Ouvrir Studio', limits: 'Voir les limites', noneTitle: 'Aucun territoire trouvé', noneText: 'Modifiez les filtres ou consultez les chemins de contribution.', contribute: 'Proposer une juridiction', place: ' territoire', places: ' territoires', group: ' groupe', groups: ' groupes' },
    en: { subdivision: 'Subdivision', coordination: 'Coordination', national: 'National', depth: 'depth', ready: 'Studio ready', incomplete: 'Studio incomplete', journey: 'journey', open: 'Open Studio', limits: 'View limitations', noneTitle: 'No place found', noneText: 'Change the filters or see the contribution paths.', contribute: 'Propose a jurisdiction', place: ' place', places: ' places', group: ' group', groups: ' groups' }
  };
  function t(key) { return copy[MutuaDesign.locale][key]; }

  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  function readiness(entry) {
    return entry.pack && entry.pack.readiness && entry.pack.readiness.status || 'incomplete';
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
    try { return typeof Intl.DisplayNames === 'function' ? new Intl.DisplayNames([MutuaDesign.locale], { type: 'region' }).of(code) : code; } catch (_) { return code; }
  }
  function synthetic(count) {
    var base = state.all.slice();
    var out = [];
    for (var i = 0; i < count; i += 1) {
      var source = base[i % base.length];
      var clone = JSON.parse(JSON.stringify(source));
      clone.id = source.id + '-test-' + i;
      clone.country = String.fromCharCode(65 + (i % 26)) + String.fromCharCode(65 + (Math.floor(i / 26) % 26));
      clone.names = { fr: localizedName(source) + ' test ' + i, en: ((source.names && source.names.en) || source.id) + ' test ' + i };
      out.push(clone);
    }
    return out;
  }
  function readFilters() {
    return { q: normalize(ui.query.value), grade: ui.grade.value, ready: ui.ready.value, level: ui.level.value };
  }
  function updateUrl(filters) {
    var params = new URLSearchParams(location.search);
    ['q', 'grade', 'ready', 'level'].forEach(function (key) {
      if (filters[key]) params.set(key, filters[key]); else params.delete(key);
    });
    history.replaceState(null, '', location.pathname + (params.toString() ? '?' + params : ''));
  }
  function filter() {
    var f = readFilters();
    state.filtered = state.all.filter(function (entry) {
      if (f.grade && entry.grade !== f.grade) return false;
      if (f.ready && readiness(entry) !== f.ready) return false;
      if (f.level && level(entry) !== f.level) return false;
      if (!f.q) return true;
      return normalize([entry.id, entry.country, entry.leaf_path, localizedName(entry), entry.law_name].join(' ')).includes(f.q);
    });
    state.limit = 100;
    updateUrl(f);
    render();
  }
  function badge(text, className) {
    return '<span class="m-badge ' + className + '">' + MutuaDesign.escapeHtml(text) + '</span>';
  }
  function renderPlace(entry) {
    var ready = readiness(entry);
    var grade = String(entry.grade || 'S0').toLowerCase();
    var studio = ready === 'ready'
      ? '<a class="m-button" href="https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(entry.id) + '">' + t('open') + '</a>'
      : '<a class="m-button m-button--secondary" href="jurisdiction.html?id=' + encodeURIComponent(entry.id) + '">' + t('limits') + '</a>';
    return '<li class="m-place">' +
      '<div><a class="m-place__name" href="jurisdiction.html?id=' + encodeURIComponent(entry.id) + '">' + MutuaDesign.escapeHtml(localizedName(entry)) + '</a><div class="m-place__meta">' + MutuaDesign.escapeHtml(level(entry) === 'subnational' ? t('subdivision') + ' · ' + entry.subdivision : level(entry) === 'coordination' ? t('coordination') : t('national')) + '</div></div>' +
      '<div>' + badge(entry.grade, 'm-grade--' + grade) + '<div class="m-place__meta">' + t('depth') + '</div></div>' +
      '<div>' + badge(ready === 'ready' ? t('ready') : t('incomplete'), ready === 'ready' ? 'm-status--ready' : 'm-status--incomplete') + '<div class="m-place__meta">' + t('journey') + '</div></div>' +
      '<div>' + studio + '</div></li>';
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
      ui.results.innerHTML = '<div class="m-empty"><h3>' + t('noneTitle') + '</h3><p>' + t('noneText') + '</p><a href="contribute.html#jurisdiction">' + t('contribute') + '</a></div>';
    } else {
      Array.from(groups.keys()).sort().forEach(function (country) {
        var details = document.createElement('details');
        details.className = 'm-country'; details.open = groups.size <= 12 || !!ui.query.value;
        details.innerHTML = '<summary>' + MutuaDesign.escapeHtml(countryLabel(country)) + '<span class="m-country__count">' + groups.get(country).length + '</span></summary><ul class="m-place-list">' + groups.get(country).map(renderPlace).join('') + '</ul>';
        ui.results.appendChild(details);
      });
    }
    ui.results.setAttribute('aria-busy', 'false');
    ui.count.textContent = state.filtered.length + (state.filtered.length === 1 ? t('place') : t('places')) + ' · ' + groups.size + (groups.size === 1 ? t('group') : t('groups'));
    ui.more.hidden = state.limit >= state.filtered.length;
  }
  async function boot() {
    ui = { query: document.getElementById('atlas-query'), grade: document.getElementById('atlas-grade'), ready: document.getElementById('atlas-readiness'), level: document.getElementById('atlas-level'), results: document.getElementById('atlas-results'), count: document.getElementById('atlas-count'), more: document.getElementById('atlas-more') };
    document.getElementById('grade-help').addEventListener('click', function () { var panel = document.getElementById('grade-explainer'); panel.hidden = !panel.hidden; this.setAttribute('aria-expanded', String(!panel.hidden)); });
    var params = new URLSearchParams(location.search);
    ui.query.value = params.get('q') || ''; ui.grade.value = params.get('grade') || ''; ui.ready.value = params.get('ready') || ''; ui.level.value = params.get('level') || '';
    try {
      var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
      state.all = registry.jurisdictions || [];
      var requested = Number(params.get('synthetic'));
      if (requested === 500 || requested === 5000) state.all = synthetic(requested);
      filter();
    } catch (error) {
      ui.results.setAttribute('aria-busy', 'false');
      ui.results.innerHTML = '<div class="m-alert m-alert--danger"><h3>Catalogue indisponible</h3><p>Le catalogue local ne peut pas être chargé. Vérifiez votre connexion ou consultez le Registry sur GitHub.</p><a href="https://github.com/azdak919/mutua-jurisdictions/tree/main/registry">Ouvrir le Registry</a></div>';
      ui.count.textContent = 'État indisponible';
    }
    [ui.query, ui.grade, ui.ready, ui.level].forEach(function (control) { control.addEventListener('input', filter); control.addEventListener('change', filter); });
    document.getElementById('atlas-clear').addEventListener('click', function () { ui.query.value = ''; ui.grade.value = ''; ui.ready.value = ''; ui.level.value = ''; filter(); ui.query.focus(); });
    ui.more.addEventListener('click', function () { state.limit += 100; render(); });
    document.addEventListener('mutua:locale', function () { if (state.all.length) render(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
