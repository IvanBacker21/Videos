// Short 18-dic 21:30 (LARGO ~36 s + cierre) · CARTULINA CHIBI · ¿Por qué las chispitas de las posadas no te queman?
// La punta arde a más de mil grados, pero cada chispa es un granito de hierro/acero en polvo que se prende y sale volando: tiene tan poca masa
// que lleva muy poca energía térmica y se enfría al instante (temperatura ≠ calor). Las "estrellitas" salen porque las partículas se rompen
// mientras se oxidan. El alambre sí quema: sigue calientísimo; al terminar, a una cubeta con agua (Wired/R. Allain; Scholastic Science World;
// Science Notes; Wikipedia "Sparkler"; Maine State Fire Marshal). Piezas nuevas: PM.chispita (emisor de chispas) y PM.cubetaAgua.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-18-2130-chispitas-no-queman.json OUT ../ejemplos/2026-12-18-2130-chispitas-no-queman.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, NA = 0xff9a2a, MO = 0x7b5cff, AZ = 0x3d9bff, ROSA = 0xff6bb5, CIELO = 0x27306e;
  const prota = (pos, es = .7, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const V = new THREE.Vector3();
  const mano = (p, i) => { p.updateMatrixWorld(true); p.brazos[i].children.at(-1).getWorldPosition(V); return [V.x, V.y, V.z]; };
  // papel picado de posada colgado de un mecate (arriba, al fondo)
  const picado = (y = 3.0, z = -1.0) => { const g = group([0, y, z]); const cols = [RO, AM, VE, MO, ROSA, NA];
    const pts = []; for (let k = 0; k <= 20; k++) { const x = -2.2 + k * .22; pts.push([x, -.12 * (1 - (x / 2.2) ** 2)]); }
    PM.pz(P.tubo(pts, .014, .014), 0xf3ead8, [0, 0, 0], g, { tinta: .006, papel: false });
    g.fl = []; for (let i = -5; i <= 5; i++) { const x = i * .4, yy = -.12 * (1 - (x / 2.2) ** 2); const f = group([x, yy, .01], g);
      const zig = [[-.16, 0], [.16, 0], [.16, -.34]]; for (let k = 0; k < 4; k++) zig.push([.16 - .08 * (k + .5), -.4 + (k % 2) * .06], [.16 - .08 * (k + 1), -.34]);
      PM.pz(F.poly(zig), cols[(i + 6) % 6], [0, 0, 0], f, { tinta: .008, papel: false });
      for (const [hx, hy] of [[-.07, -.12], [.07, -.12], [0, -.22]]) PM.det(F.circ(.035), CIELO, [hx, hy, .014], f);
      f.f = i * .7; g.fl.push(f); }
    g.update = t => g.fl.forEach(f => f.rotation.z = Math.sin(t * 2.2 + f.f) * .08); return g; };
  const patio = (o = {}) => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const nc = PM.nocheCalle({}); const pc = picado(); const pi = o.pinata === false ? null : PM.pinata(o.pinata ?? [-1.05, 2.05, -1.3], { r: .17, largo: .32, cuerda: .9 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return { update(t) { nc.update(t); pc.update(t); if (pi) pi.mece(t, .5); } }; };
  const fondo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // granito de hierro con carita: gris (frío) o ardiendo (naranja con flamita)
  const granito = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    g.fu = group([0, 0, -.02], g); PM.det(F.estrella(10, .34, .2), 0xff8a1f, [0, 0, 0], g.fu); PM.det(F.estrella(10, .25, .16), 0xffe27a, [0, 0, .004], g.fu);
    g.gr = PM.pz(F.estrella(7, .2, .16), 0x7d7f86, [0, 0, .01], g, { tinta: .014, papel: .045, rot: .2 }); PM.det(F.circ(.035), 0x9a9ca3, [-.06, .06, .016], g.gr);
    g.ar = PM.pz(F.estrella(7, .2, .16), 0xffb23d, [0, 0, .02], g, { tinta: .014, papel: false, rot: .2 }); PM.det(F.circ(.04), 0xfff0a0, [-.06, .06, .016], g.ar);
    g.ojos = [-.06, .06].map(x => PM.det(F.elipse(.022, .032), 0x2a1f2e, [x, -.01, .04], g)); g.bo = PM.det(F.elipse(.03, .02), 0x2a1f2e, [0, -.08, .04], g);
    g.arde = (t, k) => { g.ar.visible = k > .02; g.ar.scale.setScalar(Math.max(.001, k)); g.fu.visible = k > .02; g.fu.scale.setScalar(Math.max(.001, k * (1 + .12 * Math.sin(t * 23)))); g.fu.rotation.z = t * 3; };
    g.parpa = (t, f) => g.ojos.forEach(e => e.scale.y = ((t + f) % 3.2) < .1 ? .15 : 1);
    g.arde(0, 0); return g; };
  const humito = (pos) => { const g = group(pos); g.c = [0, 1, 2].map(i => PM.pz(F.nube(.12), 0xd9dde6, [0, 0, i * .01], g, { tinta: .008, papel: .02 }));
    g.update = (t, t0) => g.c.forEach((c, i) => { const k = cl((t - t0 - i * .15) / 1.0); c.visible = k > 0 && k < 1; c.position.set(Math.sin(k * 5 + i) * .06, k * .6, c.position.z); c.scale.setScalar(Math.max(.001, Math.sin(k * Math.PI) * (.7 + k))); });
    return g; };
  const sostiene = (ch, p, i, dy = -.05) => { const [x, y] = mano(p, i); ch.position.set(x, y + dy, p.position.z + .12); };

  // ---------- 1 · gancho: la chispita escupe chispas, el termómetro se dispara y las chispas le caen en la mano ----------
  escena('gancho', {
    setup() { this.pa = patio();
      this.p = prota([-.4, .02, .5], .72);
      this.ch = PM.chispita([0, 0, .62], { largo: .78, alcance: .5 }); this.ch.rotation.z = -.22;
      this.te = PM.termometro([1.0, .45, .55], { h: 1.3, color: 0xff4d5e, copo: false });
      this.L1 = cartel([.86, 2.12, .85], '+1000 °C', RO, '#a8202e', .98, .42);
      this.L2 = cartel([-.42, 2.4, .85], '¿Y NO QUEMA?', MO, '#4a2fbf', 1.45, .42);
      this.ca = [0, 1, 2].map(() => PM.det(F.estrella(4, .06, .022), 0xffe27a, [0, 0, .9])); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tm = c.w('mil') - .1, tq = c.w('¿Por') - .1;
      this.pa.update(t); A.parpadea(p, t, .9); p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015;
      const b1 = p.brazos[1], b0 = p.brazos[0]; b1.rotation.z = b1.r0 + 1.15 + Math.sin(t * 3) * .05;
      const kl = ease(cl((t - tq + .4) / .4)); b0.rotation.z = b0.r0 - lerp(.1, .95, kl) + Math.sin(t * 4) * .03;
      sostiene(this.ch, p, 1); this.ch.update(t, { on: ease(cl((t + .3) / .3)), quema: .1 + t * .02 });
      this.te.nivel(lerp(.15, .97, ease(cl((t - tm + .5) / .8)))); this.te.position.x = 1.0 + (t > tm ? Math.sin(t * 40) * .008 : 0);
      this.L1.scale.setScalar(pop(t, tm)); this.L1.rotation.z = Math.sin(t * 2.4) * .03; if (t > tm) c.ev('ding', tm, .45);
      // tres chispas brincan de la punta a la otra mano y rebotan sin quemar
      const [tx, ty] = this.ch.localToWorld(new THREE.Vector3(...this.ch.punta(), 0)).toArray(), [hx, hy] = mano(p, 0);
      this.ca.forEach((s, i) => { const t0 = tq + .15 + i * .18, k = cl((t - t0) / .35), k2 = cl((t - t0 - .35) / .4); s.visible = k > 0 && k2 < 1;
        if (k < 1) s.position.set(lerp(tx, hx, k), lerp(ty, hy + .05, k) + Math.sin(k * Math.PI) * .35, .9);
        else s.position.set(hx - k2 * (.25 + i * .1), hy + .05 + Math.sin(k2 * Math.PI) * .2 - k2 * .15, .9);
        s.scale.setScalar(Math.max(.001, k2 > 0 ? 1 - k2 : 1)); s.rotation.z = t * 8; });
      if (t > tq + .5) c.ev('pop', tq + .5, .35);
      this.L2.scale.setScalar(pop(t, tq + .3)); this.L2.rotation.z = Math.sin(t * 2.2) * .03; if (t > tq + .3) c.ev('pop', tq + .3, .5);
      if (t < tq) habla(p, t); else A.ladea(p, .25 * ease(cl((t - tq) / .4)), -1);
      p.boca(t > tq + .2 ? 'abierta' : 'feliz');
      cam([0, 1.2, lerp(10.7, 10.1, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Chispitas de posada', 'más de mil grados', lt - .05, RY);
    }
  });

  // ---------- 2 · hierro: acercamiento: cada chispa es un granito de hierro que se prende y sale volando ----------
  escena('hierro', {
    setup() { this.pa = patio({ pinata: false });
      this.ch = PM.chispita([-.95, -.55, .7], { largo: 2.1, alcance: .85, n: 22 }); this.ch.rotation.z = -.3;
      this.g = granito([0, 0, 1.0], 1.15);
      this.es = [0, 1, 2, 3, 4, 5].map(i => PM.det(F.circ(.05 - i * .006), i % 2 ? 0xffe27a : 0xff9a2a, [0, 0, .95]));
      this.L = cartel([.45, 2.4, .9], 'HIERRO EN POLVO', 0x6b7280, '#2f3542', 1.75, .42); },
    update(lt, c) {
      const t = tw(lt), g = this.g, tpe = c.w('pedacito') - .15, th = c.w('hierro') - .1, tpr = c.w('prende') - .05, tv = c.w('sale') - .05;
      this.pa.update(t); this.ch.update(t, { on: .95, quema: .35 + t * .01 });
      const [px, py] = this.ch.localToWorld(new THREE.Vector3(...this.ch.punta(), 0)).toArray();
      const ks = ease(cl((t - tpe) / .5)), kv = cl((t - tv) / 1.0), ev = kv * kv;
      const x0 = lerp(px, .45, ks), y0 = lerp(py, 1.45, ks) + Math.sin(ks * Math.PI) * .25;
      const x = lerp(x0, 1.15, ev), y = lerp(y0, .55, ev) + Math.sin(kv * Math.PI) * .45;
      g.position.set(x, y, 1.0); g.visible = t > tpe; g.scale.setScalar(Math.max(.001, 1.15 * pop(t, tpe, .45) * (1 - .35 * ev))); g.rotation.z = Math.sin(t * 3) * .1 - ev * 2;
      g.arde(t, ease(cl((t - tpr) / .3))); g.parpa(t, .5); g.bo.scale.set(t > tpr ? 1.5 : 1, t > tpr ? 1.8 : 1, 1);
      if (t > tpe) c.ev('pop', tpe, .35); if (t > tpr) c.ev('zap', tpr, .4); if (t > tv) c.ev('whoosh', tv, .5);
      this.es.forEach((e, i) => { const kk = cl(kv - (i + 1) * .06); e.visible = kv > .05 && kk > 0; const ee = kk * kk;
        e.position.set(lerp(x0, 1.15, ee), lerp(y0, .55, ee) + Math.sin(kk * Math.PI) * .45, .95); e.scale.setScalar(Math.max(.001, 1 - i * .12)); });
      this.L.scale.setScalar(pop(t, th)); this.L.rotation.z = Math.sin(t * 2.4) * .02; if (t > th) c.ev('ding', th, .4);
      cam([.1, 1.2, lerp(9.6, 9.3, ease(cl(lt / 4)))], [.1, 1.15, 0], 34);
      rotulo('Cada chispa', 'es hierro en polvo', lt - .05, RY);
    }
  });

  // ---------- 3 · diminuta: calientísima pero diminuta: casi no lleva calor y se enfría al instante ----------
  escena('diminuta', {
    setup() { this.pa = patio({ pinata: false });
      this.g = granito([-.25, 1.35, 1.0], 1.2);
      this.te = PM.termometro([1.05, .5, .7], { h: 1.3, color: 0xff4d5e, copo: false });
      this.re = PM.regla([-.25, .95, .95], .7); this.re.scale.setScalar(1.6);
      this.hu = humito([-.25, 1.45, 1.05]);
      this.L1 = cartel([-.2, 2.4, .9], 'CALIENTÍSIMA', RO, '#a8202e', 1.5, .42);
      this.L2 = cartel([-.2, 2.4, .92], 'DIMINUTA', MO, '#4a2fbf', 1.2, .42);
      this.L3 = cartel([-.2, .15, .95], 'CASI NO LLEVA CALOR', NA, '#a04a00', 2.0, .42); },
    update(lt, c) {
      const t = tw(lt), g = this.g, td = c.w('diminuta') - .1, tc = c.w('calor') - .2, te = c.w('enfría') - .1;
      this.pa.update(t);
      const kd = ease(cl((t - td) / .45)), ke = ease(cl((t - te) / .4));
      g.scale.setScalar(lerp(1.2, .28, kd)); g.position.y = lerp(1.35, 1.12, kd) + Math.sin(t * 3) * .02 * (1 - kd); g.rotation.z = Math.sin(t * 2) * .08;
      g.arde(t, 1 - ke); g.parpa(t, .2); g.bo.scale.set(1, ke > .5 ? .6 : 1.4, 1);
      this.re.visible = t > td; this.re.scale.setScalar(1.6 * pop(t, td, .4)); if (t > td) c.ev('pop', td, .4);
      this.hu.update(t, te + .1); if (t > te) c.ev('whoosh', te, .35);
      this.te.nivel(lerp(.95, .18, ease(cl((t - te) / .6)))); this.te.position.x = 1.05 + (ke < 1 ? Math.sin(t * 40) * .006 * (1 - ke) : 0);
      this.L1.scale.setScalar(Math.max(.001, pop(t, .25) * (1 - ease(cl((t - td + .2) / .2))))); this.L1.rotation.z = Math.sin(t * 2.4) * .03; if (t > .25) c.ev('pop', .25, .4);
      this.L2.scale.setScalar(pop(t, td + .05)); this.L2.rotation.z = Math.sin(t * 2.2) * .03;
      this.L3.scale.setScalar(pop(t, tc)); this.L3.rotation.z = Math.sin(t * 2) * .02; if (t > tc) c.ev('ding', tc, .4);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Diminuta', 'casi no lleva calor', lt - .05, RY);
    }
  });

  // ---------- 4 · gotita: pantalla dividida: gotita hirviendo en la mano (nada) vs olla entera (¡peligro!) ----------
  escena('gotita', {
    setup() { fondo();
      PM.pz(F.rect(.05, 3.6, .02), 0xffffff, [0, 1.0, .3], null, { tinta: .01, papel: false });
      this.p = prota([-.82, .02, .5], .6);
      this.go = group([0, 0, .9]); PM.pz(F.gota(.26), 0x8fd6ff, [0, 0, 0], this.go, { tinta: .012, papel: .04 }); PM.det(F.circ(.025), 0xffffff, [-.04, -.02, .014], this.go);
      this.sp = [0, 1, 2].map(() => PM.det(F.circ(.03), 0x8fd6ff, [0, 0, .9]));
      this.ol = PM.ollaTapa([.72, .1, .35], { tapa: 'no', k: 1 }); this.ol.scale.setScalar(.72);
      this.pe = group([1.12, 1.38, .8]); PM.pz(F.poly([[-.2, -.17], [.2, -.17], [0, .2]]), AM, [0, 0, 0], this.pe, { tinta: .016, papel: .05 });
      PM.det(F.rect(.035, .14, .01), 0x2a1f2e, [0, .02, .016], this.pe); PM.det(F.circ(.022), 0x2a1f2e, [0, -.1, .016], this.pe);
      this.T = cartel([0, 2.45, .9], 'MISMA TEMPERATURA', AZ, '#1d5fae', 2.3, .42);
      this.b1 = cartel([-.72, 1.85, .9], '100 °C', RO, '#a8202e', .8, .36); this.b2 = cartel([.72, 1.85, .9], '100 °C', RO, '#a8202e', .8, .36);
      this.c1 = cartel([-.72, -.25, .9], 'POCO CALOR', VE, '#137a66', 1.25, .38); this.c2 = cartel([.72, -.25, .9], '¡MUCHO CALOR!', RO, '#a8202e', 1.3, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tg = c.w('gotita') - .15, th = c.w('hirviendo'), to = c.w('olla') - .2, tm = c.w('misma') - .1, tmu = c.w('mucho') - .1;
      A.parpadea(p, t, 1.2); p.position.y = .02 + Math.abs(Math.sin(t * 2.4)) * .012; const b = p.brazos[1]; b.rotation.z = b.r0 + 1.25 + Math.sin(t * 3) * .03;
      const [hx, hy] = mano(p, 1); const kf = cl((t - tg) / (th + .25 - tg)); this.go.visible = t > tg && kf < 1;
      this.go.position.set(hx, lerp(2.2, hy + .12, kf * kf), .9); this.go.scale.setScalar(pop(t, tg, .3));
      const tc = th + .25; this.sp.forEach((s, i) => { const k = cl((t - tc) / .4); s.visible = k > 0 && k < 1; s.position.set(hx + (i - 1) * .18 * k, hy + .1 + Math.sin(k * Math.PI) * .12, .9); s.scale.setScalar(Math.max(.001, 1 - k)); });
      if (t > tc) c.ev('pop', tc, .3);
      p.boca(t > tc ? 'feliz' : 'abierta'); A.ladea(p, t > tc ? .15 * Math.sin(t * 2) : 0, 1); if (t < tc) habla(p, t);
      const ko = pop(t, to, .45); this.ol.scale.setScalar(.72 * ko); this.ol.fuego(1, t); this.ol.hierve(t, 1); this.ol.vapor(t, 1); if (t > to) c.ev('pop', to, .45);
      this.pe.scale.setScalar(pop(t, to + .25)); this.pe.rotation.z = Math.sin(t * 9) * .08 * (t > to + .25 ? 1 : 0);
      this.T.scale.setScalar(pop(t, tm)); this.T.rotation.z = Math.sin(t * 2.2) * .02; if (t > tm) c.ev('ding', tm, .45);
      this.b1.scale.setScalar(pop(t, tm + .15)); this.b2.scale.setScalar(pop(t, tm + .25));
      this.c1.scale.setScalar(pop(t, tmu)); this.c2.scale.setScalar(pop(t, tmu + .3)); this.c2.rotation.z = t > tmu + .3 ? Math.sin(t * 12) * .03 : 0;
      if (t > tmu) c.ev('pop', tmu, .4); if (t > tmu + .3) c.ev('impact', tmu + .3, .35);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      rotulo('Misma temperatura', 'mucho menos calor', lt - .05, RY);
    }
  });

  // ---------- 5 · estrellitas: cámara lenta: las chispas se rompen en ramitas ----------
  escena('estrellitas', {
    setup() { this.pa = patio({ pinata: false });
      this.ch = PM.chispita([.15, .05, .7], { largo: 1.7, alcance: 1.05, n: 40 }); this.ch.rotation.z = -.08;
      this.p = prota([-1.0, .02, .4], .55, { boca: 'abierta' });
      this.he = group([0, 0, 1.0]); PM.det(F.rect(.22, .05, .02), 0xffd34d, [-.09, 0, 0], this.he); PM.det(F.circ(.045), 0xffffff, [0, 0, .003], this.he);
      this.pd = [0, 1, 2, 3, 4].map(i => { const g = group([0, 0, 1.0]); PM.det(F.rect(.14, .03, .015), 0xffe27a, [-.06, 0, 0], g); PM.det(F.circ(.03), 0xffffff, [0, 0, .003], g); g.a = -1.2 + i * .6; return g; });
      this.fl = PM.det(F.estrella(8, .22, .08), 0xffffff, [0, 0, .98]);
      this.L = cartel([0, 2.42, .9], '¡ESTRELLITAS!', AM, '#a06a00', 1.55, .42);
      this.L2 = cartel([.2, -.25, .9], 'SE ROMPEN', MO, '#4a2fbf', 1.2, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, te = c.w('estrellitas?') - .05, tr = c.w('rompen') - .25;
      this.pa.update(t); const ts = t * .3; this.ch.update(ts, { on: .9, quema: .12, rama: ease(cl((t - te) / .5)) });
      A.parpadea(p, t, .4); p.position.y = .02 + Math.abs(Math.sin(t * 3)) * .03; A.ladea(p, .2, 1); p.brazos.forEach((bb, i) => bb.rotation.z = bb.r0 + (i ? 1 : -1) * (.5 + Math.sin(t * 5 + i) * .1));
      // la chispa protagonista viaja despacito y se rompe en cinco
      const [px, py] = this.ch.localToWorld(new THREE.Vector3(...this.ch.punta(), 0)).toArray(), x1 = .95, y1 = 1.85;
      const kh = cl((t - tr + 1.1) / 1.1); this.he.visible = kh > 0 && t < tr; this.he.position.set(lerp(px, x1, ease(kh)), lerp(py, y1, ease(kh)), 1.0); this.he.rotation.z = Math.atan2(y1 - py, x1 - px);
      const kr = cl((t - tr) / .9); this.pd.forEach(g => { g.visible = t > tr && kr < 1; g.position.set(x1 + Math.cos(g.a) * .45 * ease(kr), y1 + Math.sin(g.a) * .45 * ease(kr) - .1 * kr * kr, 1.0); g.rotation.z = g.a; g.scale.setScalar(Math.max(.001, 1 - kr * .7)); });
      const kf = cl((t - tr) / .3); this.fl.visible = kf > 0 && kf < 1; this.fl.position.set(x1, y1, .98); this.fl.scale.setScalar(Math.max(.001, Math.sin(kf * Math.PI) * 1.2));
      if (t > tr) c.ev('crack', tr, .5);
      this.L.scale.setScalar(pop(t, te)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > te) c.ev('ding', te, .45);
      this.L2.scale.setScalar(pop(t, tr + .05)); this.L2.rotation.z = Math.sin(t * 2.2) * .03; if (t > tr + .05) c.ev('pop', tr + .05, .35);
      cam([0, 1.2, lerp(10.5, 9.9, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Estrellitas', 'en cámara lenta', lt - .05, RY);
    }
  });

  // ---------- 6 · alambre: ya no chispea pero el alambre sigue al rojo vivo; el gato se acerca y ¡alto! ----------
  escena('alambre', {
    setup() { this.pa = patio();
      this.p = prota([-.45, .02, .5], .72, { boca: 'apretada' });
      this.ch = PM.chispita([0, 0, .62], { largo: .78 }); this.ch.rotation.z = -.15;
      this.ga = PM.gatoPM([1.25, .02, .45], { escala: .5 }); this.ga.scale.x *= -1;
      this.al = PM.marca([.62, 1.25, .9], false, 1.0);
      this.hu = humito([0, 0, .9]);
      this.L = cartel([0, 2.42, .9], '¡EL ALAMBRE SÍ QUEMA!', RO, '#a8202e', 2.3, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ta = c.w('alambre') - .1, tq = c.w('quema:') - .1, tch = c.w('chispee.') - .3;
      this.pa.update(t); A.parpadea(p, t, .6); p.position.y = .02 + Math.abs(Math.sin(t * 2.4)) * .012;
      const b = p.brazos[1]; b.rotation.z = b.r0 + .95 + Math.sin(t * 2) * .03; sostiene(this.ch, p, 1);
      this.ch.update(t, { on: 0, quema: 1, rojo: .75 + .25 * Math.sin(t * 6) });
      const [px, py] = this.ch.localToWorld(new THREE.Vector3(0, .78, 0)).toArray(); this.hu.position.set(px, py, .9); this.hu.update(t, tch);
      A.preocupa(p, t > ta ? .7 : .2); p.boca(t > tq ? 'apretada' : 'abierta'); if (t < ta) habla(p, t); else A.ladea(p, .18, 1);
      // el gato camina hacia el alambre y se frena en seco con el ¡alto!
      const kg = cl(t / (tq + .1)); this.ga.position.x = lerp(1.25, .95, ease(kg)); A.anda(this.ga, t, kg < 1 ? 1 : 0); A.parpadea(this.ga, t, 1.3);
      if (t > tq) { A.orejas(this.ga, ease(cl((t - tq) / .25))); this.ga.position.x = .95 + ease(cl((t - tq - .1) / .4)) * .12; }
      this.al.scale.setScalar(pop(t, tq)); this.al.rotation.z = Math.sin(t * 8) * .06; if (t > tq) c.ev('impact', tq, .4);
      this.L.scale.setScalar(pop(t, ta + .2)); this.L.rotation.z = Math.sin(t * 2.4) * .02; if (t > ta + .2) c.ev('pop', ta + .2, .45);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('El alambre sí quema', 'sigue calientísimo', lt - .05, RY);
    }
  });

  // ---------- 7 · cubeta: el alambre a la cubeta con agua: ¡fsss!; nunca al piso ----------
  escena('cubeta', {
    setup() { this.pa = patio();
      this.p = prota([-.2, .02, .5], .72);
      this.cu = PM.cubetaAgua([.78, .02, .55], { w: .72, h: .55 });
      this.ch = PM.chispita([0, 0, .5], { largo: .78 });
      this.pi = group([-.98, .06, .75]); PM.pz(F.rect(.5, .03, .01), 0x9aa1ae, [0, 0, 0], this.pi, { tinta: .008, papel: .03 }); PM.det(F.rect(.3, .018, 0), 0xff5a1f, [.08, 0, .012], this.pi);
      this.ta = PM.marca([-.98, .4, .85], false, .8);
      this.L = cartel([.15, 2.42, .9], 'CUBETA CON AGUA', AZ, '#1d5fae', 1.85, .42);
      this.L2 = cartel([-.85, -.25, .9], 'NUNCA AL PISO', RO, '#a8202e', 1.05, .36); },
    update(lt, c) {
      const t = tw(lt), p = this.p, te = c.w('échalo') - .2, tc = c.w('cubeta') - .1, tn = c.w('nunca') - .1;
      this.pa.update(t); A.parpadea(p, t, .3); p.position.y = .02 + Math.abs(Math.sin(t * 2.4)) * .012;
      const b = p.brazos[1], kt = ease(cl((t - te) / .35)); b.rotation.z = b.r0 + lerp(.95, 1.45, kt) + Math.sin(t * 2) * .03;
      const kv = cl((t - te - .2) / .5), en = .04 + .9 * 0;
      if (kv <= 0) { sostiene(this.ch, p, 1); this.ch.rotation.z = -.15; }
      else { const [hx, hy] = mano(p, 1), e = ease(kv); this.ch.position.set(lerp(hx, .78, e), lerp(hy - .05, .2, e) + Math.sin(kv * Math.PI) * .3, lerp(.62, .5, e)); this.ch.rotation.z = lerp(-.15, .12, e); }
      const tf = te + .7, kf = cl((t - tf) / .25) * (1 - cl((t - tf - 1.8) / .6));
      this.ch.update(t, { on: 0, quema: 1, rojo: t < tf ? .8 + .2 * Math.sin(t * 6) : Math.max(0, .8 - (t - tf) * 2) });
      this.cu.fsss(t, kf); this.cu.ola(t, cl(1 - (t - tf) / .8) * (t > tf ? 1 : 0)); if (t > tf) c.ev('zap', tf, .5);
      p.boca(t > tf ? 'feliz' : 'abierta'); if (t < te) habla(p, t); else A.ladea(p, .12 * Math.sin(t * 2), 1);
      this.L.scale.setScalar(pop(t, tc)); this.L.rotation.z = Math.sin(t * 2.4) * .02; if (t > tc) c.ev('ding', tc, .4);
      const kn = pop(t, tn); this.pi.scale.setScalar(kn); this.ta.scale.setScalar(pop(t, tn + .15)); this.L2.scale.setScalar(pop(t, tn + .1)); this.L2.rotation.z = Math.sin(t * 2) * .03;
      if (t > tn + .15) c.ev('pop', tn + .15, .4);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Al terminar', 'a una cubeta con agua', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿sin miedo o con el brazo bien estirado? ----------
  escena('remate', {
    setup() { this.pa = patio();
      this.cu = PM.cubetaAgua([1.12, .02, -.2], { w: .5, h: .4 });
      this.p = prota([.0, .02, .45], .66);
      this.ls = [[0, 'SIN\nMIEDO', VE, '#137a66'], [1, 'BRAZO\nESTIRADO', NA, '#a04a00']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.15, h: .66, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('miedo') - .25, tb = c.w('brazo') - .2;
      this.pa.update(t); A.parpadea(this.p, t, 1.1); this.p.position.x = Math.sin(t * 1.5) * .03; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.3, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .3 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .3 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Sin miedo o con', 'el brazo bien estirado?', lt - .05, RY);
    }
  });
  P.cierre();
}
