/** SPDX-License-Identifier: MPL-2.0 */
/** Public status — simple counts; grades stay for Forge/bots. */
(async function () {
  var host = document.getElementById('status-overview');
  try {
    var data = await MutuaDesign.fetchJson('assets/data/status/ecosystem-status.json');
    var gen = document.getElementById('status-generated');
    if (gen) {
      gen.textContent = 'Mise à jour ' + MutuaDesign.formatDate(data.generated_at);
    }
    host.className = '';
    host.innerHTML =
      '<div class="m-metrics">' +
      '<div class="m-metric"><span class="m-metric__value">' + data.jurisdictions.total + '</span>' +
      '<span class="m-metric__label">territoires au catalogue</span></div>' +
      '<div class="m-metric"><span class="m-metric__value">' + data.forge.workflows + '</span>' +
      '<span class="m-metric__label">workflows bots</span></div>' +
      '<div class="m-metric"><span class="m-metric__value">' + MutuaDesign.escapeHtml(data.studio.build || '—') + '</span>' +
      '<span class="m-metric__label">Studio</span></div>' +
      '</div>' +
      '<section class="m-card" style="margin-top:1.5rem">' +
      '<h2 style="font-size:1.35rem">Comment lire ce statut</h2>' +
      '<p>Le catalogue public liste les territoires. Les bots enrichissent le droit local en coulisse. ' +
      'Pour le détail technique des workflows, ouvrir <a href="forge.html">Forge</a>.</p>' +
      '</section>';
  } catch (error) {
    host.className = 'm-alert m-alert--danger';
    host.innerHTML = '<h2 style="font-size:1.4rem">Statut indisponible</h2><p>Réessayez plus tard.</p>';
  }
})();
