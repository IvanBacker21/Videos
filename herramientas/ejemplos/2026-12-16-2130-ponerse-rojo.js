// Short 16-dic 21:30 (LARGO ~39 s) · CARTULINA CHIBI · ¿Por qué te pones rojo cuando te da pena?
// Sonrojo: la pena activa el sistema nervioso simpático y suelta adrenalina, que abre las venitas de la cara y llega más sangre; es
// involuntario y pasa en todos los tonos de piel (en piel oscura se nota menos). Universidad de Ámsterdam (2024): al verse cantando karaoke,
// los cachetes se calentaron más que al ver a otros. Darwin: "la más peculiar y humana de las expresiones". Dijk y otros (Emotion, 2009):
// las caras sonrojadas parecieron más agradables y confiables. Fuentes: Mental Floss, Scientific American, BPS Research Digest, UvA.
// Pieza nueva: PM.sonrojo (velo rojo, cachetes con rayitas, orejas rojas y vaporcito; g.set(k, t)).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-16-2130-ponerse-rojo.json OUT ../ejemplos/2026-12-16-2130-ponerse-rojo.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, tubo } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6;
  const sube = (a, b, t, t0, d = .6) => lerp(a, b, ease(cl((t - t0) / d)));

  // ---- personajes ----
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const amigo = (pos, es = .62, o = {}) => PM.chibi(pos, { ropa: 0xff8a3d, pantalon: 0x3a4a6a, tenis: 0x2b2f4a, pelo: 'cola', colPelo: 0x5a3a22, escala: es, boca: 'feliz', ...o });
  const amiga2 = (pos, es = .62, o = {}) => PM.chibi(pos, { ropa: 0x7b5cff, pantalon: 0x2b2f4a, tenis: 0xffc83d, pelo: 'chongo', colPelo: 0x2a1a10, escala: es, boca: 'feliz', ...o });
  // jitomate chibi
  const jitomate = (pos, r = .26) => { const g = group(pos); PM.pz(F.circ(r), 0xe8283c, [0, 0, 0], g, { tinta: .014, papel: .05 });
    PM.det(F.elipse(r * .3, r * .18), 0xff8a8a, [-r * .45, r * .45, .014], g, .5); PM.pz(F.estrella(5, r * .5, r * .2), 0x3aa35a, [0, r * .9, .02], g, { tinta: .01, papel: .03 });
    g.head = group([0, -r * .1, .02], g); g.head.ojos = [-1, 1].map(sx => { const e = group([sx * r * .3, 0, 0], g.head); PM.det(F.elipse(r * .1, r * .17), P.INK, [0, 0, 0], e); PM.det(F.circ(r * .04), 0xffffff, [r * .03, r * .06, .003], e); return e; });
    PM.det(F.arco(r * .2, r * .07, Math.PI * 1.15, Math.PI * 1.85), 0x5a1020, [0, -r * .05, .02], g.head); return g; };
  // par de ojos de papel que miran a un punto
  const ojosPapel = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); const n = group([0, 0, 0], g); g.pup = [-1, 1].map(sx => { PM.pz(F.elipse(.1, .13), 0xffffff, [sx * .12, 0, 0], n, { tinta: .016, papel: .04 });
      return PM.det(F.circ(.05), P.INK, [sx * .12, 0, .016], n); });
    g.head = { ojos: [n] }; g.mira = (x, y) => { const d = Math.hypot(x, y) || 1; g.pup.forEach((p, i) => p.position.set((i ? .12 : -.12) + x / d * .04, y / d * .05, .016)); }; return g; };
  // micrófono
  const micro = (par) => { const g = group([0, 0, .06], par); PM.pz(F.rect(.07, .3, .03), 0x2b2f4a, [0, -.12, 0], g, { tinta: .01, papel: .03 });
    PM.pz(F.circ(.085), 0xb8c0cc, [0, .08, .01], g, { tinta: .012, papel: .03 }); for (const x of [-.04, 0, .04]) PM.det(F.rect(.008, .14, .002), 0x7a8496, [x, .08, .024], g); return g; };
  const enMano = (p, i, obj, rot = 0) => { const br = p.brazos[i], h = group([0, -.5, .08], br); const m = obj(h); h.sigue = () => { h.rotation.z = -br.rotation.z + rot; }; h.sigue(); return h; };
  // pantalla de karaoke / tele plana con un chibi chiquito adentro
  const pantalla = (pos, w, h, quien, o = {}) => { const g = group(pos); PM.pz(F.rect(w + .12, h + .12, .06), 0x2b2f4a, [0, 0, 0], g, { tinta: .016, papel: .06 });
    PM.det(F.rect(w, h, .04), o.fondo ?? 0x3a5a9a, [0, 0, .016], g); PM.det(F.elipse(w * .18, h * .1), 0x5a7ac0, [-w * .25, h * .3, .02], g);
    g.letra = [0, 1].map(i => PM.det(F.rect(w * (i ? .5 : .7), .045, .02), 0xffffff, [0, -h * .3 - i * .08, .024], g));
    g.bola = PM.det(F.circ(.035), AM, [0, -h * .3 + .07, .026], g);
    g.ch = quien([0, -h / 2 + .03, .05], o.es ?? .27); g.add(g.ch);
    for (const sx of [-1, 1]) PM.pz(F.rect(.06, .14, .02), 0x2b2f4a, [sx * w * .3, -h / 2 - .12, -.02], g, { tinta: .01, papel: .03 });
    g.update = t => { const k = (t * .5) % 1; g.bola.position.x = lerp(-w * .35, w * .25, k); g.bola.position.y = -h * .3 + .07 + Math.abs(Math.sin(k * Math.PI * 4)) * .07;
      g.letra[0].scale.x = .6 + .4 * ((t * .5) % 1); }; return g; };

  // ---- escenario: convivio navideño (papel picado, pino y regalos) ----
  const PARED = 0xffe2c4;
  const picado = () => { const g = group([0, 2.98, -1.6]); const cols = [0xff4f6d, 0xffc83d, 0x2ec4a6, 0x7b5cff, 0x3d9bff, 0xff8fc0];
    PM.det(tubo([[-2.6, .02], [0, -.06], [2.6, .02]], .012, .012), 0xffffff, [0, 0, .02], g);
    g.b = []; for (let i = -6; i <= 6; i++) { const f = group([i * .42, 0, 0], g); f.f = i * .7;
      PM.pz(F.rect(.36, .4, .01), cols[(i + 12) % 6], [0, -.22, 0], f, { tinta: .008, papel: .025 });
      PM.det(F.poly([[-.1, -.14], [0, -.06], [.1, -.14], [0, -.22]]), 0xffffff, [0, -.12, .014], f);
      for (const x of [-.11, 0, .11]) PM.det(F.circ(.025), 0xffffff, [x, -.34, .014], f); g.b.push(f); }
    g.update = t => g.b.forEach(f => f.rotation.z = Math.sin(t * 1.8 + f.f) * .06); return g; };
  const salon = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ sinVentana: true, pared: PARED, cuadro: o.cuadro ?? [1.5, 1.75, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    const pi = picado(); const pn = o.pino ? PM.pinoNavidad(o.pino, { s: o.sPino ?? .95 }) : null;
    if (o.pino) [[-.45, .15, 0xe8283c, AM], [.4, .12, 0x3d9bff, 0xffffff], [0, .1, 0x2ec4a6, 0xff5b5b]].forEach(([x, y, c, c2], i) => PM.caja([o.pino[0] + x, y + .02, o.pino[2] + .45 + i * .05], .32 - i * .04, .26 - i * .03, c, null, { color2: c2 }));
    return { update(t) { pi.update(t); pn?.update(t); } }; };

  // ---------- 1 · gancho: abre su regalo frente a todos y se pone rojo como jitomate ----------
  escena('gancho', {
    setup() { this.s = salon({ pino: [-1.15, .02, -1.0] }); this.p = prota([0, .02, .45], .66, { boca: 'abierta' }); this.so = PM.sonrojo(this.p);
      this.a = amigo([-.98, .02, .1], .5); this.b = amiga2([.98, .02, .1], .5);
      this.re = group([0, .62, .75]); PM.caja([0, 0, 0], .5, .36, 0xe8283c, this.re, { color2: AM }); this.tapa = PM.caja([0, .26, .02], .56, .12, 0xe8283c, this.re, { color2: AM });
      this.mo = PM.pz(F.estrella(4, .12, .04), AM, [0, .36, .04], this.re, { tinta: .01, papel: .03 });
      this.ji = jitomate([.92, 1.95, .8]); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tr = c.w('rojo') - .25, tj = c.w('jitomate') - .1;
      this.s.update(t);
      // el regalo se abre de golpe al inicio
      const ka = ease(cl((t - .1) / .4)); this.tapa.position.y = .26 - ka * .5 + Math.sin(ka * Math.PI) * .25; this.tapa.rotation.z = -ka * .6; this.tapa.position.x = ka * .5; this.mo.position.y = .36 - ka * .5 + Math.sin(ka * Math.PI) * .25; this.mo.position.x = ka * .5;
      if (t > .1) c.ev('pop', .1, .5);
      // se va poniendo rojo
      const k = sube(0, 1, t, tr, .9); this.so.set(k, t); A.parpadea(p, t, .5); respira(p, t);
      p.boca(t < tr ? 'abierta' : 'apretada'); A.preocupa(p, .7 * k); p.head.rotation.z = p.head.r0 + Math.sin(t * 9) * .03 * k;
      p.brazos.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * .45);
      if (t > tr) c.ev('whoosh', tr, .5);
      // los demás lo miran y se ríen
      [this.a, this.b].forEach((q, i) => { A.parpadea(q, t, 1 + i * 1.3); respira(q, t, .02, i); q.boca(t > tr ? 'abierta' : 'feliz'); A.ladea(q, .2, i ? 1 : -1);
        const br = q.brazos[i ? 0 : 1]; br.rotation.z = br.r0 + (i ? -1 : 1) * (t > tr ? 1.3 + Math.sin(t * 6) * .1 : .2); });
      this.ji.scale.setScalar(pop(t, tj, .35)); this.ji.rotation.z = Math.sin(t * 3) * .1; A.parpadea(this.ji, t, .8); if (t > tj) c.ev('pop', tj, .5);
      cam([0, 1.2, lerp(10.6, 9.9, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué te pones rojo', 'cuando te da pena?', lt - .05, RY);
    }
  });

  // ---------- 2 · adrenalina: todos te miran; una gota de ADRENALINA sube y ¡pum! ----------
  escena('adrenalina', {
    setup() { this.s = salon(); this.p = prota([0, .02, .45], .66, { boca: 'apretada' }); this.so = PM.sonrojo(this.p);
      this.ojos = [[-1.12, 1.95], [1.12, 1.95], [-1.2, 1.15], [1.2, 1.15], [-1.08, .38], [1.08, .38]].map(([x, y], i) => { const o = ojosPapel([x, y, .6], 1.05); o.i = i; return o; });
      this.go = group([0, .75, .8]); const gt = PM.pz(F.gota(.32), AM, [0, 0, 0], this.go, { tinta: .012, papel: .04 }); gt.rotation.z = Math.PI;
      PM.det(F.elipse(.025, .04), 0xfff3c4, [-.04, .05, .014], this.go); this.go.scale.setScalar(.001);
      this.L = cartel([0, 2.38, .7], 'ADRENALINA', AM, '#8a5a00', 1.5, .42); this.su = cartel([0, 2.38, .7], '¡COMO EN UN SUSTO!', RO, '#a02a20', 2.0, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, to = c.w('todos') - .15, ta = c.w('adrenalina') - .15, ts = c.w('susto') - .15;
      this.s.update(t);
      this.ojos.forEach(o => { const t0 = to + o.i * .09; o.scale.setScalar(1.05 * pop(t, t0, .3)); o.mira(-o.position.x, 1.0 - o.position.y); A.parpadea(o, t, o.i * .55 + .3); });
      if (t > to) c.ev('pop', to, .6);
      // la gota sube del pecho a la cabeza
      const kg = cl((t - ta) / .7); this.go.scale.setScalar(t < ta ? .001 : (kg < .85 ? .9 : Math.max(.001, .9 * (1 - (kg - .85) / .15) * 1.2)));
      this.go.position.y = lerp(.6, 1.45, ease(kg)); if (t > ta) c.ev('whoosh', ta, .6);
      this.L.scale.setScalar(pop(t, ta, .35) * (t < ts ? 1 : .001)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > ta) c.ev('ding', ta + .1, .5);
      this.su.scale.setScalar(pop(t, ts, .3)); this.su.rotation.z = Math.sin(t * 3) * .03; if (t > ts) c.ev('impact', ts, .7);
      const k = t < ta + .6 ? sube(.35, .55, t, to, .8) : sube(.55, 1, t, ta + .6, .4); this.so.set(k, t);
      A.parpadea(p, t, 1.2); A.preocupa(p, .6 + .3 * (t > ts ? 1 : 0)); p.boca(t > ts ? 'abierta' : 'apretada');
      const br = t > ts ? Math.max(0, 1 - (t - ts) / .5) : 0; p.position.y = .02 + Math.sin(br * Math.PI) * .18 + (t < ts ? Math.abs(Math.sin(t * 2.6)) * .02 : 0);
      p.brazos.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (t > ts ? 1.1 + Math.sin(t * 9) * .08 : .12));
      p.head.rotation.z = p.head.r0 + (t > to && t < ts ? Math.sin(t * 2.2) * .12 : 0);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 4.5)))], [0, 1.2, 0], 34);
      rotulo('Todos te miran y', 'sueltas adrenalina', lt - .05, RY);
    }
  });

  // ---------- 3 · venas: acercamiento al cachete; las venitas se abren, llega sangre y se encienden ----------
  escena('venas', {
    setup() { const RS = 0xffd9de; ambiente({ top: RS, bottom: RS, fog: RS, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
      this.s = { update() {} }; this.p = prota([-.38, -1.0, .3], 1.25, { boca: 'apretada' }); this.so = PM.sonrojo(this.p, { vapor: false });
      this.lu = group([.78, 1.78, .7]); PM.pz(F.circ(.56), 0xf2c09a, [0, 0, 0], this.lu, { tinta: .018, papel: .07 });
      this.ro = new THREE.Mesh(new THREE.CircleGeometry(.55, 48), new THREE.MeshBasicMaterial({ color: 0xff3b4f, transparent: true, opacity: 0, depthWrite: false })); this.ro.position.z = .06; this.lu.add(this.ro);
      this.ve = PM.venas([0, 0, .03], { R: .48, grosor: .055, nivel: 3, semilla: 11 }, this.lu);
      this.bs = Array.from({ length: 9 }, (_, i) => { const b = PM.pz(F.circ(.035), 0xc8102e, [0, 0, .09], this.lu, { tinta: .008, papel: false }); b.i = i; return b; });
      this.hi = PM.det(tubo([[0, 0], [.2, .22], [.36, .4]], .016, .016), 0xffffff, [.06, .9, .66]);
      this.L1 = cartel([.86, .98, .8], 'VENITAS', 0xd9263c, '#8a1020', 1.0, .36); this.L2 = cartel([.86, .98, .8], 'SE ABREN', 0xd9263c, '#8a1020', 1.05, .36);
      this.es = [[-.95, .92], [.25, .62], [-.62, 1.85]].map(([x, y]) => PM.pz(F.estrella(4, .1, .035), 0xffffff, [x, y, .8], null, { tinta: .01, papel: false })); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tv = c.w('venitas') - .15, tab = c.w('abren') - .1, ts = c.w('sangre') - .15, te = c.w('encienden') - .15;
      this.s.update(t);
      this.lu.scale.setScalar(pop(t, tv - .05, .35)); this.hi.scale.setScalar(pop(t, tv - .05, .35)); if (t > tv) c.ev('pop', tv, .5);
      this.ve.crece(cl((t - tv) / .9)); const ka = ease(cl((t - tab) / .5)); this.ve.scale.setScalar(1 + .14 * ka + Math.sin(t * 7) * .02 * ka);
      this.L1.scale.setScalar(pop(t, tv, .3) * (t < tab ? 1 : .001)); this.L2.scale.setScalar(pop(t, tab, .3)); this.L2.rotation.z = Math.sin(t * 2.4) * .03; if (t > tab) c.ev('ding', tab, .5);
      // puntitos de sangre que corren hacia arriba por la lupa
      this.bs.forEach(b => { const q = ((t - ts) * .7 + b.i / 9) % 1, on = t > ts; b.visible = on && q > .03 && q < .97;
        const x = Math.sin(b.i * 2.4) * .28 + Math.sin(q * 6 + b.i) * .05; b.position.set(x, lerp(-.42, .42, q), .09); b.scale.setScalar(Math.sin(q * Math.PI) + .2); });
      if (t > ts) c.ev('whoosh', ts, .5);
      this.ro.material.opacity = .45 * ease(cl((t - te) / .5));
      const k = t < te ? sube(.15, .4, t, ts, .6) : sube(.4, 1, t, te, .45); this.so.set(k, t);
      this.es.forEach((e, i) => { const q = pop(t, te + .1 + i * .1, .3); e.scale.setScalar(q * (1 + .2 * Math.sin(t * 8 + i))); e.rotation.z = t * 2; });
      if (t > te) c.ev('pop', te, .5);
      A.parpadea(p, t, .6); A.preocupa(p, .5 + .4 * k); p.boca(t > te ? 'abierta' : 'apretada'); p.head.rotation.z = p.head.r0 + Math.sin(t * 2) * .03; p.position.y = -1.0 + Math.abs(Math.sin(t * 2.6)) * .02;
      cam([0, 1.2, lerp(10.2, 9.9, ease(cl(lt / 4.5)))], [0, 1.2, 0], 34);
      rotulo('Llega más sangre', 'a los cachetes', lt - .05, RY);
    }
  });

  // ---------- 4 · automático: el interruptor APAGAR no sirve · pasa en todos los tonos de piel ----------
  escena('automatico', {
    setup() { this.s = salon();
      this.A1 = group([0, 0, 0]); this.p = prota([.15, .02, .45], .66, { boca: 'apretada' }); this.A1.add(this.p); this.so = PM.sonrojo(this.p);
      this.sw = group([.95, 1.35, .6], this.A1); PM.pz(F.rect(.5, .7, .06), 0xffffff, [0, 0, 0], this.sw, { tinta: .016, papel: .05 }); PM.det(F.rect(.16, .4, .04), 0xd6dbe4, [0, 0, .016], this.sw);
      this.pa = group([0, 0, .03], this.sw); PM.pz(F.rect(.11, .26, .04), RO, [0, .1, 0], this.pa, { tinta: .01, papel: false }); this.pa.rotation.z = 0;
      this.ap = cartel([.95, 2.0, .7], 'APAGAR', 0x8a96b0, '#3a4660', .92, .32, this.A1); this.x = PM.marca([.95, .62, .8], false, .9, this.A1);
      this.B = group([0, 0, 0]); this.B.visible = false;
      this.cs = [[0xf6d6be, 0xff3b4f, .5], [undefined, 0xff3b4f, .48], [0x8a5a3c, 0xb02236, .3]].map(([piel, col, ve], i) => {
        const ch = (i === 1 ? prota : i ? amiga2 : amigo)([(i - 1) * .92, .02, .45], .56, { piel, boca: 'apretada' }); this.B.add(ch); ch.so = PM.sonrojo(ch, { color: col, velo: ve, vapor: false }); ch.i = i; return ch; });
      this.to = cartel([0, 2.3, .7], 'TODOS LOS TONOS', VE, '#13705e', 1.9, .42, this.B); this.me = cartel([.92, -.22, .8], 'SE NOTA MENOS', 0x8a96b0, '#3a4660', 1.1, .3, this.B); },
    update(lt, c) {
      const t = tw(lt), ty = c.w('pasa') - .3, B = t > ty, tq = c.w('queriendo') - .2, tap = c.w('apagas') - .1, tt = c.w('todos') - .15, tn = c.w('tonos') - .15, tme = c.w('nota') - .15;
      this.s.update(t); this.A1.visible = !B; this.B.visible = B;
      if (!B) { const p = this.p; this.so.set(1, t); A.parpadea(p, t, .4); A.preocupa(p, .8); p.position.y = .02;
        // jala el interruptor una y otra vez; no pasa nada
        const br = p.brazos[1], jala = t > tq ? Math.sin((t - tq) * 10) : 0; br.rotation.z = br.r0 + lerp(.3, 1.75, ease(cl((t - .1) / .4))) + jala * .15;
        this.pa.rotation.z = t > tq ? Math.PI * (jala > 0 ? 1 : 0) : 0; if (t > tq) c.ev('click', tq, .4);
        this.ap.scale.setScalar(pop(t, .05, .3)); this.x.scale.setScalar(.9 * pop(t, tap, .3)); if (t > tap) c.ev('impact', tap, .5);
        p.boca(t > tap ? 'abierta' : 'apretada'); p.head.rotation.z = p.head.r0 + Math.sin(t * 8) * .04;
        cam([0, 1.2, 10.1], [0, 1.2, 0], 34);
      } else {
        this.cs.forEach(ch => { const t0 = tt + ch.i * .2; ch.so.set(sube(0, 1, t, t0, .6), t); A.parpadea(ch, t, ch.i * 1.1 + .3); respira(ch, t, .02, ch.i);
          A.preocupa(ch, .5); ch.boca(t > t0 + .4 ? 'apretada' : 'feliz'); ch.head.rotation.z = ch.head.r0 + Math.sin(t * 2 + ch.i) * .05;
          ch.brazos.forEach((q, j) => q.rotation.z = q.r0 + (j ? 1 : -1) * (.15 + .05 * Math.sin(t * 3 + ch.i))); });
        if (t > tt) c.ev('pop', tt, .6);
        this.to.scale.setScalar(pop(t, tn, .35)); this.to.rotation.z = Math.sin(t * 2.4) * .03; if (t > tn) c.ev('ding', tn, .5);
        this.me.scale.setScalar(pop(t, tme, .3)); if (t > tme) c.ev('pop', tme, .4);
        cam([0, 1.2, lerp(10.4, 10.1, ease(cl((t - ty) / 2)))], [0, 1.2, 0], 34);
      }
      rotulo(B ? 'Pasa en todos los' : 'Es automático:', B ? 'tonos de piel' : 'no se apaga', B ? lt - ty : lt - .05, RY);
    }
  });

  // ---------- 5 · karaoke: se ven cantando; al verse a sí mismos, el termómetro del cachete sube más ----------
  escena('karaoke', {
    setup() { this.s = salon();
      this.A1 = group([0, 0, 0]); this.p = prota([-.85, .02, .5], .56, { boca: 'abierta' }); this.A1.add(this.p); this.mi = enMano(this.p, 1, micro, -.35);
      this.tv = pantalla([.42, 1.45, .3], 1.35, .95, (pos, es) => prota(pos, es, { boca: 'abierta' }), { es: .33 }); this.A1.add(this.tv);
      this.ns = PM.notas({ n: 4, x: -.78, y: 1.6, ancho: .45, alto: .7 }); this.am = cartel([0, 2.4, .7], 'ÁMSTERDAM', 0x3d9bff, '#1d4f9a', 1.35, .34, this.A1);
      this.B = group([0, 0, 0]); this.B.visible = false;
      this.t1 = pantalla([-.55, 1.45, .3], .95, .8, (pos, es) => prota(pos, es, { boca: 'abierta' }), { es: .27 }); this.B.add(this.t1); this.s1 = PM.sonrojo(this.t1.ch, { vapor: true });
      this.t2 = pantalla([.55, 1.45, .3], .95, .8, (pos, es) => amigo(pos, es, { boca: 'abierta' }), { es: .27, fondo: 0x5a3a8a }); this.B.add(this.t2);
      this.th = [[-1.25, RO], [1.25, RO]].map(([x, col]) => { const th = PM.termometro([x, .72, .5], { h: 1.2, color: col, copo: false }); this.B.add(th); return th; });
      this.l1 = cartel([-.55, .62, .7], 'TÚ', 0x3d6bff, '#1d3fa0', .62, .32, this.B); this.l2 = cartel([.55, .62, .7], 'OTRO', 0xff8a3d, '#9a4a10', .8, .32, this.B);
      this.fl = PM.pz(F.poly([[-.08, 0], [.08, 0], [.08, .14], [.16, .14], [0, .3], [-.16, .14], [-.08, .14]]), RO, [-1.25, 2.12, .7], this.B, { tinta: .01, papel: .03 }); },
    update(lt, c) {
      const t = tw(lt), tvs = c.w('verse') - .1, tc = c.w('cachetes') - .2, tca = c.w('calentaron') - .1, tmi = c.w('mismos') - .2, tot = c.w('otros') - .15, B = t > tc;
      this.s.update(t); this.A1.visible = !B; this.B.visible = B;
      if (!B) { const p = this.p, canta = t < tvs; A.parpadea(p, t, .9); respira(p, t);
        const br = p.brazos[1]; br.rotation.z = br.r0 + (canta ? 2.25 + Math.sin(t * 6) * .06 : sube(2.25, .5, t, tvs, .4)); this.mi.sigue();
        p.boca(canta ? (Math.sin(t * 14) > -.3 ? 'abierta' : 'feliz') : 'apretada'); if (canta) habla(p, t); else A.ladea(p, .25, -1);
        this.ns.update(t, canta ? 1 : 0); A.preocupa(p, canta ? 0 : .5);
        this.tv.update(t); const m = this.tv.ch; A.parpadea(m, t, .4); m.boca(Math.sin(t * 12) > -.2 ? 'abierta' : 'feliz'); m.head.rotation.z = m.head.r0 + Math.sin(t * 7) * .06;
        this.tv.scale.setScalar(pop(t, .05, .35));
        this.am.scale.setScalar(pop(t, c.w('Ámsterdam') - .1, .3)); this.am.rotation.z = Math.sin(t * 2.4) * .03; if (t > .1) c.ev('ding', .1, .4);
        if (t > tvs) c.ev('whoosh', tvs, .4);
        cam([0, 1.2, 10.2], [0, 1.2, 0], 34);
      } else {
        [this.t1, this.t2].forEach((tv, i) => { tv.update(t + i); const m = tv.ch; A.parpadea(m, t, .4 + i); m.head.rotation.z = m.head.r0 + Math.sin(t * 7 + i) * .05; m.boca(Math.sin(t * 12 + i) > -.2 ? 'abierta' : 'feliz'); });
        const k1 = t < tmi ? sube(.15, .45, t, tca, .6) : sube(.45, .95, t, tmi, .6), k2 = sube(.15, .45, t, tca, .6);
        this.th[0].nivel(k1 + (t > tmi + .6 ? Math.sin(t * 6) * .02 : 0)); this.th[1].nivel(k2);
        this.s1.set(t > tmi ? sube(.3, 1, t, tmi, .5) : .3 * ease(cl((t - tca) / .6)), t);
        this.l1.scale.setScalar(pop(t, tc + .1, .3)); this.l2.scale.setScalar(pop(t, tc + .2, .3)); if (t > tc) c.ev('pop', tc + .1, .5);
        this.l1.rotation.z = t > tmi ? Math.sin(t * 5) * .05 : 0; this.l2.rotation.z = t > tot ? Math.sin(t * 5) * .05 : 0;
        this.fl.scale.setScalar(pop(t, tmi + .2, .3)); this.fl.position.y = 2.12 + Math.sin(t * 6) * .04; if (t > tmi) c.ev('ding', tmi + .2, .5);
        if (t > tca) c.ev('whoosh', tca, .4);
        cam([0, 1.25, lerp(10.3, 10.0, ease(cl((t - tc) / 3)))], [0, 1.25, 0], 34);
      }
      rotulo(B ? 'Al verte a ti mismo,' : 'Experimento de', B ? 'más calor en los cachetes' : 'karaoke', B ? lt - tc : lt - .05, RY);
    }
  });

  // ---------- 6 · darwin: retrato de un naturalista barbado: "LA MÁS HUMANA" ----------
  escena('darwin', {
    setup() { this.s = salon(); this.cu = group([-.38, 1.5, .3]);
      PM.pz(F.rect(1.35, 1.6, .06), 0xc9962e, [0, 0, 0], this.cu, { tinta: .018, papel: .07 }); PM.det(F.rect(1.12, 1.37, .04), 0xf6ecd2, [0, 0, .016], this.cu);
      PM.det(F.rect(1.2, .02, .01), 0xe8c060, [0, .74, .018], this.cu);
      this.n = PM.chibi([0, -.66, .05], { ropa: 0x4a3a2a, pantalon: 0x2b2f4a, tenis: 0x3a2a1a, colPelo: 0xd8d4cc, piel: 0xf0c8a8, escala: .5, boca: 'feliz' }); this.cu.add(this.n);
      const h = this.n.head; PM.pz(P.blob([[-.42, -.2], [-.3, -.14], [0, -.17], [.3, -.14], [.42, -.2], [.36, -.46], [.18, -.68], [0, -.76], [-.18, -.68], [-.36, -.46]]), 0xe4e0d8, [0, 0, .04], h, { tinta: .014, papel: false });
      PM.det(P.blob([[-.2, -.2], [0, -.24], [.2, -.2], [.14, -.28], [0, -.26], [-.14, -.28]]), 0xc8c2b8, [0, 0, .05], h);
      for (const sx of [-1, 1]) PM.det(F.rect(.15, .045, .02), 0xd8d4cc, [sx * .17, .19, .05], h, -sx * .1);
      this.ds = cartel([-.38, 2.42, .7], 'DARWIN', 0x8a5a32, '#5a3a1a', 1.0, .3);
      this.me = group([-.38, .45, .8]); cartel([0, 0, 0], 'LA MÁS HUMANA', AM, '#8a5a00', 1.55, .38, this.me);
      this.md = PM.pz(F.estrella(8, .14, .09), AM, [-.38, 1.27, .7], null, { tinta: .012, papel: .03 });
      this.p = prota([1.02, .02, .5], .5); this.so = PM.sonrojo(this.p); },
    update(lt, c) {
      const t = tw(lt), th = c.w('humana') - .2, n = this.n, p = this.p;
      this.s.update(t);
      this.cu.scale.setScalar(pop(t, .02, .35)); this.ds.scale.setScalar(pop(t, .15, .3)); if (t > .02) c.ev('pop', .02, .5);
      A.parpadea(n, t, .8); n.head.rotation.z = n.head.r0 + Math.sin(t * 1.6) * .04; n.boca(t > th ? 'abierta' : 'feliz');
      const nb = n.brazos[1]; nb.rotation.z = nb.r0 + (t > th ? 1.2 + Math.sin(t * 5) * .1 : .1);
      this.me.scale.setScalar(pop(t, th, .35)); this.me.rotation.z = Math.sin(t * 2.4) * .03; if (t > th) c.ev('ding', th, .6);
      this.md.scale.setScalar(pop(t, th + .15, .35)); this.md.rotation.z = t * 1.5;
      this.so.set(.55 + .1 * Math.sin(t * 3), t); A.parpadea(p, t, 1.5); respira(p, t); p.boca('feliz'); A.ladea(p, .25, 1);
      const pb = p.brazos[0]; pb.rotation.z = pb.r0 - (t > .6 ? 1.3 + Math.sin(t * 4) * .06 : .2);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.2, 0], 34);
      rotulo('Darwin: la expresión', 'más humana', lt - .05, RY);
    }
  });

  // ---------- 7 · favor: la cara sonrojada cae mejor: corazones y CONFIABLE ----------
  escena('favor', {
    setup() { this.s = salon({ pino: [1.25, .02, -1.2], sPino: .8 }); this.a = amigo([-.6, .02, .45], .62); this.so = PM.sonrojo(this.a, { vapor: false });
      this.b = amiga2([.62, .02, .45], .62); this.es = cartel([0, 2.4, .7], 'ESTUDIO', 0x8a96b0, '#3a4660', 1.1, .32);
      this.cz = Array.from({ length: 7 }, (_, i) => { const h = PM.pz(F.corazon(.38), 0xff4f7a, [0, 0, .7], null, { tinta: .01, papel: .03 }); h.i = i; return h; });
      this.co = cartel([-.6, 2.4, .75], 'CONFIABLE', VE, '#13705e', 1.25, .36); this.ok = PM.marca([-.6, -.15, .8], true, .7); },
    update(lt, c) {
      const t = tw(lt), te = c.w('estudio') - .15, tc = c.w('caras') - .1, ts = c.w('sonrojadas') - .2, tm = c.w('cayeron') - .1, tf = c.w('confiables') - .2;
      this.s.update(t); const a = this.a, b = this.b;
      this.es.scale.setScalar(pop(t, te, .3) * (t < tf - .3 ? 1 : .001)); if (t > te) c.ev('pop', te, .4);
      this.so.set(sube(0, .85, t, ts, .5), t);
      [a, b].forEach((q, i) => { A.parpadea(q, t, .5 + i * 1.4); respira(q, t, .02, i); q.position.y += t > tc && t < tc + .4 ? Math.sin((t - tc) / .4 * Math.PI) * .08 : 0; });
      a.boca(t > tm ? 'feliz' : 'apretada'); A.preocupa(a, t > tm ? .1 : .5); A.ladea(a, .2, 1); a.brazos.forEach((q, j) => q.rotation.z = q.r0 + (j ? 1 : -1) * (t > tm ? .35 + Math.sin(t * 5) * .08 : .1));
      b.boca('feliz'); A.ladea(b, t > tm ? .15 : 0, -1); const bb = b.brazos[1]; bb.rotation.z = bb.r0 + (t > tm ? .25 : .1);
      // lluvia de corazones alrededor del sonrojado
      this.cz.forEach(h => { const q = ((t - tm) * .55 + h.i / 7) % 1, on = t > tm; h.visible = on; if (!on) return;
        h.position.set(-.6 + (h.i % 2 ? 1 : -1) * (.48 + (h.i % 3) * .08) + Math.sin(t * 2 + h.i) * .05, lerp(.25, 2.1, q), .7); h.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI)) * (.8 + (h.i % 3) * .15)); h.rotation.z = Math.sin(t * 3 + h.i) * .2; });
      if (t > tm) c.ev('pop', tm, .5);
      this.co.scale.setScalar(pop(t, tf, .35)); this.co.rotation.z = Math.sin(t * 2.4) * .03; this.ok.scale.setScalar(.7 * pop(t, tf + .15, .3)); if (t > tf) c.ev('ding', tf, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.2, 0], 34);
      rotulo('Ponerte rojo te hace', 'caer mejor', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿rojo con nada o casi nunca? ----------
  escena('remate', {
    setup() { this.s = salon({ pino: [-1.35, .02, -1.4], sPino: .8 }); this.p = prota([.1, .02, .45], .72); this.so = PM.sonrojo(this.p);
      this.ls = [[0, 'CON NADA', RO, '#a02a20'], [1, 'CASI NUNCA', VE, '#13705e']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('nada') - .2, tb = c.w('casi') - .2;
      this.s.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .1 + Math.sin(t * 1.5) * .06; this.p.position.y = .02;
      this.p.piernas.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (.1 + .06 * Math.sin(t * 3)));
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      // rojo con "con nada", se le quita con "casi nunca"
      this.so.set(t < tb ? sube(0, .9, t, ta, .4) : sube(.9, 0, t, tb, .4), t);
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Rojo con nada', 'o casi nunca?', lt - .05, RY);
    }
  });
  P.cierre();
}
