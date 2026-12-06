// Short 5-dic 21:30 (LARGO ~38 s) · CARTULINA CHIBI · ¿Por qué los cohetes de las fiestas explotan de colores?
// Cada color = un metal (estroncio rojo, bario verde, cobre azul, sodio amarillo); el calor hace brincar a los electrones y al regresar
// sueltan luz de un color exacto. Sorpresa: el azul es el más difícil (el compuesto de cobre se deshace si la flama se calienta de más).
// Extra: la luz llega casi al instante y el sonido después (~340 m/s): cada 3 s entre destello y trueno ≈ 1 km.
// Fuentes: USGS, PBS NOVA, PBS NewsHour, Mental Floss, APS News. Pieza nueva: PM.cohete (cohete que sube y estalla de color).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-05-2130-colores-cohetes.json OUT ../ejemplos/2026-12-05-2130-colores-cohetes.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, blob } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x27306e, ESP = 0x232a63;
  const ROJO = 0xff4d5e, VERDE = 0x35d16f, AZUL = 0x3d7bff, AMA = 0xffd23d, BLANCUZCO = 0xe4e8f2;
  const amb = c => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const noche = (o = {}) => { amb(NOCHE); const n = PM.nocheCalle({ estrellas: 30, ...o }); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.4, radio: 6 }); return n; };
  const espacio = () => { amb(ESP); const n = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.4, radio: 6 }); return n; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const sale = (t, t1, d = .25) => Math.max(.001, 1 - cl((t - t1) / d));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  const estrellita = (pos, s = 1, c = 0xffffff, par = null) => sinSombra(PM.pz(F.estrella(5, .09 * s, .04 * s), c, pos, par, { tinta: .01, papel: .03 }));
  // papel picado: tira de banderitas de colores con agujeritos colgando de un hilo
  const picado = (y = 2.5, z = -1.3) => { const g = group([0, y, z]); PM.det(F.rect(3.4, .012, .01), 0x1f1b2e, [0, 0, 0], g);
    const cols = [0xff6b9a, 0x35d16f, 0xffc83d, 0x7b5cff, 0xff8a3d, 0x2ec4d6, 0xff4d5e, 0xb8e04a];
    g.fs = cols.map((c, i) => { const f = group([-1.53 + i * .44, 0, 0], g); PM.pz(F.rect(.34, .26, .01), c, [0, -.14, 0], f, { tinta: .008, papel: .03 });
      for (const [x, yy] of [[-.08, -.1], [.08, -.1], [0, -.18]]) PM.det(F.circ(.035), 0xffffff, [x, yy, .012], f);
      PM.det(F.rect(.34, .03, .01), 0xffffff, [0, -.255, .012], f); return f; });
    g.update = t => g.fs.forEach((f, i) => { f.rotation.z = Math.sin(t * 2.2 + i * .9) * .07; }); return g; };
  // flamita de cartulina (dos gotas) que tiembla
  const flama = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(blob([[-.2, 0], [.2, 0], [.22, .15], [.13, .32], [.08, .2], [0, .48], [-.08, .22], [-.14, .33], [-.22, .14]]), 0xff8a3d, [0, 0, 0], g, { tinta: .012, papel: .04 });
    PM.det(blob([[-.1, .02], [.1, .02], [.08, .12], [0, .28], [-.08, .12]]), 0xffd23d, [0, .02, .02], g); return g; };
  // caracol de cartulina que carga un letrero (para el sonido que llega lento)
  const caracol = (pos, texto) => { const g = group(pos);
    PM.pz(blob([[-.35, 0], [.32, 0], [.4, .05], [.38, .16], [.3, .2], [-.3, .06]]), 0xc9e07a, [0, 0, 0], g, { tinta: .012, papel: .04 });
    for (const dx of [.28, .36]) { PM.det(F.rect(.02, .16, .01), 0x8fa64a, [dx, .26, -.01], g); PM.det(F.circ(.03), 0x1f1b2e, [dx, .35, 0], g); }
    const co = group([-.05, .22, .03], g); PM.pz(F.circ(.2), 0xff9a4d, [0, 0, 0], co, { tinta: .012, papel: .04 });
    PM.det(F.arco(.12, .03, 0, Math.PI * 1.5), 0xc05a1e, [0, 0, .015], co); PM.det(F.arco(.05, .025, Math.PI, Math.PI * 2.6), 0xc05a1e, [0, 0, .015], co);
    g.le = PM.letrero([-.05, .62, .05], texto, { w: .62, h: .28, hilos: false, color: 0xffc83d, borde: 0xffc83d, tinta: '#5a1f22' }, g);
    PM.det(F.rect(.02, .2, .01), 0x8a6a3a, [-.05, .4, .02], g); g.co = co; return g; };
  // destello que vuela al ojo
  const destello = () => { const g = sinSombra(PM.pz(F.estrella(8, .16, .07), 0xfff6c8, [0, 0, 1.0], null, { tinta: .01, papel: .03 })); g.visible = false; return g; };

  // ---------- 1 · gancho: cohetes de la fiesta estallan rojo, verde y azul ----------
  escena('gancho', {
    setup() { this.n = noche(); this.pi = picado();
      this.p = PM.chibi([.95, .02, .45], { logo: true, boca: 'abierta', mira: -1, escala: .72 });
      this.c0 = PM.cohete([-.6, .3, -.4], { color: AMA, tubo: 0xffffff, alto: 1.75, r: .5, oculto: true });
      this.cs = [[-1.0, ROJO, 0xff6b5b, 1.85, .42], [-.32, VERDE, 0x2ec4a6, 2.0, .45], [.3, AZUL, 0x7b5cff, 1.8, .45]]
        .map(([x, col, tubo, alto, r]) => PM.cohete([x, .02, -.2], { color: col, tubo, alto, r })); },
    update(lt, c) {
      const t = tw(lt), tR = c.w('rojos') - .1, tV = c.w('verdes') - .1, tA = c.w('azules') - .1;
      A.parpadea(this.p, t + .35, .3); respira(this.p, t); this.n.update(t); this.pi.update(t);
      this.c0.update(t, .0);
      [tR, tV, tA].forEach((tt, i) => this.cs[i].update(t, tt - .7));
      // mira arriba y señala los cohetes
      const br = this.p.brazos[0], kb = ease(cl((t - .5) / .35)); br.rotation.z = br.r0 - lerp(.1, 2.2, kb) + Math.sin(t * 3) * .05 * kb;
      A.ladea(this.p, .15 + .1 * Math.sin(t * 2), -1); this.p.boca(t > tA + .6 ? 'feliz' : 'abierta'); if (t < tA + .6) habla(this.p, t);
      c.ev('whoosh', 0, .4); if (t > .7) c.ev('pop', .7, .5);
      if (t > tR) c.ev('pop', tR, .5); if (t > tV) c.ev('pop', tV, .5); if (t > tA) c.ev('pop', tA, .5);
      CAM(lt, .3);
      rotulo('¿Por qué los cohetes', 'explotan de colores?', lt - .05, RY);
    }
  });

  // ---------- 2 · el secreto: rayos X del cohete → metales escondidos ----------
  escena('metal', {
    setup() { this.n = noche({ estrellas: 20 }); this.pi = picado();
      this.co = group([-.35, .02, .35]);
      PM.pz(F.rect(.05, .5, .02), 0xc8a06a, [.3, .2, -.05], this.co, { tinta: .01, papel: .03 });
      PM.pz(F.rect(.9, 1.45, .05), 0xff6b5b, [0, 1.05, 0], this.co, { tinta: .018, papel: .06 });
      PM.det(F.rect(.9, .12, .01), 0xffc83d, [0, 1.62, .03], this.co); PM.det(F.rect(.9, .07, .01), 0xffffff, [0, .48, .03], this.co);
      PM.pz(blob([[-.5, 0], [.5, 0], [0, .5]]), 0xffc83d, [0, 1.78, 0], this.co, { tinta: .018, papel: .06 });
      this.rx = group([0, 1.05, .06], this.co); PM.pz(F.rect(.72, .98, .01), 0x1d2a5c, [0, 0, 0], this.rx, { tinta: .012, papel: false });
      this.ms = [[-.17, .22, ROJO], [.17, .22, VERDE], [-.17, -.22, AZUL], [.17, -.22, AMA]].map(([x, y, col]) => PM.molecula([x, y, .05], .13, col, { expr: 'feliz' }, this.rx));
      this.p = PM.chibi([.95, .02, .45], { logo: true, boca: 'abierta', mira: -1, escala: .6 }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('secreto') - .1, tm = c.w('metal') - .15, te = c.w('escondido') - .1;
      A.parpadea(this.p, t + .9, .3); respira(this.p, t); this.n.update(t); this.pi.update(t);
      // el cohete grande cae con brinquito y tiembla
      const kc = eout(cl((t - .02) / .35)); this.co.position.y = lerp(1.2, .02, kc); this.co.rotation.z = Math.sin(t * 22) * .015 * cl((t - ts) / .3);
      // ventana de rayos X con los metales
      this.rx.scale.setScalar(pop(t, tm, .35));
      this.ms.forEach((m, i) => { m.scale.setScalar(pop(t, tm + .15 + i * .1, .3)); m.update(t, i); });
      const br = this.p.brazos[0], kb = ease(cl((t - ts) / .3)); br.rotation.z = br.r0 - lerp(.1, 1.5, kb) + Math.sin(t * 3) * .05 * kb;
      A.ladea(this.p, t > te ? .2 : 0, -1); this.p.boca(t > te + .7 ? 'feliz' : 'abierta'); if (t < te + .7) habla(this.p, t);
      if (t > .02) c.ev('whoosh', .02, .4); if (t > tm) c.ev('ding', tm, .4); if (t > te) c.ev('pop', te, .4);
      CAM(lt, .3);
      if (t > tm) etiqueta('¡METALES!', [.75, 2.05, 1.3], lt - tm, 50, '#ffc83d', true);
      rotulo('El secreto:', 'un metal en cada color', lt - .05, RY);
    }
  });

  // ---------- 3 · paleta: cada metal salta y pinta su color en el cielo ----------
  escena('paleta', {
    setup() { this.n = noche({ estrellas: 20 });
      const D = [['ESTRONCIO', ROJO, 'estroncio', 'rojo'], ['BARIO', VERDE, 'bario', 'verde'], ['COBRE', AZUL, 'cobre', 'azul'], ['SODIO', AMA, 'sodio', 'amarillo']];
      this.ms = D.map(([nom, col, wm, wc], i) => { const x = -1.0 + i * .667, ly = i % 2 ? -.3 : -.02;
        const m = PM.molecula([x, .38, .4], .2, col, { expr: 'feliz' });
        const le = PM.letrero([x, ly, .9], nom, { w: .8, h: .28, hilos: false, color: 0xffffff, borde: col, tinta: '#1f1b2e' });
        const k = PM.cohete([x, .62, .1], { color: col, tubo: col, alto: 1.4, r: .34, oculto: true, n: 12 });
        return { m, le, k, wm, wc, x }; }); },
    update(lt, c) {
      const t = tw(lt); this.n.update(t);
      this.ms.forEach((o, i) => { const tm = c.w(o.wm) - .1, tc = c.w(o.wc) - .1;
        const ks = pop(t, .05 + i * .1, .3); o.m.scale.setScalar(ks); o.m.update(t, i);
        o.m.position.y = .38 + Math.max(0, Math.sin(cl((t - tm) / .45) * Math.PI)) * .3; o.m.cara(t > tm && t < tc + .8 ? 'abierta' : 'feliz');
        o.le.scale.setScalar(pop(t, tm, .3)); o.k.update(t, tc - .7);
        if (t > tm) c.ev('pop', tm, .3); if (t > tc) c.ev('whoosh', tc, .4); });
      CAM(lt, .25);
      rotulo('Cada metal', 'pinta un color distinto', lt - .05, RY);
    }
  });

  // ---------- 4 · electrones: con calor brincan a un escalón alto; al regresar sueltan luz de color ----------
  escena('electrones', {
    setup() { this.n = espacio(); const C = this.C = [-.35, 1.3];
      this.an = [.62, 1.0].map(r => sinSombra(PM.det(F.arco(r, .03, 0, Math.PI * 1.999), 0xcfd8ff, [C[0], C[1], .1], null)));
      this.nu = PM.molecula([C[0], C[1], .2], .28, 0xff8a3d, { expr: 'feliz' });
      this.e = sinSombra(PM.molecula([C[0], C[1], .3], .1, 0x3dc4ff, { expr: 'feliz' }));
      this.fl = flama([C[0], -.32, .5], .9);
      this.fo = group([0, 0, .5]); estrellita([0, 0, 0], 1.6, ROJO, this.fo); this.fo.cola = [1, 2, 3].map(i => sinSombra(PM.det(F.circ(.06 - i * .012), ROJO, [-i * .12, 0, -.01], this.fo)));
      this.p = PM.chibi([1.08, .02, .45], { logo: true, boca: 'abierta', mira: -1, escala: .45 }); },
    update(lt, c) {
      const t = tw(lt), C = this.C, tc = c.w('calor') - .1, tb = c.w('brincan') - .1, tr = c.w('regresar') - .1, tl = c.w('luz') - .15, tx = c.w('exacto') - .1;
      this.n.update(t); A.parpadea(this.p, t + .5, .3); respira(this.p, t);
      const ka = pop(t, .05, .35); this.an.forEach(a => a.scale.setScalar(ka)); this.nu.scale.setScalar(ka); this.nu.update(t, 0, .3);
      // flama de calor
      const kf = pop(t, tc, .3); this.fl.scale.set(.9 * kf * (1 + .08 * Math.sin(t * 17)), .9 * kf * (1 + .12 * Math.sin(t * 13)), 1);
      this.nu.cara(t > tc && t < tr ? 'abierta' : 'feliz');
      // electrón: órbita chica → brinca a la grande → regresa
      const kup = ease(cl((t - tb) / .35)) * (1 - ease(cl((t - tr) / .35))), r = lerp(.62, 1.0, kup) + Math.sin(cl((t - tb) / .35) * Math.PI) * .12;
      const ang = t * 2.4 + .6; this.e.position.set(C[0] + Math.cos(ang) * r, C[1] + Math.sin(ang) * r, .3); this.e.scale.setScalar(ka); this.e.update(t, 1);
      this.e.cara(t > tb && t < tr + .4 ? 'abierta' : 'feliz');
      // fotón de color sale del electrón hacia el chibi
      const tf = c.w('sueltan') - .1, kf2 = cl((t - tf) / 1.0); this.fo.visible = t > tf && kf2 < 1;
      if (t > tf) { if (!this.fo.p0) this.fo.p0 = [this.e.position.x, this.e.position.y];
        const [x0, y0] = this.fo.p0; this.fo.position.set(lerp(x0, 1.0, kf2), lerp(y0, 1.0, kf2) + Math.sin(kf2 * Math.PI * 4) * .08, .5);
        this.fo.rotation.z = Math.atan2(1.0 - y0, 1.0 - x0); this.fo.scale.setScalar(1 + .15 * Math.sin(t * 20)); } else this.fo.p0 = null;
            A.ladea(this.p, t > tf + 1 ? .2 : 0, -1); this.p.boca(t > tf + 1 ? 'feliz' : 'abierta'); if (t < tf + 1) habla(this.p, t);
      if (t > tc) c.ev('whoosh', tc, .4); if (t > tb) c.ev('pop', tb, .4); if (t > tr) c.ev('pop', tr, .4); if (t > tf) c.ev('whoosh', tf, .5); if (t > tx) c.ev('ding', tx, .4);
      CAM(lt, .25);
      if (t > tx) etiqueta('¡UN COLOR EXACTO!', [-.05, 2.5, 1.3], lt - tx, 46, '#ff6b7a', true);
      else if (t > tf) etiqueta('¡LUZ!', [-.05, 2.5, 1.3], lt - tf, 50, '#ff6b7a', true);
      else if (t > tb && t < tr) etiqueta('¡BRINCA!', [-.35, 2.5, 1.3], lt - tb, 50, '#7fd8ff', true);
      else if (t > tc && t < tb) etiqueta('CALOR', [-.35, 2.5, 1.3], lt - tc, 50, '#ffb04d', true);
      rotulo(t < tr ? 'El calor hace brincar' : 'Al regresar,', t < tr ? 'a sus electrones' : 'sueltan luz de color', lt - .05, RY);
    }
  });

  // ---------- 5 · sorpresa: el azul es el más difícil (el cobre se deshace con calor de más) ----------
  escena('azul', {
    setup() { this.n = noche({ estrellas: 20 });
      this.cu = PM.molecula([0, .42, .45], .28, AZUL, { expr: 'feliz' });
      this.le = PM.letrero([0, 1.02, .9], 'COBRE', { w: .8, h: .28, hilos: false, color: 0xffffff, borde: AZUL, tinta: '#1f1b2e' });
      this.fr = Array.from({ length: 7 }, (_, i) => { const q = sinSombra(PM.pz(F.circ(.06 + (i % 3) * .015), AZUL, [0, .42, .5], null, { tinta: .01, papel: .03 })); q.a = i / 7 * Math.PI * 2 + .3; q.visible = false; return q; });
      this.te = PM.termometro([-1.08, .2, .4], { h: 1.25, color: 0xff4d5e, copo: false });
      this.fl = flama([0, -.02, .3], .7);
      this.k1 = PM.cohete([.1, .9, -.2], { color: AZUL, tubo: AZUL, alto: .9, r: .5, oculto: true });
      this.k2 = PM.cohete([-.1, .9, -.2], { color: BLANCUZCO, tubo: AZUL, alto: .9, r: .5, oculto: true });
      this.p = PM.chibi([1.02, .02, .45], { logo: true, boca: 'abierta', mira: -1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), td = c.w('difícil') - .1, tc = c.w('calienta') - .1, tdh = c.w('deshace') - .1;
      this.n.update(t); A.parpadea(this.p, t + .2, .3); respira(this.p, t);
      this.k1.update(t, c.w('azul') - .75); this.k2.update(t, tdh - .7);
      // termómetro sube y tiembla
      this.te.scale.setScalar(pop(t, .1, .35)); this.te.nivel(lerp(.25, 1, ease(cl((t - tc) / 1.3)))); this.te.position.x = -1.08 + Math.sin(t * 40) * .012 * cl((t - tc - .6) / .3);
      const kf = pop(t, tc, .3); this.fl.scale.set(.7 * kf * (1 + .1 * Math.sin(t * 17)), .7 * kf * (1 + .15 * Math.sin(t * 13)), 1);
      // cobre: suda/tiembla y luego se deshace en pedacitos
      const kd = cl((t - tdh) / .2), sh = cl((t - tc - .5) / .4) * (1 - kd);
      this.cu.position.x = Math.sin(t * 38) * .03 * sh; this.cu.scale.setScalar(Math.max(.001, pop(t, .05, .3) * (1 - kd)));
      this.cu.visible = kd < 1; this.cu.update(t, 0, 1 - sh); this.cu.cara(t > tc ? 'abierta' : 'feliz');
      this.le.scale.setScalar(t < tdh ? pop(t, .15, .3) : sale(t, tdh, .2));
      this.fr.forEach((q, i) => { const d = t - tdh; q.visible = d > 0 && d < 1.6; if (!q.visible) return;
        q.position.set(Math.cos(q.a) * (.25 + d * .7), .42 + Math.sin(q.a) * (.25 + d * .5) - 1.2 * d * d, .5); q.rotation.z = d * 6 + i; q.scale.setScalar(Math.max(.001, 1 - d / 1.6)); });
      A.preocupa(this.p, t > tc ? .7 : .2); A.ladea(this.p, t > td ? .2 : 0, -1); this.p.boca(t > tdh + .5 ? 'apretada' : 'abierta'); if (t < tdh + .5) habla(this.p, t);
      if (t > c.w('azul') - .05) c.ev('pop', c.w('azul') - .05, .5); if (t > td) c.ev('ding', td, .4); if (t > tc) c.ev('whoosh', tc, .5); if (t > tdh) c.ev('impact', tdh, .5);
      CAM(lt, .25);
      if (t > tdh) etiqueta('¡SE DESHACE!', [0, 2.5, 1.3], lt - tdh, 50, '#ffffff', true);
      else if (t > td) etiqueta('¡EL MÁS DIFÍCIL!', [0, 2.5, 1.3], lt - td, 46, '#7fb0ff', true);
      rotulo('Sorpresa: el azul', 'es el más difícil', lt - .05, RY);
    }
  });

  // ---------- 6 · luz vs sonido: el destello llega al ojo al instante; el BUM camina lento como caracol ----------
  escena('trueno', {
    setup() { this.n = noche({ estrellas: 20 }); this.pi = picado();
      this.k1 = PM.cohete([-.85, .9, -.3], { color: ROJO, tubo: ROJO, alto: 1.15, r: .42, oculto: true });
      this.k2 = PM.cohete([-.75, .9, -.3], { color: VERDE, tubo: VERDE, alto: 1.05, r: .42, oculto: true });
      this.ds = [destello(), destello()];
      this.ca = caracol([-1.15, .02, .6], 'BUM');
      this.p = PM.chibi([1.0, .02, .45], { logo: true, boca: 'abierta', mira: -1, escala: .62 }); },
    update(lt, c) {
      const t = tw(lt), ti = c.w('instante') - .1, ts = c.w('sonido') - .1, tdp = c.w('después') - .1;
      this.n.update(t); this.pi.update(t); A.parpadea(this.p, t + .7, .3); respira(this.p, t);
      const tb = [.05 + .7, ti - .3]; this.k1.update(t, tb[0] - .7); this.k2.update(t, tb[1] - .7);
      // destellos: del estallido al ojo del chibi en .22 s
      const ojo = [this.p.position.x - .08, 1.05];
      this.ds.forEach((d, i) => { const k = cl((t - tb[i]) / .22), x0 = i ? -.75 : -.85, y0 = i ? 1.95 : 2.05; d.visible = t > tb[i] && k < 1;
        d.position.set(lerp(x0, ojo[0], k), lerp(y0, ojo[1], k), 1.0); d.rotation.z = t * 8; d.scale.setScalar(1 + .3 * Math.sin(t * 30)); });
      const vio = tb.some(x => t > x + .22 && t < x + .6);
      // el BUM en caracol, lento
      const kc = cl((t - .6) / 4.6); this.ca.position.x = lerp(-1.15, .15, kc); this.ca.position.y = .02 + Math.abs(Math.sin(t * 5)) * .012;
      this.ca.scale.setScalar(pop(t, .6, .35)); this.ca.le.rotation.z = Math.sin(t * 3) * .06;
      A.ladea(this.p, vio ? .25 : .1, -1); this.p.boca(vio ? 'abierta' : (t > tdp ? 'feliz' : 'abierta')); if (t < tdp + .3) habla(this.p, t);
      const s = vio ? 1.06 : 1; this.p.head.scale.setScalar(s);
      if (t > tb[0]) c.ev('ding', tb[0], .4); if (t > tb[1]) c.ev('ding', tb[1], .4); if (t > ts) c.ev('whoosh', ts, .5);
      CAM(lt, .25);
      if (t > ts) etiqueta('SONIDO: LENTO…', [.2, 2.5, 1.3], lt - ts, 48, '#ffc83d', true);
      else if (t > ti) etiqueta('LUZ: ¡AL INSTANTE!', [.2, 2.5, 1.3], lt - ti, 44, '#ffffff', true);
      rotulo('La luz llega primero;', 'el sonido, después', lt - .05, RY);
    }
  });

  // ---------- 7 · truco: cuenta los segundos entre destello y trueno; cada tres = 1 km ----------
  escena('truco', {
    setup() { this.n = noche({ estrellas: 20 });
      this.k = PM.cohete([.95, 1.1, -.3], { color: AMA, tubo: AMA, alto: .75, r: .3, oculto: true, n: 12 });
      this.p = PM.chibi([-.95, .02, .45], { logo: true, boca: 'abierta', mira: 1, escala: .58 });
      this.nu = ['1', '2', '3'].map((s, i) => PM.letrero([-.75 + i * .5, 1.9, 1.0], s, { w: .36, h: .36, hilos: false, color: 0xffffff, borde: 0x3d6bff, tinta: '#1f3d8f' }));
      this.bum = PM.letrero([.78, 1.42, 1.0], 'BUM', { w: .62, h: .28, hilos: false, color: 0xffc83d, borde: 0xffc83d, tinta: '#5a1f22' });
      this.re = PM.regla([.05, .95, .9], 1.5); },
    update(lt, c) {
      const t = tw(lt), td = c.w('destello') - .1, ttr = c.w('trueno') - .1, t3 = c.w('tres') - .1, tk = c.w('kilómetro') - .15;
      this.n.update(t); A.parpadea(this.p, t + .4, .3); respira(this.p, t);
      this.k.update(t, td - .7);
      const tn = [td + .3, (td + .3 + t3) / 2, t3];
      this.nu.forEach((n, i) => { n.scale.setScalar(pop(t, tn[i], .3)); n.rotation.z = Math.sin(t * 3 + i) * .05; if (t > tn[i]) c.ev('pop', tn[i], .3); });
      // contando con el dedo: el brazo sube con cada número
      const br = this.p.brazos[1], nn = tn.filter(x => t > x).length, kb = ease(cl((t - td) / .3));
      br.rotation.z = br.r0 + lerp(.1, 2.0, kb) + (nn > 0 ? Math.max(0, Math.sin((t - tn[nn - 1]) * 12)) * .15 * cl(1 - (t - tn[nn - 1]) / .3) : 0);
      // BUM llega (después del 3) y la regla mide 1 km
      const tbm = t3 + .2; this.bum.scale.setScalar(pop(t, tbm, .3)); this.bum.position.x = .78 + Math.sin(t * 30) * .015 * cl(1 - (t - tbm) / .5); this.bum.rotation.z = Math.sin(t * 3) * .05;
      this.re.scale.set(pop(t, tk, .35), pop(t, tk, .35) * 1.6, 1);
      A.ladea(this.p, t > tbm ? .2 : 0, 1); this.p.boca(t > tk + .6 ? 'feliz' : 'abierta'); if (t < tk + .6) habla(this.p, t);
      if (t > td) c.ev('ding', td, .4); if (t > tbm) c.ev('impact', tbm, .4); if (t > tk) c.ev('ding', tk, .5);
      CAM(lt, .25);
      if (t > tk) etiqueta('¡1 KILÓMETRO!', [.05, 2.5, 1.3], lt - tk, 50, '#ffc83d', true);
      else if (t > td) etiqueta('CUENTA…', [-.25, 2.5, 1.3], lt - td, 48, '#ffffff', true);
      rotulo('Truco: cada 3 segundos', '= 1 kilómetro', lt - .05, RY);
      void ttr;
    }
  });

  // ---------- 8 · remate A o B: ¿rojos o azules? ----------
  escena('remate', {
    setup() { this.n = noche(); this.pi = picado();
      this.kr = PM.cohete([-.95, 1.0, -.6], { color: ROJO, tubo: ROJO, alto: 1.0, r: .42, oculto: true });
      this.ka = PM.cohete([.95, 1.0, -.6], { color: AZUL, tubo: AZUL, alto: 1.0, r: .42, oculto: true });
      this.p = PM.chibi([0, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'ROJOS', ROJO, '#c0392b'], [1, 'AZULES', AZUL, '#1f4fbf']].map(([i, a, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], a, { w: 1.2, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        h.ic = group([0, .4, .03], L); for (const [x, y, s] of [[-.22, 0, 1.0], [0, .08, .75], [.22, 0, .9]]) estrellita([x, y, 0], s * 1.3, bo, h.ic);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('rojos') - .25, tb = c.w('azules') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t); this.n.update(t); this.pi.update(t);
      this.kr.update(t, ta - .55); this.ka.update(t, tb - .55);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; h.ic.rotation.z = Math.sin(t * 4 + i) * .08; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < tb + .5) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Te gustan más', 'los rojos o los azules?', lt - .05, RY);
    }
  });
  P.cierre();
}
