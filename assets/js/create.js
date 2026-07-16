/** SPDX-License-Identifier: MPL-2.0 */
(async function () {
  'use strict';
  var select = document.getElementById('create-place');
  var start = document.getElementById('create-start');
  try {
    var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
    var ready = (registry.jurisdictions || []).filter(function (entry) { return entry.pack && entry.pack.readiness && entry.pack.readiness.status === 'ready'; });
    select.innerHTML = '<option value="">— Choisir un territoire —</option>' + ready.map(function (entry) { var name = entry.names && (entry.names.fr || entry.names.en) || entry.id; return '<option value="' + MutuaDesign.escapeHtml(entry.id) + '">' + MutuaDesign.escapeHtml(name) + ' · ' + MutuaDesign.escapeHtml(entry.grade) + '</option>'; }).join('');
    select.addEventListener('change', function () { var enabled = !!select.value; start.setAttribute('aria-disabled', String(!enabled)); start.href = enabled ? 'https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(select.value) : '#'; });
  } catch (_) { select.innerHTML = '<option>Territoires indisponibles</option>'; document.getElementById('create-help').textContent = 'Le catalogue ne peut pas être chargé. Réessayez ou consultez Atlas.'; }
})();

