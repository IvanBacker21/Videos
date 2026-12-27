// Short 26-dic 21:30 (LARGO ~39 s + cierre) · CARTULINA CHIBI · ¿Por qué tus propósitos de Año Nuevo SIEMPRE se acaban en enero?
// 1) Mito: los 21 días salen del libro de autoayuda "Psycho-Cybernetics" (Maltz, 1960), no de un experimento.
// 2) Lally y col. (UCL, European Journal of Social Psychology 2009): en promedio 66 días; lo simple (un vaso de agua) se volvió automático
//    antes que el ejercicio; saltarse un día no afectó de forma importante. 3) Oscarsson y col. (Estocolmo, PLOS ONE 2020): los propósitos
//    de "empezar algo" se cumplieron más (58.9 %) que los de "dejar algo" (47.1 %).
// Fuentes: UCL blog, Scientific American, PLOS ONE (PMC7725288), Universidad de Estocolmo.
// Pieza nueva: PM.calendarioPared (calendario de mes con taco de hojas que salen volando y palomitas/taches por casilla).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-26-2130-propositos-ano-nuevo.json OUT ../ejemplos/2026-12-26-2130-propositos-ano-nuevo.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, parent = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, parent);
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const amiga = (pos, es = .56, o = {}) => PM.chibi(pos, { ropa: 0xff8fc2, pantalon: 0x2b2f4a, pelo: 'cola', colPelo: 0x5a3220, boca: 'feliz', escala: es, ...o });
  const cuarto = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6], ...o });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  // brazo levantado: k 0..1
  const alza = (p, i, k, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * k + Math.sin(t * 3 + f) * .04; };
  // libro de autoayuda: pasta + dos páginas que se abren (k 0..1)
  const libro = (pos) => { const g = group(pos), W = .62, H = .82;
    PM.pz(F.rect(W * 2 + .08, H + .08, .04), 0x2f6fd6, [0, 0, -.02], g, { tinta: .016, papel: .05 });
    const pg = [-1, 1].map(sx => { const q = group([0, 0, .02], g); PM.pz(F.rect(W, H, .03), 0xfff8ec, [sx * W / 2, 0, 0], q, { tinta: .012, papel: .05 });
      for (let i = 0; i < 5; i++) PM.det(F.rect(W * .7, .03), 0xc9c2b2, [sx * W / 2, H * .3 - i * .13, .02], q); q.sx = sx; return q; });
    const tapa = group([0, 0, .06], g); PM.pz(F.rect(W, H, .03), 0x3d9bff, [W / 2, 0, 0], tapa, { tinta: .014, papel: .05 });
    const tl = cartel([W / 2, .1, .03], 'AUTO\nAYUDA', AM, '#8a5a00', W * .8, .36, tapa);
    g.abre = k => { tapa.scale.x = Math.cos(Math.PI * ease(k)); tl.visible = tapa.scale.x > 0; pg[0].scale.x = Math.max(.001, ease(cl(k * 2 - 1))); };
    g.abre(0); return g; };
  // matraz de laboratorio vacío con telarañas
  const matraz = (pos) => { const g = group(pos);
    PM.pz(F.poly([[-.1, .62], [.1, .62], [.1, .4], [.32, .02], [-.32, .02], [-.1, .4]]), 0xdff3ff, [0, 0, 0], g, { tinta: .016, papel: .04 });
    PM.det(F.rect(.26, .05), 0xb9c7d6, [0, .63, .02], g);
    const tel = group([0, .34, .03], g); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; PM.det(F.rect(.5, .012), 0x9aa3b3, [0, 0, 0], tel, a); }
    for (const r of [.08, .16]) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8; PM.det(F.rect(r * .8, .01), 0x9aa3b3, [Math.cos(a) * r, Math.sin(a) * r, 0], tel, a + Math.PI / 2); }
    tel.scale.setScalar(.85); g.tel = tel; return g; };
  // torre del reloj de Londres de cartulina
  const torre = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(.42, 1.5, .02), 0xe0b878, [0, .75, 0], g, { tinta: .016, papel: .06 });
    for (let i = 0; i < 5; i++) PM.det(F.rect(.3, .02), 0xb38a4c, [0, .25 + i * .2, .02], g);
    PM.pz(F.rect(.5, .5, .02), 0xd9a95e, [0, 1.65, 0], g, { tinta: .016, papel: .05 });
    PM.pz(F.circ(.18), 0xffffff, [0, 1.65, .03], g, { tinta: .012, papel: false });
    const mh = group([0, 1.65, .06], g); PM.det(F.rect(.025, .13), 0x1f1b2e, [0, .055, 0], mh); const mm = group([0, 1.65, .065], g); PM.det(F.rect(.02, .16), 0x1f1b2e, [0, .07, 0], mm);
    PM.pz(F.poly([[-.27, 0], [.27, 0], [0, .6]]), 0x6b7488, [0, 1.9, 0], g, { tinta: .016, papel: .04 });
    g.update = t => { mm.rotation.z = -t * 2; mh.rotation.z = -t * .3; }; return g; };
  // barra horizontal de días que se estira (largo l0 → l1) con número
  const barraDias = (pos, color, txt, largoMax) => { const g = group(pos), H = .3;
    const b = group([0, 0, 0], g); PM.pz(F.rect(1, H, .06), color, [.5, 0, 0], b, { tinta: .016, papel: .05 });
    const L = cartel([0, 0, .06], txt, color, '#1f1b2e', .62, .3, g);
    g.largo = l => { b.scale.x = Math.max(.001, l); L.position.x = l + .36; }; g.largo(0); g.L = L; g.max = largoMax; return g; };
  // banderita blanca (rendirse) en la mano
  const bandera = (parent) => { const g = group([0, -.55, .1], parent);
    PM.pz(F.rect(.04, .9, .02), 0xc8a06a, [0, .45, 0], g, { tinta: .008, papel: false });
    const tela = group([.02, .88, .01], g); PM.pz(F.poly([[0, 0], [.34, -.04], [.3, -.16], [.36, -.28], [0, -.26]]), 0xffffff, [0, 0, 0], tela, { tinta: .012, papel: .04 });
    g.tela = tela; return g; };
  // barrita vertical de progreso (costumbre) que se llena
  const progreso = (pos) => { const g = group(pos), H = .8; PM.pz(F.rect(.2, H + .08, .04), 0xffffff, [0, H / 2, 0], g, { tinta: .014, papel: .04 });
    const col = group([0, .02, .02], g); PM.pz(F.rect(.13, 1, .02), VE, [0, .5, 0], col, { tinta: false, papel: false });
    g.nivel = k => col.scale.y = Math.max(.01, (H - .04) * k); g.nivel(0); return g; };

  // ---------- 1 · gancho: pega su lista de propósitos; las hojas del calendario vuelan y la lista se despega y cae ----------
  escena('gancho', {
    setup() { cuarto();
      this.cal = PM.calendarioPared([.72, 1.45, -.4], { mes: 'ENERO', w: 1.3, h: 1.25, hojas: 7 });
      this.li = group([-.62, 1.98, -.3]); this.lh = cartel([0, 0, 0], 'MIS\nPROPÓSITOS', AZ, '#1f4fbf', .95, .7, this.li);
      this.p = prota([-.6, .02, .5], .6);
      this.q = PM.pregunta([-1.05, 2.05, .9], .6); this.q.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ts = c.w('SIEMPRE') - .1, te = c.w('enero?') - .1;
      // la lista aparece pegada con brillo, luego se despega y cae arrugándose
      const kf = cl((t - te) / .7);
      this.li.scale.setScalar(t < te ? pop(t, .05) : 1 - .55 * ease(kf));
      this.li.position.set(-.62 + kf * .3, 1.98 - 1.7 * kf * kf, -.3 + kf * .6); this.li.rotation.z = t < te ? Math.sin(t * 2.5) * .03 : kf * 2.2;
      if (t > te) c.ev('whoosh', te, .3); if (kf >= 1) c.ev('pop', te + .7, .4);
      this.cal.vuela(t, cl((t - ts) / 1.0)); if (t > ts) c.ev('whoosh', ts, .5);
      A.parpadea(p, t, .9); respira(p, t); habla(p, t);
      alza(p, 0, t < .6 ? 1.6 : lerp(1.6, .15, ease(cl((t - .6) / .4))), t);
      p.boca(t > te ? 'abierta' : 'feliz'); A.preocupa(p, t > te ? .9 : 0); A.ladea(p, t > ts ? .3 : 0, 1);
      this.q.scale.setScalar(.6 * pop(t, te + .3)); this.q.rotation.z = Math.sin(t * 3) * .1;
      cam([0, 1.2, lerp(10.8, 10.2, ease(cl(lt / 3.9)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué no duran?', 'tus propósitos de Año Nuevo', lt - .05, RY);
    }
  });

  // ---------- 2 · mito: letrero "21 DÍAS"; el chibi asiente… y le cae un tache ----------
  escena('mito', {
    setup() { cuarto();
      this.p = prota([-.75, .02, .5], .6);
      this.L = cartel([.45, 1.75, .6], '21 DÍAS', AM, '#8a5a00', 1.4, .62); this.L.scale.setScalar(.001);
      this.x = PM.marca([1.18, 2.25, .9], false, .95); this.x.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tv = c.w('hábito') - .1, tn = c.w('Pues') - .05;
      this.L.scale.setScalar(pop(t, tv)); if (t > tv) c.ev('pop', tv, .35);
      this.L.rotation.z = t > tn ? Math.sin((t - tn) * 30) * .06 * Math.max(0, 1 - (t - tn) * 2) : Math.sin(t * 2.4) * .03;
      this.x.scale.setScalar(.95 * pop(t, tn)); if (t > tn) c.ev('impact', tn, .4);
      A.parpadea(p, t, 2.1); respira(p, t, .02, 1);
      // asiente mientras dice "21 días", luego niega
      if (t < tn) p.head.rotation.x = Math.sin(t * 7) * .12 * (t > tv ? 1 : .3), habla(p, t, 1);
      else { p.head.rotation.x = 0; p.head.rotation.z = p.head.r0 + Math.sin(t * 12) * .12; }
      alza(p, 1, t > tv ? .9 : .2, t);
      p.boca(t > tn ? 'apretada' : 'abierta'); A.preocupa(p, t > tn ? .7 : 0);
      cam([0, 1.2, lerp(10.5, 10.0, ease(cl(lt / 3.7)))], [0, 1.15, 0], 34);
      rotulo('El mito de los 21 días', 'te lo dijeron mil veces', lt - .05, RY);
    }
  });

  // ---------- 3 · libro: un libro de autoayuda se abre y sale el "21"; el laboratorio está vacío, con telarañas ----------
  escena('libro', {
    setup() { cuarto();
      this.lb = libro([-.68, 1.5, .3]);
      this.n = cartel([-.68, 1.6, .6], '21', AM, '#8a5a00', .6, .5); this.n.scale.setScalar(.001);
      this.mz = matraz([.8, .3, .3]); this.mesa = PM.pz(F.rect(1.1, .3, .04), 0xa0703f, [.8, .15, .2], null, { tinta: .016, papel: .05 });
      this.x = PM.marca([1.1, 1.25, .9], false, .7); this.x.scale.setScalar(.001);
      this.p = prota([-.35, .02, .7], .48); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tl = c.w('libro') - .2, tx = c.w('experimento.') - .1;
      this.lb.abre(cl((t - tl) / .5)); if (t > tl) c.ev('whoosh', tl, .3);
      const kn = cl((t - tl - .35) / .9); this.n.scale.setScalar(pop(t, tl + .35)); this.n.position.y = 1.6 + ease(kn) * .75; this.n.rotation.z = Math.sin(t * 3) * .08;
      if (t > tl + .35) c.ev('ding', tl + .35, .3);
      this.mz.tel.rotation.z = Math.sin(t * 1.5) * .05;
      this.x.scale.setScalar(.7 * pop(t, tx)); if (t > tx) c.ev('pop', tx, .35);
      A.parpadea(p, t, 1.3); respira(p, t, .02, 2); habla(p, t, 2);
      A.ladea(p, t < tx ? .2 : .25, t < tx ? -1 : 1); p.boca(t > tx + .4 ? 'apretada' : 'abierta'); A.preocupa(p, t > tx ? .5 : 0);
      alza(p, t < tx ? 0 : 1, .9, t);
      cam([.1, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.8)))], [.1, 1.15, 0], 34);
      rotulo('Salió de un libro', 'no de un experimento', lt - .05, RY);
    }
  });

  // ---------- 4 · estudio (SORPRESA): Londres; la barra de 21 días contra la de 66 que se estira ----------
  escena('estudio', {
    setup() { cuarto();
      this.to = torre([-1.12, .02, -.5], .9);
      this.Lo = cartel([-1.0, 2.55, .4], 'LONDRES', AZ, '#1f4fbf', .95, .34); this.Lo.scale.setScalar(.001);
      this.b1 = barraDias([-.75, 2.0, .5], AM, '21', .51); this.b2 = barraDias([-.75, 1.55, .5], VE, '66', 1.6);
      this.T = cartel([.02, 1.1, .8], '¡MÁS DEL TRIPLE!', RO, '#b3261e', 1.6, .42); this.T.scale.setScalar(.001);
      this.p = prota([1.02, .02, .5], .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tL = c.w('Londres,') - .2, ts = c.w('sesenta') - .1, tm = c.w('¡Más') - .1;
      this.to.update(t); this.Lo.scale.setScalar(pop(t, tL)); if (t > tL) c.ev('pop', tL, .3);
      this.b1.largo(this.b1.max * ease(cl((t - .3) / .5)));
      this.b2.largo(this.b2.max * ease(cl((t - ts) / 1.4))); if (t > ts) c.ev('whoosh', ts, .5);
      this.T.scale.setScalar(pop(t, tm)); this.T.rotation.z = Math.sin(t * 2.6) * .04; if (t > tm) c.ev('ding', tm, .4);
      A.parpadea(p, t, .4); respira(p, t, .02, 1); if (t < tm) habla(p, t, 1);
      const so = t > tm ? 1 : 0; p.boca(so ? 'abierta' : 'feliz'); A.preocupa(p, so * .6);
      p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * 1.4 * so * ease(cl((t - tm) / .3)) + Math.sin(t * 4 + i) * .03);
      p.position.y = .02 + so * Math.abs(Math.sin((t - tm) * 8)) * .05 * Math.max(0, 1 - (t - tm) * .8);
      cam([0, 1.25, lerp(10.4, 10.1, ease(cl(lt / 5.8)))], [0, 1.2, 0], 34);
      rotulo('En promedio: 66 días', 'estudio en Londres', lt - .05, RY);
    }
  });

  // ---------- 5 · fácil: el vaso de agua se vuelve costumbre rápido; el ejercicio se llena lento ----------
  escena('facil', {
    setup() { cuarto();
      this.p = prota([-.75, .02, .5], .5);
      this.mano = group([0, -.55, .12], this.p.brazos[1]); this.va = PM.vasoHielos([0, 0, 0], { w: .3, h: .42, liquido: 0x8fd3ff, n: 1 }, this.mano);
      this.a = amiga([.6, .02, .45], .5);
      this.g1 = progreso([-.15, .3, .3]); this.g2 = progreso([1.16, .3, .3]);
      this.ok = PM.marca([-.15, 1.4, .8], true, .6); this.ok.scale.setScalar(.001);
      this.L1 = cartel([-.6, 2.1, .9], 'AGUA', AZ, '#1f4fbf', .9, .36); this.L2 = cartel([.75, 2.1, .9], 'EJERCICIO', RO, '#b3261e', 1.15, .36);
      [this.L1, this.L2].forEach(l => l.scale.setScalar(.001));
      this.gotas = [0, 1].map(i => PM.pz(F.gota(.12), 0x8fd3ff, [.6 + (i ? .3 : -.3), 1.2, .7], null, { tinta: .01, papel: false })); },
    update(lt, c) {
      const t = tw(lt), p = this.p, a = this.a, tf = c.w('fácil,') - .1, tg = c.w('agua,') - .2, tr = c.w('rápido') - .1, te = c.w('ejercicio.') - .2;
      this.L1.scale.setScalar(pop(t, tg)); if (t > tg) c.ev('pop', tg, .3);
      this.L2.scale.setScalar(pop(t, te)); if (t > te) c.ev('pop', te, .3);
      // chibi toma agua (sube el vaso)
      const kb = t > tg ? (Math.sin((t - tg) * 3) > .3 ? 1 : 0) : 0, b1 = p.brazos[1];
      b1.rotation.z = b1.r0 + lerp(.4, 1.9, kb * ease(cl((t - tg) / .3))) ; this.mano.rotation.z = -b1.rotation.z;
      const k1 = ease(cl((t - tg) / 1.2)); this.g1.nivel(k1); this.ok.scale.setScalar(.6 * pop(t, tg + 1.25)); if (t > tg + 1.25) c.ev('ding', tg + 1.25, .3);
      A.parpadea(p, t, 1.1); habla(p, t, 1); p.boca(k1 >= 1 ? 'feliz' : 'abierta'); p.position.y = .02;
      // amiga haciendo sentadillas, sudando
      const sq = Math.max(0, Math.sin(t * 4)); a.position.y = .02 - sq * .12; a.piernas.forEach((g, i) => g.scale.y = 1 - sq * .25);
      a.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (1.3 + sq * .2));
      A.parpadea(a, t, 2.3); a.boca('apretada'); A.preocupa(a, .8);
      this.g2.nivel(.05 + .3 * ease(cl((t - tf) / 4.5)));
      this.gotas.forEach((g, i) => { const q = ((t * .9 + i * .5) % 1); g.position.y = 1.25 - q * .5; g.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI)) * (t > tf ? 1 : .001)); });
      cam([.15, 1.2, lerp(10.3, 10.0, ease(cl(lt / 5.6)))], [.15, 1.15, 0], 34);
      rotulo('Lo fácil se pega antes', 'el ejercicio tarda más', lt - .05, RY);
    }
  });

  // ---------- 6 · fallar: palomitas en el calendario, un tache… y siguen; rendirse = bandera blanca ----------
  escena('fallar', {
    setup() { cuarto();
      this.cal = PM.calendarioPared([.42, 1.35, -.2], { mes: 'ENERO', w: 1.55, h: 1.45, hojas: 0 });
      this.p = prota([-.95, .02, .55], .52);
      this.ba = bandera(this.p.brazos[1]); this.ba.visible = false; },
    update(lt, c) {
      const t = tw(lt), p = this.p, tf = c.w('fallar') - .1, ta = c.w('arruina') - .1, tr = c.w('rendirte.') - .3;
      // casillas 0..10: palomitas antes de "fallar", la 4 es el tache, siguen después
      const tiempos = [.1, .35, .6, .85]; for (let i = 0; i < 4; i++) this.cal.marca(i, pop(t, tiempos[i], .25), true);
      this.cal.marca(4, pop(t, tf, .25), false); if (t > tf) c.ev('impact', tf, .3);
      for (let i = 5; i < 13; i++) { const t0 = ta + (i - 5) * .18; this.cal.marca(i, pop(t, t0, .25), true); if (t > t0 && t < tr) c.ev('pop', t0, .2); }
      tiempos.forEach(t0 => { if (t > t0) c.ev('pop', t0, .2); });
      A.parpadea(p, t, .7);
      if (t < tr) { respira(p, t, .02, 1); habla(p, t, 1); p.boca(t > tf && t < ta ? 'apretada' : 'feliz'); A.preocupa(p, t > tf && t < ta ? .6 : 0);
        alza(p, 1, t > ta ? 1.4 : .6, t); this.ba.visible = false; p.rotation.z = 0; }
      else { const k = ease(cl((t - tr) / .4)); p.position.y = .02 - .18 * k; p.rotation.z = .15 * k; this.ba.visible = true;
        const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + 1.2 + Math.sin(t * 6) * .25; this.ba.rotation.z = -b1.rotation.z + .1; this.ba.tela.rotation.z = Math.sin(t * 9) * .15;
        p.boca('apretada'); A.preocupa(p, 1); p.head.rotation.z = p.head.r0 - .25 * k; if (t > tr) c.ev('whoosh', tr, .3); }
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo(t < tr ? 'Fallar un día: no pasa nada' : 'Rendirte, eso sí', t < tr ? 'el hábito sigue' : 'es lo que te tumba', lt - .05, RY);
    }
  });

  // ---------- 7 · empezar: balanza "empezar algo" vs "dejar algo"; luego sale a caminar en vez de dejar el celular ----------
  escena('empezar', {
    setup() { cuarto();
      this.ba = PM.balanza([.0, .02, .2], { w: 1.8 });
      this.Le = cartel([0, .32, .08], 'EMPEZAR\nALGO', VE, '#0d6b58', .85, .5, this.ba.platos[0]);
      this.Ld = cartel([0, .32, .08], 'DEJAR\nALGO', RO, '#b3261e', .85, .5, this.ba.platos[1]);
      [this.Le, this.Ld].forEach(l => l.scale.setScalar(.001));
      this.fa = PM.flechaAire([-.9, 2.2, .8], null, 1.2); this.fa.rotation.z = Math.PI / 2; this.fa.color(VE); this.fa.scale.setScalar(.001);
      this.fb = PM.flechaAire([.9, 2.2, .8], null, 1.2); this.fb.rotation.z = -Math.PI / 2; this.fb.color(RO); this.fb.scale.setScalar(.001);
      // parte B
      this.B = group([0, 0, 0]); this.B.visible = false;
      this.p = prota([-.45, .02, .5], .6); this.p.visible = false;
      this.ok = PM.marca([-.45, 2.15, .9], true, .7); this.ok.scale.setScalar(.001);
      this.ce = PM.celular([.9, 1.25, .5], { h: .8, pct: 80 }); this.ce.visible = false;
      this.cx = PM.marca([1.1, 1.55, .9], false, .6); this.cx.scale.setScalar(.001);
      this.Lc = cartel([-.45, 2.6, .8], 'SALIR A CAMINAR', VE, '#0d6b58', 1.5, .36); this.Lc.scale.setScalar(.001);
      this.Lt = cartel([0, 2.45, .8], 'OTRO TRUCO', AM, '#8a5a00', 1.3, .4); this.Lt.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), te = c.w('empezar') - .15, td = c.w('dejar') - .15, tc = c.w('cumplen') - .1, tm = c.w('Mejor') - .15, tk = c.w('caminar') - .2, tce = c.w('celular.') - .25;
      const B = t > tm;
      this.ba.visible = !B; this.fa.visible = !B; this.fb.visible = !B;
      this.p.visible = B; this.ce.visible = B;
      if (!B) {
        this.Lt.scale.setScalar(t < te - .1 ? pop(t, .1) : Math.max(.001, 1 - cl((t - te + .1) / .2))); this.Lt.rotation.z = Math.sin(t * 2.4) * .04; if (t > .1) c.ev('pop', .1, .3);
        this.Le.scale.setScalar(pop(t, te)); this.Ld.scale.setScalar(pop(t, td)); if (t > te) c.ev('pop', te, .3); if (t > td) c.ev('pop', td, .3);
        const ki = ease(cl((t - td - .4) / .8)); this.ba.inclina(-.28 * ki + Math.sin(t * 3) * .02 * ki); if (t > td + .4) c.ev('whoosh', td + .4, .3);
        this.fa.scale.setScalar(1.2 * pop(t, td + .9)); this.fb.scale.setScalar(.8 * pop(t, td + 1.1)); this.fa.position.y = 2.2 + Math.sin(t * 4) * .05;
        if (t > td + .9) c.ev('ding', td + .9, .3);
        cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
        rotulo('Proponte EMPEZAR algo', 'cumplen más que al dejar algo', lt - .05, RY);
      } else {
        const p = this.p; A.anda(p, t, 1); A.parpadea(p, t, 1.7); p.boca('feliz'); p.head.rotation.z += Math.sin(t * 7) * .03;
        this.Lc.scale.setScalar(pop(t, tk)); this.ok.scale.setScalar(.7 * pop(t, tk + .3)); if (t > tk) c.ev('pop', tk, .3); if (t > tk + .3) c.ev('ding', tk + .3, .3);
        this.ce.position.y = 1.25 + Math.sin(t * 2.5) * .04; this.ce.rotation.z = Math.sin(t * 2) * .06;
        this.cx.scale.setScalar(.6 * pop(t, tce)); if (t > tce) c.ev('pop', tce, .3);
        cam([.1, 1.2, lerp(10.3, 10.0, ease(cl((t - tm) / 3)))], [.1, 1.15, 0], 34);
        rotulo('Mejor empieza algo', 'que dejar el celular', lt - .05, RY);
      }
    }
  });

  // ---------- 8 · remate: ¿sí haces propósitos o ya ni te molestas? ----------
  escena('remate', {
    setup() { cuarto();
      this.cal = PM.calendarioPared([1.0, 1.55, -.6], { mes: 'ENERO', w: .9, h: .85, hojas: 0 });
      this.p = prota([-.15, .02, .4], .7);
      this.ls = [[0, 'SÍ HAGO', VE, '#0d6b58'], [1, 'YA NI ME\nMOLESTO', RO, '#b3261e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('haces') - .2, tb = c.w('molestas?') - .35;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .6 ? 'apretada' : 'abierta'); if (t < tb + .5) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.05, 1.15, 0], 34);
      rotulo('¿Haces propósitos?', 'o ya ni te molestas', lt - .05, RY);
    }
  });
  P.cierre();
}
