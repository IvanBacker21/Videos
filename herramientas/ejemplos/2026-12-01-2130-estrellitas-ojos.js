// Short 1-dic 21:30 · CARTULINA CHIBI · SHORT LARGO: ¿por qué ves lucecitas de colores cuando te tallas los ojos?
// Fosfenos: luz que se "ve" sin que entre luz. La presión al tallar/apretar el ojo estimula mecánicamente las células de la retina, que
// mandan señal por el nervio óptico; el cerebro solo sabe interpretar esa señal como luz. Sorpresa: desde Apolo 11 los astronautas reportan
// destellos con los ojos cerrados, causados por rayos cósmicos (partículas de alta energía) que atraviesan el ojo. Advertencia: tallarse
// fuerte y seguido puede lastimar la córnea. Fuentes: Cleveland Clinic (Phosphenes), Ohio State Wexner, Duke Eye Center, NASA, Universe Today.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-01-2130-estrellitas-ojos.json OUT ../ejemplos/2026-12-01-2130-estrellitas-ojos.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, ESP = 0x232a63, ROJO = 0xff4d5e, MORADO = 0x7b5cff;
  const luz = () => luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
  const recamara = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.cuarto({ ventana: [-1.0, 2.05], abierta: 1 }); luz(); };
  const espacio = () => { ambiente({ top: ESP, bottom: ESP, fog: ESP, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const n = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.4, radio: 6 }); return n; };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const S = (o, k) => o.scale.setScalar(Math.max(.001, k));
  const cierraOjos = (p, k = .1) => p.head.ojos.forEach(e => e.scale.y = k);
  // se talla los ojos: k 0..1 (brazos suben a la cara, por delante), vel = qué tan rápido talla, amp = qué tan fuerte
  const frota = (p, t, k, vel = 14, amp = .1) => p.brazos.forEach((b, i) => { const s = i ? 1 : -1;
    b.rotation.z = lerp(b.r0, s * (3.22 + amp * Math.sin(t * vel + i * 1.7)), k); b.scale.y = 1 + .3 * k; b.position.z = k > .35 ? .16 : -.012; });

  // ---------- 1 · gancho: recién despierto se talla los ojos… y se llena todo de lucecitas ----------
  escena('gancho', {
    setup() { recamara(); this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'abierta', escala: .86 });
      this.fo = PM.fosfenos([0, 1.2, .8], { w: 4.2, h: 7.5, velo: .55 }); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('lucecitas') - .1, tt = c.w('tallas') - .1;
      const p = this.p, kf = ease(cl((t - .2) / .3));
      A.parpadea(p, t + .5, .3); frota(p, t, kf); if (t > .42) cierraOjos(p);
      p.boca(t > tl ? 'feliz' : 'abierta'); A.ladea(p, t > tl ? .25 + .08 * Math.sin(t * 3) : 0, 1); p.position.y = .02 + Math.abs(Math.sin(t * 2.4)) * .015;
      this.fo.update(t, ease(cl((t - tl) / .45)), 'colores');
      c.ev('whoosh', .2, .3); if (t > tl) c.ev('pop', tl, .5); if (t > tt) c.ev('ding', tt, .4);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      if (t > tl) etiqueta('¿LUCECITAS?', [0, 2.5, .95], lt - tl, 54, '#fff2a8', true);
      rotulo('¿Por qué ves', 'lucecitas al tallarte?', lt - .05, RY);
    }
  });

  // ---------- 2 · se llaman fosfenos: los ves con los ojos cerrados… y no entra nada de luz ----------
  escena('nombre', {
    setup() { recamara(); this.p = PM.chibi([-.6, .02, .3], { logo: true, boca: 'feliz', escala: .78 });
      const nb = this.nb = group([.6, 1.95, .4]);
      PM.pz(F.nube(.62), 0xffffff, [0, 0, -.02], nb, { tinta: .016, papel: .05 });
      for (const [x, y, r] of [[-.3, -.36, .07], [-.42, -.5, .045]]) PM.pz(F.circ(r), 0xffffff, [x, y, 0], nb, { tinta: .012, papel: .04 });
      this.fo = PM.fosfenos([0, .02, .03], { w: .8, h: .42, velo: 0, n: 5, puntos: 12 }, nb); this.fo.scale.setScalar(.95);
      const fq = this.fq = group([.62, .55, .5]); this.foco = PM.foco([0, 0, 0], .24, fq);
      for (const a of [.75, -.75]) PM.pz(F.rect(.075, .72, .02), ROJO, [0, .04, .06], fq, { tinta: .012, papel: false, rot: a }); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('fosfenos') - .15, tce = c.w('cerrados') - .1, tn = c.w('nada') - .1;
      const p = this.p; A.parpadea(p, t, 0); cierraOjos(p); p.position.y = .02 + Math.sin(t * 2) * .012; A.ladea(p, .15 + .06 * Math.sin(t * 1.6), 1);
      p.boca(t > tn ? 'abierta' : 'feliz'); A.preocupa(p, 0);
      S(this.nb, 1.8 * pop(t, .05, .4)); this.nb.rotation.z = Math.sin(t * 1.5) * .03; this.fo.update(t, 1, 'colores');
      S(this.fq, pop(t, tn, .35)); this.fq.rotation.z = Math.sin(t * 2.5) * .06; this.foco.prende(0, t);
      c.ev('pop', .05, .4); if (t > tf) c.ev('ding', tf, .5); if (t > tce) c.ev('whoosh', tce, .3); if (t > tn) c.ev('pop', tn, .6);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tf) etiqueta('FOSFENOS', [-.55, 2.55, .9], lt - tf, 56, '#ffffff', true);
      if (t > tn) etiqueta('CERO LUZ', [.62, -.05, .9], lt - tn, 44, '#ff5b5b', true);
      rotulo(t < tn ? 'Se llaman' : 'Sin que entre', t < tn ? 'fosfenos' : 'nada de luz', lt - (t < tn ? .05 : tn), RY);
    }
  });

  // ---------- 3 · corte del ojo: un dedo aprieta y la retina del fondo se "ondula" y se prende ----------
  escena('presion', {
    setup() { recamara(); PM.pz(F.rect(30, 30, 0), 0xfbe6cf, [0, 8, -1.2], null, { tinta: false, papel: false });
      const R = .9; this.R = R; this.ojo = PM.ojoCorte([.08, 1.15, 0], { r: R, largo: .3 });
      const de = this.dedo = group([-1.6, 1.15, .25]); const piel = 0xe8b48c;
      PM.pz(F.rect(1.3, .3, .04), piel, [-.6, 0, 0], de, { tinta: .016, papel: .05 }); PM.pz(F.circ(.15), piel, [.05, 0, .01], de, { tinta: .016, papel: .05 });
      PM.det(F.elipse(.09, .1), 0xffd6c8, [.0, .06, .04], de); for (const x of [-.35, -.42]) PM.det(F.arco(.08, .018, 2.4, 3.9), 0xc98f6a, [x, 0, .04], de);
      this.onda = Array.from({ length: 15 }, (_, i) => { const a = -1.15 + i * (2.3 / 14), d = PM.det(i % 3 ? F.circ(.045) : F.estrella(4, .08, .025), [0xff5bd0, 0x5bd6ff, 0xffe066, 0x7bff8a, 0xb07bff][i % 5], [0, 0, .06], this.ojo); d.a = a; return d; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('apretar') - .15, tp = c.w('presión') - .1, te = c.w('empuja') - .1, tr = c.w('retina') - .1, tfo = c.w('fondo') - .15, ts = c.w('siente') - .1, R = this.R;
      const kin = ease(cl((t - ta + .1) / .4)), kp = ease(cl((t - te) / .35)), emp = kp * (.05 + .04 * Math.sin(t * 9));
      this.dedo.position.x = lerp(-1.85, -.92, kin) + emp; this.ojo.scale.x = 1 - .05 * kp - .03 * kp * Math.sin(t * 9);
      this.ojo.update(t, { pupila: .55, venas: t > tfo ? 1 : 0 });
      const ko = kp, br = ease(cl((t - ts) / .4));
      this.onda.forEach((d, i) => { const r = R * (.78 + .045 * Math.sin(d.a * 7 + t * 9) * ko); d.position.set(Math.cos(d.a) * r, Math.sin(d.a) * r, .06);
        d.visible = ko > .03; S(d, ko * (.8 + .4 * Math.abs(Math.sin(t * 6 + i)) + br * .4)); });
      c.ev('whoosh', ta, .4); if (t > te) c.ev('pop', te, .5); if (t > tr) c.ev('ding', tr, .4); if (t > ts) c.ev('ding', ts, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tp && t < tr) etiqueta('PRESIÓN', [-.95, 1.75, .9], lt - tp, 42, '#ffffff', true);
      if (t > tr) etiqueta('RETINA', [.7, 2.42, .9], lt - tr, 50, '#ff5bd0', true);
      rotulo(t < tfo ? 'La presión empuja' : 'La capita del fondo', t < tfo ? 'la retina' : 'que siente la luz', lt - (t < tfo ? .05 : tfo), RY);
    }
  });

  // ---------- 4 · las células se prenden, mandan chispas por el nervio óptico… y el cerebro solo tiene un botón: LUZ ----------
  escena('cerebro', {
    setup() { recamara(); PM.pz(F.rect(30, 30, 0), 0xfbe6cf, [0, 8, -1.2], null, { tinta: false, papel: false });
      PM.pz(F.rect(.56, 2.0, .04), 0xff9fb0, [-1.0, 1.2, -.05], null, { tinta: .016, papel: .05 });
      this.cel = [.45, .9, 1.35, 1.8].map((y, i) => { const h = PM.pz(F.circ(.24), 0xfff2a0, [-1.0, y, .0], null, { tinta: false, papel: false }); h.visible = false;
        const a = PM.astro([-1.0, y, .05], .17, 0xb07bff, { cara: true }); a.halo = h; a.i = i; return a; });
      this.ne = PM.nervio([[-.78, 1.15], [-.35, .95], [.0, 1.2], [.22, 1.5]], { n: 3, ancho: .08 });
      this.ce = PM.cerebro([.72, 1.62, 0], .44, {});
      const bt = this.bt = group([.72, .55, .3]); PM.pz(F.rect(.82, .16, .04), 0x9aa0b4, [0, -.16, -.02], bt, { tinta: .014, papel: .04 });
      this.bl = PM.letrero([0, .03, .02], 'LUZ', { w: .66, h: .3, hilos: false, color: ROJO, borde: 0xb02030, tinta: '#ffffff' }, bt);
      this.fo = PM.foco([.72, 2.36, .2], .17); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('células') - .1, tac = c.w('activan') - .1, tn = c.w('nervio') - .15, tav = c.w('avisan') - .1, tcb = c.w('cerebro') - .1, tso = c.w('solo') - .1, tl = c.w('luz') - .1;
      this.cel.forEach(a => { const k = ease(cl((t - tac - a.i * .08) / .25)); A.parpadea(a, t + a.i * .7, a.i * .4); a.cara(k > .5 ? 'feliz' : 'abierta');
        a.halo.visible = k > .05; S(a.halo, k * (1 + .12 * Math.sin(t * 8 + a.i))); a.position.x = -1.0 + (k > .5 ? Math.sin(t * 20 + a.i) * .012 : 0); });
      const kn = ease(cl((t - tn) / .3)); this.ne.pulso(t, kn, 1.1); this.ne.brilla(kn);
      A.parpadea(this.ce, t + 1.2, .3); this.ce.cara(t > tl ? 'feliz' : t > tcb ? 'abierta' : 'feliz'); this.ce.position.y = 1.62 + Math.sin(t * 2) * .02;
      if (t > tav) this.ce.scale.setScalar(1 + .05 * Math.sin(cl((t - tav) / .4) * Math.PI));
      S(this.bt, pop(t, tso, .35)); this.bt.scale.y = Math.max(.001, pop(t, tso, .35) * (t > tl && t < tl + .25 ? .75 : 1));
      S(this.fo, pop(t, tl, .3)); this.fo.prende(t > tl + .1 ? 1 : 0, t);
      if (t > tc) c.ev('pop', tc, .3); if (t > tac) c.ev('ding', tac, .4); if (t > tn) c.ev('whoosh', tn, .5); if (t > tso) c.ev('pop', tso, .5); if (t > tl) c.ev('ding', tl, .6);
      const k = ease(cl(lt / 6)); cam([lerp(-.1, 0, k), 1.2, lerp(10.4, 10.1, k)], [lerp(-.1, 0, k), 1.15, 0], 34);
      if (t > tc && t < tso) etiqueta('CÉLULAS', [-.85, 2.5, .9], lt - tc, 42, '#ffffff', true);
      if (t > tn && t < tso) etiqueta('NERVIO ÓPTICO', [.05, -.2, .9], lt - tn, 42, '#ffc83d', true);
      rotulo(t < tcb ? 'Las células avisan' : 'El cerebro solo', t < tcb ? 'por el nervio óptico' : 'lo lee como luz', lt - (t < tcb ? .05 : tcb), RY);
    }
  });

  // ---------- 5 · SORPRESA: astronauta dormido con los ojos cerrados… ¡y ve destellos! ----------
  escena('sorpresa', {
    setup() { this.n = espacio();
      this.p = PM.chibi([.05, .9, .3], { logo: true, boca: 'feliz', escala: .62 }); this.ca = PM.cascoAstronauta(this.p);
      this.z = P.zzz([.55, 2.0, .5]); this.z.scale.setScalar(.6);
      this.fl = PM.fosfenos([.12, 1.92, .75], { w: .01, h: .01, velo: 0, n: 0, puntos: 0 }); },
    update(lt, c) {
      const t = tw(lt), tco = c.w('cósmico') - .15, tas = c.w('astronautas') - .1, td = c.w('destellos') - .1, tce = c.w('cerrados') - .1;
      const p = this.p; this.n.update?.(t); this.ca.aparece(1); this.ca.foco(t);
      p.position.set(.05 + Math.sin(t * .9) * .05, .9 + Math.sin(t * 1.4) * .07, .3); p.rotation.z = -.25 + Math.sin(t * .8) * .08;
      A.parpadea(p, t, 0); cierraOjos(p); p.boca(t > td ? 'abierta' : 'feliz'); A.preocupa(p, t > td ? .3 : 0);
      p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (.6 + .12 * Math.sin(t * 2 + i)); });
      this.z.update(t, t < td ? 1 : Math.max(0, 1 - (t - td) * 3));
      const fz = [td, td + .9, td + 1.6].reduce((m, t0) => Math.max(m, t > t0 ? Math.max(0, Math.sin(cl((t - t0) / .4) * Math.PI)) : 0), 0);
      this.fl.destello(fz * .55); this.fl.position.set(p.position.x + .08, p.position.y + 1.0, .75);
      c.ev('whoosh', .05, .4); if (t > tco) c.ev('ding', tco, .4); if (t > td) c.ev('pop', td, .5); if (t > td + .9) c.ev('pop', td + .9, .4); if (t > td + 1.6) c.ev('pop', td + 1.6, .4);
      cam([0, 1.2, lerp(10.4, 9.6, ease(cl(lt / 4.4)))], [0, 1.3, 0], 34);
      if (t > tco && t < td) etiqueta('¡LO MÁS CÓSMICO!', [0, 2.6, .9], lt - tco, 44, '#fff2a8', true);
      if (t > td) etiqueta('¡DESTELLOS!', [0, 2.6, .9], lt - td, 54, '#ffffff', true);
      rotulo(t < td ? 'Los astronautas' : 'Ven destellos con', t < td ? 'cierran los ojos…' : 'los ojos cerrados', lt - (t < td ? .05 : td), RY);
    }
  });

  // ---------- 6 · rayos cósmicos que les atraviesan el ojo; lo contaron desde los viajes a la Luna ----------
  escena('rayos', {
    setup() { this.n = espacio();
      this.p = PM.chibi([.4, -.35, .3], { logo: true, boca: 'abierta', escala: 1.0 }); this.ca = PM.cascoAstronauta(this.p);
      this.ry = [0, 1, 2].map(i => { const g = group([0, 0, .7]); PM.pz(F.rect(.9, .05, .01), 0xfff2a0, [-.45, 0, 0], g, { tinta: false, papel: false });
        PM.pz(F.rect(.5, .025, .01), 0xffffff, [-.25, 0, .01], g, { tinta: false, papel: false }); PM.pz(F.estrella(4, .13, .04), 0xffffff, [0, 0, .02], g, { tinta: .01, papel: false });
        g.t0 = i * .85; g.y = 1.32 + (i - 1) * .06; g.a = (i - 1) * .12; g.rotation.z = g.a; return g; });
      this.fl = PM.fosfenos([.57, 1.28, .75], { w: .01, h: .01, velo: 0, n: 0, puntos: 0 });
      this.lu = PM.luna([-.95, 2.15, -.3], .28, { cielo: ESP });
      const co = this.co = group([-.35, 2.05, .3]); PM.pz(F.rect(.16, .42, .03), 0xf4f6fb, [0, 0, 0], co, { tinta: .014, papel: .04 });
      PM.pz(F.poly([[-.08, .21], [.08, .21], [0, .38]]), ROJO, [0, 0, .01], co, { tinta: .012, papel: .04 }); PM.det(F.circ(.045), 0x5bd6ff, [0, .06, .03], co);
      for (const sx of [-1, 1]) PM.pz(F.poly([[0, -.08], [sx * .15, -.24], [0, -.21]]), ROJO, [sx * .07, 0, -.01], co, { tinta: .012, papel: false });
      this.fu = PM.pz(F.gota(.08), 0xffa53d, [0, -.32, -.02], co, { tinta: .01, papel: false }); this.fu.rotation.z = Math.PI; },
    update(lt, c) {
      const t = tw(lt), trc = c.w('rayos') - .15, tat = c.w('atraviesan') - .1, tde = c.w('desde') - .1, tv = c.w('viajes') - .1, tL = c.w('Luna') - .1;
      const p = this.p; this.n.update?.(t); this.ca.aparece(1); this.ca.foco(t);
      p.position.set(.4 + Math.sin(t * .9) * .03, -.35 + Math.sin(t * 1.3) * .04, .3); p.rotation.z = Math.sin(t * .7) * .04;
      A.parpadea(p, t, 0); cierraOjos(p); p.boca(t > tde ? 'feliz' : 'abierta'); A.preocupa(p, t > tat && t < tde ? .4 : 0);
      p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (.5 + .1 * Math.sin(t * 2 + i)); });
      let fz = 0; const ex = .57;
      this.ry.forEach(g => { const u = (t - trc - g.t0) / 1.0, on = u > 0 && t < tde + .5; g.visible = on; if (!on) return; const uu = u % 1.0 + (u > 1 ? 0 : 0);
        const x = lerp(-1.9, 2.2, uu); g.position.set(x, g.y + (x - ex) * Math.tan(g.a), .7); fz = Math.max(fz, Math.max(0, 1 - Math.abs(x - ex) / .35)); });
      this.fl.destello(fz * .6);
      S(this.lu, pop(t, tv - .1, .4)); const kc = pop(t, tL - .2, .4); S(this.co, kc * .9);
      this.co.position.set(-.35 + ease(cl((t - tL) / 1.2)) * .25, 1.95 + ease(cl((t - tL) / 1.2)) * .25, .3); this.co.rotation.z = -.5; this.fu.scale.y = 1 + .3 * Math.sin(t * 20);
      c.ev('whoosh', trc, .4); if (t > tat) c.ev('pop', tat, .4); if (t > tv) c.ev('pop', tv, .5); if (t > tL) c.ev('whoosh', tL, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > trc && t < tde) etiqueta('RAYOS CÓSMICOS', [0, 2.6, .9], lt - trc, 46, '#fff2a8', true);
      rotulo(t < tde ? 'Rayos cósmicos que' : 'Lo contaron desde', t < tde ? 'les cruzan el ojo' : 'los viajes a la Luna', lt - (t < tde ? .05 : tde), RY);
    }
  });

  // ---------- 7 · ¡alto! no te talles fuerte ni seguido: puedes lastimar la córnea ----------
  escena('truco', {
    setup() { recamara(); this.p = PM.chibi([-.5, .02, .3], { logo: true, boca: 'apretada', escala: .82 });
      const al = this.al = group([.72, 1.55, .4]); const oct = r => F.poly(Array.from({ length: 8 }, (_, i) => { const a = (i + .5) / 8 * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r]; }));
      PM.pz(F.rect(.06, 1.0, .02), 0x9aa0b4, [0, -.6, -.03], al, { tinta: .012, papel: .03 });
      PM.pz(oct(.38), 0xffffff, [0, 0, 0], al, { tinta: .016, papel: .05 }); PM.pz(oct(.34), 0xe0283c, [0, 0, .01], al, { tinta: false, papel: .04 });
      PM.letrero([0, 0, .03], 'ALTO', { w: .64, h: .27, hilos: false, color: 0xe0283c, borde: 0xe0283c, tinta: '#ffffff' }, al);
      const oj = this.oj = group([.72, 1.55, .45]); this.ojo = PM.ojoCorte([0, 0, 0], { vista: 'frente', r: .42 }, oj);
      const cu = this.cu = group([.05, -.02, .12], oj); cu.rotation.z = .55;
      PM.pz(F.rect(.95, .24, .02), 0xf2c79a, [0, 0, 0], cu, { tinta: .014, papel: .05 }); PM.det(F.rect(.3, .17, .01), 0xffe9d2, [0, 0, .02], cu);
      for (const x of [-.36, -.28, .28, .36]) for (const y of [-.05, .05]) PM.det(F.circ(.012), 0xd9a477, [x, y, .02], cu); },
    update(lt, c) {
      const t = tw(lt), tno = c.w('no') - .15, tta = c.w('talles') - .1, tpu = c.w('puedes') - .2, tla = c.w('lastimar') - .1, tco = c.w('córnea') - .1;
      const p = this.p, kf = t < tpu ? ease(cl(t / .25)) : 1 - ease(cl((t - tpu) / .3));
      A.parpadea(p, t + .7, .4); frota(p, t, kf, t > tta ? 26 : 14, t > tta ? .2 : .1); if (kf > .3) cierraOjos(p);
      p.boca(t > tpu ? 'abierta' : 'apretada'); A.preocupa(p, t > tpu ? .9 : .3); if (t > tta && t < tpu) A.tiembla(p, t, .4, -.5);
      const ka = pop(t, tno, .35) * (1 - ease(cl((t - tpu + .15) / .3))); S(this.al, ka); this.al.visible = ka > .01; this.al.rotation.z = Math.sin(t * 6) * .06;
      const ko = pop(t, tpu, .35); S(this.oj, ko); this.oj.visible = t > tpu; this.ojo.update(t, { pupila: .6, parpado: t > tla ? .3 : 0 });
      S(this.cu, pop(t, tla, .35));
      if (t > tno) c.ev('pop', tno, .5); if (t > tta) c.ev('whoosh', tta, .4); if (t > tpu) c.ev('pop', tpu, .4); if (t > tla) c.ev('pop', tla, .5); if (t > tco) c.ev('ding', tco, .4);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tco) etiqueta('CÓRNEA', [.72, 2.4, .9], lt - tco, 46, '#ffffff', true);
      rotulo(t < tpu ? 'No te talles' : 'Puedes lastimar', t < tpu ? 'fuerte ni seguido' : 'la córnea', lt - (t < tpu ? .05 : tpu), RY);
    }
  });

  // ---------- 8 · remate A o B: ¿ves colores o puros puntitos? ----------
  escena('remate', {
    setup() { recamara(); this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'abierta', escala: .8 });
      this.ls = [[0, 'COLORES', 0xff5bd0, '#b0237f'], [1, 'PUNTITOS', 0x3d6bff, '#2a3f99']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .62, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('colores') - .2, tb = c.w('puntitos') - .2;
      A.parpadea(this.p, t + 1.1, .4); this.p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .5 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .5 * k + Math.sin(t * 3 + i * 2) * .04; });
      A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, t < tb ? -1 : 1); A.preocupa(this.p, t > tb ? .5 : 0);
      this.p.boca(t > tb + .3 ? 'feliz' : t > ta ? 'abierta' : 'abierta');
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Ves colores', 'o puros puntitos?', lt - .05, RY);
    }
  });
  P.cierre();
}
