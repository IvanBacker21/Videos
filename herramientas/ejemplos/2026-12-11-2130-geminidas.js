// Short 11-dic 21:30 (LARGO ~41 s) · CARTULINA CHIBI · Gemínidas: la lluvia de estrellas que viene de una ROCA.
// Máximo la noche del domingo 13 al lunes 14 de dic: hasta ~150 por hora con cielo oscuro. Casi todas las lluvias vienen de cometas;
// esta viene del asteroide 3200 Faetón, que pasa más cerca del Sol que Mercurio (se calienta a más de 700 °C) y deja polvo y piedritas.
// La Tierra cruza ese camino cada diciembre. Entran a ~35 km/s (CDMX→Puebla ≈ 130 km en ~4 s). Mejor después de medianoche, lejos de
// las luces, acostado, sin telescopio. Fuentes: NASA Science (Geminids; 3200 Phaethon), Star Walk (Gemínidas 2026), Excélsior.
// Pieza nueva: PM.asteroide (roca chibi irregular con cráteres; calienta(k): halo, grietas y mejillas; suelta(t, k, dir): piedritas).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-11-2130-geminidas.json OUT ../ejemplos/2026-12-11-2130-geminidas.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x27306e;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };

  // ---- escenarios ----
  const tinaco = (x, z, s = 1) => { const g = group([x, 0, z]); g.scale.setScalar(s);
    PM.pz(F.rect(.56, .62, .04), 0x2b2d3a, [0, .36, 0], g, { tinta: .014, papel: .05 });
    PM.pz(F.elipse(.3, .07), 0x3a3d4f, [0, .68, .01], g, { tinta: .012, papel: .03 });
    for (const y of [.2, .4, .56]) PM.det(F.rect(.56, .025, .01), 0x40435a, [0, y, .025], g);
    PM.pz(F.rect(.62, .1, .03), 0x8a8fa8, [0, .03, -.01], g, { tinta: .012, papel: .03 }); return g; };
  // azotea de noche: calle con casitas al fondo + barda y tinacos
  const azotea = (o = {}) => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const n = PM.nocheCalle({ estrellas: o.estrellas ?? 34 });
    PM.pz(F.rect(6, .28, .03), 0xb9a48f, [0, .14, -1.3], null, { tinta: .014, papel: .04 });   // barda de la azotea
    for (let i = -6; i <= 6; i++) PM.det(F.rect(.03, .28, .01), 0x9a8672, [i * .45, .14, -1.27]);
    if (o.tinacos !== false) { tinaco(1.12, -1.1, .9); tinaco(-1.2, -1.15, .75); }
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); return n; };
  const fondoEspacio = () => { ambiente({ top: 0x232a63, bottom: 0x232a63, fog: 0x232a63, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const e = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); return e; };
  // estrella fugaz chiquita que cruza de (x0,y0) a (x1,y1) entre t0 y t0+d
  const fugaz = (r = .09, L = .9, sem = 2) => { const m = PM.meteoro([0, 0, .1], r, { L, semilla: sem, cara: false }); m.visible = false;
    m.cruza = (t, t0, d, x0, y0, x1, y1) => { const k = (t - t0) / d; m.visible = k > 0 && k < 1; if (!m.visible) return;
      m.position.set(lerp(x0, x1, k), lerp(y0, y1, k), .1); m.rotation.z = Math.atan2(y1 - y0, x1 - x0); m.arde(Math.min(1, k * 4, (1 - k) * 4)); m.titila(t); }; return m; };
  const amigo = (pos, es = .62) => PM.chibi(pos, { ropa: 0xff8a3d, pelo: 'cola', colPelo: 0x5a2e1a, boca: 'feliz', mira: -1, escala: es });

  // ---------- 1 · gancho: en la azotea, lluvia de estrellas fugaces · 150 por hora ----------
  escena('gancho', {
    setup() { this.n = azotea();
      this.p = PM.chibi([-.5, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .62 });
      this.a = amigo([.55, .02, .4]);
      this.ms = [0, 1, 2, 3, 4].map(i => fugaz(.1, 1.0, i + 2));
      this.cal = PM.calendario([-.92, 2.05, .3], 'DOM', '13', { w: 1.1, h: 1.25, color: 0xff6b5b }); this.cal.scale.setScalar(.001);
      this.L = PM.letrero([.62, 2.18, .5], '¡150 POR HORA!', { w: 1.45, h: .5, hilos: false, color: 0xffd23d, borde: 0xff8a3d, tinta: '#7a3a00' }); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), td = c.w('domingo') - .15, tl = c.w('lluvias') - .15, tc = c.w('ciento') - .15;
      this.n.update(t);
      this.ms.forEach(m => m.visible = false);
      [[0, -1.9, 2.5, 1.4, 1.35], [.9, -1.2, 2.55, 1.9, 1.5], [1.8, -2.0, 2.0, .9, 1.1], [2.6, -.6, 2.6, 2.1, 1.7], [3.4, -1.8, 2.3, 1.5, 1.2], [4.3, -1.0, 2.55, 2.0, 1.45]].forEach(([t0, x0, y0, x1, y1], i) => {
        if (t > t0 && t < t0 + .75) this.ms[i % 5].cruza(t, t0, .75, x0, y0, x1, y1); });
      A.parpadea(this.p, t + 1.3, .3); A.parpadea(this.a, t + .4, .3); respira(this.p, t, .02); respira(this.a, t, .02, 1.5);
      const up = ease(cl((t - .2) / .4));
      brazo(this.p, 1, lerp(.3, 2.3, up), t); brazo(this.p, 0, .3, t); brazo(this.a, 0, lerp(.3, 2.2, ease(cl((t - .6) / .4))), t, 2); brazo(this.a, 1, .3, t);
      A.ladea(this.p, .2, 1); A.ladea(this.a, .2, -1);
      this.p.boca(t > tc ? 'abierta' : 'feliz'); this.a.boca(t > tl ? 'abierta' : 'feliz'); if (t < tc) habla(this.p, t);
      this.cal.scale.setScalar(.55 * pop(t, td, .35)); this.cal.rotation.z = Math.sin(t * 2) * .04;
      this.L.scale.setScalar(pop(t, tc, .35)); this.L.rotation.z = Math.sin(t * 2.6) * .04;
      if (t > .1) c.ev('whoosh', .1, .4); if (t > td) c.ev('pop', td, .4); if (t > tc) c.ev('ding', tc, .5);
      cam([0, 1.2, lerp(10.8, 10.3, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Gemínidas', 'este domingo', lt - .05, RY);
    }
  });

  // ---------- 2 · rara: casi todas vienen de cometas de hielo… esta viene de una roca: Faetón ----------
  escena('rara', {
    setup() { this.e = fondoEspacio();
      this.co = PM.cometa([-.1, 1.95, .2], .2, { L: 1.15 }); this.co.rotation.z = -.15;
      this.x = PM.marca([-.1, 1.95, .5], false, 1.3); this.x.scale.setScalar(.001);
      this.f = PM.asteroide([2.4, .95, .3], .5, { n: 0 });
      this.L = PM.letrero([0, .85, .2], 'FAETÓN', { w: 1.15, h: .42, hilos: false, color: 0xffffff, borde: 0x8a7a6e, tinta: '#4a3a2e' }, this.f); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tco = c.w('cometas') - .15, tes = c.w('Esta') - .15, tro = c.w('roca:') - .15, tas = c.w('asteroide') - .15;
      this.e.update(t); this.co.brilla(t); this.co.position.y = 1.95 + Math.sin(t * 1.5) * .04;
      const sale = ease(cl((t - tes - .3) / .6)); this.co.position.x = lerp(-.1, -2.6, sale);
      this.x.scale.setScalar(t < tes + .3 ? 1.3 * pop(t, tes, .3) : Math.max(.001, 1.3 * (1 - sale * 1.5))); this.x.position.x = this.co.position.x;
      const entra = ease(cl((t - tes) / .8)); this.f.position.x = lerp(2.4, .1, entra); this.f.position.y = .95 + Math.sin(t * 1.8) * .04;
      this.f.rotation.z = Math.sin(t * 1.2) * .08; this.f.roca.cara(t > tro ? 'feliz' : 'abierta'); A.parpadea(this.f.roca, t + .7, .5); A.ladea(this.f.roca, Math.sin(t * 2) * .15, 1);
      this.L.scale.setScalar(pop(t, tas, .35)); this.L.rotation.z = -this.f.rotation.z + Math.sin(t * 2.5) * .04;
      if (t > tco) c.ev('pop', tco, .4); if (t > tes) c.ev('whoosh', tes, .5); if (t > tro) c.ev('pop', tro, .4); if (t > tas) c.ev('ding', tas, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tro) etiqueta('¡UNA ROCA!', [0, -.3, 1.3], lt - tro, 54, '#ffd23d', true);
      else if (t > tco) etiqueta('COMETA DE HIELO', [0, -.3, 1.3], lt - tco, 46, '#8fd3ff', true);
      rotulo('Casi todas vienen', 'de cometas…', lt - .05, RY);
    }
  });

  // ---------- 3 · sol: Faetón pasa cerquita del Sol, se calienta a +700 °C y va soltando piedritas ----------
  escena('sol', {
    setup() { this.e = fondoEspacio();
      this.s = PM.astro([-.78, 2.0, -.2], .62, 0xffd23d, { rayos: true, sombra: 0xffb84d, expr: 'feliz' });
      this.f = PM.asteroide([1.0, .7, .3], .38, { n: 10 });
      this.th = PM.termometro([-1.08, -.25, .6], { h: 1.0, color: 0xff4d5e, copo: false }); this.th.nivel(.15); this.th.scale.setScalar(.85); },
    update(lt, c) {
      const t = tw(lt), tce = c.w('cerca') - .15, tca = c.w('calienta') - .15, tse = c.w('setecientos') - .15, tso = c.w('soltando') - .15;
      this.e.update(t); this.s.rayos.rotation.z = t * .5; A.parpadea(this.s, t + 1.1, .5); this.s.cara(t > tca ? 'abierta' : 'feliz');
      // se acerca al Sol…
      const va = ease(cl(t / Math.max(.5, tca))), se = ease(cl((t - tso + .3) / 1.4));
      this.f.position.set(lerp(lerp(1.0, -.05, va), .75, se), lerp(lerp(.7, 1.3, va), .55, se), .3);
      const calor = cl((t - tca + .4) / 1.2) * (1 - .35 * se); this.f.calienta(calor); this.f.halo.rotation.z = t * .8;
      this.f.roca.cara(calor > .4 ? 'duda' : 'feliz'); A.parpadea(this.f.roca, t + .3, .5);
      this.f.rotation.z = Math.sin(t * 1.4) * .1 + (calor > .4 ? Math.sin(t * 40) * .03 : 0);
      this.f.suelta(t, cl((t - tso + .2) / .6), Math.PI * .85);
      this.th.nivel(lerp(.15, .95, ease(cl((t - tca) / 1.2)))); this.th.rotation.z = calor > .6 ? Math.sin(t * 30) * .03 : 0;
      if (t > tce) c.ev('whoosh', tce, .4); if (t > tca) c.ev('pop', tca, .4); if (t > tse) c.ev('ding', tse, .5); if (t > tso) c.ev('whoosh', tso, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tso) etiqueta('¡VA SOLTANDO PIEDRITAS!', [-.2, -.35, 1.3], lt - tso, 40, '#ffd23d', true);
      else if (t > tse) etiqueta('¡MÁS DE 700 °C!', [-.25, -.35, 1.3], lt - tse, 52, '#ff6b5b', true);
      rotulo('Pasa muy cerca', 'del Sol', lt - .05, RY);
    }
  });

  // ---------- 4 · camino: cada diciembre la Tierra cruza el camino de piedritas ----------
  escena('camino', {
    setup() { this.e = fondoEspacio(); const C = [0, 1.05, 0];
      this.s = PM.astro([C[0], C[1], .1], .3, 0xffd23d, { rayos: true, sombra: 0xffb84d, cara: false });
      this.orb = PM.det(F.arco(1.12, .022, 0, Math.PI * 2), 0x8fa0e0, [C[0], C[1], .05]);
      // franja de polvo de Faetón: elipse alargada inclinada que cruza la órbita por la derecha
      this.pol = group([C[0] + .55, C[1] - .25, .08]); this.pol.rotation.z = .55;
      let sm = 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.pts = []; for (let i = 0; i < 46; i++) { const u = (rnd() - .5) * 3.4, v = (rnd() - .5) * .28 * (1 - Math.abs(u) / 2.2);
        const d = PM.det(F.circ(.022 + rnd() * .025), rnd() < .5 ? 0xd9c3a8 : 0xb8a48e, [u, v, 0], this.pol); d.f = rnd() * 6; this.pts.push(d); }
      this.T = PM.tierra([C[0] + 1.12, C[1], .2], .2); this.C = C;
      this.cal = PM.calendario([-1.0, 2.15, .4], 'DIC', '★', { w: 1.1, h: 1.25, color: 0x3d9bff }); this.cal.scale.setScalar(.001);
      this.ch = [0, 1, 2, 3].map(i => fugaz(.05, .45, i + 3)); },
    update(lt, c) {
      const t = tw(lt), td = c.w('diciembre,') - .15, tcr = c.w('cruza') - .15, tv = c.w('vuelven') - .15;
      this.e.update(t); this.s.rayos.rotation.z = t * .5;
      this.pts.forEach((d, i) => d.scale.setScalar(.8 + .25 * Math.sin(t * 3 + d.f)));
      // la Tierra da la vuelta y pasa por la franja justo en "cruza"
      const ang0 = .9, angX = -.42; const k = ease(cl(t / Math.max(.6, tcr + .5)));
      const ang = t < tcr + .5 ? lerp(ang0 + 1.2, angX, k) : angX - (t - tcr - .5) * .9;
      this.T.position.set(this.C[0] + Math.cos(ang) * 1.12, this.C[1] + Math.sin(ang) * 1.12, .2); this.T.rotation.z = t * .6;
      const cruz = t > tcr && t < tcr + 1.4; this.T.scale.setScalar(cruz ? 1 + .08 * Math.sin(t * 18) : 1);
      this.ch.forEach((m, i) => { const t0 = tcr + .1 + i * .3; m.cruza(t, t0, .4, this.T.position.x + .45, this.T.position.y + .55, this.T.position.x + .02, this.T.position.y + .05); });
      this.cal.scale.setScalar(.5 * pop(t, td, .35)); this.cal.rotation.z = Math.sin(t * 2) * .04;
      if (t > td) c.ev('pop', td, .4); if (t > tcr) c.ev('whoosh', tcr, .5); if (t > tv) c.ev('ding', tv, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tv) etiqueta('¡VUELVEN CADA AÑO!', [0, -.3, 1.3], lt - tv, 48, '#ffd23d', true);
      else if (t > tcr) etiqueta('CRUZA EL POLVO', [0, -.3, 1.3], lt - tcr, 50, '#d9c3a8', true);
      rotulo('La Tierra cruza', 'su camino', lt - .05, RY);
    }
  });

  // ---------- 5 · rapidez: la piedrita entra al aire y arde… iría de CDMX a Puebla en 4 segundos ----------
  escena('rapidez', {
    setup() { this.n = azotea({ tinacos: false });
      this.m = PM.meteoro([0, 0, .3], .28, { L: 1.6, semilla: 4, arde: 0 });
      // mapa de papel que sube desde abajo
      this.mapa = group([0, -4, .9]);
      PM.pz(F.rect(2.7, 1.9, .03), 0xe8f2c8, [0, 0, 0], this.mapa, { tinta: .016, papel: .06 });
      for (const [x, y, rx, ry, col] of [[-.6, .4, .5, .3, 0xcfe3a6], [.7, -.45, .55, .28, 0xcfe3a6], [.2, .55, .35, .18, 0xbfd998]]) PM.det(F.elipse(rx, ry), col, [x, y, .02], this.mapa);
      PM.det(P.tubo([[-.85, -.25], [-.3, -.05], [.25, .05], [.85, .25]], .045, .045), 0xc9a26a, [0, 0, .025], this.mapa);   // carretera
      for (let i = 0; i < 6; i++) PM.det(F.rect(.08, .018, .01), 0xffffff, [-.7 + i * .28, -.2 + i * .085, .03], this.mapa, .3);
      this.pins = [[-.85, -.25, 'CDMX', 0xff5b5b], [.85, .25, 'PUEBLA', 0x3d9bff]].map(([x, y, tx, col]) => { const g = group([x, y, .05], this.mapa);
        PM.pz(F.circ(.09), col, [0, .12, 0], g, { tinta: .012, papel: .03 }); PM.pz(F.poly([[-.06, .08], [.06, .08], [0, -.02]]), col, [0, 0, -.005], g, { tinta: .012, papel: .03 });
        const L = PM.letrero([0, .42, .02], tx, { w: .85, h: .3, hilos: false, color: 0xffffff, borde: col, tinta: '#2b2f4a' }, g); g.L = L; g.scale.setScalar(.001); return g; });
      this.mm = PM.meteoro([0, 0, .1], .1, { L: .7, semilla: 6, cara: false }); this.mapa.add(this.mm); this.mm.visible = false; },
    update(lt, c) {
      const t = tw(lt), tr = c.w('rápido') - .15, tci = c.w('Ciudad') - .15, tpu = c.w('Puebla') - .15, tcu = c.w('cuatro') - .15;
      this.n.update(t);
      // A: la piedrita entra al aire y se prende
      const k = cl(t / 2.4); this.m.position.set(lerp(-1.6, 1.0, k), lerp(2.5, .9, k), .3); this.m.rotation.z = -.55; this.m.roca.rotation.z = .55;
      this.m.arde(ease(cl((t - .3) / 1.0))); this.m.titila(t); this.m.roca.cara(t > tr ? 'abierta' : 'feliz'); A.parpadea(this.m.roca, t + .2, .5);
      // B: sube el mapa
      const sube = ease(cl((t - 2.25) / .5)); this.mapa.position.y = lerp(-4, 1.2, sube); this.mapa.rotation.z = lerp(-.12, .02, sube) + Math.sin(t * 1.3) * .01;
      this.m.visible = sube < .6;
      this.pins.forEach((g, i) => { g.scale.setScalar(pop(t, [tci, tpu][i], .35)); });
      const kv = cl((t - tpu - .1) / .55); this.mm.visible = kv > 0 && kv < 1;
      if (this.mm.visible) { this.mm.position.set(lerp(-.85, .85, kv), lerp(-.18, .32, kv), .1); this.mm.rotation.z = Math.atan2(.5, 1.7); this.mm.arde(1); this.mm.titila(t); }
      if (t > .1) c.ev('whoosh', .1, .5); if (t > 2.25) c.ev('whoosh', 2.25, .4); if (t > tci) c.ev('pop', tci, .4); if (t > tpu) c.ev('pop', tpu, .4); if (t > tcu) c.ev('ding', tcu, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tcu) etiqueta('¡EN 4 SEGUNDOS!', [0, -.3, 1.3], lt - tcu, 52, '#ffd23d', true);
      else if (t > .6 && t < 2.3) etiqueta('¡ENTRA Y ARDE!', [0, -.3, 1.3], lt - .6, 50, '#ff8a3d', true);
      rotulo('Rapidísimas', 'al entrar al aire', lt - .05, RY);
    }
  });

  // ---------- 6 · cuándo: la noche del domingo al lunes, después de medianoche ----------
  escena('cuando', {
    setup() { this.n = azotea();
      this.lu = PM.luna([1.05, 2.25, -1.0], .22, { halo: true });
      this.rel = P.relojPapel([-.55, 1.35, .3], { r: .62, color: 0x3d9bff });
      this.L = PM.letrero([.05, 2.3, .5], 'DOMINGO → LUNES', { w: 1.75, h: .46, hilos: false, color: 0xffffff, borde: 0x7b5cff, tinta: '#3a2a8a' }); this.L.scale.setScalar(.001);
      this.p = PM.chibi([.82, .02, .5], { logo: true, boca: 'feliz', mira: -1, escala: .55 }); this.m = fugaz(.08, .8, 5); },
    update(lt, c) {
      const t = tw(lt), td = c.w('domingo') - .15, tm = c.w('medianoche.') - .15;
      this.n.update(t);
      this.rel.hora(lerp(22.5, 24.0, ease(cl((t - .1) / Math.max(.6, tm + .2)))) + (t > tm + .2 ? cl((t - tm - .2) / .8) * 1.0 : 0));
      this.rel.rotation.z = Math.sin(t * 2) * .03;
      this.L.scale.setScalar(pop(t, td, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03;
      A.parpadea(this.p, t + .8, .4); respira(this.p, t, .02); brazo(this.p, 0, lerp(.3, 1.6, ease(cl((t - .2) / .4))), t); brazo(this.p, 1, .3, t);
      this.p.boca(t > tm ? 'abierta' : 'feliz'); if (t < tm) habla(this.p, t); A.ladea(this.p, .2, -1);
      this.m.cruza(t, tm + .25, .7, -1.6, 2.4, .6, 1.6);
      if (t > td) c.ev('pop', td, .4); if (t > tm) c.ev('ding', tm, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tm) etiqueta('DESPUÉS DE LAS 12', [0, -.3, 1.3], lt - tm, 48, '#ffd23d', true);
      rotulo('Domingo en la noche', 'después de las 12', lt - .05, RY);
    }
  });

  // ---------- 7 · truco: apaga la luz, acuéstate, deja que tus ojos se acostumbren · sin telescopio ----------
  escena('truco', {
    setup() { this.n = azotea({ estrellas: 40 });
      this.fo = PM.foco([-1.0, 2.15, .4], .2); this.fo.prende(1);
      this.pet = PM.tapete([.05, .02, .3], { w: 2.0, color: 0xd9b47a }); this.pet.topY = .14;
      this.p = PM.chibi([0, 0, 0], { logo: true, boca: 'feliz', mira: 0, escala: .5 });
      this.piv = PM.acuesta(this.p, this.pet, .6);   // cabeza hacia la izquierda
      this.cob = PM.pz(P.blob([[-.55, .14], [.4, .14], [.45, -.12], [-.6, -.12]]), 0x7b5cff, [.85, .28, .55], this.pet, { tinta: .014, papel: .04 }); this.cob.scale.setScalar(.001);
      this.tel = group([-1.08, .02, .5]);
      for (const [a, x] of [[.35, -.12], [-.35, .12], [0, 0]]) PM.pz(F.rect(.04, .6, .02), 0x6a5040, [x, .3, -.01], this.tel, { tinta: .01, papel: .03, rot: a });
      PM.pz(F.rect(.7, .16, .04), 0x3d6bff, [.05, .72, .02], this.tel, { tinta: .014, papel: .04, rot: .5 });
      this.tx = PM.marca([-1.05, .55, .9], false, 1.0); this.tx.scale.setScalar(.001); this.tel.visible = false;
      this.ms = [0, 1].map(i => fugaz(.08, .8, i + 4)); },
    update(lt, c) {
      const t = tw(lt), tlu = c.w('luces,') - .15, tac = c.w('acuéstate') - .15, too = c.w('ojos') - .15, tco = c.w('acostumbren.') - .15, tsi = c.w('Sin') - .15;
      this.n.update(t);
      this.fo.prende(t > tlu ? 0 : 1, t); this.fo.rotation.z = t > tlu ? Math.sin((t - tlu) * 9) * .25 * Math.max(0, 1 - (t - tlu)) : 0;
      // las estrellas se ven más conforme los ojos se acostumbran
      const vis = t < tlu ? .55 : lerp(.55, 1.35, ease(cl((t - too) / 1.2)));
      this.n.estrellas.forEach(e => e.scale.multiplyScalar(vis));
      this.piv.sienta(1 - ease(cl((t - tac) / .5))); this.cob.scale.setScalar(pop(t, tac + .35, .35));
      A.parpadea(this.p, t + .5, .4);
      const ojo = t < too ? 1 : t < too + .2 ? .45 : lerp(.45, 1, ease(cl((t - too - .2) / (tco - too + .3)))); PM.ojos(this.p, ojo);
      this.p.boca(t > tco ? 'abierta' : 'feliz'); brazo(this.p, 0, .3, t); brazo(this.p, 1, t > tco ? 1.4 : .3, t);
      this.tel.visible = t > tsi - .25; this.tel.scale.setScalar(pop(t, tsi - .25, .3)); this.tx.scale.setScalar(pop(t, tsi + .1, .3));
      this.ms[0].cruza(t, tco - .1, .7, -1.5, 2.45, .5, 1.75); this.ms[1].cruza(t, tco + .55, .7, -.6, 2.5, 1.5, 1.95);
      if (t > tlu) c.ev('pop', tlu, .4); if (t > tac) c.ev('whoosh', tac, .4); if (t > tco) c.ev('ding', tco, .5); if (t > tsi) c.ev('pop', tsi, .4);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tsi) etiqueta('¡SIN TELESCOPIO!', [0, -.3, 1.3], lt - tsi, 50, '#ffd23d', true);
      else if (t > too) etiqueta('OJOS ACOSTUMBRADOS', [0, -.3, 1.3], lt - too, 44, '#8fd3ff', true);
      else if (t > tlu) etiqueta('LEJOS DE LAS LUCES', [0, -.3, 1.3], lt - tlu, 44, '#ffd23d', true);
      rotulo('Truco para', 'verlas mejor', lt - .05, RY);
    }
  });

  // ---------- 8 · remate A o B: ¿te desvelas o pones alarma de madrugada? ----------
  escena('remate', {
    setup() { this.n = azotea(); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .72 });
      this.ls = [[0, 'ME DESVELO', 0x7b5cff, '#3a2a8a'], [1, 'PONGO ALARMA', 0xff8a3d, '#a04a00']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; });
      this.m = fugaz(.08, .8, 3); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('desvelas') - .2, tb = c.w('alarma') - .2;
      this.n.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      this.m.cruza(t, 2.7, .7, -1.6, 2.5, .2, 1.9);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Te desvelas', 'o pones alarma?', lt - .05, RY);
    }
  });
  P.cierre();
}
