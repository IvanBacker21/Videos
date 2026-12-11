// Short 11-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 13: ¿de verdad no hay dos copos de nieve iguales?
// Cada copo es un cristalito de hielo que crece mientras cae por la nube; el frío y la humedad que encuentra en su camino deciden si le salen
// placas o ramas. Sus seis brazos viven el mismo viaje (salen casi simétricos), pero ningún otro copo hace exactamente ese recorrido.
// En laboratorio (Libbrecht, Caltech) salen casi gemelos, pero de cerca nunca idénticos. Fuentes: Snopes (con Libbrecht), PBS NewsHour.
// Pieza nueva: PM.copoCrece (copo que crece por etapas según su viaje: 'P' placa / 'R' ramas; brazos idénticos; g.extra para casi gemelos).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-11-1800-copos-iguales.json OUT ../ejemplos/2026-12-11-1800-copos-iguales.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, ROJO = 0xe8283c, NOCHE = 0x2a3270;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };

  // ---- escenarios ----
  const pino = (x, z, s) => { const g = group([x, 0, z]); g.scale.setScalar(s);
    PM.pz(F.rect(.12, .3, .02), 0x7a5232, [0, .2, 0], g, { tinta: .012, papel: .04 });
    [[.3, .55, .25], [.6, .45, .2], [.85, .32, .15]].forEach(([y, w, h], i) => PM.pz(F.poly([[-w, 0], [w, 0], [0, h * 2.2]]), 0x2e7d5b, [0, y, .01 + i * .01], g, { tinta: .014, papel: .05 }));
    [[-.25, .45], [.2, .7], [-.12, 1.0], [.3, .4]].forEach(([ex, ey]) => PM.det(F.elipse(.13, .05), 0xffffff, [ex, ey, .05], g));   // nieve en las ramas
    PM.pz(F.estrella(5, .14, .06), 0xffc83d, [0, 1.52, .05], g, { tinta: .012, papel: .03 });
    return g; };
  // afuera de noche nevando: cielo azul, piso de nieve, pinos
  const afuera = (o = {}) => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), NOCHE, [0, 10, -3], null, { tinta: false, papel: false });
    PM.det(F.circ(.32), 0xfff3c4, [1.05, 2.25, -2.9]);   // luna
    PM.pz(F.poly([[-3, -3], [3, -3], [3, .05], [1.6, .14], [.4, .06], [-.8, .16], [-2, .05], [-3, .1]]), 0xffffff, [0, 0, -.6], null, { tinta: .014, papel: false });
    if (o.pinos !== false) { pino(-1.15, -1.6, .9); pino(1.2, -1.9, 1.15); }
    const cp = PM.copos({ n: 14, x0: -1.6, x1: 1.6, y0: -.3, y1: 2.9, z: -1.2 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); return cp; };
  // fondo de "acercamiento" dentro de la nube: azul noche con copitos
  const fondoNoche = (n = 14) => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), NOCHE, [0, 10, -3], null, { tinta: false, papel: false });
    const cp = PM.copos({ n, x0: -1.6, x1: 1.6, y0: -.6, y1: 3.0, z: -1.5 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); return cp; };
  const nube = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(P.blob([[-1.5, -.2], [-1.3, .25], [-.8, .45], [-.3, .7], [.3, .62], [.8, .48], [1.35, .3], [1.55, -.1], [1.1, -.35], [0, -.3], [-1, -.38]]), 0xe9eef8, [0, 0, 0], g, { tinta: .016, papel: .05 });
    PM.det(F.elipse(.45, .12), 0xffffff, [-.5, .3, .016], g, .1); PM.det(F.elipse(.35, .1), 0xffffff, [.5, .28, .016], g, -.1); return g; };
  const sala = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, ventana: [-.95, 1.8], cuadro: [6, 1.7, -2.6] });
    PM.det(F.poly([[-.55, -.525], [.55, -.525], [.55, -.27], [.3, -.2], [.02, -.3], [-.28, -.18], [-.55, -.26]]), 0xffffff, [0, 0, .025], c.ventana);
    const cp = PM.copos({ n: 7, x0: -1.4, x1: -.5, y0: 1.35, y1: 2.25, z: -2.46 }); c.ventana.abre(1);
    // copos de papel recortados pegados en la pared
    const pc = [[.55, 2.2, .3, 'PRPR', 1], [1.15, 1.75, .26, 'RRPR', 2], [.9, 2.35, .18, 'PPRR', 4]].map(([x, y, s, v, va]) => { const k = PM.copoCrece([x, y, -2.4], { viaje: v, var: va, s, cara: false, color: 0xffffff }); return k; });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t) { c.update(t); cp.update(t, 1); pc.forEach((k, i) => k.rotation.z = Math.sin(t * 1.2 + i * 2) * .06); } }; };
  const enMano = (p, i) => group([0, -.5, .1], p.brazos[i]);

  // ---------- 1 · gancho: atrapa dos copos con los guantes y los compara ----------
  escena('gancho', {
    setup() { this.cp = afuera();
      this.p = PM.chibi([0, -.36, .55], { logo: true, boca: 'feliz', mira: 0, escala: .74 }); PM.bufanda(this.p); PM.guantes(this.p, 0x7b5cff);
      this.hs = [0, 1].map(i => enMano(this.p, i));
      this.ks = this.hs.map((h, i) => PM.copoCrece([0, .25, .05], { viaje: i ? 'RPRR' : 'PRPR', var: i ? 5 : 1, R: .3 }, h));
      this.q = PM.pregunta([0, 2.05, .7], .75, 0xffc83d); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('copos') - .15, ti = c.w('iguales?') - .15;
      this.cp.update(t, 1); A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.36);
      this.hs.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - .1) / .5));
        br.rotation.z = br.r0 + s * lerp(.3, 1.05, k) + Math.sin(t * 3 + i * 2) * .04; h.rotation.z = -br.rotation.z;
        const kk = this.ks[i], caida = ease(cl((t - .15 - i * .25) / 1.0)); kk.position.y = lerp(2.4, .3, caida); kk.rotation.z = lerp(1.2 * s, 0, caida) + Math.sin(t * 2 + i) * .05;
        kk.brilla(t, t > ti ? 1 : .3); A.parpadea(kk, t + i * .9, .5); h.scale.setScalar(1.35); });
      this.q.scale.setScalar(.75 * pop(t, ti, .35)); this.q.rotation.z = Math.sin(t * 3) * .12;
      A.ladea(this.p, t > tc ? .25 * Math.sin(t * 2.2) : 0, 1); A.preocupa(this.p, t > ti ? .45 : 0);
      this.p.boca(t > ti ? 'abierta' : 'feliz'); if (t < ti) habla(this.p, t);
      if (t > .1) c.ev('whoosh', .1, .4); if (t > tc) c.ev('pop', tc, .4); if (t > ti) c.ev('ding', ti, .5);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      if (t > ti) etiqueta('¿IGUALES?', [0, -.25, 1.3], lt - ti, 56, '#ffd23d', true);
      rotulo('Navidad Cósmica', 'episodio 13', lt - .05, RY);
    }
  });

  // ---------- 2 · un cristalito de hielo que crece al caer por la nube ----------
  escena('cristal', {
    setup() { this.cp = fondoNoche(10); this.n = nube([0, 2.55, -.4], .9);
      this.k = PM.copoCrece([0, 2.1, .3], { viaje: 'PRPR', var: 1, R: 1 });
      this.p = PM.chibi([1.02, -.38, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .4 }); PM.bufanda(this.p); },
    update(lt, c) {
      const t = tw(lt), tcr = c.w('cristalito') - .15, tc = c.w('crece') - .15;
      this.cp.update(t, 1); this.n.position.x = Math.sin(t * .6) * .05;
      const baja = ease(cl(t / 3.3)); this.k.position.y = lerp(2.1, 1.15, baja); this.k.position.x = Math.sin(t * 1.6) * .12;
      const kc = t < tc ? lerp(0, .35, cl(t / Math.max(.3, tc))) : lerp(.35, 2.6, ease(cl((t - tc) / 1.1)));
      this.k.crece(kc); this.k.scale.setScalar(lerp(.35, .95, ease(cl((t - tc + .2) / 1.1)))); this.k.rotation.z = Math.sin(t * .9) * .15;
      this.k.brilla(t, t > tc ? .8 : .2); A.parpadea(this.k, t + .5, .8);
      A.parpadea(this.p, t + 1.7, .4); respira(this.p, t, -.38); A.ladea(this.p, .3, -1); this.p.boca(t > tc ? 'abierta' : 'feliz');
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (t > tc ? 1.5 : .35) * ease(cl((t - (t > tc ? tc : .2)) / .3)) + Math.sin(t * 4 + i) * .04; });
      if (t > .1) c.ev('whoosh', .1, .5); if (t > tcr) c.ev('pop', tcr, .4); if (t > tc) c.ev('ding', tc, .5);
      cam([0, 1.2, lerp(10.8, 10.2, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      if (t > tc) etiqueta('¡CRECE AL CAER!', [-.35, -.22, 1.3], lt - tc, 50, '#ffd23d', true);
      else if (t > tcr) etiqueta('CRISTALITO DE HIELO', [-.3, -.22, 1.3], lt - tcr, 42, '#8fd3ff', true);
      rotulo('Cada copo es un', 'cristalito de hielo', lt - .05, RY);
    }
  });

  // ---------- 3 · el viaje: franjas de aire frío / húmedo le dibujan ramas o placas ----------
  escena('viaje', {
    setup() { this.cp = fondoNoche(8);
      const fr = [[2.05, 'FRÍO', 0x3d7bff, '#2b5fd6'], [1.3, 'HÚMEDO', 0x2ec4a6, '#1d8c76'], [.55, 'MÁS FRÍO', 0x7b5cff, '#5a3fd6']];
      this.fr = fr.map(([y, tx, col, ti], i) => { const g = group([0, y, -.5]); PM.pz(F.rect(3.6, .62, .02), col, [0, 0, 0], g, { tinta: .014, papel: false });
        PM.det(F.rect(3.6, .08, .01), 0xffffff, [0, .27, .016], g); const L = PM.letrero([-.82, 0, .3], tx, { w: 1.05, h: .4, hilos: false, color: 0xffffff, borde: col, tinta: ti }, g); g.L = L; g.y0 = y; return g; });
      this.k = PM.copoCrece([.45, 2.6, .5], { viaje: 'PRR', var: 2, R: .55 }); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frío') - .15, th = c.w('húmedo') - .15, tr = c.w('ramas') - .15;
      this.cp.update(t, 1);
      this.fr.forEach((g, i) => { g.L.scale.setScalar(pop(t, [tf, th, th + .45][i], .35)); g.L.rotation.z = Math.sin(t * 2 + i) * .03; g.position.x = Math.sin(t * .8 + i) * .04; });
      const y = lerp(2.55, .35, ease(cl((t - .05) / 3.2)) * .2 + cl((t - .05) / 3.2) * .8); this.k.position.y = y; this.k.position.x = .45 + Math.sin(t * 2) * .1;
      // etapa según la franja que atraviesa: entra a cada franja → brota un tramo nuevo
      const kc = cl((2.45 - y) / .7) + cl((1.7 - y) / .7) + cl((.95 - y) / .6); this.k.crece(Math.max(.05, kc)); this.k.rotation.z = Math.sin(t * 1.1) * .2;
      this.k.brilla(t, .6); A.parpadea(this.k, t + .3, .9);
      if (t > tf) c.ev('pop', tf, .4); if (t > th) c.ev('pop', th, .4); if (t > tr) c.ev('ding', tr, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tr) etiqueta('¡RAMAS DISTINTAS!', [0, -.25, 1.3], lt - tr, 48, '#ffd23d', true);
      rotulo('Frío y humedad', 'le dibujan las ramas', lt - .05, RY);
    }
  });

  // ---------- 4 · los seis brazos crecen juntos… pero otro copo hace otro camino ----------
  escena('brazos', {
    setup() { this.cp = fondoNoche(10);
      this.a = PM.copoCrece([0, 1.3, .4], { viaje: 'PRPR', var: 1, R: 1 });
      this.b = PM.copoCrece([.72, 2.6, .4], { viaje: 'RRPP', var: 6, R: .62 });
      const pts = []; for (let i = 0; i <= 14; i++) { const k = i / 14; pts.push([.72 + Math.sin(k * 7) * .35, lerp(2.5, 1.25, k)]); }
      this.pts = pts; this.pa = pts.map(([x, y]) => { const d = PM.det(F.circ(.035), 0xffd23d, [x, y, .2]); d.scale.setScalar(.001); return d; });
      const pa2 = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pa2.push([-.72 - Math.sin(k * 5) * .2, lerp(2.5, 1.25, k)]); }
      this.pb = pa2.map(([x, y]) => { const d = PM.det(F.circ(.035), 0x8fd3ff, [x, y, .2]); d.scale.setScalar(.001); return d; }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('seis') - .15, tj = c.w('juntos…') - .15, tp = c.w('pero') - .15, tca = c.w('camino.') - .15;
      this.cp.update(t, 1);
      // A: los seis brazos crecen a la vez (pulsos sincronizados) y luego se hace a un lado
      this.a.crece(lerp(1.6, 4, ease(cl((t - ts) / Math.max(.6, tj - ts + .3)))));
      const lado = ease(cl((t - tp) / .5)); this.a.position.set(lerp(0, -.72, lado), lerp(1.3, 1.05, lado), .4);
      this.a.scale.setScalar(lerp(.95, .58, lado) * (1 + (t > ts && t < tp ? .05 * Math.max(0, Math.sin((t - ts) * 9)) : 0)));
      this.a.rotation.z = Math.sin(t * .7) * .05; this.a.brilla(t, t > ts && t < tp ? 1 : .3); A.parpadea(this.a, t + .4, .7);
      this.pb.forEach((d, i) => d.scale.setScalar(t > tp ? Math.max(.001, cl((t - tp) * 3 - i * .05)) : .001));
      // B: baja por OTRO camino (puntitos amarillos) y le salen otras ramas
      const kb = cl((t - tp - .1) / Math.max(.8, tca - tp));
      this.b.visible = t > tp; const n = this.pts.length - 1, f = kb * n, i0 = Math.min(n - 1, Math.floor(f)), fr = f - i0;
      this.b.position.set(lerp(this.pts[i0][0], this.pts[i0 + 1][0], fr), lerp(this.pts[i0][1], this.pts[i0 + 1][1], fr) - lerp(0, .2, kb), .4);
      this.b.crece(.3 + kb * 3.7); this.b.scale.setScalar(lerp(.5, 1, kb)); this.b.rotation.z = Math.sin(t * 1.3) * .1; this.b.brilla(t, t > tca ? 1 : .3); A.parpadea(this.b, t + 1.2, .6);
      this.pa.forEach((d, i) => d.scale.setScalar(t > tp ? Math.max(.001, cl((f - i + 1) * 1.5)) : .001));
      if (t > ts) c.ev('pop', ts, .4); if (t > tj) c.ev('ding', tj, .4); if (t > tp) c.ev('whoosh', tp, .5); if (t > tca) c.ev('ding', tca, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tca) etiqueta('¡OTRO CAMINO, OTRA FORMA!', [0, -.25, 1.3], lt - tca, 40, '#ffd23d', true);
      else if (t > ts && t < tp + .2) etiqueta('6 BRAZOS IGUALES', [0, -.25, 1.3], lt - ts, 46, '#8fd3ff', true);
      rotulo('Ningún copo hace', 'el mismo camino', lt - .05, RY);
    }
  });

  // ---------- 5 · laboratorio: casi gemelos, pero de cerquita nunca idénticos ----------
  escena('laboratorio', {
    setup() { const LAB = 0xdfe9f2; ambiente({ top: LAB, bottom: LAB, fog: LAB, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      PM.pz(F.rect(30, 30, 0), LAB, [0, 10, -3], null, { tinta: false, papel: false });
      for (let i = 0; i < 6; i++) PM.det(F.rect(.03, 6, .01), 0xcfdbe7, [-2.5 + i, 2, -2.9]);   // azulejos
      PM.pz(F.rect(4, .14, .05), 0xc8a06a, [0, .02, .1], null, { tinta: .014, papel: .04 });   // mesa
      PM.pz(F.rect(3.6, .9, .03), 0xb08654, [0, -.45, .05], null, { tinta: .014, papel: .04 });
      // portaobjetos: vidrio azul claro con fondo negro (así fotografían los copos)
      this.g = group([.15, 1.25, .2]); PM.pz(F.rect(2.3, 1.3, .03), 0xbfe9ff, [0, 0, 0], this.g, { tinta: .016, papel: .05 });
      PM.pz(F.rect(2.1, 1.1, .02), 0x1c2150, [0, 0, .016], this.g, { tinta: false, papel: false }); PM.det(F.rect(.08, 1.0, .01), 0xffffff, [-.95, 0, .03], this.g, .3);
      this.ka = PM.copoCrece([-.52, 0, .05], { viaje: 'PRPR', var: 3, R: .45, cara: false }, this.g);
      this.kb = PM.copoCrece([.52, 0, .05], { viaje: 'PRPR', var: 3, R: .45, cara: false }, this.g);
      // la diferencia chiquita: una ramita extra en un brazo del gemelo
      const ang = Math.PI / 2 + Math.PI / 3, dx = Math.cos(ang) * .3, dy = Math.sin(ang) * .3; this.dif = [dx + .04, dy + .02];
      this.kb.extra(this.dif, 1);
      this.ci = group([.52 + this.dif[0], this.dif[1], .2], this.g); PM.pz(F.arco(.13, .025, 0, Math.PI * 2), ROJO, [0, 0, 0], this.ci, { tinta: .008, papel: false }); this.ci.scale.setScalar(.001);
      this.p = PM.chibi([-1.05, .1, .8], { logo: true, boca: 'feliz', mira: 1, escala: .48 });
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('laboratorio') - .15, tg = c.w('gemelos,') - .15, tce = c.w('cerquita') - .15, tid = c.w('idénticos.') - .15;
      [this.ka, this.kb].forEach((k, i) => { k.crece(lerp(.5, 4, ease(cl((t - .05) / 1.1)))); k.brilla(t, .5); k.rotation.z = Math.sin(t * .8) * .02; });
      this.ci.scale.setScalar(pop(t, tid - .1, .35)); this.ci.rotation.z = t;
      A.parpadea(this.p, t + .9, .4); respira(this.p, t, .1); this.p.boca(t > tid ? 'abierta' : 'feliz'); if (t < tg) habla(this.p, t);
      A.ladea(this.p, t > tce ? .35 : .15, 1); A.preocupa(this.p, t > tce && t < tid ? .35 : 0);
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (i && t > tg ? 1.7 : .3) + Math.sin(t * 4 + i) * .04; });
      if (t > tl) c.ev('whoosh', tl, .4); if (t > tg) c.ev('pop', tg, .4); if (t > tce) c.ev('whoosh', tce, .5); if (t > tid) c.ev('ding', tid, .5);
      // de cerquita: la cámara se acerca a la diferencia
      const z = ease(cl((t - tce) / .7)), tx = lerp(0, .15 + .52 + this.dif[0], z), ty = lerp(1.15, 1.25 + this.dif[1], z);
      cam([tx, lerp(1.2, ty, z), lerp(10.4, 5.2, z)], [tx, ty, 0], 34);
      if (t > tid) etiqueta('¡NUNCA IDÉNTICOS!', [tx, ty - lerp(1.6, .55, z), 1.3], lt - tid, 46, '#ff6b5b', true);
      else if (t > tg && t < tce + .1) etiqueta('CASI GEMELOS', [0, -.25, 1.3], lt - tg, 50, '#2b5fd6', true);
      rotulo('En laboratorio:', 'casi gemelos', lt - .05, RY);
    }
  });

  // ---------- 6 · remate A o B: ¿tus copos de papel tienen seis picos o los que salgan? ----------
  escena('remate', {
    setup() { this.s = sala(); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'SEIS PICOS', 0x3d9bff, '#2b5fd6'], [1, 'LOS QUE SALGAN', 0xff8fc2, '#c43d7a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('seis') - .2, tb = c.w('los') - .2;
      this.s.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Seis picos', 'o los que salgan?', lt - .05, RY);
    }
  });
  P.cierre();
}
