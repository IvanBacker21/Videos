// Short 12-dic 13:30 · CARTULINA CHIBI · ¿La Gran Muralla China se ve desde el espacio? MITO.
// Desde la Estación Espacial (~400 km) ningún astronauta la ve a simple vista: es larguísima pero angosta y del color del terreno.
// Lo que sí se ve de noche son las luces de las ciudades. Fuentes: Scientific American, Live Science.
// Pieza nueva: PM.estacionEspacial (viga, 4 alas de paneles solares, módulo con ventanita, radiador y foquito; g.update(t)).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-12-1330-gran-muralla.json OUT ../ejemplos/2026-12-12-1330-gran-muralla.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const flota = (p, t, y0, f = 0, a = .05) => { p.position.y = y0 + Math.sin(t * 2.2 + f) * a; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };

  // ---- escenario y piezas ----
  const fondoEspacio = () => { ambiente({ top: 0x232a63, bottom: 0x232a63, fog: 0x232a63, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const e = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); return e; };
  // Tierra grande con círculo de 240 lados (con F.circ a este tamaño se notan las facetas)
  const tierraAbajo = () => { const r = 2.6, N = 240; const T = PM.astro([0, -1.9, -.6], r, 0x4aa8ff, { cara: false, sombra: 0x3a8ae0,
      forma: F.poly(Array.from({ length: N }, (_, i) => [Math.cos(i / N * Math.PI * 2) * r, Math.sin(i / N * Math.PI * 2) * r])) });
    for (const [x, y, k] of [[-.4, .35, .38], [.35, .1, .3], [-.1, -.45, .28], [.55, -.45, .18]]) PM.det(P.blob([[-k, 0], [-k * .6, k * .7], [k * .2, k * .8], [k, k * .1], [k * .5, -k * .7], [-k * .5, -k * .6]].map(([a, b]) => [a * r, b * r])), 0x3fbf6a, [x * r, y * r, .02], T.cuerpo);
    return T; };
  const astronauta = (pos, es = .5, mira = -1) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira, escala: es }); p.casco = PM.cascoAstronauta(p); p.casco.foco(-.3); return p; };   // foco(-.3) lo deja apagado (en esta pose queda bajo los pies)
  const binoculares = p => { const b = group([0, -.02, .13], p.head);
    for (const sx of [-1, 1]) { PM.pz(F.circ(.14), 0x2b2f4a, [sx * .16, 0, 0], b, { tinta: .012, papel: .04 });
      PM.det(F.circ(.085), 0x8fd3ff, [sx * .16, 0, .014], b); PM.det(F.circ(.026), 0xffffff, [sx * .16 - .03, .03, .018], b); }
    PM.pz(F.rect(.12, .07, .02), 0x40435a, [0, .01, -.006], b, { tinta: .01, papel: false }); return b; };
  // vista "de binoculares": dos círculos con marco negro y terreno visto desde arriba (sin muralla)
  const vistaBinoculares = (pos, r = .52) => { const g = group(pos);
    for (const sx of [-1, 1]) PM.pz(F.circ(r + .05), 0x1f1b2e, [sx * r * .62, 0, 0], g, { tinta: false, papel: .05 });
    for (const sx of [-1, 1]) { const c = group([sx * r * .62, 0, .014], g); PM.det(F.circ(r), 0x8cbf6a, [0, 0, 0], c);
      for (const [x, y, rx, ry, col] of [[-.2, .18, .2, .12, 0xc9a46a], [.18, -.15, .22, .1, 0xb38b55], [.05, .3, .12, .07, 0x6fa85a], [-.15, -.28, .14, .08, 0xc9a46a]]) PM.det(F.elipse(rx * r / .52, ry * r / .52), col, [x * r / .52, y * r / .52, .004], c);
      PM.det(F.elipse(.13 * r / .52, .05 * r / .52), 0xffffff, [sx * .12 * r / .52, .05, .008], c); }
    return g; };

  // ---------- 1 · gancho: astronauta con binoculares busca la Gran Muralla ----------
  escena('gancho', {
    setup() { this.e = fondoEspacio(); this.T = tierraAbajo();
      this.st = PM.estacionEspacial([-.72, 2.02, -.2], { s: .55 });
      this.p = astronauta([.55, .9, .4], .5, -1); this.b = binoculares(this.p);
      this.q = PM.pregunta([1.05, 2.25, .5], 1.4); this.q.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('Muralla') - .15, te = c.w('espacio') - .15;
      this.e.update(t); this.st.update(t); this.st.position.y = 2.02 + Math.sin(t * 1.4) * .03; this.st.rotation.z = Math.sin(t * 1.1) * .03;
      this.T.rotation.z = t * .05; 
      flota(this.p, t, .9); A.parpadea(this.p, t + 1.3, .3);
      const up = ease(cl((t - .25) / .4)); brazo(this.p, 0, lerp(.3, 2.6, up), t); brazo(this.p, 1, lerp(.3, 2.6, up), t, 1);
      this.b.scale.setScalar(Math.max(.001, up)); this.b.visible = up > .02;
      A.ladea(this.p, .18 + Math.sin(t * 1.6) * .1, 1); this.p.rotation.z = Math.sin(t * 1.3) * .05;
      this.p.boca(t > te ? 'abierta' : 'feliz');
      this.q.scale.setScalar(1.4 * pop(t, te, .35)); this.q.rotation.z = Math.sin(t * 3) * .1;
      if (t > .25) c.ev('whoosh', .25, .4); if (t > tm) c.ev('pop', tm, .3); if (t > te) c.ev('ding', te, .5);
      cam([0, 1.2, lerp(10.9, 10.3, ease(cl(lt / 3.3)))], [0, 1.15, 0], 34);
      rotulo('¿Se ve la Gran Muralla', 'desde el espacio?', lt - .05, RY);
    }
  });

  // ---------- 2 · mito: desde la Estación Espacial no se ve a simple vista ----------
  escena('mito', {
    setup() { this.e = fondoEspacio(); this.T = tierraAbajo();
      this.st = PM.estacionEspacial([-.72, 2.05, -.2], { s: .55 });
      this.p = astronauta([.98, .5, .4], .48, -1); this.b = binoculares(this.p);
      this.M = PM.letrero([.5, 2.28, .5], 'MITO', { w: 1.1, h: .5, hilos: false, color: 0xff5b5b, borde: 0xffffff, tinta: '#ffffff' }); this.M.scale.setScalar(.001);
      this.v = vistaBinoculares([-.3, 1.0, .9]); this.v.scale.setScalar(.001);
      this.x = PM.marca([-.3, 1.0, 1.1], false, 1.6); this.x.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tmi = c.w('mito') - .15, tes = c.w('Estación') - .15, tn = c.w('ningún') - .15, tsi = c.w('simple') - .15;
      this.e.update(t); this.st.update(t); this.st.position.y = 2.05 + Math.sin(t * 1.4) * .03; this.st.rotation.z = Math.sin(t * 1.1) * .03;
      this.T.rotation.z = t * .05; 
      flota(this.p, t, .5, 1); A.parpadea(this.p, t + .6, .3);
      const baja = ease(cl((t - tn - .1) / .4)), arm = lerp(2.6, .35, baja);
      brazo(this.p, 0, arm, t); brazo(this.p, 1, t > tsi ? lerp(.35, 1.5, ease(cl((t - tsi) / .3))) : arm, t, 1);
      this.b.scale.setScalar(Math.max(.001, 1 - baja)); this.b.visible = baja < .98;
      A.ladea(this.p, t > tn ? .3 : .15, t > tn ? 1 : -1); A.preocupa(this.p, t > tn ? .6 : 0);
      this.p.boca(t > tn ? 'abierta' : 'feliz'); if (t > tmi && t < tn) habla(this.p, t);
      this.M.scale.setScalar(pop(t, tmi, .35)); this.M.rotation.z = Math.sin(t * 2.6) * .05;
      const sv = t < tn ? .001 : Math.max(.001, ease(cl((t - tn) / .35))); this.v.scale.setScalar(sv); this.v.rotation.z = Math.sin(t * 1.2) * .02;
      this.x.scale.setScalar(1.6 * pop(t, tsi, .35));
      if (t > tmi) c.ev('pop', tmi, .5); if (t > tes) c.ev('whoosh', tes, .3); if (t > tn) c.ev('whoosh', tn, .4); if (t > tsi) c.ev('pop', tsi, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tsi) etiqueta('¡NO SE VE!', [0, -.3, 1.3], lt - tsi, 56, '#ff6b5b', true);
      else if (t > tes) etiqueta('A 400 KM DE ALTURA', [0, -.3, 1.3], lt - tes, 44, '#8fd3ff', true);
      rotulo('Es mito', 'a simple vista no', lt - .05, RY);
    }
  });

  // ---------- 3 · camuflaje: larguísima pero angosta, del color de los cerros ----------
  escena('camuflaje', {
    setup() { this.e = fondoEspacio(); const R = 1.25, BASE = 0xc9a46a;
      this.v = group([0, 1.2, .6]);
      PM.pz(F.circ(R + .07), 0x1f1b2e, [0, 0, 0], this.v, { tinta: false, papel: .06 });
      PM.det(F.circ(R), BASE, [0, 0, .014], this.v);
      // cerros (lejos del camino de la muralla) y manchitas verdes
      this.cerros = [];
      for (const [x, y, k] of [[-.55, .62, .32], [.15, .78, .26], [.6, .55, .3], [-.25, -.62, .3], [.45, -.7, .26], [-.85, -.25, .2]]) {
        const ce = group([x, y, .02], this.v); PM.det(P.blob([[-k, -k * .35], [-k * .55, k * .35], [0, k * .55], [k * .6, k * .3], [k, -k * .35]]), 0xb38b55, [0, 0, 0], ce);
        PM.det(P.blob([[-k * .3, k * .3], [0, k * .5], [k * .35, k * .28], [0, k * .15]]), 0xd9b98a, [0, 0, .003], ce); this.cerros.push(ce); }
      for (const [x, y, rx, ry] of [[.95, .1, .12, .07], [-.6, .2, .1, .06], [.1, -.35, .09, .05]]) PM.det(F.elipse(rx, ry), 0x8cbf6a, [x, y, .02], this.v);
      // muralla: zigzag larguísimo y angosto, dibujado por tramos; encima, la capa "camuflada" del color del suelo
      const pts = []; for (let i = 0; i <= 32; i++) { const u = i / 32, x = lerp(-1.12, 1.12, u); pts.push([x, .08 + Math.sin(u * 9) * .16 + Math.sin(u * 23) * .04 - u * .1]); }
      this.mur = []; this.cam = [];
      for (let i = 0; i < 32; i++) { const a = pts[i], b = pts[i + 1];
        const s = group([0, 0, .03], this.v); PM.det(P.tubo([a, b], .06, .06), 0x7a5a32, [0, 0, 0], s); PM.det(P.tubo([a, b], .036, .036), 0xf6eedb, [0, 0, .003], s); s.visible = false; this.mur.push(s);
        for (const k of [.3, .75]) PM.det(F.rect(.03, .03, .004), 0x8a6a40, [lerp(a[0], b[0], k), lerp(a[1], b[1], k), .034], s);
        const q = PM.det(P.tubo([a, b], .075, .075), BASE, [0, 0, .09], this.v); q.visible = false; this.cam.push(q); } },
    update(lt, c) {
      const t = tw(lt), tl = c.w('larguísima') - .15, ta = c.w('angosta') - .15, tc = c.w('color') - .15, tce = c.w('cerros') - .15, tca = c.w('camufla') - .15;
      this.e.update(t);
      const dib = cl((t - tl) / .75); this.mur.forEach((s, i) => s.visible = i < dib * 32);
      const tapa = cl((t - tc) / Math.max(.6, tca - tc + .2)); this.cam.forEach((q, i) => q.visible = i < tapa * 32);
      this.cerros.forEach((ce, i) => { const k = t > tce && t < tce + .5 ? Math.sin((t - tce) * 12 + i) * .06 : 0; ce.scale.set(1 + k, 1 - k, 1); });
      this.v.rotation.z = Math.sin(t * .9) * .015;
      if (t > tl) c.ev('whoosh', tl, .5); if (t > ta) c.ev('pop', ta, .4); if (t > tce) c.ev('pop', tce, .3); if (t > tca) c.ev('ding', tca, .5);
      const z = t < ta ? 10.4 : lerp(10.4, 9.7, ease(cl((t - ta) / .5)));
      cam([0, 1.2, z], [0, 1.15, 0], 34);
      if (t > tca) etiqueta('¡SE CAMUFLA!', [0, -.3, 1.3], lt - tca, 54, '#ffd23d', true);
      else if (t > tc) etiqueta('COLOR DE LOS CERROS', [0, -.3, 1.3], lt - tc, 44, '#e8c48a', true);
      else if (t > ta) etiqueta('¡PERO ANGOSTA!', [0, -.3, 1.3], lt - ta, 50, '#ffffff', true);
      else if (t > tl) etiqueta('LARGUÍSIMA', [0, -.3, 1.3], lt - tl, 50, '#f2e8d0', true);
      rotulo('Larguísima', 'pero angostita', lt - .05, RY);
    }
  });

  // ---------- 4 · luces: de noche sí se ven las luces de las ciudades ----------
  escena('luces', {
    setup() { this.e = fondoEspacio(); const r = .95;
      this.T = PM.tierra([-.28, 1.3, .2], r);
      this.noche = group([0, 0, .03], this.T.cuerpo); PM.det(F.circ(r), 0x1b2152, [0, 0, 0], this.noche); this.noche.scale.setScalar(.001);
      for (const [x, y, k] of [[-.4, .35, .38], [.35, .1, .3], [-.1, -.45, .28], [.55, -.45, .18]]) PM.det(P.blob([[-k, 0], [-k * .6, k * .7], [k * .2, k * .8], [k, k * .1], [k * .5, -k * .7], [-k * .5, -k * .6]].map(([a, b]) => [a * r, b * r])), 0x2c4f5e, [x * r, y * r, .002], this.noche);
      let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.luz = []; for (const [cx, cy, k, n] of [[-.4, .35, .3, 6], [.35, .1, .24, 5], [-.1, -.45, .22, 4], [.55, -.45, .14, 2]]) for (let i = 0; i < n; i++) {
        const a = rnd() * 6.28, d = rnd() * k; const L = PM.det(F.circ(.03 + rnd() * .022), rnd() < .5 ? 0xffd23d : 0xfff2a8, [(cx + Math.cos(a) * d) * r, (cy + Math.sin(a) * d * .8) * r, .036], this.T.cuerpo);
        L.f = rnd(); L.scale.setScalar(.001); this.luz.push(L); }
      this.cdmx = group([-.5 * r, .22 * r, .04], this.T.cuerpo); PM.det(F.circ(.11), 0xffc83d, [0, 0, 0], this.cdmx); PM.det(F.circ(.06), 0xfff6c8, [0, 0, .003], this.cdmx); this.cdmx.scale.setScalar(.001);
      this.Lc = PM.letrero([-.95, 1.98, .5], 'CDMX', { w: .8, h: .34, hilos: false, color: 0xffffff, borde: 0xffc83d, tinta: '#7a3a00' }); this.Lc.scale.setScalar(.001);
      this.st = PM.estacionEspacial([.85, 2.28, -.2], { s: .3 });
      this.p = astronauta([.98, .15, .5], .44, -1); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('noche') - .15, tl = c.w('luces') - .15, tc = c.w('ciudades') - .15;
      this.e.update(t); this.st.update(t); this.st.position.y = 2.28 + Math.sin(t * 1.4) * .025; 
      this.T.rotation.z = Math.sin(t * .6) * .04;
      this.noche.scale.setScalar(Math.max(.001, ease(cl((t - tn + .2) / .5))));
      this.luz.forEach((L, i) => { const t0 = tl + L.f * (tc - tl + .2); L.scale.setScalar(t < t0 ? .001 : pop(t, t0, .3) * (.85 + .2 * Math.sin(t * 6 + i))); });
      this.cdmx.scale.setScalar(t < tc ? .001 : pop(t, tc, .35) * (1 + .1 * Math.sin(t * 5)));
      this.Lc.scale.setScalar(pop(t, tc + .1, .35)); this.Lc.rotation.z = Math.sin(t * 2.4) * .04;
      flota(this.p, t, .15, 2); A.parpadea(this.p, t + .9, .3); A.ladea(this.p, .2, 1);
      brazo(this.p, 0, t > tl ? lerp(.3, 2.3, ease(cl((t - tl) / .35))) : .3, t); brazo(this.p, 1, .3, t);
      this.p.boca(t > tl ? 'feliz' : 'abierta'); if (t < tn) habla(this.p, t);
      if (t > tn) c.ev('whoosh', tn, .4); if (t > tl) c.ev('ding', tl, .4); if (t > tc) c.ev('pop', tc, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tl) etiqueta('¡LUCES DE CIUDADES!', [0, -.3, 1.3], lt - tl, 46, '#ffd23d', true);
      else if (t > tn) etiqueta('DE NOCHE…', [0, -.3, 1.3], lt - tn, 50, '#8fd3ff', true);
      rotulo('Lo que sí se ve:', 'las luces', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿te enseñaron este mito en la escuela? SÍ / NO ----------
  escena('remate', {
    setup() { this.e = fondoEspacio(); this.T = tierraAbajo();
      this.p = astronauta([-.05, .1, .45], .66, 0);
      this.ls = [[0, 'SÍ', 0x2ec4a6, '#0d6b5a'], [1, 'NO', 0xff5b5b, '#a0262f']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.05, h: .62, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('sí') - .2, tb = c.w('no?') - .2;
      this.e.update(t); this.T.rotation.z = t * .05; 
      A.parpadea(this.p, t + 1.1, .4); flota(this.p, t, .1, 0, .03);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : .1, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Te enseñaron', 'este mito?', lt - .05, RY);
    }
  });
  P.cierre();
}
