// Short 27-dic 21:30 (LARGO ~37.6 s + cierre) · CARTULINA CHIBI · ¿Por qué comemos DOCE uvas en Año Nuevo?
// 1) Versión de la burla (Madrid, hacia 1882): la burguesía imitaba la costumbre francesa de cenar uvas y champaña en Nochevieja y la
//    gente común fue a la Puerta del Sol a comer uvas con las campanadas para burlarse. 2) Versión de la cosecha (Alicante, 1909): sobró
//    uva y los productores la vendieron como "uvas de la suerte". La costumbre llegó a México. Las campanadas suenan cada ~3 s.
//    Truco: uvas chiquitas y sin semilla; a niños pequeños, partirlas en cuatro (riesgo de atragantamiento).
// Fuentes: Wikipedia (Twelve Grapes), The Olive Press, Directo al Paladar, Que.es, El Cronista.
// Piezas nuevas: PM.racimoUvas (racimo de 12 uvas que se van comiendo) y PM.relojPlaza (torre del reloj con campana y ondas).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-27-2130-doce-uvas.json OUT ../ejemplos/2026-12-27-2130-doce-uvas.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, SEPIA = 0xe9d3a6, NOCHE = 0x27306e;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, UVA = 0x7b3fa0;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, parent = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, parent);
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const amiga = (pos, es = .56, o = {}) => PM.chibi(pos, { ropa: 0xff8fc2, pantalon: 0x2b2f4a, pelo: 'cola', colPelo: 0x5a3220, boca: 'feliz', escala: es, ...o });
  const cuarto = (o = {}, col = PARED) => { ambiente({ top: col, bottom: col, fog: col, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6], ...o });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const noche = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const n = PM.nocheCalle(); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.4, radio: 6 }); return n; };
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const alza = (p, i, k, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * k + Math.sin(t * 3 + f) * .04; };
  // mano (grupo hijo del brazo) para sostener cosas
  const mano = (p, i) => group([0, -.55, .12], p.brazos[i]);
  // sombrero de copa (chistera) sobre la cabeza de un chibi
  const chistera = (p) => { const g = group([0, .44, .05], p.head);
    PM.pz(F.rect(.4, .44, .03), 0x1f1b2e, [0, .26, 0], g, { tinta: .012, papel: .04 }); PM.det(F.rect(.4, .08), 0xd8283c, [0, .1, .02], g);
    PM.pz(F.rect(.68, .07, .03), 0x1f1b2e, [0, .03, .01], g, { tinta: .012, papel: .04 }); PM.det(F.rect(.05, .3), 0x4a4560, [-.12, .3, .02], g); return g; };
  // rico: traje negro, chistera y moño
  const rico = (pos, es = .52, o = {}) => { const p = PM.chibi(pos, { ropa: 0x2b2f4a, pantalon: 0x1f1b2e, tenis: 0x1f1b2e, boca: 'feliz', escala: es, ...o });
    chistera(p); const mo = group([0, 1.08, .06], p); PM.pz(F.poly([[0, 0], [-.13, .07], [-.13, -.07]]), 0xd8283c, [0, 0, 0], mo, { tinta: .01, papel: false });
    PM.pz(F.poly([[0, 0], [.13, .07], [.13, -.07]]), 0xd8283c, [0, 0, 0], mo, { tinta: .01, papel: false }); return p; };
  // copa de champaña con burbujitas
  const copa = (parent, s = 1) => { const g = group([0, 0, .02], parent); g.scale.setScalar(s);
    PM.pz(F.poly([[-.13, .42], [.13, .42], [.05, .2], [-.05, .2]]), 0xe8f6ff, [0, 0, 0], g, { tinta: .012, papel: .03 });
    PM.det(F.poly([[-.11, .38], [.11, .38], [.045, .22], [-.045, .22]]), 0xffd86b, [0, 0, .014], g);
    PM.pz(F.rect(.025, .2, .01), 0xe8f6ff, [0, .1, 0], g, { tinta: .01, papel: false }); PM.pz(F.elipse(.09, .025), 0xe8f6ff, [0, 0, 0], g, { tinta: .01, papel: false });
    g.bu = [0, 1, 2].map(i => PM.det(F.circ(.018), 0xffffff, [(i - 1) * .04, .3, .02], g));
    g.update = t => g.bu.forEach((b, i) => { const q = (t * .9 + i * .33) % 1; b.position.y = .25 + q * .2; b.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI))); }); return g; };
  // bandera de tres franjas verticales en su asta
  const bandera = (pos, cols, s = 1, escudo = false) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(.04, 1.3, .02), 0x8a6a4a, [0, .65, -.02], g, { tinta: .008, papel: .03 });
    const tela = g.tela = group([.02, 1.28, 0], g);
    cols.forEach((c, i) => PM.pz(F.rect(.22, .5, .02), c, [.11 + i * .22, -.25, 0], tela, { tinta: i === 1 ? false : .01, papel: i === 1 ? .04 : false }));
    if (escudo) { PM.det(F.circ(.07), 0x8a5a2e, [.33, -.25, .02], tela); PM.det(F.circ(.035), 0x4caf50, [.33, -.25, .025], tela); }
    g.update = t => tela.rotation.z = Math.sin(t * 3) * .04; return g; };
  // uva suelta (grande) en la mano o en la mesa
  const uva = (pos, r = .09, parent = null, col = UVA) => { const g = group(pos, parent);
    PM.pz(F.circ(r), col, [0, 0, 0], g, { tinta: .012, papel: .03 }); PM.det(F.elipse(r * .28, r * .18), 0xd9b8ec, [-r * .38, r * .4, .016], g, -.6); return g; };
  // cachetes inflados (uvas en la boca): k 0..1
  const cachetes = (p) => { const g = [-1, 1].map(sx => { const c = group([sx * .3, -.2, .25], p.head); PM.pz(F.circ(.13), 0xf0b89a, [0, 0, 0], c, { tinta: .012, papel: false }); PM.det(F.elipse(.06, .035), 0xff9a9a, [0, -.02, .016], c); return c; });
    return k => g.forEach(c => { c.scale.setScalar(Math.max(.001, k)); c.visible = k > .02; }); };

  // ---------- 1 · gancho: cena de Año Nuevo; va a comerse sus uvas… sello rojo "BURLA" ----------
  escena('gancho', {
    setup() { cuarto({}, PARED);
      this.p = prota([-.25, .02, .1], .66);
      this.me = PM.mesaCena([0, 0, .55], { w: 2.6, alto: .62 });
      this.ra = PM.racimoUvas([.75, 1.28, .75], { s: 1.1 });
      this.m = mano(this.p, 1); this.u = uva([0, 0, .05], .09, this.m);
      this.co = PM.confeti({ n: 26, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 });
      this.q = PM.pregunta([-1.05, 2.25, .9], .55); this.q.scale.setScalar(.001);
      this.se = cartel([.2, 1.75, 1.1], 'BURLA', RO, '#c62828', 1.5, .56); this.se.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ts = c.w('suerte?') - .1, tb = c.w('burla.') - .1;
      this.co.lluvia(t, t < tb ? 1 : 1 - cl((t - tb) / .5)); this.ra.update(t);
      // sube la uva a la boca… y se detiene en seco con el sello
      const ku = t < tb ? ease(cl((t - .5) / 1.2)) : 1 - ease(cl((t - tb) / .3));
      alza(p, 1, lerp(.4, 2.2, ku), t); this.m.rotation.z = -p.brazos[1].rotation.z * .8;
      A.parpadea(p, t, .9); respira(p, t); if (t < tb) habla(p, t);
      p.boca(t > tb ? 'abierta' : 'feliz'); A.preocupa(p, t > tb ? .9 : 0); A.ladea(p, t > ts && t < tb ? .25 : 0, -1);
      this.q.scale.setScalar(.55 * pop(t, ts)); this.q.rotation.z = Math.sin(t * 3) * .1; if (t > ts) c.ev('pop', ts, .3);
      // sello: cae grande y se estampa
      const kb = cl((t - tb) / .22); this.se.scale.setScalar(t < tb ? .001 : lerp(2.2, 1, ease(kb))); this.se.rotation.z = -.18 + (kb >= 1 ? Math.sin((t - tb) * 30) * .03 * Math.max(0, 1 - (t - tb) * 3) : 0);
      if (t > tb) c.ev('impact', tb + .2, .4);
      cam([0, 1.2, lerp(10.8, 10.1, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué 12 uvas?', 'su origen te va a sorprender', lt - .05, RY);
    }
  });

  // ---------- 2 · ricos (sepia): Madrid, señores de sombrero de copa copian a Francia: uvas y champaña ----------
  escena('ricos', {
    setup() { cuarto({ pared: SEPIA, piso: 0x9c7a52 }, SEPIA);
      this.a = rico([-.72, .02, .1], .54); this.b = rico([.72, .02, .1], .5, { pelo: 'chongo', colPelo: 0x8a8a8a });
      this.ca = copa(mano(this.a, 1), .9); this.cb = copa(mano(this.b, 0), .9);
      this.me = PM.mesaCena([0, 0, .55], { w: .7, alto: .55, color: 0xb98a5a });
      this.ra = PM.racimoUvas([0, 1.05, .75], { s: .7, color: 0x9ccc3c });
      this.L = cartel([-.6, 2.25, .8], 'MADRID', AM, '#8a5a00', 1.05, .38); this.L.scale.setScalar(.001);
      this.fr = bandera([.95, .95, -.3], [0x2f5fd6, 0xffffff, 0xe8283c], .7); this.fr.scale.setScalar(.001);
      this.Lf = cartel([.85, 2.25, .8], 'COMO EN\nFRANCIA', AZ, '#1f4fbf', 1.0, .5); this.Lf.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('Madrid,') - .15, tf = c.w('franceses') - .15, tc = c.w('champaña.') - .2;
      this.L.scale.setScalar(pop(t, tm)); if (t > tm) c.ev('pop', tm, .3); this.L.rotation.z = Math.sin(t * 2.4) * .03;
      this.fr.scale.setScalar(.7 * pop(t, tf)); this.Lf.scale.setScalar(pop(t, tf + .15)); if (t > tf) c.ev('pop', tf, .3); this.fr.update(t);
      this.ra.update(t, .03); this.ca.update(t); this.cb.update(t);
      // brindis: acercan las copas en "champaña"
      const kc = t > tc ? Math.sin(cl((t - tc) / .8) * Math.PI) : 0; if (t > tc + .3) c.ev('ding', tc + .3, .3);
      [[this.a, 1, 0], [this.b, 0, 1.3]].forEach(([p, i, f]) => { A.parpadea(p, t, .5 + f); respira(p, t, .02, f);
        alza(p, i, 1.9 + kc * .4, t, f); (i ? this.ca : this.cb).parent.rotation.z = -p.brazos[i].rotation.z; p.head.rotation.x = 0; p.boca(t > tc ? 'abierta' : 'feliz');
        // nariz arriba, presumidos
        p.head.rotation.z = p.head.r0 + (i ? -.12 : .12) + Math.sin(t * 2 + f) * .03; });
      this.a.position.x = -.72 + kc * .14; this.b.position.x = .72 - kc * .14;
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 6)))], [0, 1.15, 0], 34);
      rotulo('Madrid, hace +100 años', 'los ricos copiaban a Francia', lt - .05, RY);
    }
  });

  // ---------- 3 · plaza de noche: la gente común come uvas con las campanadas y se burla de un rico ----------
  escena('plaza', {
    setup() { this.n = noche();
      this.re = PM.relojPlaza([-.05, 0, -1.6], { s: .82 });
      this.p = prota([-.85, .02, .5], .5); this.a = amiga([-.25, .02, .55], .46);
      this.r = rico([.95, .02, .4], .46);
      this.ra = PM.racimoUvas([0, 0, 0], { s: .7 }, mano(this.p, 0)); this.ra.position.set(0, .05, .05);
      this.ua = uva([0, 0, .05], .08, mano(this.a, 1));
      this.ri = [0, 1].map(i => cartel([-.55 + i * .5, 2.35 + i * .12, .9], i ? 'JA JA' : 'JA', AM, '#8a5a00', .62, .32)); this.ri.forEach(l => l.scale.setScalar(.001)); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('plaza') - .3, tc = c.w('campanadas,') - .2, tb = c.w('burlarse') - .15;
      this.n.update(t); this.re.update(t, 1);
      const nc = this.re.campanadas(t, tc, .55, 12); if (t > tc) c.ev('ding', tc, .3);
      for (let i = 1; i < nc && i < 4; i++) c.ev('ding', tc + i * .55, .2);
      const p = this.p, a = this.a, r = this.r;
      // llegan caminando a la plaza
      const ka = ease(cl((t - 0) / 1.4)); p.position.x = lerp(-1.6, -.85, ka); a.position.x = lerp(-1.1, -.25, ka);
      if (ka < 1) { A.anda(p, t, 1); A.anda(a, t + .3, 1); } else { respira(p, t); respira(a, t, .02, 1); }
      // comen una uva por campanada
      const bite = nc > 0 ? Math.max(0, 1 - (t - tc - (nc - 1) * .55) / .3) : 0; this.ra.come(Math.max(0, nc - 1));
      if (ka >= 1) { alza(a, 1, lerp(.5, 2.1, bite), t); alza(p, 1, t > tb ? 1.6 : .3, t, 1); alza(p, 0, .5, t); }
      a.boca(bite > .3 ? 'abierta' : 'feliz'); p.boca(t > tb ? 'abierta' : 'feliz');
      A.parpadea(p, t, .4); A.parpadea(a, t, 1.6); A.parpadea(r, t, 2.4);
      // se ríen y señalan al rico (que se enoja)
      if (t > tb) { p.head.rotation.z = p.head.r0 + Math.sin(t * 16) * .08; a.head.rotation.z = a.head.r0 + Math.sin(t * 16 + 1) * .08; p.position.y = .02 + Math.abs(Math.sin(t * 12)) * .03; }
      this.ri.forEach((l, i) => { l.scale.setScalar(pop(t, tb + i * .25)); l.rotation.z = Math.sin(t * 6 + i) * .08; if (t > tb + i * .25) c.ev('pop', tb + i * .25, .25); });
      respira(r, t, .02, 2); r.boca(t > tb ? 'apretada' : 'feliz'); A.preocupa(r, t > tb ? 1 : 0); r.head.rotation.z = r.head.r0 + (t > tb ? Math.sin(t * 9) * .06 : .12);
      cam([0, 1.25, lerp(10.6, 10.1, ease(cl(lt / 5.5)))], [0, 1.2, 0], 34);
      rotulo('La gente se fue a la plaza', 'uvas con campanadas… de burla', lt - .05, RY);
    }
  });

  // ---------- 4 · SORPRESA: "OTRA VERSIÓN": montaña de uva que sobró → "UVAS DE LA SUERTE"; luego la costumbre viaja a México ----------
  escena('sobra', {
    setup() { dia();
      this.Lo = cartel([0, 2.5, .9], '¡OTRA VERSIÓN!', AM, '#8a5a00', 1.7, .44); this.Lo.scale.setScalar(.001);
      // montaña de uvas
      this.mo = group([.25, .02, -.1]); const pts = [];
      for (let f = 0; f < 6; f++) { const m = 7 - f; for (let j = 0; j < m; j++) pts.push([(j - (m - 1) / 2) * .2 + (f % 2) * .05, .1 + f * .17]); }
      pts.forEach(([x, y], i) => uva([x, y, (i % 4) * .01], .11, this.mo, i % 3 ? UVA : 0x9ccc3c));
      this.et = cartel([.25, 1.5, .45], 'UVAS DE\nLA SUERTE', VE, '#0d6b58', 1.1, .5); this.et.scale.setScalar(.001);
      this.v = PM.chibi([-.95, .02, .5], { ropa: 0x4caf50, pantalon: 0x7a5230, boca: 'feliz', escala: .5, pelo: 'chongo', colPelo: 0x2a1a10 });
      this.vm = mano(this.v, 1);
      // parte B: España → México
      this.B = group([0, 0, 0]); this.B.visible = false;
      this.es = cartel([.85, .8, .5], 'ESPAÑA', RO, '#c62828', .95, .36, this.B); this.mx = cartel([-.85, .8, .5], 'MÉXICO', VE, '#0d6b58', .95, .36, this.B);
      this.bm = bandera([-1.3, 1.0, .3], [0x0f8a4a, 0xffffff, 0xd8283c], .6, true); this.B.add(this.bm);
      this.rv = PM.racimoUvas([.85, 1.6, .7], { s: .8 }, this.B);
      this.pu = []; for (let i = 0; i < 9; i++) this.pu.push(PM.det(F.circ(.035), 0xffffff, [lerp(.85, -.45, i / 8), 1.62 + Math.sin(i / 8 * Math.PI) * .75, .8], this.B));
      this.p = prota([0, .02, .6], .48); this.B.add(this.p); this.p.position.set(-.2, .02, .6); },
    update(lt, c) {
      const t = tw(lt), tu = c.w('muchísima') - .1, ts = c.w('suerte.') - .4, tB = c.w('España,') - .3, tx = c.w('México.') - .15;
      const B = t > tB; this.B.visible = B; this.mo.visible = !B; this.et.visible = !B; this.v.visible = !B; this.Lo.visible = !B;
      if (!B) {
        this.Lo.scale.setScalar(pop(t, .05)); this.Lo.rotation.z = Math.sin(t * 2.6) * .04; if (t > .05) c.ev('whoosh', .05, .3);
        const km = t < tu ? .35 : lerp(.35, 1, ease(cl((t - tu) / .9))); this.mo.scale.setScalar(km); if (t > tu) c.ev('pop', tu, .4);
        this.mo.position.y = .02 + (km < 1 ? Math.abs(Math.sin(t * 9)) * .02 : 0);
        this.et.scale.setScalar(pop(t, ts)); this.et.rotation.z = -.08; if (t > ts) c.ev('impact', ts, .3);
        const v = this.v; A.parpadea(v, t, 1.2); respira(v, t); habla(v, t); v.boca(t > ts ? 'abierta' : 'feliz');
        alza(v, 1, t > ts - .4 && t < ts + .4 ? 1.7 : .9, t); alza(v, 0, .3, t, 1);
        cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 5.5)))], [0, 1.15, 0], 34);
        rotulo('Otra versión: sobró uva', 'y la vendieron como “suerte”', lt - .05, RY);
      } else {
        const k = cl((t - tB) / 1.6), e = ease(k);
        this.rv.position.set(lerp(.85, -.45, e), 1.6 + Math.sin(e * Math.PI) * .75, .7); this.rv.update(t, .12); this.rv.rotation.z = (1 - e) * .3;
        this.pu.forEach((d, i) => d.visible = i / 8 < e + .05 || true); this.pu.forEach((d, i) => d.scale.setScalar(Math.max(.001, i / 8 <= e ? 1 : .001)));
        this.es.scale.setScalar(pop(t, tB)); this.mx.scale.setScalar(pop(t, tB + .2)); if (t > tB) c.ev('whoosh', tB, .4);
        this.bm.scale.setScalar(.6 * pop(t, tx)); this.bm.update(t); if (t > tx) c.ev('ding', tx, .3);
        const p = this.p; A.parpadea(p, t, .7); p.boca(t > tx ? 'abierta' : 'feliz');
        const fe = t > tx ? 1 : 0; p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (fe ? 2.3 : .3) + Math.sin(t * 6 + i) * .06 * fe);
        p.position.y = .02 + fe * Math.abs(Math.sin((t - tx) * 9)) * .06;
        cam([0, 1.2, lerp(10.4, 10.1, ease(cl((t - tB) / 2.6)))], [0, 1.15, 0], 34);
        rotulo('De España a México', 'la costumbre cruzó el mar', lt - .05, RY);
      }
    }
  });

  // ---------- 5 · reto: cada 3 segundos una campanada; cachetes llenos de uvas y contador 1…12 ----------
  escena('reto', {
    setup() { cuarto();
      this.re = PM.relojPlaza([.95, 0, -1.0], { s: .62 });
      this.p = prota([-.35, .02, .5], .62); this.ch = cachetes(this.p);
      this.ra = PM.racimoUvas([0, 0, 0], { s: .8 }, mano(this.p, 0)); this.ra.position.set(0, .05, .06);
      this.cr = PM.cronometro([-1.0, 2.15, .8], { r: .26, color: RO }); this.cr.scale.setScalar(.001);
      this.L3 = cartel([-1.0, 1.65, .8], '3 SEG', RO, '#c62828', .7, .32); this.L3.scale.setScalar(.001);
      this.cn = Array.from({ length: 12 }, (_, i) => { const l = cartel([.95, 2.5, .9], String(i + 1), AM, '#8a5a00', .55, .42); l.visible = false; return l; }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('campanadas') - .2, tt = c.w('tres') - .2, tk = c.w('cuesta') - .1;
      this.re.update(t, 0);
      // campanadas aceleradas (cuenta de las 12) mientras come
      const cada = (tk + .2 - tc) / 11, nc = this.re.campanadas(t, tc, cada, 12);
      if (t > tc) c.ev('ding', tc, .25);
      this.cn.forEach((l, i) => { l.visible = nc === i + 1; l.scale.setScalar(pop(t, tc + i * cada, .2)); });
      this.ra.come(nc); this.ch(Math.min(1, nc / 6) * (nc > 0 ? 1 : 0));
      this.cr.scale.setScalar(pop(t, tt)); this.L3.scale.setScalar(pop(t, tt + .15)); this.cr.update(t - tt, .33); if (t > tt) c.ev('pop', tt, .3);
      const p = this.p, b = nc > 0 ? Math.max(0, 1 - (t - tc - (nc - 1) * cada) / (cada * .8)) : 0;
      alza(p, 1, lerp(.4, 2.0, b), t); alza(p, 0, .6, t, 1);
      A.parpadea(p, t, 1.4); respira(p, t, .02, 1); p.boca(nc > 0 ? 'apretada' : 'abierta'); A.preocupa(p, Math.min(1, nc / 8));
      if (t > tk) { A.tiembla(p, t, .6, -.35); p.head.rotation.z = p.head.r0 + Math.sin(t * 10) * .06; } else if (nc === 0) habla(p, t);
      cam([0, 1.2, lerp(10.5, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Una campanada cada 3 s', 'comerse las 12 cuesta', lt - .05, RY);
    }
  });

  // ---------- 6 · truco: chiquitas y sin semilla; a los niños, pártelas en cuatro ----------
  escena('truco', {
    setup() { cuarto();
      this.Lt = cartel([0, 2.35, .9], 'TRUCO', AM, '#8a5a00', 1.0, .4); this.Lt.scale.setScalar(.001);
      this.me = PM.mesaCena([0, 0, .55], { w: 2.6, alto: .62, color: 0x3d9bff });
      // A: uva grande con semillas (tache) vs chiquitas sin semilla (palomita)
      this.A = group([0, 0, 0]);
      this.gr = group([-.6, 1.55, .7], this.A); PM.pz(F.circ(.3), 0x9ccc3c, [0, 0, 0], this.gr, { tinta: .014, papel: .04 }); PM.det(F.circ(.24), 0xd9ef9c, [0, 0, .016], this.gr);
      for (const sx of [-1, 1]) PM.det(F.elipse(.045, .07), 0x8a5a2e, [sx * .07, -.02, .02], this.gr, sx * .3);
      this.x = PM.marca([-.35, 1.85, .9], false, .5, this.A);
      this.ch = group([.6, 1.4, .7], this.A); [[-.12, 0], [.12, 0], [0, .16], [-.06, -.16], [.1, -.15]].forEach(([x, y]) => uva([x, y, 0], .07, this.ch, 0x9ccc3c));
      this.ok = PM.marca([.85, 1.75, .9], true, .5, this.A);
      // B: uva partida en cuatro para un niño
      this.B = group([0, 0, 0]); this.B.visible = false;
      this.q = [0, 1, 2, 3].map(i => { const g = group([.35, .9, .7], this.B); const a0 = i * Math.PI / 2;
        const s = new THREE.Shape(); s.moveTo(0, 0); s.absarc(0, 0, .22, a0, a0 + Math.PI / 2, false); s.lineTo(0, 0);
        PM.pz(s, 0x9ccc3c, [0, 0, 0], g, { tinta: .012, papel: .03 }); const s2 = new THREE.Shape(); s2.moveTo(0, 0); s2.absarc(0, 0, .17, a0, a0 + Math.PI / 2, false); s2.lineTo(0, 0);
        PM.det(s2, 0xd9ef9c, [0, 0, .016], g); g.a = a0 + Math.PI / 4; return g; });
      this.cu = group([.35, 1.6, .9], this.B); PM.pz(F.rect(.08, .5, .02), 0xd0d6e0, [0, .05, 0], this.cu, { tinta: .01, papel: .03 }); PM.pz(F.rect(.1, .26, .02), 0x7a5230, [0, .42, 0], this.cu, { tinta: .01, papel: .03 });
      this.ni = PM.chibi([-.55, .02, .1], { ropa: 0xffc83d, pantalon: 0x3d9bff, boca: 'feliz', escala: .42 });
      this.p = prota([-1.05, .02, .05], .55); this.B.add(this.ni); this.B.add(this.p); this.ni.position.set(-.4, .02, .95); this.p.position.set(-.95, .02, .9); },
    update(lt, c) {
      const t = tw(lt), tch = c.w('chiquitas') - .1, tse = c.w('semilla;') - .2, tn = c.w('niños,') - .25, tpa = c.w('pártelas') - .1;
      this.Lt.scale.setScalar(pop(t, .05)); this.Lt.rotation.z = Math.sin(t * 2.4) * .04; if (t > .05) c.ev('pop', .05, .3);
      const B = t > tn; this.A.visible = !B; this.B.visible = B;
      if (!B) {
        this.gr.scale.setScalar(pop(t, .1)); this.ch.scale.setScalar(pop(t, tch)); this.ok.scale.setScalar(.5 * pop(t, tch + .25)); this.x.scale.setScalar(.5 * pop(t, tse));
        if (t > tch) c.ev('pop', tch, .3); if (t > tch + .25) c.ev('ding', tch + .25, .3); if (t > tse) c.ev('impact', tse, .3);
        this.ch.position.y = 1.4 + Math.abs(Math.sin(t * 5)) * .04; this.gr.rotation.z = Math.sin(t * 2) * .05;
      } else {
        // cuchillo baja dos veces y la uva se abre en cuatro
        const c1 = tpa, c2 = tpa + .45, ck = (t0) => Math.sin(cl((t - t0) / .35) * Math.PI);
        this.cu.position.y = 1.6 - .5 * Math.max(ck(c1), ck(c2)); this.cu.rotation.z = t > c2 ? Math.PI / 2 * (t > c2 ? 1 : 0) * 0 : 0;
        if (t > c1 + .17) c.ev('pop', c1 + .17, .2); if (t > c2 + .17) c.ev('pop', c2 + .17, .2);
        const ks = ease(cl((t - c2 - .2) / .4)); this.q.forEach(g => { g.position.x = .35 + Math.cos(g.a) * .12 * ks; g.position.y = .9 + Math.sin(g.a) * .12 * ks; });
        this.cu.visible = t < c2 + .5;
        const ni = this.ni, p = this.p; A.parpadea(ni, t, .6); A.parpadea(p, t, 1.9); respira(ni, t, .02, 1); respira(p, t);
        ni.boca(ks > .5 ? 'abierta' : 'feliz'); alza(ni, 1, ks > .5 ? 1.6 : .3, t); habla(p, t, 1); alza(p, 1, .9, t, 1); p.boca('feliz');
      }
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.8)))], [0, 1.15, 0], 34);
      rotulo(t < tn ? 'Chiquitas y sin semilla' : 'A los niños: en cuatro', t < tn ? 'se comen más fácil' : 'así no se atragantan', lt - .05, RY);
    }
  });

  // ---------- 7 · remate: ¿te las acabas o te quedas a la mitad? ----------
  escena('remate', {
    setup() { cuarto();
      this.ra = PM.racimoUvas([1.05, 1.15, -.4], { s: .8 }); this.ra.come(6);
      this.p = prota([-.15, .02, .4], .7);
      this.ls = [[0, 'ME LAS\nACABO', VE, '#0d6b58'], [1, 'ME QUEDO A\nLA MITAD', RO, '#b3261e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('acabas') - .2, tb = c.w('quedas') - .2;
      this.ra.update(t, .04);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .9 ? 'apretada' : 'abierta'); if (t < tb + .8) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.05, 1.15, 0], 34);
      rotulo('¿Te acabas las 12?', 'o te quedas a la mitad', lt - .05, RY);
    }
  });
  P.cierre();
}
