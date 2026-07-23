/** SPDX-License-Identifier: MPL-2.0 */
/** Create flow — all catalogue places, no grade labels. */
(async function () {
  'use strict';
  var select = document.getElementById('create-place');
  var start = document.getElementById('create-start');
  var help = document.getElementById('create-help');
  try {
    var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
    var places = (registry.jurisdictions || []).slice().sort(function (a, b) {
      var na = (a.names && (a.names.fr || a.names.en)) || a.id;
      var nb = (b.names && (b.names.fr || b.names.en)) || b.id;
      return String(na).localeCompare(String(nb), 'fr');
    });
    select.innerHTML = '<option value="">— Choisir un territoire —</option>' + places.map(function (entry) {
      var name = entry.names && (entry.names.fr || entry.names.en) || entry.id;
      return '<option value="' + MutuaDesign.escapeHtml(entry.id) + '">' + MutuaDesign.escapeHtml(name) + '</option>';
    }).join('');
    select.addEventListener('change', function () {
      var enabled = !!select.value;
      start.setAttribute('aria-disabled', String(!enabled));
      start.href = enabled
        ? 'https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(select.value)
        : '#';
    });
    if (help) help.textContent = places.length + ' territoires disponibles — le même parcours partout.';
  } catch (_) {
    select.innerHTML = '<option>Territoires indisponibles</option>';
    if (help) help.textContent = 'Le catalogue ne peut pas être chargé. Réessayez.';
  }
})();
