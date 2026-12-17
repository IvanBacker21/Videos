// Short 17-dic 18:00 (~27 s) · CARTULINA CHIBI · Navidad Cósmica ep. 19: el tejocote del ponche es mexicano
// Crataegus mexicana, nativo de las montañas de México, silvestre desde tiempos prehispánicos; náhuatl texócotl = "fruta de piedra";
// mucha pectina, que al hervir espesa el ponche, ates y mermeladas. Fuentes: México Desconocido (Calpan, Puebla), Wikipedia (Crataegus
// mexicana), El Universal. Pieza nueva: PM.tejocote (frutita que se parte en mitades con pulpa y huesitos, brillo y carita opcional).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-17-1800-tejocote-ponche.json OUT ../ejemplos/2026-12-17-1800-tejocote-ponche.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, tubo } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, NA = 0xff9a2a, AZ = 0x5b8cff, PON = 0xb8541f, BARRO = 0xb5542c;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const fondo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const interior = () => { ambiente({ top: 0xfbe6c8, bottom: 0xfbe6c8, fog: 0xfbe6c8, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.cocina({ ventana: false });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    // guirnalda de papel picado sobre la pared (posada)
    const cols = [0xff5b7a, AM, VE, AZ, 0xb06bff, NA]; for (let i = -7; i <= 7; i++) { const b = PM.det(F.poly([[-.17, 0], [.17, 0], [.17, -.3], [0, -.36], [-.17, -.3]]), cols[(i + 7) % 6], [i * .4, 3.15 - Math.abs(i) * .012, -2.85]);
      PM.det(F.circ(.04), 0xffffff, [0, -.14, .006], b); } };
  // banderita de México de papel en su palito (sin escudo detallado: un circulito café)
  const bandera = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); PM.pz(F.rect(.035, .9, .01), 0x8a5a2e, [-.28, -.25, -.01], g, { tinta: .008, papel: false });
    const t = group([0, 0, 0], g); [[0x0b8a43, -.18], [0xffffff, 0], [0xd6283c, .18]].forEach(([c, x]) => PM.pz(F.rect(.18, .36, .005), c, [x, 0, 0], t, { tinta: .006, papel: .03 }));
    PM.det(F.circ(.045), 0x8a5a2e, [0, 0, .014], t); g.tela = t; return g; };
  // cucharón de peltre: bolita (cuenco) abajo y mango largo hacia arriba-derecha
  const cucharon = (pos) => { const g = group(pos); PM.pz(F.rect(.06, 1.0, .02), 0x3d6bd9, [.18, .5, -.02], g, { tinta: .01, papel: .03 }).rotation.z = -.35;
    PM.pz(F.arco(.17, .07, Math.PI, Math.PI * 2), 0x3d6bd9, [0, .02, .03], g, { tinta: .01, papel: .03 }); return g; };

  // ---------- 1 · gancho: el cucharón saca un tejocote brillante de la olla de ponche ----------
  escena('gancho', {
    setup() { interior();
      this.o = PM.ollaCafe([-.55, 0, .55], { w: 1.15, color: BARRO });
      this.cu = cucharon([-.55, .7, .6]); this.te = PM.tejocote([0, .14, .05], { r: .17 }, this.cu);
      this.b = bandera([.2, 2.0, .7], .9);
      this.p = prota([.88, .02, .35], .6);
      this.L = cartel([-.42, 2.55, .8], 'TEJOCOTE', NA, '#a04a00', 1.25, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tp = c.w('ponche') - .3, tm = c.w('mexicanísima:') - .1, tt = c.w('tejocote.') - .1;
      this.o.humea(t, 1);
      const ks = ease(cl((t - tp) / .7)); this.cu.position.set(-.55 + ks * .05, lerp(.62, 1.55, ks) + Math.sin(t * 3) * .02 * ks, .6); this.cu.rotation.z = Math.sin(t * 2.5) * .04;
      if (t > tp) c.ev('whoosh', tp, .4);
      this.te.brilla(ease(cl((t - tp - .5) / .4)) * (.75 + .25 * Math.sin(t * 6)));
      this.b.scale.setScalar(.9 * pop(t, tm)); this.b.tela.rotation.z = Math.sin(t * 5) * .06; this.b.tela.position.y = Math.sin(t * 5 + 1) * .01; if (t > tm) c.ev('pop', tm, .5);
      this.L.scale.setScalar(pop(t, tt)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tt) c.ev('ding', tt, .5);
      A.parpadea(p, t, .9); respira(p, t, .02); habla(p, t);
      const k = ease(cl((t - tp - .3) / .5)); p.brazos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = b.r0 + s * lerp(.15, .9, k) + Math.sin(t * 6 + i) * .05 * k; });
      p.boca(t > tp + .4 ? 'abierta' : 'feliz'); A.ladea(p, .15 * k, -1);
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 19', lt - .05, RY);
    }
  });

  // ---------- 2 · origen: volcanes y pirámide; el tejocote cae y "suena" contra una piedra = fruta de piedra ----------
  escena('origen', {
    setup() { fondo();
      // volcanes nevados al fondo
      [[-1.0, 1.9, 0x8a7a9e], [.75, 1.5, 0x9a8aae]].forEach(([x, h, c]) => { const v = group([x, 0, -1.6]); PM.pz(F.poly([[-1.3, 0], [-.22, h], [.22, h], [1.3, 0]]), c, [0, 0, 0], v, { tinta: .014, papel: .05 });
        PM.det(F.poly([[-.47, h * .64], [-.22, h], [.22, h], [.47, h * .64], [.25, h * .7], [.1, h * .6], [-.1, h * .72], [-.28, h * .62]]), 0xffffff, [0, 0, .014], v); });
      // arbolito de tejocote con frutitas
      const a = this.ar = group([-.72, 0, .2]); PM.pz(F.rect(.14, .8, .03), 0x8a5a2e, [0, .4, 0], a, { tinta: .012, papel: .04 });
      PM.pz(F.nube(1.0), 0x3fae5a, [0, 1.05, .02], a, { tinta: .014, papel: .05 });
      [[-.32, 1.0], [.1, 1.2], [.35, .95], [-.05, .92], [-.4, 1.25], [.3, 1.3]].forEach(([x, y]) => PM.det(F.circ(.07), NA, [x, y, .05], a));
      // pirámide escalonada de papel
      const pi = this.pi = group([.85, 0, .1]); [[1.1, .22], [.84, .22], [.6, .22], [.38, .2]].forEach(([w, h], i) => PM.pz(F.rect(w, h, .02), i % 2 ? 0xd9b27a : 0xc89a5e, [0, .11 + i * .21, .01 * i], pi, { tinta: .012, papel: .04 }));
      PM.pz(F.rect(.22, .16, .02), 0xb07a4a, [0, .97, .05], pi, { tinta: .01, papel: .03 }); PM.det(F.rect(.14, .9, .01), 0xa86a3a, [0, .45, .05], pi);
      this.Lm = cartel([.0, 2.5, .8], 'MÉXICO', VE, '#137a66', 1.1, .42);
      // tejocote con carita que cae, y su piedra
      this.pie = PM.pz(F.poly([[-.36, 0], [-.3, .2], [-.08, .3], [.2, .27], [.36, .1], [.3, 0]]), 0x9a9aa8, [.25, -.02, .9], null, { tinta: .012, papel: .04 });
      PM.det(F.rect(.12, .02, .01), 0x7a7a88, [.15, .14, .015], this.pie, .3);
      this.te = PM.tejocote([-.55, 1.2, .9], { r: .26, cara: true });
      this.tok = PM.det(F.estrella(8, .24, .1), 0xffffff, [.25, .5, .95]);
      this.Ln = cartel([-.2, 2.5, .85], 'TEXÓCOTL', NA, '#a04a00', 1.3, .42);
      this.Lp = cartel([.15, 1.95, .85], '= FRUTA DE PIEDRA', 0x8a7a9e, '#3d3a5a', 1.85, .4);
      this.co = PM.copos({ n: 12, z: .3 }); },
    update(lt, c) {
      const t = tw(lt), tmx = c.w('México') - .15, tph = c.w('prehispánicos;') - .2, tn = c.w('náhuatl,') - .15, tf = c.w('fruta') - .3, tpi = c.w('piedra.') - .05;
      this.co.update(t, 1);
      this.ar.rotation.z = Math.sin(t * 1.6) * .015;
      this.Lm.scale.setScalar(pop(t, tmx) * Math.max(.001, 1 - ease(cl((t - tn + .1) / .25)))); this.Lm.rotation.z = Math.sin(t * 2.4) * .03; if (t > tmx) c.ev('pop', tmx, .45);
      this.pi.scale.setScalar(pop(t, tph, .4)); if (t > tph) c.ev('pop', tph, .4);
      // el tejocote aparece (se suelta del árbol) y cae dando un "tok" contra la piedra
      const kd = cl((t - tn + .2) / .55), ky = kd * kd;
      this.te.visible = t > tn - .2; this.te.position.set(lerp(-.55, .2, kd), lerp(1.25, .58, ky), .9);
      const kb = cl((t - tpi) / .35), bo = t > tpi ? Math.sin(kb * Math.PI) * .18 * (1 - kb) : 0; this.te.position.y += bo; this.te.rotation.z = -kd * .8 + Math.sin(t * 3) * .05;
      this.te.parpadea(t, .3);
      if (t > tn - .2) this.te.scale.set(1 + (t > tpi && t < tpi + .12 ? .12 : 0), 1 - (t > tpi && t < tpi + .12 ? .12 : 0), 1);
      this.tok.scale.setScalar(Math.max(.001, pop(t, tpi, .2) * (1 - ease(cl((t - tpi - .35) / .3))))); this.tok.rotation.z = t * 2;
      if (t > tpi) c.ev('impact', tpi, .5);
      this.Ln.scale.setScalar(pop(t, tn)); this.Ln.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > tn) c.ev('pop', tn, .45);
      this.Lp.scale.setScalar(pop(t, tf)); this.Lp.rotation.z = Math.sin(t * 2.2 + 2) * .03; if (t > tf) c.ev('ding', tf + .1, .45);
      this.pi.visible = true; const kc = ease(cl((t - tn + .3) / .8));
      cam([lerp(0, .02, kc), 1.2, lerp(10.4, 9.9, kc)], [lerp(0, .02, kc), lerp(1.25, 1.15, kc), 0], 34);
      rotulo('Nativo de México', 'texócotl: fruta de piedra', lt - .05, RY);
    }
  });

  // ---------- 3 · pectina: tejocote partido + lupa: hilitos que atrapan el agua y la espesan ----------
  escena('pectina', {
    setup() { fondo();
      this.ol = PM.ollaCafe([-.95, .14, .6], { w: .62, color: BARRO }); this.te = PM.tejocote([-.95, 1.05, .8], { r: .22 });
      this.lu = PM.lupa([.32, 1.3, .7], .8, { fondo: 0xdff3ff, mango: 0x7b5cff });
      let sm = 17; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      // hilitos de pectina (cadenitas de bolitas naranjas) que crecen dentro de la lupa
      this.hi = []; for (let i = 0; i < 6; i++) { const h = group([0, 0, .02], this.lu.dentro); h.rotation.z = i * Math.PI / 6 + .2; h.k0 = i * .08;
        h.bs = []; for (let j = -5; j <= 5; j++) h.bs.push(PM.det(F.circ(.035), j % 2 ? 0xff9a2a : 0xe0761a, [j * .13, Math.sin(j * 1.3 + i) * .04, 0], h)); this.hi.push(h); }
      // moléculas de agua (bolitas azules) que se mueven rápido y luego quedan atrapadas
      this.ag = []; for (let i = 0; i < 14; i++) { const a = PM.det(F.circ(.05), 0x3d9bff, [0, 0, .04], this.lu.dentro); a.f = rnd() * 6.28; a.r = .15 + rnd() * .5; a.v = 2 + rnd() * 2; a.ph = rnd() * 6.28; this.ag.push(a); }
      this.L = cartel([.0, 2.55, .85], 'PECTINA', NA, '#a04a00', 1.15, .42);
      this.fu = [-1, 0, 1].map(i => PM.pz(F.gota(.2), i ? 0xff7a1a : AM, [-.95 + i * .14, .06, .5], null, { tinta: .008, papel: .02 }));
      this.m = PM.marca([1.1, .2, 1.0], true, .7); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('pectina,') - .2, tf = c.w('fibra') - .2, th = c.w('hervir') - .2, te = c.w('espesa') - .15;
      this.ol.humea(t, ease(cl((t - th) / .4))); this.te.parte(ease(cl((t - .1) / .45))); this.te.rotation.z = Math.sin(t * 2) * .03; if (t > .1) c.ev('crack', .1, .4);
      this.lu.scale.setScalar(pop(t, tp - .25, .4)); this.lu.rotation.z = Math.sin(t * 1.8) * .02;
      const kh = ease(cl((t - tf) / .7)), ke = ease(cl((t - te) / .6));
      this.hi.forEach(h => { const k = cl((kh - h.k0) * 1.3); h.bs.forEach((b, j) => b.scale.setScalar(Math.max(.001, cl(k * 11 - Math.abs(j - 5))))); h.rotation.z += Math.sin(t * 1.5 + h.k0 * 20) * .002; });
      this.ag.forEach(a => { const v = a.v * (1 - .9 * ke), an = a.f + t * v; a.position.x = Math.cos(an) * a.r * (1 - .25 * ke) + Math.sin(t * 9 + a.ph) * .03 * (1 - ke); a.position.y = Math.sin(an * 1.3) * a.r * .9 * (1 - .25 * ke); });
      this.L.scale.setScalar(pop(t, tp)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tp) c.ev('pop', tp, .45);
      this.fu.forEach((f, i) => { const k = pop(t, th, .3); f.scale.set(k * (.9 + .2 * Math.sin(t * 12 + i)), k * (1 + .25 * Math.sin(t * 10 + i * 2)), 1); });
      if (t > th) c.ev('whoosh', th, .3);
      this.m.scale.setScalar(.7 * pop(t, te + .3)); if (t > te + .3) c.ev('ding', te + .3, .45);
      cam([0, 1.2, lerp(10.2, 9.9, ease(cl(lt / 3.8)))], [0, 1.15, 0], 34);
      rotulo('Pectina', 'espesa el líquido', lt - .05, RY);
    }
  });

  // ---------- 4 · dulces: el ponche espesito y una rebanada de ate ----------
  escena('dulces', {
    setup() { interior();
      this.ja = PM.taza([-.55, .62, .6], null, { color: BARRO, liquido: PON }); this.ja.scale.setScalar(2.4);
      this.te = PM.tejocote([-.72, 1.14, .75], { r: .14 });
      // cucharita que levanta un hilo espeso de ponche
      this.cu = group([.12, 1.3, .8]); PM.pz(F.rect(.05, .6, .02), 0xc9d0dc, [.1, .3, 0], this.cu, { tinta: .008, papel: .02 }).rotation.z = -.3; PM.pz(F.elipse(.1, .06), 0xc9d0dc, [0, 0, .01], this.cu, { tinta: .008, papel: .02 });
      this.hilo = PM.det(F.rect(.035, 1, .01), PON, [0, 0, 0]); this.gota = PM.det(F.gota(.12), PON, [0, 0, .01]);
      this.L = cartel([-.3, 2.5, .85], 'ESPESITO', PON, '#7a3410', 1.25, .42);
      // rebanada de ate en su platito
      this.at = group([.78, .55, .8]); PM.pz(F.elipse(.42, .1), 0xffffff, [0, -.12, -.02], this.at, { tinta: .01, papel: .03 });
      PM.pz(F.rect(.56, .3, .06), 0xd95a1e, [0, .05, 0], this.at, { tinta: .012, papel: .04 }); PM.det(F.rect(.4, .05, .02), 0xff9a5a, [-.02, .14, .014], this.at);
      PM.det(F.circ(.025), 0xffc89a, [.15, .0, .014], this.at); PM.det(F.circ(.02), 0xffc89a, [-.12, -.03, .014], this.at);
      this.La = cartel([.78, 1.25, .85], 'ATE', 0xd95a1e, '#8a2a00', .75, .38);
      this.ts = [[.4, .2], [1.15, .2]].map(([x, y]) => PM.tejocote([x, y + .25, .9], { r: .12 })); },
    update(lt, c) {
      const t = tw(lt), te = c.w('espesito,') - .2, ta = c.w('ates.') - .15;
      this.ja.humea(t, 1); this.te.position.y = 1.14 + Math.sin(t * 2.4) * .015;
      const ku = ease(cl((t - .2) / .9)); this.cu.position.set(-.45, lerp(1.05, 1.8, ku), .8); this.cu.rotation.z = Math.sin(t * 2) * .05;
      const L = Math.max(.001, lerp(.05, .55, ku) * (1 - .3 * ease(cl((t - te - .4) / .6)))); this.hilo.scale.set(1, L, 1); this.hilo.position.set(-.45, this.cu.position.y - .05 - L / 2, .79);
      this.gota.position.set(-.45, this.cu.position.y - .08 - L, .8); this.gota.scale.setScalar(Math.max(.001, ku) * (1 + .08 * Math.sin(t * 6)));
      this.L.scale.setScalar(pop(t, te)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > te) c.ev('ding', te, .45);
      const tc = c.w('con') - .1; this.at.scale.setScalar(pop(t, tc, .4)); this.at.rotation.z = Math.sin(t * 2) * .02; if (t > tc) c.ev('pop', tc, .45);
      this.La.scale.setScalar(pop(t, ta)); this.La.rotation.z = Math.sin(t * 2.6) * .04;
      this.ts.forEach((s, i) => { s.scale.setScalar(pop(t, ta + .1 + i * .1, .3)); s.rotation.z = Math.sin(t * 3 + i) * .08; });
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Ponche espesito', 'y ates de tejocote', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿te lo comes o lo dejas en el vaso? ----------
  escena('remate', {
    setup() { interior();
      this.ja = PM.taza([-1.05, .55, .75], null, { color: BARRO, liquido: PON }); this.ja.scale.setScalar(1.5);
      this.te = PM.tejocote([-1.1, .88, .85], { r: .1 });
      this.p = prota([.05, .02, .35], .72);
      this.ls = [[0, 'ME LO COMO', 0x2ec4a6, '#137a66'], [1, 'LO DEJO EN EL VASO', NA, '#a04a00']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('comes') - .2, tb = c.w('dejas') - .2;
      this.ja.humea(t, 1); this.te.position.y = .88 + Math.sin(t * 2.4) * .012;
      A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .04; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Te lo comes', 'o lo dejas en el vaso?', lt - .05, RY);
    }
  });
  P.cierre();
}
