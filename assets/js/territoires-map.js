/** SPDX-License-Identifier: Apache-2.0 */
/**
 * Carte du monde des territoires (SVG autohébergé, sans clé ni suivi).
 * Formes : Natural Earth 1:50m (domaine public), précalculées dans assets/data/world-map.json.
 * Repli accessible : la liste #atlas-results sous la carte et la recherche « Aller à ».
 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var T = function (en, fr) { return window.MutuaDesign ? MutuaDesign.t(en, fr) : fr; };
  var esc = function (s) { return window.MutuaDesign ? MutuaDesign.escapeHtml(s) : String(s); };
  var STATUS = {
    ready: function () { return T('Available', 'Disponible'); },
    test: function () { return T('Coming soon', 'Bientôt'); },
    partial: function () { return T('Partly or indirectly covered', 'Couvert en partie ou indirectement'); },
    none: function () { return T('Not covered yet', 'Pas encore couvert'); }
  };
  function inTest(e) {
    var ds = (e.pack && e.pack.depth_signal) || {};
    var langs = e.languages || {};
    return ds.label !== 'enriched' || langs.doc_ready === false;
  }
  function name(e) { return window.MutuaPlaces ? MutuaPlaces.name(e) : ((e.names && (e.names.fr || e.names.en)) || e.id); }
  function law(e) { return window.MutuaPlaces ? MutuaPlaces.law(e) : (e.law_name || ''); }
  function countryName(cc, fallback) {
    var n = window.MutuaPlaces ? MutuaPlaces.country(cc) : '';
    return n && n !== cc ? n : fallback || cc;
  }

  var map, svg, g, tip, panel, view, base, shapes = [], byCountry = {}, bySub = {}, entriesAll = [];

  // SCE (règlement UE 1435/2003) : utilisable dans les 27 États membres de l'UE et les 3 États de l'EEE hors UE.
  var EEA = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO'.split(' ');
  var sce = null;
  // États dont le Studio applique déjà la loi de mise en œuvre de la SCE comme loi du siège (art. 8).
  var SCE_SEATS = ['DE', 'ES', 'NL', 'CZ', 'DK', 'EE', 'FI', 'HR', 'IS', 'LV', 'MT', 'NO', 'SE', 'SI', 'SK'];
  function entriesFor(shape) {
    var base = baseEntries(shape);
    if (sce && EEA.indexOf(shape.c) >= 0 && base.indexOf(sce) < 0) base = base.concat([sce]);
    return base;
  }
  function baseEntries(shape) {
    if (shape.s && bySub[shape.s]) return [bySub[shape.s]];
    var list = byCountry[shape.c] || [];
    if (shape.s) { // province sans fiche propre : lois nationales ou fédérales
      var nat = list.filter(function (e) { return !e.subdivision || /-(fed|multi)$/.test(e.id); });
      return nat;
    }
    return list;
  }
  function statusOf(list) {
    if (!list.length) return 'none';
    return list.some(function (e) { return !inTest(e); }) ? 'ready' : 'test';
  }
  // Vert plein : seulement une vraie juridiction propre « Prêt ». Hachuré : couverture partielle ou indirecte
  // (ex. Chine : seul Hong Kong est prêt ; pays de l'UE/EEE couverts seulement par la SCE ; province couverte par le fédéral).
  function own(shape) {
    if (shape.s) return bySub[shape.s] || null;
    return (byCountry[shape.c] || []).find(function (e) { return !e.subdivision; }) || null;
  }
  function shapeStatus(shape) {
    var mine = own(shape);
    if (mine && !inTest(mine)) return (mine.publication && mine.publication.coverage === 'partial') ? 'partial' : 'ready';
    var others = entriesFor(shape).filter(function (e) { return e !== mine; });
    if (others.some(function (e) { return !inTest(e); })) return 'partial';
    if (mine || others.length) return 'test';
    return 'none';
  }
  // « 2 provinces sur 8 disponibles » : pour les pays découpés en territoires.
  function subSummary(shape) {
    if (!shape.c) return '';
    var seen = {}, ready = 0, total = 0;
    shapes.forEach(function (x) {
      // « ~ » : morceau de carte sans fiche propre (ex. territoire de la baie de Jervis), hors décompte.
      if (x.c !== shape.c || !x.s || /~$/.test(x.s) || seen[x.s]) return;
      seen[x.s] = 1; total += 1;
      if (shapeStatus(x) === 'ready') ready += 1;
    });
    if (total < 2) return '';
    // Fiche pays (forme sans code de subdivision) : « N régions sur M prêtes ».
    if (!shape.s) {
      return T(ready + ' of ' + total + ' regions ready', ready + (ready > 1 ? ' régions' : ' région') + ' sur ' + total + ' ' + (ready > 1 ? 'prêtes' : 'prête'));
    }
    return T(ready + ' of ' + total + ' regions available', ready + (ready > 1 ? ' territoires' : ' territoire') + ' sur ' + total + (ready > 1 ? ' disponibles' : ' disponible'));
  }
  function labelOf(shape) {
    if (shape.s && bySub[shape.s]) return name(bySub[shape.s]);
    if (shape.s) return shape.n;
    return countryName(shape.c, shape.n);
  }

  // Cadrage initial : sur grand écran, le titre, la recherche et la légende flottent sur la carte ;
  // on place le monde dans la plus grande zone libre (sous le titre, ou à sa droite) pour que rien ne soit caché.
  function framedBase(w, h) {
    var ov = document.querySelector('#territoires-map .tm-overlay');
    var leg = document.querySelector('#territoires-map .tm-bottom');
    if (!ov || window.matchMedia('(max-width: 767px)').matches) return [0, 0, w, h];
    var s = svg.getBoundingClientRect();
    if (!s.height || !s.width) return [0, 0, w, h];
    var o = ov.getBoundingClientRect(), l = leg ? leg.getBoundingClientRect() : { top: s.bottom, right: s.left };
    var m = 12, bottom = Math.min(s.height, l.top - s.top - m);
    var zones = [
      { x: m, y: o.bottom - s.top + m, w: s.width - 2 * m, h: bottom - (o.bottom - s.top + m) },
      { x: Math.max(o.right, l.right) - s.left + m, y: m, w: s.width - (Math.max(o.right, l.right) - s.left) - 2 * m, h: s.height - 2 * m }
    ].filter(function (z) { return z.w > 200 && z.h > 150; });
    if (!zones.length) return [0, 0, w, h];
    var best = null;
    zones.forEach(function (z) { var k = Math.max(w / z.w, h / z.h); if (!best || k < best.k) best = { z: z, k: k }; });
    var k = best.k, z = best.z;
    return [-z.x * k - (z.w * k - w) / 2, -z.y * k - (z.h * k - h) / 2, s.width * k, s.height * k].map(function (n) { return Math.round(n * 10) / 10; });
  }
  function setView(v, animate) {
    if (!animate) { view = v; apply(); return; }
    var from = view.slice(), t0 = performance.now(), dur = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650;
    function step(now) {
      var k = dur ? Math.min(1, (now - t0) / dur) : 1;
      var ease = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      view = from.map(function (a, i) { return a + (v[i] - a) * ease; });
      apply();
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function clampView(v) {
    var w = Math.min(base[2], Math.max(base[2] / 40, v[2]));
    var h = w * base[3] / base[2];
    var x = Math.max(-w / 2, Math.min(base[2] - w / 2, v[0]));
    var y = Math.max(-h / 2, Math.min(base[3] - h / 2, v[1]));
    return [x, y, w, h];
  }
  function apply() {
    view = clampView(view);
    svg.setAttribute('viewBox', view.join(' '));
    svg.style.setProperty('--k', String(base[2] / view[2]));
  }
  function zoomAt(factor, cx, cy) {
    var w = view[2] / factor, h = view[3] / factor;
    setView([cx - (cx - view[0]) / factor, cy - (cy - view[1]) / factor, w, h]);
  }
  function toMap(clientX, clientY) {
    var r = svg.getBoundingClientRect();
    // preserveAspectRatio="xMidYMid meet"
    var s = Math.min(r.width / view[2], r.height / view[3]);
    var ox = (r.width - view[2] * s) / 2, oy = (r.height - view[3] * s) / 2;
    return [view[0] + (clientX - r.left - ox) / s, view[1] + (clientY - r.top - oy) / s];
  }
  function flyTo(els) {
    var b = null;
    els.forEach(function (el) {
      var bb = el.getBBox();
      if (!b) b = { x1: bb.x, y1: bb.y, x2: bb.x + bb.width, y2: bb.y + bb.height };
      else { b.x1 = Math.min(b.x1, bb.x); b.y1 = Math.min(b.y1, bb.y); b.x2 = Math.max(b.x2, bb.x + bb.width); b.y2 = Math.max(b.y2, bb.y + bb.height); }
    });
    if (!b) return;
    var pad = 1.8, cw = Math.max((b.x2 - b.x1) * pad, (b.y2 - b.y1) * pad * base[2] / base[3], base[2] / 4.5);
    var ch = cw * base[3] / base[2];
    setView([(b.x1 + b.x2) / 2 - cw / 2, (b.y1 + b.y2) / 2 - ch / 2, cw, ch], true);
  }

  function openPanel(shape, el) {
    shapes.forEach(function (s) { s.el.classList.remove('is-selected'); });
    var group = shape.s && !bySub[shape.s] && !(byCountry[shape.c] || []).length ? [el] : [el];
    el.classList.add('is-selected');
    var list = entriesFor(shape);
    var st = shape.c ? shapeStatus(shape) : statusOf(list);
    var title = labelOf(shape);
    var html = '<div class="tm-panel-head"><div><p class="tm-eyebrow">' + esc(shape.s ? countryName(shape.c) : T('Country', 'Pays')) + '</p>' +
      '<h2 id="tm-panel-title">' + esc(title) + '</h2><span class="tm-pill" data-s="' + st + '">' + esc(STATUS[st]()) + '</span></div>' +
      (subSummary(shape) ? '<p class="tm-muted tm-sub">' + esc(countryName(shape.c)) + ' · ' + esc(subSummary(shape)) + '</p>' : '') +
      '<button type="button" class="tm-close" aria-label="' + esc(T('Close', 'Fermer')) + '">×</button></div>';
    if (!list.length) {
      html += '<p class="tm-muted">' + esc(T('No co-op law is covered here yet.', 'Aucune loi coopérative n’est encore couverte ici.')) + '</p>' +
        '<a class="btn h-9 px-4" data-variant="outline" href="mailto:charles@tison.pro?subject=Mutua%20%E2%80%93%20territoire">' + esc(T('Suggest this place', 'Proposer ce territoire')) + '</a>';
    } else {
      html += '<ul class="tm-list">' + list.map(function (e) {
        var s = inTest(e) ? 'test' : 'ready';
        var src = e.source_url || (e.law && e.law.source_url) || '';
        return '<li><div class="tm-row"><a class="tm-name" href="jurisdiction.html?id=' + encodeURIComponent(e.id) + '">' + esc(name(e)) + '</a>' +
          '<span class="tm-pill" data-s="' + s + '">' + esc(STATUS[s]()) + '</span></div>' +
          (law(e) ? '<p class="tm-muted">' + esc(law(e)) + '</p>' : '') +
          '<div class="tm-actions"><a class="btn h-9 px-4" href="https://azdak919.github.io/mutua-studio/web/generate.html?jur=' + encodeURIComponent(e.id) + (e === sce && !shape.s && SCE_SEATS.indexOf(shape.c) >= 0 ? '&seat=' + shape.c : '') + '">' + esc(T('Start my bylaws', 'Commencer mes statuts')) + '</a>' +
          '<a class="btn h-9 px-3" data-variant="ghost" href="jurisdiction.html?id=' + encodeURIComponent(e.id) + '">' + esc(T('Details', 'Fiche')) + '</a>' +
          (src ? '<a class="btn h-9 px-3" data-variant="ghost" rel="noopener" target="_blank" href="' + esc(src) + '">' + esc(T('Source', 'Source')) + ' ↗</a>' : '') +
          '</div></li>';
      }).join('') + '</ul>';
    }
    if (sce && list.indexOf(sce) >= 0 && !shape.s) {
      html += '<p class="tm-muted tm-note">' + esc(SCE_SEATS.indexOf(shape.c) >= 0
        ? T('This country can use the European Cooperative Society (SCE). With its registered office here, the Studio applies the Regulation plus this country’s SCE implementing law (art. 8).',
          'Ce pays peut utiliser la société coopérative européenne (SCE). Avec un siège ici, le Studio applique le règlement et la loi de mise en œuvre de ce pays (art. 8).')
        : T('This country can use the European Cooperative Society (SCE). The law of the member state of the registered office applies in addition (art. 8); the Studio does not cover this country as a seat yet.',
          'Ce pays peut utiliser la société coopérative européenne (SCE). La loi de l’État du siège s’applique en complément (art. 8) ; le Studio ne couvre pas encore ce pays comme siège.')) + '</p>';
    }
    panel.innerHTML = html;
    panel.hidden = false;
    map.classList.add('has-panel');
    panel.querySelector('.tm-close').addEventListener('click', closePanel);
    panel.focus();
  }
  function closePanel() {
    panel.hidden = true;
    map.classList.remove('has-panel');
    shapes.forEach(function (s) { s.el.classList.remove('is-selected'); });
  }

  function showTip(shape, x, y) {
    var st = shapeStatus(shape);
    tip.innerHTML = '<strong>' + esc(labelOf(shape)) + '</strong><span class="tm-dot" data-s="' + st + '"></span>' + esc(STATUS[st]()) + (subSummary(shape) ? '<small class="tm-tip-sub">' + esc(countryName(shape.c)) + ' · ' + esc(subSummary(shape)) + '</small>' : '');
    tip.hidden = false;
    var r = map.getBoundingClientRect();
    tip.style.left = Math.min(x - r.left + 14, r.width - tip.offsetWidth - 8) + 'px';
    tip.style.top = Math.max(8, y - r.top - 40) + 'px';
  }

  function renderLegend() {
    var leg = map.querySelector('.tm-legend');
    leg.innerHTML = ['ready', 'partial', 'test', 'none'].map(function (s) {
      var c = shapes.filter(function (x) { return x.el.getAttribute('data-s') === s; }).length;
      return '<span><i class="tm-dot" data-s="' + s + '"></i>' + esc(STATUS[s]()) + ' <b class="tm-n">' + c + '</b></span>';
    }).join('');
    var n = entriesAll.length;
    var rdy = entriesAll.filter(function (e) { return !inTest(e); }).length;
    map.querySelector('.tm-stats').textContent = n + ' ' + T('places', 'territoires') + ' · ' + rdy + ' ' + T('ready', 'prêts') +
      ' · ' + T('numbers = areas on the map', 'chiffres = zones sur la carte');
  }

  function buildSearch() {
    var input = document.getElementById('tm-search');
    var dl = document.getElementById('tm-options');
    function fill() {
      dl.innerHTML = entriesAll.map(function (e) { return '<option value="' + esc(name(e)) + '"></option>'; }).join('');
    }
    fill();
    document.addEventListener('mutua:locale', function () { fill(); renderLegend(); });
    function norm(v) { return String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
    function go() {
      var q = norm(input.value);
      if (!q) return;
      var e = entriesAll.find(function (x) { return norm(name(x)) === q; }) ||
        entriesAll.find(function (x) { return norm(name(x)).indexOf(q) === 0; }) ||
        entriesAll.find(function (x) { return norm(name(x) + ' ' + x.id + ' ' + countryName(x.country)).indexOf(q) >= 0; });
      var sh = e && (shapes.find(function (s) { return s.s === String(e.id).toLowerCase(); }) || null);
      var targets = sh ? [sh] : shapes.filter(function (s) { return e ? s.c === e.country : norm(countryName(s.c, s.n)).indexOf(q) === 0; });
      if (!targets.length) return;
      flyTo(targets.map(function (s) { return s.el; }));
      // Recherche du nom d'un pays découpé en régions (États-Unis, Inde…) : ouvrir la fiche pays.
      var cc = e && e.country;
      var byCountryName = cc && [countryName(cc), cc].some(function (n) { return norm(n) === q; });
      var countryHasSubs = cc && shapes.some(function (s) { return s.c === cc && s.s; });
      if (byCountryName && countryHasSubs && targets.length) {
        var first = shapes.find(function (s) { return s.c === cc; }) || targets[0];
        openPanel({ c: cc, n: countryName(cc, first.n) }, first.el);
        targets.forEach(function (s) { s.el.classList.add('is-selected'); });
      }
      else if (sh) openPanel(sh, sh.el);
      else if (e && e.country) {
        var all = targets[0];
        openPanel({ c: all.c, n: countryName(all.c, all.n) }, all.el);
        targets.forEach(function (s) { s.el.classList.add('is-selected'); });
      } else openPanel(targets[0], targets[0].el);
    }
    input.addEventListener('change', go);
    input.form.addEventListener('submit', function (ev) { ev.preventDefault(); go(); });
  }

  function interactions() {
    var pts = new Map(), moved = 0, last = null, pinch = null;
    svg.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var p = toMap(ev.clientX, ev.clientY);
      zoomAt(Math.exp(-ev.deltaY * 0.0015), p[0], p[1]);
    }, { passive: false });
    svg.addEventListener('pointerdown', function (ev) {
      pts.set(ev.pointerId, [ev.clientX, ev.clientY]);
      svg.setPointerCapture(ev.pointerId);
      moved = 0; last = [ev.clientX, ev.clientY];
      if (pts.size === 2) {
        var a = Array.from(pts.values());
        pinch = { d: Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), w: view[2] };
      }
    });
    svg.addEventListener('pointermove', function (ev) {
      var target = ev.target.closest && ev.target.closest('path[data-i]');
      if (!pts.size) {
        if (target && ev.pointerType === 'mouse') showTip(shapes[+target.dataset.i], ev.clientX, ev.clientY);
        else tip.hidden = true;
        return;
      }
      if (!pts.has(ev.pointerId)) return;
      pts.set(ev.pointerId, [ev.clientX, ev.clientY]);
      if (pts.size === 2 && pinch) {
        var a = Array.from(pts.values());
        var d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
        var c = toMap((a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2);
        zoomAt(view[2] / (pinch.w * pinch.d / d), c[0], c[1]);
        moved = 99; return;
      }
      var r = svg.getBoundingClientRect();
      var s = Math.min(r.width / view[2], r.height / view[3]);
      var dx = ev.clientX - last[0], dy = ev.clientY - last[1];
      moved += Math.abs(dx) + Math.abs(dy);
      last = [ev.clientX, ev.clientY];
      if (moved > 4) { svg.classList.add('is-dragging'); tip.hidden = true; setView([view[0] - dx / s, view[1] - dy / s, view[2], view[3]]); }
    });
    function up(ev) {
      var wasTap = moved <= 4 && pts.size === 1;
      pts.delete(ev.pointerId);
      if (pts.size < 2) pinch = null;
      svg.classList.remove('is-dragging');
      if (wasTap && ev.type === 'pointerup') {
        var el = document.elementFromPoint(ev.clientX, ev.clientY);
        var p = el && el.closest && el.closest('path[data-i]');
        if (p) openPanel(shapes[+p.dataset.i], p); else closePanel();
      }
    }
    svg.addEventListener('pointerup', up);
    svg.addEventListener('pointercancel', up);
    svg.addEventListener('pointerleave', function () { if (!pts.size) tip.hidden = true; });
    map.querySelector('[data-zoom="in"]').addEventListener('click', function () { zoomAt(1.6, view[0] + view[2] / 2, view[1] + view[3] / 2); });
    map.querySelector('[data-zoom="out"]').addEventListener('click', function () { zoomAt(1 / 1.6, view[0] + view[2] / 2, view[1] + view[3] / 2); });
    map.querySelector('[data-zoom="reset"]').addEventListener('click', function () { setView(base.slice(), true); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !panel.hidden) closePanel(); });
  }

  async function boot() {
    map = document.getElementById('territoires-map');
    if (!map) return;
    svg = map.querySelector('svg');
    tip = map.querySelector('.tm-tip');
    panel = map.querySelector('.tm-panel');
    try {
      var res = await Promise.all([MutuaDesign.fetchJson('assets/data/world-map.json'), MutuaDesign.fetchJson('assets/data/registry.json')]);
      var geo = res[0];
      entriesAll = (res[1].jurisdictions || []).filter(function (e) {
        return !(e.publication && (e.publication.visible_in_atlas === false || e.publication.visible_in_studio === false));
      });
      entriesAll.forEach(function (e) {
        (byCountry[e.country] = byCountry[e.country] || []).push(e);
        if (e.subdivision) bySub[String(e.id).toLowerCase()] = e;
      });
      sce = entriesAll.find(function (e) { return e.id === 'eu-sce'; }) || null;
      base = framedBase(geo.w, geo.h);
      view = base.slice();
      var defs = document.createElementNS(NS, 'defs');
      defs.innerHTML = '<pattern id="tm-hatch" patternUnits="userSpaceOnUse" width="3" height="3" patternTransform="rotate(45)"><rect class="tm-hatch-bg" width="3" height="3"></rect><rect class="tm-hatch-fg" width="1.5" height="3"></rect></pattern>';
      svg.appendChild(defs);
      g = document.createElementNS(NS, 'g');
      var frag = document.createDocumentFragment();
      geo.f.forEach(function (f, i) {
        var p = document.createElementNS(NS, 'path');
        p.setAttribute('d', f.d);
        p.dataset.i = i;
        f.el = p;
        p.setAttribute('data-s', shapeStatus(f));
        if (f.s) p.setAttribute('data-sub', f.s);
        p.setAttribute('data-cc', f.c);
        shapes.push(f);
        frag.appendChild(p);
      });
      g.appendChild(frag);
      svg.appendChild(g);
      apply();
      renderLegend();
      buildSearch();
      interactions();
      map.setAttribute('data-ready', 'true');
    } catch (err) {
      map.querySelector('.tm-stats').textContent = T('Map unavailable — use the list below.', 'Carte indisponible — utilisez la liste ci-dessous.');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
