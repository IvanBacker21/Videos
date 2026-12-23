// Short 22-dic 21:30 (~39 s + cierre, LARGO) · CARTULINA CHIBI · ¿La cinta de los regalos puede soltar rayos X?
// La cinta adhesiva es "sensible a la presión": su pegamento es un líquido viscoelástico espesísimo que al apretarlo se mete en las rayitas
// de la superficie y se agarra con fuerzas de van der Waals (eléctricas pequeñitas), sin reacción química (3M). Al despegarla se separan
// cargas; Camara et al. (UCLA, Nature 2008) la desenrollaron en vacío y salieron destellos de rayos X que radiografiaron un dedo.
// Fuentes: Nature (nature07378), NPR, Physics World, MIT Technology Review, Scientific American. Pieza nueva: PM.superficieMicro.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-22-2130-cinta-rayos-x.json OUT ../ejemplos/2026-12-22-2130-cinta-rayos-x.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, tubo, capsula } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const fuera = (t, t0, d = .3) => Math.max(.001, 1 - ease(cl((t - t0) / d)));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, ROJO = 0xff5b7a, AZ = 0x5b8cff, MIEL = 0xffc24a, VX = 0x6dff8a, MO = 0x7b5cff;
  const osc = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();

  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const cientifico = (pos, es = .56, o = {}) => PM.chibi(pos, { ropa: 0xf4f7ff, pantalon: 0x4a5070, lentes: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const fondo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const mesa = (x = 0, w = 2.8, y = .42, z = .62) => { const m = group([x, 0, z]); PM.pz(F.rect(w, .12, .03), 0xc8864a, [0, y, 0], m, { tinta: .012, papel: .04 });
    for (const sx of [-1, 1]) PM.pz(F.rect(.09, y, .02), 0xa86a36, [sx * (w / 2 - .18), y / 2 - .02, -.03], m, { tinta: .01, papel: .03 });
    return m; };
  const regalo = (pos, s = 1, col = VE) => { const g = group(pos); g.scale.setScalar(s); PM.caja([0, 0, 0], .5, .4, col, g, { color2: AM });
    PM.pz(F.elipse(.1, .06), AM, [-.07, .24, .02], g, { tinta: .008, papel: .02 }); PM.pz(F.elipse(.1, .06), AM, [.07, .24, .02], g, { tinta: .008, papel: .02 }); return g; };
  // rollo de cinta con carita; g.tira = tira que se estira hacia +x (g.jala(L))
  const rolloCinta = (pos, s = 1, par = null) => { const g = group(pos, par); g.scale.setScalar(s);
    const tira = group([0, -.2, -.01], g); const tr = PM.pz(F.rect(1, .09, .01), 0xe6f1f6, [.5, 0, 0], tira, { tinta: .01, papel: .02 }); tira.scale.x = .001;
    PM.pz(F.circ(.24), 0xe6f1f6, [0, 0, 0], g, { tinta: .016, papel: .05 }); PM.det(F.arco(.2, .02, 2.2, 3.4), 0xffffff, [0, 0, .016], g);
    PM.pz(F.circ(.13), 0xc8a06a, [0, 0, .02], g, { tinta: .01, papel: .03 }); PM.det(F.circ(.085), 0xfff6e0, [0, 0, .036], g);
    g.ojos = [-1, 1].map(sx => { const o = PM.det(F.elipse(.022, .032), P.INK, [sx * .1, .13, .04], g); PM.det(F.circ(.008), 0xffffff, [-.006, .01, .002], o); return o; });
    PM.det(F.arco(.04, .014, Math.PI * 1.1, Math.PI * 1.9), 0x7a1f30, [0, .1, .04], g);
    g.jala = L => { tira.scale.x = Math.max(.001, L); }; g.parpadea = t => g.ojos.forEach(o => o.scale.y = (t * .8) % 2.7 < .12 ? .12 : 1); return g; };
  // rayitos verdes de rayos X que salen de un punto
  const rayosX = (pos, n = 9, par = null) => { const g = group(pos, par); g.r = [];
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, h = group([0, 0, 0], g); h.rotation.z = a; const r = PM.pz(F.rect(.28, .055, .02), VX, [.32, 0, 0], h, { tinta: .008, papel: false }); g.r.push(h); }
    g.update = (t, k) => { g.visible = k > .01; g.scale.setScalar(Math.max(.001, k)); g.r.forEach((h, i) => h.scale.setScalar(.75 + .35 * Math.abs(Math.sin(t * 9 + i * 1.3)))); g.rotation.z = t * .6; }; return g; };
  // dedo de cartulina (baja desde arriba, uña abajo al frente)
  const dedo = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); PM.pz(capsula(1.6, .46, .42), 0xe8b48c, [0, 1.6, 0], g, { tinta: .016, papel: .05 });
    PM.pz(F.rect(.28, .3, .1), 0xffe3ea, [0, .24, .02], g, { tinta: .01, papel: false }); PM.det(F.rect(.07, .14, .03), 0xffffff, [-.06, .28, .036], g);
    for (const y of [.68, .74]) PM.det(F.arco(.12, .016, Math.PI * .2, Math.PI * .8), osc(0xe8b48c, .75), [0, y, .02], g); return g; };
  // matraz de laboratorio con líquido verde
  const matraz = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.poly([[-.1, .5], [.1, .5], [.1, .22], [.36, -.32], [-.36, -.32], [-.1, .22]]), 0xe8f6ff, [0, 0, 0], g, { tinta: .016, papel: .04 });
    PM.det(F.poly([[-.2, -.02], [.2, -.02], [.33, -.29], [-.33, -.29]]), 0x6ad86a, [0, 0, .016], g); PM.det(F.rect(.26, .06, .02), 0xc8d8e8, [0, .5, .02], g);
    g.burb = [0, 1, 2].map(i => PM.det(F.circ(.035), 0xffffff, [-.1 + i * .1, -.15, .03], g)); g.update = t => g.burb.forEach((b, i) => { const k = (t * .8 + i / 3) % 1; b.position.y = -.25 + k * .6; b.scale.setScalar(Math.max(.001, Math.sin(k * Math.PI))); }); return g; };
  // chispitas de cargas (+ y −)
  const cargas = (pos, n = 6, w = 1, par = null) => { const g = group(pos, par); let sm = 3; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.c = []; for (let i = 0; i < n; i++) { const mas = i % 2 === 0, c = group([(rnd() - .5) * w, (rnd() - .5) * .3, .05], g);
      PM.pz(F.circ(.075), mas ? 0xff5b5b : AZ, [0, 0, 0], c, { tinta: .008, papel: false }); PM.det(F.rect(.07, .02, .005), 0xffffff, [0, 0, .016], c); if (mas) PM.det(F.rect(.02, .07, .005), 0xffffff, [0, 0, .018], c);
      c.f = rnd(); c.x0 = c.position.x; c.y0 = c.position.y; c.mas = mas; g.c.push(c); }
    g.update = (t, k, sep = 0) => g.c.forEach((c, i) => { const kc = cl(k * 1.5 - c.f * .5); c.visible = kc > .01; c.scale.setScalar(Math.max(.001, kc < 1 ? kc * 1.2 : 1 + Math.sin(t * 7 + i) * .08));
      c.position.y = c.y0 + (c.mas ? 1 : -1) * sep * .25 + Math.sin(t * 5 + i) * .03; c.position.x = c.x0 + Math.sin(t * 3 + i * 2) * .03; }); return g; };

  // ---------- 1 · gancho: envuelve un regalo, jala la cinta y salen rayitos verdes ----------
  escena('gancho', {
    setup() { fondo(); this.p = prota([0, .02, .2], .62); mesa(0, 2.9, .42, .55); this.g = regalo([.95, .69, .62], .8);
      this.r = rolloCinta([-1.0, .72, .66], .9); this.rx = rayosX([-.72, .58, .85], 9); this.L = cartel([-.45, 2.3, .85], '¡RAYOS X!', 0x2ea84a, '#137a2e', 1.25, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tj = c.w('regalos') - .3, tr = c.w('rayos') - .1;
      const kj = ease(cl((t - .4) / 1.4)); this.r.jala(lerp(.1, .75, kj) + Math.sin(t * 9) * .01 * kj); this.r.position.x = -1.0 - kj * .03; this.r.rotation.z = -kj * 2.5; this.r.parpadea(t);
      if (t > .4) c.ev('whoosh', .4, .35);
      const kr = pop(t, tr, .35); this.rx.update(t, t > tr ? kr : 0); this.rx.position.x = -.75 + kj * .05; if (t > tr) c.ev('zap', tr, .6);
      this.L.scale.setScalar(pop(t, tr + .1)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tr + .1) c.ev('pop', tr + .1, .45);
      this.g.rotation.z = Math.sin(t * 2) * .02;
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < tr) habla(p, t);
      const b = p.brazos[0]; b.rotation.z = b.r0 - lerp(.2, 1.0, kj) + Math.sin(t * 5) * .04;
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + (t > tr ? lerp(.2, 1.6, ease(cl((t - tr) / .3))) : .2) + Math.sin(t * 6) * .04;
      const sus = t > tr; p.boca(sus ? 'abierta' : 'feliz'); A.preocupa(p, sus ? .7 : 0); A.ladea(p, sus ? -.15 : 0, 1);
      p.head.scale.setScalar(sus ? 1 + .08 * pop(t, tr, .3) / 1.1 : 1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('¿Rayos X con cinta?', 'la de los regalos', lt - .05, RY);
    }
  });

  // ---------- 2 · pegamento: acercamiento a la cinta; el pegamento escurre como miel espesísima ----------
  escena('pegamento', {
    setup() { fondo(); this.r = rolloCinta([-.35, 1.35, .6], 2.6); this.r.jala(.75);
      this.capa = PM.pz(F.rect(2.0, .11, .03), MIEL, [.55, .77, .64], null, { tinta: .01, papel: false }); PM.det(F.rect(1.8, .025, .01), 0xffe9a8, [0, .02, .016], this.capa);
      this.go = [[-.05, .9], [.55, 1.25], [1.05, .75]].map(([x, d]) => { const g = group([x, .74, .66]); const c = PM.pz(capsula(1, .16, .07), MIEL, [0, 0, 0], g, { tinta: .01, papel: false }); g.gt = group([0, 0, .005], g);
        PM.pz(F.gota(.14), MIEL, [0, 0, 0], g.gt, { tinta: .01, papel: false }); PM.det(F.circ(.03), 0xfff0c0, [-.03, -.05, .02], g.gt); g.c = c; g.d = d; return g; });
      this.L = cartel([0, 2.4, .85], 'COMO MIEL ESPESA', 0xe8a020, '#8a5a00', 1.9, .42); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('pegamento') - .1, tl = c.w('líquido') - .1;
      this.r.parpadea(t); this.r.rotation.z = Math.sin(t * 1.5) * .03;
      this.go.forEach((g, i) => { const k = ease(cl((t - tp - i * .25) / 2.2)); const L = .05 + k * .5 * g.d; g.c.scale.y = L; g.gt.position.y = -L - .03; g.gt.scale.setScalar(.6 + .4 * k); g.scale.x = 1 + Math.sin(t * 2 + i) * .04; });
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tl) c.ev('pop', tl, .45);
      cam([lerp(.15, .25, ease(cl(lt / 3.5))), 1.25, lerp(9.8, 9.4, ease(cl(lt / 3.5)))], [lerp(.15, .25, ease(cl(lt / 3.5))), 1.2, 0], 34);
      rotulo('¿Por qué pega?', 'pegamento espesísimo', lt - .05, RY);
    }
  });

  // ---------- 3 · rayitas: lupa sobre el papel; el pegamento se mete en las montañitas y lo agarran fuercitas ----------
  escena('rayitas', {
    setup() { fondo(); this.lu = PM.lupa([0, .95, .7], 1.25, { fondo: 0xffffff, mango: MO });
      this.s = PM.superficieMicro([0, .05, 0], { w: 1.95, amp: .34, base: .45 }, this.lu.dentro); this.s.cinta.position.y = .3;
      this.L1 = cartel([0, 2.45, .85], 'PAPEL MUY DE CERCA', MO, '#4a2aa0', 2.0, .4); this.L2 = cartel([0, 2.45, .9], 'FUERZAS ELÉCTRICAS', 0xe8283c, '#a01a2a', 2.0, .4);
      this.fl = PM.flechaAire([-.95, 1.55, .95], null, .55); this.fl.rotation.z = -Math.PI / 2; this.fl.color(AZ); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('apretarla,') - .15, tr = c.w('rayitas') - .1, tg = c.w('agarra') - .1, tf = c.w('fuerzas') - .1;
      this.lu.scale.setScalar(pop(t, 0, .4)); this.lu.rotation.z = Math.sin(t * 1.5) * .02;
      const kb = ease(cl((t - ta) / .5)); this.s.cinta.position.y = lerp(.3, 0, kb); if (t > ta) c.ev('whoosh', ta, .4);
      this.s.moja(ease(cl((t - tr) / 1.1))); this.s.agarra(t, cl((t - tg) / .9)); if (t > tg) c.ev('pop', tg, .4);
      this.fl.scale.setScalar(.55 * pop(t, ta) * fuera(t, ta + .9)); this.fl.position.y = 1.55 - Math.abs(Math.sin(t * 6)) * .06;
      this.L1.scale.setScalar(pop(t, .3) * fuera(t, tf - .25, .25)); this.L2.scale.setScalar(pop(t, tf)); if (t > tf) c.ev('ding', tf, .45);
      [this.L1, this.L2].forEach((L, i) => L.rotation.z = Math.sin(t * 2.4 + i) * .03);
      cam([0, 1.2, lerp(10.0, 9.6, ease(cl(lt / 5.5)))], [0, 1.1, 0], 34);
      rotulo('Se mete en las rayitas', 'y se agarra', lt - .05, RY);
    }
  });

  // ---------- 4 · presión: tache al matraz; el dedo aprieta la cinta y el medidor de PEGA sube ----------
  escena('presion', {
    setup() { fondo(); this.m = matraz([0, 1.25, .6], 1.5); this.x = PM.marca([.55, 1.75, 1.0], false, 1.0);
      this.La = cartel([0, 2.4, .85], 'REACCIÓN QUÍMICA', RO, '#a02a20', 2.0, .4);
      this.cj = group([-.35, 0, .55]); PM.caja([0, .55, 0], 1.1, .8, VE, this.cj, { color2: AM });
      this.ti = PM.pz(F.rect(1.3, .14, .015), 0xe6f1f6, [0, .97, .04], this.cj, { tinta: .01, papel: .02 });
      this.d = dedo([-.35, 1.0, .75], .6); this.med = PM.medidorFelicidad([1.0, .25, .6], { h: 1.3 });
      this.Lp = cartel([1.0, 1.95, .8], 'PEGA', 0xe8a020, '#8a5a00', .8, .36);
      this.Ls = cartel([0, 2.4, .9], 'SENSIBLE A LA PRESIÓN', VE, '#137a66', 2.3, .42); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('química:') - .1, tp = c.w('por') - .1, ts = c.w('sensible') - .1, tpr = c.w('presión.') - .2;
      const sale = fuera(t, tp, .3); this.m.scale.setScalar(1.5 * pop(t, 0, .4) * sale); this.m.update(t); this.m.rotation.z = Math.sin(t * 2) * .04;
      this.La.scale.setScalar(pop(t, .45) * sale); this.La.rotation.z = Math.sin(t * 2.4) * .03;
      this.x.scale.setScalar(1.0 * pop(t, tq) * sale); if (t > tq) c.ev('impact', tq, .45);
      const ent = pop(t, tp + .1, .4); this.cj.scale.setScalar(ent); this.med.scale.setScalar(ent); this.Lp.scale.setScalar(.95 * ent);
      const kd = ease(cl((t - tp - .3) / .4)), ap = ease(cl((t - ts) / 1.0)); this.d.visible = t > tp + .2;
      this.d.position.y = lerp(3.2, 1.0, kd) - ap * .06 + Math.sin(t * 10) * .01 * ap; this.d.position.x = -.35 + Math.sin(t * 3) * .25 * ap;
      this.ti.scale.y = 1 - ap * .3; this.med.nivel(.12 + .8 * ap); this.med.update(t);
      if (t > tp + .3) c.ev('whoosh', tp + .3, .4);
      this.Ls.scale.setScalar(pop(t, ts)); this.Ls.rotation.z = Math.sin(t * 2.4) * .03; if (t > ts) c.ev('pop', ts, .45); if (t > tpr + .5) c.ev('ding', tpr + .5, .45);
      cam([0, 1.2, lerp(10.2, 9.9, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo(t < tp ? 'No es química' : 'Pega al apretarla', t < tp ? 'nada de reacción' : 'sensible a la presión', lt - .05, RY);
    }
  });

  // ---------- 5 · vacío: al despegar se separan cargas; laboratorio con campana sin aire y chispitas ----------
  escena('vacio', {
    setup() { fondo();
      // parte A: despegue en corte con cargas
      this.A = group([0, 0, 0]); this.s = PM.superficieMicro([0, 1.0, .6], { w: 2.4, moja: 1 }, this.A); this.cg = cargas([0, 1.25, .7], 8, 2.0, this.A);
      this.La = cartel([0, 2.45, .85], 'SE SEPARAN CARGAS', RO, '#a02a20', 2.1, .4, this.A);
      // parte B: laboratorio
      this.B = group([0, 0, 0]); const B = this.B;
      const ms = group([0, 0, .5], B); PM.pz(F.rect(2.9, .12, .03), 0x8a96b0, [0, .55, 0], ms, { tinta: .012, papel: .04 });
      for (const sx of [-1, 1]) PM.pz(F.rect(.09, .55, .02), 0x6a7490, [sx * 1.25, .27, -.03], ms, { tinta: .01, papel: .03 });
      this.c1 = cientifico([-1.0, .02, .2], .55); this.c2 = cientifico([1.05, .02, .2], .55, { pelo: 'cola', colPelo: 0x6a3a1a }); B.add(this.c1); B.add(this.c2);
      const cam0 = this.cam = group([0, .62, .62], B); PM.pz(F.rect(.95, .07, .03), 0x5a5670, [0, 0, 0], cam0, { tinta: .012, papel: .03 });
      const dome = group([0, .04, .02], cam0); PM.pz(F.poly([...Array(21)].map((_, i) => { const a = Math.PI * i / 20; return [Math.cos(a) * .42, Math.sin(a) * .62]; })), 0xdff3ff, [0, 0, 0], dome, { tinta: .016, papel: false });
      PM.det(F.arco(.34, .03, Math.PI * .55, Math.PI * .8), 0xffffff, [0, .05, .03], dome);
      this.rl = rolloCinta([-.06, .26, .06], .55, dome); this.rl.rotation.z = 0;
      this.ch = cargas([.05, .3, .08], 8, .55, dome);
      PM.pz(F.rect(.5, .06, .02), 0x6a7490, [.7, .05, -.02], cam0, { tinta: .01, papel: false }); this.bomba = group([1.0, .2, -.02], cam0); PM.pz(F.rect(.22, .3, .05), 0x5a5670, [0, 0, 0], this.bomba, { tinta: .012, papel: .03 });
      this.aire = [0, 1, 2].map(i => { const a = PM.flechaAire([.45 + i * .18, .42, .05], cam0, .3); a.color(0x9fb8d6); a.i = i; return a; });
      this.Lb = cartel([0, 2.45, .85], 'SIN AIRE', MO, '#4a2aa0', 1.3, .42, B); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cargas') - .1, ten = c.w('En') - .15, tci = c.w('científicos') - .1, td = c.w('despegaron') - .1, tsa = c.w('sin') - .1;
      const enB = t > ten; this.A.visible = !enB; this.B.visible = enB;
      if (!enB) { const kd = ease(cl((t - .15) / 1.2)); this.s.despega(kd * .85); this.cg.update(t, cl((t - tc + .3) / .6), kd); this.cg.position.y = 1.25;
        this.La.scale.setScalar(pop(t, tc)); this.La.rotation.z = Math.sin(t * 2.4) * .03; if (t > tc) c.ev('pop', tc, .45); if (t > .15) c.ev('whoosh', .15, .4); }
      else { const lb = t - ten;
        [this.c1, this.c2].forEach((p, i) => { A.parpadea(p, t, .5 + i * .7); respira(p, t, .02, i);
          const b = p.brazos[i ? 0 : 1]; b.rotation.z = b.r0 + (i ? -1 : 1) * (.5 + Math.sin(t * 4 + i) * .15); p.boca(t > tsa + .3 ? 'abierta' : 'feliz'); A.ladea(p, .15, i ? -1 : 1); });
        this.c1.scale.set(this.c1.es * pop(t, ten + .05), this.c1.es * pop(t, ten + .05), this.c1.es * .2); this.c2.scale.set(this.c2.es * pop(t, ten + .2), this.c2.es * pop(t, ten + .2), this.c2.es * .2);
        this.cam.scale.setScalar(pop(t, tci - .2, .4)); if (t > tci - .2) c.ev('pop', tci - .2, .45);
        const kv = ease(cl((t - tsa) / .7)); this.aire.forEach(a => { const u = ((t * 1.4 + a.i / 3) % 1); a.position.x = .4 + u * .6; a.scale.setScalar(.3 * kv * Math.sin(u * Math.PI) + .001); });
        this.bomba.position.y = .2 + Math.abs(Math.sin(t * 8)) * .03 * kv;
        const kr = ease(cl((t - td) / 1.5)); this.rl.jala(lerp(.05, .6, kr) + Math.sin(t * 12) * .02 * kr); this.rl.rotation.z = -kr * 3; this.rl.parpadea(t);
        this.ch.update(t, cl((t - td - .3) / .8) * (.4 + .6 * kv), .3 * kv); if (t > td + .3) c.ev('zap', td + .3, .4);
        this.Lb.scale.setScalar(pop(t, tsa)); this.Lb.rotation.z = Math.sin(t * 2.4) * .03; if (t > tsa) c.ev('ding', tsa, .45);
        const z = lerp(10.3, 9.6, ease(cl(lb / 5))); cam([0, 1.2, z], [0, 1.15, 0], 34); }
      if (!enB) cam([0, 1.2, lerp(9.8, 9.5, ease(cl(lt / 2.5)))], [0, 1.15, 0], 34);
      if (t > ten) c.ev('whoosh', ten, .45);
      rotulo(enB ? 'Cámara sin aire' : 'Al despegarla…', enB ? 'experimento real' : 'cargas eléctricas', enB ? lt - ten : lt - .05, RY);
    }
  });

  // ---------- 6 · radiografía: destello y aparece la radiografía del dedo; científico: ¡WOW! ----------
  escena('radiografia', {
    setup() { fondo(); const pl = this.pl = group([-.35, 1.2, .6]);
      PM.pz(F.rect(1.35, 1.75, .08), 0x3d6bff, [0, 0, 0], pl, { tinta: .018, papel: .06 }); PM.pz(F.rect(1.23, 1.63, .05), 0x16243c, [0, 0, .016], pl, { tinta: false, papel: false });
      const d = this.dd = group([0, -.1, .03], pl);
      PM.det(capsula(1.3, .5, .44), 0x5c7aa0, [0, .65, 0], d);
      this.hu = [[.62, .42, .3], [.17, .34, .26], [-.22, .26, .24]].map(([y, L, w], i) => { const h = group([0, y, .006], d); PM.det(capsula(L, w * .75, w * .6), 0xf2f9ff, [0, 0, 0], h);
        PM.det(F.elipse(w * .5, w * .3), 0xf2f9ff, [0, 0, .002], h); PM.det(F.elipse(w * .45, w * .26), 0xf2f9ff, [0, -L, .002], h); h.i = i; return h; });
      PM.det(F.rect(.16, .1, .06), 0x7c98c0, [0, -.5, .004], d);
      this.glow = PM.pz(F.estrella(12, .95, .55), 0xd8ffe0, [-.35, 1.2, .5], null, { tinta: false, papel: false });
      this.rx = rayosX([-.35, 1.2, .9], 12);
      this.c = cientifico([.95, .02, .25], .58); this.L = cartel([.95, 2.4, .85], '¡WOW!', AM, '#a06a00', 1.0, .42); },
    update(lt, c) {
      const t = tw(lt), te = c.w('energía') - .15, tr = c.w('radiografía') - .15, tdd = c.w('dedo.') - .1;
      const fl = Math.max(0, 1 - Math.abs(t - te - .2) / .45); this.glow.scale.setScalar(Math.max(.001, fl * 1.3)); this.glow.rotation.z = t; this.rx.update(t, fl > .02 ? fl : 0);
      if (t > te) c.ev('zap', te, .6);
      this.pl.scale.setScalar(pop(t, 0, .4)); this.pl.rotation.z = Math.sin(t * 1.6) * .02;
      const kh = cl((t - tr) / .9); this.hu.forEach(h => { const k = ease(cl(kh * 1.6 - h.i * .3)); h.visible = k > .01; h.scale.setScalar(Math.max(.001, k)); });
      if (t > tr) c.ev('ding', tr, .5);
      const p = this.c; A.parpadea(p, t, .3); respira(p, t, .02); const sus = t > tr + .2; p.boca(sus ? 'abierta' : 'feliz'); A.ladea(p, sus ? .25 : .05, 1);
      p.brazos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = b.r0 + s * (sus ? 1.5 + Math.sin(t * 7 + i) * .12 : .3); });
      p.head.scale.setScalar(sus ? 1 + .06 * Math.abs(Math.sin(t * 6)) : 1);
      this.L.scale.setScalar(pop(t, tdd - .2)); this.L.rotation.z = Math.sin(t * 3) * .05; if (t > tdd - .2) c.ev('pop', tdd - .2, .5);
      cam([lerp(-.1, 0, ease(cl(lt / 3.9))), 1.2, lerp(10.2, 9.8, ease(cl(lt / 3.9)))], [lerp(-.1, 0, ease(cl(lt / 3.9))), 1.15, 0], 34);
      rotulo('¡Radiografía', 'de un dedo!', lt - .05, RY);
    }
  });

  // ---------- 7 · truco: con aire normal no pasa (palomita); pásale la uña y el regalo queda bien cerrado ----------
  escena('truco', {
    setup() { fondo();
      this.A = group([0, 0, 0]); this.p = prota([0, .02, .2], .62); this.A.add(this.p);
      this.ok = PM.marca([.95, 1.6, 1.0], true, 1.0, this.A); this.La = cartel([0, 2.45, .85], 'AIRE NORMAL: SEGURO', VE, '#137a66', 2.2, .42, this.A);
      this.B = group([0, 0, 0]); const cj = group([0, 0, .55], this.B); this.cj = cj; PM.caja([0, .7, 0], 1.6, 1.1, ROJO, cj, { color2: AM });
      this.ti = PM.pz(F.rect(1.0, .18, .015), 0xe6f1f6, [0, 1.26, .045], cj, { tinta: .01, papel: .02 }); this.ti.rotation.z = .0;
      this.br = PM.det(F.estrella(4, .16, .05), 0xffffff, [0, 1.3, .7], this.B);
      this.d = dedo([-.5, 1.3, .8], .62); this.B.add(this.d);
      this.Lb = cartel([0, 2.45, .85], 'PÁSALE LA UÑA', MO, '#4a2aa0', 1.7, .42, this.B);
      this.med = PM.medidorFelicidad([1.15, .2, .7], { h: 1.1 }, this.B); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('normal') - .1, ttr = c.w('Truco:') - .15, tu = c.w('uña') - .1, tap = c.w('aprietas,') - .1, tpg = c.w('pega.') - .1;
      const enB = t > ttr; this.A.visible = !enB; this.B.visible = enB;
      if (!enB) { const p = this.p; A.parpadea(p, t, .7); respira(p, t, .02); habla(p, t); p.boca('feliz');
        p.brazos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = b.r0 + s * (.35 + Math.sin(t * 3 + i) * .1); }); A.ladea(p, .1, 1);
        this.ok.scale.setScalar(pop(t, tn)); if (t > tn) c.ev('ding', tn, .45); this.La.scale.setScalar(pop(t, .25)); this.La.rotation.z = Math.sin(t * 2.4) * .03;
        cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 2)))], [0, 1.15, 0], 34); }
      else { const lb = t - ttr; this.cj.scale.setScalar(pop(t, ttr, .35)); if (t > ttr) c.ev('whoosh', ttr, .4);
        const kd = ease(cl((t - ttr - .2) / .4)), pas = cl((t - tu) / 1.6), x = lerp(-.5, .5, (1 - Math.cos(pas * Math.PI * 2)) / 2 * (pas > 0 ? 1 : 0));
        this.d.visible = t > ttr + .1; this.d.position.set(x - .02, lerp(3.4, 1.33, kd), .8); this.d.rotation.z = -.12;
        this.br.position.x = x; this.br.scale.setScalar(Math.max(.001, pas > 0 && pas < 1 ? .8 + .4 * Math.abs(Math.sin(t * 9)) : .001)); this.br.rotation.z = t * 3;
        if (t > tu) c.ev('whoosh', tu, .3);
        this.Lb.scale.setScalar(pop(t, ttr + .1)); this.Lb.rotation.z = Math.sin(t * 2.4) * .03;
        this.med.scale.setScalar(pop(t, tap - .3)); this.med.nivel(.15 + .82 * ease(cl((t - tap) / 1.0))); this.med.update(t); if (t > tpg) c.ev('ding', tpg, .5);
        cam([0, 1.2, lerp(10.0, 9.7, ease(cl(lb / 4)))], [0, 1.15, 0], 34); }
      rotulo(enB ? 'Truco: pásale la uña' : 'Con aire normal', enB ? 'y apriétala bien' : 'no pasa nada', enB ? lt - ttr : lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿con cuidado o lo rompo? ----------
  escena('remate', {
    setup() { fondo(); mesa(0, 2.9, .42, .7); this.g = regalo([1.0, .69, .78], .75); this.r = rolloCinta([-.95, .7, .8], .75);
      this.p = prota([.05, .02, .35], .72);
      this.ls = [[0, 'CON CUIDADO', 0x2ec4a6, '#137a66'], [1, 'LO ROMPO', 0xff5d8f, '#a0204a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .56, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('cuidado') - .2, tb = c.w('rompes') - .2;
      this.r.parpadea(t); this.r.rotation.z = Math.sin(t * 2) * .05; this.g.rotation.z = Math.sin(t * 2.2) * .03;
      A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Con cuidado o lo rompes?', 'el papel de regalo', lt - .05, RY);
    }
  });
  P.cierre();
}
