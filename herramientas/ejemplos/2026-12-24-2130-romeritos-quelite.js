// Short 24-dic 21:30 (LARGO ~38 s + cierre) · CARTULINA CHIBI · ¿Los romeritos son romero?
// El romerito (Suaeda torreyana / S. pulvinata, Amaranthaceae) es un QUELITE mexicano de hojas carnosas y casi sin olor; el romero es una
// hierba aromática del Mediterráneo. Crece en suelos salinos y pantanosos (orillas del lago de Texcoco): "quelite salado". Los mexicas lo
// comían con ahuautles (huevecillos de un mosco acuático, sabor a camarón); en la Colonia se cambiaron por tortitas de camarón seco.
// Una explicación de por qué en Navidad: el 24 era día de vigilia (sin carne). Hoy la mayor producción es de San Andrés Mixquic, Tláhuac;
// se cosecha a inicios de diciembre. Fuentes: México Desconocido, El Universal, Excélsior, UNAM Global, Wikipedia, Publimetro (22-dic-2026).
// Pieza nueva: PM.matitaQuelite (matita de hojas carnosas o ramita de romero que brota con g.crece(k); o.manojo).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-24-2130-romeritos-quelite.json OUT ../ejemplos/2026-12-24-2130-romeritos-quelite.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, capsula, tubo, blob } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const RO = 0xe8283c, VE = 0x2e8b57, DO = 0xffc83d, AZ = 0x3d9bff, CA = 0x8a5a2e, MOLE = 0x5b2a1c, QV = 0x7cc95a;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const cocina = () => { ambiente({ top: 0xfff3dc, bottom: 0xfff3dc, fog: 0xfff3dc, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const co = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return co; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.receiveShadow = false; }); return g; };
  // paisaje del valle: cielo, volcanes nevados y agua del lago al fondo
  const valle = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), 0xa9dcf5, [0, 8, -4.2], null, { tinta: false, papel: false });
    const volcan = (x, w, h, z) => { PM.pz(F.poly([[-w, 0], [-w * .18, h], [w * .18, h], [w, 0]]), 0x8fa6c8, [x, .35, z], null, { tinta: .02, papel: .08 });
      PM.det(F.poly([[-w * .42, h * .58], [-w * .18, h], [w * .18, h], [w * .42, h * .58], [w * .2, h * .66], [0, h * .56], [-w * .2, h * .66]]), 0xffffff, [x, .35, z + .015]); };
    volcan(1.15, 1.2, 1.45, -3.6); volcan(-1.3, 1.5, 1.05, -3.65);
    PM.det(F.rect(30, .8, 0), 0x4fb0e0, [0, .2, -3.0]);
    for (let i = -6; i < 6; i++) PM.det(F.rect(.28, .025, .012), 0xd8f1ff, [i * .55 + (i % 2) * .2, .38 + (i % 3) * .07, -2.98]);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // orilla del lago con suelo BLANCO de sal y charquitos
  const orilla = () => { valle();
    sinSombra(PM.pz(F.rect(30, 6, 0), 0xf1ede4, [0, -2.97, -1.7], null, { tinta: false, papel: false }));
    PM.pz(F.rect(30, .07, 0), 0xd9d2c2, [0, .02, -1.69], null, { tinta: false, papel: false });
    for (const [x, y, rx] of [[-1.0, -.35, .28], [.7, -.25, .36], [1.3, -1.1, .3], [-.3, -1.25, .45]]) PM.det(F.elipse(rx, rx * .25), 0x8fd3f0, [x, y, -1.66]);
    for (let i = 0; i < 26; i++) PM.det(F.circ(.025), 0xffffff, [((i * 37) % 30) / 10 - 1.5, -.15 - ((i * 13) % 17) / 10, -1.65]); };
  // tule con su espiga café
  const tule = (pos, h = 1.6) => { const g = group(pos); g.hs = [-.08, .05, .14].map((dx, i) => { const t = group([dx, 0, i * .005], g);
      PM.pz(tubo([[0, 0], [.03, h * .5], [-.02, h * (.85 + i * .06)]], .045, .015), 0x4f9a46, [0, 0, 0], t, { tinta: .008, papel: .03 }); return t; });
    PM.pz(capsula(.32, .07, .07), 0x7a4a26, [.05, h * .92, .02], g, { tinta: .01, papel: .03 });
    g.mece = t => g.hs.forEach((x, i) => x.rotation.z = Math.sin(t * 2 + i) * .04); return g; };
  // mosquito de agua de cartulina (alas que zumban)
  const mosco = (pos, s = .5) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.elipse(.2, .07), 0x4a3f3a, [0, 0, 0], g, { tinta: .01, papel: .03 }); PM.pz(F.circ(.07), 0x4a3f3a, [.22, .02, 0], g, { tinta: .01, papel: .03 });
    PM.det(F.circ(.025), 0xffffff, [.25, .04, .02], g);
    for (const sx of [-1, 0, 1]) PM.det(tubo([[sx * .08, -.03], [sx * .1 + .02, -.17]], .012, .01), 0x4a3f3a, [0, 0, -.01], g);
    g.alas = [-1, 1].map(i => { const a = group([-.02, .05, i * .01], g); PM.pz(F.elipse(.07, .16), 0xeaf6ff, [0, .15, 0], a, { tinta: .008, papel: .02 }); a.rotation.z = i * .3; return a; });
    g.zumba = t => g.alas.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * (.2 + Math.abs(Math.sin(t * 40)) * .5)); return g; };
  // tortita de camarón seco (disco dorado visto de lado con pintitas)
  const tortita = (pos, parent) => { const g = group(pos, parent); PM.pz(F.elipse(.2, .075), 0xc47a2e, [0, 0, 0], g, { tinta: .01, papel: .03 });
    PM.det(F.elipse(.15, .03), 0xe8a24a, [-.02, .025, .012], g); for (const [x, y] of [[-.1, -.01], [.04, .02], [.11, -.02]]) PM.det(F.circ(.018), 0xe8705a, [x, y, .014], g); return g; };
  // huevecitos de ahuautle (bolitas crema)
  const huevos = (pos, n = 9, parent = null) => { const g = group(pos, parent);
    g.bs = Array.from({ length: n }, (_, i) => { const b = PM.pz(F.circ(.035 + (i % 3) * .006), 0xf3e2b0, [((i * 7) % 9) / 9 * .22 - .11, ((i * 5) % 7) / 7 * .3, .01 + i * .001], g, { tinta: .006, papel: .015 }); b.f = i / n; return b; });
    g.aparece = (t, t0) => g.bs.forEach(b => b.scale.setScalar(pop(t, t0 + b.f * .6, .25))); return g; };
  // tenedor con romeritos en mole (va en la mano derecha del chibi)
  const tenedor = (br) => { const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, .75, .03), 0xb9bfcc, [0, .3, 0], h, { tinta: .008, papel: .02 });
    for (const dx of [-.06, -.02, .02, .06]) PM.pz(F.rect(.025, .2, .012), 0xb9bfcc, [dx, .75, 0], h, { tinta: .006, papel: .015 });
    PM.pz(blob([[-.14, .72], [.12, .74], [.17, .86], [.06, .97], [-.08, .95], [-.17, .84]]), MOLE, [0, 0, .02], h, { tinta: .01, papel: .02 });
    for (const [x, y, r] of [[-.08, .9, .5], [.05, .93, -.4], [.1, .82, .9], [-.11, .8, -1]]) { const c = group([x, y, .04], h); c.rotation.z = r; PM.pz(capsula(.1, .04, .035), QV, [0, .05, 0], c, { tinta: .006, papel: .01 }); }
    return h; };
  // penacho de plumas sobre la cabeza del chibi
  const penacho = (p) => { const g = group([0, .36, -.04], p.head); const cols = [VE, RO, DO, AZ, DO, RO, VE];
    cols.forEach((c, i) => { const a = (i - 3) * .32, f = group([0, 0, -i * .002], g); f.rotation.z = a; PM.pz(F.elipse(.085, .3), c, [0, .3, 0], f, { tinta: .01, papel: .03 }); PM.det(F.rect(.012, .4, 0), 0xffffff, [0, .28, .01], f); });
    PM.pz(F.rect(.9, .1, .04), DO, [0, .02, .09], g, { tinta: .01, papel: .02 }); PM.det(F.circ(.04), VE, [0, .02, .12], g); return g; };
  // canoa de madera vista de lado
  const canoa = (pos) => { const g = group(pos); PM.pz(F.poly([[-.95, .32], [.95, .32], [.75, 0], [-.75, 0]]), CA, [0, 0, 0], g, { tinta: .016, papel: .05 });
    PM.det(F.rect(1.8, .05, 0), 0xb07a46, [0, .27, .02], g); PM.det(F.rect(1.4, .025, 0), 0x6a4020, [0, .12, .02], g); return g; };
  // olas del canal (rayitas que se deslizan)
  const canal = () => { sinSombra(PM.pz(F.rect(30, 6, 0), 0x5bb4e0, [0, -2.9, -1.0], null, { tinta: false, papel: false })); const g = group([0, 0, -.95]);
    g.ls = Array.from({ length: 10 }, (_, i) => PM.det(F.rect(.3, .025, .012), 0xd8f1ff, [0, 0, 0], g)); g.update = t => g.ls.forEach((l, i) => l.position.set(((i * .7 + t * .25) % 3.4) - 1.7, -.15 - (i % 4) * .3, 0)); g.update(0); return g; };

  // ---------- 1 · gancho: cena de Nochebuena; levanta romeritos con el tenedor; ¿romero chiquito? → ✗ ----------
  escena('gancho', {
    setup() { cocina();
      this.p = prota([-.6, .02, -.3], .7); this.te = tenedor(this.p.brazos[1]); this.te.scale.setScalar(1.5);
      this.me = PM.mesaCena([-.3, 0, .3], { w: 2.0, alto: .45 });
      this.pl = PM.platoComida([-.05, .49, .35], { w: .75, color: MOLE });
      this.ro = PM.matitaQuelite([.95, .02, .4], { tipo: 'romero', s: 1.3 });
      this.L = cartel([.92, 2.3, .9], '¿ROMERO\nCHIQUITO?', VE, '#1d5e3a', 1.0, .5);
      this.X = PM.marca([.95, 1.1, .9], false, 1.3); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('romeritos') - .1, tn = c.w('no') - .05, tq = c.w('romero') - .1;
      A.parpadea(this.p, t, .8); this.p.position.y = .02;
      const br = this.p.brazos[1], kk = ease(cl((t - .1) / .4)); br.rotation.z = br.r0 + lerp(.2, 2.0, kk) + Math.sin(t * 4) * .04; this.te.rotation.z = -br.rotation.z + .1;
      if (t < 2.9) habla(this.p, t); this.p.boca(t > tn && t < 3.0 ? 'abierta' : 'feliz'); A.ladea(this.p, t > tq ? .3 : 0, 1);
      this.ro.mece(t, .04); this.ro.scale.setScalar(1.3 * pop(t, tr + .3));
      this.L.scale.setScalar(pop(t, tq)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tq) c.ev('pop', tq, .3);
      this.X.scale.setScalar(1.3 * pop(t, tn + .1)); if (t > tn + .1) c.ev('ding', tn + .1, .35);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Romeritos =', '¿romero chiquito?', lt - .05, RY);
    }
  });

  // ---------- 2 · mito: balanza ROMERO (Europa, huele) vs ROMERITO (quelite mexicano, carnoso, sin olor) ----------
  escena('mito', {
    setup() { cocina();
      this.p = prota([-1.12, .02, .3], .5, { mira: 1 });
      this.ba = PM.balanza([.25, .25, .4], { w: 1.6 });
      this.ro = PM.matitaQuelite([0, .02, .03], { tipo: 'romero', s: .75 }, this.ba.platos[0]);
      this.qu = PM.matitaQuelite([0, .02, .03], { s: .8 }, this.ba.platos[1]);
      this.ol = PM.olor([-.55, 1.45, .6], 0xc7e88a);
      this.L1 = cartel([-.5, 2.35, .9], 'ROMERO\nEuropa', 0x6a8f5a, '#2f4a2a', .92, .5);
      this.L2 = cartel([.88, 2.35, .9], 'ROMERITO\nMéxico', VE, '#1d5e3a', .98, .5); },
    update(lt, c) {
      const t = tw(lt), to = c.w('olorosa') - .1, tr = c.w('romerito') - .1, tc = c.w('carnoso') - .1, ts = c.w('sin') - .1;
      A.parpadea(this.p, t, 1.4); this.p.position.y = .02;
      this.ro.mece(t, .03); this.qu.mece(t + 1, .03);
      this.ba.inclina(lerp(0, .12, ease(cl((t - tc) / .6))) + Math.sin(t * 2) * .01);
      this.L1.scale.setScalar(pop(t, .15)); this.L1.rotation.z = Math.sin(t * 2.4) * .03;
      this.L2.scale.setScalar(pop(t, tr)); this.L2.rotation.z = -Math.sin(t * 2.4) * .03; if (t > tr) c.ev('pop', tr, .3);
      this.ol.position.y = 1.45 - lerp(0, .1, ease(cl((t - tc) / .6))); this.ol.update(t, t > to && t < tr + .4 ? 1 : 0, -.2);
      const hu = t > to && t < tr ? 1 : 0; this.p.rotation.z = -.12 * ease(cl((t - to) / .3)) * hu; A.preocupa(this.p, t > ts ? .4 : 0);
      this.p.boca(hu ? 'feliz' : t > ts ? 'apretada' : 'abierta'); if (!hu && t < 6.0) habla(this.p, t);
      if (t > tc) c.ev('whoosh', tc, .35);
      cam([.1, 1.2, lerp(10.4, 10.0, ease(cl(lt / 6)))], [.1, 1.15, 0], 34);
      rotulo(t < tr ? 'El romero: de Europa' : 'El romerito: quelite', t < tr ? 'y muy oloroso' : 'carnoso y casi sin olor', t < tr ? lt - .05 : lt - tr, RY);
    }
  });

  // ---------- 3 · salado: orilla del lago de Texcoco con suelo de sal; las matitas brotan; el chibi prueba: ¡salado! ----------
  escena('salado', {
    setup() { orilla();
      this.ms = [[-.25, .02, .1, .75], [.35, .02, .15, .9], [.9, .02, .1, .7], [1.25, .02, .2, .6], [.6, .02, .35, .55]].map(([x, y, z, s]) => PM.matitaQuelite([x, y, z], { s, k: 0 }));
      this.p = prota([-.95, .02, .3], .55, { mira: 1 });
      this.L1 = cartel([.55, 2.4, .9], 'Lago de Texcoco', AZ, '#1f4fbf', 1.3, .34);
      this.L2 = cartel([-.05, 1.9, .9], 'QUELITE SALADO', VE, '#1d5e3a', 1.5, .38); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('crece') - .1, tx = c.w('Texcoco.') - .15, tq = c.w('quelite') - .1, sb = c.w('salados') - .1;
      this.ms.forEach((m, i) => { m.crece(ease(cl((t - tc - i * .2) / .9))); m.mece(t + i, .04); if (t > tc + i * .2) c.ev('pop', tc + i * .2, .2); });
      A.parpadea(this.p, t, .5); this.p.position.y = .02;
      const pr = t > sb && t < tc + 3.0 ? 1 : 0;   // prueba una hojita: cara de salado
      const br = this.p.brazos[1]; br.rotation.z = br.r0 + lerp(0, 1.9, ease(cl((t - sb + .3) / .3)) * (t < tc + 3.0 ? 1 : 1 - ease(cl((t - tc - 3.0) / .3))));
      A.preocupa(this.p, pr * .8); if (pr) A.tiembla(this.p, t, .25, -.95);
      this.p.boca(pr ? 'apretada' : 'abierta'); if (!pr && t < 6.0) habla(this.p, t);
      this.L1.scale.setScalar(pop(t, tx)); this.L1.rotation.z = Math.sin(t * 2.4) * .03; if (t > tx) c.ev('pop', tx, .3);
      this.L2.scale.setScalar(pop(t, tq)); this.L2.rotation.z = -Math.sin(t * 2.4) * .03; if (t > tq) c.ev('ding', tq, .35);
      cam([.1, 1.2, lerp(10.6, 10.0, ease(cl(lt / 6)))], [.1, 1.15, 0], 34);
      rotulo('La sorpresa:', 'crece en suelo salado', lt - .05, RY);
    }
  });

  // ---------- 4 · aztecas: con penacho junto al lago; moscos de agua dejan HUEVECITOS en un tule: ahuautles = sabor a camarón ----------
  escena('aztecas', {
    setup() { orilla();
      this.tu = tule([.85, .02, .1], 1.55); this.hv = huevos([.82, .45, .2], 11);
      this.mo = [mosco([.4, 1.4, .5], .55), mosco([1.2, 1.1, .5], .45)];
      this.qs = [[-.2, .02, .15, .55], [.25, .02, .2, .5]].map(([x, y, z, s]) => PM.matitaQuelite([x, y, z], { s }));
      this.p = prota([-.85, .02, .3], .58, { mira: 1 }); this.pe = penacho(this.p);
      this.L = cartel([.25, 2.35, .9], 'AHUAUTLES\n¡saben a camarón!', DO, '#7a5200', 1.45, .52); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('ahuautles:') - .1, th = c.w('huevecitos') - .1, tc = c.w('camarón.') - .1;
      this.tu.mece(t); this.qs.forEach((m, i) => m.mece(t + i, .03));
      this.mo.forEach((m, i) => { m.zumba(t); const a = t * (1.6 + i * .3) + i * 2; m.position.set(.85 + Math.cos(a) * (.4 + i * .1), 1.15 + Math.sin(a * 1.3) * .3, .5); m.scale.x = (Math.sin(a) > 0 ? -1 : 1) * Math.abs(m.scale.y); });
      this.hv.aparece(t, th);
      A.parpadea(this.p, t, 2.0); this.p.position.y = .02;
      const br = this.p.brazos[1], kk = ease(cl((t - th) / .35)); br.rotation.z = br.r0 + kk * 1.4 + Math.sin(t * 4) * .04 * kk;
      this.p.boca(t > tc ? 'feliz' : 'abierta'); if (t < tc + .4) habla(this.p, t); this.pe.rotation.z = Math.sin(t * 3) * .03;
      this.L.scale.setScalar(pop(t, ta)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > ta) c.ev('pop', ta, .3); if (t > tc) c.ev('ding', tc, .35);
      cam([0, 1.2, lerp(10.0, 10.5, ease(cl(lt / 5.5)))], [0, 1.15, 0], 34);
      rotulo('Los aztecas', 'los comían con ahuautles', lt - .05, RY);
    }
  });

  // ---------- 5 · Colonia: los huevecitos del comal se vuelven (pop) tortitas de camarón seco ----------
  escena('colonia', {
    setup() { cocina();
      PM.pz(F.rect(1.9, .9, .04), 0xf3efe6, [.25, .45, .1], null, { tinta: .016, papel: .05 });
      this.co = PM.comal([.25, .9, .2], { w: 1.5 });
      this.hv = huevos([.25, .9 + .44, .35], 12); this.hv.scale.set(3, .6, 1);
      this.ts = [-.33, .25, .83].map((x, i) => tortita([x, .9 + .5, .35 + i * .01]));
      this.p = prota([-1.0, .02, .5], .55, { mira: 1 });
      this.L = cartel([.25, 2.35, .9], 'TORTITAS DE\nCAMARÓN SECO', 0xc47a2e, '#6a3a10', 1.4, .52); },
    update(lt, c) {
      const t = tw(lt), tk = c.w('cambiaron') - .1, tt = c.w('tortitas') - .1;
      this.co.fuego(1, t);
      const kh = 1 - ease(cl((t - tk) / .35)); this.hv.visible = kh > .02; this.hv.scale.set(3 * Math.max(.001, kh), .6 * Math.max(.001, kh), 1);
      this.ts.forEach((g, i) => { g.scale.setScalar(pop(t, tk + .3 + i * .15)); g.position.y = .9 + .5 + Math.abs(Math.sin(t * 3 + i)) * .02; if (t > tk + .3 + i * .15) c.ev('pop', tk + .3 + i * .15, .2); });
      A.parpadea(this.p, t, .3); this.p.position.y = .02; this.p.boca(t > tt + .6 ? 'feliz' : 'abierta'); if (t < 3.0) habla(this.p, t);
      const br = this.p.brazos[1]; br.rotation.z = br.r0 + ease(cl((t - tt) / .3)) * 1.3 + Math.sin(t * 5) * .05;
      this.L.scale.setScalar(pop(t, tt)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tt) c.ev('ding', tt, .35);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('En la Colonia:', 'tortitas de camarón', lt - .05, RY);
    }
  });

  // ---------- 6 · vigilia: ¿por qué en Navidad? calendario 24 DIC + VIGILIA: sin carne (bistec tachado) ----------
  escena('vigilia', {
    setup() { cocina();
      this.p = prota([-.85, .02, .3], .6, { mira: 1 });
      this.q = PM.pregunta([-.45, 1.75, .6], .5, DO);
      this.cal = PM.calendario([.75, 1.5, .5], 'DIC', 24, { w: .78, h: .8, color: RO });
      this.bi = group([.75, .55, .6]); PM.pz(blob([[-.38, .05], [-.3, .2], [0, .24], [.3, .18], [.4, .0], [.25, -.17], [-.05, -.2], [-.33, -.12]]), 0xf3e2d0, [0, 0, 0], this.bi, { tinta: .012, papel: .04 });
      PM.det(blob([[-.32, .04], [-.25, .16], [0, .19], [.25, .14], [.33, .0], [.2, -.12], [-.05, -.15], [-.28, -.09]]), 0xc8505a, [0, 0, .015], this.bi);
      this.X = PM.marca([1.05, .78, .8], false, .9);
      this.L = cartel([.6, 2.55, .9], 'VIGILIA: sin carne', 0x8f5cff, '#4b2a99', 1.45, .36); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('veinticuatro') - .1, tg = c.w('vigilia,') - .1, tc = c.w('carne.') - .1;
      A.parpadea(this.p, t, 1.0); this.p.position.y = .02;
      const duda = t < c.w('Una') ? 1 : 0; A.ladea(this.p, duda * (.35 + .08 * Math.sin(t * 3)), 1); A.preocupa(this.p, duda * .4);
      this.q.scale.setScalar(.5 * (t < c.w('Una') + .2 ? pop(t, .05) : Math.max(.001, 1 - (t - c.w('Una') - .2) / .25))); this.q.rotation.z = Math.sin(t * 3) * .1;
      if (t < 4.7) habla(this.p, t); this.p.boca(t > 4.6 ? 'feliz' : 'abierta');
      this.cal.scale.setScalar(pop(t, tv)); this.cal.columpia(t); if (t > tv) c.ev('pop', tv, .3);
      this.L.visible = t > tg; this.L.scale.setScalar(pop(t, tg)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tg) c.ev('pop', tg, .3);
      this.bi.scale.setScalar(pop(t, tg + .2)); this.bi.rotation.z = Math.sin(t * 2) * .05;
      this.X.scale.setScalar(.9 * pop(t, tc)); if (t > tc) c.ev('ding', tc, .35);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué en Navidad?', t < tv ? 'una explicación' : 'el 24 era vigilia', t < tv ? lt - .05 : lt - tv, RY);
    }
  });

  // ---------- 7 · Mixquic: chinampas con romeritos; el chibi en canoa con manojos; se cosechan en DICIEMBRE ----------
  escena('mixquic', {
    setup() { valle();
      PM.pz(F.rect(30, .55, 0), 0x6ab04c, [0, .3, -1.6], null, { tinta: false, papel: false }); PM.det(F.rect(30, .06, 0), 0x4f8a3a, [0, .05, -1.58]);
      this.ms = Array.from({ length: 9 }, (_, i) => PM.matitaQuelite([-1.6 + i * .4, .5, -1.5], { s: .55 }));
      this.ca = canal();
      this.p = prota([-.6, .05, .2], .5, { mira: 1 });
      this.cn = canoa([-.6, -.15, .45]);
      this.mj = [-.25, .05, .3].map((x, i) => PM.matitaQuelite([x, .3, -.02], { manojo: true, s: .55 }, this.cn));
      this.L = cartel([.15, 2.4, .9], 'MIXQUIC, TLÁHUAC', VE, '#1d5e3a', 1.55, .36);
      this.cal = PM.calendario([.95, 1.55, .5], 'COSECHA', 'DIC', { w: .72, h: .72, color: RO }); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('Mixquic,') - .1, tc = c.w('cosechan') - .1, td = c.w('diciembre.') - .15;
      this.ca.update(t); this.ms.forEach((m, i) => m.mece(t + i, .04));
      const x = lerp(-.85, -.1, ease(cl(lt / 4.6))), y = Math.sin(t * 2.2) * .02; this.cn.position.set(x, -.15 + y, .45); this.cn.rotation.z = Math.sin(t * 2.2) * .02;
      this.p.position.set(x, .05 + y, .2); A.parpadea(this.p, t, 1.6);
      this.mj.forEach((m, i) => m.scale.setScalar(.55 * pop(t, tc + i * .2))); if (t > tc) c.ev('pop', tc, .3);
      const br = this.p.brazos[1]; br.rotation.z = br.r0 + (t > tc && t < tc + 1.2 ? 1.2 + Math.sin(t * 8) * .3 : .2);
      this.p.boca(t > 4.2 ? 'feliz' : 'abierta'); if (t < 4.2) habla(this.p, t);
      this.L.scale.setScalar(pop(t, tm)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tm) c.ev('pop', tm, .3);
      this.cal.scale.setScalar(pop(t, td)); this.cal.columpia(t); if (t > td) c.ev('ding', td, .35);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.6)))], [0, 1.15, 0], 34);
      rotulo('Hoy casi todos', 'vienen de Mixquic', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿te gustan o se los dejas a otros? dos letreros con pop y gesto de duda ----------
  escena('remate', {
    setup() { cocina();
      this.me = PM.mesaCena([0, 0, .9], { w: 2.6, alto: .45 });
      this.pl = PM.platoComida([0, .49, .95], { w: .8, color: MOLE });
      this.p = prota([-.05, .02, .4], .72, { mira: 0 });
      this.ls = [[0, '¡ME\nENCANTAN!', VE, '#1d5e3a'], [1, 'SE LOS\nDEJO', 0x8f5cff, '#4b2a99']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('gustan') - .25, tb = c.w('dejas') - .25;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, kk = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, kk) + Math.sin(t * 5 + i) * .04 * kk; h.rotation.z = -br.rotation.z - s * .36 * kk; h.visible = kk > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * kk + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'apretada' : 'abierta'); if (t < tb + .5) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
      rotulo('¿Te gustan', 'o se los dejas?', lt - .05, RY);
    }
  });
  P.cierre();
}
