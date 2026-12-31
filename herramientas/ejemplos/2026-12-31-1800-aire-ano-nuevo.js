// Short 31-dic 18:00 (~27 s) · CARTULINA CHIBI · ¿Por qué el 1 de enero amanece con el aire más sucio?
// La pirotecnia de Año Nuevo suelta partículas finas (PM2.5) y metales; en la CDMX la Sedema registró que las partículas suben hasta
// diez veces en una noche (31-dic-2023 21:00 → 1-ene-2024 05:00). Con frío, poco viento y sin lluvia el humo se estanca sobre el valle.
// Recomendación: no hacer ejercicio al aire libre esa mañana.
// Fuentes: Excélsior (Sedema: pirotecnia eleva contaminación hasta 10 veces), Vanguardia (contingencia tras Año Nuevo 2023),
// Infobae 29-dic-2026 (metales en PM2.5 de pirotecnia), Ecoosfera (el día más contaminado del año).
// Pieza nueva: PM.particulasHumo (bolitas de humo chibi con carita + motitas de metal que destellan, flotan atrapadas o se las lleva el viento).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-31-1800-aire-ano-nuevo.json OUT ../ejemplos/2026-12-31-1800-aire-ano-nuevo.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x27306e, GRIS = 0xd9d6de;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, NA = 0xff9a3d;
  const amb = c => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const noche = (o = {}) => { amb(NOCHE); const n = PM.nocheCalle({ estrellas: 30, ...o }); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.4, radio: 6 }); return n; };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  // cuarto de mañana con la ventana GRIS (cielo de smog, sin sol)
  const cuartoGris = (vx = -.85) => { amb(0xf6d7b8);
    const cu = PM.cuarto({ pared: 0xf6d7b8, ventana: [vx, 1.7], cortina: VE }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    const v = cu.ventana; v.astro.visible = false; v.haz.scale.setScalar(.001);
    PM.pz(F.rect(1.1, 1.05, .01), 0xa9a6b2, [0, 0, .026], v, { tinta: false, papel: false });
    for (const [x, y, r] of [[-.25, .2, .3], [.22, -.15, .34], [.05, .32, .22]]) PM.det(F.nube(r), 0x8e8b98, [x, y, .03], v);
    return cu; };
  // MEDIDOR DE AIRE: tira de 5 colores (verde → morado) que se va llenando, con flechita y carita que se pone triste
  const medidorAire = (pos, h = 1.7) => { const g = group(pos), w = .42, cols = [VE, AM, NA, RO, MO], sh = (h - .12) / 5;
    PM.pz(F.rect(w, h, .08), 0xffffff, [0, h / 2, 0], g, { tinta: .016, papel: .06 });
    const seg = cols.map((c, i) => { const s = PM.det(F.rect(w - .12, sh - .02, .02), c, [0, .06 + sh * (i + .5), .014], g); return s; });
    const fl = group([w / 2 + .12, 0, .03], g); PM.pz(F.poly([[-.06, 0], [.1, .09], [.1, -.09]]), 0xe8283c, [0, 0, 0], fl, { tinta: .01, papel: .03 });
    const cara = group([0, h + .22, .03], g); const fondo = PM.pz(F.circ(.17), VE, [0, 0, 0], cara, { tinta: .014, papel: .04 });
    for (const sx of [-1, 1]) PM.det(F.circ(.025), 0x1f2236, [sx * .06, .035, .02], cara);
    const fe = PM.det(F.arco(.07, .022, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.0, .02], cara);
    const tr = PM.det(F.arco(.065, .022, Math.PI * .15, Math.PI * .85), 0x1f2236, [0, -.1, .02], cara);
    const caraMorada = PM.pz(F.circ(.17), MO, [0, 0, .005], cara, { tinta: false, papel: false });
    g.nivel = (k, t = 0) => { k = cl(k); seg.forEach((s, i) => s.scale.setScalar(k * 5 > i + .02 ? 1 : .001));
      fl.position.y = .06 + (h - .12) * k + Math.sin(t * 8) * .015; fe.visible = k < .45; tr.visible = k >= .45; caraMorada.visible = k > .8;
      cara.rotation.z = Math.sin(t * 3) * .06 * k; };
    g.nivel(0); return g; };

  // ---------- 1 · gancho: 1 de enero, abre la cortina, cielo gris… y el humo le cae en la cara ----------
  escena('gancho', {
    setup() { this.cu = cuartoGris(-.75);
      this.p = prota([.5, .02, .4], .72, { mira: -1 });
      this.ph = PM.particulasHumo([.05, 1.45, .15], { n: 6, metales: 0, w: 2.3, h: 1.1, s: .15 });
      this.tos = PM.ondas([.3, 1.32, .7], -1, 0x8e8b98);
      this.L = cartel([.35, 2.35, 1.2], '1 DE ENERO', AZ, '#1f5fbf', 1.35, .38);
      this.S = cartel([.2, -.25, 1.3], '¿AIRE SUCIO?', RO, '#c62828', 1.5, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, te = c.w('enero') - .2, ta = c.w('aire') - .2, ts = c.w('sucio') - .15;
      const ab = ease(cl((t - .15) / .7)); this.cu.ventana.abre(ab, t); this.cu.ventana.haz.visible = false;
      this.ph.update(t, cl((t - .6) / 1.4), { agita: t > c.w('aire') - .2 ? .8 : .2 }); this.ph.bolas.forEach((b, i) => A.parpadea(b, t, i * .8));
      A.parpadea(p, t, .9); respira(p, t);
      const tos = t > ta; const kt = ease(cl((t - ta) / .3));
      if (tos) { A.tiembla(p, t, .5 * kt * (Math.sin(t * 5) > 0 ? 1 : .2), .5); p.boca('abierta'); A.preocupa(p, kt); }
      else { p.position.x = .5; p.boca(t < te + .4 ? 'abierta' : 'feliz'); if (t < te + .4) habla(p, t); A.preocupa(p, 0); }
      this.tos.update(t, tos && Math.sin(t * 5) > -.3 ? 1 : 0);   // tos
      if (tos) p.head.rotation.z = p.head.r0 + Math.sin(t * 9) * .06 * kt;
      this.L.scale.setScalar(pop(t, te)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      this.S.scale.setScalar(pop(t, ts)); this.S.rotation.z = Math.sin(t * 2.6 + 1) * .04;
      c.ev('whoosh', .1, .5); if (t > te) c.ev('pop', te, .3); if (t > ts) c.ev('pop', ts, .3);
      cam([0, 1.2, lerp(10.4, 9.8, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
      rotulo('¿Aire más sucio', 'el 1 de enero?', lt - .05, RY);
    }
  });

  // ---------- 2 · cohetes: estallan y dejan bolitas de humo con carita y motitas de metal ----------
  escena('cohetes', {
    setup() { this.n = noche();
      this.cs = [[-.95, RO, .55], [0, AM, .6], [.95, AZ, .5]].map(([x, col, r]) => PM.cohete([x, .02, -.3], { color: col, tubo: col, alto: 1.85, r, oculto: true }));
      this.ph = PM.particulasHumo([0, 1.55, .3], { n: 7, metales: 5, w: 2.5, h: 1.25, s: .17 });
      this.L1 = cartel([-.62, -.25, 1.3], 'PARTÍCULAS', MO, '#3f2a99', 1.3, .38);
      this.L2 = cartel([.78, -.25, 1.3], '+ METALES', NA, '#b85a00', 1.1, .38); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cohetes') - .5, th = c.w('humo') - .15, tp = c.w('partículas') - .1, tm = c.w('metales') - .15;
      this.n.update(t);
      this.cs.forEach((k, i) => k.update(t, tc + i * .25 - .3));
      const kp = cl((t - th) / (tm - th + .3));
      this.ph.update(t, kp, { agita: .2 }); this.ph.bolas.forEach((b, i) => A.parpadea(b, t, i * .7));
      this.L1.scale.setScalar(pop(t, tp)); this.L1.rotation.z = Math.sin(t * 2.4) * .04;
      this.L2.scale.setScalar(pop(t, tm)); this.L2.rotation.z = Math.sin(t * 2.6 + 1) * .04;
      this.cs.forEach((k, i) => { const te = tc + i * .25 - .3 + k.tEst; if (t > te) c.ev('pop', te, .5); });
      if (t > tp) c.ev('pop', tp, .3); if (t > tm) c.ev('ding', tm, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('El humo de los cohetes', 'trae partículas y metales', lt - .05, RY);
    }
  });

  // ---------- 3 · diez veces: el medidor del aire sube de verde a morado en una noche ----------
  escena('diez-veces', {
    setup() { this.n = noche({ estrellas: 20 });
      this.p = prota([-.72, .02, .4], .66);
      this.m = medidorAire([.62, .1, .5], 1.6);
      this.ph = PM.particulasHumo([-.1, 1.5, .2], { n: 5, metales: 3, w: 2.6, h: 1.4, s: .14 });
      this.L = cartel([-.55, 2.35, 1.2], 'CDMX', AZ, '#1f5fbf', .95, .38);
      this.D = cartel([0, -.27, 1.3], '¡HASTA DIEZ VECES!', RO, '#c62828', 1.9, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tci = c.w('Ciudad') - .1, ts = c.w('subir') - .2, td = c.w('diez') - .1, tn = c.w('noche') - .1;
      this.n.update(t);
      const k = ease(cl((t - ts) / (tn - ts + .3))); this.m.nivel(k, t);
      this.ph.update(t, k * .9, { agita: .3 }); this.ph.bolas.forEach((b, i) => A.parpadea(b, t, i * .9 + .2));
      A.parpadea(p, t, .4); respira(p, t);
      const br = p.brazos[1], kb = ease(cl((t - ts + .2) / .35)); br.rotation.z = br.r0 + lerp(.1, 1.3, kb) + Math.sin(t * 3) * .04 * kb;   // señala el medidor
      p.boca(t > td ? 'abierta' : 'feliz'); A.preocupa(p, ease(cl((t - td) / .4))); if (t < td) habla(p, t); else A.tiembla(p, t, .25, -.72);
      this.L.scale.setScalar(pop(t, tci)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      this.D.scale.setScalar(pop(t, td)); this.D.rotation.z = Math.sin(t * 2.6 + 1) * .04;
      if (t > tci) c.ev('pop', tci, .3); if (t > ts) c.ev('whoosh', ts, .5); if (t > td) c.ev('pop', td, .3);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('En la Ciudad de México', 'sube diez veces en una noche', lt - .05, RY);
    }
  });

  // ---------- 4 · atrapado: frío + sin viento = tapa sobre la ciudad y el humo rebota adentro ----------
  escena('atrapado', {
    setup() { this.n = noche({ estrellas: 16 });
      this.ta = PM.tapaCielo([0, 1.95, -.6], { w: 3.0, h: .5, color: 0x9fc4ff, alto: .45 });
      this.ph = PM.particulasHumo([0, 1.1, .2], { n: 7, metales: 4, w: 2.7, h: 1.35, s: .15 });
      this.te = PM.termometro([-1.18, .35, .6], { h: .8, copo: true }); this.te.scale.setScalar(.8);
      this.F1 = cartel([-.72, -.27, 1.3], 'FRÍO', AZ, '#1f5fbf', .95, .38);
      this.F2 = cartel([.62, -.27, 1.3], 'SIN VIENTO', MO, '#3f2a99', 1.3, .38); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frío') - .15, tv = c.w('viento') - .15, tq = c.w('queda') - .2, ta = c.w('atrapado') - .15;
      this.n.update(t); this.te.nivel?.(lerp(.55, .15, ease(cl((t - tf) / .6))));
      const kb = ease(cl((t - tv + .1) / .5)); this.ta.pon(kb, 0, t); this.ta.scale.setScalar(pop(t, tv - .1, .4)); A.parpadea(this.ta, t + .6, .2);
      this.ta.empuja(t, t > ta ? .7 : 0); this.ta.cara(t > ta ? 'apretada' : 'feliz');
      this.ph.update(t, 1, { agita: t > ta ? 1 : .3 }); this.ph.bolas.forEach((b, i) => A.parpadea(b, t, i * .6 + .4));
      this.F1.scale.setScalar(pop(t, tf)); this.F1.rotation.z = Math.sin(t * 2.4) * .04;
      this.F2.scale.setScalar(pop(t, tv)); this.F2.rotation.z = Math.sin(t * 2.6 + 1) * .04;
      if (t > tf) c.ev('pop', tf, .3); if (t > tv) c.ev('pop', tv, .3); if (t > tv + .55) c.ev('click', tv + .55, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Con frío y sin viento', 'el humo queda atrapado', lt - .05, RY);
    }
  });

  // ---------- 5 · truco: esa mañana, nada de salir a correr ----------
  escena('truco', {
    setup() { this.cu = cuartoGris(-.9); this.cu.ventana.abre(0);
      this.p = prota([.35, .02, .4], .7, { mira: 1 });
      this.L = cartel([.55, 2.3, 1.2], '¡HOY NO!', RO, '#c62828', 1.15, .4);
      this.x = PM.marca([1.12, 1.05, 1.1], false, .7);
      this.S = cartel([.2, -.27, 1.3], 'NO SALGAS A CORRER', MO, '#3f2a99', 1.95, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tm = c.w('mejor') - .1, tc = c.w('correr') - .15;
      A.parpadea(p, t, .6);
      const corre = t < tm; if (corre) { A.anda(p, t, 1, .02); p.boca('feliz'); A.preocupa(p, 0); }
      else { const kn = ease(cl((t - tm) / .3)); A.anda(p, t, 0, .02); respira(p, t); p.boca('apretada'); A.preocupa(p, .6 * kn);
        p.head.rotation.z = p.head.r0 + Math.sin(t * 10) * .1 * (1 - cl((t - tm - .9) / .4));          // dice que no con la cabeza
        const [b0, b1] = p.brazos; b0.rotation.z = b0.r0 - .3 * kn; b1.rotation.z = b1.r0 + .3 * kn; }
      this.L.scale.setScalar(pop(t, tm)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      this.x.scale.setScalar(pop(t, tm + .15) * .7);
      this.S.scale.setScalar(pop(t, tc)); this.S.rotation.z = Math.sin(t * 2.6) * .03;
      if (t > tm) c.ev('pop', tm, .3); if (t > tc) c.ev('pop', tc, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 2.8)))], [0, 1.15, 0], 34);
      rotulo('Truco', 'esa mañana, no salgas a correr', lt - .05, RY);
    }
  });

  // ---------- 6 · remate: ¿en tu colonia truenan cohetes toda la noche o poquito? ----------
  escena('remate', {
    setup() { this.n = noche({ estrellas: 24 });
      this.cs = [[-1.15, RO], [1.15, VE], [-.95, AM], [1.0, AZ]].map(([x, col]) => PM.cohete([x, .1, -.6], { color: col, tubo: col, alto: 1.5, r: .38, oculto: true, n: 12 }));
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'TODA LA\nNOCHE', RO, '#c62828'], [1, 'POQUITO', VE, '#167a68']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .6, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('toda') - .2, tb = c.w('poquito') - .25;
      this.n.update(t);
      [.2, .65, 1.1, 1.55].forEach((d, i) => this.cs[i].update(t, ta - .4 + d * (i < 3 ? 1 : 1.6)));
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y en tu colonia?', 'toda la noche o poquito', lt - .05, RY);
    }
  });
  P.cierre();
}
