/** SPDX-License-Identifier: Apache-2.0 */
/** Noms de territoires lisibles (français ou anglais), partagés par les pages Territoires et Fiche. */
(function () {
  'use strict';
  var FR = {
    'gb-sct': 'Écosse', 'gb-ews': 'Angleterre et pays de Galles', 'aus-act': 'Territoire de la capitale australienne',
    'aus-nsw': 'Nouvelle-Galles du Sud', 'aus-nt': 'Territoire du Nord', 'aus-sa': 'Australie-Méridionale', 'aus-tas': 'Tasmanie',
    'aus-wa': 'Australie-Occidentale', 'ca-bc': 'Colombie-Britannique', 'ca-fed': 'Canada (fédéral)', 'ca-nb': 'Nouveau-Brunswick',
    'ca-ns': 'Nouvelle-Écosse', 'ca-pe': 'Île-du-Prince-Édouard', 'ca-nl': 'Terre-Neuve-et-Labrador', 'ca-nt': 'Territoires du Nord-Ouest',
    'us-ca': 'Californie', 'us-nc': 'Caroline du Nord', 'us-sc': 'Caroline du Sud', 'us-dc': 'District de Columbia',
    'us-nd': 'Dakota du Nord', 'us-sd': 'Dakota du Sud', 'us-fl': 'Floride', 'us-ga': 'Géorgie', 'us-hi': 'Hawaï',
    'us-la': 'Louisiane', 'us-nm': 'Nouveau-Mexique', 'us-pa': 'Pennsylvanie', 'us-va': 'Virginie', 'us-wv': 'Virginie-Occidentale',
    'us-fed': 'États-Unis (fédéral)', 'in-multi': 'Inde (coopératives multi-États)', 'eu-sce': 'Société coopérative européenne (SCE)'
  };
  function locale() { return (window.MutuaDesign && MutuaDesign.locale) || 'fr'; }
  function country(code) {
    if (!code) return '';
    if (code === 'EU') return locale() === 'fr' ? 'Union européenne' : 'European Union';
    // AU = Union africaine (pas un code ISO de pays ici) ; l'Australie est AU dans le registre via AUS/.
    if (code === 'XAU') return locale() === 'fr' ? 'Union africaine' : 'African Union';
    var dn = (window.MutuaDesign && MutuaDesign.language) || locale();
    try { return new Intl.DisplayNames([dn], { type: 'region' }).of(String(code).toUpperCase()) || code; } catch (_) { return code; }
  }
  function name(entry) {
    var fr = locale() === 'fr';
    if (entry.id === 'au') return fr ? 'Union africaine' : 'African Union';
    if (entry.id.indexOf('-') < 0) return country(entry.country);
    if (fr && FR[entry.id]) return FR[entry.id];
    var base = (entry.names && (entry.names[locale()] || entry.names.en || entry.names.fr)) || entry.id;
    return String(base).replace(/^Alba \/ /, '').replace(/ \(national\)$/, '');
  }
  // Loi à plusieurs versions officielles (law_names) : nom dans la langue de la page, sinon law_name.
  function law(entry, l) {
    var ln = entry.law_names;
    var pl = String(l || (window.MutuaDesign && MutuaDesign.language) || locale() || '').split('-')[0];
    if (ln && ln[pl]) return ln[pl];
    return String(entry.law_name || '').replace(/\s*\((verify|to verify|à vérifier)\)\s*$/i, '');
  }
  window.MutuaPlaces = { name: name, country: country, law: law };
})();
