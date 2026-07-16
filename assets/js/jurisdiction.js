/** SPDX-License-Identifier: MPL-2.0 */
(async function () {
  'use strict';
  var host = document.getElementById('jurisdiction-view');
  var id = new URLSearchParams(location.search).get('id');
  var entry = null;
  var copy = {
    fr: { depth: 'profondeur juridique', ready: 'Studio prêt', incomplete: 'Studio incomplet', local: 'Cadre local', scope: 'Portée', subdivision: 'Subdivision', national: 'Nationale', law: 'Loi repérée', confirm: 'À confirmer', verified: 'Dernière vérification', maintained: 'Maintien', unknown: 'Inconnu', source: 'Consulter la source officielle ↗', use: 'Utilisation dans Studio', complete: 'Le contrat de formulaire requis est complet. Le grade continue d’indiquer la profondeur de revue.', start: 'Commencer dans Studio', limited: 'Mutua connaît ce territoire, mais le parcours n’a pas encore toutes les données locales nécessaires. Aucun formulaire générique ne remplacera ces données.', remaining: 'Travail restant regroupé : ', elements: ' élément(s) du contrat local', review: 'revue locale requise', help: 'Aider à compléter ce territoire', provenance: 'Provenance', version: 'Version', commit: 'Commit source', fingerprint: 'Empreinte', missingTitle: 'Territoire introuvable', missingText: 'Cette fiche n’existe pas dans le catalogue local.', back: 'Retourner à Atlas' },
    en: { depth: 'legal depth', ready: 'Studio ready', incomplete: 'Studio incomplete', local: 'Local framework', scope: 'Scope', subdivision: 'Subdivision', national: 'National', law: 'Identified law', confirm: 'To confirm', verified: 'Last verified', maintained: 'Maintenance', unknown: 'Unknown', source: 'View the official source ↗', use: 'Use in Studio', complete: 'The required form contract is complete. The grade continues to show review depth.', start: 'Start in Studio', limited: 'Mutua knows this place, but the journey does not yet have all required local data. No generic form will replace that data.', remaining: 'Remaining work grouped as: ', elements: ' local contract item(s)', review: 'local review required', help: 'Help complete this place', provenance: 'Provenance', version: 'Version', commit: 'Source commit', fingerprint: 'Fingerprint', missingTitle: 'Place not found', missingText: 'This record does not exist in the local catalogue.', back: 'Return to Atlas' }
  };
  function render() {
    var l = copy[MutuaDesign.locale], e = MutuaDesign.escapeHtml;
    if (!entry) return;
    var name = entry.names && (entry.names[MutuaDesign.locale] || entry.names.en || entry.names.fr) || entry.id;
    var ready = entry.pack && entry.pack.readiness && entry.pack.readiness.status || 'incomplete';
    var missing = entry.pack && entry.pack.readiness && entry.pack.readiness.missing || [];
    document.title = name + ' — Mutua Atlas'; document.getElementById('crumb').textContent = name;
    host.className = ''; host.innerHTML = '<section class="m-section"><span class="m-eyebrow">Mutua Atlas</span><h1 style="font-size:var(--m-text-2xl)">' + e(name) + '</h1><div class="m-actions"><span class="m-badge m-grade--' + e(String(entry.grade).toLowerCase()) + '">Grade ' + e(entry.grade) + ' · ' + l.depth + '</span><span class="m-badge ' + (ready === 'ready' ? 'm-status--ready' : 'm-status--incomplete') + '">' + (ready === 'ready' ? l.ready : l.incomplete) + '</span></div></section>' +
      '<div class="m-grid m-grid--2"><section class="m-card"><h2 style="font-size:1.5rem">' + l.local + '</h2><dl class="m-summary-list"><div><dt>' + l.scope + '</dt><dd>' + e(entry.subdivision ? l.subdivision + ' ' + entry.subdivision : l.national) + '</dd></div><div><dt>' + l.law + '</dt><dd>' + e(entry.law_name || l.confirm) + '</dd></div><div><dt>' + l.verified + '</dt><dd>' + e(MutuaDesign.formatDate(entry.last_verified)) + '</dd></div><div><dt>' + l.maintained + '</dt><dd>' + e(entry.maintainer_status || l.unknown) + '</dd></div></dl><p><a href="' + e(entry.source_url || '#') + '" rel="noopener" target="_blank">' + l.source + '</a></p></section>' +
      '<section class="m-card"><h2 style="font-size:1.5rem">' + l.use + '</h2>' + (ready === 'ready' ? '<div class="m-alert m-alert--success"><p>' + l.complete + '</p></div><a class="m-button" href="https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + e(entry.id) + '">' + l.start + '</a>' : '<div class="m-alert m-alert--warning"><p>' + l.limited + '</p></div><p class="m-hint">' + l.remaining + e(missing.length ? missing.length + l.elements : l.review) + '.</p><a class="m-button m-button--secondary" href="contribute.html#jurisdiction">' + l.help + '</a>') + '</section></div>' +
      '<section class="m-section"><h2>' + l.provenance + '</h2><div class="m-card"><dl class="m-summary-list"><div><dt>Leaf</dt><dd><code>' + e(entry.leaf_path) + '</code></dd></div><div><dt>' + l.version + '</dt><dd><code>' + e(entry.current_pack_version) + '</code></dd></div><div><dt>' + l.commit + '</dt><dd><code>' + e(entry.pack && entry.pack.source_commit) + '</code></dd></div><div><dt>' + l.fingerprint + '</dt><dd><code>' + e(entry.pack && entry.pack.content_hash) + '</code></dd></div></dl></div></section>';
  }
  function renderMissing() {
    var l = copy[MutuaDesign.locale]; host.className = 'm-alert m-alert--danger'; host.innerHTML = '<h1 style="font-size:1.5rem">' + l.missingTitle + '</h1><p>' + l.missingText + '</p><a href="atlas.html">' + l.back + '</a>';
  }
  try {
    var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
    entry = (registry.jurisdictions || []).find(function (item) { return item.id === id; });
    if (!entry) throw new Error('not-found');
    render();
  } catch (_) { renderMissing(); }
  document.addEventListener('mutua:locale', function () { entry ? render() : renderMissing(); });
})();
