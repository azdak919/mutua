/** SPDX-License-Identifier: Apache-2.0 */
/** Create flow — catalogue places, plain language, no grade labels. */
(async function () {
  'use strict';
  var select = document.getElementById('create-place');
  var start = document.getElementById('create-start');
  var help = document.getElementById('create-help');
  if (!select || !start) return;

  function countryName(code) {
    try {
      if (typeof Intl.DisplayNames === 'function' && code) {
        return new Intl.DisplayNames([MutuaDesign.locale === 'fr' ? 'fr' : 'en'], { type: 'region' }).of(code) || code;
      }
    } catch (_) {}
    return code || '';
  }

  try {
    var registry = await MutuaDesign.fetchJson('assets/data/registry.json');
    var places = (registry.jurisdictions || []).slice();
    places.sort(function (a, b) {
      var ca = a.country || 'ZZ';
      var cb = b.country || 'ZZ';
      if (ca !== cb) return String(ca).localeCompare(String(cb));
      var na = (a.names && (a.names.fr || a.names.en)) || a.id;
      var nb = (b.names && (b.names.fr || b.names.en)) || b.id;
      return String(na).localeCompare(String(nb), MutuaDesign.locale === 'fr' ? 'fr' : 'en');
    });

    // Group by country for calmer scanning
    var html = '<option value="">— ' +
      (MutuaDesign.locale === 'fr' ? 'Choisir un territoire' : 'Choose a place') +
      ' —</option>';
    var lastCountry = null;
    places.forEach(function (entry) {
      var c = entry.country || '—';
      if (c !== lastCountry) {
        if (lastCountry != null) html += '</optgroup>';
        html += '<optgroup label="' + MutuaDesign.escapeHtml(countryName(c)) + '">';
        lastCountry = c;
      }
      var name = entry.names && (entry.names.fr || entry.names.en) || entry.id;
      var label = name;
      if (entry.subdivision) label = name + ' (' + entry.id + ')';
      html += '<option value="' + MutuaDesign.escapeHtml(entry.id) + '">' +
        MutuaDesign.escapeHtml(label) + '</option>';
    });
    if (lastCountry != null) html += '</optgroup>';
    select.innerHTML = html;

    function sync() {
      var enabled = !!select.value;
      start.setAttribute('aria-disabled', String(!enabled));
      start.href = enabled
        ? 'https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(select.value)
        : '#';
      if (enabled && help) {
        var opt = select.options[select.selectedIndex];
        help.textContent = MutuaDesign.locale === 'fr'
          ? 'Étape suivante : le parcours guidé pour « ' + (opt && opt.text) + ' ».'
          : 'Next: guided journey for “' + (opt && opt.text) + '”.';
      }
    }
    select.addEventListener('change', sync);
    sync();
    if (help && !select.value) {
      help.textContent = places.length + (MutuaDesign.locale === 'fr'
        ? ' territoires — même parcours partout, droit local en coulisse.'
        : ' places — same journey everywhere, local law behind the scenes.');
    }
  } catch (_) {
    select.innerHTML = '<option>' +
      (MutuaDesign.locale === 'fr' ? 'Territoires indisponibles' : 'Places unavailable') +
      '</option>';
    if (help) {
      help.textContent = MutuaDesign.locale === 'fr'
        ? 'Le catalogue ne peut pas être chargé. Réessayez, ou ouvrez l’Atlas.'
        : 'The catalogue could not load. Retry, or open the Atlas.';
    }
  }
})();
