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
  function depthInfo(entry) {
    var ds = (entry.pack && entry.pack.depth_signal) || {};
    var l = copy[MutuaDesign.locale];
    return (ds.label === 'enriched') ? l.enriched : l.base;
  }
  function render() {
    var l = copy[MutuaDesign.locale];
    var e = MutuaDesign.escapeHtml;
    if (!entry) return;
    var name = window.MutuaPlaces ? MutuaPlaces.name(entry) : (entry.names && (entry.names[MutuaDesign.locale] || entry.names.en) || entry.id);
    var law = window.MutuaPlaces ? MutuaPlaces.law(entry) : entry.law_name;
    var country = window.MutuaPlaces && entry.id.indexOf('-') > 0 ? MutuaPlaces.country(entry.country) : '';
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
      (soon && entry.soon_reason ? '<div class="sm:col-span-2"><dt class="text-sm text-muted-foreground">' + (MutuaDesign.locale === 'fr' ? 'Bientôt' : 'Coming soon') + '</dt><dd class="mt-1">' + e(entry.soon_reason[MutuaDesign.locale] || entry.soon_reason.en || '') + '</dd></div>' : '') +
      (support && support.url ? '<div class="sm:col-span-2"><dt class="text-sm text-muted-foreground">' + l.support + '</dt><dd class="mt-1 font-medium"><a class="underline underline-offset-4" href="' + e(support.url) + '" rel="noopener" target="_blank">' + e((MutuaDesign.locale === 'en' && support.name_en) || support.name) + ' ↗</a></dd></div>' : '') +
      '</dl>';
  }
  function renderMissing() {
    var l = copy[MutuaDesign.locale];
    host.className = 'mt-6 rounded-xl border border-dashed p-8';
    host.innerHTML = '<h1 class="text-2xl font-semibold">' + l.missingTitle + '</h1><p class="mt-2 text-muted-foreground">' + l.missingText +
      '</p><a class="btn mt-4 h-9 px-4" data-variant="outline" href="territoires.html">' + l.back + '</a>';
  }
  try {
    var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
    entry = (registry.jurisdictions || []).find(function (item) { return item.id === id; });
    if (!entry) throw new Error('not-found');
    try {
      var acc = await MutuaDesign.fetchJson('assets/data/accompagnement.json');
      support = (acc.entries || {})[entry.id] || null;
    } catch (_) { support = null; }
    render();
  } catch (_) {
    renderMissing();
  }
  document.addEventListener('mutua:locale', function () { entry ? render() : renderMissing(); });
})();
