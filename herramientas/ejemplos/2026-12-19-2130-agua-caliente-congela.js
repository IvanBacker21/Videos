// Short 19-dic 21:30 (LARGO ~38 s + cierre) · CARTULINA CHIBI · ¿El agua caliente se congela más rápido que la fría? (efecto Mpemba)
// Erasto Mpemba (Tanzania, 1963) notó que su mezcla de helado caliente se congelaba antes; Aristóteles ya describía algo parecido.
// Burridge y Linden (Scientific Reports, 2016) lo midieron con cuidado y no hallaron evidencia repetible; la evaporación es una de las
// explicaciones (el caliente pierde agua). Sigue en debate. Truco: agua fría en recipiente bajito (PBS NOVA; PMC5121640).
// Piezas nuevas: PM.vasoCongela (vaso/charola/tazón que se congela, con carita) y PM.cronometro.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-19-2130-agua-caliente-congela.json OUT ../ejemplos/2026-12-19-2130-agua-caliente-congela.js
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
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, NA = 0xff9a2a, MO = 0x7b5cff, AZ = 0x3d9bff;
  const prota = (pos, es = .7, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const cientifico = (pos, es, o = {}) => PM.chibi(pos, { ropa: 0xf4f6f8, pantalon: 0x4a5568, tenis: 0x6b7280, lentes: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const linea = (pts, w, col, par, z = .016) => PM.det(P.tubo(pts, w, w), col, [0, 0, z], par);
  const V = new THREE.Vector3();
  const mano = (p, i) => { p.updateMatrixWorld(true); p.brazos[i].children.at(-1).getWorldPosition(V); return [V.x, V.y, V.z]; };
  const cocina = (o = {}) => { ambiente({ top: 0xfbe6c8, bottom: 0xfbe6c8, fog: 0xfbe6c8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cocina(o); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const fondo = (col = 0xbfe3f5) => { ambiente({ top: col, bottom: col, fog: col, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // velo de "recuerdo" sepia delante de todo
  const sepia = () => { const g = group([0, 1.2, 2.6]); PM.pz(F.rect(8, 10, 0), 0xd9b77a, [0, 0, 0], g, { tinta: false, papel: false });
    g.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; m.material.opacity = .22; m.material.depthWrite = false; } }); return g; };
  // pizarrón escolar con garabatos de gis
  const pizarron = (pos) => { const g = group(pos); PM.pz(F.rect(2.3, 1.1, .04), 0x8a5a2e, [0, 0, 0], g, { tinta: .016, papel: .06 });
    PM.det(F.rect(2.15, .95, .01), 0x2f5d46, [0, 0, .03], g);
    linea([[-.9, .25], [-.5, .3], [-.2, .22]], .016, 0xeaf2ea, g, .04); linea([[-.9, .05], [-.35, .08]], .016, 0xeaf2ea, g, .04);
    linea([[.3, .2], [.5, .32], [.7, .18], [.9, .3]], .016, 0xeaf2ea, g, .04); PM.det(F.circ(.07), 0xeaf2ea, [.55, -.15, .04], g); PM.det(F.circ(.055), 0x2f5d46, [.55, -.15, .042], g);
    return g; };

  // ---------- 1 · gancho: dos vasos con carita, caliente y fría, entran al congelador; cronómetro y ¿CUÁL GANA? ----------
  escena('gancho', {
    setup() { this.k = cocina();
      this.re = PM.refri([.9, .02, -.25], { w: .95, h: 2.05 });
      this.p = prota([-.72, .02, .5], .66);
      this.vc = PM.vasoCongela([0, 0, .7], { temp: 'caliente' }); this.vf = PM.vasoCongela([0, 0, .7], { temp: 'fria' });
      this.cr = PM.cronometro([-.55, 2.0, .9], { r: .26, color: RO });
      this.L1 = cartel([.0, 2.45, .95], '¿CUÁL GANA?', MO, '#4a2fbf', 1.5, .42);
      this.L2 = cartel([.55, 1.95, .95], 'CALIENTE', RO, '#a8202e', .95, .32); this.L3 = cartel([.55, 1.55, .95], 'FRÍA', AZ, '#1d5fae', .95, .32); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tcg = c.w('congela') - .15, tr = c.w('rápido') - .1, tf = c.w('fría?') - .15, tj = c.w('Muchos') - .05;
      A.parpadea(p, t, .9); p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .012;
      const ko = ease(cl((t - tcg + .5) / .45)); this.re.abre(ko); this.re.frio(t, ko);
      // los brazos sostienen los vasos y luego los lanzan al congelador
      const b0 = p.brazos[0], b1 = p.brazos[1], kl = cl((t - tcg) / .7);
      b1.rotation.z = b1.r0 + lerp(1.0, 1.5, ease(cl((t - tcg) / .25))) + Math.sin(t * 3) * .04; b0.rotation.z = b0.r0 - lerp(.6, 1.2, ease(cl((t - tcg - .1) / .25))) + Math.sin(t * 3.4) * .04;
      const [h1x, h1y] = mano(p, 1), [h0x, h0y] = mano(p, 0);
      const dest = [[.68, 1.12], [1.1, 1.12]], vs = [this.vc, this.vf], hs = [[h1x, h1y], [h0x, h0y]];
      vs.forEach((v, i) => { const k = ease(cl((t - tcg - i * .12) / .55)); const [hx, hy] = hs[i];
        v.position.set(lerp(hx + (i ? -.05 : .05), dest[i][0], k), lerp(hy - .3, dest[i][1], k) + Math.sin(k * Math.PI) * .35, lerp(.75, -.22, k)); v.scale.setScalar(lerp(.85, .62, k));
        v.rotation.z = Math.sin(k * Math.PI) * (i ? .3 : -.3); v.parpa(t, i * .8); v.cara(k > .9 ? 'frio' : 'feliz'); });
      this.vc.vapor(t, 1 - ease(cl((t - tcg - .6) / .8)));
      if (t > tcg + .5) c.ev('pop', tcg + .5, .35);
      this.cr.scale.setScalar(pop(t, tr)); this.cr.update(Math.max(0, t - tr), .5); this.cr.clic(t > tr && t < tr + .2 ? 1 : 0); if (t > tr) c.ev('ding', tr, .4);
      this.L1.scale.setScalar(pop(t, tf)); this.L1.rotation.z = Math.sin(t * 2.4) * .03; if (t > tf) c.ev('pop', tf, .45);
      this.L2.scale.setScalar(pop(t, tcg + .7)); this.L3.scale.setScalar(pop(t, tcg + .85)); this.L2.position.x = this.L3.position.x = .9;
      this.L2.position.y = 1.95; this.L3.position.y = .62;
      if (t < tj) habla(p, t); else { A.ladea(p, .2 * Math.sin((t - tj) * 5), 1); }
      p.boca(t > tj ? 'abierta' : 'feliz');
      cam([0, 1.2, lerp(10.7, 10.2, ease(cl(lt / 4.3)))], [0, 1.15, 0], 34);
      rotulo('¿Agua caliente o fría?', '¿cuál se congela antes?', lt - .05, RY);
    }
  });

  // ---------- 2 · helado: recuerdo sepia: un estudiante mete su mezcla de helado caliente y se congela primero ----------
  escena('helado', {
    setup() { fondo(0xf1dfb8); this.pi = pizarron([-.25, 1.95, -1.2]); this.se = sepia();
      this.e = PM.chibi([-1.6, .02, .45], { piel: 0x7a4a2e, ropa: 0xf2efe6, pantalon: 0x7a6a48, tenis: 0x4a3a2a, colPelo: 0x1a1210, boca: 'feliz', mira: 0, escala: .62 });
      this.cg = PM.refri([.95, .02, -.25], { w: .85, h: 1.55, color: 0xf4f1ea });
      this.t1 = PM.vasoCongela([0, 0, .75], { forma: 'tazon', w: .52, h: .28, color: NA, agua: 0xfff1d6 });
      this.t2 = PM.vasoCongela([1.12, .74, -.22], { forma: 'tazon', w: .4, h: .22, color: AZ, agua: 0xfff1d6 }); this.t2.scale.setScalar(.85);
      this.L1 = cartel([0, 2.45, .95], '¡SE CONGELÓ PRIMERO!', VE, '#137a66', 2.25, .42);
      this.L2 = cartel([-.25, .0, .95], 'HELADO CALIENTE', NA, '#a04a00', 1.6, .36); },
    update(lt, c) {
      const t = tw(lt), e = this.e, th = c.w('helado') - .15, tc = c.w('congelaba') - .2, ta = c.w('antes') - .1;
      A.parpadea(e, t, .5);
      const kw = ease(cl(t / 1.8)); e.position.x = lerp(-1.6, -.75, kw); e.position.y = .02 + (kw < 1 ? Math.abs(Math.sin(t * 9)) * .03 : 0);
      e.piernas.forEach((pp, i) => pp.rotation.z = pp.r0 + (kw < 1 ? Math.sin(t * 9 + i * Math.PI) * .25 : 0));
      const b1 = e.brazos[1], b0 = e.brazos[0], kd = ease(cl((t - tc + .5) / .5));
      b1.rotation.z = b1.r0 + lerp(1.1, 1.55, kd); b0.rotation.z = b0.r0 - lerp(1.1, .3, kd);
      const ko = ease(cl((t - tc + .8) / .4)); this.cg.abre(ko); this.cg.frio(t, ko * .7);
      const [hx, hy] = mano(e, 1), kv = ease(cl((t - tc + .3) / .5));
      this.t1.position.set(lerp(hx + .05, .78, kv), lerp(hy - .12, .74, kv) + Math.sin(kv * Math.PI) * .25, lerp(.75, -.21, kv)); this.t1.scale.setScalar(lerp(1, .82, kv));
      this.t1.vapor(t, 1 - ease(cl((t - ta) / .5))); this.t1.parpa(t, .3); this.t2.parpa(t, 1.4);
      const kc = ease(cl((t - ta) / .5)); this.t1.congela(kc); this.t1.brilla(t, kc); this.t1.cara(kc > .5 ? 'sorpresa' : 'feliz'); this.t2.cara(t > ta ? 'sorpresa' : 'feliz');
      if (t > ta) c.ev('ding', ta, .45); if (t > tc + .2) c.ev('pop', tc + .2, .35);
      e.boca(t > ta ? 'abierta' : 'feliz'); A.ladea(e, t > ta ? .3 : 0, 1); if (t > ta) A.preocupa(e, .0);
      this.L2.scale.setScalar(pop(t, th)); this.L2.position.set(lerp(-.25, -.6, kv), .0, .95);
      this.L1.scale.setScalar(pop(t, ta + .15)); this.L1.rotation.z = Math.sin(t * 2.4) * .02; if (t > ta + .15) c.ev('pop', ta + .15, .45);
      cam([0, 1.2, lerp(10.5, 10.0, ease(cl(lt / 6)))], [0, 1.15, 0], 34);
      rotulo('Erasto Mpemba', 'Tanzania, 1963', lt - .05, RY);
    }
  });

  // ---------- 3 · aristoteles: pergamino que se desenrolla con un busto griego y un charco que se hace hielo ----------
  escena('aristoteles', {
    setup() { fondo(0xf6e7c4);
      this.pg = group([0, 1.15, .6]);
      this.hoja = group([0, 0, 0], this.pg); PM.pz(F.rect(2.3, 1.5, .03), 0xf3dfae, [0, 0, 0], this.hoja, { tinta: .016, papel: .06 });
      for (const y of [.55, -.55]) linea([[-1.0, y], [1.0, y]], .012, 0xc9a25e, this.hoja, .03);
      // busto griego genérico (cabeza con rizos y barba, hombros y pedestal)
      PM.pz(F.circ(.48), 0x8fc3ea, [-.5, -.05, .1], this.hoja, { tinta: .014, papel: false });
      const b = this.bu = group([-.5, -.25, .16], this.hoja), MA = 0xeae4d8;
      PM.pz(F.rect(.42, .14, .02), 0xd8d2c4, [0, -.35, 0], b, { tinta: .012, papel: false }); PM.pz(F.poly([[-.36, -.28], [.36, -.28], [.24, -.02], [-.24, -.02]]), MA, [0, 0, .01], b, { tinta: .012, papel: false });
      PM.pz(F.nube(.5), MA, [0, .12, .02], b, { tinta: .012, papel: false }); PM.pz(F.circ(.2), MA, [0, .3, .03], b, { tinta: .012, papel: false });
      for (let i = 0; i < 7; i++) { const a = Math.PI * (.1 + .8 * i / 6); PM.pz(F.circ(.07), 0xc9c0ae, [Math.cos(a) * .19, .3 + Math.sin(a) * .17, .025], b, { tinta: .008, papel: false }); }
      PM.pz(F.circ(.2), MA, [0, .3, .035], b, { tinta: false, papel: false });
      for (const x of [-.07, .07]) PM.det(F.elipse(.022, .032), 0x4a4338, [x, .32, .05], b);
      this.cl = PM.det(F.arco(.04, .012, Math.PI * 1.15, Math.PI * 1.85), 0x4a4338, [0, .25, .05], b); PM.pz(F.nube(.22), 0xd6cfc0, [0, .17, .045], b, { tinta: .01, papel: false });
      // charco que se congela
      this.ch = group([.5, -.25, .14], this.hoja); PM.pz(F.elipse(.42, .13), 0x5ab4ff, [0, 0, 0], this.ch, { tinta: .012, papel: false });
      this.hi = PM.det(F.elipse(.4, .12), 0xdff4ff, [0, 0, .012], this.ch); this.br = [[-.25, .1], [.2, .14], [.32, -.05]].map(([x, y]) => PM.det(F.estrella(4, .07, .022), 0xffffff, [x, y, .02], this.ch));
      this.fl = PM.det(F.rect(.05, .3, .01), 0xa07a3a, [.5, .15, .16], this.hoja); PM.det(F.poly([[-.06, 0], [.06, 0], [0, -.1]]), 0xa07a3a, [0, -.2, 0], this.fl);
      this.ro = [-1, 1].map(s => { const r = group([0, 0, .06], this.pg); PM.pz(F.rect(.16, 1.65, .05), 0xe2c98e, [0, 0, 0], r, { tinta: .016, papel: .06 });
        for (const y of [.86, -.86]) PM.pz(F.circ(.1), 0xa0743a, [0, y, .01], r, { tinta: .012, papel: false }); r.s = s; return r; });
      this.p = prota([-1.05, .02, .9], .5);
      this.L = cartel([0, 2.45, .95], 'HACE MÁS DE 2,300 AÑOS', AM, '#a06a00', 2.4, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tar = c.w('Aristóteles') - .15, tpa = c.w('parecido') - .3;
      const ku = ease(cl((t - .1) / .9)); this.hoja.scale.x = Math.max(.001, ku); this.ro.forEach(r => r.position.x = r.s * (.08 + 1.1 * ku));
      this.bu.visible = this.ch.visible = this.fl.visible = ku > .6;
      const kb = pop(t, tar); this.bu.scale.setScalar(kb); this.bu.rotation.z = Math.sin(t * 2) * .03; if (t > tar) c.ev('pop', tar, .4);
      this.cl.rotation.z = 0;
      const kh = ease(cl((t - tpa) / .5)); this.hi.scale.setScalar(Math.max(.001, kh)); this.hi.visible = kh > .02;
      this.br.forEach((s, i) => { s.visible = kh > .6; s.scale.setScalar(Math.max(.001, kh * (.6 + .5 * Math.abs(Math.sin(t * 5 + i * 2))))); s.rotation.z = t * 2 + i; });
      this.fl.scale.setScalar(t > tpa - .3 ? 1 : .001); this.fl.position.y = .2 + Math.sin(t * 6) * .03; if (t > tpa) c.ev('ding', tpa, .4);
      A.parpadea(p, t, .2); p.position.y = .02 + Math.abs(Math.sin(t * 2.4)) * .01; const b = p.brazos[1]; b.rotation.z = b.r0 + 1.1 + Math.sin(t * 4) * .06;
      A.ladea(p, t > tpa ? .25 : 0, 1); p.boca(t > tpa ? 'abierta' : 'feliz'); if (t < tpa) habla(p, t);
      this.L.scale.setScalar(pop(t, tar + .2)); this.L.rotation.z = Math.sin(t * 2.4) * .02; if (t > tar + .2) c.ev('pop', tar + .2, .4);
      if (t > .1) c.ev('whoosh', .1, .5);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.8)))], [0, 1.15, 0], 34);
      rotulo('Aristóteles', 'ya lo contaba', lt - .05, RY);
    }
  });

  // ---------- 4 · sorpresa: laboratorio 2016: dos científicos miden con termómetros y cae el sello NO SE ENCONTRÓ ----------
  escena('sorpresa', {
    setup() { fondo(0xd6ecf7);
      this.gr = group([0, 1.75, -.6]); PM.pz(F.rect(1.5, 1.0, .04), 0xffffff, [0, 0, 0], this.gr, { tinta: .016, papel: .06 });
      linea([[-.6, -.38], [.62, -.38]], .02, 0x2a1f2e, this.gr, .03); linea([[-.6, -.38], [-.6, .4]], .02, 0x2a1f2e, this.gr, .03);
      this.l1 = group([0, 0, .035], this.gr); linea([[-.55, .3], [-.2, .05], [.15, -.12], [.55, -.25]], .025, RO, this.l1, 0);
      this.l2 = group([0, 0, .04], this.gr); linea([[-.55, -.05], [-.2, -.15], [.15, -.22], [.55, -.28]], .025, AZ, this.l2, 0);
      this.m1 = PM.det(F.rect(1.2, .9, .01), 0xffffff, [.0, 0, .05], this.gr);
      this.s1 = cientifico([-.85, .02, .4], .6, { pelo: 'chongo', colPelo: 0x5a3a22, piel: 0xf0c8a0 });
      this.s2 = cientifico([.85, .02, .4], .6, { colPelo: 0x8a8a8a, piel: 0xd9a07a });
      this.mesa = group([0, .02, .55]); PM.pz(F.rect(1.1, .06, .04), 0x8a5a2e, [0, .55, 0], this.mesa, { tinta: .012, papel: .04 });
      for (const x of [-.45, .45]) PM.pz(F.rect(.06, .55, .02), 0x7a4a1e, [x, .27, -.02], this.mesa, { tinta: .01, papel: .03 });
      this.va = [PM.vasoCongela([-.2, .6, .62], { temp: 'caliente', cara: false }), PM.vasoCongela([.2, .6, .62], { temp: 'fria', cara: false })]; this.va.forEach(v => v.scale.setScalar(.55));
      this.te = [PM.termometro([0, 0, .7], { h: .7, color: 0xff4d5e, copo: false }), PM.termometro([0, 0, .7], { h: .7, copo: false })];
      this.L = cartel([0, 2.45, .95], '2016', MO, '#4a2fbf', .9, .42);
      this.se = cartel([0, 1.72, 1.2], 'NO SE ENCONTRÓ', RO, '#c0202e', 2.0, .5); },
    update(lt, c) {
      const t = tw(lt), td = c.w('dieciséis') - .6, tm = c.w('midieron') - .1, tc = c.w('cuidado') - .1, tn = c.w('encontraron') - .2;
      [this.s1, this.s2].forEach((s, i) => { A.parpadea(s, t, i * 1.3); s.position.y = .02 + Math.abs(Math.sin(t * 2.2 + i)) * .01;
        const b = s.brazos[i ? 0 : 1], sg = i ? -1 : 1; b.rotation.z = b.r0 + sg * (1.25 + Math.sin(t * 3 + i) * .05);
        const [hx, hy] = mano(s, i ? 0 : 1); this.te[i].position.set(hx, hy - .1, .72); this.te[i].rotation.z = sg * -.15;
        this.te[i].nivel(t > tm ? .35 + .3 * (.5 + .5 * Math.sin((t - tm) * (2 + i))) : .2);
        if (t > tn) { A.preocupa(s, .7); A.ladea(s, .25, i ? -1 : 1); s.boca('abierta'); } else { s.boca('feliz'); A.ladea(s, .08 * Math.sin(t * 2 + i), 1); } });
      this.va[0].vapor(t, .8);
      const kl = ease(cl((t - tm) / 1.6)); this.m1.scale.x = Math.max(.001, 1 - kl); this.m1.position.x = .6 * kl;
      this.L.scale.setScalar(pop(t, td)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > td) c.ev('ding', td, .4);
      if (t > tc) c.ev('pop', tc, .3);
      const ks = cl((t - tn) / .25); this.se.visible = t > tn; this.se.scale.setScalar(Math.max(.001, lerp(2.2, 1, ease(ks)) * (ks < 1 ? 1 : 1 + .03 * Math.sin(t * 6)))); this.se.rotation.z = -.14;
      if (t > tn + .2) c.ev('impact', tn + .2, .45);
      cam([0, 1.2, 10.4 + (t > tn + .2 && t < tn + .45 ? Math.sin(t * 60) * .05 : 0)], [0, 1.15, 0], 34);
      rotulo('Lo midieron en 2016', 'con mucho cuidado', lt - .05, RY);
    }
  });

  // ---------- 5 · evapora: acercamiento: el caliente echa vapor y le baja el agua; parece que gana ----------
  escena('evapora', {
    setup() { this.k = cocina({ ventana: false });
      this.vc = PM.vasoCongela([-.55, .02, .7], { temp: 'caliente', w: .7, h: 1.05 }); this.vf = PM.vasoCongela([.55, .02, .7], { temp: 'fria', w: .7, h: 1.05 });
      this.ra = PM.det(F.rect(.9, .025, .01), 0x2a1f2e, [-.55, .98, .8]); this.ra2 = PM.det(F.rect(.9, .025, .01), 0x2a1f2e, [.55, .98, .8]);
      this.fl = group([-.55, .72, .85]); PM.pz(F.poly([[-.06, .12], [.06, .12], [.06, 0], [.13, 0], [0, -.14], [-.13, 0], [-.06, 0]]), RO, [0, 0, 0], this.fl, { tinta: .012, papel: .04 });
      this.L1 = cartel([-.5, 2.42, .95], 'SE EVAPORA', NA, '#a04a00', 1.4, .4);
      this.L2 = cartel([-.55, -.2, .95], 'MENOS AGUA', RO, '#a8202e', 1.2, .34);
      this.co = group([-.55, 1.7, .9]); PM.pz(F.poly([[-.2, 0], [.2, 0], [.24, .2], [.1, .08], [0, .24], [-.1, .08], [-.24, .2]]), AM, [0, 0, 0], this.co, { tinta: .014, papel: .05 });
      this.L3 = cartel([.55, 2.0, .95], '¿GANA?', MO, '#4a2fbf', .9, .38); },
    update(lt, c) {
      const t = tw(lt), te = c.w('evapora') - .2, tm = c.w('menos') - .1, tg = c.w('parece') - .1;
      this.vc.vapor(t, 1); this.vc.parpa(t, .2); this.vf.parpa(t, 1.5);
      const kn = ease(cl((t - te) / 1.6)); this.vc.nivel(lerp(.95, .6, kn)); this.vf.nivel(.95);
      this.vc.cara(t > tg ? 'feliz' : 'sorpresa'); this.vf.cara(t > tg ? 'sorpresa' : 'feliz');
      this.vc.position.y = .02 + (t > tg ? Math.abs(Math.sin(t * 6)) * .04 : 0); this.vf.rotation.z = Math.sin(t * 2) * .02;
      this.ra.visible = this.ra2.visible = t > tm; this.ra.scale.x = this.ra2.scale.x = pop(t, tm);
      this.fl.visible = t > tm; this.fl.scale.setScalar(pop(t, tm + .1)); this.fl.position.y = .72 + Math.sin(t * 5) * .03;
      this.L1.scale.setScalar(pop(t, te)); this.L1.rotation.z = Math.sin(t * 2.4) * .03; if (t > te) c.ev('whoosh', te, .45);
      this.L2.scale.setScalar(pop(t, tm)); if (t > tm) c.ev('pop', tm, .35);
      this.co.scale.setScalar(pop(t, tg + .1)); this.co.rotation.z = Math.sin(t * 3) * .08; this.co.position.y = 1.62 + .04 * Math.sin(t * 4);
      this.L3.scale.setScalar(pop(t, tg + .3)); this.L3.rotation.z = Math.sin(t * 2.2) * .03; if (t > tg + .1) c.ev('ding', tg + .1, .4);
      cam([0, 1.2, lerp(10.3, 9.8, ease(cl(lt / 4.9)))], [0, 1.15, 0], 34);
      rotulo('Una pista', 'el caliente se evapora', lt - .05, RY);
    }
  });

  // ---------- 6 · debate: los científicos discuten ¡SÍ! ¡NO! y un signo de interrogación de hielo ----------
  escena('debate', {
    setup() { fondo(0xd6ecf7);
      this.s1 = cientifico([-.78, .02, .45], .62, { pelo: 'chongo', colPelo: 0x5a3a22, piel: 0xf0c8a0 });
      this.s2 = cientifico([.78, .02, .45], .62, { colPelo: 0x8a8a8a, piel: 0xd9a07a });
      this.q = PM.pregunta([0, 1.25, .7], 2.2, 0xbfe9ff); this.qb = [[-.25, .5], [.3, .35], [.2, -.3]].map(([x, y]) => PM.det(F.estrella(4, .09, .028), 0xffffff, [x, 1.25 + y, .85]));
      this.si = [0, 1].map(i => cartel([-.75, 2.0, .95], '¡SÍ!', VE, '#137a66', .8, .38)); this.no = [0, 1].map(i => cartel([.75, 2.0, .95], '¡NO!', RO, '#a8202e', .8, .38));
      this.L = cartel([0, -.2, .95], 'SIGUE EN DEBATE', MO, '#4a2fbf', 1.8, .4); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('siguen') - .1, td = c.w('discutiendo') - .1, tt = c.w('tercos') - .1;
      const turnos = [ts - .4, td, td + .9, td + 1.6];
      this.si.forEach((L, i) => { const t0 = turnos[i * 2], vis = t > t0 && t < (turnos[i * 2 + 1] ?? 99) + .4; L.visible = vis; L.scale.setScalar(pop(t, t0)); L.position.y = 2.0 - i * .02; L.rotation.z = Math.sin(t * 3) * .05; if (t > t0) c.ev('pop', t0, .3); });
      this.no.forEach((L, i) => { const t0 = turnos[i * 2 + 1], vis = t > t0 && t < (turnos[i * 2 + 2] ?? 99) + .4; L.visible = vis; L.scale.setScalar(pop(t, t0)); L.rotation.z = -Math.sin(t * 3) * .05; if (t > t0) c.ev('pop', t0, .3); });
      [this.s1, this.s2].forEach((s, i) => { A.parpadea(s, t, i * 1.1); const habla_ = Math.floor((t - ts + .4) / .7) % 2 === i;
        s.position.y = .02 + (habla_ ? Math.abs(Math.sin(t * 8)) * .025 : 0); s.boca(habla_ ? 'abierta' : 'feliz'); A.preocupa(s, habla_ ? .0 : .5);
        const b = s.brazos[i ? 0 : 1], sg = i ? -1 : 1; b.rotation.z = b.r0 + sg * (habla_ ? 1.3 + Math.sin(t * 9) * .15 : .3); A.ladea(s, habla_ ? .15 : 0, i ? -1 : 1); if (habla_) habla(s, t, i); });
      const kq = pop(t, .2, .5); this.q.scale.setScalar(2.2 * kq); this.q.rotation.z = Math.sin(t * 1.8) * .08; this.q.position.y = 1.25 + Math.sin(t * 2) * .04;
      this.qb.forEach((s, i) => { s.visible = t > .5; s.scale.setScalar(Math.max(.001, .6 + .5 * Math.abs(Math.sin(t * 5 + i * 2)))); s.rotation.z = t * 2 + i; });
      this.L.scale.setScalar(pop(t, tt)); this.L.rotation.z = Math.sin(t * 2.4) * .02; if (t > tt) c.ev('ding', tt, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Sigue en debate', 'un misterio terco', lt - .05, RY);
    }
  });

  // ---------- 7 · truco: agua fría en una charola bajita y salen los hielos ----------
  escena('truco', {
    setup() { this.k = cocina();
      this.p = prota([-.75, .02, .45], .66);
      this.ch = PM.vasoCongela([.45, .45, .7], { forma: 'charola', temp: 'fria', w: 1.0, h: .22 });
      this.me = group([.45, .02, .62]); PM.pz(F.rect(1.3, .43, .04), 0x2ec4a6, [0, .2, 0], this.me, { tinta: .014, papel: .05 });
      this.ja = group([0, 0, .75]); PM.pz(F.poly([[-.14, -.2], [.14, -.2], [.12, .2], [.2, .26], [-.14, .22]]), 0xe6f6ff, [0, 0, 0], this.ja, { tinta: .014, papel: .05 });
      PM.det(F.rect(.24, .25, .01), 0x5ab4ff, [-.01, -.06, .02], this.ja); PM.pz(F.arco(.11, .04, -Math.PI / 2, Math.PI / 2), 0xe6f6ff, [-.15, 0, -.01], this.ja, { tinta: .012, papel: .03 });
      this.ja.scale.x = -1;
      this.cho = PM.det(F.rect(.06, 1, .01), 0x5ab4ff, [0, 0, .72]);
      this.L1 = cartel([-.35, 2.42, .95], 'AGUA FRÍA', AZ, '#1d5fae', 1.2, .4);
      this.L2 = cartel([.45, -.2, .95], 'RECIPIENTE BAJITO', VE, '#137a66', 1.9, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tf = c.w('fría') - .2, tb = c.w('bajito') - .2, th = c.w('hielos') - .1;
      A.parpadea(p, t, .6); p.position.y = .02 + Math.abs(Math.sin(t * 2.4)) * .01;
      const kv = ease(cl((t - th) / .4)) * (1 - ease(cl((t - tb - .2) / .3))); const b = p.brazos[1]; b.rotation.z = b.r0 + 1.25 + kv * .25 + Math.sin(t * 3) * .03;
      const [hx, hy] = mano(p, 1); this.ja.position.set(hx + .12, hy + .05, .75); this.ja.rotation.z = -kv * 1.1;
      this.cho.visible = kv > .7; this.cho.position.set(hx + .32, (hy + .45 + .2) / 2, .72); this.cho.scale.set(1 + Math.sin(t * 17) * .1, Math.max(.001, hy - .45), 1);
      const kn = cl((t - th - .3) / 1.6); this.ch.nivel(Math.max(.02, kn)); this.ch.parpa(t, .4);
      const kc = ease(cl((t - tb - .1) / .45)); this.ch.congela(kc); this.ch.brilla(t, kc); this.ch.cara(kc > .6 ? 'sorpresa' : 'feliz');
      if (t > th + .3) c.ev('whoosh', th + .3, .5); if (t > tb + .1) c.ev('ding', tb + .1, .5);
      p.boca(t > tb + .3 ? 'abierta' : 'feliz'); if (t < tb) habla(p, t); else A.ladea(p, .2, 1);
      this.L1.scale.setScalar(pop(t, tf)); this.L1.rotation.z = Math.sin(t * 2.4) * .03; if (t > tf) c.ev('pop', tf, .4);
      this.L2.scale.setScalar(pop(t, tb)); this.L2.rotation.z = Math.sin(t * 2) * .02;
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 3.8)))], [0, 1.15, 0], 34);
      rotulo('Truco para hielos', 'fría y en charola bajita', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿gelatina caliente al refri o esperas a que se enfríe? ----------
  escena('remate', {
    setup() { this.k = cocina();
      this.ge = PM.vasoCongela([1.05, .02, .2], { forma: 'tazon', w: .5, h: .3, color: 0xffffff, agua: 0xff4d7a }); this.ge.vapor(0, 1);
      this.p = prota([-.05, .02, .45], .66);
      this.ls = [[0, 'GELATINA\nCALIENTE\nAL REFRI', RO, '#a8202e'], [1, 'ESPERO\nQUE SE\nENFRÍE', AZ, '#1d5fae']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.25, .02], tx, { w: 1.15, h: .8, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('gelatina') - .3, tb = c.w('esperas') - .25;
      this.ge.vapor(t, 1); this.ge.parpa(t, .7);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .03; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.3, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .3 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .3 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Gelatina caliente', 'al refri o esperas?', lt - .05, RY);
    }
  });
  P.cierre();
}
