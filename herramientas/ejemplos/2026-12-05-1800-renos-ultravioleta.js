// Short 5-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 7: ¿los renos de Santa ven en la oscuridad?
// Los renos ven luz ultravioleta (el cristalino humano la bloquea); en la nieve (que refleja UV) el liquen y los lobos se ven oscuros y resaltan
// (Hogg y Jeffery, J. Exp. Biol. 2011). Su tapetum lucidum pasa de dorado en verano a azul en invierno: más sensibles con poca luz (Stokkan 2013).
// Fuentes: UCL News 2011/2016, Phys.org, National Geographic, PubMed.
// Piezas nuevas: PM.reno (reno chibi con astas, gorrito, g.ojosColor dorado→azul y g.brillo) y PM.filtroVista (velo "visión animal").
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-05-1800-renos-ultravioleta.json OUT ../ejemplos/2026-12-05-1800-renos-ultravioleta.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x26306a, CIELO = 0xbfe3f5, INK = 0x1f1b2e, UV = 0xa86bff, OSC = 0x2b2342;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const trans = (g, color, op) => { g.children[0].material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }); return g; };
  let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;

  // ---- escenario: Ártico de noche (cielo con aurora, estrellas, Luna, lomas nevadas, pinos con nieve, cabañita con foquitos) ----
  const pino = (x, z, s, par) => { const g = group([x, 0, z], par); g.scale.setScalar(s);
    PM.pz(F.rect(.14, .35, .02), 0x7a5232, [0, .17, 0], g, { tinta: .012, papel: .04 });
    [[.3, .55, .25], [.6, .45, .2], [.85, .32, .15]].forEach(([y, w, h], i) => { PM.pz(F.poly([[-w, 0], [w, 0], [0, h * 2.2]]), 0x2e6b5c, [0, y, .01 + i * .01], g, { tinta: .014, papel: .05 });
      PM.det(F.poly([[-w * .55, h * 1.0], [w * .55, h * 1.0], [0, h * 2.2]]), 0xf4f8ff, [0, y, .025 + i * .01], g); });
    return g; };
  const artico = (o = {}) => { const g = group([0, 0, 0]), W = o.w ?? 30;
    PM.pz(F.rect(W, 30, 0), NOCHE, [0, 8, -4], g, { tinta: false, papel: false });
    PM.det(F.rect(W, 1.5, 0), 0x3d4c8c, [0, 1.0, -3.95], g);
    PM.det(P.tubo([[-3, 3.2], [-1.6, 3.75], [-.3, 3.35], [1.1, 3.9], [3, 3.45]], .32, .32, false), 0x3fbf95, [0, 0, -3.92], g);
    PM.det(P.tubo([[-3, 3.55], [-1.4, 4.05], [0, 3.7], [1.4, 4.2], [3, 3.8]], .14, .14, false), 0x8be8c8, [0, 0, -3.91], g);
    const est = []; for (let i = 0; i < 26; i++) { const e = PM.pz(F.estrella(5, .05 + rnd() * .04, .022), rnd() < .3 ? 0xfff2a8 : 0xffffff, [(rnd() - .5) * 6, 2.0 + rnd() * 3.4, -3.7], g, { tinta: false, papel: .02 }); e.f = rnd() * 6; est.push(e); }
    const lu = PM.luna([1.25, 3.25, -3.6], .3); g.add(lu);
    const loma = (x, y, w, h, c, z) => PM.pz(P.blob([[-w, -1], [-w, 0], [-w * .6, h * .8], [0, h], [w * .6, h * .8], [w, 0], [w, -1]]), c, [x, y, z], g, { tinta: .02, papel: .08 });
    loma(-2.4, .4, 2.2, 1.5, 0xcdd9f2, -3.1); loma(2.5, .4, 2.5, 1.9, 0xc2d0ee, -3.2); loma(0, .3, 2.0, 1.0, 0xe2eafb, -2.7);
    // cabañita con ventana cálida y foquitos en el techo
    const ca = group([-.55, 0, -2.45], g);
    PM.pz(F.rect(.8, .5, .02), 0x8a5a3a, [0, .25, 0], ca, { tinta: .014, papel: .05 }); PM.det(F.rect(.2, .18, .01), 0xffd36b, [.15, .28, .014], ca);
    PM.det(F.rect(.16, .3, .01), 0x5a3a24, [-.2, .15, .014], ca);
    PM.pz(F.poly([[-.52, .48], [.52, .48], [0, .85]]), 0xe8283c, [0, 0, .01], ca, { tinta: .014, papel: .05 }); PM.det(F.poly([[-.3, .65], [.3, .65], [0, .85]]), 0xf4f8ff, [0, 0, .028], ca);
    const sl = PM.serieLuces([0, 0, .04], { pts: [[-.52, .48], [-.26, .62], [0, .82], [.26, .62], [.52, .48]] }, ca);
    pino(-1.55, -2.3, 1.05, g); pino(1.5, -2.3, 1.15, g); pino(.55, -2.55, .75, g);
    PM.pz(F.rect(W, 6, 0), 0xeef4ff, [0, -2.95, -1.7], g, { tinta: false, papel: false });
    PM.pz(F.rect(W, .07, 0), 0xd3def3, [0, .03, -1.69], g, { tinta: false, papel: false });
    for (let k = -12; k < 12; k++) { PM.det(F.rect(.18, .03, .01), 0xd8e3f6, [k * .4, -.35, -1.68], g); PM.det(F.rect(.18, .03, .01), 0xdde7f8, [k * .4 + .2, -1.3, -1.68], g); }
    // destellos de la nieve (solo en "visión de reno": la nieve refleja la luz UV)
    const br = []; for (let i = 0; i < 18; i++) { const b = PM.pz(F.estrella(4, .07 + rnd() * .05, .02), 0xffffff, [-1.45 + rnd() * 2.9, -1.35 + rnd() * 1.2, -1.6], g, { tinta: false, papel: false }); b.f = rnd() * 6; b.visible = false; br.push(b); }
    g.traverse(m => { if (m.isMesh) m.receiveShadow = false; });
    return { g, update(t) { est.forEach(e => e.scale.setScalar(.75 + .25 * Math.sin(t * 3 + e.f))); sl.update(t, 1); },
      brillos(t, k) { br.forEach(b => { b.visible = k > .02; b.scale.setScalar(Math.max(.001, k * (.5 + .5 * Math.abs(Math.sin(t * 4 + b.f))))); b.rotation.z = t + b.f; }); } }; };
  // verano en la tundra (para deslizarlo contra el invierno): cielo claro, sol, lomas verdes, florecitas
  const verano = (W = 20) => { const g = group([0, 0, 0]);
    PM.pz(F.rect(W, 30, 0), 0xa9dcf5, [0, 8, -4], g, { tinta: false, papel: false });
    for (const [x, y, s2] of [[-1.5, 4.3, .8], [1.6, 4.6, .65]]) PM.pz(F.nube(s2 * 1.6), 0xffffff, [x, y, -3.6], g, { tinta: .02, papel: .1 });
    const sol = group([-1.1, 3.0, -3.5], g); PM.pz(F.circ(.36), 0xffd23d, [0, 0, 0], sol, { tinta: .016, papel: .06 });
    for (let i = 0; i < 10; i++) { const r = group([0, 0, -.01], sol); r.rotation.z = i * Math.PI / 5; PM.pz(F.poly([[-.07, .44], [.07, .44], [0, .62]]), 0xffb52e, [0, 0, 0], r, { tinta: .01, papel: .03 }); }
    const loma = (x, y, w, h, c, z) => PM.pz(P.blob([[-w, -1], [-w, 0], [-w * .6, h * .8], [0, h], [w * .6, h * .8], [w, 0], [w, -1]]), c, [x, y, z], g, { tinta: .02, papel: .08 });
    loma(-2.4, .4, 2.2, 1.5, 0x7fcf6a, -3.1); loma(2.5, .4, 2.5, 1.9, 0x6ac25d, -3.2); loma(0, .3, 2.0, 1.0, 0x93db7a, -2.7);
    for (const [x, c] of [[-1.3, 0xff6b9b], [1.2, 0xffc83d], [.6, 0xffffff]]) PM.pz(F.estrella(5, .09, .05), c, [x, .3, -1.6], g, { tinta: .012, papel: .04 });
    PM.pz(F.rect(W, 6, 0), 0xb9dd8a, [0, -2.95, -1.7], g, { tinta: false, papel: false });
    PM.pz(F.rect(W, .07, 0), 0x9cc970, [0, .03, -1.69], g, { tinta: false, papel: false });
    g.traverse(m => { if (m.isMesh) m.receiveShadow = false; }); g.sol = sol; return g; };
  const noche = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const a = artico();
    luces({ pos: [-3, 5, 8], hemi: 1.65, sol: 1.45, radio: 6 }); return a; };
  // ---- personajes locales ----
  // lobo chibi de perfil (mira a +x local), amable; col = pelaje (gris claro; OSC = como lo ve el reno)
  const lobo = (pos, s, col, par = null) => { const g = group(pos, par); g.scale.set(s, s, s * .3); g.head = group([.42, .72, .04], g); g.head.r0 = 0;
    const cl2 = col === OSC ? 0x3a3156 : 0xffffff;
    g.cola = group([-.4, .62, -.01], g); g.cola.r0 = 0; PM.pz(P.tubo([[0, 0], [-.18, .12], [-.26, .3]], .13, .08), col, [0, 0, 0], g.cola, { tinta: .012, papel: .04 });
    g.patas = [[-.26, -.02], [-.14, .02], [.18, -.02], [.3, .02]].map(([x, z]) => { const p = group([x, .45, z], g); p.r0 = 0; PM.pz(F.rect(.09, .44, .03), col, [0, -.22, 0], p, { tinta: .01, papel: .03 }); return p; });
    PM.pz(F.elipse(.42, .2), col, [0, .58, .02], g, { tinta: .014, papel: .05 }); PM.det(F.elipse(.25, .07), cl2, [.02, .44, .036], g);
    const h = g.head; for (const dx of [-.08, .06]) PM.pz(F.poly([[-.06, 0], [.06, 0], [0, .17]]), col, [dx, .1, -.01], h, { tinta: .01, papel: .03 });
    PM.pz(F.circ(.17), col, [0, 0, 0], h, { tinta: .012, papel: .04 }); PM.pz(F.elipse(.13, .08), col, [.15, -.06, .01], h, { tinta: .01, papel: false });
    PM.det(F.elipse(.09, .05), cl2, [.15, -.09, .026], h); PM.det(F.elipse(.035, .028), INK, [.27, -.04, .03], h);
    h.ojos = [group([.06, .04, .03], h)]; PM.det(F.elipse(.026, .036), 0xffffff, [0, 0, 0], h.ojos[0]); PM.det(F.circ(.015), INK, [.006, -.004, .004], h.ojos[0]);
    PM.det(F.arco(.05, .014, Math.PI * 1.2, Math.PI * 1.8), col === OSC ? 0xffffff : INK, [.15, -.1, .04], h);
    return g; };
  // manchita de liquen sobre la nieve
  const liquen = (pos, s, col) => { const g = group(pos); g.scale.setScalar(s);
    for (const [x, y, r] of [[-.16, 0, .1], [-.05, .05, .12], [.08, .02, .11], [.18, -.01, .08], [0, -.04, .09]]) PM.pz(F.circ(r), col, [x, y, 0], g, { tinta: .01, papel: .03 });
    for (const [x, y] of [[-.1, .06], [.05, .08], [.14, .03]]) PM.det(F.circ(.03), col === OSC ? 0x3a3156 : 0xe4ecdc, [x, y, .016], g); return g; };
  // aro amarillo que se expande (¡tin! de resaltado)
  const tin = (pos) => { const g = trans(PM.det(F.arco(.3, .035, 0, Math.PI * 2), 0xffe066, pos), 0xffe066, 1); g.visible = false;
    g.update = (t, t0) => { const k = (t - t0) / .5; g.visible = k > 0 && k < 1; g.scale.setScalar(.4 + 1.2 * cl(k)); g.children[0].material.opacity = 1 - cl(k); }; return g; };
  // destellos violeta (luz ultravioleta) que bajan del cielo
  const chispasUV = (n, x0, x1, y0, y1, z = .9) => { const cs = []; for (let i = 0; i < n; i++) { const c = PM.pz(F.estrella(4, .08 + rnd() * .05, .025), UV, [0, 0, z], null, { tinta: false, papel: .02 }); c.f = rnd(); c.x = x0 + rnd() * (x1 - x0); cs.push(c); }
    return (t, k) => cs.forEach(c => { const ph = (t * .25 + c.f) % 1; c.visible = k > .02; c.position.set(c.x + Math.sin(t * 1.3 + c.f * 9) * .08, y1 - ph * (y1 - y0), z);
      c.scale.setScalar(Math.max(.001, k * (.6 + .4 * Math.sin(t * 6 + c.f * 20)) * Math.min(1, (1 - ph) * 5))); c.rotation.z = t * 1.5 + c.f * 6; }); };
  const abrigo = (p) => { PM.gorro([0, 0, .05], 0xe8283c, {}, p.head); return PM.bufanda(p, 0x2ec4a6, 0xffffff); };

  // ---------- 1 · gancho: el reno ve chispas violeta en el cielo; el chibi no ve nada ----------
  escena('gancho', {
    setup() { this.a = noche(); this.cp = PM.copos({ n: 10, z: 1.4, y1: 3.2 });
      this.uv = chispasUV(14, -1.35, 1.35, 1.0, 2.7);
      this.r = PM.reno([-.82, -.35, .3], { escala: .78, gorro: true });
      this.p = PM.chibi([.95, -.35, .6], { logo: true, boca: 'abierta', mira: -1, escala: .55 }); this.bu = abrigo(this.p); },
    update(lt, c) {
      const t = tw(lt), ti = c.w('invisible') - .1, tu = c.w('ultravioleta') - .1;
      this.a.update(t); this.cp.update(t, 1); this.bu.mece(t);
      const ku = ease(cl((t - .5) / .6)); this.uv(t, ku);
      // el reno mira arriba feliz: ojos con aro violeta
      this.r.brillo(ku * (.75 + .25 * Math.sin(t * 6)), UV); A.parpadea(this.r, t + .4, .1); A.cola(this.r, t, 10, .3);
      this.r.head.rotation.z = Math.sin(t * 2.2) * .06; this.r.position.y = -.35 + Math.abs(Math.sin(t * 2.4)) * .015; this.r.boca(t > tu ? 'abierta' : 'feliz');
      // el chibi habla, voltea al cielo y no ve nada: duda
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.35); this.p.boca('abierta');
      if (t < ti) habla(this.p, t); else A.ladea(this.p, .35 + .08 * Math.sin(t * 3), -1);
      A.preocupa(this.p, t > ti ? .7 : 0);
      const kb = ease(cl((t - ti) / .3)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(0, .9, kb) + Math.sin(t * 4) * .05 * kb;
      if (t > .5) c.ev('whoosh', .5, .3); if (t > ti) c.ev('pop', ti, .4); if (t > tu) c.ev('ding', tu, .4);
      CAM(lt, .5);
      if (t > ti && t < tu - .05) etiqueta('INVISIBLE PARA TI', [0, 2.45, 1.2], lt - ti, 46, '#ffffff', true);
      else if (t > tu - .05) etiqueta('¡ULTRAVIOLETA!', [0, 2.45, 1.2], lt - tu + .05, 52, '#d2b0ff', true);
      rotulo('Navidad Cósmica', 'episodio 7', lt - .05, RY);
    }
  });

  // ---------- 2 · tus ojos la bloquean (escudo que rebota los rayitos); los del reno la dejan pasar ----------
  escena('ojos', {
    setup() { this.a = noche();
      this.p = PM.chibi([-.78, -.35, .6], { logo: true, boca: 'abierta', mira: 1, escala: .85 }); this.bu = abrigo(this.p);
      this.r = PM.reno([.25, -.35, .3], { escala: .9, gorro: true });
      this.es = group([0, 0, 0]); trans(PM.det(F.circ(.24), 0x9fd8ff, [0, 0, 0], this.es), 0x9fd8ff, .55); PM.det(F.arco(.24, .03, 0, Math.PI * 2), 0x4a9be8, [0, 0, .005], this.es);
      PM.det(F.arco(.17, .025, 1.9, 2.6), 0xffffff, [0, 0, .008], this.es);
      this.ok = PM.marca([.72, 1.95, .9], true, .55); this.no = PM.marca([-.78, 1.95, .9], false, .55);
      this.rs = Array.from({ length: 8 }, (_, i) => { const g = group([0, 0, 1]); PM.pz(P.capsula(.26, .06, .025), UV, [0, 0, 0], g, { tinta: false, papel: .02 }); g.f = i / 8; g.lado = i % 2; return g; }); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('bloquean') - .15, ts = c.w('suyos') - .15;
      this.a.update(t); this.bu.mece(t);
      A.parpadea(this.p, t + .7, .2); respira(this.p, t, -.35); A.preocupa(this.p, .3); this.p.boca(t < ts ? 'abierta' : 'apretada'); if (t < tb + .5) habla(this.p, t);
      A.parpadea(this.r, t + 1.9, .5); A.cola(this.r, t, 10, .3); this.r.head.rotation.z = Math.sin(t * 2) * .05; this.r.boca('feliz');
      // posiciones de los ojos en el mundo
      const v = new THREE.Vector3(), w = new THREE.Vector3(); this.p.updateMatrixWorld(true); this.r.updateMatrixWorld(true);
      this.p.head.ojos[0].getWorldPosition(v); this.p.head.ojos[1].getWorldPosition(w); const ep = v.clone().add(w).multiplyScalar(.5);
      this.r.head.ojos[0].getWorldPosition(v); this.r.head.ojos[1].getWorldPosition(w); const er = v.clone().add(w).multiplyScalar(.5);
      const ke = pop(t, .1, .35); this.es.position.set(ep.x + .02, ep.y, ep.z + .5); this.es.scale.setScalar(ke); this.es.rotation.z = Math.sin(t * 3) * .05;
      // rayitos: los del chibi chocan con el escudo y rebotan; los del reno entran al ojo
      let entra = 0;
      this.rs.forEach(g => { const ph = (t * .9 + g.f) % 1, T = g.lado ? er : ep, S = [T.x + (g.lado ? .35 : -.4) + (g.f - .5) * .5, 2.75];
        const dz = g.lado ? T.z + .3 : T.z + .5; let x, y, dx, dy;
        if (ph < .6) { const k = ph / .6; x = lerp(S[0], T.x, k); y = lerp(S[1], T.y, k); dx = T.x - S[0]; dy = T.y - S[1]; }
        else if (!g.lado) { const k = (ph - .6) / .4; dx = S[0] - T.x; dy = -(T.y - S[1]); x = T.x + dx * k * .6; y = T.y + dy * k * .6; }
        else { x = T.x; y = T.y; dx = T.x - S[0]; dy = T.y - S[1]; if (ph < .75) entra = 1; }
        const L = Math.hypot(dx, dy) || 1; g.rotation.z = Math.atan2(-dx / L, dy / L); g.position.set(x, y, dz);
        g.visible = t > .15 && (g.lado ? ph < .62 : true); g.scale.setScalar(g.lado || ph < .6 ? 1 : Math.max(.001, 1 - (ph - .6) / .4)); });
      this.r.brillo(.55 + .45 * entra, UV);
      this.no.scale.setScalar(.55 * pop(t, tb, .3)); this.ok.scale.setScalar(.55 * pop(t, ts, .3));
      if (t > tb) c.ev('pop', tb, .4); if (t > ts) c.ev('ding', ts, .4);
      CAM(lt, .3);
      if (t > tb - .1 && t < ts) etiqueta('TUS OJOS LA BLOQUEAN', [0, 2.45, 1.2], lt - tb + .1, 42, '#ffffff', true);
      else if (t > ts) etiqueta('¡LOS DEL RENO NO!', [0, 2.45, 1.2], lt - ts, 46, '#d2b0ff', true);
      rotulo(t < ts ? 'Tus ojos frenan' : 'Los del reno', t < ts ? 'la luz ultravioleta' : 'la dejan pasar', t < ts ? lt - .05 : lt - ts, RY);
    }
  });

  // ---------- 3 · "visión de reno": la nieve brilla violeta; el liquen y el lobo se ven oscuros y resaltan ----------
  escena('nieve', {
    setup() { this.a = noche(); this.cp = PM.copos({ n: 8, z: 1.4, y1: 3.2 });
      this.lq = [[-.05, -.5, .5, .9], [.42, -.62, .6, .75], [-.45, -.78, .7, .7]].map(([x, y, z, s]) => ({ a: liquen([x, y, z], s, 0xcfd8c6), b: liquen([x, y, z + .02], s, OSC) }));
      this.lo = { a: lobo([.95, -.12, -.6], .5, 0xe4e8f0), b: lobo([.95, -.12, -.58], .5, OSC) }; for (const k of ['a', 'b']) { this.lo[k].scale.x *= -1; }
      this.r = PM.reno([-1.0, -.35, .3], { escala: .72, gorro: true });
      this.f = PM.filtroVista({ color: UV, op: .3 });
      this.t1 = tin([.0, -.6, 1.0]); this.t2 = tin([.95, .32, .2]); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nieve') - .2, tl = c.w('liquen') - .1, tlo = c.w('lobos') - .1, tr = c.w('resaltan') - .1;
      this.a.update(t); this.cp.update(t, 1);
      const kf = ease(cl((t - tn) / .45)); this.f.set(kf); this.a.brillos(t, kf);
      A.parpadea(this.r, t + .2, .3); A.cola(this.r, t, 10, .3); this.r.brillo(kf * (.7 + .3 * Math.sin(t * 6)), UV);
      this.r.head.rotation.z = Math.sin(t * 2.4) * .06; this.r.boca(t > tr ? 'abierta' : 'feliz'); this.r.position.y = -.35 + Math.abs(Math.sin(t * 2.4)) * .015;
      // el liquen y el lobo se oscurecen (como los ve el reno) con un ¡tin!
      const okl = t > tl, okw = t > tlo;
      this.lq.forEach(({ a, b }, i) => { b.visible = okl; a.visible = !okl; b.scale.setScalar(.8 * (okl ? (1 + .15 * Math.max(0, Math.sin((t - tl) * 8)) * Math.max(0, 1 - (t - tl) * 2)) : 1) * [.9, .75, .7][i] / .8); });
      for (const k of ['a', 'b']) { const g = this.lo[k]; g.visible = k === 'b' ? okw : !okw; A.parpadea(g, t + 1.1, .5); A.cola(g, t, 7, .25); g.head.rotation.z = Math.sin(t * 2) * .05; g.position.y = -.12 + Math.abs(Math.sin(t * 2.2)) * .01; }
      this.t1.update(t, tl); this.t2.update(t, tlo);
      if (t > tn) c.ev('whoosh', tn, .4); if (t > tl) c.ev('ding', tl, .4); if (t > tlo) c.ev('ding', tlo, .4); if (t > tr) c.ev('pop', tr, .4);
      CAM(lt, .3);
      if (t > tn && t < tl - .05) etiqueta('VISIÓN DE RENO', [0, 2.45, 1.2], lt - tn, 50, '#d2b0ff', true);
      else if (t > tl - .05 && t < tr) etiqueta(t < tlo ? 'LIQUEN: OSCURO' : 'LOBO: OSCURO', [0, 2.45, 1.2], t < tlo ? lt - tl + .05 : lt - tlo, 46, '#ffffff', true);
      else if (t > tr) etiqueta('¡RESALTAN!', [0, 2.45, 1.2], lt - tr, 56, '#ffc83d', true);
      rotulo(t < tl ? 'La nieve brilla' : 'Lo que comen y', t < tl ? 'con luz ultravioleta' : 'los lobos resaltan', t < tl ? lt - .05 : lt - tl, RY);
    }
  });

  // ---------- 4 · sorpresa: ojos dorados en verano → azules en invierno (el invierno entra deslizándose) ----------
  escena('sorpresa', {
    setup() { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      this.ver = verano(20); this.sol = this.ver.sol; this.inv = artico({ w: 20 }); this.inv.g.position.x = 20;
      luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.45, radio: 6 });
      this.cp = PM.copos({ n: 12, z: 1.4, y1: 3.2 });
      this.r = PM.reno([-.83, -1.12, .3], { escala: 1.6, gorro: true }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sorpresa') - .15, td = c.w('dorados') - .15, ta = c.w('azules') - .25, tob = c.w('oscuridad') - .15;
      this.sol.rotation.z = t * .3; this.inv.update(t);
      const kw = ease(cl((t - ta + .1) / .6)); this.inv.g.position.x = lerp(20, 0, kw); this.ver.position.x = lerp(0, -20, kw); this.cp.update(t, kw > .5 ? 1 : 0);
      this.r.ojosColor(ease(cl((t - ta) / .5)));
      const kb = ease(cl((t - tob) / .4)); this.r.brillo(kb * (.4 + .2 * Math.sin(t * 6)), 0xcfe6ff);
      A.parpadea(this.r, t + .25, .1); this.r.head.rotation.z = Math.sin(t * 2) * .04; this.r.boca(t > ts && t < ts + .6 ? 'abierta' : 'feliz');
      this.r.position.y = -1.12 + Math.abs(Math.sin(t * 2.4)) * .015;
      if (t > ts) c.ev('pop', ts, .4); if (t > td) c.ev('ding', td, .4); if (t > ta) c.ev('whoosh', ta - .1, .4); if (t > ta + .3) c.ev('ding', ta + .3, .4); if (t > tob) c.ev('ding', tob, .4);
      cam([0, 1.2, lerp(10.4, 8.4, ease(cl(lt / 1.6)))], [0, 1.2, 0], 34);
      if (t > ts && t < td - .05) etiqueta('¡SORPRESA!', [0, 2.1, 1.5], lt - ts, 54, '#ffc83d', true);
      else if (t > td - .05 && t < ta) etiqueta('VERANO: DORADOS', [0, 2.1, 1.5], lt - td + .05, 46, '#ffc83d', true);
      else if (t > ta && t < tob) etiqueta('INVIERNO: AZULES', [0, 2.1, 1.5], lt - ta, 46, '#7fc4ff', true);
      else if (t > tob) etiqueta('¡VEN MEJOR DE NOCHE!', [0, 2.1, 1.5], lt - tob, 44, '#ffffff', true);
      rotulo(t < ta ? 'En verano sus' : 'En invierno se', t < ta ? 'ojos son dorados' : 'vuelven azules', t < ta ? lt - .05 : lt - ta, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿ves bien de noche o te tropiezas con todo? ----------
  escena('remate', {
    setup() { this.a = noche(); this.cp = PM.copos({ n: 8, z: 1.4, y1: 3.2 });
      this.p = PM.chibi([0, -.38, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 }); this.bu = abrigo(this.p);
      this.ls = [[0, 'VEO', 'BIEN', 0x2ec4a6, '#1f8a6f'], [1, 'ME', 'TROPIEZO', 0xff6b5b, '#c0392b']].map(([i, a, b, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, .21, 0], a, { w: 1.1, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        PM.letrero([0, -.19, -.01], b, { w: 1.1, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('bien') - .25, tb = c.w('tropiezas') - .2;
      this.a.update(t); this.cp.update(t, 1); this.bu.mece(t);
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Ves bien de noche o', 'te tropiezas con todo?', lt - .05, RY);
    }
  });
  P.cierre();
}
