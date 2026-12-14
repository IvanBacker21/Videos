// Short 13-dic 21:30 (LARGO ~37 s) · CARTULINA CHIBI · ¿Por qué tu perro se esconde temblando con los cohetes?
// Los perros oyen sonidos que tú ni notas y desde unas cuatro veces más lejos; no ubican de dónde viene cada estallido.
// En Reino Unido casi la mitad de los perros se asustan con los cohetes (Dogs Trust, 49 %). Consolarlo no refuerza el miedo
// (es una emoción, no una conducta). Truco: rincón tranquilo con música y, cuando truene, juego y premios (contracondicionamiento).
// Fuentes: Smithsonian Magazine (Firework fear), Dogs Trust (Fireworks research), Discover Magazine (Why some dogs fear fireworks).
// Pieza nueva: PM.perroSusto (expresión de susto para PM.perroPM de frente).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-13-2130-perro-cohetes.json OUT ../ejemplos/2026-12-13-2130-perro-cohetes.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };

  // ---- personajes y utilería ----
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const perro = (pos, es = .55) => { const d = PM.perroPM(pos, { escala: es }); d.su = PM.perroSusto(d); d.x0 = pos[0]; return d; };
  // perro vivo: parpadea, respira; k = susto (tiembla todo el cuerpo)
  const vivo = (d, t, k, f = 0, y0 = .02) => { A.parpadea(d, t + f, .3); d.su(t, k); A.tiembla(d, t, k, d.x0);
    d.position.y = y0 + (k < .3 ? Math.abs(Math.sin(t * 2.4 + f)) * .015 : 0); if (k < .3) A.cola(d, t + f, 12, .35, 0); };
  const cuartoNoche = (o = {}) => { ambiente({ top: 0x2a3270, bottom: 0x2a3270, fog: 0x2a3270, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, pared: 0xe9c6a6, abierta: 1, ...o }); luces({ pos: [-2, 8, 10], hemi: 1.6, sol: 1.35, radio: 6 }); return c; };
  const calle = () => { ambiente({ top: 0x232a63, bottom: 0x232a63, fog: 0x232a63, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.nocheCalle({}); luces({ pos: [-2, 8, 10], hemi: 1.7, sol: 1.4, radio: 6 }); return c; };
  // cohete con su sonido de estallido
  const boom = (c, k, t) => { k.update(t, k.t0); if (t > k.t0 + k.tEst) c.ev('crack', k.t0 + k.tEst, .8); };
  const cohete = (pos, t0, o = {}) => { const k = PM.cohete(pos, { oculto: true, ...o }); k.t0 = t0; return k; };
  // letrerito corto sin hilos
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);

  // ---------- 1 · gancho: estalla un cohete y el perro corre a esconderse tras la cama ----------
  escena('gancho', {
    setup() { this.c = cuartoNoche({ ventana: [-.8, 1.8], cuadro: [1.05, 1.95, -2.6] });
      this.cama = PM.cama([.62, 0, -.15], { w: 1.4, color: 0x7b5cff });
      this.d = perro([-.35, .02, .4], .58);
      this.k1 = cohete([-.8, 1.25, -2.42], .05, { alto: .55, r: .3, n: 12, sube: .45 });
      this.k2 = cohete([-.9, 1.25, -2.42], 1.75, { alto: .6, r: .28, n: 12, sube: .45, color: 0x3dd6ff }); },
    update(lt, c) {
      const t = tw(lt), d = this.d, tc = this.k1.t0 + this.k1.tEst, tr = 1.0;
      boom(c, this.k1, t); boom(c, this.k2, t);
      const sus = t < tc ? 0 : 1;
      // salto del susto y carrera detrás de la cama (asoma sólo la cabeza)
      const kr = ease(cl((t - tr) / .9)), sj = t > tc && t < tr ? Math.sin(cl((t - tc) / (tr - tc)) * Math.PI) * .25 : 0;
      d.x0 = lerp(-.35, .72, kr); d.position.z = kr < .55 ? .4 : -.75;
      const yb = lerp(.02, .42, ease(cl((kr - .55) / .45)));
      vivo(d, t, sus, 0, yb + sj + (kr > 0 && kr < 1 ? Math.abs(Math.sin(t * 13)) * .07 : 0));
      if (kr > 0 && kr < 1) A.anda(d, t, 1, d.position.y);
      cam([lerp(0, .25, ease(cl((t - 1.2) / 1.5))), 1.2, lerp(10.4, 9.6, ease(cl(lt / 3.6)))], [lerp(0, .25, ease(cl((t - 1.2) / 1.5))), 1.1, 0], 34);
      rotulo('¿Por qué se esconde', 'con los cohetes?', lt - .05, RY);
    }
  });

  // ---------- 2 · oído: le llegan ondas que tú ni notas; regla: 4 veces más lejos ----------
  escena('oido', {
    setup() { this.c = cuartoNoche({ sinVentana: true, cuadro: [6, 1.95, -2.6] });
      this.d = perro([-.72, .02, .4], .72); this.p = prota([.88, .02, .3], .58);
      this.o1 = PM.ondas([.3, 1.0, .7], -1, 0xffffff); this.o2 = PM.ondas([.3, 1.2, .72], -1, 0xffc83d);
      this.q = PM.pregunta([.88, 1.55, .6], .9);
      const barra = (y, w, col, tx, ti) => { const g = group([-.62, y, .8]); const b = group([0, 0, 0], g);
        PM.pz(F.rect(w, .16, .07), col, [w / 2, 0, 0], b, { tinta: .014, papel: .04 }); g.b = b;
        g.L = cartel([-.33, 0, .02], tx, col, ti, .58, .3, g); return g; };
      this.bT = barra(2.25, .44, 0x3d6bff, 'TÚ', '#1d3f9a'); this.bP = barra(1.88, 1.76, 0xff6b5b, 'PERRO', '#a02a20'); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('notas') - .1, td = c.w('desde') - .1, tc = c.w('cuatro') - .1;
      const on = t < td + 1.4 ? 1 : 0; this.o1.update(t, on); this.o2.update(t + .4, on);
      // el perro levanta las orejas y voltea hacia las ondas; tú, ni enterado
      const d = this.d; A.parpadea(d, t, .3); d.su(t, .15 + .2 * Math.sin(t * 2) ** 2); A.orejas(d, -.35); A.ladea(d, .35 + .08 * Math.sin(t * 3), -1); A.cola(d, t, 6, .15, 0);
      const p = this.p; A.parpadea(p, t + 1.7, .4); respira(p, t); this.q.scale.setScalar(pop(t, tn, .35) * (t > td + .3 ? Math.max(.001, 1 - (t - td - .3) * 3) : 1));
      this.q.rotation.z = Math.sin(t * 3) * .12; A.ladea(p, t > tn ? .4 : 0, 1); p.boca(t > tn ? 'apretada' : 'feliz'); p.brazos[0].rotation.z = p.brazos[0].r0 - (t > tn ? .5 : 0); p.brazos[1].rotation.z = p.brazos[1].r0 + (t > tn ? .5 : 0);
      if (t > tn) c.ev('pop', tn, .5);
      // barras: tú y perro (cuatro veces más)
      const kT = ease(cl((t - td) / .4)), kP = ease(cl((t - tc) / 1.0));
      this.bT.scale.setScalar(pop(t, td, .3)); this.bT.b.scale.x = Math.max(.001, kT);
      this.bP.scale.setScalar(pop(t, td + .15, .3)); this.bP.b.scale.x = Math.max(.001, lerp(.25, 1, kP) * (t > td + .15 ? 1 : 0));
      if (t > td) c.ev('pop', td, .5); if (t > tc) c.ev('whoosh', tc, .5);
      cam([0, 1.25, 10.2], [0, 1.2, 0], 34);
      rotulo('Oye hasta cuatro', 'veces más lejos', lt - .05, RY);
    }
  });

  // ---------- 3 · dónde: estallidos por todos lados y no sabe de dónde vienen ----------
  escena('donde', {
    setup() { this.c = calle(); this.d = perro([0, .02, .5], .68);
      this.qs = [[-.78, 1.35], [.8, 1.45]].map(([x, y], i) => { const q = PM.pregunta([x, y, .8], .75, i ? 0xffc83d : 0xff8a5b); return q; });
      this.ks = []; },
    update(lt, c) {
      const t = tw(lt), d = this.d, tdo = c.w('dónde') - .5, tv = c.w('viene') - .45, te = c.w('estallido') - .45, ten = c.w('encima') - .5;
      if (!this.ks.length) this.ks = [cohete([-1.0, .5, -.4], tdo, { alto: 1.35, r: .42 }), cohete([1.0, .5, -.4], tv, { alto: 1.2, r: .4, color: 0x3dd6ff }),
        cohete([-.65, .5, -.6], te, { alto: 1.55, r: .38, color: 0xffc83d }), cohete([.1, .9, -.9], ten, { alto: 1.25, r: .55, color: 0x2ec4a6 })];
      this.c.update(t); this.ks.forEach(k => boom(c, k, t));
      // voltea hacia el último estallido
      const ult = this.ks.filter(k => t > k.t0 + k.tEst).pop(), lado = ult ? Math.sign(ult.position.x) || 0 : 0;
      vivo(d, t, .45 + (ult ? .55 : 0), .2); A.ladea(d, lado ? .5 : 0, lado);
      this.qs.forEach((q, i) => { q.scale.setScalar(pop(t, [this.ks[0], this.ks[1]][i].t0 + .6, .35)); q.rotation.z = Math.sin(t * 3 + i) * .15; });
      // al final se agacha: el siguiente podría caerle encima
      const ka = ease(cl((t - ten - .6) / .4)); d.scale.y = d.es * (1 - .14 * ka); d.head.position.y = 1.05 - .12 * ka;
      cam([0, 1.25, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.2, 0], 34);
      rotulo('No sabe de dónde', 'viene cada estallido', lt - .05, RY);
    }
  });

  // ---------- 4 · mitad: casi la mitad de los perros se asustan ----------
  escena('mitad', {
    setup() { this.c = calle();
      this.ds = [-1.04, -.35, .35, 1.04].map((x, i) => { const d = perro([x, .02, .5 + (i % 2) * .1], .44); d.scale.setScalar(.001); return d; });
      this.ban = group([-.88, 2.12, .8]); PM.pz(F.rect(.72, .44, .03), 0x2a3f9a, [0, 0, 0], this.ban, { tinta: .014, papel: .04 });
      for (const r of [.55, -.55]) { PM.det(F.rect(.92, .1, 0), 0xffffff, [0, 0, .016], this.ban, r); PM.det(F.rect(.92, .04, 0), 0xe63946, [0, 0, .02], this.ban, r); }
      PM.det(F.rect(.72, .14, 0), 0xffffff, [0, 0, .024], this.ban); PM.det(F.rect(.18, .44, 0), 0xffffff, [0, 0, .026], this.ban);
      PM.det(F.rect(.72, .08, 0), 0xe63946, [0, 0, .03], this.ban); PM.det(F.rect(.1, .44, 0), 0xe63946, [0, 0, .032], this.ban);
      this.L = cartel([.5, 2.12, .8], 'CASI LA MITAD', 0xff6b5b, '#a02a20', 1.45, .44); this.ks = []; },
    update(lt, c) {
      const t = tw(lt), tm = c.w('mitad') - .15, tr = c.w('Reino') - .1, ta = c.w('asustan') - .5;
      if (!this.ks.length) this.ks = [cohete([-.4, .9, -1.6], ta, { alto: 1.2, r: .45 }), cohete([.6, .9, -1.6], ta + .5, { alto: 1.05, r: .4, color: 0xffc83d })];
      this.c.update(t); this.ks.forEach(k => boom(c, k, t));
      this.ds.forEach((d, i) => { const ti = i * .22; d.scale.set(d.es * pop(t, ti, .35), d.es * pop(t, ti, .35), d.es * .2);
        const asustado = i === 1 || i === 2; vivo(d, t, asustado ? ease(cl((t - tm) / .4)) : 0, i * .8); if (i > 0) c.ev('pop', ti, .35); });
      this.ban.scale.setScalar(pop(t, tr, .35)); this.ban.rotation.z = Math.sin(t * 2.5) * .04; if (t > tr) c.ev('pop', tr, .5);
      this.L.scale.setScalar(pop(t, tm, .35)); this.L.rotation.z = Math.sin(t * 2.2 + 1) * .03; if (t > tm) c.ev('ding', tm, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      rotulo('Casi la mitad', 'de los perros', lt - .05, RY);
    }
  });

  // ---------- 5 · mito: consolarlo NO lo malcría; si te busca, abrázalo ----------
  escena('mito', {
    setup() { this.c = cuartoNoche({ ventana: [.95, 1.85], vw: .8, vh: .7, cuadro: [-1.05, 1.95, -2.6] });
      this.d = perro([-.42, .02, .45], .56); this.p = prota([.5, .02, .3], .62);
      this.k = cohete([.95, 1.45, -2.42], .2, { alto: .5, r: .26, n: 12, sube: .45 });
      this.L1 = cartel([0, 2.2, .8], 'LO VUELVES MIEDOSO', 0x8a93a3, '#3a4254', 2.1, .46); this.x = PM.marca([.95, 2.25, .9], false, .8);
      this.L2 = cartel([0, 2.2, .85], 'ES MIEDO, NO MAÑA', 0x2ec4a6, '#11695a', 2.1, .46);
      this.cor = PM.pz(F.corazon(.5), 0xff5b7a, [-.12, 1.45, .9], null, { tinta: .014, papel: .04 }); },
    update(lt, c) {
      const t = tw(lt), d = this.d, p = this.p, tco = c.w('consolarlo') - .1, tmi = c.w('miedoso') - .05, tab = c.w('abrázalo') - .3, tem = c.w('emoción') - .3;
      boom(c, this.k, t);
      const ka = ease(cl((t - tab) / .6));
      // prota se acerca y lo abraza; el susto baja
      p.position.x = lerp(.5, .1, ka); p.rotation.z = .12 * ka; A.parpadea(p, t + .9, .4); if (ka < .05) respira(p, t);
      const b = p.brazos[0]; b.rotation.z = b.r0 - 1.25 * ka + Math.sin(t * 3) * .04 * ka; p.boca(ka > .5 ? 'feliz' : 'abierta'); A.preocupa(p, ka > .5 ? 0 : .4); if (ka < .05) habla(p, t);
      d.x0 = lerp(-.42, -.3, ka); vivo(d, t, lerp(.9, .15, ease(cl((t - tab - .5) / 1.2))), .5);
      // letreros: "lo vuelves miedoso" tachado → "es miedo, no maña"
      const fuera1 = ease(cl((t - tab + .1) / .3)); this.L1.scale.setScalar(pop(t, tco, .35) * Math.max(.001, 1 - fuera1)); this.x.scale.setScalar(pop(t, tmi, .3) * .8 * Math.max(.001, 1 - fuera1));
      this.L1.rotation.z = Math.sin(t * 2) * .03; if (t > tco) c.ev('pop', tco, .5); if (t > tmi) c.ev('click', tmi, .7);
      this.cor.scale.setScalar(pop(t, tab + .4, .4) * (1 + .08 * Math.sin(t * 7)) * Math.max(.001, 1 - ease(cl((t - tem + .2) / .3)))); this.cor.position.y = 1.45 + Math.sin(t * 2) * .04;
      this.L2.scale.setScalar(pop(t, tem, .35)); this.L2.rotation.z = Math.sin(t * 2 + 1) * .03; if (t > tem) c.ev('ding', tem, .5);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 6)))], [0, 1.15, 0], 34);
      rotulo('Consolarlo', 'no lo vuelve miedoso', lt - .05, RY);
    }
  });

  // ---------- 6 · truco: rincón con música, y cuando truene, juego y premios ----------
  escena('truco', {
    setup() { this.c = cuartoNoche({ ventana: [.15, 1.95], vw: .8, vh: .62, cuadro: [-1.05, 2.0, -2.6] });
      // rincón: cojín con cobija + bocina con notas
      this.rin = group([-.72, 0, .2]); PM.pz(F.rect(1.1, .26, .12), 0x2ec4a6, [0, .13, 0], this.rin, { tinta: .016, papel: .05 });
      PM.pz(F.rect(.7, .2, .08), 0xff8a3d, [.12, .3, .02], this.rin, { tinta: .014, papel: .04 }); for (const x of [-.05, .12, .29]) PM.det(F.rect(.03, .2, 0), 0xffb07a, [x, .3, .04], this.rin);
      this.boc = group([-1.2, .02, .3]); PM.pz(F.rect(.34, .56, .05), 0x3a3f5a, [0, .28, 0], this.boc, { tinta: .016, papel: .05 });
      this.cono = PM.pz(F.circ(.12), 0x1e2235, [0, .38, .02], this.boc, { tinta: .012, papel: .03 }); PM.det(F.circ(.05), 0x8a93a3, [0, .14, .02], this.boc);
      this.nt = PM.notas({ n: 4, x: -1.2, y: .72, ancho: .22, alto: .85 });
      this.d = perro([-.65, .3, .45], .5); this.p = prota([.62, .02, .3], .6);
      this.pel = PM.pelota([.62, .9, .7], .1); this.hue = group([-.62, 1.32, .8]);
      PM.pz(F.rect(.28, .07, .035), 0xfff2d0, [0, 0, 0], this.hue, { tinta: .012, papel: .03 }); for (const sx of [-1, 1]) for (const sy of [-1, 1]) PM.pz(F.circ(.05), 0xfff2d0, [sx * .14, sy * .04, 0], this.hue, { tinta: .012, papel: .03 });
      // miedómetro
      this.med = group([1.22, .25, .7]); PM.pz(F.rect(.3, 1.2, .15), 0xffffff, [0, .6, 0], this.med, { tinta: .016, papel: .05 });
      this.fill = group([0, .06, .02], this.med); const fm = PM.pz(F.rect(.2, 1.08, .08), 0xff5b4d, [0, .54, 0], this.fill, { tinta: false, papel: false });
      this.fm = fm.children[0].material = fm.children[0].material.clone();
      this.ml = cartel([0, 1.45, .02], 'MIEDO', 0xff5b4d, '#a02a20', .62, .28, this.med); this.ks = []; },
    update(lt, c) {
      const t = tw(lt), d = this.d, p = this.p, tri = c.w('rincón') - .2, tmu = c.w('música') - .2, ttr = c.w('truene') - .35, tju = c.w('juega') - .15, tpr = c.w('premios') - .2, tba = c.w('baja') - .2;
      if (!this.ks.length) this.ks = [cohete([.15, 1.45, -2.42], ttr - .45, { alto: .5, r: .26, n: 12, sube: .45 })];
      this.ks.forEach(k => boom(c, k, t));
      this.rin.scale.setScalar(pop(t, tri, .35)); d.scale.set(d.es * pop(t, tri + .15, .35), d.es * pop(t, tri + .15, .35), d.es * .2); if (t > tri) c.ev('pop', tri, .5);
      this.boc.scale.setScalar(pop(t, tmu, .35)); this.cono.scale.setScalar(1 + (t > tmu ? .12 * Math.abs(Math.sin(t * 9)) : 0)); this.nt.update(t, t > tmu + .2 ? 1 : 0); if (t > tmu) c.ev('pop', tmu, .5);
      // susto al tronar, luego juego: la pelota vuela del prota al perro
      const kj = cl((t - tju) / .7), sus = t > ttr && t < tju + .3 ? 1 : 0;
      vivo(d, t, sus * .9, .3, .3); if (t > tju + .3) { A.cola(d, t, 16, .45, 0); A.ladea(d, .25 * Math.sin(t * 4), 1); }
      this.pel.visible = t > tju - .4; this.pel.position.set(lerp(.4, -.2, kj), .95 + Math.sin(kj * Math.PI) * .6 - kj * .5, .7); this.pel.rota(t);
      if (kj >= 1) this.pel.position.set(-.2 + Math.sin(t * 5) * .04, .45 + Math.abs(Math.sin(t * 6)) * .08, .7);
      const b = p.brazos[1]; b.rotation.z = b.r0 + (t > tju - .4 && t < tju + .2 ? 2.2 : 0); A.parpadea(p, t + 1.4, .4); respira(p, t); p.boca(t > tju ? 'feliz' : 'abierta'); if (t < tju) habla(p, t);
      this.hue.scale.setScalar(pop(t, tpr, .35)); this.hue.rotation.z = Math.sin(t * 4) * .2; if (t > tpr) c.ev('pop', tpr, .5);
      // miedómetro: sube con el cohete, baja muchísimo con el juego
      const niv = t < ttr ? .55 : t < tju ? lerp(.55, .92, ease(cl((t - ttr) / .3))) : lerp(.92, .12, ease(cl((t - tba) / 1.0)));
      this.fill.scale.y = Math.max(.001, niv); this.fm.color.setHex(niv > .5 ? 0xff5b4d : niv > .3 ? 0xffc83d : 0x2ec4a6); this.med.scale.setScalar(pop(t, .1, .35));
      if (t > tba) c.ev('ding', tba + .6, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      rotulo('Rincón con música', 'y juego al tronar', lt - .05, RY);
    }
  });

  // ---------- 7 · remate: ¿se esconde o ni se inmuta? ----------
  escena('remate', {
    setup() { this.c = cuartoNoche({ sinVentana: true, cuadro: [-1.05, 2.0, -2.6] }); this.p = prota([.2, .02, .45], .72); this.d = perro([-.95, .02, .6], .4);
      this.ls = [[0, 'SE ESCONDE', 0x7b5cff, '#4a2aa0'], [1, 'NI SE INMUTA', 0x2ec4a6, '#11695a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('esconde') - .2, tb = c.w('inmuta') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : .2);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      // el perrito: primero asustado, luego tranquilo moviendo la cola
      vivo(this.d, t, t > ta && t < tb ? 1 : 0, .7);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Se esconde o', 'ni se inmuta?', lt - .05, RY);
    }
  });
  P.cierre();
}
