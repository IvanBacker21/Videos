// Short 25-dic 13:30 (~26 s) · CARTULINA CHIBI · ¿Por qué el papel de regalo brillante casi nunca se recicla?
// El papel metálico, plastificado o con diamantina lleva plástico o aluminio que contamina el reciclaje de papel. Prueba de la bolita
// (scrunch test): si al arrugarlo se queda hecho bolita es papel y se recicla; si se vuelve a abrir, tiene plástico: mejor guardarlo y reusarlo.
// Fuentes: Which?, KQED Science, Michigan EGLE, RTÉ (scrunch test).
// Piezas nuevas: PM.papelRegalo (hoja que se arruga/desarruga, capas en sándwich, diamantina) y PM.boteReciclaje (bote chibi con tapa y caras).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-25-1330-papel-regalo.json OUT ../ejemplos/2026-12-25-1330-papel-regalo.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, PLATA = 0xb8c2d6, ROJO = 0xe8283c;
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  // sala navideña: cuarto + pino + montañita de papel arrugado en el piso
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cuarto({ ventana: [-1.0, 2.05], abierta: 1, cuadro: [9, 1.7, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    const pi = o.pino === false ? null : PM.pinoNavidad(o.pinoPos ?? [1.2, .02, -.9], { s: .9 });
    const pila = (o.pila ?? [[-1.15, .12, -.4, 0xe8283c], [-.95, .1, -.5, 0x2e8b57], [-1.3, .1, -.6, 0xffc83d], [-1.05, .28, -.55, 0x7b5cff]])
      .map(([x, y, z, c], i) => PM.papelRegalo([x, y, z], { color: c, k: 1, r: .17, brillo: i % 2 === 0, semilla: 3 + i * 5 }));
    return { update(t) { k.update(t); pi?.update?.(t); pila.forEach(p => p.titila(t)); } }; };
  const arco = (a, b, u, alto = .6) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * alto, lerp(a[2], b[2], u)];

  // ---------- 1 · gancho: el chibi avienta papel brillante al bote de reciclaje y el bote lo escupe ----------
  escena('gancho', {
    setup() { this.s = sala({ pino: true, pinoPos: [-1.15, .02, -.9], pila: [[-.55, .1, -.6, 0xe8283c], [-.3, .1, -.7, 0x2e8b57]] });
      this.p = prota([-.72, .02, .5], .66);
      this.b = PM.boteReciclaje([.78, .02, .3], { h: .95, w: .78 });
      this.g = PM.papelRegalo([0, 0, .9], { brillo: true, color: 0xd81f4a, k: 1, r: .2 });
      this.L = cartel([.15, 2.35, 1.0], 'CASI NUNCA', RO, '#b3261e', 1.25, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, b = this.b, g = this.g, br = p.brazos[1];
      const t0 = .35, tb = c.w('brillante') + .05, tc = c.w('casi') - .05, tn = c.w('nunca') - .1;
      this.s.update(t); g.titila(t);
      const mano = [-.38, 1.12, .9], dentro = [.78, b.boca + .05, .6], piso = [.05, .16, .9];
      // brazo: sube con el papel y lo lanza
      const kl = ease(cl((t - t0) / .35)); br.rotation.z = br.r0 + (t < t0 ? 1.5 + Math.sin(t * 4) * .05 : lerp(1.5, .4, kl));
      let pos;
      if (t < t0) pos = mano;
      else if (t < tb) pos = arco(mano, dentro, ease(cl((t - t0) / (tb - t0))), .7);
      else if (t < tc) pos = dentro;
      else pos = arco(dentro, piso, ease(cl((t - tc) / .55)), .55);
      g.position.set(...pos); g.rotation.z = t * 3;
      g.visible = !(t > tb && t < tc);
      b.abre(t < tb ? ease(cl((t - t0) / .3)) : t < tc ? 1 - ease(cl((t - tb) / .15)) : t < tc + .4 ? ease(cl((t - tc) / .1)) : 1 - ease(cl((t - tc - .4) / .25)));
      if (t > tb) c.ev('pop', tb, .3);
      b.cara(t > tc ? 'bleh' : t > t0 ? 'ok' : 'feliz'); b.mira(t < tb ? -1 : 0);
      b.position.x = .78 + (t > tc && t < tc + .5 ? Math.sin(t * 50) * .03 : 0); if (t > tc) c.ev('whoosh', tc, .35);
      this.L.scale.setScalar(pop(t, tn)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tn) c.ev('ding', tn, .35);
      A.parpadea(p, t, .9); respira(p, t); habla(p, t);
      p.boca(t > tc ? 'abierta' : 'feliz'); A.preocupa(p, t > tc ? .6 : 0); A.ladea(p, t > tc + .3 ? .3 : 0, 1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('¿Tu papel se recicla?', 'el de regalo brillante', lt - .05, RY);
    }
  });

  // ---------- 2 · plástico: el papel brillante es un sándwich: color con diamantina + metal/plástico + papel ----------
  escena('plastico', {
    setup() { this.s = sala({ pino: false, pila: [] });
      this.g = PM.papelRegalo([-.42, 1.15, .6], { brillo: true, color: 0xd81f4a, w: 1.25, h: .48 });
      this.Lp = cartel([.8, 1.16, 1.0], 'PLÁSTICO\nO METAL', PLATA, '#3a4458', .95, .46);
      this.Ld = cartel([.8, 1.72, 1.0], 'DIAMANTINA', AM, '#8a5a00', 1.0, .3);
      this.La = cartel([.8, .6, 1.0], 'PAPEL', VE, '#0d6b58', .8, .3);
      this.b = PM.boteReciclaje([.9, -.62, .7], { h: .55, w: .46, cara: 'feliz' }); this.b.visible = false;
      this.x = PM.marca([-.42, 1.15, 1.1], false, .8); },
    update(lt, c) {
      const t = tw(lt), g = this.g, tp = c.w('plástico,') - .15, td = c.w('diamantina,') - .1, ta = c.w('arruina') - .1, tr = c.w('reciclaje') - .1;
      this.s.update(t); g.titila(t);
      g.scale.setScalar(pop(t, -.2, .4)); g.capas(ease(cl((t - tp + .2) / .5))); g.rotation.z = Math.sin(t * 1.6) * .03;
      if (t > tp) c.ev('whoosh', tp - .1, .35);
      this.Lp.scale.setScalar(pop(t, tp)); this.Lp.rotation.z = Math.sin(t * 2.4) * .03; if (t > tp) c.ev('pop', tp, .3);
      this.Ld.scale.setScalar(pop(t, td)); this.Ld.rotation.z = -Math.sin(t * 2.4) * .03; if (t > td) c.ev('pop', td, .3);
      this.La.scale.setScalar(pop(t, td + .35)); this.La.rotation.z = Math.sin(t * 2.4 + 1) * .03;
      this.x.scale.setScalar(.8 * pop(t, ta)); if (t > ta) c.ev('impact', ta, .4);
      this.b.visible = t > tr; this.b.scale.setScalar(pop(t, tr)); this.b.cara('bleh'); this.b.position.x = .9 + Math.sin(t * 40) * .015;
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Trae plástico o metal', 'y diamantina', lt - .05, RY);
    }
  });

  // ---------- 3 · bolita: papel mate hecho bolita se queda arrugado → es papel → al bote ----------
  escena('bolita', {
    setup() { this.s = sala();
      this.p = prota([-.5, .02, .4], .7);
      this.g = PM.papelRegalo([0, 0, .9], { color: 0x2e8b57, w: .62, h: .48, r: .2, semilla: 21 });
      this.b = PM.boteReciclaje([.92, .02, .3], { h: .85, w: .7 });
      this.ok = PM.marca([-.12, 1.95, 1.0], true, .9);
      this.L = cartel([.62, 2.45, 1.0], '¡ES PAPEL!', VE, '#0d6b58', 1.15, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, g = this.g, b = this.b;
      const tb = c.w('bolita.') - .15, tq = c.w('queda') - .1, te = c.w('papel') - .1, ts = c.w('sí') - .2;
      this.s.update(t);
      const ka = ease(cl((t - tb) / .7)); g.arruga(ka);
      const mano = [-.08, 1.05, .9], dentro = [.92, b.boca + .05, .6];
      const kt = ease(cl((t - ts) / .55));
      g.position.set(...(t < ts ? mano : arco(mano, dentro, kt, .6))); g.position.y += t < ts && t > tq ? Math.sin(t * 8) * .02 : 0;
      g.rotation.z = t < ts ? Math.sin(t * 2) * .05 + ka * .4 : t * 6; g.visible = kt < .98;
      // brazos: sostienen la hoja con las dos manos y aprietan al hacerla bolita
      const [b0, b1] = p.brazos, apr = t > tb && t < tb + .8 ? Math.sin((t - tb) * 22) * .15 : 0;
      b1.rotation.z = b1.r0 + (t < ts ? 1.25 + apr - ka * .25 : lerp(1.0, .3, kt)); b0.rotation.z = b0.r0 - (t < ts + .1 ? .9 + apr : lerp(.9, .1, kt));
      b.abre(t < ts - .2 ? 0 : t < ts + .65 ? ease(cl((t - ts + .2) / .25)) : 1 - ease(cl((t - ts - .65) / .2)));
      b.cara(t > ts + .5 ? 'ok' : 'feliz'); b.mira(t < ts ? -1 : 0);
      if (t > ts + .55) c.ev('ding', ts + .55, .4);
      if (t > tb) c.ev('crack', tb + .1, .35);
      this.ok.scale.setScalar(.9 * pop(t, te)); if (t > te) c.ev('pop', te, .3);
      this.L.scale.setScalar(pop(t, te + .1)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      A.parpadea(p, t, 1.4); respira(p, t, .02, 1); habla(p, t, 1);
      p.boca(t > ts + .5 ? 'abierta' : 'feliz'); A.ladea(p, t > tq && t < ts ? .2 : 0, 1);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Truco: hazlo bolita', 'si se queda, es papel', lt - .05, RY);
    }
  });

  // ---------- 4 · se abre: el papel brillante se vuelve a abrir solito (boing) → tiene plástico → a la caja para reusarlo ----------
  escena('abre', {
    setup() { this.s = sala();
      this.p = prota([-.55, .02, .4], .7, { mira: 1 });
      this.g = PM.papelRegalo([0, 0, .9], { brillo: true, color: 0xd81f4a, w: .62, h: .48, r: .2, k: 1, semilla: 5 });
      this.x = PM.marca([-.05, 1.95, 1.0], false, .85);
      this.L = cartel([.55, 2.45, 1.0], 'TIENE PLÁSTICO', RO, '#b3261e', 1.4, .36);
      this.cj = group([.85, .02, .5]); this.cj.scale.setScalar(.001);
      PM.caja([0, .24, 0], .72, .48, 0x7b5cff, this.cj, { color2: AM });
      this.tapa = group([-.38, .5, .03], this.cj); PM.caja([.38, .04, 0], .8, .1, 0x6a4ae0, this.tapa, { mono: false });
      this.Lg = cartel([.85, 1.1, 1.0], 'PARA EL\nOTRO AÑO', AM, '#8a5a00', .95, .46); },
    update(lt, c) {
      const t = tw(lt), p = this.p, g = this.g;
      const ta = c.w('abre') - .15, tp = c.w('plástico:') - .1, tg = c.w('guárdalo') - .15, tv = c.w('vuélvelo') - .1;
      this.s.update(t); g.titila(t);
      // se abre con rebote ("boing"): 1 → .15 con resorte; queda con dobleces
      const kab = cl((t - ta) / .5), boing = 1 - spring(kab, 1.2, 9) * .85;
      const kd = ease(cl((t - tg) / .35)); g.arruga(t < tg ? boing : lerp(.15, 0, kd)); g.arrugas(t > ta ? ease(cl((t - ta) / .3)) * (1 - kd * .3) : 0);
      if (t > ta) c.ev('whoosh', ta, .3);
      const mano = [-.1, 1.05, .9], caja = [.85, .5, .7], kc = ease(cl((t - tg - .25) / .55));
      g.position.set(...(t < tg + .25 ? mano : arco(mano, caja, kc, .45))); g.rotation.z = t < tg ? Math.sin(t * 2.5) * .05 : kc * .3;
      g.scale.setScalar(1 - kc * .35); g.visible = kc < .97;
      this.cj.scale.setScalar(pop(t, tg - .2)); this.tapa.rotation.z = t < tv + .2 ? lerp(0, 1.4, ease(cl((t - tg) / .25))) : lerp(1.4, 0, ease(cl((t - tv - .2) / .3)));
      if (t > tg - .2) c.ev('pop', tg - .2, .3); if (t > tv + .4) c.ev('click', tv + .4, .4);
      this.Lg.scale.setScalar(pop(t, tv)); this.Lg.rotation.z = Math.sin(t * 2.4) * .04;
      this.x.scale.setScalar(.85 * pop(t, tp) * (t > tg ? 1 - ease(cl((t - tg) / .25)) : 1) + .001); if (t > tp) c.ev('impact', tp, .35);
      this.L.scale.setScalar(pop(t, tp + .1) * (t > tg ? 1 - ease(cl((t - tg) / .25)) : 1) + .001); this.L.rotation.z = -Math.sin(t * 2.4) * .04;
      const [b0, b1] = p.brazos; const kb = ease(cl((t - tg - .2) / .3));
      b1.rotation.z = b1.r0 + lerp(1.25, .9, kb) + Math.sin(t * 3) * .03; b0.rotation.z = b0.r0 - lerp(.9, .2, kb);
      A.parpadea(p, t, 2.1); respira(p, t, .02, 2); habla(p, t, 2);
      p.boca(t > ta && t < tg ? 'abierta' : 'feliz'); A.preocupa(p, t > ta && t < tg ? .5 : 0);
      cam([0, 1.2, lerp(10.2, 9.9, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Si se abre, tiene plástico', 'guárdalo y reúsalo', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿rompes el papel o lo guardas? ----------
  escena('remate', {
    setup() { this.s = sala();
      this.p = prota([-.05, .02, .4], .72);
      this.r = PM.papelRegalo([.95, .35, .3], { color: 0xd81f4a, brillo: true, w: .5, h: .38, semilla: 9 });
      this.ls = [[0, '¡LO ROMPO!', RO, '#b3261e'], [1, 'LO GUARDO', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('rompes') - .2, tb = c.w('guardas?') - .2;
      this.s.update(t); this.r.titila(t); this.r.rotation.z = Math.sin(t * 2) * .06;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Lo rompes o lo guardas?', 'el papel de regalo', lt - .05, RY);
    }
  });
  P.cierre();
}
