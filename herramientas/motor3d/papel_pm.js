// PROPUESTA estilo "papel tipo Paper Mario" (11-nov-2026): personajes chibi de cartulina con borde blanco grueso de recorte,
// contorno fino de tinta, ojos ovalados con brillo, chapitas, colores planos con sombra suave y detalles de ropa.
// Solo personajes propios del canal (nada de personajes de Nintendo).
export function kitPM(P, THREE, group) {
  const { F, M, agrandada, blob, tubo, capsula, INK, logoMini } = P;
  const osc = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
  const mez = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k).getHex();
  const PAPEL = 0xfffdf6;
  // geometría limpia: puntos repetidos en las curvas dejan normales NaN, y el bloom del motor las convierte en cuadros negros
  const geo = (s, d) => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 40 });
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    for (let i = 0; i < P.length; i++) if (!Number.isFinite(P[i])) P[i] = 0;
    for (let i = 0; i < N.length; i += 3) if (!Number.isFinite(N[i]) || !Number.isFinite(N[i + 1]) || !Number.isFinite(N[i + 2]) || (N[i] === 0 && N[i + 1] === 0 && N[i + 2] === 0)) { N[i] = 0; N[i + 1] = 0; N[i + 2] = 1; }
    if (g.attributes.uv) { const U = g.attributes.uv.array; for (let i = 0; i < U.length; i++) if (!Number.isFinite(U[i])) U[i] = 0; }
    return g; };
  // parte de cartulina: relleno + tinta fina + borde blanco grueso MUY atrás (la unión de todos forma un solo recorte)
  function pz(shape, color, pos, parent, o = {}) {
    const g = group(pos, parent);
    const m = new THREE.Mesh(geo(shape, .012), M(color)); m.castShadow = true; m.receiveShadow = true; g.add(m);
    if (o.tinta !== false) { const t = new THREE.Mesh(geo(agrandada(shape, o.tinta ?? .018), .01), M(INK)); t.position.z = -.11; g.add(t); }
    if (o.papel !== false) { const w = new THREE.Mesh(geo(agrandada(shape, o.papel ?? .075), .05), M(PAPEL)); w.position.z = -.3; w.castShadow = true; w.receiveShadow = true; g.add(w); }
    if (o.rot) g.rotation.z = o.rot; return g; }
  // detalle impreso encima (sin bordes)
  const det = (shape, color, pos, parent, rot) => { const g = group(pos, parent); const m = new THREE.Mesh(geo(shape, .004), M(color)); m.receiveShadow = true; g.add(m); if (rot) g.rotation.z = rot; return g; };
  const linea = (pts, w, color, parent, z = .016) => det(tubo(pts, w, w), color, [0, 0, z], parent);

  // o: {piel, ropa, pantalon, falda, tenis, pelo:'copete'|'cola'|'chongo', colPelo, logo, lentes, aretes, saluda, boca, mira}
  function chibi(pos, o = {}) {
    const g = group(pos); const es = o.escala ?? 1; g.scale.set(es, es, es * .2); g.es = es;   // profundidad aplastada: se ve como UNA cartulina delgada al girar
    const piel = o.piel ?? 0xe8b48c, ropa = o.ropa ?? 0x3d6bff, pan = o.pantalon ?? 0x2b2f4a, ten = o.tenis ?? 0x2ec4a6, cp = o.colPelo ?? 0x3a2416;
    const sPiel = osc(piel, .86), sRopa = osc(ropa, .82), sPan = osc(pan, .78);
    // ---- piernas y tenis ----
    for (const sx of [-1, 1]) {
      const p = group([sx * .14, .56, .0], g); p.rotation.z = p.r0 = sx * .03; (g.piernas ??= []).push(p);
      if (!o.falda) { pz(capsula(.42, .21, .18), pan, [0, 0, 0], p); det(capsula(.36, .07, .06), sPan, [sx * .055, -.03, .014], p);   // sombra lateral
        linea([[-.085, -.36], [.085, -.36]], .016, osc(pan, .65), p); }                                                                      // dobladillo
      else pz(capsula(.42, .13, .12), piel, [0, 0, 0], p);
      const t = group([sx * .04, -.44, .02], p);
      const zap = blob([[-.15, .02], [-.1, .1], [.04, .11], [.16, .05], [.21, -.03], [.16, -.07], [-.12, -.07]]);
      pz(zap, ten, [0, 0, 0], t); det(blob([[-.15, -.03], [.2, -.03], [.18, -.07], [-.12, -.07]]), PAPEL, [0, 0, .014], t);        // suela
      for (const k of [0, 1]) linea([[-.02 + k * .06, .085], [.02 + k * .06, .055]], .014, PAPEL, t);                                   // agujetas
      if (sx < 0) t.scale.x = -1; }
    // ---- torso ----
    const torS = blob([[-.31, .5], [-.34, .78], [-.3, 1.06], [-.12, 1.15], [.12, 1.15], [.3, 1.06], [.34, .78], [.31, .5], [0, .47]]);
    const tor = pz(torS, o.falda ? ropa : ropa, [0, 0, .02], g);
    det(blob([[.14, .52], [.3, .52], [.33, .78], [.29, 1.04], [.18, 1.1], [.22, .8]]), sRopa, [0, 0, .014], tor);                       // sombra suave
    det(blob([[-.12, 1.14], [0, 1.06], [.12, 1.14], [0, 1.1]]), osc(piel, .78), [0, 0, .016], tor);                                     // sombra del cuello
    linea([[-.13, 1.13], [0, 1.05], [.13, 1.13]], .022, osc(ropa, .6), tor, .018);                                                      // cuello de la playera
    linea([[-.2, .72], [-.12, .66]], .012, sRopa, tor); linea([[.1, .9], [.19, .84]], .012, sRopa, tor);                               // arruguitas de tela
    if (o.falda) { pz(blob([[-.42, .3], [-.2, .27], [.2, .27], [.42, .3], [.33, .62], [0, .64], [-.33, .62]]), o.falda, [0, 0, .028], g); for (const x of [-.18, 0, .18]) linea([[x * .8, .58], [x, .32]], .012, osc(o.falda, .78), g, .042); }
    else { const c = det(F.rect(.66, .09, .02), osc(pan, .9), [0, .53, .03], g); det(F.rect(.1, .07, .015), 0xffc83d, [0, .53, .036], g); }   // cinturón y hebilla
    if (o.logo) { const lg = group([-.14, .9, .04], g); lg.scale.setScalar(.06); logoMini(lg); }
    // ---- brazos (detrás del torso; el hombro del torso tapa el arranque) ----
    g.brazos = [-1, 1].map(sx => { const b = group([sx * .25, 1.0, -.012], g); const up = o.saluda && sx > 0;
      b.rotation.z = up ? 2.55 : sx * .22; b.r0 = sx * .22;
      pz(capsula(.48, .17, .14), piel, [0, 0, 0], b); det(capsula(.4, .05, .04), sPiel, [.04, -.04, .014], b);
      pz(capsula(.2, .2, .19), ropa, [0, 0, .024], b); linea([[-.1, -.2], [.1, -.2]], .014, sRopa, b, .042);                            // manga y costura
      const m = group([0, -.5, .05], b); pz(F.elipse(.105, .11), piel, [0, 0, 0], m); pz(F.elipse(.04, .065), piel, [-sx * .085, .03, .004], m, { rot: sx * .5, papel: false });
      linea([[-.03, -.06], [.03, -.06]], .01, sPiel, m, .018); return b; });
    // ---- cabeza grande ----
    const h = group([0, 1.66, .06], g); g.head = h; h.rotation.z = h.r0 = o.inclina ?? .04;
    if (o.pelo === 'cola') pz(blob([[.3, .25], [.62, .2], [.72, -.1], [.62, -.45], [.5, -.3], [.46, -.05], [.34, .05]]), cp, [0, 0, -.02], h);
    if (o.pelo === 'chongo') { pz(F.circ(.2), cp, [0, .56, -.02], h); det(F.arco(.12, .03, .4, 1.6), mez(cp, 0xffffff, .5), [0, .56, -.006], h); }
    for (const sx of [-1, 1]) { pz(F.elipse(.075, .1), piel, [sx * .48, -.03, -.01], h, { papel: .06 }); det(F.elipse(.03, .05), sPiel, [sx * .48, -.03, .004], h); }
    const cab = blob([[-.5, 0], [-.47, .3], [-.3, .45], [0, .48], [.3, .45], [.47, .3], [.5, 0], [.45, -.25], [.28, -.4], [0, -.44], [-.28, -.4], [-.45, -.25]]);
    pz(cab, piel, [0, 0, 0], h);
    det(blob([[.3, -.36], [.45, -.22], [.49, .02], [.46, .22], [.38, .05], [.36, -.18]]), sPiel, [0, 0, .014], h);                  // sombra de la mejilla derecha
    // pelo
    const brillo = mez(cp, 0xffffff, .35);
    if (o.pelo === 'chongo') { pz(blob([[-.5, .08], [-.46, .34], [-.24, .5], [.05, .52], [.3, .46], [.48, .3], [.5, .06], [.36, .22], [.12, .28], [-.14, .26], [-.38, .2]]), cp, [0, 0, .02], h);
      linea([[-.3, .36], [-.1, .44], [.12, .44]], .022, brillo, h, .036); }
    else if (o.pelo === 'cola') { pz(blob([[-.52, -.05], [-.5, .3], [-.3, .5], [.02, .54], [.3, .48], [.5, .3], [.52, .02], [.4, .16], [.2, .2], [.02, .14], [-.12, .24], [-.3, .2], [-.42, .08]]), cp, [0, 0, .02], h);
      linea([[-.32, .38], [-.12, .46], [.1, .46]], .024, brillo, h, .036); pz(F.elipse(.07, .05), 0xff6b9b, [.4, .28, .03], h, { papel: false }); }
    else { if (!o.gorra) { pz(blob([[-.53, .02], [-.5, .32], [-.34, .5], [-.05, .56], [.18, .68], [.44, .74], [.38, .58], [.52, .42], [.53, .1], [.42, .22], [.28, .28], [.08, .25], [-.12, .3], [-.3, .23], [-.45, .1]]), cp, [0, 0, .02], h);
      linea([[-.3, .4], [-.08, .5], [.14, .56]], .026, brillo, h, .036); } for (const sx of [-1, 1]) pz(blob([[-.04, .1], [.04, .1], [.03, -.08], [-.02, -.06]]), cp, [sx * .45, .02, .02], h, { papel: false }); }
    if (o.gorra) { pz(blob([[-.53, .1], [-.5, .36], [-.28, .54], [.04, .58], [.32, .5], [.5, .32], [.53, .1]]), o.gorra, [0, 0, .04], h);
      pz(blob([[.2, .16], [.62, .12], [.66, .06], [.3, .06]]), osc(o.gorra, .82), [0, 0, .046], h, { papel: false }); det(F.circ(.05), PAPEL, [-.04, .54, .06], h);
      linea([[-.3, .44], [-.05, .52]], .02, mez(o.gorra, 0xffffff, .35), h, .062); }
    // ojos ovalados con brillo
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .17 + (o.mira ?? 0) * .02, -.02, .03], h);
      det(F.elipse(.068, .125), INK, [0, 0, 0], e); det(F.elipse(.026, .042), 0xffffff, [.018, .05, .003], e); det(F.circ(.012), 0xffffff, [-.02, -.06, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = det(F.rect(.12, .032, .016), o.pelo === 'chongo' ? 0x9a948a : osc(cp, .8), [sx * .17, .16, .03], h, -sx * .12); c.sx = sx; return c; });   // cejas (A.preocupa las mueve)
    for (const sx of [-1, 1]) det(F.elipse(.085, .045), mez(piel, 0xff6f86, .45), [sx * .3, -.17, .028], h);                                   // chapitas
    det(F.elipse(.025, .018), osc(piel, .72), [0, -.12, .03], h);                                                                              // nariz
    const bc = group([0, -.25, .03], h);
    // bocas intercambiables (13-nov): g.boca('abierta'|'feliz'|'apretada')
    h.bocas = { abierta: group([0, 0, 0], bc), feliz: group([0, 0, 0], bc), apretada: group([0, 0, 0], bc), lengua: group([0, 0, 0], bc) };
    // 'lengua' (13-nov 18:00): boca abierta con la lengua de fuera hacia un lado (chuparse los labios, antojo, burla)
    det(blob([[-.1, .03], [.1, .03], [.07, -.05], [0, -.07], [-.07, -.05]]), 0x7a1f30, [0, 0, 0], h.bocas.lengua);
    pz(blob([[-.02, -.01], [.09, -.02], [.13, -.08], [.1, -.13], [.04, -.12], [0, -.06]]), 0xff7d93, [0, 0, .006], h.bocas.lengua, { tinta: .008, papel: false });
    det(F.rect(.006, .05, .004), 0xd9506a, [.07, -.07, .014], h.bocas.lengua, .5);
    det(blob([[-.11, .03], [.11, .03], [.08, -.06], [0, -.09], [-.08, -.06]]), 0x7a1f30, [0, 0, 0], h.bocas.abierta); det(F.elipse(.05, .025), 0xff8a9a, [0, -.055, .002], h.bocas.abierta); det(F.rect(.15, .022, .008), 0xffffff, [0, .015, .002], h.bocas.abierta);
    det(F.arco(.08, .024, Math.PI * 1.2, Math.PI * 1.8), 0x7a1f30, [0, .06, 0], h.bocas.feliz);
    det(tubo([[-.09, -.01], [-.045, .02], [0, -.01], [.045, .02], [.09, -.01]], .022, .022), 0x7a1f30, [0, -.01, 0], h.bocas.apretada);   // boca ondulada (aguantando, nervioso)
    g.boca = (e = 'abierta') => { for (const k in h.bocas) h.bocas[k].visible = k === e; };
    g.boca(o.boca ?? 'abierta');
    if (o.lentes) for (const sx of [-1, 1]) det(F.arco(.11, .025, 0, Math.PI * 2), o.lentes, [sx * .17, -.02, .036], h);
    if (o.lentes) linea([[-.07, -.0], [.07, -.0]], .02, o.lentes, h, .036);
    if (o.aretes) for (const sx of [-1, 1]) pz(F.circ(.04), 0xffc83d, [sx * .5, -.14, .01], h, { papel: false });
    // sombra en el piso (mancha suave)
    const sh = new THREE.Mesh(new THREE.CircleGeometry(.48, 40), new THREE.MeshBasicMaterial({ color: 0x3a2a18, transparent: true, opacity: .22 })); sh.rotation.x = -Math.PI / 2; sh.scale.y = .32; sh.position.set(0, .002, .05); g.add(sh);
    return g; }

  // escenario diorama de papel: cielo, nubes, colinas en capas, arbolitos y piso con puntadas
  function diorama() {
    pz(F.rect(30, 30, 0), 0xa9dcf5, [0, 8, -4], null, { tinta: false, papel: false });
    for (const [x, y, s, z] of [[-2.2, 4.4, 1.0, -3.4], [1.9, 5.0, .8, -3.4], [3.6, 3.5, .6, -3.6]]) pz(F.nube(s * 1.6), 0xffffff, [x, y, z], null, { tinta: .02, papel: .1 });
    const colina = (x, y, w, h, c, z) => { pz(blob([[-w, -1], [-w, 0], [-w * .6, h * .8], [0, h], [w * .6, h * .8], [w, 0], [w, -1]]), c, [x, y, z], null, { tinta: .022, papel: .1 });
      det(blob([[w * .1, h * .95], [w * .6, h * .76], [w * .95, .05], [w * .5, .3]]), osc(c, .88), [x, y, z + .014]); };
    colina(-2.6, .4, 2.2, 1.8, 0x7fcf6a, -3.0); colina(2.6, .4, 2.6, 2.3, 0x6ac25d, -3.1); colina(0, .3, 2.0, 1.2, 0x93db7a, -2.6);
    for (const [x, z, s] of [[-3.1, -2.2, 1], [3.0, -2.2, .85]]) { pz(F.rect(.16, .9, .04), 0x9a6a42, [x, .9 * s, z], null, { tinta: .018, papel: .07 });
      const c = pz(F.circ(.55 * s), 0x4fae5a, [x, 1.55 * s, z + .02], null, { tinta: .02, papel: .08 }); det(F.circ(.12), 0x7fd27a, [-.18, .2, .014], c); }
    for (const [x, c] of [[-1.7, 0xff6b9b], [1.5, 0xffc83d], [2.3, 0xff8a5b]]) { linea([[x, .05], [x, .35]], .03, 0x3f9a4a, null, -1.6); pz(F.estrella(5, .1, .055), c, [x, .38, -1.58], null, { tinta: .012, papel: .04 }); }
    pz(F.rect(30, 6, 0), 0xe9c48f, [0, -2.95, -1.7], null, { tinta: false, papel: false });
    const piso = pz(F.rect(30, .06, 0), 0xd4a96e, [0, .03, -1.69], null, { tinta: false, papel: false });
    for (let i = -14; i < 14; i++) { det(F.rect(.18, .03, .01), 0xfff3dc, [i * .4, -.35, -1.68]); det(F.rect(.18, .03, .01), 0xf3dcb4, [i * .4 + .2, -1.3, -1.68]); }                                       // puntadas
  }

  // ================= MASCOTAS en cartulina chibi =================
  // ojo grande de mascota: iris de color, pupila, dos brillos (sx = -1|1 para reflejar el brillo)
  function ojoM(par, pos, rx, ry, iris, pup = .55) { const e = group(pos, par); (par.ojos ??= []).push(e);
    det(F.elipse(rx + .016, ry + .016), INK, [0, 0, 0], e); det(F.elipse(rx, ry), iris, [0, 0, .002], e); det(F.elipse(rx * .62, ry * .62), osc(iris, .7), [0, -ry * .18, .003], e);
    det(F.elipse(rx * pup, ry * pup * 1.05), INK, [0, -ry * .05, .004], e); det(F.elipse(rx * .32, ry * .28), 0xffffff, [rx * .3, ry * .38, .006], e); det(F.circ(rx * .14), 0xffffff, [-rx * .3, -ry * .38, .006], e); return e; }
  const sombraPiso = (g, r = .5) => { const sh = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ color: 0x3a2a18, transparent: true, opacity: .22 })); sh.rotation.x = -Math.PI / 2; sh.scale.y = .32; sh.position.set(0, .002, .05); g.add(sh); };
  const oreja = (par, pos, rot, c, ci, alto = .36) => { const e = group(pos, par); e.rotation.z = rot; e.r0 = rot; (par.orejas ??= []).push(e);
    pz(blob([[-.13, 0], [-.08, alto * .55], [0, alto], [.08, alto * .55], [.13, 0]]), c, [0, 0, 0], e); det(blob([[-.065, .03], [-.04, alto * .5], [0, alto * .8], [.04, alto * .5], [.065, .03]]), ci, [0, 0, .014], e); return e; };
  const pata = (par, pos, L, c, cp, w = .17, sombra) => { const p = group(pos, par); (par.patas ??= []).push(p); pz(capsula(L, w, w * .92), c, [0, 0, 0], p);
    if (sombra) det(capsula(L * .8, w * .3, w * .25), sombra, [w * .22, -.02, .014], p);
    pz(F.elipse(w * .62, w * .42), cp, [.015, -L, .02], p); for (const dx of [-.03, .03]) linea([[dx + .015, -L - .02], [dx + .015, -L - .06]], .01, osc(cp, .75), p, .04); return p; };

  // PERRO LOBO oficial: gris, patas y pecho blancos, ojos ámbar, collar coral con placa. pose 'frente' (sentado) | 'perfil' (de pie, mira a la derecha)
  function perroPM(pos, o = {}) {
    const g = group(pos); const es = o.escala ?? 1; g.scale.set(es, es, es * .2); g.es = es;
    const GR = 0x8a93a3, OS = 0x6a7282, SH = 0x7a8292, BL = 0xfaf6ec, AM = 0xf2b23a, PI = 0xf2b8b8, CL = 0xc9d0dc;
    const collar = (par, pos, w, rot = 0) => { const c = group(pos, par); c.rotation.z = rot; pz(tubo([[-w, .03], [0, -.03], [w, .03]], .085, .085), 0xff6b5b, [0, 0, 0], c, { papel: false });
      for (const x of [-w * .6, 0, w * .6]) det(F.circ(.012), osc(0xff6b5b, .7), [x, x === 0 ? -.03 : 0, .016], c); const pl = pz(F.circ(.065), 0xffc83d, [0, -.1, .02], c, { papel: false }); det(F.estrella(5, .035, .016), osc(0xffc83d, .75), [0, 0, .014], pl); return c; };
    if ((o.pose ?? 'frente') === 'frente') {
      { const c = g.cola = group([.3, .12, 0], g); pz(tubo([[.3, .12], [.58, .2], [.72, .42], [.66, .66], [.56, .74]], .2, .15), GR, [-.3, -.12, -.03], c); det(tubo([[.62, .64], [.56, .74]], .12, .1), BL, [-.3, -.12, -.015], c); }   // cola esponjada
      for (const sx of [-1, 1]) { pz(F.elipse(.2, .17), GR, [sx * .3, .14, -.01], g); pz(F.elipse(.12, .07), BL, [sx * .38, .05, .005], g, { papel: false }); }     // ancas y patitas traseras
      const cu = pz(blob([[-.36, .04], [-.4, .3], [-.3, .6], [0, .7], [.3, .6], [.4, .3], [.36, .04], [0, 0]]), GR, [0, 0, 0], g);
      det(blob([[.18, .08], [.36, .1], [.38, .34], [.28, .58], [.2, .4]]), SH, [0, 0, .014], cu);
      det(blob([[-.17, .14], [-.2, .42], [-.1, .64], [0, .68], [.1, .64], [.2, .42], [.17, .14], [0, .1]]), BL, [0, 0, .016], cu);                                    // pecho blanco
      for (const [x, y] of [[-.08, .5], [.06, .44], [-.04, .32]]) linea([[x - .03, y], [x, y - .04], [x + .03, y]], .01, 0xd9d3c4, cu, .022);                          // pelito del pecho
      for (const sx of [-1, 1]) pata(g, [sx * .13, .48, .03], .42, GR, BL, .16, SH);
      const h = g.head = group([0, 1.05, .06], g); h.rotation.z = h.r0 = o.inclina ?? -.06;
      oreja(h, [-.28, .3, -.02], .28, GR, PI, .4); oreja(h, [.28, .3, -.02], -.28, GR, PI, .4);
      pz(blob([[-.48, .08], [-.44, .3], [-.26, .42], [0, .44], [.26, .42], [.44, .3], [.48, .08], [.58, -.1], [.44, -.12], [.38, -.28], [.2, -.38], [0, -.4], [-.2, -.38], [-.38, -.28], [-.44, -.12], [-.58, -.1]]), GR, [0, 0, 0], h);
      det(blob([[.28, -.3], [.42, -.16], [.5, -.08], [.44, .08], [.36, -.04]]), SH, [0, 0, .014], h);
      det(blob([[-.07, .42], [.07, .42], [.06, .14], [.2, -.04], [.36, -.14], [.3, -.28], [.16, -.37], [0, -.39], [-.16, -.37], [-.3, -.28], [-.36, -.14], [-.2, -.04], [-.06, .14]]), BL, [0, 0, .016], h);   // máscara blanca de lobo
      for (const sx of [-1, 1]) { ojoM(h, [sx * .19, .06, .03], .085, .105, AM, .5); det(F.rect(.11, .03, .015), CL, [sx * .19, .21, .03], h, -sx * .2); det(F.elipse(.07, .04), mez(BL, 0xff6f86, .4), [sx * .3, -.12, .028], h); }
      const hoc = group([0, -.17, .03], h); det(F.elipse(.075, .055), INK, [0, .03, .004], hoc); det(F.elipse(.025, .014), 0x6b6680, [-.02, .05, .008], hoc);
      det(F.arco(.045, .014, Math.PI * 1.1, Math.PI * 1.9), INK, [-.045, -.04, .004], hoc); det(F.arco(.045, .014, Math.PI * 1.1, Math.PI * 1.9), INK, [.045, -.04, .004], hoc);
      det(blob([[-.04, -.06], [.04, -.06], [.04, -.13], [0, -.16], [-.04, -.13]]), 0xff8a9a, [0, 0, .002], hoc); linea([[0, -.07], [0, -.12]], .008, osc(0xff8a9a, .75), hoc, .006);
      collar(g, [0, .7, .07], .25);
    } else {
      { const c = g.cola = group([-.5, .55, 0], g); pz(tubo([[-.5, .55], [-.74, .62], [-.86, .84], [-.8, 1.04]], .22, .16), GR, [.5, -.55, -.03], c); det(tubo([[-.83, .96], [-.8, 1.04]], .14, .12), BL, [.5, -.55, -.015], c); }
      pata(g, [-.34, .42, -.02], .4, OS, mez(BL, OS, .25), .16); pata(g, [.32, .42, -.02], .4, OS, mez(BL, OS, .25), .16);                                          // patas lejanas
      const cu = pz(blob([[-.56, .36], [-.54, .62], [-.25, .72], [.2, .72], [.5, .66], [.58, .44], [.44, .3], [-.42, .3]]), GR, [0, 0, 0], g);
      det(blob([[-.5, .36], [.45, .32], [.52, .44], [-.4, .42]]), SH, [0, 0, .014], cu); det(blob([[.3, .34], [.56, .44], [.5, .64], [.36, .56]]), BL, [0, 0, .016], cu);
      pata(g, [-.24, .42, .03], .42, GR, BL, .17, SH); pata(g, [.42, .42, .03], .42, GR, BL, .17, SH);
      const h = g.head = group([.62, 1.0, .06], g); h.rotation.z = h.r0 = o.inclina ?? .04;
      oreja(h, [-.12, .3, -.02], .35, GR, PI, .38); oreja(h, [.06, .32, -.03], .1, OS, PI, .34);
      pz(blob([[-.38, -.02], [-.34, .26], [-.14, .38], [.1, .36], [.28, .2], [.36, .04], [.6, -.02], [.66, -.12], [.58, -.22], [.3, -.24], [.12, -.34], [-.18, -.34], [-.34, -.22]]), GR, [0, 0, 0], h);
      det(blob([[.06, -.06], [.34, .0], [.6, -.04], [.64, -.12], [.56, -.21], [.3, -.23], [.12, -.33], [-.12, -.32], [-.02, -.18]]), BL, [0, 0, .016], h);
      ojoM(h, [.14, .08, .03], .075, .1, AM, .5); det(F.rect(.11, .03, .015), CL, [.13, .22, .03], h, -.2); det(F.elipse(.07, .04), mez(BL, 0xff6f86, .4), [.08, -.14, .028], h);
      det(F.elipse(.06, .045), INK, [.63, -.06, .03], h); det(F.elipse(.02, .012), 0x6b6680, [.61, -.04, .034], h);
      det(F.arco(.06, .014, Math.PI * 1.15, Math.PI * 1.7), INK, [.5, -.1, .03], h); det(blob([[.42, -.17], [.5, -.17], [.5, -.26], [.46, -.29], [.42, -.26]]), 0xff8a9a, [0, 0, .028], h);
      collar(g, [.4, .735, .075], .17, -.12);
    }
    sombraPiso(g, .62); return g; }

  // GATO TIERNO oficial: negro con patitas, pecho y panza blancos, ojos verde-amarillo. pose 'frente' (sentado) | 'perfil' (caminando, mira a la derecha)
  function gatoPM(pos, o = {}) {
    const g = group(pos); const es = o.escala ?? 1; g.scale.set(es, es, es * .2); g.es = es;
    const NE = 0x2b2833, LU = 0x36323f, BL = 0xfaf6ec, OJ = 0xb9e05a, PI = 0xf4a7b6;
    const bigotes = (par, x, y, sx) => { for (const [dy, a] of [[.02, .12], [-.03, -.04], [-.08, -.2]]) linea([[x, y + dy], [x + sx * .26, y + dy + a * .45]], .009, 0xe9e4da, par, .036); };
    if ((o.pose ?? 'frente') === 'frente') {
      { const c = g.cola = group([.28, .08, 0], g); pz(tubo([[.28, .08], [.5, .1], [.62, .3], [.56, .54], [.46, .6]], .15, .12), NE, [-.28, -.08, -.03], c); det(tubo([[.6, .4], [.56, .54]], .1, .08), LU, [-.28, -.08, -.015], c); }
      for (const sx of [-1, 1]) { pz(F.elipse(.19, .16), NE, [sx * .27, .13, -.01], g); pz(F.elipse(.11, .065), BL, [sx * .35, .05, .005], g, { papel: false }); }
      const cu = pz(blob([[-.32, .04], [-.36, .28], [-.26, .54], [0, .62], [.26, .54], [.36, .28], [.32, .04], [0, 0]]), NE, [0, 0, 0], g);
      det(blob([[-.3, .1], [-.32, .3], [-.24, .5], [-.18, .3]]), LU, [0, 0, .014], cu);
      det(blob([[-.16, .1], [-.18, .36], [-.08, .56], [0, .6], [.08, .56], [.18, .36], [.16, .1], [0, .06]]), BL, [0, 0, .016], cu);
      for (const sx of [-1, 1]) pata(g, [sx * .11, .42, .03], .38, NE, BL, .14);
      const h = g.head = group([0, .94, .06], g); h.rotation.z = h.r0 = o.inclina ?? .08;
      oreja(h, [-.27, .24, -.02], .3, NE, PI, .34); oreja(h, [.27, .24, -.02], -.3, NE, PI, .34);
      pz(blob([[-.46, .02], [-.42, .26], [-.24, .38], [0, .4], [.24, .38], [.42, .26], [.46, .02], [.54, -.12], [.42, -.14], [.32, -.28], [.16, -.34], [0, -.35], [-.16, -.34], [-.32, -.28], [-.42, -.14], [-.54, -.12]]), NE, [0, 0, 0], h);
      det(blob([[-.4, .04], [-.36, .24], [-.2, .34], [-.3, .16]]), LU, [0, 0, .014], h);
      det(blob([[-.2, -.06], [-.06, -.08], [0, -.04], [.06, -.08], [.2, -.06], [.22, -.2], [.12, -.31], [0, -.33], [-.12, -.31], [-.22, -.2]]), BL, [0, 0, .016], h);   // hocico blanco
      for (const sx of [-1, 1]) { ojoM(h, [sx * .19, .08, .03], .1, .12, OJ, .6); det(F.elipse(.07, .04), mez(NE, 0xff6f86, .55), [sx * .32, -.1, .028], h); bigotes(h, sx * .2, -.14, sx); }
      det(blob([[-.04, -.08], [.04, -.08], [0, -.13]]), 0xff8aa0, [0, 0, .03], h);
      det(F.arco(.035, .012, Math.PI * 1.1, Math.PI * 1.9), INK, [-.035, -.16, .03], h); det(F.arco(.035, .012, Math.PI * 1.1, Math.PI * 1.9), INK, [.035, -.16, .03], h);
      if (o.collar !== false) { pz(tubo([[-.2, .62], [0, .58], [.2, .62]], .06, .06), 0x7b5cff, [0, 0, .07], g, { papel: false }); pz(F.circ(.05), 0xffc83d, [0, .52, .09], g, { papel: false }); }
    } else {
      { const c = g.cola = group([-.46, .5, 0], g); pz(tubo([[-.46, .5], [-.62, .7], [-.6, 1.0], [-.48, 1.14], [-.38, 1.1]], .13, .1), NE, [.46, -.5, -.03], c); }                                                     // cola en gancho
      pata(g, [-.3, .38, -.02], .36, 0x23202a, mez(BL, NE, .2), .13); pata(g, [.26, .38, -.02], .36, 0x23202a, mez(BL, NE, .2), .13);
      const cu = pz(blob([[-.5, .34], [-.46, .58], [-.2, .64], [.2, .62], [.44, .56], [.5, .4], [.38, .28], [-.38, .28]]), NE, [0, 0, 0], g);
      det(blob([[-.42, .56], [.0, .62], [.38, .55], [0, .58]]), LU, [0, 0, .014], cu); det(blob([[-.3, .3], [.36, .3], [.48, .42], [.3, .38], [-.2, .36]]), BL, [0, 0, .016], cu);   // panza blanca
      pata(g, [-.2, .38, .03], .38, NE, BL, .14); pata(g, [.36, .38, .03], .38, NE, BL, .14);
      const h = g.head = group([.52, .88, .06], g); h.rotation.z = h.r0 = o.inclina ?? -.05;
      oreja(h, [-.18, .24, -.02], .25, NE, PI, .34); oreja(h, [.12, .26, -.03], -.1, 0x23202a, PI, .3);
      pz(blob([[-.4, .0], [-.36, .24], [-.16, .36], [.12, .36], [.32, .24], [.4, .04], [.44, -.1], [.36, -.2], [.16, -.3], [-.12, -.3], [-.34, -.18]]), NE, [0, 0, 0], h);
      det(blob([[.04, -.08], [.2, -.05], [.4, -.06], [.42, -.12], [.34, -.21], [.16, -.29], [.02, -.24]]), BL, [0, 0, .016], h);
      ojoM(h, [.14, .07, .03], .09, .115, OJ, .6); det(F.elipse(.065, .038), mez(NE, 0xff6f86, .55), [.04, -.12, .028], h);
      det(blob([[.36, -.06], [.43, -.06], [.41, -.11]]), 0xff8aa0, [0, 0, .03], h); det(F.arco(.04, .012, Math.PI * 1.15, Math.PI * 1.8), INK, [.36, -.14, .03], h); bigotes(h, .3, -.12, 1);
    }
    sombraPiso(g, .5); return g; }

  // ================= UTILERÍA (12-nov) =================
  // ondas de sonido que salen de pos hacia dir (1 = derecha, -1 = izquierda): g.update(t, on)
  function ondas(pos, dir = 1, color = 0xffffff, parent = null) { const g = group(pos, parent); g.arcos = [0, 1, 2].map(i => { const a = group([0, 0, .02 * i], g);
      pz(F.arco(.22, .045, -.75, .75), color, [0, 0, 0], a, { tinta: .012, papel: .035 }); a.visible = false; return a; });
    g.scale.x = dir; g.update = (t, on = 1) => g.arcos.forEach((a, i) => { const k = ((t * 1.2 + i / 3) % 1); a.visible = on > 0; a.position.x = k * .7; const s = .5 + k * 1.1; a.scale.set(s, s, 1); }); return g; }
  // pelota de juguete con franja: g.rota(t)
  function pelota(pos, r = .22, color = 0xff6b5b, parent = null) { const g = group(pos, parent); const b = pz(F.circ(r), color, [0, 0, 0], g, { tinta: .014, papel: .05 });
    det(F.rect(r * 2, r * .32, .002), 0xffc83d, [0, 0, .014], b); det(F.elipse(r * .28, r * .2), 0xffffff, [-r * .4, r * .45, .02], b); g.rota = t => b.rotation.z = t * 3; return g; }
  // signo de interrogación de cartulina
  function pregunta(pos, s = 1, color = 0xffc83d, parent = null) { const g = group(pos, parent); g.scale.setScalar(s);
    pz(tubo([[-.12, .2], [-.08, .3], [.04, .33], [.13, .26], [.12, .14], [.02, .07], [0, -.04]], .085, .085), color, [0, 0, 0], g, { tinta: .016, papel: .05 }); pz(F.circ(.055), color, [0, -.15, 0], g, { tinta: .016, papel: .05 }); return g; }

  // ================= ESPACIO DE PAPEL (12-nov 18:00, short de Plutón) =================
  // escenario "maqueta del espacio": fondo azul noche de cartulina, nebulosas, estrellitas que titilan y piso-escenario morado
  // (los personajes se paran en y≈.02 igual que en diorama()). Devuelve { update(t) } para el titileo.
  function espacio(o = {}) {
    const FON = o.fondo ?? 0x232a63;
    pz(F.rect(30, 30, 0), FON, [0, 8, -4], null, { tinta: false, papel: false });
    for (const [x, y, rx, ry, c] of [[-1.6, 3.2, 1.6, .7, 0x3a3f8a], [1.8, 1.6, 1.4, .6, 0x4a3a8a], [0, 4.6, 2.2, .6, 0x2f3a7a]]) det(F.elipse(rx, ry), c, [x, y, -3.95], null, x * .08);
    // planeta lejano con anillo (opcional: o.planeta = [x, y, z]; cuidado con la franja de subtítulos de arriba)
    if (o.planeta) { const s = group(o.planeta); pz(F.circ(.38), 0xff8a5b, [0, 0, 0], s, { tinta: .02, papel: .07 }); det(F.arco(.24, .06, .3, 2.6), osc(0xff8a5b, .85), [.04, -.04, .016], s);
      pz(F.arco(.58, .07, Math.PI * 1.08, Math.PI * 1.92), 0xffc83d, [0, 0, .05], s, { tinta: .014, papel: .04 }); s.rotation.z = .25; }
    let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
    const est = []; for (let i = 0; i < 34; i++) { const x = (rnd() - .5) * 7, y = -.2 + rnd() * 5.2; if (y < .35) continue;
      const s = pz(F.estrella(5, .07 + rnd() * .05, .03), rnd() < .3 ? 0xfff2a8 : 0xffffff, [x, y, -3.7], null, { tinta: false, papel: .025 }); s.f = rnd() * 6; s.k = .7 + rnd() * .5; est.push(s); }
    // piso-escenario de la maqueta
    pz(F.rect(30, 6, 0), 0x4a3c86, [0, -2.95, -1.7], null, { tinta: false, papel: false });
    pz(F.rect(30, .08, 0), 0x6a58b8, [0, .0, -1.69], null, { tinta: false, papel: false });
    for (let i = -14; i < 14; i++) { det(F.rect(.18, .03, .01), 0x8a7ad0, [i * .4, -.35, -1.68]); det(F.rect(.18, .03, .01), 0x7a6ac0, [i * .4 + .2, -1.3, -1.68]); }
    return { estrellas: est, update(t) { est.forEach(s => s.scale.setScalar(s.k * (.75 + .25 * Math.sin(t * 3 + s.f)))); } };
  }
  // ASTRO con carita de cartulina (planeta, luna, sol, roca helada). o: {cara:true, corazon (Plutón), crateres, rayos (sol), hilo (cuelga de la maqueta),
  //   irregular (roca), sombra (color)}. g.cara('feliz'|'abierta'|'triste'|'duda'); g.head = carita (sirve con A.parpadea y A.ladea); g.rayos gira.
  function astro(pos, r = .5, color = 0xe6c9a8, o = {}) {
    const g = group(pos); g.es = 1;
    if (o.hilo) linea([[0, r * .9], [0, r + 6]], .014, 0xf3ead8, g, -.2);
    if (o.rayos) { g.rayos = group([0, 0, -.05], g); pz(F.estrella(12, r * 1.42, r * 1.1), 0xffa53d, [0, 0, 0], g.rayos, { tinta: .018, papel: .06 }); }
    let forma = o.forma ?? F.circ(r);   // o.forma: silueta propia (riñón, vejiga, gota…)
    if (o.irregular) { let s2 = (o.semilla ?? 3) * 977 + 1; const rr = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647; const pts = [];
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, k = r * (.82 + rr() * .3); pts.push([Math.cos(a) * k * 1.12, Math.sin(a) * k * .92]); } forma = blob(pts); }
    const cu = g.cuerpo = pz(forma, color, [0, 0, 0], g, { tinta: .02, papel: o.papel ?? .07 });
    det(blob([[r * .3, -r * .8], [r * .75, -r * .5], [r * .95, 0], [r * .78, r * .5], [r * .55, r * .2], [r * .45, -r * .35]]), o.sombra ?? osc(color, .86), [0, 0, .014], cu);   // sombra suave
    det(F.elipse(r * .22, r * .12), mez(color, 0xffffff, .55), [-r * .45, r * .55, .016], cu, .5);                                                                             // brillo
    if (o.crateres) for (const [x, y, k] of o.crateres) { det(F.circ(r * k), osc(color, .8), [r * x, r * y, .016], cu); det(F.circ(r * k * .6), osc(color, .9), [r * x - r * k * .15, r * y + r * k * .15, .018], cu); }
    if (o.corazon) det(F.corazon(r * 1.5), 0xfff4e4, [r * .32, -r * .42, .018], cu, -.25);
    // carita
    const h = g.head = group([0, o.corazon ? r * .12 : 0, .03], g); h.r0 = 0; const s = r / .5;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .16 * s, .04 * s, .01], h); det(F.elipse(.055 * s, .1 * s), INK, [0, 0, 0], e); det(F.elipse(.021 * s, .034 * s), 0xffffff, [.015 * s, .04 * s, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .16 * s, .2 * s, .012], h); det(F.rect(.1 * s, .028 * s, .012 * s), osc(color, .45), [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.07 * s, .038 * s), mez(color, 0xff6f86, .5), [sx * .29 * s, -.1 * s, .008], h);
    const bocas = {};
    bocas.feliz = det(F.arco(.08 * s, .024 * s, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.06 * s, .01], h);
    { const b = bocas.abierta = group([0, -.15 * s, .01], h); det(blob([[-.09 * s, .03 * s], [.09 * s, .03 * s], [.065 * s, -.05 * s], [0, -.075 * s], [-.065 * s, -.05 * s]]), 0x7a1f30, [0, 0, 0], b); det(F.elipse(.04 * s, .02 * s), 0xff8a9a, [0, -.045 * s, .002], b); }
    bocas.triste = det(F.arco(.07 * s, .024 * s, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -.22 * s, .01], h);
    bocas.duda = det(F.rect(.11 * s, .024 * s, .012 * s), 0x7a1f30, [0, -.15 * s, .01], h, .12);
    const gota = det(F.gota(.16 * s), 0x8fd3ff, [.36 * s, .2 * s, .02], h);
    g.cara = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e; gota.visible = e === 'triste' || e === 'duda';
      const ang = e === 'triste' || e === 'duda' ? .35 : e === 'abierta' ? -.1 : 0; const dy = e === 'abierta' ? .03 * s : 0;
      h.cejas.forEach(c => { c.rotation.z = c.sx * ang; c.position.y = .2 * s + dy; }); };
    g.cara(o.expr ?? 'feliz');
    if (o.cara === false) h.visible = false;
    return g; }
  // marca de cartulina: palomita verde (ok=true) o tache rojo (ok=false)
  function marca(pos, ok = true, s = 1, parent = null) { const g = group(pos, parent); g.scale.setScalar(s);
    pz(F.circ(.24), ok ? 0x2ec4a6 : 0xff5b5b, [0, 0, 0], g, { tinta: .016, papel: .05 });
    if (ok) det(tubo([[-.11, .0], [-.03, -.08], [.12, .1]], .055, .055), 0xffffff, [0, 0, .016], g);
    else { det(tubo([[-.1, -.1], [.1, .1]], .055, .055), 0xffffff, [0, 0, .016], g); det(tubo([[-.1, .1], [.1, -.1]], .055, .055), 0xffffff, [0, 0, .02], g); }
    return g; }
  // letrero de cartulina con texto impreso (canvas), colgado de dos hilos. o: {w, h, color, borde, tinta, hilos}
  function letrero(pos, texto, o = {}, parent = null) {
    const g = group(pos, parent), w = o.w ?? 1.5, hh = o.h ?? .42;
    if (o.hilos !== false) for (const sx of [-1, 1]) linea([[sx * w * .38, hh * .4], [0, hh * .4 + .55]], .014, 0xf3ead8, g, -.2);
    pz(F.rect(w, hh, .06), o.borde ?? 0xff6b5b, [0, 0, 0], g, { tinta: .016, papel: .06 });
    pz(F.rect(w - .09, hh - .09, .04), o.color ?? 0xfff6e0, [0, 0, .016], g, { tinta: false, papel: false });
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * (hh - .09) / (w - .09)); const x = cv.getContext('2d');
    x.fillStyle = '#' + (o.color ?? 0xfff6e0).toString(16).padStart(6, '0'); x.fillRect(0, 0, cv.width, cv.height);
    const lin = String(texto).split('\n'), nl = lin.length, anc = () => Math.max(...lin.map(l => x.measureText(l).width));   // '\n' = dos renglones (18-dic)
    let fs = cv.height * (nl > 1 ? .8 / nl : .62); x.font = `900 ${fs}px Poppins, "Arial Black", sans-serif`; while (anc() > cv.width * .9 && fs > 10) { fs -= 4; x.font = `900 ${fs}px Poppins, "Arial Black", sans-serif`; }
    x.fillStyle = o.tinta ?? '#1f1b2e'; x.textAlign = 'center'; x.textBaseline = 'middle'; lin.forEach((l, i) => x.fillText(l, cv.width / 2, cv.height * .54 + (i - (nl - 1) / 2) * fs * 1.05));
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w - .09, hh - .09), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0 })); m.position.z = .036; m.receiveShadow = true; g.add(m);
    g.columpia = (t, amp = .05) => g.rotation.z = Math.sin(t * 2.6) * amp; return g; }
  // tarjeta de comentario (pregunta de un seguidor): avatar, texto y corazoncito
  function comentario(pos, texto, o = {}) { const g = group(pos), w = o.w ?? 1.9, hh = o.h ?? .56;
    pz(F.rect(w, hh, .12), 0xffffff, [0, 0, 0], g, { tinta: .016, papel: .06 });
    pz(F.circ(.15), 0xffc83d, [-w / 2 + .22, 0, .02], g, { tinta: .012, papel: false }); det(F.circ(.06), 0x7a5a3a, [-w / 2 + .22, .03, .036], g); det(F.elipse(.09, .045), 0x7a5a3a, [-w / 2 + .22, -.08, .036], g);
    pz(F.corazon(.22), 0xff5d8f, [w / 2 - .14, -hh / 2 + .12, .02], g, { tinta: .01, papel: false });
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * hh / (w - .55)); const x = cv.getContext('2d');
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, cv.width, cv.height); x.fillStyle = '#1f1b2e'; x.textAlign = 'left'; x.textBaseline = 'middle';
    const lineas = texto.split('\n'); let fs = cv.height / (lineas.length + .6); x.font = `800 ${fs}px Poppins, "Arial Black", sans-serif`;
    while (Math.max(...lineas.map(l => x.measureText(l).width)) > cv.width * .96 && fs > 10) { fs -= 3; x.font = `800 ${fs}px Poppins, "Arial Black", sans-serif`; }
    lineas.forEach((l, i) => x.fillText(l, 10, cv.height / 2 + (i - (lineas.length - 1) / 2) * fs * 1.12));
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w - .55, hh), new THREE.MeshStandardMaterial({ map: tx, roughness: 1 })); m.position.set(.07, 0, .025); g.add(m); return g; }

  // ================= ANIMACIÓN (usar con t ya "a saltitos": P.tw(lt)) =================
  // ================= FRÍO Y CUERPO (13-nov, short de la pipí con frío) =================
  // bufanda de cartulina para un chibi (rayitas; la punta cuelga y se mece con b.mece(t))
  function bufanda(p, color = 0xff6b5b, color2 = 0xffffff) { const b = group([0, 1.13, .045], p);
    pz(blob([[-.3, .02], [-.2, .1], [0, .12], [.2, .1], [.3, .02], [.22, -.07], [0, -.08], [-.22, -.07]]), color, [0, 0, 0], b, { tinta: .014, papel: .04 });
    for (const x of [-.16, .0, .16]) det(F.rect(.05, .14, .01), color2, [x, .02, .016], b);
    const pu = group([.15, -.04, .02], b); pz(F.rect(.15, .42, .04), color, [0, -.2, 0], pu, { tinta: .014, papel: .04 });
    for (const y of [-.12, -.26]) det(F.rect(.15, .045, .005), color2, [0, y, .016], pu); for (const x of [-.05, 0, .05]) det(F.rect(.018, .06, .004), color, [x, -.43, -.004], pu);
    b.mece = t => pu.rotation.z = .12 + Math.sin(t * 3) * .1; return b; }
  // copos / aire frío que cae: devuelve { update(t, on) }. o: {n, x0, x1, y0, y1, z}
  function copos(o = {}) { const n = o.n ?? 14, x0 = o.x0 ?? -1.8, x1 = o.x1 ?? 1.8, y0 = o.y0 ?? -.1, y1 = o.y1 ?? 3.0; let sm = 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const cs = []; for (let i = 0; i < n; i++) { const c = pz(F.estrella(6, .07, .035), 0xffffff, [0, 0, o.z ?? .2], null, { tinta: .01, papel: false }); c.f = rnd(); c.x = x0 + rnd() * (x1 - x0); c.v = .25 + rnd() * .2; cs.push(c); }
    return { cs, update(t, on = 1) { cs.forEach(c => { const k = (t * c.v + c.f) % 1; c.visible = on > 0; c.position.x = c.x + Math.sin(t * 1.5 + c.f * 9) * .12; c.position.y = y1 - k * (y1 - y0); c.rotation.z = t + c.f * 6; }); } }; }
  // lupa de cartulina: aro + mango; mete cosas en g.dentro (se recortan visualmente por el fondo del círculo)
  function lupa(pos, r = .8, o = {}) { const g = group(pos);
    const m = group([r * .72, -r * .72, -.02], g); m.rotation.z = Math.PI / 4; pz(F.rect(.16, r * .9, .06), o.mango ?? 0x7b5cff, [0, -r * .45, 0], m, { tinta: .016, papel: .05 });
    pz(F.circ(r), o.fondo ?? 0xf4c4a8, [0, 0, 0], g, { tinta: .02, papel: .07 }); g.dentro = group([0, 0, .03], g);
    pz(F.arco(r, .1, 0, Math.PI * 2), o.aro ?? 0x3d3a5a, [0, 0, .09], g, { tinta: false, papel: false }); det(F.arco(r * .8, .04, 2.0, 2.7), 0xffffff, [0, 0, .1], g); return g; }
  // formas de órganos para PM.astro({forma}): riñón y vejiga
  // ---- tienda / Buen Fin (13-nov-2026) ----
  // textura de texto impreso (canvas) para precios y letreros chicos
  const textoTx = (texto, w, hh, fondo, tinta = '#1f1b2e', peso = 900) => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.max(64, Math.round(1024 * hh / w)); const x = cv.getContext('2d');
    x.fillStyle = '#' + fondo.toString(16).padStart(6, '0'); x.fillRect(0, 0, cv.width, cv.height);
    let fs = cv.height * .7; const fnt = () => x.font = `${peso} ${fs}px Poppins, "Arial Black", sans-serif`; fnt(); while (x.measureText(texto).width > cv.width * .88 && fs > 10) { fs -= 4; fnt(); }
    x.fillStyle = tinta; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(texto, cv.width / 2, cv.height * .55);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return tx; };
  // etiqueta de precio de cartulina (forma de etiqueta con ojillo e hilo). o: {w, h, color, borde, tinta, hilo, ojillo:'izq'|'arriba'}
  // g.texto(nuevo) cambia el precio impreso (para "voltear" la etiqueta a mitad de A.voltea); g.columpia(t, amp)
  function precio(pos, texto, o = {}, parent = null) {
    const g = group(pos, parent), w = o.w ?? 1.2, hh = o.h ?? .5, c = o.color ?? 0xffe27a, b = o.borde ?? 0xff6b5b;
    const forma = (ww, h2) => F.poly([[-ww / 2 + h2 * .32, h2 / 2], [ww / 2, h2 / 2], [ww / 2, -h2 / 2], [-ww / 2 + h2 * .32, -h2 / 2], [-ww / 2, 0]]);
    pz(forma(w, hh), b, [0, 0, 0], g, { tinta: .016, papel: .06 });
    pz(forma(w - .08, hh - .08), c, [.0, 0, .016], g, { tinta: false, papel: false });
    det(F.circ(.045), 0xfff8ec, [-w / 2 + .11, 0, .03], g); det(F.circ(.025), INK, [-w / 2 + .11, 0, .034], g);
    if (o.hilo !== false) linea([[-w / 2 + .11, 0], [-w / 2 - .12, .22], [-w / 2 - .2, .42]], .014, 0xf3ead8, g, -.05);
    const tw = w - .32, th = hh - .14;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(tw, th), new THREE.MeshStandardMaterial({ map: textoTx(texto, tw, th, c, o.tinta ?? '#1f1b2e'), roughness: 1, metalness: 0 }));
    m.position.set(.1, 0, .036); m.receiveShadow = true; g.add(m);
    g.texto = (tx2) => { m.material.map.dispose(); m.material.map = textoTx(tx2, tw, th, c, o.tinta ?? '#1f1b2e'); m.material.needsUpdate = true; };
    g.columpia = (t, amp = .05) => g.rotation.z = Math.sin(t * 2.6) * amp; return g; }
  // carrito de súper de perfil (asa a la izquierda; para el otro lado g.scale.x = -1). g.carga = grupo para poner cosas encima; g.rueda(t, vel)
  function carrito(pos, o = {}) {
    const g = group(pos), es = o.escala ?? 1; g.scale.set(es, es, es); const met = o.color ?? 0xd8dde6, plas = o.plastico ?? 0xff6b5b;
    pz(F.poly([[-.55, .95], [.6, .95], [.45, .35], [-.42, .35]]), met, [0, 0, 0], g, { tinta: .016, papel: .06 });
    for (let i = 1; i < 6; i++) { const x = -.55 + i * .19; linea([[x, .93], [x - (x + .5) * .1 + .03, .38]], .012, 0x9aa3b2, g, .02); }
    for (const y of [.55, .75]) linea([[-.5 + (.95 - y) * .1, y], [.55 - (.95 - y) * .25, y]], .012, 0x9aa3b2, g, .02);
    pz(F.rect(1.14, .07, .03), plas, [.02, .95, .03], g, { tinta: .012, papel: false });
    linea([[-.5, .95], [-.72, 1.18]], .035, met, g, .0); pz(F.rect(.1, .2, .04), plas, [-.76, 1.22, .02], g, { tinta: .012, papel: false, rot: -.6 });
    linea([[-.38, .35], [-.42, .12], [.42, .12], [.45, .35]], .03, met, g, .0);
    g.ruedas = [-.35, .36].map(x => { const r = group([x, .08, .04], g); pz(F.circ(.08), 0x3a3550, [0, 0, 0], r, { tinta: .01, papel: .03 }); det(F.rect(.1, .025, .01), 0x8a86a0, [0, 0, .014], r); return r; });
    sombraPiso(g, .6); g.carga = group([0, .92, -.04], g);
    g.rueda = (t, vel = 1) => g.ruedas.forEach(r => r.rotation.z = -t * vel * 6); return g; }
  // caja/regalo de cartulina para llenar carritos: o: {moño, color2}
  function caja(pos, w, h, color, parent, o = {}) { const g = pz(F.rect(w, h, .03), color, pos, parent, { tinta: .014, papel: .04 });
    if (o.mono !== false) { det(F.rect(.06, h, .01), o.color2 ?? 0xffffff, [0, 0, .016], g); det(F.rect(w, .06, .01), o.color2 ?? 0xffffff, [0, 0, .017], g); } return g; }
  // vestido de cartulina colgado de un gancho (g.mece(t))
  function vestido(pos, color, parent = null, o = {}) { const g = group(pos, parent);
    linea([[-.24, -.02], [0, .12], [.24, -.02]], .02, 0x8a6a4a, g, -.02); linea([[0, .12], [0, .2], [.05, .25], [.08, .2]], .02, 0x8a6a4a, g, -.02);
    pz(F.poly([[-.17, 0], [-.07, 0], [0, -.06], [.07, 0], [.17, 0], [.15, -.3], [.1, -.38], [.36, -1.0], [-.36, -1.0], [-.1, -.38], [-.15, -.3]]), color, [0, 0, 0], g, { tinta: .016, papel: .05 });
    det(F.rect(.26, .06, .01), osc(color, .78), [0, -.4, .016], g);
    for (const [x, y] of [[-.15, -.6], [.1, -.55], [-.02, -.75], [.2, -.85], [-.22, -.88], [0, -.25]]) det(F.circ(.03), 0xfff8ec, [x, y, .017], g);
    g.mece = (t, f = 0) => g.rotation.z = Math.sin(t * 2 + f) * .04; return g; }
  const formaRinon = (r = .4) => blob([[-r * .55, r * .95], [r * .25, r * 1.0], [r * .8, r * .55], [r * .9, -r * .2], [r * .55, -r * .9], [-r * .2, -r * 1.0], [-r * .62, -r * .6], [-r * .35, -r * .15], [-r * .35, r * .25], [-r * .75, r * .5]]);
  const formaVejiga = (r = .5) => blob([[-r * .25, r * .95], [r * .25, r * .95], [r * .8, r * .6], [r * .95, 0], [r * .7, -r * .6], [r * .15, -r * .95], [-r * .15, -r * .95], [-r * .7, -r * .6], [-r * .95, 0], [-r * .8, r * .6]]);

  const A = {
    // cejas preocupadas (k 0→1) y gota de sudor opcional en chibis: nervioso, aguantando, frío
    preocupa(g, k) { (g.head?.cejas ?? []).forEach(c => { c.rotation.z = -c.sx * (.12 + .38 * k); c.position.y = .16 + .03 * k; }); },
    // temblar de frío
    tiembla(g, t, k = 1, x0 = g.position.x) { g.position.x = x0 + Math.sin(t * 60) * .025 * k; },
    // camina (mascota de perfil o chibi): patas/piernas alternadas + rebote + brazos
    anda(g, t, on = 1, y0 = .02) { const s = Math.sin(t * 11) * on;
      if (g.patas && g.patas.length >= 4) [0, Math.PI, Math.PI, 0].forEach((f, i) => g.patas[i].rotation.z = Math.sin(t * 11 + f) * .38 * on);
      if (g.piernas) { g.piernas[0].rotation.z = g.piernas[0].r0 + s * .32; g.piernas[1].rotation.z = g.piernas[1].r0 - s * .32; }
      if (g.brazos) { g.brazos[0].rotation.z = g.brazos[0].r0 - s * .35; g.brazos[1].rotation.z = g.brazos[1].r0 - s * .35; }
      g.position.y = y0 + Math.abs(Math.sin(t * 11)) * .06 * on; if (g.head) g.head.rotation.z = g.head.r0 + Math.sin(t * 11) * .04 * on; },
    // cola: vel (rad/s), amp, sesgo (hacia dónde se carga)
    cola(g, t, vel = 14, amp = .35, sesgo = 0) { if (g.cola) g.cola.rotation.z = sesgo + Math.sin(t * vel) * amp; },
    // parpadeo cada ~3.2 s (fase distinta por personaje)
    parpadea(g, t, fase = 0) { const k = ((t + fase) % 3.2) < .1 ? .12 : 1; (g.head?.ojos ?? []).forEach(e => e.scale.y = k); },
    // orejas: 0 = normales, 1 = hacia atrás (nervioso)
    orejas(g, k) { (g.head?.orejas ?? []).forEach(e => { const sx = Math.sign(e.position.x) || 1; e.rotation.z = e.r0 + sx * .55 * k; e.scale.y = 1 - .25 * k; }); },
    // vuelta de cartulina: k 0→1 (a la mitad queda de canto); dir0 = orientación inicial (1 | -1)
    voltea(g, k, dir0 = 1) { const c = Math.cos(Math.min(1, Math.max(0, k)) * Math.PI); g.scale.x = (g.es ?? 1) * dir0 * (Math.abs(c) < .04 ? .04 * (Math.sign(c) || 1) : c); },
    // saludo con el brazo derecho de un chibi
    saluda(p, t) { p.brazos[1].rotation.z = 2.5 + Math.sin(t * 12) * .3; },
    // ladear la cabeza (k 0→1, lado 1 = hacia la derecha de la pantalla): el gesto de "¿qué dijiste?"
    ladea(g, k, lado = 1) { if (g.head) g.head.rotation.z = g.head.r0 - lado * .42 * k; if (g.head) g.head.position.x = (g.head.x0 ??= g.head.position.x) + lado * .06 * k; },
  };
  // ---- labios y bálsamo (13-nov-2026 18:00, short de los labios partidos) ----
  // PM.labios(pos, s, padre): labios grandes de cartulina para lupas/acercamientos. g.seca(k 0..1) los pone pálidos y abre grietas;
  // g.brillo.visible = true muestra el brillo del bálsamo.
  function labios(pos, s = 1, padre = null, o = {}) { const g = group(pos, padre); g.scale.setScalar(s); const col = o.color ?? 0xe8707e;
    const sup = pz(blob([[-.55, -.02], [-.35, .12], [-.12, .2], [0, .14], [.12, .2], [.35, .12], [.55, -.02], [.2, -.04], [0, -.02], [-.2, -.04]]), col, [0, .02, 0], g, { tinta: .014, papel: false });
    const inf = pz(blob([[-.55, -.02], [-.2, -.06], [0, -.05], [.2, -.06], [.55, -.02], [.36, -.18], [0, -.27], [-.36, -.18]]), col, [0, -.02, 0], g, { tinta: .014, papel: false });
    const lin = det(tubo([[-.52, 0], [-.2, -.035], [0, -.025], [.2, -.035], [.52, 0]], .018, .018), 0x8a2a3a, [0, 0, .02], g);
    const own = (grp, op) => { const m = grp.children[0]; m.material = m.material.clone(); if (op !== undefined) { m.material.transparent = true; m.material.opacity = op; } return m; };   // material propio (M() se comparte)
    own(det(F.elipse(.14, .035), 0xffffff, [-.12, -.15, .02], g), .45);
    g.grietas = group([0, 0, .025], g); for (const [x, y, a, l] of [[-.32, .08, .2, .1], [-.1, .12, -.15, .08], [.22, .1, .1, .1], [-.25, -.14, -.1, .11], [.05, -.18, .15, .1], [.3, -.12, -.2, .09]])
      det(tubo([[0, l / 2], [.015, 0], [-.01, -l / 2]], .012, .006), 0x6a1f2a, [x, y, 0], g.grietas, a);
    g.escamas = group([0, 0, .028], g); for (const [x, y] of [[-.4, .03], [.12, .15], [.38, -.06], [-.15, -.2]]) det(F.poly([[0, .03], [.04, 0], [0, -.02], [-.03, 0]]), 0xf6d5d0, [x, y, 0], g.escamas);
    g.brillo = group([0, 0, .03], g); for (const [x, y, rx] of [[-.2, .12, .1], [.22, .12, .08], [.05, -.17, .16]]) own(det(F.elipse(rx, .03), 0xffffff, [x, y, 0], g.brillo), .8); g.brillo.visible = false;
    const ms = [own(sup), own(inf)], c0 = new THREE.Color(col), cs = new THREE.Color(o.colorSeco ?? 0xd9a3a3);
    g.seca = (k) => { ms.forEach(m => m.material.color.copy(c0).lerp(cs, k)); g.grietas.visible = k > .25; g.grietas.scale.setScalar(.4 + .6 * cl01((k - .25) / .6)); g.escamas.visible = k > .5; };
    g.seca(o.seca ?? 0); return g; }
  const cl01 = v => Math.max(0, Math.min(1, v));
  // PM.balsamo(pos, padre): barrita de bálsamo de cartulina (tapa aparte en g.tapa)
  function balsamo(pos, padre = null, o = {}) { const g = group(pos, padre); const c = o.color ?? 0x2ec4a6;
    pz(F.rect(.16, .34, .05), c, [0, 0, 0], g, { tinta: .014, papel: .04 }); det(F.rect(.16, .07, .02), 0xffffff, [0, .02, .03], g);
    pz(F.rect(.12, .12, .04), 0xff8fa6, [0, .23, -.01], g, { tinta: .012, papel: .03 }); det(F.rect(.025, .1, .01), 0xffffff, [-.03, .23, .02], g);
    g.tapa = pz(F.rect(.17, .16, .05), osc(c, .85), [0, .25, .04], g, { tinta: .014, papel: .04 }); return g; }
  // ---- calendario de pared (13-nov-2026 21:30, short del viernes 13) ----
  // hoja de calendario de cartulina con espiral arriba, encabezado de color con el día y número grande.
  // o: {w, h, color (encabezado), fondo, tinta, numColor}. g.texto(dia, num) cambia lo impreso (úsalo a la mitad de una vuelta con scale.x = |cos|); g.columpia(t, amp)
  function calendario(pos, dia, num, o = {}, parent = null) {
    const g = group(pos, parent), w = o.w ?? 1.1, hh = o.h ?? 1.25, cab = hh * .27, col = o.color ?? 0xff6b5b, fon = o.fondo ?? 0xfff8ec;
    pz(F.rect(w, hh, .06), fon, [0, 0, 0], g, { tinta: .016, papel: .06 });
    pz(F.rect(w - .06, cab, .03), col, [0, hh / 2 - cab / 2 - .03, .016], g, { tinta: false, papel: false });
    for (let i = 0; i < 5; i++) { const x = -w * .36 + i * w * .18; det(F.circ(.035), INK, [x, hh / 2 - .07, .03], g); pz(F.rect(.035, .16, .017), 0xb9bfcc, [x, hh / 2 + .01, .045], g, { tinta: .008, papel: false }); }
    const mk = (txt, ww, h2, f, ti, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(ww, h2), new THREE.MeshStandardMaterial({ map: textoTx(txt, ww, h2, f, ti), roughness: 1, metalness: 0 })); m.position.set(0, y, .04); m.receiveShadow = true; g.add(m); return m; };
    const md = mk(dia, w - .2, cab * .62, col, o.tintaCab ?? '#ffffff', hh / 2 - cab / 2 - .05);
    const mn = mk(String(num), w - .2, hh - cab - .2, fon, o.numColor ?? '#1f1b2e', -cab / 2 - .02);
    const cambia = (m, txt, ww, h2, f, ti) => { m.material.map.dispose(); m.material.map = textoTx(txt, ww, h2, f, ti); m.material.needsUpdate = true; };
    g.texto = (d2, n2) => { cambia(md, d2, w - .2, cab * .62, col, o.tintaCab ?? '#ffffff'); if (n2 !== undefined) cambia(mn, String(n2), w - .2, hh - cab - .2, fon, o.numColor ?? '#1f1b2e'); };
    g.columpia = (t, amp = .04) => g.rotation.z = Math.sin(t * 2.4) * amp; return g; }

  // ---- arenero, tierrita y olor (14-nov-2026 13:30, short del arenero) ----
  // PM.arenero(pos, o): arenero de cartulina visto de frente (charola con arena en montoncito y huellita). o: {w, color, arena}
  // g.topY = altura de la arena (para parar al gato encima: y = pos.y + g.topY - .05); g.frente se puede ocultar.
  function arenero(pos, o = {}) { const g = group(pos), w = o.w ?? 1.7, col = o.color ?? 0x2ec4a6, ar = o.arena ?? 0xf1d59a;
    pz(F.rect(w * .96, .14, .05), osc(col, .78), [0, .36, -.16], g, { tinta: .016, papel: .06 });                                             // borde de atrás
    pz(blob([[-w * .46, .26], [-w * .3, .42], [-w * .1, .47], [w * .12, .46], [w * .32, .41], [w * .46, .26]]), ar, [0, 0, -.08], g, { tinta: .014, papel: false });   // arena
    for (const [x, y] of [[-.42, .36], [-.12, .41], [.18, .4], [.44, .34], [-.28, .3], [.3, .3]]) det(F.circ(.022), osc(ar, .8), [x * w / 1.7, y, -.06], g);
    g.frente = pz(F.poly([[-w / 2, .4], [w / 2, .4], [w / 2 - .08, 0], [-w / 2 + .08, 0]]), col, [0, 0, .06], g, { tinta: .018, papel: .07 });
    det(F.rect(w * .82, .035, .015), osc(col, 1.18), [0, .33, .016], g.frente);
    const hu = group([w * .28, .17, .018], g.frente); det(F.elipse(.07, .055), 0xffffff, [0, -.03, 0], hu); for (const [x, y] of [[-.07, .05], [-.025, .08], [.025, .08], [.07, .05]]) det(F.circ(.025), 0xffffff, [x, y, 0], hu);
    g.topY = .45; sombraPiso(g, w * .45); return g; }
  // PM.tierrita(pos, color, n, padre): granitos (arena, tierra, pasto) que salen disparados en arco. g.update(t, on, dir = 1, alto = .55, largo = .8)
  function tierrita(pos, color = 0xf1d59a, n = 9, parent = null) { const g = group(pos, parent);
    g.gr = Array.from({ length: n }, (_, i) => { const c = pz(i % 3 === 2 ? F.rect(.05, .1, .02) : F.circ(.035 + (i % 3) * .012), i % 4 === 3 ? osc(color, .8) : color, [0, 0, .1], g, { tinta: .01, papel: .025 }); c.visible = false; return c; });
    g.update = (t, on = 1, dir = 1, alto = .55, largo = .8) => g.gr.forEach((c, i) => { const k = (t * 1.7 + i / n) % 1; c.visible = on > 0 && k < .92;
      c.position.set(dir * k * largo * (.55 + (i % 4) * .15), Math.sin(k * Math.PI) * alto * (.6 + (i % 3) * .2) - k * .12, .1); c.rotation.z = k * 6 + i; c.scale.setScalar(on * (1 - k * .5)); });
    return g; }
  // PM.olor(pos, color, padre): nubecitas de olor de cartulina que suben ondulando y se desvanecen. g.update(t, on, deriva)
  function olor(pos, color = 0xc7e88a, parent = null) { const g = group(pos, parent);
    g.nb = [0, 1, 2].map(i => { const c = pz(F.nube(.3), color, [0, 0, .1], g, { tinta: .012, papel: .04 }); for (const dx of [-.08, .08]) linea([[dx, .02], [dx + .03, .07]], .012, osc(color, .7), c, .016); c.visible = false; return c; });
    g.update = (t, on = 1, deriva = 0) => g.nb.forEach((c, i) => { const k = (t * .55 + i / 3) % 1; c.visible = on > 0;
      c.position.set(Math.sin(k * 7 + i * 2) * .12 + deriva * k + (i - 1) * .18, k * .9, .1); c.scale.setScalar(on * Math.sin(Math.min(1, k * 1.15) * Math.PI) * .95 + .02); });
    return g; }
  // PM.tapete(pos, o): tapete entrenador para perro (cuadro acolchado con puntadas y huellita). o: {w, color}
  function tapete(pos, o = {}) { const g = group(pos), w = o.w ?? 1.5, col = o.color ?? 0x8fd3ff;
    pz(F.poly([[-w / 2 + .12, .14], [w / 2 - .12, .14], [w / 2, 0], [-w / 2, 0]]), col, [0, 0, 0], g, { tinta: .016, papel: .06 });
    for (let i = 1; i < 4; i++) det(F.rect(.02, .1, .01), 0xffffff, [-w / 2 + i * w / 4, .07, .016], g);
    det(F.rect(w * .9, .02, .01), 0xffffff, [0, .07, .016], g); return g; }
  // escarbar con la patita delantera (gato de perfil): k 0→1
  A.escarba = (g, t, k = 1) => { if (g.patas && g.patas[3]) g.patas[3].rotation.z = k * (.35 + Math.sin(t * 15) * .55); if (g.patas && g.patas[1]) g.patas[1].rotation.z = k * (.2 + Math.sin(t * 15 + Math.PI) * .35);
    if (g.head) g.head.rotation.z = g.head.r0 - .22 * k; };
  // rascar el piso con las patas de ATRÁS (perro de perfil, después de ir al baño): k 0→1
  A.rasca = (g, t, k = 1) => { if (g.patas && g.patas[2]) g.patas[2].rotation.z = -k * (.35 + (.5 + .5 * Math.sin(t * 17)) * .6); if (g.patas && g.patas[0]) g.patas[0].rotation.z = -k * (.3 + (.5 + .5 * Math.sin(t * 17 + Math.PI)) * .5);
    g.rotation.z = -.07 * k; };
  // PM.meteoro(pos, r, o): piedrita espacial (estrella fugaz) de cartulina con carita, fuego y estela. Viaja hacia +x local (rota el grupo).
  //   g.arde(k 0→1): fuego y estela crecen; g.roca = astro con carita (cara/parpadea); g.titila(t) hace temblar el fuego. o: {L (largo de estela), cara, color}
  function meteoro(pos, r = .25, o = {}) { const g = group(pos); const L = o.L ?? 1.6;
    g.estela = group([0, 0, -.12], g);
    pz(F.poly([[0, r * .95], [-L * .35, r * .55], [-L, 0], [-L * .35, -r * .55], [0, -r * .95]]), 0xffc83d, [0, 0, 0], g.estela, { tinta: .014, papel: .05 });
    det(F.poly([[0, r * .55], [-L * .5, r * .2], [-L * .8, 0], [-L * .5, -r * .2], [0, -r * .55]]), 0xfff6c0, [0, 0, .016], g.estela);
    g.fuego = group([0, 0, -.06], g); pz(F.estrella(11, r * 1.45, r * 1.12), 0xff8a3d, [0, 0, 0], g.fuego, { tinta: .014, papel: .05 }); det(F.estrella(11, r * 1.2, r * .98), 0xffc83d, [0, 0, .016], g.fuego);
    g.roca = astro([0, 0, 0], r, o.color ?? 0x9a8f86, { irregular: true, semilla: o.semilla ?? 5, sombra: 0x7a7068, cara: o.cara ?? true, papel: .05 }); g.add(g.roca); g.roca.position.set(0, 0, .02);
    g.arde = (k = 1) => { const a = Math.max(.001, k); g.fuego.scale.setScalar(a); g.estela.scale.set(a, Math.max(.001, .4 + .6 * k), 1); g.fuego.visible = g.estela.visible = k > .01; };
    g.titila = t => { g.fuego.rotation.z = t * 4; g.fuego.children.forEach((c, i) => c.scale.setScalar(1 + Math.sin(t * 20 + i) * .05)); };
    g.arde(o.arde ?? 1); return g; }

  // ================= PIEL CHINITA (14-nov-2026 21:30) =================
  const lerp = (a, b, k) => a + (b - a) * k;
  // corte de piel de cartulina para meter en una lupa: capa de piel, pelito y su musculito (erector).
  // g.eriza(k) 0→1: el músculo se encoge (más gordo y corto), el pelito se para y sale el bultito. g.musculo / g.pelo / g.bulto para etiquetar.
  function pielChinita(pos, s = 1, padre = null, o = {}) { const g = group(pos, padre); g.scale.setScalar(s); const piel = o.piel ?? 0xe8b48c;
    pz(F.rect(.92, .42, .1), o.dermis ?? 0xf3c9b4, [0, -.3, 0], g, { tinta: .012, papel: false });                       // capa de adentro
    for (const [x, y] of [[-.3, -.42], [.28, -.38], [.36, -.2], [-.36, -.2]]) det(F.circ(.025), 0xe39a8a, [x, y, .015], g);
    g.bulto = group([0, .1, -.004], g); pz(F.elipse(.24, .17), piel, [0, 0, 0], g.bulto, { tinta: .012, papel: false });
    pz(F.rect(1.12, .2, .05), piel, [0, .02, .002], g, { tinta: .012, papel: false });                                   // capa de arriba
    det(F.rect(1.0, .025, .01), osc(piel, .88), [0, -.05, .016], g);
    g.pelo = group([0, -.22, .03], g); pz(tubo([[0, 0], [.01, .25], [-.02, .5], [.02, .62]], .045, .03), o.colPelo ?? 0x3a2416, [0, 0, 0], g.pelo, { tinta: .01, papel: false });
    det(F.elipse(.07, .09), 0xd98f7a, [0, -.23, .02], g);                                                                    // raíz
    g.musculo = group([-.17, -.24, .035], g); pz(F.elipse(.2, .055), o.colMusculo ?? 0xff6b5b, [0, 0, 0], g.musculo, { tinta: .012, papel: false });
    for (const x of [-.1, 0, .1]) det(F.rect(.012, .07, .005), osc(o.colMusculo ?? 0xff6b5b, .7), [x, 0, .014], g.musculo);
    g.musculo.rotation.z = -.35;
    g.eriza = (k) => { const e = cl01(k); g.pelo.rotation.z = lerp(-1.05, 0, e); g.bulto.scale.set(1, Math.max(.001, e), 1); g.bulto.position.y = .02 + .13 * e;
      g.musculo.scale.set(lerp(1, .72, e), lerp(1, 1.55, e), 1); g.musculo.position.x = lerp(-.17, -.12, e); };
    g.eriza(o.k ?? 0); return g; }
  // pelaje de cartulina alrededor de un chibi (antepasado peludo, disfraz): mechones que se esponjan con f.eriza(k) y bolitas de aire calientito (f.aire)
  function pelaje(p, color = 0x8a5a3a, o = {}) { const f = group([0, 0, -.02], p); const ms = []; let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const pts = [[-.42, .7], [-.45, .95], [-.4, 1.2], [-.3, 1.35], [.42, .7], [.45, .95], [.4, 1.2], [.3, 1.35], [-.6, 1.65], [-.55, 1.95], [-.35, 2.15], [0, 2.22], [.35, 2.15], [.55, 1.95], [.6, 1.65], [-.25, .55], [.25, .55]];
    for (const [x, y] of pts) { const a = Math.atan2(y - (y > 1.45 ? 1.66 : .95), x); const m = group([x, y, 0], f); m.rotation.z = a - Math.PI / 2;
      pz(F.poly([[-.11, 0], [0, .2 + rnd() * .06], [.11, 0]]), color, [0, 0, 0], m, { tinta: .012, papel: .03 }); m.i = ms.length; ms.push(m); }
    f.aire = [[-.62, 1.05], [.62, 1.0], [-.75, 1.85], [.75, 1.8], [0, 2.45]].map(([x, y], i) => { const b = pz(F.circ(.07), 0xffa94d, [x, y, .3], p, { tinta: .01, papel: false }); b.i = i; b.x0 = x; b.y0 = y; b.visible = false; return b; });
    f.eriza = (k, t = 0) => { const e = cl01(k); ms.forEach(m => m.scale.set(1, .55 + .75 * e + Math.sin(t * 6 + m.i) * .04 * e, 1)); };
    f.calienta = (k, t = 0) => f.aire.forEach(b => { b.visible = k > 0; b.scale.setScalar(Math.max(.001, cl01(k * 2 - b.i * .2)) * (1 + .12 * Math.sin(t * 4 + b.i))); b.position.set(b.x0 + Math.sin(t * 2 + b.i) * .03, b.y0 + Math.sin(t * 2.6 + b.i * 2) * .03, .3); });
    f.eriza(o.k ?? 0); return f; }
  // notas musicales de cartulina que suben flotando: { update(t, on) }. o: {n, x, y, ancho, alto, color}
  function notas(o = {}) { const n = o.n ?? 4, cols = [0x7b5cff, 0xff6b5b, 0x2ec4a6, 0xffc83d]; const ns = [];
    for (let i = 0; i < n; i++) { const g = group([0, 0, .7]); const c = o.color ?? cols[i % 4];
      pz(F.elipse(.09, .07), c, [0, 0, 0], g, { tinta: .012, papel: .03, rot: .3 }); pz(F.rect(.03, .3, .01), c, [.075, .15, .002], g, { tinta: .01, papel: .03 });
      if (i % 2) pz(F.poly([[.06, .3], [.2, .2], [.2, .14], [.06, .22]]), c, [0, 0, .003], g, { tinta: .01, papel: .03 }); g.i = i; ns.push(g); }
    return { ns, update(t, on = 1) { ns.forEach(g => { const k = (t * .45 + g.i / n) % 1; g.visible = on > 0 && k > .02 && k < .98; g.position.set((o.x ?? 0) + (g.i / Math.max(1, n - 1) - .5) * (o.ancho ?? 1) + Math.sin(t * 2 + g.i) * .08, (o.y ?? 1.5) + k * (o.alto ?? .8), .7); g.rotation.z = Math.sin(t * 3 + g.i) * .2; g.scale.setScalar(Math.sin(k * Math.PI) * .9 + .05); }); } }; }
  // ================= RECÁMARA Y SUEÑO (15-nov 18:00, short de dormir de más) =================
  // CUARTO interior: pared con zoclo, piso de duela, ventana con cortinas y cuadrito. o: {pared, piso, ventana:[x,y], noche, sinVentana}
  //   devuelve { ventana, update(t) }; ventana.abre(k 0→1) corre las cortinas y prende el sol/rayos (de día).
  function cuarto(o = {}) {
    const PAR = o.pared ?? 0xf6d7b8, PIS = o.piso ?? 0xc98f5e;
    pz(F.rect(30, 30, 0), PAR, [0, 15, -3], null, { tinta: false, papel: false });
    for (let i = -12; i <= 12; i++) det(F.rect(.05, 30, 0), osc(PAR, .965), [i * .55, 15, -2.99]);           // rayitas del tapiz
    pz(F.rect(30, .16, 0), 0xffffff, [0, .08, -2.97], null, { tinta: false, papel: false });                   // zoclo
    pz(F.rect(30, 6, 0), PIS, [0, -3, -1.7], null, { tinta: false, papel: false });                           // piso
    for (let i = -14; i < 14; i++) { det(F.rect(.025, 6, 0), osc(PIS, .82), [i * .5, -3, -1.69]); det(F.rect(.5, .02, 0), osc(PIS, .86), [i * .5 + .25, -.6 - (i & 1) * .5, -1.68]); }
    // cuadrito con montañas
    const cu = group(o.cuadro ?? [1.35, 1.7, -2.6]); pz(F.rect(.62, .5, .03), 0xff6b5b, [0, 0, 0], cu, { tinta: .014, papel: .04 }); pz(F.rect(.5, .38, .02), 0xbfe3f5, [0, 0, .016], cu, { tinta: false, papel: false });
    det(F.poly([[-.25, -.19], [-.06, .08], [.08, -.06], [.16, .02], [.25, -.19]]), 0x2ec4a6, [0, 0, .03], cu); det(F.circ(.05), 0xffc83d, [.14, .1, .03], cu);
    let ventana = null;
    if (!o.sinVentana) { const v = ventana = group(o.ventana ? [...o.ventana, -2.5] : [-1.0, 1.75, -2.5]); const W = o.vw ?? 1.1, H = o.vh ?? 1.05;
      pz(F.rect(W + .14, H + .14, .04), 0xffffff, [0, 0, 0], v, { tinta: .016, papel: .05 });
      const cielo = pz(F.rect(W, H, .02), o.noche ? 0x2a3270 : 0x8fd3ff, [0, 0, .016], v, { tinta: false, papel: false });
      v.astro = group([W * .18, H * .14, .03], v);
      if (o.noche) { pz(F.circ(.17), 0xfff2a8, [0, 0, 0], v.astro, { tinta: .01, papel: false }); det(F.circ(.15), 0x2a3270, [.08, .05, .004], v.astro); for (const [x, y] of [[-.35, .3], [-.2, -.25], [.3, -.3]]) det(F.estrella(5, .05, .022), 0xffffff, [x - W * .18, y, .01], v.astro); }
      else { v.rayos = pz(F.estrella(12, .3, .21), 0xffa53d, [0, 0, 0], v.astro, { tinta: .01, papel: false }); pz(F.circ(.19), 0xffd640, [0, 0, .01], v.astro, { tinta: .01, papel: false });
        det(F.nube(.22), 0xffffff, [-W * .38, -H * .2, .02], v); }
      pz(F.rect(.05, H, 0), 0xffffff, [0, 0, .04], v, { tinta: .01, papel: false }); pz(F.rect(W, .05, 0), 0xffffff, [0, 0, .045], v, { tinta: .01, papel: false });
      pz(F.rect(W + .5, .09, .04), 0x8a6a4a, [0, H / 2 + .14, .07], v, { tinta: .012, papel: .03 });                         // barra
      const col = o.cortina ?? 0x7b5cff; v.cort = [-1, 1].map(sx => { const c = group([sx * W * .25, .02, .09], v); pz(F.rect(W * .54, H + .2, .03), col, [0, 0, 0], c, { tinta: .014, papel: .04 });
        for (const x of [-.16, 0, .16]) det(F.rect(.035, H + .15, .01), osc(col, .82), [x * W * .9, 0, .016], c); c.sx = sx; return c; });
      // haz de luz que entra (solo de día)
      v.haz = det(F.poly([[-W * .45, -H * .5], [W * .45, -H * .5], [W * 1.4, -H * 2.3], [-W * .2, -H * 2.3]]), 0xfff2b0, [0, 0, .5], v); v.haz.children[0].material = v.haz.children[0].material.clone(); v.haz.children[0].material.transparent = true; v.haz.children[0].material.depthWrite = false;
      v.abre = (k, t = 0) => { v.cort.forEach(c => { c.position.x = c.sx * W * (.25 + .5 * k); c.scale.x = 1 - .45 * k; });
        v.haz.visible = !o.noche && k > .05; v.haz.children[0].material.opacity = .35 * k;
        if (v.rayos) { v.rayos.rotation.z = t * .6; v.astro.scale.setScalar(.6 + .4 * k); } };
      v.abre(o.abierta ?? 0); }
    return { ventana, update(t) { if (ventana?.rayos) ventana.rayos.rotation.z = t * .6; } };
  }
  // CAMA de lado (cabecera a la izquierda). o: {w, color (cobija), cabecera}. g.cobija (se puede bajar), g.topY = colchón.
  function cama(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 2.6, cab = o.cabecera ?? 0x8a5a3a, col = o.color ?? 0x2ec4a6;
    pz(F.rect(.16, 1.35, .05), cab, [-w / 2 - .02, .67, -.25], g, { tinta: .016, papel: .05 });                  // cabecera
    pz(F.rect(.14, .7, .05), cab, [w / 2 + .02, .35, -.25], g, { tinta: .016, papel: .05 });                     // piecera
    pz(F.rect(w, .2, .04), osc(cab, 1.1), [0, .32, -.24], g, { tinta: .014, papel: .04 });                        // base
    pz(F.rect(w - .05, .26, .08), 0xffffff, [0, .54, -.22], g, { tinta: .014, papel: .04 });                     // colchón
    for (const sx of [-1, 1]) pz(F.rect(.1, .22, .03), cab, [sx * (w / 2 - .15), .12, -.23], g, { tinta: .012, papel: .03 });   // patas
    g.almohada = pz(blob([[-.32, -.12], [-.36, .05], [-.22, .16], [.22, .16], [.36, .05], [.32, -.12], [0, -.16]]), 0xfff6e0, [-w / 2 + .45, .78, -.2], g, { tinta: .014, papel: .04 });
    g.cobija = group([w * .12, .62, .35], g);   // EN FRENTE del chibi acostado
    pz(blob([[-w * .36, .28], [w * .38, .26], [w * .42, -.28], [-w * .38, -.3]]), col, [0, 0, 0], g.cobija, { tinta: .016, papel: .05 });
    for (let i = 0; i < 4; i++) det(F.rect(.07, .52, .01), osc(col, .8), [-w * .26 + i * w * .19, 0, .016], g.cobija);
    det(F.rect(w * .76, .07, .01), 0xffffff, [0, .2, .018], g.cobija);
    g.topY = .67; return g; }
  // acuesta a un chibi en una cama: devuelve un pivote en la cadera; piv.sienta(k) 0 = acostado, 1 = sentado. El chibi conserva sus métodos.
  function acuesta(p, c, x = -.25) { const es = p.es ?? 1, piv = group([x, c.topY + .05, .0], c); piv.add(p); p.position.set(0, -.55 * es, 0);
    piv.sienta = k => { piv.rotation.z = Math.PI / 2 * (1 - k) * 1.0; piv.position.y = c.topY + .05 + .12 * (1 - k); piv.position.x = x + (1 - k) * .1; }; piv.sienta(0); return piv; }
  // ojos: k = 1 abiertos, .45 adormilado, .1 cerrados (respeta el parpadeo si se llama después de A.parpadea con Math.min)
  const ojos = (p, k) => (p.head?.ojos ?? []).forEach(e => e.scale.y = Math.min(e.scale.y, k));
  // DESPERTADOR de cartulina con campanitas: g.hora(h), g.suena(t, k) (tiembla y salen rayitas)
  function despertador(pos, r = .45, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xff6b5b;
    g.cuerpo = group([0, 0, 0], g);
    for (const sx of [-1, 1]) { pz(F.circ(r * .32), 0xffc83d, [sx * r * .62, r * .82, -.05], g.cuerpo, { tinta: .014, papel: .04 }); pz(F.rect(.06, r * .5, .02), INK, [sx * r * .55, -r * .95, -.05], g.cuerpo, { tinta: false, papel: .03, rot: sx * .4 }); }
    pz(F.circ(r), col, [0, 0, 0], g.cuerpo, { tinta: .018, papel: .06 }); pz(F.circ(r * .8), 0xfffaf0, [0, 0, .016], g.cuerpo, { tinta: .01, papel: false });
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; det(F.rect(k % 3 ? .025 : .045, k % 3 ? .06 : .1, .01), INK, [Math.sin(a) * r * .66, Math.cos(a) * r * .66, .03], g.cuerpo, -a); }
    const mano = (L, w) => { const m = group([0, 0, .045], g.cuerpo); det(F.rect(w, L, w / 2), INK, [0, L / 2 - .03, 0], m); return m; };
    g.hor = mano(r * .38, .06); g.min = mano(r * .56, .04); det(F.circ(.04), col, [0, 0, .06], g.cuerpo);
    g.rayas = [-1, 1].map(sx => { const ry = group([sx * r * 1.25, r * .55, .05], g); [0, 1, 2].forEach(i => det(F.rect(.05, .2, .02), 0xffc83d, [sx * i * .02, (i - 1) * .2, 0], ry, sx * (i - 1) * -.5)); ry.visible = false; return ry; });
    g.hora = h => { g.hor.rotation.z = -(h % 12) / 12 * Math.PI * 2; g.min.rotation.z = -(h % 1) * Math.PI * 2; };
    g.suena = (t, k) => { g.cuerpo.rotation.z = Math.sin(t * 50) * .12 * k; g.cuerpo.position.y = Math.abs(Math.sin(t * 25)) * .04 * k; g.rayas.forEach(ry => { ry.visible = k > .1; ry.scale.setScalar(.8 + .3 * Math.abs(Math.sin(t * 12))); }); };
    g.hora(o.h ?? 7); return g; }
  // FOCO de idea / cerebro que se prende: g.prende(k 0→1, t) (gris → amarillo con rayitos)
  function foco(pos, r = .35, parent = null) { const g = group(pos, parent);
    g.rayos = group([0, r * .15, -.06], g); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; pz(F.rect(.06, r * .4, .03), 0xffc83d, [Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45, 0], g.rayos, { tinta: .01, papel: false, rot: a - Math.PI / 2 }); }
    g.on = pz(F.circ(r), 0xffe066, [0, r * .15, 0], g, { tinta: .016, papel: .05 }); g.off = pz(F.circ(r), 0xc9c6d6, [0, r * .15, .005], g, { tinta: .016, papel: .05 });
    det(F.arco(r * .6, .04, 2.1, 2.9), 0xffffff, [0, r * .15, .03], g);
    pz(F.rect(r * .8, r * .55, .04), 0x9aa0b4, [0, -r * .95, -.01], g, { tinta: .014, papel: .04 }); for (const y of [-.85, -1.05]) det(F.rect(r * .8, .025, .01), 0x6a7088, [0, r * y, .02], g);
    g.prende = (k, t = 0) => { g.off.visible = k < .5; g.on.visible = k >= .5; g.rayos.visible = k >= .5; g.rayos.scale.setScalar(.7 + .3 * Math.abs(Math.sin(t * 5))); };
    g.prende(0); return g; }
  // CEREBRO de cartulina con carita (astro rosa con pliegues): usa g.cara(), g.head con A.parpadea
  function cerebro(pos, r = .5, o = {}) { const g = astro(pos, r, o.color ?? 0xffa3b8, { forma: blob([[-r * 1.15, -r * .1], [-r * 1.05, r * .5], [-r * .5, r * .9], [r * .2, r * .92], [r * .85, r * .65], [r * 1.15, r * .05], [r * .95, -r * .55], [r * .3, -r * .75], [-r * .6, -r * .7]]), cara: o.cara ?? true, expr: o.expr });
    for (const [x, y, a] of [[-.7, .45, .3], [.0, .62, 1.2], [.65, .35, 2.2], [-.8, -.25, 4.8], [.75, -.3, 5.4]]) det(F.arco(r * .2, .03, a, a + 2.4), osc(o.color ?? 0xffa3b8, .75), [x * r, y * r, .016], g.cuerpo);
    return g; }
  // AVIONCITO de papel (viaje, mensaje): mira a +x
  function avion(pos, s = 1, parent = null) { const g = group(pos, parent); g.scale.setScalar(s);
    pz(F.poly([[-.5, .05], [.5, 0], [-.35, -.22]]), 0xffffff, [0, 0, 0], g, { tinta: .014, papel: .04 }); det(F.poly([[-.5, .05], [.5, 0], [-.2, .2]]), 0xdfe6f2, [0, 0, .016], g); return g; }
  // TIERRA de cartulina con continentes (sin carita por defecto)
  function tierra(pos, r = .8, o = {}) { const g = astro(pos, r, 0x4aa8ff, { cara: o.cara ?? false, sombra: 0x3a8ae0 });
    g.mapa = group([0, 0, .02], g.cuerpo); for (const [x, y, k] of [[-.4, .35, .38], [.35, .1, .3], [-.1, -.45, .28], [.55, -.45, .18]]) det(blob([[-k, 0], [-k * .6, k * .7], [k * .2, k * .8], [k, k * .1], [k * .5, -k * .7], [-k * .5, -k * .6]].map(([a, b]) => [a * r, b * r])), 0x3fbf6a, [x * r, y * r, 0], g.mapa);
    return g; }

  // CELULAR de cartulina (15-nov 21:30): pantalla con batería y porcentaje. g.pct(n) cambia la carga; g.apaga(true|false) pantalla negra;
  // g.cara(e) carita en la pantalla ('feliz'|'triste'|'ninguna'); g.frio(k) escarcha azul encima (0..1). o: {h, color, pct}
  function celular(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.h ?? 1.0, W = H * .52;
    pz(F.rect(W, H, W * .16), o.color ?? 0x2b2f4a, [0, 0, 0], g, { tinta: .016, papel: .05 });
    det(F.rect(W * .28, .03, .015), 0x101322, [0, H * .44, .02], g);                                   // bocina
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = Math.round(256 * (H * .82) / (W * .84)); const x = cv.getContext('2d');
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(W * .84, H * .82), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .35 }));
    scr.position.set(0, -H * .02, .03); g.add(scr);
    let st = { n: o.pct ?? 40, off: false }, hielo = null;
    const dibuja = () => { const w = cv.width, h = cv.height;
      scr.material.emissiveIntensity = st.off ? 0 : .35; if (hielo) hielo.visible = !st.off;
      if (st.off) { x.fillStyle = '#0d0f1a'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.08)'; x.beginPath(); x.moveTo(w * .15, 0); x.lineTo(w * .55, 0); x.lineTo(w * .1, h * .45); x.lineTo(0, h * .45); x.fill(); tx.needsUpdate = true; return; }
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9fd8ff'); gr.addColorStop(1, '#c8b6ff'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      const n = Math.round(st.n), col = n > 30 ? '#2ec4a6' : n > 12 ? '#ffc83d' : '#ff5b5b';
      const bw = w * .62, bh = bw * .46, bx = (w - bw) / 2, by = h * .2;                               // pila
      x.lineWidth = w * .035; x.strokeStyle = '#1f1b2e'; x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(bx, by, bw, bh, w * .05); x.fill(); x.stroke();
      x.fillStyle = '#1f1b2e'; x.fillRect(bx + bw, by + bh * .3, w * .05, bh * .4);
      x.fillStyle = col; const m = w * .04; if (n > 0) { x.beginPath(); x.roundRect(bx + m, by + m, Math.max(4, (bw - 2 * m) * n / 100), bh - 2 * m, w * .025); x.fill(); }
      x.fillStyle = '#1f1b2e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `900 ${w * .3}px Poppins, "Arial Black", sans-serif`; x.fillText(n + '%', w / 2, by + bh + h * .17);
      tx.needsUpdate = true; };
    g.pct = n => { if (Math.round(n) !== Math.round(st.n) || st.off) { st.n = n; st.off = false; dibuja(); } };
    g.apaga = (v = true) => { if (v !== st.off) { st.off = v; dibuja(); if (v) hielo.material.opacity = Math.min(hielo.material.opacity, .12); } };
    // carita impresa en la parte de abajo de la pantalla
    const cara = group([0, -H * .3, .036], g); const ojo = sx => { const e = group([sx * W * .13, 0, 0], cara); det(F.elipse(W * .045, W * .07), INK, [0, 0, 0], e); det(F.circ(W * .018), 0xffffff, [W * .012, W * .03, .003], e); return e; };
    g.head = cara; cara.r0 = 0; cara.ojos = [ojo(-1), ojo(1)];
    const bF = det(F.arco(W * .07, W * .025, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -W * .02, 0], cara), bT = det(F.arco(W * .07, W * .025, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -W * .12, 0], cara);
    const gota = det(F.gota(W * .09), 0x8fd3ff, [W * .26, W * .08, .004], cara);
    g.cara = e => { cara.visible = e !== 'ninguna'; bF.visible = e === 'feliz'; bT.visible = e === 'triste'; gota.visible = e === 'triste'; };
    hielo = new THREE.Mesh(new THREE.PlaneGeometry(W * .84, H * .82), new THREE.MeshBasicMaterial({ color: 0xdff3ff, transparent: true, opacity: 0 })); hielo.position.set(0, -H * .02, .05); g.add(hielo);
    g.frio = k => { hielo.material.opacity = k * (st.off ? .12 : .4); };
    g.cara(o.cara ?? 'ninguna'); dibuja(); return g; }
  // PILA por dentro (15-nov 21:30): iones (bolitas) que viajan de un lado a otro; g.update(t, vel) con vel 1 = normal, .15 = lenta por frío; g.frio(k) la pinta azulada
  function pilaIones(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.2, H = o.h ?? .62;
    pz(F.rect(W, H, .08), 0x2b2f4a, [0, 0, 0], g, { tinta: .016, papel: .05 }); pz(F.rect(.09, H * .4, .03), 0x2b2f4a, [W / 2 + .04, 0, -.01], g, { tinta: .012, papel: false });
    const dentro = pz(F.rect(W - .1, H - .1, .05), 0xfff4e4, [0, 0, .016], g, { tinta: false, papel: false });
    det(F.rect(.08, H - .14, .02), 0x9aa0b4, [-W / 2 + .12, 0, .03], g); det(F.rect(.08, H - .14, .02), 0xffb37a, [W / 2 - .12, 0, .03], g);   // electrodos
    det(F.rect(.1, .03, .01), 0xff5b5b, [W / 2 - .12, H / 2 + .07, .03], g); det(F.rect(.03, .1, .01), 0xff5b5b, [W / 2 - .12, H / 2 + .07, .032], g);   // +
    det(F.rect(.1, .03, .01), 0x3d6bff, [-W / 2 + .12, H / 2 + .07, .03], g);                                                                       // −
    const N = 7; g.iones = []; for (let i = 0; i < N; i++) { const b = group([0, 0, .04], g); pz(F.circ(.055), 0xffc83d, [0, 0, 0], b, { tinta: .01, papel: false }); det(F.rect(.05, .015, .01), INK, [0, 0, .014], b); det(F.rect(.015, .05, .01), INK, [0, 0, .016], b); b.f = i / N; b.y = ((i * 37) % 7 / 6 - .5) * (H - .26); g.iones.push(b); }
    const hielo = new THREE.Mesh(new THREE.PlaneGeometry(W - .1, H - .1), new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0 })); hielo.position.z = .07; g.add(hielo);
    let fase = 0, tPrev = null; const x0 = -W / 2 + .2, x1 = W / 2 - .2;
    g.update = (t, vel = 1) => { if (tPrev !== null) fase += Math.max(0, t - tPrev) * vel * .55; tPrev = t;
      for (const b of g.iones) { const k = (b.f + fase) % 1; b.position.x = x0 + (x1 - x0) * k; b.position.y = b.y + Math.sin((k + b.f) * 12) * .03; } };
    g.frio = k => { hielo.material.opacity = k * .5; };
    g.update(0, 0); return g; }

  // ================= CARRO, CAMINO, MAREO Y OÍDO INTERNO (16-nov-2026 13:30, short del mareo en el carro) =================
  // CARRO de cartulina de lado (mira a +x), en corte: la carrocería de abajo va DELANTE de los pasajeros y la cabina con
  // ventana DETRÁS, así se ven cabeza y hombros. o: {color, asientos:[x...], escala}. g.sube(p, x) mete un chibi sentado;
  // g.update(t, vel) gira llantas y rebota; g.topY ≈ .85 (tablero). Ancho ≈ 3.2 · escala.
  function carro(pos, o = {}) { const g = group(pos), col = o.color ?? 0xff6b5b, es = o.escala ?? 1; g.scale.setScalar(es); g.es = es;
    g.cuerpo = group([0, 0, 0], g);
    const cab = pz(blob([[-1.32, .8], [-1.2, 1.9], [-.95, 2.12], [.45, 2.14], [.78, 2.0], [1.25, .8]]), col, [0, 0, -.32], g.cuerpo, { tinta: .02, papel: .08 });
    det(blob([[-1.13, .86], [-1.03, 1.82], [-.84, 2.0], [.42, 2.02], [.66, 1.9], [1.06, .86]]), 0xc9ecff, [0, 0, .014], cab);
    det(F.poly([[.25, 1.95], [.5, 1.9], [-.1, .95], [-.35, .95]]), 0xe8f7ff, [0, 0, .016], cab);                       // reflejo
    for (const x of (o.asientos ?? [-.5])) { const a = pz(F.rect(.62, .95, .14), osc(col, .55), [x, 1.25, -.3], g.cuerpo, { tinta: .014, papel: false }); det(F.rect(.44, .7, .1), osc(col, .65), [0, .04, .014], a); }
    const bod = pz(blob([[-1.55, .3], [-1.6, .72], [-1.42, .9], [1.2, .92], [1.52, .78], [1.62, .5], [1.55, .3]]), col, [0, 0, .5], g.cuerpo, { tinta: .02, papel: .08 });
    det(blob([[-1.5, .32], [1.5, .32], [1.56, .46], [-1.55, .44]]), osc(col, .8), [0, 0, .014], bod);                    // sombra de abajo
    linea([[-.15, .38], [-.12, .86]], .02, osc(col, .6), bod, .018); det(F.rect(.2, .05, .025), osc(col, .6), [.25, .74, .018], bod); det(F.rect(.2, .05, .025), osc(col, .6), [-.6, .74, .018], bod);
    pz(F.elipse(.1, .08), 0xffe27a, [1.53, .66, .02], bod, { tinta: .012, papel: false }); pz(F.rect(.08, .14, .03), 0xff3b3b, [-1.56, .66, .02], bod, { tinta: .012, papel: false });
    det(F.rect(3.0, .06, .03), mez(col, 0xffffff, .45), [0, .82, .016], bod);                                          // filo brillante
    g.llantas = [-1.0, 1.0].map(x => { const w = group([x, .28, .62], g); pz(F.circ(.29), 0x2b2f4a, [0, 0, 0], w, { tinta: .016, papel: .05 }); pz(F.circ(.13), 0xdfe3ea, [0, 0, .016], w, { tinta: .01, papel: false });
      for (let i = 0; i < 3; i++) det(F.rect(.2, .035, .015), 0x9aa0ad, [0, 0, .032], w, i * Math.PI / 3); return w; });
    g.sube = (p, x = -.5) => { g.cuerpo.add(p); p.position.set(x, .32, 0); p.sombra && (p.sombra.visible = false); return p; };
    g.update = (t, vel = 1) => { g.llantas.forEach(w => w.rotation.z = -t * 9 * vel); g.cuerpo.position.y = Math.abs(Math.sin(t * 9)) * .025 * vel; };
    return g; }
  // CAMINO que pasa: carretera gris con rayitas, postes y arbolitos que corren hacia -x. Devuelve {update(t, vel)}. o: {y, z, ancho}
  function camino(o = {}) { const y = o.y ?? .05, z = o.z ?? -.9, W = o.ancho ?? 9;
    pz(F.rect(30, .55, 0), 0x6d7180, [0, y - .1, z], null, { tinta: false, papel: false });
    det(F.rect(30, .06, 0), 0x50535f, [0, y + .17, z + .014]);
    const ray = [], cos = [];
    for (let i = 0; i < 10; i++) ray.push(det(F.rect(.42, .07, .03), 0xfff3c4, [0, y - .1, z + .02]));
    for (let i = 0; i < 4; i++) { const c = group([0, 0, z - .35]);
      if (i % 2) { pz(F.rect(.12, .8, .03), 0x9a6a42, [0, .55, 0], c, { tinta: .016, papel: .06 }); pz(F.circ(.4), 0x4fae5a, [0, 1.1, .02], c, { tinta: .02, papel: .07 }); }
      else { pz(F.rect(.06, 1.1, .02), 0x8a8f9c, [0, .6, 0], c, { tinta: .014, papel: .05 }); pz(F.rect(.5, .32, .05), 0x2ec4a6, [0, 1.15, .02], c, { tinta: .014, papel: .05 }); det(F.rect(.3, .05, .02), 0xffffff, [0, 1.15, .04], c); }
      cos.push(c); }
    const wrap = (v, a) => ((v % a) + a) % a - a / 2;
    return { update(t, vel = 1) { ray.forEach((r, i) => r.position.x = wrap(i * .9 - t * 4 * vel, W)); cos.forEach((c, i) => c.position.x = wrap(i * W / 4 + 1.1 - t * 2.4 * vel, W)); } }; }
  // MAREO: espirales y estrellitas girando sobre la cabeza. g.update(t, k) (k 0→1 aparece)
  function mareo(pos, s = 1, parent = null) { const g = group(pos, parent); g.scale.setScalar(s);
    const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4.2, r = .03 + i / 40 * .2; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    g.esp = [-.22, .22].map((x, i) => { const e = group([x, 0, 0], g); pz(tubo(pts, .045, .045), i ? 0x7b5cff : 0x2ec4a6, [0, 0, 0], e, { tinta: .01, papel: .035 }); return e; });
    g.est = [0, 1, 2].map(i => pz(F.estrella(5, .1, .05), 0xffc83d, [0, 0, .05], g, { tinta: .012, papel: .035 }));
    g.update = (t, k = 1) => { g.visible = k > .01; g.scale.setScalar(s * Math.max(.001, k)); g.esp.forEach((e, i) => e.rotation.z = (i ? 1 : -1) * t * 5);
      g.est.forEach((e, i) => { const a = t * 3 + i * 2.1; e.position.set(Math.cos(a) * .45, Math.sin(a) * .12 + .05, .05 + Math.sin(a) * .05); e.rotation.z = t * 4; }); };
    return g; }
  // OÍDO INTERNO de cartulina (para meter en PM.lupa): tres canales en anillo con líquido azul y el caracol.
  // g.chapotea(t, k, dir): el líquido se carga hacia dir (1 | -1) con fuerza k y se mece; g.sensor = pelito-sensor que se dobla.
  function oidoInterno(pos, s = 1, padre = null) { const g = group(pos, padre); g.scale.setScalar(s); const ROSA = 0xffb3c1;
    const canales = [[-.28, .3, .26, .2], [.12, .38, .24, -.15], [-.05, .02, .22, 1.2]].map(([x, y, r, a]) => { const c = group([x, y, 0], g); c.rotation.z = a;
      pz(F.arco(r, .11, 0, Math.PI * 2), ROSA, [0, 0, 0], c, { tinta: .014, papel: .04 });
      c.liq = group([0, 0, .02], c); det(F.arco(r, .06, -.5, .5), 0x3d9bff, [0, 0, 0], c.liq); c.liq.rotation.z = -Math.PI / 2; c.r = r; return c; });
    g.canales = canales;
    pz(F.elipse(.2, .16), ROSA, [.0, -.18, .03], g, { tinta: .014, papel: .04 });
    const pts = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * Math.PI * 4.5, r = .26 - i / 50 * .22; pts.push([.38 + Math.cos(a) * r, -.42 + Math.sin(a) * r]); }
    pz(tubo(pts, .1, .05), ROSA, [0, 0, .02], g, { tinta: .014, papel: .04 });
    g.sensor = group([-.05, -.14, .06], g); det(F.rect(.04, .2, .02), 0x7b5cff, [0, .1, 0], g.sensor); det(F.circ(.045), 0x7b5cff, [0, .2, .002], g.sensor);
    g.chapotea = (t, k = 0, dir = 1) => { canales.forEach((c, i) => c.liq.rotation.z = -Math.PI / 2 - c.rotation.z * 0 + dir * k * 1.1 + Math.sin(t * 6 + i) * .12 * (k + .2)); g.sensor.rotation.z = -dir * k * .6 + Math.sin(t * 6) * .06; };
    return g; }

  // ---- cocina y pan (16-nov-2026 18:00, short del pan duro) ----
  // material propio (no compartido) para piezas que cambian de opacidad o color
  const matPropio = (g, color, op = 1) => { g.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.setHex(color); m.material.transparent = true; m.material.opacity = op; m.material.depthWrite = false; } }); return g; };
  // COCINA de frente: pared crema, franja de azulejo talavera, barra con cubierta (g.topY) detrás del chibi, alacenas arriba y ventanita.
  // o: {pared, barra, cubierta, azulejo, ventana:false}. Pon objetos sobre la barra en y = topY, z ≈ -1.05.
  function cocina(o = {}) {
    const PAR = o.pared ?? 0xfbe6c8, BAR = o.barra ?? 0x2ec4a6, CUB = o.cubierta ?? 0xf3efe6, AZ = o.azulejo ?? 0x3d6bff, topY = o.topY ?? .95;
    pz(F.rect(30, 30, 0), PAR, [0, 15, -3], null, { tinta: false, papel: false });
    // azulejo talavera: cuadritos blancos con florecita azul
    for (let i = -9; i <= 9; i++) for (let j = 0; j < 3; j++) { const x = i * .42, y = topY + .28 + j * .42; const a = det(F.rect(.38, .38, .03), 0xffffff, [x, y, -2.97]); det(F.estrella(4, .13, .05), AZ, [0, 0, .006], a, Math.PI / 4); det(F.circ(.04), 0xffc83d, [0, 0, .01], a); }
    // alacenas
    for (const x of [-2.2, -1.1, 1.1, 2.2]) { const a = pz(F.rect(1.0, .8, .04), 0xf2a65a, [x, topY + 2.05, -2.9], null, { tinta: .016, papel: .05 }); det(F.circ(.04), 0x8a5a3a, [x > 0 ? -.38 : .38, -.25, .02], a); }
    if (o.ventana !== false) { const v = group([0, topY + 1.95, -2.92]); pz(F.rect(1.1, .9, .04), 0xffffff, [0, 0, 0], v, { tinta: .016, papel: .05 }); pz(F.rect(.96, .76, .02), 0x8fd3ff, [0, 0, .02], v, { tinta: false, papel: false });
      det(F.nube(.2), 0xffffff, [-.18, .12, .035], v); pz(F.rect(.04, .76, 0), 0xffffff, [0, 0, .04], v, { tinta: .01, papel: false }); }
    // piso de mosaico
    const piso = group([0, 0, 0]); pz(F.rect(30, 6, 0), 0xe9d3b0, [0, -3, -1.7], piso, { tinta: false, papel: false });
    for (let i = -14; i < 14; i++) det(F.rect(.03, 6, 0), 0xd2b78f, [i * .6, -3, -1.69], piso);
    piso.traverse(m => m.receiveShadow = false);   // sin siluetas grises gigantes de los personajes
    // barra
    const bar = group([0, 0, 0]); det(F.rect(30, topY, .02), BAR, [0, topY / 2, -1.25], bar);   // con radio 0 la figura ancha y baja no se triangula (sale invisible u oscura): usa radio > 0
    for (let i = -8; i <= 8; i++) { det(F.rect(.03, topY - .2, 0), osc(BAR, .85), [i * .9, topY / 2 - .05, -1.235], bar); det(F.circ(.035), 0xffffff, [i * .9 + .45, topY - .2, -1.235], bar); }
    bar.traverse(m => m.receiveShadow = false);
    det(F.rect(30, .1, .02), CUB, [0, topY, -1.2], bar); det(F.rect(30, .025, .01), osc(BAR, .6), [0, topY - .06, -1.195], bar);
    bar.traverse(m => m.receiveShadow = false);
    return { topY, z: -1.05 }; }
  // REFRIGERADOR de frente con puerta que abre (g.abre(k): 0 cerrado → 1 abierto, la puerta se dobla a la izquierda como cartulina);
  // g.dentro: grupo para meter cosas en las repisas (y = .55, 1.15, 1.75 con h 2.3). o: {w, h, color}. g.frio(t, k): vaho frío que sale.
  function refri(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.15, H = o.h ?? 2.3, col = o.color ?? 0xe9eef5;
    pz(F.rect(W + .08, H + .08, .08), osc(col, .8), [0, H / 2, -.06], g, { tinta: .02, papel: .06 });                 // caja (marco)
    pz(F.rect(W - .1, H - .1, .04), 0xcfe9ff, [0, H / 2, -.03], g, { tinta: false, papel: false });                   // interior
    g.luz = det(F.circ(.09), 0xfff2a8, [0, H - .2, -.005], g);
    for (const y of [.55, 1.15, 1.75]) pz(F.rect(W - .14, .05, .02), 0xffffff, [0, y - .05, 0], g, { tinta: .01, papel: false });
    g.dentro = group([0, 0, .01], g);
    const bis = g.puerta = group([-W / 2, 0, .06], g);
    const pu = pz(F.rect(W, H, .08), col, [W / 2, H / 2, 0], bis, { tinta: .02, papel: .06 });
    det(F.rect(W - .02, .03, 0), osc(col, .85), [0, H * .18, .014], pu);                                               // división congelador
    pz(F.rect(.07, .5, .03), 0x9aa3b5, [W * .38, H * .02, .02], pu, { tinta: .01, papel: false });                     // manija
    pz(F.rect(.07, .3, .03), 0x9aa3b5, [W * .38, H * .32, .02], pu, { tinta: .01, papel: false });
    for (const [x, y, c] of [[-.25, .1, 0xff6b5b], [.05, -.15, 0xffc83d], [-.1, -.42, 0x7b5cff]]) det(F.circ(.07), c, [x, y, .016], pu);   // imanes
    g.vaho = []; for (let i = 0; i < 4; i++) { const v = matPropio(det(F.nube(.22), 0xffffff, [0, 0, .3], g), 0xffffff, .0); v.f = i / 4; g.vaho.push(v); }
    g.abre = (k) => { bis.scale.x = Math.max(.001, 1 - 1.25 * k); g.luz.visible = k > .1; };
    g.frio = (t, k) => g.vaho.forEach(v => { const q = (t * .5 + v.f) % 1; v.visible = k > .02; v.position.set(-.1 + q * .7, H * .25 + q * 1.2 + Math.sin(t * 2 + v.f * 6) * .06, .3); v.children[0].material.opacity = k * .75 * Math.sin(q * Math.PI); v.scale.setScalar(.6 + q * .7); });
    g.abre(0); g.frio(0, 0); return g; }
  // PAN de cartulina con carita (PM.astro): o.tipo 'bolillo' (con greña) | 'concha' (costra de azúcar) | 'rebanada' (con miga). o: {r, cara, expr}.
  // g.duro(k): se pone gris piedra con grietas (k 0..1); g.suave(k, t): brillito y rayitas de vapor para el pan recién calentado.
  function pan(pos, o = {}) { const r = o.r ?? .5, tipo = o.tipo ?? 'bolillo';
    const formas = { bolillo: blob([[-r * 1.35, 0], [-r * 1.1, r * .45], [-r * .4, r * .7], [r * .4, r * .7], [r * 1.1, r * .45], [r * 1.35, 0], [r * 1.05, -r * .42], [r * .3, -r * .55], [-r * .3, -r * .55], [-r * 1.05, -r * .42]]),
      concha: blob([[-r, -r * .45], [-r * 1.02, -r * .05], [-r * .75, r * .5], [0, r * .75], [r * .75, r * .5], [r * 1.02, -r * .05], [r, -r * .45], [0, -r * .55]]),
      rebanada: blob([[-r * .85, -r * .8], [-r * .9, r * .2], [-r * 1.05, r * .55], [-r * .55, r * .95], [0, r * .85], [r * .55, r * .95], [r * 1.05, r * .55], [r * .9, r * .2], [r * .85, -r * .8]]) };
    const col = o.color ?? (tipo === 'concha' ? 0xf0c27a : tipo === 'rebanada' ? 0xc98a46 : 0xe0a050);
    const g = astro(pos, r, col, { forma: formas[tipo], cara: o.cara ?? true, expr: o.expr ?? 'feliz', sombra: osc(col, .85) });
    const cu = g.cuerpo;
    if (tipo === 'bolillo') det(tubo([[-r * .75, r * .38], [-r * .2, r * .52], [r * .35, r * .5], [r * .85, r * .34]], .045 * r / .5, .03 * r / .5), osc(col, .7), [0, 0, .02], cu);
    if (tipo === 'concha') { const c = det(blob([[-r * .82, -r * .02], [-r * .62, r * .45], [0, r * .66], [r * .62, r * .45], [r * .82, -r * .02], [0, r * .08]]), o.azucar ?? 0xffd1dc, [0, 0, .018], cu);
      for (let i = -2; i <= 2; i++) det(tubo([[i * r * .18, r * .1], [i * r * .3, r * .6]], .02, .02), 0xf3a6b8, [0, 0, .006], c); }
    if (tipo === 'rebanada') { det(blob([[-r * .72, -r * .68], [-r * .76, r * .2], [-r * .9, r * .5], [-r * .5, r * .8], [0, r * .7], [r * .5, r * .8], [r * .9, r * .5], [r * .76, r * .2], [r * .72, -r * .68]]), 0xfbe6b4, [0, 0, .018], cu);
      for (const [x, y, k] of [[-.4, -.4, .07], [.35, -.5, .06], [.5, .3, .05], [-.55, .35, .05], [.1, -.65, .04]]) det(F.circ(r * k), 0xe9cf95, [r * x, r * y, .022], cu); }
    // capa de "piedra" + grietas
    const piedra = g.piedra = matPropio(det(formas[tipo], 0x8f8a80, [0, 0, .024], cu), 0x8f8a80, 0);
    const grietas = g.grietas = group([0, 0, .026], cu);
    for (const pts of [[[-r * .9, r * .1], [-r * .65, -r * .05], [-r * .7, -r * .3]], [[r * .7, r * .3], [r * .85, r * .05], [r * .65, -r * .2]], [[-r * .1, -r * .5], [0, -r * .32], [r * .12, -r * .42]]]) det(tubo(pts, .022, .022), 0x4a4640, [0, 0, 0], grietas);
    g.duro = (k) => { piedra.children[0].material.opacity = .62 * k; grietas.visible = k > .45; grietas.scale.setScalar(Math.max(.001, cl1((k - .45) / .4))); };
    const brillos = g.brillos = group([0, 0, .05], g); for (const [x, y] of [[-r * .8, r * .55], [r * .9, r * .6], [r * .1, r * .95]]) det(F.estrella(4, .09, .03), 0xffffff, [x, y, 0], brillos);
    const vap = g.vapor = group([0, r * .7, .02], g); for (let i = 0; i < 3; i++) { const v = det(tubo([[0, 0], [.06, .12], [-.04, .26], [.05, .4]], .03, .03), 0xffffff, [(i - 1) * r * .5, 0, 0], vap); v.f = i * .33; }
    g.suave = (k, t = 0) => { brillos.visible = k > .02; brillos.scale.setScalar(Math.max(.001, k * (1 + .15 * Math.sin(t * 8)))); brillos.rotation.z = Math.sin(t * 2) * .1;
      vap.visible = k > .02; vap.children.forEach(v => { const q = (t * .7 + v.f) % 1; v.position.y = q * .35; v.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); }); };
    g.traverse(m => m.receiveShadow = false);   // sin manchas oscuras de la sombra del chibi (parecen moho)
    g.duro(0); g.suave(0); return g; }
  const cl1 = (x) => Math.min(1, Math.max(0, x));
  // MIGA vista de cerca (para meter en PM.lupa): pan con hoyitos, cadenitas de almidón sueltas que se mueven y cristalitos que aparecen.
  // g.cristaliza(k, t): 0 = cadenitas sueltas y flojitas; 1 = cristalitos ordenados en filas (pan duro).
  function miga(pos, s = 1, padre = null) { const g = group(pos, padre); g.scale.setScalar(s);
    det(F.circ(.98), 0xfbe6b4, [0, 0, 0], g);
    for (const [x, y, k] of [[-.55, .45, .1], [.5, .5, .08], [.6, -.35, .1], [-.45, -.5, .09], [0, .05, .07], [.05, -.7, .06], [-.75, -.05, .06]]) det(F.circ(k), 0xe9cf95, [x, y, .004], g);
    g.cad = []; let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9; i++) { const a = i * 2.39996, rr = .62 * Math.sqrt((i + .5) / 9); const c = group([Math.cos(a) * rr, Math.sin(a) * rr, .01], g);
      det(tubo([[-.16, 0], [-.08, .06], [0, -.04], [.08, .06], [.16, -.02]], .035, .035), 0xffffff, [0, 0, 0], c); c.r0 = rnd() * 6; c.rotation.z = c.r0; g.cad.push(c); }
    g.cri = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const h = pz(F.estrella(3, .13, .13), 0x8fd3ff, [i * .36, j * .36, .02], g, { tinta: .01, papel: .03 }); h.rotation.z = Math.PI / 6; h.k = (i + 1) * .1 + (j + 1) * .05; g.cri.push(h); }
    g.cristaliza = (k, t = 0) => { g.cad.forEach((c, i) => { c.rotation.z = c.r0 + Math.sin(t * 3 + i) * .4 * (1 - k); c.scale.setScalar(Math.max(.001, 1 - cl1(k * 1.6 - .2))); });
      g.cri.forEach(h => h.scale.setScalar(Math.max(.001, cl1((k - h.k) / .4)))); };
    g.cristaliza(0); return g; }
  // ESTUFA con COMAL: hornilla con llamitas que titilan y comal negro encima (g.topY para poner cosas). g.fuego(k, t).
  function comal(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 1.5;
    pz(F.rect(w + .3, .18, .04), 0x9aa3b5, [0, .09, -.02], g, { tinta: .016, papel: .04 });
    const fu = g.llamas = group([0, .2, -.03], g); for (let i = -2; i <= 2; i++) { const l = pz(F.gota(.32), i & 1 ? 0xffc83d : 0xff8a3d, [i * w * .14, .1, 0], fu, { tinta: .01, papel: .03 }); l.f = i * 1.7; }
    pz(F.rect(w, .09, .04), 0x34313d, [0, .36, 0], g, { tinta: .016, papel: .04 });
    pz(F.rect(.2, .05, .02), 0x34313d, [-w / 2 - .08, .36, 0], g, { tinta: .01, papel: false }); pz(F.rect(.2, .05, .02), 0x34313d, [w / 2 + .08, .36, 0], g, { tinta: .01, papel: false });
    g.topY = .41;
    g.fuego = (k, t = 0) => fu.children.forEach(l => { l.scale.set(Math.max(.001, k * (.9 + .15 * Math.sin(t * 11 + l.f))), Math.max(.001, k * (.85 + .25 * Math.sin(t * 13 + l.f * 2))), 1); });
    g.fuego(o.k ?? 1); return g; }
  // BOLSA de plástico transparente con amarre (para pan, tortillas…). Pon la bolsa DELANTE (z mayor) de lo que contiene.
  function bolsa(pos, w = 1.6, h = 1.0, parent = null) { const g = group(pos, parent);
    const cu = blob([[-w / 2, -h / 2], [-w / 2 - .04, h * .1], [-w / 2 + .05, h / 2], [-w * .1, h / 2 + .05], [0, h / 2 + .18], [w * .1, h / 2 + .05], [w / 2 - .05, h / 2], [w / 2 + .04, h * .1], [w / 2, -h / 2]]);
    matPropio(det(cu, 0xcfeaff, [0, 0, 0], g), 0xcfeaff, .35);
    det(tubo([[-w / 2, -h / 2], [-w / 2 - .04, h * .1], [-w / 2 + .05, h / 2], [-w * .1, h / 2 + .05], [0, h / 2 + .18], [w * .1, h / 2 + .05], [w / 2 - .05, h / 2], [w / 2 + .04, h * .1], [w / 2, -h / 2], [-w / 2, -h / 2]], .02, .02), 0x9cc8ea, [0, 0, .01], g);
    det(F.elipse(.07, .2), 0xffffff, [-w * .32, h * .1, .012], g, .2);
    pz(F.rect(.3, .07, .03), 0xff6b5b, [0, h / 2 + .04, .02], g, { tinta: .01, papel: false });
    return g; }

  // ---- 16-nov 21:30 (vaho con frío) ----
  // PM.aliento(pos, padre, o): nubecitas de vaho que salen de la boca y se deshacen (aliento visible con frío, soplar, dragón). o: {n, color, vel}
  // g.update(t, on 0..1, dir ±1, largo, tam). Ponlo de hijo de p.head en [.3·dir, -.27, .05] para que siga a la cabeza.
  function aliento(pos, parent = null, o = {}) { const g = group(pos, parent), n = o.n ?? 5, col = o.color ?? 0xffffff;
    g.nb = Array.from({ length: n }, (_, i) => { const c = group([0, 0, .12], g);
      const borde = matPropio(det(F.nube(.42), 0x8fb6d6, [0, 0, -.004], c), 0x8fb6d6, 0); const cu = matPropio(det(F.nube(.38), col, [0, .005, 0], c), col, 0);
      c.ms = [borde.children[0].material, cu.children[0].material]; c.f = i / n; return c; });
    g.update = (t, on = 1, dir = 1, largo = .9, tam = 1) => g.nb.forEach(c => { const q = (t * (o.vel ?? .85) + c.f) % 1; c.visible = on > .01;
      c.position.set(dir * q * largo, q * .28 + Math.sin(t * 3 + c.f * 6) * .04, .12 + c.f * .01); c.scale.setScalar(Math.max(.001, tam * (.3 + q * 1.0)));
      const op = on * Math.min(1, q * 6) * Math.min(1, (1 - q) * 2.2); c.ms[0].opacity = op * .8; c.ms[1].opacity = op * .95; });
    g.update(0, 0); return g; }
  // PM.vapor(padre, o): vapor de agua visto de cerca (para PM.lupa): bolitas azules que vuelan rápido (gas caliente) y con g.update(t, k)
  // se frenan y se juntan en gotitas (k 0 = gas → 1 = gotas). o: {n, r, color}
  function vapor(parent, o = {}) { const g = group([0, 0, .03], parent), n = o.n ?? 15, R = o.r ?? .42, col = o.color ?? 0x3d9bff;
    const cen = [[-.17, .13], [.18, .08], [-.02, -.17]];
    g.bs = Array.from({ length: n }, (_, i) => { const b = pz(F.circ(.04), col, [0, 0, .02], g, { tinta: .008, papel: false }); b.i = i; b.c = cen[i % 3]; b.a = i * 2.39996; b.rr = Math.sqrt((i + .5) / n);
      b.rayas = det(tubo([[-.13, 0], [-.05, 0]], .012, .012), 0xffffff, [0, 0, -.01], b); return b; });
    g.gotas = cen.map(c => { const d = pz(F.gota(.32), col, [c[0], c[1] - .03, .03], g, { tinta: .01, papel: .02 }); det(F.circ(.025), 0xffffff, [-.04, .02, .016], d); return d; });
    g.update = (t, k) => { const e = k * k * (3 - 2 * k);
      g.bs.forEach(b => { const v = (3.4 * (1 - k) + .3) * (b.i % 2 ? 1 : -1), ang = b.a + t * v;
        const gx = Math.cos(ang) * R * b.rr, gy = Math.sin(ang * 1.37 + b.i) * R * b.rr, cx = b.c[0] + Math.cos(b.a) * .06, cy = b.c[1] + Math.sin(b.a) * .06;
        b.position.set(gx + (cx - gx) * e, gy + (cy - gy) * e, .02); b.visible = k < .95; b.scale.setScalar(1 - .3 * e); b.rayas.visible = k < .35; b.rotation.z = v > 0 ? ang + Math.PI / 2 : ang - Math.PI / 2; });
      g.gotas.forEach(d => { d.visible = k > .78; d.scale.setScalar(Math.max(.001, Math.min(1, (k - .78) / .2))); }); };
    g.update(0, 0); return g; }
  // PM.taza(pos, padre, o): jarrito de barro / taza de cartulina con atole, café o chocolate y vapor que sube. o: {color, liquido, vapor}
  // g.humea(t, k) anima el vapor (k 0..1). Para colgarla de la mano: padre = p.brazos[1], pos [0, -.6, .12] y contrarrota g.rotation.z.
  function taza(pos, parent = null, o = {}) { const g = group(pos, parent), col = o.color ?? 0xc8693a, liq = o.liquido ?? 0xead2a4;
    pz(F.arco(.085, .04, -1.45, 1.45), col, [.16, .02, -.01], g, { tinta: .01, papel: .04 });
    pz(blob([[-.18, .16], [.18, .16], [.16, -.06], [.1, -.15], [-.1, -.15], [-.16, -.06]]), col, [0, 0, 0], g, { tinta: .012, papel: .045 });
    det(F.elipse(.17, .035), liq, [0, .15, .016], g);
    for (const x of [-.09, 0, .09]) det(F.circ(.022), 0xfff1c9, [x, .02, .016], g);
    det(tubo([[-.15, -.04], [-.05, -.07], [.05, -.07], [.15, -.04]], .016, .016), osc(col, .7), [0, 0, .016], g);
    const vp = g.vap = group([0, .22, .02], g);
    for (let i = 0; i < 3; i++) { const v = det(tubo([[0, 0], [.05, .1], [-.04, .22], [.04, .34]], .04, .04), o.vapor ?? 0xffffff, [(i - 1) * .08, 0, 0], vp); v.f = i * .33; }
    g.humea = (t, k = 1) => { vp.visible = k > .02; vp.children.forEach(v => { const q = (t * .8 + v.f) % 1; v.position.y = q * .3; v.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); }); };
    g.humea(0, 1); return g; }
  // ---- 17-nov 13:30 (tortilla inflada) ----
  // PM.tortilla(pos, o, padre): tortilla de maíz de cartulina vista de lado (ponla de hijo de PM.comal en [0, co.topY + .035, .02]).
  // g.infla(k 0..1): se hace "pancita" (domo). g.tuesta(k): manchitas tostadas. g.vapor(t, k): bolitas de vapor dentro (modo corte).
  // g.flechas(t, k): flechitas de vapor empujando hacia arriba. o: {w, alto, grueso, color, corte:true → corte lateral: dos pielecitas separadas}
  function tortilla(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 1.2, a = w / 2, b = a * .86, H0 = o.alto ?? .42, th = o.grueso ?? .07, col = o.color ?? 0xf3d98e;
    g.scale.z = .2;   // cartulina delgada: el borde de papel no se sale al voltearla
    const alt = (x, k) => Math.abs(x) >= b ? 0 : k * H0 * Math.pow(1 - (x / b) ** 2, .6);
    const cache = {}; let cur = null; g.k = 0;
    const forma = q => { const k = q / 20, N = 32;
      if (!o.corte) { const pts = []; for (let i = 0; i <= N; i++) { const x = -a + w * i / N; pts.push([x, th / 2 + alt(x, k)]); } pts.push([a + th * .35, 0]);
        for (let i = N; i >= 0; i--) { const x = -a + w * i / N; pts.push([x, -th / 2 - .012 * Math.sin(Math.PI * i / N)]); } pts.push([-a - th * .35, 0]);
        return pz(F.poly(pts), col, [0, 0, 0], g, { tinta: .016, papel: .05 }); }
      const gg = group([0, 0, 0], g), top = [];
      for (let i = 0; i <= N; i++) { const x = -a + w * i / N; top.push([x, th * .38 + alt(x, k)]); }
      pz(tubo(top, th * .8, th * .8), col, [0, 0, .01], gg, { tinta: .014, papel: .045 }); pz(tubo([[-a, -th * .38], [a, -th * .38]], th * .8, th * .8), col, [0, 0, .005], gg, { tinta: .014, papel: .045 });
      return gg; };
    g.manchas = [[-.55, 1], [-.2, 1], [.15, 1], [.48, 1], [-.35, -1], [.3, -1]].map(([f, lado], i) => { const m = det(F.elipse(.045 + .015 * (i % 2), .022), 0xb8752e, [0, 0, .03], g); m.f = f; m.lado = lado; m.visible = !!o.corte || lado > 0; return m; });
    g.burbujas = o.corte ? Array.from({ length: 9 }, (_, i) => { const bb = pz(F.circ(.035), 0x3d9bff, [0, 0, .02], g, { tinta: .008, papel: false }); bb.i = i; return bb; }) : [];
    g.fl = [-.45, 0, .45].map(f => { const fl = det(F.poly([[-.028, 0], [.028, 0], [.028, .11], [.065, .11], [0, .19], [-.065, .11], [-.028, .11]]), 0x3d9bff, [f * b, 0, .035], g); fl.f = f; fl.visible = false; return fl; });
    let kt = 0;
    const pon = () => g.manchas.forEach(m => { const x = m.f * a; m.position.set(x, m.lado > 0 ? (o.corte ? th * .38 : th / 2 - .022) + alt(x, g.k) : -th * .38, .03); m.scale.setScalar(Math.max(.001, kt)); });
    g.infla = k => { const q = Math.round(Math.min(1, Math.max(0, k)) * 20); g.k = q / 20; if (cur) cur.visible = false; cur = cache[q] ??= forma(q); cur.visible = true; pon(); };
    g.tuesta = k => { kt = Math.min(1, Math.max(0, k)); pon(); };
    g.vapor = (t, k) => g.burbujas.forEach(bb => { const fx = Math.sin(bb.i * 2.3 + t * (2.5 + bb.i % 3)) * .75, x = fx * b, hy = alt(x, g.k);
      bb.position.set(x, th * .2 + (hy - th * .2) * (.35 + .3 * Math.sin(t * 5 + bb.i * 1.7)), .02); bb.visible = k > .01 && hy > .06; bb.scale.setScalar(Math.max(.001, k)); });
    g.flechas = (t, k) => g.fl.forEach(fl => { const x = fl.f * b; fl.visible = k > .01; fl.position.set(x, th * .1 + alt(x, g.k) * .25 + ((t * 1.6 + fl.f) % 1) * alt(x, g.k) * .3, .035); fl.scale.set(Math.max(.001, k), Math.max(.001, k * (.6 + 2 * g.k)), 1); });
    g.infla(o.k ?? 0); g.tuesta(o.tostada ?? 0); return g; }

  // ---- 17-nov 18:00 (chicle tragado) ----
  // PM.chicle(pos, r, padre, o): bolita de chicle rosa de cartulina con brillo y carita opcional (o: {cara:true, color}).
  // PM.panzaRayosX(pos, s, padre, o): radiografía de cartulina (marco azul noche, silueta del torso, esófago, estómago e intestino).
  // g.ruta(u 0..1) → [x, y] local: boca → esófago → estómago (u≈.3) → intestino → salida (u=1). Mete cosas con padre = g.dentro.
  // g.flechas(t, k): flechitas blancas que empujan por el intestino (movimiento del intestino).
  function chicle(pos, r = .1, parent = null, o = {}) { const g = group(pos, parent), col = o.color ?? 0xff5fa2;
    pz(blob([[-r, 0], [-r * .8, r * .7], [0, r], [r * .85, r * .72], [r * 1.05, 0], [r * .7, -r * .78], [0, -r * .95], [-r * .75, -r * .7]]), col, [0, 0, 0], g, { tinta: .012, papel: .035 });
    det(F.elipse(r * .3, r * .18), 0xffd2e6, [-r * .4, r * .45, .014], g, -.5);
    if (o.cara !== false) { for (const sx of [-1, 1]) det(F.elipse(r * .1, r * .16), INK, [sx * r * .3, r * .02, .016], g);
      det(F.arco(r * .2, r * .07, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -r * .1, .016], g); }
    return g; }
  function panzaRayosX(pos, s = 1, parent = null, o = {}) { const g = group(pos, parent); g.scale.setScalar(s);
    const W = o.w ?? 1.7, H = o.h ?? 2.1, AZ = o.fondo ?? 0x1f3a5c, HU = 0xd8ecff, ES = o.estomago ?? 0xff9fb6, IN = o.intestino ?? 0xffc4d2;
    pz(F.rect(W, H, .08), 0x3d6bff, [0, 0, 0], g, { tinta: .018, papel: .07 });
    pz(F.rect(W - .12, H - .12, .05), AZ, [0, 0, .016], g, { tinta: false, papel: false });
    for (const [x, y] of [[-W / 2 + .14, H / 2 - .14], [W / 2 - .14, H / 2 - .14]]) det(F.circ(.035), 0x9fb8d6, [x, y, .03], g);
    const d = g.dentro = group([0, 0, .03], g);
    // silueta del torso (cuello, hombros) y costillitas
    det(blob([[-.17, 1.0], [.17, 1.0], [.2, .82], [.58, .7], [.66, .4], [.6, -.96], [-.6, -.96], [-.66, .4], [-.58, .7], [-.2, .82]]), HU, [0, 0, 0], d);
    det(blob([[-.13, 1.0], [.13, 1.0], [.16, .84], [.52, .72], [.6, .42], [.55, -.92], [-.55, -.92], [-.6, .42], [-.52, .72], [-.16, .84]]), mez(HU, AZ, .55), [0, 0, .003], d);
    for (const y of [.62, .5, .38]) for (const sx of [-1, 1]) det(tubo([[sx * .1, y], [sx * .32, y - .04], [sx * .48, y - .12]], .03, .022), mez(HU, AZ, .25), [0, 0, .006], d);
    // esófago, estómago (frijolito) e intestino (tubo en zigzag)
    det(tubo([[0, .98], [-.02, .72], [.02, .5]], .07, .07), ES, [0, 0, .01], d);
    const est = pz(blob([[-.04, .52], [.22, .5], [.4, .34], [.36, .1], [.1, .0], [-.2, .06], [-.12, .2], [.06, .26], [.02, .4]]), ES, [0, 0, .012], d, { tinta: .012, papel: false });
    det(tubo([[.08, .44], [.28, .38], [.32, .2], [.14, .08]], .02, .02), osc(ES, .85), [0, 0, .016], d);
    const tram = [[-.2, .06], [-.42, -.04], [-.36, -.2], [0, -.22], [.38, -.24], [.4, -.4], [0, -.44], [-.38, -.46], [-.4, -.62], [0, -.66], [.36, -.68], [.3, -.84], [.02, -.86], [0, -1.02]];
    pz(tubo(tram.slice(0, -1), .12, .12), IN, [0, 0, .011], d, { tinta: .012, papel: false });
    det(tubo(tram.slice(0, -1), .025, .025), osc(IN, .85), [0, 0, .018], d);
    const cur = pts => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
    const rA = cur([[0, 1.06], [-.01, .78], [.02, .52], [.14, .32]]), rB = cur([[.14, .32], [.02, .12], ...tram]);   // u 0–.3 hasta el estómago, .3–1 intestino
    const ruta = { getPointAt: u => u < .3 ? rA.getPointAt(Math.max(0, u) / .3) : rB.getPointAt(Math.min(1, (u - .3) / .7)) };
    g.ruta = u => { const v = ruta.getPointAt(Math.min(1, Math.max(0, u))); return [v.x, v.y]; };
    g.fl = [0, 1, 2, 3].map(i => { const f = det(F.poly([[-.03, -.05], [.05, 0], [-.03, .05], [-.01, 0]]), 0xffffff, [0, 0, .03], d); f.i = i; f.visible = false; return f; });
    g.flechas = (t, k, u0 = .36, u1 = .96) => g.fl.forEach(f => { f.visible = k > .01; if (!f.visible) return; const u = u0 + ((t * .35 + f.i / 4) % 1) * (u1 - u0), a = ruta.getPointAt(u), b = ruta.getPointAt(Math.min(1, u + .01));
      f.position.set(a.x, a.y, .03); f.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); f.scale.setScalar(Math.max(.001, k) * 1.3); });
    g.estomago = est;
    return g; }

  // ---- noche / Luna (17-nov 21:30) ----
  // PM.nocheCalle(o): escenario nocturno de cartulina: cielo azul noche con franja clara en el horizonte, estrellitas que titilan,
  //   fila de casitas con ventanas prendidas y arbolitos (z≈-2.2) y banqueta. La Luna va DETRÁS de las casas en z = g.zLuna (-2.8).
  //   o: {cielo, casas:[colores], estrellas:n}. Devuelve { update(t), zLuna }.
  function nocheCalle(o = {}) {
    const CI = o.cielo ?? 0x27306e;
    pz(F.rect(30, 30, 0), CI, [0, 8, -4], null, { tinta: false, papel: false });
    det(F.rect(30, 1.6, 0), mez(CI, 0x8a6ab8, .45), [0, 1.0, -3.95]); det(F.rect(30, .7, 0), mez(CI, 0xff9a7a, .35), [0, .55, -3.94]);
    let sm = 21; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const est = []; for (let i = 0; i < (o.estrellas ?? 30); i++) { const x = (rnd() - .5) * 7, y = 1.7 + rnd() * 4.2;
      const e = pz(F.estrella(5, .06 + rnd() * .05, .026), rnd() < .3 ? 0xfff2a8 : 0xffffff, [x, y, -3.7], null, { tinta: false, papel: .022 }); e.f = rnd() * 6; e.k = .7 + rnd() * .5; est.push(e); }
    const cols = o.casas ?? [0x5a4f8f, 0x6d5aa0, 0x4d4680, 0x7a5f9e];
    let x = -3.4, i = 0;
    while (x < 3.6) { const w = .55 + rnd() * .35, h = .45 + rnd() * .5, c = cols[i % cols.length], z = -2.2 - (i % 2) * .08;
      const cs = pz(F.rect(w, h, .015), c, [x + w / 2, h / 2, z], null, { tinta: .016, papel: .05 });
      if (i % 3 === 1) pz(F.poly([[-w / 2 - .04, 0], [w / 2 + .04, 0], [0, .26]]), osc(c, .78), [0, h / 2, .005], cs, { tinta: .014, papel: false });
      else det(F.rect(w + .06, .06, .01), osc(c, .7), [0, h / 2, .016], cs);
      for (let k = 0; k < (w > .75 ? 2 : 1); k++) { const on = rnd() < .75; det(F.rect(.13, .15, .015), on ? 0xffd36b : osc(c, .7), [(k - (w > .75 ? .5 : 0)) * .3, h * .12, .016], cs); }
      x += w + .04; i++;
      if (i % 3 === 0 && x < 3.4) { const r = .2 + rnd() * .1; pz(F.rect(.06, .3, .02), 0x4a3a5a, [x + r, .15, z - .05], null, { tinta: .012, papel: .04 });
        pz(F.circ(r), 0x2f5e6a, [x + r, .3 + r, z - .04], null, { tinta: .016, papel: .05 }); x += 2 * r + .04; } }
    pz(F.rect(30, 6, 0), 0x3a3570, [0, -2.95, -1.7], null, { tinta: false, papel: false });
    pz(F.rect(30, .07, 0), 0x56508f, [0, .03, -1.69], null, { tinta: false, papel: false });
    for (let k = -14; k < 14; k++) { det(F.rect(.18, .03, .01), 0x6a64a8, [k * .4, -.35, -1.68]); det(F.rect(.18, .03, .01), 0x5a5498, [k * .4 + .2, -1.3, -1.68]); }
    return { zLuna: -2.8, estrellas: est, update(t) { est.forEach(e => e.scale.setScalar(e.k * (.75 + .25 * Math.sin(t * 3 + e.f)))); } };
  }
  // PM.luna(pos, r, o): Luna de cartulina con cráteres y halo. o: {color (0xfff0b8; naranja al salir: 0xffa64d), halo:true, cara:false, expr}
  function luna(pos, r = .5, o = {}) { const col = o.color ?? 0xfff0b8;
    const g = astro(pos, r, col, { crateres: [[-.35, .25, .16], [.3, -.3, .2], [.35, .35, .1], [-.2, -.45, .1]], cara: o.cara ?? false, expr: o.expr, papel: .05 });
    if (o.halo !== false) { g.halo = det(F.circ(r * (o.haloR ?? 1.22)), mez(col, o.cielo ?? 0x27306e, .55), [0, 0, -.35], g); }
    return g; }
  // PM.fotoNoche(pos, o, padre): foto impresa de cartulina (marco blanco) con cielo de noche, casitas y la Luna.
  //   o: {w, h, lunaY (0..1 de la altura de la imagen), lunaR, lunaX, texto (pie de foto), color}. g.luna = la Luna (escálala para "crecer").
  function fotoNoche(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .8, H = o.h ?? 1.0, iw = W * .86, ih = H * .72, cy = H * .08;
    pz(F.rect(W, H, .03), 0xffffff, [0, 0, 0], g, { tinta: .016, papel: .05 });
    det(F.rect(iw, ih, .01), 0x27306e, [0, cy, .014], g); det(F.rect(iw, ih * .22, 0), 0x4a3f8a, [0, cy - ih * .28, .016], g);
    const ly = cy - ih / 2 + ih * (o.lunaY ?? .5), lr = o.lunaR ?? .1;
    g.luna = group([(o.lunaX ?? .1) * iw, ly, .022], g);
    det(F.circ(lr), o.color ?? 0xfff0b8, [0, 0, 0], g.luna); det(F.circ(lr * .22), osc(o.color ?? 0xfff0b8, .82), [-lr * .35, lr * .2, .002], g.luna); det(F.circ(lr * .16), osc(o.color ?? 0xfff0b8, .82), [lr * .3, -lr * .3, .002], g.luna);
    const nb = Math.max(3, Math.round(iw / .14)); for (let k = 0; k < nb; k++) { const hw = iw / nb, hh = ih * (.1 + ((k * 37) % 7) / 7 * .12);
      det(F.rect(hw * .9, hh, 0), [0x5a4f8f, 0x6d5aa0, 0x4d4680][k % 3], [-iw / 2 + hw * (k + .5), cy - ih / 2 + hh / 2, .03], g);
      if (k % 2 === 0) det(F.rect(hw * .3, hh * .3, 0), 0xffd36b, [-iw / 2 + hw * (k + .5), cy - ih / 2 + hh * .45, .034], g); }
    if (o.texto) { const tw = W * .8, th = H * .13; const m = new THREE.Mesh(new THREE.PlaneGeometry(tw, th), new THREE.MeshStandardMaterial({ map: textoTx(o.texto, tw, th, 0xffffff), roughness: 1, metalness: 0 }));
      m.position.set(0, -H / 2 + H * .1, .02); g.add(m); }
    return g; }
  // PM.regla(pos, w, padre): reglita amarilla de cartulina con rayitas (para "medir" cosas). Topes rojos en los extremos.
  function regla(pos, w = .3, parent = null) { const g = group(pos, parent);
    pz(F.rect(w + .08, .07, .01), 0xffd640, [0, 0, 0], g, { tinta: .01, papel: .03 });
    for (let k = 0; k <= 6; k++) det(F.rect(.008, k % 3 === 0 ? .045 : .025, 0), 0x3a2a18, [-w / 2 + w * k / 6, .035 - (k % 3 === 0 ? .045 : .025) / 2, .014], g);
    for (const sx of [-1, 1]) det(F.rect(.014, .16, 0), 0xff3b5b, [sx * w / 2, 0, .016], g);
    return g; }
  // PM.manoPulgar(pos, s, o): mano de cartulina en primera persona (brazo estirado desde abajo a la derecha, puño y pulgar arriba).
  //   El ORIGEN es la punta del pulgar (ponla encima de lo que quieres tapar). o: {piel, manga (playera azul del protagonista), lado:1|-1}
  function manoPulgar(pos, s = 1, o = {}) { const g = group(pos); g.scale.setScalar(s); const piel = o.piel ?? 0xe8b48c, lado = o.lado ?? 1; g.scale.x = s * lado;
    const a = .5, ax = Math.sin(a), ay = -Math.cos(a);
    pz(F.rect(.4, 2.6, .18), piel, [.18 + ax * 1.35, -.62 + ay * 1.35, -.04], g, { tinta: .016, papel: .06, rot: a });
    pz(F.rect(.56, 1.4, .1), o.manga ?? 0x3d6bff, [.18 + ax * 2.35, -.62 + ay * 2.35, -.02], g, { tinta: .016, papel: .06, rot: a });
    const pu = pz(F.rect(.62, .52, .19), piel, [.2, -.62, 0], g, { tinta: .016, papel: .06 });
    for (let k = 0; k < 3; k++) det(F.rect(.2, .022, .01), osc(piel, .78), [.17, .12 - k * .12, .014], pu);
    det(F.elipse(.12, .08), osc(piel, .9), [-.1, -.1, .014], pu);
    const de = pz(F.rect(.26, .5, .13), piel, [0, -.24, .02], g, { tinta: .016, papel: .06 });
    det(F.elipse(.075, .085), mez(piel, 0xffffff, .45), [0, .14, .014], de); det(F.rect(.14, .018, .009), osc(piel, .78), [0, -.12, .014], de);
    return g; }

  // ---- 18-nov 13:30 (guacamole negro) ----
  // PM.aguacate(pos, o, padre): MEDIO aguacate partido visto de frente (cáscara verde oscuro, pulpa amarillo-verde, hueso café).
  //   g.oxida(k 0..1): manchas cafés crecen en la pulpa (no tapan el hueso). g.hueso: el hueso (escóndelo con g.hueso.visible = false).
  //   o: {r (alto ≈ 2r), hueso:true, cara:false, entero:false → aguacate entero (solo cáscara con brillo)}
  function aguacate(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .4, N = 40;
    const huevo = (rx, ry) => { const p = []; for (let i = 0; i < N; i++) { const th = i / N * Math.PI * 2; p.push([rx * Math.sin(th) * (1 - .26 * Math.cos(th)), ry * Math.cos(th)]); } return F.poly(p); };
    pz(huevo(r * .78, r), o.cascara ?? 0x3f6b2a, [0, 0, 0], g, { tinta: .016, papel: .06 });
    if (o.entero) { det(F.elipse(r * .12, r * .22), mez(o.cascara ?? 0x3f6b2a, 0xffffff, .35), [-r * .3, r * .1, .016], g, .3); g.oxida = () => {}; return g; }
    det(huevo(r * .7, r * .9), 0xc9dc5a, [0, -r * .02, .014], g); det(huevo(r * .56, r * .74), 0xe6ec8a, [0, -r * .06, .018], g);
    const hy = -r * .2;
    g.manchas = [[-.32, .45, .13], [.3, .4, .12], [-.42, .05, .11], [.4, -.05, .12], [-.3, -.48, .12], [.28, -.52, .11], [0, .62, .1], [0, -.72, .09], [-.05, .3, .09]]
      .map(([x, y, s], i) => { const m = det(F.elipse(r * s * 1.2, r * s), i % 2 ? 0x9b7a2e : 0x8a6626, [x * r, y * r - r * .06, .022], g, i * .7); m.scale.setScalar(.001); return m; });
    g.hueso = pz(F.circ(r * .3), 0x8a5a3a, [0, hy, .03], g, { tinta: .012, papel: .03 }); det(F.elipse(r * .08, r * .05), 0xb88358, [-r * .1, r * .1, .016], g.hueso, -.5);
    g.hueso.visible = o.hueso !== false;
    if (o.cara) { for (const sx of [-1, 1]) det(F.circ(r * .045), INK, [sx * r * .1, r * .02, .02], g.hueso); det(F.arco(r * .07, r * .025, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -r * .04, .02], g.hueso); }
    g.oxida = k => { k = Math.min(1, Math.max(0, k)); g.manchas.forEach((m, i) => m.scale.setScalar(Math.max(.001, Math.min(1, k * 1.6 - i * .07)))); };
    g.oxida(o.oxida ?? 0); return g; }
  // PM.molcajete(pos, o, padre): molcajete de piedra (3 patitas) con montañita de guacamole. g.topY = cima del guacamole.
  //   g.oxida(k, hueco = 0): capa café en la superficie que crece con k; hueco (radio) deja verde lo que tapa el hueso.
  //   g.hueso: hueso de aguacate encima (g.hueso.visible). g.plastico(k): película transparente que baja y se pega (k=1 pegada).
  //   o: {w (ancho), guaca (color), hueso:false}
  function molcajete(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 1.2, a = w * .44, hh = w * .2, PI = 0x5d5862;
    for (const x of [-.32, 0, .32]) pz(F.rect(w * .13, w * .16, .03), osc(PI, .85), [x * w, -w * .3, -.02], g, { tinta: .012, papel: .04 });
    const yb = w * .02;   // borde del molcajete
    det(F.elipse(a, hh), o.guaca ?? 0x8cc63f, [0, yb, -.01], g); det(F.elipse(a * .55, hh * .5), mez(o.guaca ?? 0x8cc63f, 0xffffff, .25), [-a * .3, yb + hh * .4, -.005], g);
    const cuenco = []; for (let i = 0; i <= 24; i++) { const th = Math.PI + i / 24 * Math.PI; cuenco.push([Math.cos(th) * w * .5, yb + Math.sin(th) * w * .3]); }
    pz(F.poly(cuenco), PI, [0, 0, .02], g, { tinta: .016, papel: .06 });
    for (const [x, y] of [[-.25, -.08], [.1, -.15], [.3, -.05], [-.05, -.22], [-.32, -.17], [.2, -.24]]) det(F.circ(w * .018), osc(PI, .7), [x * w, y * w, .036], g);
    det(F.rect(w * 1.02, w * .05, .02), osc(PI, 1.15), [0, yb, .037], g);
    g.topY = yb + hh;
    const sup = (x) => yb + hh * Math.sqrt(Math.max(0, 1 - (x / a) ** 2));
    const cache = {}; let cur = null;
    const capa = (q, hu) => { const gg = group([0, 0, .0], g), th = .012 + q / 10 * hh * .5, segs = hu > 0 ? [[-a * .96, -hu], [hu, a * .96]] : [[-a * .96, a * .96]];
      for (const [x0, x1] of segs) { const pts = []; for (let i = 0; i <= 16; i++) { const x = x0 + (x1 - x0) * i / 16; pts.push([x, sup(x) - th * .42]); } det(tubo(pts, th, th), q > 6 ? 0x7a5520 : 0x8a6626, [0, 0, -.003], gg); }
      return gg; };
    g.oxida = (k, hu = 0) => { const q = Math.round(Math.min(1, Math.max(0, k)) * 10); if (cur) cur.visible = false; if (q === 0) { cur = null; return; } const key = q + '_' + hu.toFixed(2); cur = cache[key] ??= capa(q, hu); cur.visible = true; };
    g.hueso = pz(F.elipse(w * .1, w * .085), 0x8a5a3a, [0, g.topY + w * .02, .0], g, { tinta: .012, papel: .03 }); det(F.elipse(w * .03, w * .02), 0xb88358, [-w * .03, w * .03, .016], g.hueso, -.5);
    g.hueso.visible = !!o.hueso;
    const pl = g.plast = group([0, 0, .045], g); const film = []; for (let i = 0; i <= 18; i++) { const x = -a * 1.05 + 2.1 * a * i / 18; film.push([x, sup(Math.max(-a * .999, Math.min(a * .999, x))) + .012]); }
    pz(tubo(film, .03, .03), 0xc4ecff, [0, 0, 0], pl, { tinta: .01, papel: false }); det(tubo(film.slice(3, 8), .01, .01), 0xffffff, [0, .006, .02], pl); det(tubo(film.slice(11, 14), .01, .01), 0xffffff, [0, .006, .02], pl);
    for (const sx of [-1, 1]) pz(F.rect(.05, .12, .02), 0xdff4ff, [sx * a * 1.08, yb - .02, 0], pl, { tinta: .008, papel: false });
    g.plastico = k => { pl.visible = k > .001; pl.position.y = (1 - Math.min(1, k)) * .7; pl.scale.x = 1 + (1 - Math.min(1, k)) * .15; };
    g.plastico(0); g.oxida(o.oxida ?? 0); return g; }
  // PM.manzana(pos, r, padre, o): manzana roja de cartulina con mordida a la derecha (pulpa crema). g.oxida(k): la mordida se pone café.
  function manzana(pos, r = .3, parent = null, o = {}) { const g = group(pos, parent), p = [], N = 48;
    for (let i = 0; i < N; i++) { const th = i / N * Math.PI * 2 - Math.PI; const rr = r, yy = Math.sin(th);
      let x = Math.cos(th) * rr, y = yy * rr * .95 - (Math.abs(Math.cos(th)) < .2 && yy > 0 ? r * .1 * (1 - Math.abs(Math.cos(th)) / .2) : 0);
      if (Math.abs(th) < .75) { const rb = r * (.66 + .07 * Math.abs(Math.sin(th * 6.3))); x = Math.cos(th) * rb; y = Math.sin(th) * rb * .95; }
      p.push([x, y]); }
    pz(F.poly(p), o.color ?? 0xe8423c, [0, 0, 0], g, { tinta: .016, papel: .06 });
    det(F.elipse(r * .12, r * .2), 0xff8a80, [-r * .5, r * .3, .014], g, .4);
    g.pulpa = det(F.elipse(r * .26, r * .48), 0xfff1c9, [r * .34, 0, .016], g);
    g.cafe = det(F.elipse(r * .25, r * .46), 0xb8803a, [r * .34, 0, .02], g); g.cafe.scale.setScalar(.001);
    pz(F.rect(r * .07, r * .3, .02), 0x6b4a2a, [0, r * .98, -.02], g, { tinta: .01, papel: .03, rot: -.2 });
    pz(F.elipse(r * .2, r * .09), 0x5cb85c, [r * .18, r * 1.02, -.01], g, { tinta: .01, papel: .03, rot: .5 });
    g.oxida = k => { const kk = Math.max(.001, Math.min(1, k)); g.cafe.scale.set(kk, kk, 1); };
    g.oxida(o.oxida ?? 0); return g; }
  // PM.limon(pos, r, padre): medio limón verde visto de frente (gajos) con gotitas. g.exprime(t, k): se aplasta un poco y caen gotas.
  function limon(pos, r = .22, parent = null) { const g = group(pos, parent);
    const cu = group([0, 0, 0], g); pz(F.circ(r), 0x4caf50, [0, 0, 0], cu, { tinta: .016, papel: .05 }); det(F.circ(r * .86), 0xd8f08a, [0, 0, .014], cu);
    for (let i = 0; i < 8; i++) det(F.rect(r * .04, r * .8, 0), 0xf6ffd0, [0, 0, .018], cu, i / 8 * Math.PI);
    det(F.circ(r * .1), 0xf6ffd0, [0, 0, .02], cu);
    g.gotas = [0, 1, 2].map(i => { const d = pz(F.gota(.09 * r / .22), 0xc9f07a, [0, 0, .02], g, { tinta: .008, papel: .02 }); d.i = i; d.visible = false; return d; });
    g.exprime = (t, k) => { cu.scale.set(1 + .08 * k * Math.abs(Math.sin(t * 6)), 1 - .1 * k * Math.abs(Math.sin(t * 6)), 1);
      g.gotas.forEach(d => { const q = (t * 1.4 + d.i / 3) % 1; d.visible = k > .05; d.position.set((d.i - 1) * r * .35, -r * 1.1 - q * r * 3, .02); d.scale.setScalar(Math.max(.001, k * (1 - q * .4))); }); };
    return g; }


  // ---- manos frías (18-nov 18:00) ----
  // PM.vasosRayosX(pos, s, padre, o): radiografía de cartulina de un antebrazo con la mano (dedos hacia arriba) y sus tubitos de sangre rojos.
  // g.aprieta(k 0..1): los tubitos se adelgazan (más en la mano y los dedos: vasoconstricción). g.flujo(t, k, dir): flechitas rojas por el tubo
  // principal (dir 1 hacia la mano, -1 de regreso al cuerpo). g.frio(k): escarcha azul que crece desde la punta de los dedos. g.dentro para meter cosas.
  function vasosRayosX(pos, s = 1, parent = null, o = {}) { const g = group(pos, parent); g.scale.setScalar(s);
    const W = o.w ?? 1.4, H = o.h ?? 2.1, AZ = o.fondo ?? 0x1f3a5c, HU = 0xd8ecff, RO = o.sangre ?? 0xff4d5e;
    pz(F.rect(W, H, .08), 0x3d6bff, [0, 0, 0], g, { tinta: .018, papel: .07 });
    pz(F.rect(W - .12, H - .12, .05), AZ, [0, 0, .016], g, { tinta: false, papel: false });
    for (const [x, y] of [[-W / 2 + .14, H / 2 - .14], [W / 2 - .14, H / 2 - .14]]) det(F.circ(.035), 0x9fb8d6, [x, y, .03], g);
    const d = g.dentro = group([0, 0, .03], g), SOM = mez(HU, AZ, .55), HUE = mez(HU, AZ, .25);
    // silueta: antebrazo, palma, cuatro dedos y pulgar
    const dedos = [[-.2, .5, .36], [-.07, .53, .42], [.06, .53, .4], [.18, .5, .33]];
    det(blob([[-.21, -.98], [-.2, -.4], [-.19, .05], [-.27, .2], [-.27, .46], [0, .54], [.25, .46], [.26, .2], [.18, .05], [.2, -.4], [.21, -.98]]), HU, [0, 0, 0], d);
    for (const [x, y, L] of dedos) { const f = group([x, y, 0], d); f.rotation.z = Math.PI + x * .25; det(capsula(L, .12, .1), HU, [0, 0, 0], f); }
    const pu = group([.22, .2, 0], d); pu.rotation.z = Math.PI * .72; det(capsula(.32, .13, .11), HU, [0, 0, 0], pu);
    // huesitos tenues (le dan cara de radiografía)
    for (const x of [-.08, .08]) det(tubo([[x, -.95], [x * 1.1, -.3], [x * 1.2, .05]], .04, .035), HUE, [0, 0, .004], d);
    for (const [x, y, L] of dedos) { const f = group([x, y, 0], d); f.rotation.z = Math.PI + x * .25; det(capsula(L * .8, .035, .03), HUE, [0, -.06, .004], f); }
    // tubitos de sangre: hechos de bolitas que se pueden adelgazar una por una
    const cur = pts => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
    const tronco = cur([[0, -1.0], [.03, -.55], [-.01, -.1], [0, .28]]);
    const ramas = dedos.map(([x, y, L]) => { const a = Math.PI + x * .25, tx = x + Math.sin(-a) * -L * .0, ty = y + L * .85; return cur([[0, .28], [x * .55, .4], [x * 1.0, y + .02], [x - L * .85 * Math.sin(x * .25), ty]]); });
    ramas.push(cur([[0, .28], [.14, .26], [.26, .32], [.42, .4]]));
    g.bolitas = []; const pon = (cv, r0, w0, w1, n) => { for (let i = 0; i <= n; i++) { const u = i / n, v = cv.getPointAt(u), b = group([v.x, v.y, .01], d);
      det(F.circ(r0 * 1.35), osc(RO, .55), [0, 0, 0], b); det(F.circ(r0), RO, [0, 0, .003], b); b.w = w0 + (w1 - w0) * u; g.bolitas.push(b); } };
    pon(tronco, .05, 0, .55, 34); ramas.forEach(cv => pon(cv, .036, .6, 1, 14));
    g.aprieta = k => g.bolitas.forEach(b => b.scale.setScalar(Math.max(.001, 1 - .7 * k * b.w)));
    g.fl = [0, 1, 2].map(i => { const f = det(F.poly([[-.04, -.06], [.06, 0], [-.04, .06], [-.015, 0]]), 0xffffff, [0, 0, .03], d); f.i = i; f.visible = false; return f; });
    g.flujo = (t, k, dir = 1) => g.fl.forEach(f => { f.visible = k > .01; if (!f.visible) return; let u = ((t * .45 + f.i / 3) % 1); if (dir < 0) u = 1 - u;
      const a = tronco.getPointAt(u), b = tronco.getPointAt(Math.min(1, Math.max(0, u + .01 * dir)));
      f.position.set(a.x + .1, a.y, .03); f.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); f.scale.setScalar(Math.max(.001, k)); });
    // escarcha: capa azul en cada dedo, anclada en la punta, que crece hacia la palma; cristalitos blancos en las puntas
    g.esc = [...dedos.map(([x, y, L]) => [x, y, L, Math.PI + x * .25, .12]), [.22, .2, .32, Math.PI * .72, .13]].map(([x, y, L, a, w]) => {
      const f = group([x, y, .012], d); f.rotation.z = a; const e = group([0, -L, 0], f); det(capsula(L, w * .92, w * .92), 0x8fc4ff, [0, L, 0], e); e.L = L;
      const c = det(F.estrella(6, .06, .028), 0xffffff, [0, -L - .02, .01], f); e.cri = c; return e; });
    g.frio = k => g.esc.forEach(e => { e.scale.set(1, Math.max(.001, k), 1); e.visible = k > .01; e.cri.scale.setScalar(Math.max(.001, k)); });
    g.frio(o.frio ?? 0); g.aprieta(0); return g; }
  // PM.manosFrias(p): manos de un chibi que se ponen azules con cristalitos de hielo. g.update(k 0..1) (0 = normales, 1 = heladas)
  function manosFrias(p) { const hs = p.brazos.map(b => b.children.find(c => Math.abs(c.position.y + .5) < 1e-6 && Math.abs(c.position.x) < 1e-6));
    const capas = hs.map(h => { const c = group([0, 0, .012], h); det(F.elipse(.11, .115), 0x8fc4ff, [0, 0, 0], c);
      det(F.estrella(6, .05, .024), 0xffffff, [-.03, .03, .006], c); det(F.estrella(6, .035, .016), 0xffffff, [.045, -.04, .006], c); return c; });
    return { manos: hs, update(k) { capas.forEach(c => { c.visible = k > .01; c.scale.setScalar(Math.max(.001, k)); }); } }; }
  // PM.chamarra(p, color): chamarra acolchada de cartulina sobre el torso del chibi (cierre, cuello alto y costuras). g.scale para que aparezca.
  function chamarra(p, color = 0x2ec4a6) { const g = group([0, .8, .05], p);   // abierta al frente: deja ver la playera y el logo
    for (const sx of [-1, 1]) { const q = group([0, 0, 0], g); q.scale.x = sx;
      pz(blob([[.2, -.34], [.36, -.33], [.38, -.02], [.34, .26], [.17, .36], [.12, .3], [.2, .12]]), color, [0, 0, 0], q, { tinta: .014, papel: .04 });
      for (const y of [-.18, .02]) linea([[.21, y], [.36, y - .01]], .012, osc(color, .75), q, .016);
      det(blob([[.13, .34], [.2, .4], [.24, .3], [.2, .18], [.15, .24]]), mez(color, 0xffffff, .3), [0, 0, .018], q); linea([[.2, .12], [.2, -.33]], .014, 0xffc83d, q, .018); }
    return g; }
  // ================= BATERÍA CHIBI (18-nov-2026 21:30, short de cargar el celular toda la noche) =================
  // PM.bateria(pos, o, padre): pila de cartulina parada con carita, bracitos y patitas. g.nivel(k 0..1) llena la barra (verde/amarilla/roja);
  //   g.carga(on, t) rayito pulsando adentro; g.calor(k, t) se pone roja, suda y le salen ondas de calor; g.cara(e) 'feliz'|'abierta'|'triste';
  //   g.head (A.parpadea, A.preocupa), g.brazos[0|1].rotation.z (r0). o: {s (escala), nivel, cara}
  function bateria(pos, o = {}, parent = null) { const g = group(pos, parent), s = o.s ?? 1; g.scale.setScalar(s); g.es = s;
    const W = .62, H = 1.0, m = .07, iw = W - 2 * m, ih = H - 2 * m;
    g.brazos = [-1, 1].map(sx => { const b = group([sx * (W / 2 - .02), .02, -.05], g); pz(F.rect(.08, .32, .04), 0x2b2f4a, [0, -.14, 0], b, { tinta: .012, papel: .04 }); pz(F.circ(.065), 0xfff4e4, [0, -.3, .01], b, { tinta: .012, papel: .03 }); b.r0 = sx * .35; b.rotation.z = b.r0; return b; });
    for (const sx of [-1, 1]) { pz(F.rect(.09, .2, .04), 0x2b2f4a, [sx * .13, -H / 2 - .07, -.06], g, { tinta: .012, papel: .04 }); pz(F.elipse(.09, .05), 0x2ec4a6, [sx * .13 + sx * .03, -H / 2 - .17, -.04], g, { tinta: .012, papel: .03 }); }
    pz(F.rect(W * .38, .1, .03), 0x9aa0b4, [0, H / 2 + .04, -.02], g, { tinta: .014, papel: .04 });                       // terminal
    pz(F.rect(W, H, .1), 0x2b2f4a, [0, 0, 0], g, { tinta: .018, papel: .07 });                                              // cuerpo
    det(F.rect(iw, ih, .06), 0xfff4e4, [0, 0, .014], g);                                                                     // hueco
    const relleno = group([0, -ih / 2, .02], g), fills = [0x2ec4a6, 0xffc83d, 0xff5b5b].map(c => { const f = det(F.rect(iw - .02, ih - .02, .05), c, [0, ih / 2, 0], relleno); return f; });
    for (const y of [-.25, 0, .25]) det(F.rect(iw * .9, .018, .01), 0xffffff, [0, y * ih, .03], g);                          // rayitas de nivel
    det(F.elipse(.04, .16), 0xffffff, [-W * .3, H * .22, .032], g, .1);                                                      // brillo
    // calor: capa roja encima del cuerpo, gotitas de sudor y ondas
    const rojo = new THREE.Mesh(new THREE.PlaneGeometry(W - .02, H - .02), new THREE.MeshBasicMaterial({ color: 0xff3b30, transparent: true, opacity: 0, depthWrite: false })); rojo.position.z = .036; g.add(rojo);
    g.rayo = pz(F.rayo(.42), 0xffe14d, [0, -.24, .045], g, { tinta: .012, papel: .03 }); g.rayo.visible = false;
    const h = g.head = group([0, .17, .05], g); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .1, .02, .01], h); det(F.elipse(.04, .07), INK, [0, 0, 0], e); det(F.elipse(.015, .024), 0xffffff, [.011, .028, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .1, .16, .012], h); det(F.rect(.075, .02, .01), INK, [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.05, .028), 0xff8a9a, [sx * .19, -.07, .008], h);
    const bocas = { feliz: det(F.arco(.06, .02, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.04, .01], h), triste: det(F.arco(.05, .02, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -.14, .01], h) };
    { const b = bocas.abierta = group([0, -.1, .01], h); det(blob([[-.065, .022], [.065, .022], [.047, -.036], [0, -.054], [-.047, -.036]]), 0x7a1f30, [0, 0, 0], b); det(F.elipse(.03, .014), 0xff8a9a, [0, -.032, .002], b); }
    g.cara = e => { for (const k in bocas) bocas[k].visible = k === e; };
    const sudor = [-1, 1].map(sx => { const d = pz(F.gota(.13), 0x8fd3ff, [sx * .27, .2, .06], g, { tinta: .01, papel: .025 }); d.sx = sx; return d; });
    const ondas = [-1, 0, 1].map(i => { const pts = []; for (let k = 0; k <= 12; k++) { const y = k / 12 * .32; pts.push([Math.sin(k / 12 * Math.PI * 2) * .035, y]); }
      const w = group([i * .2, H / 2 + .16, .02], g); det(tubo(pts, .022, .022), 0xff8a3d, [0, 0, 0], w); w.i = i; return w; });
    let kCal = 0;
    g.nivel = k => { k = Math.max(.001, Math.min(1, k)); relleno.scale.y = k; const c = k > .3 ? 0 : k > .12 ? 1 : 2; fills.forEach((f, i) => f.visible = i === c); };
    g.carga = (on, t = 0) => { g.rayo.visible = !!on; if (on) g.rayo.scale.setScalar(.85 + .15 * Math.abs(Math.sin(t * 6))); };
    g.calor = (k, t = 0) => { kCal = k; rojo.material.opacity = .55 * k;
      sudor.forEach((d, i) => { const f = ((t * .9 + i * .5) % 1); d.visible = k > .2; d.position.y = .22 - f * .35; d.scale.setScalar(Math.max(.001, k * Math.sin(f * Math.PI) * 1.1)); });
      ondas.forEach(w => { const f = ((t * .8 + (w.i + 1) / 3) % 1); w.visible = k > .05; w.position.y = H / 2 + .14 + f * .25; w.scale.setScalar(Math.max(.001, k * Math.sin(f * Math.PI))); w.rotation.z = Math.sin(t * 5 + w.i) * .12; }); };
    g.nivel(o.nivel ?? .6); g.cara(o.cara ?? 'feliz'); g.calor(0); return g; }
  // ---- 19-nov 13:30 (la leche que se sube) ----
  // PM.pocillo(pos, o, padre): pocillo de peltre (azul con pintitas blancas, orilla y mango negros) con su hornilla de estufa debajo.
  // El fondo del pocillo queda en y = 0 (la hornilla baja .25: ponlo en y = cocina.topY + .25). o: {w, h, color, liquido, fuego:true, corte:false, nivel}
  // g.fuego(k, t) flamitas (0 apagada); g.espuma(k, t) espuma que sube (k > .65 se derrama por los lados); g.hierve(t, k) burbujitas que revientan libres (agua);
  // g.nata(k) telita arrugada encima; corte:true → se ve por dentro el líquido (hasta nivel·h) y g.vapor(t, k, atrapa) burbujas de vapor que suben del fondo
  // y con atrapa → 1 se quedan juntas bajo la nata. g.topLiq = altura de la superficie.
  function pocillo(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .8, h = o.h ?? w * .68, col = o.color ?? 0x2f6fd6, liq = o.liquido ?? 0xfffaf0, NEG = 0x1f2236;
    const corte = !!o.corte, top = g.topLiq = corte ? (o.nivel ?? .62) * h : h - .005; let sm = 3; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const cuerpo = (ww, hh, y0 = 0) => { const s = new THREE.Shape(); s.moveTo(-ww / 2, y0 + hh); s.lineTo(-ww * .42, y0 + .06); s.quadraticCurveTo(-ww * .41, y0, -ww * .34, y0); s.lineTo(ww * .34, y0); s.quadraticCurveTo(ww * .41, y0, ww * .42, y0 + .06); s.lineTo(ww / 2, y0 + hh); return s; };
    // hornilla
    const fu = group([0, -.08, -.08], g);
    if (o.fuego !== false) { pz(F.rect(w * .75, .12, .03), 0x9aa3b5, [0, -.2, -.1], g, { tinta: .014, papel: .04 }); pz(F.rect(w * 1.15, .045, .02), 0x34313d, [0, -.02, -.02], g, { tinta: .01, papel: .03 });
      for (let i = -2; i <= 2; i++) { const l = pz(F.gota(.2), i & 1 ? 0xffc83d : 0xff8a3d, [i * w * .14, 0, 0], fu, { tinta: .01, papel: .025 }); l.f = i * 1.7; } }
    g.fuego = (k, t = 0) => fu.children.forEach(l => l.scale.set(Math.max(.001, k * (.9 + .15 * Math.sin(t * 11 + l.f))), Math.max(.001, k * (.85 + .25 * Math.sin(t * 13 + l.f * 2))), 1));
    // mango y cuerpo
    const mg = pz(F.rect(w * .5, .075, .03), NEG, [w / 2 + w * .2, h * .82, -.03], g, { tinta: .012, papel: .04 }); mg.rotation.z = .18;
    pz(cuerpo(w, h), col, [0, 0, 0], g, { tinta: .018, papel: .06 });
    if (corte) { det(cuerpo(w - .1, h - .06, .05), osc(col, .55), [0, 0, .014], g);                                                     // pared de adentro
      const lq = group([0, 0, .016], g); det(cuerpo(w * (.44 + .56 * (top / h)) - .1 - .02, top - .05, .05), liq, [0, 0, 0], lq); g.liq = lq; }
    else for (let i = 0; i < 9; i++) { const y = .08 + rnd() * (h - .18), xm = (w * .34 + (w * .16) * (y / h)) - .06; det(F.circ(.012 + rnd() * .012), 0xffffff, [(rnd() * 2 - 1) * xm, y, .014], g); }
    pz(F.rect(w + .06, .055, .03), NEG, [0, h, .02], g, { tinta: .01, papel: false });                                               // orilla
    if (!corte) det(F.elipse(w * .44, .045), liq, [0, h - .03, .035], g);
    // nata
    const na = g.nataG = group([0, top + .01, .04], g); const ptsN = Array.from({ length: 13 }, (_, i) => [-1 + i / 6, Math.sin(i * 2.1) * .012]);
    const anchoS = corte ? w * (.44 + .56 * (top / h)) / 2 - .07 : w * .42; det(tubo(ptsN.map(([x, y]) => [x * anchoS, y]), .035, .035), 0xf3d58f, [0, 0, 0], na);
    for (let i = 0; i < 4; i++) det(F.arco(.03, .01, 0, Math.PI), 0xd9b56a, [(-.6 + i * .4) * anchoS, -.005, .005], na);
    g.nata = (k) => { na.visible = k > .02; na.scale.set(Math.max(.001, k), 1, 1); };
    // espuma: domo de nubecitas + chorros por fuera
    const es = group([0, top, .05], g); const dom = [[-.7, 0], [-.35, 0], [0, 0], [.35, 0], [.7, 0], [-.5, .5], [0, .55], [.5, .5], [-.22, .95], [.22, .95], [0, 1.25]];
    g.puffs = dom.map(([fx, fy], i) => { const c = pz(F.nube(.34 + (i % 3) * .05), liq, [0, 0, .01 * (i % 4)], es, { tinta: .012, papel: .025 }); c.fx = fx; c.fy = fy; c.i = i; return c; });
    g.chorros = [-1, 1].flatMap(sx => [0, 1].map(j => { const a = group([sx * (w / 2 + .02 - j * .07), h, .06], g); const r = pz(F.rect(.075, 1, .035), liq, [0, -.5, 0], a, { tinta: .01, papel: .02 }); const go = pz(F.gota(.16), liq, [0, -1, .01], a, { tinta: .01, papel: .02 }); go.rotation.z = Math.PI; a.r = r; a.go = go; a.j = j; return a; }));
    const ch = pz(F.elipse(w * .62, .06), liq, [0, -.02, .12], g, { tinta: .01, papel: .02 });   // charco en la estufa
    g.espuma = (k, t = 0) => { const hf = .5 * w, kd = cl01((k - .65) / .35);
      g.puffs.forEach(c => { const on = cl01(k * 2.2 - c.fy * .6); c.visible = on > .01; c.position.set(c.fx * w * .42 * (1 + .25 * kd), c.fy * hf * k + Math.sin(t * 5 + c.i) * .01, c.position.z); c.scale.setScalar(Math.max(.001, on * (.9 + .06 * Math.sin(t * 7 + c.i * 1.3)))); });
      g.chorros.forEach(a => { const L = Math.max(.001, kd * (h + .1 - a.j * .25)); a.visible = kd > .01; a.r.scale.y = L; a.r.position.y = -L / 2; a.go.position.y = -L; a.go.scale.setScalar(Math.max(.001, Math.min(1, kd * 3))); }); ch.visible = kd > .4; ch.scale.set(Math.max(.001, cl01((kd - .4) / .6)), 1, 1); };
    // burbujitas de agua que suben y revientan libres
    const bb = Array.from({ length: 6 }, (_, i) => { const b = pz(F.circ(.035), 0xdff3ff, [0, 0, .06], g, { tinta: .008, papel: false }); b.i = i; b.x = (i / 5 - .5) * w * .7; return b; });
    g.hierve = (t, k = 1) => bb.forEach(b => { const q = (t * 1.6 + b.i * .37) % 1; b.visible = k > .02; b.position.set(b.x + Math.sin(t * 4 + b.i) * .02, top + .02 + q * .16, .06); b.scale.setScalar(Math.max(.001, k * (q < .8 ? .6 + q * .6 : (1 - q) * 5 * 1.08))); });
    // vapor por dentro (corte)
    const vb = corte ? Array.from({ length: 10 }, (_, i) => { const b = pz(F.circ(.06), 0x7cc8ff, [0, 0, .03], g, { tinta: .012, papel: false }); b.i = i; b.x = ((i * .618) % 1 - .5) * (w * .62); b.cx = (i / 9 - .5) * (w * .7); b.cy = top - .075 - (i % 2) * .11; return b; }) : [];
    g.vapor = (t, k = 1, atrapa = 0) => vb.forEach(b => { const q = (t * .9 + b.i * .1) % 1, e = atrapa * atrapa * (3 - 2 * atrapa); b.visible = k > .02;
      const fy = .1 + q * (top - .14), fx = b.x + Math.sin(t * 5 + b.i) * .025; b.position.set(fx + (b.cx - fx) * e, fy + (b.cy + Math.sin(t * 6 + b.i) * .01 - fy) * e, .03 + .002 * b.i); b.scale.setScalar(Math.max(.001, k * (.7 + .3 * q + .35 * e))); });
    g.fuego(o.k ?? 1); g.espuma(0); g.hierve(0, 0); g.nata(0); g.vapor(0, 0); return g; }
  // ---- fiesta (19-nov-2026 18:00, Día del Hombre) ----
  // PM.confeti(o): papelitos de colores. g.lluvia(t, k): caen girando y bamboleando en todo el cuadro (k 0..1 los muestra).
  // g.estalla(t, t0, [x, y]): salen disparados desde un punto y caen con gravedad. o: {n, x0, x1, y0, y1, z, colores, s}
  function confeti(o = {}) { const g = group([0, 0, o.z ?? .9]), n = o.n ?? 26, x0 = o.x0 ?? -1.6, x1 = o.x1 ?? 1.6, y0 = o.y0 ?? -.2, y1 = o.y1 ?? 3.0, s = o.s ?? 1;
    const cols = o.colores ?? [0xff6b5b, 0xffc83d, 0x2ec4a6, 0x7b5cff, 0x3d6bff, 0xff8fc0]; let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.ps = Array.from({ length: n }, (_, i) => { const forma = i % 3 === 0 ? F.circ(.035 * s) : F.rect(.05 * s, .085 * s, .01);
      const q = pz(forma, cols[i % cols.length], [0, -9, 0], g, { tinta: .006, papel: false }); q.fx = rnd(); q.fv = .5 + rnd() * .5; q.ff = rnd() * 6.28; q.ang = rnd() * 6.28; q.vel = 1.2 + rnd() * 1.4; q.giro = (rnd() - .5) * 14; return q; });
    g.lluvia = (t, k = 1) => g.ps.forEach(q => { const f = ((t * .32 * q.fv + q.fx * 7.3) % 1); q.visible = k > .02; q.position.set(x0 + q.fx * (x1 - x0) + Math.sin(t * 2 + q.ff) * .08, y1 - f * (y1 - y0), 0);
      q.rotation.z = t * q.giro * .4 + q.ff; q.scale.set(Math.max(.05, Math.abs(Math.cos(t * 5 * q.fv + q.ff))) * k, k, 1); });
    g.estalla = (t, t0, c = [0, 1.5]) => { const d = t - t0; g.ps.forEach(q => { q.visible = d > 0 && d < 3.2; if (!q.visible) return;
      const vx = Math.cos(q.ang) * q.vel * .8, vy = Math.abs(Math.sin(q.ang)) * q.vel + .6, dd = Math.min(d, 2.6);
      q.position.set(c[0] + vx * dd * (1 - Math.min(1, dd) * .35) + Math.sin(t * 3 + q.ff) * .04 * dd, c[1] + vy * dd - 1.6 * dd * dd, 0);
      q.rotation.z = d * q.giro + q.ff; q.scale.set(Math.max(.05, Math.abs(Math.cos(d * 7 * q.fv + q.ff))), 1, 1); }); };
    g.lluvia(0, 0); return g; }
  // PM.pastel(pos, o, padre): pastel de cumpleaños de cartulina (2 pisos, betún que escurre, chispas y velitas con flamita).
  // g.update(t, sopla 0..1): flamitas que titilan (sopla = 1 las apaga). g.topY = altura de las velitas. o: {w, color, betun, velas}
  function pastel(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .9, col = o.color ?? 0xf4b6c8, bet = o.betun ?? 0xfff6e0, nv = o.velas ?? 3;
    const h1 = w * .34, w2 = w * .66, h2 = w * .28;
    pz(F.elipse(w * .62, .05), 0xd9dde6, [0, .02, -.02], g, { tinta: .012, papel: .04 });                                                          // plato
    pz(F.rect(w, h1, .04), col, [0, .04 + h1 / 2, 0], g, { tinta: .016, papel: .06 });
    pz(F.rect(w2, h2, .04), osc(col, .93), [0, .04 + h1 + h2 / 2, .01], g, { tinta: .016, papel: .06 });
    const drip = (y, ww, z) => { const pts = [[-ww / 2, .03]]; const k = 7; for (let i = 0; i <= k; i++) { const x = -ww / 2 + i * ww / k; pts.push([x, i % 2 ? -.07 - (i % 3) * .02 : -.025]); } pts.push([ww / 2, .03]); pz(blob(pts), bet, [0, y, z], g, { tinta: .01, papel: false }); };
    drip(.04 + h1 - .02, w + .02, .03); drip(.04 + h1 + h2 - .02, w2 + .02, .04);
    const cs = [0xff6b5b, 0x2ec4a6, 0x7b5cff, 0xffc83d]; for (let i = 0; i < 9; i++) det(F.rect(.05, .016, .01), cs[i % 4], [-w * .4 + i * w * .1, .04 + h1 * (.25 + (i % 2) * .25), .03], g, i * .9);
    g.topY = .04 + h1 + h2 + .2; const top = .04 + h1 + h2;
    g.velas = Array.from({ length: nv }, (_, i) => { const x = (i - (nv - 1) / 2) * w2 * .32; const v = group([x, top, .02], g);
      pz(F.rect(.045, .18, .01), [0x3d6bff, 0xffc83d, 0x2ec4a6][i % 3], [0, .09, 0], v, { tinta: .01, papel: .03 });
      for (const yy of [.05, .11]) det(F.rect(.045, .015, .01), 0xffffff, [0, yy, .012], v, .3);
      const fl = group([0, .23, .01], v); pz(blob([[0, .08], [.035, .01], [.025, -.03], [0, -.04], [-.025, -.03], [-.035, .01]]), 0xffb020, [0, 0, 0], fl, { tinta: .008, papel: false });
      det(F.elipse(.012, .022), 0xfff3a0, [0, -.005, .012], fl); v.fl = fl; v.i = i; return v; });
    g.update = (t, sopla = 0) => g.velas.forEach(v => { const k = Math.max(.001, 1 - sopla); v.fl.scale.set(k * (1 + Math.sin(t * 17 + v.i) * .08), k * (1 + Math.sin(t * 13 + v.i * 2) * .14), 1); v.fl.rotation.z = Math.sin(t * 9 + v.i) * .12 + sopla * .5; });
    g.update(0); return g; }

  // ================= MICROONDAS Y MÓDEM (19-nov-2026 21:30, short del microondas que tumba el wifi) =================
  // PM.microondas(pos, o, padre): horno de cartulina de frente (el fondo queda en y = 0). Puerta con ventanita y REJILLA de puntitos, plato que gira,
  // panel con reloj digital y botones. g.update(t, on): con on = 1 la ventanita brilla amarilla y el plato da vueltas; g.puerta = grupo de la ventanita
  // (centro en g.vent = [x, y] local, tamaño g.ventW × g.ventH) para poner ondas encima. o: {w, color}
  function microondas(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.3, H = W * .6, col = o.color ?? 0xe9eef5;
    pz(F.rect(W, H, .06), col, [0, H / 2, 0], g, { tinta: .018, papel: .06 });
    const vw = W * .58, vh = H * .66, vx = -W * .14, vy = H * .5; g.vent = [vx, vy]; g.ventW = vw; g.ventH = vh;
    const pu = group([vx, vy, .016], g); g.puerta = pu;
    pz(F.rect(vw + .08, vh + .08, .04), osc(col, .86), [0, 0, 0], pu, { tinta: .012, papel: false });
    const luz = det(F.rect(vw, vh, .03), 0x3a3f5c, [0, 0, .012], pu);
    const luzM = luz.children[0]; luzM.material = luzM.material.clone(); const cOff = new THREE.Color(0x3a3f5c), cOn = new THREE.Color(0xffe08a);
    const plato = group([0, -vh * .3, .016], pu); det(F.elipse(vw * .32, .04), 0xffffff, [0, 0, 0], plato); const taza = det(F.rect(.16, .17, .03), 0xff6b5b, [0, .1, .004], plato); det(F.arco(.05, .02, -1.5, 1.5), 0xff6b5b, [.09, .1, .003], plato);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) det(F.circ(.012), 0x1f1b2e, [-vw / 2 + (i + .5) * vw / 9, -vh / 2 + (j + .5) * vh / 6, .03], pu);   // rejilla
    det(F.rect(.05, vh * .7, .02), osc(col, .7), [vw / 2 + .07, 0, .02], pu);                                                       // manija
    const px = W * .34; pz(F.rect(W * .24, H * .82, .03), osc(col, .93), [px, H / 2, .016], g, { tinta: .012, papel: false });
    det(F.rect(W * .19, H * .15, .02), 0x1f2b1f, [px, H * .76, .032], g); const dig = [0, 1, 2].map(i => det(F.rect(.03, .05, .005), 0x7dff8a, [px - .06 + i * .06, H * .76, .036], g));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) det(F.circ(.03), [0xff6b5b, 0x2ec4a6, 0xffc83d][i], [px - .045 + j * .09, H * .5 - i * .1, .034], g);
    for (const sx of [-1, 1]) det(F.rect(.1, .05, .02), 0x2b2f4a, [sx * W * .38, -.02, -.01], g);
    sombraPiso(g, W * .5);
    g.update = (t, on = 0) => { luzM.material.color.copy(cOff).lerp(cOn, on); plato.position.x = Math.sin(t * 2.2) * vw * .18 * (on > .1 ? 1 : 0);
      taza.scale.x = on > .1 ? .75 + .25 * Math.abs(Math.cos(t * 2.2)) : 1; dig.forEach((d, i) => d.visible = on < .1 || Math.sin(t * 6 + i) > -.6); };
    g.update(0, 0); return g; }
  // PM.modem(pos, o, padre): módem/router de cartulina con dos antenas y foquitos. g.senal(n 0..3): arcos de wifi encima (0 = sin señal, con tache);
  // g.update(t, falla 0..1): foquitos parpadean (con falla, el foquito de señal se pone rojo y los arcos tiemblan). o: {w, color}
  function modem(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .9, H = W * .32, col = o.color ?? 0x2b2f4a;
    for (const sx of [-1, 1]) { const a = group([sx * W * .36, H, -.02], g); a.rotation.z = -sx * .18; pz(F.rect(.06, W * .5, .03), col, [0, W * .25, 0], a, { tinta: .01, papel: .04 }); }
    pz(F.rect(W, H, .06), col, [0, H / 2, 0], g, { tinta: .016, papel: .06 }); det(F.rect(W * .9, .02, .01), 0xffffff, [0, H * .78, .02], g);
    const leds = [0, 1, 2, 3].map(i => { const l = det(F.circ(.032), 0x7dff8a, [-W * .3 + i * W * .2, H * .4, .03], g); l.m = l.children[0]; l.m.material = l.m.material.clone(); return l; });
    const wf = group([0, H + W * .14, .02], g); g.wifi = wf; det(F.circ(.045), 0x2ec4a6, [0, 0, 0], wf);
    const arcos = [1, 2, 3].map(i => { const a = pz(F.arco(.08 + i * .085, .045, Math.PI * .25, Math.PI * .75), 0x2ec4a6, [0, 0, 0], wf, { tinta: .01, papel: .035 }); return a; });
    const tache = marca([.24, .1, .04], false, .35, wf); sombraPiso(g, W * .5);
    let nS = 3; g.senal = n => { nS = n; arcos.forEach((a, i) => a.visible = i < n); tache.visible = n === 0; };
    const ok = new THREE.Color(0x7dff8a), mal = new THREE.Color(0xff5b5b);
    g.update = (t, falla = 0) => { leds.forEach((l, i) => { l.visible = Math.sin(t * (9 + i * 3) + i * 2) > -.5; l.m.material.color.copy(ok).lerp(mal, i === 0 ? falla : 0); });
      wf.position.x = falla * Math.sin(t * 40) * .03; wf.rotation.z = falla * Math.sin(t * 31) * .08; };
    g.senal(3); g.update(0); return g; }
  // ---- gorro y ondas de calor (20-nov-2026 13:30, short del calor por la cabeza) ----
  // PM.gorro(pos, color, o, padre): gorro de estambre (cúpula tejida, doblez con resorte y pompón). Sobre un chibi: PM.gorro([0, 0, .05], col, {}, p.head)
  // (tapa el copete y deja libres cejas y ojos); en la mano: de hijo de p.brazos[i] en [0, -.6, .06] con scale ~.5. o: {color2 (doblez), pompon}
  function gorro(pos, color = 0xff6b5b, o = {}, parent = null) { const g = group(pos, parent), c2 = o.color2 ?? osc(color, .8), pom = o.pompon ?? 0xfffdf6;
    pz(F.circ(.14), pom, [0, .86, -.01], g, { tinta: .014, papel: .05 }); det(F.elipse(.05, .035), osc(pom, .88), [.04, .82, .006], g);
    pz(blob([[-.55, .26], [-.53, .48], [-.4, .68], [-.18, .79], [.05, .81], [.28, .77], [.46, .64], [.55, .45], [.56, .26]]), color, [0, 0, 0], g, { tinta: .016, papel: .06 });
    for (const [y, w] of [[.42, .42], [.56, .36], [.68, .24]]) for (let x = -w; x <= w + 1e-6; x += .12) linea([[x - .03, y + .03], [x, y], [x + .03, y + .03]], .014, osc(color, .78), g, .016);   // puntos tejidos
    linea([[-.36, .6], [-.16, .71], [.04, .73]], .024, mez(color, 0xffffff, .4), g, .018);                                                                                             // brillo
    const d = pz(F.rect(1.16, .17, .06), c2, [0, .27, .03], g, { tinta: .014, papel: .05 }); for (let x = -.5; x <= .5 + 1e-6; x += .1) det(F.rect(.022, .13, .008), osc(c2, .8), [x, 0, .016], d);   // doblez con resorte
    return g; }
  // PM.ondasCalor(pos, padre, o): tres rayitas onduladas de calor que suben y se desvanecen (calor que se escapa, comida caliente, fiebre).
  // Suben hacia +y local: rota el grupo para cambiar la dirección. g.update(t, k 0..1 intensidad). o: {n, color, largo, sep, grosor}
  function ondasCalor(pos, parent = null, o = {}) { const g = group(pos, parent), n = o.n ?? 3, L = o.largo ?? .4, sep = o.sep ?? .14, gr = o.grosor ?? .045, col = o.color ?? 0xff5b4d;
    const pts = []; for (let i = 0; i <= 24; i++) { const y = L * i / 24; pts.push([Math.sin(y / L * Math.PI * 2) * L * .14, y]); }
    const os = []; for (let i = 0; i < n; i++) { const w = group([(i - (n - 1) / 2) * sep, 0, 0], g); pz(tubo(pts, gr, gr * .6), col, [0, -L / 2, 0], w, { tinta: .012, papel: .035 }); w.f = i / n + (i % 2) * .17; os.push(w); }
    g.update = (t, k = 1) => { os.forEach(w => { const ph = (t * .9 + w.f) % 1; const s = Math.sin(ph * Math.PI) * k; w.scale.setScalar(Math.max(.001, s)); w.position.y = ph * L * .7; w.rotation.z = Math.sin(t * 5 + w.f * 9) * .08; }); g.visible = k > .01; };
    g.update(0, 1); return g; }
  // ---- 20-nov 18:00 (cosquillas) ----
  // PM.pluma(pos, o, padre): pluma de cartulina (raquis curvo, barbas con rayitas y punta esponjada). Mira hacia arriba; la punta
  // (lo que hace cosquillas) queda en y ≈ +L. g.cosquillea(t, k): se menea rápido de lado a lado (k 0..1). o: {color, largo}
  function pluma(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xff6b9b, L = o.largo ?? .9;
    const v = g.vela = group([0, 0, 0], g);
    pz(blob([[0, L * .18], [-L * .2, L * .38], [-L * .24, L * .62], [-L * .14, L * .88], [0, L], [L * .14, L * .86], [L * .22, L * .6], [L * .17, L * .36]]), col, [0, 0, 0], v, { tinta: .016, papel: .05 });
    det(blob([[0, L * .22], [L * .15, L * .38], [L * .2, L * .6], [L * .12, L * .84], [0, L * .96]]), osc(col, .85), [0, 0, .014], v);
    for (let i = 0; i < 5; i++) { const y = L * (.32 + i * .13); det(tubo([[0, y], [-L * .18, y + L * .1]], .012, .012), mez(col, 0xffffff, .5), [0, 0, .016], v); det(tubo([[0, y], [L * .16, y + L * .09]], .012, .012), mez(col, 0xffffff, .5), [0, 0, .016], v); }
    for (const [x, y] of [[-L * .12, L * .2], [L * .1, L * .17], [-L * .2, L * .3]]) det(F.circ(L * .045), mez(col, 0xffffff, .35), [x, y, .012], v);
    det(tubo([[0, -L * .05], [.01, L * .3], [0, L * .6], [-.02, L * .97]], .028, .016), 0xfff6e0, [0, 0, .02], g);
    g.cosquillea = (t, k = 1) => { g.rotation.z = (g.r0 ??= g.rotation.z) + Math.sin(t * 28) * .32 * k; v.scale.x = 1 + Math.sin(t * 28 + 1) * .08 * k; };
    return g; }
  // ================= VIBRACIÓN FANTASMA (20-nov 21:30) =================
  // PM.zumbido(pos, o, padre): rayitas de vibración de cartulina a los dos lados (celular que vibra, despertador, algo que zumba).
  //   g.update(t, on 0..1): tiemblan y parpadean (on 0 = ocultas). o: {color, r (separación del centro), alto}
  function zumbido(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xffc83d, r = o.r ?? .3, al = o.alto ?? .32;
    const lados = [-1, 1].map(sx => { const l = group([sx * r, 0, 0], g);
      [0, 1].forEach(i => pz(tubo([[0, -al / 2 + i * .04], [sx * .05, -al / 6], [0, al / 6], [sx * .05, al / 2 - i * .04]].map(([x, y]) => [x + sx * i * .09, y * (1 - i * .25)]), .03, .03), col, [0, 0, 0], l, { tinta: .01, papel: .03 }));
      l.sx = sx; return l; });
    g.update = (t, on = 1) => { g.visible = on > .01; const k = Math.max(.001, on), f = Math.sin(t * 40) > -.3 ? 1 : .6;
      lados.forEach(l => { l.position.x = l.sx * (r + Math.sin(t * 50) * .025); l.scale.setScalar(k * f); }); };
    g.update(0, 0); return g; }
  // PM.personitas(pos, n, o): fila(s) de muñequitos-ícono de cartulina para estadísticas ("9 de cada 10").
  //   g.marca(k): los primeros k se pintan de color (o.color) y brincan; los demás quedan grises. o: {porFila, sep, s, color, gris}
  function personitas(pos, n = 10, o = {}) { const g = group(pos), pf = o.porFila ?? 5, sep = o.sep ?? .38, s = o.s ?? 1, col = o.color ?? 0xffc83d, gr = o.gris ?? 0xc9c3b8;
    const fs = [], m = [];
    for (let i = 0; i < n; i++) { const c = i % pf, f = Math.floor(i / pf), nf = Math.ceil(n / pf);
      const q = group([(c - (pf - 1) / 2) * sep, ((nf - 1) / 2 - f) * sep * 1.35, 0], g); q.scale.setScalar(s);
      const a = pz(F.circ(.065), gr, [0, .11, 0], q, { tinta: .01, papel: .03 }), b = pz(blob([[-.11, -.13], [-.1, -.04], [-.05, .02], [.05, .02], [.1, -.04], [.11, -.13]]), gr, [0, -.02, 0], q, { tinta: .01, papel: .03 });
      fs.push(q); m.push([a, b]); }
    let ult = -1; g.marca = (k, t = 0) => { const kk = Math.round(k);
      if (kk !== ult) { m.forEach((ps, i) => ps.forEach(p => p.children[0].material = P.M(i < kk ? col : gr))); ult = kk; }
      fs.forEach((q, i) => { q.rotation.z = i < kk ? Math.sin(t * 9 + i) * .12 : 0; }); };
    return g; }
  // ---- 21-nov 13:30 (palomitas) ----
  // PM.palomita(pos, r, padre, o): grano de maíz palomero de cartulina (punta abajo) que REVIENTA en palomita blanca esponjada.
  //   g.revienta(k 0..1): se infla, ¡PUM! (estrellita) y sale la palomita con rebote. g.verCorte(k): corte del grano (almidón crema; mete
  //   PM.vapor(g.corte, {r: r*.5}) para la gotita). g.tiembla(t, k): vibra por la presión. g.ponCara('feliz'|'triste'|'asustada'), g.parpadea(t, fase).
  //   o: {color, cara:false|'feliz'|..., grieta:false}. Alto del grano ≈ 1.6·r, palomita ≈ 2·r de ancho.
  function palomita(pos, r = .3, parent = null, o = {}) { const g = group(pos, parent), s = r * 1.6, col = o.color ?? 0xffb22e;
    const c01 = x => Math.min(1, Math.max(0, x));
    g.grano = group([0, 0, 0], g);
    const gr = pz(F.gota(s), col, [0, 0, 0], g.grano, { tinta: .016, papel: .05 }); gr.rotation.z = Math.PI;
    det(F.elipse(.09 * s, .12 * s), 0xf6e2b0, [0, -.34 * s, .014], g.grano);                              // puntita clara
    det(F.elipse(.06 * s, .13 * s), 0xffe7a8, [-.15 * s, .2 * s, .014], g.grano, -.4);                     // brillo
    g.corte = group([0, 0, .02], g.grano);
    det(F.elipse(.24 * s, .28 * s), 0xfff3d1, [0, .06 * s, 0], g.corte); det(F.elipse(.24 * s, .28 * s), osc(col, .8), [0, .06 * s, -.002], g.corte).scale.setScalar(1.12);
    g.corte.scale.setScalar(.001);
    if (o.grieta) g.grieta = det(tubo([[-.05 * s, .42 * s], [.06 * s, .3 * s], [-.04 * s, .2 * s], [.08 * s, .08 * s], [.0, -.02 * s]], .022 * s, .012 * s), 0x5a3418, [0, 0, .024], g.grano);
    // palomita: nubecita de bolitas blancas con pedacitos de cáscara
    g.pop = group([0, .15 * s, .01], g);
    for (const [x, y, rr] of [[0, 0, .42], [-.38, .12, .3], [.38, .1, .32], [-.16, .4, .3], [.22, .4, .28], [0, -.32, .28], [-.33, -.22, .25], [.32, -.24, .26]])
      pz(F.circ(rr * r), 0xfffaf0, [x * r, y * r, rr * .01], g.pop, { tinta: .014, papel: .05 });
    for (const [x, y, a] of [[-.42, .3, .5], [.45, -.05, -.4], [.1, -.5, 1.2]]) det(F.poly([[-.07 * r, 0], [.08 * r, .03 * r], [.05 * r, -.07 * r]]), col, [x * r, y * r, .03], g.pop, a);
    det(F.elipse(.12 * r, .07 * r), 0xfff2c4, [.12 * r, .16 * r, .03], g.pop);
    g.pop.scale.setScalar(.001);
    g.pum = pz(F.estrella(10, 1.0 * r, .55 * r), 0xffd640, [0, .15 * s, -.05], g, { tinta: .014, papel: .04 }); g.pum.scale.setScalar(.001);
    // carita opcional (sigue al grano y luego a la palomita)
    g.cara = group([0, .04 * s, .05], g); g.cara.visible = !!o.cara; g.bocas = {};
    g.ojos = [-1, 1].map(sx => { const e = det(F.elipse(.055 * s, .075 * s), 0x2a1f2e, [sx * .11 * s, .05 * s, 0], g.cara); det(F.circ(.02 * s), 0xffffff, [-.015 * s, .025 * s, .004], e); return e; });
    g.parpadea = (t, f = 0) => g.ojos.forEach(e => e.scale.y = ((t + f) % 3.2) < .1 ? .12 : 1);
    g.bocas.feliz = det(F.arco(.07 * s, .025 * s, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.02 * s, 0], g.cara);
    g.bocas.triste = det(F.arco(.07 * s, .025 * s, Math.PI * .15, Math.PI * .85), 0x7a1f30, [0, -.14 * s, 0], g.cara);
    g.bocas.asustada = det(F.elipse(.045 * s, .06 * s), 0x7a1f30, [0, -.09 * s, 0], g.cara);
    g.ponCara = e => { for (const k in g.bocas) g.bocas[k].visible = k === e; }; g.ponCara(typeof o.cara === 'string' ? o.cara : 'feliz');
    g.verCorte = k => g.corte.scale.setScalar(Math.max(.001, c01(k)));
    g.tiembla = (t, k) => { g.grano.position.x = Math.sin(t * 55) * .03 * r * 3 * k; g.grano.rotation.z = Math.sin(t * 47) * .05 * k; };
    g.revienta = k => { const a = c01(k / .12), x = c01((k - .1) / .55), b = x - 1;
      g.grano.visible = k < .12; g.grano.scale.set(1 + .18 * a, 1 + .12 * a, 1);
      g.pop.scale.setScalar(k <= .1 ? .001 : Math.max(.001, 1 + 2.70158 * b * b * b + 1.70158 * b * b));
      const q = c01((k - .06) / .4); g.pum.visible = k > .06 && q < 1; g.pum.scale.setScalar(Math.max(.001, (.3 + 1.3 * q) * (q < .6 ? 1 : 1 - (q - .6) / .4))); g.pum.rotation.z = q * .6;
      g.cara.position.y = (k > .1 ? .28 : .04) * s; };
    g.revienta(0); return g; }
  // ================= SUÉTER TEJIDO (21-nov-2026 18:00, short de por qué pica la lana) =================
  // PM.sueter(p, color, o): suéter/cárdigan de estambre sobre un chibi (abierto al frente: deja ver la playera y el logo), puntos tejidos en "v",
  //   resorte abajo y en puños, botones y mangas tejidas en los brazos. o: {fino:false (merino liso, sin pelusa), botones, color2}
  //   g.pelusa(t, k 0..1): pelitos gruesos que se paran en la orilla y tiemblan (lana que pica). g.quita(k 0..1): se lo quita (sale volando hacia arriba).
  function sueter(p, color = 0xd9534f, o = {}) { const g = group([0, .8, .055], p), c2 = o.color2 ?? osc(color, .74), fino = !!o.fino, pel = [];
    let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.cuerpo = group([0, 0, 0], g);
    for (const sx of [-1, 1]) { const q = group([0, 0, 0], g.cuerpo); q.scale.x = sx;
      pz(blob([[.11, -.36], [.37, -.35], [.39, -.02], [.35, .27], [.16, .37], [.11, .3], [.17, .1]]), color, [0, 0, 0], q, { tinta: .014, papel: .05 });
      if (!fino) for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { const x = .2 + c * .065 + (r & 1) * .02, y = -.22 + r * .1; if (x > .35 - (y > .15 ? .05 : 0)) continue;
        linea([[x - .022, y + .02], [x, y - .012], [x + .022, y + .02]], .011, c2, q, .018); }
      else for (const y of [-.2, -.05, .1]) linea([[.18, y], [.35, y]], .008, mez(color, 0xffffff, .18), q, .018);
      pz(F.rect(.27, .07, .02), c2, [.25, -.34, .02], q, { tinta: .01, papel: false });                                         // resorte de abajo
      for (let i = 0; i < 5; i++) det(F.rect(.012, .055, .005), osc(color, .55), [.14 + i * .055, -.34, .034], q);
      linea([[.13, -.36], [.16, .32]], .03, c2, q, .022);                                                                       // orilla del frente
      if (sx < 0 || o.botones === false) {} else for (const y of [-.2, -.04, .12]) pz(F.circ(.028), o.boton ?? 0xfff6e0, [.155, y, .03], q, { tinta: .008, papel: false });
      if (!fino) for (let i = 0; i < 9; i++) { const a = i / 8, x = lerp(.38, .3, a) + rnd() * .02, y = lerp(-.3, .3, a);   // pelusa en la orilla de afuera
        const f = group([x, y, .012], q); f.rotation.z = -.3 + rnd() * .6 - Math.PI / 2 * .0;
        pz(tubo([[0, 0], [.05, .01], [.1, -.005]], .014, .006), mez(color, 0xffffff, .25), [0, 0, 0], f, { tinta: .006, papel: false }); f.f = rnd() * 6; pel.push(f); } }
    g.mangas = p.brazos.map((b, i) => { const m = group([0, 0, .03], b);
      pz(capsula(.4, .2, .19), color, [0, .02, 0], m, { tinta: .014, papel: .05 });
      pz(F.rect(.2, .07, .02), c2, [0, -.39, .01], m, { tinta: .01, papel: false });                                          // puño
      if (!fino) { for (const y of [-.1, -.22]) linea([[-.04, y + .02], [0, y - .01], [.04, y + .02]], .011, c2, m, .02);
        for (let j = 0; j < 4; j++) { const f = group([(j & 1 ? 1 : -1) * .1, -.06 - j * .08, .01], m); f.rotation.z = (j & 1 ? 0 : Math.PI) + (rnd() - .5) * .5;
          pz(tubo([[0, 0], [.045, .01], [.09, -.004]], .013, .006), mez(color, 0xffffff, .25), [0, 0, 0], f, { tinta: .006, papel: false }); f.f = rnd() * 6; pel.push(f); } }
      return m; });
    g.pelusa = (t, k = 1) => pel.forEach(f => { f.visible = k > .02; f.scale.set(Math.max(.001, k) * (1 + .25 * Math.sin(t * 30 + f.f)), Math.max(.001, k), 1); });
    g.pelusa(0, fino ? 0 : .5);
    g.quita = k => { const e = cl01(k); g.cuerpo.visible = e < 1; g.cuerpo.position.set(e * .6, e * e * 4.2 + e * .6, .1 * e); g.cuerpo.rotation.z = e * 1.4; g.cuerpo.scale.setScalar(Math.max(.001, 1 - .3 * e));
      g.mangas.forEach(m => m.scale.set(1, Math.max(.001, 1 - cl01(k * 3)), 1)); };
    return g; }
  // ================= RAYO DE LUZ (21-nov-2026 21:30, short del cielo azul) =================
  // PM.rayoLuz(pos, o, padre): rayo de luz blanca de cartulina que viaja hacia +x local (rota el grupo) y se ABRE en un abanico de colores
  //   con pelotitas de cada color que viajan por su banda. g.update(t, abre 0..1, rebota = [índices], k 0..1): las pelotitas de los colores
  //   en "rebota" chocan a la mitad y salen disparadas hacia todos lados (dispersión) y su banda se acorta. g.cols = colores.
  //   o: {largo 2.4, ancho .13, abreEn (fracción .4), abanico .5 rad, colores [rojo, naranja, amarillo, verde, azul, violeta], bolitas 2, vel .55}
  function rayoLuz(pos, o = {}, parent = null) { const g = group(pos, parent), L = o.largo ?? 2.4, an = o.ancho ?? .13, xs = L * (o.abreEn ?? .4), Lb = L - xs, ab = o.abanico ?? .5;
    const cols = g.cols = o.colores ?? [0xff4d5e, 0xff9a3d, 0xffd640, 0x2ec4a6, 0x3d7bff, 0x9b5cff], n = cols.length, m = o.bolitas ?? 2, vel = o.vel ?? .55;
    let sm = 13; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647; const c01 = x => Math.min(1, Math.max(0, x));
    pz(F.rect(xs + an * .3, an, an * .45), 0xfffbe8, [xs / 2, 0, 0], g, { tinta: .012, papel: .04 });
    det(F.rect(xs * .8, an * .22, an * .1), 0xffffff, [xs * .45, an * .18, .016], g);
    const ang = i => n > 1 ? ab * (.5 - i / (n - 1)) : 0;
    g.bandas = cols.map((c, i) => { const b = group([xs, 0, .006 + i * .003], g); b.rotation.z = ang(i); const k = group([0, 0, 0], b);
      pz(F.rect(Lb, an * .5, an * .2), c, [Lb / 2, 0, 0], k, { tinta: .01, papel: .03 }); k.scale.x = .001; b.k = k; return b; });
    g.bolas = []; cols.forEach((c, i) => { for (let j = 0; j < m; j++) { const b = pz(F.circ(an * .42), c, [0, 0, .05], g, { tinta: .01, papel: .03 });
      det(F.circ(an * .13), 0xffffff, [-an * .12, an * .12, .016], b); b.i = i; b.f = (j + i * .37 / n) / m; b.a = rnd() * Math.PI * 2; b.v = .7 + rnd() * .5; b.visible = false; g.bolas.push(b); } });
    g.update = (t, abre = 1, rebota = [], kr = 1) => {
      g.bandas.forEach((b, i) => { const r = rebota.includes(i) ? 1 - .62 * c01(kr) : 1; b.k.scale.x = Math.max(.001, c01(abre) * r); });
      g.bolas.forEach(b => { const u = ((t * vel + b.f) % 1 + 1) % 1, a0 = ang(b.i); b.visible = abre > .6;
        const rb = rebota.includes(b.i) && kr > .02, u0 = .38;
        if (!rb || u < u0) { const d = u * Lb; b.position.set(xs + Math.cos(a0) * d, Math.sin(a0) * d, .05); b.scale.setScalar(1); }
        else { const d0 = u0 * Lb, q = (u - u0) / (1 - u0), d = q * Lb * .75 * b.v, aa = b.a + Math.floor(t * vel + b.f) * 2.39;
          b.position.set(xs + Math.cos(a0) * d0 + Math.cos(aa) * d, Math.sin(a0) * d0 + Math.sin(aa) * d, .05); b.scale.setScalar(Math.max(.001, q < .8 ? 1 : (1 - q) / .2)); } }); };
    g.update(0, 0); return g; }
  // ================= BOTELLA / LATA DE REFRESCO (22-nov-2026 13:30, short del refresco agitado) =================
  // PM.botellaRefresco(pos, o, padre): refresco de cartulina, fondo en y = 0, g.H = alto. o.tipo 'botella' (vidrio verde con refresco oscuro,
  //   burbujitas visibles y corcholata en g.tapa) o 'lata' (lata con anillo en g.tapa). g.update(t, {agita, burb, crece, abre, espuma, chorro}) (0..1):
  //   agita = se sacude (rayitas aparte con PM.zumbido); burb = cuántas burbujitas pegadas a las paredes aparecen; crece = se inflan y suben;
  //   abre = la corcholata sale volando / el anillo se levanta; espuma = la espuma sube por dentro hasta el pico; chorro = géiser de espuma
  //   con gotitas que salen por arriba (g.altoChorro). o: {tipo, h 1.2, color (etiqueta), liquido, vidrio, tapa, n (burbujas), alto (chorro)}
  function botellaRefresco(pos, o = {}, parent = null) { const g = group(pos, parent), H = g.H = o.h ?? 1.2, lata = o.tipo === 'lata';
    const c01 = x => Math.min(1, Math.max(0, x)), ETQ = o.color ?? 0xff4d5e, LIQ = o.liquido ?? 0x6e3418, ESP = 0xfff3dc;
    const hw = lata ? H * .28 : H * .18, nw = lata ? hw * .5 : hw * .36, boca = lata ? H * .97 : H * .95;
    g.in = group([0, H * .5, 0], g); const b = group([0, -H * .5, 0], g.in);
    // espuma que sube por dentro (detrás del vidrio en la lata; dentro del vidrio en la botella)
    g.esp = group([0, H * .5, lata ? -.02 : .024], b);
    pz(blob([[-hw * .8, 0], [hw * .8, 0], [hw * .8, H * .05], [nw * .95, H * .28], [nw * .95, H * .45], [0, H * .49], [-nw * .95, H * .45], [-nw * .95, H * .28], [-hw * .8, H * .05]]), ESP, [0, 0, 0], g.esp, { tinta: .01, papel: false });
    g.esp.scale.y = .001; g.esp.visible = false;
    if (!lata) {
      pz(blob([[-hw * .92, 0], [0, -H * .012], [hw * .92, 0], [hw, H * .06], [hw, H * .3], [hw, H * .55], [nw * 1.15, H * .8], [nw, H * .88], [nw, boca], [-nw, boca], [-nw, H * .88], [-nw * 1.15, H * .8], [-hw, H * .55], [-hw, H * .3], [-hw, H * .06]]),
        o.vidrio ?? 0xc6ecd9, [0, 0, 0], b, { tinta: .016, papel: .05 });
      det(blob([[-hw * .8, H * .04], [hw * .8, H * .04], [hw * .84, H * .12], [hw * .84, H * .54], [nw * .95, H * .76], [-nw * .95, H * .76], [-hw * .84, H * .54], [-hw * .84, H * .12]]), LIQ, [0, 0, .016], b);
      det(F.elipse(nw * .95, H * .022), 0xe9c89a, [0, H * .755, .02], b);
      for (const [x, y] of [[-.4, .2], [.35, .33], [-.2, .45], [.5, .48], [.1, .12]]) det(F.circ(H * .008), 0xb8754a, [x * hw, y * H, .021], b);
      det(F.rect(hw * .12, H * .36, hw * .06), 0xffffff, [-hw * .62, H * .3, .045], b);
      det(F.rect(hw * .07, H * .12, hw * .03), 0xffffff, [-nw * .55, H * .85, .045], b);
    } else {
      pz(F.rect(hw * 2, H * .92, hw * .25), ETQ, [0, H * .48, 0], b, { tinta: .016, papel: .05 });
      det(F.rect(hw * 1.8, H * .05, H * .02), 0xd7dce4, [0, H * .955, .016], b); det(F.rect(hw * 1.8, H * .045, H * .02), 0xd7dce4, [0, H * .02, .016], b);
      det(F.rect(hw * .22, H * .6, hw * .1), 0xffffff, [-hw * .62, H * .48, .02], b);
    }
    // etiqueta con onda blanca
    const ey = lata ? H * .5 : H * .22, eh = lata ? H * .3 : H * .17;
    if (!lata) pz(F.rect(hw * 2.04, eh, eh * .12), ETQ, [0, ey, .05], b, { tinta: .012, papel: false });
    det(tubo([[-hw * .9, ey - eh * .1], [-hw * .4, ey + eh * .22], [hw * .1, ey - eh * .15], [hw * .5, ey + eh * .2], [hw * .9, ey]], eh * .2, eh * .2), 0xffffff, [0, 0, lata ? .02 : .066], b);
    // burbujitas pegadas a las paredes (solo botella)
    let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647, n = lata ? 0 : (o.n ?? 16);
    g.burbs = []; for (let i = 0; i < n; i++) { const pared = i % 3 !== 2, sx = i % 2 ? 1 : -1, r0 = H * (.016 + rnd() * .014);
      const x = pared ? sx * (hw * .84 - r0 * 1.1) : (rnd() - .5) * hw * 1.1, y = H * (.08 + rnd() * .44);
      const q = pz(F.circ(r0), 0xfff8ec, [x, y, .03], b, { tinta: .008, papel: false }); det(F.circ(r0 * .35), 0xffffff, [-r0 * .3, r0 * .3, .014], q);
      q.x0 = x; q.y0 = y; q.v = .6 + rnd() * .8; q.f = rnd() * 6; q.i = i / n; q.visible = false; g.burbs.push(q); }
    // tapa: corcholata o anillo
    g.tapa = group([0, boca, .06], b);
    if (!lata) { pz(F.rect(nw * 2.5, H * .055, H * .01), o.tapa ?? 0xffc83d, [0, H * .022, 0], g.tapa, { tinta: .012, papel: .03 });
      for (let k = -2; k <= 2; k++) det(F.rect(H * .01, H * .03, 0), osc(o.tapa ?? 0xffc83d, .75), [k * nw * .48, H * .018, .012], g.tapa); }
    else { const a = group([hw * .1, 0, .03], g.tapa); g.anillo = a; pz(F.arco(H * .05, H * .02, 0, Math.PI * 2), 0xb9c0cc, [H * .06, H * .01, 0], a, { tinta: .01, papel: false }); }
    // chorro de espuma (géiser) con corona y gotitas
    const L = g.altoChorro = o.alto ?? H * .9; g.ch = group([0, boca, .05], b); const col = group([0, 0, 0], g.ch);
    pz(F.rect(nw * (lata ? 2.6 : 2.1), 1, nw * .9), ESP, [0, .5, 0], col, { tinta: .012, papel: .04 }); g.col = col;
    g.corona = group([0, 0, .01], g.ch); for (const [x, y, r] of [[0, 0, .2], [-.15, -.05, .14], [.16, -.04, .15], [-.07, .12, .13], [.09, .11, .12]]) pz(F.circ(r * H * .7), ESP, [x * H * .7, y * H * .7, r * .01], g.corona, { tinta: .012, papel: .04 });
    g.gotas = []; for (let i = 0; i < 9; i++) { const q = pz(F.circ(H * (.022 + rnd() * .02)), i % 3 ? 0xf6dcae : ESP, [0, 0, .02], g.ch, { tinta: .012, papel: .03 }); q.a = (i / 8 - .5) * 2.6; q.f = rnd(); q.v = .7 + rnd() * .6; g.gotas.push(q); }
    g.ch.visible = false;
    g.update = (t, s = {}) => { const ag = c01(s.agita ?? 0), bu = c01(s.burb ?? 0), cr = c01(s.crece ?? 0), ab = c01(s.abre ?? 0), es = c01(s.espuma ?? 0), ch = c01(s.chorro ?? 0);
      g.in.rotation.z = Math.sin(t * 21) * .3 * ag; g.in.position.set(Math.sin(t * 21 + 1) * .05 * ag, H * .5 + Math.abs(Math.sin(t * 21)) * .04 * ag, 0);
      g.burbs.forEach(q => { q.visible = bu > q.i; const k = cr * q.v; q.scale.setScalar(1 + 1.8 * Math.min(1.2, k));
        q.position.set(q.x0 * (1 - .25 * cr) + Math.sin(t * 6 + q.f) * .02 * cr * H, Math.min(H * .72, q.y0 + cr * H * .32 * q.v * (.6 + .4 * ((t * .7 + q.f) % 1))), .03); });
      if (!lata) { g.tapa.visible = ab < 1; g.tapa.position.set(ab * nw * 4, boca + Math.sin(ab * Math.PI) * H * .5 + ab * H * .1, .06); g.tapa.rotation.z = -ab * 5; }
      else g.anillo.rotation.x = -ab * 1.2, g.anillo.position.y = ab * H * .03;
      g.esp.visible = es > .01; g.esp.scale.y = Math.max(.001, es);
      g.ch.visible = ch > .01; const Lk = L * ch; col.scale.y = Math.max(.001, Lk); col.scale.x = 1 + Math.sin(t * 13) * .08 * ch;
      g.corona.position.y = Lk; g.corona.scale.setScalar(Math.max(.001, ease01(ch) * (1 + Math.sin(t * 9) * .06)));
      g.gotas.forEach(q => { const u = (t * .9 * q.v + q.f) % 1, vx = Math.sin(q.a) * H * .7, vy = H * (.9 + q.v * .4);
        q.visible = ch > .35; q.position.set(vx * u, Lk + vy * u - H * 2.4 * u * u, .02); q.scale.setScalar(Math.max(.001, u < .85 ? 1 : (1 - u) / .15)); }); };
    const ease01 = x => 1 - (1 - x) * (1 - x);
    g.update(0); return g; }
  // ================= OJO EN CORTE / DE FRENTE (22-nov-2026 18:00, short de los ojos rojos con flash) =================
  // PM.ojoCorte(pos, o, padre): ojo gigante de cartulina. o.vista 'corte' (default): globo visto de lado, la luz llega por la IZQUIERDA:
  //   córnea, iris arriba/abajo con hueco = pupila, cristalino, fondo del ojo rosa con venitas rojas y nervio óptico atrás.
  //   g.update(t, {pupila 0..1 (abierta), entra 0..1 (rayo de luz que entra hasta el fondo), sale 0..1 (rayo ROJO que regresa a la izquierda), venas 0..1 (laten)})
  //   o.vista 'frente': ojo de frente con párpado, iris café y pupila negra. g.update(t, {pupila, parpado 0..1 (cerrado), rojo 0..1 (pupila brilla roja)})
  //   o: {r .8, iris 0x8a5a3a, largo (rayo antes del ojo, 1.4)}
  function ojoCorte(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.r ?? .8, IR = o.iris ?? 0x8a5a3a, c01 = x => Math.min(1, Math.max(0, x));
    if (o.vista === 'frente') {
      pz(F.elipse(R, R * .72), 0xffffff, [0, 0, 0], g, { tinta: .02, papel: .06 });
      for (const [a, b] of [[.55, .6], [-.6, -.35], [.7, -.3]]) linea([[R * a * .9, R * b * .5], [R * a * .7, R * b * .35], [R * a * .55, R * b * .4]], .012, 0xff9aa8, g, .014);   // venitas del blanco
      det(F.circ(R * .52), INK, [0, 0, .016], g); det(F.circ(R * .49), IR, [0, 0, .02], g); det(F.circ(R * .36), osc(IR, .78), [0, 0, .024], g);
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; det(F.rect(.012, R * .16, 0), osc(IR, .62), [Math.cos(a) * R * .38, Math.sin(a) * R * .38, .027], g, a + Math.PI / 2); }
      const pu = group([0, 0, .03], g); det(F.circ(R * .3), 0x14101e, [0, 0, 0], pu); const rojo = det(F.circ(R * .27), 0xff2b3f, [0, 0, .003], pu); det(F.circ(R * .15), 0xff8a6a, [0, 0, .005], rojo);
      det(F.elipse(R * .1, R * .08), 0xffffff, [R * .16, R * .17, .05], g); det(F.circ(R * .04), 0xffffff, [-R * .16, -R * .15, .05], g);
      const par = group([0, R * .78, .08], g); pz(F.elipse(R * 1.08, R * .8), o.piel ?? 0xe8b48c, [0, R * .8, 0], par, { tinta: .018, papel: false }); par.scale.y = .001;
      for (let i = -3; i <= 3; i++) det(F.rect(.025, R * .16, 0), INK, [i * R * .22, R * .06 - Math.abs(i) * R * .03, .02], par, -i * .18);   // pestañas
      g.pup = pu; g.parpado = par;
      g.update = (t, e = {}) => { const k = e.pupila ?? 1; pu.scale.setScalar(Math.max(.001, .32 + .68 * k)); rojo.visible = (e.rojo ?? 0) > .02; rojo.scale.setScalar(Math.max(.001, e.rojo ?? 0));
        const pc = c01(e.parpado ?? 0); par.scale.y = Math.max(.001, pc); par.position.y = R * .78 - pc * R * .78; par.visible = pc > .01; };
      g.update(0); return g; }
    pz(F.circ(R), 0xffffff, [0, 0, 0], g, { tinta: .02, papel: .06 });
    pz(F.elipse(R * .2, R * .42), 0xd8f2ff, [-R * .9, 0, -.03], g, { tinta: .016, papel: .05 });                                   // córnea
    pz(F.rect(R * .42, R * .2, .04), 0xffd27a, [R * 1.08, -R * .22, -.05], g, { tinta: .016, papel: .05, rot: -.25 });                // nervio óptico
    det(F.circ(R * .93), 0xeef8ff, [0, 0, .014], g);
    det(F.arco(R * .84, R * .14, -1.25, 1.25), 0xff8a96, [0, 0, .018], g);                                                         // fondo del ojo
    const vv = g.venasG = group([0, 0, .03], g); let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) { const a0 = -1.0 + i * .5, pts = []; for (let j = 0; j <= 4; j++) { const a = a0 + (j - 2) * .09 + (rnd() - .5) * .06, rr = R * (.86 - j * .055 + (rnd() - .5) * .03); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
      linea(pts, .02, 0xd41f3a, vv, 0); const m = pts[2]; linea([m, [m[0] - R * .1, m[1] + (rnd() - .5) * R * .14]], .013, 0xd41f3a, vv, 0); }
    const ojoBarra = y0 => { const b = group([-R * .74, y0, .04], g), k = group([0, 0, 0], b); det(F.rect(R * .11, 1, 0), INK, [0, -.5, 0], k); det(F.rect(R * .08, 1, 0), IR, [0, -.5, .003], k); b.k = k; return b; };
    const ia = ojoBarra(R * .66), ib = ojoBarra(-R * .66); ib.rotation.z = Math.PI;                                                    // iris (arriba y abajo)
    det(F.elipse(R * .13, R * .3), INK, [-R * .58, 0, .035], g); det(F.elipse(R * .11, R * .28), 0xbfe6ff, [-R * .58, 0, .038], g);  // cristalino
    const L = o.largo ?? 1.4, x0 = -R - L, xr = R * .76;
    const rayo = (y, col, dir) => { const b = group([dir > 0 ? x0 : xr, y, .06], g), k = group([0, 0, 0], b); det(F.rect(1, .13, 0), INK, [dir * .5, 0, 0], k); det(F.rect(1, .095, 0), col, [dir * .5, 0, .012], k); b.k = k; b.L = xr - x0; b.dir = dir;
      b.bolas = [0, 1, 2].map(i => { const q = det(F.circ(.06), dir > 0 ? 0xffffff : 0xffd0d6, [0, 0, .03], b); q.f = i / 3; return q; }); return b; };
    const rin = rayo(R * .06, 0xfff2a0, 1), rout = rayo(-R * .08, 0xff2b3f, -1);
    g.update = (t, e = {}) => { const gap = R * (.07 + .26 * c01(e.pupila ?? 1)), Lb = R * .66 - gap;
      for (const b of [ia, ib]) b.k.scale.y = Math.max(.001, Lb);
      for (const [b, k] of [[rin, c01(e.entra ?? 0)], [rout, c01(e.sale ?? 0)]]) { b.visible = k > .005; b.k.scale.x = Math.max(.001, k * b.L);
        b.bolas.forEach(q => { const u = ((t * .9 + q.f) % 1) * k; q.position.x = b.dir * u * b.L; q.visible = k > .15; }); }
      const kv = c01(e.venas ?? 0); vv.scale.setScalar(1 + kv * .05 * (1 + Math.sin(t * 9))); };
    g.update(0); return g; }
  // PM.ojosRojos(p): pupilas que brillan rojas en los ojos de un chibi (foto con flash). Regresa f(k 0..1).
  function ojosRojos(p) { const rs = p.head.ojos.map(e => { const r = det(F.elipse(.058, .092), 0xff2b3f, [0, -.005, .004], e); det(F.elipse(.03, .05), 0xff9a7a, [0, -.01, .002], r); det(F.circ(.014), 0xffffff, [.02, .04, .004], r); r.visible = false; return r; });
    return k => rs.forEach(r => { r.visible = k > .02; r.scale.setScalar(Math.max(.001, k)); }); }
  // ================= BALÓN CON GIRO (22-nov-2026 21:30, short del balón que se dobla) =================
  // PM.balonGiro(pos, o, padre): balón de futbol de cartulina (o.tipo 'beis' = pelota de beisbol con costuras rojas).
  //   g.gira(ang): gira el balón (no las flechas); g.flechas: flechas amarillas de giro alrededor (g.flechas.update(t, k, dir));
  //   g.aire: líneas de aire que pasan junto al balón y se van hacia un lado (g.aire.update(t, k, lado 1 = arriba | -1 = abajo));
  //   g.remolinos: espiralitas detrás del balón (balón sin giro: g.remolinos.update(t, k)).
  // PM.curvaBalon(p0, c1, c2, p1, n): puntos de una curva (Bézier cúbica) para trayectorias; PM.estela(pts, o, padre): puntitos de la
  //   trayectoria que se van mostrando: e.update(k) y e.en(k) → [x, y] sobre la curva (k 0..1, por longitud).
  function balonGiro(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .16, beis = o.tipo === 'beis';
    const b = g.bola = group([0, 0, 0], g);
    pz(F.circ(r), 0xffffff, [0, 0, 0], b, { tinta: .014, papel: .045 });
    if (!beis) { const pent = (rr, a0) => { const p = []; for (let i = 0; i < 5; i++) { const a = a0 + i / 5 * Math.PI * 2; p.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return F.poly(p); };
      det(pent(r * .32, Math.PI / 2), 0x23202e, [0, 0, .014], b);
      for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + i / 5 * Math.PI * 2 + Math.PI / 5, d = r * .8;
        det(pent(r * .2, a + Math.PI), 0x23202e, [Math.cos(a) * d, Math.sin(a) * d, .014], b);
        linea([[Math.cos(a - Math.PI / 5) * r * .3, Math.sin(a - Math.PI / 5) * r * .3], [Math.cos(a - Math.PI / 5) * r * .62, Math.sin(a - Math.PI / 5) * r * .62]], r * .04, 0x6b6878, b, .016); } }
    else for (const sx of [-1, 1]) { const pts = []; for (let i = 0; i <= 16; i++) { const a = -1.1 + i / 16 * 2.2; pts.push([sx * (r * 1.25 - Math.cos(a) * r * .75), Math.sin(a) * r * .8]); }
      linea(pts, r * .05, 0xe2323f, b, .016); for (let i = 1; i < 16; i += 2) { const [x, y] = pts[i]; linea([[x - r * .1, y + r * .03], [x + r * .1, y - r * .03]], r * .035, 0xe2323f, b, .018); } }
    det(F.elipse(r * .22, r * .14), 0xffffff, [-r * .45, r * .5, .03], g);                       // brillo fijo (no gira)
    g.gira = a => b.rotation.z = a;
    // flechas de giro (dos arcos con punta)
    const fl = g.flechas = group([0, 0, .06], g);
    [0, Math.PI].forEach(a0 => { const q = group([0, 0, 0], fl); q.rotation.z = a0;
      pz(F.arco(r * 1.45, r * .16, .25, 1.75), 0xffc83d, [0, 0, 0], q, { tinta: .012, papel: .03 });
      const a = 1.75, R = r * 1.45; pz(F.poly([[0, r * .26], [0, -r * .26], [-r * .3, 0]]), 0xffc83d, [Math.cos(a) * R, Math.sin(a) * R, 0], q, { tinta: .012, papel: .03, rot: a }); });
    fl.update = (t, k = 1, dir = 1) => { fl.visible = k > .02; fl.scale.set(dir * Math.max(.001, k), Math.max(.001, k), 1); fl.rotation.z = dir * t * 3; };
    fl.update(0, 0);
    // líneas de aire: vienen de la derecha (el balón avanza a la derecha), rodean el balón y salen inclinadas hacia "lado"
    const ai = g.aire = group([0, 0, -.02], g); ai.lin = [-2.1, -1.3, 1.3, 2.1].map(j => { const l = group([0, j * r, 0], ai); l.j = j;
      l.d = [0, 1, 2].map(() => pz(F.rect(r * .6, r * .12, .004), 0xffffff, [0, 0, 0], l, { tinta: .01, papel: .025 })); return l; });
    ai.update = (t, k = 1, lado = -1) => { ai.visible = k > .02; const m = r * 1.7 * lado * k, X = r * 3.4;
      ai.lin.forEach(l => l.d.forEach((d, i) => { const u = ((t * .9 + i / 3 + l.j * .11) % 1 + 1) % 1, x = X - u * X * 2, q = x < 0 ? -x / X : 0;
        d.position.set(x, m * q * q * 1.6 + m * q * .2, 0); d.rotation.z = x < 0 ? -Math.atan(m * (3.2 * q + .2) / X) : 0;
        d.scale.setScalar(Math.max(.001, Math.min(1, k * 1.5) * Math.sin(u * Math.PI))); })); };
    ai.update(0, 0);
    // remolinos (sin giro): espiralitas que aparecen detrás y se desvanecen
    const rm = g.remolinos = group([0, 0, -.02], g); const esp = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 3.2, rr = .01 + i / 24 * r * .55; esp.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    rm.e = [0, 1, 2, 3].map(i => { const e = group([0, 0, 0], rm); pz(tubo(esp, r * .09, r * .09), 0xffffff, [0, 0, 0], e, { tinta: .01, papel: .025 }); e.i = i; return e; });
    rm.update = (t, k = 1) => { rm.visible = k > .02; rm.e.forEach(e => { const u = ((t * 1.3 + e.i / 4) % 1 + 1) % 1;
      e.position.set(-r * 1.2 - u * r * 3.5, Math.sin(e.i * 2.4 + t * 2) * r * 1.2, 0); e.rotation.z = (e.i % 2 ? 1 : -1) * t * 6; e.scale.setScalar(Math.max(.001, k * Math.sin(u * Math.PI) * (.8 + .3 * e.i / 3))); }); };
    rm.update(0, 0);
    return g; }
  function curvaBalon(p0, c1, c2, p1, n = 60) { const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u;
      pts.push([v * v * v * p0[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * p1[0], v * v * v * p0[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * p1[1]]); } return pts; }
  function estela(pts, o = {}, parent = null) { const g = group([0, 0, o.z ?? 0], parent), L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const tot = g.largo = L[L.length - 1], paso = o.paso ?? .09;
    g.en = k => { const d = Math.min(1, Math.max(0, k)) * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const q = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q]; };
    g.p = []; for (let d = 0; d <= tot; d += paso) { const [x, y] = g.en(d / tot); const p = pz(F.circ(o.r ?? .028), o.color ?? 0xffffff, [x, y, 0], g, { tinta: .008, papel: .02 }); p.k = d / tot; g.p.push(p); }
    g.update = k => g.p.forEach(p => { p.visible = p.k <= k; }); g.update(0); return g; }
  // PM.serieLuces(pos, o, padre) (23-nov): serie de foquitos navideños de cartulina (cable verde + focos de colores que parpadean) o cuerda sola.
  //   o.modo: 'recta' (o.largo, o.nudos = [u 0..1] lazos con cruce, o.rNudo), 'bola' (madeja enredada de radio o.r con dos puntas sueltas),
  //   'carton' (enrollada en un cartón o.w × o.h, o.vueltas, moños en las puntas), o.pts = ruta propia [[x, y, z?]] (z por punto: pasa encima/debajo).
  //   o.focos:false = cuerda sola (o.color, o.grosor); o.enchufe:true = clavija en la punta final; o.s escala. Cada tramo se dibuja con su tinta,
  //   así los cruces se ven por encima/debajo. g.update(t, on) parpadeo · g.revela(k 0..1) muestra la ruta hasta k (la clavija sigue la punta)
  //   g.en(k) → [x, y] de la ruta · g.ang(k) ángulo · g.nudos: puntitos de cada nudo (escálalos para que "aparezcan") · g.amarra(k) moños (carton) · g.carton
  function serieLuces(pos, o = {}, parent = null) {
    const g = group(pos, parent); g.scale.setScalar(o.s ?? 1);
    const modo = o.modo ?? 'recta', focos = o.focos !== false, cab = o.color ?? (focos ? 0x2f7d32 : 0xff8a3d), gr = o.grosor ?? (focos ? .03 : .036);
    let pts = o.pts ? o.pts.map(p => [p[0], p[1], p[2] ?? 0]) : null; const cruces = [];
    if (!pts && modo === 'recta') { const L = o.largo ?? 1.6, rk = o.rNudo ?? .09, a = rk * .3, nd = (o.nudos ?? []).slice().sort((x, y) => x - y), N = Math.max(8, Math.round(L / .04)), f = o.fase ?? 0;
      const yb = x => Math.sin((x / L) * 9 + f) * .018; pts = []; let j = 0;
      for (let i = 0; i <= N; i++) { const x = -L / 2 + i / N * L;
        if (j < nd.length && x >= -L / 2 + nd[j] * L - a * Math.PI) { const x0 = -L / 2 + nd[j] * L, y0 = yb(x0);
          for (let s = 0; s <= 28; s++) { const th = s / 28 * Math.PI * 2; pts.push([x0 + a * (th - Math.PI) + rk * Math.sin(th), y0 + rk * (1 - Math.cos(th)) * (o.abajo ? -1 : 1), s > 14 ? .004 : 0]); }
          let th = 1; for (let it = 0; it < 30; it++) th -= (a * (th - Math.PI) + rk * Math.sin(th)) / (a + rk * Math.cos(th));      // cruce del lazo
          cruces.push([x0, y0 + rk * (1 - Math.cos(th)) * (o.abajo ? -1 : 1)]);
          while (i < N && -L / 2 + (i + 1) / N * L <= x0 + a * Math.PI + .01) i++; j++; continue; }
        pts.push([x, yb(x), 0]); } }
    if (!pts && modo === 'bola') { const R = o.r ?? .4, f1 = o.fase ?? .7, f2 = f1 * 2.3 + 1, n = 320; pts = [];
      const cur = u => [R * (.6 * Math.cos(u) + .36 * Math.cos(5.3 * u + f1)), R * (.6 * Math.sin(1.13 * u) + .36 * Math.sin(4.1 * u + f2)) * .92];
      const c0 = cur(0); for (let s = 0; s < 6; s++) { const k = s / 6; pts.push([-R * 1.35 + (c0[0] + R * 1.35) * k, -R * .95 + (c0[1] + R * .95) * k, 0]); }
      for (let i = 0; i <= n; i++) { const [x, y] = cur(i / n * Math.PI * 6); pts.push([x, y, 0]); }
      const c1 = pts[pts.length - 1]; for (let s = 1; s <= 6; s++) { const k = s / 6; pts.push([c1[0] + (R * 1.3 - c1[0]) * k, c1[1] + (-R * 1.0 - c1[1]) * k + Math.sin(k * 3) * .04, 0]); } }
    if (modo === 'carton') { const w = o.w ?? .9, h = o.h ?? .6, nv = o.vueltas ?? 6, col = o.colorCarton ?? 0xd9a066;
      g.carton = pz(F.rect(w, h, .04), col, [0, 0, 0], g, { tinta: .016, papel: .05 });
      for (let i = -2; i <= 2; i++) det(F.rect(.02, h * .9, 0), osc(col, .88), [i * w * .2 + w * .1, 0, .013], g.carton);
      if (!pts) { pts = []; const yy = i => h / 2 - .07 - i * (h - .14) / Math.max(1, nv - 1), ex = w / 2 + .035;
        for (let s = 0; s < 4; s++) pts.push([-ex - .16 + s * .04, yy(0) + .1 - s * .033, .03]);
        for (let i = 0; i < nv; i++) { for (let s = 0; s <= 10; s++) { const k = s / 10; pts.push([-ex + 2 * ex * k, yy(i) - .035 * k + Math.sin(k * Math.PI) * .012, .03]); }
          if (i < nv - 1) for (let s = 1; s <= 9; s++) { const k = s / 10; pts.push([ex - 2 * ex * k, yy(i) - .035 + (yy(i + 1) - yy(i) + .035) * k, -.07]); } }
        const e = pts[pts.length - 1]; for (let s = 1; s <= 4; s++) pts.push([e[0] + s * .04, e[1] - s * .03, .03]); } }
    // ruta: longitudes, tramos con tinta (sin tapas en las uniones) y fondo de papel
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const tot = g.largo = L[L.length - 1];
    g.en = k => { const d = Math.min(1, Math.max(0, k)) * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const q = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q, pts[i - 1][2] + (pts[i][2] - pts[i - 1][2]) * q]; };
    g.ang = k => { const a = g.en(k - .004), b = g.en(k + .004); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
    const tramos = []; const T = 6;
    for (let s = 0; s < pts.length - 1; s += T) { const sub = pts.slice(s, Math.min(pts.length, s + T + 1)), zz = sub.reduce((m, p) => m + p[2], 0) / sub.length + s / pts.length * .03;
      const c2 = sub.map(p => [p[0], p[1]]), ini = s === 0, fin = s + T >= pts.length - 1;
      const tg = group([0, 0, zz], g); tg.k0 = L[s] / tot;
      det(tubo(c2, gr + .02, gr + .02, ini || fin), INK, [0, 0, 0], tg); det(tubo(c2, gr, gr, ini || fin), cab, [0, 0, .0015], tg);
      det(tubo(c2, gr + .07, gr + .07, true), PAPEL, [0, 0, -.3], tg); tramos.push(tg); }
    // focos: salen a los lados del cable, alternados, con brillo que parpadea
    const COL = o.colores ?? [0xff4b5c, 0xffd23d, 0x3dd6ff, 0x5ce06b, 0xff7ad9, 0xff9b3d]; g.focos = [];
    if (focos) { const paso = o.paso ?? .14; let i = 0;
      for (let d = paso * .6; d < tot - paso * .3; d += paso, i++) { const k = d / tot, [x, y, z] = g.en(k), an = g.ang(k), sd = i % 2 ? 1 : -1, nx = -Math.sin(an) * sd, ny = Math.cos(an) * sd;
        const f = group([x + nx * .035, y + ny * .035, z + .006 + s01(k) * .03], g); f.rotation.z = Math.atan2(ny, nx) - Math.PI / 2; f.k = k; f.i = i;
        const c = COL[i % COL.length];
        pz(F.rect(.034, .03, .006), osc(cab, .8), [0, 0, 0], f, { tinta: .008, papel: .02 });
        pz(F.elipse(.028, .046), osc(c, .55), [0, .045, 0], f, { tinta: .008, papel: .022 });
        f.luz = group([0, 0, .006], f); det(F.elipse(.028, .046), c, [0, .045, .0], f.luz); det(F.elipse(.009, .016), 0xffffff, [-.008, .056, .004], f.luz);
        g.focos.push(f); } }
    function s01(k) { return Math.min(1, Math.max(0, k)); }
    // nudos (puntito oscuro en el cruce de cada lazo)
    g.nudos = cruces.map(([x, y]) => pz(F.circ(.032), osc(cab, .62), [x, y, .04], g, { tinta: .01, papel: .02 }));
    // clavija en la punta final
    if (o.enchufe) { const cv = g.clavija = group([0, 0, .03], g); pz(F.rect(.11, .08, .02), 0x3b3f55, [0, 0, 0], cv, { tinta: .01, papel: .03 });
      for (const y of [-.02, .02]) pz(F.rect(.06, .016, .004), 0xc9cdd6, [.08, y, -.004], cv, { tinta: .006, papel: false });
      const e = g.en(1); cv.position.set(e[0], e[1], e[2] + .03); cv.rotation.z = g.ang(.995); }
    // moños de alambrito en las dos puntas (modo carton)
    g.monos = [];
    if (modo === 'carton') for (const k of [0, 1]) { const [x, y] = g.en(k === 0 ? .01 : .99), m = group([x, y, .06], g);
      for (const sx of [-1, 1]) pz(F.elipse(.05, .026), 0xff4b5c, [sx * .045, 0, 0], m, { tinta: .01, papel: .02, rot: sx * .35 });
      pz(F.circ(.022), 0xd93347, [0, 0, .004], m, { tinta: .008, papel: false }); m.scale.setScalar(.001); g.monos.push(m); }
    g.amarra = k => g.monos.forEach(m => m.scale.setScalar(Math.max(.001, k)));
    g.update = (t, on = 1) => g.focos.forEach(f => { f.luz.visible = on > .02 && f.visible && ((Math.floor(t * 2.2) + f.i) % 3 !== 0); });
    g.revela = k => { tramos.forEach(tg => { tg.visible = tg.k0 < k - .001; }); g.focos.forEach(f => { f.visible = f.k <= k; });
      if (g.clavija) { const e = g.en(k); g.clavija.position.set(e[0], e[1], e[2] + .03); g.clavija.rotation.z = g.ang(Math.min(.995, Math.max(.005, k))); g.clavija.visible = k > .01; } };
    g.update(0); return g; }
  // PM.tablillaChocolate(pos, o, padre) (23-nov 18:00): tablilla de chocolate de cartulina. o.vista 'frente' (default): cuadritos en relieve y
  //   envoltura roja con papel dorado a la derecha (o.envoltura:false sin ella). o: {w, h, cols, filas, color, semilla}.
  //   g.blanquea(k 0..1) manchas y velo blanco (bloom) · g.suda(k) gotitas de agua encima · g.derrite(k) se escurre (charquito y gotas)
  //   o.vista 'corte': rebanada vista de lado con gotitas doradas de manteca adentro: g.sube(k) suben a la superficie, g.polvo(k) costra de
  //   cristalitos blancos arriba (llama sube y luego polvo), g.suda(k) gotitas de agua sobre la superficie. g.topY = superficie (local).
  function tablillaChocolate(pos, o = {}, parent = null) {
    const corte = o.vista === 'corte', g = group(pos, parent), w = o.w ?? .9, h = o.h ?? (corte ? .4 : .5), col = o.color ?? 0x6b3a22, BL = 0xf4ede2;
    let sm = o.semilla ?? 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647, c01 = x => Math.min(1, Math.max(0, x));
    const c = g.cuerpo = group([0, 0, 0], g); g.topY = h / 2;
    if (corte) {
      pz(F.rect(w, h, .04), col, [0, 0, 0], c, { tinta: .016, papel: .05 });
      det(F.rect(w - .04, h * .22, .02), osc(col, .82), [0, -h * .36, .014], c);
      g.gotas = []; const n = o.n ?? Math.round(w * 9);
      for (let i = 0; i < n; i++) { const x = -w / 2 + .07 + (i + .5) / n * (w - .14) + (rnd() - .5) * .03, y = -h / 2 + .08 + rnd() * (h - .2);
        const d = pz(F.circ(.03 + rnd() * .018), 0xffc94d, [x, y, .03], c, { tinta: .008, papel: false }); det(F.circ(.009), 0xfff4c2, [-.01, .012, .006], d); d.y0 = y; d.f = rnd(); g.gotas.push(d); }
      const nc = Math.round(w * 14); g.cristales = [];
      for (let i = 0; i < nc; i++) { const q = pz(F.estrella(4, .055 + rnd() * .02, .02), BL, [-w / 2 + .04 + (i + .5) / nc * (w - .08), h / 2 + .02, .04], c, { tinta: .006, papel: false }); q.rotation.z = rnd(); q.f = i / nc; q.scale.setScalar(.001); g.cristales.push(q); }
      g.sube = k => g.gotas.forEach(d => { const q = c01(k * 1.5 - d.f * .5), e = q * q * (3 - 2 * q); d.position.y = d.y0 + (h / 2 - .025 - d.y0) * e; d.scale.setScalar(1 - .25 * e); });
      g.polvo = k => { g.cristales.forEach(q => q.scale.setScalar(Math.max(.001, c01(k * 1.6 - q.f * .6)))); if (k > 0) g.gotas.forEach(d => d.scale.setScalar(Math.max(.001, d.scale.x * (1 - c01(k * 1.3))))); };
      g.sube(0); g.polvo(0);
    } else {
      pz(F.rect(w, h, .05), col, [0, 0, 0], c, { tinta: .018, papel: .06 });
      const cols = o.cols ?? 4, fil = o.filas ?? 2, cw = (w - .08) / cols, ch = (h - .08) / fil;
      for (let i = 0; i < cols; i++) for (let j = 0; j < fil; j++) { const x = -w / 2 + .04 + (i + .5) * cw, y = -h / 2 + .04 + (j + .5) * ch;
        det(F.rect(cw * .84, ch * .84, .02), osc(col, .78), [x + .008, y - .008, .014], c); det(F.rect(cw * .78, ch * .78, .02), mez(col, 0xffffff, .1), [x, y, .018], c);
        det(F.rect(cw * .3, .014, .007), mez(col, 0xffffff, .35), [x - cw * .15, y + ch * .28, .022], c); }
      const env = o.envoltura !== false, xr = env ? .58 : 1;
      g.velo = matPropio(det(F.rect(w - .05, h - .05, .03), BL, [0, 0, .024], c), BL, 0);
      g.manchas = []; for (let i = 0; i < 10; i++) { const r = .045 + rnd() * .055, pts = []; for (let a = 0; a < 7; a++) { const an = a / 7 * Math.PI * 2, k = r * (.7 + rnd() * .5); pts.push([Math.cos(an) * k * 1.25, Math.sin(an) * k]); }
        const m = det(blob(pts), BL, [-w / 2 + .07 + rnd() * (w - .14) * xr, -h / 2 + .07 + rnd() * (h - .14), .028], c); m.scale.setScalar(.001); m.f = i / 10; g.manchas.push(m); }
      if (env) { const e = g.env = group([0, 0, .05], c), x0 = w * .1, zz = [[x0 - .05, h / 2 + .02]];
        for (let i = 1; i <= 8; i++) zz.push([x0 - (i % 2 ? .01 : .05), h / 2 + .02 - i * (h + .04) / 8]);
        zz.push([w / 2 + .02, -h / 2 - .02], [w / 2 + .02, h / 2 + .02]);
        pz(F.poly(zz), 0xe8c35a, [0, 0, 0], e, { tinta: .01, papel: false });
        const rw = w / 2 + .03 - x0;
        pz(F.rect(rw, h + .08, .03), 0xd9343f, [x0 + .03 + rw / 2, 0, .012], e, { tinta: .016, papel: .05 });
        det(F.rect(rw, .05, .01), 0xffd23d, [x0 + .03 + rw / 2, h * .22, .03], e); det(F.rect(rw, .05, .01), 0xffd23d, [x0 + .03 + rw / 2, -h * .22, .03], e);
        det(F.corazon ? F.corazon(.14) : F.circ(.06), 0xfff4e4, [x0 + .03 + rw / 2, 0, .032], e); }
      // derretido: charquito y gotas (no se escalan con el cuerpo)
      g.charco = det(F.elipse(w * .42, .05), osc(col, .9), [0, -h / 2 - .02, .02], g); g.charco.scale.setScalar(.001);
      g.escurre = [-.25, .05, .3].map((x, i) => { const d = pz(F.gota(.12), col, [x * w, -h / 2 + .01, .04], g, { tinta: .01, papel: false }); d.rotation.z = Math.PI; d.f = i * .2; d.scale.setScalar(.001); return d; });
      g.derrite = k => { const e = c01(k); c.scale.y = Math.max(.05, 1 - .62 * e); c.position.y = -h / 2 * .62 * e; c.rotation.z = Math.sin(e * 3) * .03;
        g.charco.scale.set(Math.max(.001, e * 1.2), Math.max(.001, e), 1); g.escurre.forEach(d => { const q = c01(e * 1.8 - d.f); d.scale.setScalar(Math.max(.001, q)); d.position.y = -h / 2 * (1 - .62 * e) * 1 - .02 * q; }); };
      g.blanquea = k => { g.manchas.forEach(m => m.scale.setScalar(Math.max(.001, c01(k * 1.6 - m.f * .6)))); g.velo.children[0].material.opacity = .35 * c01(k); };
      g.blanquea(0);
    }
    const na = corte ? Math.round(w * 5) : 7; g.aguas = [];
    for (let i = 0; i < na; i++) { const x = corte ? -w / 2 + .08 + (i + .5) / na * (w - .16) : -w / 2 + .1 + rnd() * (w - .2) * (o.envoltura === false ? 1 : .55), y = corte ? h / 2 + .055 : -h / 2 + .1 + rnd() * (h - .2);
      const d = pz(F.gota(.12), 0x8fd3ff, [x, y, .07], c, { tinta: .008, papel: false }); det(F.circ(.012), 0xffffff, [-.013, -.012, .006], d); d.f = i / na; d.scale.setScalar(.001); g.aguas.push(d); }
    g.suda = k => g.aguas.forEach(d => d.scale.setScalar(Math.max(.001, c01(k * 1.6 - d.f * .6))));
    return g; }
  // PM.estelaAvion(pos, o) (23-nov 21:30): avión de pasajeros de cartulina visto de lado (nariz hacia +x local; rota/voltea el grupo) que deja
  //   una ESTELA de condensación de bolitas de nube desde el motor. g.update(t, k, vida, abre): k 0..1 = qué tanto de la estela ya salió
  //   (si el avión avanza k·largo, la cola queda fija en el mundo); vida 0..1 = hasta dónde dura antes de borrarse (aire seco ≈ .2, húmedo = 1);
  //   abre 0..1 = cuánto se ensancha y se esparce en nubes (aire muy húmedo). g.head.ojos (A.parpadea) si o.cara. g.salida = punto del motor.
  //   o: {largo (2.4), n (34), r (radio de bolita, .05), color (franja y cola), cara (true), escala}
  function estelaAvion(pos, o = {}) { const g = group(pos), col = o.color ?? 0xff6b5b, L = o.largo ?? 2.4, n = o.n ?? 34, r0 = o.r ?? .05;
    g.scale.setScalar(o.escala ?? 1); const av = g.avion = group([0, 0, 0], g);
    pz(F.poly([[-.6, .04], [-.43, .08], [-.5, .36], [-.64, .36]]), col, [0, 0, -.012], av, { tinta: .012, papel: .035 });                                          // cola
    pz(blob([[-.62, .02], [-.56, .1], [-.3, .12], [.34, .12], [.52, .08], [.63, 0], [.56, -.075], [.34, -.105], [-.4, -.1], [-.6, -.04]]), 0xf7f9fc, [0, 0, 0], av, { tinta: .014, papel: .045 });
    det(blob([[-.55, -.05], [.5, -.05], [.56, -.075], [.34, -.1], [-.4, -.095]]), 0xdde5f0, [0, 0, .014], av);                                                  // panza sombreada
    det(F.rect(.95, .026, .004), col, [-.02, -.015, .016], av);                                                                                                       // franja
    for (let i = 0; i < 7; i++) det(F.circ(.021), 0x8fd3ff, [-.3 + i * .085, .05, .016], av);                                                                         // ventanitas
    pz(F.poly([[-.66, .0], [-.48, .0], [-.56, -.07], [-.68, -.065]]), osc(col, .85), [0, 0, .02], av, { tinta: .01, papel: false });                              // timón horizontal
    pz(F.poly([[-.06, -.02], [.16, -.02], [-.13, -.31], [-.25, -.31]]), 0xdfe6f2, [0, 0, .03], av, { tinta: .012, papel: .03 });                                   // ala
    const mo = pz(F.elipse(.115, .05), 0xb8c2d4, [.03, -.19, .05], av, { tinta: .01, papel: .02 }); det(F.elipse(.022, .042), 0x4a5068, [.1, 0, .014], mo);           // motor
    g.salida = [-.09, -.19];
    if (o.cara !== false) { g.head = { ojos: [.43, .51].map(x => { const e = pz(F.elipse(.022, .032), 0x2a1f2e, [x, .035, .018], av, { tinta: false, papel: false }); det(F.circ(.008), 0xffffff, [.006, .01, .006], e); return e; }) };
      det(F.arco(.03, .009, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [.47, .0, .018], av); }
    else det(blob([[.45, .065], [.53, .065], [.58, .02], [.46, .02]]), 0x3d5a80, [0, 0, .016], av);                                                                  // cabina
    g.bolas = Array.from({ length: n }, (_, i) => { const c = group([0, 0, -.06], g); c.u = i / (n - 1);
      const b = matPropio(det(F.circ(r0 * 1.16), 0xc5d8ea, [0, 0, -.004], c), 0xc5d8ea, 1), f = matPropio(det(F.circ(r0), 0xffffff, [0, 0, 0], c), 0xffffff, 1);
      c.ms = [b.children[0].material, f.children[0].material]; return c; });
    g.update = (t, k = 1, vida = 1, abre = 0) => g.bolas.forEach((c, i) => { const u = c.u, s0 = .45 + .55 * Math.min(1, u * 5), ab = abre * u;
      const op = (u <= k ? 1 : 0) * Math.max(0, Math.min(1, 1 - (u - vida) / .14));
      c.visible = op > .01; if (!c.visible) return;
      c.position.set(g.salida[0] - .05 - u * L + Math.sin(i * 1.7 + t * .6) * .05 * ab, g.salida[1] + Math.sin(i * 2.3 + t * .8) * .2 * ab + ab * .06, -.06 - i * .0005);
      const s = s0 * (1 + ab * 3.2) * (1 + Math.sin(t * 2 + i) * .04) * (vida < 1 ? Math.max(.25, Math.min(1, 1 - (u - vida + .1) / .3)) : 1);
      c.scale.set(s * (1 + ab * .8), s, 1); c.ms[0].opacity = op * .9; c.ms[1].opacity = op; });
    g.update(0, 0); return g; }
  // PM.chispasDedo(pos, o, padre) (24-nov 13:30): ACERCAMIENTO de un dedo gigante (baja desde arriba del cuadro) sobre una pantalla táctil
  //   (franja de vidrio con REJILLA de puntitos). El ORIGEN es la superficie de la pantalla justo bajo la yema. Chispitas azules (cargas)
  //   bajan del dedo a la pantalla. g.update(t, k 0..1, modo): 'piel' = saltan y la rejilla se ilumina donde toca; 'guante' = chocan con la
  //   tela como contra una pared, rebotan y la rejilla queda apagada; 'hilos' = pasan por los hilitos plateados y la rejilla se ilumina.
  //   g.guante(k 0..1) baja la funda de estambre sobre el dedo; g.hilos(k) hace aparecer los hilos de metal en la punta. Sirve para
  //   electricidad, pantallas, estática, toques. o: {ancho (2.4), piel, color (guante), dedo (ancho .38)}
  function chispasDedo(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.ancho ?? 2.4, piel = o.piel ?? 0xe8b48c, gc = o.color ?? 0x7b5cff, dw = o.dedo ?? .38, gap = .17;
    // pantalla: vidrio azul clarito con brillo y rejilla de sensores
    const pa = pz(F.rect(W, .3, .05), 0x9fd8ff, [0, -.15, 0], g, { tinta: .016, papel: .05 });
    det(F.rect(W - .08, .035, .015), 0xffffff, [0, .1, .016], pa); det(F.rect(W - .08, .02, .01), 0x6aa8d8, [0, -.02, .016], pa);
    g.puntos = []; for (let x = -W / 2 + .12; x <= W / 2 - .12 + 1e-6; x += .16) { const d = det(F.circ(.038), 0x5f8fb8, [x, -.02, .02], pa);
      const l = det(F.circ(.085), 0xffe45c, [0, 0, .004], d); l.visible = false; d.luz = l; d.x = x; g.puntos.push(d); }
    // dedo gigante (yema redonda abajo) con arruguitas de nudillo
    const de = g.dedo = group([0, gap, .02], g);
    pz(F.rect(dw, 5, dw / 2), piel, [0, 2.5, 0], de, { tinta: .016, papel: .06 });
    det(F.rect(dw * .28, 4.2, .05), osc(piel, .88), [dw * .3, 2.6, .014], de);
    for (const y of [.95, 1.08, 2.1, 2.22]) det(F.rect(dw * .5, .022, .01), osc(piel, .76), [-.02, y, .016], de);
    det(F.elipse(dw * .16, dw * .1), mez(piel, 0xffffff, .4), [-dw * .18, .2, .016], de);
    // guante de estambre (funda que baja) y sus hilos de metal
    const gu = group([0, 6, .03], de); gu.visible = false;
    pz(F.rect(dw + .16, 5.2, (dw + .16) / 2), gc, [0, 2.6 - gap + .01, 0], gu, { tinta: .016, papel: .06 });
    for (let y = .12; y < 3.4; y += .16) for (let x = -dw / 2 + .02; x <= dw / 2 - .02 + 1e-6; x += .12) linea([[x - .035, y + .035], [x, y], [x + .035, y + .035]], .014, osc(gc, .74), gu, .016);
    det(F.rect(.06, 3.6, .03), mez(gc, 0xffffff, .3), [-dw * .3, 2.0, .016], gu);
    const hi = group([0, -gap + .02, .03], gu); hi.scale.setScalar(.001);
    for (let i = 0; i < 4; i++) { const x0 = -.15 + i * .1; const hp = [[x0, .02], [x0 + .03, .12], [x0 - .02, .24], [x0 + .02, .36], [x0, .46]]; linea(hp, .05, 0x4a5068, hi, .018); linea(hp, .03, 0xe6edf7, hi, .02);
      linea([[x0 + .01, .03], [x0 + .035, .12]], .012, 0xffffff, hi, .024); }
    det(F.estrella(4, .07, .025), 0xffffff, [.17, .3, .03], hi); det(F.estrella(4, .05, .018), 0xffffff, [-.2, .14, .03], hi);
    g.guante = k => { gu.visible = k > .002; gu.position.y = (1 - k) * 6; };
    g.hilos = k => hi.scale.setScalar(Math.max(.001, k));
    // chispitas (rayitos azules con centro blanco)
    const n = o.n ?? 7; g.chispas = Array.from({ length: n }, (_, i) => { const c = group([0, 0, .25], g);
      pz(F.rayo(.24), 0x3fb6ff, [0, 0, 0], c, { tinta: .01, papel: .03 }); det(F.rayo(.12), 0xffffff, [.005, .01, .016], c); c.f = i / n; return c; });
    g.update = (t, k = 1, modo = 'piel') => { const muro = gap - .06;
      g.chispas.forEach((c, i) => { const u = (t * 1.25 + c.f) % 1; let y = lerp(gap + 1.15, -.05, u), s = 1, r = Math.sin(t * 11 + i * 2) * .3;
        if (modo === 'guante' && y < muro + .06) { const v = (muro + .06 - y) / (muro + .11); y = muro + .06 + v * .55; s = Math.max(.001, 1 - v * 1.1); r += v * 3 * (i % 2 ? 1 : -1); }
        else if (u > .86) s = Math.max(.001, 1 - (u - .86) / .14);
        c.position.set(Math.sin(i * 2.1) * .1 + Math.sin(t * 9 + i) * .02, y, .25); c.rotation.z = r; c.scale.setScalar(Math.max(.001, s * k)); c.visible = k > .01; });
      const on = modo === 'guante' ? 0 : k; g.puntos.forEach(d => { const e = on * Math.max(0, 1 - Math.abs(d.x) / .6); d.luz.visible = e > .05; d.luz.scale.setScalar(Math.max(.001, e * (.9 + Math.sin(t * 14 + d.x * 9) * .15))); }); };
    g.update(0, 0); return g; }
  // PM.orbitaLunaGiro(pos, o) (24-nov 21:30): vista desde arriba de la Luna orbitando la Tierra con rotación SINCRONIZADA: la Luna lleva
  //   una marca roja (triangulito) que siempre apunta a la Tierra y su carita gira con ella. Órbita punteada. Sirve para fases, eclipses y mareas.
  //   o: {R (radio de la órbita, 1), rT (.4), rL (.2), cara (carita de la Luna, true), caraTierra (true), tierra (false = sin Tierra), puntos (true)}
  //   g.tierra, g.luna, g.marca, g.pivote. g.update(ang, giro = ang): ang = posición en la órbita (rad, 0 = derecha); giro distinto = Luna NO trabada.
  function orbitaLunaGiro(pos, o = {}) { const g = group(pos), R = o.R ?? 1, rT = o.rT ?? .4, rL = o.rL ?? .2;
    if (o.puntos !== false) { const n = Math.round(R * 24); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; det(F.circ(.032), 0x8fd3ff, [Math.cos(a) * R, Math.sin(a) * R, -.03], g); } }
    g.tierra = o.tierra === false ? null : tierra([0, 0, 0], rT, { cara: o.caraTierra ?? true }); if (g.tierra) g.add(g.tierra);
    g.pivote = group([R, 0, .06], g);
    g.luna = luna([0, 0, 0], rL, { halo: false, cara: o.cara ?? true }); g.pivote.add(g.luna);
    g.marca = pz(F.poly([[-rL * .32, 0], [rL * .32, 0], [0, -rL * .5]]), 0xff5b5b, [0, -rL * .98, .03], g.luna, { tinta: .01, papel: .03 });
    g.update = (ang, giro = ang) => { g.pivote.position.set(Math.cos(ang) * R, Math.sin(ang) * R, .06); g.luna.rotation.z = giro - Math.PI / 2; };
    g.update(0); return g; }
  // PM.guantes(p, color, o) (24-nov 13:30): guantes gordos de estambre (manopla con pulgar y puño de resorte) sobre las manos de un chibi.
  //   Devuelve [izq, der] (grupos; .visible = false para "quitárselo"). PM.guanteSuelto(pos, color, padre): el mismo guante suelto
  //   (cuelga hacia abajo desde su origen: de la boca, de la mano, de un tendedero).
  function guanteForma(g, color, sx = 1) { const c2 = osc(color, .78);
    pz(F.elipse(.135, .15), color, [0, -.02, 0], g, { tinta: .014, papel: .045 }); pz(F.elipse(.05, .085), color, [-sx * .12, .03, -.004], g, { tinta: .012, papel: .03, rot: sx * .5 });
    for (const y of [-.05, .04]) linea([[-.08, y], [-.04, y - .03], [0, y], [.04, y - .03], [.08, y]], .012, c2, g, .016);
    const pu = pz(F.rect(.27, .08, .03), mez(color, 0xffffff, .55), [0, .13, .01], g, { tinta: .012, papel: .03 }); for (let x = -.1; x <= .1 + 1e-6; x += .05) det(F.rect(.015, .06, .006), color, [x, 0, .016], pu); return g; }
  function guantes(p, color = 0x7b5cff) { const hs = p.brazos.map(b => b.children.find(c => Math.abs(c.position.y + .5) < 1e-6 && Math.abs(c.position.x) < 1e-6));
    return hs.map((h, i) => guanteForma(group([0, -.01, .03], h), color, i ? 1 : -1)); }
  function guanteSuelto(pos, color = 0x7b5cff, parent = null) { const g = group(pos, parent); const q = guanteForma(group([0, -.16, 0], g), color, 1); q.rotation.z = Math.PI; return g; }
  // ---- 24-nov 18:00 (la sal y el agua que hierve) ----
  // PM.ollaTapa(pos, o, padre): olla de cartulina de frente (dos asas, brillo, orilla) con TAPA de perilla y su hornilla debajo. Fondo en y = 0
  // (en la cocina ponla en y = cocina.topY + .25, z = -1). g.tapa(k): 0 = tapa levantada a la derecha → 1 = puesta (la baja con arco).
  // g.traquetea(t, k): la tapa puesta brinca y suelta hilitos de vapor por la orilla. g.fuego(k, t) flamitas; g.hierve(t, k) burbujas que revientan
  // en la superficie del agua (se esconden solas con la tapa puesta); g.vapor(t, k) nubes de vapor que escapan hacia arriba (con tapa casi no salen). g.quitaTapa(): sin tapa (no se ve).
  // g.topAgua = altura del agua. o: {w, h, color, agua, fuego:true, tapaCol, tapa: 0..1 | 'no'}
  function ollaTapa(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .9, h = o.h ?? w * .58, col = o.color ?? 0xd9dde6, agua = o.agua ?? 0x8fd3ff, NEG = 0x34313d, TC = o.tapaCol ?? osc(col, .9);
    const fu = group([0, -.08, -.08], g);
    if (o.fuego !== false) { pz(F.rect(w * .75, .12, .03), 0x9aa3b5, [0, -.2, -.1], g, { tinta: .014, papel: .04 }); pz(F.rect(w * 1.15, .045, .02), NEG, [0, -.02, -.02], g, { tinta: .01, papel: .03 });
      for (let i = -2; i <= 2; i++) { const l = pz(F.gota(.2), i & 1 ? 0xffc83d : 0xff8a3d, [i * w * .14, 0, 0], fu, { tinta: .01, papel: .025 }); l.f = i * 1.7; } }
    g.fuego = (k, t = 0) => fu.children.forEach(l => l.scale.set(Math.max(.001, k * (.9 + .15 * Math.sin(t * 11 + l.f))), Math.max(.001, k * (.85 + .25 * Math.sin(t * 13 + l.f * 2))), 1));
    for (const sx of [-1, 1]) pz(F.rect(.2, .085, .035), NEG, [sx * (w / 2 + .07), h * .78, -.02], g, { tinta: .012, papel: .04 });       // asas
    pz(F.rect(w, h, .07), col, [0, h / 2, 0], g, { tinta: .018, papel: .06 });                                                           // cuerpo
    det(F.rect(w * .92, .035, .01), osc(col, .78), [0, h * .2, .016], g);
    det(F.rect(.055, h * .5, .025), 0xffffff, [-w * .33, h * .52, .016], g); det(F.circ(.03), 0xffffff, [-w * .33, h * .17, .016], g);   // brillo
    pz(F.rect(w + .09, .065, .03), osc(col, .66), [0, h, .02], g, { tinta: .01, papel: false });                                        // orilla
    const top = g.topAgua = h + .005; det(F.elipse(w * .44, .045), agua, [0, top, .034], g);
    // burbujas que revientan arriba
    const bb = Array.from({ length: 7 }, (_, i) => { const b = pz(F.circ(.04), 0xe6f6ff, [0, 0, .04], g, { tinta: .008, papel: false }); b.i = i; b.x = (i / 6 - .5) * w * .72; b.traverse(m => m.castShadow = false); return b; });
    let kt = 0; g.hierve = (t, k = 1) => bb.forEach(b => { const q = (t * 1.7 + b.i * .37) % 1, kk = k * (1 - kt); b.visible = kk > .02; b.position.set(b.x + Math.sin(t * 4 + b.i) * .02, top + .02 + q * .15, .04); b.scale.setScalar(Math.max(.001, kk * (q < .8 ? .6 + q * .6 : (1 - q) * 5 * 1.08))); });
    // tapa (domo con perilla)
    const tp = g.tapaG = group([0, h + .03, .07], g); const tw2 = w / 2 + .05;
    pz(blob([[-tw2, 0], [-tw2 * .8, .09], [-tw2 * .4, .15], [0, .17], [tw2 * .4, .15], [tw2 * .8, .09], [tw2, 0]]), TC, [0, 0, 0], tp, { tinta: .016, papel: .05 });
    det(F.rect(w + .1, .035, .01), osc(TC, .7), [0, .01, .016], tp); det(F.elipse(.07, .03), 0xffffff, [-tw2 * .45, .11, .016], tp, .3);
    pz(F.rect(.05, .06, .02), NEG, [0, .2, -.005], tp, { tinta: .008, papel: false }); pz(F.elipse(.09, .05), NEG, [0, .25, .005], tp, { tinta: .01, papel: .03 });
    g.tapa = (k) => { kt = k; tp.visible = true; const e = k * k * (3 - 2 * k); tp.position.set((1 - e) * w * .75, h + .03 + (1 - e) * .55 + Math.sin(e * Math.PI) * .25, .07); tp.rotation.z = (1 - e) * -.45; };
    // vapor: nubes que suben (sin tapa) o hilitos cortos por la orilla (con tapa)
    const vs = Array.from({ length: 7 }, (_, i) => { const c = group([0, 0, .1], g);
      const bo = matPropio(det(F.nube(.3), 0x8fb6d6, [0, 0, -.004], c), 0x8fb6d6, 0), cu = matPropio(det(F.nube(.27), 0xffffff, [0, .004, 0], c), 0xffffff, 0);
      c.traverse(m => m.castShadow = false); c.ms = [bo.children[0].material, cu.children[0].material]; c.f = i / 7; c.x = ((i * .618) % 1 - .5) * w * .7; c.sx = i % 2 ? 1 : -1; return c; });
    g.vapor = (t, k = 1) => vs.forEach(c => { const q = (t * .75 + c.f) % 1, e = kt * kt * (3 - 2 * kt), alto = 1.1 - .8 * e, tam = 1 - .72 * e;
      const x0 = c.x * (1 - e) + c.sx * (w / 2 + .02) * e; c.visible = k > .01;
      c.position.set(x0 + Math.sin(t * 2.2 + c.f * 9) * .06 + c.sx * e * q * .25, top + .05 + e * .14 + q * alto, .1 + c.f * .01); c.scale.setScalar(Math.max(.001, tam * (.35 + q * .9)));
      const op = k * Math.min(1, q * 5) * Math.min(1, (1 - q) * 2.2); c.ms[0].opacity = op * .75; c.ms[1].opacity = op * .95; });
    g.quitaTapa = () => { kt = 0; tp.visible = false; };
    g.traquetea = (t, k = 1) => { if (kt < .99) return; tp.position.y = h + .03 + Math.max(0, Math.sin(t * 15)) * .035 * k; tp.rotation.z = Math.sin(t * 11) * .045 * k; };
    g.fuego(o.k ?? 1); if (o.tapa === 'no') g.quitaTapa(); else g.tapa(o.tapa ?? 0); g.hierve(0, 0); g.vapor(0, 0); return g; }
  // ---- 25-nov 13:30 (nariz que escurre con el frío) ----
  // PM.flechaAire(pos, padre, s): flechita gorda de aire de cartulina (apunta a +x local) con color cambiable: g.color(hex).
  const flechaForma = () => F.poly([[-.13, .04], [.02, .04], [.02, .09], [.14, 0], [.02, -.09], [.02, -.04], [-.13, -.04]]);
  function flechaAire(pos, parent = null, s = 1) { const g = group(pos, parent); g.scale.setScalar(s);
    const f = pz(flechaForma(), 0x3d9bff, [0, 0, 0], g, { tinta: .012, papel: .035 }); const m = f.children[0]; m.material = m.material.clone();
    g.color = hex => m.material.color.setHex(hex); return g; }
  // PM.narizCorte(pos, o, padre): CORTE de perfil de una cabeza (mira a la DERECHA) con el túnel de la nariz que baja por la garganta
  //   hasta dos pulmoncitos abajo. Pon el grupo con escala ≈ .7 (mide ~2.5 × 3.5 sin escalar). Partes:
  //   g.aire(t, k, dir = 1, calienta = true): flechitas que viajan por el túnel (dir 1 = entra por la nariz hacia los pulmones, azul → naranja;
  //     dir -1 = sale de los pulmones, naranja → azul clarito en la punta fría). g.glandulas(t, k): bolitas rosas en el techo del túnel
  //     que se inflan y sueltan gotitas de agua que resbalan. g.gotea(t, k): gotita que crece en la fosa nasal y cae. g.ruta(u) = punto
  //   del túnel (u 0 = fosa nasal, 1 = pulmones) en coordenadas locales. Sirve para estornudos, olores, respirar, gripa, aire frío.
  function narizCorte(pos, o = {}, parent = null) { const g = group(pos, parent), piel = o.piel ?? 0xe8b48c, ROSA = 0xff9fb2, AZ = 0x3d9bff, NA = 0xff8a3d;
    pz(blob([[-1.25, 1.25], [-.6, 1.42], [0, 1.32], [.22, 1.05], [.24, .72], [.42, .45], [.8, .02], [.74, -.14], [.48, -.2], [.46, -.38], [.56, -.52],
      [.42, -.64], [.47, -.8], [.32, -1.02], [-.15, -1.12], [-.3, -1.35], [-1.25, -1.35]]), piel, [0, 0, 0], g, { tinta: .02, papel: .07 });
    pz(blob([[-1.25, 1.25], [-.7, 1.48], [-.1, 1.4], [-.2, 1.2], [-.8, 1.12], [-1.27, .7]]), 0x3a2416, [0, 0, .02], g, { tinta: .014, papel: .03 });   // pelo
    det(F.elipse(.05, .1), INK, [.02, .66, .02], g); det(F.circ(.018), 0xffffff, [.03, .7, .024], g);                                                     // ojo
    det(F.elipse(.1, .05), mez(piel, 0xff6f86, .45), [-.05, .32, .02], g);                                                                              // chapita
    det(F.arco(.08, .028, Math.PI * 1.25, Math.PI * 1.75), 0x7a1f30, [.4, -.48, .02], g);                                                                 // boca
    // túnel: fosa nasal → arriba → atrás → garganta → pulmones
    const ctrl = [[.6, -.1], [.42, .08], [.1, .22], [-.3, .2], [-.6, -.05], [-.7, -.5], [-.7, -1.1], [-.7, -1.55]];
    const cur = new THREE.CatmullRomCurve3(ctrl.map(([a, b]) => new THREE.Vector3(a, b, 0)));
    g.ruta = u => cur.getPointAt(Math.min(1, Math.max(0, u)));
    pz(tubo(ctrl, .26, .2), ROSA, [0, 0, .03], g, { tinta: .016, papel: false });
    det(tubo(ctrl.slice(0, 6), .1, .08), osc(ROSA, .9), [0, -.02, .046], g);
    for (const sx of [-1, 1]) { const l = pz(F.elipse(.3, .42), ROSA, [-.7 + sx * .34, -1.85, .01], g, { tinta: .018, papel: .06 });                    // pulmones
      for (const [x, y, a] of [[0, .05, .5], [sx * .1, -.12, .9 * sx], [-sx * .06, -.22, -.6 * sx]]) det(F.rect(.16, .025, .01), osc(ROSA, .8), [x, y, .016], l, a); }
    pz(F.rect(.2, .3, .05), ROSA, [-.7, -1.5, .025], g, { tinta: .014, papel: false });
    // glándulas en el techo del túnel y sus gotitas
    g.gl = [.14, .26, .38].map((u, i) => { const p = cur.getPointAt(u), d = pz(F.circ(.065), 0xff6f8e, [p.x, p.y + .1, .07], g, { tinta: .01, papel: false });
      d.u = u; d.i = i; d.gt = pz(F.gota(.24), 0x8fd3ff, [0, 0, .09], g, { tinta: .01, papel: .02 }); d.gt.visible = false; return d; });
    g.glandulas = (t, k) => g.gl.forEach(d => { const q = (t * .9 + d.i * .33) % 1, p = cur.getPointAt(d.u);
      d.scale.setScalar(1 + k * (.35 + Math.sin(t * 7 + d.i * 2) * .15)); d.gt.visible = k > .02;
      d.gt.position.set(p.x + q * .12, p.y + .06 - q * .14, .09); d.gt.scale.setScalar(Math.max(.001, k * Math.min(1, q * 4) * (1 - Math.max(0, q - .8) * 5))); });
    // flechitas de aire
    g.fl = Array.from({ length: o.n ?? 5 }, (_, i) => { const f = flechaAire([0, 0, .1], g, 1.25); f.f = i / (o.n ?? 5); return f; });
    g.aire = (t, k, dir = 1, calienta = true) => g.fl.forEach(f => { f.visible = k > .01; if (!f.visible) return;
      const q = (t * .32 + f.f) % 1, u = dir > 0 ? q : 1 - q, p = cur.getPointAt(u), tg = cur.getTangentAt(u);
      f.position.set(p.x, p.y, .1); f.rotation.z = Math.atan2(tg.y, tg.x) + (dir > 0 ? 0 : Math.PI);
      f.scale.setScalar(Math.max(.001, 1.25 * k * Math.min(1, q * 8, (1 - q) * 8)));
      f.color(dir > 0 ? (calienta ? mez(AZ, NA, Math.min(1, u / .55)) : AZ) : (u > .12 ? NA : mez(0x9fdcff, NA, u / .12))); });
    // gotita en la fosa nasal
    g.gt = pz(F.gota(.32), 0x8fd3ff, [.62, -.2, .12], g, { tinta: .012, papel: .03 }); det(F.circ(.035), 0xffffff, [-.035, -.03, .016], g.gt);
    g.gotea = (t, k) => { const q = (t * .5) % 1; g.gt.visible = k > .01; const cae = Math.max(0, q - .6) / .4;
      g.gt.position.set(.62, -.3 - cae * cae * 1.2, .12); g.gt.scale.setScalar(Math.max(.001, k * Math.min(1, .35 + q * 1.1))); };
    g.aire(0, 0); g.glandulas(0, 0); g.gotea(0, 0); return g; }
  // PM.gotaNariz(p): gotita de moco aguado colgando de la nariz de un chibi. g.update(t, k 0..1 tamaño, cae 0..1: 0 colgando, 1 ya cayó lejos)
  function gotaNariz(p) { const g = group([.0, -.15, .06], p.head); const d = pz(F.gota(.2), 0x8fd3ff, [0, 0, 0], g, { tinta: .012, papel: .03 });
    det(F.circ(.022), 0xffffff, [-.022, -.02, .016], d);
    g.update = (t, k = 1, cae = 0) => { g.visible = k > .01; d.position.y = -.09 * k - cae * cae * 1.6; d.scale.set(Math.max(.001, k), Math.max(.001, k * (1 + Math.sin(t * 5) * .08 * (1 - cae))), 1); };
    g.update(0, 0); return g; }
  // PM.bufandaNariz(p, color, color2): la bufanda SUBIDA tapando nariz y boca (encima de la cara del chibi). g.sube(k 0..1) la sube desde el cuello.
  function bufandaNariz(p, color = 0xff6b5b, color2 = 0xffffff) { const g = group([0, -.2, .06], p.head);
    const b = pz(blob([[-.46, .1], [-.2, .15], [.2, .15], [.46, .1], [.44, -.12], [.2, -.16], [-.2, -.16], [-.44, -.12]]), color, [0, 0, 0], g, { tinta: .014, papel: .04 });
    for (const x of [-.27, -.09, .09, .27]) det(F.rect(.06, .24, .01), color2, [x, -.005, .016], b);
    g.sube = k => { g.visible = k > .01; g.position.y = -.2 - (1 - k) * .45; g.scale.y = Math.max(.001, .4 + .6 * k); };
    g.sube(0); return g; }

  // ================= HIELO QUE TRUENA (25-nov-2026 18:00) =================
  // PM.vasoHielos(pos, o, padre): vaso de vidrio de cartulina con cubitos de hielo; fondo en y = 0, g.H = alto, g.W = ancho de arriba.
  //   g.llena(k 0..1): sube el refresco (los hielos flotan con el nivel). g.chorro(t, k, alto): chorrito de refresco que cae desde
  //   g.H + alto hasta el líquido, con gotitas que salpican. g.truena(t, k): los hielos brincan y se les dibujan grietitas.
  //   o: {w .5, h .75, liquido 0x6e3418, n 3 (hielos)}
  function vasoHielos(pos, o = {}, parent = null) { const g = group(pos, parent), W = g.W = o.w ?? .5, H = g.H = o.h ?? .75, LIQ = o.liquido ?? 0x6e3418, wb = W * .4;
    const forma = (a, b, y0, y1) => F.poly([[-b, y0], [b, y0], [a, y1], [-a, y1]]);
    pz(forma(W / 2, wb, 0, H), 0xe6f6ff, [0, 0, 0], g, { tinta: .016, papel: .05 });                                    // vidrio
    det(F.rect(W * .82, .05, .02), 0xc9e9fb, [0, .03, .012], g);                                                     // fondo grueso
    g.liq = group([0, .06, .014], g); const LH = H * .84;
    det(forma(W / 2 - .03, wb - .025, 0, LH), LIQ, [0, 0, 0], g.liq); g.espuma = det(F.rect(W - .07, .05, .02), 0xe9c89a, [0, LH, .003], g.liq);
    let sm = 3; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.burbs = Array.from({ length: 6 }, (_, i) => { const b = det(F.circ(.014 + rnd() * .01), 0xb8754a, [(rnd() - .5) * W * .6, 0, .006], g.liq); b.f = rnd(); return b; });
    // hielos (cubitos redondeados con brillo y grietitas escondidas)
    const n = o.n ?? 3, lad = W * .34;
    g.hielos = Array.from({ length: n }, (_, i) => { const h = group([0, 0, .03 + i * .004], g);
      pz(F.rect(lad, lad, lad * .18), o.hielo ?? 0xb3e5ff, [0, 0, 0], h, { tinta: .012, papel: .03 });
      det(F.rect(lad * .16, lad * .5, .02), 0xffffff, [-lad * .26, lad * .08, .012], h);
      h.gr = group([0, 0, .016], h); det(tubo([[-lad * .4, lad * .3], [-lad * .05, lad * .05], [-lad * .15, -lad * .15], [lad * .3, -lad * .38]], .012, .006), 0x2a6fd0, [0, 0, 0], h.gr);
      det(tubo([[lad * .38, lad * .35], [lad * .1, lad * .1]], .01, .005), 0x2a6fd0, [0, 0, 0], h.gr); h.gr.visible = false;
      h.x0 = (i - (n - 1) / 2) * lad * .95; h.yb = .06 + lad / 2 + (i % 2) * lad * .9; h.a0 = (i - 1) * .25; h.f = i * 1.7; return h; });
    let niv = 0;
    g.llena = k => { niv = Math.max(0, Math.min(1, k)); g.liq.visible = niv > .01; g.liq.scale.y = Math.max(.001, niv);
      g.hielos.forEach((h, i) => { const sup = .06 + LH * niv - lad * .2 - (i % 2) * lad * .55; h.position.x = h.x0; h.position.y = Math.max(h.yb, sup); h.rotation.z = h.a0; }); };
    g.ch = group([0, 0, .025], g); const col = det(F.rect(.06, 1, .02), LIQ, [0, .5, 0], g.ch);
    g.sal = Array.from({ length: 5 }, (_, i) => { const q = pz(F.circ(.025), LIQ, [0, 0, .01], g.ch, { tinta: .008, papel: false }); q.a = (i / 4 - .5) * 2.4; q.f = i / 5; return q; });
    g.chorro = (t, k, alto = .6) => { g.ch.visible = k > .01; if (!g.ch.visible) return; const y0 = .06 + LH * niv, y1 = H + alto;
      col.position.y = y0 + (y1 - y0) * (1 - k) + (y1 - y0) * k / 2; col.scale.set(1 + Math.sin(t * 17) * .12, Math.max(.001, (y1 - y0) * k), 1);
      g.sal.forEach(q => { const u = (t * 2.2 + q.f) % 1; q.visible = k > .6; q.position.set(Math.sin(q.a) * .25 * u, y0 + .25 * u - .55 * u * u, .01); q.scale.setScalar(Math.max(.001, 1 - u)); }); };
    g.truena = (t, k) => g.hielos.forEach(h => { h.gr.visible = k > .05; h.gr.scale.setScalar(Math.max(.001, Math.min(1, k * 1.4)));
      const b = Math.max(0, Math.sin(t * 23 + h.f)) * k; h.position.y += b * .025; h.rotation.z = h.a0 + Math.sin(t * 31 + h.f) * .08 * k; });
    g.update = t => g.burbs.forEach(b => { const q = (t * .5 + b.f) % 1; b.position.y = LH * q; b.visible = niv > .2; });
    g.llena(0); g.chorro(0, 0); return g; }
  // PM.termometro(pos, o, padre): termómetro de cartulina (tubo blanco con rayitas y bulbo). g.nivel(k 0..1) sube/baja la columna;
  //   o: {h 1.0, color 0x3d9bff (columna; rojo 0xff4d5e para calor), copo: true (copito arriba = frío)}
  function termometro(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.h ?? 1.0, col = o.color ?? 0x3d9bff;
    pz(F.rect(.2, H, .1), 0xffffff, [0, H / 2, 0], g, { tinta: .016, papel: .05 }); pz(F.circ(.16), col, [0, 0, .01], g, { tinta: .016, papel: .05 });
    for (let i = 1; i < 6; i++) det(F.rect(.06, .015, 0), 0x9aa3b5, [.05, .12 + i * (H - .2) / 6, .012], g);
    g.col = group([0, .05, .014], g); det(F.rect(.075, 1, .03), col, [0, .5, 0], g.col);
    if (o.copo !== false) det(F.estrella(6, .09, .03), 0x8fd3ff, [.24, H - .1, .01], g);
    g.nivel = k => { g.col.scale.y = Math.max(.001, (H - .18) * Math.max(0, Math.min(1, k))); }; g.nivel(.5); return g; }
  // PM.hieloCorte(pos, o, padre): CUBO DE HIELO GIGANTE EN CORTE (para acercamientos), mide o.s (1.5) por lado. Capa de afuera azul claro y
  //   centro azul fuerte con copito. g.calienta(k): la capa de afuera se pone naranja; g.estira(t, k): la capa crece y 4 flechas naranjas
  //   empujan hacia afuera (el centro se queda igual); g.grietas(k): grietas que salen del centro hacia las esquinas; g.chispas(t, k):
  //   estrellitas amarillas de "¡crac!" en las puntas de las grietas; g.tiembla(t, k). Sirve para dilatación, choque térmico, hielo, vidrio.
  function hieloCorte(pos, o = {}, parent = null) { const g = group(pos, parent), S = o.s ?? 1.5, AZC = 0x9fdcff, NA = 0xff9a4d, c = S * .3;
    g.in = group([0, 0, 0], g); g.capa = group([0, 0, 0], g.in);
    const ca = pz(F.rect(S, S, S * .12), AZC, [0, 0, 0], g.capa, { tinta: .02, papel: .07 }); const mc = ca.children[0]; mc.material = mc.material.clone();
    det(F.rect(S * .08, S * .5, .03), 0xffffff, [-S * .4, S * .12, .012], g.capa); det(F.circ(S * .03), 0xffffff, [-S * .4, -S * .22, .012], g.capa);
    g.centro = pz(F.rect(c * 2, c * 2, S * .08), 0x4aa8ff, [0, 0, .03], g.in, { tinta: .016, papel: false });
    det(F.estrella(6, c * .45, c * .14), 0xffffff, [0, 0, .016], g.centro);
    g.gr = group([0, 0, .06], g.in); const GR = 0x1e4f9a;
    g.puntas = [];
    for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const p0 = [sx * c * .9, sy * c * .9], p3 = [sx * S * .47, sy * S * .47];
      const pts = [p0, [sx * c * 1.3, sy * c * 1.05], [sx * S * .3, sy * S * .38], [sx * S * .4, sy * S * .33], p3];
      const gg = group([0, 0, 0], g.gr); det(tubo(pts, .03, .012), GR, [0, 0, 0], gg);
      det(tubo([pts[2], [sx * S * .22, sy * S * .46]], .018, .008), GR, [0, 0, .002], gg); gg.p0 = p0; gg.visible = false; g.puntas.push({ gg, p: p3 }); }
    g.fl = [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2, f = flechaAire([Math.cos(a) * S * .63, Math.sin(a) * S * .63, .08], g.in, 1.4); f.rotation.z = a; f.color(NA); f.a = a; return f; });
    g.ch = g.puntas.map(({ p }, i) => { const e = pz(F.estrella(5, .14, .06), 0xffd640, [p[0], p[1], .09], g.in, { tinta: .01, papel: .03 }); e.f = i * .27; return e; });
    g.calienta = k => mc.material.color.setHex(mez(AZC, NA, Math.max(0, Math.min(1, k))));
    g.estira = (t, k) => { const e = 1 + .07 * k + Math.sin(t * 6) * .015 * k; g.capa.scale.setScalar(e);
      g.fl.forEach((f, i) => { const q = (t * 1.4 + i * .25) % 1, r = S * (.6 + .12 * q) * e; f.visible = k > .02; f.position.set(Math.cos(f.a) * r, Math.sin(f.a) * r, .08); f.scale.setScalar(Math.max(.001, 1.4 * k * Math.min(1, (1 - q) * 4, q * 6 + .2))); }); };
    g.grietas = k => g.puntas.forEach(({ gg }, i) => { const kk = Math.max(0, Math.min(1, k * 1.6 - i * .2)); gg.visible = kk > .02;
      gg.scale.setScalar(Math.max(.001, kk)); gg.position.set(gg.p0[0] * (1 - kk), gg.p0[1] * (1 - kk), 0); });
    g.chispas = (t, k) => g.ch.forEach(e => { const q = (t * 1.8 + e.f) % 1; e.visible = k > .02; e.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI) * 1.2)); e.rotation.z = q * 2; });
    g.tiembla = (t, k) => { g.in.position.set(Math.sin(t * 37) * .025 * k, Math.sin(t * 29 + 1) * .02 * k, 0); g.in.rotation.z = Math.sin(t * 23) * .03 * k; };
    g.calienta(0); g.estira(0, 0); g.grietas(0); g.chispas(0, 0); return g; }

  // ---- 25-nov 21:30 (hora más fría) ----
  // PM.flechasCalor(o): flechas onduladas de CALOR RADIATIVO que salen del suelo hacia el cielo (apuntan a +y local; rota el grupo para
  //   que bajen, p. ej. las del sol). o: {x0, x1, n, y0 (salida), y1 (techo / nube), fin (1.8: cuánto siguen tras y1 al escaparse), color, s, z}
  //   g.update(t, k 0..1, rebote 0..1, vel): rebote 0 = suben y se ESCAPAN por arriba del cuadro; rebote 1 = llegan a y1, se voltean y
  //   REGRESAN al suelo (nube-cobija). g.tam(k) agranda/achica las flechas (balanza sol vs suelo).
  function flechasCalor(o = {}) { const g = group([0, 0, o.z ?? .5]), n = o.n ?? 5, x0 = o.x0 ?? -1.2, x1 = o.x1 ?? 1.2, y0 = g.y0 = o.y0 ?? .1, y1 = g.y1 = o.y1 ?? 2.2;
    const col = o.color ?? 0xff6b3d, s0 = o.s ?? 1, L = .42, fin = o.fin ?? 1.8; let tam = 1;
    const pts = []; for (let i = 0; i <= 20; i++) { const y = -L / 2 + L * i / 20; pts.push([Math.sin(i / 20 * Math.PI * 2) * .045, y]); }
    const fs = []; for (let i = 0; i < n; i++) { const f = group([x0 + (n > 1 ? (x1 - x0) * i / (n - 1) : 0), y0, 0], g);
      const c = group([0, 0, 0], f); pz(tubo(pts, .05, .035), col, [0, 0, 0], c, { tinta: .012, papel: .035 });
      pz(F.poly([[-.11, 0], [.11, 0], [0, .15]]), col, [0, L / 2 - .01, .01], c, { tinta: .012, papel: .035 });
      f.f = ((i * .37) % 1); f.c = c; f.x = f.position.x; fs.push(f); }
    g.flechas = fs; g.tam = k => { tam = k; };
    g.update = (t, k = 1, reb = 0, vel = .45) => { fs.forEach(f => { const q = (t * vel + f.f) % 1;
        let y, rz = 0, a = Math.sin(q * Math.PI);
        if (reb > .5) { const up = q < .5, u = up ? q * 2 : (q - .5) * 2; y = up ? lerpN(y0, y1, u) : lerpN(y1, y0, u); rz = up ? 0 : Math.PI; a = Math.min(1, Math.min(q, 1 - q) * 8); }
        else y = lerpN(y0, y1 + fin, q);
        f.position.set(f.x + Math.sin(t * 3 + f.f * 9) * .04, y, 0); f.c.rotation.z = rz; f.scale.setScalar(Math.max(.001, s0 * tam * k * Math.min(1, a * 1.6))); });
      g.visible = k > .01; };
    const lerpN = (a, b, u) => a + (b - a) * u;
    g.update(0, 1); return g; }
  // PM.nubeCobija(pos, o): nube chibi de cartulina con carita que sostiene una COBIJA de parches colgando debajo (las nubes "tapan" el suelo).
  //   o: {s, color, cobija:[colores], expr}. g.head (A.parpadea / A.preocupa), g.cara('feliz'|'abierta'), g.update(t) mece la cobija.
  //   g.cobija.visible = false para una nube normal. g.bajo = y local del borde de abajo de la cobija.
  function nubeCobija(pos, o = {}) { const g = group(pos), s = o.s ?? 1, col = o.color ?? 0xf6f9ff, cc = o.cobija ?? [0xff6b5b, 0xffc83d, 0x2ec4a6, 0x7b5cff];
    g.cobija = group([0, -.1 * s, -.08], g); const W = 1.05 * s, H = .55 * s, cw = W / 4, ch = H / 2;
    const cb = pz(F.rect(W, H, .04), cc[0], [0, -H / 2, 0], g.cobija, { tinta: .014, papel: .05 });
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const k = (r * 4 + c + r) % cc.length;
      det(F.rect(cw - .03, ch - .03, .02), cc[k], [-W / 2 + cw * (c + .5), -H / 2 + (r ? ch / 2 : -ch / 2), .016], cb);
      if (k % 2 === 0) det(F.corazon(.12 * s), 0xffffff, [-W / 2 + cw * (c + .5), -H / 2 + (r ? ch / 2 : -ch / 2) + .02, .02], cb); }
    for (let c = 0; c < 9; c++) det(F.rect(.035 * s, .012, .004), 0xfffdf6, [-W / 2 + .06 + c * (W - .12) / 8, -H + .04, .022], cb);
    g.bajo = -.1 * s - H;
    const cu = pz(F.nube(s), col, [0, 0, 0], g, { tinta: .02, papel: .07 });
    det(F.elipse(.16 * s, .07 * s), 0xffffff, [-.32 * s, .2 * s, .016], cu, .4);
    for (const sx of [-1, 1]) pz(F.circ(.07 * s), col, [sx * .5 * s, -.1 * s, .03], g, { tinta: .012, papel: .03 });   // manitas que sostienen la cobija
    const h = g.head = group([0, .08 * s, .03], g); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .14 * s, .04 * s, .01], h); det(F.elipse(.045 * s, .08 * s), INK, [0, 0, 0], e); det(F.elipse(.017 * s, .028 * s), 0xffffff, [.012 * s, .032 * s, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .14 * s, .16 * s, .012], h); det(F.rect(.08 * s, .022 * s, .01 * s), 0x8aa0c8, [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.055 * s, .03 * s), 0xffb3c1, [sx * .25 * s, -.06 * s, .008], h);
    const bF = det(F.arco(.065 * s, .02 * s, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.03 * s, .01], h);
    const bA = det(F.elipse(.05 * s, .045 * s), 0x7a1f30, [0, -.09 * s, .01], h);
    g.cara = (e = 'feliz') => { bF.visible = e !== 'abierta'; bA.visible = e === 'abierta'; }; g.cara(o.expr ?? 'feliz');
    g.update = t => { g.cobija.rotation.z = Math.sin(t * 2.2) * .04; g.cobija.position.x = Math.sin(t * 2.2 + 1) * .02; g.rotation.z = Math.sin(t * 1.3) * .03; };
    return g; }

  // ---- 26-nov 13:30 (¿y si la Tierra tuviera dos lunas?) ----
  // PM.olaMarea(pos, o): mar de cartulina visto de frente (bloque azul con crestas de olitas, rayas de reflejo y espuma) cuyo NIVEL cambia:
  //   mareas, inundación, alberca, ola que sube. g.update(t, nivel): nivel = altura de la superficie sobre pos.y (las olitas se deslizan y
  //   suben y bajan solas). Pon arena u otra pieza DELANTE (z mayor) para que solo se vea lo que asoma. o: {w (6), fondo (3), color, espuma}
  function olaMarea(pos, o = {}) { const g = group(pos), w = o.w ?? 6, fondo = o.fondo ?? 3, col = o.color ?? 0x3d8fe0;
    const ag = g.agua = group([0, 0, 0], g);
    pz(F.rect(w, fondo, 0), col, [0, -fondo / 2, 0], ag, { tinta: false, papel: .05 });
    for (const [y, k] of [[-.2, .3], [-.45, .2], [-.75, .14]]) for (let x = -w / 2 + .3; x < w / 2; x += .9) det(F.rect(.42, .035, .017), mez(col, 0xffffff, k), [x + (y * 7 % .5), y, .016], ag);
    const cr = g.crestas = group([0, 0, .006], ag), sep = .34, n = Math.ceil(w / sep) + 4;
    for (let i = 0; i < n; i++) { const x = -w / 2 - sep * 2 + i * sep; pz(F.circ(.16), col, [x, -.05, 0], cr, { tinta: false, papel: .04 }); det(F.elipse(.08, .028), o.espuma ?? 0xeaf6ff, [x - .03, .075, .02], cr, .2); }
    g.update = (t, nivel = 0) => { ag.position.y = nivel + Math.sin(t * 2.4) * .025; cr.position.x = (t * .22) % sep; };
    g.update(0, 0); return g; }

  // ---- 26-nov 18:00 (¿por qué la leche está hasta el fondo del súper?) ----
  // PM.anaquel(pos, o, padre): estante de súper de cartulina (3 repisas) lleno de productos de colores (cajas, latas, botellas).
  //   o: {w (1.6), h (1.9), color, semilla, vacio}. g.prods = productos (cada uno con .y0); g.brinca(t, k): los productos saltan
  //   "llamando" al cliente (tentación); g.saca(i) devuelve el producto i (para moverlo al carrito). Base en pos.y; ancho = w.
  function anaquel(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 1.6, h = o.h ?? 1.9, col = o.color ?? 0xe9e2d0;
    let sm = o.semilla ?? 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    pz(F.rect(w, h, .04), osc(col, .82), [0, h / 2, -.12], g, { tinta: .02, papel: .07 });
    pz(F.rect(w - .12, h - .14, .02), osc(col, .68), [0, h / 2 + .02, -.1], g, { tinta: false, papel: false });
    const ys = [.12, h * .38, h * .7]; g.prods = [];
    const cols = [0xff6b5b, 0xffc83d, 0x2ec4a6, 0x3d9bff, 0xff8a3d, 0x9b6bff, 0xff5d8f, 0x7fcf6a];
    for (const y of ys) { pz(F.rect(w, .07, .02), col, [0, y, .02], g, { tinta: .014, papel: .04 }); det(F.rect(w, .025, .01), osc(col, .7), [0, y - .035, .035], g);
      if (o.vacio) continue; let x = -w / 2 + .1;
      while (x < w / 2 - .22) { const tipo = Math.floor(rnd() * 3), c = cols[Math.floor(rnd() * cols.length)];
        let ww, hh, pr; const gp = group([0, 0, -.04], g);
        if (tipo === 0) { ww = .2 + rnd() * .1; hh = .3 + rnd() * .14; pz(F.rect(ww, hh, .02), c, [0, hh / 2, 0], gp, { tinta: .012, papel: .03 }); det(F.rect(ww * .7, hh * .25, .01), 0xfff6e0, [0, hh * .55, .016], gp); }
        else if (tipo === 1) { ww = .16; hh = .22; pz(F.rect(ww, hh, .03), c, [0, hh / 2, 0], gp, { tinta: .012, papel: .03 }); det(F.rect(ww, .05, .01), 0xdfe3ea, [0, hh - .03, .016], gp); det(F.rect(ww, .05, .01), 0xdfe3ea, [0, .03, .016], gp); }
        else { ww = .14; hh = .4; pz(F.poly([[-.07, 0], [.07, 0], [.07, .26], [.03, .32], [.03, .4], [-.03, .4], [-.03, .32], [-.07, .26]]), c, [0, 0, 0], gp, { tinta: .012, papel: .03 }); det(F.rect(.14, .09, .01), 0xfff6e0, [0, .15, .016], gp); }
        gp.position.set(x + ww / 2, y + .035, -.04); gp.y0 = y + .035; gp.hh = hh; g.prods.push(gp); x += ww + .05 + rnd() * .04; } }
    g.brinca = (t, k = 1) => g.prods.forEach((p, i) => { const s = Math.max(0, Math.sin(t * 9 + i * 1.7)); p.position.y = p.y0 + s * .06 * k; p.rotation.z = Math.sin(t * 9 + i) * .06 * k; });
    g.saca = i => g.prods[i]; return g; }
  // PM.leche(pos, s, padre, o): cartón de leche de cartulina alto (mitad de abajo azul con gotita blanca, manchitas de vaca arriba). g.update(t, fase) se mece. o: {color}
  function leche(pos, s = 1, parent = null, o = {}) { const g = group(pos, parent); g.scale.setScalar(s); const az = o.color ?? 0x3d9bff;
    pz(F.poly([[-.17, 0], [.17, 0], [.17, .58], [0, .7], [-.17, .58]]), 0xffffff, [0, 0, 0], g, { tinta: .014, papel: .04 });
    det(F.rect(.34, .34, .0), az, [0, .17, .016], g); det(F.rect(.34, .04, .0), az, [0, .58, .016], g);
    det(F.rect(.05, .08, .0), az, [0, .73, .015], g);
    det(blob([[0, .3], [.07, .18], [.06, .12], [0, .09], [-.06, .12], [-.07, .18]]), 0xffffff, [0, 0, .018], g);
    for (const [x, y, r] of [[-.08, .46, .035], [.07, .42, .028], [.0, .5, .02]]) det(F.circ(r), 0x2b2f4a, [x, y, .018], g);
    g.update = (t, f = 0) => g.rotation.z = Math.sin(t * 3 + f) * .04; return g; }
  // PM.camion(pos, o): camión de reparto de cartulina de perfil (mira a +x; para que mire a -x: g.scale.x = -es). Caja trasera con
  //   puerta que se abre (g.abre(k) 0→1) y texto opcional (o.texto). g.update(t, vel): llantas y rebote. o: {color, caja, texto, escala}. Largo ≈ 3.4·es
  function camion(pos, o = {}) { const g = group(pos), es = o.escala ?? 1; g.scale.setScalar(es); g.es = es; const col = o.color ?? 0xff6b5b, cj = o.caja ?? 0xfff6e0;
    g.cuerpo = group([0, 0, 0], g);
    const box = pz(F.rect(2.2, 1.45, .06), cj, [-.5, 1.15, 0], g.cuerpo, { tinta: .02, papel: .07 });
    det(F.rect(2.2, .12, .0), col, [0, -.55, .016], box); det(F.rect(2.2, .06, .0), col, [0, .55, .016], box);
    if (o.texto) { const L = letrero([0, .05, .02], o.texto, { w: 1.6, h: .5, color: cj, borde: cj, tinta: '#' + col.toString(16).padStart(6, '0'), hilos: false }, box); L.traverse(m => m.castShadow = false); }
    const cab = pz(blob([[.62, .4], [.62, 1.55], [1.15, 1.6], [1.55, 1.05], [1.62, .4]]), col, [0, 0, .02], g.cuerpo, { tinta: .02, papel: .07 });
    det(blob([[.75, 1.0], [.75, 1.42], [1.1, 1.45], [1.42, 1.02]]), 0xc9ecff, [0, 0, .016], cab);
    pz(F.elipse(.08, .07), 0xffe27a, [1.58, .62, .03], cab, { tinta: .01, papel: false });
    pz(F.rect(3.25, .14, .03), 0x3a3550, [-.1, .4, -.02], g.cuerpo, { tinta: .012, papel: false });
    const hu = g.hueco = det(F.rect(.62, 1.2, .03), 0x4a3f52, [-1.25, 1.12, .09], g.cuerpo);
    const pu = g.puerta = group([-1.25, 1.12, .12], g.cuerpo); pz(F.rect(.64, 1.24, .03), osc(cj, .9), [0, 0, 0], pu, { tinta: .014, papel: .03 });
    det(F.rect(.05, .22, .02), 0x8a86a0, [.22, 0, .016], pu);
    g.abre = k => { pu.position.x = -1.25 - .72 * k; pu.position.z = .12 + .1 * k; pu.rotation.z = -.05 * k; hu.visible = k > .02; };
    g.llantas = [-1.1, 1.15].map(x => { const w = group([x, .3, .12], g); pz(F.circ(.3), 0x2b2f4a, [0, 0, 0], w, { tinta: .016, papel: .05 }); pz(F.circ(.13), 0xdfe3ea, [0, 0, .016], w, { tinta: .01, papel: false });
      for (let i = 0; i < 3; i++) det(F.rect(.2, .035, .015), 0x9aa0ad, [0, 0, .032], w, i * Math.PI / 3); return w; });
    sombraPiso(g, 1.4);
    g.update = (t, vel = 1) => { g.llantas.forEach(w => w.rotation.z = -t * 9 * vel); g.cuerpo.position.y = Math.abs(Math.sin(t * 9)) * .02 * vel; };
    g.abre(0); return g; }

  // ---- canas (26-nov 21:30) ----
  // PM.raizPelo(pos, o, padre): CORTE de piel con la raíz de UN pelo (folículo rosa con bulbo) y sus "pintoras" (células chibi cafés con
  //   pincelito que le dan color). g.canas(k 0..1): tramo blanco que crece desde la raíz (lo de arriba sigue de color);
  //   g.update(t, salidas): salidas[i] 0..1 = la pintora i se va (sale volando a un lado y se encoge); las que quedan pintan.
  //   o: {n (3), nervio (false: nervio amarillo que llega por la izquierda; g.zap(t, k) lo hace chispear), piel, colPelo, largo (2.4)}
  function raizPelo(pos, o = {}, parent = null) { const g = group(pos, parent), piel = o.piel ?? 0xe8b48c, cp = o.colPelo ?? 0x5a3a24, L = o.largo ?? 2.4, n = o.n ?? 3;
    pz(F.rect(2.6, 1.55, .1), o.dermis ?? 0xf6cdb8, [0, -.82, -.04], g, { tinta: .014, papel: .05 });
    for (const [x, y] of [[-.95, -.4], [.9, -.55], [-.7, -1.3], [.75, -1.25], [1.05, -.95], [-1.05, -.85]]) det(F.circ(.035), 0xe7a593, [x, y, .015], g);
    pz(F.rect(2.6, .2, .05), piel, [0, .02, .02], g, { tinta: .014, papel: false }); det(F.rect(2.5, .025, .0), osc(piel, .86), [0, -.05, .074], g);
    // folículo (tubito) y bulbo
    pz(F.rect(.3, 1.05, .1), 0xe8968a, [0, -.55, .05], g, { tinta: .012, papel: false }); pz(F.elipse(.3, .26), 0xe8968a, [0, -1.12, .05], g, { tinta: .012, papel: false });
    det(F.elipse(.15, .12), 0xd27566, [0, -1.15, .155], g);
    // pelo: tramo de color + tramo blanco que crece desde la raíz (pivote abajo)
    const y0 = -1.08; g.pelo = group([0, y0, .17], g);
    pz(F.rect(.11, L, .05), cp, [0, L / 2, 0], g.pelo, { tinta: .01, papel: false }); det(F.rect(.03, L * .9, .0), mez(cp, 0xffffff, .3), [-.02, L / 2, .03], g.pelo);
    const bl = group([0, 0, .035], g.pelo); pz(F.rect(.12, 1, .02), 0xf7f7fb, [0, .5, 0], bl, { tinta: .01, papel: false });
    g.canas = k => { const e = cl01(k); bl.visible = e > .005; bl.scale.y = Math.max(.001, e * L); };
    // pintoras: célula café con ojitos y pincel
    g.pintoras = []; const homes = [[-.36, -1.05], [.36, -1.05], [0, -1.38], [-.3, -1.32], [.3, -1.32]].slice(0, n);
    homes.forEach(([x, y], i) => { const c = group([x, y, .2], g); c.hx = x; c.hy = y; c.i = i;
      pz(F.circ(.13), 0x8a5a3a, [0, 0, 0], c, { tinta: .012, papel: .04 }); det(F.circ(.05), mez(0x8a5a3a, 0xffffff, .3), [-.05, .05, .018], c);
      for (const sx of [-1, 1]) { det(F.elipse(.022, .035), INK, [sx * .045, .01, .02], c); det(F.circ(.008), 0xffffff, [sx * .045 + .006, .025, .024], c); }
      det(F.arco(.035, .012, Math.PI * 1.15, Math.PI * 1.85), 0x3a1d10, [0, -.035, .02], c);
      c.pincel = group([x < 0 ? .1 : -.1, .02, .01], c); pz(F.rect(.03, .2, .01), 0xffc83d, [0, .08, 0], c.pincel, { tinta: .006, papel: false }); pz(F.elipse(.03, .05), 0x5a3a24, [0, .2, .004], c.pincel, { tinta: .006, papel: false });
      c.pincel.rotation.z = x < 0 ? -.7 : .7; if (x === 0) c.pincel.rotation.z = 0; g.pintoras.push(c); });
    if (o.nervio) { g.nervio = group([0, 0, .16], g); const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([-1.3 + u * .95, -1.0 + Math.sin(u * 9) * .07 - u * .12]); }
      pz(tubo(pts, .07, .05), 0xffc83d, [0, 0, 0], g.nervio, { tinta: .01, papel: false });
      g.chispas = [[-.4, -.82, .4], [-.55, -1.32, -.5], [-.2, -.9, 1.0]].map(([x, y, r]) => { const z = pz(F.rayo(.32), 0xfff07a, [x, y, .1], g.nervio, { tinta: .01, papel: false }); z.rotation.z = r; z.visible = false; return z; });
      g.zap = (t, k) => g.chispas.forEach((z, i) => { z.visible = k > 0 && ((t * 9 + i * 1.3) % 2) < 1.2; z.scale.setScalar(.7 + .3 * Math.sin(t * 20 + i)); }); }
    g.update = (t, salidas = []) => g.pintoras.forEach((c, i) => { const q = cl01(salidas[i] ?? 0), sx = c.hx < 0 ? -1 : c.hx > 0 ? 1 : (i % 2 ? 1 : -1);
      c.position.set(c.hx + sx * q * 1.6, c.hy + Math.sin(q * Math.PI) * .5 + q * .2, .2); c.scale.setScalar(Math.max(.001, 1 - q * .9)); c.visible = q < .98;
      c.pincel.rotation.z = (c.hx < 0 ? -.7 : c.hx > 0 ? .7 : 0) + (q < .05 ? Math.sin(t * 10 + i * 2) * .35 : 0); c.rotation.z = q * 4 * sx + (q < .05 ? Math.sin(t * 5 + i) * .06 : 0); });
    g.canas(o.k ?? 0); g.update(0); return g; }
  // PM.raton(pos, o): ratón de laboratorio de cartulina visto de lado (mira a +x). g.blanco(k 0..1): el pelaje gris se vuelve blanco
  //   (manchas blancas que crecen); g.update(t, anda 0|1): cola, bigotes y rebote; g.susto(k): orejas hacia atrás y ojos grandes. o: {color, escala}
  function raton(pos, o = {}) { const g = group(pos), es = o.escala ?? 1; g.scale.setScalar(es); g.es = es; const col = o.color ?? 0x9b97a8, ROSA = 0xffa3b8;
    g.cuerpo = group([0, 0, 0], g);
    const ptsC = []; for (let i = 0; i <= 30; i++) { const u = i / 30; ptsC.push([-.55 - u * .7, .18 + Math.sin(u * 5) * .12 - u * .05]); }
    g.cola = group([-.5, .18, -.03], g.cuerpo); pz(tubo(ptsC.map(([x, y]) => [x + .5, y - .18]), .06, .025), ROSA, [0, 0, 0], g.cola, { tinta: .01, papel: false });
    for (const x of [-.25, .25]) pz(F.elipse(.09, .06), ROSA, [x, .04, .05], g.cuerpo, { tinta: .01, papel: false });
    const body = blob([[-.55, .12], [-.5, .42], [-.2, .58], [.15, .56], [.42, .44], [.55, .22], [.5, .08], [.2, .04], [-.3, .04]]);
    pz(body, col, [0, 0, 0], g.cuerpo, { tinta: .014, papel: .05 }); det(blob([[-.4, .12], [.3, .1], [.45, .18], [-.3, .2]]), osc(col, .85), [0, 0, .016], g.cuerpo);
    g.head = group([.55, .38, .03], g.cuerpo);
    g.oreja = group([-.08, .2, -.02], g.head); pz(F.circ(.17), col, [0, 0, 0], g.oreja, { tinta: .012, papel: .04 }); det(F.circ(.1), ROSA, [0, 0, .016], g.oreja);
    pz(blob([[-.2, -.12], [-.22, .1], [-.05, .2], [.15, .12], [.33, -.02], [.3, -.1], [.05, -.16]]), col, [0, 0, .01], g.head, { tinta: .012, papel: .04 });
    pz(F.circ(.045), ROSA, [.33, -.04, .03], g.head, { tinta: .008, papel: false });
    g.ojo = group([.08, .03, .03], g.head); det(F.elipse(.035, .05), INK, [0, 0, 0], g.ojo); det(F.circ(.013), 0xffffff, [.01, .02, .004], g.ojo);
    g.bigotes = group([.28, -.06, .04], g.head); for (const a of [-.25, 0, .25]) { const b = group([0, 0, 0], g.bigotes); b.rotation.z = a; det(F.rect(.26, .012, .0), 0x6a6678, [.14, 0, 0], b); }
    det(F.elipse(.05, .03), mez(col, 0xff6f86, .4), [.12, -.08, .03], g.head);
    // manchas blancas (canas) que crecen sobre el cuerpo y la cabeza
    g.manchas = [[-.25, .3, .2], [.1, .38, .18], [.35, .25, .14], [-.05, .15, .15], [-.4, .2, .12]].map(([x, y, r]) => { const m = det(F.circ(r), 0xf7f7fb, [x, y, .02], g.cuerpo); m.scale.setScalar(.001); m.r = r; return m; });
    g.manchaCab = det(F.elipse(.2, .14), 0xf7f7fb, [0, .02, .025], g.head); g.manchaCab.scale.setScalar(.001);
    g.blanco = k => { const e = cl01(k); g.manchas.forEach((m, i) => m.scale.setScalar(Math.max(.001, cl01(e * 1.6 - i * .15) * 1.7))); g.manchaCab.scale.setScalar(Math.max(.001, cl01(e * 1.5 - .4) * 1.15)); };
    g.susto = k => { const e = cl01(k); g.oreja.rotation.z = .6 * e; g.ojo.scale.setScalar(1 + .5 * e); };
    g.update = (t, anda = 0) => { g.cola.rotation.z = Math.sin(t * 4) * .15; g.bigotes.rotation.z = Math.sin(t * 9) * .08; g.cuerpo.position.y = anda ? Math.abs(Math.sin(t * 12)) * .05 : Math.abs(Math.sin(t * 2.5)) * .012; };
    sombraPiso(g, .7); g.blanco(0); return g; }
  // PM.tijeras(pos, s, padre): tijeritas de cartulina (puntas a +x local). g.corta(k 0..1): 0 abiertas, 1 cerradas.
  function tijeras(pos, s = 1, parent = null, o = {}) { const g = group(pos, parent); g.scale.setScalar(s); const col = o.color ?? 0xff5d8f;
    g.hojas = [1, -1].map(sx => { const h = group([0, 0, sx > 0 ? .02 : 0], g);
      pz(F.poly([[0, -.02 * sx], [.55, .0], [.5, .05 * sx], [0, .05 * sx]]), 0xdfe3ea, [0, 0, 0], h, { tinta: .01, papel: false });
      pz(F.arco(.1, .05, 0, Math.PI * 2), col, [-.18, .1 * sx, 0], h, { tinta: .01, papel: false }); pz(F.rect(.14, .05, .02), col, [-.06, .05 * sx, .002], h, { tinta: .008, papel: false }); return h; });
    det(F.circ(.03), 0x5a5670, [0, 0, .05], g);
    g.corta = k => { const a = (1 - cl01(k)) * .38; g.hojas[0].rotation.z = a; g.hojas[1].rotation.z = -a; }; g.corta(0); return g; }
  // PM.copeteBlanco(p): copete de chibi BLANCO (canas) encima del pelo normal, partido en dos mitades con orilla en zigzag para que se
  //   "rompa como papel". g.aparece(k 0..1) (crece desde arriba); g.rompe(k 0..1): las mitades se separan, giran y caen.
  function copeteBlanco(p) { const g = group([0, 0, .045], p.head), Z = [[0, .57], [.04, .5], [-.03, .43], [.04, .36], [-.02, .3], [0, .26]];
    const izq = [[-.53, .02], [-.5, .32], [-.34, .5], [-.05, .56], ...Z, [-.12, .3], [-.3, .23], [-.45, .1]];
    const der = [...Z.slice().reverse(), [.08, .25], [.28, .28], [.42, .22], [.53, .1], [.52, .42], [.38, .58], [.44, .74], [.18, .68]];
    g.mitades = [izq, der].map((pts, i) => { const m = group([0, 0, 0], g); pz(blob(pts), 0xf4f4f8, [0, 0, 0], m, { tinta: .012, papel: .04 }); linea(i ? [[.1, .5], [.3, .6]] : [[-.3, .4], [-.08, .5]], .024, 0xffffff, m, .02); m.sx = i ? 1 : -1; return m; });
    g.aparece = k => { const e = cl01(k); g.visible = e > .01; g.scale.set(1, Math.max(.001, e), 1); g.position.y = .5 * (1 - e); };
    g.rompe = k => { const e = cl01(k); g.mitades.forEach(m => { m.position.set(m.sx * .35 * e, -1.4 * e * e + .15 * Math.sin(e * Math.PI), .1 * e); m.rotation.z = m.sx * -1.2 * e; }); };
    g.aparece(0); g.rompe(0); return g; }

  // ================= AVIÓN POR DENTRO, AUDÍFONOS Y TORRE CELULAR (27-nov 13:30, short del modo avión) =================
  // PM.avionCabina(o): escenario INTERIOR de avión de cartulina (como PM.cuarto): pared crema, compartimientos de equipaje arriba con
  //   foquitos, ventanillas ovaladas con cielo y nubes que pasan, alfombra azul. g.asiento(x, o) pone un asiento de frente (respaldo
  //   DETRÁS del chibi y cojín DELANTE, tapa las piernas: se ve sentado) y devuelve {sienta(p)}; g.update(t, vel) mueve las nubes.
  //   o: {ventanas:[x...] (default [-1.05, 1.05]), y (1.75), cielo, noche:false}
  function avionCabina(o = {}) { const PAR = 0xeef0f5, VY = o.y ?? 1.75, nubes = [];
    pz(F.rect(30, 30, 0), PAR, [0, 15, -3], null, { tinta: false, papel: false });
    det(F.rect(30, .05, 0), 0xd5dae4, [0, .95, -2.99]); det(F.rect(30, .05, 0), 0xd5dae4, [0, 2.45, -2.99]);                                   // molduras
    // compartimientos de equipaje (arriba) con manija y foquito de cinturón
    for (let i = -4; i <= 4; i++) { const c = pz(F.rect(1.12, .62, .1), 0xf8f9fc, [i * 1.18, 3.3, -2.5], null, { tinta: .016, papel: .05 });
      det(F.rect(.34, .05, .02), 0xaab2c2, [0, -.18, .016], c); det(F.rect(1.0, .03, 0), 0xdfe3ec, [0, .2, .016], c); }
    pz(F.rect(30, .16, 0), 0xdfe3ec, [0, 2.93, -2.45], null, { tinta: .012, papel: false });
    for (let i = -4; i <= 4; i++) { det(F.circ(.035), 0xffd640, [i * 1.18 - .2, 2.93, -2.43]); det(F.circ(.035), 0xffd640, [i * 1.18 - .08, 2.93, -2.43]); }
    // ventanillas
    const ventanas = (o.ventanas ?? [-1.05, 1.05]).map(x => { const v = group([x, VY, -2.6]); const W = .6, H = .82;
      pz(F.rect(W + .16, H + .16, .3), 0xd9dee8, [0, 0, 0], v, { tinta: .016, papel: .05 });
      pz(F.rect(W, H, .26), o.noche ? 0x2a3270 : (o.cielo ?? 0x8fd3ff), [0, 0, .016], v, { tinta: .01, papel: false });
      det(F.rect(W - .02, .2, .08), 0xc9ced8, [0, H / 2 - .11, .03], v);                                                                       // cortinilla a medio bajar
      det(F.poly([[-W * .3, -H * .3], [-W * .12, -H * .3], [W * .1, H * .25], [-W * .08, H * .25]]), 0xffffff, [0, 0, .028], v).children[0].material.transparent = true;
      for (let i = 0; i < 2; i++) { const n = det(F.nube(.13), 0xffffff, [0, -.12 - i * .2, .024], v); n.f = i * .5 + x; n.W = W; nubes.push(n); }
      return v; });
    pz(F.rect(30, 6, 0), o.alfombra ?? 0x9fb0dc, [0, -3, -1.7], null, { tinta: false, papel: false });                                         // alfombra
    for (let i = -14; i < 14; i++) for (let j = 0; j < 3; j++) det(F.circ(.03), osc(o.alfombra ?? 0x9fb0dc, .86), [i * .45 + (j & 1) * .22, -.35 - j * .5, -1.69]);
    pz(F.rect(30, .12, 0), 0xc9ced8, [0, .06, -2.97], null, { tinta: false, papel: false });                                                 // zoclo
    const asiento = (x, ao = {}) => { const col = ao.color ?? 0x3d6bff, a = group([x, 0, 0]);
      const r = pz(F.rect(.92, 1.45, .22), col, [0, 1.05, -.4], a, { tinta: .016, papel: .05 }); det(F.rect(.6, .3, .08), 0xffffff, [0, .5, .016], r);   // respaldo con funda
      det(F.rect(.7, .9, .12), osc(col, .9), [0, -.15, .014], r);
      const cj = pz(F.rect(1.0, .46, .12), col, [0, .3, .6], a, { tinta: .016, papel: .05 }); det(F.rect(.9, .08, .03), osc(col, .8), [0, .14, .016], cj);
      for (const sx of [-1, 1]) pz(F.rect(.12, .34, .05), osc(col, .7), [sx * .52, .45, .64], a, { tinta: .012, papel: .03 });                 // descansabrazos
      for (const sx of [-1, 1]) pz(F.rect(.06, .14, .02), 0x8a92a4, [sx * .35, .02, .55], a, { tinta: .01, papel: false });
      a.sienta = p => { p.position.set(x, .18, .2); return p; }; return a; };
    return { ventanas, asiento, update(t, vel = 1) { nubes.forEach(n => { const u = ((t * .22 * vel + n.f) % 1 + 1) % 1, xx = (.5 - u) * (n.W - .1);
      n.position.x = xx; n.scale.setScalar(Math.max(.001, Math.min(1, (n.W / 2 - .08 - Math.abs(xx)) / .12))); }); } };
  }
  // PM.audifonos(p, o): diadema de audífonos de piloto sobre la cabeza de un chibi (arco, copas acolchadas y micrófono).
  //   g.update(t, zumba 0..1): las copas tiemblan y salen rayitas de zumbido rojas a los lados. o: {color, colorZ}
  function audifonos(p, o = {}) { const g = group([0, 0, .07], p.head), col = o.color ?? 0x2b2f4a;
    pz(F.arco(.57, .07, .12 * Math.PI, .88 * Math.PI), col, [0, -.02, -.03], g, { tinta: .012, papel: .03 });
    const copas = [-1, 1].map(sx => { const c = group([sx * .52, -.04, 0], g); pz(F.rect(.18, .3, .08), col, [0, 0, 0], c, { tinta: .012, papel: .035 });
      det(F.rect(.1, .2, .05), 0x4a5068, [0, 0, .016], c); c.sx = sx; return c; });
    pz(tubo([[-.5, -.14], [-.42, -.34], [-.2, -.4]], .028, .028), col, [0, 0, .02], g, { tinta: .008, papel: false });
    pz(F.elipse(.06, .045), 0x4a5068, [-.17, -.4, .03], g, { tinta: .008, papel: false });
    g.bzz = zumbido([0, -.04, .02], { r: .74, alto: .36, color: o.colorZ ?? 0xff5b5b }, g);
    g.update = (t, k = 0) => { copas.forEach(c => { c.position.x = c.sx * .52 + Math.sin(t * 55 + c.sx) * .012 * k; }); g.bzz.update(t, k); };
    return g; }
  // PM.torreCel(pos, o): torre de antenas de celular de cartulina (estructura de rejilla gris, tres paneles blancos y foquito rojo arriba).
  //   g.update(t, k 0..1): el foquito parpadea y, con k, salen arcos de señal; g.top = punta (coordenadas locales). o: {alto (1.5), escala}
  function torreCel(pos, o = {}) { const g = group(pos), H = o.alto ?? 1.5; g.scale.setScalar(o.escala ?? 1);
    for (const sx of [-1, 1]) pz(tubo([[sx * .22, 0], [sx * .05, H]], .04, .04), 0x8a92a4, [0, 0, 0], g, { tinta: .01, papel: .03 });
    const pts = []; for (let i = 0; i <= 6; i++) { const y = i / 6 * H, w = .22 - .17 * i / 6; pts.push([(i & 1 ? 1 : -1) * w, y]); }
    pz(tubo(pts, .022, .022), 0xaab2c2, [0, 0, -.01], g, { tinta: .008, papel: false });
    for (const sx of [-1, 0, 1]) pz(F.rect(.1, .3, .03), 0xf8f9fc, [sx * .13, H - .12, .03 + (sx ? 0 : .01)], g, { tinta: .01, papel: .03 });
    pz(tubo([[0, H], [0, H + .25]], .025, .025), 0x8a92a4, [0, 0, 0], g, { tinta: .008, papel: false });
    const luz = pz(F.circ(.05), 0xff3b3b, [0, H + .27, .02], g, { tinta: .008, papel: false });
    g.top = [0, H + .1];
    const arcos = [0, 1, 2].map(i => pz(F.arco(.16 + i * .1, .035, Math.PI * .2, Math.PI * .8), 0x2ec4a6, [0, H + .1, .04], g, { tinta: .008, papel: .025 }));
    g.update = (t, k = 0) => { luz.visible = Math.sin(t * 5) > -.2; arcos.forEach((a, i) => { const u = ((t * 1.6 - i / 3) % 1 + 1) % 1; a.visible = k > .02; a.scale.setScalar(Math.max(.001, k * (.6 + u * .8))); }); };
    sombraPiso(g, .35); g.update(0, 0); return g; }
  // ================= NAVIDAD CÓSMICA (27-nov 18:00, ep. 1: los pastores y sus zapatos rotos) =================
  // PM.sandalia(pos, o, padre): sandalia de cuero de hace dos mil años vista de lado (punta a +x local): suela café con costura, correa del
  //   tobillo y correa de enfrente. o: {pie (color de piel; false = sandalia sola, sin pie), cuero (0x9a6234), s (escala)}.
  //   o.vista 'arriba': vista desde arriba (suela con forma de huella, para hallazgos/acercamientos).
  //   g.rompe(k 0..1, t): la correa de enfrente se revienta y cae, la punta de la suela se despega y aletea (zapato roto) y asoma el dedo.
  function sandalia(pos, o = {}, padre = null) { const g = group(pos, padre); g.scale.setScalar(o.s ?? 1);
    const cu = o.cuero ?? 0x9a6234, cu2 = osc(cu, .7), piel = o.pie ?? 0xe8b48c;
    if (o.vista === 'arriba') {   // vista desde arriba (punta hacia +y): suela con forma de huella, correa ancha cruzada, anillo del dedo y lazo del talón
      const cs = o.correas ?? osc(cu, .62);
      pz(blob([[-.09, -.24], [-.11, -.1], [-.12, .06], [-.1, .18], [-.04, .26], [.04, .27], [.1, .2], [.12, .08], [.1, -.08], [.08, -.22], [0, -.27]]), cu, [0, 0, 0], g, { tinta: .014, papel: .04 });
      det(blob([[-.06, -.2], [-.08, .0], [-.06, .16], [.03, .2], [.07, .05], [.05, -.18], [0, -.22]]), osc(cu, .88), [0, 0, .014], g);   // huella gastada
      for (const [x, y] of [[-.05, -.12], [.04, .1], [.06, -.2]]) det(F.circ(.012), cu2, [x, y, .02], g);                                 // agujeritos del uso
      g.correa = pz(F.rect(.25, .06, .02), cs, [0, .03, .03], g, { tinta: .01, papel: false, rot: .12 });                                 // correa ancha
      det(F.arco(.035, .016, 0, Math.PI * 2), cs, [-.04, .19, .03], g); linea([[-.04, .155], [-.01, .06]], .02, cs, g, .03);              // anillo del dedo
      pz(F.arco(.1, .026, Math.PI * 1.05, Math.PI * 1.95), cs, [0, -.13, .03], g, { tinta: .01, papel: false });                           // lazo del talón
      g.rompe = () => {}; return g; }
    if (o.pie !== false) { pz(blob([[-.15, -.02], [-.14, .1], [-.02, .12], [.12, .07], [.2, .0], [.18, -.03]]), piel, [0, 0, 0], g, { tinta: .012, papel: .03 });
      g.dedo = pz(F.elipse(.045, .035), piel, [.17, .0, .01], g, { tinta: .01, papel: false }); }
    const trasera = pz(F.rect(.27, .045, .02), cu, [-.055, -.045, .02], g, { tinta: .012, papel: .03 });
    det(F.rect(.23, .01, .005), cu2, [-.055, -.05, .034], g);
    const punta = group([.08, -.045, .02], g); pz(F.rect(.16, .045, .02), cu, [.07, 0, 0], punta, { tinta: .012, papel: .03 }); det(F.rect(.13, .01, .005), cu2, [.07, -.005, .014], punta);
    // correa del tobillo (tiras que suben) y correa de enfrente (cruza el empeine)
    det(F.rect(.05, .17, .01), cu, [-.1, .04, .03], g, -.15); det(F.rect(.2, .045, .01), cu, [-.07, .1, .032], g, .1);
    const fr = group([.03, -.03, .034], g); pz(F.rect(.05, .17, .01), cu, [0, .075, 0], fr, { tinta: .01, papel: false, rot: -.35 }); det(F.circ(.018), 0xe0b15a, [.03, .15, .012], fr);
    g.punta = punta; g.correa = fr; g.trasera = trasera;
    g.rompe = (k = 1, t = 0) => { fr.rotation.z = -k * (2.3 + Math.sin(t * 9) * .15); fr.position.x = .03 + .05 * k;
      punta.rotation.z = -k * (.5 + Math.sin(t * 13) * .25); if (g.dedo) { g.dedo.position.x = .17 + .1 * k; g.dedo.scale.setScalar(1 + .3 * k); } };
    g.rompe(0); return g; }
  // PM.pastor(pos, o): pastorcito chibi de hace dos mil años: túnica (falda larga) con franjas, cinto de cuerda, tocado de tela con cinta,
  //   cayado de madera en la mano derecha y SANDALIAS (PM.sandalia) en lugar de tenis. Acepta las opciones de PM.chibi (escala, boca, mira…).
  //   o: {ropa (0xc9a46a), franja (0x8a5a3a), tela (0xf2ead8), cinta (0xc0392b), cayado (true)}. p.sandalias[0|1] (izq|der), p.cayado.
  //   p.cayadoRecto(): llámalo cada cuadro después de mover el brazo derecho para que el cayado quede vertical.
  function pastor(pos, o = {}) { const ropa = o.ropa ?? 0xc9a46a, fra = o.franja ?? 0x8a5a3a, tela = o.tela ?? 0xf2ead8;
    const p = chibi(pos, { boca: 'feliz', ...o, ropa, falda: ropa, logo: false });
    for (const x of [-.17, .17]) det(F.rect(.07, .62, .01), fra, [x, .82, .04], p);                                   // franjas de la túnica
    pz(F.rect(.7, .055, .02), 0xb08850, [0, .6, .05], p, { tinta: .01, papel: false }); linea([[.05, .58], [.1, .4]], .02, 0xb08850, p, .06);   // cinto de cuerda
    const h = p.head;
    for (const sx of [-1, 1]) pz(blob([[sx * .44, .2], [sx * .62, -.15], [sx * .6, -.52], [sx * .4, -.42], [sx * .42, .05]]), tela, [0, 0, -.03], h, { tinta: .014, papel: .04 });
    pz(blob([[-.58, .08], [-.56, .4], [-.34, .68], [0, .8], [.3, .78], [.52, .66], [.6, .36], [.58, .08], [.4, .2], [0, .24], [-.4, .2]]), tela, [0, 0, .05], h, { tinta: .014, papel: .04 });
    det(blob([[-.58, .2], [-.3, .3], [0, .33], [.3, .3], [.58, .2], [.58, .12], [.3, .22], [0, .25], [-.3, .22], [-.58, .12]]), o.cinta ?? 0xc0392b, [0, 0, .066], h);
    det(blob([[.1, .7], [.36, .62], [.46, .4], [.3, .58]]), osc(tela, .9), [0, 0, .066], h);
    p.sandalias = p.piernas.map((pi, i) => { const t = pi.children[pi.children.length - 1]; t.visible = false;
      const s = sandalia([i ? .04 : -.04, -.44, .02], { pie: o.piel ?? 0xe8b48c }, pi); if (!i) s.scale.x = -1; return s; });
    if (o.cayado !== false) { const br = p.brazos[1]; const c = group([0, -.5, .07], br);
      pz(tubo([[0, -.95], [0, .55], [.02, .7], [.12, .78], [.22, .72], [.24, .6]], .05, .05), 0x8a5a2b, [0, 0, 0], c, { tinta: .012, papel: .03 });
      p.cayado = c; p.cayadoRecto = () => { c.rotation.z = -br.rotation.z; }; p.cayadoRecto(); }
    return p; }
  // PM.oveja(pos, o): borreguito de cartulina de perfil (mira a +x local; para que mire a -x: g.scale.x = -es). Lana esponjada de bolitas,
  //   cara y patitas oscuras, orejitas. Sirve con A.anda (g.patas), A.parpadea (g.head.ojos) y g.bala(k): abre la boquita (beee).
  //   o: {escala (.6), lana (0xfaf5e8), cara (0x4a4038)}
  function oveja(pos, o = {}) { const g = group(pos), es = o.escala ?? .6; g.scale.set(es, es, es * .3); g.es = es;
    const lana = o.lana ?? 0xfaf5e8, cara = o.cara ?? 0x4a4038;
    g.patas = [[-.3, -.02], [-.18, .02], [.2, -.02], [.32, .02]].map(([x, z]) => { const p = group([x, .32, z], g); p.r0 = 0;
      pz(F.rect(.08, .3, .03), cara, [0, -.15, 0], p, { tinta: .01, papel: .03 }); det(F.rect(.08, .05, .02), osc(cara, .6), [0, -.28, .014], p); return p; });
    const cu = group([0, 0, .03], g);
    for (const [x, y, r] of [[-.34, .55, .2], [-.12, .66, .23], [.14, .66, .22], [.34, .55, .19], [-.22, .42, .2], [.04, .42, .22], [.28, .42, .19], [0, .55, .25]]) pz(F.circ(r), lana, [x, y, 0], cu, { tinta: .014, papel: .04 });
    for (const [x, y] of [[-.2, .6], [.1, .7], [.2, .48]]) det(F.arco(.07, .018, .3, 2.6), osc(lana, .86), [x, y, .02], cu);
    const h = group([.5, .62, .06], g); g.head = h; h.rotation.z = h.r0 = -.15;
    for (const sx of [-1, 1]) { const e = pz(F.elipse(.1, .045), cara, [-.04, .12, sx > 0 ? .01 : -.02], h, { tinta: .01, papel: .03, rot: sx > 0 ? .5 : .9 }); e.position.x = sx > 0 ? -.1 : .02; }
    pz(blob([[-.12, .14], [.08, .16], [.2, .04], [.18, -.14], [.04, -.2], [-.12, -.08]]), cara, [0, 0, .02], h, { tinta: .012, papel: .04 });
    pz(F.circ(.09), lana, [-.06, .17, .04], h, { tinta: .01, papel: false });                                                                 // copetito de lana
    h.ojos = [group([.06, .02, .05], h)]; det(F.elipse(.03, .045), 0xffffff, [0, 0, 0], h.ojos[0]); det(F.circ(.018), INK, [.008, -.004, .004], h.ojos[0]);
    const bo = det(F.elipse(.035, .02), 0x2a201a, [.13, -.12, .05], h); bo.visible = false;
    g.bala = k => { bo.visible = k > .3; bo.scale.y = Math.max(.2, k); };
    sombraPiso(g, .55); return g; }
  // PM.desierto(o): escenario de cartulina del desierto de Judea (como PM.diorama): cielo, sol, dunas en capas, rocas y matorrales,
  //   piso arenoso con puntadas. o: {noche (false): cielo azul noche con estrellitas y una estrella grande dorada, cielo, sol (true)}
  function desierto(o = {}) { const noche = !!o.noche;
    pz(F.rect(30, 30, 0), o.cielo ?? (noche ? 0x2b3466 : 0xffe2b0), [0, 8, -4], null, { tinta: false, papel: false });
    if (noche) { let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 26; i++) det(F.estrella(4, .05, .02), 0xfff3c4, [-3 + rnd() * 6, 1.6 + rnd() * 2.6, -3.9]);
      pz(F.estrella(4, .28, .08), 0xffd640, [1.1, 3.4, -3.8], null, { tinta: .016, papel: .06 }); }
    else if (o.sol !== false) { const so = pz(F.circ(.55), 0xffc24a, [1.6, 3.6, -3.9], null, { tinta: .02, papel: .08 }); det(F.circ(.4), 0xffd877, [-.08, .08, .014], so); }
    const duna = (x, y, w, h, c, z) => { pz(blob([[-w, -1], [-w, 0], [-w * .5, h * .7], [w * .05, h], [w * .6, h * .55], [w, 0], [w, -1]]), c, [x, y, z], null, { tinta: .022, papel: .1 });
      det(blob([[w * .05, h * .96], [w * .55, h * .54], [w * .9, .05], [w * .4, .3]]), osc(c, .9), [x, y, z + .014]); };
    const tono = noche ? .62 : 1, cc = c => osc(c, tono);
    duna(-2.4, .4, 2.4, 1.5, cc(0xe7b96e), -3.0); duna(2.5, .4, 2.6, 1.9, cc(0xdca85c), -3.1); duna(.2, .3, 2.0, .95, cc(0xf0c985), -2.6);
    for (const [x, s] of [[-2.0, 1], [1.9, .8], [2.9, 1.2]]) { const r = pz(blob([[-.3, 0], [-.24, .2], [0, .3], [.26, .18], [.32, 0]]), cc(0xa88d72), [x, .02, -1.62], null, { tinta: .014, papel: .05 }); r.scale.setScalar(s); }
    for (const x of [-1.4, 1.2]) for (const a of [-.5, 0, .5]) linea([[x, .03], [x + Math.sin(a) * .22, .03 + Math.cos(a) * .22]], .025, cc(0x8a9a4a), null, -1.6);
    pz(F.rect(30, 6, 0), cc(0xeccb8f), [0, -2.95, -1.7], null, { tinta: false, papel: false });
    pz(F.rect(30, .06, 0), cc(0xd6a865), [0, .03, -1.69], null, { tinta: false, papel: false });
    for (let i = -14; i < 14; i++) { det(F.rect(.18, .03, .01), cc(0xfff0d0), [i * .4, -.35, -1.68]); det(F.rect(.18, .03, .01), cc(0xf3d6a4), [i * .4 + .2, -1.3, -1.68]); } }
  // ---- 27-nov 21:30 (café: adenosina y cafeína) ----
  // PM.ollaCafe(pos, o, padre): olla de barro de café de olla vista de frente (asas, banda de puntitos, rajita de canela y vapor).
  //   Fondo en y = 0. g.humea(t, k) anima el vapor. o: {w, color}
  function ollaCafe(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .9, h = w * .72, col = o.color ?? 0xb5542c;
    for (const sx of [-1, 1]) pz(F.arco(w * .14, .05, sx > 0 ? -1.4 : Math.PI / 2 + .17, sx > 0 ? 1.4 : Math.PI * 1.5 - .17), osc(col, .85), [sx * w * .47, h * .62, -.05], g, { tinta: .01, papel: .04 });
    pz(blob([[-w * .36, h * .9], [w * .36, h * .9], [w * .5, h * .55], [w * .44, h * .15], [w * .25, 0], [-w * .25, 0], [-w * .44, h * .15], [-w * .5, h * .55]]), col, [0, 0, 0], g, { tinta: .016, papel: .06 });
    det(F.elipse(w * .37, w * .06), osc(col, .6), [0, h * .9, .016], g); det(F.elipse(w * .31, w * .04), 0x4a2614, [0, h * .9, .02], g);
    for (let i = -3; i <= 3; i++) det(F.circ(w * .028), 0xfff1c9, [i * w * .11, h * .55, .018], g);
    det(tubo([[-w * .44, h * .42], [0, h * .38], [w * .44, h * .42]], .02, .02), 0xfff1c9, [0, 0, .018], g);
    det(F.elipse(w * .1, w * .05), mez(col, 0xffffff, .45), [-w * .26, h * .7, .02], g, .4);
    const can = pz(F.rect(w * .07, h * .5, .02), 0x8a4a22, [w * .14, h * 1.05, -.02], g, { tinta: .01, papel: .03 }); can.rotation.z = -.35;
    const vp = g.vap = group([0, h * 1.0, .03], g);
    for (let i = 0; i < 3; i++) { const v = det(tubo([[0, 0], [.06, .12], [-.05, .26], [.05, .4]], .05, .05), 0xffffff, [(i - 1) * w * .18, 0, 0], vp); v.f = i * .33; }
    g.humea = (t, k = 1) => { vp.visible = k > .02; vp.children.forEach(v => { const q = (t * .7 + v.f) % 1; v.position.y = q * .4; v.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); }); };
    g.humea(0, 1); return g; }
  // PM.medidorSueno(pos, o, padre): frasco medidor de SUEÑO (vidrio con rayitas, tapa con lunita) que se llena de líquido morado.
  //   Fondo en y = 0. g.nivel(k 0..1) llena; g.tapa(k 0..1) le pone encima una cobijita de cuadros (el cerebro "no lo nota"). o: {w, h, color}
  function medidorSueno(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .6, h = o.h ?? 1.1, col = o.color ?? 0x8f5cff;
    pz(F.rect(w, h, .1), 0xe3f4ff, [0, h / 2, 0], g, { tinta: .016, papel: .06 });
    const fl = group([0, .05, .012], g); const liq = det(F.rect(w - .1, h - .12, .06), col, [0, (h - .12) / 2, 0], fl); det(F.rect(w - .1, .05, .02), mez(col, 0xffffff, .4), [0, h - .14, .062], fl); void liq;
    for (let i = 1; i < 5; i++) det(F.rect(.1, .025, .01), 0x5a6a8a, [-w / 2 + .1, i * h / 5, .03], g);
    det(F.rect(.05, h * .6, .02), 0xffffff, [w * .3, h * .55, .034], g);
    pz(F.rect(w + .1, .16, .05), 0x3d3a5a, [0, h + .06, .01], g, { tinta: .012, papel: .04 });
    det(F.circ(.075), 0xffd640, [0, h + .06, .04], g); det(F.circ(.065), 0x3d3a5a, [.04, h + .085, .045], g);
    g.nivel = k => { fl.scale.y = Math.max(.001, k); };
    g.cob = group([0, h * .62, .12], g); pz(blob([[-w * .7, .55], [w * .7, .55], [w * .62, -.55], [-w * .66, -.5]]), 0xff6b5b, [0, 0, 0], g.cob, { tinta: .016, papel: .05 });
    for (let i = 0; i < 3; i++) det(F.rect(.06, 1.0, .01), 0xffd640, [-w * .35 + i * w * .35, 0, .016], g.cob); det(F.rect(w * 1.25, .07, .01), 0xffffff, [0, .2, .02], g.cob);
    g.tapa = k => { g.cob.visible = k > .01; g.cob.scale.set(1, Math.max(.001, k), 1); g.cob.position.y = h * .62 + (1 - k) * h * .4; };
    g.nivel(0); g.tapa(0); return g; }
  // PM.sillaReceptor(pos, o, padre): sillita de cartulina (respaldo redondo, asiento y patas) = "receptor" donde se sienta una molécula.
  //   g.asientoY = altura del asiento. o: {color, s}
  function sillaReceptor(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0x2ec4a6; g.scale.setScalar(o.s ?? 1);
    pz(F.rect(.5, .5, .2), col, [0, .62, -.35], g, { tinta: .014, papel: .05 }); det(F.circ(.07), mez(col, 0xffffff, .5), [0, .66, -.33], g);
    for (const sx of [-1, 1]) pz(F.rect(.06, .42, .02), osc(col, .7), [sx * .2, .2, .0], g, { tinta: .01, papel: .03 });
    pz(F.rect(.58, .12, .05), osc(col, .85), [0, .4, .05], g, { tinta: .014, papel: .04 }); g.asientoY = .46; return g; }
  // PM.molecula(pos, r, color, o, padre): bolita chibi de cartulina (astro con carita) con patitas. o: {antifaz: color → antifaz de "disfraz",
  //   expr}. g.update(t, f) rebota y mueve patitas; g.cara(e) cambia la boca.
  function molecula(pos, r = .16, color = 0x8f5cff, o = {}, parent = null) { const g = group(pos, parent);
    const pa = g.patas = [-1, 1].map(sx => { const q = group([sx * r * .4, -r * .8, -.04], g); pz(F.rect(.035, r * .5, .015), INK, [0, -r * .2, 0], q, { tinta: false, papel: .02 }); pz(F.elipse(.06, .035), INK, [.02, -r * .45, 0], q, { tinta: false, papel: .02 }); return q; });
    const a = astro([0, 0, 0], r, color, { expr: o.expr ?? 'feliz', papel: .05 }); g.add(a); g.cuerpo = a; g.head = a.head; g.cara = a.cara;
    if (o.antifaz) { const s = r / .5; const m = group([0, .05 * s, .025], a.head); pz(blob([[-.32 * s, .1 * s], [0, .05 * s], [.32 * s, .1 * s], [.3 * s, -.08 * s], [0, -.04 * s], [-.3 * s, -.08 * s]]), o.antifaz, [0, 0, -.004], m, { tinta: .008, papel: false });
      a.head.ojos.forEach(e => e.position.z = .04); }
    g.update = (t, f = 0, on = 1) => { a.position.y = Math.abs(Math.sin(t * 8 + f)) * .04 * on; pa.forEach((q, i) => q.rotation.z = Math.sin(t * 12 + f + i * Math.PI) * .4 * on); };
    return g; }
  // PM.balanza(pos, o, padre): balanza de dos platos de cartulina (poste, brazo y platos colgando). g.inclina(a) gira el brazo (rad; + baja el
  //   plato derecho) y los platos se quedan derechos; g.platos = [izq, der] para poner cosas encima (y = 0 del plato). o: {w, color}
  function balanza(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 1.5, col = o.color ?? 0xffc83d;
    pz(F.rect(.5, .12, .05), osc(col, .7), [0, .06, -.2], g, { tinta: .012, papel: .04 }); pz(F.rect(.1, 1.1, .03), osc(col, .8), [0, .6, -.2], g, { tinta: .012, papel: .04 });
    const br = g.brazo = group([0, 1.15, -.1], g); pz(F.rect(w, .08, .04), col, [0, 0, 0], br, { tinta: .012, papel: .04 }); det(F.circ(.06), 0xffffff, [0, 0, .02], g.brazo);
    g.platos = [-1, 1].map(sx => { const c = group([sx * w / 2, 0, .02], br); const pl = group([0, -.55, 0], c);
      linea([[-.2, .02], [0, .55]], .012, INK, pl, -.02); linea([[.2, .02], [0, .55]], .012, INK, pl, -.02);
      pz(blob([[-.28, .03], [.28, .03], [.2, -.07], [-.2, -.07]]), osc(col, .9), [0, 0, 0], pl, { tinta: .012, papel: .04 }); c.pl = pl; return pl; });
    g.inclina = a => { br.rotation.z = -a; br.children.forEach(c => { if (c.pl) c.rotation.z = a; }); }; g.inclina(0); return g; }
  // PM.ojeras(p): ojeras moradas bajo los ojos de un chibi. Regresa f(k 0..1) (0 = sin ojeras).
  function ojeras(p) { const os = p.head.ojos.map(e => { const d = det(F.arco(.07, .022, Math.PI * 1.15, Math.PI * 1.85), 0x7b5c9a, [e.position.x, e.position.y - .06, e.position.z + .002], p.head); return d; });
    return k => os.forEach(d => { d.visible = k > .02; d.scale.setScalar(Math.max(.001, k)); }); }
  // ================= GRANIZO (28-nov 13:30, pedido: ¿por qué graniza?) =================
  // PM.granizo(o): lluvia de granizo de cartulina: bolitas de hielo blancas con brillo que caen, rebotan en el piso y se quedan
  //   un ratito; además un "tapete" de bolitas en el suelo. g.update(t, k 0..1 (cuánto granizo cae), acumula 0..1 (bolitas en el suelo)).
  //   o: {n (18), x0 (-1.6), x1 (1.6), top (3.6), piso (.05), z (.4), r (.05)}
  function granizo(o = {}) { const g = group([0, 0, o.z ?? .4]), n = o.n ?? 18, x0 = o.x0 ?? -1.6, x1 = o.x1 ?? 1.6, top = o.top ?? 3.6, piso = o.piso ?? .05, r0 = o.r ?? .05;
    const bola = (r, p) => { const b = pz(F.circ(r), 0xf8fcff, [0, 0, 0], p, { tinta: .01, papel: .02 }); det(F.circ(r * .78), 0xd8eeff, [r * .12, -r * .12, .014], b); det(F.circ(r * .3), 0xffffff, [-r * .3, r * .32, .02], b); return b; };
    const bs = Array.from({ length: n }, (_, i) => { const b = bola(r0 * (.8 + (i * 7 % 5) * .1), g); b.x = x0 + (x1 - x0) * ((i * .618) % 1); b.f = (i * .37) % 1; b.zz = (i % 3) * .05; return b; });
    const suelo = Array.from({ length: Math.round(n * 1.4) }, (_, i) => { const b = bola(r0 * (.7 + (i * 3 % 4) * .1), g); b.position.set(x0 + (x1 - x0) * ((i * .382 + .1) % 1), piso + (i % 2) * .02, .1 + (i % 3) * .02); return b; });
    g.update = (t, k = 1, acu = 0) => { bs.forEach((b, i) => { const u = ((t * .8 + b.f) % 1);
        b.visible = k > .02 && (i / n) < k; const fall = Math.min(1, u / .72), y = fall < 1 ? top + (piso - top) * fall * fall : piso + Math.abs(Math.sin((u - .72) / .28 * Math.PI * 2)) * .18 * (1 - (u - .72) / .28);
        b.position.set(b.x + (fall >= 1 ? (u - .72) * .4 * (i % 2 ? 1 : -1) : 0), y, b.zz); b.rotation.z = t * 3 + i; });
      suelo.forEach((b, i) => { const s = Math.max(.001, Math.min(1, acu * suelo.length - i)); b.scale.setScalar(s); b.visible = s > .01; }); };
    g.traverse(m => { if (m.isMesh) m.castShadow = false; });   // sin sombras sucias en el piso
    g.update(0, 0, 0); return g; }
  // PM.granizoCapas(pos, o, padre): granizo partido a la mitad que muestra sus CAPAS de hielo (anillos blancos y azul claro, como cebolla).
  //   g.capas(n 0..N, puede ser decimal: el anillo de afuera crece); g.agua(k 0..1): lo tapa una gotita de agua azul (antes de congelarse);
  //   g.head.ojos (A.parpadea), g.cara('feliz'|'abierta'|'preocupa'). o: {r (.5), N (5), cara: true}
  function granizoCapas(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.r ?? .5, N = o.N ?? 5;
    const an = Array.from({ length: N }, (_, i) => { const ri = R * (i + 1) / N, a = pz(F.circ(ri), i % 2 ? 0xd6ecff : 0xfbfdff, [0, 0, .012 * (N - i)], g, { tinta: .012, papel: i === N - 1 ? .05 : false });
      det(F.arco(ri * .82, ri * .06, Math.PI * .6, Math.PI * .95), 0xffffff, [0, 0, .006], a); return a; });
    const gota = pz(F.gota(R * 2.4), 0x6cc4ff, [0, R * .35, .1], g, { tinta: .014, papel: .05 }); det(F.elipse(R * .12, R * .2), 0xd8f1ff, [-R * .3, R * .1, .016], gota);
    const h = g.head = group([0, 0, .12], g); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * R * .3, R * .05, 0], h); det(F.elipse(R * .1, R * .15), INK, [0, 0, 0], e); det(F.circ(R * .04), 0xffffff, [R * .03, R * .06, .003], e); return e; });
    const bF = det(F.arco(R * .13, R * .045, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -R * .12, .004], h), bA = det(F.elipse(R * .09, R * .08), 0x7a1f30, [0, -R * .25, .004], h);
    const bP = det(F.arco(R * .12, R * .045, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -R * .32, .004], h);
    for (const sx of [-1, 1]) det(F.elipse(R * .1, R * .055), 0xffb3c1, [sx * R * .52, -R * .15, .002], h);
    h.visible = o.cara !== false;
    let nA = N; g.capas = n => { nA = n; const r = Math.max(1, n); an.forEach((a, i) => { a.visible = i < Math.ceil(r); const s = i === Math.ceil(r) - 1 ? Math.max(.001, .6 + .4 * (r - i)) : 1; a.scale.setScalar(Math.min(1, i < r - 1 ? 1 : s)); });
      h.scale.setScalar(Math.max(.35, r / N)); };
    g.agua = k => { gota.visible = k > .01; gota.scale.setScalar(Math.max(.001, k) * Math.max(.35, Math.max(1, nA) / N)); };
    g.cara = e => { bF.visible = e === 'feliz'; bA.visible = e === 'abierta'; bP.visible = e === 'preocupa'; };
    g.capas(N); g.agua(0); g.cara(o.expr ?? 'feliz'); return g; }
  // ---- 28-nov 18:00 (estornudo con el sol) ----
  // PM.estornudo(p, o): ESTORNUDO de un chibi. g.update(t, ts): antes de ts (≈ .7 s) se prepara "a… a…" (cabeza sube, ojos se
  //   entrecierran, boca abierta, brazos se levantan); en ts sale el "¡achú!": la cabeza se va para abajo con los ojos cerrados, nube
  //   de aire blanca, gotitas azules disparadas en abanico y rayitas de impacto que se abren y desaparecen (≈ .9 s). Llama a g.update
  //   DESPUÉS de A.parpadea (controla los ojos mientras dura). g.fase(t, ts) regresa 0 (normal), 1 (preparando) o 2 (estornudando).
  //   o: {color (gotitas 0x8fd3ff), nube (0xffffff), n (10 gotitas)}. Sirve para alergias, pimienta, polvo, gripa, sol.
  function estornudo(p, o = {}) { const g = group([0, 1.5, .4], p), n = o.n ?? 10, h = p.head, y0 = h.position.y;
    const nube = pz(F.nube(.3), o.nube ?? 0xffffff, [0, -.24, .03], g, { tinta: .012, papel: .05 });
    const gs = Array.from({ length: n }, (_, i) => { const d = pz(F.circ(.035 + (i % 3) * .012), o.color ?? 0x8fd3ff, [0, 0, .02], g, { tinta: .008, papel: false });
      d.a = -Math.PI * .5 + (i / (n - 1) - .5) * Math.PI * 1.25; d.v = .9 + (i * 7 % 5) * .14; return d; });
    const rs = Array.from({ length: 6 }, (_, i) => { const r = group([0, 0, .01], g); r.rotation.z = Math.PI * (.12 + i * .152);
      pz(F.rect(.2, .035, .01), 0xffffff, [.55, 0, 0], r, { tinta: .008, papel: false }); return r; });
    g.traverse(m => { if (m.isMesh) m.castShadow = false; });
    g.fase = (t, ts) => t < ts - .7 ? 0 : t < ts ? 1 : t < ts + .9 ? 2 : 0;
    g.update = (t, ts) => { const pre = Math.min(1, Math.max(0, (t - ts + .7) / .7)), u = (t - ts) / .9, on = u >= 0 && u < 1;
      const kp = u < 0 ? pre * pre : 0, kb = on ? Math.sin(Math.min(1, u * 3) * Math.PI * .5) * (1 - Math.max(0, u - .55) / .45) : 0;
      h.position.y = y0 + .06 * kp - .1 * kb;
      if (pre > 0 && u < 1) { (h.ojos ?? []).forEach(e => e.scale.y = u >= 0 ? .1 : 1 - .75 * kp); p.boca(u >= 0 && u < .5 ? 'apretada' : 'abierta'); }
      if (p.brazos) p.brazos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = b.r0 + s * (.6 * kp + .25 * kb); });
      nube.visible = on; nube.scale.setScalar(Math.max(.001, on ? (.4 + .8 * Math.sqrt(u)) * (1 - Math.max(0, u - .6) / .4) : .001));
      gs.forEach(d => { d.visible = on && u < .85; const r = .25 + u * 1.1 * d.v; d.position.set(Math.cos(d.a) * r * 1.2, Math.sin(d.a) * r * .7 + .1, .02);
        d.scale.setScalar(Math.max(.001, 1 - u)); });
      rs.forEach((r, i) => { r.visible = on && u < .5; r.scale.setScalar(Math.max(.001, .5 + u * 1.6)); }); };
    g.update(-9, 0); return g; }
  // PM.nervio(pts, o, padre): NERVIO de cartulina = cable/tubo grueso que sigue los puntos pts [[x, y], …] con un bulbito en la punta.
  //   g.pulso(t, k, vel = .8): bolitas brillantes que viajan del primer punto al último (señal; vel < 0 = al revés); g.brilla(k 0..1): el cable se enciende
  //   (cubierta clara encima). g.punto(u) = posición local del cable (u 0..1). o: {color (0xffc83d), luz (0xfff3b0), ancho (.07), n (3 bolitas)}
  function nervio(pts, o = {}, parent = null) { const g = group([0, 0, o.z ?? 0], parent), col = o.color ?? 0xffc83d, an = o.ancho ?? .07, n = o.n ?? 3;
    const cur = new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(a, b, 0)));
    g.punto = u => cur.getPointAt(Math.min(1, Math.max(0, u)));
    pz(tubo(pts, an, an), col, [0, 0, 0], g, { tinta: .012, papel: .03 });
    const lz = pz(tubo(pts, an * .55, an * .55), o.luz ?? 0xfff3b0, [0, 0, .02], g, { tinta: false, papel: false }); lz.visible = false;
    const fin = pts[pts.length - 1]; pz(F.circ(an * 1.3), col, [fin[0], fin[1], .01], g, { tinta: .012, papel: false });
    const bs = Array.from({ length: n }, (_, i) => { const b = pz(F.circ(an * 1.05), 0xffffff, [0, 0, .04], g, { tinta: .008, papel: false }); b.f = i / n; b.visible = false; return b; });
    g.brilla = k => { lz.visible = k > .02; };
    g.pulso = (t, k, vel = .8) => bs.forEach(b => { b.visible = k > .02; if (!b.visible) return; const u = ((t * vel + b.f) % 1 + 1) % 1, q = cur.getPointAt(u);
      b.position.set(q.x, q.y, .04); b.scale.setScalar(Math.max(.001, k * Math.min(1, u * 6, (1 - u) * 6))); });
    g.traverse(m => { if (m.isMesh) m.castShadow = false; });
    return g; }
  // PM.cascoAstronauta(p, o) (28-nov 21:30): casco de astronauta sobre un chibi: burbuja de vidrio azul claro detrás de la cabeza,
  //   aro blanco con tinta, dos brillos al frente, cuello gris y mochila de oxígeno con foquito. g.foco(t) hace parpadear el foquito.
  //   o: {color (aro, 0xf4f6fb), vidrio (0xbfe6ff)}. Para que aparezca: g.scale.setScalar(k).
  function cascoAstronauta(p, o = {}) { const h = p.head, col = o.color ?? 0xf4f6fb, vid = o.vidrio ?? 0xbfe6ff;
    const g = group([0, 0, 0], h), R = .74;
    pz(F.circ(R), vid, [0, .06, -.45], g, { tinta: false, papel: false });                                     // vidrio (detrás de la cara)
    det(F.arco(R * .82, .05, Math.PI * .6, Math.PI * .95), 0xffffff, [0, .06, .075], g);                       // brillo largo arriba a la izquierda
    det(F.circ(.05), 0xffffff, [-.5, .38, .078], g);
    pz(F.arco(R, .1, 0, Math.PI * 2), col, [0, .06, .07], g, { tinta: .014, papel: .04 });                       // aro
    const cu = group([0, 0, 0], p); pz(F.rect(.62, .14, .06), 0xc9ced9, [0, 1.13, .09], cu, { tinta: .012, papel: false });   // cuello
    const mo = pz(F.rect(.74, .66, .08), col, [0, .82, -.06], cu, { tinta: .014, papel: .05 });                // mochila (asoma a los lados)
    for (const sx of [-1, 1]) det(F.rect(.06, .5, .03), 0xc9ced9, [sx * .33, 0, .015], mo);
    const fo = det(F.circ(.035), 0xff5b5b, [0, -.1, .1], cu);
    g.foco = t => { fo.visible = Math.sin(t * 5) > -.3; };
    g.partes = [g, cu]; g.aparece = k => g.partes.forEach(q => q.scale.setScalar(Math.max(.001, k)));
    return g; }
  // PM.capasAire(pos, o) (28-nov 21:30): capas de AIRE revuelto de cartulina (franjas onduladas que se alternan frías/azules y calientes/naranjas)
  //   para turbulencia, aire caliente que sube o espejismos. g.update(t, k): las franjas se mecen y ondulan (k 0..1 = cuánto se revuelven).
  //   g.desvio(y, t, k): corrimiento horizontal que sufre un rayo de luz al cruzar a la altura y (para doblar rayos de puntitos).
  //   o: {n (5), w (ancho 4), alto (1.8), frio (0x8fd3ff), calor (0xffb37a), z}
  function capasAire(pos, o = {}) { const g = group(pos), n = o.n ?? 5, W = o.w ?? 4, H = o.alto ?? 1.8, dh = H / n;
    const fr = o.frio ?? 0x8fd3ff, ca = o.calor ?? 0xffb37a;
    const fs = Array.from({ length: n }, (_, i) => { const y = -H / 2 + dh * (i + .5), pts = [], N = 36, a = dh * .38;
      for (let j = 0; j <= N; j++) { const x = -W / 2 + W * j / N; pts.push([x, a + Math.sin(j * .7 + i) * dh * .1]); }
      for (let j = N; j >= 0; j--) { const x = -W / 2 + W * j / N; pts.push([x, -a + Math.sin(j * .7 + i + 1.3) * dh * .1]); }
      const q = group([0, y, i * .004], g); const c = i % 2 ? ca : fr;
      pz(F.poly(pts), c, [0, 0, 0], q, { tinta: .01, papel: false });
      for (let k = 0; k < 4; k++) det(F.arco(.12, .02, .3, 2.8), mez(c, 0xffffff, .55), [-W / 2 + W * (k + .5) / 4 + (i % 2) * .3, 0, .014], q, Math.PI);   // remolinitos
      q.f = i * 1.7; q.y0 = y; return q; });
    g.traverse(m => { if (m.isMesh) m.castShadow = false; });
    g.update = (t, k = 1) => fs.forEach(q => { q.position.x = Math.sin(t * 1.6 + q.f) * .12 * k; q.position.y = q.y0 + Math.sin(t * 2.3 + q.f) * dh * .08 * k; q.scale.y = 1 + .08 * k * Math.sin(t * 3 + q.f); });
    g.desvio = (y, t, k = 1) => { const yl = y - g.position.y; if (yl < -H / 2 || yl > H / 2) return 0; const i = Math.min(n - 1, Math.floor((yl + H / 2) / dh));
      return k * (.09 * Math.sin(t * 4.1 + i * 1.9) + .05 * Math.sin(t * 7.3 + i)); };
    g.fs = fs; return g; }
  // PM.saturno(pos, r, o) (28-nov 21:30): Saturno de cartulina (bolita color arena con franjas y ANILLO inclinado: mitad de atrás detrás
  //   de la bolita, mitad de enfrente encima). o: {cara:false, expr, color (0xf2c77a), anillo (0xe0b25a)}. g.cara(e) y g.head como PM.astro.
  function saturno(pos, r = .4, o = {}) { const col = o.color ?? 0xf2c77a, an = o.anillo ?? 0xe0b25a;
    const g = astro(pos, r, col, { cara: o.cara ?? false, expr: o.expr, papel: .05 });
    for (const [y, k] of [[.35, .8], [-.05, .98], [-.42, .78]]) det(F.rect(r * 2 * k, r * .1, r * .05), osc(col, .88), [0, r * y, .012], g.cuerpo);
    const ar = group([0, 0, 0], g); ar.rotation.z = .3; ar.scale.y = .32;
    pz(F.arco(r * 1.55, r * .32, 0, Math.PI), an, [0, 0, -.06], ar, { tinta: .012, papel: .04 });
    pz(F.arco(r * 1.55, r * .32, Math.PI, Math.PI * 2), an, [0, 0, .06], ar, { tinta: .012, papel: .04 });
    det(F.arco(r * 1.55, r * .06, Math.PI * 1.05, Math.PI * 1.95), osc(an, .8), [0, 0, .075], ar);
    g.anillo = ar; return g; }
  // ---- comida del microondas (29-nov-2026 13:30, short del centro frío) ----
  // PM.comidaCorte(pos, o, padre): CORTE de un montoncito de comida en su plato (media elipse con N capas, de la orilla al centro; base en y = 0).
  //   Empieza toda azul (fría) con copito al centro. g.calor(k0, k): k0 0..1 calienta la capa de afuera (lo que alcanzan las microondas);
  //   k 0..1 el calor avanza capa por capa hacia el centro (el copito se encoge). g.ondas(t, k): 4 rayitas amarillas onduladas que entran
  //   desde afuera y se apagan al llegar a la capa de afuera. g.flechas(t, k): flechitas naranjas dentro que van de la orilla al centro
  //   (conducción). g.R, g.RY = radios; g.capa(i) = grupo de la capa i. Sirve para microondas, horno, asar carne, tamal, papa al horno.
  //   o: {r (.9), n (5), fria, caliente, plato, pw (ancho del plato en radios, 2.5)}
  function comidaCorte(pos, o = {}, parent = null) { const g = group(pos, parent), R = g.R = o.r ?? .9, RY = g.RY = R * .62, N = o.n ?? 5, y0 = .08;
    const FR = new THREE.Color(o.fria ?? 0x7cc6ff), CA = new THREE.Color(o.caliente ?? 0xff7a3d);
    const PW = o.pw ?? 2.5; pz(F.rect(R * PW, .09, .04), o.plato ?? 0xffffff, [0, .045, -.02], g, { tinta: .014, papel: .05 });
    det(F.rect(R * (PW - .2), .02, .01), 0xd9dde8, [0, .02, .01], g);
    const semi = (rx, ry) => { const p = []; for (let i = 0; i <= 36; i++) { const a = i / 36 * Math.PI; p.push([Math.cos(a) * rx, Math.sin(a) * ry]); } return F.poly(p); };
    const capas = Array.from({ length: N }, (_, i) => { const s = 1 - i * (.82 / N); const c = i ? det(semi(R * s, RY * s), 0x7cc6ff, [0, y0, .012 * i], g) : pz(semi(R, RY), 0x7cc6ff, [0, y0, 0], g, { tinta: .016, papel: .06 });
      const ms = []; c.traverse(m => { if (m.isMesh && !ms.length) { m.material = m.material.clone(); ms.push(m); } }); c.m = ms[0]; return c; });
    g.capa = i => capas[i];
    for (let i = 0; i < 7; i++) { const a = .3 + i * .4; det(F.circ(.035 + (i % 3) * .012), 0xffffff, [Math.cos(a) * R * .55 * (i % 2 ? .7 : 1), y0 + Math.sin(a) * RY * .5, .012 * N + .004], g); }   // grumitos
    const copo = pz(F.estrella(6, .16, .06), 0xffffff, [0, y0 + RY * .22, .012 * N + .01], g, { tinta: .01, papel: false });
    g.calor = (k0 = 0, k = 0) => { capas.forEach((c, i) => { const h = i === 0 ? k0 : cl01((k * (N - 1)) - (i - 1)); c.m.material.color.copy(FR).lerp(CA, h); });
      copo.scale.setScalar(Math.max(.001, 1 - cl01(k * 1.15))); };
    // rayitas onduladas (microondas), apuntan a +x local
    const ray = col => { const r = group([0, 0, .1], g); const pts = []; for (let i = 0; i <= 10; i++) pts.push([-.5 + i * .05, Math.sin(i / 10 * Math.PI * 4) * .045]);
      linea(pts, .035, col, r, 0); pz(F.poly([[0, -.08], [.13, 0], [0, .08]]), col, [.02, 0, 0], r, { tinta: .008, papel: false }); return r; };
    const angs = [.12, .62, 2.52, 3.02], rays = angs.map(a => { const r = ray(0xffd640); r.a = a; r.rotation.z = a + Math.PI; return r; });
    g.ondas = (t, k = 1) => rays.forEach((r, i) => { const u = ((t * .9 + i * .27) % 1 + 1) % 1, d = lerp(1.75, 1.02, u);
      r.position.set(Math.cos(r.a) * R * d, y0 + Math.sin(r.a) * RY * d, .1); r.scale.setScalar(Math.max(.001, k * Math.min(1, Math.sin(u * Math.PI) * 1.6))); });
    const fl = [.35, .9, 1.5, 2.1, 2.7].map(a => { const f = group([0, 0, .012 * N + .02], g); pz(F.poly([[-.11, -.035], [.03, -.035], [.03, -.075], [.12, 0], [.03, .075], [.03, .035], [-.11, .035]]), 0xff5b2e, [0, 0, 0], f, { tinta: .008, papel: false }); f.a = a; f.rotation.z = a + Math.PI; return f; });
    g.flechas = (t, k = 1) => fl.forEach((f, i) => { const u = ((t * .6 + i * .2) % 1 + 1) % 1, d = lerp(.88, .3, u);
      f.position.x = Math.cos(f.a) * R * d; f.position.y = y0 + Math.sin(f.a) * RY * d; f.scale.setScalar(Math.max(.001, k * Math.sin(u * Math.PI))); });
    g.calor(0, 0); g.ondas(0, 0); g.flechas(0, 0); return g; }
  // PM.platoComida(pos, o, padre): plato hondo visto desde arriba (elipse) con comida encima; g.dona(k 0..1): la comida se acomoda en ANILLO
  //   (le sale un hueco al centro y se abre un poco); g.menea(t, k): cuchara que da vueltas por el anillo con remolino; g.vapor(t, k): rayitas de
  //   vapor. g.comida = grupo de la comida. o: {w (1.2), color (comida), plato}
  function platoComida(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.2, col = o.color ?? 0xe8823a, PL = o.plato ?? 0xffffff;
    pz(F.elipse(W / 2, W * .25), PL, [0, 0, 0], g, { tinta: .016, papel: .06 }); det(F.elipse(W * .4, W * .19), osc(PL, .9), [0, .01, .01], g);
    const cm = g.comida = group([0, .02, .02], g); pz(F.elipse(W * .33, W * .15), col, [0, 0, 0], cm, { tinta: .012, papel: .05 });
    for (let i = 0; i < 9; i++) { const a = i * .7, r = (i % 3 + 1) / 3.4; det(F.circ(.028 + (i % 2) * .015), [0xffd9a0, 0x7fb24a, 0xc94f2a][i % 3], [Math.cos(a) * W * .3 * r, Math.sin(a) * W * .13 * r, .012], cm); }
    const hueco = group([0, .02, .045], g); det(F.elipse(W * .16, W * .075), osc(PL, .9), [0, 0, 0], hueco); linea([[-W * .16, 0], [-W * .11, -W * .055], [0, -W * .075], [W * .11, -W * .055], [W * .16, 0]], .012, osc(col, .7), hueco, .002);
    const rem = group([0, .02, .05], g); [0, 1].forEach(i => det(F.arco(W * (.17 + i * .07), .016, 0, Math.PI * 1.2), osc(col, .72), [0, 0, i * .002], rem)); rem.scale.y = .45;
    const cu = group([0, 0, .08], g); pz(F.elipse(.06, .045), 0xc9cfdb, [0, 0, 0], cu, { tinta: .01, papel: false }); pz(F.rect(.035, .5, .02), 0xc9cfdb, [.0, .27, 0], cu, { tinta: .01, papel: false }); cu.rotation.z = -.35;
    const vap = [0, 1, 2].map(i => { const v = group([(i - 1) * W * .18, .1, .06], g); linea([[0, 0], [.03, .07], [-.03, .14], [.02, .21]], .022, 0xffffff, v, 0); return v; });
    g.dona = k => { hueco.scale.setScalar(Math.max(.001, cl01(k) * (1 + .25 * Math.sin(cl01(k) * Math.PI)))); cm.scale.set(1 + .08 * k, 1 + .08 * k, 1); };
    g.menea = (t, k = 1) => { const a = t * 4.2; cu.visible = rem.visible = k > .02; cu.position.set(Math.cos(a) * W * .22, .02 + Math.sin(a) * W * .1 + .02, .08); cu.scale.setScalar(Math.max(.001, k));
      rem.rotation.z = -t * 3; rem.scale.set(k, .45 * k, 1); };
    g.vapor = (t, k = 1) => vap.forEach((v, i) => { const u = ((t * .7 + i * .33) % 1 + 1) % 1; v.position.y = .1 + u * .3; v.scale.setScalar(Math.max(.001, k * Math.sin(u * Math.PI))); });
    g.dona(0); g.menea(0, 0); g.vapor(0, 0); return g; }
  // ---- 29-nov 18:00 (Navidad Cósmica ep. 2: ¿los peces en el río beben?) ----
  // PM.pez(pos, o): pececito chibi de cartulina DE PERFIL (mira a +x; para mirar a -x: g.scale.x = -es). Cuerpo ovalado con escamitas y panza
  //   clara, cola de abanico, aleta de arriba (g.dorsal) y aleta de lado (g.aleta, la "manita"), ojo grande con brillo y ceja (A.parpadea y
  //   A.preocupa sirven: g.head), chapita y branquia (g.branquia = [x, y] local del pez: para que entren/salgan gotitas, sal, etc.).
  //   g.boca('feliz'|'abierta'|'no'|'o'|'sorbe') · g.nada(t, k): menea cola y aletas y flota · g.mano = grupo en la punta de la aleta (para
  //   sostener un vasito). o: {escala (.6), color, aletas, panza, gorrito (false: gorro navideño), tipo 'rio'|'mar', boca}
  function pez(pos, o = {}) { const g = group(pos), es = o.escala ?? .6; g.scale.set(es, es, es * .3); g.es = es;
    const mar = o.tipo === 'mar', col = o.color ?? (mar ? 0x5b6cff : 0xffa24a), al = o.aletas ?? (mar ? 0xffd640 : 0xff6b5b), pa = o.panza ?? mez(col, 0xffffff, .5);
    const h = g.head = group([0, 0, 0], g); h.r0 = 0;
    const cola = g.cola = group([-.4, 0, -.02], h);
    pz(blob([[.04, .06], [-.16, .22], [-.34, .3], [-.27, 0], [-.34, -.3], [-.16, -.22], [.04, -.06]]), al, [0, 0, 0], cola, { tinta: .014, papel: .05 });
    for (const a of [-1, 0, 1]) linea([[-.06, a * .03], [-.25, a * .19]], .014, osc(al, .8), cola, .016);
    const dor = g.dorsal = group([-.05, .22, -.03], h); pz(blob([[-.22, 0], [-.14, .12], [.02, .17], [.16, .07], [.18, -.02]]), al, [0, 0, 0], dor, { tinta: .012, papel: .04 });
    pz(blob([[-.44, 0], [-.3, .22], [0, .29], [.3, .22], [.46, .02], [.3, -.2], [0, -.27], [-.3, -.2]]), col, [0, 0, 0], h, { tinta: .016, papel: .06 });
    det(blob([[-.34, -.07], [0, -.11], [.3, -.09], [.38, -.03], [.24, -.17], [0, -.25], [-.26, -.18]]), pa, [0, 0, .014], h);
    for (const [x, y] of [[-.24, .08], [-.12, .15], [-.12, .01], [-.24, -.06], [-.01, .09]]) det(F.arco(.05, .014, -1.2, 1.2), osc(col, .82), [x, y, .016], h);   // escamitas
    linea([[.11, .17], [.07, .06], [.07, -.06], [.11, -.16]], .02, osc(col, .68), h, .018);                                                       // branquia
    g.branquia = [.08, 0];
    ojoM(h, [.25, .04, .02], .075, .095, mar ? 0x2b2f4a : 0x3a2a1a, .6);
    const ce = det(F.rect(.11, .026, .014), osc(col, .55), [.25, .16, .03], h); ce.sx = -1; h.cejas = [ce];
    det(F.elipse(.045, .028), 0xff8fa3, [.31, -.09, .02], h);                                                                                   // chapita
    const ale = g.aleta = group([.0, -.08, .05], h); ale.r0 = .45; ale.rotation.z = .45;
    pz(blob([[.02, .02], [-.03, -.1], [-.17, -.17], [-.14, -.03]]), al, [0, 0, 0], ale, { tinta: .012, papel: false });
    g.mano = group([-.12, -.15, .02], ale);
    const B = (shape, x, y) => { const m = det(shape, 0x5a1e2a, [x, y, .03], h); m.visible = false; return m; };
    const bocas = { feliz: B(F.arco(.045, .018, Math.PI * 1.1, Math.PI * 1.9), .39, -.01), abierta: B(F.elipse(.035, .045), .41, -.05), o: B(F.circ(.026), .42, -.04),
      no: B(F.arco(.045, .018, Math.PI * .15, Math.PI * .85), .39, -.09), sorbe: B(F.elipse(.02, .014), .44, -.03) };
    g.boca = k => Object.entries(bocas).forEach(([n, m]) => m.visible = n === k); g.boca(o.boca ?? 'feliz');
    if (o.gorrito) { const gr = g.gorrito = group([.1, .24, .04], h); gr.rotation.z = -.3;
      pz(blob([[-.13, 0], [.13, 0], [.02, .2], [-.12, .3], [-.2, .26]]), 0xe0393e, [0, .02, 0], gr, { tinta: .012, papel: .04 });
      pz(F.rect(.3, .07, .02), 0xffffff, [0, .02, .012], gr, { tinta: .01, papel: false }); pz(F.circ(.05), 0xffffff, [-.2, .26, .012], gr, { tinta: .01, papel: false }); }
    g.nada = (t, k = 1) => { cola.rotation.z = Math.sin(t * 9) * .28 * k; dor.rotation.z = Math.sin(t * 9 + 1) * .06 * k; ale.rotation.z = ale.r0 + Math.sin(t * 7) * .22 * k;
      h.position.y = Math.sin(t * 2.2) * .03 * k; h.rotation.z = Math.sin(t * 2.2 + .5) * .04 * k; };
    g.traverse(m => { if (m.isMesh) m.castShadow = false; });   // bajo el agua no tira sombra en el fondo
    return g; }
  // PM.rio(o): escenario de RÍO de cartulina visto en CORTE (como acuario): orilla de enfrente nevada con pinitos con foquitos navideños,
  //   agua azul con rayitas de luz y olitas en la superficie (o.nivel = y de la superficie, 2.2), fondo de piedritas y algas que se mecen y
  //   burbujitas que suben. o.mar:true → mar (azul oscuro, arena, corales y estrellita de mar, sin orilla). o.fondo: y del fondo (-.35).
  //   o.orilla: {x0, x1, y} bordo de tierra nevada AL FRENTE (z -.6) donde se para un chibi. Regresa { update(t) }.
  function rio(o = {}) { const mar = !!o.mar, N = o.nivel ?? 2.2, AG = o.color ?? (mar ? 0x2463b8 : 0x5cb8ec), CI = o.cielo ?? (mar ? 0x9fd3f5 : 0xbfe3f5), FY = o.fondo ?? -.35;
    let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    pz(F.rect(30, 30, 0), CI, [0, 8, -4], null, { tinta: false, papel: false });
    const focos = [];
    if (!mar) { pz(blob([[-6, -1], [-6, .25], [-2, .45], [0, .3], [2.4, .5], [6, .3], [6, -1]]), 0xf4f8ff, [0, N, -3.2], null, { tinta: .02, papel: .08 });
      for (const [x, s] of [[-2.2, 1], [-1.15, .75], [1.25, .9], [2.3, 1.1], [.05, .62]]) { const p = group([x, N + .32, -3.1]); p.scale.setScalar(s);
        pz(F.rect(.1, .25, .02), 0x8a5a3a, [0, .1, 0], p, { tinta: .01, papel: .04 });
        for (const [y, w] of [[.2, .36], [.45, .28], [.67, .2]]) { pz(F.poly([[-w, 0], [w, 0], [0, .34]]), 0x2e8b57, [0, y, .01], p, { tinta: .012, papel: .05 }); det(F.poly([[-w * .45, .2], [w * .45, .2], [0, .34]]), 0xffffff, [0, y, .03], p); }
        [[-.2, .26], [.16, .42], [-.1, .55], [.08, .76]].forEach(([fx, fy], i) => { const f = det(F.circ(.045), [0xffd640, 0xff5b5b, 0x7bd3ff, 0x9bff7a][(i + focos.length) % 4], [fx, fy, .05], p); f.f = rnd() * 6; focos.push(f); }); }
    } else for (const [x, y] of [[-2.3, 3.6], [2, 4.1]]) pz(F.nube(1.2), 0xffffff, [x, y, -3.4], null, { tinta: .02, papel: .08 });
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(30, i ? 1.0 : 8), new THREE.MeshBasicMaterial({ color: osc(AG, .86 - i * .035) }));   // agua sin luz (las placas grandes se lavaban a blanco)
      m.position.set(0, i ? N - .5 - i * 1.0 + .5 : N - 4, -2.4 + i * .002); group([0, 0, 0]).add(m); }
    const rs = []; for (let i = 0; i < 12; i++) { const r = det(F.rect(.35 + (i % 3) * .15, .035, .01), mez(AG, 0xffffff, .3), [0, 0, -2.37]); r.f = rnd(); r.yy = N - .35 - (i % 5) * .48; rs.push(r); }
    const cr = group([0, N, -2.35]), sep = .34; for (let i = 0; i < 34; i++) { const x = -5.8 + i * sep; pz(F.circ(.16), AG, [x, -.06, 0], cr, { tinta: false, papel: .04 }); det(F.elipse(.08, .028), 0xeaf6ff, [x - .03, .065, .02], cr, .2); }
    const FO = mar ? 0xe9cf9c : 0x9a8a74; const lecho = pz(blob([[-6, -3], [-6, 0], [-3, .08], [-1, -.02], [1.5, .1], [6, 0], [6, -3]]), FO, [0, FY, -2.2], null, { tinta: .02, papel: false }); lecho.traverse(m => { if (m.isMesh) m.receiveShadow = false; });   // sin manchas de sombra en el fondo
    for (let i = 0; i < 16; i++) { const x = -2.6 + i * .36 + rnd() * .1; pz(F.elipse(.07 + rnd() * .06, .05 + rnd() * .03), mar ? [0xf7e2b8, 0xd9b98a][i % 2] : [0x8f96a3, 0xb8a084, 0x6f7a86][i % 3], [x, FY + .03, -2.1], null, { tinta: .01, papel: .03 }); }
    const algas = []; for (const [x, h, c] of (mar ? [[-1.25, .9, 0x2fa36b], [1.3, 1.1, 0x3fb877], [-2.2, 1.2, 0x2fa36b]] : [[-1.3, 1.0, 0x3d9a4a], [1.25, 1.2, 0x4fae5a], [.55, .7, 0x3d9a4a], [-2.2, 1.3, 0x4fae5a]])) {
      const a = group([x, FY, -2.15]); a.f = rnd() * 6; algas.push(a); let y = 0;
      for (let k = 0; k < 4; k++) { const hh = h / 4; pz(F.elipse(.07, hh * .62), c, [(k % 2 ? .04 : -.04), y + hh * .5, 0], a, { tinta: .01, papel: .03, rot: k % 2 ? -.2 : .2 }); y += hh * .85; } }
    if (mar) { for (const [x, c] of [[-.7, 0xff7a9a], [.85, 0xff9a5b], [2.0, 0xc77dff]]) { const co = group([x, FY + .02, -2.12]);
        for (const [a, L] of [[0, .55], [-.5, .4], [.5, .42], [-.9, .25], [.9, .28]]) pz(capsula(L, .07, .06), c, [0, 0, 0], co, { tinta: .01, papel: .03, rot: a }); algas.push(co); co.f = rnd() * 6; }
      pz(F.estrella(5, .14, .06), 0xff6b5b, [-1.9, FY + .08, -2.0], null, { tinta: .01, papel: .03 }); }
    const bu = []; for (let i = 0; i < 9; i++) { const b = det(F.arco(.035 + (i % 3) * .015, .012, 0, Math.PI * 2), 0xeaf6ff, [0, 0, -2.0]); b.f = rnd(); b.x = -2.4 + rnd() * 4.8; bu.push(b); }
    let ori = null; if (o.orilla) { const { x0 = -6, x1 = 6, y = .02 } = o.orilla;
      ori = pz(blob([[x0, -3], [x0, y], [x1 - .15, y], [x1, y - .25], [x1 + .05, -3]]), 0x8a6a4a, [0, 0, -.6], null, { tinta: .02, papel: .06 });
      pz(blob([[x0, y - .06], [x0, y + .06], [x1 - .14, y + .06], [x1 + .02, y - .14], [x1 - .1, y - .18], [x1 - .4, y - .08]]), 0xf7fbff, [0, 0, -.58], null, { tinta: .012, papel: false });
      for (let x = x0 + .3; x < x1 - .3; x += .55) det(F.rect(.18, .03, .01), 0xa88a68, [x, y - .5 - (Math.round(x * 3) % 2) * .4, -.58]); }
    return { update(t) { rs.forEach(r => { r.position.set(((r.f * 6 + t * .12) % 6) - 3, r.yy, -2.37); });
      cr.position.x = (t * .22) % sep; cr.position.y = N + Math.sin(t * 2.4) * .02;
      algas.forEach(a => a.rotation.z = Math.sin(t * 1.6 + a.f) * .12);
      bu.forEach(b => { const u = (t * .25 + b.f) % 1; b.position.set(b.x + Math.sin(t * 2 + b.f * 9) * .06, lerp(FY + .1, N - .1, u), -2.0); b.visible = u < .97; });
      focos.forEach(f => f.scale.setScalar(Math.sin(t * 3 + f.f) > -.3 ? 1 : .55)); } }; }
  // ================= DÉJÀ VU (29-nov 21:30) =================
  // PM.cuerpoCorte(pos, o, padre) (30-nov 13:30): CORTE de frente de un cuerpo chibi (cabeza con carita + torso abierto) con el CAMINO
  //   panza → sangre → pulmones → boca. Mide ~2 × 3.3 sin escalar (pies del torso en y ≈ -1.5, coronilla en y ≈ 1.75); escala ≈ .7.
  //   g.ruta(i, u 0..1) → [x, y] local (i = 0 lado derecho, 1 lado izquierdo): u 0 estómago, .15–.55 tubo rojo de sangre, .6 pulmón,
  //   .62–.95 tráquea, 1 boca. g.boca = [x, y] de la boca. g.bolitas(t, k, u0, u1, vel): bolitas (o.color, amarillas = azufre) viajan
  //   por la ruta (u0 = u1 → se quedan bamboleándose ahí). g.respira(t, k): pulmones se inflan. g.jugos(t, k, rebota 0..1): gotitas
  //   de jugo gástrico dan vueltas en la panza y, con rebota, salen botadas (no pueden con las bolitas). g.cara(e) 'feliz'|'abierta'|'duda'.
  //   g.esofago(u) → [x, y] de la boca (u 0) al estómago (u 1), para meter comida. Sirve para digestión, respirar, alcohol, olores, medicinas.
  function cuerpoCorte(pos, o = {}, parent = null) { const g = group(pos, parent), PIEL = o.piel ?? 0xe8b48c, IN = 0xffe6d6, RO = 0xff9fb6, SA = 0xe8423c, PU = 0xff8fa8;
    // silueta: cabeza + cuello + torso
    pz(F.elipse(.55, .5), PIEL, [0, 1.25, 0], g, { tinta: .018, papel: .07 });
    pz(blob([[-.16, .82], [.16, .82], [.2, .72], [.78, .56], [.88, .2], [.82, -1.5], [-.82, -1.5], [-.88, .2], [-.78, .56], [-.2, .72]]), PIEL, [0, 0, -.004], g, { tinta: .018, papel: .07 });
    det(blob([[-.1, .78], [.1, .78], [.14, .66], [.68, .5], [.76, .18], [.7, -1.4], [-.7, -1.4], [-.76, .18], [-.68, .5], [-.14, .66]]), IN, [0, 0, .014], g);
    // carita (vista de frente) con pelo
    pz(blob([[-.56, 1.3], [-.5, 1.6], [-.2, 1.77], [.2, 1.77], [.5, 1.6], [.56, 1.3], [.4, 1.48], [.1, 1.52], [-.2, 1.5], [-.42, 1.44]]), 0x3a2416, [0, 0, .012], g, { tinta: .014, papel: false });
    const ojos = [-1, 1].map(sx => { const e = group([sx * .18, 1.28, .03], g); det(F.elipse(.055, .085), INK, [0, 0, 0], e); det(F.circ(.022), 0xffffff, [.015, .03, .004], e); return e; });
    for (const sx of [-1, 1]) det(F.elipse(.07, .04), 0xff9f9f, [sx * .32, 1.13, .02], g);
    const cejas = [-1, 1].map(sx => { const c = det(F.rect(.13, .03), INK, [sx * .18, 1.42, .03], g); c.sx = sx; return c; });
    const bocas = { feliz: det(F.arco(.09, .03, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, 1.12, .03], g), abierta: det(F.elipse(.075, .065), 0x7a1f30, [0, 1.06, .03], g),
      duda: det(F.rect(.12, .03), 0x7a1f30, [0, 1.05, .03], g) };
    g.boca = [0, 1.06]; g.head = { ojos, cejas }; g.cara = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e;
      cejas.forEach(c => { c.rotation.z = e === 'duda' ? -c.sx * .35 : 0; }); }; g.cara(o.expr ?? 'feliz');
    // esófago (detrás) y estómago
    const ES = [[-.05, .98], [-.08, .6], [-.12, .1], [-.05, -.35], [.1, -.55]];
    det(tubo(ES, .07, .07), mez(RO, IN, .35), [0, 0, .016], g);
    pz(blob([[-.1, -.38], [.22, -.36], [.48, -.5], [.48, -.82], [.18, -1.0], [-.22, -.95], [-.3, -.72], [-.08, -.66], [.08, -.58]]), RO, [0, 0, .02], g, { tinta: .014, papel: false });
    det(tubo([[-.02, -.48], [.3, -.5], [.38, -.7], [.16, -.88]], .02, .02), osc(RO, .85), [0, 0, .024], g);
    // tubos rojos de sangre: del estómago a cada pulmón (por los lados)
    const RD = [[.25, -.7], [.62, -.62], [.7, -.2], [.66, .12], [.46, .2]], RI = [[.0, -.85], [-.45, -.8], [-.66, -.4], [-.68, .0], [-.6, .16], [-.46, .2]];
    for (const r of [RD, RI]) { det(tubo(r, .075, .075), osc(SA, .7), [0, 0, .021], g); det(tubo(r, .05, .05), SA, [0, 0, .023], g); }
    // tráquea y pulmones
    det(tubo([[0, .98], [0, .45], [.0, .36]], .085, .085), 0xf3c9b8, [0, 0, .026], g);
    for (const y of [.9, .8, .7, .6, .5]) det(F.rect(.11, .018), 0xd9a494, [0, y, .03], g);
    const pul = [1, -1].map(sx => { const l = group([sx * .36, .12, .03], g); pz(blob([[0, .36], [sx * .22, .28], [sx * .3, 0], [sx * .26, -.3], [sx * .08, -.34], [-sx * .05, -.1], [-sx * .03, .22]].map(([x, y]) => [x - sx * .1, y])), PU, [0, 0, 0], l, { tinta: .014, papel: false });
      for (const [x, y] of [[.0, .12], [sx * .1, -.05], [-sx * .02, -.18]]) det(tubo([[x, y + .05], [x + sx * .05, y - .04]], .014, .014), osc(PU, .8), [0, 0, .014], l); return l; });
    det(tubo([[-.26, .36], [0, .42], [.26, .36]], .05, .05), 0xf3c9b8, [0, 0, .029], g);
    // ruta de las bolitas
    const cur = pts => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
    const T = cur([[0, .3], [0, .6], [0, .85], [0, 1.06]]);
    const rutas = [cur([[.15, -.65], ...RD, [.36, .1]]), cur([[.1, -.7], ...RI, [-.36, .1]])], est = cur(ES);
    const segm = (c, u) => { const v = c.getPointAt(Math.min(1, Math.max(0, u))); return [v.x, v.y]; };
    g.ruta = (i, u) => u < .6 ? segm(rutas[i], u / .6) : u < .62 ? segm(rutas[i], 1) : u < .66 ? (([a, b]) => [a + (0 - a) * (u - .62) / .04, b + (.3 - b) * (u - .62) / .04])(segm(rutas[i], 1)) : segm(T, (u - .66) / .34);
    g.esofago = u => segm(est, u);
    const col = o.color ?? 0xffd640;
    g.bs = Array.from({ length: o.n ?? 6 }, (_, i) => { const b = group([0, 0, .06], g); pz(F.circ(.06), col, [0, 0, 0], b, { tinta: .012, papel: false });
      det(F.circ(.018), 0xffffff, [-.02, .02, .014], b); b.i = i; b.f = i / (o.n ?? 6); b.visible = false; return b; });
    g.bolitas = (t, k, u0 = 0, u1 = 1, vel = .45) => g.bs.forEach(b => { b.visible = k > .01; if (!b.visible) return;
      const u = u0 === u1 ? u0 : u0 + ((t * vel + b.f) % 1) * (u1 - u0); let [x, y] = g.ruta(b.i % 2, u);
      if (u0 === u1 && u0 < .05) { x = .12 + Math.cos(b.f * 6.28 + t * 1.5) * .16; y = -.68 + Math.sin(b.f * 6.28 + t * 1.8) * .1; }
      b.position.set(x, y, .06); b.scale.setScalar(Math.max(.001, k) * (1 + .1 * Math.sin(t * 6 + b.i))); });
    g.jg = [0, 1, 2, 3].map(i => { const j = group([0, 0, .07], g); pz(blob([[0, .07], [.045, 0], [.03, -.04], [-.03, -.04], [-.045, 0]]), 0x7fe0a0, [0, 0, 0], j, { tinta: .01, papel: false }); j.i = i; j.visible = false; return j; });
    g.jugos = (t, k, rebota = 0) => g.jg.forEach(j => { j.visible = k > .01; if (!j.visible) return; const a = j.i / 4 * 6.28 + t * 2.2, r = .3 + .25 * rebota;
      j.position.set(.12 + Math.cos(a) * r * .95, -.68 + Math.sin(a) * r * .5, .07); j.rotation.z = a + Math.PI / 2 + Math.sin(t * 9 + j.i) * .5 * rebota; j.scale.setScalar(Math.max(.001, k) * 1.1); });
    g.respira = (t, k) => pul.forEach((l, i) => { const s = 1 + k * .1 * Math.sin(t * 4); l.scale.set(s, s, 1); });
    return g; }
  // PM.fantasma(obj, op, tinte): vuelve TRANSLÚCIDO un personaje u objeto ya armado (copia "eco"/recuerdo/fantasma).
  //   Clona los materiales (no afecta a otros), mezcla el color hacia `tinte` (0.5) y regresa obj.opacidad(k) para animarlo (0..1 × op).
  function fantasma(obj, op = .4, tinte = 0xdff1ff) { const ms = [];
    obj.traverse(m => { if (!m.isMesh || !m.material) return; m.material = m.material.clone(); m.material.transparent = true; m.material.depthWrite = false;
      if (m.material.color && !m.material.map) m.material.color.lerp(new THREE.Color(tinte), .5); m.castShadow = false; ms.push(m.material); });
    obj.opacidad = k => { ms.forEach(mt => mt.opacity = op * Math.max(0, Math.min(1, k))); obj.visible = k > .01; }; obj.opacidad(1); return obj; }
  // PM.archivero(pos, o): archivero de cartulina de n cajones (vista de lado, cajones salen hacia +x).
  //   g.abre(i, k 0..1) saca el cajón i (0 = arriba); o.vacios = [índices] sin carpetas (cajón vacío con telarañita); g.cajones[i].carpetas.
  //   o: {n, w, h, color}. Alto total ≈ h, base en y = 0.
  function archivero(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 3, w = o.w ?? .9, h = o.h ?? 1.5, col = o.color ?? 0x7fa6b8, ch = h / n;
    g.cajones = [];
    for (let i = 0; i < n; i++) { const y = h - ch * (i + .5), c = group([0, y, .02 + i * .004], g); c.x0 = 0;
      const vacio = (o.vacios ?? []).includes(i);
      // cuerpo del cajón (interior oscuro) + carpetas asomando
      pz(F.rect(w * .92, ch * .72, .03), osc(col, .55), [0, 0, -.03], c, { tinta: .012, papel: .03 }); det(F.rect(w * .84, ch * .5, .01), 0x3d3a5a, [0, .02, .0], c);
      c.carpetas = group([0, ch * .3, -.045], c);
      if (!vacio) [0xffc83d, 0xff6b5b, 0x2ec4a6, 0xffffff, 0x7b5cff].forEach((cc, k) => pz(F.rect(w * .13, ch * .5, .01), cc, [-w * .34 + k * w * .17, (k % 2) * .03, -k * .002], c.carpetas, { tinta: .01, papel: .03, rot: (k - 2) * .05 }));
      else { for (const [rr, z] of [[.3, .01], [.19, .012], [.09, .014]]) det(F.arco(ch * rr, .014, Math.PI * .5, Math.PI), 0xffffff, [w * .4, ch * .25, z], c); for (const a of [.55, .75, .95]) det(F.rect(.012, ch * .32, .01), 0xffffff, [w * .4 - Math.sin(a * Math.PI) * ch * .15, ch * .25 - Math.cos(a * Math.PI) * -ch * .15, .015], c, a * Math.PI); }
      // frente del cajón con jaladera
      c.frente = pz(F.rect(.1, ch * .9, .04), osc(col, 1.08), [w / 2 + .03, 0, .03], c, { tinta: .014, papel: .04 });
      det(F.rect(.05, ch * .22, .02), 0xd9dde8, [w / 2 + .1, 0, .05], c);
      c.vacio = vacio; g.cajones.push(c); }
    // carcasa (tapa los cajones cerrados) 
    g.caja = pz(F.rect(w, h, .06), col, [0, h / 2, .06], g, { tinta: .018, papel: .06 });
    for (let i = 1; i < n; i++) det(F.rect(w * .94, .025, .01), osc(col, .78), [0, h - ch * i, .095], g);
    det(F.rect(w * .1, h * .9, .01), osc(col, .88), [w * .4, h / 2, .093], g);
    g.abre = (i, k) => { const c = g.cajones[i]; if (!c) return; const e = Math.max(0, Math.min(1, k)); c.position.x = e * w * .7; c.position.z = .02 + i * .004 + (e > .02 ? .1 : 0); };
    return g; }
  // ---- 30-nov 18:00 (pie fuera de la cobija) ----
  // PM.pie(pos, o, padre): PIE descalzo de cartulina visto de lado (dedos hacia +x, talón en x≈0, suela en y=0, tobillo sube hasta y≈.55).
  //   g.frio(k): la piel se pone azul (pie helado); g.tiembla(t, k); g.calcetin(k): calcetín navideño (rojo, rayas blancas, punta verde)
  //   que baja y se pone (k 0→1); g.vasos(t, k): tres vasitos rojos por dentro (rayos X) que se ENSANCHAN y abren sus compuertas (k 0→1)
  //   y laten; g.asoma(k): el pie sale deslizándose hacia +x (pon el grupo detrás de una cobija). o: {piel, s, calcetin: color}
  //   Para pies fríos/calientes, sueño, circulación, calcetines, termorregulación.
  function pie(pos, o = {}, parent = null) { const g = group(pos, parent), piel = o.piel ?? 0xe8b48c, AZ = 0x9cc4ff, cc = o.calcetin ?? 0xe8423c;
    g.scale.setScalar(o.s ?? 1); g.in = group([0, 0, 0], g);
    const forma = [[-.14, .58], [-.15, .16], [-.11, .02], [.02, -.02], [.3, -.02], [.47, .03], [.5, .11], [.44, .19], [.3, .2], [.13, .26], [.07, .36], [.07, .58]];
    const pp = pz(blob(forma), piel, [0, 0, 0], g.in, { tinta: .016, papel: .05 }); const mp = pp.children[0]; mp.material = mp.material.clone();
    const dedo = pz(F.elipse(.075, .07), piel, [.455, .12, .012], g.in, { tinta: .012, papel: false }); const md = dedo.children[0]; md.material = md.material.clone();
    det(F.elipse(.035, .028), 0xfff0e8, [.49, .14, .02], g.in);                                                    // uñita
    det(tubo([[.04, .05], [.18, .09], [.3, .06]], .012, .008), osc(piel, .8), [0, 0, .012], g.in);              // arco
    det(F.arco(.05, .035, Math.PI * .1, Math.PI * .9), osc(piel, .78), [-.02, .3, .012], g.in);                 // tobillito
    g.frio = k => { const c = mez(piel, AZ, Math.max(0, Math.min(1, k))); mp.material.color.setHex(c); md.material.color.setHex(c); };
    g.tiembla = (t, k) => { g.in.position.x = Math.sin(t * 41) * .018 * k; g.in.rotation.z = Math.sin(t * 33) * .03 * k; };
    // calcetín navideño
    g.cal = group([0, 0, .035], g.in); const fc = forma.map(([x, y]) => [x * 1.06 - .005, y * 1.06 - .01]);
    pz(blob(fc), cc, [0, 0, 0], g.cal, { tinta: .016, papel: .05 });
    det(blob([[.36, -.03], [.51, .02], [.54, .12], [.47, .21], [.36, .22]]), 0x2ec4a6, [0, 0, .012], g.cal);   // punta verde
    det(blob([[-.17, -.03], [.02, -.03], [.02, .14], [-.16, .14]]), 0x2ec4a6, [0, 0, .012], g.cal);            // talón verde
    for (const y of [.3, .42]) det(F.rect(.23, .045, 0), 0xffffff, [-.04, y, .014], g.cal);                    // rayas
    pz(F.rect(.27, .1, .02), 0xffffff, [-.04, .6, .016], g.cal, { tinta: .012, papel: false });                // resorte
    det(F.estrella(5, .05, .022), 0xffd640, [.2, .1, .016], g.cal);
    g.calcetin = k => { k = Math.max(0, Math.min(1, k)); g.cal.visible = k > .01; g.cal.position.y = (1 - k) * .55; g.cal.scale.set(1, Math.max(.001, .5 + .5 * k), 1); };
    // vasitos con compuertas (rayos X)
    g.vs = [[.05, .06], [.12, .12], [.19, .02]].map(([y, x0], i) => { const v = group([x0, y, .12], g.in);
      v.tb = pz(F.rect(.3, .04, .012), 0xff3b5c, [.12, 0, 0], v, { tinta: .008, papel: false });
      v.pt = [-1, 1].map(sy => { const d = group([.12, sy * .02, .01], v); det(F.rect(.022, .035, 0), 0xffd640, [0, sy * .018, .014], d); d.sy = sy; return d; }); v.f = i * 1.3; return v; });
    g.vasos = (t, k) => { k = Math.max(0, Math.min(1, k)); g.vs.forEach(v => { v.visible = k > .01; const lat = 1 + .12 * Math.sin(t * 6 + v.f) * k;
      v.tb.scale.y = Math.max(.001, (.5 + .9 * k) * lat); v.pt.forEach(d => { d.rotation.z = -d.sy * 1.3 * k; d.position.y = d.sy * (.01 + .018 * k); }); }); };
    g.asoma = k => { g.in.position.x = -.6 * (1 - Math.max(0, Math.min(1, k))); };
    g.frio(0); g.calcetin(0); g.vasos(0, 0); return g; }
  // ================= MAR SALADO (30-nov 21:30) =================
  // PM.costa(o) (30-nov 21:30): escenario del CICLO LLUVIA → RÍO → MAR de cartulina (como PM.diorama, cabe en ±1.43): cielo, MONTAÑA de roca
  //   con carita (izquierda, cima en x ≈ -1.1, y ≈ 1.72), NUBE que llueve sobre ella, RÍO que baja serpenteando hasta el MAR (derecha,
  //   desde x = o.marX hasta la orilla, superficie en y = o.marY) y SOL con lentes oscuros. Regresa g con:
  //   g.update(t) olitas y río; g.lluvia(t, k) gotas de la nube que pegan en la roca; g.ruta(u) → [x, y] (u 0 = roca, .15–.85 río, 1 = mar);
  //   g.sal(t, p, n, u0, u1, esc) n cristalitos blancos de sal que viajan por la ruta separados (p 0..1 avance; p = 0 → brincan en u0; al llegar
  //   a u = 1 se reparten dentro del mar); g.acumula(t, k) cristales que se juntan dentro del mar (k 0..1 = cuántos, hasta 34);
  //   g.vaporMar(t, k) rizos de vapor que suben del mar; g.solOn(t, k) el sol aparece con pop y gira sus rayos; g.montana.cara(e)
  //   'feliz'|'abierta'|'apretada' (g.montana.head sirve para A.parpadea / A.preocupa); g.nube.cara(e) 'feliz'|'sopla'.
  //   o: {marX (.35), marY (.62), sol (true), nube (true), cielo}. Sirve para lluvia, erosión, ríos, sal, evaporación, clima, agua.
  function costa(o = {}) { const g = group([0, 0, 0]), MX = o.marX ?? .35, MY = o.marY ?? .62, AG = 0x2f86d8, RI = 0x6fc6f7;
    const c01 = k => Math.max(0, Math.min(1, k));
    let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    pz(F.rect(30, 30, 0), o.cielo ?? 0xbfe3f5, [0, 8, -4], g, { tinta: false, papel: false }).traverse(m => { if (m.isMesh) m.receiveShadow = false; });   // sin sombras de sol/nube en el cielo
    for (const [x, y, s] of [[2.7, 3.5, .9], [-3.0, 3.9, .8]]) pz(F.nube(s * 1.4), 0xffffff, [x, y, -3.6], g, { tinta: .02, papel: .08 });
    // montaña de roca con carita
    const mo = g.montana = group([-1.0, 0, -2.5], g);
    const SUP = [[-1.5, -.6], [-1.4, .18], [-.9, .95], [-.45, 1.5], [-.1, 1.72], [.2, 1.6], [.55, 1.15], [.95, .6], [1.4, .08], [1.6, -.6]];
    pz(blob(SUP), 0x9a8b7a, [0, 0, 0], mo, { tinta: .02, papel: .08 });
    det(blob([[-.05, 1.7], [.2, 1.6], [.55, 1.15], [.95, .6], [1.4, .08], [1.0, .05], [.55, .6], [.2, 1.1]]), 0x877967, [0, 0, .014], mo);
    det(blob([[-.32, 1.55], [-.1, 1.72], [.12, 1.64], [.05, 1.5], [-.1, 1.56], [-.22, 1.46]]), 0xf4f8ff, [0, 0, .016], mo);   // nievecita
    for (const [x, y, r] of [[-.85, .5, .08], [.6, .35, .07], [-1.15, .15, .06], [.25, .75, .05]]) det(F.elipse(r * 1.4, r), 0xb5a794, [x, y, .016], mo);
    const h = mo.head = group([-.1, .95, .03], mo); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .14, .05, .01], h); det(F.elipse(.045, .075), INK, [0, 0, 0], e); det(F.elipse(.017, .026), 0xffffff, [.012, .03, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .14, .16, .012], h); det(F.rect(.09, .024, .01), 0x5a4c3e, [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.06, .032), 0xd98f86, [sx * .25, -.07, .008], h);
    const bM = { feliz: det(F.arco(.065, .02, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.04, .01], h), abierta: det(F.elipse(.05, .055), 0x7a1f30, [0, -.1, .01], h),
      apretada: det(F.rect(.13, .035, .01), 0x7a1f30, [0, -.1, .01], h) };
    mo.cara = (e = 'feliz') => { for (const k in bM) bM[k].visible = k === e; }; mo.cara('feliz');
    const ySup = x => { const P = SUP.slice(1, -1).map(([a, b]) => [a - 1.0, b]); for (let i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (x - P[i][0]) / (P[i + 1][0] - P[i][0])); return 0; };
    // ruta roca → río → mar
    const R = [[-.78, 1.47], [-.62, 1.2], [-.72, .94], [-.47, .7], [-.2, .5], [.05, .36], [MX + .05, .3], [MX + .4, .36]];
    const L = [0]; for (let i = 1; i < R.length; i++) L.push(L[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
    g.ruta = u => { const d = c01(u) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / (L[i] - L[i - 1] || 1);
      return [lerp(R[i - 1][0], R[i][0], k), lerp(R[i - 1][1], R[i][1], k)]; };
    // río (tubo azul con rayitas de corriente)
    const rioP = R.slice(1, 7).map(([x, y]) => [x, y]); rioP[rioP.length - 1] = [MX + .2, .3];
    linea(rioP, .17, 0xf4f8ff, g, -2.33); linea(rioP, .12, RI, g, -2.3);
    const rr = []; for (let i = 0; i < 5; i++) { const r = det(F.rect(.07, .02, .01), 0xdff4ff, [0, 0, -2.27], g); r.f = i / 5; rr.push(r); }
    // mar
    const mar = group([0, 0, -2.2], g);
    pz(F.rect(6, 3, 0), AG, [MX + 3, MY - 1.5, 0], mar, { tinta: .02, papel: .05 });
    for (const [y, k] of [[MY - .2, .3], [MY - .42, .2]]) for (let x = MX + .25; x < 3; x += .55) det(F.rect(.26, .03, .012), mez(AG, 0xffffff, k), [x + (y * 7 % .3), y, .016], mar);
    const cr = group([0, MY, .02], mar), sep = .26; for (let i = 0; i < 16; i++) { const x = MX + .05 + i * sep; pz(F.circ(.12), AG, [x, -.04, 0], cr, { tinta: false, papel: .04 }); det(F.elipse(.06, .022), 0xeaf6ff, [x - .02, .05, .02], cr, .2); }
    pz(blob([[MX - .2, -1], [MX - .2, .12], [MX + .05, .2], [MX + .2, .1], [MX + .35, -1]]), 0xe9c48f, [0, 0, -2.15], g, { tinta: .014, papel: .05 });   // puntita de arena donde entra el río
    // suelo (como diorama): arena + pasto del lado de la montaña
    pz(F.rect(30, 6, 0), 0xe9c48f, [0, -2.95, -1.7], g, { tinta: false, papel: false });
    pz(blob([[-6, -.4], [-6, .1], [-1.2, .14], [-.4, .1], [-.05, .04], [.1, -.4]]), 0x8fd47a, [0, 0, -1.69], g, { tinta: .014, papel: .04 });
    for (let i = -14; i < 14; i++) det(F.rect(.18, .03, .01), 0xfff3dc, [i * .4, -.35, -1.68], g);
    // nube que llueve
    const nu = g.nube = group([-1.15, 2.42, -2.0], g); nu.visible = o.nube !== false;
    pz(F.nube(.95), 0xf3f6fb, [0, 0, 0], nu, { tinta: .016, papel: .06 }); det(F.elipse(.42, .1), 0xdfe6f0, [.02, -.1, .014], nu);
    const ojN = [-1, 1].map(sx => det(F.arco(.04, .016, 0, Math.PI), INK, [sx * .12, .06, .02], nu));
    const bN = { feliz: det(F.arco(.045, .016, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.01, .02], nu), sopla: det(F.circ(.03), 0x7a1f30, [0, -.03, .02], nu) };
    nu.cara = (e = 'feliz') => { for (const k in bN) bN[k].visible = k === e; }; nu.cara('feliz'); nu.ojos = ojN;
    const gotas = []; for (let i = 0; i < 12; i++) { const d = det(F.gota(.075), 0x5cb8ec, [0, 0, -1.98], g); d.x = -1.5 + (i % 6) * .14 + rnd() * .06; d.f = rnd(); d.visible = false; gotas.push(d); }
    const salpica = gotas.map(() => { const s = det(F.arco(.05, .014, 0, Math.PI), 0x8fd3ff, [0, 0, -1.97], g); s.visible = false; return s; });
    g.lluvia = (t, k = 1) => gotas.forEach((d, i) => { const u = (t * 1.5 + d.f) % 1, y0 = 2.25, y1 = ySup(d.x) + .04, y = lerp(y0, y1, u);
      d.visible = k > .02; d.scale.setScalar(Math.max(.001, k)); d.position.set(d.x, y, -1.98);
      const s = salpica[i]; s.visible = k > .02 && u > .82; s.position.set(d.x, y1 - .02, -1.97); s.scale.setScalar(Math.max(.001, (u - .82) / .18 * 1.4 * k)); });
    // sol con lentes oscuros
    const so = g.sol = astro([.95, 2.2, -2.0], .3, 0xffd23d, { rayos: true }); g.add(so);
    for (const sx of [-1, 1]) det(F.elipse(.085, .062), 0x1f1b2e, [sx * .1, .03, .03], so.head);
    linea([[-.03, .05], [.03, .05]], .018, 0x1f1b2e, so.head, .03); det(F.elipse(.025, .012), 0xffffff, [-.13, .06, .035], so.head, .4);
    so.visible = o.sol !== false; [so, nu].forEach(q => q.traverse(m => { if (m.isMesh) m.castShadow = false; }));
    g.solOn = (t, k = 1) => { so.visible = k > .01; so.scale.setScalar(Math.max(.001, k)); so.rayos.rotation.z = t * .6; so.rayos.scale.setScalar(1 + Math.sin(t * 5) * .06 * k); };
    // cristalitos de sal
    const cristal = () => { const c = pz(F.poly([[0, .055], [.042, 0], [0, -.055], [-.042, 0]]), 0xffffff, [0, 0, 0], g, { tinta: .01, papel: false }); det(F.elipse(.012, .02), 0xdff1ff, [-.01, .015, .012], c); c.visible = false; return c; };
    const viaje = Array.from({ length: 10 }, (_, i) => { const c = cristal(); c.f = i * 1.7; c.mx = MX + .25 + rnd() * 1.05; c.my = .12 + rnd() * (MY - .28); return c; });
    g.sal = (t, p = 0, n = 6, u0 = 0, u1 = 1, esc = 1) => viaje.forEach((c, i) => { if (i >= n || p <= 0) { c.visible = false; return; } c.visible = true;
      const pi = c01(p * 1.8 - i / Math.max(1, n - 1) * .8), u = lerp(u0, u1, pi);
      if (u >= .999) { c.position.set(c.mx + Math.sin(t * 1.3 + c.f) * .04, c.my + Math.sin(t * 1.7 + c.f) * .03, -2.1); c.rotation.z = Math.sin(t + c.f) * .3; c.scale.setScalar(1); return; }
      const [x, y] = g.ruta(u), sal = pi <= 0 ? Math.abs(Math.sin(t * 7 + c.f)) * .06 : Math.sin(t * 9 + c.f) * .015;
      c.position.set(x + (pi <= 0 ? (i - n / 2) * .05 : 0), y + .03 + sal, -2.1); c.rotation.z = t * 3 + c.f; c.scale.setScalar(Math.max(.001, esc)); });
    const monton = Array.from({ length: 34 }, () => { const c = cristal(); c.f = rnd() * 6; c.mx = MX + .2 + rnd() * 1.15; c.my = .1 + rnd() * (MY - .26); return c; });
    g.acumula = (t, k = 0) => monton.forEach((c, i) => { const s = c01(k * 34 - i); c.visible = s > .01; c.scale.setScalar(Math.max(.001, s > .99 ? 1 : Math.sin(s * Math.PI * .75) * 1.25));
      c.position.set(c.mx + Math.sin(t * 1.2 + c.f) * .03, c.my + Math.sin(t * 1.5 + c.f) * .025, -2.1); c.rotation.z = Math.sin(t * .8 + c.f) * .4; });
    // rizos de vapor que suben del mar
    const rizos = Array.from({ length: 6 }, (_, i) => { const r = group([0, 0, -2.05], g); linea([[0, 0], [.05, .07], [0, .14], [-.05, .21], [0, .28]], .028, 0xffffff, r, 0); r.f = i / 6; r.x = MX + .25 + (i % 3) * .38 + (i > 2 ? .18 : 0); r.visible = false; return r; });
    g.vaporMar = (t, k = 0) => rizos.forEach(r => { const u = (t * .45 + r.f) % 1; r.visible = k > .02; r.position.set(r.x + Math.sin(u * 8 + r.f * 6) * .06, MY + .02 + u * 1.15, -2.05);
      r.scale.setScalar(Math.max(.001, k * Math.sin(Math.min(1, u * 1.2) * Math.PI) * 1.1)); r.rotation.z = Math.sin(u * 6) * .3; });
    g.update = t => { cr.position.x = (t * .2) % sep; cr.position.y = MY + Math.sin(t * 2.4) * .02;
      rr.forEach(r => { const [x, y] = g.ruta(.15 + ((t * .25 + r.f) % 1) * .7); r.position.set(x, y + .01, -2.27); });
      nu.position.x = -1.15 + Math.sin(t * .9) * .04; };
    g.marX = MX; g.marY = MY; g.solOn(0, o.sol === false ? 0 : 1); g.lluvia(0, 0); g.vaporMar(0, 0); g.update(0); return g; }
  // ---- 1-dic 13:30 (tortilla doradita / reacción de Maillard) ----
  // PM.sartenCarne(pos, o, padre): sartén de cartulina vista desde arriba (elipse negra con mango a +x) con bistecs encima; el primero con carita.
  //   g.dora(k 0..1): se doran (café dorado + marcas); g.gris(k): se cuecen grises (sin dorar); g.moja(k): gotitas de agua encima;
  //   g.vapor(t, k): nubes de vapor que suben; g.chispas(t, k): chispitas de chisporroteo; g.carita(e) ('feliz'|'triste'|'abierta'|'duda').
  //   o: {w 1.3, lleno:false (amontonado: 6 bistecs encimados; si no, 2 con espacio), cara:true, mango: ángulo del mango (0 = a +x)}. g.topY = arriba de la sartén.
  function sartenCarne(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.3, H = W * .42, NEG = 0x34313d;
    const mg = group([0, 0, 0], g), am = o.mango ?? 0; mg.rotation.z = am; const rm = 1 / Math.sqrt((Math.cos(am) / (W / 2)) ** 2 + (Math.sin(am) / (H / 2)) ** 2) - .04;   // el mango sale de la orilla
    pz(F.rect(W * .5, W * .07, .03), NEG, [rm + W * .25, 0, -.03], mg, { tinta: .014, papel: .04 }); det(F.circ(W * .022), 0x9aa3b5, [rm + W * .45, 0, .0], mg);
    pz(F.elipse(W / 2, H / 2), NEG, [0, 0, 0], g, { tinta: .018, papel: .05 }); det(F.elipse(W / 2 - .06, H / 2 - .045), 0x4a4656, [0, -.01, .012], g);
    det(F.arco(W * .36, .025, 2.2, 2.7), 0x6d6a7c, [0, -.03, .016], g); g.topY = H / 2;
    const rr = o.lleno ? W * .15 : W * .17;
    const lug = o.lleno ? [[-.05, .0, 1], [-.3, .05, .9], [.24, .04, .9], [-.16, -.07, .85], [.12, -.08, .85], [.33, -.04, .8]] : [[-.2, -.01, 1], [.22, 0, .9]];
    const forma = r => blob([[-r * 1.1, -r * .25], [-r * .95, r * .45], [-r * .25, r * .7], [r * .55, r * .58], [r * 1.12, r * .12], [r * .85, -r * .5], [0, -r * .62], [-r * .72, -r * .6]]);
    const ov = (s, c, z, par) => { const m = det(s, c, [0, 0, z], par); m.traverse(q => { if (q.isMesh) { q.material = q.material.clone(); q.material.transparent = true; q.material.opacity = 0; q.material.depthWrite = false; } }); return m; };
    const setOp = (m, k) => m.traverse(q => { if (q.isMesh) q.material.opacity = k; });
    g.piezas = lug.map(([x, y, s], i) => { const r = rr * s, a = astro([x * W, y * W, .04 + (o.lleno ? (i < 1 ? .06 : .01 * i) : .02)], r, 0xe58f8f, { forma: forma(r), cara: i === 0 && o.cara !== false, papel: .045 }); g.add(a);
      if (i === 0) a.position.z = o.lleno ? .12 : .06;
      det(F.elipse(r * .35, r * .12), 0xfff0e6, [r * .45, -r * .15, .013], a.cuerpo, .3);   // grasita
      a.gr = ov(forma(r * .96), 0x9e9290, .015, a.cuerpo); a.dor = ov(forma(r * .96), 0xd0913f, .016, a.cuerpo);
      a.mar = (i === 0 && o.cara !== false ? [-.75, .75] : [-.4, 0, .4]).map(dx => { const m = det(F.rect(r * .14, r * .9, .004), 0x6b3415, [dx * r, 0, .019], a.cuerpo, .5); m.scale.setScalar(.001); return m; });
      a.gotas = [[-.5, .3], [.3, .35], [.55, -.2], [-.2, -.3]].map(([gx, gy]) => { const d = det(F.gota(r * .3), 0x8fd3ff, [gx * r, gy * r, .03], a.cuerpo); d.scale.setScalar(.001); return d; });
      a.f = i * 1.3; return a; });
    g.cara0 = g.piezas[0];
    g.dora = k => g.piezas.forEach(a => { setOp(a.dor, Math.min(1, k) * .9); a.mar.forEach(m => m.scale.setScalar(Math.max(.001, cl1((k - .4) / .4)))); });
    g.gris = k => g.piezas.forEach(a => setOp(a.gr, Math.min(1, k) * .85));
    g.moja = k => g.piezas.forEach(a => a.gotas.forEach((d, j) => d.scale.setScalar(Math.max(.001, cl1(k * 1.4 - j * .1)))));
    g.carita = e => { if (g.cara0.cara) g.cara0.cara(e); };
    g.nubes = []; for (let i = 0; i < 5; i++) { const v = pz(F.nube(.26), 0xffffff, [0, 0, .3], g, { tinta: .012, papel: false }); v.traverse(q => { if (q.isMesh) { q.material = q.material.clone(); q.material.transparent = true; q.material.opacity = 0; q.material.depthWrite = false; } }); v.f = i / 5; v.x0 = (i - 2) * W * .17; g.nubes.push(v); }
    g.vapor = (t, k) => g.nubes.forEach(v => { const q = (t * .55 + v.f) % 1; v.visible = k > .02; v.position.set(v.x0 + Math.sin(t * 2 + v.f * 7) * .07, H * .2 + q * 1.1, .3); setOp(v, k * .8 * Math.sin(q * Math.PI)); v.scale.setScalar(.6 + q * .8); });
    g.chs = Array.from({ length: 7 }, (_, i) => { const c = det(F.estrella(4, .07, .025), i % 2 ? 0xffd640 : 0xffffff, [0, 0, .32], g); c.f = i / 7; c.x0 = (i / 6 - .5) * W * .8; c.visible = false; return c; });
    g.chispas = (t, k) => g.chs.forEach(c => { const q = (t * 1.6 + c.f) % 1; c.visible = k > .02 && q < .8; c.position.set(c.x0 + Math.sin(c.f * 9) * .05 * q, H * .25 + Math.sin(q * Math.PI) * .32, .32); c.scale.setScalar(Math.max(.001, k * (1 - q) * 1.3)); c.rotation.z = q * 4; });
    g.dora(0); g.gris(0); g.moja(0); g.vapor(0, 0); g.chispas(0, 0); return g; }
  // ---- 1-dic 18:00 (Navidad Cósmica ep. 3: estrella de Belén) ----
  // PM.cometa(pos, r, o): cometa de cartulina: núcleo blanco con brillo, coma azulada y COLA larga en 3 capas que sale hacia -x local
  //   (viaja hacia +x: rota el grupo). g.cola (escala x para alargar), g.brilla(t) hace ondular la cola y titilar la coma.
  //   o: {L (largo de cola, 1.8), color (núcleo 0xfffbe8), coma (0xbfe9ff), colaCol ([0x8fd3ff, 0xd6f1ff, 0xffffff])}
  function cometa(pos, r = .16, o = {}) { const g = group(pos), L = o.L ?? 1.8, cc = o.colaCol ?? [0x8fd3ff, 0xd6f1ff, 0xffffff];
    g.cola = group([0, 0, -.1], g); g.capas = [];
    [[1, 1.25, 0], [.82, .85, .02], [.6, .45, .04]].forEach(([kl, kw, z], i) => { const c = group([0, 0, z], g.cola);
      pz(F.poly([[r * .3, r * kw], [-L * kl * .4, r * kw * .75], [-L * kl, r * .08], [-L * kl, -r * .08], [-L * kl * .4, -r * kw * .75], [r * .3, -r * kw]]), cc[i], [0, 0, 0], c, { tinta: i ? false : .012, papel: .04 });
      g.capas.push(c); });
    g.coma = pz(F.circ(r * 1.55), o.coma ?? 0xbfe9ff, [0, 0, -.02], g, { tinta: .012, papel: .05 });
    const nu = pz(F.circ(r), o.color ?? 0xfffbe8, [0, 0, .03], g, { tinta: .014, papel: .05 });
    det(F.elipse(r * .35, r * .2), 0xffffff, [-r * .3, r * .4, .016], nu, .4);
    g.brilla = t => { g.capas.forEach((c, i) => { c.scale.y = 1 + .12 * Math.sin(t * 6 + i * 1.7); c.rotation.z = Math.sin(t * 3 + i) * .025; }); g.coma.scale.setScalar(1 + .08 * Math.sin(t * 9)); };
    return g; }
  // PM.jupiter(pos, r, o): Júpiter de cartulina (como PM.saturno): bolita crema con FRANJAS cafés y naranjas y la Gran Mancha Roja.
  //   o: {cara:false, expr}. g.cara(e), g.head como PM.astro.
  function jupiter(pos, r = .4, o = {}) { const g = astro(pos, r, 0xf0cf9e, { cara: o.cara ?? false, expr: o.expr, papel: .05 });
    for (const [y, k, h, c] of [[.55, .66, .1, 0xc98a52], [.25, .93, .14, 0xb5703f], [-.08, .99, .09, 0xe6a868], [-.38, .86, .15, 0xb5703f], [-.68, .55, .08, 0xc98a52]])
      det(F.rect(r * 2 * k, r * h, r * .05), c, [0, r * y, .012], g.cuerpo);
    det(F.elipse(r * .2, r * .12), 0xd9553a, [r * .35, -r * .3, .016], g.cuerpo); det(F.elipse(r * .12, r * .06), 0xef8a6a, [r * .33, -r * .29, .018], g.cuerpo);
    return g; }
  // PM.establo(pos, o): NACIMIENTO de cartulina: establo de tablas con techo de dos aguas, paja en el piso y PESEBRE con pajita y un
  //   brillito cálido (sin figuras: los personajes se ponen aparte). Base en y = 0, ancho ≈ 1.5 * s. g.brillo(t) hace latir la luz del pesebre.
  //   o: {s (1), madera (0xa8743f), techo (0x7a4a26)}
  function establo(pos, o = {}) { const g = group(pos), MA = o.madera ?? 0xa8743f, TE = o.techo ?? 0x7a4a26; g.scale.setScalar(o.s ?? 1);
    pz(F.rect(1.3, .95, .03), osc(MA, .78), [0, .5, -.25], g, { tinta: .016, papel: .08 });
    for (const x of [-.39, -.13, .13, .39]) det(F.rect(.025, .9, .004), osc(MA, .6), [x, .5, -.23], g);
    for (const x of [-.66, .66]) pz(F.rect(.1, 1.08, .05), MA, [x, .54, 0], g, { tinta: .014, papel: .05 });
    for (const sx of [-1, 1]) { const t = group([sx * .4, 1.2, .03], g); t.rotation.z = -sx * .42; pz(F.rect(1.0, .14, .05), TE, [0, 0, 0], t, { tinta: .016, papel: .06 });
      for (const x of [-.3, 0, .3]) det(F.rect(.02, .12, .004), osc(TE, .7), [x, 0, .03], t); }
    pz(F.poly([[-.82, 0], [-.6, .12], [-.2, .06], [.2, .13], [.62, .07], [.82, 0], [.82, -.05], [-.82, -.05]]), 0xf2c94c, [0, .02, .05], g, { tinta: .012, papel: .05 });
    g.luz = pz(F.circ(.32), 0xfff1a8, [0, .32, .02], g, { tinta: false, papel: .03 });
    const pe = g.pesebre = group([0, .1, .12], g);
    pz(F.poly([[-.3, .28], [.3, .28], [.22, 0], [-.22, 0]]), osc(MA, .9), [0, 0, 0], pe, { tinta: .014, papel: .05 });
    for (const x of [-.16, .16]) pz(F.poly([[-.04, 0], [.04, 0], [x > 0 ? .1 : -.02, -.12], [x > 0 ? .02 : -.1, -.12]]), osc(MA, .75), [x, .02, -.01], pe, { tinta: .012, papel: false });
    for (const [x, a] of [[-.2, .5], [-.08, -.3], [.05, .4], [.17, -.5], [.24, .2]]) det(F.rect(.03, .14, .004), 0xf7d96a, [x, .31, .016], pe, a);
    g.brillo = t => g.luz.scale.setScalar(1 + .1 * Math.sin(t * 3));
    return g; }
  // PM.fosfenos(pos, o, padre) (1-dic 21:30): FOSFENOS de cartulina = lo que "ves" al tallarte los ojos: velo oscuro semitransparente
  //   (lo de atrás se alcanza a ver) con espirales de colores que giran y laten y puntitos que titilan. Úsalo enfrente de la cámara
  //   (z ≈ .8, cubre la pantalla con w 2.8 × h 5) o chiquito dentro de una nube de pensamiento. g.update(t, k 0..1, modo 'colores'|'puntos'),
  //   g.destello(k 0..1): estallido blanco de 8 picos al centro (destello de rayo cósmico). o: {w 2.8, h 5, velo (.62), n (7 espirales), puntos (30), fondo (0x1a1440)}
  function fosfenos(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 2.8, H = o.h ?? 5, n = o.n ?? 7, np = o.puntos ?? 30;
    let sm = 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const vm = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ color: o.fondo ?? 0x1a1440, transparent: true, opacity: 0, depthWrite: false })); g.add(vm);
    const COL = [0xff5bd0, 0x5bd6ff, 0xffe066, 0x7bff8a, 0xff8a3d, 0xb07bff, 0x4dfff0];
    const esp = Array.from({ length: n }, (_, i) => { const e = group([(rnd() - .5) * W * .8, (rnd() - .5) * H * .75, .02 + i * .004], g), R = (.18 + rnd() * .2) * Math.min(W, 3) / 2.8, pts = [];
      for (let j = 0; j <= 36; j++) { const a = j / 36 * Math.PI * 4.2, r = .015 + j / 36 * R; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
      pz(tubo(pts, R * .14, R * .22), COL[i % COL.length], [0, 0, 0], e, { tinta: false, papel: false });
      det(F.circ(R * .16), 0xffffff, [0, 0, .004], e); e.f = rnd() * 6; e.vr = (i % 2 ? 1 : -1) * (1.2 + rnd()); e.x0 = e.position.x; e.y0 = e.position.y; return e; });
    const pu = Array.from({ length: np }, (_, i) => { const d = det(i % 4 ? F.circ(.025 + rnd() * .03) : F.estrella(4, .07, .02), COL[(i * 3) % COL.length], [(rnd() - .5) * W * .9, (rnd() - .5) * H * .9, .05], g);
      d.f = rnd() * 6; d.c = COL[(i * 3) % COL.length]; return d; });
    const fl = group([0, 0, .08], g); pz(F.estrella(8, .55, .14), 0xffffff, [0, 0, 0], fl, { tinta: false, papel: false }); det(F.estrella(8, .3, .1), 0xfff3a0, [0, 0, .01], fl);
    g.destello = k => { fl.visible = k > .02; fl.scale.setScalar(Math.max(.001, k)); fl.rotation.z = k * .6; };
    g.update = (t, k = 1, modo = 'colores') => { g.visible = k > .01; vm.material.opacity = (o.velo ?? .62) * Math.min(1, k * 1.3);
      esp.forEach(e => { const on = modo === 'colores'; e.visible = on && k > .02; e.rotation.z = t * e.vr + e.f;
        e.scale.setScalar(Math.max(.001, k * (.85 + .25 * Math.sin(t * 3 + e.f)))); e.position.set(e.x0 + Math.sin(t * .7 + e.f) * .06, e.y0 + Math.cos(t * .6 + e.f) * .06, e.position.z); });
      pu.forEach(d => { const v = .5 + .5 * Math.sin(t * 7 + d.f * 3); d.visible = k > .02 && v > .25; d.scale.setScalar(Math.max(.001, k * (modo === 'puntos' ? 1.4 : 1) * (.5 + .7 * v)));
        const m = d.children[0] ?? d; if (m.material && m.material.color) { if (modo === 'puntos' && !d.w) { m.material = m.material.clone(); d.w = true; } if (d.w) m.material.color.setHex(modo === 'puntos' ? 0xfff6c8 : d.c); } }); };
    g.update(0, 0); g.destello(0); g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; }
  // PM.lentes(p, o) (2-dic 13:30): lentes redondos de armazón sobre la cara de un chibi (vidrio azulito con brillo, puente y patitas) que se EMPAÑAN.
  //   g.empana(k 0..1, t): neblina blanca sobre cada vidrio (k = 1 tapa todo; al bajar k se despeja de las orillas al centro) con gotitas finas.
  //   o: {color (armazón), r (radio del vidrio)}. Úsalo en vez de chibi({lentes}) cuando haya vapor, frío, lluvia o cubrebocas.
  function lentes(p, o = {}) { const h = p.head, g = group([0, 0, 0], h), r = o.r ?? .135, col = o.color ?? 0x2b2f4a;
    const vid = (c, op) => { const m = M(c).clone(); m.transparent = true; m.opacity = op; m.depthWrite = false; return m; };
    const mV = vid(0xcfeaff, .28), mN = new THREE.MeshBasicMaterial({ color: 0xe8eff4, transparent: true, opacity: 0, depthWrite: false }), mG = vid(0xa9c8de, 0);
    g.niebla = []; g.gotas = [];
    for (const sx of [-1, 1]) { const c = group([sx * .19, -.02, 0], g);
      const v = new THREE.Mesh(geo(F.circ(r), .002), mV); v.position.z = .033; c.add(v);
      const n = new THREE.Mesh(geo(F.circ(r * .97), .002), mN); n.position.z = .035; c.add(n); g.niebla.push(n);
      for (let i = 0; i < 7; i++) { const a = i * 2.4 + sx, rr = r * (.25 + .6 * ((i * .37) % 1)); const d = new THREE.Mesh(geo(F.circ(.011 + (i % 3) * .004), .002), mG);
        d.position.set(Math.cos(a) * rr, Math.sin(a) * rr, .037); c.add(d); g.gotas.push(d); }
      det(F.arco(r * .72, .018, 1.9, 2.7), 0xffffff, [0, 0, .036], c);                                        // brillo del vidrio
      det(F.arco(r + .012, .03, 0, Math.PI * 2), col, [0, 0, .04], c);                                         // armazón
      linea([[sx * (r + .02), .03], [sx * (r + .12), .06]], .022, col, c, .04); }                           // patita hacia la oreja
    linea([[-.19 + r, .01], [-.03, .04], [.03, .04], [.19 - r, .01]], .022, col, g, .04);                 // puente
    g.empana = (k, t = 0) => { k = Math.max(0, Math.min(1, k)); const e = k * k * (3 - 2 * k);
      g.niebla.forEach(n => { n.scale.setScalar(Math.max(.001, .25 + .75 * Math.sqrt(e))); }); mN.opacity = .93 * Math.min(1, e * 1.6);
      mG.opacity = .9 * Math.min(1, e * 1.4) * (k > .2 ? 1 : k / .2); mV.opacity = .28; };
    g.empana(0); return g; }
  // PM.notasOrbita(pos, o, padre) (2-dic 18:00): notas musicales de cartulina que DAN VUELTAS en bucle alrededor de una cabeza (canción pegada,
  //   mareo musical, "no me lo saco de la cabeza"). Las de atrás se ven más chicas y pasan detrás (z negativo). Ponla en la posición de la cabeza (mundo).
  //   g.update(t, on 0..1, vel): gira (on escala las notas: 0 = desaparecen, sirve para que se desvanezcan). o: {n (5), rx (.55), ry (.16), rz (.5), s, colores}
  function notasOrbita(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 5, cols = o.colores ?? [0x7b5cff, 0xff6b5b, 0x2ec4a6, 0xffc83d, 0x3d9bff];
    const rx = o.rx ?? .55, ry = o.ry ?? .16, rz = o.rz ?? .5, s0 = o.s ?? 1; g.ns = [];
    for (let i = 0; i < n; i++) { const q = group([0, 0, 0], g), c = cols[i % cols.length];
      pz(F.elipse(.09, .07), c, [0, 0, 0], q, { tinta: .012, papel: .03, rot: .3 }); pz(F.rect(.03, .3, .01), c, [.075, .15, .002], q, { tinta: .01, papel: .03 });
      if (i % 2) pz(F.poly([[.06, .3], [.2, .2], [.2, .14], [.06, .22]]), c, [0, 0, .003], q, { tinta: .01, papel: .03 });
      else { pz(F.elipse(.09, .07), c, [.26, -.04, 0], q, { tinta: .012, papel: .03, rot: .3 }); pz(F.rect(.03, .3, .01), c, [.335, .11, .002], q, { tinta: .01, papel: .03 });
        pz(F.poly([[.075, .29], [.35, .25], [.35, .19], [.075, .23]]), c, [0, 0, .003], q, { tinta: .01, papel: .03 }); }
      q.i = i; g.ns.push(q); }
    g.update = (t, on = 1, vel = 1.6) => g.ns.forEach(q => { const a = t * vel + q.i / n * Math.PI * 2, fr = Math.sin(a);
      q.position.set(Math.cos(a) * rx, Math.sin(a * 2 + q.i) * .04 + fr * ry, fr * rz); q.rotation.z = Math.sin(t * 4 + q.i) * .25;
      const k = Math.max(0, Math.min(1, on)); q.visible = k > .02; q.scale.setScalar(Math.max(.001, s0 * k * (.62 + .38 * (fr + 1) / 2))); });
    g.update(0); return g; }
  // PM.burbujaCabeza(pos, o, padre) (2-dic 18:00): BURBUJA DE PENSAMIENTO de cartulina (nube blanca con borde) que sale de una cabeza con 3 bolitas;
  //   adentro (g.dentro) va lo que piensa / lo que pasa "dentro de la cabeza". o: {w (2.2), h (1.6), cola: [dx, dy] de la nube a la cabeza (-.6, -1.1), color}
  //   g.abre(k 0..1): primero salen las bolitas (de la cabeza a la nube) y luego la nube con resorte · g.flota(t): se mece tantito.
  function burbujaCabeza(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 2.2, H = o.h ?? 1.6, col = o.color ?? 0xffffff, [cx, cy] = o.cola ?? [-.6, -1.1];
    const nube = g.nube = group([0, 0, 0], g), pts = [];
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, b = 1 + .085 * Math.cos(a * 9); pts.push([Math.cos(a) * W / 2 * b, Math.sin(a) * H / 2 * b]); }
    pz(blob(pts), col, [0, 0, 0], nube, { tinta: .02, papel: .07 }); det(F.arco(Math.min(W, H) * .36, .035, 1.95, 2.6), 0xe3f2ff, [-W * .12, H * .05, .016], nube);
    g.dentro = group([0, 0, .03], nube);
    const ex = cx * .3, ey = -H / 2 * .88; g.bolitas = [[.18, .05], [.48, .072], [.78, .1]].map(([u, r]) => pz(F.circ(r), col, [cx + (ex - cx) * u, cy + (ey - cy) * u, 0], g, { tinta: .014, papel: .05 }));
    g.abre = k => { k = Math.max(0, Math.min(1, k)); g.bolitas.forEach((b, i) => b.scale.setScalar(Math.max(.001, Math.min(1, k * 4 - i * .7))));
      const kn = Math.max(0, Math.min(1, (k - .35) / .65)), sp = 1 + Math.sin(kn * Math.PI * 1.5) * (1 - kn) * .25; nube.scale.setScalar(Math.max(.001, kn * sp)); nube.visible = kn > .01; };
    g.flota = t => { nube.rotation.z = Math.sin(t * 1.3) * .02; nube.position.y = Math.sin(t * 1.7) * .03; };
    g.abre(1); return g; }

  // ---- 2-dic 21:30 (¿por qué no recuerdas cuando eras bebé?) ----
  // PM.bebe(pos, o): bebé chibi (chibi chiquito con mameluco pastel, pañal blanco, piecitos descalzos, cabeza un poco más grande y RULITO arriba).
  //   o: {escala (.5), ropa (rosa pastel), colPelo, boca, mira, chupon: true → chupón en la boca (g.chupon)}. Regresa el chibi (brazos, head, boca, parpadeo igual).
  function bebe(pos, o = {}) { const ropa = o.ropa ?? 0xffc4d8;
    const g = chibi(pos, { escala: o.escala ?? .5, ropa, pantalon: 0xffffff, tenis: o.piel ?? 0xe8b48c, colPelo: o.colPelo ?? 0x8a5a32, boca: o.boca ?? 'feliz', mira: o.mira ?? 0, inclina: o.inclina ?? .06 });
    g.head.scale.setScalar(1.16); g.head.position.y -= .06;
    linea([[-.02, .5], [.05, .64], [.15, .66], [.2, .58], [.13, .53], [.08, .58]], .045, o.colPelo ?? 0x8a5a32, g.head, .03);   // rulito
    for (const sx of [-1, 1]) det(F.circ(.075), 0xff9eb5, [sx * .3, -.1, .034], g.head);                                     // chapitas
    if (o.chupon) { const c = g.chupon = group([0, -.2, .05], g.head); pz(F.elipse(.13, .08), 0x7fd1ff, [0, 0, 0], c, { tinta: .01, papel: .03 });
      pz(F.arco(.07, .03, Math.PI * .1, Math.PI * .9), 0x7fd1ff, [0, .0, -.01], c, { tinta: .008, papel: false }).rotation.z = Math.PI; det(F.circ(.035), 0xffffff, [0, 0, .016], c); }
    return g; }
  // PM.album(pos, o, padre): ÁLBUM DE FOTOS abierto de cartulina (pastas cafés, dos páginas crema con una foto en cada una y esquineros).
  //   g.fotos = [izq, der]: grupos en el centro de cada foto (mete ahí lo que sale en la foto; fondo azul claro ya puesto).
  //   g.hojea(k 0..1): una hoja da la vuelta de derecha a izquierda (para "hojear"). o: {w (1.5 abierto), h (1.0), color (pastas), fondo (de las fotos)}
  function album(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.5, H = o.h ?? 1.0, col = o.color ?? 0x9a5b34, pw = W / 2 - .06;
    pz(F.rect(W + .1, H + .1, .06), col, [0, 0, 0], g, { tinta: .018, papel: .06 });
    const foto = (x, par, z) => { const f = group([x, .04, z], par); pz(F.rect(pw * .78, H * .7, .02), 0xffffff, [0, 0, 0], f, { tinta: .012, papel: .04 });
      pz(F.rect(pw * .66, H * .54, .01), o.fondo ?? 0xbfe3f5, [0, .03, .012], f, { tinta: false, papel: false });
      for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) det(F.poly([[0, 0], [-sx * .09, 0], [0, -sy * .09]]), 0x2b2f4a, [sx * pw * .39, sy * H * .35, .02], f);
      const d = group([0, .03, .03], f); return d; };
    g.fotos = [-1, 1].map(sx => { pz(F.rect(pw, H - .02, .02), 0xfff6e0, [sx * (pw / 2 + .02), 0, .03], g, { tinta: .012, papel: .04 }); return foto(sx * (pw / 2 + .02), g, .05); });
    det(F.rect(.03, H - .04, .01), osc(0xfff6e0, .8), [0, 0, .06], g);                                                            // lomo
    g.hoja = group([0, 0, .09], g); const hp = group([pw / 2 + .02, 0, 0], g.hoja); pz(F.rect(pw, H - .02, .02), 0xfff3d6, [0, 0, 0], hp, { tinta: .012, papel: .04 });
    det(F.rect(pw * .7, H * .62, .01), 0xffffff, [0, .03, .014], hp);
    g.hojea = k => { k = Math.max(0, Math.min(1, k)); g.hoja.rotation.y = -Math.PI * k; g.hoja.visible = k > .01 && k < .99; g.hoja.position.z = .09 + Math.sin(k * Math.PI) * .25; };
    g.hojea(0); return g; }
  // PM.hipocampo(pos, s, padre): HIPOCAMPO de cartulina (curvita en forma de caballito de mar, la parte del cerebro que guarda recuerdos),
  //   para poner encima de PM.cerebro. g.brilla(k 0..1, t): de rosa oscuro a amarillo con halo y rayitos que laten.
  function hipocampo(pos, s = 1, parent = null) { const g = group(pos, parent); g.scale.setScalar(s);
    const pts = [[-.05, .3], [.08, .26], [.12, .14], [.06, .02], [.0, -.1], [.04, -.22], [.14, -.26], [.17, -.18], [.1, -.15]];
    g.halo = det(F.circ(.36), 0xfff2a8, [.04, .02, -.01], g); g.halo.children[0].material = g.halo.children[0].material.clone(); g.halo.children[0].material.transparent = true;
    g.off = pz(tubo(pts, .11, .05), 0xc95b7e, [0, 0, 0], g, { tinta: .012, papel: .03 }); g.on = pz(tubo(pts, .11, .05), 0xffd23d, [0, 0, .004], g, { tinta: .012, papel: .03 });
    pz(F.poly([[-.05, .3], [-.12, .4], [.02, .36]]), 0xc95b7e, [0, 0, 0], g.off, { tinta: .008, papel: false });   // hocico del caballito
    det(F.circ(.022), 0x2b2f4a, [.02, .27, .02], g);                                                                     // ojito
    g.rayos = group([.04, .02, -.005], g); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; det(F.rect(.035, .1, .01), 0xffc83d, [Math.cos(a) * .44, Math.sin(a) * .44, 0], g.rayos, a - Math.PI / 2); }
    g.brilla = (k, t = 0) => { k = Math.max(0, Math.min(1, k)); g.on.visible = k > .5; g.off.visible = k <= .5; g.rayos.visible = k > .5; g.halo.visible = k > .05;
      g.halo.children[0].material.opacity = .65 * k; g.halo.scale.setScalar(.7 + .3 * k + .06 * Math.sin(t * 8)); g.rayos.scale.setScalar(.85 + .15 * Math.abs(Math.sin(t * 6))); };
    g.brilla(0); return g; }
  // ================= HERIDAS Y COMEZÓN (3-dic 13:30) =================
  // PM.curita(pos, o, padre): curita (bandita) de cartulina horizontal: tira beige con puntas redondas, gasa clara al centro y agujeritos.
  //   o: {largo (.46), ancho (.15), color (0xf0c08e), gasa (0xfbe6d2), rot}. Pégala a un brazo: PM.curita([0, -.28, .07], {rot: 1.5}, p.brazos[0]).
  function curita(pos, o = {}, parent = null) { const g = group(pos, parent), L = o.largo ?? .46, W = o.ancho ?? .15, col = o.color ?? 0xf0c08e;
    g.rotation.z = o.rot ?? 0;
    pz(F.rect(L - W, W, .01), col, [0, 0, 0], g, { tinta: .01, papel: .03 });
    for (const sx of [-1, 1]) pz(F.circ(W / 2), col, [sx * (L - W) / 2, 0, -.002], g, { tinta: .01, papel: .03 });
    det(F.rect(L * .36, W * .78, .004), o.gasa ?? 0xfbe6d2, [0, 0, .012], g);
    for (const sx of [-1, 1]) for (const dy of [-1, 1]) det(F.circ(.011), osc(col, .78), [sx * L * .3, dy * W * .2, .012], g);
    g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; }
  // PM.comezon(pos, o, padre): RAYITAS DE COMEZÓN = zigzags rojos que salen alrededor de un punto (piel que pica).
  //   g.update(t, k 0..1): aparecen, tiemblan y laten; k = 0 las esconde. o: {n (6), r (.22), color (0xff4d5e), s (1)}
  function comezon(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 6, r = o.r ?? .22, col = o.color ?? 0xff4d5e; g.scale.setScalar(o.s ?? 1);
    const zz = [[0, 0], [.05, .03], [.1, -.03], [.15, .03], [.2, 0]];
    const ls = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + .3, l = group([0, 0, .03], g); l.rotation.z = a;
      det(tubo(zz, .022, .022), col, [r, 0, 0], l); l.a = a; l.f = i * 1.7; return l; });
    g.update = (t, k = 1) => { g.visible = k > .02; ls.forEach((l, i) => { const p = .5 + .5 * Math.sin(t * 11 + l.f);
      l.scale.setScalar(Math.max(.001, k * (.75 + .35 * p))); l.rotation.z = l.a + Math.sin(t * 17 + l.f) * .12; }); };
    g.traverse(m => { if (m.isMesh) m.castShadow = false; }); g.update(0, 0); return g; }
  // ================= NOCHEBUENA (3-dic 18:00) =================
  // PM.nochebuena(pos, o, padre): planta de nochebuena de cartulina. Brácteas (hojas modificadas, CON nervaduras) alrededor de los ciatios
  //   (botoncitos amarillos = la flor de verdad) y hojas verdes abajo; maceta de barro opcional.
  //   g.rojo(k 0..1): las brácteas pasan de verde a rojo · g.seca(k 0..1): se agacha y se pone café · g.mece(t) · g.copa (grupo de la planta)
  //   g.centro (botoncitos, para lupa) · g.nervios(k) resalta las nervaduras (0..1). o: {s (1), maceta:true, rojo (1), colMaceta (0xc4683a)}
  function nochebuena(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1);
    const ROJO = 0xe8283c, VERDE = 0x46b35c, SECA = 0xa8743c, HV = 0x2f8f4a, mac = o.maceta !== false, y0 = mac ? .95 : 0;
    const hoja = (L, W) => blob([[0, 0], [W * .5, L * .22], [W * .55, L * .5], [W * .32, L * .78], [0, L], [-W * .32, L * .78], [-W * .55, L * .5], [-W * .5, L * .22]]);
    const propio = (gr, c) => { const m = gr.children[0]; m.material = m.material.clone(); m.material.color.setHex(c); return m.material; };
    if (mac) { const mc = o.colMaceta ?? 0xc4683a; const ma = group([0, 0, 0], g);
      pz(F.poly([[-.36, .5], [.36, .5], [.27, 0], [-.27, 0]]), mc, [0, 0, 0], ma, { tinta: .016, papel: .06 });
      pz(F.rect(.84, .14, .02), osc(mc, 1.12), [0, .52, .02], ma, { tinta: .014, papel: false });
      det(F.rect(.5, .03, .004), osc(mc, .8), [0, .22, .02], ma);
      pz(F.rect(.06, .45, .02), HV, [0, .72, -.06], g, { tinta: .01, papel: false }); }
    const copa = g.copa = group([0, y0, .02], g);
    const verdes = [], brac = [], nerv = [];
    for (let i = 0; i < 5; i++) { const a = group([0, 0, -.05], copa); a.rotation.z = i / 5 * Math.PI * 2 + .6; a.r0 = a.rotation.z;
      verdes.push(propio(pz(hoja(.6, .34), HV, [0, .05, 0], a, { tinta: .012, papel: .04 }), HV)); a.capa = 0; brac.push(a); }
    const capa = (n, L, W, z, off, cap) => { for (let i = 0; i < n; i++) { const a = group([0, 0, z], copa); a.rotation.z = i / n * Math.PI * 2 + off; a.r0 = a.rotation.z; a.capa = cap;
      a.mat = propio(pz(hoja(L, W), ROJO, [0, .02, 0], a, { tinta: .012, papel: .04 }), ROJO);
      const v = group([0, .02, .014], a); v.mats = [];
      v.mats.push(propio(det(F.rect(.016, L * .78, .004), 0xb0142a, [0, L * .44, 0], v), 0xb0142a));
      for (const [y, s] of [[.32, 1], [.32, -1], [.55, 1], [.55, -1]]) { const d = det(F.rect(.012, W * .36, .004), 0xb0142a, [s * W * .13, L * y, 0], v, -s * .9); v.mats.push(propio(d, 0xb0142a)); }
      a.v = v; nerv.push(v); brac.push(a); } };
    capa(7, .52, .3, .02, 0, 1); capa(5, .36, .24, .06, .63, 2);
    const ce = g.centro = group([0, 0, .1], copa); const yel = [];
    for (const [x, y] of [[0, 0], [.07, .05], [-.07, .04], [.05, -.07], [-.06, -.06], [.0, .09]]) { const b = group([x, y, 0], ce);
      pz(F.circ(.05), 0x7cc043, [0, 0, 0], b, { tinta: .01, papel: .02 }); yel.push(propio(det(F.circ(.032), 0xffd23f, [0, .006, .014], b), 0xffd23f)); det(F.circ(.012), 0xff9f1c, [0, .01, .02], b); }
    let kr = o.rojo ?? 1, ks = 0;
    // verde → amarillo → naranja → rojo (por el tono, sin pasar por café)
    const hsl = (a, b, k) => { const A = {}, B = {}; new THREE.Color(a).getHSL(A); new THREE.Color(b).getHSL(B); let hb = B.h; if (hb > A.h) hb -= 1;
      const h = A.h + (hb - A.h) * k; return new THREE.Color().setHSL((h + 1) % 1, A.s + (B.s - A.s) * k, A.l + (B.l - A.l) * k).getHex(); };
    const pinta = () => { const c = hsl(VERDE, ROJO, kr), cv = hsl(0x2a7a40, 0xb0142a, kr);
      brac.forEach(a => { if (a.mat) a.mat.color.setHex(mez(c, SECA, ks)); if (a.v) a.v.mats.forEach(m => m.color.setHex(mez(cv, 0x6e4a26, ks))); });
      verdes.forEach(m => m.color.setHex(mez(HV, SECA, ks))); yel.forEach(m => m.color.setHex(mez(0xffd23f, 0xc9a25a, ks))); };
    g.rojo = k => { kr = Math.max(0, Math.min(1, k)); pinta(); };
    g.seca = k => { ks = Math.max(0, Math.min(1, k)); pinta();
      brac.forEach(a => { const s = Math.sin(a.r0); a.rotation.z = a.r0 + ks * .55 * (Math.cos(a.r0) > 0 ? -1 : 1) * (1 - Math.abs(Math.sin(a.r0)) * .3); a.scale.set(1, 1 - ks * .25, 1); });
      copa.position.y = y0 - ks * .12; copa.rotation.z = ks * .25; };
    g.nervios = k => nerv.forEach(v => v.scale.set(1 + k * .6, 1, 1));
    g.mece = t => { copa.rotation.z = ks * .25 + Math.sin(t * 2.1) * .04; };
    pinta(); return g; }

  // ================= BOLSA DE PAPITAS (3-dic 21:30, short de por qué las papitas traen tanto aire) =================
  // PM.papita(pos, s, padre): papita (chip) de cartulina, ondulada con manchitas tostadas. g.rancia(k 0..1) la pone gris-verdosa (aceite rancio).
  function papita(pos, s = 1, parent = null) { const g = group(pos, parent); g.scale.setScalar(s);
    const cu = pz(blob([[-.2, -.02], [-.16, .12], [-.04, .17], [.1, .15], [.2, .06], [.19, -.08], [.08, -.15], [-.08, -.14]]), 0xf7c948, [0, 0, 0], g, { tinta: .012, papel: .035 });
    const ms = [cu.children[0]]; ms[0].material = ms[0].material.clone();
    for (const [x, y, r] of [[-.08, .05, .025], [.07, -.04, .02], [.1, .07, .015]]) { const d = det(F.circ(r), 0xd9902e, [x, y, .016], g); d.children[0].material = d.children[0].material.clone(); ms.push(d.children[0]); }
    det(F.arco(.14, .012, .3, 2.2), 0xe0a93a, [0, -.06, .016], g);
    g.rancia = k => { ms[0].material.color.setHex(mez(0xf7c948, 0xa3ad7c, k)); for (let i = 1; i < ms.length; i++) ms[i].material.color.setHex(mez(0xd9902e, 0x6f7a52, k)); };
    return g; }
  // PM.bolsaPapitas(pos, o, padre): bolsa de papitas de cartulina (almohada con costuras dentadas arriba y abajo, franja con marca, papita dibujada
  //   y "45 g"). La base de la bolsa queda en y = 0 (alto h). g.infla(k): 0 = aplastada con arrugas (sin gas), 1 = normal, 1.5 = globo (en la
  //   sierra o en avión). g.rayosX(k 0..1): la bolsa se vuelve transparente y deja ver g.dentro (va DELANTE: mete ahí bolitas de gas, etc.)
  //   con g.papitas (papitas al fondo). g.abre(k 0..1): se arranca la costura de arriba (bolsa abierta). g.cuerpo escala con infla.
  //   o: {w (1), h (1.4), color (amarillo), franja (rojo), marca ('PAPITAS'), gramos ('45 g'), n (papitas adentro, 7)}
  function bolsaPapitas(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1, H = o.h ?? 1.4, col = o.color ?? 0xffc83d, fr = o.franja ?? 0xe8283c;
    const cu = g.cuerpo = group([0, H / 2, 0], g), piel = [];
    const propios = gr => gr.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; m.userData.op0 = m.material.opacity ?? 1; piel.push(m); } });
    const cuerpoF = blob([[-W / 2, -H / 2 + .08], [-W / 2 - .05, -H * .2], [-W / 2 - .06, H * .2], [-W / 2, H / 2 - .08], [0, H / 2 - .04], [W / 2, H / 2 - .08], [W / 2 + .06, H * .2], [W / 2 + .05, -H * .2], [W / 2, -H / 2 + .08], [0, -H / 2 + .04]]);
    propios(pz(cuerpoF, col, [0, 0, 0], cu, { tinta: .018, papel: .06 }));
    const dientes = (y, d) => { const pts = [[-W / 2 + .02, y - d * .06]]; const n = 12; for (let i = 0; i <= n; i++) pts.push([-W / 2 + .02 + i * (W - .04) / n, y + d * (i % 2 ? .1 : .06)]); pts.push([W / 2 - .02, y - d * .06]); return F.poly(pts); };
    const abajo = group([0, 0, .01], cu); propios(pz(dientes(-H / 2 + .07, -1), osc(col, .85), [0, 0, 0], abajo, { tinta: .012, papel: false }));
    const tapa = g.tapa = group([0, H / 2 - .07, .01], cu); propios(pz(dientes(0, 1), osc(col, .85), [0, 0, 0], tapa, { tinta: .012, papel: false }));
    for (let i = 0; i < 9; i++) { propios(det(F.rect(.012, .07, .002), osc(col, .7), [-W * .4 + i * W * .1, -H / 2 + .1, .03], cu)); propios(det(F.rect(.012, .07, .002), osc(col, .7), [-W * .4 + i * W * .1, H / 2 - .1, .03], cu)); }
    const hueco = g.hueco = det(F.elipse(W * .4, .07), 0x3a2416, [0, H / 2 - .1, .02], cu); hueco.visible = false;
    // franja con la marca
    const fg = group([0, H * .16, .02], cu); fg.rotation.z = .08; propios(pz(F.elipse(W * .46, H * .13), fr, [0, 0, 0], fg, { tinta: .012, papel: .03 }));
    const tx = textoTx(o.marca ?? 'PAPITAS', W * .78, H * .14, fr, '#ffffff'); const pl = new THREE.Mesh(new THREE.PlaneGeometry(W * .78, H * .14), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, transparent: true })); pl.position.z = .03; pl.userData.op0 = 1; fg.add(pl); piel.push(pl);
    // papita dibujada al frente y gramos
    const pd = papita([0, -H * .14, .03], W * 1.35, cu); propios(pd);
    const tg = textoTx(o.gramos ?? '45 g', W * .36, H * .08, col, '#7a3a10'); const gm = new THREE.Mesh(new THREE.PlaneGeometry(W * .36, H * .08), new THREE.MeshStandardMaterial({ map: tg, roughness: 1, transparent: true })); gm.position.set(W * .26, -H * .36, .03); gm.userData.op0 = 1; cu.add(gm); piel.push(gm);
    // brillito y arrugas (aplastada)
    propios(det(F.elipse(.04, H * .22), 0xffffff, [-W * .36, H * .1, .03], cu, .1));
    const arr = g.arrugas = group([0, 0, .035], cu); for (const [x, y, a] of [[-.25, .25, .6], [.22, .3, -.5], [-.18, -.3, -.7], [.25, -.22, .8], [0, .02, .2]]) propios(det(F.rect(.012, .22, .002), osc(col, .6), [x * W, y * H, 0], arr, a));
    // contenido (para rayos X): delante de la bolsa
    g.dentro = group([0, H / 2, .09], g); g.papitas = Array.from({ length: o.n ?? 7 }, (_, i) => { const q = papita([(-.36 + (i % 4) * .24 + (i > 3 ? .12 : 0)) * W, (-H / 2 + .2 + (i > 3 ? .14 : 0)), .01 * i], .9 * W, g.dentro); q.rotation.z = (i * 1.7) % 1 - .5; return q; });
    g.dentro.visible = false;
    let kx = 0;
    g.rayosX = k => { kx = Math.max(0, Math.min(1, k)); g.dentro.visible = kx > .02;
      piel.forEach(m => { m.material.opacity = m.userData.op0 * (1 - .72 * kx); m.material.depthWrite = kx < .02; m.castShadow = kx < .02; });
      [fg, pd, gm].forEach(q => q.visible = kx < .9); };
    g.infla = k => { const sx = k <= 1 ? 1.08 - .08 * k : 1 + .2 * (k - 1), sy = k <= 1 ? .55 + .45 * k : 1 + .26 * (k - 1); cu.scale.set(sx, sy, 1); cu.position.y = H / 2 * sy;
      arr.visible = k < .7; arr.scale.setScalar(Math.max(.001, 1 - k / .7)); g.dentro.scale.set(sx, sy, 1); g.dentro.position.y = H / 2 * sy; g.alto = H * sy; };
    g.abre = k => { tapa.position.set(k * W * .35, H / 2 - .07 + k * .35, .01 + k * .05); tapa.rotation.z = -k * .9; tapa.visible = k < .98; hueco.visible = k > .1; };
    g.infla(o.infla ?? 1); g.rayosX(0); g.abre(0); return g; }
  // ================= PANAL DE HIELO (4-dic-2026 13:30, short del refresco que revienta) =================
  // PM.panalHielo(pos, o, padre): moléculas de agua chibi (bolita azul con carita + dos bolitas blancas) para meter en PM.lupa.
  //   g.update(t, {orden, crece, huecos, puentes}) (0..1): orden 0 = agua líquida (revueltas, apretadas y moviéndose), 1 = hielo (se
  //   acomodan en una red hexagonal tipo PANAL); crece = la red se abre (ocupa más lugar); huecos = círculos claros en el centro de cada
  //   hexágono (los "huequitos"); puentes = palitos entre vecinas (puentes de hidrógeno). o: {a .26 (lado), R .78 (radio), r .075, hueco}
  function panalHielo(pos, o = {}, parent = null) { const g = group(pos, parent), a = o.a ?? .26, R = o.R ?? .78, r = o.r ?? .075, c01 = x => Math.min(1, Math.max(0, x));
    const vs = [], cs = [], key = (x, y) => Math.round(x * 500) + ',' + Math.round(y * 500), vis = new Set();
    for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const cx = (i + j * .5) * Math.sqrt(3) * a, cy = j * 1.5 * a; let todos = true;
      for (let k = 0; k < 6; k++) { const an = Math.PI / 6 + k * Math.PI / 3, x = cx + Math.cos(an) * a, y = cy + Math.sin(an) * a;
        if (Math.hypot(x, y) > R) { todos = false; continue; } const kk = key(x, y); if (!vis.has(kk)) { vis.add(kk); vs.push([x, y]); } }
      if (todos) cs.push([cx, cy]); }
    let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.huecos = cs.map(([x, y]) => { const h = det(F.circ(a * .55), o.hueco ?? 0xffffff, [x, y, .002], g); h.x0 = x; h.y0 = y; return h; });
    const bs = []; vs.forEach(([x1, y1], i) => vs.forEach(([x2, y2], j) => { if (j > i && Math.abs(Math.hypot(x2 - x1, y2 - y1) - a) < .01) {
      const b = det(F.rect(a * .62, .028, .014), 0x7fc4ff, [0, 0, .006], g, Math.atan2(y2 - y1, x2 - x1)); b.mx = (x1 + x2) / 2; b.my = (y1 + y2) / 2; bs.push(b); } }));
    g.mols = vs.map(([x, y], i) => { const m = group([x, y, .02], g);
      pz(F.circ(r), 0x3d9bff, [0, 0, 0], m, { tinta: .01, papel: .03 });
      for (const sx of [-1, 1]) { pz(F.circ(r * .55), 0xffffff, [Math.cos(Math.PI / 2 + sx * .95) * r * 1.15, Math.sin(Math.PI / 2 + sx * .95) * r * 1.15, -.006], m, { tinta: .008, papel: false });
        det(F.elipse(r * .14, r * .22), INK, [sx * r * .32, r * .08, .012], m); }
      det(F.arco(r * .22, r * .1, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -r * .12, .012], m);
      const an = Math.atan2(y, x); m.rot0 = an - Math.PI / 2; m.lx = x; m.ly = y;
      const rr = Math.sqrt(rnd()) * R * .6, ra = rnd() * Math.PI * 2; m.qx = Math.cos(ra) * rr; m.qy = Math.sin(ra) * rr; m.f = rnd() * 9; m.qr = rnd() * 6; return m; });
    g.update = (t, e = {}) => { const ord = c01(e.orden ?? 0), cr = c01(e.crece ?? 0), hu = c01(e.huecos ?? 0), pu = c01(e.puentes ?? 0), s = 1 + .16 * cr, lib = 1 - ord;
      g.mols.forEach(m => { const wx = m.qx + Math.sin(t * 1.7 + m.f) * .12, wy = m.qy + Math.cos(t * 1.3 + m.f * 1.7) * .12;
        m.position.set(lerp(wx, m.lx * s, ord), lerp(wy, m.ly * s, ord), .02); m.rotation.z = lerp(m.qr + t * 1.5, m.rot0, ord) + Math.sin(t * 8 + m.f) * .12 * (.3 + lib); });
      bs.forEach(b => { b.position.set(b.mx * s, b.my * s, .006); b.scale.set(Math.max(.001, pu * s), Math.max(.001, pu), 1); b.visible = pu > .02; });
      g.huecos.forEach((h, i) => { h.position.set(h.x0 * s, h.y0 * s, .002); h.visible = hu > .02; h.scale.setScalar(Math.max(.001, hu * s * (1 + .06 * Math.sin(t * 5 + i)))); }); };
    g.update(0); return g; }
  // PM.heno(pos, o, padre) (4-dic 18:00): HENO (Tillandsia usneoides) de cartulina: mechones de hilos gris plata rizados que CUELGAN
  //   desde pos (arriba, nudito) hacia abajo, con rizos y escamitas claras; sin raíces. Cuélgalo de ramas, techos o letreros.
  //   g.mece(t, k = 1): los mechones se columpian con el aire · g.verde(k 0..1): se pone verde (así se ve el heno mojado cuando "bebe")
  //   g.mechones (grupos con pivote arriba). o: {n 6, largo .9, ancho .5, s 1, color 0xb8c0b0, verde 0x7fb86a}
  function heno(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1);
    const n = o.n ?? 6, L = o.largo ?? .9, W = o.ancho ?? .5, C0 = new THREE.Color(o.color ?? 0xb8c0b0), CV = new THREE.Color(o.verde ?? 0x7fb86a), mats = [];
    let sm = 5 + n; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const clon = pieza => { const m = pieza.children[0]; m.material = m.material.clone(); mats.push(m.material); return pieza; };
    g.mechones = Array.from({ length: n }, (_, i) => { const x = n > 1 ? (i / (n - 1) - .5) * W : 0, l = L * (.6 + rnd() * .45), m = group([x, 0, (i % 2) * .02], g), pts = [];
      for (let j = 0; j <= 8; j++) pts.push([Math.sin(j * 1.3 + i) * .05 * (j / 8 + .3), -j / 8 * l]);
      clon(pz(tubo(pts, .05, .02), C0.getHex(), [0, 0, 0], m, { tinta: .01, papel: .03 }));
      for (let j = 1; j < 7; j += 2) { const sx = (j + i) % 4 === 1 ? 1 : -1;
        clon(pz(tubo([[0, 0], [sx * .05, -.04], [sx * .03, -.1], [sx * .07, -.15]], .022, .012), C0.getHex(), [pts[j][0], pts[j][1], -.004], m, { tinta: .008, papel: .02 })); }
      for (let j = 1; j < 8; j += 2) det(F.elipse(.012, .02), 0xeef2ea, [pts[j][0], pts[j][1], .016], m);
      m.f = rnd() * 6; return m; });
    clon(pz(F.elipse(W * .5 + .06, .07), C0.getHex(), [0, 0, .03], g, { tinta: .012, papel: .04 }));
    g.mece = (t, k = 1) => g.mechones.forEach(m => { m.rotation.z = Math.sin(t * 1.8 + m.f) * .07 * k; });
    g.verde = k => mats.forEach(mm => mm.color.copy(C0).lerp(CV, Math.max(0, Math.min(1, k))));
    return g; }
  // PM.teleVieja(pos, o, padre) (4-dic 21:30): tele de perilla de cartulina (caja de madera, pantalla gris abombada, dos perillas,
  //   patitas y antena de "orejas de conejo"). La pantalla muestra LLUVIA (estática) animada. El fondo de la tele queda en y = 0.
  //   g.update(t, k 0..1 intensidad de la lluvia, bb 0..1 resalta en amarillo "una partecita" de puntitos = fondo cósmico de microondas)
  //   o: {w 1.1, color (madera 0xb5763f), pantalla 0x8e96a3}. g.pantalla = grupo centrado en la pantalla (para poner cosas encima).
  function teleVieja(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.1, H = W * .74, col = o.color ?? 0xb5763f, PA = o.pantalla ?? 0x8e96a3;
    for (const sx of [-1, 1]) pz(F.rect(.06, .14, .02), osc(col, .6), [sx * W * .36, .07, -.02], g, { tinta: .01, papel: .03 });
    const cj = pz(F.rect(W, H, .08), col, [0, .12 + H / 2, 0], g, { tinta: .02, papel: .06 });
    for (let i = 0; i < 4; i++) det(F.rect(W * .96, .012, .004), osc(col, .85), [0, -H * .42 + i * H * .28, .016], cj);
    const sw = W * .68, sh = H * .8, sx0 = -W * .12;
    det(F.rect(sw + .07, sh + .07, .09), 0x2b2f4a, [sx0, 0, .018], cj);
    const pa = g.pantalla = group([sx0, 0, .03], cj); det(F.rect(sw, sh, .08), PA, [0, 0, 0], pa);
    let sm = 77; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const mk = (c, n) => Array.from({ length: n }, () => { const d = det(F.rect(.035 + rnd() * .05, .018, .004), c, [0, 0, .004], pa); d.f = rnd() * 100; return d; });
    const bl = mk(0xf4f6fb, 70), ne = mk(0x3a3f55, 55), am = mk(0xffd36b, 16);
    det(F.elipse(sw * .2, sh * .12), 0xffffff, [-sw * .28, sh * .3, .006], pa).scale.set(1, 1, 1);
    for (const [y, c] of [[.18, 0xe9e4da], [-.08, 0xe9e4da]]) { const k = pz(F.circ(.07), c, [W * .36, y * H / .74 * .74, .02], cj, { tinta: .012, papel: false }); det(F.rect(.1, .02, .005), 0x6a6678, [0, 0, .014], k); }
    det(F.rect(.16, .1, .01), osc(col, .7), [W * .36, -H * .3, .016], cj);
    for (let i = 0; i < 3; i++) det(F.rect(.12, .012, .003), 0x3a2416, [W * .36, -H * .3 - .03 + i * .03, .02], cj);
    const an = g.antena = group([0, .12 + H, -.03], g); pz(F.elipse(.14, .07), 0x4a4560, [0, .02, 0], an, { tinta: .012, papel: .03 });
    for (const sx of [-1, 1]) { linea([[0, .04], [sx * .32, .5]], .014, 0x9aa0b4, an, 0); pz(F.circ(.03), 0x9aa0b4, [sx * .32, .5, .01], an, { tinta: .008, papel: false }); }
    const pon = (d, f, vis) => { d.visible = vis; if (!vis) return; const h1 = Math.sin(d.f * 12.9898 + f * 78.233) * 43758.5453, r1 = h1 - Math.floor(h1), h2 = Math.sin(d.f * 4.1 + f * 17.7) * 9631.7, r2 = h2 - Math.floor(h2);
      d.position.set((r1 - .5) * sw * .92, (r2 - .5) * sh * .9, .004); };
    g.update = (t, k = 1, bb = 0) => { const f = Math.floor(t * 12);
      bl.forEach((d, i) => pon(d, f, k > .02 && i / bl.length < k)); ne.forEach((d, i) => pon(d, f + 3, k > .02 && i / ne.length < k));
      am.forEach(d => { pon(d, f + 7, bb > .02); if (d.visible) d.scale.set(Math.max(.001, bb * 2.2), Math.max(.001, bb * 2.2), 1); });
      an.rotation.z = Math.sin(t * 1.5) * .03; };
    g.update(0, 1, 0); g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; }
  // ================= OÍDO TAPADO (5-dic-2026 13:30) =================
  // PM.oidoCorte(pos, o, padre): CORTE de caricatura de la cabeza para el oído: oreja a la DERECHA, canal que entra hacia la izquierda,
  //   TÍMPANO (tambor rosa), CAJITA DE AIRE (oído medio, azul clarito con burbujitas) y el TUBITO (trompa de Eustaquio) que baja a la
  //   garganta (abajo a la izquierda). Mide ~3.35 × 3 sin escalar (x -1.7..1.65, y -1.75..1.3); usa escala ≈ .64. g.head.ojos sirve con A.parpadea. Partes:
  //   g.tambor(t, k, vibra): el tímpano se hunde hacia adentro (k 0 plano → 1 estirado); vibra 0..1 lo hace temblar (sonido).
  //   g.presion(t, k): flechas rojas de presión que entran por el canal desde afuera (k 0..1 tamaño). g.aire(t, k): burbujitas en la cajita.
  //   g.abre(k): el tubito se abre (k > .5 muestra el canal azul). g.burbuja(u, k): burbuja que sube por el tubito (u 0 garganta → 1 cajita).
  //   g.pTim (tímpano), g.pCaja (centro de la cajita), g.pTubo (mitad del tubito), g.pGar (garganta) = puntos locales para etiquetas.
  function oidoCorte(pos, o = {}, parent = null) { const g = group(pos, parent), piel = o.piel ?? 0xe8b48c, ROSA = 0xff9fb2, AIRE = 0xcfeeff, CAN = osc(piel, .72);
    pz(blob([[-1.45, 1.1], [-.4, 1.3], [.9, 1.15], [1.15, .6], [1.2, -.5], [.9, -1.2], [-.2, -1.75], [-1.3, -1.75], [-1.32, -.95], [-1.55, -.72], [-1.62, -.45],
      [-1.55, -.28], [-1.7, -.05], [-1.56, .1], [-1.5, .5]]), piel, [0, 0, 0], g, { tinta: .02, papel: .07 });                                  // cabeza de perfil (mira a la izquierda)
    g.head = group([0, 0, .02], g); g.head.ojos = [det(F.elipse(.07, .12), INK, [-1.18, .42, .01], g.head)]; det(F.circ(.025), 0xffffff, [-1.2, .47, .03], g);
    det(F.arco(.1, .03, Math.PI * .2, Math.PI * .8), 0x3a2416, [-1.18, .6, .02], g); det(F.elipse(.12, .06), mez(piel, 0xff6f86, .45), [-1.05, .12, .02], g);   // ceja y chapita
    det(F.arco(.09, .03, Math.PI * .95, Math.PI * 1.45), 0x7a1f30, [-1.44, -.36, .02], g);                                                   // boca
    pz(blob([[-1.5, 1.1], [-.4, 1.3], [.9, 1.15], [1.0, .9], [.2, 1.02], [-.8, .95], [-1.5, .7]]), 0x3a2416, [0, 0, .015], g, { tinta: .014, papel: .03 });   // pelo
    const or = pz(blob([[1.02, .78], [1.42, .98], [1.64, .55], [1.58, -.1], [1.38, -.58], [1.08, -.42]]), mez(piel, 0xff6f86, .18), [0, 0, .03], g, { tinta: .018, papel: .05 });
    det(F.arco(.3, .07, -1.3, 1.3), osc(piel, .82), [1.22, .18, .016], or);                                                                         // pliegue de la oreja
    pz(tubo([[1.42, .08], [1.0, .02], [.44, .05]], .3, .26), CAN, [0, 0, .04], g, { tinta: .016, papel: false });                                    // canal
    det(F.circ(.025), 0x3a2416, [.8, .17, .06], g); det(F.circ(.02), 0x3a2416, [1.0, -.06, .06], g);                                             // pelitos/cerilla
    g.pCaja = [-.12, .03]; pz(blob([[-.58, .42], [-.1, .52], [.3, .44], [.36, -.36], [-.05, -.46], [-.52, -.4]]), AIRE, [0, 0, .025], g, { tinta: .018, papel: .04 });
    // huesitos (martillo, yunque, estribo) chiquitos pegados al tímpano
    for (const [x, y, r, a] of [[.2, .22, .07, .4], [.04, .3, .06, -.2], [-.12, .2, .05, .8]]) det(F.elipse(r * 1.6, r), 0xfff6e8, [x, y, .04], g, a);
    // tímpano: arco que se hunde a la izquierda (scale.x)
    g.pTim = [.4, .05]; g.tim = group([.4, .05, .07], g); pz(F.arco(.7, .075, Math.PI - .6, Math.PI + .6), 0xff7f98, [.7 * Math.cos(.6), 0, 0], g.tim, { tinta: .012, papel: false });
    g.tambor = (t, k, vibra = 0) => { g.tim.scale.x = Math.max(.05, lerpL(.2, 2.6, k) + Math.sin(t * 40) * .5 * vibra); };
    // burbujitas de aire en la cajita
    g.bur = [[-.35, .15], [-.15, -.2], [.12, -.1], [-.4, -.22], [.05, .1]].map(([x, y], i) => { const b = pz(F.circ(.05 + (i % 2) * .02), 0xffffff, [x, y, .05], g, { tinta: .008, papel: false }); b.x0 = x; b.y0 = y; b.f = i * 1.3; return b; });
    g.aire = (t, k) => g.bur.forEach(b => { b.visible = k > .01; b.position.set(b.x0 + Math.sin(t * 1.7 + b.f) * .05, b.y0 + Math.cos(t * 1.3 + b.f) * .05, .05); b.scale.setScalar(Math.max(.001, k)); });
    // tubito (trompa de Eustaquio) → garganta
    const ctrl = [[-.22, -.4], [-.34, -.72], [-.62, -1.0], [-.95, -1.22]], cur = new THREE.CatmullRomCurve3(ctrl.map(([a, b]) => new THREE.Vector3(a, b, 0)));
    g.pGar = [-1.1, -1.3]; pz(blob([[-1.27, -.55], [-1.08, -.6], [-.95, -1.0], [-.9, -1.75], [-1.18, -1.75], [-1.2, -.95]]), osc(ROSA, .92), [0, 0, .02], g, { tinta: .016, papel: .04 });   // garganta (de la boca hacia abajo)
    det(F.elipse(.07, .3), osc(ROSA, .75), [-1.06, -1.35, .014], g, .12);
    pz(tubo(ctrl, .17, .13), ROSA, [0, 0, .035], g, { tinta: .016, papel: false });
    const pm = cur.getPointAt(.5); g.pTubo = [pm.x, pm.y];
    g.cerr = det(tubo(ctrl, .028, .022), osc(ROSA, .55), [0, 0, .055], g); g.abi = det(tubo(ctrl, .1, .075), AIRE, [0, 0, .055], g);
    g.abre = k => { g.abi.visible = k > .5; g.cerr.visible = !g.abi.visible; };
    g.bb = pz(F.circ(.11), AIRE, [0, 0, .09], g, { tinta: .01, papel: false }); det(F.circ(.03), 0xffffff, [-.04, .04, .016], g.bb);
    g.burbuja = (u, k) => { g.bb.visible = k > .01; const p = cur.getPointAt(1 - Math.min(1, Math.max(0, u))); g.bb.position.set(p.x, p.y, .09); g.bb.scale.setScalar(Math.max(.001, k)); };
    // flechas de presión que entran por el canal
    g.fl = [0, 1, 2].map(i => { const f = flechaAire([0, 0, .1], g, .8); f.rotation.z = Math.PI; f.color(0xff5b4d); f.f = i / 3; return f; });
    g.presion = (t, k) => g.fl.forEach(f => { f.visible = k > .01; if (!f.visible) return; const q = (t * .7 + f.f) % 1;
      f.position.set(1.9 - q * 1.25, .06 + Math.sin(q * 9) * .02, .1); f.scale.setScalar(Math.max(.001, (.45 + .55 * k) * k * Math.min(1, q * 6, (1 - q) * 6))); });
    g.tambor(0, 0); g.aire(0, 0); g.abre(0); g.burbuja(0, 0); g.presion(0, 0); return g; }
  const lerpL = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k));

  // PM.reno(pos, o) (5-dic 18:00): RENO chibi de cartulina: cuerpo de perfil (mira a +x local; para mirar a -x: g.scale.x = -es) y CABEZA DE FRENTE
  //   con astas ramificadas, orejitas, hocico claro, melena clara en el cuello y colita. Sirve con A.anda (g.patas), A.parpadea (g.head.ojos), A.cola.
  //   g.ojosColor(k 0..1): iris DORADO (verano) → AZUL (invierno). g.brillo(k, color): aro brillante alrededor de los ojos (ve luz UV, magia…).
  //   g.boca('feliz'|'abierta'). o: {escala (.6), color, claro, cuerno, nariz (0x3a2a2a), gorro:false (gorrito navideño), ojos (0..1 inicial)}
  function reno(pos, o = {}) { const g = group(pos), es = o.escala ?? .6; g.scale.set(es, es, es * .3); g.es = es;
    const CU = o.color ?? 0x9b6b45, CL = o.claro ?? 0xf3e7d2, CO = o.cuerno ?? 0xd9b98a, PZ = 0x3e2c22, OR = 0xf2b23a, AZ = 0x2f74e0;
    g.patas = [[-.32, -.03], [-.18, .02], [.2, -.03], [.34, .02]].map(([x, z]) => { const p = group([x, .6, z], g); p.r0 = 0; const c = z < 0 ? osc(CU, .82) : CU;
      pz(F.rect(.1, .58, .03), c, [0, -.29, 0], p, { tinta: .01, papel: .03 }); det(F.rect(.1, .05, .01), CL, [0, -.46, .014], p);
      pz(F.rect(.12, .07, .02), PZ, [.01, -.57, .01], p, { tinta: .008, papel: false }); return p; });
    g.cola = group([-.5, .92, -.01], g); g.cola.r0 = 0; pz(F.elipse(.1, .06), CL, [-.05, .02, 0], g.cola, { tinta: .01, papel: .03, rot: .5 });
    const cu = group([0, 0, .03], g);
    pz(F.elipse(.54, .3), CU, [0, .84, 0], cu, { tinta: .014, papel: .05 }); det(F.elipse(.38, .1), mez(CU, CL, .45), [-.03, .63, .014], cu);
    det(F.arco(.3, .03, .4, 1.6), osc(CU, .86), [-.1, .82, .014], cu);
    pz(blob([[.22, .98], [.36, 1.28], [.56, 1.32], [.62, 1.06], [.5, .7], [.3, .7]]), CU, [0, 0, .02], cu, { tinta: .014, papel: .05 });
    pz(blob([[.33, 1.1], [.56, 1.16], [.6, .96], [.52, .72], [.4, .66], [.36, .8], [.42, .94]]), CL, [0, 0, .036], cu, { tinta: false, papel: false });
    for (const [x, y] of [[.42, .7], [.5, .74], [.36, .8]]) det(F.estrella(3, .05, .02), CL, [x, y - .03, .036], cu, 3.1);
    const h = group([.52, 1.42, .1], g); g.head = h; h.r0 = 0;
    for (const sx of [-1, 1]) {
      const cu2 = group([sx * .09, .16, -.03], h);
      pz(tubo([[0, 0], [sx * .1, .2], [sx * .08, .42], [sx * .16, .6]], .06, .04), CO, [0, 0, 0], cu2, { tinta: .012, papel: .04 });
      for (const pts of [[[sx * .1, .22], [sx * .25, .3]], [[sx * .09, .4], [-sx * .03, .52]], [[sx * .13, .52], [sx * .28, .6]]]) pz(tubo(pts, .045, .03), CO, [0, 0, -.004], cu2, { tinta: .01, papel: .035 });
      const or = group([sx * .2, .1, -.01], h); or.r0 = sx * -.5; or.rotation.z = or.r0; (h.orejas ??= []).push(or);
      pz(F.elipse(.12, .055), CU, [sx * .08, 0, 0], or, { tinta: .01, papel: .035 }); det(F.elipse(.07, .028), 0xf2b8b8, [sx * .08, 0, .014], or); }
    pz(blob([[-.2, .13], [-.12, .25], [.12, .25], [.2, .13], [.19, -.06], [.11, -.25], [-.11, -.25], [-.19, -.06]]), CU, [0, 0, 0], h, { tinta: .014, papel: .05 });
    pz(F.elipse(.13, .09), CL, [0, -.16, .02], h, { tinta: .01, papel: false });
    pz(F.elipse(.058, .042), o.nariz ?? 0x3a2a2a, [0, -.1, .036], h, { tinta: .008, papel: false }); det(F.elipse(.018, .011), 0xffffff, [.018, -.088, .05], h);
    const bocas = { feliz: det(F.arco(.045, .016, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.17, .04], h), abierta: det(F.elipse(.035, .03), 0x7a1f30, [0, -.19, .04], h) };
    g.boca = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e; }; g.boca(o.boca ?? 'feliz');
    for (const sx of [-1, 1]) det(F.elipse(.04, .024), 0xff9a8a, [sx * .15, -.07, .02], h);
    const iris = [], aros = [];
    for (const sx of [-1, 1]) { const e = group([sx * .085, .04, .03], h); (h.ojos ??= []).push(e);
      det(F.elipse(.064, .08), INK, [0, 0, 0], e); const ir = det(F.elipse(.05, .064), OR, [0, -.004, .002], e); ir.children[0].material = ir.children[0].material.clone(); iris.push(ir.children[0].material);
      det(F.elipse(.024, .032), INK, [0, -.008, .004], e); det(F.elipse(.017, .014), 0xffffff, [.016, .026, .006], e); det(F.circ(.008), 0xffffff, [-.015, -.024, .006], e);
      const a = det(F.arco(.1, .022, 0, Math.PI * 2), 0xb57bff, [sx * .085, .04, .028], h); a.children[0].material = new THREE.MeshBasicMaterial({ color: 0xb57bff, transparent: true, opacity: 0 }); aros.push(a); }
    g.ojosColor = k => iris.forEach(m => m.color.setHex(mez(OR, AZ, Math.min(1, Math.max(0, k))))); g.ojosColor(o.ojos ?? 0);
    g.brillo = (k, color) => aros.forEach(a => { const m = a.children[0].material; m.opacity = Math.min(1, Math.max(0, k)); if (color != null) m.color.setHex(color); a.visible = k > .01; a.scale.setScalar(.9 + .2 * k); });
    g.brillo(0);
    if (o.gorro) { const go = g.gorro = group([0, .2, .05], h); go.rotation.z = -.15;
      pz(blob([[-.17, 0], [-.08, .16], [.06, .3], [.2, .32], [.14, .2], [.17, 0]]), 0xe8283c, [0, 0, 0], go, { tinta: .012, papel: .04 });
      pz(F.rect(.4, .085, .04), 0xffffff, [0, 0, .02], go, { tinta: .01, papel: false }); pz(F.circ(.055), 0xffffff, [.21, .32, .02], go, { tinta: .01, papel: false }); }
    sombraPiso(g, .62); return g; }
  // PM.filtroVista(o) (5-dic 18:00): FILTRO "VISIÓN ANIMAL": velo de color que cubre todo el cuadro (plano delante del escenario en z = o.z (2.4))
  //   con viñeta oscura opcional en las orillas. g.set(k 0..1, color): k = intensidad. o: {color (0x9b6bff), op (.32), z, vineta:true}
  function filtroVista(o = {}) { const g = group([0, 1.15, o.z ?? 2.4]);
    const mv = new THREE.MeshBasicMaterial({ color: o.color ?? 0x9b6bff, transparent: true, opacity: 0, depthWrite: false });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mv); g.add(pl);
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); const gr = x.createRadialGradient(128, 128, 60, 128, 128, 128);
    gr.addColorStop(0, 'rgba(20,10,40,0)'); gr.addColorStop(1, 'rgba(20,10,40,1)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
    const tx = new THREE.CanvasTexture(cv); const mo = new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false });
    const vi = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 6.2), mo); vi.position.z = .01; vi.visible = o.vineta !== false; g.add(vi);
    const op = o.op ?? .32; g.set = (k, color) => { k = Math.min(1, Math.max(0, k)); mv.opacity = op * k; mo.opacity = .55 * k; if (color != null) mv.color.setHex(color); g.visible = k > .005; };
    g.set(0); return g; }
  // PM.cohete(pos, o, padre) (5-dic 21:30): COHETE DE FIESTA de cartulina (tubito con cono, mecha y varita de carrizo) que SUBE desde pos
  //   dejando chispitas y ESTALLA en un anillo de rayitas con estrellita en la punta + destello blanco; se abren, caen y se apagan.
  //   g.update(t, t0): t0 = despegue (antes queda parado en el suelo; o.oculto: true lo esconde hasta t0). Sube en o.sube (.7 s) hasta
  //   o.alto (1.6) y estalla; g.tEst = sube. g.color(hex) cambia el color del estallido (p. ej. azul → blancuzco). g.fin = duración del estallido.
  //   o: {color (0xff4d5e), tubo (0xff6b5b), alto, sube, n (14 rayitas), r (.7 radio), oculto}
  function cohete(pos, o = {}, parent = null) { const g = group(pos, parent), alto = o.alto ?? 1.6, sube = o.sube ?? .7, n = o.n ?? 14, R = o.r ?? .7;
    const c01 = x => Math.min(1, Math.max(0, x)), eo = x => 1 - Math.pow(1 - c01(x), 3);
    const cu = g.cuerpo = group([0, 0, 0], g);
    pz(F.rect(.025, .5, .01), 0xc8a06a, [.06, .05, -.02], cu, { tinta: .008, papel: false });
    pz(F.rect(.13, .34, .05), o.tubo ?? 0xff6b5b, [0, .42, 0], cu, { tinta: .012, papel: .04 });
    det(F.rect(.13, .05, .01), 0xffc83d, [0, .46, .03], cu); det(F.rect(.13, .03, .01), 0xffffff, [0, .36, .03], cu);
    pz(blob([[-.08, 0], [.08, 0], [0, .16]]), 0xffc83d, [0, .59, 0], cu, { tinta: .012, papel: .04 });
    const me = det(F.rect(.02, .08, .01), 0x4a4560, [0, .23, .02], cu);
    g.chis = Array.from({ length: 6 }, (_, i) => det(F.estrella(4, .05, .02), i % 2 ? 0xffc83d : 0xfff2a8, [0, 0, .04], g));
    const mat = new THREE.MeshStandardMaterial({ color: o.color ?? 0xff4d5e, roughness: .7, emissive: o.color ?? 0xff4d5e, emissiveIntensity: .35 });
    const es = g.est = group([0, alto, .05], g);
    g.ray = Array.from({ length: n }, (_, i) => { const r = group([0, 0, 0], es); r.rotation.z = i / n * Math.PI * 2 + .1;
      const l = det(F.rect(1, .04, .01), 0xffffff, [0, 0, 0], r); const st = det(F.estrella(5, .075, .035), 0xffffff, [0, 0, .01], r);
      [l, st].forEach(q => q.traverse(m => { if (m.isMesh) { m.material = mat; m.castShadow = false; } })); r.l = l; r.st = st; return r; });
    const fl = det(F.circ(.22), 0xffffff, [0, 0, .03], es); fl.traverse(m => { if (m.isMesh) m.castShadow = false; });
    g.tEst = sube; g.fin = 1.9;
    g.color = hex => { mat.color.setHex(hex); mat.emissive.setHex(hex); };
    g.update = (t, t0) => { const d = t - t0, ks = c01(d / sube), d2 = d - sube;
      cu.visible = o.oculto ? (d >= 0 && d < sube) : d < sube; cu.position.y = d < 0 ? 0 : (alto - .7) * eo(ks); cu.rotation.z = d > 0 ? Math.sin(t * 30) * .03 : 0;
      me.scale.y = d < 0 ? 1 : .001;
      g.chis.forEach((c, i) => { const f = ((d * 3 + i / 6) % 1); c.visible = d > 0 && d < sube + .05; c.position.set(Math.sin(i * 2.3 + t * 9) * .05, cu.position.y + .2 - f * .45, .04); c.scale.setScalar(Math.max(.001, 1 - f)); });
      const on = d2 > 0 && d2 < g.fin; es.visible = on; if (!on) return;
      const kr = eo(d2 / .45), fade = 1 - c01((d2 - 1.0) / .8);
      es.position.y = alto - .25 * d2 * d2;
      g.ray.forEach((r, i) => { const rr = R * kr * (.92 + .08 * Math.sin(i * 1.7)), L = Math.max(.001, .3 * (1 - c01((d2 - .35) / .9)));
        r.l.scale.set(L, Math.max(.001, fade), 1); r.l.position.x = rr - L / 2; r.st.position.x = rr; r.st.scale.setScalar(Math.max(.001, fade * (.85 + .25 * Math.sin(t * 20 + i)))); r.st.rotation.z = t * 4 + i; });
      fl.scale.setScalar(Math.max(.001, d2 < .12 ? d2 / .12 * 1.3 : 1.3 * (1 - c01((d2 - .12) / .3)))); };
    g.update(-1, 0); return g; }
  // ================= PIÑA Y ENZIMAS (6-dic 13:30, short de la piña que raspa la lengua) =================
  // PM.pina(pos, o, padre): PIÑA entera chibi (cuerpo amarillo con rombitos de cáscara, corona de hojas y carita de astro: g.cara(e),
  //   g.head para A.parpadea/A.ladea). g.update(t) mece la corona y la hace rebotar. o: {r .45, expr, cara:true}
  function pina(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .45;
    const co = g.corona = group([0, r * 1.05, -.08], g);
    g.hojas = [[-.55, .75], [-.28, .95], [0, 1.15], [.28, .95], [.55, .75]].map(([a, l], i) => { const h = group([0, 0, i % 2 ? -.012 : 0], co); h.rotation.z = h.a = -a;
      pz(F.gota(r * .9 * l), i % 2 ? 0x3fae5a : 0x2e8b57, [0, r * .32 * l, 0], h, { tinta: .012, papel: .05 }); return h; });
    const a = astro([0, 0, 0], r, 0xffc23d, { forma: F.elipse(r * .86, r * 1.08), expr: o.expr ?? 'feliz', cara: o.cara, sombra: 0xf0a52a }); g.add(a);
    const cu = a.cuerpo, rx = r * .86, ry = r * 1.08;
    for (let i = -3; i <= 3; i++) for (const s of [1, -1]) { const pts = []; for (let k = 0; k <= 12; k++) { const y = -ry + k / 12 * 2 * ry, x = i * r * .34 + s * y * .55; if ((x / rx) ** 2 + (y / ry) ** 2 < .86) pts.push([x, y]); }
      if (pts.length > 1) linea(pts, .014, 0xd98a1f, cu, .013); }
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const x = i * r * .34 + (j & 1 ? r * .17 : 0), y = j * r * .31; if ((x / rx) ** 2 + (y / ry) ** 2 < .7) det(F.circ(.018), 0x9a5a12, [x, y, .014], cu); }
    a.head.position.z = .04; g.cuerpo = a; g.head = a.head; g.cara = a.cara;
    g.update = (t, salta = 0) => { co.rotation.z = Math.sin(t * 3) * .06; g.hojas.forEach((h, i) => h.rotation.z = h.a + Math.sin(t * 4 + i) * .05); a.position.y = Math.abs(Math.sin(t * 6)) * .06 * salta; };
    sombraPiso(g, r * .9); return g; }
  // PM.rebanadaPina(pos, s, padre): triángulo de piña (pulpa amarilla con fibritas, cáscara café-verde en la orilla curva, punta hacia abajo).
  //   g.muerde(k 0..1): se va acortando desde la punta (se la van comiendo).
  function rebanadaPina(pos, s = 1, parent = null) { const g = group(pos, parent); g.scale.setScalar(s);
    const cu = group([0, 0, 0], g); pz(F.poly([[0, -.3], [.22, .14], [.12, .2], [0, .22], [-.12, .2], [-.22, .14]]), 0xffd84d, [0, 0, 0], cu, { tinta: .012, papel: .05 });
    pz(F.arco(.3, .07, Math.PI * .27, Math.PI * .73), 0xb5822e, [0, -.08, .006], cu, { tinta: .01, papel: false });
    for (const a of [-.4, 0, .4]) linea([[0, -.24], [Math.sin(a) * .2, .1]], .01, 0xf3b52d, cu, .014);
    g.muerde = k => { const sy = Math.max(.001, 1 - .6 * cl01(k)); cu.scale.y = sy; cu.position.y = .22 * (1 - sy); }; return g; }
  // PM.enzima(pos, o, padre): ENZIMA-TIJERITA chibi (para digestión, saliva, jugos, piña, papaya): tijeritas con cabecita de astro con carita
  //   en el tornillo. g.corta(k 0..1) cierra las hojas (puntas a +x local); g.duerme(t, k) cierra los ojos y saca "Z" que flotan;
  //   g.cara(e); g.head (A.parpadea). o: {color 0xff5d8f, s 1}
  function enzima(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1);
    const tj = g.tij = tijeras([.02, 0, -.02], 1, g, { color: o.color ?? 0xff5d8f });
    const a = astro([-.02, .02, .06], .13, o.color ?? 0xff5d8f, { expr: o.expr ?? 'feliz', papel: .04 }); g.add(a); g.cuerpo = a; g.head = a.head; g.cara = a.cara;
    g.zs = [0, 1, 2].map(i => { const z = pz(F.letraZ(.12 + i * .03), 0xffffff, [0, 0, .1], g, { tinta: .01, papel: false }); z.f = i / 3; z.visible = false; return z; });
    g.corta = k => tj.corta(k);
    g.duerme = (t, k) => { const on = k > .02; (a.head.ojos ?? []).forEach(e => e.scale.y = on ? Math.max(.12, 1 - k) : 1);
      g.zs.forEach(z => { const q = (t * .45 + z.f) % 1; z.visible = on; z.position.set(.1 + q * .35, .18 + q * .55, .1); z.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); }); };
    return g; }
  // PM.cadena(pos, o, padre): CADENITA DE PROTEÍNA de bolitas de colores unidas por un hilito (proteína vista de cerca, para lupas).
  //   g.update(t, corte 0..1): se mueve ondulando; con corte se parte a la mitad (g.xc) y las dos mitades se separan.
  //   o: {n 9, sep .16, r .07, colores, amp .05}
  function cadena(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 9, sep = o.sep ?? .16, r = o.r ?? .07, cols = o.colores ?? [0xff8fc2, 0x8fd3ff, 0xffd23d, 0x9be37a];
    g.bs = Array.from({ length: n }, (_, i) => { const b = pz(F.circ(r), cols[i % cols.length], [0, 0, 0], g, { tinta: .01, papel: .03 }); b.x0 = (i - (n - 1) / 2) * sep; b.lado = i < n / 2 ? -1 : 1; return b; });
    g.hilos = g.bs.slice(1).map(() => pz(F.rect(sep, .025, .01), 0xfffdf6, [0, 0, -.02], g, { tinta: .006, papel: false })); g.xc = 0;
    g.update = (t, corte = 0, f = 0) => { const k = cl01(corte), amp = o.amp ?? .05;
      g.bs.forEach((b, i) => { b.position.set(b.x0 + b.lado * .14 * k, Math.sin(t * 4 + i * .9 + f) * amp - b.lado * .03 * k * Math.abs(b.x0) * 3, 0); b.rotation.z = b.lado * .3 * k; });
      g.hilos.forEach((h, i) => { const p = g.bs[i].position, q = g.bs[i + 1].position, roto = g.bs[i].lado !== g.bs[i + 1].lado && k > .05;
        h.visible = !roto; h.position.set((p.x + q.x) / 2, (p.y + q.y) / 2, -.02); h.rotation.z = Math.atan2(q.y - p.y, q.x - p.x); h.scale.x = Math.hypot(q.x - p.x, q.y - p.y) / sep; }); };
    g.update(0); return g; }
  // ---- 6-dic 18:00 (Navidad Cósmica ep. 8: la nariz roja de Rodolfo) ----
  // PM.termica(o): FILTRO "CÁMARA DE CALOR" (termográfica) de caricatura: velo azul-morado que cubre todo el cuadro (plano en z = o.z (2.4)),
  //   visor con esquinitas blancas, punto rojo de grabación que parpadea y barrita de colores (escala frío→caliente) a la derecha.
  //   g.set(k 0..1, t) lo prende. g.foco(padre, pos, r, o) crea una MANCHA DE CALOR (blanco→amarillo→naranja→rojo, se dibuja ENCIMA del velo)
  //   pegada a cualquier pieza (nariz, cara, taza, foco…): f.set(k, t) la prende con latido suave. o.tibio:true = mancha naranja-magenta
  //   más tenue (cuerpo tibio). o: {color (0x2b1d8f), op (.78), z, w (.85), h (1.05)} (w/h = medio ancho/alto del visor en el plano).
  function termica(o = {}) { const g = group([0, 1.15, o.z ?? 2.4]), W = o.w ?? .85, H = o.h ?? 1.05;
    const bas = (color, op = 1, ord = 6) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, depthTest: ord < 6 });
    const mv = bas(o.color ?? 0x2b1d8f, 0, 5); const pl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mv); pl.renderOrder = 5; g.add(pl);
    const mats = []; const plano = (w, h, x, y, color, mat = null) => { const m = mat ?? bas(color); const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.set(x, y, .01); me.renderOrder = 7; g.add(me); mats.push(m); return me; };
    const L = .16, T = .022;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { plano(L, T, sx * (W - L / 2), sy * H, 0xffffff); plano(T, L, sx * W, sy * (H - L / 2), 0xffffff); }
    const rec = plano(.05, .05, -W + .1, H - .1, 0xff3b3b); rec.geometry = new THREE.CircleGeometry(.028, 20);
    const cv = document.createElement('canvas'); cv.width = 8; cv.height = 128; const x = cv.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 128);
    [[0, '#fff6a8'], [.25, '#ffb21f'], [.5, '#e8283c'], [.75, '#8a2be2'], [1, '#2340c8']].forEach(([s, c]) => gr.addColorStop(s, c)); x.fillStyle = gr; x.fillRect(0, 0, 8, 128);
    const tb = new THREE.CanvasTexture(cv); tb.colorSpace = THREE.SRGBColorSpace;
    plano(.07, .62, W - .1, 0, 0, new THREE.MeshBasicMaterial({ map: tb, transparent: true, opacity: 1, depthWrite: false, depthTest: false }));
    plano(.1, .66, W - .1, 0, 0xffffff).position.z = .005;
    const ops = mats.map(m => m.opacity);
    g.set = (k, t = 0) => { k = Math.min(1, Math.max(0, k)); mv.opacity = (o.op ?? .78) * k; mats.forEach((m, i) => m.opacity = ops[i] * k); rec.visible = Math.sin(t * 5) > -.3; g.visible = k > .005; };
    const tex = {}; const grad = tibio => { const key = tibio ? 't' : 'c'; if (tex[key]) return tex[key];
      const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), rg = q.createRadialGradient(64, 64, 0, 64, 64, 64);
      (tibio ? [[0, 'rgba(255,170,60,.95)'], [.45, 'rgba(230,60,150,.7)'], [1, 'rgba(140,40,200,0)']] : [[0, 'rgba(255,255,240,1)'], [.22, 'rgba(255,240,110,1)'], [.48, 'rgba(255,140,30,.95)'], [.72, 'rgba(232,40,60,.7)'], [1, 'rgba(160,20,90,0)']]).forEach(([s, cc]) => rg.addColorStop(s, cc));
      q.fillStyle = rg; q.fillRect(0, 0, 128, 128); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tex[key] = tx; };
    g.foco = (parent, pos = [0, 0, 0], r = .2, fo = {}) => { const m = new THREE.MeshBasicMaterial({ map: grad(fo.tibio), transparent: true, opacity: 0, depthWrite: false, depthTest: false });
      const f = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), m); f.position.set(...pos); f.renderOrder = fo.tibio ? 18 : 20; parent.add(f);
      f.set = (k, t = 0) => { k = Math.min(1, Math.max(0, k)); m.opacity = k; f.visible = k > .005; f.scale.setScalar(.85 + .15 * k + .06 * Math.sin(t * 6) * k); }; f.set(0); return f; };
    g.set(0); return g; }
  // PM.venas(pos, o, padre): RED DE VENITAS/CAPILARES de caricatura (ramas rojas que se abren como mapa de carreteras) para meter en PM.lupa
  //   (piel vista de cerca, circulación, ojos rojos, mejillas). Crece de un tronco abajo hacia arriba. g.crece(k 0..1) las va mostrando
  //   (del tronco a las puntas); g.late(t, k) las hace latir. o: {R (.6) radio que no deben pasar, nivel (4: 31 ramas; 2: 7 ramas), color, grosor, semilla}
  function venas(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.R ?? .6, col = o.color ?? 0xd9263c, gr0 = o.grosor ?? .05; let sm = o.semilla ?? 7;
    const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647, segs = [];
    const rama = (x, y, ang, len, gro, niv) => { let x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len; const d = Math.hypot(x1, y1); if (d > R * .92) { x1 *= R * .92 / d; y1 *= R * .92 / d; }
      const mx = (x + x1) / 2 + (rnd() - .5) * len * .25, my = (y + y1) / 2 + (rnd() - .5) * len * .25;
      const s = group([x, y, .002 * niv], g); pz(tubo([[0, 0], [mx - x, my - y], [x1 - x, y1 - y]], gro, gro * .75), niv === 0 ? col : mez(col, 0xff6b7a, Math.min(.5, niv * .12)), [0, 0, 0], s, { tinta: .006, papel: false }); s.niv = niv; segs.push(s);
      if (niv < (o.nivel ?? 4)) for (const sg of [-1, 1]) rama(x1, y1, ang + sg * (.45 + rnd() * .35), len * (.68 + rnd() * .12), gro * .72, niv + 1); };
    rama(0, -R * .95, Math.PI / 2 + (rnd() - .5) * .2, R * .55, gr0, 0);
    segs.sort((a, b) => a.niv - b.niv); const N = (o.nivel ?? 4) + 1;
    g.crece = k => segs.forEach(s => { const q = Math.min(1, Math.max(0, k * N - s.niv)); s.visible = q > .02; s.scale.setScalar(Math.max(.001, q)); });
    g.late = (t, k = 1) => g.scale.setScalar(1 + .025 * Math.sin(t * 7) * k); g.crece(1); return g; }
  // PM.velocimetro(pos, o, padre) (6-dic 21:30): VELOCÍMETRO de cartulina (carátula crema con borde, arco verde-amarillo-rojo, rayitas y
  //   aguja roja). g.aguja(k 0..1, t, tiembla 0..1): 0 = mínimo (abajo a la izquierda), 1 = máximo (abajo a la derecha); tiembla = vibración
  //   de "a tope". g.le = letrerito con o.texto debajo de la aguja (escálalo para que aparezca). o: {r (.6), texto, borde, colorTexto}
  function velocimetro(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .6, bo = o.borde ?? 0x3d6bff;
    pz(F.circ(r + .07), bo, [0, 0, 0], g, { tinta: .018, papel: .06 });
    det(F.circ(r), 0xfff6e0, [0, 0, .016], g);
    const A0 = Math.PI * 1.25, ang = k => A0 - k * Math.PI * 1.5;
    det(F.arco(r * .8, r * .12, ang(.5), A0), 0x35d16f, [0, 0, .02], g);
    det(F.arco(r * .8, r * .12, ang(.8), ang(.5)), 0xffc83d, [0, 0, .021], g);
    det(F.arco(r * .8, r * .12, ang(1), ang(.8)), 0xff4d5e, [0, 0, .022], g);
    for (let i = 0; i <= 10; i++) { const a = ang(i / 10), rr = r * .62; det(F.rect(r * (i % 5 ? .07 : .12), r * .035, .01), INK, [Math.cos(a) * rr, Math.sin(a) * rr, .024], g, a); }
    const pv = g.pivote = group([0, 0, .04], g);
    pz(F.poly([[0, -r * .06], [r * .78, 0], [0, r * .06], [-r * .14, 0]]), 0xff4d5e, [0, 0, 0], pv, { tinta: .01, papel: .03 });
    pz(F.circ(r * .11), INK, [0, 0, .02], g, { tinta: false, papel: false });
    if (o.texto) { g.le = letrero([0, -r * .55, .06], o.texto, { w: r * 1.25, h: r * .34, hilos: false, color: 0xffffff, borde: bo, tinta: o.colorTexto ?? '#1f3d8f' }, g); }
    g.aguja = (k, t = 0, tiembla = 0) => { pv.rotation.z = ang(Math.min(1, Math.max(0, k))) + Math.sin(t * 40) * .05 * tiembla; };
    g.aguja(0); return g; }
  // PM.tapaCielo(pos, o, padre) (7-dic 13:30): TAPA DE OLLA DEL CIELO = INVERSIÓN TÉRMICA de caricatura: tapa de olla gigante de cartulina
  //   (domo naranja tibio con rayitas onduladas de calor, orilla más oscura, perilla arriba) con carita chibi (g.head.ojos → A.parpadea).
  //   Sirve para clima, contaminación, smog, niebla, "aire atrapado". Fondo (orilla) en y = 0 local.
  //   g.pon(baja 0..1, levanta 0..1, t): baja = 0 arriba fuera de cuadro (o.alto, 3.2) → 1 asentada; levanta = 1 se destapa como olla
  //   (sube un poco y se inclina: el lado derecho se abre). g.cara('feliz'|'apretada'|'abierta'). g.empuja(t, k): se abomba y vibra porque algo la empuja desde abajo.
  //   o: {w (2.7), h (.5), color (0xffa65a), alto (3.2)}
  function tapaCielo(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 2.7, H = o.h ?? .5, col = o.color ?? 0xffa65a, alto = o.alto ?? 3.2;
    const y0 = pos[1], x0 = pos[0], cu = g.cuerpo = group([0, 0, 0], g);
    const dom = []; for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40; dom.push([Math.cos(a) * W / 2, Math.sin(a) * H]); }
    pz(F.poly(dom), col, [0, 0, 0], cu, { tinta: .02, papel: .08 });
    for (const [yy, ww] of [[.32, .62], [.62, .42]]) { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([(u - .5) * W * ww * 1.3, H * yy + Math.sin(u * Math.PI * 6) * .025]); }
      linea(pts, .028, mez(col, 0xffffff, .45), cu, .016); }
    det(blob([[W * .18, H * .9], [W * .38, H * .62], [W * .46, H * .2], [W * .3, H * .55]]), osc(col, .88), [0, 0, .012], cu);
    pz(F.rect(W + .1, .11, .04), osc(col, .78), [0, .0, .03], cu, { tinta: .016, papel: .05 });
    pz(F.rect(.1, .12, .03), osc(col, .6), [0, H + .04, -.01], cu, { tinta: .012, papel: .04 });
    pz(F.elipse(.2, .09), osc(col, .65), [0, H + .13, 0], cu, { tinta: .014, papel: .05 });
    const h = g.head = group([0, H * .45, .03], cu); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .2, .03, .01], h); det(F.elipse(.05, .085), INK, [0, 0, 0], e); det(F.elipse(.019, .03), 0xffffff, [.013, .035, .003], e); return e; });
    for (const sx of [-1, 1]) det(F.elipse(.065, .035), mez(col, 0xff6f86, .5), [sx * .34, -.09, .008], h);
    const bocas = { feliz: det(F.arco(.075, .022, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.05, .01], h),
      apretada: det(F.rect(.13, .026, .013), 0x7a1f30, [0, -.11, .01], h) };
    { const b = bocas.abierta = group([0, -.12, .01], h); det(blob([[-.08, .03], [.08, .03], [.06, -.045], [0, -.07], [-.06, -.045]]), 0x7a1f30, [0, 0, 0], b); }
    g.cara = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e; }; g.cara(o.expr ?? 'feliz');
    g.pon = (kb, kl = 0, t = 0) => { const yb = lerpP(y0 + alto, y0, kb) + Math.sin(t * 2.2) * .02 * kb * (1 - kl);
      g.position.set(x0 - kl * .3, yb + kl * .5, g.position.z); g.rotation.z = kl * .25 + Math.sin(t * 1.7) * .015 * kb; g.visible = kb > .01; };
    g.empuja = (t, k) => { const w = k * (.04 + .025 * Math.sin(t * 18)); cu.scale.set(1 + w * .3, 1 + w * 1.4, 1); };
    const lerpP = (a, b, u) => a + (b - a) * u;
    g.pon(1); return g; }
  // ---- 7-dic 18:00 (Navidad Cósmica ep. 9: "ponte un suéter") ----
  // PM.virus(pos, o, padre): VIRUS chibi de cartulina (bolita verde con piquitos de ventosa alrededor y carita traviesa de cejas chuecas).
  //   g.update(t, f): se mece y los piquitos laten; g.cara(e) ('feliz'|'abierta'|'duda'); g.head (A.parpadea). o: {color 0x7ccf4a, s 1, r .16, picos 9}
  // PM.defensa(pos, o, padre): DEFENSA (glóbulo blanco / "soldadito" del sistema inmune): bolita blanca con casquito azul y escudito.
  //   g.frio(t, k 0..1): se encoge, tiembla y se pinta azulito; g.duerme(t, k): cierra los ojos y saca "Z"; g.listo(t, k): saluda con el escudo en alto.
  //   o: {s 1, r .15, casco 0x3d6bff}. Sirve para gripa, vacunas, heridas, alergias, nariz, defensas bajas.
  function virus(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const r = o.r ?? .16, col = o.color ?? 0x7ccf4a, n = o.picos ?? 9;
    g.picos = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 + .2, q = group([0, 0, -.01], g); q.rotation.z = a - Math.PI / 2;
      pz(F.rect(.03, r * .55, .01), osc(col, .78), [0, r + r * .2, 0], q, { tinta: .008, papel: false });
      pz(F.circ(r * .2), mez(col, 0xff5d8f, .55), [0, r + r * .5, .005], q, { tinta: .01, papel: false }); q.a = a; return q; });
    const a = astro([0, 0, 0], r, col, { expr: o.expr ?? 'feliz', papel: .04 }); g.add(a); g.cuerpo = a; g.head = a.head; g.cara = a.cara;
    for (const [x, y, rr] of [[-.42, .38, .16], [.45, -.3, .13], [.1, -.55, .11]]) det(F.circ(r * rr), osc(col, .8), [x * r, y * r, .012], a);
    for (const sx of [-1, 1]) det(F.rect(r * .42, r * .09, .01), 0x1f1b2e, [sx * r * .33, r * .36, .03], a.head, sx * -.45);   // cejas traviesas
    g.update = (t, f = 0) => { g.rotation.z = Math.sin(t * 3 + f) * .14; g.picos.forEach((q, i) => q.scale.y = 1 + .14 * Math.sin(t * 7 + i * 1.3 + f)); };
    return g; }
  function defensa(pos, o = {}, parent = null) { const g = group(pos, parent), s0 = o.s ?? 1; g.scale.setScalar(s0); const r = o.r ?? .15, casco = o.casco ?? 0x3d6bff;
    const cu = group([0, 0, 0], g); g.cu = cu;
    const a = astro([0, 0, 0], r, 0xfbf7ee, { expr: 'feliz', papel: .03 }); cu.add(a); g.head = a.head; g.cara = a.cara;
    const dom = []; for (let i = 0; i <= 20; i++) { const u = Math.PI * i / 20; dom.push([Math.cos(u) * r * 1.02, r * .32 + Math.sin(u) * r * .72]); }
    pz(F.poly(dom), casco, [0, 0, .035], cu, { tinta: .01, papel: .03 }); pz(F.rect(r * 2.25, r * .16, .01), osc(casco, .75), [0, r * .34, .04], cu, { tinta: .008, papel: false });
    const es = g.escudo = group([r * .95, -r * .35, .05], cu);
    pz(F.poly([[-r * .42, r * .42], [r * .42, r * .42], [r * .42, -r * .05], [0, -r * .52], [-r * .42, -r * .05]]), 0xffc83d, [0, 0, 0], es, { tinta: .01, papel: .03 });
    det(F.rect(r * .14, r * .6, .01), 0xffffff, [0, 0, .012], es); det(F.rect(r * .5, r * .14, .01), 0xffffff, [0, r * .05, .013], es);
    const velo = pz(F.circ(r * 1.02), 0x8fd3ff, [0, 0, .045], cu, { tinta: false, papel: false });
    velo.children[0].material = velo.children[0].material.clone(); velo.children[0].material.transparent = true; velo.children[0].material.opacity = 0; velo.children[0].material.depthWrite = false;
    g.zs = [0, 1, 2].map(i => { const z = pz(F.letraZ(.1 + i * .025), 0xffffff, [0, 0, .1], g, { tinta: .01, papel: false }); z.f = i / 3; z.visible = false; return z; });
    g.frio = (t, k) => { k = cl01(k); cu.scale.setScalar(1 - .3 * k); cu.position.x = Math.sin(t * 40) * .012 * k; velo.children[0].material.opacity = .45 * k; velo.visible = k > .02; };
    g.duerme = (t, k) => { k = cl01(k); const on = k > .02; (a.head.ojos ?? []).forEach(e => e.scale.y = on ? Math.max(.12, 1 - k) : 1); es.rotation.z = -1.1 * k; es.position.y = -r * .35 - r * .25 * k;
      g.zs.forEach(z => { const q = (t * .45 + z.f) % 1; z.visible = on; z.position.set(.08 + q * .25, r + q * .35, .1); z.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); }); };
    g.listo = (t, k) => { es.position.y = -r * .35 + r * .55 * cl01(k); es.rotation.z = Math.sin(t * 6) * .15 * k; };
    g.frio(0, 0); g.duerme(0, 0); return g; }
  // ---- 7-dic 21:30 (agua oxigenada: la espuma no es infección) ----
  // PM.aguaOxigenada(pos, o, padre): BOTELLA CAFÉ DE AGUA OXIGENADA de botiquín (cuerpo café oscuro con brillo, hombros, tapa blanca y etiqueta
  //   blanca con texto impreso). Fondo en y = 0, g.H = alto. Gírala con g.rotation.z para "echar" (≈ -2 = boca abajo hacia +x... usa el signo que
  //   necesites). g.chorro(t, k, [x, y]): gotitas que salen de la boca (en coordenadas del MUNDO, sirve aunque la botella
  //   vaya en la mano de un chibi: PM.aguaOxigenada([0, -.5, .1], {}, p.brazos[1])) y caen hasta [x, y] (mundo); k 0..1 = cuántas gotas. o: {h 1, color 0x6b3a1f, tapa 0xffffff, texto 'AGUA OXIGENADA', gota}. Con color azul claro y texto 'AGUA' sirve de botella de agua.
  // PM.espuma(pos, o, padre): MONTONCITO DE ESPUMA de burbujas blancas (para agua oxigenada en heridas, jabón, refresco, olas, cerveza de raíz).
  //   g.update(t, k 0..1): k = cuánto ha crecido (aparecen burbujas con pop, de abajo hacia arriba) y las de arriba suben, crecen y truenan en bucle.
  //   o: {w .5 (ancho), n 16, color 0xffffff, sombra 0xd6ecff, semilla 5}
  // PM.papa(pos, o, padre): PAPA CRUDA chibi (bolita café clarito irregular con ojitos de papa y carita de astro: g.cara(e), g.head). o: {r .3, color, expr}
  function aguaOxigenada(pos, o = {}, parent = null) { const g = group(pos, parent), H = g.H = o.h ?? 1, CA = o.color ?? 0x6b3a1f, hw = H * .21, nw = H * .085;
    const cu = blob([[-hw, 0], [hw, 0], [hw, H * .66], [hw * .78, H * .76], [nw, H * .82], [-nw, H * .82], [-hw * .78, H * .76], [-hw, H * .66]]);
    pz(cu, CA, [0, 0, 0], g, { tinta: .016, papel: .06 });
    det(F.rect(hw * .22, H * .5, .01), mez(CA, 0xffffff, .35), [-hw * .6, H * .4, .016], g);                               // brillo del vidrio
    pz(F.rect(nw * 2.4, H * .14, .02), o.tapa ?? 0xffffff, [0, H * .88, .01], g, { tinta: .012, papel: .04 });              // tapa
    for (const y of [-.03, 0, .03]) linea([[-nw * 1.1, H * .88 + y * H], [nw * 1.1, H * .88 + y * H]], .008, 0xd8d8e0, g, .03);
    const lw = hw * 1.72, lh = H * .3; pz(F.rect(lw, lh, .02), 0xffffff, [0, H * .33, .02], g, { tinta: .01, papel: false });
    const tx = textoTx(o.texto ?? 'AGUA OXIGENADA', lw * .9, lh * .3, 0xffffff, '#1f5fbf');
    const m = new THREE.Mesh(new THREE.PlaneGeometry(lw * .9, lh * .3), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0 })); m.position.set(0, H * .37, .036); g.add(m);
    det(F.rect(lw * .7, lh * .12, .01), 0x3d9bff, [0, H * .26, .034], g);                                                   // franjita azul
    const gp = group([0, 0, 0]), V = new THREE.Vector3(); g.gotas = Array.from({ length: 10 }, (_, i) => { const d = pz(F.elipse(.035, .05), o.gota ?? 0xe6f6ff, [0, 0, 0], gp, { tinta: .006, papel: false }); d.f = i / 10; d.visible = false; return d; });
    g.chorro = (t, k, dest = [0, 0]) => { g.updateWorldMatrix(true, false); V.set(0, H * .97, 0); g.localToWorld(V); const mx = V.x, my = V.y, mz = V.z + .08;
      g.gotas.forEach((d, i) => { const q = (t * 1.6 + d.f) % 1, on = k > .02 && i / 10 < k; d.visible = on; if (!on) return;
        d.position.set(lerp0(mx, dest[0], q), lerp0(my, dest[1], q) + Math.sin(q * Math.PI) * .08, mz); d.scale.setScalar(.8 + .3 * Math.sin(q * 9 + i)); }); };
    return g; }
  const lerp0 = (a, b, u) => a + (b - a) * u;
  function espuma(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .5, n = o.n ?? 16, col = o.color ?? 0xffffff, SO = o.sombra ?? 0xd6ecff; let sm = o.semilla ?? 5;
    const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.bs = Array.from({ length: n }, (_, i) => { const u = i / (n - 1), r = W * (.09 + .1 * rnd()), b = group([0, 0, .002 * i], g);
      pz(F.circ(r), col, [0, 0, 0], b, { tinta: .008, papel: false }); det(F.arco(r * .8, r * .14, Math.PI * 1.1, Math.PI * 1.7), SO, [0, 0, .014], b); det(F.circ(r * .22), 0xffffff, [-r * .35, r * .38, .016], b);
      b.x0 = (rnd() - .5) * W * (1.1 - .55 * u); b.y0 = u * W * .55 + r * .5; b.f = rnd() * 6; b.u = u; b.r = r; b.visible = false; return b; });
    g.sube = Array.from({ length: 5 }, (_, i) => { const b = group([0, 0, .05], g), r = W * (.05 + .03 * (i % 2)); pz(F.circ(r), col, [0, 0, 0], b, { tinta: .007, papel: false });
      det(F.circ(r * .25), 0xffffff, [-r * .3, r * .35, .014], b); b.f = i / 5; b.xx = (i / 4 - .5) * W * .7; b.visible = false; return b; });
    g.update = (t, k = 1) => { k = cl01(k);
      g.bs.forEach(b => { const kk = cl01((k - b.u * .8) / .2); b.visible = kk > .01; if (!b.visible) return;
        const sp = kk < 1 ? Math.sin(kk * Math.PI * .5) * (1 + .25 * Math.sin(kk * Math.PI)) : 1;
        b.scale.setScalar(Math.max(.001, sp * (1 + .06 * Math.sin(t * 5 + b.f)))); b.position.set(b.x0 + Math.sin(t * 2 + b.f) * .01, b.y0 * (.6 + .4 * k), b.position.z); });
      g.sube.forEach(b => { const q = (t * .7 + b.f) % 1, on = k > .5; b.visible = on && q < .9; if (!b.visible) return;
        b.position.set(b.xx + Math.sin(q * 8 + b.f * 9) * .03, W * .55 * k + q * W * .9, .05); b.scale.setScalar(Math.max(.001, (q < .8 ? .6 + q * .6 : (1 - q) * 6) * (k - .5) * 2)); }); };
    g.update(0, 0); return g; }
  function papa(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .3, CAF = o.color ?? 0xc9955a;
    const forma = blob([[-r * 1.15, -r * .1], [-r * .95, r * .55], [-r * .35, r * .82], [r * .4, r * .78], [r * 1.05, r * .45], [r * 1.18, -r * .15], [r * .85, -r * .7], [0, -r * .82], [-r * .8, -r * .62]]);
    const a = astro([0, 0, 0], r, CAF, { forma, expr: o.expr ?? 'feliz', papel: .06 }); g.add(a); g.cuerpo = a; g.head = a.head; g.cara = a.cara;
    for (const [x, y] of [[-.85, .3], [.82, .38], [.9, -.3], [-.6, -.5], [.15, .62]]) det(F.elipse(r * .07, r * .045), 0x8a5a2b, [x * r, y * r, .02], a);
    return g; }
  // ---- 8-dic 13:30 (hielo blanco) ----
  // PM.burbujaAire(pos, o, padre): burbujita de AIRE chibi (bolita azul muy clarito con brillo, ojitos y boquita). g.ojos (A.parpadea).
  //   o: {r .07, color 0xeefaff, cara: true}
  function burbujaAire(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .07;
    pz(F.circ(r), o.color ?? 0xeefaff, [0, 0, 0], g, { tinta: r * .16, papel: r * .45 }); det(F.circ(r * .22), 0xffffff, [-r * .42, r * .42, .014], g);
    g.head = group([0, -r * .05, .016], g); g.head.r0 = 0;
    if (o.cara !== false) { g.ojos = [-1, 1].map(sx => det(F.elipse(r * .12, r * .18), INK, [sx * r * .3, r * .05, 0], g.head)); g.head.ojos = g.ojos;
      det(F.arco(r * .18, r * .07, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -r * .2, 0], g.head); }
    return g; }
  // PM.hieloNube(pos, o, padre): CUBO DE HIELO EN CORTE que se congela de AFUERA HACIA ADENTRO (marco de hielo que crece y anillos que se
  //   cierran) y arrincona sus burbujitas de aire chibi en el centro. g.update(t, {congela 0..1, nube 0..1}): congela = cuánto creció el
  //   hielo (el agua del centro se encoge y empuja las burbujas); nube = las burbujas apretadas se vuelven una nubecita BLANCA (hielo turbio).
  //   o: {s 1.5 (lado), n 14 (burbujas), claro: false (true = hielo de bolsa: transparente, sin burbujas, con destellos)}. g.burbs, g.S.
  function hieloNube(pos, o = {}, parent = null) { const g = group(pos, parent), S = g.S = o.s ?? 1.5, HI = o.claro ? 0x8fd3ff : (o.color ?? 0xa6daff), AG = 0x5aaef2, c01 = x => Math.min(1, Math.max(0, x));
    pz(F.rect(S, S, S * .1), HI, [0, 0, 0], g, { tinta: .02, papel: .07 });
    det(F.rect(S * .07, S * .42, .03), 0xffffff, [-S * .41, S * .17, .05], g); det(F.circ(S * .03), 0xffffff, [-S * .41, -S * .14, .05], g);
    g.agua = group([0, 0, .016], g); det(F.rect(S * .9, S * .9, S * .08), AG, [0, 0, 0], g.agua);
    g.anillos = [.78, .6, .42].map(k => { const a = det(tubo([[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([x, y]) => [x * S * k / 2, y * S * k / 2]), .016, .016), 0xdff3ff, [0, 0, .022], g); a.k = k; return a; });
    let sm = o.semilla ?? 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647, n = o.claro ? 0 : (o.n ?? 14), r = S * .045;
    g.burbs = Array.from({ length: n }, (_, i) => { const b = burbujaAire([0, 0, .03 + i * .002], { r: r * (.8 + rnd() * .4) }, g); b.p0 = [(rnd() - .5) * S * .78, (rnd() - .5) * S * .78]; b.f = rnd() * 6; return b; });
    g.nb = group([0, 0, .07], g); pz(F.nube(S * .38), 0xffffff, [0, 0, 0], g.nb, { tinta: .014, papel: false });
    det(F.nube(S * .26), 0xf4f9ff, [S * .02, -S * .02, .014], g.nb);
    g.brillos = o.claro ? [[.2, .2, 1], [-.22, -.18, .75]].map(([x, y, k], i) => { const e = pz(F.estrella(4, S * .2 * k, S * .05 * k), 0xffffff, [x * S, y * S, .06], g, { tinta: .008, papel: false }); e.f = i * 1.3; return e; }) : [];
    if (o.claro) { g.agua.visible = false; g.anillos.forEach(a => a.visible = false); }
    g.update = (t, e = {}) => { const k = c01(e.congela ?? 0), kn = c01(e.nube ?? 0), h = S * .45 * (1 - .8 * k);
      if (!o.claro) { g.agua.scale.set(Math.max(.001, 1 - .8 * k), Math.max(.001, 1 - .8 * k), 1); g.agua.visible = k < .995;
        g.anillos.forEach(a => { const q = c01((k - (1 - a.k) * .9) / .12); a.visible = q > 0; a.scale.setScalar(Math.max(.001, 1 + .25 * (1 - q))); }); }
      g.burbs.forEach(b => { const lim = Math.max(.001, h - r * .8), jx = Math.sin(t * 3 + b.f) * r * .25, jy = Math.cos(t * 2.6 + b.f) * r * .25;
        b.position.x = Math.max(-lim, Math.min(lim, b.p0[0] * (1 - .25 * k) + jx)); b.position.y = Math.max(-lim, Math.min(lim, b.p0[1] * (1 - .25 * k) + jy));
        b.scale.setScalar(Math.max(.001, 1 - .55 * kn)); b.rotation.z = Math.sin(t * 2 + b.f) * .15; });
      g.nb.visible = kn > .01; g.nb.scale.setScalar(Math.max(.001, kn * (1 + .03 * Math.sin(t * 4)))); g.nb.rotation.z = Math.sin(t * 1.5) * .05;
      g.brillos.forEach(b => b.scale.setScalar(Math.max(.001, .6 + .4 * Math.sin(t * 3 + b.f)))); };
    g.update(0, {}); return g; }
  // PM.musculo(pos, o, padre) (8-dic 18:00): MÚSCULO chibi de cartulina (bíceps en forma de huso rosa-rojo con fibras, tendones blancos en
  //   las puntas y carita de astro). g.update(t, {late 0..1, calor 0..1}): late = se APRIETA Y SUELTA rapidísimo (6 veces por segundo a 12 fps:
  //   en cada apretón se acorta, se infla, cierra los ojos de esfuerzo y aprieta los dientes; con late 0 descansa sonriente); calor = ondas de
  //   calor naranjas que suben de él (temblar de frío, ejercicio, escalofrío). g.head (A.parpadea, solo cuando no aprieta). o: {s 1, color, fase}
  function musculo(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xff7a8a, fa = o.fase ?? 0; g.scale.setScalar(o.s ?? 1);
    g.tend = [-1, 1].map(sx => { const t = group([sx * .5, 0, -.01], g); pz(F.rect(.26, .11, .03), 0xfff3e6, [sx * .1, 0, 0], t, { tinta: .012, papel: .03 }); return t; });
    const cu = g.cu = group([0, 0, 0], g);
    pz(blob([[-.55, 0], [-.4, .15], [-.15, .27], [.12, .28], [.38, .17], [.55, 0], [.38, -.14], [.1, -.21], [-.18, -.2], [-.42, -.12]]), col, [0, 0, 0], cu, { tinta: .018, papel: .06 });
    for (const [y, w] of [[.15, .5], [.07, .76], [-.12, .62]]) det(F.rect(w, .016, .01), osc(col, .8), [0, y, .016], cu, y * .2);
    det(F.elipse(.12, .05), mez(col, 0xffffff, .55), [-.22, .18, .018], cu, .25);
    const h = g.head = group([.04, -.03, .022], cu); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .09, .04, 0], h); det(F.elipse(.03, .05), INK, [0, 0, 0], e); det(F.circ(.011), 0xffffff, [.008, .02, .003], e); return e; });
    const cierra = [-1, 1].map(sx => det(F.arco(.035, .016, Math.PI * .15, Math.PI * .85), INK, [sx * .09, .03, 0], h, sx * .35));
    for (const sx of [-1, 1]) det(F.elipse(.035, .02), 0xff9fb2, [sx * .16, -.03, 0], h);
    const feliz = det(F.arco(.05, .016, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.02, 0], h);
    const dien = group([0, -.07, 0], h); det(F.rect(.13, .055, .01), 0x7a1f30, [0, 0, 0], dien); det(F.rect(.11, .035, .01), 0xffffff, [0, 0, .004], dien);
    det(F.rect(.006, .035, .004), 0xc9c6d6, [0, 0, .008], dien);
    g.ondas = [-.25, .25].map((x, i) => { const q = ondasCalor([x, .3, -.02], g, { n: 2, largo: .5, sep: .15, grosor: .05, color: i ? 0xff8a3d : 0xff5b4d }); q.visible = false; return q; });
    g.update = (t, e = {}) => { const k = Math.min(1, Math.max(0, e.late ?? 0)), on = k > .02 && (Math.floor(t * 12 + fa) % 2 === 0), a = on ? k : 0;
      cu.scale.set(1 - .16 * a, 1 + .24 * a, 1); g.tend.forEach(t2 => t2.position.x = Math.sign(t2.position.x) * (.5 - .07 * a));
      h.ojos.forEach(o2 => o2.visible = !on); cierra.forEach(c => c.visible = on); feliz.visible = !on && k < .5; dien.visible = on || k >= .5;
      cu.rotation.z = on ? .04 * Math.sin(t * 50) : 0;
      const kc = Math.min(1, Math.max(0, e.calor ?? 0)); g.ondas.forEach(q => { q.visible = kc > .02; q.update(t, kc); }); };
    g.update(0, {}); return g; }
  // ================= ESPEJO CON REFLEJO, ESPALDA Y AMBULANCIA (8-dic-2026 21:30, short del espejo) =================
  // PM.espejo(pos, o, padre): espejo de cartulina (marco, vidrio azul pálido con brillos). Mete el reflejo en g.dentro (queda entre
  //   el vidrio y el marco del frente, así el marco tapa las orillas). o: {w, h, marco, vidrio, retrovisor:true → marco negro redondeado
  //   con patita arriba (retrovisor del coche), pata:true → base de espejo de cuerpo entero}. g.brilla(t): los brillos se deslizan;
  //   g.estrella(k): estrellita de brillo en la esquina (guiño).
  function espejo(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.0, H = o.h ?? 2.0, rv = !!o.retrovisor;
    const mc = o.marco ?? (rv ? 0x2b2f4a : 0xc98f5e), b = o.borde ?? (rv ? .1 : .12);
    pz(F.rect(W + b * 2, H + b * 2, rv ? .14 : .04), mc, [0, 0, -.04], g, { tinta: .016, papel: .05 });
    pz(F.rect(W, H, rv ? .08 : .01), o.vidrio ?? 0xd6eef8, [0, 0, 0], g, { tinta: false, papel: false });
    g.br = group([0, 0, .006], g); for (const [x, w] of [[-.18, .12], [.02, .05]]) det(F.rect(w * W, Math.min(H, W) * .9, 0), 0xf3fbff, [x * W, 0, 0], g.br, -.5);
    g.dentro = group([0, 0, .03], g);
    // marco del frente (cuatro tiras) para tapar lo que se salga del vidrio
    const fz = .16; for (const [x, y, w, h] of [[0, H / 2 + b / 2, W + b * 2, b], [0, -H / 2 - b / 2, W + b * 2, b], [-W / 2 - b / 2, 0, b, H + b * 2], [W / 2 + b / 2, 0, b, H + b * 2]])
      pz(F.rect(w + .004, h + .004, 0), mc, [x, y, fz], g, { tinta: false, papel: false, sombra: false });
    if (!rv) det(F.rect(W + b * 2 - .06, .02, 0), osc(mc, .75), [0, H / 2 + b * .5, fz + .03], g);
    if (rv) pz(F.rect(.08, .32, .02), mc, [0, H / 2 + b + .14, -.06], g, { tinta: .012, papel: .04 });
    if (o.pata) for (const sx of [-1, 1]) pz(F.rect(.07, .34, .02), mc, [sx * W * .32, -H / 2 - b - .12, -.06], g, { tinta: .012, papel: .04, rot: sx * .2 });
    g.est = group([W * .34, H * .38, fz + .05], g); pz(F.poly([[0, .13], [.035, .035], [.13, 0], [.035, -.035], [0, -.13], [-.035, -.035], [-.13, 0], [-.035, .035]]), 0xffffff, [0, 0, 0], g.est, { tinta: .008, papel: false });
    g.estrella = k => { g.est.visible = k > .02; g.est.scale.setScalar(Math.max(.001, k)); g.est.rotation.z = k * 1.5; }; g.estrella(0);
    g.brilla = t => { g.br.position.x = Math.sin(t * .8) * W * .08; };
    return g; }
  // PM.reflejo(p, pos, o): copia del chibi p ESPEJEADA (scale.x negativo: logo y peinado del otro lado). Pásale las mismas opciones de
  //   PM.chibi. r.copia(p): copia brazos, piernas, cabeza, boca, ojos y cejas del original (en espejo salen del lado correcto).
  function reflejo(p, pos, o = {}) { const r = chibi(pos, o); r.scale.x = -r.es;
    r.copia = src => { ['brazos', 'piernas'].forEach(k => (src[k] ?? []).forEach((b, i) => { if (r[k]?.[i]) r[k][i].rotation.z = b.rotation.z; }));
      if (src.head && r.head) { r.head.rotation.z = src.head.rotation.z; r.head.position.x = src.head.position.x;
        src.head.ojos.forEach((e, i) => r.head.ojos[i].scale.y = e.scale.y); src.head.cejas.forEach((c, i) => { r.head.cejas[i].rotation.z = c.rotation.z; r.head.cejas[i].position.y = c.position.y; });
        for (const k in src.head.bocas) r.head.bocas[k].visible = src.head.bocas[k].visible; } };
    return r; }
  // PM.espalda(p, colPelo): pone a un chibi DE ESPALDAS: tapa la cara con la nuca de pelo (para el chibi visto por detrás, espejéalo
  //   con p.scale.x = -p.es: así su mano derecha queda a la derecha de la pantalla, como al ver a alguien de espaldas).
  function espalda(p, cp = 0x3a2416) { const h = p.head;
    pz(blob([[-.5, -.02], [-.47, .3], [-.3, .47], [0, .5], [.3, .47], [.47, .3], [.5, -.02], [.44, -.26], [.26, -.4], [0, -.43], [-.26, -.4], [-.44, -.26]]), cp, [0, 0, .07], h, { papel: false });
    for (const x of [-.2, 0, .2]) linea([[x * .9, .38], [x, .05], [x * 1.1, -.25]], .016, mez(cp, 0xffffff, .22), h, .09);
    h.ojos.forEach(e => e.visible = false); return p; }
  // PM.ambulancia(pos, o): ambulancia de cartulina DE FRENTE (caja blanca, franja roja, parabrisas, torreta roja y azul, faros,
  //   defensa y llantas). En el cofre lleva 'AMBULANCIA' escrito EN ESPEJO (o.espejo:false → normal). g.sirena(t) prende la torreta.
  //   Para verla "en el retrovisor" ponle a otra copia scale.x negativo: el texto se lee bien. o: {escala, texto}. Alto ≈ 1.75·escala.
  function ambulancia(pos, o = {}, parent = null) { const g = group(pos, parent), es = o.escala ?? 1; g.scale.setScalar(es); g.es = es;
    const BL = 0xfbfbf6, RJ = 0xe8283c;
    pz(F.rect(1.7, 1.15, .12), BL, [0, .78, 0], g, { tinta: .016, papel: .05 });                                              // caja
    pz(F.poly([[-.66, .02], [.66, .02], [.56, .42], [-.56, .42]]), 0x9fd6f0, [0, .98, .03], g, { tinta: .012, papel: false });  // parabrisas
    det(F.poly([[-.4, .06], [-.28, .06], [-.48, .38], [-.54, .38]]), 0xe4f6ff, [0, .98, .06], g);
    pz(F.rect(1.7, .12, 0), RJ, [0, .86, .03], g, { tinta: false, papel: false });                                              // franja
    pz(F.rect(1.9, .62, .1), BL, [0, .34, .05], g, { tinta: .016, papel: .05 });                                                 // cofre / frente
    pz(F.rect(1.9, .08, 0), RJ, [0, .6, .09], g, { tinta: false, papel: false });
    const cv = textoTx(o.texto ?? 'AMBULANCIA', 1.36, .3, BL, '#e8283c');
    const tm = new THREE.Mesh(new THREE.PlaneGeometry(1.36, .3), new THREE.MeshStandardMaterial({ map: cv, roughness: 1, metalness: 0 })); tm.position.set(0, .43, .1); if (o.espejo !== false) tm.scale.x = -1; g.add(tm); g.texto = tm;
    for (const sx of [-1, 1]) { pz(F.circ(.1), 0xfff2b0, [sx * .78, .17, .11], g, { tinta: .012, papel: false }); det(F.circ(.04), 0xffffff, [sx * .78 - .03, .2, .13], g);
      pz(F.rect(.1, .26, .03), 0x2b2f4a, [sx * .72, -.06, -.02], g, { tinta: .01, papel: false }); }                           // faros y llantas
    for (let i = -2; i <= 2; i++) det(F.rect(.06, .1, .01), 0xc9ced6, [i * .1, .17, .11], g);                                 // parrilla
    pz(F.rect(2.0, .14, .05), 0xc9ced6, [0, .04, .1], g, { tinta: .012, papel: .03 });                                          // defensa
    g.luces = [[-.28, RJ], [.28, 0x3d7bff]].map(([x, c]) => { const l = group([x, 1.43, .02], g); pz(F.rect(.42, .16, .05), c, [0, 0, 0], l, { tinta: .012, papel: .03 });
      l.br = det(F.rect(.3, .06, .03), 0xffffff, [0, .02, .03], l); return l; });
    const cz = group([0, 1.27, .06], g); pz(F.circ(.1), 0xffffff, [0, 0, 0], cz, { tinta: .01, papel: false }); det(F.rect(.12, .035, 0), RJ, [0, 0, .015], cz); det(F.rect(.035, .12, 0), RJ, [0, 0, .016], cz);
    g.sirena = t => { const a = Math.floor(t * 6) % 2; g.luces.forEach((l, i) => { l.br.visible = a === i; l.scale.setScalar(a === i ? 1.08 : 1); }); };
    g.sirena(0); return g; }
  // ================= FLAMA DE VELA (9-dic 13:30) =================
  // PM.vela(pos, o, padre): VELA de cera en candelero de barro con flama que titila y SIEMPRE apunta hacia arriba (compensa la inclinación
  //   de la vela: inclínala con g.rotation.z y la flama sigue vertical). Base en pos.y; g.topY = punta de la mecha (local).
  //   g.update(t, {estira 0..1 (flama alargada por el aire caliente), micro 0..1 (se vuelve BOLITA AZUL de microgravedad), apaga 0..1})
  //   g.flama = grupo de la flama (para poner flechas/burbujas encima: g.puntaY = punta de la flama local).
  //   o: {color (cera, 0xfff3dc), alto (.62), cara (carita en la cera: g.head/g.ojos sirven con A.parpadea), barro (candelero, true)}
  function vela(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.alto ?? .62, W = .22, col = o.color ?? 0xfff3dc;
    let y0 = 0;
    if (o.barro !== false) { y0 = .1; pz(F.elipse(.3, .06), 0xc8693a, [0, .05, -.02], g, { tinta: .012, papel: .05 });
      pz(F.rect(.32, .1, .03), 0xd97a45, [0, .08, .0], g, { tinta: .012, papel: .05 }); for (let i = -2; i <= 2; i++) det(F.circ(.012), 0xfff1c8, [i * .06, .08, .02], g); }
    pz(F.rect(W, H, .04), col, [0, y0 + H / 2, .02], g, { tinta: .014, papel: .05 });
    det(F.rect(W * .22, H * .9, .01), mez(col, 0xffffff, .6), [-W * .27, y0 + H * .47, .045], g);
    pz(blob([[-W / 2 - .005, H - .03], [-W / 2, H - .11], [-W * .32, H - .16], [-W * .2, H - .07], [-.01, H - .06], [W * .1, H - .2], [W * .24, H - .21], [W * .3, H - .07], [W / 2 + .005, H - .03], [W / 2, H + .005], [-W / 2, H + .005]].map(([x, y]) => [x, y + y0])), mez(col, 0xffffff, .35), [0, 0, .05], g, { tinta: .01, papel: false });
    const top = y0 + H; g.topY = top + .07;
    pz(F.rect(.02, .07, .01), 0x3a2a22, [0, top + .035, .03], g, { tinta: false, papel: false });
    if (o.cara) { g.head = group([0, y0 + H * .55, .07], g); g.head.r0 = 0; g.ojos = [-1, 1].map(sx => det(F.elipse(.018, .03), INK, [sx * .045, 0, 0], g.head)); g.head.ojos = g.ojos;
      det(F.arco(.03, .012, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.04, 0], g.head); for (const sx of [-1, 1]) det(F.elipse(.02, .012), 0xffa3b8, [sx * .075, -.03, 0], g.head); }
    const fl = g.flama = group([0, top + .05, .06], g);
    const halo = pz(F.circ(.17), 0xffe7a0, [0, .19, -.09], fl, { tinta: false, papel: .03 });
    const cu = group([0, 0, 0], fl);
    pz(F.gota(.36), 0xff9a2e, [0, .17, 0], cu, { tinta: .01, papel: .03 });
    pz(F.gota(.23), 0xffd84d, [0, .115, .012], cu, { tinta: false, papel: false });
    det(F.gota(.11), 0xfff6c8, [0, .07, .02], cu);
    det(F.elipse(.045, .022), 0x4a8dff, [0, .015, .024], cu);
    g.puntaY = top + .05 + .35;
    const bo = group([0, .16, .03], fl);
    pz(F.circ(.16), 0x3d7bff, [0, 0, 0], bo, { tinta: .012, papel: .03 }); det(F.circ(.11), 0x6fa8ff, [0, 0, .012], bo); det(F.circ(.055), 0xc8e2ff, [0, 0, .02], bo);
    det(F.elipse(.035, .024), 0xffffff, [-.065, .065, .024], bo, -.5);
    g.update = (t, q = {}) => { const e = q.estira ?? 0, mi = q.micro ?? 0, ap = q.apaga ?? 0, k = Math.max(.001, (1 - ap) * (1 - mi));
      fl.rotation.z = -g.rotation.z * (1 - mi);
      cu.scale.set(k * (1 + Math.sin(t * 17) * .06) * (1 - .18 * e), k * (1 + Math.sin(t * 13 + 1) * .1) * (1 + .55 * e), 1);
      cu.rotation.z = Math.sin(t * 9) * .07 * (1 - e * .5);
      halo.scale.setScalar(Math.max(.001, (1 - ap) * (1 + Math.sin(t * 11) * .05) * (1 + .15 * e) * (1 - .45 * mi))); halo.visible = ap < .99;
      const kb = Math.max(.001, mi * (1 - ap)); bo.scale.setScalar(kb * (1 + Math.sin(t * 6) * .04)); bo.visible = mi > .01; };
    g.update(0); return g; }
  // PM.copoCristal(pos, o, padre) (9-dic 18:00): COPO DE NIEVE GIGANTE hecho de CRISTALITOS DE HIELO FACETADOS (hexágonos partidos en tres
  //   rombos de distinto tono = sus "caritas"/caras), 6 brazos con ramitas y centro con carita de astro (g.head, A.parpadea).
  //   g.arma(k 0..1): los cristalitos aparecen con pop del centro hacia afuera · g.brilla(t, k): destellos blancos que titilan en las caras
  //   · g.puntos = [[x, y]] centros de los cristalitos (local, sin escala) para rebotar luz · o: {R 1 (radio), r .13 (cristalito), s 1, cara true, color}
  function copoCristal(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.R ?? 1, r = o.r ?? .13, col = o.color ?? 0xd6f0ff; g.scale.setScalar(o.s ?? 1);
    const hexP = (rr, a0 = 0) => Array.from({ length: 6 }, (_, i) => [Math.cos(a0 + i * Math.PI / 3) * rr, Math.sin(a0 + i * Math.PI / 3) * rr]);
    const cris = (x, y, rr, z = 0) => { const c = group([x, y, .02 + z], g); const h = hexP(rr, Math.PI / 6);
      pz(F.poly(h), col, [0, 0, 0], c, { tinta: rr * .14, papel: rr * .3 });
      const m = [0, 0];   // tres rombos (caras) de distinto tono: arriba claro, izquierda medio, derecha azulado
      det(F.poly([m, h[5], h[0], h[1]].map(([a, b]) => [a * .9, b * .9])), 0xffffff, [0, 0, .012], c);
      det(F.poly([m, h[1], h[2], h[3]].map(([a, b]) => [a * .9, b * .9])), osc(col, .93), [0, 0, .012], c);
      det(F.poly([m, h[3], h[4], h[5]].map(([a, b]) => [a * .9, b * .9])), 0xa9dcff, [0, 0, .012], c);
      c.chispa = det(F.estrella(4, rr * .75, rr * .16), 0xffffff, [rr * .25, rr * .3, .03], c); c.chispa.scale.setScalar(.001); return c; };
    g.cris = []; g.puntos = [];
    for (let b = 0; b < 6; b++) { const a = b * Math.PI / 3 + Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
      pz(F.rect(R * .95, r * .32, .02), 0xeaf7ff, [ca * R * .47, sa * R * .47, -.01], g, { tinta: .012, papel: .04, rot: a });          // eje del brazo
      for (let j = 1; j <= 3; j++) { const d = R * (.22 + j * .24), rr = r * (1.08 - j * .12); const c = cris(ca * d, sa * d, rr); c.d = d / R; g.cris.push(c); g.puntos.push([ca * d, sa * d]);
        if (j < 3) for (const sg of [-1, 1]) { const a2 = a + sg * .75, d2 = r * 1.9 * (1.1 - j * .25), x2 = ca * d + Math.cos(a2) * d2, y2 = sa * d + Math.sin(a2) * d2;
          pz(F.rect(d2, r * .22, .01), 0xeaf7ff, [(ca * d + x2) / 2, (sa * d + y2) / 2, -.012], g, { tinta: .01, papel: .03, rot: a2 });
          const c2 = cris(x2, y2, rr * .62, .004); c2.d = (d + d2 * .5) / R; g.cris.push(c2); g.puntos.push([x2, y2]); } } }
    const cen = cris(0, 0, r * 1.35, .01); cen.d = 0; g.cris.push(cen); g.puntos.push([0, 0]);
    g.head = group([0, -r * .1, .06], g); g.head.r0 = 0;
    if (o.cara !== false) { g.head.ojos = [-1, 1].map(sx => det(F.elipse(r * .12, r * .18), INK, [sx * r * .33, r * .1, 0], g.head));
      g.bocaF = det(F.arco(r * .2, r * .07, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -r * .12, 0], g.head);
      for (const sx of [-1, 1]) det(F.circ(r * .1), 0xffb3c7, [sx * r * .6, -r * .12, 0], g.head); }
    g.arma = k => g.cris.forEach(c => { const q = Math.min(1, Math.max(0, (k * 1.35 - c.d) / .35)); c.scale.setScalar(Math.max(.001, q < 1 ? q * (1 + .25 * Math.sin(q * Math.PI)) : 1)); });
    g.brilla = (t, k = 1) => g.cris.forEach((c, i) => { const f = Math.max(0, Math.sin(t * 5.5 + i * 2.17)); c.chispa.scale.setScalar(Math.max(.001, k * f * f)); c.chispa.rotation.z = t * 2 + i; });
    return g; }
  // PM.raspado(pos, o, padre) (9-dic 18:00): RASPADO mexicano de cartulina: vasito de unicel (blanco con rayitas) con una MONTAÑA de hielo
  //   raspado BLANCO (bolitas encimadas con brillitos azulados), popote-cucharita rosa. Fondo del vaso en y = 0; g.H = alto del vaso.
  //   g.jarabe(k 0..1, t): el jarabe (o.jarabe, rojo) cubre la montaña desde la punta hacia abajo con chorreaditos · g.brilla(t, k) destellos
  //   · g.cara(e) carita en el vaso ('feliz'|'abierta') si o.cara · o: {w .55 (ancho de arriba), h .5, jarabe 0xe8283c, franja 0x3d9bff, cara false}
  function raspado(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .55, H = g.H = o.h ?? .5, JA = o.jarabe ?? 0xe8283c;
    pz(F.poly([[-W * .36, 0], [W * .36, 0], [W / 2, H], [-W / 2, H]]), 0xfafafa, [0, 0, 0], g, { tinta: .014, papel: .05 });
    for (let i = 1; i <= 3; i++) det(F.rect(W * (.74 + i * .07), .012, .005), 0xe3e6ee, [0, H * i / 4.2, .012], g);
    det(F.rect(W * .9, H * .16, .01), o.franja ?? 0x3d9bff, [0, H * .82, .014], g); for (let i = 0; i < 5; i++) det(F.estrella(5, .03, .013), 0xffffff, [(i - 2) * W * .17, H * .82, .02], g);
    const mo = group([0, H, -.01], g); let sm = 9; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const bol = [[0, .3, .2], [-.17, .17, .17], [.17, .17, .17], [-.3, .05, .12], [.3, .05, .12], [-.08, .1, .18], [.1, .07, .18], [0, .42, .1]];
    bol.forEach(([x, y, rr], i) => { pz(F.circ(rr * W / .55), i % 2 ? 0xffffff : 0xf2f9ff, [x * W / .55, y * W / .55, i * .002], mo, { tinta: .012, papel: .03 }); });
    g.chis = Array.from({ length: 7 }, (_, i) => { const c = det(F.estrella(4, .05, .012), i % 2 ? 0xa9dcff : 0xffffff, [(rnd() - .5) * W * .8, (.05 + rnd() * .35) * W / .55, .04], mo); c.scale.setScalar(.001); return c; });
    for (let i = 0; i < 22; i++) det(F.elipse(.016, .01), i % 3 ? 0xd6ecff : 0xbfe3fa, [(rnd() - .5) * W * .75, (.04 + rnd() * .38) * W / .55, .03], mo, rnd() * 3);   // granitos de hielo
    const ja = group([0, .5 * W / .55, .035], mo), jw = W * .62;   // jarabe: tapa colgada desde la punta, crece hacia abajo
    const jp = [[-jw * .45, 0]]; for (let i = 0; i <= 8; i++) { const x = -jw / 2 + i / 8 * jw, y = -(.26 + (i % 2 ? .12 : 0) + (i === 3 || i === 6 ? .1 : 0)) * W / .55; jp.push([x, y]); } jp.push([jw * .45, 0]);
    pz(F.poly(jp), JA, [0, 0, 0], ja, { tinta: .01, papel: .03 }); det(F.elipse(.05, .025), 0xffffff, [-.06, -.08, .015], ja); ja.scale.set(1, .001, 1); ja.visible = false;
    const po = group([W * .18, H + .1, -.02], g); po.rotation.z = -.35; pz(F.rect(.05, .62, .02), 0xff8fc2, [0, .2, 0], po, { tinta: .01, papel: .03 }); pz(F.elipse(.07, .045), 0xff8fc2, [0, .5, .01], po, { tinta: .01, papel: .03 });
    g.jarabe = (k, t = 0) => { ja.visible = k > .01; ja.scale.set(1 + .05 * Math.sin(t * 4) * k, Math.max(.001, k), 1); };
    g.brilla = (t, k = 1) => g.chis.forEach((c, i) => { const f = Math.max(0, Math.sin(t * 5 + i * 1.9)); c.scale.setScalar(Math.max(.001, k * f)); c.rotation.z = t + i; });
    g.head = group([0, H * .45, .04], g); g.head.r0 = 0; g.head.visible = !!o.cara;
    g.head.ojos = [-1, 1].map(sx => det(F.elipse(.025, .038), INK, [sx * .07, .02, 0], g.head)); const bF = det(F.arco(.045, .016, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.02, 0], g.head);
    const bA = det(F.elipse(.03, .035), 0x7a2030, [0, -.06, 0], g.head); g.cara = e => { bF.visible = e !== 'abierta'; bA.visible = e === 'abierta'; }; g.cara('feliz');
    return g; }
  // PM.estomago(pos, o, padre) (9-dic 21:30, agruras): CORTE de cartulina del ESÓFAGO (tubo rosa vertical, arriba) y el ESTÓMAGO (bolsa con
  //   carita y charquito de ácido verde) con la VÁLVULA de músculo entre los dos (dos puertitas rojas). Mide ~1.9 × 2.5 sin escalar
  //   (panel de rayos X de y ≈ -1.0 a 1.45; unión esófago-estómago en y = g.yv = .3, x = g.xe = -.15).
  //   g.valvula(k 0..1): 0 cerrada (puertitas juntas), 1 abierta/floja (caen hacia abajo) · g.acido(t, k, modo): burbujitas verdes de ácido:
  //   modo 'rebota' (chocan con la válvula cerrada), 'sube' (suben por el esófago), 'baja' (regresan al estómago) · g.arde(k, t): el esófago
  //   se pone rojo con llamitas · g.escudo(k): escudo azul en la pared del estómago · g.cara('feliz'|'abierta'|'triste') · g.head.ojos (A.parpadea).
  //   o: {panel: true, fondo 0x1f3a5c, color 0xff9fb6}
  function estomago(pos, o = {}, parent = null) { const g = group(pos, parent), ES = o.color ?? 0xff9fb6, XE = g.xe = -.15, YV = g.yv = .3, AC = 0x8fe05a;
    if (o.panel !== false) { pz(F.rect(1.9, 2.5, .1), 0x3d6bff, [.08, .22, -.04], g, { tinta: .018, papel: .07 });
      pz(F.rect(1.78, 2.38, .07), o.fondo ?? 0x1f3a5c, [.08, .22, -.025], g, { tinta: false, papel: false });
      for (const [x, y] of [[-.74, 1.33], [.9, 1.33]]) det(F.circ(.035), 0x9fb8d6, [x, y, -.01], g); }
    // esófago (tubo) y su interior
    pz(F.rect(.3, 1.08, .12), ES, [XE, YV + .5, 0], g, { tinta: .014, papel: .04 });
    det(F.rect(.1, 1.0, .05), osc(ES, .78), [XE, YV + .52, .014], g);
    const rojo = matPropio(det(F.rect(.3, 1.08, .12), 0xff3b2f, [XE, YV + .5, .02], g), 0xff3b2f, 0);
    g.llamas = [0, 1, 2].map(i => { const l = group([XE + (i - 1) * .05, YV + .3 + i * .3, .05], g);
      pz(F.poly([[0, .2], [.06, .07], [.09, -.04], [.05, -.1], [-.05, -.1], [-.09, -.04], [-.06, .07]]), 0xff8a1f, [0, 0, 0], l, { tinta: .01, papel: .025 });
      det(F.poly([[0, .1], [.04, -.02], [.02, -.07], [-.02, -.07], [-.04, -.02]]), 0xffd84a, [0, -.02, .012], l); l.scale.setScalar(.001); return l; });
    // estómago (bolsa) con charquito de ácido
    pz(blob([[-.3, YV - .02], [.02, YV + .04], [.36, YV - .02], [.6, .06], [.66, -.32], [.46, -.66], [.04, -.8], [-.36, -.66], [-.48, -.36], [-.4, -.06], [-.3, .12]]), ES, [0, 0, -.005], g, { tinta: .016, papel: .05 });
    det(blob([[-.44, -.38], [-.1, -.46], [.3, -.42], [.62, -.36], [.46, -.64], [.04, -.77], [-.34, -.64]]), AC, [0, 0, .012], g);
    for (const [x, y, r] of [[-.2, -.55, .035], [.1, -.62, .028], [.32, -.5, .03]]) det(F.circ(r), 0xd6ffb8, [x, y, .016], g);
    // carita del estómago
    g.head = group([.12, -.12, .02], g); g.head.r0 = 0;
    g.head.ojos = [-1, 1].map(sx => { const e = group([sx * .13, .04, 0], g.head); det(F.elipse(.045, .065), INK, [0, 0, 0], e); det(F.circ(.016), 0xffffff, [.012, .025, .004], e); return e; });
    g.head.cejas = [-1, 1].map(sx => { const c = det(F.rect(.09, .018, .009), INK, [sx * .13, .16, 0], g.head); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.05, .03), 0xff6f8a, [sx * .22, -.06, 0], g.head);
    const bocas = { feliz: det(F.arco(.07, .022, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.04, 0], g.head),
      abierta: det(F.elipse(.05, .06), 0x7a2030, [0, -.1, 0], g.head), triste: det(F.arco(.06, .022, Math.PI * .15, Math.PI * .85), INK, [0, -.14, 0], g.head) };
    g.cara = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e; }; g.cara(o.cara ?? 'feliz');
    // válvula: anillo de músculo y dos puertitas con bisagra en las paredes del esófago
    for (const sx of [-1, 1]) pz(F.elipse(.06, .085), 0xe0475a, [XE + sx * .17, YV, .03], g, { tinta: .01, papel: .025 });
    g.puertas = [-1, 1].map(sx => { const b = group([XE + sx * .15, YV, .035], g); b.sx = sx;
      pz(F.rect(.15, .05, .02), 0xff5b6e, [-sx * .075, 0, 0], b, { tinta: .01, papel: .02 }); return b; });
    g.valvula = k => g.puertas.forEach(b => { b.rotation.z = b.sx * (Math.PI / 2 * .85) * Math.min(1, Math.max(0, k)); });
    // burbujitas de ácido
    g.bur = Array.from({ length: 6 }, (_, i) => { const b = group([0, 0, .06], g); b.i = i;
      pz(F.circ(.045 + (i % 3) * .01), AC, [0, 0, 0], b, { tinta: .008, papel: .02 }); det(F.circ(.013), 0xffffff, [-.014, .014, .006], b); b.visible = false; return b; });
    g.acido = (t, k = 1, modo = 'sube') => g.bur.forEach(b => { b.visible = k > .02; if (!b.visible) return; const f = (t * .55 + b.i / 6) % 1, w = Math.sin(t * 6 + b.i * 2) * .04;
      let y; if (modo === 'rebota') y = YV - .38 + Math.abs(Math.sin(t * 4 + b.i * 1.1)) * .3; else if (modo === 'baja') y = YV + 1.0 - f * 1.35; else y = YV - .3 + f * 1.35;
      b.position.set(XE + w + (modo === 'rebota' ? (b.i - 2.5) * .07 : 0), y, .06); const fin = modo === 'rebota' ? 1 : Math.sin(f * Math.PI); b.scale.setScalar(Math.max(.001, k * Math.min(1, fin * 2.2))); });
    g.arde = (k, t = 0) => { rojo.traverse(m => { if (m.isMesh) m.material.opacity = .85 * Math.min(1, k); }); rojo.visible = k > .01;
      g.llamas.forEach((l, i) => { l.scale.set(Math.max(.001, k * (1 + .12 * Math.sin(t * 13 + i * 2))), Math.max(.001, k * (1 + .2 * Math.sin(t * 17 + i))), 1); }); };
    g.esc = group([.5, -.12, .07], g); pz(F.poly([[-.15, .17], [.15, .17], [.15, -.02], [0, -.2], [-.15, -.02]]), 0x3d9bff, [0, 0, 0], g.esc, { tinta: .012, papel: .04 });
    det(tubo([[-.07, .0], [-.02, -.06], [.08, .07]], .035, .035), 0xffffff, [0, 0, .014], g.esc); g.esc.scale.setScalar(.001);
    g.escudo = k => { g.esc.scale.setScalar(Math.max(.001, k)); };
    g.valvula(0); g.arde(0); return g; }
  // PM.ollaExpres(pos, o, padre) (10-dic 13:30): OLLA EXPRÉS de cartulina de frente (cuerpo plateado, mango largo negro a la derecha, hornilla
  //   con llamitas). Fondo en y = 0 (en la cocina ponla en y = cocina.topY + .25, z = -1). g.cierra(k): 0 = tapa arriba a la derecha → 1 = puesta y
  //   trabada (los dos mangos se juntan; da un brinquito "clac" al final). g.valvula(t, k): la válvula de arriba se mece y SILBA chorritos de vapor
  //   blanco hacia arriba (k 0..1). g.tiembla(t, k): toda la olla vibra de presión. g.fuego(k, t). g.topY = altura de la orilla. o: {w, h, color, fuego}
  function ollaExpres(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .9, h = o.h ?? w * .62, col = o.color ?? 0xc9d0dc, NEG = 0x34313d;
    const fu = group([0, -.08, -.08], g);
    if (o.fuego !== false) { pz(F.rect(w * .75, .12, .03), 0x9aa3b5, [0, -.2, -.1], g, { tinta: .014, papel: .04 }); pz(F.rect(w * 1.15, .045, .02), NEG, [0, -.02, -.02], g, { tinta: .01, papel: .03 });
      for (let i = -2; i <= 2; i++) { const l = pz(F.gota(.2), i & 1 ? 0xffc83d : 0xff8a3d, [i * w * .14, 0, 0], fu, { tinta: .01, papel: .025 }); l.f = i * 1.7; } }
    g.fuego = (k, t = 0) => fu.children.forEach(l => l.scale.set(Math.max(.001, k * (.9 + .15 * Math.sin(t * 11 + l.f))), Math.max(.001, k * (.85 + .25 * Math.sin(t * 13 + l.f * 2))), 1));
    const cu = g.cuerpo = group([0, 0, 0], g);
    pz(F.rect(w * .42, .08, .03), NEG, [w / 2 + w * .2, h * .82, -.01], cu, { tinta: .012, papel: .04 });                                // mango del cuerpo
    pz(F.rect(.14, .08, .03), NEG, [-(w / 2 + .05), h * .82, -.01], cu, { tinta: .012, papel: .04 });                                   // asita izquierda
    pz(F.rect(w, h, .07), col, [0, h / 2, 0], cu, { tinta: .018, papel: .06 });
    det(F.rect(w * .92, .035, .01), osc(col, .78), [0, h * .25, .016], cu); det(F.rect(w * .92, .035, .01), osc(col, .78), [0, h * .7, .016], cu);
    det(F.rect(.055, h * .45, .025), 0xffffff, [-w * .33, h * .5, .016], cu); det(F.circ(.03), 0xffffff, [-w * .33, h * .18, .016], cu);
    pz(F.rect(w + .07, .06, .03), osc(col, .66), [0, h, .02], cu, { tinta: .01, papel: false });
    g.topY = h;
    // tapa: domo bajito + mango largo + válvula (contrapeso negro) arriba
    const tp = g.tapaG = group([0, h + .03, .07], g), tw2 = w / 2 + .04;
    pz(blob([[-tw2, 0], [-tw2 * .8, .07], [-tw2 * .4, .11], [0, .12], [tw2 * .4, .11], [tw2 * .8, .07], [tw2, 0]]), osc(col, .92), [0, 0, 0], tp, { tinta: .016, papel: .05 });
    det(F.rect(w + .08, .035, .01), osc(col, .7), [0, .01, .016], tp); det(F.elipse(.07, .025), 0xffffff, [-tw2 * .5, .08, .016], tp, .25);
    pz(F.rect(w * .42, .07, .03), NEG, [w / 2 + w * .2, -.01, .01], tp, { tinta: .012, papel: .04 });                                   // mango de la tapa
    const va = g.valv = group([0, .12, .0], tp);
    pz(F.rect(.05, .07, .02), 0x9aa3b5, [0, .03, -.005], va, { tinta: .008, papel: false });
    pz(blob([[-.055, .05], [.055, .05], [.07, .1], [.04, .15], [-.04, .15], [-.07, .1]]), NEG, [0, 0, .005], va, { tinta: .01, papel: .03 });
    det(F.circ(.014), 0xffffff, [-.02, .12, .012], va);
    // chorritos de vapor que silban
    const ch = Array.from({ length: 6 }, (_, i) => { const c = group([0, 0, .12], g);
      pz(F.nube(.21), 0xffffff, [0, 0, 0], c, { tinta: .014, papel: false });
      c.traverse(m => m.castShadow = false); c.f = i / 6; c.sx = i % 2 ? 1 : -1; c.visible = false; return c; });
    let kc = 0;
    g.cierra = k => { kc = k; const e = k * k * (3 - 2 * k), b = k > .85 ? Math.sin((k - .85) / .15 * Math.PI) * .03 : 0;
      tp.position.set((1 - e) * w * .3, h + .03 + (1 - e) * .45 + Math.sin(e * Math.PI) * .2 + b, .07); tp.rotation.z = (1 - e) * -.4; };
    g.valvula = (t, k = 1) => { va.rotation.z = Math.sin(t * 22) * .35 * k; va.position.y = .12 + Math.abs(Math.sin(t * 22)) * .02 * k;
      ch.forEach(c => { const q = (t * 1.6 + c.f) % 1; c.visible = k > .02 && kc > .95;
        c.position.set(tp.position.x + c.sx * (.04 + q * .3) + Math.sin(t * 9 + c.f * 7) * .025, tp.position.y + .2 + q * .5, .12);
        const op = k * Math.min(1, q * 6) * Math.min(1, (1 - q) * 2.5); c.scale.setScalar(Math.max(.001, (.45 + q * 1.1) * op)); }); };
    g.tiembla = (t, k = 1) => { cu.position.x = Math.sin(t * 41) * .012 * k; if (kc > .99) tp.position.x = cu.position.x; };
    g.fuego(o.k ?? 1); g.cierra(o.cerrada ?? 0); g.valvula(0, 0); return g; }
  // PM.bolsaAguinaldo(pos, o, padre) (10-dic 18:00): BOLSITA DE AGUINALDO de posada (celofán de color con ventanita transparente) llena de
  //   dulces: colación, cacahuates, mandarina con hojita y caramelos envueltos; cuello fruncido con olanes y moño. El ORIGEN es el cuello
  //   (donde se agarra/cuelga): el cuerpo cuelga hacia abajo hasta y = -g.H. g.mece(t, k): se balancea colgada · g.agita(t, k): los dulces
  //   brincan adentro · g.vacia(k 0..1): los dulces desaparecen uno por uno y la bolsa se desinfla (la acabaste) · o: {w .5, h .6, color 0xe8283c, mono 0xffd23d}
  function bolsaAguinaldo(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .5, H = g.H = o.h ?? .6, col = o.color ?? 0xe8283c, mo = o.mono ?? 0xffd23d;
    const cu = g.cuerpo = group([0, -.05, 0], g); let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    pz(blob([[-W * .16, 0], [-W * .38, -H * .25], [-W * .52, -H * .62], [-W * .48, -H * .92], [0, -H], [W * .48, -H * .92], [W * .52, -H * .62], [W * .38, -H * .25], [W * .16, 0]]), col, [0, 0, 0], cu, { tinta: .016, papel: .06 });
    pz(F.elipse(W * .36, H * .3), mez(col, 0xffffff, .72), [0, -H * .6, .012], cu, { tinta: .008, papel: false });          // ventanita de celofán
    const de = g.dentro = group([0, -H * .6, .022], cu), ds = [];
    const dulce = (x, y, f) => { const q = group([x * W, y * H, 0], de); f(q); q.x0 = q.position.x; q.y0 = q.position.y; q.f = rnd() * 6; ds.push(q); return q; };
    dulce(-.17, -.08, q => { pz(F.circ(W * .11), 0xff9a2e, [0, 0, 0], q, { tinta: .01, papel: .03 }); det(F.elipse(W * .045, W * .02), 0x3f9a4a, [W * .05, W * .1, .008], q, .5); det(F.circ(W * .025), 0xffc27a, [-W * .04, W * .03, .008], q); });      // mandarina
    dulce(.15, -.13, q => { pz(blob([[-W * .1, 0], [-W * .07, W * .045], [0, W * .03], [W * .07, W * .05], [W * .1, 0], [W * .07, -W * .05], [0, -W * .03], [-W * .07, -W * .045]]), 0xd9a86a, [0, 0, 0], q, { tinta: .008, papel: .03 }); q.rotation.z = .5; }); // cacahuate
    dulce(.08, .16, q => { pz(F.circ(W * .045), 0xff8fc2, [0, 0, 0], q, { tinta: .008, papel: false }); }); dulce(-.04, .1, q => { pz(F.circ(W * .04), 0xffffff, [0, 0, 0], q, { tinta: .008, papel: false }); });   // colación
    dulce(.2, .08, q => { pz(F.circ(W * .04), 0xfff27a, [0, 0, 0], q, { tinta: .008, papel: false }); });
    dulce(-.02, -.22, q => { pz(F.elipse(W * .07, W * .045), 0x3d9bff, [0, 0, 0], q, { tinta: .008, papel: .03 });                 // caramelo envuelto
      for (const sx of [-1, 1]) pz(F.poly([[0, 0], [sx * W * .07, W * .045], [sx * W * .07, -W * .045]]), 0x8fd3ff, [sx * W * .07, 0, -.004], q, { tinta: .006, papel: false }); });
    for (let i = 0; i < 4; i++) det(F.estrella(5, .035, .016), 0xffffff, [(i % 2 ? .36 : -.36) * W, -(.3 + i * .16) * H, .014], cu, i);     // estrellitas impresas
    det(F.elipse(.025, H * .2), 0xffffff, [-W * .34, -H * .45, .016], cu, .15);                                                      // brillo del plástico
    const ola = group([0, 0, .01], g); for (let i = 0; i < 5; i++) { const a = (i - 2) * .32;                                       // olanes del cuello
      pz(F.poly([[0, 0], [Math.sin(a - .16) * W * .34, Math.cos(a - .16) * W * .34], [Math.sin(a + .16) * W * .34, Math.cos(a + .16) * W * .34]]), osc(col, .9), [0, -.04, -.004 - i * .001], ola, { tinta: .01, papel: .03 }); }
    const mn = group([0, -.06, .03], g); for (const sx of [-1, 1]) { pz(F.elipse(.07, .04), mo, [sx * .065, .01, 0], mn, { tinta: .01, papel: .03 }); pz(F.rect(.03, .12, .01), mo, [sx * .035, -.07, -.004], mn, { tinta: .008, papel: false }).rotation.z = sx * .3; }
    pz(F.circ(.03), osc(mo, .85), [0, 0, .01], mn, { tinta: .008, papel: false });
    g.mece = (t, k = 1) => { g.rotation.z = Math.sin(t * 3.2) * .14 * k; };
    g.agita = (t, k = 1) => ds.forEach(q => { q.position.y = q.y0 + Math.abs(Math.sin(t * 13 + q.f)) * .03 * k; q.rotation.z = Math.sin(t * 9 + q.f) * .3 * k; });
    g.vacia = k => { k = Math.max(0, Math.min(1, k)); ds.forEach((q, i) => q.scale.setScalar(Math.max(.001, Math.min(1, (1 - k) * ds.length - (ds.length - 1 - i)))));
      cu.scale.set(1 - .3 * k, 1 - .18 * k, 1); };
    return g; }
  // ================= AMPOLLAS (10-dic 21:30) =================
  // PM.corteCapasPiel(pos, o, padre): CORTE de la piel en capas de cartulina (superficie en y = 0, ancho o.w (2.4), fondo en y ≈ -1):
  //   capa de arriba (epidermis, color piel, en 24 tiritas que se doblan), capa de abajo clarita (piel nueva), dermis rosa con dos
  //   VASITOS rojos ondulados y grasita amarilla con bolitas hasta abajo.
  //   g.despega(k 0..1): la tira central de arriba se levanta como CALCOMANÍA (domo de alto o.alto .45; deja ver el hueco rosa oscuro) · g.llena(k): el hueco se llena
  //   de líquido transparente amarillito con brillos · g.gotas(t, k): gotitas claras que suben de los vasitos al hueco ·
  //   g.nueva(k): la piel nueva de abajo se pone rosita con carita dormida (bebé) · g.cara(k, e): carita en la burbuja ('feliz'|'abierta')
  //   · g.capa(k, t): capa roja de superhéroe que ondea detrás de la burbuja · g.head.ojos (A.parpadea, cara de la burbuja).
  //   Para ampollas, raspones, quemaduras de sol, cicatrices, granos, piel que se pela.
  function corteCapasPiel(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 2.4, H = o.alto ?? .45, PI = o.piel ?? 0xf0bf94,
      NU = 0xffd9c4, DE = 0xff9fb6, GR = 0xffe08a, N = 24, sw = W / N, c0 = Math.floor(N / 2) - 4, c1 = c0 + 8, xa = -W / 2 + c0 * sw, xb = -W / 2 + c1 * sw;
    pz(F.rect(W, .42, .08), GR, [0, -.8, -.02], g, { tinta: .016, papel: .05 });
    for (let i = 0; i < 9; i++) det(F.circ(.05 + (i % 3) * .015), mez(GR, 0xffffff, .45), [-W / 2 + .18 + i * (W - .36) / 8, -.82 + (i % 2) * .1, .03], g);
    pz(F.rect(W, .46, .08), DE, [0, -.37, 0], g, { tinta: .016, papel: .05 });
    g.vasos = [-.47, -.32].map((y, j) => { const pts = []; for (let i = 0; i <= 8; i++) pts.push([-W / 2 + .05 + i * (W - .1) / 8, y + Math.sin(i * 1.3 + j * 2) * .035]);
      return det(tubo(pts, .045, .045, false), j ? 0xd9263c : 0xe8423c, [0, 0, .045], g); });
    g.base = pz(F.rect(W, .15, .08), NU, [0, -.1, .01], g, { tinta: .012, papel: .04 });
    // piel nueva rosita (bebé) en el centro de la capa clara
    g.nv = group([(xa + xb) / 2, -.1, .06], g); pz(F.rect(xb - xa - .04, .15, .01), 0xff9fbf, [0, 0, 0], g.nv, { tinta: .01, papel: .02 });
    g.nv.ojos = [-1, 1].map(sx => det(F.arco(.03, .012, Math.PI * .15, Math.PI * .85), INK, [sx * .09, .025, .008], g.nv));
    det(F.arco(.032, .012, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.025, .008], g.nv); for (const sx of [-1, 1]) det(F.elipse(.03, .018), 0xff6f96, [sx * .17, -.01, .008], g.nv);
    g.hu = group([(xa + xb) / 2, -.02, .012], g); det(blob(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [-Math.cos(a) * (xb - xa) / 2 * .98, Math.sin(a)]; })), 0xe89a8a, [0, 0, 0], g.hu);
    // líquido (media elipse) que llena el hueco
    g.liq = group([(xa + xb) / 2, -.02, .02], g); const lq = det(blob(Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [-Math.cos(a) * (xb - xa) / 2 * .97, Math.sin(a)]; })), 0xfff1a8, [0, 0, 0], g.liq);
    matPropio(lq, 0xfff1a8, .78); g.liq.brillos = [[-.2, .55, .05], [-.27, .38, .03]].map(([x, y, r]) => det(F.elipse(r, r * 1.6), 0xffffff, [x, y, .01], g.liq, .5));
    // tiras de la capa de arriba
    g.tiras = Array.from({ length: N }, (_, i) => { const t = group([-W / 2 + (i + .5) * sw, -.015, .05], g); pz(F.rect(sw * 1.12, .09, .02), PI, [0, 0, 0], t, { tinta: i >= c0 && i < c1 ? .006 : .012, papel: .03 }); t.i = i; return t; });
    for (let i = 0; i < 5; i++) det(F.rect(.06, .015, .005), osc(PI, .85), [-W / 2 + .2 + i * (W - .4) / 4, -.03, .08], g);
    // cara y capa de la burbuja
    g.head = group([(xa + xb) / 2, .2, .1], g); g.head.r0 = 0;
    g.head.ojos = [-1, 1].map(sx => { const e = group([sx * .1, .04, 0], g.head); det(F.elipse(.032, .048), INK, [0, 0, 0], e); det(F.circ(.012), 0xffffff, [.009, .018, .004], e); return e; });
    g.head.cejas = [-1, 1].map(sx => { const c = det(F.rect(.06, .014, .007), INK, [sx * .1, .12, 0], g.head); c.sx = sx; return c; });
    const bF = det(F.arco(.05, .016, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.04, 0], g.head), bA = det(F.elipse(.035, .04), 0x7a2030, [0, -.07, 0], g.head);
    g.cp = group([xb - .05, .2, -.03], g); g.cp.tela = pz(F.poly([[0, .12], [0, -.12], [.5, -.2], [.44, .0], [.52, .18]]), 0xe8283c, [0, 0, 0], g.cp, { tinta: .012, papel: .04 });
    g.cara = (k = 1, e = 'feliz') => { g.head.scale.setScalar(Math.max(.001, k)); bF.visible = e !== 'abierta'; bA.visible = e === 'abierta'; };
    g.capa = (k, t = 0) => { g.cp.scale.set(Math.max(.001, k * (1 + .06 * Math.sin(t * 9))), Math.max(.001, k * (1 + .12 * Math.sin(t * 7))), 1); g.cp.rotation.z = -.15 + .08 * Math.sin(t * 6); };
    g.gt = Array.from({ length: 5 }, (_, i) => { const d = group([0, 0, .07], g); pz(F.poly([[0, .05], [.03, -.005], [.025, -.03], [-.025, -.03], [-.03, -.005]]), 0xfff6c8, [0, 0, 0], d, { tinta: .006, papel: false }); d.i = i; d.visible = false; return d; });
    g.gotas = (t, k = 1) => g.gt.forEach(d => { d.visible = k > .02; if (!d.visible) return; const f = (t * .8 + d.i / 5) % 1;
      d.position.set(xa + .15 + d.i * (xb - xa - .3) / 4 + Math.sin(t * 5 + d.i) * .02, -.4 + f * .36, .07); d.scale.setScalar(Math.max(.001, k * Math.min(1, Math.sin(f * Math.PI) * 2))); });
    let kd = 0; g.despega = k => { kd = Math.max(0, Math.min(1, k)); const h = H * kd, xm = (xa + xb) / 2, L = (xb - xa) / 2;
      g.tiras.forEach(t => { const x = t.position.x; if (t.i < c0 || t.i >= c1) { t.position.y = -.015; t.rotation.z = 0; return; }
        const u = (x - xm) / L, y = h * Math.cos(u * Math.PI / 2), dy = -h * Math.PI / (2 * L) * Math.sin(u * Math.PI / 2); t.position.y = -.015 + y; t.rotation.z = Math.atan(dy); t.scale.x = Math.sqrt(1 + dy * dy); });
      g.head.position.y = -.02 + h * .55; g.cp.position.y = -.02 + h * .6; g.hu.scale.set(1, Math.max(.001, h * .96), 1); };
    g.llena = k => { k = Math.max(0, Math.min(1, k)); g.liq.scale.set(1, Math.max(.001, H * kd * k * .96), 1); g.liq.brillos.forEach(b => b.visible = k > .3); };
    g.nueva = k => { g.nv.scale.setScalar(Math.max(.001, Math.min(1, k))); };
    g.despega(0); g.llena(0); g.nueva(0); g.cara(0); g.capa(0); return g; }
  // PM.calcetin(pos, o, padre): CALCETÍN de cartulina de lado (talón a -x, punta a +x, resorte arriba; mide ~1 × 1.05) con carita.
  //   g.mojado(k 0..1, t): se oscurece, le salen gotitas de SUDOR que escurren y cara triste · g.chispas(t, k): chispitas de ROCE en el
  //   talón · g.cara('feliz'|'triste') · g.head.ojos (A.parpadea). o: {color 0xffffff, franja 0x3d9bff, s}
  function calcetin(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xffffff, fr = o.franja ?? 0x3d9bff; g.scale.setScalar(o.s ?? 1);
    const forma = blob([[-.2, .9], [.2, .9], [.2, .24], [.6, .2], [.74, .12], [.77, 0], [.7, -.12], [.5, -.16], [-.08, -.16], [-.2, -.1], [-.24, .04], [-.2, .2]]);
    pz(forma, col, [0, 0, 0], g, { tinta: .014, papel: .05 }); g.oscuro = matPropio(det(forma, 0x6f8fb8, [0, 0, .012], g), 0x6f8fb8, 0);
    det(F.rect(.4, .14, .01), fr, [0, .82, .016], g); for (let i = 0; i < 5; i++) det(F.rect(.018, .12, .005), 0xffffff, [-.14 + i * .07, .82, .022], g);
    det(F.elipse(.13, .1), fr, [-.1, -.04, .016], g); det(F.elipse(.11, .1), fr, [.64, 0, .016], g); det(F.rect(.4, .05, .01), fr, [0, .6, .016], g);
    g.head = group([0, .38, .03], g); g.head.r0 = 0;
    g.head.ojos = [-1, 1].map(sx => { const e = group([sx * .075, .03, 0], g.head); det(F.elipse(.026, .04), INK, [0, 0, 0], e); det(F.circ(.01), 0xffffff, [.007, .014, .004], e); return e; });
    g.head.cejas = [-1, 1].map(sx => { const c = det(F.rect(.05, .012, .006), INK, [sx * .075, .1, 0], g.head); c.sx = sx; return c; });
    const bF = det(F.arco(.04, .014, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.04, 0], g.head), bT = det(F.arco(.035, .014, Math.PI * .15, Math.PI * .85), INK, [0, -.08, 0], g.head);
    g.cara = (e = 'feliz') => { bF.visible = e === 'feliz'; bT.visible = e !== 'feliz'; };
    g.su = Array.from({ length: 4 }, (_, i) => { const d = group([[-.16, .7], [.14, .55], [.35, .12], [-.1, .2]][i].concat([.04]), g); d.x0 = d.position.x; d.y0 = d.position.y; d.i = i;
      pz(F.poly([[0, .07], [.04, -.005], [.032, -.04], [-.032, -.04], [-.04, -.005]]), 0x5cb8ec, [0, 0, 0], d, { tinta: .008, papel: false }); det(F.circ(.01), 0xffffff, [-.012, -.01, .006], d); return d; });
    g.ch = group([-.28, -.12, .05], g); for (let i = 0; i < 5; i++) { const a = Math.PI * (.55 + i * .18), q = group([Math.cos(a) * .16, Math.sin(a) * .16, 0], g.ch); q.rotation.z = a;
      pz(F.poly([[0, .035], [.09, 0], [0, -.035], [.025, 0]]), i % 2 ? 0xffd84a : 0xff8a1f, [0, 0, 0], q, { tinta: .006, papel: false }); }
    g.mojado = (k, t = 0) => { k = Math.max(0, Math.min(1, k)); g.oscuro.traverse(m => { if (m.isMesh) m.material.opacity = .45 * k; });
      g.su.forEach(d => { const f = (t * .6 + d.i * .27) % 1; d.position.y = d.y0 - f * .25; d.scale.setScalar(Math.max(.001, k * Math.min(1, Math.sin(f * Math.PI) * 2.5))); }); };
    g.chispas = (t, k) => { g.ch.scale.setScalar(Math.max(.001, k * (.8 + .35 * Math.abs(Math.sin(t * 14))))); g.ch.rotation.z = Math.sin(t * 20) * .15; };
    g.mojado(0); g.chispas(0, 0); g.cara('feliz'); return g; }
  // ================= MEDIO CEREBRO DE GUARDIA (11-dic 13:30, efecto de la primera noche) =================
  // PM.cerebroMitades(pos, o, padre): CEREBRO VISTO DESDE ARRIBA (frente hacia +y) con sus DOS MITADES separadas por una rayita: la mitad
  //   izquierda del dueño queda a la IZQUIERDA de la pantalla. Cada mitad tiene su carita (g.izq / g.der: .head.ojos sirven con A.parpadea).
  //   g.duerme(lado 'izq'|'der', k 0..1, t): esa mitad cierra los ojos, se pone GORRITO DE DORMIR y le salen Zzz; k = 0 despierta.
  //   g.vigila(t, k): la mitad izquierda abre grandes los ojos y mueve las pupilas de lado a lado (de guardia), con cejas alertas.
  //   g.alarma(t, k): la mitad izquierda tiembla y salen rayitas rojas + "!" (oyó algo raro). Mide ~1.65 × 1.3 sin escalar. o: {color}
  function cerebroMitades(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xffa3b8, c01 = x => Math.min(1, Math.max(0, x));
    const mitad = (sx) => { const m = group([sx * .02, 0, 0], g); m.sx = sx;
      m.cuerpo = pz(blob([[0, .62], [sx * .36, .66], [sx * .68, .46], [sx * .8, .05], [sx * .72, -.38], [sx * .44, -.62], [0, -.6], [sx * .03, 0]]), col, [0, 0, 0], m, { tinta: .02, papel: .07 });
      for (const [x, y, a] of [[-.2, .48, .3], [-.55, .4, 1.2], [-.68, -.05, 2.2], [-.58, -.42, 3.4], [-.22, -.48, 4.2], [-.1, .2, 5.2], [-.12, -.2, 1.8]]) det(F.arco(.11, .028, a, a + 2.6), osc(col, .76), [-sx * x, y, .016], m);
      det(F.elipse(.12, .06), mez(col, 0xffffff, .55), [sx * .45, .45, .017], m, sx * .6);
      const h = m.head = group([sx * .4, -.02, .03], m); h.r0 = 0;
      h.ojos = [-1, 1].map(ex => { const e = group([ex * .11, .03, 0], h); e.bl = det(F.circ(.075), 0xffffff, [0, 0, 0], e); e.pu = det(F.circ(.042), INK, [0, 0, .004], e); det(F.circ(.014), 0xffffff, [.012, .015, .008], e.pu); return e; });
      h.cejas = [-1, 1].map(ex => { const c = det(F.rect(.1, .024, .012), osc(col, .45), [ex * .11, .15, .004], h); c.sx = ex; return c; });
      h.boca = det(F.arco(.05, .02, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.1, .004], h);
      h.bocaO = det(F.circ(.035), 0x7a1f30, [0, -.13, .004], h); h.bocaO.visible = false;
      // gorrito de dormir (cono doblado con borla)
      m.gorro = group([sx * .4, .58, .14], m); pz(F.poly([[-.24, 0], [.24, 0], [.05, .3], [sx * .32, .22]]), 0x7b5cff, [0, 0, 0], m.gorro, { tinta: .012, papel: .04 });
      pz(F.rect(.54, .1, .04), 0xffffff, [0, 0, .01], m.gorro, { tinta: .01, papel: .03 }); pz(F.circ(.06), 0xffffff, [sx * .34, .2, .012], m.gorro, { tinta: .01, papel: .03 });
      m.z = P.zzz([sx * .55, .55, .1], { color: 0x7b5cff }, m); m.z.scale.setScalar(.55);
      return m; };
    g.izq = mitad(-1); g.der = mitad(1);
    det(F.rect(.025, 1.3, 0), osc(col, .7), [0, 0, .02], g);
    // alarma: rayitas rojas y signo "!"
    g.al = group([-.98, .62, .08], g); for (const [x, y, a] of [[-.1, .1, .6], [-.2, -.12, 1.3], [.05, .22, -.1]]) pz(F.rect(.05, .2, .02), 0xff4d5e, [x, y, 0], g.al, { tinta: .008, papel: false, rot: a });
    g.ex = group([-.42, .98, .1], g); pz(F.rect(.1, .3, .05), 0xff4d5e, [0, .08, 0], g.ex, { tinta: .01, papel: .03 }); pz(F.circ(.06), 0xff4d5e, [0, -.17, 0], g.ex, { tinta: .01, papel: .03 });
    const cierra = (m, k) => m.head.ojos.forEach(e => e.scale.y = Math.min(e.scale.y, Math.max(.08, 1 - k * .92)));
    g.duerme = (lado, k, t = 0) => { const m = lado === 'izq' ? g.izq : g.der; k = c01(k); cierra(m, k);
      m.gorro.scale.setScalar(Math.max(.001, k)); m.gorro.rotation.z = Math.sin(t * 2) * .05; m.z.update(t, k > .5 ? 1 : 0); m.z.visible = k > .5;
      m.head.boca.visible = true; m.head.bocaO.visible = false; m.head.rotation.z = k * m.sx * .08 + Math.sin(t * 1.5) * .03 * k; };
    g.vigila = (t, k) => { k = c01(k); const m = g.izq, px = Math.sin(t * 2.2) * .028 * k;
      m.head.ojos.forEach(e => { e.pu.position.x = px; e.bl.scale.setScalar(1 + .15 * k); });
      m.head.cejas.forEach(c => { c.rotation.z = -c.sx * .15 * k; c.position.y = .15 + .05 * k; }); };
    g.alarma = (t, k) => { k = c01(k); g.izq.position.x = -.02 + Math.sin(t * 50) * .02 * k; g.al.visible = g.ex.visible = k > .05;
      g.al.scale.setScalar(Math.max(.001, k * (.85 + .25 * Math.abs(Math.sin(t * 12))))); g.ex.scale.setScalar(Math.max(.001, k)); g.ex.rotation.z = Math.sin(t * 9) * .12;
      g.izq.head.boca.visible = k < .5; g.izq.head.bocaO.visible = k >= .5; };
    g.duerme('izq', 0); g.duerme('der', 0); g.vigila(0, 0); g.alarma(0, 0); return g; }
  // PM.copoCrece(pos, o, padre) (11-dic 18:00): COPO DE NIEVE QUE CRECE POR ETAPAS según su "viaje" por la nube: placa hexagonal al centro y
  //   6 brazos IDÉNTICOS; cada etapa del recorrido o.viaje (letra 'P' = placa: plaquita hexagonal en la punta; 'R' = rama: dos ramitas a ±60°)
  //   agrega un tramo a los 6 brazos a la vez. g.crece(k 0..g.N) (fracciones = tramo creciendo) · g.brilla(t, k) destellos en las puntas
  //   · g.head carita (A.parpadea) · g.extra(pos) agrega una ramita "diferente" (para copos casi gemelos) y la devuelve
  //   · o: {viaje 'PRPR', R 1 (radio final), color 0xd6f0ff, cara true, s 1, var 0 (semilla: cambia largos y tamaños → otra forma)}
  function copoCrece(pos, o = {}, parent = null) { const g = group(pos, parent), V = (o.viaje ?? 'PRPR').split(''), N = g.N = V.length, R = o.R ?? 1, col = o.color ?? 0xd6f0ff, r0 = R * .2;
    g.scale.setScalar(o.s ?? 1); let sm = 7 + (o.var ?? 0) * 977; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647; rnd(); rnd();
    const hexP = (rr, a0 = Math.PI / 6) => Array.from({ length: 6 }, (_, i) => [Math.cos(a0 + i * Math.PI / 3) * rr, Math.sin(a0 + i * Math.PI / 3) * rr]);
    const cen = group([0, 0, .03], g); pz(F.poly(hexP(r0)), col, [0, 0, 0], cen, { tinta: .014, papel: .04 }); det(F.poly(hexP(r0 * .62)), 0xffffff, [0, 0, .014], cen);
    const L = V.map(() => .7 + rnd() * .6), tot = L.reduce((a, b) => a + b, 0); for (let j = 0; j < N; j++) L[j] *= (R - r0 * .8) / tot;
    const tam = V.map(() => .6 + rnd() * .5), et = V.map(() => []); g.chis = [];
    for (let b = 0; b < 6; b++) { const br = group([0, 0, .02], g); br.rotation.z = b * Math.PI / 3 + Math.PI / 2; let d = r0 * .8;
      for (let j = 0; j < N; j++) { const seg = group([d, 0, 0], br), w = R * .075 * (1 - j * .1);
        pz(F.rect(L[j] + w * .4, w, .02), 0xeaf7ff, [L[j] / 2, 0, 0], seg, { tinta: .01, papel: .03 }); et[j].push([seg, 'x']); d += L[j];
        if (V[j] === 'P') { const pl = group([d, 0, .006], br), rr = R * .12 * tam[j] * (1.1 - j * .1);
          pz(F.poly(hexP(rr, 0)), col, [0, 0, 0], pl, { tinta: .01, papel: .03 }); det(F.poly(hexP(rr * .55, 0)), 0xffffff, [0, 0, .012], pl); et[j].push([pl, 's']); }
        else for (const sg of [-1, 1]) { const ra = group([d - L[j] * .3, 0, -.004], br), lr = Math.max(R * .12, L[j] * 1.6 * tam[j] * (1 - j * .12)); ra.rotation.z = sg * Math.PI / 3;
          pz(F.rect(lr, w * .8, .015), 0xeaf7ff, [lr / 2, 0, 0], ra, { tinta: .01, papel: .03 }); et[j].push([ra, 'x']); } }
      const ch = det(F.estrella(4, R * .09, R * .02), 0xffffff, [d, 0, .05], br); ch.scale.setScalar(.001); g.chis.push(ch); }
    g.head = group([0, -r0 * .05, .07], g); g.head.r0 = 0;
    if (o.cara !== false) { g.head.ojos = [-1, 1].map(sx => det(F.elipse(r0 * .1, r0 * .15), INK, [sx * r0 * .3, r0 * .1, 0], g.head));
      det(F.arco(r0 * .17, r0 * .06, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -r0 * .1, 0], g.head);
      for (const sx of [-1, 1]) det(F.circ(r0 * .09), 0xffb3c7, [sx * r0 * .55, -r0 * .12, 0], g.head); }
    g.crece = k => { cen.scale.setScalar(.6 + .4 * Math.min(1, Math.max(0, k * 2)));
      et.forEach((arr, j) => { const q = Math.min(1, Math.max(0, k - j)); arr.forEach(([n, ax]) => { n.visible = q > .01;
        if (ax === 'x') n.scale.x = Math.max(.001, q); else n.scale.setScalar(Math.max(.001, q < 1 ? q * (1 + .3 * Math.sin(q * Math.PI)) : 1)); }); }); };
    g.brilla = (t, k = 1) => g.chis.forEach((c, i) => { const f = Math.max(0, Math.sin(t * 5 + i * 1.7)); c.scale.setScalar(Math.max(.001, k * f * f)); c.rotation.z = t * 2 + i; });
    g.extra = (p, s = 1) => { const e = group([p[0], p[1], .06], g); e.scale.setScalar(s); pz(F.poly(hexP(R * .07, 0)), 0xffffff, [0, 0, 0], e, { tinta: .01, papel: .02 });
      pz(F.rect(R * .16, R * .035, .01), 0xeaf7ff, [-R * .08, 0, -.004], e, { tinta: .008, papel: false }); return e; };
    g.crece(N); return g; }
  // PM.asteroide(pos, r, o) (11-dic 21:30): ASTEROIDE chibi de cartulina (roca irregular gris café con cráteres y carita) que se CALIENTA y SUELTA
  //   piedritas. g.calienta(k 0..1): halo naranja detrás, grietas brillantes y mejillas rojas (k = 1 al rojo vivo); g.suelta(t, k, dir):
  //   o.n piedritas que se desprenden y se quedan atrás en un camino (dir: ángulo hacia donde se alejan, por defecto -x local = PI);
  //   g.roca = astro (g.roca.cara(e), g.roca.head para A.parpadea). o: {color 0x8a7a6e, n 9, semilla 8, cara true}
  function asteroide(pos, r = .5, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0x8a7a6e, n = o.n ?? 9;
    g.halo = group([0, 0, -.14], g); pz(F.estrella(14, r * 1.55, r * 1.25), 0xff7a3d, [0, 0, 0], g.halo, { tinta: .014, papel: .05 }); det(F.estrella(14, r * 1.35, r * 1.15), 0xffc83d, [0, 0, .016], g.halo);
    g.roca = astro([0, 0, 0], r, col, { irregular: true, semilla: o.semilla ?? 8, sombra: osc(col, .8), cara: o.cara ?? true, papel: .06,
      crateres: [[-.45, -.35, .16], [.5, .35, .12], [.35, -.55, .1], [-.55, .3, .09]] }); g.add(g.roca);
    g.grietas = group([0, 0, .025], g.roca.cuerpo);
    for (const pts of [[[-.75, .1], [-.5, .0], [-.42, -.2], [-.2, -.25]], [[.7, -.15], [.48, -.05], [.4, .18]], [[.05, -.85], [.1, -.62], [-.05, -.5]], [[.2, .82], [.15, .62], [.3, .55]]])
      linea(pts.map(([x, y]) => [x * r, y * r]), r * .05, 0xff6a2b, g.grietas, 0);
    g.mej = [-1, 1].map(sx => det(F.elipse(r * .16, r * .09), 0xff4d3d, [sx * .58 * r, -.2 * r, .012], g.roca.head));
    let sm = (o.semilla ?? 8) * 131 + 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.piedras = []; for (let i = 0; i < n; i++) { const k = r * (.07 + rnd() * .07), pts = []; for (let j = 0; j < 6; j++) { const a = j / 6 * Math.PI * 2, kk = k * (.75 + rnd() * .4); pts.push([Math.cos(a) * kk, Math.sin(a) * kk]); }
      const pd = pz(blob(pts), rnd() < .5 ? osc(col, .9) : mez(col, 0xc9b9a8, .4), [0, 0, -.02], g, { tinta: .01, papel: .03 }); pd.f = rnd(); pd.dy = (rnd() - .5) * r * .9; pd.giro = (rnd() - .5) * 6; pd.visible = false; g.piedras.push(pd); }
    g.calienta = k => { const a = Math.max(.001, k); g.halo.scale.setScalar(a); g.halo.visible = k > .02; g.grietas.scale.setScalar(Math.max(.001, cl01(k * 1.6 - .3))); g.grietas.visible = k > .25;
      g.mej.forEach(m => { m.visible = k > .4; }); };
    g.suelta = (t, k = 1, dir = Math.PI) => { const c = Math.cos(dir), s = Math.sin(dir);
      g.piedras.forEach((pd, i) => { const d = ((t * .35 + pd.f) % 1), on = k > pd.f * .9; pd.visible = on && k > .01;
        const L = r * (1.1 + d * 3.2); pd.position.set(c * L - s * pd.dy * (.4 + d), s * L + c * pd.dy * (.4 + d), -.02); pd.rotation.z = t * pd.giro; pd.scale.setScalar(Math.max(.001, 1 - d * .55)); }); };
    const cl01 = x => Math.max(0, Math.min(1, x));
    g.halo.rotation.z = 0; g.calienta(o.calor ?? 0); g.suelta(0, 0); return g; }

  // PM.pinoNavidad(pos, o, padre) (12-dic 18:00, Navidad Cósmica ep. 14): ÁRBOL DE NAVIDAD de cartulina: cubeta roja con moño, tronco café
  //   con vetas, tres pisos de ramas verdes con orilla en picos, estrella dorada, esferas de colores y serie de foquitos (PM.serieLuces).
  //   Base en y = 0; alto ≈ 1.75 · s. g.tronco = grupo en el centro del tronco (para tocarlo o pegarle algo). g.update(t) parpadeo y esferas
  //   que se mecen · g.resina(k 0..1): gota de RESINA dorada con brillo que brota y escurre por el tronco · o: {s, color, esferas:false, luces:false}
  function pinoNavidad(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const VE = o.color ?? 0x2e8b57, RO = 0xe8283c;
    const cu = group([0, .13, .03], g); pz(F.poly([[-.24, .13], [.24, .13], [.19, -.13], [-.19, -.13]]), RO, [0, 0, 0], cu, { tinta: .014, papel: .04 });
    det(F.rect(.5, .05, .01), 0xffc83d, [0, .1, .016], cu); det(F.circ(.05), 0xffc83d, [0, .1, .02], cu); for (const sx of [-1, 1]) det(F.elipse(.07, .04), 0xffc83d, [sx * .07, .11, .018], cu);
    g.tronco = group([0, .4, .02], g); pz(F.rect(.16, .36, .02), 0x7a5232, [0, 0, 0], g.tronco, { tinta: .012, papel: .05 });
    for (const [x, y] of [[-.035, .06], [.03, -.06], [-.01, -.13]]) det(F.rect(.012, .1, .004), 0x5a3a20, [x, y, .014], g.tronco);
    const piso = (y, w, h, z) => { const pts = [[-w, 0]]; for (let i = 1; i < 6; i++) pts.push([-w + 2 * w * (i - .5) / 6, -.07], [-w + 2 * w * i / 6, 0]); pts.push([w, 0], [0, h]);
      const m = pz(F.poly(pts), VE, [0, y, z], g, { tinta: .014, papel: .05 }); det(F.poly([[-w * .45, .05], [-w * .1, .05], [-w * .02, h * .55]]), 0x4fae75, [0, y, z + .012], g); return m; };
    piso(.5, .62, .55, .04); piso(.88, .5, .48, .05); piso(1.22, .37, .42, .06);
    g.estrella = pz(F.estrella(5, .15, .065), 0xffc83d, [0, 1.66, .09], g, { tinta: .012, papel: .03 });
    g.esferas = o.esferas === false ? [] : [[-.38, .62, RO], [.34, .7, 0xffc83d], [-.18, .98, 0x3d6bff], [.22, 1.04, RO], [-.05, 1.36, 0xffc83d], [.45, .56, 0xff8fc2], [-.3, .82, 0xb36bff]]
      .map(([x, y, c]) => { const e = group([x, y, .1], g); pz(F.circ(.06), c, [0, -.06, 0], e, { tinta: .01, papel: .02 }); det(F.circ(.018), 0xffffff, [-.02, -.04, .012], e); det(F.rect(.03, .02, .005), 0xc9c3b8, [0, 0, .005], e); return e; });
    const sl = o.luces === false ? null : serieLuces([0, 0, .08], { pts: [[-.55, .55], [.5, .72], [-.42, .92], [.36, 1.1], [-.24, 1.3], [.12, 1.45]] }, g);
    const re = group([.07, .1, .03], g.tronco); const gt = pz(F.gota(.16), 0xffb52e, [0, 0, 0], re, { tinta: .01, papel: .02 }); det(F.elipse(.012, .022), 0xfff3c4, [-.018, -.01, .012], gt);
    re.scale.setScalar(.001);
    g.resina = k => { re.scale.setScalar(Math.max(.001, Math.min(1, k * 2.2)) * 1.1); re.position.y = .1 - .2 * Math.max(0, k - .4); };
    g.update = t => { sl?.update(t, 1); g.esferas.forEach((e, i) => e.rotation.z = Math.sin(t * 2 + i * 1.3) * .2); g.estrella.rotation.z = Math.sin(t * 1.5) * .08; };
    return g; }
  // PM.estacionEspacial(pos, o, padre) (12-dic 13:30): ESTACIÓN ESPACIAL de cartulina vista de frente: viga larga gris con
  //   rayitas, 4 alas de paneles solares azules con cuadrícula (dos por lado), módulo central blanco con franjas y VENTANITA redonda
  //   (g.ventana = grupo en su centro, para poner un chibi asomado o un brillo), radiador blanco abajo y foquito rojo en una punta.
  //   g.update(t): parpadea el foquito y un brillo recorre los paneles; g.alas = [4 grupos] (gíralos/escálalos para "desplegar").
  //   o: {s 1, panel 0x2f5fd0, modulo 0xeef1f6, viga 0x9aa3b5}. Ancho total ≈ 2.5 * s, alto ≈ 1.1 * s.
  function estacionEspacial(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1);
    const PAN = o.panel ?? 0x2f5fd0, MOD = o.modulo ?? 0xeef1f6, VIG = o.viga ?? 0x9aa3b5;
    pz(F.rect(2.5, .08, .02), VIG, [0, 0, -.02], g, { tinta: .012, papel: .04 });                                                    // viga
    for (let i = -11; i <= 11; i++) det(F.rect(.012, .07, .004), osc(VIG, .7), [i * .105, 0, -.004], g);
    g.alas = []; g.brillos = [];
    for (const x of [-1.05, -.7, .7, 1.05]) for (const sy of [-1, 1]) { const a = group([x, sy * .05, 0], g);
      const pn = pz(F.rect(.28, .5, .02), PAN, [0, sy * .27, 0], a, { tinta: .012, papel: .05 });
      for (let j = 1; j < 5; j++) det(F.rect(.26, .008, .004), mez(PAN, 0xffffff, .35), [0, -.25 + j * .1, .014], pn);
      det(F.rect(.008, .48, .004), mez(PAN, 0xffffff, .35), [0, 0, .015], pn);
      const b = det(F.rect(.07, .5, .004), mez(PAN, 0xffffff, .6), [0, 0, .017], pn, .35); b.x0 = -.2; g.brillos.push(b); g.alas.push(a); }
    const m = group([0, 0, .03], g);                                                                                                 // módulo central
    pz(F.rect(.82, .4, .1), MOD, [0, 0, 0], m, { tinta: .016, papel: .06 });
    for (const x of [-.36, .36]) pz(F.rect(.1, .46, .06), osc(MOD, .85), [x, 0, .01], m, { tinta: .012, papel: false });
    for (const x of [-.18, .18]) det(F.rect(.02, .38, .004), osc(MOD, .82), [x, 0, .016], m);
    det(F.rect(.7, .07, .004), mez(MOD, 0x3d6bff, .25), [0, -.12, .017], m);
    g.ventana = group([0, .05, .02], m); pz(F.circ(.12), 0x9aa3b5, [0, 0, 0], g.ventana, { tinta: .012, papel: false });
    det(F.circ(.09), 0x1d2350, [0, 0, .014], g.ventana); det(F.elipse(.03, .018), 0xbfe6ff, [-.035, .035, .018], g.ventana, .5);
    pz(F.rect(.3, .22, .02), 0xf7f7f2, [0, -.36, -.01], g, { tinta: .012, papel: .04 });                                            // radiador
    for (let j = 0; j < 3; j++) det(F.rect(.26, .01, .004), 0xc9ced9, [0, -.43 + j * .07, .005], g);
    pz(F.rect(.16, .22, .04), MOD, [.5, 0, .02], g, { tinta: .012, papel: .04 }); pz(F.rect(.16, .22, .04), MOD, [-.5, 0, .02], g, { tinta: .012, papel: .04 });
    const fo = det(F.circ(.03), 0xff5b5b, [1.24, .04, .01], g);
    g.update = t => { fo.visible = Math.sin(t * 5) > -.2; g.brillos.forEach((b, i) => { const k = ((t * .45 + i * .05) % 1.6) - .3; b.position.x = -.09 + k * .18; b.visible = k > 0 && k < 1; }); };
    g.update(0); return g; }


  // PM.vagonMetro(pos, o, padre) (12-dic 21:30): VAGÓN DEL METRO de cartulina (naranja como el de la CDMX). Dos vistas:
  //   o.vista 'fuera' (default): vagón de perfil (ancho o.w 2.8, alto ≈ 1.15, ruedas en y ≈ 0): franja crema, fila de VENTANAS
  //     (g.ventanas = grupos en su centro, para meter focos, chibis o vapor), DOS PUERTAS corredizas: g.puertas(k 0..1) (0 cerradas,
  //     1 abiertas; g.huecos = centros de las puertas), letrero con la "M" del metro y faros. g.update(t, vel 0..1) lo mece un poquito.
  //   o.vista 'dentro': ESCENARIO del interior (como PM.cuarto; pos se ignora): pared con 3 ventanas de túnel oscuro con luces que
  //     pasan, asientos naranjas, tubos amarillos, barra con AGARRADERAS colgando y lámparas en el techo. g.update(t, vel 0..1) mueve
  //     las luces del túnel y mece las agarraderas · g.empana(k 0..1) EMPAÑA las ventanas (vaho blanco) · g.techo = y del techo (2.75).
  //   o: {color 0xff7a1a, w, n (ventanas), vista}
  function vagonMetro(pos = [0, 0, 0], o = {}, parent = null) { const NAR = o.color ?? 0xff7a1a, CRE = 0xfff1d6;
    if (o.vista === 'dentro') { const g = group([0, 0, 0]);
      pz(F.rect(30, 30, 0), 0xf3e2c0, [0, 15, -2.6], g, { tinta: false, papel: false });                                         // pared
      pz(F.rect(30, .9, 0), NAR, [0, .45, -2.58], g, { tinta: false, papel: false });                                            // franja baja naranja
      pz(F.rect(30, 6, 0), 0x8f949f, [0, -3, -1.6], g, { tinta: false, papel: false });                                          // piso de hule
      for (let i = -16; i < 16; i++) det(F.circ(.035), osc(0x8f949f, .82), [i * .3 + (i & 1) * .15, -.35 - (i & 1) * .3, -1.59], g);
      pz(F.rect(30, .5, 0), 0xdcccab, [0, 3.0, -2.5], g, { tinta: .012, papel: false });                                         // techo
      for (const x of [-1.5, 0, 1.5]) { const l = pz(F.rect(.9, .1, .05), 0xffffff, [x, 2.8, -2.45], g, { tinta: .012, papel: false }); det(F.rect(.8, .04, .02), 0xfff6b0, [0, 0, .016], l); }
      g.tunel = []; g.vidrios = [];
      for (const x of [-1.55, 0, 1.55]) { const v = group([x, 1.65, -2.5], g);
        pz(F.rect(1.12, .78, .08), 0xc9ced9, [0, 0, 0], v, { tinta: .016, papel: .04 });
        det(F.rect(1.0, .66, .07), 0x262a3a, [0, 0, .015], v);
        const msk = group([0, 0, .02], v); for (let j = 0; j < 3; j++) { const lz = det(F.rect(.22, .035, .01), 0xffd77a, [0, -.18 + j * .18, 0], msk); lz.f = j * .37; g.tunel.push(lz); }
        det(F.rect(.06, .6, .01), 0xffffff, [-.32, 0, .03], v, .35);
        const emp = matPropio(det(F.rect(1.0, .66, .07), 0xf4f8ff, [0, 0, .04], v), 0xf4f8ff, 0); g.vidrios.push(emp.children[0].material);
        g.tunel.forEach(l => l.vx = x); }
      for (const x of [-1.55, 0, 1.55]) { const s = pz(F.rect(1.2, .32, .1), NAR, [x, .62, -2.3], g, { tinta: .014, papel: .04 }); det(F.rect(1.1, .06, .02), osc(NAR, .8), [0, -.08, .016], s);
        pz(F.rect(1.2, .5, .1), osc(NAR, .92), [x, 1.0, -2.4], g, { tinta: .014, papel: .04 }); }
      for (const x of [-.78, .78]) { pz(F.rect(.07, 3.2, .04), 0xffc83d, [x, 1.25, -2.0], g, { tinta: .012, papel: .03 }); det(F.rect(.02, 3.1, .01), 0xfff2b0, [-.015, 0, .016], g.children[g.children.length - 1]); }
      pz(F.rect(30, .07, .04), 0xd9dde6, [0, 2.55, -1.9], g, { tinta: .012, papel: .03 });                                       // barra
      g.agarr = []; for (let i = -6; i <= 6; i++) { const a = group([i * .42, 2.55, -1.88], g);
        pz(F.rect(.03, .28, .01), 0xc9ced9, [0, -.14, 0], a, { tinta: .008, papel: false }); pz(F.arco(.07, .025, 0, Math.PI * 2), 0xffc83d, [0, -.33, .01], a, { tinta: .008, papel: false }); a.f = i * .7; g.agarr.push(a); }
      g.techo = 2.75;
      g.update = (t, vel = 1) => { g.tunel.forEach(l => { const q = ((t * 1.6 * vel + l.f) % 1); l.position.x = .42 - q * .84; l.scale.x = Math.max(.001, Math.sin(q * Math.PI)); });
        g.agarr.forEach(a => a.rotation.z = Math.sin(t * 2.2 + a.f) * .12 * vel); };
      g.empana = k => g.vidrios.forEach(m => m.opacity = .9 * Math.max(0, Math.min(1, k)));
      g.update(0); g.empana(0); return g; }
    const g = group(pos, parent), W = o.w ?? 2.8, H = 1.15, n = o.n ?? 4, y0 = .2;
    const caja = group([0, 0, 0], g); g.caja = caja;
    pz(F.rect(W, H, .16), NAR, [0, y0 + H / 2, 0], caja, { tinta: .018, papel: .06 });
    det(F.rect(W - .04, .14, .02), CRE, [0, y0 + .26, .016], caja); det(F.rect(W - .04, .035, .01), osc(NAR, .75), [0, y0 + H - .1, .016], caja);
    pz(F.rect(W * .9, .07, .03), 0x9aa0b4, [0, y0 + H + .03, -.02], caja, { tinta: .012, papel: .03 });                         // techo
    const xs = [-W * .27, W * .27]; g.huecos = xs.map(x => [x, y0 + .45]);
    g.ventanas = []; const libres = []; for (let i = 0; i < n + 2; i++) { const x = -W / 2 + W * (i + .5) / (n + 2); if (xs.every(d => Math.abs(d - x) > .3)) libres.push(x); }
    for (const x of libres.slice(0, n)) { const v = group([x, y0 + .72, .03], caja); pz(F.rect(.36, .34, .05), 0x2b3350, [0, 0, 0], v, { tinta: .014, papel: false });
      det(F.rect(.05, .3, .01), 0xffffff, [-.1, 0, .016], v, .4); g.ventanas.push(v); }
    const hojas = [];
    for (const x of xs) { pz(F.rect(.5, .86, .03), 0x2b2d3a, [x, y0 + .45, .02], caja, { tinta: false, papel: false });                // hueco oscuro
      for (const sx of [-1, 1]) { const h = group([x + sx * .125, y0 + .45, .045], caja); pz(F.rect(.25, .86, .03), osc(NAR, .92), [0, 0, 0], h, { tinta: .012, papel: false });
        det(F.rect(.15, .3, .03), 0x3a4566, [0, .18, .016], h); det(F.rect(.04, .2, .01), 0xffffff, [-.04, .18, .02], h, .4); h.x0 = x + sx * .125; h.sx = sx; hojas.push(h); } }
    const lg = group([0, y0 + H - .22, .04], caja); pz(F.circ(.11), 0xffffff, [0, 0, 0], lg, { tinta: .012, papel: false });
    det(F.poly([[-.07, -.06], [-.07, .06], [0, -.01], [.07, .06], [.07, -.06], [.045, -.06], [.045, .01], [0, -.045], [-.045, .01], [-.045, -.06]]), NAR, [0, 0, .014], lg);
    for (const sx of [-1, 1]) det(F.circ(.05), 0xfff2a0, [sx * (W / 2 - .08), y0 + .38, .03], caja);
    for (const x of [-W * .38, -W * .3, W * .3, W * .38]) { pz(F.circ(.09), 0x3a3d4f, [x, .1, .05], g, { tinta: .012, papel: .03 }); det(F.circ(.035), 0x9aa0b4, [x, .1, .07], g); }
    g.puertas = k => { k = Math.max(0, Math.min(1, k)); hojas.forEach(h => h.position.x = h.x0 + h.sx * .23 * k); };
    g.update = (t, vel = 0) => { caja.position.y = Math.abs(Math.sin(t * 9)) * .012 * vel; caja.rotation.z = Math.sin(t * 4.5) * .006 * vel; };
    g.puertas(0); return g; }

  // ================= BAÑO Y PISO FRÍO (13-dic 13:30) =================
  // PM.bano(o): escenario de BAÑO de cartulina (como PM.cuarto): pared de azulejo celeste en cuadrícula, piso de LOSETA con juntas,
  //   regadera con cortina a la izquierda (vapor que sube) y TAPETE afelpado de baño con flecos sobre el piso. Toallero con toalla a la derecha.
  //   o: {pared, loseta, cortina, tapete (color), tapeteX (.6), tapeteW (1.1), cortinaX (-1.15), toalla, sinTapete, sinCortina}
  //   devuelve g con g.tapete (grupo), g.tapeteX, g.update(t, vapor 0..1). Pon a los chibis en y = .02, z ≈ .4 (el tapete queda a sus pies).
  function bano(o = {}) { const g = group([0, 0, 0]), PAR = o.pared ?? 0xbfe6f5, LOS = o.loseta ?? 0xe4f2fb, TX = g.tapeteX = o.tapeteX ?? .6, TW = o.tapeteW ?? 1.1, CX = o.cortinaX ?? -1.15;
    pz(F.rect(30, 30, 0), PAR, [0, 15, -3], g, { tinta: false, papel: false });
    for (let i = -16; i <= 16; i++) det(F.rect(.025, 30, 0), osc(PAR, .86), [i * .34, 15, -2.99], g);                          // azulejos
    for (let j = 0; j < 12; j++) det(F.rect(30, .025, 0), osc(PAR, .86), [0, .3 + j * .34, -2.99], g);
    pz(F.rect(30, .14, 0), 0xffffff, [0, .07, -2.97], g, { tinta: false, papel: false });                                         // zoclo
    pz(F.rect(30, 6, 0), LOS, [0, -3, -1.7], g, { tinta: false, papel: false });                                                 // piso de loseta
    for (let i = -14; i < 14; i++) det(F.rect(.03, 6, 0), osc(LOS, .8), [i * .46, -3, -1.69], g);
    for (const y of [-.32, -.78, -1.3]) det(F.rect(30, .03, 0), osc(LOS, .8), [0, y, -1.69], g);
    // toallero con toalla
    const tb = group([1.15, 1.55, -2.6], g); pz(F.rect(.8, .05, .03), 0xc9ced9, [0, 0, 0], tb, { tinta: .01, papel: false });
    const tc = o.toalla ?? 0xffc83d; pz(F.rect(.5, .7, .03), tc, [0, -.33, .02], tb, { tinta: .014, papel: .05 });
    for (const y of [-.5, -.58]) det(F.rect(.5, .035, .01), osc(tc, .8), [0, y, .036], tb);
    // regadera con cortina
    g.vap = [];
    if (!o.sinCortina) { const r = group([CX, 0, -2.2], g); pz(F.rect(1.1, .05, .03), 0xc9ced9, [0, 2.6, 0], r, { tinta: .01, papel: false });
      const cc = o.cortina ?? 0xffffff; const cu = pz(F.rect(.95, 2.45, .03), cc, [.05, 1.36, .02], r, { tinta: .016, papel: .05 });
      for (let i = -3; i <= 3; i++) det(F.rect(.03, 2.35, .01), osc(cc, .9), [i * .13, 0, .016], cu);
      for (let i = -3; i <= 3; i++) det(F.circ(.035), 0x7bc6ff, [i * .13 + .06, .45 + (i & 1) * .5, .02], cu);              // bolitas del estampado
      for (let i = -3; i <= 3; i++) det(F.circ(.035), 0x7bc6ff, [i * .13 + .06, 1.4 + (i & 1) * .3, .02], cu);
      for (let i = 0; i < 5; i++) { const n = pz(F.nube(.28), 0xffffff, [0, 0, .3], r, { tinta: .01, papel: .03 }); n.f = i / 5; n.x0 = -.35 + (i % 3) * .3; g.vap.push(n); } }
    // tapete afelpado con flecos
    g.tapete = group([TX, -.06, .22], g);
    if (!o.sinTapete) { const tp = o.tapete ?? 0x7b5cff; pz(F.rect(TW, .2, .05), tp, [0, 0, 0], g.tapete, { tinta: .016, papel: .06 });
      for (let i = 0; i < 18; i++) det(F.circ(.035), mez(tp, 0xffffff, .25), [-TW / 2 + .06 + i * (TW - .12) / 17, ((i * 7) % 3 - 1) * .04, .03], g.tapete);   // pelusa
      for (const sx of [-1, 1]) for (let j = 0; j < 4; j++) det(F.rect(.06, .022, 0), osc(tp, .8), [sx * (TW / 2 + .03), -.075 + j * .05, .01], g.tapete); }   // flecos
    g.update = (t, k = 1) => g.vap.forEach(n => { const q = (t * .25 + n.f) % 1; n.position.set(n.x0 + Math.sin(t + n.f * 9) * .08, .9 + q * 1.8, .3); n.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI) * k)); });
    g.update(0, 0); return g; }
  // PM.descalzo(p, o): quita los tenis a un chibi y le pone PIES DESCALZOS de cartulina (con deditos). g.frio(k 0..1): los pies se ponen
  //   azules y les salen CARÁMBANOS de hielo abajo (pisar algo helado). o: {piel}. Útil para baño, alberca, playa, piso frío, sueño.
  function descalzo(p, o = {}) { const piel = o.piel ?? 0xe8b48c, AZ = 0x9cc4ff, ms = [], hs = [];
    p.piernas.forEach((pi, i) => { const t = pi.children[pi.children.length - 1]; t.visible = false; const sx = i ? 1 : -1;
      const f = group([sx * .05, -.46, .02], pi); const q = pz(F.elipse(.15, .08), piel, [sx * .02, 0, 0], f, { tinta: .014, papel: .04 }); const m = q.children[0]; m.material = m.material.clone(); ms.push(m);
      for (let d = 0; d < 3; d++) det(F.circ(.022), osc(piel, .85), [sx * (.06 + d * .04), .03 - d * .012, .014], f);
      const hi = group([sx * .02, -.06, .03], f); for (const x of [-.1, 0, .1]) pz(F.poly([[-.045, 0], [.045, 0], [0, -.24 + Math.abs(x) * .7]]), 0xc4ecff, [x, 0, 0], hi, { tinta: .012, papel: false }); hi.visible = false; hs.push(hi); });
    const g = { frio(k) { k = Math.max(0, Math.min(1, k)); ms.forEach(m => m.material.color.setHex(mez(piel, AZ, k))); hs.forEach(h => { h.visible = k > .05; h.scale.set(1, Math.max(.001, k), 1); }); } };
    g.frio(0); p.pies = g; return g; }
  // PM.toallaCabeza(p, color): TOALLA enrollada en la cabeza de un chibi (turbante de "acabo de bañarme") con su doblez y rayitas.
  function toallaCabeza(p, color = 0xff8fb1) { const g = group([0, 0, .05], p.head);
    pz(blob([[-.56, .1], [-.54, .42], [-.36, .66], [-.06, .8], [.24, .86], [.5, .7], [.58, .4], [.56, .1], [.3, .2], [0, .24], [-.3, .2]]), color, [0, 0, 0], g, { tinta: .016, papel: .06 });
    pz(blob([[.08, .62], [.34, .9], [.52, .96], [.5, .78], [.34, .64]]), osc(color, .88), [0, 0, .012], g, { tinta: .012, papel: .04 });
    for (const [a, b] of [[[-.46, .3], [-.1, .58]], [[-.3, .2], [.1, .5]], [[-.04, .22], [.36, .5]]]) linea([a, b], .02, osc(color, .8), g, .014);
    const ba = pz(blob([[-.6, .06], [-.58, .3], [-.3, .38], [0, .4], [.3, .38], [.58, .3], [.6, .06], [.3, .16], [0, .19], [-.3, .16]]), mez(color, 0xffffff, .35), [0, 0, .02], g, { tinta: .016, papel: .05 });   // borde enrollado
    for (const y of [.2, .28]) linea([[-.54, y - .05], [-.27, y + .02], [0, y + .04], [.27, y + .02], [.54, y - .05]], .018, 0xffffff, ba, .014);
    return g; }
  // PM.flujoCalor(pos, o, padre): CORRIENTE DE CALOR = fila de flechitas rojas que viajan hacia +x local (rota el grupo para cambiar la
  //   dirección) y se desvanecen al llegar; sirve para CONDUCCIÓN (piel → piso, mano → metal, olla → mango). g.update(t, vel, k, dens):
  //   vel = rapidez (1 normal, 3 rapidísimo), k 0..1 aparece, dens 0..1 cuántas flechas se ven (pocas = casi no pasa calor).
  //   o: {n 8, largo .9, color 0xff4d3d, s 1}
  function flujoCalor(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 8, L = o.largo ?? .9, col = o.color ?? 0xff4d3d, s = o.s ?? 1;
    const fs = []; for (let i = 0; i < n; i++) { const f = pz(flechaForma(), i % 2 ? col : mez(col, 0xffc83d, .35), [0, 0, .01 * (i % 3)], g, { tinta: .012, papel: .03 }); f.f = i / n; fs.push(f); }
    g.update = (t, vel = 1, k = 1, dens = 1) => { const nv = Math.ceil(n * Math.max(0, Math.min(1, dens))); g.visible = k > .01;
      fs.forEach((f, i) => { const q = (t * .45 * vel + f.f) % 1; f.visible = i < nv; f.position.x = q * L; f.position.y = Math.sin(q * 9 + i) * .03;
        f.scale.setScalar(Math.max(.001, s * k * Math.min(1, Math.sin(q * Math.PI) * 1.6))); }); };
    g.update(0, 1, 0); return g; }
  // PM.medidorFelicidad(pos, o, padre) (13-dic 18:00, Navidad Cósmica ep. 15): MEDIDOR DE FELICIDAD de cartulina: tira vertical redondeada
  //   (como termómetro) con escala de 3 caritas a la izquierda (triste abajo, seria en medio, feliz arriba) y barra que SUBE y cambia de color
  //   (azul → amarillo → verde) con una flechita roja a la derecha que marca el nivel. Base en y = 0; alto ≈ o.h + .2.
  //   g.nivel(k 0..1) · g.update(t) la flechita late y salen estrellitas junto a la carita feliz cuando k > .8 · o: {w .34, h 1.3, s}
  function medidorFelicidad(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .34, h = o.h ?? 1.3; g.scale.setScalar(o.s ?? 1);
    pz(F.rect(w, h, w / 2), 0xffffff, [0, h / 2, 0], g, { tinta: .016, papel: .06 });
    const bw = w - .12, bh = h - .12, fl = group([0, .06, .012], g);
    const barras = [0x3d9bff, 0xffc83d, 0x2ec46a].map(c => { const b = det(F.rect(bw, bh, bw / 2 - .005), c, [0, bh / 2, 0], fl); det(F.rect(.04, bh * .8, .02), mez(c, 0xffffff, .5), [-bw * .22, 0, .006], b); return b; });
    for (let i = 1; i < 6; i++) det(F.rect(.08, .02, .01), 0x8a94a8, [w / 2 - .07, i * h / 6, .03], g);
    const cara = (y, col, tipo) => { const c = group([-w / 2 - .2, y, .02], g); pz(F.circ(.14), col, [0, 0, 0], c, { tinta: .012, papel: .04 });
      for (const sx of [-1, 1]) det(F.circ(.022), 0x1f2236, [sx * .05, .03, .02], c);
      if (tipo === 'feliz') det(F.arco(.065, .022, Math.PI * 1.1, Math.PI * 1.9), 0x7a1f30, [0, -.0, .02], c);
      else if (tipo === 'triste') det(F.arco(.06, .022, Math.PI * .15, Math.PI * .85), 0x1f2236, [0, -.09, .02], c);
      else det(F.rect(.1, .022, .01), 0x1f2236, [0, -.05, .02], c); return c; };
    g.caras = [cara(h * .14, 0x9cc4ff, 'triste'), cara(h * .5, 0xffe07a, 'seria'), cara(h * .86, 0x8ee8a8, 'feliz')];
    g.flecha = group([w / 2 + .1, 0, .03], g); pz(F.poly([[-.05, 0], [.1, .08], [.1, -.08]]), 0xe8283c, [0, 0, 0], g.flecha, { tinta: .01, papel: .03 });
    g.est = [0, 1, 2].map(i => { const e = det(F.estrella(4, .07, .025), 0xffd23d, [-w / 2 - .2 + Math.cos(i * 2.1) * .22, h * .86 + Math.sin(i * 2.1) * .22, .05], g); return e; });
    let kk = 0; g.nivel = k => { kk = Math.max(0, Math.min(1, k)); fl.scale.y = Math.max(.001, kk); barras.forEach((b, i) => b.visible = i === (kk < .34 ? 0 : kk < .67 ? 1 : 2));
      g.flecha.position.y = .06 + bh * kk; g.caras.forEach((c, i) => c.scale.setScalar(1 + .25 * Math.max(0, 1 - Math.abs(kk - [.14, .5, .86][i]) * 4))); };
    g.update = t => { g.flecha.position.x = w / 2 + .1 + Math.sin(t * 8) * .02; g.est.forEach((e, i) => { const on = kk > .8; e.visible = on; e.scale.setScalar(on ? .7 + .35 * Math.abs(Math.sin(t * 5 + i * 1.7)) : .001); e.rotation.z = t * 2 + i; }); };
    g.nivel(0); g.update(0); return g; }
  // PM.perroSusto(perro) (13-dic 21:30, perro y cohetes): EXPRESIÓN DE SUSTO para PM.perroPM en pose 'frente': cejas preocupadas, boquita
  //   temblorosa en zigzag, gotita de sudor, orejas hacia atrás, cola metida y cabeza que tirita. Regresa f(t, k 0..1) (0 = normal, 1 = aterrado).
  //   El cuerpo no se mueve (para temblar todo usa A.tiembla). Ej.: const su = PM.perroSusto(d); … su(t, k);
  function perroSusto(d) { const h = d.head, g = group([0, 0, 0], h);
    const cejas = [-1, 1].map(sx => { const c = group([sx * .19, .25, .05], g); pz(F.rect(.16, .04, .02), INK, [0, 0, 0], c, { tinta: false, papel: false }); c.rotation.z = -sx * .45; return c; });
    const boca = det(tubo([[-.09, -.33], [-.05, -.3], [-.015, -.33], [.015, -.3], [.05, -.33], [.09, -.3]], .016, .016), INK, [0, 0, .05], g);
    const gota = pz(F.gota(.09), 0x8fd3ff, [.44, .28, .06], g, { tinta: .01, papel: .02 });
    const c0 = d.cola ? d.cola.rotation.z : 0;
    return (t, k) => { k = Math.max(0, Math.min(1, k)); g.visible = k > .02; cejas.forEach(c => c.scale.setScalar(Math.max(.001, Math.min(1, k * 1.6))));
      boca.scale.setScalar(Math.max(.001, k)); gota.scale.setScalar(Math.max(.001, k * (1 + .08 * Math.sin(t * 6)))); gota.position.y = .28 - ((t * .5) % 1) * .12 * k;
      A.orejas(d, k); h.rotation.z = h.r0 + Math.sin(t * 55) * .035 * k; if (d.cola) d.cola.rotation.z = c0 - 1.0 * k; }; }
  // PM.tarjeta(pos, o, padre) (14-dic 13:30, tarjeta vs efectivo): TARJETA BANCARIA de cartulina vista de frente: rectángulo redondeado
  //   de color con franja clara, CHIP dorado con rayitas, cuatro grupos de "números" (rayitas) y logo de dos círculos que se enciman.
  //   Centro en pos; ancho = o.w (.62), alto = .63·w. g.brilla(t, k 0..1): destello diagonal que cruza la tarjeta + 4 chispitas (para el "bip").
  //   o: {w .62, color 0x3d5cff, color2 (franja), logo [0xe8283c, 0xffc83d]}
  function tarjeta(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .62, h = w * .63, col = o.color ?? 0x3d5cff;
    pz(F.rect(w, h, .06 * w / .62), col, [0, 0, 0], g, { tinta: .012, papel: .04 });
    det(F.rect(w * .92, h * .2, .02), o.color2 ?? mez(col, 0xffffff, .35), [0, h * .26, .012], g);
    const ch = det(F.rect(w * .2, h * .26, .02), 0xffc83d, [-w * .3, -h * .02, .014], g);
    for (const y of [-.05, .05]) det(F.rect(w * .2, .008, .003), 0xc98a1a, [0, y * h, .004], ch);
    for (let i = 0; i < 4; i++) det(F.rect(w * .17, h * .06, .01), 0xffffff, [-w * .33 + i * w * .22, -h * .3, .014], g);
    const lg = o.logo ?? [0xe8283c, 0xffc83d]; lg.forEach((c, i) => det(F.circ(h * .12), c, [w * .26 + i * h * .13, -h * .02, .014 + i * .002], g));
    const br = det(F.poly([[-.05, -h / 2 + .02], [.05, -h / 2 + .02], [.12, h / 2 - .02], [.02, h / 2 - .02]]), 0xffffff, [0, 0, .02], g);
    const ch4 = [0, 1, 2, 3].map(i => det(F.estrella(4, .07, .022), i % 2 ? 0xffffff : 0xffd23d, [Math.cos(i * 1.57 + .7) * w * .62, Math.sin(i * 1.57 + .7) * h * .78, .03], g));
    g.brilla = (t, k) => { br.visible = k > .02 && k < .98; br.position.x = -w * .45 + w * .85 * k;
      ch4.forEach((e, i) => { const v = Math.sin(Math.min(1, k * 1.3) * Math.PI); e.visible = v > .05; e.scale.setScalar(Math.max(.001, v * (.8 + .3 * Math.sin(t * 9 + i)))); e.rotation.z = t * 3 + i; }); };
    g.brilla(0, 0); return g; }
  // PM.billetes(pos, o, padre) (14-dic 13:30): FAJO DE BILLETES de papel verde (cada uno con orilla clara, círculo y "valor") ligeramente
  //   abiertos en abanico. g.abanico(k 0..1) los abre más · g.suelta(t, k 0..1): los billetes se van soltando uno a uno y vuelan hacia
  //   afuera girando y cayendo (k = 1: ya se fueron). Centro en pos. o: {n 4, w .5, color 0x7fcf7a}
  function billetes(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 4, w = o.w ?? .5, h = w * .48, col = o.color ?? 0x7fcf7a;
    const bs = Array.from({ length: n }, (_, i) => { const b = group([0, 0, i * .006], g); pz(F.rect(w, h, .02), col, [0, 0, 0], b, { tinta: .01, papel: .03 });
      det(F.rect(w * .86, h * .72, .015), mez(col, 0xffffff, .4), [0, 0, .008], b); det(F.circ(h * .26), mez(col, 0x1f5a2a, .45), [0, 0, .012], b);
      for (const sx of [-1, 1]) det(F.rect(w * .12, h * .14, .01), mez(col, 0x1f5a2a, .45), [sx * w * .33, h * .2, .012], b); b.i = i; return b; });
    let ab = .3; const pose = () => bs.forEach(b => { const u = b.i - (n - 1) / 2; b.rotation.z = u * .18 * ab; b.position.x = u * .03 * ab; b.position.y = 0; b.visible = true; });
    g.abanico = k => { ab = .3 + .7 * k; pose(); };
    g.suelta = (t, k) => { pose(); bs.forEach(b => { const u = Math.max(0, Math.min(1, k * (n + 1) - (n - 1 - b.i))); if (u <= 0) return; const sx = b.i % 2 ? 1 : -1;
      b.position.x += sx * (.25 + .5 * u) * u; b.position.y += .35 * Math.sin(u * Math.PI) - 1.1 * u * u; b.rotation.z += sx * u * 2.6 + Math.sin(t * 8 + b.i) * .2 * u; b.visible = u < .98; }); };
    pose(); return g; }
  // PM.escaner(pos, o, padre) (14-dic 18:00, Navidad Cósmica ep. 16): ESCÁNER DE RESONANCIA de cartulina visto de lado: aro blanco con
  //   hueco oscuro (la boca del tubo), cuerpo del aparato EN FRENTE a la derecha (tapa los pies del que entra), franja azul, foquitos que
  //   parpadean y camilla con patas. g.topY = colchón de la camilla → PM.acuesta(chibi, g, x) lo acuesta (cabeza a la izquierda, pies al tubo).
  //   g.pantalla: grupo arriba de la cabeza (pantallita colgante; mete ahí lo que ve) · g.update(t, on) foquitos y zumbido (rayitas) · o: {s, color}
  function escaner(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const BL = o.color ?? 0xf4f6fb, AZ = 0x3d9bff;
    pz(F.elipse(.42, .78), BL, [.42, .78, -.35], g, { tinta: .018, papel: .06 });                       // aro (cara del tubo)
    det(F.elipse(.27, .55), 0x39405a, [.4, .74, -.33], g); det(F.elipse(.2, .46), 0x252a3d, [.42, .72, -.325], g);
    // camilla
    pz(F.rect(2.1, .1, .04), 0xdfe6f2, [-.25, .52, -.2], g, { tinta: .014, papel: .04 }); det(F.rect(2.06, .03, .01), AZ, [-.25, .49, -.18], g);
    for (const x of [-1.15, -.55]) pz(F.rect(.07, .47, .02), 0x9aa3b8, [x, .24, -.25], g, { tinta: .012, papel: .03 });
    pz(F.rect(.6, .06, .03), 0x9aa3b8, [-.85, .03, -.25], g, { tinta: .012, papel: .03 });
    // cuerpo del aparato EN FRENTE
    const cu = group([1.05, .78, .3], g); pz(F.rect(1.05, 1.56, .16), BL, [0, 0, 0], cu, { tinta: .018, papel: .06 });
    det(F.rect(1.05, .14, .01), AZ, [0, .32, .016], cu); det(F.rect(.5, .2, .05), 0x252a3d, [.05, .55, .016], cu);
    pz(F.rect(.1, 1.56, .05), mez(BL, 0x9aa3b8, .35), [-.52, 0, .01], cu, { tinta: false, papel: false });
    g.focos = [0, 1, 2].map(i => det(F.circ(.035), [0x2ec46a, 0xffc83d, 0xff5b5b][i], [-.08 + i * .1, .55, .03], cu));
    g.rayas = [0, 1, 2].map(i => det(F.arco(.16 + i * .1, .03, -.7, .7), 0x9fd0ff, [.6, .2, .02], cu));
    g.topY = .57;
    // pantallita colgante sobre la cabeza
    g.pantalla = group([-1.0, 1.55, .05], g); pz(F.rect(.05, .4, .02), 0x9aa3b8, [0, .38, -.03], g.pantalla, { tinta: .01, papel: .03 });
    pz(F.rect(.62, .44, .05), 0x2b2f4a, [0, 0, 0], g.pantalla, { tinta: .014, papel: .04 }); det(F.rect(.54, .36, .03), 0xbfe3f5, [0, 0, .016], g.pantalla);
    g.update = (t, on = 1) => { g.focos.forEach((f, i) => f.scale.setScalar(on && Math.sin(t * 6 + i * 2.1) > 0 ? 1 : .55));
      g.rayas.forEach((r, i) => { const k = (t * 1.6 + i / 3) % 1; r.visible = on > 0; r.scale.setScalar(.6 + k * .6); r.position.x = .6 + k * .12; }); };
    g.update(0, 0); return g; }
  // PM.zonasCerebro(cer, o) (14-dic 18:00): ZONAS que se ENCIENDEN en un PM.cerebro (manchitas doradas con halo y rayitos, como en un estudio
  //   de resonancia). o: {r (el radio del cerebro, .5), n (4), color (0xffc83d)} · g.enciende(k 0..1, t): aparecen una tras otra con pop y laten;
  //   k = 0 cerebro gris "apagado" si o.gris (pone un velo gris encima: g.apaga(k 0..1)).
  function zonasCerebro(cer, o = {}) { const r = o.r ?? .5, n = o.n ?? 4, col = o.color ?? 0xffc83d, g = group([0, 0, .03], cer.cuerpo);
    const pos = [[-.55, .35], [.35, .5], [.6, -.2], [-.2, -.35], [.05, .1]].slice(0, n);
    g.zs = pos.map(([x, y], i) => { const z = group([x * r, y * r, .01], g); const h = det(F.circ(r * .3), mez(col, 0xffffff, .55), [0, 0, -.002], z);
      det(blob([[-r * .17, 0], [-r * .08, r * .14], [r * .12, r * .12], [r * .18, -.02 * r], [r * .06, -r * .15], [-r * .12, -r * .12]]), col, [0, 0, .002], z);
      z.h = h; z.i = i; return z; });
    g.velo = det(F.elipse(r * 1.12, r * .86), 0x8d93a8, [0, .03 * r, .02], g); g.velo.visible = false;
    g.velo.children[0].material = g.velo.children[0].material.clone(); g.velo.children[0].material.transparent = true; g.velo.children[0].material.opacity = .62;
    g.apaga = k => { g.velo.visible = k > .02; g.velo.scale.setScalar(Math.max(.001, k)); };
    g.enciende = (k, t = 0) => g.zs.forEach(z => { const kk = Math.min(1, Math.max(0, k * n - z.i)); z.visible = kk > .02;
      z.scale.setScalar(Math.max(.001, (kk < 1 ? kk * 1.15 : 1) * (1 + .1 * Math.sin(t * 6 + z.i)))); z.h.scale.setScalar(1 + .25 * Math.abs(Math.sin(t * 4 + z.i))); });
    g.enciende(0); return g; }
  // PM.pistaHielo(o) (14-dic 21:30): ESCENARIO de PISTA DE HIELO navideña en una plaza de noche: cielo azul marino con estrellitas, edificios
  //   con ventanas encendidas, pino navideño (PM.pinoNavidad) al fondo, serie de foquitos de lado a lado, BARANDAL de la pista (tablero blanco con
  //   franja roja y riel) y piso de HIELO azul clarito con brillos y rayones de patines. Usar con ambiente({top:0x1f2a5c, bottom:0x1f2a5c, fog:0x1f2a5c,...}).
  //   o: {arbol: x (1.2) | false, luces: true, barandal: true}. Devuelve { update(t), rielY (altura del riel, para agarrarse), tablero }.
  function pistaHielo(o = {}) { const AZ = 0x1f2a5c, HI = 0xd3f0fd;
    pz(F.rect(30, 30, 0), AZ, [0, 8, -4.2], null, { tinta: false, papel: false });
    for (const [x, y] of [[-1.35, 3.3], [-.45, 3.75], [.55, 3.4], [1.45, 3.8], [-1.95, 2.85], [2.05, 3.05], [.05, 3.05]]) det(F.estrella(4, .055, .022), 0xfff2b0, [x, y, -4.1]);
    for (const [x, w, h, c] of [[-2.15, 1.3, 2.5, 0x3a4580], [-.85, 1.1, 2.1, 0x45508f], [.6, 1.4, 2.7, 0x394383], [2.1, 1.2, 2.25, 0x46529a]]) {
      const b = pz(F.rect(w, h, .04), c, [x, h / 2 + .45, -3.6], null, { tinta: .02, papel: .08 });
      for (let i = 0; i < 3; i++) for (let j = 0; j < Math.floor(h / .5); j++) if ((i + j + Math.round(x * 3)) % 3) det(F.rect(.15, .19, .03), 0xffd76a, [-w / 2 + .25 + i * (w - .5) / 2, -h / 2 + .4 + j * .48, .016], b); }
    // piso de hielo (cartulina vertical que se ve como piso) con brillos y rayones
    const sinSombra = q => (q.traverse(m => m.receiveShadow = false), q);   // el piso no recibe las sombras gigantes de los personajes
    sinSombra(pz(F.rect(30, 6, 0), HI, [0, -2.95, -1.7], null, { tinta: false, papel: false }));
    det(F.rect(30, .07, 0), 0x9fd6f0, [0, .02, -1.69]);
    for (let i = -7; i < 7; i++) { det(F.rect(.5, .035, .015), 0xffffff, [i * .62 + .2, -.35 - (i & 1) * .55, -1.68], null, .35);
      det(tubo([[-.4, 0], [-.1, -.06], [.25, -.03], [.45, .04]], .012, .012), 0xa6d8ef, [i * .7 - .1, -.75 - ((i + 7) % 3) * .4, -1.68]); }
    const g = { rielY: .64, update(t) { pi?.update(t); sl?.update?.(t); } };
    const pi = o.arbol !== false ? pinoNavidad([o.arbol ?? 1.2, .25, -2.9], { s: .95 }) : null;
    const sl = o.luces !== false ? serieLuces([0, 2.68, -2.6], { modo: 'recta', largo: 5.2 }) : null;
    if (o.barandal !== false) { const tb = g.tablero = group([0, 0, -1.35]);
      sinSombra(pz(F.rect(30, .56, 0), 0xf4f7fb, [0, .28, 0], tb, { tinta: false, papel: false })); det(F.rect(30, .07, 0), 0xe8283c, [0, .45, .016], tb);
      det(F.rect(30, .03, 0), 0x2a3f9a, [0, .1, .016], tb); pz(F.rect(30, .06, .03), 0xc9d3e2, [0, g.rielY, .03], tb, { tinta: false, papel: false });
      for (let i = -5; i <= 5; i++) { pz(F.rect(.05, .2, .02), 0xc9d3e2, [i * .75, .56, .02], tb, { tinta: .01, papel: .02 }); det(F.rect(.02, .5, 0), 0xe6ebf2, [i * .75 + .37, .28, .016], tb); } }
    return g; }
  // PM.bascula(pos, o, padre) (14-dic 21:30): BÁSCULA de cartulina (caja roja con plato gris arriba y carátula redonda con rayitas y aguja).
  //   Base en y = 0; g.topY = altura del plato (para poner cosas encima). g.aguja(k 0..1) mueve la aguja de 0 al tope; g.loca(t, k) la hace
  //   temblar pasada del tope (algo pesadísimo) y sacude la caja. o: {s 1, color 0xff6b5b}
  function bascula(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const col = o.color ?? 0xff6b5b;
    g.cuerpo = group([0, 0, 0], g); pz(F.rect(.9, .5, .08), col, [0, .25, 0], g.cuerpo, { tinta: .016, papel: .05 }); det(F.rect(.8, .05, .02), osc(col, .8), [0, .05, .016], g.cuerpo);
    pz(F.rect(1.0, .09, .04), 0xb9c2d0, [0, .54, .01], g.cuerpo, { tinta: .014, papel: .04 }); g.topY = .59;
    pz(F.circ(.19), 0xffffff, [0, .27, .03], g.cuerpo, { tinta: .014, papel: false });
    for (let i = 0; i <= 6; i++) { const a = 2.4 - i * .8, r = .14; det(F.rect(.012, .045, 0), i > 4 ? 0xe8283c : 0x5a6275, [Math.cos(a + Math.PI / 2) * r, .27 + Math.sin(a + Math.PI / 2) * r, .05], g.cuerpo, a); }
    g.ag = group([0, .27, .056], g.cuerpo); det(F.rect(.022, .15, .01), 0xe8283c, [0, .06, 0], g.ag); det(F.circ(.025), INK, [0, 0, .004], g.cuerpo).position.set(0, .27, .062);
    g.aguja = k => { g.ag.rotation.z = 2.4 - 4.8 * Math.max(0, Math.min(1, k)); };
    g.loca = (t, k) => { g.ag.rotation.z = 2.4 - 4.8 - .25 * k * Math.abs(Math.sin(t * 25)); g.cuerpo.position.x = Math.sin(t * 50) * .012 * k; g.cuerpo.scale.y = 1 - .06 * k; };
    g.aguja(0); return g; }
  // PM.elefante(pos, o, padre) (14-dic 21:30): ELEFANTITO chibi de cartulina de perfil (mira a +x local; para el otro lado g.scale.x = -s):
  //   cuerpo gris redondo, 4 patitas con uñas, oreja grande rosita por dentro, trompa enroscada, colita y carita (g.head.ojos para A.parpadea).
  //   Patas en y = 0. g.trompa (grupo; gíralo para levantarla) · g.anda(t, k) mueve las patitas. o: {s 1, color 0x9aa6bd}
  function elefante(pos, o = {}, parent = null) { const g = group(pos, parent); const s = o.s ?? 1; g.scale.set(s, s, s * .2); g.es = s; const GR = o.color ?? 0x9aa6bd, OS = osc(GR, .82);
    g.patas = [[-.28, -.03], [-.12, .03], [.12, -.03], [.27, .03]].map(([x, z]) => { const q = group([x, .32, z], g); pz(capsula(.3, .13, .12), z < 0 ? OS : GR, [0, -.15, 0], q, { papel: .05 });
      for (const dx of [-.03, .03]) det(F.circ(.022), 0xfff6e8, [dx, -.27, .02], q); return q; });
    pz(F.elipse(.46, .32), GR, [0, .52, .02], g, { papel: .06 }); det(F.elipse(.3, .1), OS, [-.04, .32, .036], g);
    const col = group([-.45, .6, .0], g); det(tubo([[0, 0], [-.08, -.1], [-.06, -.2]], .02, .02), OS, [0, 0, 0], col); det(F.circ(.035), INK, [-.06, -.21, .004], col);
    const h = g.head = group([.42, .78, .05], g); h.r0 = 0; pz(F.circ(.27), GR, [0, 0, 0], h, { papel: .06 });
    g.trompa = group([.2, -.08, -.01], h); pz(tubo([[0, 0], [.14, -.08], [.2, -.24], [.17, -.38], [.08, -.42], [.06, -.34]], .1, .055), GR, [0, 0, 0], g.trompa, { papel: .04 });
    for (const y of [-.12, -.2, -.28]) det(F.rect(.06, .012, 0), OS, [.19, y, .03], g.trompa, .3);
    const or = group([-.12, .04, .03], h); pz(F.elipse(.18, .22), GR, [0, 0, 0], or, { papel: .05 }); det(F.elipse(.11, .15), 0xffb3c1, [-.01, 0, .016], or);
    h.ojos = [group([.1, .05, .05], h)]; det(F.elipse(.035, .06), INK, [0, 0, 0], h.ojos[0]); det(F.circ(.013), 0xffffff, [.01, .025, .003], h.ojos[0]);
    det(F.elipse(.05, .03), 0xff8fa8, [.1, -.08, .05], h); det(F.arco(.04, .016, Math.PI * 1.2, Math.PI * 1.8), 0x7a1f30, [.13, -.07, .052], h);
    g.anda = (t, k = 1) => g.patas.forEach((q, i) => q.rotation.z = Math.sin(t * 10 + (i % 2) * Math.PI) * .3 * k);
    return g; }
  // PM.lentesSol(p, o) (15-dic 13:30, lentes polarizados): LENTES DE SOL de cartulina sobre la cara de un chibi: micas oscuras redondeadas
  //   (semitransparentes: se adivinan los ojos y su parpadeo), barra de armazón arriba, puente y brillo diagonal. g.rejita(k 0..1) dibuja
  //   rayitas VERTICALES claras en las micas (la "rejita" polarizadora vista de cerca). o: {color (mica 0x1f2433), armazon (0x2b2f4a)}
  function lentesSol(p, o = {}) { const h = p.head, g = group([0, 0, 0], h), col = o.color ?? 0x1f2433, arm = o.armazon ?? 0x2b2f4a;
    const mM = M(col).clone(); mM.transparent = true; mM.opacity = o.opacidad ?? .84; mM.depthWrite = false;
    const mR = new THREE.MeshBasicMaterial({ color: 0xbfe3f5, transparent: true, opacity: 0, depthWrite: false }); g.rayas = [];
    for (const sx of [-1, 1]) { const c = group([sx * .19, -.02, 0], g);
      const v = new THREE.Mesh(geo(F.rect(.27, .2, .08), .002), mM); v.position.z = .036; c.add(v);
      for (let i = -2; i <= 2; i++) { const r = new THREE.Mesh(geo(F.rect(.016, .17, .006), .002), mR); r.position.set(i * .05, 0, .038); c.add(r); g.rayas.push(r); }
      det(F.poly([[-.07, .08], [-.02, .08], [-.1, -.07], [-.13, -.04]]), 0xffffff, [0, 0, .04], c);         // brillo
      linea([[sx * .135, .06], [sx * .24, .07]], .024, arm, c, .042); }                                    // patita
    linea([[-.33, .08], [-.06, .085], [.06, .085], [.33, .08]], .03, arm, g, .042);                       // barra de arriba + puente
    g.rejita = k => { mR.opacity = .9 * Math.max(0, Math.min(1, k)); };
    g.rejita(0); return g; }
  // PM.rejita(pos, o, padre) (15-dic 13:30): FILTRO POLARIZADOR de caricatura = mica oscura (lente) con REJITA de barrotes VERTICALES.
  //   Centro en pos; o: {w 1.0, h .8, n 6 barrotes, color (mica 0x3b4152), marco (0x2b2f4a), barras (0xdfe9f2)}. Gíralo con rotation.z
  //   para un filtro acostado. g.golpe(t, k 0..1): temblorcito cuando algo rebota en ella. g.W, g.H.
  // PM.luzVibra(pos, o, padre): "RAYITO DE LUZ" de caricatura = bolita amarilla brillante con FLECHA DOBLE que marca hacia dónde vibra.
  //   o: {dir 'v' (arriba-abajo) | 'h' (acostada), s 1, color 0xffd23d}. g.update(t, f): la bolita va y viene sobre su flecha.
  //   g.dir(d) la cambia. Para que "viaje" mueve g.position tú mismo (pasa la rejita si dir y barrotes coinciden; si no, rebota).
  function rejita(pos, o = {}, parent = null) { const g = group(pos, parent), W = g.W = o.w ?? 1.0, H = g.H = o.h ?? .8, n = o.n ?? 6;
    const in_ = group([0, 0, 0], g);
    pz(F.rect(W, H, Math.min(W, H) * .32), o.marco ?? 0x2b2f4a, [0, 0, 0], in_, { tinta: .016, papel: .05 });
    pz(F.rect(W * .88, H * .86, Math.min(W, H) * .27), o.color ?? 0x3b4152, [0, 0, .016], in_, { tinta: false, papel: .03 });
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * W * .8 / n; det(F.rect(W * .045, H * .74, .01), o.barras ?? 0xdfe9f2, [x, 0, .03], in_); }
    det(F.poly([[-W * .36, H * .3], [-W * .26, H * .3], [-W * .38, -H * .2], [-W * .44, -H * .1]]), 0xffffff, [0, 0, .036], in_);
    g.golpe = (t, k) => { const v = Math.max(0, k); in_.position.x = Math.sin(t * 40) * .025 * v; in_.scale.setScalar(1 + .04 * v); };
    return g; }
  function luzVibra(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xffd23d; g.scale.setScalar(o.s ?? 1);
    const eje = group([0, 0, 0], g), ar = osc(col, .72);
    det(F.rect(.035, .34, .015), ar, [0, 0, 0], eje);
    for (const sy of [-1, 1]) det(F.poly([[-.07, sy * .15], [.07, sy * .15], [0, sy * .24]]), ar, [0, 0, .002], eje);
    const b = group([0, 0, .01], eje); pz(F.circ(.075), col, [0, 0, 0], b, { tinta: .01, papel: .03 }); det(F.circ(.025), 0xffffff, [-.02, .025, .012], b);
    const hal = det(F.estrella(6, .13, .07), mez(col, 0xffffff, .5), [0, 0, -.006], b);
    g.dir = d => { eje.rotation.z = d === 'h' ? Math.PI / 2 : 0; g.d = d; }; g.dir(o.dir ?? 'v');
    g.update = (t, f = 0) => { b.position.y = .1 * Math.sin(t * 13 + f); hal.rotation.z = t * 2 + f; };
    g.update(0); return g; }
  // PM.tierraEje(pos, o, padre) (15-dic 18:00, Navidad Cósmica ep. 17): TIERRA-TROMPO INCLINADA de cartulina con su EJE (palito que sale por
  //   los polos, puntita roja arriba = norte), casquetes blancos y continentes que GIRAN de verdad (se aplastan en la orilla y pasan atrás).
  //   El Sol se supone a la IZQUIERDA. o: {r .6, incl (rad, 23.5° por defecto; + = el norte se va a la derecha, lejos del Sol), vertical:true
  //   (línea punteada de referencia), pin:true (pin rojo de México, lat ≈ 20°), pinLon (fase del pin)}.
  //   g.update(t, vel) gira · g.inclina(a) cambia la inclinación · g.noche(k 0..1) sombra de noche en la mitad derecha (opuesta al Sol)
  //   g.paralelo(k 0..1) raya del paralelo de México: tramo amarillo = día, morado = noche (en diciembre el de noche es más largo) · g.T grupo inclinado
  function tierraEje(pos, o = {}, parent = null) { const g = group(pos, parent), r = g.r = o.r ?? .6, T = g.T = group([0, 0, 0], g);
    g.ref = group([0, 0, -.2], g);
    if (o.vertical !== false) for (let i = -6; i <= 6; i++) det(F.rect(.018, r * .11, .009), 0xdfe6ff, [0, i * r * .24, 0], g.ref);
    const ej = group([0, 0, -.1], T); pz(F.rect(.045, r * 2.75, .02), 0xf3ead8, [0, 0, 0], ej, { tinta: .012, papel: .03 });
    pz(F.poly([[-.06, 0], [.06, 0], [0, .13]]), 0xff5b5b, [0, r * 1.37, .01], ej, { tinta: .01, papel: .03 });
    pz(F.circ(r), 0x4aa8ff, [0, 0, 0], T, { tinta: .02, papel: .07 });
    det(F.elipse(r * .42, r * .1), 0xf4fbff, [0, r * .9, .02], T); det(F.elipse(r * .38, r * .09), 0xf4fbff, [0, -r * .91, .02], T);
    det(F.elipse(r * .22, r * .12), 0x9fd6ff, [-r * .45, r * .52, .022], T, .5);
    // continentes: [lat y/r, lon, ancho/r, alto/r]
    const cs = (o.continentes ?? [[.42, 0, .26, .2], [.15, 1.6, .22, .3], [-.35, .7, .2, .26], [-.1, 3.4, .28, .22], [.5, 4.6, .22, .15], [-.5, 2.6, .16, .14]]).map(([y, lon, w, h], i) => {
      const c = group([0, y * r, .02], T); const W = w * r, Hh = h * r;
      det(blob([[-W, 0], [-W * .6, Hh * .9], [W * .2, Hh], [W, Hh * .1], [W * .5, -Hh * .9], [-W * .5, -Hh * .7]]), i % 2 ? 0x46c06e : 0x3fb563, [0, 0, 0], c);
      const yy = Math.min(r * .97, Math.abs(y * r) + Hh); c.A = Math.sqrt(Math.max(0, r * r * .94 - yy * yy) - W * W * 0 ) - W; c.lon = lon; return c; });
    const yM = r * .34; g.pin = group([0, yM, .09], T); { const pi = group([0, .04, 0], g.pin); pz(F.circ(r * .085), 0xff3b4f, [0, r * .13, 0], pi, { tinta: .01, papel: .025 });
      pz(F.poly([[-r * .06, r * .1], [r * .06, r * .1], [0, 0]]), 0xff3b4f, [0, 0, -.004], pi, { tinta: .01, papel: .025 }); det(F.circ(r * .03), 0xffffff, [0, r * .13, .014], pi); }
    g.pin.lon = o.pinLon ?? -.35; g.pin.A = Math.sqrt(r * r - yM * yM) * .8; g.pin.visible = o.pin !== false;
    // sombra de noche (mitad derecha, NO gira con el eje)
    const nm = new THREE.MeshBasicMaterial({ color: 0x0d1140, transparent: true, opacity: 0, depthWrite: false });
    const nmesh = new THREE.Mesh(new THREE.CircleGeometry(r * 1.01, 48, -Math.PI / 2, Math.PI), nm); nmesh.position.z = .06; g.add(nmesh);
    const tm = new THREE.MeshBasicMaterial({ color: 0xffe680, transparent: true, opacity: 0, depthWrite: false });
    const tmesh = new THREE.Mesh(new THREE.PlaneGeometry(.02, r * 2), tm); tmesh.position.z = .061; g.add(tmesh);
    g.noche = k => { nm.opacity = .58 * k; tm.opacity = .8 * k; nmesh.visible = tmesh.visible = k > .01; };
    // paralelo de México (en T): se arma de nuevo al cambiar la inclinación
    g.par = group([0, yM, .075], T); let incl = 0, kp = 0;
    const armaPar = () => { while (g.par.children.length) g.par.remove(g.par.children[0]); const L = Math.sqrt(r * r - yM * yM) * .97, xs = Math.max(-L, Math.min(L, -yM * Math.tan(incl)));
      det(F.rect(Math.max(.01, xs + L), .035, .015), 0xffd23d, [(-L + xs) / 2, 0, 0], g.par); det(F.rect(Math.max(.01, L - xs), .035, .015), 0x9a7bff, [(xs + L) / 2, 0, .001], g.par); };
    g.inclina = a => { if (Math.abs(a - incl) > 1e-4 || !g.par.children.length) { incl = a; T.rotation.z = -a; armaPar(); } };
    g.paralelo = k => { kp = k; g.par.scale.set(Math.max(.001, k), 1, 1); g.par.visible = k > .01; };
    g.update = (t, vel = 1) => { for (const c of cs) { const ph = c.lon + t * vel, co = Math.cos(ph); c.visible = co > .05; c.position.x = Math.sin(ph) * c.A; c.scale.x = Math.max(.001, co); }
      const ph = g.pin.lon + t * vel, co = Math.cos(ph); g.pin.position.x = Math.sin(ph) * g.pin.A; g.pin.visible = o.pin !== false && co > .15; g.pin.scale.x = Math.max(.3, co); };
    g.inclina(o.incl ?? 23.5 * Math.PI / 180); g.noche(o.noche ?? 0); g.paralelo(0); g.update(0); return g; }
  // PM.globo(pos, o, padre) (15-dic 21:30): GLOBO DE FIESTA de cartulina. El ORIGEN es la punta de abajo del hilo (donde se agarra
  //   o se amarra); el nudito queda en y = o.hilo y el globo arriba. o: {tipo 'latex' (óvalo de color con brillo y nudito) | 'metalico'
  //   (redondo plateado o de color con aro brillante, reflejos en diagonal y boquilla), color, r (.32), hilo (.9; 0 = sin hilo: el
  //   origen es el nudito y el globo queda parado encima), cara (true: carita con ojos y boca)}.
  //   g.mece(t, amp): se balancea sobre la punta del hilo. g.desinfla(k 0..1): se encoge, se achata, salen arrugas y el brillo se apaga.
//   g.cae(k 0..1): el globo baja hacia la punta del hilo (el hilo se encoge): globo desinflado que se cae al piso. o.colHilo.
  //   g.cara(e 'feliz'|'triste'|'abierta'), g.head.ojos (A.parpadea), g.brilla(t): destellito que recorre el metálico. g.arriba = altura
  //   del tope del globo (para ponerle algo encima).
  function globo(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.r ?? .32, L = o.hilo ?? .9, met = o.tipo === 'metalico';
    const col = o.color ?? (met ? 0xcfd6e2 : 0xff4f6d), RY = met ? R : R * 1.2, cy = L + (met ? R + .05 : RY + .04);
    const top = g.top = group([0, 0, 0], g);
    g.hilo = L > 0 ? det(tubo([[0, L], [.035, L * .75], [-.03, L * .5], [.03, L * .25], [0, 0]], .014, .014), o.colHilo ?? 0x9a8a6a, [0, 0, -.02], top) : null;
    const b = g.cuerpo = group([0, cy, 0], top); const piel = group([0, 0, 0], b);
    if (met) { pz(F.circ(R), col, [0, 0, 0], piel, { tinta: .018, papel: .06 });
      det(F.arco(R * .9, R * .1, 0, Math.PI * 2), mez(col, 0xffffff, .55), [0, 0, .014], piel);
      for (const [x, w, a] of [[-.32, .14, .7], [-.05, .07, .7], [.25, .05, .7]]) det(F.rect(w * R * 2.2, R * 1.3, .02), mez(col, 0xffffff, .7), [x * R * 2, .05 * R, .016], piel, a);
      det(F.circ(R * .16), 0xffffff, [-R * .45, R * .45, .02], piel);
      pz(F.rect(R * .28, R * .2, .02), osc(col, .8), [0, -R - .04, -.01], b, { tinta: .01, papel: .03 }); }
    else { pz(F.elipse(R, RY), col, [0, 0, 0], piel, { tinta: .018, papel: .06 });
      det(F.elipse(R * .78, RY * .8), mez(col, 0xffffff, .12), [-R * .08, RY * .08, .012], piel);
      det(F.elipse(R * .17, RY * .3), 0xffffff, [-R * .5, RY * .38, .018], piel, .45); det(F.circ(R * .07), 0xffffff, [-R * .3, RY * .7, .018], piel);
      pz(F.poly([[-R * .16, -RY - .07], [R * .16, -RY - .07], [0, -RY + .02]]), osc(col, .85), [0, 0, -.01], b, { tinta: .01, papel: .03 }); }
    g.brillos = piel.children.slice(1);
    // arrugas (se ven al desinflarse)
    g.arr = group([0, 0, .03], b); for (const [x, y, a] of [[-.4, .2, .9], [.35, .35, -.7], [.1, -.35, .3], [-.2, -.5, -.4], [.45, -.1, 1.2]])
      det(tubo([[-.12 * R * 2, 0], [-.04 * R * 2, .05 * R * 2], [.04 * R * 2, -.04 * R * 2], [.12 * R * 2, .02 * R * 2]], .012, .012), osc(col, .6), [x * R, y * RY, 0], g.arr, a);
    g.arr.visible = false;
    // carita
    const h = g.head = group([0, met ? 0 : -RY * .05, .03], b); h.ojos = [-1, 1].map(sx => { const e = group([sx * R * .32, R * .12, 0], h);
      det(F.elipse(R * .1, R * .15), INK, [0, 0, 0], e); det(F.circ(R * .04), 0xffffff, [R * .03, R * .05, .004], e); return e; });
    h.bocas = { feliz: det(F.arco(R * .2, R * .07, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -R * .08, 0], h),
      triste: det(F.arco(R * .18, R * .07, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -R * .38, 0], h),
      abierta: det(F.elipse(R * .13, R * .16), 0x7a1f30, [0, -R * .2, 0], h) };
    g.cara = (e = 'feliz') => { for (const k in h.bocas) h.bocas[k].visible = k === e; }; g.cara('feliz'); h.visible = !!o.cara;
    g.chapas = [-1, 1].map(sx => det(F.elipse(R * .1, R * .06), mez(col, 0xff6f86, .6), [sx * R * .52, -R * .1, 0], h));
    g.arriba = cy + RY;
    g.mece = (t, amp = .06, f = 0) => { top.rotation.z = Math.sin(t * 2.2 + f) * amp; };
    let kD = 0, kC = 0; const sitio = () => { b.position.y = L * (1 - .85 * kC) + (cy - L) * (1 - .45 * kD); if (g.hilo) g.hilo.scale.y = Math.max(.05, 1 - .85 * kC); };
    g.cae = k => { kC = Math.min(1, Math.max(0, k)); sitio(); };
    g.desinfla = k => { k = kD = Math.min(1, Math.max(0, k)); piel.scale.set(1 - .3 * k, 1 - .45 * k, 1); sitio();
      g.arr.visible = k > .15; g.arr.scale.set(1 - .3 * k, 1 - .45 * k, 1); g.brillos.forEach(x => x.visible = k < .6); h.scale.setScalar(1 - .25 * k); };
    g.destello = met ? pz(F.estrella(4, R * .3, R * .08), 0xffffff, [0, 0, .05], b, { tinta: false, papel: false }) : null;
    g.brilla = t => { if (!g.destello) return; const q = (t * .5) % 1; g.destello.visible = q < .5; g.destello.position.set(-R * .7 + q * R * 2.4, R * .6 - q * R * 1.6, .05);
      g.destello.scale.setScalar(Math.max(.001, Math.sin(q * 2 * Math.PI))); g.destello.rotation.z = t * 3; };
    if (g.destello) g.brilla(0); g.s = o.s ?? 1; g.scale.setScalar(g.s); return g; }
  // PM.tamalera(pos, o, padre) (16-dic 13:30, moneda en los tamales): TAMALERA EN CORTE de cartulina (se ve por dentro): paredes plateadas,
  //   agua abajo con una MONEDA, rejilla y tamales parados en hoja de maíz (con ojitos), tapa de domo y hornilla. Fondo en y = 0; mide w × h.
  //   g.nivel(k 0..1): altura del agua (1 = llena). g.hierve(t, k): burbujas que suben del fondo. g.moneda(t, k): la moneda BRINCA con las
  //   burbujas (k 0 = quieta acostada); regresa true en el cuadro en que toca el fondo (para el "tin"). g.vaporIn(t, k): hilitos de vapor entre
  //   los tamales. g.tapa(k): 0 = levantada a la derecha → 1 = puesta. g.escapa(t, k): nubes de vapor que se salen por arriba (sin tapa).
  //   g.fuego(k, t). g.tamales[i].triste(k) / .ojos (A.parpadea con g.tamales[i]). g.monedaG = grupo de la moneda (para animarla a mano).
  //   Sirve para tamales, vaporera, hervir, cocina navideña y cualquier olla vista por dentro. o: {w .95, h 1.25, color, agua, fuego:true, tapa 0..1}
  function tamalera(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .95, h = o.h ?? 1.25, col = o.color ?? 0xd9dde6, AG = o.agua ?? 0x8fd3ff, NEG = 0x34313d;
    const fu = group([0, -.08, -.08], g);
    if (o.fuego !== false) { pz(F.rect(w * .75, .12, .03), 0x9aa3b5, [0, -.2, -.1], g, { tinta: .014, papel: .04 }); pz(F.rect(w * 1.15, .045, .02), NEG, [0, -.02, -.02], g, { tinta: .01, papel: .03 });
      for (let i = -2; i <= 2; i++) { const l = pz(F.gota(.2), i & 1 ? 0xffc83d : 0xff8a3d, [i * w * .14, 0, 0], fu, { tinta: .01, papel: .025 }); l.f = i * 1.7; } }
    g.fuego = (k, t = 0) => fu.children.forEach(l => l.scale.set(Math.max(.001, k * (.9 + .15 * Math.sin(t * 11 + l.f))), Math.max(.001, k * (.85 + .25 * Math.sin(t * 13 + l.f * 2))), 1));
    for (const sx of [-1, 1]) pz(F.rect(.2, .085, .035), NEG, [sx * (w / 2 + .07), h * .8, -.02], g, { tinta: .012, papel: .04 });          // asas
    pz(F.rect(w, h, .07), col, [0, h / 2, 0], g, { tinta: .018, papel: .06 });                                                              // cuerpo (afuera)
    const th = .055, iw = w - th * 2, fondo = th;
    det(F.rect(iw, h - th, .03), osc(col, .55), [0, h / 2 + th / 2, .014], g);                                                                // adentro (sombra)
    det(F.rect(iw * .9, .03, .01), osc(col, .45), [0, h * .62, .018], g); det(F.rect(iw * .9, .03, .01), osc(col, .45), [0, h * .42, .018], g);
    for (const sx of [-1, 1]) det(F.rect(.02, h - th, .01), 0xffffff, [sx * (w / 2 - th / 2), h / 2 + th / 2, .02], g);                      // filo del corte
    pz(F.rect(w + .09, .065, .03), osc(col, .66), [0, h, .02], g, { tinta: .01, papel: false });                                            // orilla
    // agua
    const AMX = h * .2, ag = group([0, fondo, .03], g), agR = det(F.rect(iw - .01, 1, .01), AG, [0, .5, 0], ag), agS = det(F.rect(iw - .01, .03, .01), mez(AG, 0xffffff, .55), [0, 1, .004], ag);
    let kn = 1; g.nivel = k => { kn = Math.max(.02, Math.min(1, k)); agR.scale.y = kn * AMX; agR.position.y = kn * AMX / 2; agS.position.y = kn * AMX - .012; };
    // moneda (dorada; de canto cuando gira)
    const mo = g.monedaG = group([0, fondo + .045, .05], g), mc = group([0, 0, 0], mo);
    pz(F.circ(.075), 0xffc83d, [0, 0, 0], mc, { tinta: .012, papel: .03 }); det(F.circ(.052), 0xf0a81e, [0, 0, .014], mc); det(F.circ(.03), 0xffdd75, [-.012, .012, .018], mc);
    mc.scale.y = .35; mo.traverse(m => m.castShadow = false);
    let pz0 = 0; g.moneda = (t, k = 1) => { const T = .24, q = (t / T) % 1, alto = k * .09 * (.75 + .25 * Math.sin(Math.floor(t / T) * 2.3)); mo.position.y = fondo + .045 + alto * 4 * q * (1 - q);
      mo.position.x = Math.sin(t * 3.1) * iw * .12 * k; mc.rotation.z = k > .01 ? Math.sin(t * 9) * .5 * k : 0; mc.scale.y = k > .01 ? .35 + .65 * Math.abs(Math.sin(t * 7)) * k : .35;
      const toca = k > .05 && q < pz0; pz0 = q; return toca; };
    // burbujas
    const bb = Array.from({ length: 9 }, (_, i) => { const b = pz(F.circ(.028 + (i % 3) * .008), 0xe6f6ff, [0, 0, .06], g, { tinta: .008, papel: false }); b.i = i; b.x = ((i * .618) % 1 - .5) * iw * .85; b.traverse(m => m.castShadow = false); return b; });
    g.hierve = (t, k = 1) => bb.forEach(b => { const q = (t * 1.6 + b.i * .29) % 1, top = kn * AMX; b.visible = k > .02 && (b.i / 9) < k + .05;
      b.position.set(b.x + Math.sin(t * 5 + b.i) * .02, fondo + .02 + q * Math.max(.02, top - .03), .06); b.scale.setScalar(Math.max(.001, q < .85 ? .6 + q * .5 : (1 - q) * 6)); });
    // rejilla
    const RY = fondo + AMX + .05; pz(F.rect(iw - .02, .04, .015), 0x9aa3b5, [0, RY, .07], g, { tinta: .01, papel: false });
    for (let i = -3; i <= 3; i++) det(F.circ(.012), NEG, [i * iw * .13, RY, .09], g);
    // tamales parados en su hoja (con ojitos)
    const nT = o.n ?? 4, tw3 = iw / nT * .78, tH = h * .5; g.tamales = Array.from({ length: nT }, (_, i) => { const tg = group([(i - (nT - 1) / 2) * iw / nT, RY + .02, .08 + (i % 2) * .01], g);
      tg.rotation.z = (i - (nT - 1) / 2) * -.06;
      pz(blob([[-tw3 * .5, 0], [-tw3 * .55, tH * .55], [-tw3 * .38, tH * .95], [0, tH * 1.02], [tw3 * .38, tH * .95], [tw3 * .55, tH * .55], [tw3 * .5, 0]]), 0xe8cf8a, [0, 0, 0], tg, { tinta: .012, papel: .03 });
      det(F.rect(tw3 * .62, tH * .55, .05), 0xfff0c2, [0, tH * .5, .014], tg);
      for (const x of [-.32, .32]) det(F.rect(.012, tH * .7, .005), 0xc9a95a, [x * tw3, tH * .45, .016], tg);
      const hd = tg.head = group([0, tH * .55, .02], tg); hd.ojos = [-1, 1].map(sx => { const e = group([sx * tw3 * .17, 0, 0], hd); det(F.elipse(.018, .03), INK, [0, 0, 0], e); det(F.circ(.007), 0xffffff, [.005, .01, .003], e); return e; });
      const bF = det(F.arco(.03, .012, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.025, 0], hd), bT = det(F.arco(.03, .012, Math.PI * .15, Math.PI * .85), 0x7a1f30, [0, -.07, 0], hd);
      tg.triste = k => { bF.visible = k < .5; bT.visible = k >= .5; hd.ojos.forEach(e => e.rotation.z = 0); hd.position.y = tH * .55 - k * .02; };
      tg.triste(0); return tg; });
    // vapor adentro (hilitos entre los tamales)
    const vi = Array.from({ length: 5 }, (_, i) => { const v = det(tubo([[0, 0], [.03, .07], [-.025, .15], [.02, .22]], .022, .022), 0xffffff, [0, 0, .11], g); v.f = i / 5; v.x = (i / 4 - .5) * iw * .85; return v; });
    g.vaporIn = (t, k = 1) => vi.forEach(v => { const q = (t * .7 + v.f) % 1; v.visible = k > .02; v.position.set(v.x + Math.sin(t * 2 + v.f * 7) * .02, RY + .05 + q * (h - RY - .3), .11); v.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); });
    // tapa (domo con perilla)
    const tp = g.tapaG = group([0, h + .03, .14], g), tw2 = w / 2 + .05;
    pz(blob([[-tw2, 0], [-tw2 * .8, .1], [-tw2 * .4, .17], [0, .19], [tw2 * .4, .17], [tw2 * .8, .1], [tw2, 0]]), osc(col, .9), [0, 0, 0], tp, { tinta: .016, papel: .05 });
    det(F.rect(w + .1, .035, .01), osc(col, .63), [0, .01, .016], tp); det(F.elipse(.08, .03), 0xffffff, [-tw2 * .45, .12, .016], tp, .3);
    pz(F.rect(.05, .06, .02), NEG, [0, .22, -.005], tp, { tinta: .008, papel: false }); pz(F.elipse(.09, .05), NEG, [0, .27, .005], tp, { tinta: .01, papel: .03 });
    let kt = 1; g.tapa = k => { kt = k; const e = k * k * (3 - 2 * k); tp.position.set((1 - e) * w * .8, h + .03 + (1 - e) * .6 + Math.sin(e * Math.PI) * .25, .14); tp.rotation.z = (1 - e) * -.45; };
    // nubes de vapor que se escapan sin tapa
    const vs = Array.from({ length: 6 }, (_, i) => { const c = group([0, 0, .16], g);
      const bo = matPropio(det(F.nube(.3), 0x8fb6d6, [0, 0, -.004], c), 0x8fb6d6, 0), cu = matPropio(det(F.nube(.27), 0xffffff, [0, .004, 0], c), 0xffffff, 0);
      c.traverse(m => m.castShadow = false); c.ms = [bo.children[0].material, cu.children[0].material]; c.f = i / 6; c.x = ((i * .618) % 1 - .5) * w * .7; return c; });
    g.escapa = (t, k = 1) => vs.forEach(c => { const q = (t * .8 + c.f) % 1; c.visible = k > .01;
      c.position.set(c.x + Math.sin(t * 2.2 + c.f * 9) * .07, h + .05 + q * 1.2, .16 + c.f * .01); c.scale.setScalar(Math.max(.001, .4 + q * .9));
      const op = k * Math.min(1, q * 5) * Math.min(1, (1 - q) * 2.2); c.ms[0].opacity = op * .75; c.ms[1].opacity = op * .95; });
    g.H = h; g.W = w; g.fondo = fondo; g.fuego(o.k ?? 1); g.nivel(o.nivel ?? 1); g.tapa(o.tapa ?? 1); g.hierve(0, 0); g.moneda(0, 0); g.vaporIn(0, 0); g.escapa(0, 0); return g; }
  // PM.pinata(pos, o, padre) (16-dic 18:00, piñata de siete picos): PIÑATA DE ESTRELLA de cartulina colgada de un mecate: olla redonda de papel
  //   de china (dos mitades con franjas) y n PICOS de colores (7 por defecto) con flecos en la punta. pos = centro de la olla; el mecate sube o.cuerda.
  //   g.mece(t, k): se balancea desde el mecate (k = amplitud, 0 = quieta). g.brilla(i, k): destello en la punta del pico i (k 0..1).
  //   g.punta(i): posición [x, y] (en el grupo g) de la punta del pico i (para poner etiquetas). g.rompe(t, t0): al t0 REVIENTA: los picos y las
  //   mitades salen volando y caen; DULCES, NARANJAS y CAÑAS salen disparados y se quedan en el piso (y = o.piso, relativo al centro, -1.45).
  //   Sirve para posadas, cumpleaños, fiestas y cualquier "romper para ganar". o: {n 7, r .28, largo .62, cuerda .9, colores, olla, piso, dulces 14}
  function pinata(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 7, R = o.r ?? .28, LP = o.largo ?? .62, LC = o.cuerda ?? .9, piso = o.piso ?? -1.45;
    const cols = o.colores ?? [0xff4f9a, 0xffc83d, 0x2ec4a6, 0x3d6bff, 0xff7a3d, 0x9b5cff, 0xe8283c], OL = o.olla ?? 0xff4f9a;
    const pv = group([0, LC, 0], g), cu = g.cu = group([0, -LC, 0], pv);
    linea([[0, R * .8], [0, LC + .1]], .016, 0xc9a26a, cu, -.03);
    const a0 = Math.PI / 2 + Math.PI / n;
    g.picos = Array.from({ length: n }, (_, i) => { const a = a0 + i * 2 * Math.PI / n, c = cols[i % cols.length], pk = group([0, 0, -.02], cu); pk.a = a; pk.rotation.z = pk.r0 = a - Math.PI / 2;
      pz(F.poly([[-R * .42, R * .7], [R * .42, R * .7], [0, LP]]), c, [0, 0, 0], pk, { tinta: .014, papel: .05 });
      det(F.poly([[-R * .16, R * .85], [R * .05, R * .85], [0, LP * .86]]), mez(c, 0xffffff, .38), [0, 0, .012], pk);
      const fl = group([0, LP, .01], pk); for (const [r, cc] of [[-.5, cols[(i + 2) % n]], [0, cols[(i + 4) % n]], [.5, cols[(i + 3) % n]]]) { const f = group([0, 0, 0], fl); f.rotation.z = r; pz(F.rect(.035, .16, .01), cc, [0, .08, 0], f, { tinta: .006, papel: false }); }
      pk.br = det(F.estrella(4, .13, .03), 0xffffff, [0, LP + .02, .04], pk); pk.br.scale.setScalar(.001); return pk; });
    // olla en dos mitades (para que se parta)
    const semi = (r, s) => { const p = []; for (let k = 0; k <= 12; k++) { const b = -Math.PI / 2 + k * Math.PI / 12; p.push([s * Math.cos(b) * r, Math.sin(b) * r]); } return F.poly(p); };
    g.mitades = [-1, 1].map(s => { const m = group([0, 0, .02], cu); m.s = s; pz(semi(R, s), OL, [0, 0, 0], m, { tinta: .016, papel: .06 });
      det(semi(R * .74, s), 0xffd23d, [0, 0, .012], m); det(semi(R * .6, s), OL, [0, 0, .016], m); det(semi(R * .34, s), 0x2ec4a6, [0, 0, .02], m);
      det(F.elipse(.04, .06), 0xffffff, [s * R * .5, R * .5, .024], m); return m; });
    // premio (escondido hasta que revienta)
    let sm = 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const dulce = (c, q) => { pz(F.elipse(.06, .045), c, [0, 0, 0], q, { tinta: .008, papel: false }); for (const sx of [-1, 1]) pz(F.poly([[sx * .05, 0], [sx * .11, .04], [sx * .11, -.04]]), c, [0, 0, -.005], q, { tinta: .006, papel: false }); det(F.elipse(.02, .015), 0xffffff, [-.02, .015, .01], q); };
    const naranja = (q) => { pz(F.circ(.075), 0xff9a1e, [0, 0, 0], q, { tinta: .01, papel: .03 }); det(F.circ(.02), 0xffc56b, [-.025, .025, .01], q); pz(F.elipse(.03, .016), 0x3fae4a, [.03, .08, -.004], q, { tinta: .005, papel: false }); };
    const cana = (q) => { pz(F.rect(.045, .32, .02), 0xc9a24a, [0, 0, 0], q, { tinta: .008, papel: .03 }); for (const y of [-.09, .02, .12]) det(F.rect(.05, .012, .004), 0x8a6a2a, [0, y, .012], q); };
    g.premio = Array.from({ length: o.dulces ?? 14 }, (_, i) => { const q = group([0, 0, .05], cu); const k = i % 5;
      if (k === 1 || k === 3) naranja(q); else if (k === 4) cana(q); else dulce([0xff5b5b, 0x3d6bff, 0xffc83d, 0x9b5cff][i % 4], q);
      q.ang = Math.PI * (.15 + .7 * rnd()); q.vel = 1.1 + rnd() * 1.3; q.giro = (rnd() - .5) * 12; q.fx = rnd(); q.visible = false; return q; });
    g.roto = false;
    g.mece = (t, k = 1) => { pv.rotation.z = Math.sin(t * 2.2) * .12 * k; };
    g.brilla = (i, k) => { const b = g.picos[i].br; b.scale.setScalar(Math.max(.001, k)); b.rotation.z = k * 1.5; };
    g.punta = (i, extra = 0) => { const a = g.picos[i].a, r = LP + extra; return [Math.cos(a) * r, Math.sin(a) * r]; };
    g.rompe = (t, t0) => { const d = t - t0; g.roto = d > 0;
      g.picos.forEach((pk, i) => { if (d <= 0) { pk.position.set(0, 0, -.02); pk.rotation.z = pk.r0; pk.visible = true; return; }
        const dd = Math.min(d, 1.6), v = 1.6 + (i % 3) * .3; pk.position.set(Math.cos(pk.a) * v * dd, Math.sin(pk.a) * v * dd - 2.2 * dd * dd, -.02); pk.rotation.z = pk.r0 + d * (i % 2 ? 5 : -5); pk.visible = d < 1.4; });
      g.mitades.forEach(m => { if (d <= 0) { m.position.set(0, 0, .02); m.rotation.z = 0; return; } const dd = Math.min(d, 1.2);
        m.position.set(m.s * .9 * dd, .3 * dd - 2.4 * dd * dd, .02); m.rotation.z = -m.s * d * 3; m.visible = d < 1.1; });
      g.premio.forEach(q => { q.visible = d > 0; if (d <= 0) return; const vx = Math.cos(q.ang) * q.vel * .75, vy = Math.sin(q.ang) * q.vel, gr = 3.2;
        const tl = (vy + Math.sqrt(vy * vy + 2 * gr * Math.abs(piso))) / gr, dd = Math.min(d, tl);   // tiempo hasta el piso: ahí se queda
        q.position.set(vx * dd, Math.max(piso, vy * dd - .5 * gr * dd * dd), .05 + q.fx * .02); q.rotation.z = q.giro * dd; }); };
    g.mece(0, 0); g.rompe(0, 1); return g; }
  // PM.sonrojo(p, o) (16-dic 21:30, short de ponerse rojo): SONROJO ANIMABLE para cualquier PM.chibi (emociones: pena, calor, enojo,
  //   esfuerzo, enamorado). Se pega a la cabeza del chibi: velo rojo semitransparente sobre la cara, cachetes rojos grandes que crecen,
  //   rayitas de pena (estilo anime), orejas rojas y, con k > .75, vaporcito que sube de la cabeza. g.set(k 0..1, t) controla todo.
  //   o: {color 0xff3b4f (para piel morena usa algo más oscuro, p. ej. 0xc8283c), velo .5 (opacidad máx. del velo), vapor true}
  function sonrojo(p, o = {}) { const h = p.head, col = o.color ?? 0xff3b4f, g = group([0, 0, 0], h), vMax = o.velo ?? .5;
    const tm = c => { const m = M(c).clone(); m.transparent = true; m.opacity = 0; m.depthWrite = false; return m; };
    const velo = new THREE.Mesh(geo(blob([[-.46, -.08], [-.3, .04], [0, .06], [.3, .04], [.46, -.08], [.43, -.26], [.27, -.39], [0, -.43], [-.27, -.39], [-.43, -.26]]), .002), tm(col));
    velo.position.z = .022; g.add(velo);
    const oreja = [-1, 1].map(sx => { const m = new THREE.Mesh(geo(F.elipse(.06, .085), .002), tm(col)); m.position.set(sx * .48, -.03, .006); g.add(m); return m; });
    const cach = [-1, 1].map(sx => { const c = group([sx * .3, -.17, .029], g); det(F.elipse(.12, .07), mez(col, 0xff8a9a, .25), [0, 0, 0], c);
      c.ray = group([0, 0, .002], c); for (let i = -1; i <= 1; i++) det(F.rect(.016, .07, .008), osc(col, .62), [i * .045, 0, 0], c.ray, -.45 * sx);
      c.visible = false; return c; });
    const humo = [-.22, 0, .22].map((x, i) => { const w = pz(tubo([[0, 0], [.04, .05], [-.03, .11], [.02, .17]], .022, .014), 0xffffff, [x, .6, .03], g, { tinta: .01, papel: false }); w.i = i; w.visible = false; return w; });
    g.set = (k, t = 0) => { k = Math.max(0, Math.min(1, k)); g.k = k;
      velo.material.opacity = vMax * k; velo.visible = k > .01; oreja.forEach(m => { m.material.opacity = .85 * Math.min(1, k * 1.6); m.visible = k > .01; });
      cach.forEach(c => { c.visible = k > .03; c.scale.setScalar(Math.max(.001, .55 + .7 * k + Math.sin(t * 5) * .03 * k)); c.ray.visible = k > .45; });
      humo.forEach(w => { const q = ((t * .9 + w.i / 3) % 1); w.visible = o.vapor !== false && k > .75 && q > .05; w.position.y = .55 + q * .38; w.position.x = (w.i - 1) * .22 + Math.sin(t * 4 + w.i) * .03;
        w.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI) * 1.1)); }); };
    g.set(0); return g; }
  // PM.hojaRasga(pos, o, padre) (17-dic 13:30, papel que se rompe chueco): HOJA DE PAPEL (de regalo) partida en dos mitades que se RASGAN.
  //   La línea de rasgado es vertical (x = 0): o.recto true = corte limpio (casi recto); false = borde MORDIDO en zigzag con pelusitas
  //   blancas de fibra. Las mitades giran desde abajo (el rasgado "avanza" de arriba hacia abajo). o: {w 1, h 1.3, color 0xff5b7a,
  //   patron 0xffffff (estrellitas; null = liso), fibras 'v' (paralelas al corte = a favor de la veta) | 'h' (atraviesan el corte = en contra),
  //   colFibra, abre .24 (giro de cada mitad)}. g.rasga(k 0..1): abre las mitades. g.fibras(k 0..1): muestra las rayitas de fibra (crecen). g.mitades = [izq, der].
  //   Sirve para papel, servilletas, boletos, cartas, papel de baño, hojas de cuaderno, "se rompe/se parte".
  function hojaRasga(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 1, h = o.h ?? 1.3, col = o.color ?? 0xff5b7a, recto = o.recto !== false;
    let sm = o.semilla ?? 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const n = recto ? 8 : 15, tear = []; for (let i = 0; i <= n; i++) { const y = -h / 2 + i / n * h;
      tear.push([recto ? (i === 0 || i === n ? 0 : (rnd() - .5) * .016) : (i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * (.045 + rnd() * .045) + (rnd() - .5) * .03), y]); }
    const tx = y => { for (let i = 1; i <= n; i++) if (y <= tear[i][1]) { const [x0, y0] = tear[i - 1], [x1, y1] = tear[i]; return x0 + (x1 - x0) * (y - y0) / (y1 - y0); } return 0; };
    const by = -h / 2, cf = o.colFibra ?? osc(col, .72);
    const mitad = (s) => { const pv = group([0, by, 0], g), q = group([0, -by, 0], pv);
      const pts = s < 0 ? [[-w / 2, by], ...tear, [-w / 2, -by]] : [[w / 2, -by], ...tear.slice().reverse(), [w / 2, by]];
      pz(F.poly(pts), col, [0, 0, 0], q, { tinta: .012, papel: .045 });
      if (o.patron !== null) { const pc = o.patron ?? 0xffffff; for (let yy = -h / 2 + .14; yy < h / 2 - .08; yy += .24) for (let xx = -w / 2 + .12; xx < w / 2 - .06; xx += .22) {
        const x = xx + ((Math.round((yy + h) / .24) % 2) ? .11 : 0); if (x > w / 2 - .07 || (s < 0 ? x > tx(yy) - .09 : x < tx(yy) + .09)) continue;
        det(F.estrella(5, .045, .02), pc, [x, yy, .012], q); } }
      if (!recto) for (let i = 1; i < n; i++) if ((i % 2 ? 1 : -1) * s < 0) { const [x, y] = tear[i];
        det(F.rect(.05, .012, .005), 0xfffdf6, [x + s * .012, y, .014], q, s * (.5 + rnd())); det(F.rect(.04, .01, .005), 0xfffdf6, [x + s * .01, y + .02, .014], q, -s * (.3 + rnd())); }
      q.fib = group([0, 0, .02], q); q.fib.lin = [];
      if ((o.fibras ?? 'v') === 'v') { for (let x = .1; x < w / 2 - .04; x += .085) { const L = det(F.rect(.012, h - .12, .004), cf, [s * x, 0, 0], q.fib); L.vert = true; q.fib.lin.push(L); } }
      else for (let y = -h / 2 + .08; y < h / 2 - .05; y += .085) { const e = tx(y), x0 = s < 0 ? -w / 2 + .05 : e + .04, x1 = s < 0 ? e - .04 : w / 2 - .05;
        if (x1 - x0 < .05) continue; const L = det(F.rect(x1 - x0, .012, .004), cf, [(x0 + x1) / 2, y, 0], q.fib); q.fib.lin.push(L); }
      return pv; };
    g.mitades = [mitad(-1), mitad(1)];
    g.rasga = k => { k = cl01(k); g.mitades.forEach((m, i) => { const s = i ? 1 : -1; m.rotation.z = -s * k * (o.abre ?? .24); m.position.x = s * k * .06; }); };
    g.fibras = k => { k = cl01(k); g.mitades.forEach(m => { const f = m.children[0].fib; f.visible = k > .02; f.lin.forEach(L => L.scale[L.vert ? 'y' : 'x'] = Math.max(.001, k)); }); };
    g.rasga(0); g.fibras(o.fibrasK ?? 0); return g; }
  // PM.tejocote(pos, o, padre) (17-dic 18:00, Navidad Cósmica ep. 19): TEJOCOTE de cartulina (frutita naranja redonda del ponche) visto de frente:
  //   piel naranja con pecas cafés, "coronita" seca café arriba (cáliz de estrellita), brillo, y o.cara true = ojitos y sonrisa chibi.
  //   g.parte(k 0..1): se abre en DOS MITADES (corte: orilla naranja, pulpa crema y tres huesitos cafés duros). g.brilla(k 0..1): halo dorado.
  //   g.parpadea(t, fase) si tiene cara. o: {r .22, color 0xff9a2a, cara false}. Sirve para tejocote, mandarina, ciruela, cualquier
  //   fruta redonda chiquita que se parte (cambia o.color y o.pulpa).
  function tejocote(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .22, col = o.color ?? 0xff9a2a, pul = o.pulpa ?? 0xfff0c2;
    const halo = det(F.circ(r * 1.55), 0xffe08a, [0, 0, -.03], g), hm = halo.children[0]; hm.material = hm.material.clone(); hm.material.transparent = true; hm.material.depthWrite = false; hm.material.opacity = 0;
    const ent = g.entero = group([0, 0, 0], g);
    pz(F.elipse(r * 1.04, r), col, [0, 0, 0], ent, { tinta: .012, papel: .045 });
    let sm = o.semilla ?? 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * r * .78; det(F.circ(r * (.035 + rnd() * .02)), osc(col, .62), [Math.cos(a) * d, Math.sin(a) * d * .9, .014], ent); }
    det(F.estrella(5, r * .26, r * .1), 0x6b4423, [0, r * .9, .02], ent); det(F.rect(r * .07, r * .22, .01), 0x5a3a1e, [r * .03, r * 1.06, .016], ent, -.2);
    det(F.elipse(r * .2, r * .12), 0xffffff, [-r * .45, r * .42, .02], ent, -.6);
    if (o.cara) { g.ojos = [-1, 1].map(sx => det(F.elipse(r * .09, r * .13), 0x2b2236, [sx * r * .3, r * .05, .022], ent));
      det(F.arco(r * .16, r * .05, Math.PI + .5, Math.PI * 2 - .5), 0x2b2236, [0, -r * .2, .022], ent);
      for (const sx of [-1, 1]) det(F.circ(r * .09), 0xff6b5b, [sx * r * .55, -r * .2, .02], ent); }
    const mitad = s => { const m = group([0, 0, 0], g), pts = []; for (let i = 0; i <= 20; i++) { const a = Math.PI / 2 + s * i / 20 * Math.PI; pts.push([Math.cos(a) * r * 1.04, Math.sin(a) * r]); }
      pz(F.poly(pts), col, [0, 0, 0], m, { tinta: .012, papel: .045 });
      det(F.poly(pts.map(([x, y]) => [x * .84, y * .86])), pul, [0, 0, .014], m);
      for (const [hx, hy] of [[.34, .4], [.42, 0], [.34, -.4]]) det(F.elipse(r * .12, r * .17), 0x8a5a2e, [s * -hx * r, hy * r, .02], m);
      m.visible = false; return m; };
    g.mitades = [mitad(1), mitad(-1)];
    g.parte = k => { k = cl01(k); const on = k > .03; ent.visible = !on; g.mitades.forEach((m, i) => { const s = i ? 1 : -1; m.visible = on; m.position.x = s * k * r * .9; m.rotation.z = -s * k * .25; }); };
    g.brilla = k => { k = cl01(k); hm.material.opacity = .55 * k; halo.visible = k > .01; halo.scale.setScalar(.85 + .15 * k); };
    g.parpadea = (t, f = 0) => { if (!g.ojos) return; const b = (t * .7 + f) % 3.1 < .12 ? .12 : 1; g.ojos.forEach(e => e.scale.y = b); };
    g.parte(0); g.brilla(0); return g; }
  // PM.mapaRuta(pos, o, padre) (17-dic 21:30, ruta curva del avión): MAPA PLANO de cartulina (océano azul, continentes verdes, GROENLANDIA blanca)
  //   o, con o.globo: GLOBO TERRÁQUEO de papel (círculo con meridianos y paralelos). Dos ciudades (puntitos rojos con alfiler) y una RUTA entre
  //   ellas: puntitos ('puntos', como la pantallita del avión) o HILO rojo continuo ('hilo'). La ruta es una curva cuadrática que se arquea
  //   hacia el norte. g.ruta(k, curva): k 0..1 cuánto se ha dibujado desde la ciudad A, curva 0..1 (0 = recta, 1 = arco completo o.arco).
  //   g.recta(k): línea recta gris que se dibuja de A a B (la que "uno pensaría"). g.estira(k): los polos se estiran (Groenlandia y el norte
  //   se inflan; sólo mapa). g.vuela(u, curva): avioncito que recorre la ruta (u 0..1) mirando hacia donde va; g.pines(k) aparecen las ciudades.
  //   g.W, g.H (mapa) o g.R (globo). o: {w (2.4), h (1.5), r (.95), a:[x,y], b:[x,y], arco (.5), estilo:'puntos'|'hilo', color, groen:[x,y]}
  function mapaRuta(pos, o = {}, parent = null) { const g = group(pos, parent), globo = !!o.globo, W = g.W = o.w ?? 2.4, H = g.H = o.h ?? 1.5, R = g.R = o.r ?? .95;
    const MAR = o.mar ?? 0x5ab4f0, TI = 0x45b86a, col = o.color ?? 0xff3b4f, a = o.a ?? (globo ? [-.62, -.1] : [-.8, -.12]), b = o.b ?? (globo ? [.62, -.1] : [.8, -.12]);
    const ARC = o.arco ?? (globo ? .55 : .5);
    if (globo) { pz(F.circ(R), MAR, [0, 0, 0], g, { tinta: .02, papel: .07 });
      for (const k of [-.6, -.3, 0, .3, .6]) det(F.rect(2 * R * Math.sqrt(1 - k * k) - .04, .012, .004), 0x8fd0ff, [0, k * R, .014], g);
      for (const k of [.4, .75]) { const sh = F.elipse(R * k + .006, R - .02), ho = new THREE.Path(); ho.absellipse(0, 0, R * k - .006, R - .032, 0, Math.PI * 2, true, 0); sh.holes.push(ho); det(sh, 0x8fd0ff, [0, 0, .014], g); }
      det(F.rect(.012, 2 * R - .04, .004), 0x8fd0ff, [0, 0, .014], g);
      for (const [x, y, s] of [[-.5, .3, .32], [.35, .35, .36], [.1, -.4, .3], [-.55, -.45, .2]]) det(blob([[-s, 0], [-s * .6, s * .65], [s * .2, s * .75], [s, s * .1], [s * .5, -s * .65], [-s * .5, -s * .55]].map(([p, q]) => [p * R, q * R])), TI, [x * R, y * R, .016], g);
      det(blob([[-.18, .78], [0, .86], [.18, .8], [.1, .7], [-.12, .7]].map(([p, q]) => [p * R, q * R])), 0xffffff, [0, 0, .018], g);
      det(blob([[.3, -.85], [.55, -.62], [.75, -.38], [.62, -.65]].map(([p, q]) => [p * R, q * R])), 0x3a95d8, [0, 0, .015], g);                                  // sombra
      det(F.elipse(R * .2, R * .1), 0xbfe6ff, [-R * .48, R * .62, .018], g, .5); }
    else { pz(F.rect(W, H, .06), 0xfff6e0, [0, 0, 0], g, { tinta: .018, papel: .06 }); det(F.rect(W - .1, H - .1, .04), MAR, [0, 0, .014], g);
      for (const k of [-.25, 0, .25]) det(F.rect(W - .12, .01, .002), 0x8fd0ff, [0, k * H, .016], g);
      for (const k of [-.3, -.1, .1, .3]) det(F.rect(.01, H - .12, .002), 0x8fd0ff, [k * W, 0, .016], g);
      g.norte = group([0, H * .12, .018], g);                                                                                                                       // lo que se estira
      const cont = (pts, c, par = g, z = .018) => det(blob(pts.map(([p, q]) => [p * W / 2.4, q * H / 1.5])), c, [0, 0, z], par);
      cont([[-1.05, .3], [-.7, .42], [-.4, .3], [-.45, .05], [-.62, -.25], [-.8, -.2], [-1.0, 0]], TI, g.norte);                                                        // Norteamérica
      cont([[-.55, -.3], [-.38, -.32], [-.32, -.55], [-.45, -.65], [-.55, -.5]], TI);                                                                                 // Sudamérica
      cont([[.05, .3], [.4, .45], [.95, .38], [1.08, .15], [.8, -.05], [.4, -.05], [.1, .05]], TI, g.norte);                                                           // Eurasia
      cont([[.05, -.1], [.3, -.08], [.38, -.35], [.2, -.62], [.08, -.4]], TI);                                                                                         // África
      cont([[.75, -.42], [.98, -.4], [1.0, -.6], [.78, -.6]], TI);                                                                                                     // Australia
      const gx = o.groen?.[0] ?? -.22, gy = o.groen?.[1] ?? .5; g.groen = group([gx * W / 2.4, gy * H / 1.5, .02], g);
      pz(blob([[-.14, .06], [-.02, .13], [.13, .08], [.1, -.06], [0, -.14], [-.1, -.05]]), 0xffffff, [0, 0, 0], g.groen, { tinta: .008, papel: false }); }
    // ciudades
    g.pinA = group([...a, .05], g); g.pinB = group([...b, .05], g);
    for (const p of [g.pinA, g.pinB]) { pz(F.circ(.05), col, [0, 0, 0], p, { tinta: .01, papel: .025 }); det(F.circ(.018), 0xffffff, [-.014, .014, .014], p); }
    const pt = (u, k) => { const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2 + ARC * k, v = 1 - u; return [v * v * a[0] + 2 * v * u * cx + u * u * b[0], v * v * a[1] + 2 * v * u * cy + u * u * b[1]]; };
    const hilo = (o.estilo ?? 'puntos') === 'hilo', n = hilo ? 64 : 15;
    g.bolas = Array.from({ length: n }, (_, i) => { const q = hilo ? det(F.circ(.022), col, [0, 0, .04], g) : pz(F.circ(.028), col, [0, 0, .04], g, { tinta: .006, papel: false }); q.u = i / (n - 1); return q; });
    g.ruta = (k, curva = 1) => { g.bolas.forEach(q => { q.visible = k > .01 && q.u <= k + 1e-4; const [x, y] = pt(q.u, curva); q.position.set(x, y, .04); }); };
    g.lr = det(F.rect(1, .03, .006), 0x8a96b0, [0, 0, .035], g); const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    g.lr.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]);
    g.recta = k => { k = cl01(k); g.lr.visible = k > .01; g.lr.scale.x = Math.max(.001, k * L); g.lr.position.set(a[0] + (b[0] - a[0]) * k / 2, a[1] + (b[1] - a[1]) * k / 2, .035); };
    g.estira = k => { if (!g.norte) return; k = cl01(k); g.norte.scale.set(1 + .08 * k, 1 + .5 * k, 1); g.groen.scale.setScalar(1 + 1.6 * k); };
    g.av = group([0, 0, .08], g); pz(F.poly([[-.12, .03], [.13, 0], [-.12, -.03]]), 0xffffff, [0, 0, 0], g.av, { tinta: .008, papel: .02 });
    pz(F.poly([[-.02, 0], [.03, 0], [-.06, .1], [-.09, .1]]), 0xffffff, [0, 0, .006], g.av, { tinta: .006, papel: false }); pz(F.poly([[-.02, 0], [.03, 0], [-.06, -.1], [-.09, -.1]]), 0xffffff, [0, 0, .006], g.av, { tinta: .006, papel: false });
    g.vuela = (u, curva = 1) => { g.av.visible = u >= 0; if (u < 0) return; u = cl01(u); const [x, y] = pt(u, curva), [x2, y2] = pt(Math.min(1, u + .01), curva), [x1, y1] = pt(Math.max(0, u - .01), curva);
      g.av.position.set(x, y, .08); g.av.rotation.z = Math.atan2(y2 - y1, x2 - x1); };
    g.pines = k => [g.pinA, g.pinB].forEach(p => p.scale.setScalar(Math.max(.001, k)));
    g.punto = pt; g.ruta(0); g.recta(0); g.estira(0); g.vuela(-1); return g; }
  // ================= CORTINA DE BAÑO Y REMOLINO DE AIRE (18-dic 13:30) =================
  // PM.cortinaTela(pos, o, padre): CORTINA (tela colgante) vista de LADO, en corte: tubo con argolla arriba (pos) y la tela como tira
  //   ondulada de n segmentos. g.infla(t, k 0..1): la tela se panza hacia o.dir (-1 = hacia -x) con la panza mayor abajo de la mitad y
  //   ondea suave aunque k = 0. g.x(u) = x local de la tela a la altura u (0 arriba, 1 abajo) tras el último infla.
  //   o: {alto 2.3, color 0xffffff, punto 0x7bc6ff, n 18, amp .7, dir -1, grosor .07}. Sirve para cortinas, banderas, velas de barco, ropa tendida.
  function cortinaTela(pos, o = {}, parent = null) { const g = group(pos, parent), H = g.H = o.alto ?? 2.3, n = o.n ?? 18, AMP = o.amp ?? .7, D = o.dir ?? -1,
      W = o.grosor ?? .07, col = o.color ?? 0xffffff, pu = o.punto ?? 0x7bc6ff, sh = H / n;
    pz(F.circ(.075), 0xc9ced9, [0, 0, .03], g, { tinta: .01, papel: false }); det(F.circ(.03), 0x8a93a8, [0, 0, .045], g);
    g.seg = Array.from({ length: n }, (_, i) => { const s = group([0, 0, .01], g); pz(F.rect(W, sh * 1.3, .02), col, [0, 0, 0], s, { tinta: .009, papel: .03 });
      if (i % 2) det(F.circ(W * .28), pu, [0, 0, .014], s); return s; });
    const prof = u => Math.pow(Math.max(0, Math.sin(u * Math.PI * .6)) / .951, 1.3), xs = new Array(n + 1).fill(0);
    g.x = u => xs[Math.round(Math.min(1, Math.max(0, u)) * n)];
    g.infla = (t, k) => { for (let i = 0; i <= n; i++) { const u = i / n; xs[i] = D * AMP * k * prof(u) + Math.sin(t * 3.2 - u * 5) * .028 * u * (.4 + k); }
      g.seg.forEach((s, i) => { const xt = xs[i], xb = xs[i + 1]; s.position.set((xt + xb) / 2, -(i + .5) * sh, .01); s.rotation.z = -Math.atan2(xt - xb, sh); }); };
    g.infla(0, 0); return g; }
  // PM.remolino(pos, o, padre): REMOLINO de aire de cartulina visto de frente (vórtice "acostado" en un corte): dos anillos de flechitas
  //   (como PM.flechaAire) que dan vueltas alrededor del centro. g.update(t, k 0..1 = aparecen una por una, vel 1 (+ antihorario, - horario)).
  //   g.centro(t, k 0..1): disco del centro que se pinta (o.colCentro) y late (baja presión, ojo del huracán, desagüe).
  //   o: {r .45, n 8, color 0x3d9bff, colCentro 0x5b8cff, ry 1 (achata en y)}. Sirve para remolinos de agua, polvo, huracanes, licuadora.
  function remolino(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.r ?? .45, n = o.n ?? 8, RY = o.ry ?? 1, col = o.color ?? 0x3d9bff;
    const ce = g.ce = pz(F.circ(R * .42), o.colCentro ?? 0x5b8cff, [0, 0, -.01], g, { tinta: .012, papel: .04 }); det(F.circ(R * .16), 0xdfe9ff, [-R * .1, R * .1, .012], ce);
    const fl = []; for (const [rr, m, s] of [[1, n, 1], [.62, Math.max(3, Math.round(n * .6)), .7]]) for (let i = 0; i < m; i++) { const a = flechaAire([0, 0, .02], g, s * R / .45 * .55); a.color(col); a.rr = rr; a.a0 = i / m * Math.PI * 2; a.f = (i / m) * .6 + (rr < 1 ? .3 : 0); fl.push(a); }
    g.update = (t, k, vel = 1) => fl.forEach(a => { const an = a.a0 + t * 1.6 * vel * (a.rr < 1 ? 1.3 : 1), sc = Math.max(.001, Math.min(1, (k - a.f * .6) / .4));
      a.position.set(Math.cos(an) * R * a.rr, Math.sin(an) * R * a.rr * RY, .02); a.rotation.z = an + (vel >= 0 ? Math.PI / 2 : -Math.PI / 2); a.scale.setScalar(sc * a.rr * R / .45 * .55 * (a.rr < 1 ? .7 / .62 : 1)); });
    g.centro = (t, k) => ce.scale.setScalar(Math.max(.001, k * (1 + Math.sin(t * 6) * .06)));
    g.update(0, 0); g.centro(0, 0); return g; }
  // PM.polaroid(pos, o, padre) (18-dic 18:00, villancicos y nostalgia): FOTO INSTANTÁNEA de RECUERDO de cartulina: marco blanco con franja
  //   ancha abajo, foto con fondo o.fondo (sepia cálido por defecto), viñeta café en las orillas y un pedacito de cinta adhesiva arriba.
  //   g.dentro = grupo en el centro de la foto (mete ahí la escena del recuerdo; ancho útil ≈ o.w * .84, alto ≈ o.h * .66; escala ~.35 para chibis).
  //   g.aparece(k 0..1): sale girando con resorte desde chiquita · g.flota(t, k = 1): se mece y sube/baja (recuerdo flotante) ·
  //   g.brillo(t, k 0..1): destellito cálido que late en la esquina (recuerdo "vivo"). o: {w .9, h 1.05, fondo 0xffe9c4, cinta 0xffe08a, inclina .08}
  function polaroid(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .9, H = o.h ?? 1.05, iw = W * .84, ih = H * .66, cy = H * .1, inc = o.inclina ?? .08;
    const c = g.c = group([0, 0, 0], g); c.rotation.z = inc;
    pz(F.rect(W, H, .02), 0xfffdf6, [0, 0, 0], c, { tinta: .014, papel: .05 });
    det(F.rect(iw, ih, .01), o.fondo ?? 0xffe9c4, [0, cy, .012], c);
    const vi = osc(o.fondo ?? 0xffe9c4, .88); for (const [x, y, w, h] of [[0, ih / 2 - .02, iw, .04], [0, -ih / 2 + .02, iw, .04], [-iw / 2 + .02, 0, .04, ih], [iw / 2 - .02, 0, .04, ih]]) det(F.rect(w, h, 0), vi, [x, cy + y, .014], c);
    g.dentro = group([0, cy, .03], c);
    for (const x of [-.18, 0, .16]) det(F.rect(W * .14, .012, 0), 0xe6e0d2, [x * W, -H * .4, .014], c);       // rayitas de pie de foto
    const ci = pz(F.rect(W * .32, .1, .005), o.cinta ?? 0xffe08a, [0, H / 2, .06], c, { tinta: .006, papel: .02 }); ci.rotation.z = -inc - .12;
    g.bri = group([iw * .38, cy + ih * .36, .07], c); det(F.estrella(4, .07, .02), 0xffffff, [0, 0, 0], g.bri); det(F.estrella(4, .04, .012), 0xffe08a, [.07, -.06, .002], g.bri);
    g.aparece = k => { const e = Math.max(.001, k < 1 ? Math.sin(Math.min(1, k) * Math.PI * .5) * (1 + .18 * Math.sin(k * Math.PI)) : 1); c.scale.setScalar(e); g.giro = (1 - Math.min(1, k)) * 1.2; c.rotation.z = inc + g.giro; g.visible = k > .01; };
    g.flota = (t, k = 1) => { c.position.y = Math.sin(t * 1.8 + W * 7) * .04 * k; c.rotation.z = inc + (g.giro ?? 0) + Math.sin(t * 1.3 + H * 5) * .05 * k; };
    g.brillo = (t, k) => { g.bri.visible = k > .02; g.bri.scale.setScalar(Math.max(.001, k * (.7 + .3 * Math.abs(Math.sin(t * 4))))); g.bri.rotation.z = t * .8; };
    g.brillo(0, 0); return g; }
  // PM.chispita(pos, o, padre) (18-dic 21:30, chispitas): CHISPITA / LUZ DE BENGALA de cartulina: alambre gris, recubrimiento gris granuloso
  //   arriba que se va consumiendo, punta que ARDE (estrella blanca con halo amarillo) y EMISOR DE CHISPAS doradas (rayitas que salen disparadas
  //   en todas direcciones, frenan y caen un poco). Base (donde se agarra) en pos; apunta hacia +y local (inclínala con g.rotation.z).
  //   g.update(t, {on 0..1 chispea (cuántas chispas), quema 0..1 recubrimiento consumido (la punta baja), rama 0..1 cada chispa se rompe en
  //   ESTRELLITA al final, rojo 0..1 la parte quemada del alambre al rojo vivo}). Para cámara lenta pasa t * .3. g.punta() → [x, y] local.
  //   o: {largo 1.1, n 36, alcance .7, s 1}. Sin bordes de papel en las chispas (ligeras).
  function chispita(pos, o = {}, parent = null) {
    const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const L = o.largo ?? 1.1, N = o.n ?? 36, R = o.alcance ?? .7, C0 = L * .32;
    pz(F.rect(.034, L, .008), 0x9aa1ae, [0, L / 2, 0], g, { tinta: .01, papel: .035 });
    g.ro = group([0, L, .012], g); det(F.rect(.056, 1, 0), 0xff2a00, [0, -.5, 0], g.ro); det(F.rect(.012, 1, 0), 0xffa040, [0, -.5, .002], g.ro);
    g.cu = group([0, C0, .014], g); pz(F.rect(.085, 1, .02), 0x6d6863, [0, .5, 0], g.cu, { tinta: .01, papel: .03 });
    for (let k = 0; k < 7; k++) det(F.circ(.012), 0x8e8984, [(k % 2 ? .018 : -.016), .1 + k * .13, .014], g.cu);
    g.pt = group([0, L, .04], g); g.halo2 = det(F.circ(.26), 0xffb83d, [0, 0, -.004], g.pt); g.halo = det(F.circ(.17), 0xfff0a0, [0, 0, 0], g.pt); g.nu = det(F.estrella(8, .16, .05), 0xffffff, [0, 0, .004], g.pt);
    const h = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
    g.ch = []; for (let i = 0; i < N; i++) { const s = group([0, 0, .01 + i * .0004], g.pt);
      det(F.rect(.2, .034, .017), i % 3 ? 0xffd23a : 0xfff3b0, [-.085, 0, 0], s); det(F.circ(.032), 0xffffff, [0, 0, .002], s);
      s.br = group([0, 0, 0], s); for (const a of [-.75, 0, .75]) { const r = group([0, 0, 0], s.br); r.rotation.z = a; det(F.rect(.13, .022, .011), 0xffe27a, [.065, 0, .001], r); det(F.circ(.022), 0xffffff, [.13, 0, .002], r); }
      s.f = i * .6180339 % 1; s.i = i; g.ch.push(s); }
    g.punta = () => [g.pt.position.x, g.pt.position.y];
    g.update = (t, q = {}) => { const on = q.on ?? 1, qm = Math.min(1, Math.max(0, q.quema ?? 0)), rama = q.rama ?? 0, rojo = q.rojo ?? 0;
      const top = L - (L - C0) * qm; g.cu.scale.y = Math.max(.001, top - C0); g.cu.visible = top - C0 > .005; g.pt.position.y = top;
      const kr = Math.max(rojo, on > .02 ? .8 : 0) * (L - top > .01 ? 1 : 0); g.ro.visible = kr > .02; g.ro.scale.set(Math.max(.001, kr), Math.max(.001, L - top), 1);
      g.pt.visible = on > .02; const lat = 1 + .18 * Math.sin(t * 31) + .1 * Math.sin(t * 17); g.halo.scale.setScalar(Math.max(.001, on * lat)); g.halo2.scale.setScalar(Math.max(.001, on * (.85 + .3 * Math.sin(t * 13)))); g.nu.scale.setScalar(Math.max(.001, on * (2 - lat))); g.nu.rotation.z = t * 9;
      const T = .5; g.ch.forEach(s => { const u = t / T + s.f, a = u % 1, cy = Math.floor(u), on2 = h(s.i, 7) < on;
        s.visible = on2 && a < .97; if (!s.visible) return;
        const th = h(s.i, cy) * Math.PI * 2, v = R * (.55 + .45 * h(cy, s.i + 3)), e = 1 - (1 - a) * (1 - a);
        const x = Math.cos(th) * v * e, y = Math.sin(th) * v * e - .22 * a * a;
        s.position.set(x, y, s.position.z); s.rotation.z = Math.atan2(Math.sin(th) * v * 2 * (1 - a) - .44 * a, Math.cos(th) * v * 2 * (1 - a));
        const kb = rama * Math.max(0, (a - .5) / .5); s.br.visible = kb > .02; s.br.scale.setScalar(Math.max(.001, kb * 1.3)); s.br.rotation.z = h(s.i, cy + 9) - .5;
        s.scale.setScalar(Math.max(.001, (1 - a * .55) * (a < .08 ? a / .08 : 1))); }); };
    g.update(0, { on: 0 }); return g; }
  // PM.cubetaAgua(pos, o, padre) (18-dic 21:30, chispitas): CUBETA de lámina de cartulina con agua (franjas, asa de alambre, brillo) vista de
  //   frente; base en pos, boca en y = g.H. Mete objetos "dentro" con z un poco menor que pos.z (el frente los tapa). g.fsss(t, k 0..1): el agua
  //   burbujea y suben nubes de VAPOR (para "¡fsss!" al apagar algo caliente). g.ola(t, k): el agua se agita. o: {w .7, h .6, color 0x9fb3c8, agua 0x5ab4ff}
  function cubetaAgua(pos, o = {}, parent = null) {
    const g = group(pos, parent), W = o.w ?? .7, H = o.h ?? .6, col = o.color ?? 0x9fb3c8; g.H = H;
    g.ag = group([0, H - .03, -.04], g); pz(F.elipse(W / 2 - .02, .07), o.agua ?? 0x5ab4ff, [0, 0, 0], g.ag, { tinta: .012, papel: false }); det(F.elipse(W / 2 - .12, .03), 0xbfe6ff, [-.04, .01, .006], g.ag);
    pz(F.poly([[-W / 2, H], [W / 2, H], [W * .38, 0], [-W * .38, 0]]), col, [0, 0, .06], g, { tinta: .016, papel: .05 });
    det(F.rect(W * .96, .045, .01), osc(col, .8), [0, H - .03, .075], g); for (const y of [.18, .4]) det(F.rect(W * (.78 + y * .35), .03, .01), osc(col, .86), [0, y, .075], g);
    det(F.rect(.05, H * .7, .02), 0xe8f0f8, [-W * .26, H * .5, .076], g, .12);
    linea([[-W / 2 + .02, H - .02], [-W * .3, H + .3], [0, H + .38], [W * .3, H + .3], [W / 2 - .02, H - .02]], .018, 0x6c7684, g, -.06);
    g.bu = [0, 1, 2, 3, 4].map(i => { const b = det(F.circ(.035), 0xdff4ff, [(i - 2) * W * .17, H + .02, .02], g); b.f = i * .37; return b; });
    g.va = [0, 1, 2, 3].map(i => { const c = pz(F.nube(.22), 0xffffff, [0, 0, .1 + i * .01], g, { tinta: .01, papel: .03 }); c.f = i * .25; c.dx = (i - 1.5) * .14; return c; });
    g.fsss = (t, k) => { g.bu.forEach(b => { const q = (t * 3 + b.f) % 1; b.visible = k > .02; b.position.y = H + .02 + q * .1; b.scale.setScalar(Math.max(.001, k * (1 - q) * 1.2)); });
      g.va.forEach(c => { const q = (t * .9 + c.f) % 1; c.visible = k > .02; c.position.set(c.dx + Math.sin(t * 2 + c.f * 9) * .05, H + .1 + q * .9, c.position.z); c.scale.setScalar(Math.max(.001, k * (.5 + q * .9) * (q > .8 ? (1 - q) / .2 : 1))); }); };
    g.ola = (t, k) => { g.ag.position.y = H - .03 + Math.sin(t * 14) * .015 * k; g.ag.rotation.z = Math.sin(t * 11) * .06 * k; };
    g.fsss(0, 0); return g; }
  // PM.serieFila(pos, o, padre) (19-dic 13:30, foquito-serie): SERIE DE FOQUITOS GRANDES en fila para explicar circuitos en serie: cable verde
  //   que cuelga entre foco y foco, n focos (pera de vidrio de color sobre socket verde) que apuntan hacia arriba, cada uno con estado propio.
  //   o: {n 6, largo 2.4, curva .1, colores, s, clavija:true (clavija a la izquierda)}. g.on(i, k 0..1) prende/apaga el foco i (vidrio
  //   brillante + halo) · g.todos(k) · g.flojo(i, k): el foco se sale de su socket (sube y se ladea) · g.corriente(t, hasta 0..1, k):
  //   chispitas amarillas que corren por el cable desde la izquierda y desaparecen pasando "hasta" · g.u[i] = posición 0..1 del foco i en
  //   el cable · g.focos[i].x · g.update(t): titileo suave de los prendidos.
  function serieFila(pos, o = {}, parent = null) {
    const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const n = o.n ?? 6, L = o.largo ?? 2.4, cv = o.curva ?? .1, VE = 0x2f7d32, paso = L / n;
    const COL = o.colores ?? [0xff4b5c, 0xffd23d, 0x3dd6ff, 0x5ce06b, 0xff7ad9, 0xff9b3d], x0 = -L / 2 - .18, x1 = L / 2 + .12;
    const yc = x => -cv * Math.sin(Math.PI * ((x + L / 2) / paso - .5)) ** 2;
    const pts = []; for (let i = 0; i <= 140; i++) { const x = x0 + (x1 - x0) * i / 140; pts.push([x, yc(x)]); }
    det(tubo(pts, .05, .05, true), INK, [0, 0, 0], g); det(tubo(pts, .032, .032, true), VE, [0, 0, .002], g); det(tubo(pts, .12, .12, true), PAPEL, [0, 0, -.3], g);
    g.en = u => { const x = x0 + (x1 - x0) * u; return [x, yc(x)]; };
    if (o.clavija !== false) { const cl2 = group([x0 - .06, yc(x0), .02], g); pz(F.rect(.16, .11, .025), 0x3b3f55, [0, 0, 0], cl2, { tinta: .01, papel: .035 });
      for (const y of [-.028, .028]) pz(F.rect(.09, .02, .005), 0xc9cdd6, [-.11, y, -.004], cl2, { tinta: .006, papel: false }); g.clavija = cl2; }
    g.focos = []; g.u = [];
    for (let i = 0; i < n; i++) { const x = -L / 2 + (i + .5) * paso, c = COL[i % COL.length], f = group([x, 0, .03], g); f.x = x; g.u.push((x - x0) / (x1 - x0));
      pz(F.rect(.13, .15, .03), osc(VE, .85), [0, .07, 0], f, { tinta: .01, papel: .035 }); det(F.rect(.13, .02, 0), osc(VE, .6), [0, .1, .016], f);
      const b = f.b = group([0, .14, -.005], f); b.scale.x = .78;
      pz(F.gota(.42), mez(c, 0x3a3a4a, .7), [0, .2, 0], b, { tinta: .012, papel: .04 });
      f.luz = group([0, .2, .016], b); det(F.gota(.42), c, [0, 0, 0], f.luz); det(F.elipse(.03, .07), 0xffffff, [-.045, .06, .004], f.luz);
      f.halo = det(F.circ(.27), mez(c, 0xffffff, .55), [0, .02, -.2], f.luz); f.k = 0; f.i = i; g.focos.push(f); }
    g.on = (i, k) => { const f = g.focos[i]; f.k = k; f.luz.visible = k > .02; f.luz.scale.setScalar(Math.max(.001, .85 + .15 * k)); };
    g.todos = k => g.focos.forEach((f, i) => g.on(i, k));
    g.flojo = (i, k) => { const b = g.focos[i].b; b.position.y = .14 + k * .14; b.rotation.z = k * .32; };
    g.ch = Array.from({ length: 10 }, (_, j) => { const s = group([0, 0, .07], g); det(F.estrella(6, .07, .032), 0xffd23a, [0, 0, 0], s); det(F.circ(.028), 0xffffff, [0, 0, .003], s); s.f = j / 10; return s; });
    g.corriente = (t, hasta = 1, k = 1) => g.ch.forEach(s => { const u = (t * .32 + s.f) % 1, [x, y] = g.en(u); s.visible = k > .02 && u < hasta;
      s.position.set(x, y, .07); s.rotation.z = t * 4 + s.f * 6; s.scale.setScalar(Math.max(.001, k * (.8 + .25 * Math.sin(t * 12 + s.f * 9)))); });
    g.update = t => g.focos.forEach(f => { if (f.k > .02) f.halo.scale.setScalar(.9 + .12 * Math.sin(t * 5 + f.i * 1.7)); });
    g.todos(0); g.corriente(0, 0, 0); return g; }
  // PM.focoCorte(pos, o, padre) (19-dic 13:30): ACERCAMIENTO de UN foquito navideño "transparente" (base en pos, alto ≈ 2·s): vidrio azulito,
  //   socket verde con cable a los lados, dos patitas de alambre, FILAMENTO en espiral arriba y SHUNT (alambrito enrollado con recubrimiento
  //   gris) abajo, entre las patitas. g.prende(t, k) brillo del filamento · g.funde(k 0..1) el filamento se rompe a la mitad y sus mitades
  //   caen · g.chispazo(k) destello blanco del corto · g.puente(t, k) se quema el recubrimiento y el alambrito brilla amarillo ·
  //   g.corriente(t, ruta 0 filamento | 1 shunt, k): chispitas que suben por la patita izquierda, cruzan y bajan por la derecha.
  //   g.cable(x) → y del cable en x (local) para colgar más focos a los lados.
  function focoCorte(pos, o = {}, parent = null) {
    const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const VE = 0x2f7d32, AL = 0x8a8f9c, AM = 0xffd23a, px = .21, yF = 1.5, yS = 1.0, yB = .5;
    const cab = [[-3, .12], [-1.2, .14], [-.4, .16], [0, .18]], cab2 = cab.map(([x, y]) => [-x, y]).reverse();
    for (const c of [cab, cab2]) { det(tubo(c, .07, .07, true), INK, [0, 0, -.02], g); det(tubo(c, .05, .05, true), VE, [0, 0, -.018], g); }
    g.cable = x => .12 + .06 * (1 - Math.min(1, Math.abs(x) / 3));
    pz(F.gota(1.55), 0xc4e8fb, [0, yB + .74, -.04], g, { tinta: .02, papel: .07 }); det(F.gota(1.3), 0xe2f5ff, [0, yB + .76, -.03], g); det(F.elipse(.05, .24), 0xffffff, [-.3, yB + 1.05, -.02], g, -.25);
    pz(F.rect(.62, .52, .06), VE, [0, .26, 0], g, { tinta: .014, papel: .05 }); for (const y of [.18, .34]) det(F.rect(.6, .035, 0), osc(VE, .7), [0, y, .016], g);
    for (const sx of [-1, 1]) { linea([[sx * px, yB], [sx * px, yF]], .036, INK, g, .0); linea([[sx * px, yB], [sx * px, yF]], .022, AL, g, .002); }
    // filamento: dos mitades con pivote en cada patita
    const coil = (sx) => { const p = []; for (let i = 0; i <= 40; i++) { const u = i / 40; p.push([-sx * u * px, .06 * Math.sin(u * Math.PI * 7) + .07 * Math.sin(u * Math.PI / 2)]); } return p; };
    g.fil = [-1, 1].map(sx => { const h = group([sx * px, yF, .02], g); const p = coil(sx);
      linea(p, .04, INK, h, 0); h.os = linea(p, .024, 0x6a5040, h, .002); h.br = linea(p, .036, 0xffe94d, h, .004); h.sx = sx; return h; });
    g.halo = det(F.circ(.4), 0xfff3a0, [0, yF + .05, -.015], g);
    g.flash = group([0, yF + .06, .06], g); det(F.estrella(10, .32, .12), 0xffffff, [0, 0, 0], g.flash); det(F.estrella(8, .2, .08), AM, [0, 0, .003], g.flash);
    // shunt: alambrito enrollado + recubrimiento gris
    const sp = []; for (let i = 0; i <= 50; i++) { const u = i / 50; sp.push([-px + 2 * px * u, yS + .045 * Math.sin(u * Math.PI * 11)]); }
    linea(sp, .026, INK, g, .01); g.shOs = linea(sp, .016, 0xb87333, g, .012); g.shBr = linea(sp, .026, AM, g, .014);
    g.recub = pz(F.rect(.44, .14, .06), 0x8c8c9c, [0, yS, .03], g, { tinta: .01, papel: false });
    g.shHalo = det(F.circ(.2), 0xfff3a0, [0, yS, -.015], g);
    g.prende = (t, k) => { const on = k > .02; g.fil.forEach(h => { h.br.visible = on; }); g.halo.visible = on; g.halo.scale.setScalar(Math.max(.001, k * (.9 + .1 * Math.sin(t * 9)))); };
    g.funde = k => g.fil.forEach(h => { h.rotation.z = h.sx * k * .9; });
    g.chispazo = k => { g.flash.visible = k > .02; g.flash.scale.setScalar(Math.max(.001, k)); g.flash.rotation.z = k * .5; };
    g.puente = (t, k) => { g.recub.visible = k < .98; g.recub.scale.set(Math.max(.001, 1 - k * .4), Math.max(.001, 1 - k), 1); g.shBr.visible = k > .5; g.shHalo.visible = k > .5;
      g.shHalo.scale.setScalar(Math.max(.001, (k - .5) * 2 * (.9 + .1 * Math.sin(t * 9)))); };
    const rutas = [[[-px, yB - .1], [-px, yF], [px, yF], [px, yB - .1]], [[-px, yB - .1], [-px, yS], [px, yS], [px, yB - .1]]].map(r => { const d = [0];
      for (let i = 1; i < r.length; i++) d.push(d[i - 1] + Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1])); return { r, d }; });
    const enR = (R, u) => { const D = u * R.d[R.d.length - 1]; let i = 1; while (i < R.d.length - 1 && R.d[i] < D) i++; const q = (D - R.d[i - 1]) / (R.d[i] - R.d[i - 1]);
      return [R.r[i - 1][0] + (R.r[i][0] - R.r[i - 1][0]) * q, R.r[i - 1][1] + (R.r[i][1] - R.r[i - 1][1]) * q]; };
    g.ch = Array.from({ length: 7 }, (_, j) => { const s = group([0, 0, .08], g); det(F.estrella(6, .075, .034), AM, [0, 0, 0], s); det(F.circ(.03), 0xffffff, [0, 0, .003], s); s.f = j / 7; return s; });
    g.corriente = (t, ruta = 0, k = 1, hasta = 1) => g.ch.forEach(s => { const u = (t * .45 + s.f) % 1, [x, y] = enR(rutas[ruta], u); s.visible = k > .02 && u < hasta;
      s.position.set(x, y, .08); s.rotation.z = t * 4 + s.f * 5; s.scale.setScalar(Math.max(.001, k)); });
    g.prende(0, 0); g.funde(0); g.chispazo(0); g.puente(0, 0); g.corriente(0, 0, 0); return g; }
  // PM.pavo(pos, o, padre) (19-dic 18:00, Navidad Cósmica ep. 21): PAVO ASADO de cartulina en su charola (base en y = 0): cuerpo dorado con brillo,
  //   dos piernitas con hueso y papel picado en la punta, lechuga y uvas alrededor. Ancho ≈ 1.0 · s, alto ≈ .62 · s.
  //   g.update(t) piernitas que se mecen · g.vapor(t, k 0..1) rayitas de vapor que suben · g.cuerpo (grupo para pegarle letreros/lupa). o: {s, color}
  function pavo(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const DO = o.color ?? 0xc9782c;
    pz(F.elipse(.5, .09), 0xf4f6fb, [0, .07, -.02], g, { tinta: .014, papel: .05 }); det(F.elipse(.42, .055), 0xdfe5f0, [0, .08, -.004], g);
    for (const [x, c] of [[-.4, 0x5fbf3a], [-.32, 0x7fd65a], [.34, 0x5fbf3a], [.42, 0x7fd65a]]) pz(F.elipse(.09, .06), c, [x, .13, .0], g, { tinta: .01, papel: .02 });
    for (const [x, y] of [[-.36, .17], [-.29, .13], [.36, .17], [.3, .13], [.42, .12]]) pz(F.circ(.035), 0x9a3a8a, [x, y, .02], g, { tinta: .008, papel: false });
    g.cuerpo = group([0, .3, .03], g);
    pz(blob([[-.34, -.12], [-.36, .04], [-.24, .18], [0, .23], [.24, .18], [.36, .04], [.34, -.12], [0, -.16]]), DO, [0, 0, 0], g.cuerpo, { tinta: .016, papel: .05 });
    det(blob([[-.2, .06], [-.1, .16], [.08, .17], [.02, .1], [-.12, .03]]), 0xf0b060, [0, 0, .012], g.cuerpo);
    for (const x of [-.14, .02, .17]) det(F.arco(.07, .012, Math.PI * 1.2, Math.PI * 1.8), osc(DO, .78), [x, -.02, .012], g.cuerpo);
    g.piernas = [-1, 1].map(sx => { const b = group([sx * .27, .27, .06], g); b.r0 = sx * -.55; b.rotation.z = b.r0;
      pz(F.elipse(.13, .1), osc(DO, .9), [0, 0, 0], b, { tinta: .014, papel: .04 });
      pz(F.rect(.06, .16, .02), 0xfff3dc, [0, .16, -.01], b, { tinta: .01, papel: .02 });
      const fr = group([0, .27, .01], b); pz(F.estrella(8, .075, .045), 0xffffff, [0, 0, 0], fr, { tinta: .01, papel: false }); det(F.circ(.03), 0xff5b5b, [0, 0, .006], fr); b.fr = fr; return b; });
    g.vap = [-1, 0, 1].map(i => { const pts = []; for (let k = 0; k <= 12; k++) pts.push([Math.sin(k / 12 * Math.PI * 2) * .03, k / 12 * .28]);
      const w = group([i * .15, .58, .05], g); det(tubo(pts, .018, .018), 0xffffff, [0, 0, 0], w); w.i = i; w.visible = false; return w; });
    g.update = t => g.piernas.forEach((b, i) => { b.rotation.z = b.r0 + Math.sin(t * 2.2 + i * 2) * .05; b.fr.rotation.z = t * .8 * (i ? 1 : -1); });
    g.vapor = (t, k = 1) => g.vap.forEach(w => { const f = (t * .5 + (w.i + 1) / 3) % 1; w.visible = k > .02; w.position.y = .58 + f * .25; w.scale.setScalar(Math.max(.001, k * Math.sin(f * Math.PI))); });
    g.update(0); return g; }
  // PM.zzz(pos, o, padre): tres "Z" de cartulina (chica, mediana, grande) que salen de un punto y suben en diagonal flotando (sueño, cabecear).
  //   g.update(t, k 0..1): k = 0 las esconde. o: {s, color, dir (1 = hacia la derecha, -1 izquierda)}
  function zzz(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const col = o.color ?? 0x7b5cff, dir = o.dir ?? 1;
    const Z = [[-.5, .5], [.5, .5], [.5, .3], [-.12, -.3], [.5, -.3], [.5, -.5], [-.5, -.5], [-.5, -.3], [.12, .3], [-.5, .3]];
    g.zs = [0, 1, 2].map(i => { const z = group([0, 0, .02 * i], g); const r = .09 + i * .03; pz(F.poly(Z.map(([x, y]) => [x * r * 2, y * r * 2])), col, [0, 0, 0], z, { tinta: .012, papel: .03 });
      det(F.poly(Z.map(([x, y]) => [x * r * 1.2, y * r * 1.2])), 0xffffff, [0, 0, .012], z); z.i = i; return z; });
    g.update = (t, k = 1) => g.zs.forEach(z => { const f = (t * .42 + z.i / 3) % 1; z.visible = k > .02;
      z.position.set(dir * (f * .55 + Math.sin(t * 2.5 + z.i) * .05), f * .7, .02 * z.i); z.rotation.z = dir * (-.25 + Math.sin(t * 3 + z.i) * .15);
      z.scale.setScalar(Math.max(.001, k * (.55 + .45 * f) * Math.min(1, Math.sin(f * Math.PI) * 2.5))); });
    g.update(0, 0); return g; }
  // PM.mesaCena(pos, o, padre): MESA NAVIDEÑA de cartulina vista de frente: mantel rojo que cuelga con orilla blanca y nochebuenitas,
  //   tabla de madera arriba (superficie en y = g.top). Pon a un chibi DETRÁS (z menor) y se ve sentado a la mesa. o: {w 2.4, alto .62, color}
  function mesaCena(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 2.4, H = g.top = o.alto ?? .62, col = o.color ?? 0xd8283c;
    pz(F.rect(W, .08, .04), 0x8a5a2e, [0, H - .02, -.02], g, { tinta: .012, papel: .04 });
    pz(F.rect(W - .06, H * .78, .04), col, [0, H - H * .39 - .02, .02], g, { tinta: .016, papel: .05 });
    det(F.rect(W - .06, .06, .01), 0xffffff, [0, H - H * .78 + .01, .045], g);
    for (let i = 0; i < 5; i++) { const x = (i - 2) * (W - .5) / 4, f = group([x, H * .5, .05], g); det(F.estrella(5, .07, .03), 0xffffff, [0, 0, 0], f); det(F.circ(.018), 0xffc83d, [0, 0, .004], f); }
    for (const sx of [-1, 1]) pz(F.rect(.07, H * .25, .02), 0x7a4a1e, [sx * (W / 2 - .2), H * .12, -.03], g, { tinta: .01, papel: .03 });
    return g; }
  // PM.vasoCongela(pos, o, padre) (19-dic 21:30, agua caliente que se congela / efecto Mpemba): RECIPIENTE CON AGUA que se CONGELA, con carita.
  //   Base en pos (y = 0), boca en y = g.H. o.forma: 'vaso' (vidrio, default), 'charola' (bajita y ancha: al congelarse salen cubitos en
  //   cuadrícula) o 'tazon' (tazón de color o.color con mezcla color o.agua). o.temp: 'fria' (agua azul) | 'caliente' (agua rojiza).
  //   g.nivel(k 0..1): sube/baja el agua (para evaporarse o llenarse). g.congela(k 0..1): el hielo crece de abajo hacia arriba (blanco azulado
  //   con grietitas). g.brilla(t, k): destellos de "ya es hielo". g.vapor(t, k): vapor que sube del agua. g.cara(e): 'feliz'|'sorpresa'|'frio'
  //   (o.cara !== false); g.parpa(t, fase). o: {w, h, agua, color}
  function vasoCongela(pos, o = {}, parent = null) {
    const g = group(pos, parent), fo = o.forma ?? 'vaso', ch = fo === 'charola', tz = fo === 'tazon';
    const W = g.W = o.w ?? (ch ? 1.0 : tz ? .7 : .42), H = g.H = o.h ?? (ch ? .22 : tz ? .38 : .62), wb = ch ? W * .46 : tz ? W * .3 : W * .38;
    const AG = o.agua ?? (o.temp === 'caliente' ? 0xff8a6a : 0x5ab4ff), HI = 0xdff4ff;
    const forma = (a, b, y0, y1) => F.poly([[-b, y0], [b, y0], [a, y1], [-a, y1]]);
    const cuerpo = tz ? F.poly(Array.from({ length: 17 }, (_, i) => { const a = Math.PI * i / 16; return [-Math.cos(a) * W / 2, H - Math.sin(a) * H]; }).map(([x, y], i) => [x * (1 - .25 * (1 - y / H) * 0), y])) : forma(W / 2, wb, 0, H);
    const fondo = tz ? .0 : .05, LH = H - fondo - (tz ? .02 : .05);
    // agua (escala en y desde el fondo) y hielo encima
    g.liq = group([0, fondo, tz ? .03 : .014], g);
    if (tz) { g.sup = pz(F.elipse(W / 2 - .04, .07), AG, [0, H - .02, 0], g, { tinta: .012, papel: false }); g.sup.position.z = -.02;
      g.supH = det(F.elipse(W / 2 - .06, .055), HI, [0, H - .02, -.005], g); }
    else { det(forma(W / 2 - .03, wb - .02, 0, LH), AG, [0, 0, 0], g.liq); det(F.rect(W - .09, .03, .01), mez(AG, 0xffffff, .45), [0, LH - .015, .002], g.liq); }
    if (!tz) pz(cuerpo, 0xe6f6ff, [0, 0, 0], g, { tinta: .016, papel: .05 });
    else pz(cuerpo, o.color ?? 0xff9a2a, [0, 0, .02], g, { tinta: .016, papel: .05 });
    if (!tz) { // el vidrio queda detrás; el agua se ve "dentro" (z mayor) y un brillo vertical encima
      g.liq.position.z = .016; det(F.rect(.035, H * .6, .01), 0xffffff, [-W * .3, H * .5, .03], g, ch ? 0 : .08); }
    else for (let i = 0; i < 6; i++) det(F.circ(.025), 0xffffff, [(i - 2.5) * W * .13, H * .45 + Math.sin(i) * .03, .035], g);
    g.hi = group([0, fondo, .022], g);
    if (!tz) { det(forma(W / 2 - .03, wb - .02, 0, LH), ch ? 0x9fd8f8 : HI, [0, 0, 0], g.hi);
      if (ch) { const n = 4; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (W - .14) / n; pz(F.rect((W - .14) / n - .05, LH - .05, .02), 0xf7fdff, [x, LH / 2, .004], g.hi, { tinta: .01, papel: false }); det(F.rect(.025, (LH - .05) * .6, .01), 0xffffff, [x - (W - .14) / n * .25, LH / 2, .02], g.hi); } }
      else { det(tubo([[-W * .25, LH * .8], [-W * .02, LH * .55], [-W * .12, LH * .3], [W * .18, LH * .12]], .012, .006), 0x7cc4f0, [0, 0, .006], g.hi);
        det(tubo([[W * .22, LH * .75], [W * .05, LH * .6]], .01, .005), 0x7cc4f0, [0, 0, .006], g.hi); } }
    g.bri = group([0, H * .6, .05], g); for (const [x, y, s] of [[-W * .42, H * .5, 1], [W * .45, H * .25, .8], [W * .1, H * .85, .7]]) det(F.estrella(4, .08 * s, .025 * s), 0xffffff, [x, y, 0], g.bri);
    const sv = Math.max(1, W / .42); g.va = [0, 1, 2].map(i => { const v = pz(tubo([[0, 0], [.05 * sv, .1 * sv], [-.04 * sv, .2 * sv], [.04 * sv, .32 * sv]], .04 * sv, .028 * sv), 0xffffff, [(i - 1) * W * .25, 0, .06], g, { tinta: .01, papel: false }); v.f = i * .33; return v; });
    // carita
    if (o.cara !== false) { const cy = ch ? H * .5 : tz ? H * .5 : H * .42, cz = .045, ex = ch ? .11 : .07;
      g.ojos = [-ex, ex].map(x => det(F.elipse(.026, .036), 0x2a1f2e, [x, cy, cz], g)); g.ojos.forEach(e => det(F.circ(.009), 0xffffff, [-.008, .012, .002], e));
      g.bocas = { feliz: det(F.arco(.035, .012, Math.PI * 1.15, Math.PI * 1.85), 0x2a1f2e, [0, cy - .055, cz], g), sorpresa: det(F.elipse(.022, .03), 0x2a1f2e, [0, cy - .07, cz], g),
        frio: det(F.rect(.06, .014, .006), 0x2a1f2e, [0, cy - .06, cz], g) };
      g.chap = [-1, 1].map(s => det(F.elipse(.03, .018), 0xff9aa8, [s * (ex + .05), cy - .04, cz], g)); }
    let niv = 1, kc = 0;
    const pon = () => { g.liq.scale.y = Math.max(.001, niv); g.liq.visible = niv > .01; if (g.sup) { g.sup.position.y = fondo + (H - .02 - fondo) * niv; g.supH.position.y = g.sup.position.y; }
      g.hi.visible = kc > .02 && !tz; g.hi.scale.y = Math.max(.001, kc * niv); if (g.supH) { g.supH.visible = kc > .02; g.supH.scale.setScalar(Math.max(.001, kc)); } };
    g.nivel = k => { niv = Math.max(0, Math.min(1, k)); pon(); };
    g.congela = k => { kc = Math.max(0, Math.min(1, k)); pon(); };
    g.brilla = (t, k) => { g.bri.visible = k > .02; g.bri.children.forEach((b, i) => { b.scale.setScalar(Math.max(.001, k * (.6 + .5 * Math.abs(Math.sin(t * 5 + i * 2))))); b.rotation.z = t * 2 + i; }); };
    g.vapor = (t, k) => g.va.forEach(v => { const q = (t * .7 + v.f) % 1; v.visible = k > .02; v.position.y = fondo + LH * niv + .04 + q * .45; v.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI) * 1.1)); v.position.x = (g.va.indexOf(v) - 1) * W * .25 + Math.sin(t * 3 + v.f * 7) * .03; });
    g.cara = e => { if (!g.bocas) return; for (const k in g.bocas) g.bocas[k].visible = k === e; };
    g.parpa = (t, f = 0) => (g.ojos ?? []).forEach(e => e.scale.y = ((t + f) % 3.1) < .1 ? .15 : 1);
    g.nivel(1); g.congela(0); g.brilla(0, 0); g.vapor(0, 0); g.cara('feliz'); return g; }
  // PM.cronometro(pos, o, padre) (19-dic 21:30): CRONÓMETRO de cartulina de carrera: carátula blanca con 12 rayitas, aro de color, botón
  //   arriba y manecilla roja. g.update(t, vel): manecilla en el ángulo t·vel vueltas (sin estado: para detenerla pasa un t congelado); g.clic(k 0..1) hunde el botón.
  //   o: {r .32, color 0x3d9bff}
  function cronometro(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.r ?? .32, col = o.color ?? 0x3d9bff;
    g.bo = group([0, R + .02, -.02], g); pz(F.rect(.1, .1, .02), osc(col, .8), [0, .04, 0], g.bo, { tinta: .012, papel: .04 }); pz(F.rect(.2, .06, .02), col, [0, .11, 0], g.bo, { tinta: .012, papel: .04 });
    pz(F.rect(.07, .07, .02), osc(col, .8), [R * .78, R * .78, -.03], g, { tinta: .012, papel: .04, rot: -.78 });
    pz(F.circ(R), col, [0, 0, 0], g, { tinta: .016, papel: .06 }); det(F.circ(R * .84), 0xffffff, [0, 0, .016], g);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, l = i % 3 ? .04 : .07; linea([[Math.sin(a) * R * .78, Math.cos(a) * R * .78], [Math.sin(a) * (R * .78 - l), Math.cos(a) * (R * .78 - l)]], .012, 0x2a1f2e, g, .02); }
    g.ma = group([0, 0, .03], g); linea([[0, -R * .12], [0, R * .66]], .02, 0xff4d5e, g.ma, 0); det(F.circ(.035), 0x2a1f2e, [0, 0, .035], g);
    g.update = (t, vel = 1) => { g.ma.rotation.z = -t * vel * Math.PI * 2; };
    g.clic = k => g.bo.position.y = R + .02 - .04 * Math.max(0, Math.min(1, k));
    return g; }
  // PM.hojaAluminio(pos, o, padre) (20-dic 13:30, lado brillante del aluminio): HOJA DE PAPEL ALUMINIO de cartulina con orillas arrugaditas.
  //   Cara BRILLANTE (plateado claro con franjas de brillo que corren y destellos) y cara OPACA (gris mate con granito y arrugas).
  //   g.voltea(f): f = 0 brillante, 1 opaca (2 otra vez brillante…): gira como tarjeta (scale.x) y cambia de cara a la mitad.
  //   g.update(t, k 0..1) anima el brillo (k = 0 lo apaga). g.hoja = grupo que gira. o: {w .9, h .6, s}
  function hojaAluminio(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .9, H = o.h ?? .6, n = 10; g.scale.setScalar(o.s ?? 1);
    const b = []; for (let i = 0; i < n; i++) b.push([-W / 2 + W * i / n, -H / 2 + (i % 2 ? .012 : -.008)]); for (let i = 0; i < n; i++) b.push([W / 2 + (i % 2 ? .012 : -.008), -H / 2 + H * i / n]);
    for (let i = 0; i < n; i++) b.push([W / 2 - W * i / n, H / 2 + (i % 2 ? -.01 : .01)]); for (let i = 0; i < n; i++) b.push([-W / 2 + (i % 2 ? -.01 : .012), H / 2 - H * i / n]);
    g.hoja = group([0, 0, 0], g); g.bri = group([0, 0, 0], g.hoja); g.mat = group([0, 0, 0], g.hoja);
    pz(F.poly(b), 0xe3e8ef, [0, 0, 0], g.bri, { tinta: .014, papel: .05 }); det(F.rect(W * .86, H * .8, .02), 0xf2f5f9, [0, 0, .013], g.bri);
    g.fr = [[.075, 0], [.03, .5]].map(([w, f0]) => { const h2 = H * .4; const r = det(F.poly([[-w / 2 - .07, -h2], [w / 2 - .07, -h2], [w / 2 + .07, h2], [-w / 2 + .07, h2]]), 0xffffff, [0, 0, .02], g.bri); r.f0 = f0; return r; });
    g.de = [[-W * .3, H * .22], [W * .32, -H * .18], [W * .12, H * .3]].map(([x, y], i) => { const e = det(F.estrella(4, .075, .02), 0xffffff, [x, y, .03], g.bri); e.i = i; return e; });
    pz(F.poly(b), 0xa9aeb7, [0, 0, 0], g.mat, { tinta: .014, papel: .05 });
    for (let i = 0; i < 26; i++) { const x = (((i * 37) % 23) / 23 - .5) * W * .85, y = (((i * 53) % 19) / 19 - .5) * H * .8; det(F.circ(.011), 0x8f96a0, [x, y, .014], g.mat); }
    for (const pts of [[[-W * .35, -H * .1], [-W * .1, H * .05], [W * .05, -H * .05]], [[W * .1, H * .25], [W * .3, H * .1]], [[-W * .2, -H * .32], [W * .15, -H * .25]]]) linea(pts, .008, 0x969ca6, g.mat, .015);
    g.voltea = f => { const c = Math.cos(f * Math.PI); g.hoja.scale.x = Math.max(.02, Math.abs(c)); g.bri.visible = c >= 0; g.mat.visible = c < 0; };
    g.update = (t, k = 1) => { g.fr.forEach(r => { const q = (t * .45 + r.f0) % 1; r.position.x = -W / 2 + .15 + q * (W - .3); r.scale.set(Math.max(.001, k * Math.sin(q * Math.PI)), 1, 1); r.visible = k > .02; });
      g.de.forEach(e => { const q = Math.max(0, Math.sin(t * 3.2 + e.i * 2.1)); e.scale.setScalar(Math.max(.001, k * q)); e.rotation.z = t * 1.5; e.visible = k * q > .02; }); };
    g.voltea(0); g.update(0); return g; }
  // PM.rodillos(pos, o, padre) (20-dic 13:30): LAMINADORA de cartulina vista de lado: dos RODILLOS pulidos (uno arriba y otro abajo, giran)
  //   en un marco; DOS HOJAS juntas entran por la izquierda (gris parejo, rayitas que avanzan), pasan por en medio y a la derecha SE SEPARAN:
  //   la de arriba con su cara de arriba BRILLANTE (la que tocó el rodillo) y la de abajo con su cara de abajo brillante; las caras que se
  //   tocaban quedan OPACAS (por dentro). El ORIGEN es el punto entre los rodillos. g.update(t, v .5, k 0..1 separa). g.R = radio.
  //   g.puntos: {brillo: [x, y] de la cara brillante de arriba, opaco: [x, y] entre las hojas} (locales, para flechas/letreros). o: {R .4, L 1.45, s, marco, grosor .03 (de cada capa)}
  function rodillos(pos, o = {}, parent = null) { const g = group(pos, parent), R = g.R = o.R ?? .4, L = o.L ?? 1.45, th = o.grosor ?? .03, gap = th * 2, a = .26; g.scale.setScalar(o.s ?? 1);
    if (o.marco !== false) { pz(F.rect(R * 2.7, R * 4.9, .12), o.marco ?? 0x5b8cff, [0, 0, -.25], g, { tinta: .016, papel: .05 });
      for (const sy of [-1, 1]) det(F.circ(.05), 0xffffff, [-R * 1.1, sy * R * 2.2, -.23], g), det(F.circ(.05), 0xffffff, [R * 1.1, sy * R * 2.2, -.23], g); }
    const tira = (x0, x1, y, h, c, par) => pz(F.rect(x1 - x0, h, .008), c, [(x0 + x1) / 2, y, 0], par, { tinta: .008, papel: false });
    const ent = group([0, 0, -.08], g); tira(-L, 0, th, th * 1.85, 0xc6cbd3, ent); tira(-L, 0, -th, th * 1.85, 0xbcc2ca, ent);
    g.mk = []; for (let i = 0; i < 6; i++) for (const sy of [-1, 1]) { const m = det(F.rect(th * 1.6, th * .7, .005), 0x9aa1ab, [0, sy * th, .012], ent); m.f = i / 6; g.mk.push(m); }
    const sal = sy => { const s2 = group([0, 0, -.08], g); tira(0, L, sy * th * 1.55, th * 1.05, 0xf6f8fb, s2); tira(0, L, sy * th * .5, th, 0x8f959e, s2);
      s2.de = []; for (let i = 0; i < 3; i++) { const e = det(F.estrella(4, th * 1.2, th * .4), 0xffffff, [0, sy * th * 1.6, .016], s2); e.f = i / 3; s2.de.push(e); }
      for (let i = 0; i < 9; i++) det(F.circ(th * .25), 0x767c85, [i * L / 9 + .05, sy * th * .5, .012], s2); return s2; };
    g.arr = sal(1); g.aba = sal(-1);
    g.rod = [1, -1].map(sy => { const r = group([0, sy * (R + gap), 0], g); r.sy = sy; pz(F.circ(R), 0xa9b1bc, [0, 0, 0], r, { tinta: .016, papel: .05 });
      r.giro = group([0, 0, .013], r); det(F.circ(R * .84), 0xd3d9e1, [0, 0, 0], r.giro);
      for (let i = 0; i < 3; i++) det(F.rect(R * 1.4, .035, .01), 0xb7bec8, [0, 0, .004], r.giro, i * Math.PI / 3);
      det(F.circ(R * .18), 0x6b7280, [0, 0, .01], r.giro); det(F.circ(R * .07), 0xe3e8ef, [0, 0, .014], r.giro);
      det(F.arco(R * .7, .045, 1.9, 2.8), 0xffffff, [0, 0, .03], r); det(F.estrella(4, .07, .02), 0xffffff, [-R * .45, R * .45, .035], r); return r; });
    g.puntos = { brillo: [L * .7 * Math.cos(a), L * .7 * Math.sin(a) + th * 2], opaco: [L * .75, 0] };
    g.update = (t, v = .5, k = 1) => { const d = t * v; g.rod.forEach(r => r.giro.rotation.z = r.sy * -d / R);
      g.mk.forEach(m => m.position.x = -L + .05 + ((m.f + d / L) % 1) * (L - .1));
      [g.arr, g.aba].forEach((s2, j) => { s2.rotation.z = (j ? -a : a) * k; s2.de.forEach(e => { const q = (e.f + d / L) % 1; e.position.x = .1 + q * (L - .2); e.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI))); e.rotation.z = t * 2; }); }); };
    g.update(0); return g; }
  // PM.rolloAlu(pos, o, padre): ROLLO GIGANTE de aluminio de cartulina visto de lado (espiral plateada con tubo de cartón al centro) y la hoja
  //   que se desenrolla hacia +x hasta el piso. g.update(t) gira la espiral y corre el destello de la hoja. o: {R .55, s, hoja 1.2 (largo)}
  function rolloAlu(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.R ?? .55, Lh = o.hoja ?? 1.2; g.scale.setScalar(o.s ?? 1);
    pz(F.rect(Lh, .05, .01), 0xdfe4ea, [Lh / 2, -R + .025, -.05], g, { tinta: .01, papel: .03 });
    g.dh = det(F.rect(.08, .03, .01), 0xffffff, [0, -R + .03, -.03], g);
    pz(F.circ(R), 0xcfd5dd, [0, 0, 0], g, { tinta: .016, papel: .06 }); g.esp = group([0, 0, .013], g);
    const pts = []; for (let k = 0; k <= 80; k++) { const an = k / 80 * Math.PI * 7, rr = R * .3 + (R * .62) * k / 80; pts.push([Math.cos(an) * rr, Math.sin(an) * rr]); }
    det(tubo(pts, .012, .012), 0x9ea5af, [0, 0, 0], g.esp);
    det(F.arco(R * .8, .05, 1.9, 2.8), 0xffffff, [0, 0, .03], g); pz(F.circ(R * .28), 0xc8a06a, [0, 0, .035], g, { tinta: .012, papel: false }); det(F.circ(R * .16), 0x6b4a2a, [0, 0, .05], g);
    g.update = t => { g.esp.rotation.z = -t * .8; g.dh.position.x = ((t * .5) % 1) * (Lh - .1) + .05; }; g.update(0); return g; }

  // PM.gorroSanta(pos, o, padre) (20-dic 18:00, Navidad Cósmica ep. 22): GORRO DE SANTA de cartulina (cono rojo doblado hacia un lado, orilla
  //   blanca afelpada y pompón). Sobre un chibi: PM.gorroSanta([0, 0, .06], {}, p.head). o: {color, lado (1 = punta a la derecha)}. g.punta (gira para mecerla)
  function gorroSanta(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xe8283c, sx = o.lado ?? 1;
    g.punta = group([sx * .2, .72, -.02], g); g.punta.r0 = 0;
    pz(blob([[-sx * .14, .06], [sx * .1, .18], [sx * .34, .02], [sx * .5, -.16], [sx * .38, -.12], [sx * .1, -.08]]), col, [0, 0, 0], g.punta, { tinta: .014, papel: .05 });
    pz(F.circ(.11), 0xfffdf6, [sx * .48, -.18, .02], g.punta, { tinta: .012, papel: .05 });
    pz(blob([[-.54, .3], [-.42, .55], [-.18, .74], [.1, .8], [.3, .74], [.46, .55], [.54, .3]]), col, [0, 0, 0], g, { tinta: .016, papel: .06 });
    det(blob([[.18, .74], [.38, .62], [.5, .36], [.36, .5]]), osc(col, .82), [0, 0, .014], g);
    linea([[-.32, .58], [-.12, .7], [.06, .73]], .024, mez(col, 0xffffff, .4), g, .018);
    const d = pz(F.rect(1.18, .2, .06), 0xfffdf6, [0, .3, .03], g, { tinta: .014, papel: .05 });
    for (let x = -.5; x <= .5 + 1e-6; x += .125) det(F.circ(.05), 0xeee6d8, [x, Math.sin(x * 20) * .03, .016], d);
    return g; }

  // PM.trineo(pos, o) (20-dic 18:00): TRINEO DE SANTA de cartulina visto de lado (mira a +x): caja roja con respaldo enroscado y filete dorado,
  //   patines dorados, costal café con regalos. g.asiento: grupo detrás del frente para sentar un chibi (escala ≈ .42, y ≈ -.12) que queda tapado de la cintura.
  //   o: {s, renos:n (0..2, renos chibi jalando, con gorro), color}. g.update(t, vel 0..1): renos galopan, el trineo se mece y salen LÍNEAS DE VELOCIDAD;
  //   g.calor(k 0..1): se pone al rojo vivo con FUEGO y ESTELA como estrella fugaz (g.titila(t) anima el fuego); g.renos = [renos] (r.boca('abierta') = susto).
  function trineo(pos, o = {}) { const g = group(pos); g.scale.setScalar(o.s ?? 1); const RO = o.color ?? 0xe8283c, OR = 0xffc83d;
    // fuego y estela (detrás de todo)
    g.estela = group([-.2, .02, -.3], g);
    pz(F.poly([[0, .42], [-1.2, .2], [-2.4, 0], [-1.2, -.25], [0, -.42]]), 0xff8a3d, [0, 0, 0], g.estela, { tinta: .014, papel: .05 });
    det(F.poly([[0, .26], [-1.1, .1], [-1.9, 0], [-1.1, -.12], [0, -.26]]), 0xffe08a, [0, 0, .016], g.estela);
    g.fuego = group([0, .02, -.26], g); pz(F.estrella(13, .95, .72), 0xff6a2d, [0, 0, 0], g.fuego, { tinta: .014, papel: .05 }); det(F.estrella(13, .78, .62), 0xffc83d, [0, 0, .016], g.fuego);
    // líneas de velocidad
    g.lineas = group([-1.05, 0, -.2], g); g.lineas.items = [[.25, .26], [-.05, .5], [-.3, .42], [.05, .36]].map(([y, L], i) => { const l = pz(F.rect(L, .045, .01), 0xffffff, [-i * .12, y - .1, 0], g.lineas, { tinta: false, papel: false }); l.x0 = -i * .12; return l; });
    // costal con regalos
    const co = group([-.5, .14, -.12], g);
    for (const [x, y, w, h, c] of [[-.12, .42, .26, .22, 0x2ec4a6], [.12, .46, .22, .26, 0x5b8cff], [0, .56, .2, .18, 0xffc83d]]) caja([x, y, -.02], w, h, c, co);
    pz(blob([[-.34, -.1], [-.38, .2], [-.26, .42], [.24, .44], [.36, .2], [.32, -.1]]), 0xb07a46, [0, 0, 0], co, { tinta: .014, papel: .06 });
    linea([[-.24, .4], [.22, .42]], .03, 0x7a4f2a, co);
    g.asiento = group([.05, -.12, -.06], g);
    // patines
    for (const x of [-.45, .3]) pz(F.rect(.06, .16, .02), OR, [x, -.27, .04], g, { tinta: .008, papel: .03 });
    pz(tubo([[-.82, -.35], [.5, -.35], [.7, -.3], [.8, -.16], [.72, -.04], [.62, -.08]], .055, .055), OR, [0, 0, .05], g, { tinta: .01, papel: .04 });
    // caja del trineo
    const cu = g.cuerpo = group([0, 0, .1], g);
    pz(blob([[-.84, -.2], [.46, -.2], [.62, -.06], [.66, .16], [.56, .22], [.44, .1], [-.5, .1], [-.62, .42], [-.8, .52], [-.95, .42], [-.9, .1]]), RO, [0, 0, 0], cu, { tinta: .016, papel: .06 });
    det(blob([[-.8, -.18], [.44, -.18], [.56, -.06], [-.74, -.1]]), osc(RO, .82), [0, 0, .014], cu);
    linea([[-.5, .06], [.42, .06]], .035, OR, cu); linea([[-.78, -.12], [.4, -.12]], .025, OR, cu);
    pz(F.arco(.08, .03, 0, Math.PI * 1.6), OR, [-.83, .4, .02], cu, { tinta: .008, papel: false }); pz(F.arco(.06, .025, Math.PI, Math.PI * 2.6), OR, [.58, .14, .02], cu, { tinta: .008, papel: false });
    det(F.estrella(5, .07, .03), OR, [-.18, -.03, .02], cu);
    // brillo al rojo vivo (encima del cuerpo, transparente)
    const br = det(blob([[-.84, -.2], [.46, -.2], [.62, -.06], [.66, .16], [.56, .22], [.44, .1], [-.5, .1], [-.62, .42], [-.8, .52], [-.95, .42], [-.9, .1]]), 0xffa040, [0, 0, .04], cu);
    br.children[0].material = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0 });
    // renos
    g.renos = []; for (let i = 0; i < (o.renos ?? 0); i++) { const r = reno([.98 + i * .72, -.36, -.04 - i * .02], { escala: .34, gorro: true });
      r.children.filter(c => c.geometry && c.geometry.type === 'CircleGeometry').forEach(c => r.remove(c)); g.add(r); r.position.set(.98 + i * .72, -.36, -.04 - i * .02); g.renos.push(r);
      linea([[.62 + i * .72, .02], [.98 + i * .72 + .12, .3]], .018, 0x7a4f2a, g, -.06); }
    g.update = (t, vel = 0) => { g.renos.forEach((r, i) => { const a = t * (6 + 6 * vel) + i * 1.7; r.patas?.forEach((p, j) => p.rotation.z = Math.sin(a + j * 1.6) * (.15 + .35 * vel)); r.head.rotation.z = Math.sin(a * .5) * .06; r.position.y = -.36 + Math.abs(Math.sin(a * .5)) * .04; });
      cu.rotation.z = Math.sin(t * 3) * .02 * (1 + vel); g.lineas.visible = vel > .02;
      g.lineas.items.forEach((l, i) => { const k = (t * 2.2 * (.5 + vel) + i * .27) % 1; l.position.x = l.x0 - k * .5; l.scale.x = Math.max(.001, vel * (1 - k * .6)); }); };
    g.calor = (k = 0) => { const a = Math.max(.001, k); g.fuego.scale.setScalar(a); g.estela.scale.set(a, Math.max(.001, .4 + .6 * k), 1); g.fuego.visible = g.estela.visible = k > .01;
      br.children[0].material.opacity = .6 * k; br.visible = k > .01; };
    g.titila = t => { g.fuego.rotation.z = t * 4; g.fuego.children.forEach((c, i) => c.scale.setScalar(1 + Math.sin(t * 20 + i) * .05)); g.estela.scale.y *= 1; };
    g.calor(0); g.update(0, 0); return g; }

  // PM.tierraNoche(pos, r, o) (20-dic 18:00): TIERRA vista DESDE ARRIBA DEL POLO NORTE con su MITAD DE NOCHE: los continentes giran
  //   (g.update(t, vel)) y la sombra (lado contrario al Sol) se queda quieta, con lucecitas de ciudades del lado de noche. Sirve para husos
  //   horarios, día y noche, "persiguiendo la noche". o: {ladoSol: 1 (Sol a la derecha) | -1}. g.puntoNoche(ang) → [x, y] sobre la orilla (en la medianoche si ang = 0).
  function tierraNoche(pos, r = .8, o = {}) { const g = tierra(pos, r), ls = o.ladoSol ?? 1;
    const pts = []; for (let i = 0; i <= 24; i++) { const a = Math.PI / 2 + i / 24 * Math.PI; pts.push([Math.cos(a) * r * 1.02 * ls, Math.sin(a) * r * 1.02]); }
    const so = det(F.poly(pts), 0x141a4a, [0, 0, .07], g); so.children[0].material = new THREE.MeshBasicMaterial({ color: 0x141a4a, transparent: true, opacity: .72 });
    g.luces = group([0, 0, .03], g.mapa); for (const [x, y] of [[-.42, .38], [-.3, .25], [.38, .14], [.28, .02], [-.12, -.4], [-.02, -.5], [.55, -.42]]) det(F.circ(r * .035), 0xffe08a, [x * r, y * r, 0], g.luces);
    det(F.rect(.025, r * 2.04, .01), 0x0e123a, [0, 0, .075], g);
    g.puntoNoche = (ang = 0, d = r * 1.25) => [-ls * Math.cos(ang) * d, Math.sin(ang) * d];
    g.update = (t, vel = .5) => { const a = g.mapa.rotation.z = t * vel; g.luces.children.forEach(c => { const x = c.position.x * Math.cos(a) - c.position.y * Math.sin(a); c.visible = x * ls < -r * .05; }); }; return g; }

  // PM.mandarina(pos, o, padre) (20-dic 21:30, aceite de la cáscara): MANDARINA de cartulina vista de frente: cáscara naranja con PUNTITOS
  //   (glándulas de aceite), brillo y ramita con hojita. g.pela(k 0..1): la TAPA de cáscara (mitad de arriba) se dobla y se levanta hacia la
  //   derecha y deja ver los GAJOS (pulpa clara con rayitas blancas); con k = 0 es la mandarina entera. g.salpica(t, t0, o2): al t0 sale un
  //   CHISGUETE de gotitas de aceite brillantes (abanico hacia o2.dir rad, default 2.2 = arriba-izquierda; o2.de = [x, y] origen, default la
  //   orilla de arriba; o2.n ≤ 12; o2.vel) que caen con gravedad y se desvanecen en ~1 s. g.puntos(k 0..1): los puntitos crecen y brillan.
  //   g.cara(e 'feliz'|'abierta'|'apretada') y g.head.ojos (A.parpadea) si o.cara. o: {r .3, color 0xff8a1a, pulpa, cara false, gota 1 (tamaño de las gotitas)}.
  //   Sirve para mandarina, naranja o cualquier cítrico entero que se pela (cambia o.color).
  function mandarina(pos, o = {}, parent = null) { const g = group(pos, parent), r = o.r ?? .3, col = o.color ?? 0xff8a1a, ry = r * .92, PU = o.pulpa ?? 0xffb347;
    const c01 = x => Math.min(1, Math.max(0, x)), GL = mez(col, 0xffd23d, .45);
    const media = (rx, rr, n = 18) => F.poly(Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI; return [Math.cos(a) * rx, Math.sin(a) * rr]; }));
    const hoja = par => { const h = group([0, ry * .96, .01], par); pz(F.rect(.035 * r / .3, .09 * r / .3, .01), 0x7a5232, [0, .03 * r / .3, -.01], h, { tinta: .008, papel: false });
      const l = pz(F.elipse(.09 * r / .3, .04 * r / .3), 0x3fae55, [.09 * r / .3, .07 * r / .3, 0], h, { tinta: .01, papel: .03 }); l.rotation.z = .5; return h; };
    // cáscara entera (cuerpo)
    pz(F.elipse(r, ry), col, [0, 0, 0], g, { tinta: .016, papel: .05 });
    det(F.elipse(r * .62, ry * .55), osc(col, .93), [r * .22, -ry * .28, .003], g);
    let sm = o.semilla ?? 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const pts = []; for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * .82; pts.push([Math.cos(a) * d * r, Math.sin(a) * d * ry]); }
    g.dots = pts.map(([x, y]) => det(F.circ(r * (.035 + rnd() * .02)), y > 0 ? osc(col, .86) : osc(col, .84), [x, y, y > 0 ? .005 : .02], g));
    const brillo = det(F.elipse(r * .16, r * .08), 0xffffff, [-r * .45, ry * .42, .024], g, .6);
    const hojaE = hoja(g);
    // gajos (se ven al pelar)
    const pul = group([0, 0, .012], g); pz(media(r * .93, ry * .9), PU, [0, 0, 0], pul, { tinta: .01, papel: .03 });
    for (let i = 1; i < 6; i++) det(F.rect(r * .035, ry * .82, 0), 0xfff3d6, [Math.cos(i / 6 * Math.PI) * r * .42, Math.sin(i / 6 * Math.PI) * ry * .42, .012], pul, i / 6 * Math.PI - Math.PI / 2);
    det(media(r * .22, ry * .12), 0xfff3d6, [0, 0, .014], pul);
    // tapa de cáscara (bisagra en la orilla derecha)
    const bis = g.tapa = group([r, 0, .03], g), tp = group([-r, 0, 0], bis);
    pz(media(r, ry), col, [0, 0, 0], tp, { tinta: .016, papel: .05 });
    pz(media(r * .9, ry * .86), mez(col, 0xffffff, .55), [0, 0, -.006], tp, { tinta: false, papel: false });   // por dentro (blanco) se asoma de canto
    pts.filter(([, y]) => y > .02).forEach(([x, y]) => det(F.circ(r * .042), osc(col, .86), [x, y, .016], tp));
    det(F.elipse(r * .16, r * .08), 0xffffff, [-r * .45, ry * .42, .02], tp, .6); hoja(tp);
    g.pela = k => { k = c01(k); const on = k > .01; pul.visible = bis.visible = on; hojaE.visible = brillo.visible = !on;
      g.dots.forEach((d, i) => { if (pts[i][1] > 0) d.visible = !on; }); bis.rotation.z = -k * 1.75; tp.scale.y = 1 - .25 * Math.sin(k * Math.PI); };
    g.puntos = k => { k = c01(k); g.dots.forEach((d, i) => { d.scale.setScalar(1 + 1.3 * k); d.position.z = pts[i][1] > 0 ? .005 : .02 + .01 * k; }); };
    // gotitas de aceite
    const gc = group([0, 0, .06], g);
    g.gotas = Array.from({ length: Math.min(12, o.n ?? 12) }, (_, i) => { const d = group([0, 0, 0], gc); pz(F.gota(.075 * r / .3 * (o.gota ?? 1)), GL, [0, 0, 0], d, { tinta: .006, papel: false });
      det(F.circ(.012 * r / .3 * (o.gota ?? 1)), 0xffffff, [-.008, -.01, .01], d); d.visible = false; d.u = rnd(); d.v = rnd(); return d; });
    g.salpica = (t, t0, o2 = {}) => { const dt = t - t0, dir = o2.dir ?? 2.2, [x0, y0] = o2.de ?? [r * .1, ry * .95], vel = o2.vel ?? 1.6;
      g.gotas.forEach((d, i) => { if (i >= (o2.n ?? 12)) { d.visible = false; return; } d.visible = dt > 0 && dt < 1.1; if (!d.visible) return;
        const a = dir + (d.u - .5) * 1.1, v = vel * (.55 + d.v * .6), vx = Math.cos(a) * v, vy = Math.sin(a) * v - 2.2 * dt;
        d.position.set(x0 + Math.cos(a) * v * dt, y0 + Math.sin(a) * v * dt - 1.1 * dt * dt, 0); d.rotation.z = Math.atan2(vy, vx) + Math.PI / 2;
        d.scale.setScalar(Math.max(.001, Math.min(1, dt / .08) * (1 - c01((dt - .7) / .4)))); }); };
    // carita opcional
    const h = g.head = group([0, -ry * .3, .07], g); h.ojos = [-1, 1].map(sx => { const e = group([sx * r * .3, r * .08, 0], h);
      det(F.elipse(r * .075, r * .11), INK, [0, 0, 0], e); det(F.circ(r * .03), 0xffffff, [r * .02, r * .035, .004], e); return e; });
    h.bocas = { feliz: det(F.arco(r * .16, r * .055, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -r * .06, 0], h),
      abierta: det(F.elipse(r * .1, r * .12), 0x7a1f30, [0, -r * .16, 0], h),
      apretada: det(tubo([[-r * .12, 0], [-r * .06, r * .03], [0, 0], [r * .06, r * .03], [r * .12, 0]], .018, .018), 0x7a1f30, [0, -r * .14, 0], h) };
    g.cara = (e = 'feliz') => { for (const k in h.bocas) h.bocas[k].visible = k === e; }; g.cara(o.expr ?? 'feliz'); h.visible = !!o.cara;
    g.pela(0); g.puntos(0); g.salpica(-9, 0); return g; }

  // PM.controlRemoto(pos, o, padre) (21-dic 13:30, control y cámara): CONTROL REMOTO de tele de cartulina parado (punta hacia +y, alto ≈ 1.0·s):
  //   cuerpo gris oscuro, ventanita roja del LED infrarrojo en la punta, botón rojo de encendido, cruceta, teclado de números y fila de colores.
  //   g.luz(k 0..1): PUNTITO morado-blanco brillante en el LED (lo que "ve" una cámara; con k = 0 no se ve nada, como a simple vista).
  //   g.aprieta(i, k 0..1) hunde el botón i (0 = encendido, 1 = cruceta, 2..10 números, 11..14 colores). g.abre(k 0..1) desliza hacia abajo la
  //   TAPA de abajo y deja ver el compartimento con DOS PILAS; g.pilas(k 0..1) pinta las pilas de rojas (gastadas) a verdes (nuevas);
  //   g.pilasG = [pila0, pila1] (grupos, para sacarlas volando). g.punta = grupo en el LED (para rayos o estelas). o: {s, color}
  function controlRemoto(pos, o = {}, parent = null) { const g = group(pos, parent), s = o.s ?? 1; g.scale.setScalar(s); g.es = s;
    const col = o.color ?? 0x3a3f52, W = .34, H = 1.0;
    pz(F.rect(W, H, .13), col, [0, 0, 0], g, { tinta: .016, papel: .05 });
    det(F.rect(W * .5, .055, .02), 0x7a1428, [0, H * .47, .02], g); det(F.rect(W * .2, .016, .008), 0xd65a6e, [-W * .08, H * .477, .024], g);
    g.punta = group([0, H * .5 + .01, .06], g);
    const bot = [];
    const boton = (shape, c, p, par = g) => { const b = group(p, par); pz(shape, c, [0, 0, 0], b, { tinta: .01, papel: false }); b.c0 = c; bot.push(b); return b; };
    boton(F.circ(.042), 0xff3b4e, [-W * .26, H * .36, .03]);
    det(F.rect(.1, .028, .01), 0x8a93a3, [W * .2, H * .36, .025], g);
    const cr = boton(F.circ(.1), 0x8a93a3, [0, H * .17, .03]); det(F.circ(.045), 0xc9d0dc, [0, 0, .02], cr);
    for (const a of [0, 1, 2, 3]) det(F.poly([[-.018, 0], [.018, 0], [0, .022]]), 0x3a3f52, [Math.cos(a * Math.PI / 2 + Math.PI / 2) * .072, Math.sin(a * Math.PI / 2 + Math.PI / 2) * .072, .02], cr, a * Math.PI / 2);
    // compartimento de pilas (debajo de la tapa)
    const comp = group([0, -H * .24, .02], g); det(F.rect(W * .8, H * .42, .03), 0x1c1f2c, [0, 0, 0], comp);
    const pm = []; g.pilasG = [-1, 1].map(sx => { const p = group([sx * W * .19, 0, .01], comp);
      const m = new THREE.MeshStandardMaterial({ color: 0xff5b5b, roughness: 1 }); pm.push(m);
      const cu = new THREE.Mesh(geo(F.rect(W * .3, H * .36, .03), .004), m); p.add(cu);
      det(F.rect(W * .3, H * .07, .02), 0x2b2f4a, [0, -H * .145, .003], p); det(F.rect(W * .12, .025, .01), 0xd8dde6, [0, H * .19, .002], p);
      det(F.rect(.05, .012, 0), 0xffffff, [0, H * .08, .004], p); det(F.rect(.012, .05, 0), 0xffffff, [0, H * .08, .005], p); return p; });
    const CR = new THREE.Color(0xff5b5b), CV = new THREE.Color(0x2ec4a6);
    g.pilas = k => pm.forEach(m => m.color.copy(CR).lerp(CV, Math.max(0, Math.min(1, k))));
    const tapa = group([0, -H * .24, .05], g); pz(F.rect(W * .96, H * .48, .1), col, [0, 0, 0], tapa, { tinta: .014, papel: false });
    for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) boton(F.rect(.07, .05, .02), 0xc9d0dc, [(q - 1) * W * .28, H * .14 - r * H * .09, .02], tapa);
    [0xff5b5b, 0x2ec4a6, 0xffc83d, 0x5b8cff].forEach((c, i) => boton(F.rect(.055, .03, .012), c, [(i - 1.5) * W * .22, -H * .17, .02], tapa));
    g.abre = k => { k = Math.max(0, Math.min(1, k)); tapa.position.y = -H * .24 - k * H * .62; tapa.rotation.z = k * .25; tapa.visible = k < .98; };
    g.aprieta = (i, k) => { const b = bot[i]; if (b) b.scale.setScalar(1 - .3 * Math.max(0, Math.min(1, k))); };
    // brillo infrarrojo (solo cuando "lo ve" una cámara)
    const brillo = group([0, H * .5 + .01, .08], g), mk = (r, c, op) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); brillo.add(m); return m; };
    const halo = [mk(.2, 0x9b5cff, .35), mk(.11, 0xc9a6ff, .6), mk(.05, 0xffffff, 1)];
    g.luz = k => { k = Math.max(0, Math.min(1, k)); brillo.visible = k > .01; brillo.scale.setScalar(.4 + .6 * k); halo.forEach((m, i) => m.material.opacity = [.35, .6, 1][i] * k); };
    g.pilas(o.pilas ?? 0); g.abre(0); g.luz(0); return g; }
  // PM.celularCamara(pos, o, padre) (21-dic 13:30): CELULAR de cartulina con la APP DE CÁMARA abierta (alto o.h, default 1.4): la pantalla
  //   muestra lo que ve la cámara: cuarto en penumbra, la PUNTA de un control remoto apuntando y, encima, el PUNTITO infrarrojo (morado con
  //   centro blanco) que la cámara sí capta. Marco de enfoque, botón de foto y botón de voltear cámara. g.update(t, luz 0..1, modo 'trasera'|
  //   'selfie'): luz = brillo del puntito (para parpadear, pásale tu ritmo); 'selfie' pone la etiqueta SELFIE y resalta el botón de voltear.
  //   g.voltea(k 0..1): giro de "cambiar de cámara" (se aplana a la mitad). g.vacio(true) quita el control de la imagen (solo cuarto). o: {h, color}
  function celularCamara(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.h ?? 1.4, W = H * .52; const cuerpo = group([0, 0, 0], g);
    pz(F.rect(W, H, W * .15), o.color ?? 0x2b2f4a, [0, 0, 0], cuerpo, { tinta: .016, papel: .05 });
    det(F.rect(W * .26, H * .022, .012), 0x101322, [0, H * .455, .02], cuerpo);
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = Math.round(256 * (H * .84) / (W * .86)); const x = cv.getContext('2d');
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(W * .86, H * .84), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .45 }));
    scr.position.set(0, -H * .01, .03); cuerpo.add(scr);
    const cw = cv.width, ch = cv.height, dotY = ch * .36;
    let st = { l: -1, m: '', v: null }, vacio = false;
    const dibuja = (l, m) => {
      const gr = x.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, '#3b4466'); gr.addColorStop(1, '#232840'); x.fillStyle = gr; x.fillRect(0, 0, cw, ch);
      x.fillStyle = 'rgba(255,255,255,.05)'; x.fillRect(cw * .08, ch * .12, cw * .34, ch * .26); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, ch * .74, cw, ch * .26);
      if (!vacio) { x.fillStyle = '#4c5470'; x.strokeStyle = '#151827'; x.lineWidth = cw * .02; x.beginPath(); x.roundRect(cw * .37, dotY - ch * .02, cw * .26, ch * .7, cw * .07); x.fill(); x.stroke();
        x.fillStyle = '#5a1020'; x.beginPath(); x.roundRect(cw * .43, dotY - ch * .012, cw * .14, ch * .03, cw * .02); x.fill();
        x.fillStyle = '#ff3b4e'; x.beginPath(); x.arc(cw * .43, dotY + ch * .08, cw * .03, 0, 7); x.fill();
        x.fillStyle = '#8a93a3'; x.beginPath(); x.arc(cw * .5, dotY + ch * .2, cw * .07, 0, 7); x.fill(); }
      if (l > .01 && !vacio) { const r = cw * (.08 + .16 * l), rg = x.createRadialGradient(cw * .5, dotY, 0, cw * .5, dotY, r);
        rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.25, `rgba(236,214,255,${l})`); rg.addColorStop(.55, `rgba(170,110,255,${.75 * l})`); rg.addColorStop(1, 'rgba(120,60,255,0)');
        x.fillStyle = rg; x.beginPath(); x.arc(cw * .5, dotY, r, 0, 7); x.fill(); }
      x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = cw * .018; const b = cw * .1, X0 = cw * .2, X1 = cw * .8, Y0 = dotY - cw * .3, Y1 = dotY + cw * .3;
      for (const [a, c, dx, dy] of [[X0, Y0, 1, 1], [X1, Y0, -1, 1], [X0, Y1, 1, -1], [X1, Y1, -1, -1]]) { x.beginPath(); x.moveTo(a + dx * b, c); x.lineTo(a, c); x.lineTo(a, c + dy * b); x.stroke(); }
      x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(0, ch * .84, cw, ch * .16); x.fillRect(0, 0, cw, ch * .07);
      x.fillStyle = '#ffffff'; x.beginPath(); x.arc(cw * .5, ch * .92, cw * .085, 0, 7); x.fill(); x.strokeStyle = '#1f1b2e'; x.lineWidth = cw * .012; x.beginPath(); x.arc(cw * .5, ch * .92, cw * .065, 0, 7); x.stroke();
      x.fillStyle = m === 'selfie' ? '#ffc83d' : 'rgba(255,255,255,.8)'; x.beginPath(); x.arc(cw * .8, ch * .92, cw * .055, 0, 7); x.fill();
      x.strokeStyle = '#1f1b2e'; x.lineWidth = cw * .014; x.beginPath(); x.arc(cw * .8, ch * .92, cw * .03, .3, 2.8); x.stroke(); x.beginPath(); x.arc(cw * .8, ch * .92, cw * .03, 3.4, 5.9); x.stroke();
      x.fillStyle = '#ff5b5b'; x.beginPath(); x.arc(cw * .12, ch * .035, cw * .02, 0, 7); x.fill();
      if (m === 'selfie') { x.fillStyle = '#ffc83d'; x.beginPath(); x.roundRect(cw * .3, ch * .09, cw * .4, ch * .055, cw * .03); x.fill();
        x.fillStyle = '#1f1b2e'; x.font = `900 ${cw * .085}px Poppins, "Arial Black", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SELFIE', cw * .5, ch * .12); }
      tx.needsUpdate = true; };
    // brillo extra encima de la pantalla (que "deslumbre")
    const gl = new THREE.Mesh(new THREE.CircleGeometry(W * .2, 32), new THREE.MeshBasicMaterial({ color: 0xd9bfff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    gl.position.set(0, -H * .01 + H * .84 * (.5 - dotY / ch), .045); cuerpo.add(gl);
    g.update = (t, luz = 0, modo = 'trasera') => { const l = Math.round(Math.max(0, Math.min(1, luz)) * 20) / 20;
      if (l !== st.l || modo !== st.m || vacio !== st.v) { st = { l, m: modo, v: vacio }; dibuja(l, modo); }
      gl.material.opacity = vacio ? 0 : .45 * l; gl.scale.setScalar(.6 + .5 * l + .05 * Math.sin(t * 20)); };
    g.voltea = k => { cuerpo.scale.x = Math.max(.02, Math.abs(Math.cos(Math.max(0, Math.min(1, k)) * Math.PI))); };
    g.vacio = v => { vacio = v; };
    g.update(0, 0); return g; }
  // PM.horizonteSoles(pos, o, padre) (21-dic 18:00, solsticio): HORIZONTE de cartulina (lomitas + suelo que baja o.suelo) con n MARCAS
  //   de por dónde sale el Sol cada día; las marcas se juntan hacia la derecha (el Sol "frena"). Un SOL con carita y rayos (g.sol, astro)
  //   recorre las marcas. g.update(t, k 0..1, vuelta 0..1): k = avance (aparecen las marcas que ya pasó), vuelta = flecha curva que da la
  //   vuelta (g.vuelta) con pop. g.xs = x de cada marca. o: {w (2.4), n (6), color (lomas 0x6cbf6a), suelo (2.6), r (sol .26), yS (.34)}.
  function horizonteSoles(pos, o = {}, padre = null) { const g = group(pos, padre), w = o.w ?? 2.4, n = o.n ?? 6, col = o.color ?? 0x6cbf6a, yS = o.yS ?? .34;
    const sh = o.suelo ?? 2.6; pz(F.rect(w + 3, sh, 0), osc(col, .92), [0, -sh / 2, -.05], g, { tinta: false, papel: .05 });
    for (const [x, rx, ry, k] of [[-1.1, .7, .26, .97], [-.2, .55, .2, 1.04], [.75, .75, .3, .95], [1.6, .6, .22, 1]]) pz(F.elipse(rx, ry), osc(col, k), [x, 0, -.03 - (k > 1 ? .01 : 0)], g, { tinta: .014, papel: .05 });
    pz(F.rect(w + 3, .05, 0), osc(col, .7), [0, -.02, -.02], g, { tinta: false, papel: false });
    g.xs = []; g.marcas = [];
    for (let i = 0; i < n; i++) { const q = i / (n - 1), x = -w / 2 + w * (1 - (1 - q) * (1 - q)); g.xs.push(x);
      const m = group([x, 0, .02], g); det(F.rect(.025, .16, .01), 0x8a5a2a, [0, -.08, 0], m); pz(F.circ(.055), 0xffb02e, [0, .03, .01], m, { tinta: .01, papel: false });
      m.scale.setScalar(.001); g.marcas.push(m); }
    g.sol = astro([g.xs[0], yS, .06], o.r ?? .26, 0xffd23d, { rayos: true }); g.add(g.sol); g.sol.position.set(g.xs[0], yS, .06);
    const v = g.vuelta = group([g.xs[n - 1] - .05, yS + .55, .1], g);
    det(F.arco(.2, .055, Math.PI * .1, Math.PI * 1.05), 0xff5b5b, [0, 0, 0], v);
    det(F.poly([[-.13, 0], [.04, 0], [-.045, -.13]]), 0xff5b5b, [-.205, -.02, .002], v); v.scale.setScalar(.001);
    const xAt = f => { const i = Math.min(n - 2, Math.floor(f)), u = f - i; return g.xs[i] + (g.xs[i + 1] - g.xs[i]) * u; };
    g.update = (t, k, vuelta = 0) => { const f = Math.max(0, Math.min(1, k)) * (n - 1);
      g.marcas.forEach((m, i) => { const d = f - i + .05; m.scale.setScalar(d <= 0 ? .001 : Math.min(1, .3 + d * 3) * (1 + .25 * Math.max(0, 1 - d * 3))); });
      g.sol.position.x = xAt(f); g.sol.position.y = yS + Math.sin(t * 3) * .012; if (g.sol.rayos) g.sol.rayos.rotation.z = t * .5;
      v.scale.setScalar(Math.max(.001, vuelta)); v.rotation.z = Math.sin(t * 4) * .06 * vuelta; };
    g.update(0, 0); return g; }
  // PM.ollaBarro(pos, o, padre) (21-dic 21:30, recalentado): OLLA DE BARRO GRANDE con CARITA (panzona, cuello con banda de puntitos, asas,
  //   orilla oscura y caldo asomando arriba). Fondo en y = 0, boca en y = g.H. g.head (ojos y cejas: A.parpadea / A.preocupa);
  //   g.cara('feliz'|'abierta'|'triste'|'duda'); g.humea(t, k) nubes de vapor que suben; g.quimica(t, k) chispitas y burbujitas de colores que
  //   brillan y flotan sobre la panza ("siguen las reacciones"); g.tapa(k 0..1) tapa de barro (0 = no se ve, 1 = puesta, baja desde arriba);
  //   g.frio(k 0..1) escarcha azulita encima (se enfría). o: {w 1.1, color 0xb5542c, caldo 0xd8452b}
  function ollaBarro(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? 1.1, h = g.H = w * .78, col = o.color ?? 0xb5542c, CA = o.caldo ?? 0xd8452b;
    for (const sx of [-1, 1]) pz(F.arco(w * .13, .055, sx > 0 ? -1.4 : Math.PI / 2 + .17, sx > 0 ? 1.4 : Math.PI * 1.5 - .17), osc(col, .82), [sx * w * .49, h * .66, -.05], g, { tinta: .01, papel: .04 });
    const cuerpo = blob([[-w * .28, 0], [w * .28, 0], [w * .46, h * .28], [w * .5, h * .54], [w * .43, h * .8], [w * .37, h * .93], [-w * .37, h * .93], [-w * .43, h * .8], [-w * .5, h * .54], [-w * .46, h * .28]]);
    pz(cuerpo, col, [0, 0, 0], g, { tinta: .02, papel: .07 });
    det(blob([[w * .2, h * .08], [w * .42, h * .3], [w * .46, h * .55], [w * .38, h * .78], [w * .3, h * .5]]), osc(col, .84), [0, 0, .014], g);   // sombra
    det(F.elipse(w * .05, h * .16), 0xffffff, [-w * .33, h * .5, .016], g, -.25);                                                            // brillo
    det(F.rect(w * .78, .025, .01), osc(col, .7), [0, h * .78, .016], g);
    for (let i = 0; i < 9; i++) det(F.circ(.022), 0xf6e3c2, [(i - 4) * w * .085, h * .845, .017], g);                                       // banda de puntitos
    const caldo = det(F.elipse(w * .36, .055), CA, [0, h * .955, -.012], g); det(F.elipse(w * .09, .02), mez(CA, 0xffffff, .45), [-w * .12, h * .965, -.008], g);
    pz(F.rect(w * .8, .07, .035), osc(col, .66), [0, h * .935, .02], g, { tinta: .012, papel: false });                                         // orilla
    // carita
    const hd = g.head = group([0, h * .42, .04], g); hd.r0 = 0; const s = w / 1.1;
    hd.ojos = [-1, 1].map(sx => { const e = group([sx * .15 * s, .04 * s, .01], hd); det(F.elipse(.05 * s, .085 * s), INK, [0, 0, 0], e); det(F.elipse(.018 * s, .03 * s), 0xffffff, [.014 * s, .035 * s, .003], e); return e; });
    hd.cejas = [-1, 1].map(sx => { const c = group([sx * .15 * s, .16, .012], hd); det(F.rect(.09 * s, .026 * s, .012 * s), osc(col, .45), [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.065 * s, .035 * s), mez(col, 0xff6f86, .55), [sx * .27 * s, -.08 * s, .008], hd);
    const bocas = {};
    bocas.feliz = det(F.arco(.075 * s, .024 * s, Math.PI * 1.15, Math.PI * 1.85), 0x5a1620, [0, -.04 * s, .01], hd);
    { const b = bocas.abierta = group([0, -.12 * s, .01], hd); det(blob([[-.08 * s, .03 * s], [.08 * s, .03 * s], [.06 * s, -.045 * s], [0, -.07 * s], [-.06 * s, -.045 * s]]), 0x5a1620, [0, 0, 0], b); det(F.elipse(.035 * s, .018 * s), 0xff8a9a, [0, -.04 * s, .002], b); }
    bocas.triste = det(F.arco(.065 * s, .024 * s, Math.PI * .2, Math.PI * .8), 0x5a1620, [0, -.19 * s, .01], hd);
    bocas.duda = det(F.rect(.1 * s, .024 * s, .012 * s), 0x5a1620, [0, -.12 * s, .01], hd, .12);
    g.cara = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e; };
    // química: chispitas y burbujitas de colores sobre la panza (a los lados de la carita)
    let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647; const CQ = [0xffd23d, 0xff7ab8, 0x3fd6c0, 0xffffff];
    g.qs = Array.from({ length: 10 }, (_, i) => { const lado = i % 2 ? 1 : -1, q = i < 5 ? pz(F.estrella(4, .07, .025), CQ[i % 4], [0, 0, .05], g, { tinta: .008, papel: false }) : pz(F.circ(.035 + rnd() * .02), CQ[(i + 1) % 4], [0, 0, .05], g, { tinta: .008, papel: false });
      q.x = lado * w * (.22 + rnd() * .14); q.y = h * (.12 + rnd() * .55); q.f = rnd() * 6; q.chispa = i < 5; q.traverse(m => m.castShadow = false); return q; });
    g.quimica = (t, k = 1) => g.qs.forEach(q => { const u = (t * .45 + q.f / 6) % 1; q.visible = k > .02;
      if (q.chispa) { q.position.set(q.x, q.y, .05); q.scale.setScalar(Math.max(.001, k * (.4 + .8 * Math.abs(Math.sin(t * 4 + q.f))))); q.rotation.z = t * 2 + q.f; }
      else { q.position.set(q.x + Math.sin(t * 3 + q.f) * .03, h * .1 + u * h * .7, .05); q.scale.setScalar(Math.max(.001, k * (u < .85 ? .5 + u * .6 : (1 - u) * 6.5))); } });
    // vapor
    const vs = Array.from({ length: 4 }, (_, i) => { const v = matPropio(det(F.nube(.24), 0xffffff, [0, 0, .08], g), 0xffffff, 0); v.f = i / 4; v.sx = i % 2 ? 1 : -1; return v; });
    g.humea = (t, k = 1) => vs.forEach(v => { const q = (t * .45 + v.f) % 1; v.visible = k > .02; v.position.set(v.sx * (.08 + q * .16) + Math.sin(t * 2 + v.f * 6) * .05, h + .08 + q * .75, .08); v.children[0].material.opacity = k * .85 * Math.sin(q * Math.PI); v.scale.setScalar(.55 + q * .7); });
    // tapa de barro
    const tp = group([0, h * .97, .03], g), tw2 = w * .43;
    pz(blob([[-tw2, 0], [-tw2 * .8, .08], [-tw2 * .4, .14], [0, .155], [tw2 * .4, .14], [tw2 * .8, .08], [tw2, 0]]), osc(col, .93), [0, 0, 0], tp, { tinta: .016, papel: .05 });
    for (let i = 0; i < 5; i++) det(F.circ(.018), 0xf6e3c2, [(i - 2) * tw2 * .32, .065, .016], tp);
    pz(F.elipse(.07, .05), osc(col, .7), [0, .19, -.005], tp, { tinta: .01, papel: .03 });
    g.tapa = k => { tp.visible = k > .01; tp.position.y = h * .97 + (1 - k) * .5; tp.rotation.z = (1 - k) * .25; };
    // escarcha (frío)
    const es = matPropio(det(cuerpo, 0xbfe6ff, [0, 0, .045], g), 0xbfe6ff, 0);
    const cop = [[-.3, .3], [.32, .6], [-.25, .72], [.28, .18]].map(([x, y]) => { const c = det(F.estrella(6, .06, .02), 0xffffff, [x * w, y * h, .06], g); c.visible = false; return c; });
    g.frio = k => { es.children[0].material.opacity = .45 * k; es.visible = k > .01; cop.forEach(c => { c.visible = k > .3; c.scale.setScalar(Math.max(.001, k)); }); };
    g.cara(o.expr ?? 'feliz'); g.quimica(0, 0); g.humea(0, 0); g.tapa(0); g.frio(0); return g; }
  // PM.bacterias(pos, o, padre) (21-dic 21:30): COLONIA DE BACTERIAS chibi (bastoncitos morados con ojitos y boquita) que se MULTIPLICAN.
  //   g.update(t, n, congela): n (1..o.n, decimal) = cuántas se ven (cada nueva sale con pop, como si una se partiera en dos); se menean;
  //   congela 0..1: se quedan quietas, cierran los ojos y les sale un cubito de hielo azulito encima. o: {n 8, r .45 (radio del montón), color 0x9b6bff, s 1}
  function bacterias(pos, o = {}, parent = null) { const g = group(pos, parent), N = o.n ?? 8, R = o.r ?? .45, col = o.color ?? 0x9b6bff; g.scale.setScalar(o.s ?? 1);
    const base = [[0, 0], [.55, .25], [-.55, .2], [.1, .6], [-.3, -.4], [.5, -.35], [-.7, .65], [.75, .7], [0, -.75], [-.85, -.2], [.9, .05], [.35, 1.0]];
    g.bs = Array.from({ length: N }, (_, i) => { const [bx, by] = base[i % base.length], b = group([bx * R, by * R, .01 * i], g);
      const cu = group([0, 0, 0], b); pz(F.rect(.26, .13, .065), i % 3 === 2 ? 0x6fcf5a : col, [0, 0, 0], cu, { tinta: .012, papel: .04 });
      det(F.elipse(.05, .02), 0xffffff, [-.06, .035, .014], cu, .4);
      for (const sx of [-1, 1]) linea([[sx * .13, 0], [sx * .17, .03], [sx * .21, -.01]], .01, osc(col, .6), cu, -.01);
      b.ojos = [-1, 1].map(sx => { const e = group([sx * .035, .01, .02], cu); det(F.elipse(.016, .026), INK, [0, 0, 0], e); return e; });
      det(F.arco(.022, .01, Math.PI * 1.15, Math.PI * 1.85), 0x5a1620, [0, -.012, .02], cu);
      b.hielo = matPropio(det(F.rect(.34, .22, .05), 0xbfe6ff, [0, 0, .04], b), 0xbfe6ff, 0);
      b.rot0 = (i * 1.7) % 1.2 - .6; b.f = i * 1.3; b.x0 = bx * R; b.y0 = by * R; return b; });
    g.update = (t, n = N, cg = 0) => g.bs.forEach((b, i) => { const d = n - i, vivo = 1 - cg;
      b.visible = d > 0; b.scale.setScalar(d <= 0 ? .001 : Math.min(1, .3 + d * 2.2) * (1 + .3 * Math.max(0, 1 - d * 2.2)));
      b.rotation.z = b.rot0 + Math.sin(t * 6 + b.f) * .22 * vivo; b.position.set(b.x0 + Math.sin(t * 3 + b.f) * .02 * vivo, b.y0 + Math.abs(Math.sin(t * 5 + b.f)) * .025 * vivo, .01 * i);
      b.ojos.forEach(e => e.scale.y = cg > .5 ? .15 : (((t + b.f) % 3.2) < .1 ? .12 : 1));
      b.hielo.children[0].material.opacity = .6 * cg; b.hielo.visible = cg > .01; });
    g.update(0, 1, 0); return g; }
  // PM.nudilloCorte(pos, o, padre) (22-dic 13:30): CORTE de lado de un DEDO a la altura del nudillo (dedo acostado, punta con uña a la derecha):
  //   piel con ventana de corte rosita, dos huesitos crema con cartílago azul en las puntas, bolsita de la articulación (cápsula rosa)
  //   llena de líquido amarillito y una BURBUJITA de gas con ojitos. g.update(t, sep, burb): sep 0..1 separa los huesitos (estirar el
  //   dedo: la bolsita se estira); burb 0..1 tamaño de la burbuja (sale con pop; tiembla tantito). Mide ≈ 2.8 × .95; centro = articulación.
  //   o: {piel 0xe8b48c, s 1}
  function nudilloCorte(pos, o = {}, parent = null) { const g = group(pos, parent), piel = o.piel ?? 0xe8b48c; g.scale.setScalar(o.s ?? 1);
    pz(F.rect(2.8, .95, .44), piel, [0, 0, 0], g, { tinta: .016, papel: .05 });
    pz(F.rect(.42, .1, .05), 0xffe3ea, [1.02, .44, .02], g, { tinta: .01, papel: false });                     // uña
    for (const dx of [-.06, .06]) det(F.arco(.12, .014, Math.PI * .2, Math.PI * .8), osc(piel, .72), [dx, .36, .02], g);   // arruguitas del nudillo
    pz(F.rect(2.3, .66, .3), 0xf6c3b4, [-.1, -.01, .02], g, { tinta: .012, papel: false });                    // ventana de corte
    for (const [x, y] of [[-.95, .2], [-.8, -.22], [.85, .2], [.95, -.18], [-.5, .25], [.55, -.25]]) det(F.circ(.025), 0xe9a594, [x, y, .035], g);
    const cap = group([0, 0, .05], g); pz(F.rect(.62, .6, .26), 0xff9fb2, [0, 0, 0], cap, { tinta: .012, papel: false });
    det(F.rect(.5, .48, .2), 0xfff1b0, [0, 0, .012], cap);
    const hueso = (sx, L, r) => { const h = group([0, 0, .08], g);
      pz(F.rect(L, .26, .12), 0xfff3d6, [sx * (L / 2 + .1), 0, 0], h, { tinta: .014, papel: .04 });
      pz(F.circ(r), 0xfff3d6, [sx * .14, 0, .004], h, { tinta: .014, papel: .04 });
      det(F.arco(r, .045, sx > 0 ? Math.PI * .7 : -Math.PI * .3, sx > 0 ? Math.PI * 1.3 : Math.PI * .3), 0x9fd8ff, [sx * .14, 0, .02], h);
      det(F.elipse(L * .3, .03), 0xffffff, [sx * (L / 2 + .1), .06, .02], h); return h; };
    const hL = hueso(-1, 1.0, .2), hR = hueso(1, .85, .18);
    const b = group([0, 0, .14], g); pz(F.circ(.13), 0xf4fbff, [0, 0, 0], b, { tinta: .012, papel: false });
    det(F.arco(.13, .02, 0, Math.PI * 2), 0x7cc4f0, [0, 0, .006], b); det(F.circ(.034), 0xffffff, [-.05, .058, .01], b);
    for (const sx of [-1, 1]) det(F.elipse(.016, .025), INK, [sx * .036, -.006, .012], b);
    g.burbuja = b;
    g.update = (t, sep = 0, burb = 0) => { const e = Math.min(1, Math.max(0, sep)); hL.position.x = -e * .2; hR.position.x = e * .2;
      cap.scale.x = 1 + e * .5; b.visible = burb > .01; b.scale.setScalar(Math.max(.001, burb * (1 + Math.sin(t * 9) * .04))); b.position.y = Math.sin(t * 3) * .01; };
    g.update(0, 0, 0); return g; }
  // PM.muerdago(pos, o, padre) (22-dic 18:00, Navidad Cósmica ep. 24): MUÉRDAGO chibi de cartulina = PLANTA VIVIDORA (hemiparásita):
  //   ramito redondo de hojas verde olivo alargadas (en pares, con nervadura) alrededor de una cabecita verde clarito con CARITA y
  //   bolitas blancas (bayas pegajosas con puntito). Centro = cabecita (radio ≈ o.r). o: {r .35, lazo false (moño rojo + cinta para
  //   colgarlo del marco de una puerta; o.cinta largo de la cinta), raices true}. g.cara('feliz'|'picara'|'abierta'|'duda');
  //   g.parpadea(t, fase); g.raices(k 0..1): RAICITAS (haustorios) que bajan desde la base y se clavan (escalan hacia abajo);
  //   g.chupa(t, on): gotitas azules de agua que SUBEN por las raicitas; g.lentes(k): lentes de sol con pop; g.sol(t, k): destellos
  //   dorados en las hojas (fotosíntesis); g.come(n): esconde las primeras n bayas (se las comió un pájaro); g.bayas.
  //   Sirve para cualquier planta parásita/vividora, injerto, matapalo, o planta con carita que "chupa" de otra.
  function muerdago(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.r ?? .35, VE = o.color ?? 0x6f9e34, CL = 0xb7d86a, c01 = x => Math.min(1, Math.max(0, x));
    if (o.lazo) { const L = o.cinta ?? .5; pz(F.rect(.06, L, .01), 0xe8283c, [0, R * .9 + L / 2, -.06], g, { tinta: .01, papel: .03 });
      const m = group([0, R * .95, .05], g);
      for (const sx of [-1, 1]) pz(F.poly([[0, 0], [sx * .2, .1], [sx * .2, -.1]]), 0xe8283c, [0, 0, 0], m, { tinta: .012, papel: .035 });
      for (const sx of [-1, 1]) pz(F.poly([[0, 0], [sx * .1, -.22], [sx * .02, -.24]]), 0xd01f33, [0, 0, -.01], m, { tinta: .01, papel: .03 });
      pz(F.circ(.05), 0xff4b5c, [0, 0, .01], m, { tinta: .01, papel: .02 }); g.mono = m; }
    // raicitas (haustorios): crecen hacia abajo desde la base
    const rg = group([0, -R * .55, -.04], g), rts = [[-.22, -.12], [0, 0], [.22, .12]].map(([dx, cur]) => {
      const pts = []; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push([dx * R * k * 1.4 + Math.sin(k * 3.1) * cur * R * .3, -k * R * 1.25]); }
      linea(pts, .05, 0xc9a23a, rg, 0); return pts; });
    const gotas = []; rts.forEach((pts, j) => { for (let i = 0; i < 2; i++) { const d = det(F.gota(.09), 0x3d9bff, [0, 0, .03], rg); d.j = j; d.f = i * .5 + j * .17; d.pts = pts; gotas.push(d); } });
    // hojas en pares (detrás de la cabecita)
    const hojas = group([0, 0, -.02], g), hs = [];
    [[.35, 1], [1.1, .9], [1.9, 1], [2.6, .85], [3.5, .95], [4.3, .9], [5.1, 1], [5.85, .85]].forEach(([a, s], i) => {
      const h = group([Math.cos(a) * R * .85, Math.sin(a) * R * .85, -i * .002], hojas); h.rotation.z = a - Math.PI / 2;
      pz(F.elipse(R * .26 * s, R * .55 * s), i % 2 ? VE : osc(VE, .88), [0, 0, 0], h, { tinta: .012, papel: .04 });
      det(F.rect(R * .03, R * .8 * s, .01), CL, [0, 0, .014], h); hs.push(h); });
    // cabecita con carita
    const head = g.head = group([0, 0, .03], g); pz(F.circ(R * .62), CL, [0, 0, 0], head, { tinta: .014, papel: .045 });
    det(F.elipse(R * .18, R * .1), 0xe6f5b8, [-R * .28, R * .34, .014], head, -.5);
    g.ojos = [-1, 1].map(sx => { const e = det(F.elipse(R * .07, R * .1), INK, [sx * R * .22, R * .06, .02], head); det(F.circ(R * .03), 0xffffff, [-R * .02, R * .04, .002], e); return e; });
    for (const sx of [-1, 1]) det(F.circ(R * .07), 0xff8a8a, [sx * R * .36, -R * .12, .016], head);
    const bocas = { feliz: det(F.arco(R * .13, R * .045, Math.PI + .4, Math.PI * 2 - .4), INK, [0, -R * .12, .02], head),
      picara: det(F.arco(R * .14, R * .045, Math.PI + .9, Math.PI * 2 - .1), INK, [R * .04, -R * .1, .02], head),
      abierta: det(F.elipse(R * .09, R * .11), 0x8a2b3a, [0, -R * .22, .02], head),
      duda: det(F.rect(R * .22, R * .045, .01), INK, [0, -R * .2, .02], head, .15) };
    const cejas = [-1, 1].map(sx => det(F.rect(R * .16, R * .04, .01), INK, [sx * R * .22, R * .24, .02], head, sx * .35));
    g.cara = e => { Object.entries(bocas).forEach(([k, m]) => m.visible = k === e); cejas.forEach((c, i) => { c.visible = e === 'picara' || e === 'duda'; c.rotation.z = e === 'picara' ? (i ? .3 : -.3) * -1 : (i ? 1 : -1) * .35; }); };
    // bayas blancas pegajosas
    g.bayas = [[-.5, -.5], [-.18, -.66], [.18, -.66], [.5, -.5], [.62, .38], [-.62, .38]].map(([x, y]) => { const b = group([x * R, y * R, .05], g);
      pz(F.circ(R * .13), 0xfffbea, [0, 0, 0], b, { tinta: .01, papel: .03 }); det(F.circ(R * .035), 0x9a8a5a, [R * .03, -R * .03, .012], b); det(F.circ(R * .035), 0xffffff, [-R * .04, R * .05, .014], b); return b; });
    g.come = n => g.bayas.forEach((b, i) => b.visible = i >= n);
    // lentes de sol
    const lt = group([0, R * .07, .06], head);
    for (const sx of [-1, 1]) pz(F.rect(R * .3, R * .2, R * .07), 0x1f2433, [sx * R * .21, 0, 0], lt, { tinta: .008, papel: .02 });
    for (const sx of [-1, 1]) det(F.poly([[-R * .08, R * .07], [-R * .03, R * .07], [-R * .1, -R * .06], [-R * .13, -R * .03]]), 0xffffff, [sx * R * .21, 0, .016], lt);
    linea([[-R * .06, R * .05], [R * .06, R * .05]], .02, 0x1f2433, lt, .01);
    g.lentes = k => { lt.visible = k > .01; lt.scale.setScalar(Math.max(.001, k)); };
    // destellos dorados (fotosíntesis)
    const ds = hs.map((h, i) => { const s = det(F.estrella(4, R * .13, R * .04), 0xffd23d, [0, R * .2, .03], h); s.i = i; return s; });
    g.sol = (t, k = 1) => ds.forEach(s => { const q = (t * 1.3 + s.i * .37) % 1; s.visible = k > .01; s.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); s.rotation.z = t * 2 + s.i; });
    g.raices = k => { k = c01(k); rg.visible = k > .01; rg.scale.y = Math.max(.001, k); };
    g.chupa = (t, on = 1) => gotas.forEach(d => { const q = 1 - ((t * .9 + d.f) % 1), i = Math.min(7, Math.floor(q * 8)), f = q * 8 - i, a = d.pts[i], b = d.pts[i + 1];
      d.visible = on > 0 && rg.scale.y > .95; d.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, .03); d.scale.setScalar(Math.max(.001, Math.sin(Math.min(1, (1 - q) * 1.2) * Math.PI) * .9 + .1)); });
    g.parpadea = (t, f = 0) => { const b = (t * .7 + f) % 3.1 < .12 ? .12 : 1; g.ojos.forEach(e => e.scale.y = b); };
    g.cara('feliz'); g.raices(o.raices === false ? 0 : 0); g.lentes(0); g.sol(0, 0); g.chupa(0, 0); g.scale.setScalar(o.s ?? 1); return g; }
  // PM.pajarito(pos, o, padre) (22-dic 18:00): PAJARITO chibi de cartulina DE PERFIL (mira a +x; para el otro lado g.scale.x = -s):
  //   cuerpo redondo con pancita clara, cabeza con ojito brillante y chapita, PICO naranja (g.pico abre), ala que ALETEA, colita y patitas.
  //   o: {s 1, color 0xe8423c, panza 0xffe0c2}. g.aletea(t, k 0..1 fuerza); g.picotea(k 0..1 cabeza hacia abajo); g.patas(on); g.parpadea(t, f).
  function pajarito(pos, o = {}, parent = null) { const g = group(pos, parent), s = o.s ?? 1, col = o.color ?? 0xe8423c; g.scale.setScalar(s); g.es = s;
    pz(F.poly([[-.18, .02], [-.42, .16], [-.44, .06], [-.4, -.04]]), osc(col, .8), [0, 0, -.02], g, { tinta: .012, papel: .035 });   // cola
    const pts = []; for (const sx of [-1, 1]) { const p = group([.02 + sx * .06, -.2, -.03], g); linea([[0, .05], [0, -.08]], .02, 0xff9a2a, p, 0); linea([[-.04, -.08], [.05, -.08]], .02, 0xff9a2a, p, 0); pts.push(p); }
    pz(F.elipse(.25, .2), col, [0, 0, 0], g, { tinta: .014, papel: .045 }); det(F.elipse(.15, .11), o.panza ?? 0xffe0c2, [.06, -.07, .014], g);
    const hd = g.head = group([.17, .14, .03], g); pz(F.circ(.15), col, [0, 0, 0], hd, { tinta: .014, papel: .04 });
    det(F.poly([[-.02, .14], [.04, .24], [.07, .13]]), osc(col, .8), [0, 0, -.01], hd);                         // copetito
    const pico = g.pico = group([.13, -.01, .01], hd);
    const pa = pz(F.poly([[0, .035], [.14, 0], [0, -.005]]), 0xff9a2a, [0, 0, 0], pico, { tinta: .01, papel: .025 });
    const pb = pz(F.poly([[0, 0], [.11, -.01], [0, -.04]]), 0xf07a1a, [0, 0, -.005], pico, { tinta: .01, papel: .025 });
    g.ojo = det(F.elipse(.03, .042), INK, [.05, .04, .02], hd); det(F.circ(.012), 0xffffff, [-.008, .015, .002], g.ojo);
    det(F.circ(.03), 0xff8a8a, [.02, -.05, .016], hd);
    const ala = group([-.03, .03, .04], g); pz(F.elipse(.15, .09), osc(col, .85), [-.06, 0, 0], ala, { tinta: .012, papel: .03, rot: .25 });
    g.aletea = (t, k = 1) => { ala.rotation.z = k * (.5 + Math.sin(t * 28) * .7); ala.scale.y = 1 - k * .25 * Math.abs(Math.sin(t * 28)); };
    g.picotea = k => { hd.rotation.z = -k * .55; hd.position.set(.17 + k * .04, .14 - k * .07, .03); pb.rotation.z = -k * .3; };
    g.patas = on => pts.forEach(p => p.visible = !!on);
    g.parpadea = (t, f = 0) => { g.ojo.scale.y = (t * .7 + f) % 3.1 < .12 ? .12 : 1; };
    return g; }
  // PM.superficieMicro(pos, o, padre) (22-dic 21:30, cinta adhesiva): VISTA MICROSCÓPICA de una superficie "lisa" en corte: el papel
  //   (o la piel, la mesa) se ve con MONTAÑITAS puntiagudas; arriba, una tira de cinta (respaldo claro) con su capa de PEGAMENTO color miel.
  //   g.moja(k 0..1): el pegamento baja y RELLENA los valles (0 = solo toca las puntas, 1 = se metió en todas las rayitas).
  //   g.agarra(t, k 0..1): aparecen imancitos de herradura (rojo/azul) en los valles con pop y latido = fuerzas que "agarran".
  //   g.despega(k 0..1): la cinta sube (el pegamento se queda estirado en hilitos). Mide ≈ o.w × 1.1; origen = centro de las puntas.
  //   Sirve para pegamentos, fricción, rugosidad, pintura, cremas. o: {w 2.4, amp .2 (alto de las montañitas), base .55, color papel 0xf3e3c3, pega 0xffc24a, cinta 0xeef6ff, sinCinta}
  function superficieMicro(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 2.4, base = o.base ?? .55, amp = o.amp ?? .2;
    let sm = o.semilla ?? 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const n = Math.round(W / .14), px = [], py = [];
    for (let i = 0; i <= n; i++) { px.push(-W / 2 + i * W / n); py.push(i % 2 ? -amp * (.55 + rnd() * .45) : -amp * rnd() * .25); }
    const prof = x => { const u = Math.min(n, Math.max(0, (x + W / 2) / W * n)), i = Math.min(n - 1, Math.floor(u)), f = u - i; return py[i] + (py[i + 1] - py[i]) * f; };
    const papel = o.color ?? 0xf3e3c3, pega = o.pega ?? 0xffc24a;
    pz(F.poly([[-W / 2, -amp - base], [W / 2, -amp - base], ...px.map((x, i) => [x, py[i]]).reverse()]), papel, [0, 0, 0], g, { tinta: .016, papel: .05 });
    for (let i = 0; i < 18; i++) det(F.rect(.16 + rnd() * .12, .025, .012), osc(papel, .86), [-W / 2 + .15 + rnd() * (W - .3), -amp - .08 - rnd() * (base - .15), .016], g);
    const top = .16, ci = group([0, 0, .03], g); g.cinta = ci;
    if (!o.sinCinta) { pz(F.rect(W + .1, .16, .02), o.cinta ?? 0xeef6ff, [0, top + .1, 0], ci, { tinta: .014, papel: .04 }); det(F.rect(W, .025, .01), 0xffffff, [0, top + .13, .016], ci); }
    // niveles de pegamento precalculados (se muestra uno)
    const NIV = 12, flat = .02, cap = [];
    for (let L = 0; L <= NIV; L++) { const k = L / NIV, pts = [[-W / 2, top + .025]];
      for (let i = 0; i <= n * 2; i++) { const x = -W / 2 + i * W / (n * 2); pts.push([x, flat + (prof(x) - flat) * k + .005]); }
      pts.push([W / 2, top + .025]); const m = group([0, 0, .005], ci); det(F.poly(pts), pega, [0, 0, 0], m); det(F.rect(W * .9, .02, .01), mez(pega, 0xffffff, .5), [0, top - .02, .006], m); m.visible = false; cap.push(m); }
    let kk = 0; g.moja = k => { kk = Math.min(1, Math.max(0, k)); const L = Math.round(kk * NIV); cap.forEach((m, i) => m.visible = i === L); };
    // imancitos en los valles
    const valles = px.map((x, i) => [x, py[i], i]).filter(v => v[2] % 2 === 1 && v[2] > 0 && v[2] < n).filter((v, j) => j % 2 === 0);
    g.imanes = valles.map(([x, y], j) => { const m = group([x, y + .1, .06], g);
      det(F.arco(.07, .035, Math.PI, Math.PI * 2), 0xe8283c, [0, 0, 0], m); det(F.rect(.035, .05, .005), 0xe8283c, [-.0525, .025, 0], m); det(F.rect(.035, .05, .005), 0x3d6bff, [.0525, .025, 0], m);
      det(F.rect(.035, .02, .002), 0xffffff, [-.0525, .055, .004], m); det(F.rect(.035, .02, .002), 0xffffff, [.0525, .055, .004], m); m.j = j; m.visible = false; return m; });
    g.agarra = (t, k = 1) => g.imanes.forEach(m => { const kj = Math.min(1, Math.max(0, k * 1.6 - m.j / g.imanes.length * .6)); m.visible = kj > .01;
      m.scale.setScalar(Math.max(.001, kj < 1 ? kj * 1.25 : 1 + Math.sin(t * 8 + m.j) * .1)); m.rotation.z = Math.sin(t * 4 + m.j) * .1; });
    // hilitos de pegamento estirado al despegar
    g.hilos = [-.7, -.25, .2, .65].map(f => { const h = group([f * W / 2, 0, .02], g); det(F.rect(.035, 1, .015), pega, [0, .5, 0], h); h.visible = false; return h; });
    g.despega = k => { const e = Math.min(1, Math.max(0, k)); ci.position.y = e * .55; g.hilos.forEach((h, i) => { h.visible = e > .02 && e < .95; h.scale.set(1 - e * .6, Math.max(.001, e * .55), 1); }); };
    g.moja(o.moja ?? 0); g.agarra(0, 0); return g; }
  // PM.sopladorVidrio(pos, o, padre) (23-dic 18:00, Navidad Cósmica ep. 25): CAÑA DE SOPLADOR DE VIDRIO de cartulina con BURBUJA que crece.
  //   Origen = boquilla (ponla en la boca del chibi); la caña va hacia +x (o.largo 1.1) un poco inclinada (o.inc -.08). En la punta, la burbuja:
  //   g.update(t, {infla 0..1 (crece de gotita a esfera de radio o.r .26), calor 0..1 (al ROJO VIVO naranja, se enfría del borde al centro),
  //   platea 0..1 (espejo PLATEADO que se llena desde abajo), sopla 0..1 (rayitas de aire viajan por la caña), fuego 0..1 (fogata de papel
  //   debajo de la punta, si o.fuego)}). g.bola = grupo de la burbuja (posición local g.punta); g.tapa = tapita dorada de esfera (oculta).
  //   o.color = color del vidrio terminado (0xe8283c rojo de esfera; null = vidrio azulito). Sirve para esferas, focos, botellas, vidrio.
  function sopladorVidrio(pos, o = {}, parent = null) { const g = group(pos, parent), L = o.largo ?? 1.1, R = o.r ?? .26, inc = o.inc ?? -.08;
    const cana = group([0, 0, 0], g); cana.rotation.z = inc;
    pz(F.rect(L, .045, .02), 0x6b6f7a, [L / 2, 0, 0], cana, { tinta: .01, papel: .03 });
    pz(F.rect(.26, .075, .03), 0x9a6a3e, [.3, 0, .01], cana, { tinta: .01, papel: .04 });                          // agarradera de madera
    for (const x of [.22, .3, .38]) det(F.rect(.012, .075, .004), 0x7a4f2a, [x, 0, .026], cana);
    const aires = [0, 1, 2].map(i => { const d = det(F.rect(.1, .022, .01), 0xffffff, [0, .06, .02], cana); d.i = i; return d; });
    const bola = g.bola = group([L + R * .9, 0, .02], cana); g.punta = [Math.cos(inc) * (L + R * .9), Math.sin(inc) * (L + R * .9)];
    const vidrio = pz(F.circ(R), o.color === undefined ? 0xe8283c : (o.color ?? 0xcfefff), [0, 0, 0], bola, { tinta: .014, papel: false });
    const plata = group([0, 0, .012], bola); det(F.circ(R * .9), 0xdfe3ec, [0, 0, 0], plata); det(F.elipse(R * .5, R * .16), 0xb9bfcc, [0, -R * .55, .002], plata);
    const caliente = group([0, 0, .02], bola); det(F.circ(R * .96), 0xff8a2a, [0, 0, 0], caliente); det(F.circ(R * .62), 0xffc24a, [0, 0, .002], caliente); det(F.circ(R * .3), 0xfff1a0, [0, 0, .004], caliente);
    const brillo = group([0, 0, .03], bola); det(F.elipse(R * .2, R * .11), 0xffffff, [-R * .42, R * .45, 0], brillo, .6); det(F.circ(R * .07), 0xffffff, [-R * .15, R * .62, 0], brillo);
    const cuello = pz(F.rect(R * .5, R * .35, .02), 0xcfd6e0, [-R * .92, 0, -.005], bola, { tinta: .01, papel: false });
    g.tapa = group([-R * 1.02, 0, .01], bola); g.tapa.rotation.z = Math.PI / 2; pz(F.rect(R * .55, R * .22, .02), 0xffc83d, [0, 0, 0], g.tapa, { tinta: .01, papel: false });
    det(F.arco(R * .14, .02, 0, Math.PI), 0xb88a1a, [0, R * .14, .004], g.tapa); g.tapa.visible = false;
    const fuego = group([L + R * .9, -R - .1, -.03], cana); fuego.rotation.z = -inc; fuego.visible = !!o.fuego;
    const llamas = [[-.12, .7, 0xff6a2a], [.12, .75, 0xff6a2a], [0, 1, 0xff9a2a], [0, .55, 0xffd24a]].map(([x, h, c], i) => { const l = group([x, 0, i * .004], fuego);
      pz(F.gota(.42 * h), c, [0, .16 * h, 0], l, { tinta: .012, papel: false }); l.f = i * 1.7; return l; });
    for (const x of [-.14, .14]) pz(F.rect(.34, .07, .03), 0x7a4f2a, [x, -.04, .02], fuego, { tinta: .01, papel: .04, rot: x > 0 ? -.35 : .35 });
    g.update = (t, e = {}) => { const inf = e.infla ?? 1, ca = e.calor ?? 0, pl = e.platea ?? 0, so = e.sopla ?? 0, fu = e.fuego ?? (o.fuego ? 1 : 0);
      const sb = .22 + .78 * inf; bola.scale.setScalar(Math.max(.001, sb)); bola.position.x = L + R * .9 * sb;
      cuello.visible = inf < .97; caliente.visible = ca > .02; caliente.scale.setScalar(Math.max(.001, ca * (1 + Math.sin(t * 9) * .02)));
      plata.visible = pl > .02; plata.scale.set(Math.max(.001, Math.min(1, pl * 1.6)), Math.max(.001, pl), 1); plata.position.y = -R * .9 * (1 - pl);
      brillo.visible = ca < .6;
      aires.forEach(d => { const q = (t * 1.6 + d.i / 3) % 1; d.visible = so > .05; d.position.x = .45 + q * (L - .5); d.scale.x = Math.max(.001, so * Math.sin(q * Math.PI)); });
      fuego.visible = fu > .02; fuego.scale.setScalar(Math.max(.001, fu)); llamas.forEach(l => { l.scale.set(1 + Math.sin(t * 11 + l.f) * .08, 1 + Math.sin(t * 13 + l.f) * .14, 1); }); };
    g.update(0); return g; }
  // PM.piernaCorte(pos, o, padre) (23-dic 21:30, pies hinchados): CORTE de lado de una PIERNA chibi (rodilla arriba, pie con dedos hacia +x,
  //   talón en x≈0, suela en y=0, rodilla en y≈2.1; ancho ≈ 1.45). Por dentro: VENA azul que sube del pie a la rodilla con 3 compuertas
  //   amarillas, MÚSCULO de la pantorrilla chibi (carita) y corazoncito arriba (o.corazon) con flechita. g.bomba(t, k 0..1): el músculo se
  //   APRIETA Y SUELTA (~1.4 veces/s) y aprieta los ojos; con k 0 se duerme (ojitos cerrados). g.sangre(t, k): bolitas rojas: k 1 suben por la
  //   vena hasta el corazón; k 0 se quedan ESTANCADAS en el tobillo bamboleándose. g.liquido(t, k): gotitas azules que se salen de la vena
  //   al tobillo. g.hincha(k): pie y tobillo se inflan y se ponen rosados. g.flex(a): el pie gira en el tobillo (a > 0 punta abajo, pedal).
  //   Sirve para circulación, várices, viajes largos, estar parado o sentado mucho, ejercicio, calambres. o: {s 1, piel, corazon true}
  function piernaCorte(pos, o = {}, parent = null) { const g = group(pos, parent), piel = o.piel ?? 0xe8b48c, CL = mez(piel, 0xffffff, .45), VE = 0x5b6bff, RO = 0xe8283f;
    g.scale.setScalar(o.s ?? 1);
    // pierna (rodilla → tobillo)
    const leg = [[-.34, 2.12], [.26, 2.12], [.25, 1.6], [.2, 1.0], [.17, .5], [.14, .3], [-.24, .3], [-.27, .6], [-.4, 1.05], [-.46, 1.45], [-.4, 1.85]];
    pz(blob(leg), piel, [0, 0, 0], g, { tinta: .018, papel: .05 });
    det(blob(leg.map(([x, y]) => [x * .8 - .02, y * .96 + .05])), CL, [0, 0, .012], g);                        // "corte" claro por dentro
    pz(F.rect(.72, .1, .03), osc(piel, .85), [-.04, 2.12, .02], g, { tinta: .012, papel: false });             // filo de la rodilla
    // pie (gira en el tobillo)
    const pv = g.pie = group([-.03, .34, .004], g), pf = group([0, 0, 0], pv);
    const foot = [[-.24, .1], [-.26, -.12], [-.22, -.3], [-.05, -.35], [.5, -.35], [.86, -.3], [.94, -.2], [.88, -.1], [.6, -.04], [.3, .05], [.17, .12]];
    const fp = pz(blob(foot), piel, [0, 0, 0], pf, { tinta: .018, papel: .05 }); const fm = fp.children[0]; fm.material = fm.material.clone();
    const fc = det(blob(foot.map(([x, y]) => [x * .84 + .03, y * .8 - .02])), CL, [0, 0, .012], pf); const fcm = fc.children[0]; fcm.material = fcm.material.clone();
    pz(F.elipse(.09, .08), piel, [.86, -.22, .014], pf, { tinta: .012, papel: false }); det(F.elipse(.04, .03), 0xfff0e8, [.9, -.2, .024], pf);
    linea([[.7, -.22], [.35, -.2], [.1, -.12], [0, .05]], .035, VE, pf, .02);                                  // vena del pie
    // vena de la pierna
    const ruta = [[-.03, .34], [-.06, .8], [-.08, 1.3], [-.08, 1.8], [-.08, 2.15]]; linea(ruta, .07, VE, g, .02);
    det(F.circ(.05), VE, [-.03, .34, .02], g);
    const largo = []; { let s = 0; largo.push(0); for (let i = 1; i < ruta.length; i++) { s += Math.hypot(ruta[i][0] - ruta[i - 1][0], ruta[i][1] - ruta[i - 1][1]); largo.push(s); } }
    const punto = u => { const s = u * largo[largo.length - 1]; let i = 1; while (i < largo.length - 1 && largo[i] < s) i++; const q = (s - largo[i - 1]) / (largo[i] - largo[i - 1]);
      return [ruta[i - 1][0] + (ruta[i][0] - ruta[i - 1][0]) * q, ruta[i - 1][1] + (ruta[i][1] - ruta[i - 1][1]) * q]; };
    for (const y of [.85, 1.35, 1.85]) for (const sx of [-1, 1]) det(F.rect(.025, .09, 0), 0xffd640, [-.08 + sx * .03, y, .04], g, sx * .6);   // compuertas
    // músculo de la pantorrilla con carita
    const mu = g.musculo = group([-.24, 1.32, .03], g), mc = group([0, 0, 0], mu);
    pz(blob([[0, .42], [.13, .3], [.16, 0], [.12, -.3], [0, -.42], [-.12, -.3], [-.15, 0], [-.12, .3]]), 0xff7a8a, [0, 0, 0], mc, { tinta: .014, papel: .04 });
    for (const x of [-.06, 0, .06]) linea([[x, .28], [x * 1.3, 0], [x, -.28]], .008, 0xe85a6e, mc, .012);
    const mh = group([0, .06, .02], mc); const ojos = [-1, 1].map(sx => { const e = group([sx * .05, 0, 0], mh); det(F.elipse(.018, .028), INK, [0, 0, 0], e); return e; });
    const dorm = [-1, 1].map(sx => det(F.rect(.04, .012, .006), INK, [sx * .05, 0, .002], mh)); const apr = [-1, 1].map(sx => det(tubo([[-.02, .012], [.015, 0], [-.02, -.012]].map(([x, y]) => [x * sx, y]), .009, .009), INK, [sx * .05, 0, .002], mh));
    const bf = det(F.arco(.03, .01, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.05, .003], mh);
    // corazón arriba
    g.cor = group([-.08, 2.48, .03], g); pz(F.corazon(.42), 0xff3b5c, [0, 0, 0], g.cor, { tinta: .014, papel: .04 }); g.cor.visible = o.corazon ?? true;
    det(F.poly([[-.06, 2.2], [.06, 2.2], [.06, 2.28], [.11, 2.28], [0, 2.38], [-.11, 2.28], [-.06, 2.28]]), RO, [0, 0, .03], g);
    // bolitas de sangre
    let sm = 21; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const bol = Array.from({ length: 9 }, (_, i) => { const b = pz(F.circ(.045), RO, [0, 0, .05], g, { tinta: .008, papel: false }); b.f = i / 9; b.e = rnd(); return b; });
    // gotitas de líquido
    const gl = Array.from({ length: 7 }, (_, i) => { const d = pz(F.gota(.08), 0x8fd3ff, [0, 0, .045], g, { tinta: .008, papel: false }); d.a = -.9 + i * .5; d.f = i * .29; return d; });
    let kb = 0, kh = 0;
    g.bomba = (t, k) => { kb = k; const q = Math.max(0, Math.sin(t * 9)) * k; mc.scale.set(1 + .28 * q, 1 - .16 * q, 1);
      ojos.forEach(e => e.visible = k > .05 && q < .35); apr.forEach(a => a.visible = k > .05 && q >= .35); dorm.forEach(d => d.visible = k <= .05); bf.visible = q < .35;
      mu.position.x = -.24 + .03 * q; };
    g.sangre = (t, k) => bol.forEach(b => { const uf = (b.f + t * .32) % 1, us = .02 + b.f * .16 + Math.sin(t * 3 + b.e * 6) * .012;
      const u = us + (uf - us) * k; const [x, y] = punto(Math.min(1, u)); b.position.set(x + (1 - k) * (b.e - .5) * .12, y, .05); b.scale.setScalar(Math.max(.001, k > .5 ? Math.min(1, (1 - uf) * 8) : 1)); });
    g.liquido = (t, k) => gl.forEach(d => { const q = (t * .45 + d.f) % 1, r = .06 + q * .22; d.visible = k > .02;
      d.position.set(-.03 + Math.cos(d.a) * r * 1.2, .3 + Math.sin(d.a) * r * .6 - .02, .045); d.rotation.z = d.a - Math.PI / 2; d.scale.setScalar(Math.max(.001, k * Math.min(1, Math.sin(q * Math.PI) * 1.6))); });
    g.hincha = k => { kh = Math.max(0, Math.min(1, k)); pf.scale.set(1 + .12 * kh, 1 + .32 * kh, 1); pf.position.y = -.03 * kh; const c = mez(piel, 0xff9a9a, .45 * kh); fm.material.color.setHex(c); fcm.material.color.setHex(mez(CL, 0xffc4c4, .5 * kh)); };
    g.flex = a => { pv.rotation.z = -a; };
    g.bomba(0, 0); g.sangre(0, 1); g.liquido(0, 0); g.hincha(0); return g; }
  // PM.bacalao(pos, o, padre) (23-dic 13:30, bacalao salado): BACALAO SECO EN SALAZÓN de cartulina (la "tabla" abierta, ancha arriba y
  //   angosta abajo con su colita, piel gris en las orillas, lasquitas y CRISTALES DE SAL blancos). Mide ≈ o.h de alto (1) y .78·h de ancho;
  //   origen = centro. g.sal(k 0..1): se ven los cristales de sal; g.gotas(t, k 0..1): gotitas de AGUA azul que salen de él hacia los lados
  //   (la sal le saca el agua); g.remojo(k 0..1): se "rehidrata": se esponja, la sal desaparece y toma tono más blanco-rosado;
  //   g.cara(e) 'feliz'|'apretada'|'abierta'|'ninguna' (carita opcional, o.cara); g.parpadea(t, f). Sirve para cena navideña, salazón,
  //   conservas, ósmosis, comida seca. o: {h 1, cara 'ninguna', color 0xf1e2b8}
  function bacalao(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.h ?? 1, k = H;
    const cuerpo = group([0, 0, 0], g), col = o.color ?? 0xf1e2b8;
    const contorno = [[-.4, .44], [-.2, .5], [0, .47], [.2, .5], [.4, .44], [.36, .18], [.24, -.1], [.1, -.33], [.07, -.4], [.0, -.42], [-.07, -.4], [-.1, -.33], [-.24, -.1], [-.36, .18]].map(([x, y]) => [x * k, y * k]);
    pz(blob(contorno), 0x9c9a8c, [0, 0, 0], cuerpo, { tinta: .016, papel: .05 });                                                     // piel gris (orilla)
    const carne = det(blob(contorno.map(([x, y]) => [x * .86, y * .9 + .02 * k])), col, [0, 0, .03], cuerpo);
    const rosa = det(blob(contorno.map(([x, y]) => [x * .86, y * .9 + .02 * k])), 0xfbeee6, [0, 0, .032], cuerpo); rosa.visible = false;
    const cola = group([0, -.42 * k, -.005], cuerpo); pz(F.poly([[0, .04 * k], [-.2 * k, -.18 * k], [-.06 * k, -.13 * k], [0, -.17 * k], [.06 * k, -.13 * k], [.2 * k, -.18 * k]]), 0x9c9a8c, [0, 0, 0], cola, { tinta: .014, papel: .04 });
    for (const sx of [-1, 1]) linea([[0, 0], [sx * .1 * k, -.12 * k]], .008 * k, osc(0x9c9a8c, .75), cola, .02);
    const fibras = group([0, 0, .036], cuerpo);
    for (const [y, w] of [[.3, .5], [.14, .4], [-.02, .3], [-.18, .18]]) linea([[-w / 2 * k, y * k], [0, (y - .04) * k], [w / 2 * k, y * k]], .009 * k, osc(col, .84), fibras, 0);
    linea([[0, .4 * k], [0, -.34 * k]], .012 * k, osc(col, .8), fibras, 0);
    let sm = 13; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const sales = []; for (let i = 0; i < 18; i++) { const y = .42 - rnd() * .72, w = Math.max(.05, .34 * (y + .42) / .84 + .04), x = (rnd() * 2 - 1) * w;
      const c = det(F.rect(.045 * k, .045 * k, 0), 0xffffff, [x * k, y * k, .04], cuerpo, rnd() * 1.5); c.s0 = .7 + rnd() * .6; sales.push(c); }
    // carita
    const h = g.head = group([0, .2 * k, .045], cuerpo); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .1 * k, 0, 0], h); det(F.elipse(.035 * k, .055 * k), INK, [0, 0, 0], e); det(F.elipse(.013 * k, .02 * k), 0xffffff, [.01 * k, .022 * k, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .1 * k, .1 * k, .002], h); det(F.rect(.06 * k, .016 * k, .01), INK, [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.04 * k, .022 * k), 0xff8a9a, [sx * .17 * k, -.06 * k, .002], h);
    const bocas = { feliz: det(F.arco(.05 * k, .016 * k, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.03 * k, .004], h),
      apretada: det(tubo([[-.07, -.01], [-.035, .015], [0, -.01], [.035, .015], [.07, -.01]].map(([x, y]) => [x * k, y * k]), .016 * k, .016 * k), 0x7a1f30, [0, -.08 * k, .004], h) };
    { const b = bocas.abierta = group([0, -.08 * k, .004], h); det(blob([[-.05, .018], [.05, .018], [.036, -.03], [0, -.045], [-.036, -.03]].map(([x, y]) => [x * k, y * k])), 0x7a1f30, [0, 0, 0], b); det(F.elipse(.024 * k, .011 * k), 0xff8a9a, [0, -.026 * k, .002], b); }
    g.cara = e => { h.visible = e !== 'ninguna'; for (const q in bocas) bocas[q].visible = q === e; };
    g.parpadea = (t, f = 0) => { const c = (t * .7 + f) % 3.1 < .12 ? .12 : 1; h.ojos.forEach(e => e.scale.y = c); };
    // gotitas de agua que salen
    const gotas = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + .3, gg = group([0, 0, .06], g); pz(F.gota(.09 * k), 0x5ab4ff, [0, 0, 0], gg, { tinta: .01, papel: false }); gg.a = a; gg.f = i * .37; gg.visible = false; gotas.push(gg); }
    g.gotas = (t, kk) => gotas.forEach(gg => { const u = ((t * .9 + gg.f) % 1); gg.visible = kk > .02; const r = (.3 + u * .5) * k;
      gg.position.set(Math.cos(gg.a) * r * 1.1, Math.sin(gg.a) * r * .9, .06); gg.rotation.z = gg.a - Math.PI / 2; gg.scale.setScalar(Math.max(.001, kk * Math.sin(u * Math.PI))); });
    g.sal = kk => sales.forEach(c => { c.visible = kk > .02; c.scale.setScalar(Math.max(.001, kk * c.s0)); });
    g.remojo = kk => { const e = 1 + .07 * kk; cuerpo.scale.set(e, 1 + .03 * kk, 1); rosa.visible = kk > .5; g.sal(1 - kk); };
    g.cara(o.cara ?? 'ninguna'); g.sal(1); return g; }


  // PM.termometroPoste(pos, o, padre) (24-dic 13:30, escarcha del carro): POSTE METEOROLÓGICO de cartulina: palo de madera, casita blanca de
  //   persianas (abrigo del termómetro) arriba a o.h (1.5) con pantallita que muestra la lectura, y FLECHA DE ALTURA doble (amarilla) del suelo
  //   a la casita (a la derecha del palo). El fondo queda en y = 0. g.lectura('3 °C') cambia el texto; g.flecha(k 0..1) hace crecer la flecha;
  //   g.mece(t) la columpia tantito. o: {h 1.5, texto '3 °C', pantalla 0x1f2a5a, techo 0xff6b5b}. g.caja = grupo de la casita (para pops).
  function termometroPoste(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.h ?? 1.5, MAD = 0xb07a4a, PAN = o.pantalla ?? 0x1f2a5a;
    pz(F.rect(.09, H, .03), MAD, [0, H / 2, 0], g, { tinta: .014, papel: .05 });
    pz(F.rect(.36, .07, .02), osc(MAD, .8), [0, .035, .02], g, { tinta: .01, papel: false });
    const c = g.caja = group([0, H, .03], g);
    pz(F.rect(.64, .56, .04), 0xffffff, [0, 0, 0], c, { tinta: .016, papel: .05 });
    pz(F.poly([[-.4, .26], [.4, .26], [0, .44]]), o.techo ?? 0xff6b5b, [0, 0, .02], c, { tinta: .014, papel: .05 });
    for (const y of [-.2, -.14, .14, .2]) det(F.rect(.52, .028, .01), 0xc9d2e3, [0, y, .016], c);
    // termometrito a la izquierda de la pantalla
    det(F.rect(.045, .16, .02), 0xeef2f8, [-.23, .01, .02], c); det(F.circ(.04), 0xff4d5e, [-.23, -.07, .024], c); det(F.rect(.02, .1, .01), 0xff4d5e, [-.23, -.02, .026], c);
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = 150; const x = cv.getContext('2d');
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.37, .17), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .35 }));
    pz(F.rect(.41, .21, .02), osc(PAN, .7), [.05, .0, .02], c, { tinta: .01, papel: false }); scr.position.set(.05, 0, .045); c.add(scr);
    g.lectura = txt => { x.fillStyle = '#' + PAN.toString(16).padStart(6, '0'); x.fillRect(0, 0, cv.width, cv.height);
      let fs = 112; x.font = `900 ${fs}px Poppins, "Arial Black", sans-serif`; while (x.measureText(txt).width > cv.width * .9 && fs > 20) { fs -= 4; x.font = `900 ${fs}px Poppins, "Arial Black", sans-serif`; }
      x.fillStyle = '#ffe27a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, cv.width / 2, cv.height * .56); tx.needsUpdate = true; };
    // flecha de altura (doble punta) del suelo a la casita
    const y0 = .04, y1 = H - .3, AMA = 0xffc83d, fl = g.fl = group([.34, 0, .05], g);
    const eje = group([0, y0, 0], fl); pz(F.rect(.045, 1, .015), AMA, [0, .5, 0], eje, { tinta: .01, papel: false });
    const pb = pz(F.poly([[-.08, .12], [.08, .12], [0, 0]]), AMA, [0, y0, .01], fl, { tinta: .01, papel: false });
    const pa = pz(F.poly([[-.08, -.12], [.08, -.12], [0, 0]]), AMA, [0, y1, .01], fl, { tinta: .01, papel: false });
    g.flecha = k => { k = Math.max(0, Math.min(1, k)); fl.visible = k > .01; eje.scale.y = Math.max(.001, (y1 - y0) * k); pa.position.y = y0 + (y1 - y0) * k; };
    g.mece = (t, amp = .015) => { c.rotation.z = Math.sin(t * 2.2) * amp; };
    g.lectura(o.texto ?? '3 °C'); g.flecha(0); return g; }
  // PM.medidorHormona(pos, o, padre) (24-dic 18:00, Navidad Cósmica ep. 26, abrazos): MEDIDOR DE HORMONA de cartulina: tubo vertical
  //   redondeado con rayitas y líquido de color que SUBE o BAJA (g.nivel(k 0..1)), ícono redondo arriba (o.icono 'corazon' | 'rayo' | 'gota')
  //   y etiqueta de papel abajo (o.etiqueta, ancho o.we). g.flecha(d, k) flecha gorda a un lado del tubo (d = 1 sube verde, -1 baja roja,
  //   k 0..1 escala; o.lado ±1 de qué lado va). g.update(t): ícono y flecha laten. Base del tubo en y = 0 (etiqueta en y ≈ -.2); alto ≈ h + .45.
  //   o: {h 1.1, w .3, color 0xff5b8a, s}. Sirve para oxitocina/cortisol, adrenalina, melatonina, azúcar en sangre, cualquier "nivel" del cuerpo.
  function medidorHormona(pos, o = {}, parent = null) { const g = group(pos, parent), h = o.h ?? 1.1, w = o.w ?? .3, col = o.color ?? 0xff5b8a, lado = o.lado ?? 1;
    g.scale.setScalar(o.s ?? 1);
    pz(F.rect(w, h, w / 2), 0xffffff, [0, h / 2, 0], g, { tinta: .016, papel: .06 });
    const bw = w - .1, bh = h - .1, fl = group([0, .05, .012], g);
    det(F.rect(bw, bh, bw / 2 - .005), col, [0, bh / 2, 0], fl); det(F.rect(.035, bh * .78, .017), mez(col, 0xffffff, .5), [-bw * .22, bh / 2, .006], fl);
    for (let i = 1; i < 5; i++) det(F.rect(.07, .018, .009), 0x8a94a8, [-lado * (w / 2 - .06), i * h / 5, .03], g);
    const ic = g.icono = group([0, h + .2, .03], g); pz(F.circ(.19), 0xffffff, [0, 0, 0], ic, { tinta: .014, papel: .04 });
    const tipo = o.icono ?? 'corazon';
    if (tipo === 'corazon') pz(F.corazon(.4), col, [0, -.03, .015], ic, { tinta: .01, papel: false });
    else if (tipo === 'rayo') pz(F.rayo(.3), col, [0, 0, .015], ic, { tinta: .01, papel: false });
    else pz(F.gota(.3), col, [0, .02, .015], ic, { tinta: .01, papel: false });
    if (o.etiqueta) g.etiqueta = letrero([0, -.18, .04], o.etiqueta, { w: o.we ?? .95, h: .26, hilos: false, color: 0xffffff, borde: col, tinta: '#' + osc(col, .55).toString(16).padStart(6, '0') }, g);
    const flecha = (c, rot) => { const f = group([lado * (w / 2 + .24), h * .55, .04], g); f.rotation.z = rot;
      pz(F.poly([[0, .24], [.17, .03], [.065, .03], [.065, -.2], [-.065, -.2], [-.065, .03], [-.17, .03]]), c, [0, 0, 0], f, { tinta: .012, papel: .03 }); f.visible = false; return f; };
    const fu = flecha(0x2ec46a, 0), fd = flecha(0xe8283c, Math.PI); let dd = 0, kf = 0;
    g.flecha = (d, k = 1) => { dd = d; kf = Math.max(.001, k); fu.visible = d > 0 && k > .01; fd.visible = d < 0 && k > .01; fu.scale.setScalar(kf); fd.scale.setScalar(kf); };
    let kk = 0; g.nivel = k => { kk = Math.max(0, Math.min(1, k)); fl.scale.y = Math.max(.001, kk); fl.visible = kk > .005; };
    g.update = t => { ic.scale.setScalar(1 + .06 * Math.max(0, Math.sin(t * 7))); [fu, fd].forEach((f, i) => { f.scale.setScalar(kf); f.position.y = h * .55 + (i ? -1 : 1) * Math.abs(Math.sin(t * 5)) * .05; }); };
    g.nivel(o.nivel ?? .5); g.update(0); return g; }
  // PM.matitaQuelite(pos, o, padre) (24-dic 21:30, romeritos): MATITA de cartulina con base en y = 0. o.tipo 'romerito' (default) = QUELITE de
  //   hojas CARNOSAS (cápsulas gorditas verde claro, tallitos verdes, como romerito, verdolaga, quelite salado) | 'romero' = ramita LEÑOSA de
  //   romero (tallo café y hojitas-aguja verde oscuro con florecitas lila). g.crece(k 0..1): los tallos brotan desde la base, uno tras otro,
  //   con rebote (sirve para "brota del suelo"); g.mece(t, amp): se mecen con el aire. o: {s 1, n 5 tallos, alto .55, color, flores:true}.
  //   Para "manojo" de mercado pon o.manojo:true (tallos juntos y amarrados con un listón rojo).
  function matitaQuelite(pos, o = {}, parent = null) { const g = group(pos, parent), rom = o.tipo === 'romero', n = o.n ?? (rom ? 3 : 5), H = o.alto ?? (rom ? .7 : .55);
    g.scale.setScalar(o.s ?? 1); const col = o.color ?? (rom ? 0x3f6b46 : 0x7cc95a), tal = rom ? 0x7a5a3a : 0x5aa84a;
    g.tallos = Array.from({ length: n }, (_, i) => { const u = n > 1 ? i / (n - 1) - .5 : 0, a = u * (o.manojo ? .45 : 1.1), t = group([u * (o.manojo ? .04 : .12), 0, i % 2 ? .004 : 0], g);
      t.rotation.z = t.r0 = -a; const L = H * (1 - Math.abs(u) * .35);
      pz(capsula(L, .035, .035), tal, [0, L, 0], t, { tinta: .008, papel: .025 });
      const nh = rom ? 7 : 5;
      for (let j = 0; j < nh; j++) { const y = L * (.25 + .72 * j / (nh - 1)), sx = j % 2 ? 1 : -1, hj = group([0, y, .006], t); hj.rotation.z = sx * (rom ? 1.0 : .75);
        if (rom) pz(capsula(.16, .022, .016), col, [0, .16, 0], hj, { tinta: .006, papel: .02 });
        else { pz(capsula(.15, .06, .05), col, [0, .15, 0], hj, { tinta: .008, papel: .025 }); det(F.elipse(.012, .05), mez(col, 0xffffff, .45), [-.012, .08, .01], hj); } }
      if (rom && o.flores !== false) for (const yy of [.55, .8]) pz(F.estrella(5, .04, .02), 0xb48cff, [.03, L * yy, .012], t, { tinta: .005, papel: false });
      if (!rom) for (const sx of [-1, 1]) { const hj = group([0, L, .006], t); hj.rotation.z = sx * .3; pz(capsula(.13, .055, .045), col, [0, .13, 0], hj, { tinta: .008, papel: .025 }); }
      t.L = L; return t; });
    if (o.manojo) { pz(F.rect(.16, .07, .03), 0xe8283c, [0, .12, .02], g, { tinta: .008, papel: .02 }); det(F.rect(.03, .14, 0), 0xe8283c, [.06, .04, .03], g, .3); }
    let kk = 1; g.crece = k => { kk = k; g.tallos.forEach((t, i) => { const u = Math.max(0, Math.min(1, k * (1 + n * .18) - i * .18)), sp = u <= 0 ? .001 : Math.max(.001, 1 + Math.sin(u * Math.PI * 1.5) * (1 - u) * .35) * Math.min(1, u * 1.4);
      t.scale.set(Math.max(.001, Math.min(1, u * 2)), sp, 1); t.visible = u > 0; }); };
    g.mece = (t, amp = .05) => g.tallos.forEach((tl, i) => { tl.rotation.z = tl.r0 + Math.sin(t * 2.2 + i * 1.3) * amp; });
    g.crece(o.k ?? 1); return g; }
  // PM.papelRegalo(pos, o, padre) (25-dic 13:30, papel de regalo que no se recicla): HOJA DE PAPEL DE REGALO de cartulina que se ARRUGA en
  //   bolita y se DESARRUGA (animable). o.brillo true = papel METÁLICO/brillante (franjas de brillo blancas y chispitas de diamantina que
  //   titilan) y trae CAPAS separables (papel + lámina plateada + capa de color con diamantina); false = papel mate con estrellitas.
  //   g.arruga(k 0..1): 0 = hoja extendida, 1 = bolita (la hoja se encoge girando y aparece la bola con dobleces). g.arrugas(k): rayitas de
  //   dobleces sobre la hoja (quedó "arrugada" al reabrirse). g.capas(k 0..1) (solo brillo): vista "en sándwich" que separa las capas hacia
  //   arriba/abajo; g.capasG = [color, metal, papel]. g.titila(t): chispitas que brillan. o: {w .9, h .7, color, patron, r .26 (bola), s 1}.
  //   Sirve para regalos, envolturas, papel arrugado, cartas hechas bolita, basura, "lo hizo bolita y lo aventó".
  function papelRegalo(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .9, H = o.h ?? .7, col = o.color ?? 0xe8283c, br = !!o.brillo, R = o.r ?? .26;
    g.scale.setScalar(o.s ?? 1); let sm = o.semilla ?? 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.hoja = group([0, 0, 0], g); g.chis = [];
    const top = group([0, 0, .02], g.hoja); pz(F.rect(W, H, .02), col, [0, 0, 0], top, { tinta: .012, papel: br ? false : .05 });
    const pc = o.patron ?? (br ? 0xfff2a8 : 0xffffff);
    for (let yy = -H / 2 + .1, r = 0; yy < H / 2 - .05; yy += .2, r++) for (let xx = -W / 2 + .1 + (r % 2) * .1; xx < W / 2 - .05; xx += .2) {
      const c = det(F.estrella(br ? 4 : 5, br ? .04 : .045, br ? .012 : .02), pc, [xx, yy, .014], top, rnd() * 3); c.f = rnd(); if (br) g.chis.push(c); }
    if (br) { for (const x of [-.25, .12]) { const s = det(F.poly([[-.05, -H / 2 + .02], [.06, -H / 2 + .02], [.14, H / 2 - .02], [.03, H / 2 - .02]]), 0xffffff, [x * W, 0, .012], top);
        s.children[0].material = s.children[0].material.clone(); s.children[0].material.transparent = true; s.children[0].material.opacity = .45; s.children[0].material.depthWrite = false; }
      g.capasG = [top];
      const metal = group([0, 0, .0], g.hoja); pz(F.rect(W, H, .02), 0xc9ced8, [0, 0, 0], metal, { tinta: .012, papel: false });
      for (let i = 0; i < 4; i++) det(F.rect(W * .9, .018, .004), 0xffffff, [0, -H * .3 + i * H * .2, .013], metal);
      const pap = group([0, 0, -.02], g.hoja); pz(F.rect(W, H, .02), 0xe2c48f, [0, 0, 0], pap, { tinta: .012, papel: .06 });
      g.capasG.push(metal, pap); metal.visible = pap.visible = false; }
    g.marcas = group([0, 0, .03], g.hoja); for (let i = 0; i < 6; i++) { const x0 = (rnd() - .5) * W * .8, y0 = (rnd() - .5) * H * .8, a = rnd() * 3;
      const L = .16 + rnd() * .2; det(tubo([[x0 - Math.cos(a) * L, y0 - Math.sin(a) * L], [x0 + (rnd() - .5) * .06, y0 + (rnd() - .5) * .06], [x0 + Math.cos(a + .5) * L, y0 + Math.sin(a + .5) * L]], .012, .012), osc(col, .62), [0, 0, 0], g.marcas); }
    g.bola = group([0, 0, .04], g); const bp = []; for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2, rr = R * (.84 + rnd() * .24); bp.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    pz(F.poly(bp), col, [0, 0, 0], g.bola, { tinta: .014, papel: br ? false : .05 });
    for (let i = 0; i < 7; i++) { const a = rnd() * 6.3, r0 = R * .15 + rnd() * R * .3, r1 = R * (.6 + rnd() * .25);
      det(tubo([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a + .4) * (r0 + r1) / 2, Math.sin(a + .4) * (r0 + r1) / 2], [Math.cos(a + .1) * r1, Math.sin(a + .1) * r1]], .014, .01), osc(col, .6), [0, 0, .014], g.bola); }
    for (let i = 0; i < (br ? 6 : 3); i++) { const a = rnd() * 6.3, r = rnd() * R * .6; const c = det(F.estrella(4, br ? .035 : .04, br ? .01 : .018), pc, [Math.cos(a) * r, Math.sin(a) * r, .02], g.bola, rnd() * 3); c.f = rnd(); if (br) g.chis.push(c); }
    if (br) det(F.poly([[-R * .5, R * .25], [-R * .2, R * .6], [-R * .05, R * .45], [-R * .35, R * .1]]), 0xffffff, [0, 0, .018], g.bola);
    const c01 = v => Math.max(0, Math.min(1, v)), ez = v => v * v * (3 - 2 * v);
    g.arruga = k => { k = c01(k); const sh = 1 - .88 * ez(c01(k / .7)); g.hoja.scale.set(sh, sh * (1 - .15 * Math.sin(k * 9)), 1); g.hoja.rotation.z = k * .7; g.hoja.visible = k < .72;
      const kb = c01((k - .45) / .55); g.bola.scale.setScalar(Math.max(.001, kb < 1 ? ez(kb) * (1 + .18 * Math.sin(kb * Math.PI)) : 1)); g.bola.visible = kb > .01; g.bola.rotation.z = (1 - kb) * 1.2; };
    g.arrugas = k => { g.marcas.visible = k > .02; g.marcas.scale.setScalar(Math.max(.001, c01(k))); };
    g.capas = k => { if (!g.capasG) return; k = c01(k); const [t, m, p] = g.capasG; m.visible = p.visible = k > .01;
      t.position.set(-.08 * k, .42 * k, .02 + .04 * k); t.rotation.z = .06 * k; m.position.set(0, 0, 0); p.position.set(.08 * k, -.42 * k, -.02); p.rotation.z = -.05 * k; };
    g.titila = t => g.chis.forEach(c => c.scale.setScalar(.6 + .55 * Math.abs(Math.sin(t * 5 + c.f * 9))));
    g.arruga(o.k ?? 0); g.arrugas(0); return g; }
  // PM.boteReciclaje(pos, o, padre) (25-dic 13:30): BOTE DE RECICLAJE chibi de cartulina (base en y = 0, alto o.h 1): cuerpo azul que se
  //   angosta abajo, nervaduras, símbolo blanco de reciclaje (tres flechas en triángulo), ojitos y TAPA con bisagra a la izquierda.
  //   g.abre(k 0..1) levanta la tapa · g.cara('feliz' | 'bleh' (lengua de fuera, "¡guácala!") | 'ok' (boca abierta contenta)) ·
  //   g.boca = y de la orilla de arriba (para meter/escupir cosas) · g.mira(dx) mueve las pupilas. o: {h 1, w .8, color 0x2f7de1}.
  function boteReciclaje(pos, o = {}, parent = null) { const g = group(pos, parent), h = o.h ?? 1, w = o.w ?? .8, col = o.color ?? 0x2f7de1, yt = g.boca = h * .86;
    pz(F.poly([[-w * .42, 0], [w * .42, 0], [w * .5, yt], [-w * .5, yt]]), col, [0, 0, 0], g, { tinta: .016, papel: .05 });
    for (const x of [-.3, 0, .3]) det(F.rect(.035, yt * .8, .004), osc(col, .82), [x * w, yt * .45, .013], g);
    pz(F.rect(w * 1.04, .07, .02), osc(col, .8), [0, yt - .02, .015], g, { tinta: .01, papel: false });
    const sy = yt * .36, S = w * .2, sim = group([0, sy, .03], g), V = [0, 1, 2].map(i => [Math.cos(Math.PI / 2 + i * 2.094) * S, Math.sin(Math.PI / 2 + i * 2.094) * S]);
    V.forEach((a, i) => { const b = V[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [b[0] - a[0], b[1] - a[1]], ang = Math.atan2(d[1], d[0]);
      det(tubo([[a[0] + d[0] * .12, a[1] + d[1] * .12], [b[0] - d[0] * .12, b[1] - d[1] * .12]], .045, .045), 0xffffff, [0, 0, 0], sim);
      det(F.poly([[.07, 0], [-.04, .06], [-.04, -.06]]), 0xffffff, [m[0] + d[0] * .12, m[1] + d[1] * .12, .004], sim, ang); });
    const cara = group([0, yt * .7, .03], g); g.pup = [];
    for (const sx of [-1, 1]) { det(F.elipse(.075, .09), 0xffffff, [sx * w * .17, 0, 0], cara); g.pup.push(det(F.circ(.04), 0x2a2238, [sx * w * .17, -.01, .006], cara)); }
    g.ojos = g.pup; const bo = {};
    bo.feliz = det(tubo([[-.07, -.12], [0, -.16], [.07, -.12]], .025, .025), 0x2a2238, [0, 0, 0], cara);
    bo.ok = group([0, 0, 0], cara); det(F.elipse(.07, .055), 0x2a2238, [0, -.14, 0], bo.ok); det(F.elipse(.045, .025), 0xff7a8a, [0, -.165, .004], bo.ok);
    bo.bleh = group([0, 0, 0], cara); det(tubo([[-.08, -.13], [.08, -.13]], .025, .025), 0x2a2238, [0, 0, 0], bo.bleh); det(F.elipse(.04, .06), 0xff7a8a, [.02, -.18, -.002], bo.bleh);
    for (const sx of [-1, 1]) det(tubo([[-.04, .03], [.04, -.03], [-.04, -.07]].map(([x, y]) => [x * sx, y]), .02, .02), 0x2a2238, [sx * w * .17, .0, .008], bo.bleh);
    g.cara = e => { Object.entries(bo).forEach(([k, v]) => v.visible = k === e); g.pup.forEach(p => p.visible = e !== 'bleh'); };
    g.mira = dx => g.pup.forEach((p, i) => p.position.x = (i ? 1 : -1) * w * .17 + dx * .03);
    g.tapa = group([-w * .53, yt + .02, .02], g); pz(F.rect(w * 1.08, .1, .03), osc(col, .9), [w * .54, .04, 0], g.tapa, { tinta: .014, papel: .04 });
    pz(F.rect(w * .26, .06, .02), osc(col, .7), [w * .54, .12, .005], g.tapa, { tinta: .01, papel: false });
    g.abre = k => { g.tapa.rotation.z = Math.max(0, Math.min(1, k)) * 1.25; };
    sombraPiso(g, w * .8); g.abre(0); g.cara(o.cara ?? 'feliz'); return g; }
  // ---- 25-dic 18:00 (nata del chocolate caliente) ----
  // PM.molinillo(pos, o, padre): MOLINILLO mexicano de madera de cartulina, parado (cabeza abajo en y = 0, mango hacia arriba hasta o.largo).
  // Cabeza de anillos tallados con rayitas y dos ARGOLLAS sueltas. g.gira(t, k): lo "frotan" entre las manos: tiembla de lado, las rayitas de
  // los anillos corren (parece que gira), las argollas brincan y salen rayitas de movimiento a los lados (k 0 = quieto → 1 = a toda velocidad).
  // o: {largo, color, s}
  function molinillo(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const L = o.largo ?? 1.05, col = o.color ?? 0xd9a066, os = osc(col, .72), cl2 = mez(col, 0xffffff, .3);
    const cuerpo = g.cuerpo = group([0, 0, 0], g);
    pz(F.rect(.07, L, .03), col, [0, L / 2 + .12, 0], cuerpo, { tinta: .01, papel: .035 });                                   // mango
    det(F.rect(.018, L * .9, .006), cl2, [-.014, L / 2 + .12, .016], cuerpo);
    pz(F.elipse(.07, .045), col, [0, L + .14, .005], cuerpo, { tinta: .01, papel: .03 });                                       // perilla de arriba
    const an = [[0, .3, .1], [.11, .26, .085], [.2, .22, .08], [-.1, .2, .07]];                                                // anillos (y, ancho, alto)
    g.rayas = [];
    an.forEach(([y, w, h], i) => { const a = pz(F.rect(w, h, .035), i % 2 ? osc(col, .9) : col, [0, y, .01 + i * .002], cuerpo, { tinta: .012, papel: .04 });
      for (let j = 0; j < 4; j++) { const r = det(F.rect(.018, h * .7, .004), os, [0, 0, .016], a); r.w = w; r.f = j / 4; g.rayas.push(r); } });
    g.argollas = [.03, .16].map((y, i) => { const r = pz(F.arco(.075, .022, 0, Math.PI * 2), osc(col, .8), [0, y, .03], cuerpo, { tinta: .008, papel: false }); r.y0 = y; r.scale.y = .45; r.f = i * 1.7; return r; });
    g.mov = [-1, 1].map(sx => { const m = group([sx * .27, .12, .02], g); for (const dy of [-.07, .07]) det(F.arco(.12, .02, sx > 0 ? -.6 : Math.PI - .6, sx > 0 ? .6 : Math.PI + .6), 0x6b4a2a, [0, dy, 0], m); return m; });
    g.gira = (t, k = 1) => { cuerpo.rotation.z = Math.sin(t * 38) * .05 * k; cuerpo.position.x = Math.sin(t * 38) * .02 * k;
      g.rayas.forEach(r => { const q = ((r.f + t * 2.6 * k) % 1 + 1) % 1; r.position.x = (q - .5) * r.w * .9; r.scale.x = Math.max(.001, Math.sin(q * Math.PI)); });
      g.argollas.forEach(r => { r.position.y = r.y0 + Math.abs(Math.sin(t * 21 + r.f)) * .05 * k; r.rotation.z = Math.sin(t * 17 + r.f) * .3 * k; });
      g.mov.forEach((m, i) => { m.visible = k > .15; m.scale.setScalar(Math.max(.001, k * (.8 + .25 * Math.sin(t * 25 + i * 2)))); }); };
    g.gira(0, 0); return g; }
  // PM.cucharaNata(pos, o, padre): CUCHARA de cartulina (mango hacia -x y arriba, cuenco a la derecha en el origen) que levanta una TELITA de nata
  // arrugada que cuelga y se columpia. g.cuelga(k, t): la telita sale estirándose (0 = no hay → 1 = cuelga larga). o: {color, nata, s}
  function cucharaNata(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const col = o.color ?? 0xc9d1de, na = o.nata ?? 0xf1d9a8;
    pz(F.rect(.5, .055, .025), col, [-.3, .06, 0], g, { tinta: .01, papel: .03, rot: .25 });
    pz(F.elipse(.12, .065), col, [0, 0, .005], g, { tinta: .012, papel: .035 }); det(F.elipse(.045, .02), 0xffffff, [-.04, .02, .016], g);
    const te = g.tela = group([.02, -.03, .02], g);
    const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push([Math.sin(u * 9) * .028 * (1 - u * .3), -u * .42]); }
    pz(tubo(pts, .11, .06), na, [0, 0, 0], te, { tinta: .01, papel: false });
    for (const [x, y] of [[.01, -.1], [-.015, -.22], [.012, -.33]]) det(tubo([[-.035, 0], [0, -.012], [.035, 0]], .01, .01), osc(na, .78), [x, y, .012], te);
    const gt = det(F.gota(.06), na, [0, -.45, .005], te); gt.rotation.z = Math.PI;
    g.cuelga = (k, t = 0) => { te.visible = k > .02; te.scale.set(1, Math.max(.001, k), 1); te.rotation.z = Math.sin(t * 3.2) * .14 * k; };
    g.cuelga(0); return g; }
  // PM.redNata(o, padre): por dentro de la leche (para PM.lupa.dentro o un corte): PROTEÍNAS (bolitas azules) y GRASA (gotitas amarillas) en el
  // líquido (superficie en y = 0, fondo en -o.prof). g.sube(t, k): suben a la superficie y se acomodan en fila; g.enlaza(t, k): se "toman de la
  // mano" (rayitas que las unen) y encima crece la telita de nata arrugada; g.evapora(t, k): rayitas de vapor blancas que suben del líquido.
  // o: {w (ancho), prof, n, liquido (color de fondo), aire (color de arriba)}
  function redNata(o = {}, parent = null) { const g = group([0, 0, 0], parent), W = o.w ?? 1.3, D = o.prof ?? .55, n = o.n ?? 10;
    let sm = o.semilla ?? 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    if (o.liquido !== undefined) det(F.rect(W + .1, D + .08, .02), o.liquido, [0, -D / 2 - .02, -.01], g);
    det(tubo(Array.from({ length: 13 }, (_, i) => [-W / 2 - .05 + (W + .1) * i / 12, Math.sin(i * 1.3) * .012]), .03, .03), osc(o.liquido ?? 0x7a3f22, .75), [0, 0, -.005], g);
    g.ps = Array.from({ length: n }, (_, i) => { const gr = i % 3 === 1; const b = gr ? pz(F.gota(.1), 0xffc83d, [0, 0, .01], g, { tinta: .008, papel: false }) : pz(F.circ(.06), 0x3d9bff, [0, 0, .01], g, { tinta: .01, papel: false });
      if (!gr) det(F.circ(.018), 0xffffff, [-.018, .018, .012], b); b.gr = gr; b.x0 = (rnd() - .5) * W * .85; b.y0 = -.1 - rnd() * (D - .15); b.xf = -W / 2 + .08 + (W - .16) * (i + .5) / n; b.f = rnd() * 6; return b; });
    g.links = g.ps.slice(0, -1).map((b, i) => { const l = det(F.rect(1, .022, .01), 0x1f4fbf, [0, 0, .004], g); l.i = i; return l; });
    const na = g.nataG = group([0, .05, .02], g); pz(tubo(Array.from({ length: 15 }, (_, i) => [-W / 2 + .03 + (W - .06) * i / 14, Math.sin(i * 2.2) * .02]), .085, .085), 0xf1d9a8, [0, 0, 0], na, { tinta: .01, papel: false });
    g.vap = Array.from({ length: 5 }, (_, i) => { const v = det(tubo([[0, 0], [.03, .07], [-.025, .15], [.02, .23]], .04, .04), 0x8fb6d6, [0, 0, .02], g); v.x = (i / 4 - .5) * W * .7; v.f = i * .23; return v; });
    let ks = 0, ke = 0;
    const pon = t => { g.ps.forEach(b => { const e = ks * ks * (3 - 2 * ks), jx = Math.sin(t * 2.2 + b.f) * .03 * (1 - e * .7), jy = Math.cos(t * 1.8 + b.f) * .02 * (1 - e * .7);
        b.position.set(lerp2(b.x0, b.xf, e) + jx, lerp2(b.y0, -.06, e) + jy, .01); b.rotation.z = b.gr ? Math.PI : 0; });
      g.links.forEach(l => { const a = g.ps[l.i].position, c = g.ps[l.i + 1].position; l.visible = ke > .02; l.position.set((a.x + c.x) / 2, (a.y + c.y) / 2, .004); l.scale.set(Math.max(.001, Math.hypot(c.x - a.x, c.y - a.y) * ke), 1, 1); l.rotation.z = Math.atan2(c.y - a.y, c.x - a.x); });
      const kn = Math.max(0, (ke - .45) / .55); na.visible = kn > .02; na.scale.set(Math.max(.001, kn), 1, 1); };
    const lerp2 = (a, b, k) => a + (b - a) * k;
    g.sube = (t, k) => { ks = Math.max(0, Math.min(1, k)); pon(t); };
    g.enlaza = (t, k) => { ke = Math.max(0, Math.min(1, k)); pon(t); };
    g.evapora = (t, k = 1) => g.vap.forEach(v => { const q = (t * .7 + v.f) % 1; v.visible = k > .02; v.position.set(v.x + Math.sin(t * 2 + v.f * 9) * .03, .05 + q * .35, .02); v.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); });
    g.sube(0, 0); g.evapora(0, 0); return g; }

  // PM.cajaCarton(pos, o, padre) (25-dic 21:30, gatos y cajas): CAJA DE CARTÓN ABIERTA de cartulina vista de frente (base en y = 0): fondo
  //   oscuro (el adentro), frente con orilla doblada, cinta canela, flechitas de "este lado arriba" y dos SOLAPAS que se abren a los lados.
  //   El frente va en z + o.prof (.3) y el fondo en z - .05: lo que pongas en z del grupo + (0 … prof) queda ADENTRO y el frente lo tapa
  //   (p. ej. un PM.gatoPM a la altura justa para que solo asomen orejas y ojos). g.alto = h (orilla de arriba, sin escalar).
  //   g.solapas(k 0..1): 0 = cerradas (tapan la boca), 1 = abiertas hacia los lados · g.tiembla(t, k): sacudida (algo se mueve adentro).
  //   o: {w .95, h .55, prof .3, color 0xc8935a, s 1}. Sirve para mudanzas, paquetes, regalos, gatos, escondites, "guardar en una caja".
  function cajaCarton(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .95, H = g.alto = o.h ?? .55, Z = o.prof ?? .3, col = o.color ?? 0xc8935a;
    g.scale.setScalar(o.s ?? 1); g.cuerpo = group([0, 0, 0], g); const tin = osc(col, .5);
    pz(F.rect(W * .94, H + .1, .02), osc(col, .6), [0, H / 2 - .02, -.05], g.cuerpo, { tinta: .012, papel: .05 });                      // fondo (adentro)
    g.frente = group([0, 0, Z], g.cuerpo);
    pz(F.rect(W, H + .07, .03), col, [0, H / 2 - .035, 0], g.frente, { tinta: .016, papel: .06 });
    det(F.rect(W, .06, .01), osc(col, .86), [0, H - .03, .016], g.frente);                                                              // orilla doblada
    det(F.rect(.15, H * .42, .004), 0xe9c690, [0, H * .76, .018], g.frente);                                                            // cinta canela
    for (const x of [-.31, -.19]) { det(tubo([[0, -.07], [0, .04]], .022, .022), tin, [x * W, H * .4, .02], g.frente); det(F.poly([[-.048, .03], [.048, .03], [0, .1]]), tin, [x * W, H * .4, .02], g.frente); }
    det(F.rect(W * .3, .022, .004), tin, [W * .25, H * .42, .02], g.frente); det(F.rect(W * .22, .022, .004), tin, [W * .21, H * .3, .02], g.frente);
    g.sol = [-1, 1].map(sx => { const h = group([sx * W / 2, H - .01, Z - .015], g.cuerpo);
      pz(F.poly([[0, -.045], [-sx * W * .47, -.035], [-sx * W * .47, .035], [0, .045]]), osc(col, 1.06), [0, 0, 0], h, { tinta: .014, papel: .06 }); h.sx = sx; return h; });
    g.solapas = k => { k = Math.max(0, Math.min(1, k)); g.sol.forEach(h => { h.rotation.z = -h.sx * 2.35 * k; h.position.z = Z + (k > .5 ? -.015 : .03); }); };
    g.tiembla = (t, k = 1) => { g.cuerpo.rotation.z = Math.sin(t * 31) * .035 * k; g.cuerpo.position.x = Math.sin(t * 23) * .012 * k; };
    g.solapas(o.abierta ?? 1); return g; }
  // PM.cuadradoIlusion(pos, o, padre) (25-dic 21:30): CUADRADO ILUSORIO DE KANIZSA de cartulina: cuatro "pacmans" (círculos con una muesca
  //   de 90° que apunta al centro) en las esquinas de un cuadrado de lado o.L; el ojo "ve" un cuadrado que NO está dibujado.
  //   Va ACOSTADO en el piso (aplastado en y por o.persp .38; persp 1 = de frente, como cartel). Centro del cuadrado en el origen del grupo.
  //   g.aparece(k 0..1): los pacmans saltan uno por uno · g.contorno(k 0..1): se dibuja el borde FANTASMA punteado (lo que imagina el cerebro)
  //   con un velo blanco tenue adentro · g.brilla(t, k): el velo palpita. o: {L .9, r .2, color 0x2a2238, persp .38, s 1}.
  //   Sirve para ilusiones ópticas, "el cerebro completa lo que falta", percepción, gatos que se sientan en cuadrados.
  function cuadradoIlusion(pos, o = {}, parent = null) { const g = group(pos, parent), L = o.L ?? .9, r = o.r ?? .2, col = o.color ?? 0x2a2238;
    g.scale.setScalar(o.s ?? 1); const pl = group([0, 0, 0], g); pl.scale.y = o.persp ?? .38; const E4 = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    g.velo = det(F.rect(L, L, 0), 0xffffff, [0, 0, -.004], pl); const vm = g.velo.children[0]; vm.material = vm.material.clone(); vm.material.transparent = true; vm.material.opacity = 0; vm.material.depthWrite = false;
    g.pacs = E4.map(([sx, sy], i) => { const dir = Math.atan2(-sy, -sx), pts = [[0, 0]];
      for (let j = 0; j <= 30; j++) { const a = dir + Math.PI / 4 + j / 30 * Math.PI * 1.5; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
      const p = group([sx * L / 2, sy * L / 2, 0], pl); pz(F.poly(pts), col, [0, 0, 0], p, { tinta: .012, papel: .05 }); p.i = i; return p; });
    g.lin = group([0, 0, .006], pl); const C = E4.map(([x, y]) => [x * L / 2, y * L / 2]), u0 = r / L + .03, seg = (1 - 2 * u0) / 4;
    for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4]; for (let k = 0; k < 4; k++) { const ua = u0 + k * seg + seg * .2, ub = ua + seg * .6;
      det(tubo([[a[0] + (b[0] - a[0]) * ua, a[1] + (b[1] - a[1]) * ua], [a[0] + (b[0] - a[0]) * ub, a[1] + (b[1] - a[1]) * ub]], .026, .026), 0xffffff, [0, 0, 0], g.lin); } }
    const c01 = v => Math.max(0, Math.min(1, v)), ez = v => v * v * (3 - 2 * v); let kc = 0;
    g.aparece = k => g.pacs.forEach(p => { const q = c01(k * 4 - p.i); p.scale.setScalar(Math.max(.001, ez(q) * (1 + .25 * Math.sin(q * Math.PI)))); });
    g.contorno = k => { kc = c01(k); const n = g.lin.children.length; g.lin.children.forEach((d, j) => d.visible = j < kc * n); vm.opacity = .28 * kc; };
    g.brilla = (t, k = 1) => { vm.opacity = kc * (.22 + .12 * k * Math.sin(t * 4)); };
    g.aparece(o.k ?? 1); g.contorno(0); return g; }
  // PM.pilaVieja(pos, o, padre) (26-dic 13:30, celular nuevo a la mitad): PILA VIEJA "ABUELITA" de cartulina (las de níquel de antes):
  //   cilindro gris parado con banda oscura y signo +, chongo de pelo blanco, lentes redondos, carita, bracitos, patitas y BASTÓN curvo.
  //   Base en y = 0, alto ≈ 1.05 · s. g.head (A.parpadea, A.preocupa, A.ladea), g.cara('feliz'|'triste'|'abierta'), g.camina(t, k): se mece
  //   y golpea el bastón (k 0 = quieta). g.baston (grupo, rotation.z). o: {s, color, banda}. Sirve para tecnología vieja, "lo de antes", mitos viejos.
  function pilaVieja(pos, o = {}, parent = null) { const g = group(pos, parent), s = o.s ?? 1; g.scale.setScalar(s); g.es = s;
    const col = o.color ?? 0x9aa0b4, W = .5, H = .82, y0 = .16; g.cuerpo = group([0, 0, 0], g);
    g.patas = [-1, 1].map(sx => { const l = group([sx * .11, y0 + .02, -.03], g); pz(F.rect(.07, .16, .03), 0x2b2f4a, [0, -.08, 0], l, { tinta: .012, papel: .03 }); pz(F.elipse(.07, .04), 0x8a5a3c, [sx * .02, -.17, .01], l, { tinta: .012, papel: .03 }); return l; });
    const c = g.cuerpo; pz(F.rect(W, H, .1), col, [0, y0 + H / 2, 0], c, { tinta: .018, papel: .07 });
    pz(F.rect(W * .4, .08, .03), osc(col, .8), [0, y0 + H + .03, -.02], c, { tinta: .014, papel: .04 });                       // terminal
    det(F.rect(W - .02, .2, .02), o.banda ?? 0x5b6378, [0, y0 + .2, .03], c);                                                   // banda
    det(F.rect(.1, .028, .01), 0xffffff, [0, y0 + .2, .04], c); det(F.rect(.028, .1, .01), 0xffffff, [0, y0 + .2, .041], c);   // +
    det(F.elipse(.035, .2), 0xffffff, [-W * .32, y0 + H * .62, .035], c, .12);                                                 // brillo
    for (const [x, y] of [[.12, .52], [-.1, .38], [.16, .3]]) det(F.circ(.018), osc(col, .75), [x, y0 + y, .032], c);          // manchitas de viejita
    // chongo de pelo blanco
    for (const [x, y, r] of [[0, H + .14, .12], [-.12, H + .07, .08], [.12, H + .07, .08], [0, H + .27, .07]]) pz(F.circ(r), 0xf4f1ea, [x, y0 + y, -.04], c, { tinta: .014, papel: .04 });
    // cara
    const h = g.head = group([0, y0 + H * .66, .05], c); h.r0 = 0;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .1, .02, .01], h); det(F.elipse(.032, .055), INK, [0, 0, 0], e); det(F.circ(.012), 0xffffff, [.009, .022, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const q = group([sx * .1, .16, .012], h); det(F.rect(.07, .02, .01), 0xf4f1ea, [0, 0, 0], q); q.sx = sx; return q; });
    for (const sx of [-1, 1]) { const ring = []; for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2; ring.push([Math.cos(a) * .075, Math.sin(a) * .075]); } det(tubo(ring, .014, .014), 0x2b2f4a, [sx * .1, .02, .02], h); }
    det(tubo([[-.03, .03], [.03, .03]], .012, .012), 0x2b2f4a, [0, 0, .02], h);                                               // puente de lentes
    for (const sx of [-1, 1]) det(F.elipse(.045, .025), 0xff8a9a, [sx * .17, -.08, .008], h);
    const bocas = { feliz: det(F.arco(.05, .018, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.07, .01], h), triste: det(F.arco(.045, .018, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -.15, .01], h) };
    { const b = bocas.abierta = group([0, -.11, .01], h); det(blob([[-.05, .018], [.05, .018], [.036, -.03], [0, -.045], [-.036, -.03]]), 0x7a1f30, [0, 0, 0], b); }
    g.cara = e => { for (const k in bocas) bocas[k].visible = k === e; };
    // bracitos y bastón (en la mano derecha, +x)
    g.brazos = [-1, 1].map(sx => { const b = group([sx * (W / 2 - .02), y0 + H * .45, -.05], c); pz(F.rect(.07, .26, .04), 0x2b2f4a, [0, -.11, 0], b, { tinta: .012, papel: .04 }); pz(F.circ(.055), 0xfff4e4, [0, -.25, .01], b, { tinta: .012, papel: .03 }); b.r0 = sx * .3; b.rotation.z = b.r0; return b; });
    const bs = g.baston = group([W / 2 + .12, y0 + H * .2, .06], g);
    const pts = [[0, -y0 - H * .2 + .01], [0, .32]]; for (let k = 0; k <= 10; k++) { const a = Math.PI - k / 10 * Math.PI; pts.push([-.07 + Math.cos(a) * -.07 + .0, .32 + Math.sin(a) * .07]); }
    det(tubo(pts, .022, .022), 0x8a5a3c, [0, 0, 0], bs);
    g.brazos[1].rotation.z = .55;
    g.camina = (t, k = 1) => { const f = Math.sin(t * 5); c.rotation.z = f * .06 * k; c.position.y = Math.abs(f) * .03 * k; bs.rotation.z = f * .12 * k; bs.position.y = y0 + H * .2 + Math.max(0, f) * .03 * k;
      g.patas.forEach((l, i) => l.position.y = y0 + .02 + Math.max(0, (i ? 1 : -1) * f) * .04 * k); };
    g.cara(o.cara ?? 'feliz'); return g; }
  // PM.botellaPET(pos, o, padre) (26-dic 18:00, apachurrar el refresco): BOTELLA DE PLÁSTICO DE DOS LITROS de cartulina (fondo en y = 0, g.H = alto),
  //   plástico transparente azulito con rayitas, refresco oscuro con burbujitas de gas, etiqueta roja con onda, tapa (g.tapa) y CARITA en el refresco.
  //   g.apachurra(k 0..1): se aplasta de lado con arrugas y el nivel del refresco sube (menos aire arriba) · g.gas(t, k 0..1): cuántas burbujitas de
  //   gas quedan disueltas (0 = sin gas) · g.sube(t, k 0..1): burbujas que salen del refresco y suben al hueco de arriba · g.gira(t, k 0..1): la tapa
  //   gira y aparece flechita curva (cerrar bien) · g.manitas(k): dos manitas de piel apretando los lados (k = cuánto aprietan; 0 = ocultas) ·
  //   g.cara('feliz'|'triste'|'abierta') · g.head (A.parpadea, A.preocupa). o: {h 1.3, liquido 0x5a2a12, etiqueta 0xe8283c, tapa 0xe8283c, nivel .58,
  //   piel 0xe8b48c, n 14 (gas)}. Sirve para refrescos, agua mineral, gases disueltos, presión, reciclaje.
  function botellaPET(pos, o = {}, parent = null) { const g = group(pos, parent), H = g.H = o.h ?? 1.3, hw = H * .2, nw = H * .075;
    const LIQ = o.liquido ?? 0x5a2a12, ETQ = o.etiqueta ?? 0xe8283c, PL = 0xd6f0ff, c01 = x => Math.min(1, Math.max(0, x)), y0 = H * .045, niv0 = o.nivel ?? .58;
    const cu = g.cu = group([0, 0, 0], g);
    // silueta de plástico (fondo petaloide, cuerpo, hombros y cuello)
    pz(blob([[-hw * .8, 0], [-hw * .35, H * .03], [0, 0], [hw * .35, H * .03], [hw * .8, 0], [hw, H * .07], [hw, H * .6], [nw * 1.35, H * .8], [nw, H * .86], [nw, H * .93], [-nw, H * .93], [-nw, H * .86], [-nw * 1.35, H * .8], [-hw, H * .6], [-hw, H * .07]]),
      PL, [0, 0, 0], cu, { tinta: .016, papel: .05 });
    // refresco (rect de alto 1 escalado en y) y su superficie
    const liq = group([0, y0, .016], cu); det(F.rect(hw * 1.78, 1, .02), LIQ, [0, .5, 0], liq); const sup = det(F.elipse(hw * .86, H * .012), mez(LIQ, 0xffd7a0, .45), [0, 0, .02], cu);
    // rayitas del plástico y brillo
    for (const y of [.1, .64, .7]) det(F.rect(hw * 1.6, H * .008, 0), 0xffffff, [0, H * y, .03], cu);
    det(F.rect(hw * .14, H * .4, hw * .07), 0xffffff, [-hw * .62, H * .38, .045], cu); det(F.rect(hw * .1, H * .1, hw * .04), 0xffffff, [-nw * .5, H * .83, .045], cu);
    // etiqueta con onda blanca
    pz(F.rect(hw * 2.06, H * .14, H * .015), ETQ, [0, H * .23, .05], cu, { tinta: .012, papel: false });
    det(tubo([[-hw * .9, H * .22], [-hw * .4, H * .26], [hw * .1, H * .205], [hw * .5, H * .25], [hw * .9, H * .23]], H * .022, H * .022), 0xffffff, [0, 0, .066], cu);
    // burbujitas de gas disueltas
    let sm = 13; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647, n = o.n ?? 14;
    const gas = []; for (let i = 0; i < n; i++) { const r = H * (.01 + rnd() * .008), q = det(F.circ(r), 0xffe7c2, [0, 0, .03], cu); q.x0 = (rnd() - .5) * hw * 1.5; q.y0 = H * (.08 + rnd() * .1) + (i % 2 ? H * .2 : 0); q.f = rnd() * 6; q.i = i / n; gas.push(q); }
    // burbujas que suben al hueco de arriba
    const sub = []; for (let i = 0; i < 7; i++) { const r = H * (.018 + rnd() * .012), q = pz(F.circ(r), 0xfff8ec, [0, 0, .04], cu, { tinta: .008, papel: false }); det(F.circ(r * .35), 0xffffff, [-r * .3, r * .3, .014], q); q.x0 = (rnd() - .5) * hw * 1.3; q.f = i / 7; q.v = .8 + rnd() * .4; sub.push(q); }
    // arrugas (zigzag) al apachurrar
    const arr = [-1, 1].map(sx => { const z = group([sx * hw * .55, H * .42, .07], cu); det(tubo([[0, -H * .14], [sx * hw * .14, -H * .07], [0, 0], [sx * hw * .14, H * .07], [0, H * .14]], H * .012, H * .012), 0x7fb6d9, [0, 0, 0], z); return z; });
    // carita (encima del refresco)
    const h = g.head = group([0, H * .43, .08], cu); h.r0 = 0; h.scale.setScalar(hw / .26);
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .1, .02, .01], h); det(F.elipse(.05, .075), 0xffffff, [0, 0, 0], e); det(F.elipse(.032, .05), INK, [.006, -.006, .003], e); det(F.circ(.012), 0xffffff, [.016, .014, .006], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .1, .16, .012], h); det(F.rect(.075, .02, .01), 0xffffff, [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.045, .025), 0xff8a9a, [sx * .18, -.07, .008], h);
    const bocas = { feliz: det(F.arco(.06, .022, Math.PI * 1.15, Math.PI * 1.85), 0xffd7a0, [0, -.04, .01], h), triste: det(F.arco(.05, .022, Math.PI * .2, Math.PI * .8), 0xffd7a0, [0, -.15, .01], h) };
    { const b = bocas.abierta = group([0, -.1, .01], h); det(blob([[-.06, .022], [.06, .022], [.044, -.034], [0, -.05], [-.044, -.034]]), 0xffd7a0, [0, 0, 0], b); det(F.elipse(.028, .012), 0xff8a9a, [0, -.03, .002], b); }
    g.cara = e => { for (const k in bocas) bocas[k].visible = k === e; };
    // tapa (no se aplasta) con estrías, y flechita curva de "ciérrala bien"
    const tp = g.tapa = group([0, H * .93, .06], g), tc = o.tapa ?? 0xe8283c;
    pz(F.rect(nw * 2.4, H * .075, H * .012), tc, [0, H * .035, 0], tp, { tinta: .012, papel: .03 }); pz(F.rect(nw * 2.7, H * .02, H * .006), tc, [0, -H * .002, -.005], tp, { tinta: .01, papel: false });
    const est = []; for (let k = -3; k <= 3; k++) est.push(det(F.rect(H * .008, H * .055, 0), osc(tc, .72), [k * nw * .32, H * .035, .012], tp));
    const fg = group([0, H * .04, .1], tp); det(F.arco(nw * 2.1, H * .025, Math.PI * .15, Math.PI * .85), 0x2ec4a6, [0, 0, 0], fg); fg.scale.y = .45;
    det(F.poly([[0, H * .05], [H * .06, 0], [0, -H * .05]]), 0x2ec4a6, [-nw * 2.1 * Math.cos(Math.PI * .15) * .98, nw * 2.1 * Math.sin(Math.PI * .15) - H * .01, 0], fg, Math.PI * 1.35);
    // manitas que aprietan
    const piel = o.piel ?? 0xe8b48c; g.manos = [-1, 1].map(sx => { const m = group([0, H * .4, .1], g); pz(F.elipse(H * .075, H * .09), piel, [0, 0, 0], m, { tinta: .012, papel: .03 });
      for (let d = 0; d < 3; d++) det(F.rect(H * .05, H * .012, H * .006), osc(piel, .78), [-sx * H * .02, H * (.035 - d * .03), .012], m); m.sx = sx; return m; });
    let kA = 0;
    g.apachurra = k => { kA = c01(k); cu.scale.x = 1 - .42 * kA; cu.scale.y = 1 - .05 * kA; const niv = Math.min(.6, niv0 + .14 * kA) * H; liq.scale.y = Math.max(.001, niv - y0); sup.position.y = niv;
      arr.forEach(z => { z.visible = kA > .12; z.scale.setScalar(Math.max(.001, c01((kA - .12) / .4))); }); g.niv = niv; };
    g.gas = (t, k) => gas.forEach(q => { q.visible = k > q.i; q.position.set(q.x0 + Math.sin(t * 4 + q.f) * hw * .04, Math.min(q.y0 + ((t * .25 + q.f) % 1) * H * .06, g.niv - H * .03), .03); });
    g.sube = (t, k) => sub.forEach(q => { const u = (t * .7 * q.v + q.f) % 1; q.visible = k > .02 && k > q.f * .9; const ya = g.niv - H * .06, yb = H * .8;
      q.position.set(q.x0 * (1 - u * .5) + Math.sin(t * 5 + q.f * 9) * hw * .06, ya + (yb - ya) * u, .04); q.scale.setScalar(Math.max(.001, k * (u < .8 ? .7 + u * .5 : (1 - u) / .2 * 1.1))); });
    g.gira = (t, k) => { fg.visible = k > .02; fg.scale.set(Math.max(.001, k), .45 * Math.max(.001, k), 1); fg.rotation.z = Math.sin(t * 6) * .08;
      est.forEach((e, i) => { e.position.x = (((i / 6 + t * 1.6 * k) % 1) - .5) * nw * 2.1; }); tp.position.y = H * .93 - k * H * .012; };
    g.manitas = k => g.manos.forEach(m => { m.visible = k > .01; m.position.x = m.sx * (hw * cu.scale.x + H * .045); m.scale.setScalar(Math.max(.001, c01(k * 3))); m.rotation.z = m.sx * .15 * k; });
    g.apachurra(o.apachurrada ?? 0); g.gas(0, 1); g.sube(0, 0); g.gira(0, 0); g.manitas(0); g.cara(o.cara ?? 'feliz'); return g; }
  // PM.cartaCeleste(pos, o, padre) (30-dic 18:00, Cuadrántidas): CARTA CELESTE ANTIGUA de papel (pergamino beige con rollos arriba y abajo y
  //   cuadrícula tenue) con una CONSTELACIÓN de estrellitas unidas por líneas y su NOMBRE abajo. g.borra(k 0..1): una GOMA rosa barre de
  //   izquierda a derecha tallando y va desapareciendo estrellas y líneas (deja migajitas); g.titila(t) hace parpadear las estrellas.
  //   g.cons = grupo de la constelación (para PM.fantasma), g.goma. o: {w 2.2, h 1.6, puntos [[x,y] en -.5..5], lineas [[i,j]], nombre,
  //   sinPapel (solo la constelación, p. ej. dibujada en el cielo), color (estrellas 0xfff2a8), linea (0x8fa0e0)}. Por defecto: el CUADRANTE MURAL.
  function cartaCeleste(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 2.2, H = o.h ?? 1.6, sp = !!o.sinPapel;
    const pts = o.puntos ?? [[-.32, .3], [-.32, -.01], [-.32, -.32], [-.01, -.32], [.3, -.32], [.22, -.01], [-.01, .22]];
    const lin = o.lineas ?? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]];
    const cw = sp ? W : W * .78, ch = sp ? H : H * .7, cy = sp ? 0 : H * .06, z0 = sp ? 0 : .03;
    if (!sp) { pz(F.rect(W, H, .03), 0xf0dcae, [0, 0, 0], g, { tinta: .016, papel: .08 });
      for (let i = -3; i <= 3; i++) { det(F.rect(.012, H * .86, .005), 0xdcc493, [i * W / 8, 0, .016], g); det(F.rect(W * .9, .012, .005), 0xdcc493, [0, i * H / 8, .017], g); }
      for (const sy of [-1, 1]) { pz(F.rect(W + .08, .13, .05), 0xd2b47c, [0, sy * H / 2, .02], g, { tinta: .014, papel: .04 });
        for (const sx of [-1, 1]) pz(F.circ(.085), 0xc29f63, [sx * (W / 2 + .04), sy * H / 2, .03], g, { tinta: .012, papel: false }); }
      if (o.nombre) { const tw = W * .8, th = H * .14; const m = new THREE.Mesh(new THREE.PlaneGeometry(tw, th), new THREE.MeshStandardMaterial({ map: textoTx(o.nombre, tw, th, 0xf0dcae, '#6a4a2a'), roughness: 1, metalness: 0 }));
        m.position.set(0, -H / 2 + th * .95, .02); g.add(m); } }
    g.cons = group([0, cy, z0], g); g.items = [];
    const P2 = pts.map(([x, y]) => [x * cw, y * ch]);
    lin.forEach(([i, j]) => { const a = P2[i], b = P2[j]; const m = det(tubo([a, b], .016, .016), o.linea ?? (sp ? 0x8fa0e0 : 0x8a6a4a), [0, 0, .01], g.cons); m.xb = (a[0] + b[0]) / 2; g.items.push(m); });
    g.est = P2.map(([x, y], i) => { const e = pz(F.estrella(5, .085, .036), o.color ?? (sp ? 0xfff2a8 : 0xe0a63a), [x, y, .03], g.cons, { tinta: .01, papel: false }); e.xb = x; e.f = i * 1.7; g.items.push(e); return e; });
    g.goma = group([0, cy, z0 + .12], g); g.goma.visible = false;
    pz(F.rect(.34, .5, .06), 0xff9ab0, [0, 0, 0], g.goma, { tinta: .016, papel: .05, rot: .35 }); det(F.rect(.36, .2, .01), 0x3d6bff, [.05, .1, .035], g.goma, .35);
    g.mig = []; for (let i = 0; i < 10; i++) { const x = -cw / 2 + (i + .5) * cw / 10, y = -ch / 2 - .06 - ((i * 37) % 5) * .025;
      const m = det(F.circ(.022 + (i % 3) * .008), 0xff9ab0, [x, y, .05], g.cons); m.xb = x; m.scale.setScalar(.001); g.mig.push(m); }
    g.borra = (k) => { const fx = lerp(-cw / 2 - .25, cw / 2 + .25, cl01(k)); g.goma.visible = k > 0 && k < 1;
      g.goma.position.x = fx; g.goma.position.y = cy + Math.sin(k * 46) * ch * .22;
      g.items.forEach(m => m.visible = k <= 0 || m.xb > fx); g.mig.forEach(m => m.scale.setScalar(k > 0 && m.xb < fx ? 1 : .001)); };
    g.titila = (t) => g.est.forEach(e => e.scale.setScalar(.85 + .2 * Math.sin(t * 4 + e.f)));
    return g; }
  // PM.calendarioPared(pos, o) (26-dic 21:30, propósitos de Año Nuevo): CALENDARIO DE PARED de un mes: encabezado de color con el mes,
  //   cuadrícula de días (o.cols × o.filas, numeritos) y un TACO de hojas encima que se arrancan y SALEN VOLANDO. g.vuela(t, k 0..1): las
  //   hojas del taco se van despegando una tras otra, giran y salen volando (k = 1: ya se fueron todas). g.marca(i, k, ok): palomita verde
  //   (ok=true) o tache rojo en la casilla i (0 = arriba a la izquierda), k 0..1 = tamaño (pop). g.celda(i) = [x, y] local de la casilla.
  //   o: {mes 'ENERO', w 1.5, h 1.45, cols 7, filas 4, color 0xff5b5b, fondo 0xfff8ec, hojas 6 (0 = sin taco)}
  function calendarioPared(pos, o = {}) { const g = group(pos), w = o.w ?? 1.5, hh = o.h ?? 1.45, col = o.color ?? 0xff5b5b, fon = o.fondo ?? 0xfff8ec;
    const C = o.cols ?? 7, Fi = o.filas ?? 4, cab = hh * .2;
    const base = (par, z) => { const b = group([0, 0, z], par); pz(F.rect(w, hh, .05), fon, [0, 0, 0], b, { tinta: .016, papel: .06 });
      pz(F.rect(w - .06, cab, .03), col, [0, hh / 2 - cab / 2 - .03, .016], b, { tinta: false, papel: false });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w - .3, cab * .7), new THREE.MeshStandardMaterial({ map: textoTx(o.mes ?? 'ENERO', w - .3, cab * .7, col, '#ffffff'), roughness: 1, metalness: 0 }));
      m.position.set(0, hh / 2 - cab / 2 - .03, .035); b.add(m); return b; };
    base(g, 0);
    for (let i = 0; i < 6; i++) { const x = -w * .4 + i * w * .16; det(F.circ(.03), INK, [x, hh / 2 - .05, .04], g); pz(F.rect(.03, .14, .015), 0xb9bfcc, [x, hh / 2 + .02, .05], g, { tinta: .008, papel: false }); }
    const cw = (w - .12) / C, ch = (hh - cab - .12) / Fi, y0 = hh / 2 - cab - .06;
    g.celda = i => [-w / 2 + .06 + cw * (i % C + .5), y0 - ch * (Math.floor(i / C) + .5)];
    for (let i = 0; i < C * Fi; i++) { const [x, y] = g.celda(i); pz(F.rect(cw - .025, ch - .025, .01), 0xffffff, [x, y, .02], g, { tinta: .008, papel: false });
      const n = new THREE.Mesh(new THREE.PlaneGeometry(cw * .42, ch * .3), new THREE.MeshStandardMaterial({ map: textoTx(String(i + 1), cw * .42, ch * .3, 0xffffff, '#8a8fa3'), roughness: 1, metalness: 0 }));
      n.position.set(x - cw * .25, y + ch * .3, .03); g.add(n); }
    const mk = Array.from({ length: C * Fi }, (_, i) => { const [x, y] = g.celda(i); const r = group([x, y - ch * .04, .05], g);
      const a = marca([0, 0, 0], true, Math.min(cw, ch) * 2.6, r), b = marca([0, 0, 0], false, Math.min(cw, ch) * 2.6, r); r.a = a; r.b = b; r.scale.setScalar(.001); return r; });
    g.marca = (i, k, ok = true) => { const r = mk[i]; if (!r) return; r.scale.setScalar(Math.max(.001, k)); r.a.visible = ok; r.b.visible = !ok; };
    const nh = o.hojas ?? 6, hojas = []; for (let i = 0; i < nh; i++) { const h = group([0, hh / 2, .06 + i * .012], g); const b = base(h, 0); b.position.y = -hh / 2; hojas.push(h); }
    g.vuela = (t, k) => { hojas.forEach((h, j) => { const i = nh - 1 - j, q = cl01(k * (nh + 1.5) - i * 1.0) ; const e = q * q;
      h.visible = q < 1; h.rotation.x = -e * 2.2; h.rotation.z = (j % 2 ? 1 : -1) * e * .9 + Math.sin(t * 9 + j) * .05 * q;
      h.position.set((j % 2 ? 1 : -1) * e * 1.6, hh / 2 + e * 1.5, .06 + j * .012 + e * .8); }); };
    g.vuela(0, 0); return g; }
  // PM.frasco(pos, o, padre) (27-dic 13:30, café y baño): FRASCO DE VIDRIO de cartulina con ETIQUETA de texto (café soluble, mermelada,
  //   chiles, galletas…): vidrio azulito con brillo, contenido de color con granitos (o.contenido, nivel o.nivel 0..1), tapa de rosca con
  //   estrías y etiqueta blanca con borde (o.etiqueta, '\n' = dos renglones; o.tinta / o.borde). Fondo en y = 0, alto o.h (1).
  //   o.cara: carita en la etiqueta (g.head.ojos → A.parpadea; g.cara('feliz'|'triste'|'abierta')). g.destapa(k 0..1): la tapa sube y gira.
  //   g.tiembla(t, k): vibra (sorpresa). g.aroma(t, k): tres listones de aroma que suben de la boca. o: {h, w, contenido, nivel, tapa, etiqueta, borde, tinta, cara, s}
  function frasco(pos, o = {}, parent = null) { const g = group(pos, parent), H = g.H = o.h ?? 1, W = o.w ?? H * .62, hw = W / 2, CO = o.contenido ?? 0x5a3420, TA = o.tapa ?? 0xe8283c;
    g.scale.setScalar(o.s ?? 1); const cu = group([0, 0, 0], g), hb = H * .86;
    pz(blob([[-hw, .06], [-hw + .06, 0], [hw - .06, 0], [hw, .06], [hw, hb - .1], [hw - .1, hb], [-hw + .1, hb], [-hw, hb - .1]]), 0xd8f0fb, [0, 0, 0], cu, { tinta: .016, papel: .04 });
    const nv = Math.min(1, Math.max(.05, o.nivel ?? .78)), yc = (hb - .1) * nv;
    pz(F.rect(W - .1, yc - .05, .03), CO, [0, .05 + (yc - .05) / 2, .016], cu, { tinta: false, papel: .06 });
    for (let i = 0; i < 18; i++) { const x = ((i * 37) % 17 / 17 - .5) * (W - .18), y = .08 + ((i * 53) % 19 / 19) * (yc - .12); det(F.circ(.014 + (i % 3) * .005), mez(CO, 0xffffff, .25 + (i % 2) * .15), [x, y, .034], cu); }
    det(F.rect(.05, hb * .7, .01), 0xffffff, [-hw + .09, hb * .48, .04], cu); det(F.rect(.025, hb * .2, .01), 0xffffff, [hw - .08, hb * .7, .04], cu);
    const ew = W * .86, eh = H * .34, ey = H * .4; const et = letrero([0, ey, .05], o.etiqueta ?? 'CAFÉ', { w: ew, h: eh, hilos: false, color: 0xffffff, borde: o.borde ?? 0xffc83d, tinta: o.tinta ?? '#5a3420' }, cu);
    if (o.cara) { et.position.y = ey + eh * .12;
      const h = g.head = group([0, ey - eh * .62, .1], cu); h.r0 = 0; h.scale.setScalar(W / .9);
      h.ojos = [-1, 1].map(sx => { const e = group([sx * .1, .02, .01], h); det(F.elipse(.045, .065), 0xffffff, [0, 0, 0], e); det(F.elipse(.028, .045), INK, [.005, -.006, .003], e); det(F.circ(.01), 0xffffff, [.014, .012, .006], e); return e; });
      for (const sx of [-1, 1]) det(F.elipse(.04, .022), 0xff8a9a, [sx * .19, -.06, .008], h);
      const bocas = { feliz: det(F.arco(.055, .02, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -.03, .01], h), triste: det(F.arco(.045, .02, Math.PI * .2, Math.PI * .8), INK, [0, -.12, .01], h) };
      { const b = bocas.abierta = group([0, -.08, .01], h); det(blob([[-.05, .02], [.05, .02], [.037, -.03], [0, -.045], [-.037, -.03]]), 0x7a1f30, [0, 0, 0], b); det(F.elipse(.024, .01), 0xff8a9a, [0, -.027, .002], b); }
      g.cara = e => { for (const k in bocas) bocas[k].visible = k === e; }; g.cara('feliz'); }
    else g.cara = () => {};
    const tp = g.tapaG = group([0, hb + .02, .02], cu);
    pz(F.rect(W * .92, H * .13, .08), TA, [0, H * .065, 0], tp, { tinta: .014, papel: .05 });
    for (let i = -3; i <= 3; i++) det(F.rect(.014, H * .09, .01), osc(TA, .75), [i * W * .12, H * .065, .045], tp);
    det(F.rect(W * .7, .02, .01), mez(TA, 0xffffff, .45), [0, H * .11, .046], tp);
    const ar = g.ar = group([0, hb + .1, .03], cu);
    for (let i = 0; i < 3; i++) { const v = det(tubo([[0, 0], [.05, .1], [-.04, .22], [.04, .34]], .035, .035), 0xb07a4a, [(i - 1) * .12, 0, 0], ar); v.f = i * .33; }
    g.destapa = k => { const e = Math.min(1, Math.max(0, k)); tp.position.y = hb + .02 + e * H * .35; tp.rotation.z = e * .5; tp.position.x = e * W * .35; };
    g.aroma = (t, k = 1) => { ar.visible = k > .02; ar.children.forEach(v => { const q = (t * .8 + v.f) % 1; v.position.y = q * .35; v.scale.setScalar(Math.max(.001, k * Math.sin(q * Math.PI))); }); };
    g.tiembla = (t, k = 1) => { cu.position.x = Math.sin(t * 40) * .012 * k; cu.rotation.z = Math.sin(t * 31) * .03 * k; };
    g.destapa(0); g.aroma(0, 0); return g; }
  // PM.racimoUvas(pos, o, padre) (27-dic 21:30, doce uvas): RACIMO DE UVAS de cartulina colgando de su rabito (el ORIGEN es la punta de
  //   arriba del rabito; las uvas cuelgan hacia abajo). n uvas (12 por default: filas 4-3-3-2) con brillo, rabito café y hojita verde.
  //   g.come(n): las primeras n uvas (de abajo hacia arriba; acepta fracción) se encogen y desaparecen. g.update(t, amp): se mece.
  //   g.uvas = las uvas (grupos). o: {n 12, r .085, color 0x7b3fa0 (moradas; verdes: 0x9ccc3c), hoja:true, s}
  function racimoUvas(pos, o = {}, parent = null) { const g = group(pos, parent), N = o.n ?? 12, R = o.r ?? .085, col = o.color ?? 0x7b3fa0;
    g.scale.setScalar(o.s ?? 1); const cu = group([0, 0, 0], g);
    pz(tubo([[0, 0], [.02, -.1], [0, -.2]], .03, .022), 0x7a5230, [0, 0, -.02], cu, { tinta: .01, papel: .03 });
    if (o.hoja !== false) { const h = pz(blob([[0, 0], [.12, .06], [.24, .02], [.28, -.06], [.2, -.1], [.14, -.16], [.04, -.1]]), 0x4caf50, [.02, -.1, -.03], cu, { tinta: .012, papel: .04 });
      det(tubo([[.02, -.02], [.22, -.05]], .008, .008), osc(0x4caf50, .7), [0, 0, .014], h); }
    const filas = [], tot = N; let k = 0; const patron = [4, 3, 3, 2, 1, 1]; for (const f of patron) { if (k >= tot) break; const m = Math.min(f, tot - k); filas.push(m); k += m; }
    const pos2 = []; filas.forEach((m, fi) => { for (let j = 0; j < m; j++) pos2.push([(j - (m - 1) / 2) * R * 1.75 + (fi % 2 ? R * .12 : 0), -.24 - fi * R * 1.55]); });
    pos2.sort((a, b) => a[1] - b[1]);   // de abajo hacia arriba
    g.uvas = pos2.map(([x, y], i) => { const u = group([x, y, .01 + (i % 3) * .004], cu);
      pz(F.circ(R), i % 2 ? col : mez(col, 0x000000, .12), [0, 0, 0], u, { tinta: .012, papel: .03 });
      det(F.elipse(R * .28, R * .18), mez(col, 0xffffff, .65), [-R * .38, R * .4, .016], u, -.6); return u; });
    g.come = n => g.uvas.forEach((u, i) => { const q = Math.min(1, Math.max(0, n - i)); u.scale.setScalar(Math.max(.001, 1 - q)); u.visible = q < 1; });
    g.update = (t, amp = .05) => { cu.rotation.z = Math.sin(t * 2.2) * amp; };
    g.come(0); return g; }
  // PM.relojPlaza(pos, o, padre) (27-dic 21:30, doce uvas): TORRE DEL RELOJ DE PLAZA de cartulina (base en y = 0, alto ≈ 2.6·s): cuerpo de
  //   piedra con ventanitas en arco y puerta, carátula blanca con 12 rayitas y manecillas, arco del campanario con CAMPANA dorada y
  //   cúpula con banderita. g.update(t, min): manecillas (min = minutos que faltan para las 12; 0 = las dos arriba).
  //   g.campanadas(t, t0, cada, n): desde t0 suena n veces, una cada `cada` s: la campana se mece y salen ONDAS de sonido a los lados;
  //   devuelve cuántas van (0..n). o: {s, color 0xe7c79a, techo 0xd8283c}
  function relojPlaza(pos, o = {}, parent = null) { const g = group(pos, parent), col = o.color ?? 0xe7c79a, te = o.techo ?? 0xd8283c;
    g.scale.setScalar(o.s ?? 1);
    pz(F.rect(.8, 1.7, .04), col, [0, .85, 0], g, { tinta: .016, papel: .06 });
    for (let i = 0; i < 6; i++) det(F.rect(.74, .012), osc(col, .85), [0, .18 + i * .26, .03], g);
    pz(blob([[-.15, 0], [-.15, .26], [-.1, .34], [0, .37], [.1, .34], [.15, .26], [.15, 0]]), 0x7a5230, [0, .02, .03], g, { tinta: .012, papel: false });
    for (const sx of [-1, 1]) pz(blob([[-.07, 0], [-.07, .14], [0, .2], [.07, .14], [.07, 0]]), 0x3a4a6b, [sx * .22, .62, .03], g, { tinta: .01, papel: false });
    pz(F.rect(.9, .08, .04), osc(col, .8), [0, 1.72, .02], g, { tinta: .012, papel: .04 });
    // carátula
    pz(F.circ(.3), 0xffffff, [0, 1.3, .04], g, { tinta: .016, papel: .04 });
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; det(F.rect(.02, i % 3 ? .04 : .07), 0x1f1b2e, [Math.sin(a) * .24, 1.3 + Math.cos(a) * .24, .06], g, -a); }
    const mh = group([0, 1.3, .075], g); det(F.rect(.035, .15), 0x1f1b2e, [0, .07, 0], mh);
    const mm = group([0, 1.3, .08], g); det(F.rect(.025, .22), 0x1f1b2e, [0, .1, 0], mm); det(F.circ(.03), 0xd8283c, [0, 1.3, .085], g);
    // campanario
    pz(blob([[-.38, 0], [-.38, .4], [-.3, .52], [0, .58], [.3, .52], [.38, .4], [.38, 0]]), col, [0, 1.76, -.02], g, { tinta: .016, papel: .05 });
    pz(blob([[-.24, 0], [-.24, .3], [-.14, .42], [0, .45], [.14, .42], [.24, .3], [.24, 0]]), 0x2a2440, [0, 1.79, 0], g, { tinta: false, papel: false });
    const cp = group([0, 2.2, .02], g);
    pz(blob([[-.04, 0], [.04, 0], [.05, -.05], [.1, -.1], [.13, -.24], [.17, -.28], [-.17, -.28], [-.13, -.24], [-.1, -.1], [-.05, -.05]]), 0xffc83d, [0, 0, 0], cp, { tinta: .012, papel: .03 });
    det(F.rect(.03, .14), 0xfff2b0, [-.06, -.17, .014], cp, .1); pz(F.circ(.035), 0xb07a1f, [0, -.3, -.01], cp, { tinta: .008, papel: false });
    pz(F.poly([[-.46, 0], [.46, 0], [0, .5]]), te, [0, 2.32, .01], g, { tinta: .016, papel: .05 });
    pz(F.rect(.02, .26, .01), 0x7a5230, [0, 2.92, 0], g, { tinta: .006, papel: false });
    const bd = group([.01, 3.02, .01], g); pz(F.poly([[0, 0], [.2, -.04], [0, -.1]]), 0x2ec4a6, [0, 0, 0], bd, { tinta: .008, papel: .02 });
    // ondas de sonido (3 arcos por lado)
    const on = [-1, 1].map(sx => { const q = group([sx * .3, 2.05, .05], g); q.ar = [0, 1, 2].map(i => det(F.arco(.12 + i * .1, .03, -Math.PI * .28, Math.PI * .28), 0xffffff, [0, 0, 0], q)); q.rotation.z = sx > 0 ? 0 : Math.PI; return q; });
    g.update = (t, min = 1) => { mm.rotation.z = -(60 - min) / 60 * Math.PI * 2; mh.rotation.z = -(11 + (60 - min) / 60) / 12 * Math.PI * 2; bd.rotation.z = Math.sin(t * 5) * .15; };
    g.campanadas = (t, t0, cada = 1, n = 12) => { const dt = t - t0; let c = 0, f = 9; if (dt >= 0) { c = Math.min(n, Math.floor(dt / cada) + 1); f = dt - (c - 1) * cada; }
      const k = Math.max(0, 1 - f / Math.min(.9, cada * .95)); cp.rotation.z = Math.sin(f * 14) * .35 * k;
      on.forEach(q => q.ar.forEach((a, i) => { const e = Math.min(1, Math.max(0, f * 2.2 - i * .25)); a.scale.setScalar(Math.max(.001, .6 + e * .7)); a.visible = k > 0 && e > 0 && e < 1; }));
      return c; };
    g.update(0); g.campanadas(0, 99); return g; }
  // PM.albumGordo(pos, o, padre) (27-dic 18:00, el año se pasó volando): ÁLBUM DE RECUERDOS CERRADO visto de lado (acostado):
  //   pasta de abajo, PILA DE HOJAS y pasta de arriba con etiqueta (o.etiqueta). Cada hoja es una tira de color con fotitos asomándose
  //   (hoja de color = recuerdo nuevo; o.paginas = arreglo de colores, 0xb0b3bd gris = rutina, una sola fotito gris). g.llena(n): muestra n hojas (con fracción: la
  //   última entra deslizándose de lado) y la pasta sube sobre la pila → el álbum se ve DELGADITO o GORDO. g.alto(n) = alto de la pila.
  //   g.tiembla(t, k): se sacude (sorpresa). Base en y = 0. o: {w 1.2, max 12, hoja .07, color 0x9a5b34, paginas, etiqueta 'RECUERDOS', tinta, lado (1 = las hojas entran
  //   por la derecha, -1 por la izquierda; sin lado se alternan: úsalo para que no crucen a otros personajes)}
  function albumGordo(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? 1.2, hj = o.hoja ?? .07, col = o.color ?? 0x9a5b34;
    const GRIS = 0xb0b3bd, PAL = [0xff5b5b, 0xffc83d, 0x2ec4a6, 0x5b8cff, 0xff8ad8, 0x7b5cff, 0xff9a3d];
    const pags = o.paginas ?? Array.from({ length: o.max ?? 12 }, (_, i) => PAL[i % PAL.length]), N = pags.length, pc = .06;
    const cu = group([0, 0, 0], g);
    pz(F.rect(W + .08, pc, .04), col, [0, pc / 2, 0], cu, { tinta: .014, papel: .05 });
    const hojas = pags.map((c, i) => { const h = group([0, pc + hj * (i + .5), .01], cu), gris = c === GRIS;
      pz(F.rect(W - .04, hj * .92, .02), 0xfff6e0, [0, 0, 0], h, { tinta: .008, papel: .03 });
      for (let k = 0; k < (gris ? 1 : 3); k++) { const x = (-.3 + k * .3 + ((i * 7 + k * 3) % 5 - 2) * .02) * W; pz(F.rect(W * .2, hj * .7, .01), c, [x, hj * .12, .012], h, { tinta: .006, papel: false });
        if (!gris) det(F.rect(W * .14, hj * .3, .005), 0xffffff, [x, hj * .16, .02], h); }
      h.visible = false; return h; });
    const tapa = group([0, pc, .03], cu); pz(F.rect(W + .08, pc, .04), col, [0, pc / 2, 0], tapa, { tinta: .014, papel: .05 });
    const et = letrero([0, pc / 2 + .2, .02], o.etiqueta ?? 'RECUERDOS', { w: W * .78, h: .26, hilos: false, color: 0xffffff, borde: col, tinta: o.tinta ?? '#5a3420' }, tapa);
    g.etiqueta = et; g.alto = n => hj * Math.min(N, Math.max(0, n));
    g.llena = n => { n = Math.min(N, Math.max(0, n)); hojas.forEach((h, i) => { const q = cl01(n - i), e = 1 - q; h.visible = q > 0;
        h.position.x = (o.lado ?? (i % 2 ? 1 : -1)) * e * e * 1.4; h.position.y = pc + hj * (i + .5) + e * .12; h.rotation.z = (i % 2 ? -1 : 1) * e * .3; });
      tapa.position.y = pc + hj * n; };
    g.tiembla = (t, k) => { cu.rotation.z = Math.sin(t * 30) * .03 * k; cu.position.x = Math.sin(t * 41) * .015 * k; };
    g.llena(0); return g; }
  // PM.cajaSorpresa(pos, o, padre) (28-dic 13:30, Día de los Inocentes): CAJA SORPRESA de cartulina (caja de regalo con listón, vista de frente,
  //   base en y = 0) cuya TAPA con moño se abre de golpe (bisagra a la izquierda) y sale un RESORTE en zigzag con algo en la punta: o.texto → letrerito
  //   de papel ('¡INOCENTE!', '¡SORPRESA!'); sin texto → carita de payaso con nariz roja. g.punta = grupo en la punta del resorte (cuelga más cosas).
  //   g.salta(tt): tt = segundos desde que se abre (tt < 0 cerrada): tapa que se abre y resorte que se estira con rebote y bamboleo.
  //   g.tiembla(t, k): se sacude antes de abrir. o: {w .7, h .55, color 0x3d9bff, liston 0xffc83d, alto 1.0 (largo del resorte), texto, wt .95, borde, tinta}
  function cajaSorpresa(pos, o = {}, parent = null) { const g = group(pos, parent), W = o.w ?? .7, H = o.h ?? .55, col = o.color ?? 0x3d9bff, LI = o.liston ?? 0xffc83d, L = o.alto ?? 1.0;
    const cu = group([0, 0, 0], g);
    const res = group([0, H - .02, -.01], cu), N = 10, pts = [];
    for (let i = 0; i <= N; i++) pts.push([i === 0 || i === N ? 0 : (i % 2 ? -1 : 1) * W * .17, i / N]);
    const coil = group([0, 0, 0], res); pz(tubo(pts, .04, .04), 0xa7afc2, [0, 0, 0], coil, { tinta: .008, papel: .025 });
    const punta = g.punta = group([0, 1, .02], res);
    if (o.texto) { g.letrero = letrero([0, .2, .02], o.texto, { w: o.wt ?? .95, h: .36, hilos: false, color: 0xffffff, borde: o.borde ?? 0xff5b5b, tinta: o.tinta ?? '#b3261e' }, punta); }
    else { const c = pz(F.circ(.17), 0xfff0dc, [0, .17, 0], punta, { tinta: .012, papel: .04 });
      for (const sx of [-1, 1]) { pz(F.circ(.08), 0xff8a3d, [sx * .17, .22, -.01], punta, { tinta: .01, papel: .03 }); det(F.elipse(.022, .03), INK, [sx * .06, .2, .02], c); }
      pz(F.circ(.045), 0xe8283c, [0, .13, .03], c, { tinta: .008, papel: false }); det(tubo([[-.07, .06], [0, .03], [.07, .06]], .018, .018), INK, [0, 0, .02], c); }
    pz(F.rect(W, H, .03), col, [0, H / 2, .02], cu, { tinta: .014, papel: .05 });
    det(F.rect(W * .16, H, .004), LI, [0, H / 2, .04], cu);
    det(F.rect(W * .5, .04, .004), mez(col, 0xffffff, .3), [-W * .1, H * .82, .04], cu);
    const bis = group([-W / 2 - .03, H, .05], cu); g.tapa = bis;
    pz(F.rect(W + .06, .11, .03), osc(col, .85), [(W + .06) / 2, .055, 0], bis, { tinta: .014, papel: .05 });
    det(F.rect(W * .16, .11, .004), LI, [(W + .06) / 2, .055, .02], bis);
    for (const sx of [-1, 1]) pz(F.elipse(.09, .05), LI, [(W + .06) / 2 + sx * .08, .14, .01], bis, { tinta: .01, papel: .03, rot: sx * .4 });
    pz(F.circ(.035), osc(LI, .85), [(W + .06) / 2, .13, .02], bis, { tinta: .008, papel: false });
    g.salta = tt => { const ab = tt > 0, a = ab ? Math.min(1, tt / .14) : 0; bis.rotation.z = 2.0 * (1 - (1 - a) * (1 - a));
      const len = ab ? L * Math.max(0, 1 - Math.exp(-6 * tt) * Math.cos(14 * tt)) : 0; res.visible = len > .03;
      coil.scale.y = Math.max(.001, len); punta.position.y = len; res.rotation.z = ab ? Math.sin(tt * 9) * .28 * Math.exp(-2.2 * tt) + Math.sin(tt * 2.2) * .04 : 0; };
    g.tiembla = (t, k) => { cu.rotation.z = Math.sin(t * 38) * .05 * k; cu.position.x = Math.sin(t * 47) * .015 * k; };
    g.salta(-1); return g; }
  // PM.ojoLlave(pos, o, padre) (28-dic 18:00): ACERCAMIENTO A UN OJO chibi gigante sobre un parche de piel (mide ~3 × 2.6, centrado en el ojo):
  //   blanco del ojo, iris, pupila, brillos, pestañas; arriba a la izquierda la GLÁNDULA LAGRIMAL como una bolita rosa con carita y una
  //   LLAVE DE AGUA gris (manija que gira) que suelta un chorro de gotas sobre el ojo; en la esquina de la derecha el LAGRIMAL = hoyito con
  //   un TUBITO-DESAGÜE que baja, con cubitos de hielo que lo tapan. g.update(t, {pelicula 0..1 (capa de lágrimas brillante), evapora 0..1
  //   (bolitas de vapor que se van a la derecha), rojo 0..1 (ojo irritado: venas y grietitas), llave 0..1 (abre la llave), chorro 0..1,
  //   hielo 0..1 (cubitos en el tubo), drena 0..1 (velocidad de las gotas que bajan por el tubo), nivel 0..1 (charco en el párpado de abajo),
  //   derrama 0..1 (gotas que se desbordan por la mejilla), parpado 0..1 (cerrado)}). o: {piel, iris, glandula true, desague true}.
  //   Sirve para lágrimas, ojos secos, cebolla, gotas para los ojos, llorar de risa, alergias.
  function ojoLlave(pos, o = {}, parent = null) { const g = group(pos, parent), PI = o.piel ?? 0xe8b48c, IR = o.iris ?? 0x8a5a3a, AZ = 0x8fd3ff, AZO = 0x3d9bff, c01 = x => Math.min(1, Math.max(0, x));
    const propio = (grp, op) => { const m = grp.children[0]; m.material = m.material.clone(); m.material.transparent = true; m.material.opacity = op; return m; };
    pz(F.rect(3.4, 2.7, .7), PI, [0, -.15, -.25], g, { tinta: .02, papel: .1 });
    det(F.elipse(.3, .14), mez(PI, 0xff6f86, .35), [.45, -.95, -.2], g);                                                                 // chapita de la mejilla
    det(tubo([[-.75, .82], [-.3, .98], [.2, 1.0], [.7, .86]], .07, .05), 0x3a2416, [0, 0, -.2], g);                                       // ceja
    pz(F.elipse(.8, .52), 0xffffff, [0, 0, 0], g, { tinta: .024, papel: .06 });
    const rojo = group([0, 0, .006], g); const fondoRojo = propio(det(F.elipse(.79, .51), 0xff8a9a, [0, 0, 0], rojo), 0);
    for (const [a, b, s] of [[-.72, .05, 1], [-.66, -.22, 1], [-.6, .25, 1], [.72, .1, -1], [.68, -.2, -1], [.6, .28, -1]]) linea([[a, b], [a + s * .14, b + .04], [a + s * .22, b - .03], [a + s * .3, b + .02]], .016, 0xe0283c, rojo, .004);
    for (const [a, b] of [[-.42, .32], [.38, -.3], [-.35, -.32]]) linea([[a, b], [a + .05, b - .05], [a + .1, b], [a + .15, b - .05]], .012, 0x9a1a2a, rojo, .006);   // grietitas
    det(F.circ(.34), INK, [0, -.02, .016], g); det(F.circ(.32), IR, [0, -.02, .02], g); det(F.circ(.24), osc(IR, .78), [0, -.02, .024], g); det(F.circ(.15), 0x1f1b2e, [0, -.02, .028], g);
    det(F.circ(.075), 0xffffff, [.1, .09, .032], g); det(F.circ(.035), 0xffffff, [-.09, -.12, .032], g);
    const pel = group([0, 0, .04], g); const mPel = propio(det(F.elipse(.84, .56), 0xbfe9ff, [0, 0, 0], pel), 0);
    const brillos = [[-.45, .22, .16, .05], [.4, .3, .1, .035], [-.2, -.33, .12, .03]].map(([x, y, rx, ry]) => { const b = det(F.elipse(rx, ry), 0xffffff, [x, y, .01], pel, -.3); return b; });
    det(F.arco(.8, .07, Math.PI * .08, Math.PI * .92), 0x1f1b2e, [0, -.12, .05], g);                                                      // línea de pestañas
    for (let i = 0; i < 7; i++) { const a = Math.PI * (.18 + i * .107); linea([[Math.cos(a) * .82, Math.sin(a) * .82 - .12], [Math.cos(a) * 1.0, Math.sin(a) * .98 - .1]], .03, 0x1f1b2e, g, .05); }
    const parp = group([0, .55, .07], g); pz(F.elipse(.84, .56), PI, [0, -.55, 0], parp, { tinta: .02, papel: false }); det(F.arco(.8, .05, Math.PI * 1.1, Math.PI * 1.9), 0x1f1b2e, [0, -.3, .02], parp);
    // charco de lágrimas en el párpado de abajo y gotas que se desbordan
    const charco = group([0, -.5, .06], g); pz(F.elipse(.62, .09), AZ, [0, 0, 0], charco, { tinta: .012, papel: false }); det(F.elipse(.3, .025), 0xffffff, [-.15, .03, .014], charco);
    const gota = (s, par) => { const d = pz(F.gota(s), AZ, [0, 0, 0], par, { tinta: .012, papel: .03 }); det(F.circ(s * .1), 0xffffff, [-s * .1, -s * .1, .016], d); return d; };
    const cae = [[-.35, .2], [.05, .55], [.38, .0], [-.1, .8]].map(([x, f]) => { const d = gota(.22, g); d.x = x; d.f = f; return d; });
    const vapor = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const v = det(F.circ(.1 + (i % 3) * .035), 0xd8f2ff, [0, 0, .1], g); v.f = i / 8; v.y0 = -.3 + (i % 3) * .28; v.m = propio(v, 1); return v; });
    // glándula-llave
    const gl = g.glandula = group([-.85, 1.0, .12], g); gl.scale.setScalar(1.45); pz(blob([[-.22, 0], [-.12, .13], [.1, .14], [.24, .03], [.15, -.1], [-.12, -.11]]), 0xff9fb2, [0, 0, 0], gl, { tinta: .014, papel: .04 });
    for (const sx of [-1, 1]) det(F.elipse(.022, .03), 0x1f1b2e, [sx * .06, .03, .02], gl); det(F.arco(.035, .014, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.01, .02], gl);
    pz(F.rect(.1, .14, .02), 0xb8c0cc, [.2, -.08, -.01], gl, { tinta: .012, papel: .03 }); pz(F.rect(.22, .08, .02), 0xb8c0cc, [.27, -.16, -.01], gl, { tinta: .012, papel: .03 });
    pz(F.rect(.08, .12, .02), 0xb8c0cc, [.35, -.22, -.01], gl, { tinta: .012, papel: .03 });
    const man = group([.2, .06, .01], gl); pz(F.rect(.26, .05, .02), 0xff5b5b, [0, 0, 0], man, { tinta: .01, papel: .02 }); pz(F.circ(.04), 0xff5b5b, [0, 0, .01], man, { tinta: .01, papel: false });
    const chorro = [0, 1, 2, 3, 4].map(i => { const d = gota(.12, gl); d.f = i / 5; return d; });
    // lagrimal + tubo desagüe
    const dz = g.desague = group([.86, -.02, .08], g); det(F.circ(.045), 0x7a1f30, [0, 0, .01], dz);
    const ruta = [[.0, -.02], [.14, -.2], [.2, -.6], [.22, -1.05]]; pz(tubo(ruta, .26, .26), 0xd8dde6, [0, 0, -.02], dz, { tinta: .014, papel: .04 });
    det(tubo(ruta, .16, .16), 0x9fdcff, [0, 0, .0], dz);
    const curva = new THREE.CatmullRomCurve3(ruta.map(([a, b]) => new THREE.Vector3(a, b, 0)));
    const hielos = [.45, .62, .8].map((u, i) => { const p = curva.getPoint(u); const h = pz(F.rect(.17, .17, .03), 0xe6f7ff, [p.x, p.y, .03], dz, { tinta: .01, papel: false, rot: .3 * i }); det(F.rect(.04, .02, .01), 0xffffff, [-.025, .03, .012], h); return h; });
    const baja = [0, 1, 2].map(i => { const d = gota(.11, dz); d.f = i / 3; return d; });
    if (o.glandula === false) gl.visible = false; if (o.desague === false) dz.visible = false;
    let tPrev = 0, fase = 0;
    g.update = (t, s = {}) => { const k = n => s[n] ?? 0, dt = Math.max(0, Math.min(.2, t - tPrev)); tPrev = t;
      mPel.opacity = .55 * k('pelicula'); brillos.forEach((b, i) => b.scale.setScalar(Math.max(.001, k('pelicula') * (1 + .1 * Math.sin(t * 3 + i))))); 
      fondoRojo.opacity = .45 * k('rojo'); rojo.children.slice(1).forEach(c => c.visible = k('rojo') > .05); rojo.children.slice(1).forEach(c => c.scale.setScalar(Math.max(.001, k('rojo'))));
      vapor.forEach(v => { const u = (t * .55 + v.f) % 1, e = k('evapora'); v.visible = e > .02; v.position.set(-.5 + u * 1.9, v.y0 + u * .7 + Math.sin(t * 4 + v.f * 9) * .05, .1); v.m.opacity = e * (1 - u); v.scale.setScalar(.6 + u * .8); });
      man.rotation.z = k('llave') * Math.PI * .5 + Math.sin(t * 6) * .04 * k('llave');
      chorro.forEach(d => { const u = (t * 1.6 + d.f) % 1; d.visible = k('chorro') > .05; d.position.set(.36 + u * .12, -.3 - u * .62, .02); d.scale.setScalar(Math.max(.001, k('chorro') * (.8 + .3 * Math.sin(u * 3)))); });
      hielos.forEach((h, i) => { const e = c01(k('hielo') * 1.6 - i * .3); h.scale.setScalar(Math.max(.001, e)); h.rotation.z = .3 * i + Math.sin(t * 2 + i) * .08; });
      fase += dt * (.15 + 1.1 * k('drena'));
      baja.forEach(d => { const u = (fase + d.f) % 1, p = curva.getPoint(u); d.visible = s.drena !== undefined; d.position.set(p.x, p.y, .04); d.scale.setScalar(.8); });
      charco.scale.set(Math.max(.001, .4 + .6 * k('nivel')), Math.max(.001, k('nivel') * (1 + .08 * Math.sin(t * 5))), 1); charco.visible = k('nivel') > .02;
      cae.forEach((d, i) => { const u = (t * .7 + d.f) % 1; d.visible = k('derrama') > .05; d.position.set(d.x + Math.sin(u * 4 + i) * .03, -.55 - u * u * .9, .08); d.scale.setScalar(Math.max(.001, k('derrama') * Math.min(1, u * 5) * .8)); });
      parp.scale.y = Math.max(.001, k('parpado')); parp.visible = k('parpado') > .02; };
    g.update(0, {}); return g; }
  // PM.romano(pos, o) (28-dic 21:30, ¿por qué el año empieza en enero?): ROMANO CHIBI de cartulina: chibi con túnica (o.tunica), TOGA blanca
  //   cruzada en diagonal con franja de color (o.franja; morada = senador/César), falda de toga, piernas descubiertas con sandalias y
  //   CORONA DE LAUREL verde (o.laurel 0x4caf50; dorada 0xffc83d para un emperador). o.capa: color de una capa que cuelga detrás (César).
  //   Acepta todas las opciones de PM.chibi (escala, pelo, colPelo, boca…). g.laurel = grupo de la corona (g.laurel.visible = false la quita).
  function romano(pos, o = {}) { const tun = o.tunica ?? 0xf3ead8, TO = 0xfbf7ee, fr = o.franja ?? 0x7b2d8e, piel = o.piel ?? 0xe8b48c;
    const g = chibi(pos, { ropa: tun, falda: TO, pantalon: piel, tenis: 0x8a5a2e, colPelo: 0x2a1a10, boca: 'feliz', ...o });
    if (o.capa) pz(blob([[-.36, 1.12], [.36, 1.12], [.5, .2], [0, .14], [-.5, .2]]), o.capa, [0, 0, -.03], g, { tinta: .014, papel: .05 });
    // toga: paño blanco del hombro izquierdo (pantalla) a la cadera derecha, con pliegues y franja de color en la orilla
    const tg = pz(blob([[-.33, 1.06], [-.14, 1.15], [.0, 1.03], [.2, .82], [.35, .58], [.34, .44], [.05, .42], [-.32, .46], [-.36, .78]]), TO, [0, 0, .05], g, { tinta: .012, papel: false });
    linea([[-.14, 1.13], [.02, 1.0], [.22, .79], [.36, .56]], .03, fr, tg, .018);
    for (const [a, b] of [[[-.22, 1.0], [-.05, .6]], [[-.08, .96], [.12, .58]], [[-.3, .8], [-.2, .5]]]) linea([a, b], .012, 0xd9d1bf, tg, .016);
    // corona de laurel: hojitas en dos ramas que rodean la cabeza (encima del pelo) y se juntan arriba al frente
    const L = g.laurel = group([0, .06, .05], g.head), lc = o.laurel ?? 0x4caf50;
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) { const a = (sx < 0 ? Math.PI - .25 : .25) + (sx < 0 ? -1 : 1) * i * .2, r = .5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r * .72;
      pz(F.elipse(.075, .036), i % 2 ? lc : osc(lc, .85), [x, y, .02 + i * .002], L, { tinta: .01, papel: .03, rot: a + sx * 1.1 }); }
    det(F.circ(.035), osc(lc, .7), [0, .42, .04], L);
    return g; }
  // PM.celularChat(pos, o, padre) (29-dic 13:30, feliz año "enviando"): CELULAR de cartulina con un CHAT abierto (alto o.h, default 1.2):
  //   barra verde con contacto (o.contacto), burbuja verde con el mensaje (o.texto, '\n' = dos renglones) y abajo el ESTADO del envío.
  //   g.estado('enviando'|'enviado'|'error'|'nada'); g.update(t) gira la ruedita de "enviando…" (llámalo cada cuadro). g.cara(e) como PM.celular.
  function celularChat(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.h ?? 1.2, W = H * .52;
    pz(F.rect(W, H, W * .16), o.color ?? 0x2b2f4a, [0, 0, 0], g, { tinta: .016, papel: .05 });
    det(F.rect(W * .28, .03, .015), 0x101322, [0, H * .44, .02], g);
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = Math.round(320 * (H * .82) / (W * .84)); const x = cv.getContext('2d');
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(W * .84, H * .82), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .3 }));
    scr.position.set(0, -H * .02, .03); g.add(scr);
    const lin = String(o.texto ?? '¡FELIZ\nAÑO!').split('\n'); let st = o.estado ?? 'enviando', ang = 0, ult = '';
    const dibuja = () => { const w = cv.width, h = cv.height, f = n => `${n} ${w * .1}px Poppins, "Arial Black", sans-serif`;
      x.fillStyle = '#efe6d8'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#1fa98a'; x.fillRect(0, 0, w, h * .14); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(w * .14, h * .07, h * .042, 0, 7); x.fill();
      x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = f(800); x.fillText(o.contacto ?? 'Mamá', w * .27, h * .072);
      const bw = w * .8, fs = w * .17, bh = fs * 1.15 * lin.length + w * .14, bx = w * .14, by = h * .3;
      x.fillStyle = '#c9f5b4'; x.strokeStyle = '#1f1b2e'; x.lineWidth = w * .018; x.beginPath(); x.roundRect(bx, by, bw, bh, w * .06); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(bx + bw - w * .1, by + bh - 2); x.lineTo(bx + bw + w * .03, by + bh + w * .06); x.lineTo(bx + bw - w * .03, by + bh - 2); x.fill();
      x.fillStyle = '#1f1b2e'; x.textAlign = 'center'; x.font = `900 ${fs}px Poppins, "Arial Black", sans-serif`;
      lin.forEach((l, i) => x.fillText(l, bx + bw / 2, by + w * .07 + fs * .6 + i * fs * 1.15));
      const sy = by + bh + h * .12, cx = w / 2;
      if (st === 'enviando') { x.lineWidth = w * .04; x.strokeStyle = '#9aa0b4'; x.beginPath(); x.arc(cx - w * .3, sy, w * .065, 0, 7); x.stroke();
        x.strokeStyle = '#ff8a3d'; x.beginPath(); x.arc(cx - w * .3, sy, w * .065, ang, ang + 1.9); x.stroke();
        x.fillStyle = '#6b6f80'; x.font = f(800); x.textAlign = 'left'; x.fillText('enviando…', cx - w * .19, sy); }
      else if (st === 'enviado') { x.strokeStyle = '#2b8cff'; x.lineWidth = w * .04; x.lineCap = 'round'; for (const d of [0, w * .07]) { x.beginPath(); x.moveTo(cx - w * .36 + d, sy); x.lineTo(cx - w * .3 + d, sy + w * .055); x.lineTo(cx - w * .2 + d, sy - w * .06); x.stroke(); }
        x.fillStyle = '#2b8cff'; x.font = f(800); x.textAlign = 'left'; x.fillText('enviado', cx - w * .1, sy); }
      else if (st === 'error') { x.fillStyle = '#ff5b5b'; x.beginPath(); x.arc(cx - w * .3, sy, w * .065, 0, 7); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = f(900); x.fillText('!', cx - w * .3, sy + 1);
        x.fillStyle = '#ff5b5b'; x.textAlign = 'left'; x.font = f(800); x.fillText('no enviado', cx - w * .19, sy); }
      tx.needsUpdate = true; };
    g.estado = e => { if (e !== st) { st = e; dibuja(); } };
    g.update = t => { if (st !== 'enviando') return; const a = Math.floor(t * 12) * .55; if (a !== ang) { ang = a; dibuja(); } };
    const cara = group([0, -H * .36, .036], g); const ojo = sx => { const e = group([sx * W * .12, 0, 0], cara); det(F.elipse(W * .04, W * .062), INK, [0, 0, 0], e); det(F.circ(W * .016), 0xffffff, [W * .01, W * .025, .003], e); return e; };
    g.head = cara; cara.r0 = 0; cara.ojos = [ojo(-1), ojo(1)];
    const bF = det(F.arco(W * .06, W * .022, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -W * .02, 0], cara), bT = det(F.arco(W * .06, W * .022, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -W * .1, 0], cara);
    g.cara = e => { cara.visible = e !== 'ninguna'; bF.visible = e === 'feliz'; bT.visible = e === 'triste'; };
    g.cara(o.cara ?? 'ninguna'); dibuja(); return g; }
  // PM.burbujaMensaje(pos, o, padre) (29-dic 13:30): BURBUJA DE CHAT CHIBI de cartulina (globito redondeado con colita abajo a la izquierda),
  //   ojitos y boquita (g.head, sirve con A.parpadea/A.ladea) y un ícono: o.icono 'puntos' (…), 'corazon' o 'foto' (montañita y sol).
  //   o: {w (.5), color (0xc9f5b4 verde de chat; blanco 0xffffff), icono}. g.boca('feliz'|'triste').
  function burbujaMensaje(pos, o = {}, parent = null) { const g = group(pos, parent), w = o.w ?? .5, h = w * .72, col = o.color ?? 0xc9f5b4;
    pz(F.rect(w, h, h * .38), col, [0, 0, 0], g, { tinta: .012, papel: .04 });
    pz(blob([[-w * .36, -h * .3], [-w * .5, -h * .78], [-w * .1, -h * .42]]), col, [0, 0, -.004], g, { tinta: .012, papel: false });
    const ic = o.icono ?? 'puntos', iy = h * .12;
    if (ic === 'puntos') for (const sx of [-1, 0, 1]) det(F.circ(w * .055), 0x6b6f80, [sx * w * .16, iy, .02], g);
    else if (ic === 'corazon') det(F.corazon(w * .26), 0xff5d8f, [0, iy - w * .02, .02], g);
    else { det(F.rect(w * .4, w * .24, .02), 0x8fd3ff, [0, iy, .02], g); det(blob([[-w * .2, -w * .12], [-w * .05, w * .04], [w * .06, -w * .04], [w * .12, w * .02], [w * .2, -w * .12]]), 0x2ec4a6, [0, iy, .024], g); det(F.circ(w * .04), 0xffc83d, [w * .12, iy + w * .07, .026], g); }
    g.head = group([0, -h * .2, .02], g); g.head.r0 = 0;
    g.head.ojos = [-1, 1].map(sx => det(F.elipse(w * .035, w * .05), INK, [sx * w * .12, 0, 0], g.head));
    const bF = det(F.arco(w * .05, w * .018, Math.PI * 1.15, Math.PI * 1.85), INK, [0, -w * .06, 0], g.head), bT = det(F.arco(w * .05, w * .018, Math.PI * .2, Math.PI * .8), INK, [0, -w * .1, 0], g.head);
    g.boca = e => { bF.visible = e !== 'triste'; bT.visible = e === 'triste'; }; g.boca('feliz'); return g; }
  // PM.globoGas(pos, o, padre) (29-dic 18:00, globos arrugados con el frío): GLOBO "POR DENTRO" de cartulina: globo grande con ventana
  //   clarita al centro y BOLITAS DE GAS chibi (con ojitos) que rebotan adentro. El ORIGEN es el centro del globo (nudito abajo, hilito corto).
  //   g.update(t, frio 0..1): con frío las bolitas van lento, se juntan al centro y se ponen azul pálido; el globo se encoge y salen arruguitas.
  //   g.flechas(k 0..1): 4 flechitas que apuntan hacia adentro ("se junta"). g.cara(e 'feliz'|'triste'|'abierta'), g.head.ojos (A.parpadea).
  //   o: {r (.85), color (rosa), n (9 bolitas), colGas (0xffb03d cálido), colFrio (0x9fd8ff), cara (true)}
  function globoGas(pos, o = {}, parent = null) { const g = group(pos, parent), R = o.r ?? .85, RY = R * 1.18, col = o.color ?? 0xff6f91, n = o.n ?? 9;
    const cuerpo = g.cuerpo = group([0, 0, 0], g);
    pz(F.elipse(R, RY), col, [0, 0, 0], cuerpo, { tinta: .02, papel: .07 });
    det(F.elipse(R * .8, RY * .8), mez(col, 0xffffff, .72), [0, -RY * .04, .014], cuerpo);
    det(F.elipse(R * .12, RY * .22), 0xffffff, [-R * .78, RY * .42, .016], cuerpo, .5);
    pz(F.poly([[-R * .14, -RY - .09], [R * .14, -RY - .09], [0, -RY + .03]]), osc(col, .85), [0, 0, -.01], cuerpo, { tinta: .012, papel: .03 });
    det(tubo([[0, -RY - .08], [.04, -RY - .25], [-.03, -RY - .42]], .016, .016), 0x9a8a6a, [0, 0, -.02], cuerpo);
    g.arr = group([0, 0, .02], cuerpo); for (const [x, y, a] of [[-.86, .3, 1.2], [.84, .2, -1.1], [-.7, -.6, .5], [.72, -.55, -.6], [0, .93, 0]])
      det(tubo([[-.1, 0], [-.03, .04], [.03, -.03], [.1, .02]], .014, .014), osc(col, .62), [x * R, y * RY, 0], g.arr, a);
    // carita del globo (arriba, sobre la orilla)
    const h = g.head = group([0, RY * .62, .03], cuerpo); h.r0 = 0; h.visible = o.cara !== false;
    h.ojos = [-1, 1].map(sx => det(F.elipse(R * .045, R * .065), INK, [sx * R * .14, 0, 0], h));
    const bocas = { feliz: det(F.arco(R * .07, R * .025, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -R * .05, 0], h),
      triste: det(F.arco(R * .07, R * .025, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -R * .13, 0], h),
      abierta: det(F.elipse(R * .045, R * .055), 0x7a1f30, [0, -R * .1, 0], h) };
    g.cara = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e; }; g.cara(o.expr ?? 'feliz');
    // bolitas de gas
    const cC = new THREE.Color(o.colGas ?? 0xffb03d), cF = new THREE.Color(o.colFrio ?? 0x9fd8ff);
    g.bs = Array.from({ length: n }, (_, i) => { const b = group([0, 0, .05], cuerpo), r = R * .085;
      b.m = pz(F.circ(r), cC.getHex(), [0, 0, 0], b, { tinta: .01, papel: .025 }); b.m.children[0].material = b.m.children[0].material.clone();
      b.ojos = [-1, 1].map(sx => det(F.elipse(r * .16, r * .24), INK, [sx * r * .36, r * .12, .016], b));
      b.ax = .6 + (i * .37) % .5; b.ay = .7 + (i * .53) % .45; b.fx = 1.3 + (i * .71) % 1.1; b.fy = 1.1 + (i * .43) % 1.2; b.ph = i * 1.9; return b; });
    const fl = g.fl = group([0, 0, .1], g); fl.visible = false;
    for (const [x, y, a] of [[-1, 0, 0], [1, 0, Math.PI], [0, 1, -Math.PI / 2], [0, -1, Math.PI / 2]]) { const f = group([x * (R + .32), y * (RY + .3), 0], fl); f.rotation.z = a;
      pz(F.poly([[-.16, .07], [.02, .07], [.02, .14], [.17, 0], [.02, -.14], [.02, -.07], [-.16, -.07]]), 0x3d9bff, [0, 0, 0], f, { tinta: .012, papel: .04 }); }
    g.flechas = k => { fl.visible = k > .01; fl.children.forEach((f, i) => { const s = Math.max(.001, Math.min(1, k * 1.4 - i * .1)); f.scale.setScalar(s); }); };
    g.update = (t, frio = 0) => { frio = Math.min(1, Math.max(0, frio)); const v = 1 - .78 * frio; const sx = 1 - .3 * frio, sy = 1 - .4 * frio;
      cuerpo.scale.set(sx, sy, 1); g.arr.visible = frio > .3; h.scale.set(1 / sx, 1 / sy, 1);
      const col2 = cC.clone().lerp(cF, frio).getHex(), A = 1 - .45 * frio;
      g.bs.forEach((b, i) => { const q = t * v; b.position.x = Math.sin(q * b.fx * 2.2 + b.ph) * R * .62 * b.ax * A;
        b.position.y = Math.sin(q * b.fy * 2.2 + b.ph * 1.3) * RY * .55 * b.ay * A - RY * .08;
        b.scale.set(1 / sx, 1 / sy, 1);
        b.m.children[0].material.color.setHex(col2);
        const bl = ((t + i * .53) % 2.8) < .1 ? .12 : (frio > .6 ? .55 : 1); b.ojos.forEach(e => e.scale.y = bl); b.rotation.z = Math.sin(t * 3 * v + i) * .2; }); };
    g.update(0, 0); g.scale.setScalar(o.s ?? 1); return g; }
  // PM.isla(pos, o, padre) (29-dic 21:30, ¿quién recibe el Año Nuevo primero?): ISLITA TROPICAL de cartulina vista de frente: montículo de
  //   arena con manchitas, PALMERA de tronco curvo en gajos con hojas que se mecen y cocos, y una franja de MAR con olas al frente que tapa
  //   la base (el ORIGEN es el nivel del agua al centro; la arena sale hasta y ≈ o.alto). g.update(t): hojas y olas se mueven.
  //   g.suelo(x) → y de la arena en x (para parar chibis encima: la arena queda detrás del mar, pon los chibis con z entre .05 y .3).
  //   o: {w (2.0) ancho de la arena, alto (.42), palmera (true), lado (1 = palmera a la derecha | -1), mar (true), colMar (0x3d9bff),
  //   colArena (0xf3d98a), noche (false: mar azul marino), anchoMar (W·2.4; más angosto para meterla en una burbuja o letrero), s (escala)}
  function isla(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1);
    const W = o.w ?? 2.0, H = o.alto ?? .42, lado = o.lado ?? 1, ar = o.colArena ?? 0xf3d98a, mar = o.colMar ?? (o.noche ? 0x1f4f9a : 0x3d9bff);
    const ptsA = []; for (let i = 0; i <= 24; i++) { const u = i / 24, x = (u - .5) * W; ptsA.push([x, -.25 + (H + .25) * Math.pow(Math.sin(u * Math.PI), .7)]); }
    pz(F.poly(ptsA), ar, [0, 0, 0], g, { tinta: .016, papel: .06 });
    for (const [x, y, r] of [[-.3, .12, .03], [.15, .22, .025], [.42, .08, .02], [-.55, .02, .02], [0, .06, .022]]) det(F.circ(r * W / 2), osc(ar, .86), [x * W / 2, y * H / .42, .012], g);
    g.suelo = (x) => { const u = cl01(x / W + .5); return -.25 + (H + .25) * Math.pow(Math.sin(u * Math.PI), .7); };
    g.hojas = [];
    if (o.palmera !== false) { const xb = lado * W * .22, pal = g.palmera = group([xb, g.suelo(xb) - .04, -.03], g);
      let x = 0, y = 0, a = 0; const n = 7, L = .17; const top = [];
      for (let i = 0; i < n; i++) { a += lado * -.07; const seg = group([x, y, -i * .001], pal); seg.rotation.z = a;
        pz(F.rect(.15 - i * .008, L + .03, .03), i % 2 ? 0xa8743e : 0x9a6a36, [0, L / 2, 0], seg, { tinta: .012, papel: .04 });
        x += -Math.sin(a) * L; y += Math.cos(a) * L; }
      const cop = g.copa = group([x, y, .02], pal);
      for (let k = 0; k < 6; k++) { const ang = [-2.7, -2.1, -1.3, 1.3, 2.1, 2.7][k] * .55 + (k < 3 ? -.25 : .25), h = group([0, 0, k % 2 ? .01 : 0], cop);
        h.r0 = ang - Math.PI / 2 + (k < 3 ? .0 : 0); h.rotation.z = h.r0;
        const len = .5 + (k % 3) * .06, P = []; for (let j = 0; j <= 10; j++) { const u = j / 10; P.push([u * len, Math.sin(u * Math.PI) * .09 - u * u * .16]); }
        for (let j = 10; j >= 0; j--) { const u = j / 10; P.push([u * len, Math.sin(u * Math.PI) * .09 - u * u * .16 - .07 * Math.sin(u * Math.PI) - .012]); }
        const hoja = group([0, 0, 0], h); hoja.rotation.z = Math.PI / 2 - (k < 3 ? Math.PI : 0); if (k < 3) hoja.scale.y = -1;
        pz(F.poly(P), k % 2 ? 0x4fae5a : 0x5cbf62, [0, 0, 0], hoja, { tinta: .012, papel: .04 }); g.hojas.push(h); }
      for (const [cx, cy] of [[-.05, -.06], [.06, -.08], [0, -.12]]) pz(F.circ(.055), 0x7a4a22, [cx, cy, .03], cop, { tinta: .01, papel: .03 }); }
    if (o.mar !== false) { g.olas = [0, 1].map(i => { const w = group([0, 0, .32 + i * .02], g);
        pz(F.ola(o.anchoMar ?? W * 2.4, .035, -.06 - i * .09, Math.round((11 + i * 2) * (o.anchoMar ?? W * 2.4) / (W * 2.4)), -.75), i ? mar : osc(mar, 1.12), [0, 0, 0], w, { tinta: .014, papel: .05 });
        for (let k = 0; k < 4; k++) det(F.rect(.16, .025), 0xffffff, [(-1.5 + k) * (o.anchoMar ?? W * 2.4) * .2 + i * .1, -.2 - i * .12, .014], w); return w; }); }
    g.update = (t) => { g.hojas.forEach((h, i) => { h.rotation.z = h.r0 + Math.sin(t * 2.2 + i * .7) * .07; });
      (g.olas ?? []).forEach((w, i) => { w.position.x = Math.sin(t * 1.4 + i * 2) * .06; w.position.y = Math.sin(t * 2.1 + i) * .012; }); };
    return g; }
  // PM.gorroFiesta(p, o) (29-dic 21:30): GORRITO DE FIESTA de cartulina (cono con rayas, pompón y resorte) sobre la cabeza de un chibi
  //   (o en cualquier grupo con o.pos). g.mece(t): se bambolea. o: {color (0xff5b5b), raya (0xffc83d), pompon (0xffffff), inclina (.15), pos ([.05, .34, .06])}
  function gorroFiesta(p, o = {}) { const col = o.color ?? 0xff5b5b, ra = o.raya ?? 0xffc83d; const g = group(o.pos ?? [.05, .34, .06], p.head ?? p);
    g.rotation.z = g.r0 = -(o.inclina ?? .15);
    pz(F.poly([[-.28, 0], [.28, 0], [0, .72]]), col, [0, 0, 0], g, { tinta: .014, papel: .05 });
    for (const y of [.16, .38]) { const hw = .28 * (1 - y / .72), hw2 = .28 * (1 - (y + .1) / .72); det(F.poly([[-hw, y], [hw, y], [hw2, y + .1], [-hw2, y + .1]]), ra, [0, 0, .012], g); }
    for (const [x, y] of [[-.1, .08], [.12, .28], [-.03, .52]]) det(F.circ(.025), 0xffffff, [x, y, .014], g);
    pz(F.circ(.075), o.pompon ?? 0xffffff, [0, .74, .02], g, { tinta: .01, papel: .04 });
    g.mece = (t) => { g.rotation.z = g.r0 + Math.sin(t * 5) * .06; }; return g; }
  // PM.bocina(pos, o, padre) (30-dic 13:30, oídos que zumban): BOCINA DE FIESTA de cartulina (caja oscura parada, base en y = 0, alto o.h 1.2):
  //   woofer grande (orilla, cono gris y tapita) + tweeter chiquito + patitas, y ANILLOS DE SONIDO que salen del woofer, crecen y se desvanecen.
  //   g.update(t, k 0..1): el cono late, la caja tiembla y salen anillos (k = volumen; 0 = callada). o.cara: ojitos arriba (g.head.ojos → A.parpadea).
  //   o: {h 1.2, color 0x3a3f55, acento 0xff5b7a (aro del woofer), anillo 0xffc83d, n 3 (anillos), alcance 2.4 (escala final), cara false}
  function bocina(pos, o = {}, parent = null) { const g = group(pos, parent), H = o.h ?? 1.2, W = H * .64, col = o.color ?? 0x3a3f55, ac = o.acento ?? 0xff5b7a;
    const cu = g.caja = group([0, 0, 0], g);
    for (const sx of [-1, 1]) pz(F.rect(W * .14, H * .07, .02), osc(col, .7), [sx * W * .32, H * .035, -.02], cu, { tinta: .01, papel: .04 });
    pz(F.rect(W, H, W * .1), col, [0, H * .54, 0], cu, { tinta: .016, papel: .06 });
    det(F.rect(W * .86, H * .9, W * .07), osc(col, .82), [0, H * .54, .014], cu);
    const yW = H * .4, rW = W * .36, yT = H * .82;
    pz(F.circ(rW), ac, [0, yW, .02], cu, { tinta: .012, papel: false });
    const cono = g.cono = group([0, yW, .035], cu);
    det(F.circ(rW * .84), 0x9aa3b5, [0, 0, 0], cono); det(F.circ(rW * .62), 0x7d869a, [0, 0, .002], cono);
    det(F.circ(rW * .28), 0x4a5166, [0, 0, .004], cono); det(F.elipse(rW * .1, rW * .06), 0xd9deea, [-rW * .08, rW * .1, .006], cono, .5);
    pz(F.circ(W * .11), ac, [0, yT, .02], cu, { tinta: .01, papel: false }); det(F.circ(W * .07), 0x9aa3b5, [0, yT, .034], cu);
    if (o.cara) { const h = g.head = group([0, H * .97, .03], cu); h.ojos = [-1, 1].map(sx => { const e = group([sx * W * .2, 0, 0], h);
      det(F.elipse(.04 * H, .065 * H), 0xffffff, [0, 0, 0], e); det(F.elipse(.022 * H, .036 * H), 0x1f1b2e, [0, -.006 * H, .002], e); return e; }); }
    const n = o.n ?? 3, AL = o.alcance ?? 2.4;
    g.anillos = Array.from({ length: n }, (_, i) => { const a = group([0, yW, .05 + i * .004], cu); det(F.arco(rW * 1.05, .05, 0, Math.PI * 2), o.anillo ?? 0xffc83d, [0, 0, 0], a);
      a.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; m.material.depthWrite = false; } }); a.i = i; return a; });
    g.update = (t, k = 1) => { k = Math.min(1, Math.max(0, k));
      g.cono.scale.setScalar(1 + .1 * k * Math.abs(Math.sin(t * 19)));
      cu.position.x = Math.sin(t * 23) * .012 * k; cu.rotation.z = Math.sin(t * 17) * .012 * k;
      g.anillos.forEach(a => { const u = ((t * .9 + a.i / n) % 1); a.visible = k > .02; a.scale.setScalar(1 + u * (AL - 1));
        a.traverse(m => { if (m.isMesh) m.material.opacity = k * (1 - u) * .95; }); }); };
    g.update(0, 0); return g; }
  // PM.celulasCiliadas(pos, o, padre) (30-dic 13:30): CÉLULAS CILIADAS del oído (vistas de cerca, para un acercamiento): fila de o.n (4)
  //   células chibi rosas (rectángulo redondeado con carita) paradas sobre una membrana, cada una con un mechón de PELITOS en escalerita.
  //   g.update(t, mece 0..1, dobla 0..1, cansa 0..1): los pelitos se mecen suave con el sonido (mece), se doblan de golpe hacia o.dir por
  //   un ruido fuerte (dobla, tiemblan) y se quedan AGACHADOS y despeinados (cansa: caras tristes, cabecitas abajo). g.celdas[i].head.ojos → A.parpadea.
  //   g.ancho = largo de la fila. o: {n 4, sep .52, color 0xffb3c1, pelo 0x7b5cff, dir 1 (+x), s 1}
  function celulasCiliadas(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1);
    const n = o.n ?? 4, sp = o.sep ?? .52, col = o.color ?? 0xffb3c1, pel = o.pelo ?? 0x7b5cff, dir = o.dir ?? 1; g.ancho = (n - 1) * sp + .5;
    pz(F.rect(g.ancho + .3, .16, .07), 0xff8fa3, [0, -.04, -.02], g, { tinta: .014, papel: .05 });
    g.celdas = Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * sp; const c = astro([0, 0, 0], .2, col, { forma: F.rect(.4, .5, .14) }); g.add(c);
      c.position.set(x, .3, .02 + i * .003); c.f = i * 1.7;
      c.mechon = [0, 1, 2, 3, 4].map(j => { const h = group([(j - 2) * .055, .24, -.01], c); const L = .16 + j * .05;
        pz(F.rect(.032, L, .016), pel, [0, L / 2, 0], h, { tinta: .008, papel: .025 }); det(F.circ(.026), osc(pel, 1.25), [0, L, .01], h); h.j = j; return h; });
      return c; });
    g.update = (t, mece = 0, dobla = 0, cansa = 0) => { g.celdas.forEach((c, i) => {
      const cae = cansa * (.8 + .2 * Math.sin(c.f));
      c.mechon.forEach(h => { const ola = Math.sin(t * 5 - i * .9 + h.j * .25) * .32 * mece, tiem = Math.sin(t * 40 + h.j + i) * .08 * dobla;
        h.rotation.z = -dir * (ola + dobla * 1.05 + tiem + cae * (1.25 + .12 * h.j)) + (h.j - 2) * .06 * cae; });
      c.head.position.y = -.04 * cansa; c.rotation.z = -dir * .06 * cansa * Math.sin(c.f + 1);
      c.cara(cansa > .45 ? 'triste' : dobla > .4 ? 'abierta' : 'feliz'); }); };
    g.update(0); return g; }
  // PM.botellaSidra(pos, o, padre) (30-dic 21:30, ¿por qué la sidra hace pum?): BOTELLA DE SIDRA / CHAMPAÑA de cartulina (fondo en y = 0, g.H = alto):
  //   vidrio verde con la sidra dorada adentro, etiqueta, papel dorado en el cuello y CORCHO de hongo con bozal de alambre (g.corcho, g.bozal).
  //   g.update(t, {burb, vuela, chorro, nube, copos, escapa, tiembla, bozal}) (0..1): burb = burbujitas que suben por dentro · vuela = el corcho sale
  //   disparado hacia +y local girando (o.alto, 3) · chorro = chorro supersónico con DIAMANTES DE CHOQUE (como escape de cohete) · nube = nubecita
  //   gris-azul en la boca (copos = copitos de hielo; si no se da, salen con la nube) · escapa = burbujas que se salen por la boca (el gas se va) ·
  //   tiembla = el corcho vibra · bozal = 1 quitado (se va de lado). g.cuchara(k): cuchara metida en el cuello (0 = oculta) · g.tapon(k): TAPÓN
  //   HERMÉTICO de palanca que baja y cierra (1 = puesto). g.yBoca = alto de la boca. o: {h 1.3, vidrio 0x2f8f4e, liquido 0xf2c14e, etiqueta, papel, alto}
  function botellaSidra(pos, o = {}, parent = null) { const g = group(pos, parent), H = g.H = o.h ?? 1.3, hw = H * .17, nw = H * .058, c01 = x => Math.min(1, Math.max(0, x));
    const VI = o.vidrio ?? 0x2f8f4e, LQ = o.liquido ?? 0xf2c14e, PA = o.papel ?? 0xffc83d, ET = o.etiqueta ?? 0xfff4dc, CO = 0xd9a868, yb = g.yBoca = H * .92, ALTO = o.alto ?? 3;
    pz(blob([[-hw, H * .04], [-hw * .85, 0], [hw * .85, 0], [hw, H * .04], [hw, H * .55], [nw * 1.25, H * .76], [nw, H * .8], [nw, yb], [-nw, yb], [-nw, H * .8], [-nw * 1.25, H * .76], [-hw, H * .55]]),
      VI, [0, 0, 0], g, { tinta: .016, papel: .05 });
    det(blob([[-hw * .8, H * .06], [hw * .8, H * .06], [hw * .8, H * .52], [nw * .9, H * .7], [-nw * .9, H * .7], [-hw * .8, H * .52]]), mez(LQ, VI, .42), [0, 0, .016], g);
    det(F.rect(hw * .14, H * .36, hw * .07), 0xffffff, [-hw * .6, H * .3, .045], g);
    pz(F.elipse(hw * .78, H * .11), ET, [0, H * .3, .05], g, { tinta: .012, papel: false });
    det(F.rect(hw * 1.2, H * .024, 0), 0xd8283c, [0, H * .29, .066], g); det(F.estrella(5, H * .028, H * .012), PA, [0, H * .35, .066], g);
    pz(F.poly([[-nw * 1.4, H * .7], [nw * 1.4, H * .7], [nw * 1.12, yb + H * .004], [-nw * 1.12, yb + H * .004]]), PA, [0, 0, .056], g, { tinta: .012, papel: false });
    det(F.rect(nw * 2.4, H * .016, 0), osc(PA, .8), [0, H * .74, .07], g);
    // burbujitas que suben por dentro
    let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const bu = []; for (let i = 0; i < 14; i++) { const q = det(F.circ(H * (.009 + rnd() * .008)), 0xfff6d0, [0, 0, .03], g); q.x0 = (rnd() - .5) * hw * 1.3; q.f = rnd(); q.v = .7 + rnd() * .5; q.i = i / 14; bu.push(q); }
    // corcho de hongo + bozal de alambre
    const ck = g.corcho = group([0, yb, .06], g);
    pz(F.rect(nw * 1.9, H * .06, H * .01), CO, [0, H * .02, 0], ck, { tinta: .01, papel: false });
    pz(blob([[-nw * 1.5, H * .045], [nw * 1.5, H * .045], [nw * 1.45, H * .1], [0, H * .125], [-nw * 1.45, H * .1]]), CO, [0, 0, .005], ck, { tinta: .012, papel: .03 });
    for (const [x, y] of [[-.5, .08], [.4, .095], [0, .065]]) det(F.circ(H * .006), osc(CO, .7), [x * nw * 2, H * y, .02], ck);
    const bz = g.bozal = group([0, 0, .03], ck);
    det(tubo([[-nw * 1.3, -H * .035], [-nw * 1.2, H * .11], [nw * 1.2, H * .11], [nw * 1.3, -H * .035]], H * .009, H * .009), 0x9aa3b5, [0, 0, 0], bz);
    det(tubo([[-nw * 1.45, -H * .03], [nw * 1.45, -H * .03]], H * .009, H * .009), 0x9aa3b5, [0, 0, .002], bz); pz(F.circ(H * .026), 0xc9ced8, [0, H * .118, .01], bz, { tinta: .006, papel: false });
    // chorro supersónico con diamantes de choque
    const ch = group([0, yb, .08], g); ch.visible = false;
    matPropio(det(F.poly([[-nw * .9, 0], [nw * .9, 0], [nw * 2.4, H * .95], [-nw * 2.4, H * .95]]), 0xdff3ff, [0, 0, 0], ch), 0xdff3ff, .5);
    const dia = [0, 1, 2, 3].map(i => { const d = group([0, H * (.14 + i * .22), .01], ch), w = nw * (1.25 + i * .25), h = H * .09;
      det(F.poly([[0, -h * 1.2], [w * 1.2, 0], [0, h * 1.2], [-w * 1.2, 0]]), 0x8fd3ff, [0, 0, 0], d); det(F.poly([[0, -h], [w, 0], [0, h], [-w, 0]]), 0xffffff, [0, 0, .004], d); return d; });
    // nubecita fría y copitos de hielo
    const nb = group([0, yb, .1], g);
    const pf = [[-.45, .2, 1], [.45, .3, .95], [0, .55, 1.2], [-.3, .85, .9], [.3, .95, .8]].map(([x, y, s], i) => { const p = matPropio(det(F.nube(H * .13 * s), 0xe4edfa, [0, 0, 0], nb), 0xe4edfa, 0); p.x0 = x * H * .12; p.y0 = y * H * .14; p.i = i; return p; });
    const cp = [0, 1, 2, 3, 4, 5].map(i => { const c = group([0, 0, .03], nb); for (let k = 0; k < 3; k++) det(F.rect(H * .06, H * .014, 0), 0x3d9bff, [0, 0, 0], c, k * Math.PI / 3);
      det(F.circ(H * .01), 0xffffff, [0, 0, .002], c); c.x0 = (rnd() - .5) * H * .3; c.y0 = H * (.05 + rnd() * .2); c.f = rnd() * 6; return c; });
    // burbujas que se escapan por la boca
    const es = []; for (let i = 0; i < 6; i++) { const r = H * (.018 + rnd() * .01), q = pz(F.circ(r), 0xfff8ec, [0, 0, .09], g, { tinta: .006, papel: false }); det(F.circ(r * .35), 0xffffff, [-r * .3, r * .3, .012], q); q.f = i / 6; q.x0 = (rnd() - .5) * nw * 3; es.push(q); }
    // cuchara metida en el cuello
    const cu = group([0, yb, .085], g); cu.visible = false;
    det(F.rect(nw * .45, H * .3, nw * .2), 0xb9c2d0, [0, -H * .12, 0], cu); pz(F.elipse(nw * 1.25, nw * .75), 0xc9d1de, [0, H * .04, .01], cu, { tinta: .008, papel: false }); det(F.elipse(nw * .6, nw * .3), 0xffffff, [-nw * .3, H * .05, .02], cu);
    g.cuchara = k => { cu.visible = k > .02; cu.scale.setScalar(Math.max(.001, k)); };
    // tapón hermético de palanca
    const tp = group([0, yb, .09], g); tp.visible = false;
    pz(F.rect(nw * 2.9, H * .07, H * .015), 0xe8283c, [0, H * .05, 0], tp, { tinta: .012, papel: .03 }); pz(F.rect(nw * 1.7, H * .05, H * .01), 0xb8202f, [0, H * .005, -.005], tp, { tinta: .008, papel: false });
    for (const sx of [-1, 1]) pz(F.rect(H * .022, H * .14, H * .01), 0xc9ced8, [sx * nw * 1.55, -H * .03, .01], tp, { tinta: .008, papel: false });
    g.tapon = k => { tp.visible = k > .01; tp.position.y = yb + (1 - (u => 1 - (1 - u) * (1 - u))(c01(k))) * H * .45; };
    g.update = (t, s = {}) => {
      const kb = s.burb ?? 0; bu.forEach(q => { q.visible = q.i < kb; const u = (t * .32 * q.v + q.f) % 1; q.position.set(q.x0 * (1 - u * .4) + Math.sin(t * 3 + q.f * 9) * hw * .05, H * (.08 + u * .6), .03); });
      const kv = c01(s.vuela ?? 0), tb = s.tiembla ?? 0; ck.position.set(Math.sin(t * 47) * nw * .18 * tb + kv * H * .25 * (o.deriva ?? 0), yb + kv * ALTO, .06); ck.rotation.z = kv * 9 + Math.sin(t * 39) * .08 * tb;
      const kz = c01(s.bozal ?? 0); bz.position.set(kz * nw * 3, -kz * H * .25, .03); bz.rotation.z = -kz * 1.2; bz.visible = kz < .98;
      const kc = c01(s.chorro ?? 0); ch.visible = kc > .01; ch.scale.set(.6 + .4 * kc, Math.max(.001, kc), 1);
      dia.forEach((d, i) => { const f = 1 + Math.sin(t * 30 + i * 2) * .1; d.scale.set(f, f, 1); });
      const kn = c01(s.nube ?? 0); pf.forEach(p => { const sc = .45 + kn * 1.15; p.scale.setScalar(sc); p.position.set(p.x0 * (.6 + kn * 1.3) + Math.sin(t * 1.5 + p.i) * H * .01, p.y0 * (.5 + kn * .6) + t * H * .006, 0);
        p.children[0].material.opacity = kn * .95 * (1 - p.i * .08); });
      const kq = s.copos ?? kn; cp.forEach((c, i) => { c.visible = kq > .15 + i * .1; c.position.set(c.x0, c.y0 + Math.sin(t * 2 + c.f) * H * .02, .03); c.rotation.z = t * 1.5 + c.f; c.scale.setScalar(.6 + .5 * kq); });
      const ke = s.escapa ?? 0; es.forEach(q => { const u = (t * .7 + q.f) % 1; q.visible = ke > .02; q.position.set(q.x0 + Math.sin(t * 4 + q.f * 9) * nw * .6, yb + H * .05 + u * H * .55, .09); q.scale.setScalar(Math.max(.001, (1 - u) * ke)); });
    };
    g.update(0); return g; }
  // PM.cuerdasVocales(pos, o, padre) (31-dic 13:30, voz ronca después de gritar): CUERDAS VOCALES vistas DESDE ARRIBA (como con la camarita del
  //   doctor): marco rosa (laringe), hueco oscuro de la tráquea y DOS cuerdas chibi (bandas blancas-rosas con carita) en V que se juntan adelante
  //   (arriba). Mide ≈ 1.3 × 1.5 · s, centrado en pos. g.update(t, {abre, vibra, choca, hincha}) (0..1): abre = se separan (respirar) ·
  //   vibra = chocan y se separan rapidísimo (hablar, con rayitas de movimiento) · choca = golpes FUERTES con chispitas al centro (gritar; todo
  //   tiembla) · hincha = gorditas, rojas y con bultitos, carita de dolor; vibran más LENTO y chueco (inflamadas, voz ronca).
  //   g.cuerdas[i].head.ojos → A.parpadea(g.cuerdas[i], t, f). o: {s 1, color 0xfff0f0, marco 0xff9fb0}
  function cuerdasVocales(pos, o = {}, parent = null) { const g = group(pos, parent); g.scale.setScalar(o.s ?? 1); const c01 = x => Math.min(1, Math.max(0, x));
    const MA = o.marco ?? 0xff9fb0, CU = o.color ?? 0xfff0f0, RJ = 0xff4d63, IN = group([0, 0, 0], g);
    pz(F.elipse(.65, .76), MA, [0, 0, 0], IN, { tinta: .018, papel: .06 });
    det(F.elipse(.52, .63), osc(MA, .86), [0, 0, .014], IN);
    det(F.elipse(.37, .52), 0x5a1f33, [0, -.02, .02], IN); det(F.elipse(.2, .32), 0x3a1222, [0, -.1, .024], IN);
    const ch = [];
    g.cuerdas = [-1, 1].map((sx, i) => { const c = group([0, .47, .04], IN); c.sx = sx; const b = c.cuerpo = group([0, 0, 0], c);
      const forma = blob([[sx * .01, .02], [sx * .09, -.04], [sx * .17, -.4], [sx * .18, -.86], [sx * .08, -.96], [sx * .015, -.9], [sx * .008, -.45]]);
      pz(forma, CU, [0, 0, 0], b, { tinta: .012, papel: .04 });
      det(F.rect(.025, .7, .01), mez(CU, MA, .35), [sx * .13, -.48, .012], b);
      c.rojo = matPropio(det(forma, RJ, [0, 0, .016], b), RJ, 0);
      c.bultos = [-.3, -.55, -.75].map(y => { const q = pz(F.circ(.04), 0xff7385, [sx * .035, y, .02], b, { tinta: .006, papel: false }); q.visible = false; return q; });
      const h = c.head = group([sx * .1, -.66, .03], b);
      h.ojos = [-1, 1].map(k => { const e = group([k * .04, .03, 0], h); det(F.elipse(.018, .032), INK, [0, 0, 0], e); det(F.elipse(.007, .011), 0xffffff, [.005, .012, .003], e); return e; });
      c.bocas = { feliz: det(F.arco(.026, .009, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.03, .004], h),
        abierta: det(F.elipse(.02, .026), 0x7a1f30, [0, -.045, .004], h), dolor: det(F.arco(.024, .009, Math.PI * .2, Math.PI * .8), 0x7a1f30, [0, -.07, .004], h) };
      c.cejas = [-1, 1].map(k => { const e = det(F.rect(.034, .009, .004), 0x7a1f30, [k * .04, .075, .004], h); e.k = k; return e; });
      c.rayas = [0, 1].map(j => { const r = det(F.rect(.016, .16, .006), 0xffffff, [sx * (.25 + j * .06), -.45 - j * .12, .02], c); r.visible = false; return r; });
      return c; });
    for (let i = 0; i < 4; i++) { const e = group([0, .2 - i * .17, .07], IN); pz(F.estrella(5, .075, .032), 0xffc83d, [0, 0, 0], e, { tinta: .008, papel: false }); e.visible = false; e.i = i; ch.push(e); }
    g.update = (t, s = {}) => { const ab = c01(s.abre ?? 0), vi = c01(s.vibra ?? 0), cq = c01(s.choca ?? 0), hi = c01(s.hincha ?? 0);
      const fv = 1 - hi * .6, ov = Math.abs(Math.sin(t * 34 * fv)), sc = Math.abs(Math.sin(t * 6.5)), golpe = cq > .2 && sc < .3;
      const ang = ab * .3 + vi * .07 * ov + cq * .17 * sc + hi * vi * .03 * Math.abs(Math.sin(t * 11.3));
      g.cuerdas.forEach((c, i) => { c.rotation.z = c.sx * ang * (1 + (i ? hi * .25 * Math.sin(t * 7.7) : 0));
        c.cuerpo.scale.x = 1 + hi * .55; c.cuerpo.scale.y = 1 + hi * .04;
        c.rojo.traverse(m => { if (m.isMesh) m.material.opacity = hi * .7; }); c.bultos.forEach((q, j) => { q.visible = hi > .3 + j * .1; q.scale.setScalar(Math.max(.001, hi)); });
        c.rayas.forEach((r, j) => { r.visible = (vi > .3 || cq > .3) && ((t * 12 + j + i) % 2) < 1.2; });
        const e = hi > .45 ? 'dolor' : (golpe || cq > .5) ? 'abierta' : 'feliz'; for (const k in c.bocas) c.bocas[k].visible = k === e;
        c.cejas.forEach(q => { q.rotation.z = (e === 'feliz' ? 0 : -q.k * c.sx * .45); }); });
      ch.forEach(e => { e.visible = golpe && e.i < 1 + cq * 3; e.rotation.z = t * 5 + e.i; e.scale.setScalar(.7 + .5 * Math.abs(Math.sin(t * 13 + e.i))); e.position.x = (e.i % 2 ? 1 : -1) * .03; });
      IN.position.x = golpe ? Math.sin(t * 60) * .02 : 0; };
    g.update(0); return g; }
  // PM.particulasHumo(pos, o, padre) (31-dic 18:00, aire sucio el 1 de enero): PARTÍCULAS DE HUMO chibi para smog, polvo, PM2.5, ceniza:
  //   o.n (7) bolitas de nube gris con ojitos y boquita chueca + o.metales (5) motitas de METAL brillantes (rombos dorado/plata/cobre que destellan).
  //   Flotan en una caja de o.w × o.h (2.4 × 1.4) centrada en pos, deambulando y rebotando suave en las orillas (humo atrapado).
  //   g.update(t, k 0..1, o2): k = cuántas se ven (salen una por una desde abajo al centro con pop). o2: {sube 0..1 (todas se van flotando
  //   hacia arriba y se desvanecen: viento), agita 0..1 (se zarandean más rápido), junta 0..1 (se aprietan al centro)}.
  //   g.bolas[i] = {head.ojos} → A.parpadea(g.bolas[i], t, f). o: {n, metales, w, h, s (tamaño .16)}
  function particulasHumo(pos, o = {}, parent = null) { const g = group(pos, parent), n = o.n ?? 7, nm = o.metales ?? 5, W = o.w ?? 2.4, H = o.h ?? 1.4, s = o.s ?? .16;
    const c01 = x => Math.min(1, Math.max(0, x)); let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const GR = [0x9a9aa6, 0xb3b3bd, 0x8c8a96];
    g.bolas = Array.from({ length: n }, (_, i) => { const b = group([0, 0, .05 + i * .012], g), r = s * (.85 + rnd() * .4), col = GR[i % 3];
      b.cu = pz(F.nube(r * 2.1), col, [0, 0, 0], b, { tinta: .012, papel: .04 }); b.col = col;
      const h = b.head = group([0, -r * .05, .02], b); h.r0 = 0;
      h.ojos = [-1, 1].map(sx => { const e = group([sx * r * .32, r * .08, .01], h); det(F.elipse(r * .13, r * .2), INK, [0, 0, 0], e); det(F.elipse(r * .05, r * .07), 0xffffff, [r * .03, r * .08, .003], e); return e; });
      linea([[-r * .18, -r * .3], [-r * .05, -r * .24], [r * .08, -r * .32], [r * .2, -r * .26]], .014, 0x4a4560, h, .012);
      b.fx = rnd() * 6; b.fy = rnd() * 6; b.vx = .25 + rnd() * .3; b.vy = .3 + rnd() * .3; b.r = r; return b; });
    const MET = [0xffc83d, 0xd8dde8, 0xe0874a];
    g.metales = Array.from({ length: nm }, (_, i) => { const m = group([0, 0, .1 + i * .01], g);
      pz(F.poly([[0, s * .5], [s * .32, 0], [0, -s * .5], [-s * .32, 0]]), MET[i % 3], [0, 0, 0], m, { tinta: .01, papel: .03 });
      m.br = det(F.estrella(4, s * .38, s * .1), 0xffffff, [s * .12, s * .2, .02], m);
      m.fx = rnd() * 6; m.fy = rnd() * 6; m.vx = .35 + rnd() * .35; m.vy = .4 + rnd() * .3; return m; });
    const todos = [...g.bolas, ...g.metales];
    // posición dentro de la caja: rebote suave (onda triangular redondeada)
    const tri = u => { const f = ((u % 2) + 2) % 2; return f < 1 ? f : 2 - f; }, suave = u => { const q = tri(u); return q * q * (3 - 2 * q); };
    g.update = (t, k = 1, o2 = {}) => { const su = o2.sube ?? 0, ag = o2.agita ?? 0, ju = o2.junta ?? 0;
      todos.forEach((p, i) => { const kk = c01(k * todos.length - i), ap = kk < 1 ? kk : 1, vel = 1 + ag * 2.5;
        const x = (suave(t * p.vx * .35 * vel + p.fx) - .5) * (W - .3) * (1 - .55 * ju), y = (suave(t * p.vy * .35 * vel + p.fy) - .5) * (H - .3) * (1 - .55 * ju);
        const y0 = -H / 2 - .1, sal = 1 - Math.pow(1 - ap, 3);
        p.position.x = x * sal + Math.sin(t * 9 + i) * .02 * ag; p.position.y = y0 + (y - y0) * sal + su * (H + 1.2) * (.7 + (i % 3) * .15);
        const vis = ap * (1 - c01((su - .55) / .4)); p.visible = vis > .01; p.scale.setScalar(Math.max(.001, vis * (1 + .06 * Math.sin(t * 3 + i))));
        p.rotation.z = Math.sin(t * 1.7 + i) * .12 + (p.br ? t * .8 : 0);
        if (p.br) p.br.scale.setScalar(Math.max(.001, Math.pow(Math.abs(Math.sin(t * 3.1 + i * 1.9)), 6))); }); };
    g.update(0, 0); return g; }
  // PM.relojDigital(pos, o, padre) (31-dic 21:30, el segundo intercalar): RELOJ DIGITAL de cartulina (caja de color con patitas, dos botones
  //   arriba y pantalla oscura con números LED que BRILLAN y se ven "88:88:88" apagados detrás). Centro en pos; ancho o.w (1.5), alto o.h (.62).
  //   g.set(texto, color) cambia los números (p. ej. '23:59:59' → '23:59:60'; color css del LED, default o.led '#ff4d4d'); las texturas se
  //   guardan en caché. g.apaga(true|false) pantalla sin números (parpadeo). o.cara: 'serio'|'feliz' agrega franja abajo con ojitos (g.head.ojos
  //   sirve con A.parpadea), cejas (g.cejas) y boca; o.color (caja, 0xff5b5b), o.patas (true). Sirve para cuentas regresivas, horas, alarmas.
  function relojDigital(pos, o = {}, parent = null) { const g = group(pos, parent), W = g.W = o.w ?? 1.5, H0 = o.h ?? .62, col = o.color ?? 0xff5b5b, cara = o.cara ?? false;
    const BAND = cara ? H0 * .42 : 0, H = g.H = H0 + BAND, sy = BAND / 2, SW = W - .16, SH = H0 - .16, LED = o.led ?? '#ff4d4d';
    if (o.patas !== false) for (const sx of [-1, 1]) pz(F.rect(.14, .14, .03), osc(col, .7), [sx * W * .32, -H / 2 - .04, -.01], g, { tinta: .01, papel: false });
    for (const sx of [-1, 1]) pz(F.rect(.18, .07, .02), osc(col, .8), [sx * W * .25, H / 2 + .02, -.01], g, { tinta: .01, papel: false });
    pz(F.rect(W, H, .1), col, [0, 0, 0], g, { tinta: .016, papel: .06 });
    pz(F.rect(SW, SH, .05), 0x1b1f33, [0, sy, .016], g, { tinta: false, papel: false });
    det(F.rect(SW * .9, .02), 0x3a4166, [0, sy + SH * .38, .03], g);
    const cache = {}, tex = (s, c) => { const k = s + '|' + c; if (cache[k]) return cache[k];
      const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * (SH - .06) / (SW - .06)); const x = cv.getContext('2d');
      x.fillStyle = '#1b1f33'; x.fillRect(0, 0, cv.width, cv.height); let fs = cv.height * .82; const fnt = () => x.font = `900 ${fs}px Poppins, "Arial Black", sans-serif`; fnt();
      const fan = s.replace(/[0-9]/g, '8'); while (x.measureText(fan).width > cv.width * .92 && fs > 10) { fs -= 4; fnt(); }
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#272d4a'; x.fillText(fan, cv.width / 2, cv.height * .54);
      if (c) { x.shadowColor = c; x.shadowBlur = fs * .18; x.fillStyle = c; x.fillText(s, cv.width / 2, cv.height * .54); x.shadowBlur = 0; x.fillStyle = 'rgba(255,255,255,.35)'; x.fillText(s, cv.width / 2, cv.height * .54); }
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return cache[k] = t; };
    const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, emissive: 0xffffff, emissiveIntensity: .55 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(SW - .06, SH - .06), mat); m.position.set(0, sy, .036); g.add(m); g.pantalla = m;
    let txt = o.texto ?? '00:00:00', lc = LED, off = false;
    const pinta = () => { const t = tex(txt, off ? null : lc); mat.map = t; mat.emissiveMap = t; mat.needsUpdate = true; };
    g.set = (s, c = LED) => { s = String(s); if (s !== txt || c !== lc) { txt = s; lc = c; pinta(); } };
    g.apaga = (b = true) => { if (!!b !== off) { off = !!b; pinta(); } };
    if (cara) { const hd = g.head = group([0, -H / 2 + BAND / 2 + .01, .03], g); hd.r0 = 0; const ey = BAND * .08, ex = W * .12;
      hd.ojos = [-1, 1].map(sx => { const e = group([sx * ex, ey, 0], hd); pz(F.elipse(.07, .085), 0xffffff, [0, 0, 0], e, { tinta: .01, papel: false }); det(F.circ(.042), 0x1f1b2e, [0, -.01, .012], e); det(F.circ(.014), 0xffffff, [.014, .01, .02], e); return e; });
      g.cejas = [-1, 1].map(sx => { const c = det(F.rect(.13, .03, .015), 0x1f1b2e, [sx * ex, ey + .12, .01], hd); c.rotation.z = cara === 'serio' ? sx * .25 : -sx * .12; c.sx = sx; return c; });
      if (cara === 'serio') det(F.rect(.14, .025, .012), 0x1f1b2e, [0, ey - .12, .01], hd); else det(F.arco(.06, .022, Math.PI * 1.1, Math.PI * 1.9), 0x1f1b2e, [0, ey - .08, .01], hd); }
    pinta(); return g; }
  // PM.caldoGel(pos, o, padre) (1-ene-2027 13:30, caldo que se cuaja): CALDO DE POLLO que se vuelve GELATINA (también sirve para gelatina, grenetina,
  //   consomé, pozole o cualquier líquido que cuaja). o.vista 'toper' (default): TÓPER de vidrio de frente (fondo en y = 0, o.w .95 × o.h .62) con
  //   caldo dorado, trocitos de pollo, zanahoria y chícharos, ojitos de grasa, tapa azul (o.tapa:false sin ella) y CARITA en el caldo
  //   (g.head.ojos → A.parpadea). g.cuaja(k 0..1, t): 0 = líquido (olitas arriba, trocitos que flotan) → 1 = gelatina (más oscuro y brillante,
  //   superficie lisa, trocitos quietos). g.tiembla(t, a 0..1): bamboleo de gelatina (aplasta/estira el caldo). g.cara('feliz'|'abierta'|'duda').
  //   o.vista 'red': vista de CERCA para meter en PM.lupa (cabe en r ≈ .9; usa fondo dorado 0xf7d58a): hilitos de gelatina amarillos y gotitas de
  //   agua azules con ojitos. g.cuaja(k, t): 0 = hilitos sueltos que nadan y gotitas que corren → 1 = hilitos en RED (cuadrícula con nuditos) y cada
  //   gotita atrapada en su cuadrito (solo tiembla). g.gotas[i].head.ojos (A.parpadea). o: {vista, w, h, tapa, color}
  function caldoGel(pos, o = {}, parent = null) { const g = group(pos, parent), c01 = x => Math.min(1, Math.max(0, x)), sm = x => { x = c01(x); return x * x * (3 - 2 * x); };
    const ojitos = (h, r) => [-1, 1].map(sx => { const e = group([sx * r * .34, r * .06, .01], h); det(F.elipse(r * .12, r * .19), INK, [0, 0, 0], e); det(F.elipse(r * .045, r * .07), 0xffffff, [r * .03, r * .07, .003], e); return e; });
    if (o.vista === 'red') {
      const AM = 0xffd166, N = [-.6, -.2, .2, .6]; let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      g.hilos = []; for (const vert of [0, 1]) N.forEach((v, i) => { const l = group([0, 0, .02 + g.hilos.length * .002], g), pts = [];
        for (let j = 0; j <= 12; j++) { const u = -.62 + j / 12 * 1.24; pts.push([u, Math.sin(j * 1.7 + i) * .025]); }
        linea(pts, .05, 0xc98a1c, l, 0); linea(pts, .032, AM, l, .003);
        l.fin = vert ? [v, 0, Math.PI / 2] : [0, v, 0]; l.lx = (rnd() - .5) * .8; l.ly = (rnd() - .5) * .8; l.lr = rnd() * 6; l.f = rnd() * 6; g.hilos.push(l); });
      g.nudos = []; for (const x of N) for (const y of N) g.nudos.push(pz(F.circ(.05), 0xf2a93b, [x, y, .06], g, { tinta: .008, papel: .02 }));
      g.gotas = []; for (const x of [-.4, 0, .4]) for (const y of [-.4, 0, .4]) { const d = group([x, y, .08], g);
        pz(F.gota(.22), 0x6fc3ff, [0, 0, 0], d, { tinta: .01, papel: .03 }); det(F.elipse(.018, .03), 0xffffff, [-.04, .03, .012], d, .3);
        const h = d.head = group([0, -.03, .014], d); h.r0 = 0; h.ojos = ojitos(h, .12); d.fin = [x, y]; d.f = rnd() * 6; d.v = .7 + rnd() * .6; g.gotas.push(d); }
      g.cuaja = (k, t = 0) => { const e = sm(k);
        g.hilos.forEach(l => { const wx = l.lx + Math.sin(t * 1.3 + l.f) * .18, wy = l.ly + Math.cos(t * 1.1 + l.f * 1.3) * .18, wr = l.lr + t * .9 * (l.f > 3 ? 1 : -1);
          let rf = l.fin[2]; while (rf - wr > Math.PI) rf -= Math.PI * 2; while (wr - rf > Math.PI) rf += Math.PI * 2;
          l.position.x = wx + (l.fin[0] - wx) * e; l.position.y = wy + (l.fin[1] - wy) * e; l.rotation.z = wr + (rf - wr) * e; l.scale.set(.5 + .5 * e, 1, 1); });
        g.nudos.forEach((n, i) => n.scale.setScalar(Math.max(.001, c01((k - .72 - (i % 4) * .03) / .15))));
        g.gotas.forEach((d, i) => { const a = t * d.v * 2.2 + d.f, rr = .55 + .12 * Math.sin(t * 1.7 + i), lx = Math.cos(a) * rr, ly = Math.sin(a * 1.3) * rr * .9;
          const j = .015 * Math.sin(t * 9 + i * 2); d.position.x = lx + (d.fin[0] - lx) * e + j * e; d.position.y = ly + (d.fin[1] - ly) * e + j * .6 * e;
          d.rotation.z = (1 - e) * Math.sin(a) * .5; }); };
      g.cuaja(0); return g; }
    // ---- vista 'toper' ----
    const W = o.w ?? .95, H = o.h ?? .62, hC = H * .76, y0 = .035, CAL = o.color ?? 0xf2b84b;
    pz(F.rect(W, H, .07), 0xe4f4ff, [0, H / 2, -.03], g, { tinta: .016, papel: .05 });                                   // fondo del vidrio
    const cu = g.caldo = group([0, y0, 0], g);                                                                          // pivote abajo (bamboleo)
    pz(F.rect(W - .08, hC, .05), CAL, [0, hC / 2, 0], cu, { tinta: false, papel: .04 });
    const gel = matPropio(det(F.rect(W - .08, hC, .05), 0xc9812a, [0, hC / 2, .004], cu), 0xc9812a, 0);
    const ol = group([0, hC, .002], cu); const olas = [-.3, -.1, .1, .3].map((x, i) => { const b = det(F.elipse(W * .1, .035), CAL, [x * W, 0, 0], ol); b.f = i * 1.6; return b; });
    const grasa = [[-.32, .82], [.3, .86], [-.05, .9], [.18, .78]].map(([x, y], i) => { const d = det(F.elipse(.03 + (i % 2) * .012, .02), 0xffe8a3, [x * W, y * hC, .008], cu); d.f = i * 2; d.x0 = x * W; return d; });
    const tro = []; const mete = (m, x, y) => { m.x0 = x * W; m.y0 = y * hC; m.f = tro.length * 1.9; tro.push(m); return m; };
    mete(pz(blob([[-.07, -.04], [-.02, .05], [.07, .04], [.08, -.03], [0, -.06]]), 0xf3e2c4, [-.3 * W, .3 * hC, .01], cu, { tinta: .008, papel: .02 }), -.3, .3);
    mete(pz(blob([[-.06, -.05], [-.05, .04], [.05, .06], [.07, -.02]]), 0xeed5ad, [.3 * W, .25 * hC, .01], cu, { tinta: .008, papel: .02 }), .3, .25);
    for (const [x, y] of [[-.15, .15], [.38, .6]]) { const z = pz(F.circ(.045), 0xff8a3d, [x * W, y * hC, .012], cu, { tinta: .008, papel: .02 }); det(F.arco(.025, .008, 0, 6.3), 0xffc07a, [0, 0, .006], z); mete(z, x, y); }
    for (const [x, y] of [[.12, .12], [-.38, .62], [.2, .32]]) mete(pz(F.circ(.025), 0x5ec46b, [x * W, y * hC, .012], cu, { tinta: .006, papel: .02 }), x, y);
    const br = group([0, 0, .02], cu); det(F.elipse(.025, hC * .28), 0xffffff, [-W * .3, hC * .58, 0], br, -.25); det(F.estrella(4, .06, .02), 0xffffff, [W * .32, hC * .82, 0], br);
    const h = g.head = group([0, hC * .5, .02], cu); h.r0 = 0; h.ojos = ojitos(h, .2);
    const bocas = { feliz: det(F.arco(.045, .016, Math.PI * 1.15, Math.PI * 1.85), 0x7a3b12, [0, -.02, .01], h), abierta: det(F.elipse(.035, .045), 0x7a3b12, [0, -.06, .01], h),
      duda: linea([[-.045, -.06], [0, -.05], [.045, -.07]], .014, 0x7a3b12, h, .01) };
    g.cara = e => Object.entries(bocas).forEach(([k, m]) => { m.visible = k === e; }); g.cara('feliz');
    // vidrio de enfrente: orillas, brillo y tapa
    for (const sx of [-1, 1]) pz(F.rect(.04, H, .02), 0xbfe3f5, [sx * (W / 2 - .02), H / 2, .04], g, { tinta: .01, papel: false });
    pz(F.rect(W, .04, .02), 0xbfe3f5, [0, .02, .04], g, { tinta: .01, papel: false });
    matPropio(det(F.rect(.05, H * .72, .025), 0xffffff, [-W * .4, H * .5, .045], g), 0xffffff, .55);
    if (o.tapa !== false) { g.tapa = group([0, H + .02, .03], g); pz(F.rect(W + .08, .09, .04), 0x3d9bff, [0, .02, 0], g.tapa, { tinta: .014, papel: .04 }); pz(F.rect(W * .5, .05, .02), 0x2a78d6, [0, .08, -.005], g.tapa, { tinta: .01, papel: false }); }
    let kc = 0;
    g.cuaja = (k, t = 0) => { kc = c01(k); gel.children[0].material.opacity = .45 * kc; br.visible = kc > .05; br.scale.setScalar(Math.max(.001, kc));
      olas.forEach(b => { b.scale.y = Math.max(.001, (1 - kc) * (.7 + .5 * Math.sin(t * 4 + b.f))); b.position.y = (1 - kc) * .012 * Math.sin(t * 4 + b.f); });
      grasa.forEach(d => { d.position.x = d.x0 + (1 - kc) * .03 * Math.sin(t * 1.5 + d.f); });
      tro.forEach(m => { m.position.x = m.x0 + (1 - kc) * .025 * Math.sin(t * 1.3 + m.f); m.position.y = m.y0 + (1 - kc) * .02 * Math.sin(t * 1.9 + m.f); m.rotation.z = (1 - kc) * .3 * Math.sin(t * 1.1 + m.f); }); };
    g.tiembla = (t, a = 1) => { const w = Math.sin(t * 16) * .07 * a; cu.scale.set(1 + w, 1 - w, 1); cu.rotation.z = Math.sin(t * 11) * .025 * a; };
    g.cuaja(o.k ?? 0); return g; }
  // ================= AGUANIEVE (1-ene-2027 18:00) =================
  // PM.copoChibi(pos, o, padre): COPO DE NIEVE CHIBI con carita que se puede DERRETIR: g.derrite(k 0..1): 0 = copo blanco de seis picos,
  //   .5 = mitad copo (encima) y mitad gota (abajo), 1 = gota de agua azul. g.cara('feliz'|'abierta'|'preocupa'), g.suda(t, k) gotita de
  //   sudor que resbala por un lado, g.head (A.parpadea / A.preocupa). o: {s (1), cara (true), color (0xffffff), agua (0x7cc8ff), k (0)}.
  //   Sin carita (o.cara:false) sirve de cristalito/hielito o gotita suelta (lluvia, aguanieve, nieve que cae, granizo que se derrite).
  function copoChibi(pos, o = {}, parent = null) { const g = group(pos, parent), s = o.s ?? 1, CO = o.color ?? 0xffffff, AG = o.agua ?? 0x7cc8ff;
    g.gota = group([0, 0, 0], g); const gt = pz(F.gota(.62 * s), AG, [0, -.02 * s, 0], g.gota, { tinta: .012, papel: .03 });
    det(F.elipse(.05 * s, .09 * s), 0xffffff, [-.09 * s, .02 * s, .014], gt, .4);
    g.copo = group([0, 0, .02], g); const cp = pz(F.estrella(6, .22 * s, .1 * s), CO, [0, 0, 0], g.copo, { tinta: .012, papel: .03 });
    det(F.estrella(6, .13 * s, .065 * s), 0xdff3ff, [0, 0, .013], cp); det(F.circ(.075 * s), CO, [0, 0, .016], cp);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 2; det(F.circ(.028 * s), 0xbfe6ff, [Math.cos(a) * .2 * s, Math.sin(a) * .2 * s, .016], cp); }
    const h = g.head = group([0, 0, .05], g); h.r0 = 0; h.scale.setScalar(.42 * s); h.visible = o.cara !== false;
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .14, .04, .01], h); det(F.elipse(.055, .09), INK, [0, 0, 0], e); det(F.elipse(.02, .032), 0xffffff, [.014, .036, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .14, .16, .012], h); det(F.rect(.09, .026, .01), 0x6f86b8, [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.06, .035), 0xffb3c1, [sx * .26, -.07, .008], h);
    const bF = det(F.arco(.07, .024, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.04, .01], h);
    const bA = det(F.elipse(.055, .05), 0x7a1f30, [0, -.1, .01], h);
    const bP = det(F.arco(.06, .022, Math.PI * .15, Math.PI * .85), 0x7a1f30, [0, -.15, .01], h);
    g.cara = (e = 'feliz') => { bF.visible = e === 'feliz'; bA.visible = e === 'abierta'; bP.visible = e === 'preocupa'; };
    g.sudor = pz(F.gota(.16 * s), 0x9fdcff, [.2 * s, .08 * s, .06], g, { tinta: .008, papel: false });
    g.suda = (t, k = 1) => { const q = (t * .9) % 1; g.sudor.visible = k > .02; g.sudor.scale.setScalar(Math.max(.001, k * (1 - q * .4))); g.sudor.position.y = (.1 - q * .14) * s; };
    const c01 = x => Math.min(1, Math.max(0, x));
    g.derrite = k => { k = c01(k); const a = c01(k / .5), b = c01((k - .5) / .5);
      const sc = k <= .5 ? 1 - .32 * a : .68 * (1 - b); g.copo.scale.setScalar(Math.max(.001, sc)); g.copo.visible = sc > .01; g.copo.position.y = .2 * s * a;
      const sg = k <= .5 ? .9 * a : .9 + .1 * b; g.gota.scale.setScalar(Math.max(.001, sg)); g.gota.visible = sg > .01; g.gota.position.y = -.06 * s * (1 - b);
      h.position.y = k <= .5 ? -.02 * s * a : -.02 * s - .02 * s * b; };
    g.traverse(m => { if (m.isMesh) m.castShadow = false; });
    g.cara(o.expr ?? 'feliz'); g.suda(0, 0); g.derrite(o.k ?? 0); return g; }
  // PM.vasoChibi(pos, o, padre) (1-ene 21:30, la cruda): VASO CHIBI de cartulina con LÍQUIDO de color configurable y CARITA encima del
  //   líquido (fondo en y = 0, alto g.H = o.h (.7), ancho de arriba o.w (.46)). o.liquido (0xf4b63a), o.nivel (.78 del alto), o.espuma (true =
  //   copete de espuma blanca, cerveza), o.capa (color: capita de súper héroe detrás; g.ondea(t) la mueve), o.expr. g.cara(e): 'feliz' |
  //   'abierta' | 'triste' | 'malo' (cejas en V y sonrisa chueca, p. ej. bebida "mala") · g.head (A.parpadea, A.ladea). Sirve para bebidas,
  //   agua, jugo, leche, medicina en vaso, "el vaso oscuro vs. el transparente".
  function vasoChibi(pos, o = {}, parent = null) { const g = group(pos, parent), H = g.H = o.h ?? .7, W = g.W = o.w ?? .46, wb = W * .78, LIQ = o.liquido ?? 0xf4b63a;
    if (o.capa != null) { const cp = g.capa = group([0, H * .92, -.06], g); cp.tela = pz(blob([[-W * .42, 0], [W * .42, 0], [W * .62, -H * .55], [W * .7, -H * 1.05], [0, -H * .95], [-W * .7, -H * 1.05], [-W * .62, -H * .55]]), o.capa, [0, 0, 0], cp, { tinta: .014, papel: .05 }); }
    g.ondea = (t, k = 1) => { if (g.capa) { g.capa.rotation.z = Math.sin(t * 6) * .12 * k; g.capa.tela.scale.x = 1 + Math.sin(t * 9) * .08 * k; } };
    const vid = pz(blob([[-W / 2, H], [W / 2, H], [wb / 2, 0], [-wb / 2, 0]]), 0xeaf7ff, [0, 0, 0], g, { tinta: .016, papel: .06 });
    const nv = H * (o.nivel ?? .78), wn = wb + (W - wb) * (nv / H);
    det(blob([[-wn / 2 + .025, nv], [wn / 2 - .025, nv], [wb / 2 - .025, .03], [-wb / 2 + .025, .03]]), LIQ, [0, 0, .014], vid);
    det(F.elipse(wn / 2 - .025, .035), mez(LIQ, 0xffffff, .3), [0, nv, .016], vid);
    det(blob([[-W * .36, H * .92], [-W * .28, H * .92], [-wb * .28, H * .1], [-wb * .36, H * .1]]), 0xffffff, [0, 0, .02], vid, .45);          // brillo del vidrio
    if (o.espuma) { const es = pz(blob([[-W * .56, H * .9], [-W * .3, H * 1.12], [0, H * 1.18], [W * .3, H * 1.12], [W * .56, H * .9], [W * .3, H * .84], [-W * .3, H * .84]]), 0xffffff, [0, 0, .03], g, { tinta: .012, papel: .04 });
      for (const x of [-.14, .02, .15]) det(F.circ(.035), 0xf0f0f0, [W * x * 2, H * 1.0, .016], es); }
    const s = W / .46, h = g.head = group([0, nv * .52, .04], g); h.r0 = 0; h.scale.setScalar(s);
    const TI = new THREE.Color(LIQ).getHSL({}).l < .3 ? 0xffffff : INK;   // líquido oscuro: ojos con blanco y boca clara
    h.ojos = [-1, 1].map(sx => { const e = group([sx * .09, .04, .01], h); det(F.elipse(.033, .052), TI === INK ? INK : 0x1f1b2e, [0, 0, 0], e); if (TI !== INK) det(F.elipse(.045, .065), 0xffffff, [0, 0, -.003], e); det(F.elipse(.012, .02), 0xffffff, [.009, .022, .003], e); return e; });
    h.cejas = [-1, 1].map(sx => { const c = group([sx * .09, .12, .012], h); det(F.rect(.07, .018, .008), TI === INK ? osc(LIQ, .4) : 0xffffff, [0, 0, 0], c); c.sx = sx; return c; });
    for (const sx of [-1, 1]) det(F.elipse(.035, .02), mez(LIQ, 0xff6f86, .55), [sx * .16, -.04, .008], h);
    const BC = TI === INK ? 0x7a1f30 : 0xffffff, bocas = {};
    bocas.feliz = det(F.arco(.045, .016, Math.PI * 1.15, Math.PI * 1.85), BC, [0, -.03, .01], h);
    bocas.abierta = det(F.elipse(.03, .028), BC, [0, -.07, .01], h);
    bocas.triste = det(F.arco(.04, .016, Math.PI * .2, Math.PI * .8), BC, [0, -.1, .01], h);
    bocas.malo = det(F.arco(.05, .016, Math.PI * 1.25, Math.PI * 1.9), BC, [.015, -.04, .01], h, -.2);
    g.cara = (e = 'feliz') => { for (const k in bocas) bocas[k].visible = k === e;
      const a = e === 'malo' ? -.45 : e === 'triste' ? .35 : 0; h.cejas.forEach(c => { c.rotation.z = c.sx * a; c.position.y = e === 'abierta' ? .14 : .12; }); };
    g.cara(o.expr ?? 'feliz'); return g; }
  // PM.cuerpoSangre(pos, o, padre) (2-ene-2027 13:30, vista negra al pararte): CUERPO CHIBI "TRANSPARENTE" de frente para explicar a dónde
  //   se va la SANGRE (pies en y = 0, coronilla en y ≈ 2.45; ancho ≈ 1.1). Cabeza de astro con carita (g.head, g.cara(e) 'feliz'|'abierta'|
  //   'duda'|'triste'), torso y piernas con ventana clara, CORAZÓN rojo en el pecho, tubo rojo que sube del corazón a la cabeza y baja a los
  //   pies, y "tanques" rojos dentro de las piernas. g.sangre(t, s): s = {piernas 0..1 (qué tan llenas de sangre están las piernas),
  //   cabeza 0..1 (1 normal, 0 = pálida: le llega poca sangre), flujo (-1 baja rápido … 1 sube rápido: gotitas rojas que viajan por el tubo),
  //   latido (latidos por segundo del corazón; 0 quieto)}. g.corazonPos = [x, y] local del corazón; g.cabezaPos = [x, y] local de la cabeza.
  //   Sirve para pararse rápido, desmayos, astronautas (líquidos que suben), estar parado mucho, calor, ejercicio, circulación. o: {s 1, piel, ropa}
  function cuerpoSangre(pos, o = {}, parent = null) { const g = group(pos, parent), piel = o.piel ?? 0xe8b48c, CL = 0xfff1e6, RO = 0xe8283f, ropa = o.ropa ?? 0x3d6bff;
    g.scale.setScalar(o.s ?? 1);
    // piernas (con tanque rojo por dentro que se llena desde abajo)
    g.tanques = [-1, 1].map(sx => { const p = group([sx * .2, .8, 0], g);
      pz(capsula(.74, .27, .25), piel, [0, 0, 0], p, { tinta: .018, papel: .06 });
      det(capsula(.62, .19, .17), CL, [0, -.06, .012], p);
      const tq = group([0, -.74, .018], p); det(F.rect(.16, .6, .004), RO, [0, .3, 0], tq); det(F.circ(.08), RO, [0, 0, .001], tq); tq.scale.y = .3;
      pz(F.elipse(.17, .08), 0x2ec4a6, [sx * .02, -.78, .02], p, { tinta: .012, papel: .04 }); return tq; });
    // brazos cortitos
    for (const sx of [-1, 1]) { const b = group([sx * .5, 1.42, -.01], g); b.rotation.z = sx * .35; pz(capsula(.5, .16, .14), piel, [0, 0, 0], b, { tinta: .016, papel: .05 }); }
    // torso con ventana de corte
    const torso = [[-.42, 1.55], [.42, 1.55], [.48, 1.3], [.44, .82], [-.44, .82], [-.48, 1.3]];
    pz(blob(torso), piel, [0, 0, .005], g, { tinta: .018, papel: .06 });
    det(blob(torso.map(([x, y]) => [x * .8, 1.19 + (y - 1.19) * .82])), CL, [0, 0, .018], g);
    det(F.rect(.86, .07, .004), ropa, [0, .84, .02], g);                                                           // cinturón de color
    // tubo de sangre: pie izq → corazón → cabeza (se pinta encima de todo lo claro)
    const ruta = [[-.2, .14], [-.2, .6], [-.12, 1.0], [-.08, 1.2], [0, 1.5], [0, 1.78]];
    const rutaD = [[.2, .14], [.2, .6], [.12, 1.0], [.08, 1.2], [0, 1.5]];
    for (const r of [ruta, rutaD]) det(tubo(r, .05, .05), mez(RO, 0xffffff, .45), [0, 0, .03], g);
    g.corazonPos = [-.1, 1.22]; g.cabezaPos = [0, 1.98];
    g.cor = group([-.1, 1.22, .05], g); pz(F.corazon(.42), RO, [0, 0, 0], g.cor, { tinta: .012, papel: .03 }); det(F.elipse(.04, .025), 0xffb3bd, [-.06, .04, .016], g.cor, .5);
    // cabeza (astro con carita) + velo pálido
    const cab = astro([0, 1.98, .06], .46, piel, { papel: .07 }); g.add(cab); cab.position.set(0, 1.98, .06); g.head = cab.head; g.cara = cab.cara;
    const pelo = pz(blob([[-.46, .05], [-.4, .32], [-.15, .48], [.2, .47], [.42, .3], [.46, .05], [.3, .22], [0, .28], [-.3, .2]]), 0x3a2416, [0, 0, .07], cab, { tinta: .012, papel: false });
    const mv = new THREE.MeshBasicMaterial({ color: 0xf4f6ff, transparent: true, opacity: 0, depthWrite: false });
    const velo = new THREE.Mesh(new THREE.CircleGeometry(.45, 40), mv); velo.position.set(0, 0, .02); cab.add(velo);
    // gotitas de sangre que viajan
    const L = []; let tot = 0; for (let i = 1; i < ruta.length; i++) { const d = Math.hypot(ruta[i][0] - ruta[i - 1][0], ruta[i][1] - ruta[i - 1][1]); L.push(d); tot += d; }
    const en = u => { let d = u * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const k = d / L[i]; return [ruta[i][0] + (ruta[i + 1][0] - ruta[i][0]) * k, ruta[i][1] + (ruta[i + 1][1] - ruta[i][1]) * k]; } d -= L[i]; } return ruta.at(-1); };
    const gotas = [0, 1, 2, 3, 4, 5].map(i => { const d = det(F.circ(.055), RO, [0, 0, .04], g); d.f = i / 6; d.sx = i % 2 ? 1 : -1; return d; });
    let fase = 0, tPrev = null;
    g.sangre = (t, s = {}) => { const pi = s.piernas ?? .3, ca = s.cabeza ?? 1, fl = s.flujo ?? 0, la = s.latido ?? 1.2;
      g.tanques.forEach(tq => tq.scale.y = Math.max(.05, pi));
      mv.opacity = (1 - Math.min(1, Math.max(0, ca))) * .62;
      const dt = tPrev == null ? 0 : Math.max(0, Math.min(.2, t - tPrev)); tPrev = t; fase += dt * fl * .55;
      gotas.forEach(d => { const u = (((d.f + fase) % 1) + 1) % 1; const [x, y] = en(u); d.position.set(d.sx > 0 && y < 1.5 ? -x : x, y, .04); d.visible = Math.abs(fl) > .05; d.scale.setScalar(Math.sin(u * Math.PI) * .6 + .5); });
      const ph = (t * la) % 1, b = la > 0 ? (ph < .12 ? ph / .12 : ph < .3 ? 1 - (ph - .12) / .18 : 0) : 0; g.cor.scale.setScalar(1 + b * .28); };
    g.sangre(0); return g; }
  // PM.vistaNublada(o) (2-ene-2027 13:30): VISTA QUE SE NUBLA / SE PONE NEGRA (mareo, pararse rápido, desmayo, sueño, golpe de calor):
  //   marco de cartulina azul noche con la orilla de nubecitas que se CIERRA desde las orillas hacia el centro dejando un huequito, con
  //   estrellitas que titilan en lo oscuro. Plano delante del escenario en z = o.z (2.4). g.update(t, k 0..1, cx = 0, cy = 1.15): k 0 = nada
  //   (hueco más grande que el cuadro), 1 = casi todo negro (hueco chiquito). cx/cy = centro del hueco (sigue a la cámara). o: {color, z, min (.42)}
  function vistaNublada(o = {}) { const g = group([0, 1.15, o.z ?? 2.4]), col = o.color ?? 0x17142e;
    const hoyo = k => { const sh = new THREE.Shape(); sh.moveTo(-80, -80); sh.lineTo(80, -80); sh.lineTo(80, 80); sh.lineTo(-80, 80); sh.lineTo(-80, -80);
      const h = new THREE.Path(), n = 120; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r = k * (1 + .07 * Math.sin(a * 9) + .04 * Math.sin(a * 14 + 1.3));
        i ? h.lineTo(Math.cos(a) * r, Math.sin(a) * r) : h.moveTo(Math.cos(a) * r, Math.sin(a) * r); } sh.holes.push(h); return new THREE.ShapeGeometry(sh, 2); };
    const esc = group([0, 0, 0], g);
    const m1 = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .55, depthWrite: false }), m2 = new THREE.MeshBasicMaterial({ color: col, depthWrite: false, transparent: true, opacity: 1 });
    const m3 = new THREE.MeshBasicMaterial({ color: 0xfff6dc, depthWrite: false, transparent: true, opacity: 1 });
    const a1 = new THREE.Mesh(hoyo(1.18), m1), a2 = new THREE.Mesh(hoyo(1.0), m2), borde = new THREE.Mesh(hoyo(.975), m3);
    borde.position.z = -.004; a1.position.z = -.002; esc.add(borde, a1, a2);   // orilla de papel clarito + halo semi-transparente + negro
    const ests = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const e = group([0, 0, .02], g); const m = new THREE.Mesh(new THREE.ShapeGeometry(F.estrella(5, .09, .04)), new THREE.MeshBasicMaterial({ color: i % 3 ? 0xffd84a : 0xffffff, transparent: true, depthWrite: false }));
      e.add(m); e.m = m.material; e.a = i / 8 * Math.PI * 2 + .3; e.rr = 1.25 + (i % 3) * .18; return e; });
    g.update = (t, k = 0, cx = 0, cy = 1.15) => { k = Math.min(1, Math.max(0, k)); g.position.x = cx; g.position.y = cy; g.visible = k > .01;
      const R = 3.4 + ((o.min ?? .42) - 3.4) * (1 - Math.pow(1 - k, 2)); esc.scale.setScalar(R); esc.rotation.z = Math.sin(t * .8) * .06;
      ests.forEach((e, i) => { const a = e.a + t * .35; e.position.set(Math.cos(a) * R * e.rr, Math.sin(a) * R * e.rr * 1.1, .02); const tw = .5 + .5 * Math.sin(t * 7 + i * 1.7);
        e.m.opacity = Math.max(0, (k - .25) / .4) * (.35 + .65 * tw); e.scale.setScalar(.7 + .5 * tw); e.rotation.z = t * 2 + i; }); };
    g.update(0, 0); return g; }
  return { cuerpoSangre, vistaNublada, vasoChibi, copoChibi, caldoGel, relojDigital, particulasHumo, cuerdasVocales, botellaSidra, cartaCeleste, bocina, celulasCiliadas, isla, gorroFiesta, globoGas, celularChat, burbujaMensaje, romano, ojoLlave, cajaSorpresa, racimoUvas, relojPlaza, albumGordo, frasco, calendarioPared, botellaPET, pilaVieja, cajaCarton, cuadradoIlusion, molinillo, cucharaNata, redNata, papelRegalo, boteReciclaje, matitaQuelite, medidorHormona, termometroPoste, piernaCorte, sopladorVidrio, bacalao, superficieMicro, muerdago, pajarito, nudilloCorte, ollaBarro, bacterias, horizonteSoles, controlRemoto, celularCamara, mandarina, gorroSanta, trineo, tierraNoche, hojaAluminio, rodillos, rolloAlu, vasoCongela, cronometro, pavo, zzz, mesaCena, serieFila, focoCorte, chispita, cubetaAgua, polaroid, cortinaTela, remolino, mapaRuta, tejocote, hojaRasga, sonrojo, pinata, tamalera, globo, tierraEje, lentesSol, rejita, luzVibra, pistaHielo, bascula, elefante, escaner, zonasCerebro, tarjeta, billetes, perroSusto, medidorFelicidad, bano, descalzo, toallaCabeza, flujoCalor, vagonMetro, pinoNavidad, estacionEspacial, asteroide, copoCrece, cerebroMitades, corteCapasPiel, calcetin, bolsaAguinaldo, ollaExpres, estomago, copoCristal, raspado, vela, espejo, reflejo, espalda, ambulancia, musculo, burbujaAire, hieloNube, aguaOxigenada, espuma, papa, virus, defensa, tapaCielo, velocimetro, termica, venas, pina, rebanadaPina, enzima, cadena, cohete, reno, filtroVista, oidoCorte, teleVieja, heno, panalHielo, bolsaPapitas, papita, nochebuena, curita, comezon, bebe, album, hipocampo, notasOrbita, burbujaCabeza, lentes, fosfenos, cometa, jupiter, establo, sartenCarne, costa, pie, cuerpoCorte, fantasma, archivero, pez, rio, comidaCorte, platoComida, cascoAstronauta, capasAire, saturno, estornudo, nervio, granizo, granizoCapas, ollaCafe, medidorSueno, sillaReceptor, molecula, balanza, ojeras, sandalia, pastor, oveja, desierto, avionCabina, audifonos, torreCel, raizPelo, raton, tijeras, copeteBlanco, anaquel, leche, camion, olaMarea, flechasCalor, nubeCobija, vasoHielos, termometro, hieloCorte, narizCorte, flechaAire, gotaNariz, bufandaNariz, orbitaLunaGiro, ollaTapa, chispasDedo, guantes, guanteSuelto, estelaAvion, tablillaChocolate, serieLuces, balonGiro, curvaBalon, estela, ojoCorte, ojosRojos, botellaRefresco, rayoLuz, sueter, palomita, zumbido, personitas, pluma, gorro, ondasCalor, microondas, modem, confeti, pastel, pocillo, bateria, vasosRayosX, manosFrias, chamarra, aguacate, molcajete, manzana, limon, nocheCalle, luna, fotoNoche, regla, manoPulgar, chicle, panzaRayosX, tortilla, aliento, vapor, taza, cocina, refri, pan, miga, comal, bolsa, carro, camino, mareo, oidoInterno, celular, pilaIones, cuarto, cama, acuesta, ojos, despertador, foco, cerebro, avion, tierra, pielChinita, pelaje, notas, meteoro, arenero, tierrita, olor, tapete, calendario, labios, balsamo, chibi, diorama, pz, det, perroPM, gatoPM, A, ondas, pelota, pregunta, espacio, astro, marca, letrero, comentario, bufanda, copos, lupa, formaRinon, formaVejiga, precio, carrito, caja, vestido };
}
