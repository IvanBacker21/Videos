// Short 30-dic 21:30 (LARGO ~36 s + cierre) · CARTULINA CHIBI · ¿Por qué la sidra hace ¡PUM! al destaparla?
// El CO2 va disuelto a presión (varias veces la de una llanta de coche); al quitar el corcho sale más rápido que el sonido y forma
// ondas de choque en diamante, como el escape de un cohete; al expandirse se enfría unos 80 °C y condensa/congela el vapor: la nubecita.
// Mito: la cuchara en el cuello no conserva el gas (catas a ciegas, Richard Zare / Comité Champagne); sirve un tapón hermético y el frío.
// Fuentes: Physics World, AIP Inside Science, AIP Publishing (Physics of Fluids), Live Science, Decanter, Maldita Ciencia, Directo al Paladar.
// Pieza nueva: PM.botellaSidra (botella con corcho que sale volando, chorro con diamantes de choque, nubecita fría, cuchara y tapón hermético).
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, PIEL = 0xe8b48c;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, parent = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, parent);
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const alza = (p, i, k, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * k + Math.sin(t * 3 + f) * .04; };
  const mano = (p, i) => group([0, -.55, .12], p.brazos[i]);
  const cuarto = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // manómetro de cartulina (carátula con zonas verde/amarilla/roja y aguja): g.set(k 0..1)
  const manometro = (pos, r = .3, col = AZ, parent = null) => { const g = group(pos, parent);
    PM.pz(F.circ(r * 1.14), col, [0, 0, 0], g, { tinta: .014, papel: .05 }); PM.pz(F.circ(r), 0xffffff, [0, 0, .02], g, { tinta: .01, papel: .04 });
    PM.det(F.arco(r * .8, r * .16, Math.PI * .6, Math.PI * 1.0), VE, [0, 0, .03], g); PM.det(F.arco(r * .8, r * .16, Math.PI * .33, Math.PI * .6), AM, [0, 0, .03], g); PM.det(F.arco(r * .8, r * .16, 0, Math.PI * .33), RO, [0, 0, .03], g);
    const ag = group([0, 0, .05], g); PM.det(F.poly([[-r * .06, 0], [r * .06, 0], [0, r * .78]]), 0x1f1b2e, [0, 0, 0], ag); PM.det(F.circ(r * .1), 0x1f1b2e, [0, 0, .06], g);
    g.set = k => { ag.rotation.z = Math.PI / 2 - cl(k) * Math.PI; }; g.set(0); return g; };
  // llanta de coche de frente (centro en pos)
  const llanta = (pos, r = .5, parent = null) => { const g = group(pos, parent);
    PM.pz(F.circ(r), 0x2b2f4a, [0, 0, 0], g, { tinta: .016, papel: .05 }); PM.pz(F.circ(r * .5), 0xdfe3ea, [0, 0, .02], g, { tinta: .012, papel: false });
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; PM.det(F.circ(r * .06), 0x8a90a6, [Math.sin(a) * r * .3, Math.cos(a) * r * .3, .04], g); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; PM.det(F.rect(r * .06, r * .16), 0x1a1d30, [Math.sin(a) * r * .9, Math.cos(a) * r * .9, .02], g, -a); }
    return g; };
  // cohete espacial de cartulina (base en pos) con escape de diamantes de choque: g.update(t, k)
  const coheteEsp = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.poly([[-.2, .0], [-.42, -.2], [-.2, .25]]), RO, [0, 0, -.01], g, { tinta: .012, papel: .04 }); PM.pz(F.poly([[.2, .0], [.42, -.2], [.2, .25]]), RO, [0, 0, -.01], g, { tinta: .012, papel: .04 });
    PM.pz(F.rect(.4, 1.0, .12), 0xf4f6fb, [0, .45, 0], g, { tinta: .014, papel: .05 }); PM.pz(F.poly([[-.2, .94], [.2, .94], [0, 1.3]]), RO, [0, 0, .01], g, { tinta: .012, papel: .04 });
    PM.pz(F.circ(.11), AZ, [0, .62, .02], g, { tinta: .01, papel: .03 }); PM.det(F.circ(.04), 0xffffff, [-.04, .66, .04], g);
    const fx = group([0, -.02, .03], g); PM.det(F.poly([[-.14, 0], [.14, 0], [.3, -1.0], [-.3, -1.0]]), 0xffb02e, [0, 0, 0], fx);
    const ds = [0, 1, 2].map(i => { const d = group([0, -.18 - i * .27, .01], fx), w = .1 + i * .03; PM.det(F.poly([[0, -.1], [w, 0], [0, .1], [-w, 0]]), 0xffffff, [0, 0, 0], d); return d; });
    g.update = (t, k) => { fx.visible = k > .01; fx.scale.set(1 + Math.sin(t * 30) * .05, Math.max(.001, k), 1); ds.forEach((d, i) => d.scale.setScalar(1 + Math.sin(t * 28 + i * 2) * .12)); }; g.update(0, 0); return g; };
  // copa de sidra (base en el origen)
  const copa = (pos, parent = null, s = 1) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.rect(.18, .03, .01), 0xe8f4ff, [0, 0, 0], g, { tinta: .008, papel: false }); PM.pz(F.rect(.03, .2, .01), 0xe8f4ff, [0, .1, 0], g, { tinta: .008, papel: false });
    PM.pz(F.poly([[-.11, .2], [.11, .2], [.13, .46], [-.13, .46]]), 0xe8f4ff, [0, 0, 0], g, { tinta: .01, papel: false });
    PM.det(F.poly([[-.1, .22], [.1, .22], [.115, .4], [-.115, .4]]), 0xffd35c, [0, 0, .012], g);
    for (const [x, y] of [[-.03, .3], [.04, .35], [0, .26]]) PM.det(F.circ(.012), 0xffffff, [x, y, .02], g); return g; };
  // antifaz para prueba a ciegas
  const antifaz = (p) => { const g = group([0, -.02, .1], p.head); PM.pz(F.rect(1.0, .2, .08), 0x2b2f4a, [0, 0, 0], g, { tinta: .012, papel: .04 }); PM.det(F.rect(.9, .03, 0), 0x4a5070, [0, .05, .02], g); return g; };

  // ---------- 1 · gancho: quita el alambrito y ¡PUM! el corcho sale disparado ----------
  escena('gancho', {
    setup() { cuarto();
      this.p = prota([-.5, .02, .35], .64); PM.gorroFiesta(this.p, { color: AZ });
      this.me = PM.mesaCena([0, 0, .8], { w: 3.0, alto: .5 });
      this.b = PM.botellaSidra([.32, .5, .9], { h: 1.0, alto: 3.6, deriva: .4 });
      copa([.9, .5, .85], null, .9); copa([-1.15, .5, .85], null, .9);
      this.cf = PM.confeti({ n: 16, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 }); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('disparada') - .1, tp = c.w('pum') - .08;
      const p = this.p, b = this.b; A.parpadea(p, t, .9);
      const kv = ease(cl((t - tp) / .75));
      b.update(t, { burb: 1, bozal: cl((t - tq) / .35), tiembla: t > tq && t < tp ? 1 : 0, vuela: kv, escapa: t > tp ? Math.max(0, 1 - (t - tp) * .8) : 0, nube: t > tp ? Math.max(0, .7 - (t - tp) * .5) : 0 });
      if (t > tq) c.ev('pop', tq, .15); if (t > tp) c.ev('pop', tp, .6); if (t > tp) c.ev('whoosh', tp + .05, .3);
      if (t < tp) { respira(p, t); habla(p, t); p.boca('feliz'); alza(p, 1, 1.25 + Math.sin(t * 9) * .08, t); alza(p, 0, .35, t, 1); A.preocupa(p, 0); }
      else { const k = t - tp; p.position.y = .02 + Math.max(0, Math.sin(Math.min(k, .5) / .5 * Math.PI)) * .25; p.boca('abierta'); A.preocupa(p, .7);
        alza(p, 0, 2.6 + Math.sin(t * 9) * .1, t); alza(p, 1, 2.6 + Math.sin(t * 9 + 1) * .1, t, 1); p.head.rotation.z = p.head.r0 + Math.sin(t * 12) * .05 * Math.max(0, 1 - k); }
      this.cf.lluvia(t, cl((t - tp - .1) / .4));
      cam([0, 1.2, lerp(10.7, 10.0, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué hace ¡PUM!?', 'la sidra de Año Nuevo', lt - .05, RY);
    }
  });

  // ---------- 2 · más presión que una llanta (dos manómetros) ----------
  escena('presion', {
    setup() { dia();
      this.b = PM.botellaSidra([-.62, 0, .3], { h: 1.25 });
      PM.det(F.rect(.05, .3), 0x8a90a6, [-.62, 1.33, .25]);
      this.m1 = manometro([-.62, 1.72, .35], .3, RO);
      this.ll = llanta([.68, .5, .3], .5);
      PM.det(F.rect(.05, .3), 0x8a90a6, [.68, 1.12, .25]);
      this.m2 = manometro([.68, 1.5, .35], .26, AZ);
      this.L = cartel([0, 2.32, .9], 'MÁS PRESIÓN\nQUE UNA LLANTA', RO, '#c62828', 1.6, .5); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('gas') - .1, tp = c.w('presión') - .1, tl = c.w('llanta') - .1;
      this.b.update(t, { burb: cl((t - tg) / .5), tiembla: t > tp ? .5 : 0 });
      this.m1.set(lerp(.05, .9, ease(cl((t - tg) / .9))) + (t > tg + .9 ? Math.sin(t * 25) * .02 : 0)); this.m1.rotation.z = t > tp ? Math.sin(t * 20) * .03 : 0;
      this.m2.set(lerp(.05, .3, ease(cl((t - tl) / .6)))); this.ll.rotation.z = -t * .4;
      this.L.scale.setScalar(pop(t, tp)); this.L.rotation.z = Math.sin(t * 2.5) * .03; if (t > tp) c.ev('ding', tp, .3); if (t > tl) c.ev('pop', tl, .25);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.7)))], [0, 1.15, 0], 34);
      rotulo('Más presión que una llanta', 'el gas va bien apretado', lt - .05, RY);
    }
  });

  // ---------- 3 · gas disuelto: burbujitas chibi apretadas empujando el corcho ----------
  escena('disuelto', {
    setup() { dia();
      this.b = PM.botellaSidra([-.25, -.6, .2], { h: 2.6 });
      const pts = [[-.5, -.3], [-.3, -.35], [-.1, -.32], [0, -.1], [-.4, -.1], [-.2, -.05], [-.5, .15], [-.3, .18], [-.05, .15], [-.38, .42], [-.12, .44], [-.25, .66]];
      this.bs = pts.map(([x, y], i) => { const q = PM.burbujaAire([x, y, .45], { r: .1 }); q.x0 = x; q.y0 = y; q.i = i; return q; });
      this.L = cartel([.25, 2.38, .9], 'GAS DISUELTO', AZ, '#1f4fbf', 1.4, .36); this.L.scale.setScalar(.001);
      this.L2 = cartel([.85, .55, .9], 'APRETADITO', VE, '#0d6b58', .95, .32); this.L2.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), td = c.w('disuelto') - .1, ta = c.w('apretadito') - .1, te = c.w('esperando') - .1;
      const ke = ease(cl((t - te) / 1.2));
      this.b.update(t, { burb: 1, tiembla: .3 + ke * .9 });
      this.bs.forEach(q => { const s = 1 + Math.sin(t * 6 + q.i) * .07; q.scale.set(s * (t > ta ? .88 : 1), (2 - s) * (t > ta ? 1.08 : 1), 1);
        q.position.set(q.x0 + Math.sin(t * 3 + q.i * 1.7) * .02, q.y0 + ke * .12 * (1 - q.y0 * .3) + Math.sin(t * 4 + q.i) * .015, .45);
        A.parpadea(q, t, q.i * .37); q.head.rotation.z = Math.sin(t * 5 + q.i) * .15; });
      this.L.scale.setScalar(pop(t, td)); if (t > td) c.ev('pop', td, .25);
      this.L2.scale.setScalar(pop(t, ta)); this.L2.rotation.z = Math.sin(t * 3) * .05; if (t > ta) c.ev('ding', ta, .3);
      cam([0, 1.2, lerp(10.5, 10.0, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('Gas disuelto', 'esperando salir', lt - .05, RY);
    }
  });

  // ---------- 4 · sorpresa: más rápido que el sonido (diamantes de choque, como cohete) + nunca apuntes a nadie ----------
  escena('supersonico', {
    setup() { dia();
      this.A = group([0, 0, 0]);
      this.b = PM.botellaSidra([-.62, 0, .3], { h: 1.15, alto: 4 }, this.A);
      this.co = coheteEsp([.72, .2, .1], .7, this.A);
      this.L = cartel([.45, 2.32, .9], 'MÁS RÁPIDO\nQUE EL SONIDO', AM, '#8a5a00', 1.5, .5, this.A); this.L.scale.setScalar(.001);
      this.Lc = cartel([.72, -.28, .9], 'COMO UN COHETE', AZ, '#1f4fbf', 1.3, .32, this.A); this.Lc.scale.setScalar(.001);
      this.B = group([0, 0, 0]); this.B.visible = false;
      PM.pz(F.rect(30, 30, 0), PARED, [0, 8, -3.9], this.B, { tinta: false, papel: false }); PM.pz(F.rect(30, 1.4, 0), 0xd9a77a, [0, -.7, -3.8], this.B, { tinta: false, papel: false });
      this.p = prota([-.55, .02, .4], .62); this.B.add(this.p); this.p.position.set(-.55, .02, .4); PM.gorroFiesta(this.p, { color: AM });
      this.q = PM.chibi([.85, .02, .3], { boca: 'abierta', escala: .55, ropa: RO }); this.B.add(this.q); this.q.position.set(.85, .02, .3);
      this.piv = mano(this.p, 1); this.b2 = PM.botellaSidra([0, -.25, .05], { h: .72 }, this.piv);
      this.N = cartel([0, 2.32, .95], 'NUNCA APUNTES\nA NADIE', RO, '#c62828', 1.55, .5, this.B); this.N.scale.setScalar(.001);
      this.x = PM.marca([.95, 2.38, 1.0], false, .55); this.B.add(this.x); this.x.position.set(.95, 2.38, 1.0);
      this.ok = PM.marca([-.12, 1.95, 1.0], true, .4); this.B.add(this.ok); this.ok.position.set(-.12, 1.95, 1.0); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('corcho') - .15, tr = c.w('rápido') - .1, tc = c.w('cohete') - .2, tB = c.w('por') - .15, tn = c.w('nunca') - .1, ta = c.w('apuntes') + .1, tz = c.w('nadie') - .1;
      const B = t > tB; this.A.visible = !B; this.B.visible = B;
      if (!B) {
        const kv = ease(cl((t - tq) / .35));
        this.b.update(t, { burb: 1, bozal: 1, vuela: kv, chorro: t > tq ? Math.min(1, (t - tq) / .15) * (t > tB - .6 ? Math.max(0, 1 - (t - tB + .6) / .5) : 1) : 0, tiembla: t < tq ? .8 : 0 });
        if (t > tq) c.ev('pop', tq, .6); if (t > tq) c.ev('whoosh', tq + .02, .3);
        this.L.scale.setScalar(pop(t, tr)); this.L.rotation.z = Math.sin(t * 2.5) * .03; if (t > tr) c.ev('impact', tr, .3);
        const kc = ease(cl((t - tc) / .9)); this.co.position.y = .2 + kc * .35 + (t > tc ? Math.sin(t * 40) * .008 : 0); this.co.update(t, cl((t - tc + .3) / .3));
        this.Lc.scale.setScalar(pop(t, tc + .1)); if (t > tc) c.ev('whoosh', tc, .3);
        cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
        rotulo('Más rápido que el sonido', 'como el escape de un cohete', lt - .05, RY);
      } else {
        const p = this.p, q = this.q; A.parpadea(p, t, 1.1); A.parpadea(q, t, .3); respira(p, t);
        // la botella apunta al amigo y luego gira hacia el techo
        const kg = ease(cl((t - ta) / .6)), ang = lerp(-1.35, -.05, kg);
        alza(p, 1, lerp(1.45, 2.3, kg), t); alza(p, 0, .35, t, 1); this.piv.rotation.z = -(p.brazos[1].rotation.z) + ang;
        this.b2.update(t, { burb: 1 }); habla(p, t); p.boca(t > tn && t < ta ? 'apretada' : 'feliz'); A.preocupa(p, t > tn && t < ta ? .4 : 0);
        const asust = t < ta + .3; q.boca(asust ? 'abierta' : 'feliz'); A.preocupa(q, asust ? .8 : 0); q.position.y = .02 + (asust ? Math.abs(Math.sin(t * 14)) * .02 : Math.abs(Math.sin(t * 2.6)) * .02);
        alza(q, 0, asust ? 2.5 : .4, t, 2); alza(q, 1, asust ? 2.5 : .4, t, 3); A.ladea(q, asust ? .2 : 0, 1);
        this.N.scale.setScalar(pop(t, tn)); this.x.scale.setScalar(.55 * pop(t, tn + .15)); if (t > tn) c.ev('impact', tn, .3);
        this.ok.scale.setScalar(.4 * pop(t, ta + .6)); if (t > ta + .6) c.ev('ding', ta + .6, .3);
        cam([0, 1.2, lerp(10.4, 10.0, ease(cl((t - tB) / 2.8)))], [0, 1.15, 0], 34);
        rotulo('Nunca apuntes el corcho', 'siempre hacia el techo', lt - .05, RY);
      }
    }
  });

  // ---------- 5 · la nubecita: el gas se enfría ~80 °C y congela el vapor ----------
  escena('nube', {
    setup() { dia();
      this.b = PM.botellaSidra([-.3, -1.05, .2], { h: 2.4 }); this.b.corcho.visible = false;
      this.te = PM.termometro([.92, .05, .4], { h: 1.45, color: 0xff4d5e }); { const m = this.te.col.children[0].children[0]; m.material = m.material.clone(); }
      this.p = prota([-1.05, .02, .6], .45, { boca: 'abierta' });
      this.L = cartel([.25, 2.38, .9], '¡SE ENFRÍA UNOS 80 °C!', AZ, '#1f4fbf', 1.85, .36); this.L.scale.setScalar(.001);
      this.L2 = cartel([-.95, 1.62, .9], 'HIELITOS', AZ, '#1f4fbf', .8, .28); this.L2.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nubecita') - .2, tx = c.w('expande') - .1, tf = c.w('enfría') - .1, to = c.w('ochenta') - .1, tg = c.w('congela') - .1;
      const kn = cl((t - tn) / .5) * .55 + ease(cl((t - tx) / .8)) * .45;
      this.b.update(t, { burb: 1, nube: kn, copos: ease(cl((t - tg) / .6)) });
      if (t > tn) c.ev('whoosh', tn, .25);
      const kf = ease(cl((t - tf) / .9)); this.te.nivel(lerp(.75, .1, kf)); this.te.rotation.z = t > tf && t < tf + 1 ? Math.sin(t * 30) * .03 : 0;
      this.te.col.children[0].children[0].material.color.setHex(kf > .5 ? 0x3d9bff : 0xff4d5e);
      this.L.scale.setScalar(pop(t, to)); if (t > to) c.ev('ding', to, .3);
      this.L2.scale.setScalar(pop(t, tg + .2)); if (t > tg) c.ev('pop', tg + .2, .25);
      const p = this.p; A.parpadea(p, t, .6); respira(p, t); p.boca(t > tf ? 'abierta' : 'feliz'); A.preocupa(p, t > tg ? .35 : 0);
      alza(p, 1, t > tx ? 2.0 + Math.sin(t * 4) * .1 : .4, t); alza(p, 0, .35, t, 1); p.head.rotation.z = p.head.r0 - .1 + Math.sin(t * 2) * .04;
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5.9)))], [0, 1.15, 0], 34);
      rotulo('La nubecita', 'el gas se enfría de golpe', lt - .05, RY);
    }
  });

  // ---------- 6 · mito de la cuchara + prueba a ciegas ----------
  escena('cuchara', {
    setup() { dia();
      this.A = group([0, 0, 0]);
      this.b = PM.botellaSidra([-.45, 0, .3], { h: 1.6 }, this.A); this.b.corcho.visible = false; this.b.cuchara(1);
      this.x = PM.marca([.72, 1.45, .8], false, 1.5, this.A);
      this.M = cartel([.72, 2.32, .9], 'MITO', RO, '#c62828', 1.0, .42, this.A); this.M.scale.setScalar(.001);
      this.Lb = cartel([-.45, -.28, .9], 'EL GAS SE VA IGUAL', AM, '#8a5a00', 1.6, .32, this.A); this.Lb.scale.setScalar(.001);
      this.B = group([0, 0, 0]); this.B.visible = false;
      PM.pz(F.rect(30, 30, 0), PARED, [0, 8, -3.9], this.B, { tinta: false, papel: false }); PM.pz(F.rect(30, 1.4, 0), 0xd9a77a, [0, -.7, -3.8], this.B, { tinta: false, papel: false });
      this.ch = [[-.62, VE], [.62, MO]].map(([x, ropa], i) => { const q = PM.chibi([x, .02, .4], { boca: 'feliz', escala: .6, ropa }); this.B.add(q); q.position.set(x, .02, .4);
        antifaz(q); q.co = copa([0, -.1, .05], mano(q, i ? 0 : 1), 1.1); return q; });
      this.C = cartel([0, 2.32, .9], 'PRUEBA A CIEGAS', AZ, '#1f4fbf', 1.6, .38, this.B); this.C.scale.setScalar(.001);
      this.D = cartel([0, -.28, .9], 'NADIE NOTÓ DIFERENCIA', VE, '#0d6b58', 1.9, .32, this.B); this.D.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('mito') + .05, tb = c.w('burbujas') - .2, tB = c.w('pruebas') - .2, tci = c.w('ciegas') - .2, tn = c.w('nadie') - .1;
      const B = t > tB; this.A.visible = !B; this.B.visible = B; if (B) c.ev('whoosh', tB, .25);
      if (!B) {
        this.b.update(t, { burb: 1, escapa: cl((t - .3) / .4) });
        this.x.scale.setScalar(1.5 * pop(t, tm)); this.x.rotation.z = Math.sin(t * 3) * .06; if (t > tm) c.ev('impact', tm, .3);
        this.M.scale.setScalar(pop(t, tm + .15)); this.Lb.scale.setScalar(pop(t, tb)); if (t > tb) c.ev('pop', tb, .25);
        cam([0, 1.2, lerp(10.5, 10.0, ease(cl(lt / 3.3)))], [0, 1.15, 0], 34);
        rotulo('Mito: la cuchara', 'no guarda las burbujas', lt - .05, RY);
      } else {
        this.ch.forEach((q, i) => { const ib = i ? 0 : 1, s = i ? -1 : 1; A.parpadea(q, t, i * .7); respira(q, t, .02, i);
          const bebe = t < tn; const kb = bebe ? .5 + .5 * Math.sin((t - tB) * 4 + i * 1.5) : 0;
          if (bebe) { alza(q, ib, 1.9 + kb * .5, t, i); alza(q, 1 - ib, .35, t, i + 1); q.boca(kb > .7 ? 'abierta' : 'feliz'); A.ladea(q, 0, s); A.preocupa(q, 0); }
          else { alza(q, ib, 1.55, t, i); alza(q, 1 - ib, 1.55, t, i + 1); q.boca('apretada'); A.ladea(q, .3 + .08 * Math.sin(t * 3 + i), s); A.preocupa(q, .45); q.position.y = .02 + Math.abs(Math.sin((t - tn) * 5)) * .02; }
          q.co.rotation.z = -(q.brazos[ib].rotation.z) + s * .05; });
        this.C.scale.setScalar(pop(t, tci)); if (t > tci) c.ev('pop', tci, .25);
        this.D.scale.setScalar(pop(t, tn)); if (t > tn) c.ev('ding', tn, .3);
        cam([0, 1.2, lerp(10.4, 10.0, ease(cl((t - tB) / 2.8)))], [0, 1.15, 0], 34);
        rotulo('Prueba a ciegas', 'nadie notó diferencia', lt - .05, RY);
      }
    }
  });

  // ---------- 7 · truco: tapón hermético y al refri ----------
  escena('truco', {
    setup() { const k = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); this.top = k.topY;
      this.r = PM.refri([.82, 0, -.4], { w: 1.0, h: 2.2 });
      this.b = PM.botellaSidra([-.3, k.topY, .25], { h: .9 }); this.b.corcho.visible = false;
      this.p = prota([-1.02, .02, .55], .52);
      this.L = cartel([-.5, 2.38, .9], 'TÁPALA BIEN', VE, '#0d6b58', 1.2, .36); this.L.scale.setScalar(.001);
      this.ok = PM.marca([.82, 2.4, .9], true, .7); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tápala') - .15, tm = c.w('métela') - .1, tr = c.w('refri') - .05;
      this.b.tapon(cl((t - tt) / .3)); if (t > tt + .3) c.ev('ding', tt + .3, .2);
      const ka = ease(cl((t - tm + .2) / .3)); this.r.abre(ka); this.r.frio(t, ka);
      const km = ease(cl((t - tm) / .55)); this.b.position.set(lerp(-.3, .82, km), lerp(this.top, 1.08, km) + Math.sin(km * Math.PI) * .35, lerp(.25, -.3, km)); this.b.scale.setScalar(lerp(1, .8, km));
      this.b.update(t, { burb: 1 }); if (t > tm) c.ev('whoosh', tm, .25);
      this.L.scale.setScalar(pop(t, tt)); this.ok.scale.setScalar(.7 * pop(t, tr)); if (t > tr) c.ev('pop', tr, .3);
      const p = this.p; A.parpadea(p, t, .4); respira(p, t); habla(p, t); p.boca('feliz');
      alza(p, 1, t > tr ? 2.4 + Math.sin(t * 6) * .1 : 1.2, t); alza(p, 0, .35, t, 1);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Lo que sí funciona', 'tapón y al refri', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿con ¡pum! o despacito? ----------
  escena('remate', {
    setup() { cuarto();
      this.p = prota([-.15, .02, .4], .7); PM.gorroFiesta(this.p, { color: AM });
      this.ls = [[0, '¡PUM!', RO, '#c62828'], [1, 'DESPACITO', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L;
        if (i === 0) { const ck = group([.5, .16, .05], L); PM.pz(F.rect(.1, .1, .02), 0xd9a868, [0, 0, 0], ck, { tinta: .008, papel: false }); PM.pz(F.elipse(.09, .05), 0xd9a868, [0, .06, .01], ck, { tinta: .008, papel: false });
          for (const [x, y] of [[-.1, -.1], [0, -.13], [.1, -.1]]) PM.det(F.rect(.02, .07), 0x1f1b2e, [x, y, 0], ck); ck.rotation.z = .4; }
        else { const mn = group([.5, .14, .05], L); PM.pz(F.elipse(.09, .075), PIEL, [0, 0, 0], mn, { tinta: .008, papel: false });
          for (let k = 0; k < 4; k++) PM.pz(F.rect(.03, .08, .015), PIEL, [-.05 + k * .033, .09, -.005], mn, { tinta: .006, papel: false }); }
        return h; });
      this.bt = PM.botellaSidra([1.12, .02, .1], { h: .8 }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('pum') - .2, tb = c.w('despacito') - .2;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .9 ? 'apretada' : 'abierta'); if (t < tb + .8) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      this.bt.update(t, { burb: 1, tiembla: .4 });
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.05, 1.15, 0], 34);
      rotulo('¿Pum o despacito?', '¿cómo la abren en tu casa?', lt - .05, RY);
    }
  });
  P.cierre();
}
