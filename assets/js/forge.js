/** SPDX-License-Identifier: MPL-2.0 */
(async function () {
  'use strict';
  var host = document.getElementById('forge-content');
  var e = function (v) { return MutuaDesign.escapeHtml(v); };
  function statusLabel(value) {
    var labels = { unknown: 'inconnu', ready: 'prêt', incomplete: 'incomplet', present: 'présent', missing: 'absent', 'source-present': 'source présente', 'static-files-present': 'fichiers statiques présents', 'not-run-in-projection': 'non exécutés dans la projection', 'unknown-without-remote-audit': 'inconnu sans audit distant', 'values-never-projected': 'valeurs jamais projetées' };
    return labels[value] || value || 'inconnu';
  }
  try {
    var files = await Promise.all(['ecosystem-status', 'standard-status', 'jurisdiction-health', 'pack-health', 'studio-health', 'forge-health', 'security-status'].map(function (name) { return MutuaDesign.fetchJson('assets/data/status/' + name + '.json'); }));
    var ecosystem = files[0], standard = files[1], jurisdictions = files[2], packs = files[3], studio = files[4], forge = files[5], security = files[6];
    document.getElementById('forge-generated').textContent = 'Projection ' + MutuaDesign.formatDate(ecosystem.generated_at) + ' · les états distants ne sont pas simulés';
    var stale = jurisdictions.items.filter(function (j) { return !j.last_verified; });
    var invalid = packs.items.filter(function (p) { return p.validation !== 'ready'; });
    // Peer model: prefer ecosystem-status (authoritative after sovereign rebuild)
    var packsReady = (ecosystem.packs && ecosystem.packs.ready != null) ? ecosystem.packs.ready : packs.items.filter(function (p) { return p.validation === 'ready'; }).length;
    var packsIncomplete = (ecosystem.packs && ecosystem.packs.incomplete != null) ? ecosystem.packs.incomplete : invalid.length;
    var totalJ = (ecosystem.jurisdictions && ecosystem.jurisdictions.total != null) ? ecosystem.jurisdictions.total : jurisdictions.items.length;
    host.className = ''; host.innerHTML = '<section id="overview"><h2>Overview</h2><div class="m-metrics"><div class="m-metric"><span class="m-metric__value">' + totalJ + '</span><span class="m-metric__label">juridictions</span></div><div class="m-metric"><span class="m-metric__value">' + packsReady + '</span><span class="m-metric__label">packs prêts</span></div><div class="m-metric"><span class="m-metric__value">' + packsIncomplete + '</span><span class="m-metric__label">packs incomplets</span></div><div class="m-metric"><span class="m-metric__value">' + forge.bots.length + '</span><span class="m-metric__label">workflows déclarés</span></div></div>' +
      (packsIncomplete === 0 ? '<p class="m-hint">Peer equity : tous les packs catalogue sont prêts (sovereign bot).</p>' : '<p class="m-hint m-alert m-alert--warning">Des packs incomplets restent — relancer le Sovereign Bot.</p>') +
      '</section>' +
      '<section class="m-section" id="standard"><h2>Standard</h2><div class="m-card"><dl class="m-summary-list"><div><dt>Version</dt><dd>' + e(standard.version) + '</dd></div><div><dt>Compatibilité</dt><dd><code>' + e(standard.spec_compat) + '</code></dd></div><div><dt>Schémas</dt><dd>' + e(standard.schemas) + '</dd></div><div><dt>Validation</dt><dd>' + e(statusLabel(standard.validation)) + '</dd></div><div><dt>Dépôt</dt><dd><a href="https://github.com/azdak919/mutua-spec">mutua-spec</a></dd></div></dl></div></section>' +
      '<section class="m-section" id="jurisdictions"><h2>Juridictions</h2><p>' + stale.length + ' source(s) sans date de vérification dans la projection.</p><label class="m-field" style="margin-bottom:1rem"><span class="m-label">Filtrer les juridictions</span><input class="m-input" id="forge-jur-query" type="search" placeholder="Leaf, source…"></label><div id="forge-jur-table">' + table(['Leaf','Profondeur','Vérifié','Studio','Source'], jurisdictions.items.map(function (j) { var ds=(j.depth_signal||j.depthSignal||{}); var depth=ds.label==='enriched'?'données locales':'structure de base'; return [j.id,depth,j.last_verified || '—',statusLabel(j.readiness), j.source_url ? '<a href="'+e(j.source_url)+'" rel="noopener" target="_blank">loi ↗</a>' : '—']; }), true) + '</div><p><a href="atlas.html">Ouvrir la vue publique dans Atlas</a></p></section>' +
      '<section class="m-section" id="packs"><h2>Packs</h2>' + table(['Leaf','Version','Validation','Source commit'], packs.items.slice(0, 20).map(function (p) { return [p.leaf,p.version,p.validation,p.source_commit && p.source_commit.slice(0,12)]; })) + '</section>' +
      '<section class="m-section" id="studio"><h2>Studio</h2><div class="m-card"><dl class="m-summary-list"><div><dt>Release</dt><dd>' + e(studio.release) + '</dd></div><div><dt>Build</dt><dd>' + e(statusLabel(studio.build)) + '</dd></div><div><dt>Tests E2E</dt><dd>' + e(statusLabel(studio.e2e)) + '</dd></div><div><dt>Exports</dt><dd>' + e(studio.exports.join(', ')) + '</dd></div><div><dt>Accessibilité</dt><dd>tests automatisés et manuels requis</dd></div></dl></div></section>' +
      '<section class="m-section" id="bots"><h2>Bots et workflows</h2><div class="m-alert m-alert--warning"><p>L’état distant est inconnu dans une projection locale. Aucun succès n’est inventé.</p></div>' + table(['Workflow','État','Revue humaine','Action'], forge.bots.map(function (b) { return [b.id,statusLabel(b.status),b.review_required ? 'oui' : 'non','<a href="' + e(b.logs_url) + '">Actions ↗</a>']; }), true) + '</section>' +
      '<section class="m-section" id="work-packages"><h2>Work packages</h2><div class="m-empty">Disponibles localement ou sur GitHub; aucune file privée n’est projetée.</div></section>' +
      '<section class="m-section" id="workflows"><h2>Workflows</h2><p>Le dépôt responsable est <a href="https://github.com/azdak919/mutua-ops">mutua-ops</a>. Les liens ci-dessus ouvrent les journaux GitHub.</p></section>' +
      '<section class="m-section" id="releases"><h2>Releases</h2><div class="m-empty">État distant inconnu. Consulter les releases de chaque dépôt.</div></section>' +
      '<section class="m-section" id="security"><h2>Sécurité et conformité</h2><div class="m-card"><dl class="m-summary-list"><div><dt>DCO</dt><dd>' + e(Object.keys(security.dco).filter(function (repo) { return security.dco[repo] === 'present'; }).length + ' dépôts sur ' + Object.keys(security.dco).length) + '</dd></div><div><dt>Vulnérabilités</dt><dd>' + e(statusLabel(security.dependency_vulnerabilities)) + '</dd></div><div><dt>SOUL sync</dt><dd>' + e(statusLabel(security.soul_sync)) + '</dd></div><div><dt>Secrets</dt><dd>' + e(statusLabel(security.secrets)) + '</dd></div></dl></div></section>' +
      '<section class="m-section" id="incidents"><h2>Incidents</h2><div class="m-empty">Aucun incident public déclaré.</div></section>' +
      '<section class="m-section" id="health"><h2>Ecosystem health</h2><div class="m-card"><p>Chaque signal conserve son horodatage et son commit source. Pour actualiser : <code>python3 scripts/build_ui_projections.py</code> dans <code>mutua-ops</code>.</p></div></section>';
    var jurQuery = document.getElementById('forge-jur-query');
    if (jurQuery) jurQuery.addEventListener('input', function () {
      var query = jurQuery.value.toLocaleLowerCase('fr');
      document.querySelectorAll('#forge-jur-table tbody tr').forEach(function (row) { row.hidden = !row.textContent.toLocaleLowerCase('fr').includes(query); });
    });
  } catch (error) { host.className = 'm-alert m-alert--danger'; host.innerHTML = '<h2>Projections indisponibles</h2><p>Forge ne peut pas charger les fichiers d’état locaux. Le système ne suppose pas que les workflows sont sains.</p><a href="https://github.com/azdak919/mutua-ops/actions">Ouvrir GitHub Actions</a>'; }

  function table(headers, rows, allowHtml) { return '<div class="m-table-wrap" tabindex="0" role="region" aria-label="Tableau déroulant"><table class="m-table"><thead><tr>' + headers.map(function (h) { return '<th scope="col">' + e(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (row) { return '<tr>' + row.map(function (cell) { return '<td>' + (allowHtml && /^<a /.test(String(cell)) ? cell : e(cell)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
})();
