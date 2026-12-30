// Short 30-dic 18:00 (~28 s) · CARTULINA CHIBI · Cuadrántidas: la primera lluvia de estrellas del año tiene nombre de constelación FANTASMA.
// Se llaman así por el Cuadrante Mural (Quadrans Muralis, Lalande 1795), que la UAI dejó fuera de su lista oficial de 1922; vienen del
// asteroide 2003 EH1 (quizás un cometa extinto). Máximo la noche del 3 al 4 de enero de 2027; mejor después de medianoche y lejos de las luces.
// Fuentes: El Independiente (28-dic-2026), Star Walk (Cuadrántidas 2027). Base: 2026-12-11-2130-geminidas.js.
// Pieza nueva: PM.cartaCeleste (carta celeste antigua con constelación; borra(k): goma que la borra; sinPapel: constelación en el cielo).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-30-1800-cuadrantidas.json OUT ../ejemplos/2026-12-30-1800-cuadrantidas.js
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

  // ---------- 1 · gancho: acostado en la azotea, caen estrellas fugaces y aparece una constelación fantasma ----------
  escena('gancho', {
    setup() { this.n = azotea({ estrellas: 30 });
      this.pet = PM.tapete([-.15, .02, .35], { w: 2.4, color: 0xd9b47a }); this.pet.topY = .14;
      this.p = PM.chibi([0, 0, 0], { logo: true, boca: 'feliz', mira: 0, escala: .64 });
      this.piv = PM.acuesta(this.p, this.pet, .72); this.piv.sienta(0);
      this.ms = [0, 1, 2].map(i => fugaz(.09, .9, i + 2));
      this.cc = PM.cartaCeleste([.35, 1.72, -.2], { sinPapel: true, w: 1.25, h: 1.0 }); PM.fantasma(this.cc.cons, .85, 0xdff1ff); this.cc.cons.opacidad(0);
      this.L = PM.letrero([-.62, 2.22, .5], 'YA NO EXISTE', { w: 1.35, h: .46, hilos: false, color: 0xffffff, borde: 0x8fa0e0, tinta: '#3a2a8a' }); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('constelación') - .15, tf = c.w('fantasma.') - .15;
      this.n.update(t); this.ms.forEach(m => m.visible = false);
      [[0, -1.7, 2.5, .1, 1.95], [1.2, -.2, 2.55, 1.6, 2.0], [2.3, -1.5, 2.2, -.2, 1.6]].forEach(([t0, x0, y0, x1, y1], i) => this.ms[i].cruza(t, t0, .7, x0, y0, x1, y1));
      A.parpadea(this.p, t + 1.2, .4);
      const ap = ease(cl((t - tc) / .6)); this.cc.cons.opacidad(ap * (.75 + .25 * Math.sin(t * 7))); this.cc.titila(t); this.cc.position.y = 1.72 + Math.sin(t * 1.6) * .03;
      this.p.boca(t > tf ? 'abierta' : t > tc ? 'abierta' : 'feliz'); brazo(this.p, 1, t > tc ? 1.5 : .3, t); brazo(this.p, 0, .3, t);
      this.L.scale.setScalar(pop(t, tf, .35)); this.L.rotation.z = Math.sin(t * 2.6) * .04;
      if (t > 0.05) c.ev('whoosh', .05, .4); if (t > tc) c.ev('pop', tc, .4); if (t > tf) c.ev('ding', tf, .5);
      cam([0, 1.2, lerp(10.8, 10.3, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Cuadrántidas', 'nombre fantasma', lt - .05, RY);
    }
  });

  // ---------- 2 · nombre: carta celeste antigua con el CUADRANTE MURAL… una goma la borra ----------
  escena('nombre', {
    setup() { this.e = fondoEspacio();
      this.cc = PM.cartaCeleste([-.3, 1.45, .2], { w: 1.95, h: 1.5, nombre: 'CUADRANTE MURAL' });
      this.p = PM.chibi([.98, .02, .5], { logo: true, boca: 'feliz', mira: -1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('Cuadrántidas,') - .15, tm = c.w('Cuadrante') - .15, tb = c.w('borraron') - .15, ts = c.w('siglo.') - .15;
      this.e.update(t);
      this.cc.scale.setScalar(pop(t, 0, .4)); this.cc.rotation.z = Math.sin(t * 1.3) * .02; this.cc.titila(t);
      this.cc.borra(cl((t - tb) / 1.3));
      A.parpadea(this.p, t + .6, .4); respira(this.p, t, .02);
      brazo(this.p, 0, t > tm && t < tb ? 1.4 : .3, t); brazo(this.p, 1, .3, t);
      this.p.boca(t > tb ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tb ? .6 : 0); if (t < tb) habla(this.p, t);
      if (t > .05) c.ev('pop', .05, .4); if (t > tm) c.ev('pop', tm, .4); if (t > tb) c.ev('whoosh', tb, .6); if (t > ts) c.ev('ding', ts, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tb) etiqueta('¡BORRADA HACE UN SIGLO!', [0, -.3, 1.3], lt - tb, 42, '#ffd23d', true);
      else if (t > tq) etiqueta('CUADRÁNTIDAS', [0, -.3, 1.3], lt - tq, 52, '#8fd3ff', true);
      rotulo('¿Por qué', 'ese nombre?', lt - .05, RY);
    }
  });

  // ---------- 3 · roca: polvito de una roca que quizás fue un cometa; la Tierra lo cruza ----------
  escena('roca', {
    setup() { this.e = fondoEspacio();
      this.f = PM.asteroide([-2.2, 1.85, .3], .36, { n: 12, semilla: 5 });
      this.T = PM.tierra([-.55, .35, .2], .3);
      this.ch = [0, 1, 2].map(i => fugaz(.05, .45, i + 3)); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('polvito') - .15, tr = c.w('roca') - .15, tco = c.w('cometa.') - .15;
      this.e.update(t);
      const k = ease(cl(t / 1.6)); this.f.position.set(lerp(-2.2, .55, k), lerp(1.95, 1.75, k) + Math.sin(t * 1.8) * .03, .3);
      this.f.rotation.z = Math.sin(t * 1.3) * .08; this.f.suelta(t, cl((t - .1) / 1.0), Math.PI);
      this.f.roca.cara(t > tco ? 'duda' : 'feliz'); A.parpadea(this.f.roca, t + .4, .5);
      this.T.position.set(-.75 + .2 * ease(cl((t - 1.0) / 1.6)), .3 + 1.05 * ease(cl((t - .9) / 1.6)), .2); this.T.rotation.z = t * .6;
      this.ch.forEach((m, i) => m.cruza(t, 1.9 + i * .3, .4, this.T.position.x + .4, this.T.position.y + .55, this.T.position.x + .02, this.T.position.y + .05));
      if (t > .1) c.ev('whoosh', .1, .5); if (t > tr) c.ev('pop', tr, .4); if (t > 1.9) c.ev('pop', 1.9, .4); if (t > tco) c.ev('ding', tco, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tco) etiqueta('¿UN COMETA APAGADO?', [0, -.3, 1.3], lt - tco, 44, '#8fd3ff', true);
      else if (t > tp) etiqueta('POLVITO DE UNA ROCA', [0, -.3, 1.3], lt - tp, 44, '#d9c3a8', true);
      rotulo('¿De dónde', 'vienen?', lt - .05, RY);
    }
  });

  // ---------- 4 · cuándo: noche del 3 de enero, pasada la medianoche y lejos de las luces ----------
  escena('cuando', {
    setup() { this.n = azotea({ estrellas: 40 });
      this.cal = PM.calendario([-.88, 2.0, .3], 'ENE', '3', { w: 1.1, h: 1.25, color: 0x3d9bff }); this.cal.scale.setScalar(.001);
      this.rel = P.relojPapel([.8, 2.0, .3], { r: .5, color: 0x7b5cff }); this.rel.scale.setScalar(.001);
      this.fo = PM.foco([-1.05, 1.12, .4], .17); this.fo.prende(1);
      PM.pz(F.rect(.06, 1.0, .02), 0x4a4060, [-1.05, .5, .36], null, { tinta: .012, papel: .03 }); PM.pz(F.rect(.26, .06, .02), 0x4a4060, [-1.05, .03, .36], null, { tinta: .012, papel: .03 });
      this.p = PM.chibi([.15, .02, .5], { logo: true, boca: 'feliz', mira: -1, escala: .6 }); this.m = fugaz(.08, .8, 5); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tres') - .15, tm = c.w('medianoche') - .15, tl = c.w('luces.') - .15, tle = c.w('lejos') - .15;
      this.n.update(t);
      this.cal.scale.setScalar(.6 * pop(t, tt, .35)); this.cal.rotation.z = Math.sin(t * 2) * .04;
      this.rel.scale.setScalar(pop(t, tm, .35)); this.rel.hora(lerp(23.5, 24.6, ease(cl((t - tm) / 1.2)))); this.rel.rotation.z = Math.sin(t * 2.2) * .03;
      this.fo.prende(t > tle ? 0 : 1, t); this.fo.rotation.z = t > tle ? Math.sin((t - tle) * 9) * .25 * Math.max(0, 1 - (t - tle)) : 0;
      const vis = t < tle ? .6 : lerp(.6, 1.35, ease(cl((t - tle) / .9))); this.n.estrellas.forEach(e => e.scale.multiplyScalar(vis));
      A.parpadea(this.p, t + .8, .4); respira(this.p, t, .02);
      brazo(this.p, 0, lerp(.3, 1.7, ease(cl((t - .2) / .4))) * (t > tle ? 0 : 1) + .3 * (t > tle ? 1 : 0), t); brazo(this.p, 1, t > tle ? 2.2 : .3, t);
      A.ladea(this.p, t > tle ? .25 : 0, 1); this.p.boca(t > tl ? 'abierta' : 'feliz'); if (t < tl) habla(this.p, t);
      this.m.cruza(t, tl + .25, .7, -1.6, 2.5, .3, 1.75);
      if (t > tt) c.ev('pop', tt, .4); if (t > tm) c.ev('pop', tm, .4); if (t > tle) c.ev('whoosh', tle, .4); if (t > tl + .25) c.ev('ding', tl + .25, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tle) etiqueta('LEJOS DE LAS LUCES', [0, -.3, 1.3], lt - tle, 44, '#ffd23d', true);
      else if (t > tm) etiqueta('DESPUÉS DE LAS 12', [0, -.3, 1.3], lt - tm, 46, '#ffd23d', true);
      rotulo('¿Cuándo verlas?', 'el 3 de enero', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿te desvelas por estrellas fugaces o mejor duermes? ----------
  escena('remate', {
    setup() { this.n = azotea(); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .72 });
      this.ls = [[0, 'ME DESVELO', 0x7b5cff, '#3a2a8a'], [1, 'MEJOR DUERMO', 0xff8a3d, '#a04a00']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; });
      this.m = fugaz(.08, .8, 3); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('desvelas') - .2, tb = c.w('duermes?') - .2;
      this.n.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      this.m.cruza(t, 2.7, .7, -1.6, 2.5, .2, 1.9);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Te desvelas', 'o mejor duermes?', lt - .05, RY);
    }
  });
  P.cierre();
}
