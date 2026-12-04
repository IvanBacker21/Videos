// Short 3-dic 21:30 (LARGO ~36 s) · CARTULINA CHIBI · ¿Por qué tu bolsa de papitas viene medio llena de aire?
// No es aire común: casi siempre es nitrógeno; el oxígeno pone rancio el aceite y el nitrógeno no. El gas también es colchón (sin él, migajas).
// Sorpresa: el aire que respiras ya es ~78 % nitrógeno. En la sierra o en avión la bolsa se infla porque afuera la presión es menor.
// Ojo: el paquete declara gramos (contenido neto), no qué tan llena va. Fuentes: Mental Floss, IFLScience, NBC, Mashed, Science Sparks.
// Piezas nuevas: PM.bolsaPapitas (infla / rayos X / abre) y PM.papita (se pone rancia).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-03-2130-papitas-aire.json OUT ../ejemplos/2026-12-03-2130-papitas-aire.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5, AZ = 0x3d9bff, RO = 0xff5b5b;
  const amb = c => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const cocina = () => { amb(0xfbe6c8); const k = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const diorama = () => { amb(CIELO); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // bolita de gas: N (nitrógeno, azul) u O (oxígeno, roja), con su letra en una etiquetita arriba
  const gas = (pos, tipo, s = 1, par = null, expr = 'feliz') => { const N = tipo === 'N', r = .13 * s;
    const g = PM.molecula(pos, r, N ? AZ : RO, { expr }, par);
    PM.letrero([0, r + .12 * s, -.01], tipo, { w: .24 * s, h: .22 * s, hilos: false, color: 0xffffff, borde: N ? AZ : RO, tinta: N ? '#2b5fd6' : '#c0392b' }, g); g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  const chispas = (pos, n = 5, par = null) => { const g = group(pos, par);
    g.e = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + .3; const e = PM.pz(F.estrella(4, .1, .035), 0xffffff, [Math.cos(a) * .45, Math.sin(a) * .3, .02], g, { tinta: .008, papel: false }); e.a = a; return e; });
    g.update = (t, t0) => g.e.forEach((e, i) => { const k = cl((t - t0 - i * .05) / .5); e.visible = k > 0 && k < 1; e.scale.setScalar(Math.max(.001, Math.sin(k * Math.PI) * 1.3)); e.rotation.z = t * 3 + i; }); return g; };
  const pinza = (pos, s, par) => { const g = group(pos, par); g.scale.setScalar(s);
    for (const sx of [-1, 1]) PM.pz(F.rect(.07, .5, .02), 0xd9a066, [sx * .045, 0, 0], g, { tinta: .01, papel: .03 });
    PM.pz(F.circ(.05), 0x9aa0b4, [0, .05, .03], g, { tinta: .008, papel: false }); return g; };

  // ---------- 1 · gancho: abre una bolsa enorme… y solo salen tres papitas ----------
  escena('gancho', {
    setup() { cocina();
      this.b = PM.bolsaPapitas([-.52, .02, .75], { w: 1.15, h: 1.55 }); this.b.rotation.z = .05;
      this.p = PM.chibi([.66, .02, .3], { logo: true, boca: 'abierta', mira: -1, escala: .78 });
      this.ps = [0, 1, 2].map(i => PM.papita([-.52, 1.4, .95], 1.0));
      this.q = PM.pregunta([.7, 2.05, 1.0], 1.0); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('papitas') - .15, tm = c.w('medio') - .1, ta = c.w('aire') - .1;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t);
      this.b.abre(ease(cl((t - .1) / .35))); this.b.rotation.z = .05 + Math.sin(t * 9) * .03 * cl((t - .1) / .3) * (1 - cl((t - tm) / .4));
      // mete la mano a la bolsa
      const br = this.p.brazos[0], kb = ease(cl((t - .2) / .3)); br.rotation.z = br.r0 - lerp(.1, 1.35, kb) - Math.sin(t * 8) * .08 * kb;
      // salen tres papitas, una por una, y quedan flotando
      this.ps.forEach((q, i) => { const k = eout(cl((t - tp - i * .18) / .45)); q.visible = t > tp + i * .18;
        q.position.set(lerp(-.52, -.95 + i * .42, k), 1.4 + Math.sin(k * Math.PI) * .55 + k * .45 + Math.sin(t * 2.5 + i) * .03 * k, .95); q.rotation.z = k * 6.3 + i + Math.sin(t * 2 + i) * .1; });
      const kr = ease(cl((t - tm) / .3)); A.preocupa(this.p, kr * .9); A.ladea(this.p, .2 * kr, -1);
      this.p.boca(t > tm ? 'apretada' : 'abierta'); if (t < tm) habla(this.p, t);
      this.q.scale.setScalar(pop(t, ta, .4)); this.q.rotation.z = Math.sin(t * 3) * .12;
      if (t > .1) c.ev('whoosh', .1, .4); if (t > tp) c.ev('pop', tp, .5); if (t > ta) c.ev('pop', ta, .5);
      CAM(lt, .4);
      if (t > ta) etiqueta('¿PURO AIRE?', [-.35, 2.5, 1.3], lt - ta, 52, '#ffffff', true);
      else if (t > tp + .3) etiqueta('¿SOLO 3?', [-.5, 2.5, 1.3], lt - tp - .3, 50, '#ffc83d', true);
      rotulo('¿Por qué tanto aire', 'en tus papitas?', lt - .05, RY);
    }
  });

  // ---------- 2 · rayos X: no es cualquier aire, es nitrógeno ----------
  escena('mito', {
    setup() { diorama();
      this.b = PM.bolsaPapitas([-.38, .02, .6], { w: 1.35, h: 1.85 });
      this.p = PM.chibi([1.0, .02, .3], { logo: true, boca: 'abierta', mira: -1, escala: .62 });
      this.L = PM.letrero([-.38, 2.12, 1.0], 'AIRE', { w: .9, h: .38, hilos: false, color: 0xffffff, borde: 0x9aa0b4, tinta: '#4a4560' });
      this.x = PM.marca([.0, 2.1, 1.1], false, .8);
      const pos = [[-.32, .55], [.3, .62], [-.05, .95], [-.36, 1.28], [.32, 1.22], [0, 1.55]];
      this.ns = pos.map(([x, y], i) => { const g = gas([x * 1.35, y - .92, .05], 'N', 1.15, this.b.dentro); g.p0 = [x * 1.35, y - .92]; return g; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('aire') - .15, tc = c.w('cualquier') - .1, tk = c.w('casi') - .1, tn = c.w('nitrógeno') - .1;
      A.parpadea(this.p, t + .6, .4); respira(this.p, t);
      this.L.scale.setScalar(t < tn ? pop(t, ta, .35) : Math.max(.001, 1 - (t - tn) / .25)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      this.x.scale.setScalar(t < tn ? .8 * pop(t, tc, .3) : Math.max(.001, .8 * (1 - (t - tn) / .25)));
      const kx = ease(cl((t - tk) / .45)); this.b.rayosX(kx);
      this.ns.forEach((g, i) => { g.scale.setScalar(pop(t, tk + .1 + i * .07, .3)); g.update(t, i); g.position.x = g.p0[0] + Math.sin(t * 1.6 + i * 2) * .05; g.position.y = g.p0[1] + Math.sin(t * 2.1 + i) * .05; });
      const br = this.p.brazos[0], kb = ease(cl((t - tc) / .3)); br.rotation.z = br.r0 - lerp(.1, 1.5, kb) + Math.sin(t * 3) * .05 * kb;
      A.ladea(this.p, t > tk ? .25 : 0, -1); this.p.boca(t > tn + .4 ? 'feliz' : 'abierta'); if (t < tn + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .4); if (t > tc) c.ev('impact', tc, .4); if (t > tk) c.ev('whoosh', tk, .4); if (t > tn) c.ev('ding', tn, .4);
      CAM(lt, .3);
      if (t > tn) etiqueta('¡NITRÓGENO!', [-.3, 2.45, 1.3], lt - tn, 54, '#ffffff', true);
      rotulo('No es cualquier aire:', 'es nitrógeno', lt - .05, RY);
    }
  });

  // ---------- 3 · duelo: el oxígeno pone rancias las papas; el nitrógeno lo saca y quedan crujientes ----------
  escena('rancio', {
    setup() { diorama();
      this.b = PM.bolsaPapitas([0, .02, .5], { w: 1.75, h: 2.05, n: 7 }); this.b.rayosX(1);
      this.o = gas([-2.2, 1.35, 1.0], 'O', 1.5, null, 'abierta');
      this.ns = [0, 1, 2].map(i => gas([2.2, .9 + i * .38, 1.0 + i * .01], 'N', 1.3));
      this.ol = PM.olor([0, .55, 1.05], 0xc7e88a); this.ch = chispas([0, .55, 1.1], 6); },
    update(lt, c) {
      const t = tw(lt), to = c.w('oxígeno') - .1, tr = c.w('rancio') - .1, tn = c.w('nitrógeno') - .1, tj = c.w('crujientes') - .1;
      // entra el oxígeno y se mete con las papas
      const ke = eout(cl((t - to) / .7)), ks = ease(cl((t - tn - .3) / .7));
      this.o.position.set(lerp(-2.2, -.35, ke) - ks * 2.2, 1.35 - ke * .55 + ks * .5 + Math.sin(t * 3) * .04, 1.0); this.o.rotation.z = ks * 2.5; this.o.update(t, 0);
      this.o.cara(t > tn + .2 ? 'triste' : 'abierta');
      const kra = ease(cl((t - tr) / .6)) * (1 - ease(cl((t - tn - .5) / .7))); this.b.papitas.forEach((q, i) => { q.rancia(kra); });
      this.ol.update(t, kra > .3 ? 1 : 0, 0);
      // llegan los nitrógenos y lo sacan a empujones
      this.ns.forEach((g, i) => { const k = eout(cl((t - tn - i * .08) / .5)); g.position.x = lerp(2.2, .1 + i * .32, k) - ks * .55; g.update(t, i); g.rotation.z = Math.sin(t * 6 + i) * .08 * k; });
      this.ch.update(t, tj);
      if (t > to) c.ev('whoosh', to, .4); if (t > tr) c.ev('pop', tr, .4); if (t > tn) c.ev('whoosh', tn, .4); if (t > tn + .4) c.ev('impact', tn + .4, .4); if (t > tj) c.ev('ding', tj, .5);
      CAM(lt, .3);
      if (t > tj) etiqueta('¡CRUJIENTES!', [0, 2.45, 1.3], lt - tj, 52, '#ffc83d', true);
      else if (t > tn) etiqueta('¡FUERA, OXÍGENO!', [0, 2.45, 1.3], lt - tn, 44, '#ffffff', true);
      else if (t > tr) etiqueta('¡RANCIAS!', [0, 2.45, 1.3], lt - tr, 52, '#b5d36a', true);
      rotulo('El oxígeno las pone', 'rancias; el nitrógeno no', lt - .05, RY);
    }
  });

  // ---------- 4 · colchón: la bolsa con gas rebota; la aplastada… migajas ----------
  escena('colchon', {
    setup() { cocina();
      this.a = PM.bolsaPapitas([-.85, 6.5, .7], { w: .8, h: 1.1 });
      this.s = PM.bolsaPapitas([.85, 6.5, .7], { w: .8, h: 1.1, infla: 0 });
      this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'abierta', mira: 0, escala: .5 });
      this.la = PM.letrero([-.85, 1.78, .9], 'CON GAS', { w: .8, h: .3, hilos: false, color: 0xffffff, borde: AZ, tinta: '#2b5fd6' });
      this.ls = PM.letrero([.85, 1.78, .9], 'SIN GAS', { w: .8, h: .3, hilos: false, color: 0xffffff, borde: RO, tinta: '#c0392b' });
      this.mg = Array.from({ length: 9 }, (_, i) => { const q = PM.papita([.85, .1, 1.0], .35 + (i % 3) * .08); q.vx = (i - 4) * .16; q.vy = 1.2 + (i % 4) * .35; return q; }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('colchón') - .1, tsn = c.w('sin') - .1, tm = c.w('migajas') - .1;
      A.parpadea(this.p, t + .4, .2); respira(this.p, t);
      // cae la bolsa con gas y rebota (se aplasta y se recupera)
      const ca = (t0, d) => { const k = cl((t - t0) / d); return k * k; };
      const t1 = .15, k1 = ca(t1, .55), reb = t > t1 + .55 ? Math.abs(Math.sin((t - t1 - .55) * 7)) * .45 * Math.exp(-(t - t1 - .55) * 2.2) : 0;
      this.a.visible = t > t1; this.a.position.y = lerp(6.5, .02, k1) + reb; const sq = t > t1 + .55 ? Math.exp(-(t - t1 - .55) * 5) * Math.cos((t - t1 - .55) * 14) : 0;
      this.a.infla(1 - .25 * Math.max(0, sq)); this.a.rotation.z = Math.sin(t * 5) * .04 * (1 - k1 * .5);
      // cae la bolsa aplastada: ¡paf!, y salen migajas
      const k2 = ca(tsn, .5); this.s.visible = t > tsn; this.s.position.y = lerp(6.5, .02, k2); this.s.rotation.z = (1 - k2) * .3;
      this.mg.forEach((q, i) => { const dt = t - tm + .1; q.visible = dt > 0; if (dt > 0) { const yy = .25 + q.vy * dt - 4.5 * dt * dt; q.position.set(.85 + q.vx * Math.min(dt, .55) * 1.6, Math.max(.06 + (i % 3) * .02, yy), 1.0); q.rotation.z = dt * (4 + i); } });
      this.la.scale.setScalar(pop(t, t1 + .55, .3)); this.ls.scale.setScalar(pop(t, tsn + .5, .3));
      const kw = ease(cl((t - tm) / .25)); A.preocupa(this.p, kw); this.p.boca(t > tm ? 'apretada' : (t > tc + .3 ? 'feliz' : 'abierta'));
      A.ladea(this.p, t < tsn ? .2 : .2 * kw, t < tsn ? -1 : 1); if (t < tm) habla(this.p, t);
      if (t > t1 + .55) c.ev('pop', t1 + .55, .4); if (t > tsn + .5) c.ev('impact', tsn + .5, .5); if (t > tm) c.ev('whoosh', tm, .4);
      CAM(lt, .3);
      if (t > tm) etiqueta('¡MIGAJAS!', [.6, 2.45, 1.3], lt - tm, 52, '#ff6b5b', true);
      else if (t > tc) etiqueta('¡COLCHÓN!', [-.6, 2.45, 1.3], lt - tc, 52, '#ffffff', true);
      rotulo('Y sirve de colchón:', 'sin gas, puras migajas', lt - .05, RY);
    }
  });

  // ---------- 5 · sorpresa: el aire que respiras también es casi todo nitrógeno (8 de cada 10) ----------
  escena('sorpresa', {
    setup() { diorama();
      this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'feliz', mira: 0, escala: .72 });
      const pos = [[-1.05, .55], [-1.15, 1.25], [-.8, 1.85], [-.25, 2.12], [.32, 2.1], [.85, 1.85], [1.15, 1.25], [1.05, .55], [-.55, .2], [.6, .25]];
      // 8 azules (nitrógeno) y 2 rojas (oxígeno)
      this.gs = pos.map(([x, y], i) => { const N = i !== 2 && i !== 6; const g = gas([x, y, .9], N ? 'N' : 'O', 1.0); g.N = N; g.p0 = [x, y]; return g; });
      this.ns = this.gs.filter(g => g.N); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('aire') - .1, tr = c.w('respiras') - .1, tn = c.w('nitrógeno') - .1, t8 = c.w('ocho') - .1, td = c.w('diez');
      A.parpadea(this.p, t + .9, .5); respira(this.p, t);
      this.gs.forEach((g, i) => { g.scale.setScalar(pop(t, ta + i * .06, .3)); g.update(t, i);
        // al respirar se acercan un poco hacia la nariz y regresan
        const kr = Math.sin(cl((t - tr) / 1.0) * Math.PI) * .25; g.position.x = g.p0[0] * (1 - kr) + Math.sin(t * 1.4 + i * 2) * .04; g.position.y = g.p0[1] + (1.25 - g.p0[1]) * kr + Math.sin(t * 1.9 + i) * .04; });
      // cuenta las azules: brincan una por una
      const k = 8 * cl((t - t8) / Math.max(.4, td - t8)); this.ns.forEach((g, i) => { if (k > i) g.position.y += Math.max(0, Math.sin(cl((t - t8 - i * (td - t8) / 8) / .3) * Math.PI)) * .15; });
      // inhala hondo (se infla el pecho) y luego ¡sorpresa!
      const ki = Math.sin(cl((t - tr) / 1.0) * Math.PI); this.p.scale.y = this.p.es * (1 + .05 * ki); this.p.boca(t > tn ? 'abierta' : (ki > .2 ? 'apretada' : 'feliz'));
      A.ladea(this.p, t > tn ? .3 : 0, 1); A.preocupa(this.p, t > tn ? .3 : 0); if (t < tr || t > tn) habla(this.p, t);
      const br = this.p.brazos; const ks = ease(cl((t - tn) / .3)); br[0].rotation.z = br[0].r0 - 1.0 * ks; br[1].rotation.z = br[1].r0 + 1.0 * ks;
      if (t > ta) c.ev('pop', ta, .5); if (t > tr) c.ev('whoosh', tr, .5); if (t > tn) c.ev('ding', tn, .4); if (t > t8) c.ev('pop', t8, .5);
      CAM(lt, .3);
      if (t > t8 - .1) etiqueta('8 DE CADA 10', [0, 2.55, 1.3], lt - t8 + .1, 52, '#ffffff', true);
      else if (t > tn) etiqueta('¡TAMBIÉN NITRÓGENO!', [0, 2.55, 1.3], lt - tn, 42, '#ffc83d', true);
      rotulo('El aire que respiras', 'es casi todo nitrógeno', lt - .05, RY);
    }
  });

  // ---------- 6 · sierra o avión: la bolsa se infla como globo (afuera el aire empuja menos) ----------
  escena('globo', {
    setup() { diorama();
      this.m = group([.75, -.05, -.4]);
      PM.pz(F.poly([[-1.3, 0], [-.1, 2.1], [.15, 1.85], [.35, 2.0], [1.4, 0]]), 0x8a7f9e, [0, 0, 0], this.m, { tinta: .02, papel: .07 });
      PM.det(F.poly([[-.38, 1.62], [-.1, 2.1], [.15, 1.85], [.35, 2.0], [.62, 1.6], [.3, 1.5], [.1, 1.62], [-.12, 1.48]]), 0xffffff, [0, 0, .02], this.m);
      this.av = PM.estelaAvion([-2.4, 2.05, -.2], { escala: .45, largo: 1.6, n: 18 });
      this.b = PM.bolsaPapitas([-.5, .02, .8], { w: .95, h: 1.3 });
      this.p = PM.chibi([1.0, .02, .5], { logo: true, boca: 'abierta', mira: -1, escala: .58 });
      this.fs = [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2 + .3; const f = PM.flechaAire([0, 0, 1.05], null, 1.6); f.a = a; f.rotation.z = a + Math.PI; return f; }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sierra') - .15, tv = c.w('avión') - .15, ti = c.w('infla') - .1, ta = c.w('allá') - .1, te = c.w('empuja') - .1;
      A.parpadea(this.p, t + .2, .3); respira(this.p, t);
      this.m.scale.setScalar(pop(t, ts, .45));
      const kv = cl((t - tv) / 2.4); this.av.position.x = lerp(-2.4, 1.9, kv); this.av.position.y = 2.05 + kv * .2; this.av.update(t, kv, .25, 0); this.av.visible = t > tv;
      const kf = ease(cl((t - ti) / .9)); const inf = 1 + .5 * kf + .02 * Math.sin(t * 6) * kf; this.b.infla(inf); this.b.rotation.z = Math.sin(t * 2) * .03;
      // flechas de presión de afuera: grandes y luego chiquitas
      const kp = ease(cl((t - ta) / .9)), cy = .02 + this.b.alto / 2, R = .9 + .25 * kf;
      this.fs.forEach((f, i) => { f.position.set(-.5 + Math.cos(f.a) * R * .78, cy + Math.sin(f.a) * R, 1.05); const s = lerp(1.6, .55, kp) * (1 + .06 * Math.sin(t * 8 + i)); f.scale.setScalar(t < ts + .2 ? .001 : s); });
      const kx = ease(cl((t - ti) / .3)); A.preocupa(this.p, kx * .4); A.ladea(this.p, .25 * kx, -1); this.p.boca(t > te + .5 ? 'feliz' : 'abierta'); habla(this.p, t);
      const br = this.p.brazos[0], kb = ease(cl((t - ti) / .3)); br.rotation.z = br.r0 - lerp(.1, 1.4, kb);
      if (t > ts) c.ev('pop', ts, .4); if (t > tv) c.ev('whoosh', tv, .6); if (t > ti) c.ev('whoosh', ti, .5); if (t > te) c.ev('pop', te, .4);
      CAM(lt, .3);
      if (t > te) etiqueta('AFUERA EMPUJA MENOS', [0, 2.55, 1.3], lt - te, 40, '#ffffff', true);
      else if (t > ti) etiqueta('¡SE INFLA!', [-.4, 2.55, 1.3], lt - ti, 52, '#ffc83d', true);
      rotulo('En la sierra o en avión', 'la bolsa se infla', lt - .05, RY);
    }
  });

  // ---------- 7 · ojo: el paquete promete gramos (báscula y lupa) ----------
  escena('gramos', {
    setup() { cocina();
      this.bs = group([-.45, .02, .7]);
      PM.pz(F.rect(1.25, .3, .06), 0xe9eef5, [0, .15, 0], this.bs, { tinta: .016, papel: .05 }); PM.pz(F.rect(1.35, .06, .04), 0x9aa0b4, [0, .33, .01], this.bs, { tinta: .01, papel: .03 });
      this.dg = PM.letrero([0, .15, .05], '0 g', { w: .52, h: .22, hilos: false, color: 0xd8ffe2, borde: 0x2b2f4a, tinta: '#1f6b3a' }, this.bs);
      this.d45 = PM.letrero([0, .15, .06], '45 g', { w: .52, h: .22, hilos: false, color: 0xd8ffe2, borde: 0x2b2f4a, tinta: '#1f6b3a' }, this.bs);
      this.b = PM.bolsaPapitas([-.45, .38, .72], { w: .9, h: 1.25 });
      this.lu = PM.lupa([.3, 1.92, 1.1], .52, { fondo: 0xffc83d });
      PM.letrero([0, .17, 0], 'CONTENIDO NETO', { w: .86, h: .2, hilos: false, color: 0xffc83d, borde: 0xffc83d, tinta: '#7a3a10' }, this.lu.dentro);
      PM.letrero([0, -.12, 0], '45 g', { w: .7, h: .36, hilos: false, color: 0xffffff, borde: 0xe8283c, tinta: '#c0392b' }, this.lu.dentro);
      this.p = PM.chibi([1.18, .02, .3], { logo: true, boca: 'abierta', mira: -1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('paquete') - .1, tp = c.w('promete') - .15, tg = c.w('gramos') - .1, tl = c.w('llena') - .1;
      A.parpadea(this.p, t + 1.0, .3); respira(this.p, t);
      const kb = eout(cl((t - .05) / .35)); this.b.position.y = lerp(1.6, .38, kb); this.b.scale.setScalar(1 + .04 * Math.max(0, Math.sin((t - .4) * 12)) * Math.exp(-(t - .4) * 4) * (t > .4));
      this.d45.visible = t > .55; this.dg.visible = t <= .55;
      this.lu.scale.setScalar(pop(t, tp, .4)); this.lu.rotation.z = Math.sin(t * 2.2) * .04;
      const br = this.p.brazos[0], kk = ease(cl((t - tp) / .3)); br.rotation.z = br.r0 - lerp(.1, 2.0, kk) + Math.sin(t * 4) * .05 * kk;
      A.ladea(this.p, t > tl ? .25 : 0, -1); this.p.boca(t > tl + .4 ? 'feliz' : 'abierta'); habla(this.p, t);
      if (t > .4) c.ev('pop', .4, .4); if (t > tp) c.ev('whoosh', tp, .4); if (t > tg) c.ev('ding', tg, .4); if (t > tl) c.ev('pop', tl, .4);
      CAM(lt, .3);
      if (t > tl) etiqueta('NO QUÉ TAN LLENA', [0, 2.55, 1.3], lt - tl, 44, '#ffffff', true);
      else if (t > tg) etiqueta('¡GRAMOS!', [0, 2.55, 1.3], lt - tg, 54, '#ffc83d', true);
      rotulo('Ojo: promete gramos,', 'no qué tan llena viene', lt - .05, RY);
    }
  });

  // ---------- 8 · remate A o B: ¿la cierras con pinza o te la acabas de una? ----------
  escena('remate', {
    setup() { cocina();
      this.p = PM.chibi([0, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'CON PINZA', AZ, '#2b5fd6'], [1, 'DE UNA', 0xffb22e, '#b8692e']].map(([i, a, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], a, { w: 1.25, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        if (i === 0) { const bb = PM.bolsaPapitas([0, .26, .02], { w: .38, h: .5 }, L); bb.abre(0); h.ic = pinza([0, .74, .05], .5, L); h.ic.rotation.z = .2; }
        else { const bb = PM.bolsaPapitas([0, .26, .02], { w: .42, h: .5, infla: .1 }, L); bb.abre(1); h.ic = bb; }
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('pinza') - .25, tb = c.w('acabas') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; h.ic.rotation.z = (i ? 0 : .2) + Math.sin(t * 6 + i) * .12; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿La cierras con pinza', 'o te la acabas de una?', lt - .05, RY);
    }
  });
  P.cierre();
}
