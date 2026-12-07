// Short 7-dic 13:30 · CARTULINA CHIBI: ¿por qué en diciembre la ciudad amanece gris?
// Inversión térmica: de día el aire tibio del suelo sube y se lleva el humo; en noches largas, frías y sin viento el suelo se enfría,
// arriba queda una capa de aire más tibio que hace de TAPA y las montañas del valle no dejan que el aire se mueva de lado; el humo
// queda atrapado hasta que el sol calienta el suelo y rompe la inversión (≈ 9 a. m. en la CDMX).
// Fuentes: Gaceta UNAM (ICAyCC), Meteored México (Dr. Ricardo Torres Jardón), Chilango.
// Pieza nueva: PM.tapaCielo (tapa de olla del cielo = inversión térmica, con carita, g.pon / g.empuja).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-07-1330-cielo-gris.json OUT ../ejemplos/2026-12-07-1330-cielo-gris.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, DIA = 0xa9dcf5, GRIS = 0xc3c5bf, NOCHE = 0x1f2a5c, ALBA = 0xffc89a;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const mezcla = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), cl(k)).getHex();
  const CAM = (lt, d = .3) => cam([0, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [0, 1.15, 0], 34);

  // ---- valle de la ciudad: cielo, estrellas, montañas, edificios, calle, velo de noche, frío y smog ----
  const valle = (o = {}) => {
    ambiente({ top: DIA, bottom: DIA, fog: DIA, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    const V = {};
    const cie = PM.pz(F.rect(30, 30, 0), DIA, [0, 8, -4], null, { tinta: false, papel: false }); const cm = cie.children[0]; cm.material = cm.material.clone();
    V.cielo = hex => cm.material.color.setHex(hex);
    V.est = [[-1.9, 3.2], [-1.1, 3.9], [-.3, 3.4], [.5, 4.1], [1.2, 3.3], [2.0, 3.8], [-1.6, 4.5], [.9, 4.7], [2.2, 2.8], [-2.3, 2.6]]
      .map(([x, y], i) => { const s = PM.pz(F.estrella(5, .09, .04), 0xfff3b0, [x, y, -3.9], null, { tinta: false, papel: false }); s.f = i * 1.7; return s; });
    // montañas que rodean la cuenca
    for (const sx of [-1, 1]) { const m = PM.pz(F.poly([[-.8, -.2], [-.9, .4], [-1.4, 1.4], [-1.9, 2.4], [-2.3, 2.5], [-3.4, 2.0], [-3.4, -.2]].map(([x, y]) => [x * sx, y])), sx < 0 ? 0x8fb07a : 0x84a670, [0, 0, -2.6], null, { tinta: .02, papel: .08 });
      PM.det(F.poly([[-1.05, .3], [-1.5, 1.3], [-1.95, 2.3], [-1.7, 1.2]].map(([x, y]) => [x * sx, y])), 0x7a9a66, [0, 0, .014], m); }
    V.suelo = PM.pz(F.rect(30, 6, 0), 0xd9cdb8, [0, -2.95, -2.3], null, { tinta: false, papel: false }); V.suelo.traverse(m => m.receiveShadow = false);
    // edificios (ventanas de día azulitas; de noche prendidas)
    V.luz = [];
    for (const [x, w, h, c] of [[-1.5, .42, .8, 0xf2b880], [-1.08, .38, 1.2, 0x9fc5e8], [-.68, .4, .9, 0xf5d5a0], [-.27, .34, 1.45, 0xc9b6e4], [.12, .4, 1.0, 0xe89a8a], [.53, .36, 1.3, 0xa8d8b9], [.93, .42, .85, 0xf7c6d9], [1.36, .38, 1.1, 0xb3c7f2]]) {
      const b = PM.pz(F.rect(w, h, .02), c, [x, h / 2 + .05, -2.0], null, { tinta: .016, papel: .06 });
      for (let yy = h / 2 - .16; yy > -h / 2 + .1; yy -= .2) for (const dx of [-w * .22, w * .22]) { PM.det(F.rect(.08, .1, .01), 0xdff3ff, [dx, yy, .014], b); V.luz.push(PM.det(F.rect(.08, .1, .01), 0xffe27a, [dx, yy, .018], b)); } }
    // Ángel de la Independencia chiquito
    { const a = PM.pz(F.rect(.07, 1.55, .01), 0xf3ead8, [-.48, .82, -1.9], null, { tinta: .012, papel: .04 }); PM.pz(F.estrella(5, .1, .05), 0xffc83d, [0, .86, .02], a, { tinta: .01, papel: .03 }); }
    // calle
    PM.pz(F.rect(30, .5, 0), 0x6d6f78, [0, -.22, -1.7], null, { tinta: false, papel: false }).traverse(m => m.receiveShadow = false);
    for (let i = -8; i < 8; i++) PM.det(F.rect(.18, .035, .01), 0xffffff, [i * .4, -.22, -1.68]);
    PM.pz(F.rect(30, .07, 0), 0xb9ad98, [0, .05, -1.69], null, { tinta: false, papel: false });
    // velo de noche, frío del suelo y smog (translúcidos)
    V.velo = PM.fantasma(PM.pz(F.rect(9, 12, 0), 0x141b45, [0, .9, -1.55], null, { tinta: false, papel: false }), .5, 0x141b45);
    V.frio = PM.fantasma(PM.pz(F.rect(8, 1.25, .0), 0x4f8fff, [0, -.05, -1.5], null, { tinta: false, papel: false }), .42, 0x4f8fff);
    V.smog = group([0, 0, 0]);
    PM.pz(F.rect(8, 2.2, 0), 0x8f8d86, [0, .85, -1.45], V.smog, { tinta: false, papel: false });
    for (const [x, y, s] of [[-1.3, 1.75, .9], [-.4, 1.85, 1.1], [.6, 1.78, 1], [1.5, 1.7, .9], [-.9, 1.2, .8], [1.0, 1.25, .8]]) PM.pz(F.nube(s), 0x9a988f, [x, y, -1.4], V.smog, { tinta: false, papel: false });
    PM.fantasma(V.smog, .55, 0x8f8d86);
    V.noche = (k, t = 0) => { V.velo.opacidad(k); V.est.forEach(s => { s.visible = k > .3; s.scale.setScalar(Math.max(.001, k * (.7 + .35 * Math.sin(t * 4 + s.f)))); }); V.luz.forEach(l => l.visible = k > .5); };
    V.noche(0); V.frio.opacidad(0); V.smog.opacidad(0);
    return V; };

  // humo de coches: libre (sube y se va) o atrapado (sube, choca con el techo y se queda)
  const humos = (xs, z = -1.2) => { const g = group([0, 0, z]);
    g.ps = xs.map((x, i) => { const c = PM.pz(F.nube(.5), i & 1 ? 0x7d7b75 : 0x8f8d86, [0, 0, 0], g, { tinta: .012, papel: .04 }); c.x = x; c.f = (i * .37) % 1; c.i = i; return c; });
    g.libre = (t, on) => g.ps.forEach(c => { const q = (t * .38 + c.f) % 1; c.visible = on > .01;
      c.position.set(c.x + Math.sin(q * 6 + c.i) * .12, lerp(-.1, 2.75, q), 0); c.scale.setScalar(Math.max(.001, on * Math.sin(Math.min(1, q * 1.2) * Math.PI) * (.7 + q * .5))); });
    g.atrapa = (t, t0, techo, on) => g.ps.forEach(c => { const u = cl((t - t0 - c.i * .12) / .9), e = ease(u); c.visible = u > 0 && on > .01;
      const yT = techo - .12 - (c.i % 3) * .2; c.position.set(c.x + e * (c.i & 1 ? .25 : -.25) + Math.sin(t * 1.5 + c.i) * .05, lerp(-.1, yT, Math.min(1, e * 1.1)), 0);
      c.scale.setScalar(Math.max(.001, on * Math.min(1, u * 3) * (.75 + .35 * e))); });
    g.libre(0, 0); return g; };
  const coches = (lista) => lista.map(([x0, col, dir, v]) => { const c = PM.carro([x0, -.47, -1.0], { color: col, escala: .2 }); c.scale.x = .2 * dir; c.x0 = x0; c.dir = dir; c.v = v; c.traverse(m => m.castShadow = false); return c; });
  const mueve = (cs, t, vel = 1) => cs.forEach(c => { const x = ((c.x0 + c.dir * c.v * vel * t + 2.6) % 5.2 + 5.2) % 5.2 - 2.6; c.position.x = x; c.update(t, vel); });

  // ---------- 1 · gancho: amanece y la ciudad está gris ----------
  escena('gancho', {
    setup() { this.V = valle(); this.V.cielo(GRIS); this.V.smog.opacidad(1);
      this.cs = coches([[-.4, 0xff6b5b, 1, .5], [1.2, 0x3d9bff, -1, .4]]);
      PM.pz(F.rect(3.2, .08, .02), 0xc8a06a, [-.2, .02, 1.55], null, { tinta: .012, papel: .04 });
      for (let x = -1.7; x < 1.4; x += .3) PM.pz(F.rect(.05, .4, .01), 0xc8a06a, [x, -.16, 1.55], null, { tinta: .01, papel: .03 });
      this.p = PM.chibi([-.85, -.33, 1.3], { logo: true, boca: 'feliz', mira: 1, escala: .5 });
      this.tz = PM.taza([0, -.6, .14], this.p.brazos[1], {}); this.tz.scale.setScalar(.9);
      this.q = PM.pregunta([-.42, .82, 1.4], .9); },
    update(lt, c) {
      const t = tw(lt), td = c.w('diciembre') - .1, tc = c.w('ciudad') - .15, tg = c.w('gris?') - .15;
      mueve(this.cs, t, .6);
      A.parpadea(this.p, t + .9, .3); respira(this.p, t, -.33);
      const b = this.p.brazos[1]; b.rotation.z = b.r0 + 2.4 * (1 - ease(cl((t - tc) / .35))) + .5;
      this.p.boca(t > tg ? 'abierta' : (t > tc ? 'apretada' : 'feliz')); A.preocupa(this.p, t > tc ? .8 : 0); if (t > tc) A.ladea(this.p, .25 + .08 * Math.sin(t * 3), 1);
      this.q.scale.setScalar(.9 * pop(t, tc, .35)); this.q.rotation.z = Math.sin(t * 4) * .12;
      if (t > tc) c.ev('pop', tc, .4); if (t > tg) c.ev('whoosh', tg, .4);
      cam([lerp(.15, 0, ease(cl(lt / 2.6))), 1.2, lerp(9.6, 9.1, ease(cl(lt / 2.6)))], [0, 1.15, 0], 34);
      if (t > tg) etiqueta('¡GRIS!', [.45, 2.4, .9], lt - tg, 66, '#e8e8e2', true);
      rotulo('¿Por qué la ciudad', 'amanece gris?', lt - .05, RY);
    }
  });

  // ---------- 2 · de día: el aire calientito sube y se lleva el humo ----------
  escena('normal', {
    setup() { this.V = valle(); this.V.cielo(DIA);
      this.sol = PM.astro([1.3, 2.75, -2.2], .3, 0xffd23d, { rayos: true });
      this.cs = coches([[-1.2, 0xff6b5b, 1, .5], [.4, 0x3d9bff, -1, .45], [1.6, 0xffc83d, 1, .55]]);
      this.fl = PM.flechasCalor({ x0: -1.3, x1: 1.3, n: 5, y0: .1, y1: 2.2, fin: .5, color: 0xff5b3d, z: -1.1 });
      this.h = humos([-1.2, -.6, 0, .6, 1.2, -.3, .9]); },
    update(lt, c) {
      const t = tw(lt), tca = c.w('calientito') - .15, ts = c.w('sube') - .1, th = c.w('humo') - .15, tco = c.w('coches.') - .1;
      mueve(this.cs, t); this.sol.rayos.rotation.z = t * .5; A.parpadea(this.sol, t + .3, .2); this.sol.cara(t > ts ? 'abierta' : 'feliz');
      this.fl.update(t, ease(cl((t - tca) / .4)), 0, .5);
      this.h.libre(t + .8, ease(cl(t / .3)));
      if (t > tca) c.ev('whoosh', tca, .4); if (t > th) c.ev('pop', th, .4);
      CAM(lt);
      if (t < th) { if (t > tca) etiqueta('AIRE CALIENTITO', [0, 2.4, .9], lt - tca, 46, '#ff6b3d', true); }
      else etiqueta('¡SE LLEVA EL HUMO!', [0, 2.4, .9], lt - th, 44, '#ffffff', true);
      rotulo('De día, el aire tibio', 'sube y se lleva el humo', lt - .05, RY);
    }
  });

  // ---------- 3 · de noche: el suelo se enfría y arriba queda aire tibio = tapa de olla ----------
  escena('tapa', {
    setup() { this.V = valle(); this.V.cielo(DIA);
      this.lu = PM.luna([-1.45, 2.95, -3.0], .24, { cara: true, cielo: NOCHE });
      this.fl = PM.flechasCalor({ x0: -1.2, x1: 1.2, n: 4, y0: .1, y1: 2.2, fin: .5, color: 0x7fb6ff, z: -1.1 });
      this.ta = PM.tapaCielo([0, 1.87, -1.3], { w: 3.0, h: .5 });
      this.ol = PM.ollaTapa([1.05, .45, .9], { w: .55 }); this.ol.fuego(0, 0); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('noches') - .2, ts = c.w('suelo') - .1, te = c.w('enfría') - .1, ta = c.w('arriba') - .15, tt = c.w('tibio,') - .15, tp = c.w('tapa') - .15;
      const kn = ease(cl((t - tn) / .5)); this.V.cielo(mezcla(DIA, NOCHE, kn)); this.V.noche(kn, t);
      this.lu.visible = kn > .05; this.lu.position.y = lerp(2.4, 2.95, kn); A.parpadea(this.lu, t + .5, .2);
      this.V.frio.opacidad(ease(cl((t - ts) / .6)));
      this.fl.update(t, ease(cl((t - ts) / .3)) * (1 - ease(cl((t - ta) / .4))), 0, .6);
      const kb = ease(cl((t - ta) / .7)); this.ta.pon(kb, 0, t); A.parpadea(this.ta, t + 1.2, .2); this.ta.cara(t > tt ? 'feliz' : 'abierta');
      const ko = pop(t, tp, .35); this.ol.visible = t > tp; this.ol.scale.setScalar(ko); this.ol.tapa(ease(cl((t - tp - .1) / .4)));
      if (t > tn) c.ev('whoosh', tn, .4); if (t > te) c.ev('click', te, .4); if (t > ta) c.ev('whoosh', ta, .5); if (t > ta + .7) c.ev('pop', ta + .7, .4); if (t > tp) c.ev('ding', tp, .6);
      CAM(lt, .2);
      if (t > te && t < ta + .5) etiqueta('SUELO FRÍO', [-.55, -.15, .9], lt - te, 44, '#bfe0ff', true);
      if (t > tt && t < tp) etiqueta('AIRE TIBIO', [0, 2.4, .9], lt - tt, 48, '#ffa65a', true);
      else if (t > tp) etiqueta('¡TAPA DE OLLA!', [0, 2.4, .9], lt - tp, 46, '#ffffff', true);
      rotulo('Noche fría: el suelo se', 'enfría y arriba, aire tibio', lt - .05, RY);
    }
  });

  // ---------- 4 · el humo queda atrapado hasta que el sol calienta y levanta la tapa ----------
  escena('atrapado', {
    setup() { this.V = valle(); this.V.cielo(NOCHE); this.V.noche(1); this.V.frio.opacidad(1);
      this.sol = PM.astro([1.3, .6, -2.8], .3, 0xffd23d, { rayos: true });
      this.cs = coches([[-1.0, 0xff6b5b, 1, .35], [.7, 0x3d9bff, -1, .3]]);
      this.ta = PM.tapaCielo([0, 1.87, -1.3], { w: 3.0, h: .5 });
      this.fl = PM.flechasCalor({ x0: -1.2, x1: 1.2, n: 5, y0: .1, y1: 2.2, fin: .5, color: 0xff5b3d, z: -1.1 });
      this.h = humos([-1.2, -.7, -.2, .3, .8, 1.25, -.95, .55]); },
    update(lt, c) {
      const t = tw(lt), th = c.w('humo') - .2, tat = c.w('atrapado') - .1, ts = c.w('sol') - .25, tc = c.w('calienta') - .1, tl = c.w('levanta') - .1;
      mueve(this.cs, t, .7);
      const kd = ease(cl((t - ts) / .9)), kl = ease(cl((t - tl) / .8));
      this.V.cielo(kd < .5 ? mezcla(NOCHE, ALBA, kd * 2) : mezcla(ALBA, DIA, kd * 2 - 1)); this.V.noche(1 - kd, t); this.V.frio.opacidad(1 - ease(cl((t - tc) / .6)));
      this.sol.position.y = lerp(.6, 2.45, kd); this.sol.rayos.rotation.z = t * .6; A.parpadea(this.sol, t + .4, .2); this.sol.cara(t > tl ? 'feliz' : 'abierta');
      this.fl.update(t, ease(cl((t - tc) / .3)), 0, .6);
      const kh = ease(cl((t - th) / .4));
      if (t < tl + .2) this.h.atrapa(t, th, 1.87, kh); else this.h.libre(t - tl + .2, 1);
      this.V.smog.opacidad(ease(cl((t - tat) / .8)) * (1 - kl));
      this.ta.pon(1, kl, t); A.parpadea(this.ta, t + .8, .2); this.ta.empuja(t, t > tat && t < tl ? .7 : 0); this.ta.cara(t > tl ? 'abierta' : (t > tat ? 'apretada' : 'feliz'));
      if (t > th) c.ev('pop', th, .4); if (t > tat) c.ev('click', tat, .4); if (t > ts) c.ev('ding', ts, .6); if (t > tl) c.ev('whoosh', tl, .5);
      CAM(lt, .2);
      if (t < ts) { if (t > tat) etiqueta('¡ATRAPADO!', [0, 2.45, .9], lt - tat, 54, '#e8e8e2', true); }
      else if (t < tl) etiqueta('EL SOL CALIENTA', [-.2, 2.45, .9], lt - ts, 44, '#ffd23d', true);
      else etiqueta('¡SE ABRE LA TAPA!', [-.2, 2.45, .9], lt - tl, 44, '#ffffff', true);
      rotulo('El humo queda atrapado', 'hasta que sale el sol', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿hoy amaneció gris o azul? ----------
  escena('remate', {
    setup() { this.V = valle(); this.V.cielo(DIA);
      this.p = PM.chibi([-.05, .02, .6], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'GRIS', 0x8a8f99, '#4e535c'], [1, 'AZUL', 0x3d9bff, '#1f6fd6']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('gris') - .2, tb = c.w('azul?') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Donde vives, hoy:', '¿gris o azul?', lt - .05, RY);
    }
  });
  P.cierre();
}
