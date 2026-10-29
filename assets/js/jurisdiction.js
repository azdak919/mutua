/** SPDX-License-Identifier: Apache-2.0 */
/**
 * Place page — peer start + official source + soft depth (base|enriched).
 */
(async function () {
  'use strict';
  var host = document.getElementById('jurisdiction-view');
  var id = new URLSearchParams(location.search).get('id');
  var entry = null;
  var copy = {
    fr: {
      local: 'Cadre local',
      scope: 'Portée',
      subdivision: 'Région',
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
      missingText: 'Cette fiche n’existe pas dans le catalogue.',
      back: 'Retour à l’Atlas'
    },
    en: {
      local: 'Local framework',
      scope: 'Scope',
      subdivision: 'Region',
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
      missingText: 'This record is not in the catalogue.',
      back: 'Back to Atlas'
    }
  };
  function depthInfo(entry) {
    var ds = (entry.pack && entry.pack.depth_signal) || {};
    var l = copy[MutuaDesign.locale];
    return (ds.label === 'enriched') ? l.enriched : l.base;
  }
  function render() {
    var l = copy[MutuaDesign.locale];
    var e = MutuaDesign.escapeHtml;
    if (!entry) return;
    var name = entry.names && (entry.names[MutuaDesign.locale] || entry.names.en || entry.names.fr) || entry.id;
    var studio = 'https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(entry.id);
    var src = entry.source_url || '';
    document.title = name + ' — Mutua';
    var crumb = document.getElementById('crumb');
    if (crumb) crumb.textContent = name;
    host.className = '';
    host.innerHTML =
      '<section class="m-section">' +
      '<span class="m-eyebrow">Mutua</span>' +
      '<h1 style="font-size:var(--m-text-2xl)">' + e(name) + '</h1>' +
      '<p class="m-hint" style="margin-top:0.5rem">' + e(depthInfo(entry)) + ' — ' + e(l.depthHelp) + '</p>' +
      '<div class="m-actions" style="margin-top:1rem">' +
      '<a class="m-button" href="' + e(studio) + '">' + l.start + '</a>' +
      (src
        ? '<a class="m-button m-button--secondary" href="' + e(src) + '" rel="noopener" target="_blank">' + l.source + ' ↗</a>'
        : '') +
      '<a class="m-button m-button--quiet" href="atlas.html">' + l.back + '</a>' +
      '</div></section>' +
      '<section class="m-card"><h2 style="font-size:1.35rem">' + l.local + '</h2>' +
      '<dl class="m-summary-list">' +
      '<div><dt>' + l.scope + '</dt><dd>' + e(entry.subdivision ? l.subdivision + ' ' + entry.subdivision : l.national) + '</dd></div>' +
      '<div><dt>' + l.law + '</dt><dd>' + e(entry.law_name || l.confirm) + '</dd></div>' +
      '<div><dt>' + l.depth + '</dt><dd>' + e(depthInfo(entry)) + '</dd></div>' +
      '</dl></section>';
  }
  function renderMissing() {
    var l = copy[MutuaDesign.locale];
    host.className = 'm-alert m-alert--danger';
    host.innerHTML = '<h1 style="font-size:1.5rem">' + l.missingTitle + '</h1><p>' + l.missingText +
      '</p><a href="atlas.html">' + l.back + '</a>';
  }
  try {
    var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
    entry = (registry.jurisdictions || []).find(function (item) { return item.id === id; });
    if (!entry) throw new Error('not-found');
    render();
  } catch (_) {
    renderMissing();
  }
  document.addEventListener('mutua:locale', function () { entry ? render() : renderMissing(); });
})();
