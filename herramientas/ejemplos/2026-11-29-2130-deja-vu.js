// Short 29-nov 21:30 · CARTULINA CHIBI · SHORT LARGO: ¿por qué sientes que YA viviste este momento? (déjà vu)
// Le pasa a ~2 de cada 3 personas. Mito: no es otra vida ni premonición. Cleary (Colorado State): un lugar acomodado como otro
// ya olvidado → familiaridad sin recuerdo; la sensación de "saber qué sigue" no acierta más que al azar. O'Connor (St Andrews):
// la memoria revisándose y avisando de un error, posible señal de memoria sana. Más frecuente de joven y con cansancio/estrés.
// Fuentes: Scientific American, Colorado State University, Live Science, Frontiers for Young Minds.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-29-2130-deja-vu.json OUT ../ejemplos/2026-11-29-2130-deja-vu.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, blob } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const amb = (c = PARED) => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const luz = () => luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
  const afuera = () => { amb(0xbfe3f5); PM.diorama(); luz(); };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const S = (o, k) => o.scale.setScalar(Math.max(.001, k));
  // sillón + lámpara de pie (muebles del cuarto; o.gris = versión deslavada del recuerdo olvidado)
  const muebles = (par, o = {}) => { const g = group(o.pos ?? [0, 0, 0], par), gr = o.gris, s = o.s ?? 1; g.scale.setScalar(s);
    const C = c => gr ? new THREE.Color(c).lerp(new THREE.Color(0xb8b4c4), .75).getHex() : c;
    const so = group([o.sx ?? .55, 0, 0], g);
    PM.pz(blob([[-.55, .05], [-.6, .62], [-.42, .7], [-.38, .4], [.38, .4], [.42, .7], [.6, .62], [.55, .05]]), C(0xff6b5b), [0, 0, 0], so, { tinta: .014, papel: .05 });
    PM.pz(F.rect(.82, .32, .05), C(0xe85a4c), [0, .48, -.03], so, { tinta: .012, papel: .04 });
    PM.det(F.rect(.7, .05, .01), C(0xffffff), [0, .3, .02], so);
    for (const sx of [-1, 1]) PM.pz(F.rect(.06, .1, .02), C(0x8a5a3a), [sx * .45, -.02, -.02], so, { tinta: .01, papel: false });
    const la = group([o.lx ?? -.75, 0, 0], g);
    PM.pz(F.rect(.05, 1.15, .02), C(0x3d3a5a), [0, .6, -.02], la, { tinta: .01, papel: .03 });
    PM.pz(F.poly([[-.2, 0], [.2, 0], [.13, .26], [-.13, .26]]), C(0xffc83d), [0, 1.15, 0], la, { tinta: .012, papel: .04 });
    PM.pz(F.elipse(.18, .04), C(0x3d3a5a), [0, .02, 0], la, { tinta: .01, papel: .03 });
    return g; };
  // personaje que entra al cuarto y se queda congelado: x(t) camina de x0 a x1 y se detiene en tf
  const camino = (t, x0, x1, tf) => lerp(x0, x1, ease(cl(t / tf)));

  // ---------- 1 · gancho: entra al cuarto, se congela… y su copia-eco ya hizo exactamente lo mismo ----------
  escena('gancho', {
    setup() { amb(); this.cu = PM.cuarto({ ventana: [-.95, 2.05], abierta: .6, cuadro: [1.15, 2.15, -2.6] }); luz();
      muebles(null, { pos: [.25, .02, -1.2], sx: .7, lx: -1.35 });
      this.e = PM.fantasma(PM.chibi([.4, .02, -.25], { logo: true, boca: 'abierta' }), .5);
      this.p = PM.chibi([-.85, .02, .3], { logo: true, boca: 'feliz' }); },
    update(lt, c) {
      const t = tw(lt), tx = c.w('EXACTAMENTE') - .1, tf = 1.1, lead = .45;
      this.cu.update(t);
      // el eco va .45 s ADELANTE: llega y se congela primero
      const te = t + lead;
      this.e.position.x = camino(te, -.85, .15, tf) + .55; A.anda(this.e, te, te < tf ? 1 : 0); A.parpadea(this.e, t + 1.9, .2);
      this.p.position.x = camino(t, -.85, .15, tf); A.anda(this.p, t, t < tf ? 1 : 0); A.parpadea(this.p, t + .3, .7);
      const kq = ease(cl((t - tx) / .3));
      [this.p, this.e].forEach((q, i) => { const k = i ? ease(cl((te - tx) / .3)) : kq; A.preocupa(q, k * .8); q.boca(k > .5 ? 'abierta' : 'feliz'); A.ladea(q, k * .35, 1); });
      this.e.opacidad(.75 + .25 * Math.sin(t * 6));
      if (t > tx) A.tiembla(this.p, t, .25 * (1 - cl((t - tx) / .8)), this.p.position.x);
      c.ev('pop', .05, .3); if (t > tx) c.ev('ding', tx, .5);
      cam([0, 1.2, lerp(10.4, 9.6, ease(cl((t - tx) / 1.2)))], [0, 1.15, 0], 34);
      if (t > tx) etiqueta('¿YA LO VIVISTE?', [0, 2.45, .9], lt - tx, 56, '#ff5b5b', true);
      rotulo('¿Ya viviste', 'este momento?', lt - .05, RY);
    }
  });

  // ---------- 2 · se llama déjà vu = "ya visto"; le pasa a dos de cada tres ----------
  escena('nombre', {
    setup() { amb(); this.cu = PM.cuarto({ ventana: [-.95, 2.05], abierta: .6, cuadro: [1.15, 2.15, -2.6] }); luz();
      this.p = PM.chibi([-.8, .02, .3], { logo: true, boca: 'feliz', escala: .85 });
      this.l1 = PM.letrero([.45, 2.0, .5], 'DÉJÀ VU', { w: 1.5, h: .46, color: 0xffffff, borde: 0x7b5cff, tinta: '#5a3fd6' });
      this.l2 = PM.letrero([.45, 1.35, .55], '= «YA VISTO»', { w: 1.5, h: .4, hilos: false, color: 0xfff6e0, borde: 0xffc83d, tinta: '#1f1b2e' });
      this.g = PM.personitas([.0, .95, .6], 3, { porFila: 3, sep: .8, s: 2.6, color: 0xffc83d }); },
    update(lt, c) {
      const t = tw(lt), td = c.w('déjà') - .1, tf = c.w('francés') - .1, tp = c.w('pasa') - .15, tdos = c.w('dos') - .05, ttr = c.w('tres') - .05;
      this.cu.update(t); A.parpadea(this.p, t + .8, .4);
      const kout = ease(cl((t - tp) / .35));
      this.p.position.x = -.8 - kout * .3; S(this.p, .85 * (1 - kout)); this.p.boca(t < tp ? (Math.sin(t * 9) > 0 ? 'abierta' : 'feliz') : 'feliz');
      A.ladea(this.p, t > tf && t < tp ? .3 : 0, 1); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + (t > td && t < tp ? 2.2 + Math.sin(t * 6) * .1 : 0);
      S(this.l1, pop(t, td, .4) * (1 - kout)); this.l1.columpia(t, .04);
      S(this.l2, pop(t, tf, .4) * (1 - kout));
      S(this.g, pop(t, tp + .1, .4)); this.g.marca(t > tdos ? 2 : 0, t);
      c.ev('pop', td, .5); if (t > tf) c.ev('pop', tf, .5); if (t > tp) c.ev('whoosh', tp, .4); if (t > tdos) c.ev('ding', tdos, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > ttr) etiqueta('2 DE CADA 3', [0, 2.3, .9], lt - ttr, 60, '#ffd640', true);
      rotulo(t < tp ? 'Déjà vu' : '¡A casi todos!', t < tp ? 'en francés: ya visto' : 'dos de cada tres', lt - (t < tp ? .05 : tp), RY);
    }
  });

  // ---------- 3 · mito: ni otra vida ni aviso del futuro (las burbujas revientan con un tache) ----------
  const burbuja = (pos, dibujo) => { const g = group(pos); PM.pz(F.circ(.5), 0xffffff, [0, 0, 0], g, { tinta: .018, papel: .06 });
    g.d = group([0, .02, .03], g); dibujo(g.d); g.x = PM.marca([0, 0, .2], false, 1.6, g); return g; };
  const castillo = d => { PM.pz(F.rect(.42, .3, .02), 0xb8a0e0, [0, -.12, 0], d, { tinta: .01, papel: false });
    for (const x of [-.2, .2]) { PM.pz(F.rect(.12, .44, .02), 0xa58ad8, [x, -.05, .01], d, { tinta: .01, papel: false }); PM.pz(F.poly([[-.09, 0], [.09, 0], [0, .14]]), 0xff6b9b, [x, .17, .012], d, { tinta: .01, papel: false }); }
    PM.det(F.rect(.1, .14, .01), 0x5a3fd6, [0, -.2, .02], d); };
  const bola = d => { PM.pz(F.circ(.2), 0x9b7bff, [0, .05, 0], d, { tinta: .012, papel: false }); PM.det(F.elipse(.06, .04), 0xffffff, [-.07, .12, .01], d, .5);
    PM.det(F.estrella(4, .06, .02), 0xfff2a8, [.06, .02, .012], d); PM.pz(F.poly([[-.16, -.2], [.16, -.2], [.1, -.12], [-.1, -.12]]), 0x8a5a3a, [0, 0, .005], d, { tinta: .01, papel: false }); };
  escena('mito', {
    setup() { afuera();
      this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'apretada', escala: .9 });
      this.b1 = burbuja([-.75, 2.0, .5], castillo); this.b2 = burbuja([.75, 2.0, .5], bola);
      this.c = [[-.35, 1.45, .07], [.35, 1.45, .07]].map(([x, y, r]) => PM.pz(F.circ(r), 0xffffff, [x, y, .45], null, { tinta: .012, papel: .03 })); },
    update(lt, c) {
      const t = tw(lt), t1 = c.w('recuerdo') - .1, x1 = c.w('ni') - .1, t2 = c.w('aviso') - .15, x2 = c.w('futuro') + .25;
      A.parpadea(this.p, t + 2.0, .5); this.p.rotation.y = Math.sin(t * 9) * .18 * (t > x1 ? 1 : .3);
      this.p.boca(t < .5 ? 'abierta' : 'apretada'); this.p.position.y = .02 + Math.abs(Math.sin(t * 3)) * .02;
      [[this.b1, t1, x1, this.c[0]], [this.b2, t2, x2, this.c[1]]].forEach(([b, ta, tx, ci], i) => {
        S(b, pop(t, ta, .35) * (t > tx ? 1 + ease(cl((t - tx) / .12)) * .12 : 1)); b.position.y = 2.0 + Math.sin(t * 2 + i) * .04;
        b.d.visible = !(t > tx + .1); b.children[0].visible = !(t > tx + .1); S(b.x, pop(t, tx + .08, .3)); S(ci, pop(t, ta - .1, .25) * (t > tx + .1 ? 0 : 1)); });
      c.ev('pop', t1, .4); if (t > x1) c.ev('pop', x1, .6); if (t > t2) c.ev('pop', t2, .4); if (t > x2) c.ev('pop', x2, .6);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      etiqueta('MITO', [0, 2.62, .9], lt - .05, 54, '#ff5b5b', true);
      if (t > t1) etiqueta('OTRA VIDA', [-.75, 1.25, .9], lt - t1, 38, '#ffffff', true);
      if (t > t2) etiqueta('FUTURO', [.75, 1.25, .9], lt - t2, 38, '#ffffff', true);
      rotulo('Ni otra vida', 'ni aviso del futuro', lt - .05, RY);
    }
  });

  // ---------- 4 · un lugar acomodado como otro que olvidaste → el cerebro busca el recuerdo y el cajón está vacío ----------
  const cartel = (pos, gris) => { const g = group(pos); g.scale.setScalar(.85); PM.pz(F.rect(1.3, 1.25, .04), gris ? 0xd9d6e0 : 0xfde3c4, [0, 0, 0], g, { tinta: .016, papel: .06 });
    PM.det(F.rect(1.3, .32, .01), gris ? 0xc4bfcc : 0xc98f5e, [0, -.47, .02], g);
    const v = group([-.3, .27, .03], g); PM.pz(F.rect(.4, .32, .02), gris ? 0xf0eef4 : 0xffffff, [0, 0, 0], v, { tinta: .01, papel: false }); PM.det(F.rect(.34, .26, .01), gris ? 0xc9d4dc : 0x8fd3ff, [0, 0, .012], v);
    muebles(g, { pos: [.05, -.42, .04], s: .5, sx: .55, lx: -.65, gris });
    if (gris) PM.fantasma(g, .7, 0xeeeeff); return g; };
  escena('lugar', {
    setup() { afuera();
      this.a = cartel([-.7, 1.35, .3], false); this.b = cartel([.7, 1.35, .25], true);
      this.fl = [1.55, 1.12, .62].map(y => { const f = group([0, y, .6]); PM.pz(F.rect(.42, .05, .02), 0x7b5cff, [0, 0, 0], f, { tinta: .008, papel: .02 });
        PM.pz(F.poly([[0, .08], [.12, 0], [0, -.08]]), 0x7b5cff, [.24, 0, 0], f, { tinta: .008, papel: .02 }); PM.pz(F.poly([[0, .08], [-.12, 0], [0, -.08]]), 0x7b5cff, [-.24, 0, 0], f, { tinta: .008, papel: .02 }); return f; });
      this.ce = PM.cerebro([-.55, 1.15, .4], .45, { expr: 'feliz' });
      this.ar = PM.archivero([.25, .02, .3], { n: 3, w: .8, h: 1.4, vacios: [1] }); },
    update(lt, c) {
      const t = tw(lt), tac = c.w('acomodado') - .1, tol = c.w('olvidaste') - .1, tce = c.w('cerebro') - .2, tre = c.w('reconoce') - .1, tha = c.w('halla') - .25;
      const k2 = ease(cl((t - tce) / .45));
      // parte 1: los dos cuartos (hoy / olvidado) con flechas que unen los muebles
      [this.a, this.b].forEach((g, i) => { g.position.x = (i ? .7 : -.7) + (i ? 1 : -1) * k2 * 2.2; S(g, .85 * (i ? pop(t, tac - .3, .4) : pop(t, 0, .3))); g.rotation.z = Math.sin(t * 2 + i * 2) * .02; });
      if (this.b.opacidad) this.b.opacidad(.85 + .15 * Math.sin(t * 5));
      this.fl.forEach((f, i) => { S(f, pop(t, tac + .35 + i * .2, .3) * (1 - k2)); f.position.x = Math.sin(t * 4 + i) * .02; });
      // parte 2: cerebro + archivero (aparecen en "cerebro")
      S(this.ce, pop(t, tce, .4)); S(this.ar, pop(t, tce + .1, .4));
      A.parpadea(this.ce, t + .6, .3); this.ce.position.y = 1.15 + Math.sin(t * 3) * .04;
      this.ce.cara(t > tha + .35 ? 'triste' : t > tre ? 'abierta' : 'feliz');
      const ab = ease(cl((t - tha) / .35)); this.ar.abre(1, ab);
      this.ce.position.x = -.55 + ab * .12; this.ce.rotation.z = -ab * .15;
      c.ev('pop', .05, .3); if (t > tac) c.ev('whoosh', tac, .4); if (t > tce) c.ev('whoosh', tce, .4); if (t > tre) c.ev('ding', tre, .5); if (t > tha) c.ev('pop', tha, .5);
      cam([0, 1.2, lerp(10.4, 9.8, ease(cl((t - tce) / 3)))], [0, 1.15, 0], 34);
      if (t < tce) { etiqueta('HOY', [-.7, 2.3, .9], lt - .1, 44, '#ffffff', true); if (t > tac - .3) etiqueta('YA OLVIDADO', [.7, 2.3, .9], lt - tac + .3, 40, '#ffd640', true); }
      else if (t < tha) etiqueta('¡ME SUENA!', [-.55, 2.2, .9], lt - tre, 50, '#ffffff', true);
      else etiqueta('CAJÓN VACÍO', [0, 2.3, .9], lt - tha, 50, '#ff5b5b', true);
      rotulo(t < tce ? 'Se acomoda igual' : 'Te suena…', t < tce ? 'que otro lugar' : 'pero no hay recuerdo', lt - (t < tce ? .05 : tce), RY);
    }
  });

  // ---------- 5 · SORPRESA: juraban saber qué seguía… y le atinaban como si adivinaran ----------
  escena('sorpresa', {
    setup() { amb(0xe4ddf7); PM.cuarto({ sinVentana: true, pared: 0xe4ddf7, piso: 0xb7aed6, cuadro: [-1.6, 2.6, -2.6] }); luz();
      const pa = this.pa = group([.4, 1.45, .2]); PM.pz(F.rect(1.6, 1.05, .05), 0x2b2f4a, [0, 0, 0], pa, { tinta: .016, papel: .06 });
      PM.pz(F.rect(1.45, .9, .02), 0x8fd3ff, [0, 0, .02], pa, { tinta: false, papel: false });
      PM.pz(F.rect(.08, .5, .02), 0x2b2f4a, [0, -.75, -.02], pa, { tinta: .01, papel: .04 }); PM.pz(F.rect(.6, .08, .02), 0x2b2f4a, [0, -1.0, -.02], pa, { tinta: .01, papel: .04 });
      this.mini = muebles(pa, { pos: [.05, -.42, .05], s: .55, sx: .5, lx: -.6 });
      this.q = PM.pregunta([.4, 1.5, .45], .8);
      this.x = PM.marca([.4, 1.45, .6], false, 2.4);
      this.p = PM.chibi([-.85, .02, .35], { logo: true, boca: 'feliz', escala: .8 }); },
    update(lt, c) {
      const t = tw(lt), tj = c.w('juraba') - .15, tv = c.w('venía') - .1, ta = c.w('atinó') - .1, tig = c.w('igual') - .1;
      A.parpadea(this.p, t + 1.4, .9);
      // pantalla: el cuarto chiquito "cambia" y aparece el signo de pregunta (¿qué sigue?)
      this.mini.position.x = .05 + Math.sin(t * 2) * .03; S(this.q, pop(t, .35, .35) * (t > ta ? 0 : 1)); this.q.rotation.z = Math.sin(t * 5) * .12;
      const kj = ease(cl((t - tj) / .3));
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + kj * (t < ta ? 2.4 + Math.sin(t * 8) * .12 : 1.0);
      this.p.position.y = .02 + (t > tj && t < ta ? Math.abs(Math.sin(t * 7)) * .06 : 0);
      this.p.boca(t > ta + .2 ? 'apretada' : t > tj ? 'abierta' : 'feliz'); A.preocupa(this.p, t > ta + .2 ? .9 : 0); A.ladea(this.p, t > tig ? .3 : 0, 1);
      S(this.x, pop(t, ta, .35)); this.x.rotation.z = Math.sin(t * 3) * .05;
      if (t > ta) A.tiembla(this.pa, t, .15 * (1 - cl((t - ta) / .5)), .4);
      c.ev('pop', .35, .3); if (t > tj) c.ev('whoosh', tj, .4); if (t > ta) c.ev('pop', ta, .6); if (t > tig) c.ev('ding', tig, .5);
      cam([-.05, 1.2, lerp(10.4, 9.7, ease(cl(lt / 6)))], [-.05, 1.15, 0], 34);
      if (t > tj && t < ta) etiqueta('¡YA SÉ QUÉ SIGUE!', [-.1, 2.45, .9], lt - tj, 50, '#ffffff', true);
      if (t > tig) etiqueta('IGUAL QUE ADIVINAR', [0, 2.45, .9], lt - tig, 48, '#ffd640', true);
      rotulo(t < ta ? 'Lo más loco' : '¡No le atinó!', t < ta ? 'el experimento' : 'puro azar', lt - (t < ta ? .05 : ta), RY);
    }
  });

  // ---------- 6 · otra idea: tu memoria se revisa sola, avisa que algo no cuadra… señal de cerebro sano ----------
  escena('revision', {
    setup() { amb(0xdff3e6); PM.cuarto({ sinVentana: true, pared: 0xdff3e6, piso: 0xa9d6b8, cuadro: [1.6, 2.7, -2.6] }); luz();
      this.ar = PM.archivero([.2, .02, .2], { n: 3, w: .75, h: 1.5 });
      this.ce = PM.cerebro([-.6, 1.2, .45], .5, { expr: 'feliz' });
      this.lu = PM.lupa([-.05, 1.3, .7], .26, { fondo: 0xe8f6ff });
      this.roja = PM.pz(F.rect(.14, .5, .01), 0xff5b5b, [0, 0, 0], null, { tinta: .01, papel: .03 });
      this.ok = PM.marca([-.6, 2.0, .7], true, 1.4); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('revisándose') - .1, tc = c.w('cuadra') - .4, tpo = c.w('Podría') - .1, ts = c.w('sano') - .2;
      A.parpadea(this.ce, t + 2.2, .5);
      this.ce.position.y = 1.2 + Math.sin(t * 3) * .04;
      // la lupa recorre los cajones abiertos, de uno en uno
      const fase = cl((t - tr) / 2.4), cj = Math.min(2, Math.floor(fase * 3));
      [0, 1, 2].forEach(i => this.ar.abre(i, t > tr && t < tpo ? (i === cj ? ease(cl((fase * 3 - i) * 3)) : 0) : (i === 1 && t >= tpo ? .0 : 0)));
      const cyj = 1.52 - .25 - cj * .5;
      const lx = t < tr ? -.05 : lerp(.6, .85, (fase * 3) % 1), ly = t < tr ? 1.3 : cyj + .1 + Math.sin(t * 6) * .03;
      this.lu.position.set(t < tpo ? lx : lerp(lx, -.15, ease(cl((t - tpo) / .4))), t < tpo ? ly : lerp(ly, 1.0, ease(cl((t - tpo) / .4))), .7);
      // algo no cuadra: una carpeta roja salta del cajón
      const kr = ease(cl((t - tc) / .3)); this.roja.visible = t > tc && t < tpo + .3; this.roja.position.set(.75, cyj + .25 + kr * .45, .5); this.roja.rotation.z = Math.sin(t * 14) * .2 * kr;
      this.ce.cara(t > tpo ? 'feliz' : t > tc ? 'abierta' : 'duda');
      S(this.ok, pop(t, ts, .35)); this.ok.rotation.z = Math.sin(t * 3) * .06;
      this.ce.rotation.z = t > tpo ? Math.sin(t * 6) * .06 : 0;
      c.ev('whoosh', .05, .35); if (t > tr) c.ev('pop', tr, .4); if (t > tc) c.ev('pop', tc, .6); if (t > ts) c.ev('ding', ts, .6);
      const zc = t < tpo ? 10.4 : lerp(10.4, 9.6, ease(cl((t - tpo) / 1.5)));
      cam([lerp(0, -.2, ease(cl((t - tpo) / 1.5))), 1.2, zc], [lerp(0, -.2, ease(cl((t - tpo) / 1.5))), 1.15, 0], 34);
      if (t > tc && t < tpo) etiqueta('¡ALGO NO CUADRA!', [0, 2.45, .9], lt - tc, 50, '#ff5b5b', true);
      if (t > ts) etiqueta('MEMORIA SANA', [-.2, 2.5, .9], lt - ts, 52, '#2ec4a6', true);
      rotulo(t < tpo ? 'Otra idea' : '¿Señal de', t < tpo ? 'tu memoria se revisa' : 'un cerebro sano?', lt - (t < tpo ? .05 : tpo), RY);
    }
  });

  // ---------- 7 · pasa más de joven, o cansado y estresado (ojeras, café y barra de cansancio) ----------
  escena('cansado', {
    setup() { amb(); this.cu = PM.cuarto({ ventana: [-1.0, 2.05], noche: true, abierta: 1, cuadro: [-1.9, 2.3, -2.6] }); luz();
      this.p = PM.chibi([-.25, .02, .3], { logo: true, boca: 'feliz', escala: .9 }); this.oj = PM.ojeras(this.p); this.oj(0);
      this.tz = PM.taza([0, -.5, .08], this.p.brazos[1]);
      const b = this.barra = group([.95, .55, .4]); PM.pz(F.rect(.34, 1.3, .03), 0xffffff, [0, .65, 0], b, { tinta: .016, papel: .05 });
      this.fill = group([0, .08, .02], b); PM.det(F.rect(.24, 1.14, .01), 0xff5b5b, [0, .57, 0], this.fill); },
    update(lt, c) {
      const t = tw(lt), tj = c.w('joven') - .1, tca = c.w('cansado') - .1, tes = c.w('estresado') - .1;
      this.cu.update(t); A.parpadea(this.p, t + .9, .3);
      const kc = ease(cl((t - tca) / 1.2)); this.oj(kc);
      this.fill.scale.y = Math.max(.001, .1 + kc * .8 + (t > tes ? ease(cl((t - tes) / .5)) * .1 : 0));
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + .9 + Math.sin(t * 2) * .06;
      this.p.boca(t > tca + .4 && t < tca + 1.1 ? 'abierta' : t > tca ? 'apretada' : 'feliz'); A.preocupa(this.p, kc * .8);
      this.p.position.y = .02 + (t < tca ? Math.abs(Math.sin(t * 5)) * .05 : 0); A.ladea(this.p, kc * .25, -1);
      if (t > tes) A.tiembla(this.p, t, .4, -.25);
      c.ev('pop', .05, .3); if (t > tj) c.ev('ding', tj, .4); if (t > tca) c.ev('whoosh', tca, .5); if (t > tes) c.ev('pop', tes, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tj && t < tca) etiqueta('MÁS DE JOVEN', [0, 2.45, .9], lt - tj, 52, '#ffffff', true);
      if (t > tca) etiqueta('CANSANCIO', [.85, 2.25, .9], lt - tca, 40, '#ff5b5b', true);
      rotulo(t < tca ? 'Más de joven' : 'Y cansado', t < tca ? '' : 'o estresado', lt - (t < tca ? .05 : tca), RY);
    }
  });

  // ---------- 8 · remate A o B: ¿te da miedito o te da risa? ----------
  escena('remate', {
    setup() { afuera();
      this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'abierta', escala: .8 });
      this.ls = [[0, 'ME DA MIEDITO', 0x7b5cff, '#5a3fd6'], [1, 'ME DA RISA', 0xffa53d, '#c4661a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .62, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('miedito') - .2, tb = c.w('risa') - .2;
      A.parpadea(this.p, t + 1.1, .4); this.p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .5 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .5 * k + Math.sin(t * 3 + i * 2) * .04; });
      A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, t < tb ? -1 : 1); A.preocupa(this.p, t > ta && t < tb ? .7 : 0);
      this.p.boca(t > tb + .3 ? 'feliz' : 'abierta');
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Te da miedito', 'o te da risa?', lt - .05, RY);
    }
  });
  P.cierre();
}
