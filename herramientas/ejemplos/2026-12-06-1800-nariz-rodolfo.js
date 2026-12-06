// Short 6-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 8: ¿por qué Rodolfo tendría la nariz roja?
// Ince y col., BMJ 2012 ("Why Rudolph's nose is red"): la mucosa nasal de los renos tiene ~25 % más densidad de capilares que la humana;
// esa sangre calienta la nariz para que no se congele y ayuda a regular la temperatura del cerebro; con cámara infrarroja la nariz se ve caliente.
// Fuentes: PMC (artículo BMJ), ScienceDaily, NPR.
// Piezas nuevas: PM.termica (filtro "cámara de calor" con g.foco = manchas de calor encima del velo) y PM.venas (red de capilares que crece).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-06-1800-nariz-rodolfo.json OUT ../ejemplos/2026-12-06-1800-nariz-rodolfo.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x26306a, ROJA = 0xe8283c;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const trans = (g, color, op) => { g.children[0].material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }); return g; };
  let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
  const V = new THREE.Vector3();
  const mundo = (obj, x, y, z = 0) => { obj.updateMatrixWorld(true); return obj.localToWorld(V.set(x, y, z)).clone(); };

  // ---- escenario: Ártico de noche (igual que el ep. 7: aurora, estrellas, Luna, lomas nevadas, pinos, cabañita con foquitos) ----
  const pino = (x, z, s, par) => { const g = group([x, 0, z], par); g.scale.setScalar(s);
    PM.pz(F.rect(.14, .35, .02), 0x7a5232, [0, .17, 0], g, { tinta: .012, papel: .04 });
    [[.3, .55, .25], [.6, .45, .2], [.85, .32, .15]].forEach(([y, w, h], i) => { PM.pz(F.poly([[-w, 0], [w, 0], [0, h * 2.2]]), 0x2e6b5c, [0, y, .01 + i * .01], g, { tinta: .014, papel: .05 });
      PM.det(F.poly([[-w * .55, h * 1.0], [w * .55, h * 1.0], [0, h * 2.2]]), 0xf4f8ff, [0, y, .025 + i * .01], g); });
    return g; };
  const artico = () => { const g = group([0, 0, 0]), W = 30;
    PM.pz(F.rect(W, 30, 0), NOCHE, [0, 8, -4], g, { tinta: false, papel: false });
    PM.det(F.rect(W, 1.5, 0), 0x3d4c8c, [0, 1.0, -3.95], g);
    PM.det(P.tubo([[-3, 3.2], [-1.6, 3.75], [-.3, 3.35], [1.1, 3.9], [3, 3.45]], .32, .32, false), 0x3fbf95, [0, 0, -3.92], g);
    PM.det(P.tubo([[-3, 3.55], [-1.4, 4.05], [0, 3.7], [1.4, 4.2], [3, 3.8]], .14, .14, false), 0x8be8c8, [0, 0, -3.91], g);
    const est = []; for (let i = 0; i < 26; i++) { const e = PM.pz(F.estrella(5, .05 + rnd() * .04, .022), rnd() < .3 ? 0xfff2a8 : 0xffffff, [(rnd() - .5) * 6, 2.0 + rnd() * 3.4, -3.7], g, { tinta: false, papel: .02 }); e.f = rnd() * 6; est.push(e); }
    const lu = PM.luna([1.25, 3.25, -3.6], .3); g.add(lu);
    const loma = (x, y, w, h, c, z) => PM.pz(P.blob([[-w, -1], [-w, 0], [-w * .6, h * .8], [0, h], [w * .6, h * .8], [w, 0], [w, -1]]), c, [x, y, z], g, { tinta: .02, papel: .08 });
    loma(-2.4, .4, 2.2, 1.5, 0xcdd9f2, -3.1); loma(2.5, .4, 2.5, 1.9, 0xc2d0ee, -3.2); loma(0, .3, 2.0, 1.0, 0xe2eafb, -2.7);
    const ca = group([-.55, 0, -2.45], g);
    PM.pz(F.rect(.8, .5, .02), 0x8a5a3a, [0, .25, 0], ca, { tinta: .014, papel: .05 }); PM.det(F.rect(.2, .18, .01), 0xffd36b, [.15, .28, .014], ca);
    PM.det(F.rect(.16, .3, .01), 0x5a3a24, [-.2, .15, .014], ca);
    PM.pz(F.poly([[-.52, .48], [.52, .48], [0, .85]]), 0xe8283c, [0, 0, .01], ca, { tinta: .014, papel: .05 }); PM.det(F.poly([[-.3, .65], [.3, .65], [0, .85]]), 0xf4f8ff, [0, 0, .028], ca);
    const sl = PM.serieLuces([0, 0, .04], { pts: [[-.52, .48], [-.26, .62], [0, .82], [.26, .62], [.52, .48]] }, ca);
    pino(-1.55, -2.3, 1.05, g); pino(1.5, -2.3, 1.15, g); pino(.55, -2.55, .75, g);
    PM.pz(F.rect(W, 6, 0), 0xeef4ff, [0, -2.95, -1.7], g, { tinta: false, papel: false });
    PM.pz(F.rect(W, .07, 0), 0xd3def3, [0, .03, -1.69], g, { tinta: false, papel: false });
    for (let k = -12; k < 12; k++) { PM.det(F.rect(.18, .03, .01), 0xd8e3f6, [k * .4, -.35, -1.68], g); PM.det(F.rect(.18, .03, .01), 0xdde7f8, [k * .4 + .2, -1.3, -1.68], g); }
    g.traverse(m => { if (m.isMesh) m.receiveShadow = false; });
    return { g, update(t) { est.forEach(e => e.scale.setScalar(.75 + .25 * Math.sin(t * 3 + e.f))); sl.update(t, 1); } }; };
  const noche = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const a = artico();
    luces({ pos: [-3, 5, 8], hemi: 1.65, sol: 1.45, radio: 6 }); return a; };
  const abrigo = (p) => { PM.gorro([0, 0, .05], 0xe8283c, {}, p.head); return PM.bufanda(p, 0x2ec4a6, 0xffffff); };
  // reno con nariz ROJA y halo que se prende (g.halo(k))
  const rodolfo = (pos, es) => { const r = PM.reno(pos, { escala: es, gorro: true, nariz: ROJA });
    const h = trans(PM.det(F.circ(.1), 0xff5b5b, [0, -.1, .03], r.head), 0xff5b5b, 0); r.halo = k => { h.children[0].material.opacity = .55 * cl(k); h.visible = k > .01; h.scale.setScalar(.8 + .5 * cl(k)); }; r.halo(0); return r; };
  const vive = (r, t, y0, f = 0) => { A.parpadea(r, t + f, .3); A.cola(r, t, 10, .3); r.head.rotation.z = Math.sin(t * 2.2 + f) * .05; r.position.y = y0 + Math.abs(Math.sin(t * 2.4 + f)) * .015; };

  // ---------- 1 · gancho: Rodolfo con la nariz que parpadea roja; signo de interrogación gigante ----------
  escena('gancho', {
    setup() { this.a = noche(); this.cp = PM.copos({ n: 10, z: 1.4, y1: 3.2 });
      this.r = rodolfo([-.75, -.35, .3], .92);
      this.p = PM.chibi([.92, -.35, .6], { logo: true, boca: 'abierta', mira: -1, escala: .55 }); this.bu = abrigo(this.p);
      this.q = PM.pregunta([.55, 1.55, .6], 1.5, 0xffc83d); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('roja') - .1, tc = c.w('ciencia') - .15;
      this.a.update(t); this.cp.update(t, 1); this.bu.mece(t);
      vive(this.r, t, -.35, .4); this.r.boca(t > tc ? 'abierta' : 'feliz');
      this.r.halo(Math.sin(t * 9) > 0 ? 1 : .15);
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.35); this.p.boca(t > tc + .5 ? 'feliz' : 'abierta'); if (t < tc) habla(this.p, t);
      A.preocupa(this.p, t < tc ? .6 : 0);
      const kb = ease(cl((t - .2) / .3)); this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(0, 1.2, kb) + Math.sin(t * 4) * .05 * kb;
      this.q.scale.setScalar(1.5 * pop(t, .25, .4)); this.q.rotation.z = Math.sin(t * 3) * .12;
      if (t > .25) c.ev('pop', .25, .4); if (t > tr) c.ev('ding', tr, .4); if (t > tc) c.ev('ding', tc, .4);
      CAM(lt, .5);
      if (t > .1 && t < tc) etiqueta('¿NARIZ ROJA?', [0, 2.45, 1.2], lt - .1, 52, '#ff8a8a', true);
      else if (t > tc) etiqueta('¡HAY CIENCIA!', [0, 2.45, 1.2], lt - tc, 54, '#ffc83d', true);
      rotulo('Navidad Cósmica', 'episodio 8', lt - .05, RY);
    }
  });

  // ---------- 2 · al microscopio: la nariz del reno es una red de venitas; la tuya tiene menos ----------
  escena('microscopio', {
    setup() { this.a = noche();
      this.r = rodolfo([-.98, -.35, .3], .56);
      this.p = PM.chibi([.78, -.35, .6], { logo: true, boca: 'feliz', mira: -1, escala: .5 }); this.bu = abrigo(this.p);
      this.l1 = PM.lupa([-.66, 1.5, .5], .6, { fondo: 0xffd3c8 }); this.v1 = PM.venas([0, 0, .01], { R: .58, nivel: 5, grosor: .055, semilla: 9 }, this.l1.dentro);
      this.l2 = PM.lupa([.66, 1.5, .5], .6, { fondo: 0xffd3c8, mango: 0x2ec4a6 }); this.v2 = PM.venas([0, 0, .01], { R: .58, nivel: 2, grosor: .05, semilla: 4 }, this.l2.dentro); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('venitas') - .1, tm = c.w('más') - .1, tt = c.w('tuya') - .1;
      this.a.update(t); this.bu.mece(t);
      vive(this.r, t, -.35, .9); this.r.boca(t > tv && t < tv + .6 ? 'abierta' : 'feliz'); this.r.halo(.35 + .2 * Math.sin(t * 5));
      A.parpadea(this.p, t + 2.1, .4); respira(this.p, t, -.35);
      this.p.boca(t > tt ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tt ? .5 : 0); if (t > tt) A.ladea(this.p, .25 + .06 * Math.sin(t * 3), 1);
      const k1 = pop(t, .1, .4); this.l1.scale.set(k1, k1, 1); this.v1.crece(cl((t - .3) / (tv - .1))); this.v1.late(t, t > tv ? 1 : 0);
      const k2 = pop(t, tm - .15, .4); this.l2.scale.set(k2, k2, 1); this.v2.crece(cl((t - tm) / .5)); this.v2.late(t, t > tt ? 1 : 0);
      if (t > .1) c.ev('whoosh', .1, .4); if (t > tv) c.ev('ding', tv, .4); if (t > tm - .15) c.ev('pop', tm - .15, .4);
      CAM(lt, .2);
      if (t > .15 && t < tv) etiqueta('AL MICROSCOPIO', [0, 2.45, 1.2], lt - .15, 44, '#ffffff', true);
      else if (t > tv && t < tm) etiqueta('¡LLENA DE VENITAS!', [0, 2.45, 1.2], lt - tv, 44, '#ff8a8a', true);
      else if (t > tm) etiqueta('¡MÁS QUE LA TUYA!', [0, 2.45, 1.2], lt - tm, 46, '#ffc83d', true);
      rotulo(t < tm ? 'Nariz de reno:' : 'Tu nariz tiene', t < tm ? 'llena de venitas' : 'menos venitas', t < tm ? lt - .05 : lt - tm, RY);
    }
  });

  // ---------- 3 · gotitas rojas con carita llevan calorcito a la nariz; los copos que la tocan se derriten ----------
  escena('calor', {
    setup() { this.a = noche(); this.r = rodolfo([-.57, -1.05, .3], 1.25);
      this.camino = [[-.9, -.05], [-.47, .12], [-.15, .3], [.05, .45]];
      PM.det(P.tubo(this.camino, .06, .06, false), 0xff9fb2, [0, 0, .62]);
      this.gs = Array.from({ length: 5 }, (_, i) => { const g = group([0, 0, .7]); PM.pz(F.circ(.075), ROJA, [0, 0, 0], g, { tinta: .01, papel: .03 });
        for (const dx of [-.025, .025]) PM.det(F.elipse(.011, .016), 0x1f1b2e, [dx, .01, .012], g); PM.det(F.arco(.018, .007, Math.PI * 1.15, Math.PI * 1.85), 0x1f1b2e, [0, -.02, .012], g);
        g.f = i / 5; return g; });
      this.oc = PM.ondasCalor([0, 0, .8], null, { color: 0xff8a3d, largo: .36, sep: .12 });
      this.cs = Array.from({ length: 3 }, (_, i) => { const c2 = PM.pz(F.estrella(6, .08, .04), 0xffffff, [0, 0, .85], null, { tinta: .01, papel: false }); c2.f = i / 3; c2.dx = [.5, .15, .8][i];
        const pf = trans(PM.det(F.circ(.09), 0xffffff, [0, 0, .86]), 0xffffff, .8); c2.pf = pf; return c2; }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('calorcito') - .1, tg = c.w('congele') - .1;
      this.a.update(t); vive(this.r, t, -1.05, .2); this.r.boca(t > tg ? 'abierta' : 'feliz');
      const n = mundo(this.r.head, 0, -.1, .1), kc = ease(cl((t - tc) / .4));
      this.r.halo(.3 + .5 * kc + .2 * Math.sin(t * 6) * kc);
      const pts = [...this.camino, [n.x, n.y]];
      this.gs.forEach(g => { const ph = (t * .55 + g.f) % 1, s = ph * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), q = s - i;
        g.position.set(lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q) + Math.sin(t * 9 + g.f * 6) * .01, .7);
        g.scale.setScalar(Math.max(.001, pop(t, .05 + g.f * .3, .3) * Math.min(1, (1 - ph) * 8))); g.rotation.z = Math.sin(t * 6 + g.f * 5) * .2; });
      this.oc.position.set(n.x + .34, n.y + .02, .8); this.oc.rotation.z = -1.15; this.oc.update(t, kc);
      // copos que caen hacia la nariz y se derriten al tocarla (¡tss!)
      this.cs.forEach(c2 => { const ph = (t * .6 + c2.f) % 1, x0 = n.x + c2.dx, y0 = 2.4;
        const on = t > tg - .9; c2.visible = on && ph < .8; c2.pf.visible = on && ph >= .8;
        c2.position.set(lerp(x0, n.x + .1, cl(ph / .8)), lerp(y0, n.y + .13, cl(ph / .8)), .85); c2.rotation.z = t * 2;
        const kp = cl((ph - .8) / .2); c2.pf.position.set(n.x + .12, n.y + .18 + kp * .25, .86); c2.pf.scale.setScalar(.4 + kp * .9); c2.pf.children[0].material.opacity = .8 * (1 - kp); });
      if (t > tc) c.ev('ding', tc, .4); if (t > tg) c.ev('ding', tg, .4);
      cam([0, 1.2, lerp(10.4, 9.6, ease(cl(lt / 3.3)))], [0, 1.15, 0], 34);
      if (t > .1 && t < tg) etiqueta('CALORCITO', [0, 2.45, 1.2], lt - .1, 50, '#ffb066', true);
      else if (t > tg) etiqueta('¡NO SE CONGELA!', [0, 2.45, 1.2], lt - tg, 48, '#ffffff', true);
      rotulo('Las venitas llevan', 'calor a la nariz', lt - .05, RY);
    }
  });

  // ---------- 4 · cámara de calor: todo se pinta azul-morado y la nariz brilla como foco ----------
  escena('camara', {
    setup() { this.a = noche(); this.cp = PM.copos({ n: 8, z: 1.4, y1: 3.2 });
      this.r = rodolfo([-.62, -.35, .3], 1.0);
      this.p = PM.chibi([.52, -.35, .6], { logo: true, boca: 'feliz', mira: -1, escala: .5 }); this.bu = abrigo(this.p);
      this.tm = PM.termica();
      this.fc = this.tm.foco(this.r, [0, .84, .1], .62, { tibio: true }); this.fh = this.tm.foco(this.r.head, [0, -.02, .1], .32, { tibio: true });
      this.fn = this.tm.foco(this.r.head, [0, -.1, .12], .2); this.fp = this.tm.foco(this.p.head, [0, .08, .1], .42, { tibio: true }); },
    update(lt, c) {
      const t = tw(lt), tk = c.w('cámara') - .1, tb = c.w('brilla') - .1, tr = c.w('Rodolfo') - .1;
      this.a.update(t); this.cp.update(t, 1); this.bu.mece(t);
      vive(this.r, t, -.35, 1.4); this.r.boca(t > tr ? 'abierta' : 'feliz'); this.r.halo(.4);
      A.parpadea(this.p, t + .6, .3); respira(this.p, t, -.35); this.p.boca(t > tb ? 'abierta' : 'feliz');
      const kt = ease(cl((t - tk) / .3)); this.tm.set(kt, t);
      this.fc.set(kt * .7, t); this.fh.set(kt * .6, t); this.fp.set(kt * .32, t);
      const kb = ease(cl((t - tb) / .35)); this.fn.set(kt * (.55 + .45 * kb), t); this.fn.scale.multiplyScalar(1 + .9 * kb);
      if (t > tk) c.ev('pop', tk, .4); if (t > tb) c.ev('ding', tb, .4); if (t > tr) c.ev('ding', tr, .5);
      CAM(lt, .3);
      if (t > tk && t < tb) etiqueta('CÁMARA DE CALOR', [0, 2.45, 1.2], lt - tk, 44, '#ffffff', true);
      else if (t > tb && t < tr) etiqueta('¡SU NARIZ BRILLA!', [0, 2.45, 1.2], lt - tb, 44, '#ffe066', true);
      else if (t > tr) etiqueta('¡CASI REAL!', [0, 2.45, 1.2], lt - tr, 56, '#ff8a8a', true);
      rotulo(t < tb ? 'Cámara de calor:' : 'La nariz del reno', t < tb ? 'lo tibio brilla' : 'es la más caliente', t < tb ? lt - .05 : lt - tb, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿a ti con el frío se te pone nariz de Rodolfo? ----------
  escena('remate', {
    setup() { this.a = noche(); this.cp = PM.copos({ n: 8, z: 1.4, y1: 3.2 });
      this.p = PM.chibi([0, -.38, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 }); this.bu = abrigo(this.p);
      this.nz = PM.pz(F.circ(.05), 0xff3b3b, [0, -.115, .045], this.p.head, { tinta: .006, papel: false });
      this.ls = [[0, 'SÍ', 0xe8283c, '#c0392b'], [1, 'NO', 0x2ec4a6, '#1f8a6f']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: .95, h: .62, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), tz = c.w('nariz') - .1, ta = c.w('sí') - .2, tb = c.w('no?') - .15;
      this.a.update(t); this.cp.update(t, 1); this.bu.mece(t);
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      this.nz.scale.setScalar(Math.max(.001, .4 + .6 * ease(cl((t - tz) / .4)) + .08 * Math.sin(t * 8) * (t > tz ? 1 : 0)));
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > tz) c.ev('ding', tz, .4); if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Con el frío se te pone', 'nariz de Rodolfo?', lt - .05, RY);
    }
  });
  P.cierre();
}
