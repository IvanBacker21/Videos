// Short 20-dic 21:30 (LARGO ~37 s + cierre) · CARTULINA CHIBI · ¿Por qué al pelar una mandarina te salpica algo que pica en los ojos?
// Los puntitos de la cáscara son glándulas de aceite esencial; al doblarla revientan y rocían gotitas. Ese aceite es casi puro limoneno
// (el olor de tus manos). Sorpresa: el limoneno disuelve el hule (látex) y truena un globo; por eso hay limpiadores cítricos desengrasantes.
// Fuentes: ChemEdX (How does orange peel pop a balloon), Sciencing (orange peel on a balloon), PBS (Will this pop a balloon?).
// Pieza nueva: PM.mandarina (cáscara con puntitos, se pela y salpica gotitas de aceite).
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, NA = 0xff8a1a;
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const mano = (p, i) => group([0, -.5, .08], p.brazos[i]);
  const posMundo = obj => { obj.updateMatrixWorld(true); const v = new THREE.Vector3(); obj.getWorldPosition(v); return v; };
  const canasta = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    [[-.2, .3, .02], [.05, .33, .03], [.28, .29, .02], [-.07, .5, .01], [.17, .5, .015]].forEach(([x, y, z], i) => PM.mandarina([x, y, z - .05], { r: .15, semilla: 3 + i }, g));
    PM.pz(F.poly([[-.48, .4], [.48, .4], [.36, 0], [-.36, 0]]), 0xb5763f, [0, 0, .06], g, { tinta: .014, papel: .05 });
    for (const y of [.1, .2, .3]) PM.det(F.rect(.8 - (.4 - y) * .3, .025, 0), 0x8a5a32, [0, y, .08], g);
    return g; };
  const estallido = (pos, r = .3, col = 0xffd640, parent = null) => { const s = PM.pz(F.estrella(10, r, r * .55), col, pos, parent, { tinta: .014, papel: .04 }); s.scale.setScalar(.001); return s; };
  const animEst = (s, t, t0, d = .45, sMax = 1) => { const q = cl((t - t0) / d); s.visible = t > t0 && q < 1; s.scale.setScalar(Math.max(.001, sMax * (.3 + .9 * q) * (q < .6 ? 1 : 1 - (q - .6) / .4))); s.rotation.z = q * .5; };

  // ---------- 1 · gancho: pela la mandarina y le salpica el ojo ----------
  escena('gancho', {
    setup() { dia();
      this.pi = PM.pinata([.78, 2.05, -.3], { r: .2, largo: .42, cuerda: 1.4 });
      this.cn = canasta([.9, .02, .3], .85);
      this.p = prota([-.38, .02, .45], .64);
      this.h = mano(this.p, 1); this.m = PM.mandarina([0, .02, .05], { r: .2, gota: 2.2 }, this.h);
      this.L = cartel([-.62, 2.42, .95], '¡AUCH!', RO, '#a3172a', .9, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tp = c.w('pelar') - .1, ts = c.w('salpica') - .1, to = c.w('ojos') - .2;
      this.pi.mece(t, .05);
      const b0 = p.brazos[0], b1 = p.brazos[1]; b0.rotation.z = b0.r0 - .3 - Math.sin(t * 3) * .04;
      b1.rotation.z = b1.r0 + 1.15 + Math.sin(t * 2.5) * .04; this.m.rotation.z = -b1.rotation.z;
      this.m.pela(ease(cl((t - tp) / .6)) * .7); this.m.salpica(t, ts, { dir: 2.35, de: [0, .17], vel: 2.3 });
      if (t > ts) c.ev('pop', ts, .4);
      const kh = t > ts + .3 ? 1 : 0;   // le llega al ojo
      A.parpadea(p, t, .9); if (kh) p.head.ojos[0].scale.y = .1;
      if (kh) p.head.ojos[1].scale.y = t % .6 < .3 ? .15 : .55;
      respira(p, t, .02); if (!kh) habla(p, t); else p.head.rotation.z = p.head.r0 + .18 + Math.sin(t * 20) * .03;
      A.preocupa(p, kh ? 1 : .2); p.boca(kh ? 'apretada' : 'abierta');
      this.L.scale.setScalar(pop(t, ts + .35)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > ts + .35) c.ev('pop', ts + .35, .45);
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Mandarina traicionera', '¿por qué pica en los ojos?', lt - .05, RY);
    }
  });

  // ---------- 2 · bolsitas: la cáscara vista con lupa ----------
  escena('bolsitas', {
    setup() { dia();
      this.m = PM.mandarina([-.95, .32, .5], { r: .26, cara: true });
      this.lu = PM.lupa([.18, 1.22, .6], .92, { fondo: NA });
      let sm = 3; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.bs = [[0, 0], [-.42, .32], [.4, .36], [-.48, -.3], [.44, -.28], [0, .58], [0, -.56], [-.16, .02]].slice(0, 7).map(([x, y], i) => {
        const g = group([x, y, .02], this.lu.dentro); const dot = PM.det(F.circ(.05), 0xd9620a, [0, 0, 0], g);
        const b = group([0, 0, .01], g); PM.pz(F.elipse(.2, .17), 0xffd23d, [0, 0, 0], b, { tinta: .014, papel: .04 });
        PM.det(F.gota(.18), 0xffb81c, [0, -.01, .012], b); PM.det(F.elipse(.05, .03), 0xffffff, [-.08, .07, .02], b, .5);
        g.dot = dot; g.b = b; g.f = rnd() * 6; return g; });
      const c0 = this.bs[0].b; this.ojos = { head: { ojos: [-1, 1].map(sx => { const e = group([sx * .065, .02, .03], c0); PM.det(F.elipse(.025, .036), 0x1f1b2e, [0, 0, 0], e); PM.det(F.circ(.01), 0xffffff, [.006, .01, .004], e); return e; }) } };
      this.L = cartel([.18, 2.44, .95], 'BOLSITAS DE ACEITE', AM, '#8a5a00', 1.75, .32); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cerca') - .2, tp = c.w('puntitos') - .2, tb = c.w('bolsitas') - .2, ta = c.w('aceite') - .2;
      A.parpadea(this.m, t, .4); this.m.cara(t > tb ? 'abierta' : 'feliz'); this.m.puntos(ease(cl((t - tp) / .4))); this.m.position.y = .32 + Math.abs(Math.sin(t * 2.6)) * .02;
      const kl = ease(cl((t - .1) / .5)); this.lu.scale.setScalar(Math.max(.001, spring(cl((t - .1) / .5), 1.3, 7))); this.lu.rotation.z = Math.sin(t * 1.3) * .03;
      this.bs.forEach((g, i) => { const k = pop(t, tb + i * .09, .4); g.b.scale.set(k * (1 + .05 * Math.sin(t * 3 + g.f)), k * (1 - .05 * Math.sin(t * 3 + g.f)), 1); g.b.visible = t > tb + i * .09; g.dot.visible = !g.b.visible;
        g.dot.scale.setScalar(1 + .4 * ease(cl((t - tp) / .3)) + .1 * Math.sin(t * 5 + i)); if (t > tb + i * .09) c.ev('pop', tb + i * .09, .25); });
      A.parpadea(this.ojos, t, 1.3);
      if (t > tp) c.ev('ding', tp, .35);
      this.L.scale.setScalar(pop(t, ta)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > ta) c.ev('pop', ta, .45);
      cam([0, 1.2, lerp(10.5, 10.05, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Mira la cáscara', 'de muy cerquita', lt - .05, RY);
    }
  });

  // ---------- 3 · salpica: al doblarla, revientan y disparan gotitas ----------
  escena('salpica', {
    setup() { dia();
      this.m = PM.mandarina([.12, 1.15, .5], { r: .62, cara: true, n: 12 });
      this.p = prota([-1.0, .02, .75], .46);
      this.st = [[-.25, .5], [.1, .55], [.35, .45]].map(([x, y]) => estallido([x, y, .1], .12, 0xfff07a, this.m));
      this.L = cartel([.0, 2.46, .95], 'LLUVIA DE GOTITAS', AZ, '#1d3fa0', 1.7, .32); },
    update(lt, c) {
      const t = tw(lt), p = this.p, td = c.w('doblarla') - .2, tr = c.w('revientan') - .1, tl = c.w('lluvia') - .15;
      const kp = ease(cl((t - td) / .7)) * .75; this.m.pela(kp); this.m.cara(t > tr ? 'abierta' : 'feliz'); A.parpadea(this.m, t, .2);
      this.m.position.y = 1.15 + Math.sin(t * 2) * .02; this.m.rotation.z = Math.sin(t * 1.6) * .03;
      const t2 = tl + .1; this.m.salpica(t, t < t2 ? tr : t2, { dir: t < t2 ? 2.0 : 1.3, de: [0, .5], vel: 2.0 });
      this.st.forEach((s, i) => animEst(s, t, tr + i * .08, .4)); if (t > tr) c.ev('pop', tr, .45); if (t > t2) c.ev('pop', t2, .4);
      A.parpadea(p, t, .6); respira(p, t, .02, 1); const kq = t > tr + .2 ? 1 : 0;
      if (kq) p.head.ojos.forEach(e => e.scale.y = .14); A.preocupa(p, kq ? .9 : .2); p.boca(kq ? 'apretada' : 'abierta'); A.ladea(p, kq ? .3 : .08 * Math.sin(t * 2), -1);
      const b0 = p.brazos[0], b1 = p.brazos[1]; b0.rotation.z = b0.r0 - lerp(.2, .9, kq) - Math.sin(t * 3) * .04; b1.rotation.z = b1.r0 + lerp(.2, .9, kq) + Math.sin(t * 3) * .04;
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tl) c.ev('pop', tl, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Revientan las bolsitas', 'y salpican aceite', lt - .05, RY);
    }
  });

  // ---------- 4 · limoneno: el aceite huele a mandarina ----------
  escena('limoneno', {
    setup() { dia();
      this.p = prota([-.38, .02, .45], .64);
      this.h = mano(this.p, 1); this.m = PM.mandarina([0, .02, .05], { r: .17 }, this.h); this.m.pela(.55);
      this.ol = PM.olor([0, 0, .1], 0xffc06a, this.h);
      this.d = PM.perroPM([.82, .02, .5], { escala: .55 });
      this.mo = PM.molecula([.75, 1.75, .7], .17, NA);
      this.L = cartel([-.25, 2.44, .95], 'LIMONENO', NA, '#9a4a00', 1.25, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tl = c.w('limoneno') - .2, tm = c.w('manos') - .2, th = c.w('huelen') - .2;
      const b0 = p.brazos[0], b1 = p.brazos[1], ks = ease(cl((t - tm) / .45));
      b0.rotation.z = b0.r0 - .25 - Math.sin(t * 3) * .04; b1.rotation.z = b1.r0 + lerp(1.0, 2.0, ks) + Math.sin(t * 2.5) * .04; this.m.rotation.z = -b1.rotation.z;
      this.ol.rotation.z = -b1.rotation.z; this.ol.update(t, t > tm - .3 ? 1 : .001, .1);
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < tm) habla(p, t); else A.ladea(p, .15 + .04 * Math.sin(t * 2), 1);
      if (t > tm + .2) p.head.ojos.forEach(e => e.scale.y = .2);   // ojitos cerrados de gusto
      p.boca(t > tm ? 'feliz' : 'abierta'); A.preocupa(p, 0);
      const d = this.d, kd = ease(cl((t - th) / .5)); A.parpadea(d, t, 1.7); A.cola(d, t, 10 + 6 * kd, .3);
      d.head.rotation.z = (d.head.r0 ?? 0) + kd * (.25 + Math.sin(t * 9) * .05); d.position.x = .82 - .12 * kd; d.position.y = .02 + Math.abs(Math.sin(t * 9)) * .015 * kd;
      if (t > th) c.ev('ding', th, .35);
      this.mo.scale.setScalar(pop(t, tl + .1)); this.mo.update(t, 1); A.parpadea(this.mo, t, .5);
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tl) c.ev('pop', tl, .45);
      cam([0, 1.2, lerp(10.5, 10.1, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Casi puro limoneno', 'el olor de tus manos', lt - .05, RY);
    }
  });

  // ---------- 5 · globo: ¡la cáscara exprimida truena un globo! (sorpresa) ----------
  escena('globo', {
    setup() { dia();
      this.cf = PM.confeti({ n: 26, z: .9 });
      this.n = PM.chibi([-.6, .02, .45], { boca: 'feliz', mira: 1, escala: .7, ropa: 0xff8fb1, pelo: 'cola' });
      const b1 = this.n.brazos[1]; b1.rotation.z = b1.r0 + 2.25; this.hn = mano(this.n, 1);
      this.cs = group([0, 0, .06], this.hn); this.cs.rotation.z = -b1.rotation.z;   // cáscara de mandarina (por dentro blanca)
      PM.pz(F.elipse(.14, .08), NA, [0, 0, 0], this.cs, { tinta: .012, papel: .04 }); PM.det(F.elipse(.1, .045), 0xfff0d0, [0, .012, .012], this.cs);
      const hw = posMundo(this.hn);
      const R = .2, L = 0;
      this.gl = PM.globo([hw.x + .04, .02, .4], { r: R, hilo: 0, color: 0xe8283c }); this.gtop = .02 + 2.4 * R + .06; this.gx = hw.x + .04;
      this.gc = 1.2 * R + .06;
      this.dr = [0, 1, 2].map(i => { const d = PM.pz(F.gota(.06), 0xffe36b, [0, 0, .5], null, { tinta: .006, papel: false }); d.visible = false; return d; });
      this.est = estallido([this.gx, .02 + this.gc, .7], .42);
      this.p = prota([.92, .02, .4], .58);
      this.L = cartel([.2, 2.44, .95], '¡TRUENA!', RO, '#a3172a', 1.1, .36);
      this.hx = hw.x; this.hy = hw.y; },
    update(lt, c) {
      const t = tw(lt), n = this.n, p = this.p, te = c.w('exprimes') - .1, tt = c.w('truena') - .05;
      const b1 = n.brazos[1], b0 = n.brazos[0]; b1.rotation.z = b1.r0 + 2.25 + Math.sin(t * 2) * .02; this.cs.rotation.z = -b1.rotation.z;
      const kx = t > te ? Math.abs(Math.sin((t - te) * 7)) : 0; this.cs.scale.set(1 + .15 * kx, 1 - .25 * kx, 1);
      b0.rotation.z = b0.r0 - .2 - Math.sin(t * 3) * .04;
      A.parpadea(n, t, .3); respira(n, t, .02, 2); n.boca(t > tt ? 'abierta' : t > te ? 'apretada' : 'feliz');
      this.dr.forEach((d, i) => { const q = ((t - te) * 1.6 + i / 3) % 1; d.visible = t > te && t < tt; d.position.set(this.hx + .05 + (i - 1) * .03, this.hy - .06 - q * (this.hy - .06 - this.gtop), .5); d.scale.setScalar(.6 + .4 * (1 - q)); });
      const gv = t < tt; this.gl.visible = gv; this.gl.mece(t, .03);
      if (gv) { const kw = cl((t - (tt - .35)) / .35); this.gl.cuerpo.scale.set(1 + .08 * kw * Math.abs(Math.sin(t * 40)), 1 - .05 * kw, 1); }
      animEst(this.est, t, tt, .5, 1.1); this.cf.estalla(t, tt, [this.gx, .02 + this.gc]);
      if (t > tt) { c.ev('pop', tt, 1); c.ev('ding', tt + .1, .4); }
      A.parpadea(p, t, 1.1); respira(p, t, .02, 3); const ks = ease(cl((t - tt) / .25));
      p.boca(t > tt ? 'abierta' : 'feliz'); A.preocupa(p, .8 * ks); if (t < te) habla(p, t, 1);
      const pb0 = p.brazos[0], pb1 = p.brazos[1]; pb0.rotation.z = pb0.r0 - lerp(.2, 2.4, ks) - Math.sin(t * 6) * .05 * ks; pb1.rotation.z = pb1.r0 + lerp(.2, 2.4, ks) + Math.sin(t * 6) * .05 * ks;
      p.position.y = .02 + (t > tt && t < tt + .4 ? Math.sin((t - tt) / .4 * Math.PI) * .12 : 0);
      this.L.scale.setScalar(pop(t, tt)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      cam([0, 1.2, lerp(10.5, 10.05, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Y aquí viene lo bueno', 'cáscara contra globo', lt - .05, RY);
    }
  });

  // ---------- 6 · hule: el limoneno adelgaza el hule hasta romperlo ----------
  escena('hule', {
    setup() { dia();
      this.g0 = PM.globo([-1.0, .02, .5], { r: .2, hilo: .35, color: 0xe8283c });
      this.lu = PM.lupa([.15, 1.25, .6], .92, { fondo: 0xe8283c });
      const D = this.lu.dentro;
      this.sp = PM.det(F.circ(.3), 0xff7a8c, [0, -.1, .0], D); this.sp2 = PM.det(F.circ(.16), 0xffb3c0, [0, -.1, .004], D);
      this.ho = group([0, -.1, .012], D); PM.pz(F.estrella(9, .2, .11), 0x3a1424, [0, 0, 0], this.ho, { tinta: .01, papel: false });
      this.rj = [0, 1, 2, 3].map(i => { const r = PM.det(F.rect(.02, .22, 0), 0x3a1424, [Math.cos(i * 1.6 + .4) * .28, Math.sin(i * 1.6 + .4) * .28, 0], this.ho, i * 1.6 + .4 + Math.PI / 2); return r; });
      this.ho.scale.setScalar(.001);
      this.dr = [0, 1, 2].map(i => { const d = PM.pz(F.gota(.09), 0xffe36b, [0, 0, .02], D, { tinta: .006, papel: false }); return d; });
      this.mo = [[-.45, -.45], [.45, -.42]].map(([x, y], i) => PM.molecula([x, y, .04], .13, NA, {}, D));
      this.L = cartel([.15, 2.44, .95], 'DISUELVE EL HULE', NA, '#9a4a00', 1.7, .32); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('limoneno') - .2, td = c.w('disuelve') - .2, ta = c.w('adelgaza') - .2, tr = c.w('rompe') - .15;
      this.g0.mece(t, .05); this.lu.scale.setScalar(Math.max(.001, spring(cl((t - .05) / .5), 1.3, 7))); this.lu.rotation.z = Math.sin(t * 1.3) * .03;
      this.dr.forEach((d, i) => { const q = ((t * 1.2) + i / 3) % 1; d.visible = t < tr; d.position.set((i - 1) * .14, .75 - q * .8, .02); d.scale.setScalar(Math.max(.001, 1 - q * .5)); });
      const ka = ease(cl((t - td) / (tr - td))); this.sp.scale.setScalar(.4 + .8 * ka); this.sp2.scale.setScalar(.3 + 1.0 * ka);
      this.sp.visible = this.sp2.visible = t < tr + .1;
      this.ho.scale.setScalar(pop(t, tr, .3)); if (t > tr) c.ev('pop', tr, .8);
      if (t > ta) c.ev('ding', ta, .3);
      this.mo.forEach((m, i) => { m.scale.setScalar(pop(t, tl + i * .12)); m.update(t + i, 1); m.cara(t > tr ? 'abierta' : 'feliz'); A.parpadea(m, t, i * .7); });
      this.L.scale.setScalar(pop(t, td)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > td) c.ev('pop', td, .45);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('El hule se adelgaza', 'hasta que se rompe', lt - .05, RY);
    }
  });

  // ---------- 7 · limpiador: el mismo aceite quita la grasa ----------
  escena('limpiador', {
    setup() { ambiente({ top: 0xfff3dc, bottom: 0xfff3dc, fog: 0xfff3dc, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      this.co = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      const NEG = 0x34313d, sx = -.55, sy = 1.3;
      this.sa = group([sx, sy, .3]); this.sa.scale.setScalar(1.35); PM.pz(F.rect(.55, .07, .03), NEG, [.62, 0, -.03], this.sa, { tinta: .012, papel: .04 });
      PM.pz(F.elipse(.42, .3), NEG, [0, 0, 0], this.sa, { tinta: .016, papel: .05 }); PM.det(F.elipse(.36, .25), 0x4a4656, [0, -.01, .012], this.sa);
      this.gr = [[-.14, .06, .1], [.12, -.06, .085], [.02, .12, .06], [-.05, -.11, .055]].map(([x, y, r]) => { const g = group([x, y, .02], this.sa);
        PM.pz(F.elipse(r * 1.3, r), 0xc9a04a, [0, 0, 0], g, { tinta: .008, papel: .03 }); PM.det(F.elipse(r * .4, r * .25), 0xfff0b0, [-r * .4, r * .3, .01], g); return g; });
      this.br = [[-.2, .1], [.18, .05], [0, -.12]].map(([x, y]) => { const s = PM.pz(F.estrella(4, .1, .03), 0xffffff, [x, y, .05], this.sa, { tinta: .006, papel: false }); s.scale.setScalar(.001); return s; });
      this.p = prota([.9, .02, .45], .6);
      const b1 = this.p.brazos[0]; b1.rotation.z = b1.r0 - 1.5; this.hp = mano(this.p, 0); const hw = posMundo(this.hp);
      // botella de limpiador de naranja (la boquilla apunta a la izquierda)
      this.bo = group([hw.x - .02, hw.y + .02, .6]);
      PM.pz(F.rect(.3, .5, .08), NA, [0, -.12, 0], this.bo, { tinta: .014, papel: .05 }); PM.det(F.rect(.2, .2, .03), 0xffffff, [0, -.14, .016], this.bo);
      PM.mandarina([0, -.15, .03], { r: .07 }, this.bo); PM.det(F.rect(.05, .3, .02), 0xffd9b0, [-.09, -.1, .018], this.bo);
      PM.pz(F.rect(.12, .1, .02), 0xffffff, [0, .17, -.01], this.bo, { tinta: .012, papel: .03 });
      PM.pz(F.poly([[.08, .2], [.08, .3], [-.2, .3], [-.24, .26], [-.2, .22], [-.04, .2]]), 0xf4f6fb, [0, 0, 0], this.bo, { tinta: .012, papel: .04 });
      this.ga = group([.04, .18, -.01], this.bo); PM.pz(F.rect(.05, .14, .02), 0xf4f6fb, [0, -.07, 0], this.ga, { tinta: .01, papel: .03 });
      this.bo.rotation.z = -.05; this.bo.scale.setScalar(1.5); this.by0 = this.bo.position.y;
      this.ni = [0, 1, 2, 3, 4, 5, 6].map(i => { const q = PM.det(F.circ(.035 + (i % 3) * .012), 0xffa64d, [0, 0, .05], null); q.visible = false; return q; });
      this.nz = posMundo(group([-.25, .26, 0], this.bo)); this.ang = Math.atan2(sy + .05 - this.nz.y, sx + .1 - this.nz.x); this.dist = Math.hypot(sy + .05 - this.nz.y, sx + .1 - this.nz.x);
      this.L = cartel([-.1, 2.44, .95], 'MISMO ACEITE', NA, '#9a4a00', 1.4, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tq = c.w('quitan') - .2, tg = c.w('grasa') - .25, tm = c.w('mismo') - .2, tn = c.w('naranja') - .2;
      const sprays = [tn, tq, tg + .15]; const sp = sprays.some(s => t > s && t < s + .45);
      this.ga.rotation.z = sp ? -.45 : 0; this.bo.position.y = this.by0 + Math.sin(t * 2) * .01;
      this.ni.forEach((q, i) => { let best = -1; sprays.forEach(s => { if (t > s && t < s + .6) best = t - s; }); q.visible = best >= 0;
        if (best >= 0) { const u = cl((best - i * .04) / .4), a = this.ang + (i - 3) * .06; q.visible = u > 0 && u < 1; q.position.set(this.nz.x + Math.cos(a) * u * this.dist, this.nz.y + Math.sin(a) * u * this.dist, .65); q.scale.setScalar(Math.max(.001, .5 + 1.2 * u)); } });
      if (t > tn) c.ev('whoosh', tn, .3); if (t > tq) c.ev('whoosh', tq, .3);
      const kl = ease(cl((t - tq) / 1.4)); this.gr.forEach((g, i) => g.scale.setScalar(Math.max(.001, 1 - kl * (1 + i * .1))));
      this.br.forEach((s, i) => { s.scale.setScalar(pop(t, tm + i * .12) * (.8 + .3 * Math.sin(t * 6 + i))); s.rotation.z = t * 2; });
      if (t > tm) c.ev('ding', tm, .45);
      A.parpadea(p, t, .8); respira(p, t, .02); if (t < tg) habla(p, t); p.boca(t > tm ? 'feliz' : 'abierta');
      const b0 = p.brazos[0], b1 = p.brazos[1]; b0.rotation.z = b0.r0 - 1.5; b1.rotation.z = b1.r0 + .25 + Math.sin(t * 3) * .04 + (t > tm ? .9 + Math.sin(t * 8) * .1 : 0);
      this.L.scale.setScalar(pop(t, tm)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tm) c.ev('pop', tm, .45);
      cam([0, 1.2, lerp(10.4, 10.05, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Limpiadores de naranja', 'quitan la grasa', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿te hueles las manos o te las lavas? ----------
  escena('remate', {
    setup() { dia();
      this.m = PM.mandarina([-1.05, .2, .6], { r: .18, cara: true }); this.m.pela(.5);
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'ME LAS\nHUELO', NA, '#9a4a00'], [1, 'ME LAS\nLAVO', AZ, '#1d3fa0']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.15, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('hueles') - .2, tb = c.w('lavas') - .2;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      A.parpadea(this.m, t, .3); this.m.position.y = .2 + Math.abs(Math.sin(t * 2.6)) * .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Hueles o lavas?', 'tus manos de mandarina', lt - .05, RY);
    }
  });
  P.cierre();
}
