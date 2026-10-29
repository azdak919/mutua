/** SPDX-License-Identifier: Apache-2.0 */
/** Public status + bot factory metrics (proof over sermons). */
(async function () {
  var host = document.getElementById('status-overview');
  if (!host) return;
  try {
    var data = await MutuaDesign.fetchJson('assets/data/status/ecosystem-status.json');
    var metrics = null;
    try {
      metrics = await MutuaDesign.fetchJson('assets/data/status/bot-metrics.json');
    } catch (_) {}
    var gen = document.getElementById('status-generated');
    if (gen) {
      gen.textContent = 'Mise à jour ' + MutuaDesign.formatDate(data.generated_at);
    }
    var cat = (metrics && metrics.catalogue) || {};
    var bf = (data && data.bot_factory) || {};
    var readyPct = cat.ready_pct != null ? cat.ready_pct : bf.ready_pct;
    var sourcePct = cat.source_pct != null ? cat.source_pct : bf.source_pct;
    var openPrs = (metrics && metrics.bot_prs && metrics.bot_prs.open_count) || bf.open_bot_prs || 0;
    var kill = (metrics && metrics.kill_switch) || bf.kill_switch;
    host.className = '';
    host.innerHTML =
      '<div class="m-metrics">' +
      '<div class="m-metric"><span class="m-metric__value">' +
      MutuaDesign.escapeHtml(String((data.jurisdictions && data.jurisdictions.total) || cat.total || '—')) +
      '</span><span class="m-metric__label">territoires</span></div>' +
      '<div class="m-metric"><span class="m-metric__value">' +
      (readyPct != null ? readyPct + '%' : '—') +
      '</span><span class="m-metric__label">peer Studio-ready</span></div>' +
      '<div class="m-metric"><span class="m-metric__value">' +
      (sourcePct != null ? sourcePct + '%' : '—') +
      '</span><span class="m-metric__label">source officielle</span></div>' +
      '<div class="m-metric"><span class="m-metric__value">' + openPrs +
      '</span><span class="m-metric__label">PR bots ouvertes</span></div>' +
      '</div>' +
      '<section class="m-card" style="margin-top:1.5rem">' +
      '<h2 style="font-size:1.35rem">Usine à bots (sous constitution)</h2>' +
      '<p>Les bots ont l’initiative (structure, packs, PR). Ils n’ont pas le sacrement du droit local ni de SOUL. ' +
      'Frein d’urgence : <code>BOTS_KILL_SWITCH</code> — actuellement <strong>' +
      (kill ? 'ON (pause)' : 'OFF (usine active)') + '</strong>.</p>' +
      '<p class="m-hint">Métriques = preuves de boucle, pas une échelle de grades. ' +
      '<a href="https://github.com/azdak919/mutua-ops/blob/main/docs/BOTS-CONSTITUTION.md">Constitution des bots</a> · ' +
      '<a href="forge.html">Forge</a></p>' +
      '</section>';
  } catch (error) {
    host.className = 'm-alert m-alert--danger';
    host.innerHTML = '<h2 style="font-size:1.4rem">Statut indisponible</h2><p>Réessayez plus tard.</p>';
  }
})();
