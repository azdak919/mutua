/** SPDX-License-Identifier: MPL-2.0 */
/** Public status — founder-friendly first; tech detail secondary. */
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
      gen.textContent = (MutuaDesign.locale === 'fr' ? 'Mise à jour ' : 'Updated ') +
        MutuaDesign.formatDate(data.generated_at);
    }
    var cat = (metrics && metrics.catalogue) || {};
    var bf = (data && data.bot_factory) || {};
    var total = data.jurisdictions && data.jurisdictions.total != null
      ? data.jurisdictions.total
      : (cat.total || '—');
    var ready = cat.ready != null ? cat.ready : total;
    var readyPct = cat.ready_pct != null ? cat.ready_pct : bf.ready_pct;
    var sourcePct = cat.source_pct != null ? cat.source_pct : bf.source_pct;
    var openPrs = (metrics && metrics.bot_prs && metrics.bot_prs.open_count) || bf.open_bot_prs || 0;
    var fr = MutuaDesign.locale === 'fr';
    var healthOk = readyPct == null || Number(readyPct) >= 95;

    host.className = '';
    host.innerHTML =
      '<div class="m-alert' + (healthOk ? '' : ' m-alert--warning') + '" style="margin-bottom:1.25rem">' +
      '<strong>' + (fr
        ? (healthOk ? 'Catalogue prêt pour démarrer.' : 'Catalogue partiellement prêt.')
        : (healthOk ? 'Catalogue ready to start.' : 'Catalogue partially ready.')) +
      '</strong> ' +
      (fr
        ? 'Vous pouvez choisir un territoire et lancer le parcours fondateur.'
        : 'You can pick a place and start the founder journey.') +
      '</div>' +
      '<div class="m-metrics">' +
      '<div class="m-metric"><span class="m-metric__value">' + MutuaDesign.escapeHtml(String(total)) + '</span>' +
      '<span class="m-metric__label">' + (fr ? 'territoires au catalogue' : 'places in catalogue') + '</span></div>' +
      '<div class="m-metric"><span class="m-metric__value">' +
      (readyPct != null ? readyPct + '%' : MutuaDesign.escapeHtml(String(ready))) + '</span>' +
      '<span class="m-metric__label">' + (fr ? 'parcours Studio ouverts' : 'Studio journeys open') + '</span></div>' +
      '<div class="m-metric"><span class="m-metric__value">' +
      (sourcePct != null ? sourcePct + '%' : '—') + '</span>' +
      '<span class="m-metric__label">' + (fr ? 'avec source officielle' : 'with official source') + '</span></div>' +
      '</div>' +
      '<section class="m-card" style="margin-top:1.5rem">' +
      '<h2 style="font-size:1.25rem">' + (fr ? 'En coulisse (optionnel)' : 'Behind the scenes (optional)') + '</h2>' +
      '<p class="m-hint">' +
      (fr
        ? 'Des automatismes maintiennent la structure des packs. Ils n’écrivent pas le droit à votre place. ' +
          'File d’attente technique : ' + openPrs + ' proposition(s) ouverte(s).'
        : 'Automation keeps pack structure healthy. It does not write the law for you. ' +
          'Technical queue: ' + openPrs + ' open proposal(s).') +
      '</p>' +
      '<p class="m-hint"><a href="forge.html">' +
      (fr ? 'Espace technique pour l’équipe →' : 'Technical space for maintainers →') +
      '</a></p>' +
      '</section>';
  } catch (error) {
    host.className = 'm-alert m-alert--warning';
    host.innerHTML =
      '<h2 style="font-size:1.4rem">' +
      (MutuaDesign.locale === 'fr' ? 'Indicateurs momentanément indisponibles' : 'Indicators temporarily unavailable') +
      '</h2><p>' +
      (MutuaDesign.locale === 'fr'
        ? 'Le parcours fondateur reste accessible. <a href="create.html">Commencer mon projet</a>.'
        : 'The founder journey remains available. <a href="create.html">Start my project</a>.') +
      '</p>';
  }
})();
