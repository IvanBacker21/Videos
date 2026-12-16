// Short 15-dic 21:30 (LARGO ~37 s) · CARTULINA CHIBI · ¿Por qué el helio de los globos te pone voz de pato?
// Mito: el helio no cambia el tono (las cuerdas vocales vibran casi igual); cambia el timbre: garganta y boca resuenan como una flauta y en el
// helio el sonido viaja casi tres veces más rápido (≈927 m/s contra 344 m/s), así las resonancias suben y la voz sale chillona. Respirarlo
// desplaza el oxígeno y puede desmayarte. Flota porque pesa muchísimo menos que el aire; sus átomos diminutos se escapan por los poros del látex
// (baja en uno o dos días); el metálico es casi hermético. Fuentes: Live Science, UNSW Physics, Science Notes, Education.com, Healthline,
// Missouri Poison Center. Pieza nueva: PM.globo (látex y metálico, con carita, mece, desinfla y destello).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-15-2130-globos-helio.json OUT ../ejemplos/2026-12-15-2130-globos-helio.js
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
  const AM = 0xffc83d, AZ = 0x7fc8ff, RO = 0xff5b5b;

  // ---- personajes ----
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const amigo = (pos, es = .62) => PM.chibi(pos, { ropa: 0xff8a3d, pantalon: 0x3a4a6a, tenis: 0x2b2f4a, pelo: 'cola', colPelo: 0x5a3a22, escala: es, boca: 'abierta' });
  // globo en la mano (brazo i del chibi): queda derecho aunque el brazo gire
  const enMano = (p, i, o = {}) => { const br = p.brazos[i], h = group([0, -.5, .08], br); const g = PM.globo([0, 0, 0], { hilo: .75, s: 1.5, ...o }, h); g.br = br;
    g.sigue = (t, f = 0) => { g.rotation.z = -br.rotation.z; g.mece(t, .07, f); }; return g; };

  // ---- escenario: salón de posada con papel picado y racimo de globos ----
  const PARED = 0xffe2c4;
  const picado = () => { const g = group([0, 2.98, -1.6]); const cols = [0xff4f6d, 0xffc83d, 0x2ec4a6, 0x7b5cff, 0x3d9bff, 0xff8fc0];
    PM.det(tubo([[-2.6, .02], [0, -.06], [2.6, .02]], .012, .012), 0xffffff, [0, 0, .02], g);
    g.b = []; for (let i = -6; i <= 6; i++) { const f = group([i * .42, 0, 0], g); f.f = i * .7;
      PM.pz(F.rect(.36, .4, .01), cols[(i + 12) % 6], [0, -.22, 0], f, { tinta: .008, papel: .025 });
      PM.det(F.poly([[-.1, -.14], [0, -.06], [.1, -.14], [0, -.22]]), 0xffffff, [0, -.12, .014], f);
      for (const x of [-.11, 0, .11]) PM.det(F.circ(.025), 0xffffff, [x, -.34, .014], f); PM.det(F.circ(.035), 0xffffff, [0, -.27, .014], f); g.b.push(f); }
    g.update = t => g.b.forEach(f => f.rotation.z = Math.sin(t * 1.8 + f.f) * .06); return g; };
  const racimo = (pos, n = 3) => { const g = group(pos); const cols = [0xff4f6d, 0x3d9bff, 0xffc83d, 0x2ec4a6];
    g.gs = Array.from({ length: n }, (_, i) => { const b = PM.globo([0, 0, -i * .05], { color: cols[i % 4], hilo: .9 + (i % 2) * .25, s: 1.0 }, g); b.top.rotation.z = (i - (n - 1) / 2) * .28; b.f = i * 1.3; return b; });
    g.update = t => g.gs.forEach((b, i) => b.top.rotation.z = (i - (n - 1) / 2) * .28 + Math.sin(t * 1.6 + b.f) * .05); return g; };
  const salon = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ sinVentana: true, pared: PARED, cuadro: o.cuadro ?? [1.5, 1.75, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    const pi = picado(); const ra = o.racimo ? racimo(o.racimo, o.n ?? 3) : null;
    return { update(t) { pi.update(t); ra?.update(t); } }; };
  // corte de la cabeza (garganta + boca) con las cuerdas vocales
  const corte = (pos, s = .62) => { const g = PM.narizCorte(pos, { n: 4 }); g.scale.setScalar(s);
    const cu = g.cuerdas = group([-.7, -.82, .12], g); cu.c = [-1, 1].map(sx => { const c = group([sx * .06, 0, 0], cu);
      PM.pz(F.rect(.11, .04, .02), 0xd6365a, [sx * .03, 0, 0], c, { tinta: .008, papel: false }); c.rotation.z = sx * -.35; c.sx = sx; return c; });
    cu.vibra = (t, k) => cu.c.forEach(c => { c.scale.y = 1 + Math.sin(t * 46 + (c.sx > 0 ? 0 : Math.PI)) * .6 * k; c.position.x = c.sx * (.06 + Math.sin(t * 46) * .012 * k); });
    g.aro = (pt, col = AM) => { const a = PM.det(F.arco(.24, .05, 0, Math.PI * 2), col, [pt[0], pt[1], .16], g); a.scale.setScalar(.001); return a; };
    g.boca = [.45, -.48]; g.garg = [-.7, -.8];
    return g; };
  // flauta de carrizo de cartulina (horizontal, la boquilla a la izquierda); g.L = largo
  const flauta = (pos, L = 1.2, par = null) => { const g = group(pos, par); g.L = L;
    PM.pz(F.rect(L, .17, .08), 0xd9a66a, [0, 0, 0], g, { tinta: .014, papel: .05 });
    for (const x of [-.46, .44]) PM.det(F.rect(.05, .17, .01), 0x8a5a32, [x * L, 0, .014], g);
    PM.det(F.elipse(.05, .03), 0x4a2a16, [-.36 * L, .01, .016], g);
    for (let i = 0; i < 5; i++) PM.det(F.circ(.035), 0x4a2a16, [(-.12 + i * .11) * L, .01, .016], g);
    PM.det(F.rect(L * .9, .025, .01), 0xf0c890, [0, .05, .016], g); return g; };
  // onda de sonido chibi: tres arcos ")))" con ojitos en el de enfrente (mira a +x)
  const ondaChibi = (pos, col) => { const g = group(pos); g.arcos = [0, 1, 2].map(i => PM.pz(F.arco(.16 + i * .1, .05, -.85, .85), col, [-.3 + i * .1, 0, i * .01], g, { tinta: .012, papel: .035 }));
    g.head = group([-.02, 0, .05], g); g.head.ojos = [.07, -.07].map(y => { const e = group([0, y, 0], g.head); PM.det(F.elipse(.025, .04), P.INK, [0, 0, 0], e); return e; });
    g.lineas = [0, 1, 2].map(i => PM.det(F.rect(.35 - i * .08, .03, .015), col, [-.65 - i * .05, (i - 1) * .1, 0], g));
    return g; };

  // ---------- 1 · gancho: el amigo habla con el globo y le sale voz chillona; el prota se ríe ----------
  escena('gancho', {
    setup() { this.s = salon({ racimo: [1.35, .05, -1.2], n: 3 }); this.a = amigo([-.6, .02, .45], .64); this.p = prota([.72, .02, .45], .62);
      this.g = enMano(this.a, 0, { color: 0x7b5cff });
      this.b = group([.0, 1.85, .9]); this.bL = cartel([0, 0, 0], '¡HOLA!', 0xff8fc0, '#d6286a', 1.0, .46, this.b);
      PM.pz(F.poly([[-.32, -.18], [-.12, -.18], [-.42, -.42]]), 0xff8fc0, [0, 0, -.02], this.b, { tinta: .01, papel: .03 });
      this.rs = [0, 1, 2].map(i => PM.det(tubo([[0, 0], [.06, .05], [.12, -.03], [.18, .04]], .02, .02), 0xd6365a, [.56, .1 - i * .12, .02], this.b, (i - 1) * .3)); },
    update(lt, c) {
      const t = tw(lt), a = this.a, p = this.p, tb = .25, tv = c.w('voz') - .1;
      this.s.update(t);
      // amigo: brazo con el globo junto a la cara, habla
      const br = a.brazos[0]; br.rotation.z = br.r0 - .55 - Math.sin(t * 2) * .05; this.g.sigue(t);
      A.parpadea(a, t, .3); respira(a, t); habla(a, t, 1); a.boca(Math.sin(t * 16) > -.2 ? 'abierta' : 'feliz');
      // bocadillo chillón: aparece temblando y se estira de chistoso
      const kb = pop(t, tb, .3); this.b.scale.set(kb * (1 + Math.sin(t * 22) * .05), kb * (1 + Math.cos(t * 19) * .07), 1); this.b.rotation.z = Math.sin(t * 15) * .07;
      this.rs.forEach((r, i) => r.visible = Math.sin(t * 12 + i * 2) > -.3);
      if (t > tb) c.ev('pop', tb, .6);
      // el prota se muere de risa
      A.parpadea(p, t, 1.4); p.boca('abierta'); p.position.y = .02 + Math.abs(Math.sin(t * 9)) * .04 * (t > .5 ? 1 : 0);
      p.head.rotation.z = p.head.r0 + (t > .5 ? Math.sin(t * 9) * .1 : 0) + .12; p.brazos.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (t > .5 ? .5 + Math.sin(t * 9) * .15 : .1));
      if (t > tv) A.ladea(p, .3, -1);
      cam([lerp(-.05, .05, ease(cl(lt / 3.2))), 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.2)))], [lerp(-.05, .05, ease(cl(lt / 3.2))), 1.15, 0], 34);
      rotulo('¿Por qué el helio te', 'pone voz de pato?', lt - .05, RY);
    }
  });

  // ---------- 2 · mito: corte de la garganta; las cuerdas vocales vibran igual: MISMO TONO ----------
  escena('mito', {
    setup() { this.s = salon(); this.k = corte([-.42, 1.32, .3], .62);
      this.se = PM.letrero([.78, 2.2, .7], 'MITO', { w: .95, h: .44, hilos: false, color: RO, borde: 0xffffff, tinta: '#ffffff' });
      this.L = cartel([.8, 1.62, .5], 'MISMO TONO', 0x2ec4a6, '#13705e', 1.05, .4); this.ok = PM.marca([.8, 1.08, .6], true, .9);
      this.ar = this.k.aro(this.k.garg); this.on = PM.ondas([.42, -.4, .14], 1, 0xffffff, this.k); },
    update(lt, c) {
      const t = tw(lt), k = this.k, tt = c.w('tono') - .15, tc = c.w('cuerdas') - .15, tvi = c.w('vibran') - .1;
      this.s.update(t);
      // sello MITO que cae y luego se hace a un lado
      const ks = cl((t - .05) / .22); this.se.scale.setScalar(t < .05 ? .001 : Math.max(.001, lerp(2.0, 1, ease(ks)))); this.se.rotation.z = -.14; if (t > .2) c.ev('impact', .2, .8);
      this.se.position.y = lerp(2.2, 2.32, ease(cl((t - tt) / .3)));
      // aro en la garganta y cuerdas que vibran
      this.ar.scale.setScalar(pop(t, tc, .35) * (1 + Math.sin(t * 6) * .05)); if (t > tc) c.ev('pop', tc, .5);
      k.cuerdas.vibra(t, t > tvi ? 1 : t > tc ? .4 : .15); k.cuerdas.scale.setScalar(1 + .25 * ease(cl((t - tc) / .4)));
      this.on.update(t, t > tvi ? 1 : 0);
      this.L.scale.setScalar(pop(t, tt, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tt) c.ev('ding', tt, .5);
      this.ok.scale.setScalar(.9 * pop(t, c.w('igual') - .2, .35)); if (t > c.w('igual') - .2) c.ev('pop', c.w('igual') - .2, .5);
      cam([0, 1.2, lerp(10.0, 9.7, ease(cl(lt / 4.2)))], [0, 1.2, 0], 34);
      rotulo('¡Mito! No cambia', 'tu tono', lt - .05, RY);
    }
  });

  // ---------- 3 · flauta: garganta y boca = una flauta que le da forma a tu voz ----------
  escena('flauta', {
    setup() { this.s = salon(); this.k = corte([-.62, 1.32, .3], .58);
      this.a1 = this.k.aro(this.k.garg); this.a2 = this.k.aro(this.k.boca, 0xff8fc0);
      this.fl = flauta([.72, 1.15, .6], 1.15); this.ig = PM.det(F.rect(.22, .05, .02), 0xffffff, [.16, 1.2, .7]); this.ig2 = PM.det(F.rect(.22, .05, .02), 0xffffff, [.16, 1.1, .7]);
      this.ns = PM.notas({ n: 4, x: 1.0, y: 1.45, ancho: .5, alto: .7 }); this.on = PM.ondas([.42, -.4, .14], 1, 0xffffff, this.k);
      this.L = cartel([.78, 1.75, .6], 'FLAUTA', 0xd98a3a, '#7a4a1a', .95, .38); },
    update(lt, c) {
      const t = tw(lt), k = this.k, tg = c.w('garganta') - .1, tb = c.w('boca') - .1, tf = c.w('flauta') - .15, tfo = c.w('forma') - .1;
      this.s.update(t);
      this.a1.scale.setScalar(pop(t, tg, .3) * (1 + Math.sin(t * 6) * .05)); if (t > tg) c.ev('pop', tg, .4);
      this.a2.scale.setScalar(pop(t, tb, .3) * (1 + Math.sin(t * 6 + 1) * .05)); if (t > tb) c.ev('pop', tb, .4);
      k.cuerdas.vibra(t, t > tfo ? 1 : .3);
      // aparece la flauta (=) con su letrero; al decir "forma" sopla notas y ondas
      const kf = pop(t, tf, .35); this.fl.scale.setScalar(kf); this.fl.rotation.z = -.08 + Math.sin(t * 2) * .03; this.ig.scale.setScalar(kf); this.ig2.scale.setScalar(kf);
      this.L.scale.setScalar(pop(t, tf + .1, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tf) c.ev('ding', tf, .5);
      this.ns.update(t, t > tfo ? 1 : 0); this.on.update(t, t > tfo ? 1 : 0); if (t > tfo) c.ev('whoosh', tfo, .4);
      cam([lerp(-.1, .05, ease(cl(lt / 4))), 1.2, 10.0], [lerp(-.1, .05, ease(cl(lt / 4))), 1.2, 0], 34);
      rotulo('Tu garganta suena', 'como una flauta', lt - .05, RY);
    }
  });

  // ---------- 4 · rápido: carrera de ondas; la del helio sale disparada casi ×3 ----------
  escena('rapido', {
    setup() { this.s = salon();
      const carril = (y, col) => { const g = group([0, y, .3]); PM.pz(F.rect(2.7, .52, .06), 0xfff6e0, [0, 0, 0], g, { tinta: .014, papel: .05 });
        for (let i = 0; i < 8; i++) PM.det(F.rect(.16, .03, .01), col, [-1.1 + i * .3, -.2, .014], g);
        for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) PM.det(F.rect(.06, .13, 0), (i + j) % 2 ? 0x2b2f4a : 0xffffff, [1.12 + i * .06, -.195 + j * .13, .016], g); return g; };
      this.c1 = carril(1.6, AM); this.c2 = carril(.55, AZ);
      this.l1 = cartel([-.85, 2.02, .5], 'HELIO', AM, '#8a5a00', .78, .3); this.l2 = cartel([-.85, .97, .5], 'AIRE', 0x3d9bff, '#1d4f9a', .7, .3);
      this.h = ondaChibi([-.9, 1.6, .45], AM); this.ai = ondaChibi([-.9, .55, .45], AZ);
      this.x3 = cartel([.5, 2.36, .7], 'CASI × 3', RO, '#a02a20', 1.1, .42); this.es = PM.pz(F.estrella(5, .13, .055), AM, [1.18, 2.36, .8], null, { tinta: .01, papel: .03 }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('viaja') - .15, t3 = c.w('tres') - .15, ta = c.w('aire') - .2;
      this.s.update(t);
      this.l1.scale.setScalar(pop(t, c.w('helio') - .1, .3)); this.l2.scale.setScalar(pop(t, .1, .3)); if (t > c.w('helio') - .1) c.ev('pop', c.w('helio') - .1, .4);
      // salida: el helio llega a la meta en .7 s; el aire va tres veces más lento
      const d = Math.max(0, t - ts), vh = 2.05 / .7, xh = Math.min(1.15, -.9 + d * vh), xa = Math.min(1.15, -.9 + d * vh / 2.7);
      this.h.position.x = xh; this.ai.position.x = xa;
      const corre = xh < 1.15 && d > 0; this.h.lineas.forEach((l, i) => l.visible = corre); this.ai.lineas.forEach(l => l.visible = false);
      this.h.position.y = 1.6 + (xh >= 1.15 ? Math.abs(Math.sin(t * 8)) * .08 : Math.sin(t * 30) * .015); this.h.rotation.z = xh >= 1.15 ? Math.sin(t * 8) * .1 : 0;
      this.ai.position.y = .55 + Math.abs(Math.sin(t * 6)) * .04;
      [this.h, this.ai].forEach((g, i) => { A.parpadea(g, t, i * 1.3 + .4); g.arcos.forEach((a, j) => a.scale.setScalar(1 + Math.sin(t * (i ? 6 : 14) - j) * .06)); });
      if (t > ts) c.ev('whoosh', ts, .7);
      this.x3.scale.setScalar(pop(t, t3, .35)); this.x3.rotation.z = Math.sin(t * 2.4) * .03; if (t > t3) c.ev('ding', t3, .6);
      this.es.scale.setScalar(pop(t, t3 + .15, .35)); this.es.rotation.z = t * 2;
      this.l2.scale.setScalar(pop(t, .1, .3) * (t > ta ? 1 + .12 * Math.sin((t - ta) * 10) * Math.max(0, 1 - (t - ta)) : 1));
      cam([0, 1.25, 10.2], [0, 1.25, 0], 34);
      rotulo('En el helio, el sonido', 'casi tres veces más rápido', lt - .05, RY);
    }
  });

  // ---------- 5 · chillona: la flauta se encoge (más aguda) · ¡OJO! respirarlo puede desmayarte ----------
  escena('chillona', {
    setup() { this.s = salon();
      this.A1 = group([0, 0, 0]); this.fl = flauta([-.1, 1.2, .5], 2.2, this.A1); this.on = PM.ondas([.8, 1.2, .6], 1, 0xffffff, this.A1);
      this.ns = PM.notas({ n: 4, x: .9, y: 1.5, ancho: .5, alto: .8 }); this.ag = cartel([-.1, 2.1, .7], 'MÁS AGUDA', 0x7b5cff, '#4a2aa0', 1.25, .4, this.A1);
      this.ch = cartel([-.1, .45, .7], '¡CHILLONA!', 0xff8fc0, '#d6286a', 1.3, .42, this.A1);
      this.B = group([0, 0, 0]); this.a = amigo([-.45, .02, .45], .64); this.B.add(this.a); this.g = enMano(this.a, 0, { color: 0x7b5cff });
      this.p = prota([.85, .02, .45], .6); this.B.add(this.p);
      this.oj = cartel([0, 2.3, .6], '¡OJO! NO LO RESPIRES', RO, '#c0201a', 2.35, .44, this.B); this.mr = PM.mareo([-.45, 1.3, .7], .8, this.B);
      this.B.visible = false; },
    update(lt, c) {
      const t = tw(lt), to = c.w('Ojo') - .12, tag = c.w('aguda') - .2, tch = c.w('chillona') - .15, td = c.w('desmayarte') - .1;
      this.s.update(t); const B = t > to; this.A1.visible = !B; this.B.visible = B; this.ns.update(t, !B && t > .2 ? 1 : 0);
      if (!B) { // la flauta se encoge a flautín y suena más aguda
        const ke = ease(cl((t - tag + .15) / .5)); this.fl.scale.set(lerp(1, .5, ke), lerp(1, .8, ke), 1); this.fl.position.x = lerp(-.1, .25, ke);
        this.on.position.x = lerp(1.05, .85, ke); this.on.update(t * (1 + ke * 1.5), 1); this.on.scale.set(lerp(1, .6, ke), lerp(1, .6, ke), 1);
        this.ag.scale.setScalar(pop(t, tag, .35)); this.ag.rotation.z = Math.sin(t * 2.4) * .03; if (t > tag) c.ev('ding', tag, .5);
        this.ch.scale.set(pop(t, tch, .3) * (1 + Math.sin(t * 22) * .04), pop(t, tch, .3) * (1 + Math.cos(t * 19) * .06), 1); this.ch.rotation.z = Math.sin(t * 15) * .06; if (t > tch) c.ev('pop', tch, .5);
        if (t > tag) c.ev('whoosh', tag, .3);
        cam([0, 1.2, 10.0], [0, 1.2, 0], 34);
      } else { // advertencia y el amigo se marea
        const lb = t - to, a = this.a, p = this.p, km = ease(cl((t - td) / .5));
        this.oj.scale.setScalar(pop(lb, 0, .3)); this.oj.rotation.z = Math.sin(t * 3) * .025; c.ev('impact', to, .8);
        const br = a.brazos[0]; br.rotation.z = br.r0 - .35; this.g.sigue(t);
        A.parpadea(a, t, .2); a.boca(km > .1 ? 'apretada' : 'abierta'); A.preocupa(a, .3 + .5 * km);
        a.rotation.z = Math.sin(t * 3) * .12 * km; a.position.x = -.45 + Math.sin(t * 3) * .05 * km; a.position.y = .02;
        if (km > 0) (a.head?.ojos ?? []).forEach(e => e.scale.y = Math.min(e.scale.y, lerp(1, .35, km)));
        this.mr.update(t, km); if (t > td) c.ev('whoosh', td, .5);
        A.parpadea(p, t, 1.1); respira(p, t); A.preocupa(p, .8); p.boca('abierta'); const pb = p.brazos[0]; pb.rotation.z = pb.r0 - lerp(.2, 1.2, km) + Math.sin(t * 4) * .05;
        cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lb / 2.4)))], [0, 1.15, 0], 34);
      }
      rotulo(B ? '¡Ojo! Respirarlo' : 'Más aguda', B ? 'puede desmayarte' : 'y chillona', B ? lt - to : lt - .05, RY);
    }
  });

  // ---------- 6 · flota: balanza globo de helio contra bolsa de aire; el globo jala hacia arriba ----------
  escena('flota', {
    setup() { this.s = salon(); this.ba = PM.balanza([-.35, .02, .4], { w: 1.6 });
      this.g = PM.globo([0, .02, .03], { color: 0xff4f6d, hilo: .28, s: 1.05, cara: true }, this.ba.platos[0]);
      const bo = this.bo = group([0, .02, .03], this.ba.platos[1]); PM.pz(P.blob([[-.24, 0], [-.3, .2], [-.18, .42], [0, .46], [.18, .42], [.3, .2], [.24, 0]]), 0xbfe6ff, [0, 0, 0], bo, { tinta: .012, papel: .04 });
      PM.pz(F.rect(.14, .06, .02), 0x3d9bff, [0, .48, .01], bo, { tinta: .008, papel: false }); for (const [x, y] of [[-.1, .15], [.08, .28], [.02, .1]]) PM.det(F.arco(.05, .015, 0, 4.2), 0xffffff, [x, y, .014], bo);
      this.t1 = cartel([0, -.25, .05], 'HELIO', AM, '#8a5a00', .62, .24, this.ba.platos[0]); this.t2 = cartel([0, -.25, .05], 'AIRE', 0x3d9bff, '#1d4f9a', .56, .24, this.ba.platos[1]);
      this.p = prota([1.12, .02, .5], .56); this.fa = PM.flechaAire([-1.12, 1.9, .7], null, 1.6); this.fa.rotation.z = Math.PI / 2; this.fa.color(AM);
      this.lig = cartel([.5, 2.3, .7], 'MUCHÍSIMO MENOS', 0x2ec4a6, '#13705e', 1.6, .38); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('pesa') - .15, tm = c.w('muchísimo') - .1, tj = c.w('jala') - .15, tar = c.w('arriba') - .1;
      this.s.update(t);
      this.ba.inclina(lerp(0, .3, ease(cl((t - tp) / .5))) + (t > tp + .5 ? Math.sin((t - tp) * 9) * .02 * Math.max(0, 1 - (t - tp - .5)) : 0)); if (t > tp) c.ev('click', tp + .3, .5);
      this.t1.scale.setScalar(pop(t, .15, .3)); this.t2.scale.setScalar(pop(t, .3, .3)); if (t > .15) c.ev('pop', .15, .4);
      this.lig.scale.setScalar(pop(t, tm, .35) * Math.max(.001, 1 - ease(cl((t - tj) / .3)))); this.lig.rotation.z = Math.sin(t * 2.4) * .03; if (t > tm) c.ev('ding', tm, .5);
      // el globo jala, se suelta y sube hasta el techo
      const g = this.g, kj = cl((t - tj) / 1.2); g.mece(t, t > tj ? .02 : .08); A.parpadea(g, t, .6); g.cara(t > tj ? 'abierta' : 'feliz');
      g.position.y = .02 + (t > tj - .3 && t < tj ? Math.abs(Math.sin(t * 20)) * .04 : 0) + kj * kj * 3.2; g.position.x = Math.sin(kj * 4) * .06 * kj;
      this.fa.scale.setScalar(1.6 * pop(t, tj, .3)); this.fa.position.y = 1.7 + ((t * 1.2) % 1) * .4; if (t > tj) c.ev('whoosh', tj, .7);
      // el prota mira sorprendido y señala arriba
      const p = this.p; A.parpadea(p, t, 1.0); respira(p, t); p.boca(t > tj ? 'abierta' : 'feliz'); A.ladea(p, t > tj ? .25 : 0, -1);
      const pb = p.brazos[0]; pb.rotation.z = pb.r0 - (t > tar ? 2.5 + Math.sin(t * 5) * .08 : .2);
      cam([0, 1.2, 10.3], [0, 1.2, 0], 34);
      rotulo('El helio pesa mucho', 'menos que el aire', lt - .05, RY);
    }
  });

  // ---------- 7 · escapa: el helio se sale por los poritos de la goma · látex se cae, metálico aguanta ----------
  escena('escapa', {
    setup() { this.s = salon();
      this.A1 = group([0, 0, 0]); const go = group([0, 1.1, .2], this.A1); PM.pz(F.rect(.5, 3.4, .05), 0xff6f8a, [0, 0, 0], go, { tinta: .016, papel: .05 });
      PM.det(F.rect(.08, 3.3, .01), 0xffa0b4, [-.12, 0, .014], go); this.poros = [-.9, -.3, .3, .9].map(y => { PM.det(F.elipse(.07, .055), 0x7a1f3a, [0, y, .016], go); return y + 1.1; });
      PM.pz(F.rect(1.9, 3.4, .02), 0xfff0f4, [-1.2, 1.1, -.1], this.A1, { tinta: false, papel: false });
      this.go = cartel([0, 2.4, .7], 'GOMA', 0xff6f8a, '#a0203a', .8, .34, this.A1); this.ad = cartel([-.85, -.25, .7], 'ADENTRO', 0xff6f8a, '#a0203a', .95, .3, this.A1);
      this.ms = Array.from({ length: 6 }, (_, i) => { const m = PM.molecula([-.9 + (i % 3) * .3, .5 + Math.floor(i / 3) * .9, .4], .09, AM, {}, this.A1); m.i = i; m.x0 = m.position.x; m.y0 = m.position.y; return m; });
      this.B = group([0, 0, 0]); this.la = PM.globo([-.62, .02, .4], { color: 0xff4f6d, hilo: .85, s: 1.25, cara: true }, this.B);
      this.me = PM.globo([.62, .02, .4], { tipo: 'metalico', color: 0xcfd6e2, hilo: .85, s: 1.25, cara: true }, this.B);
      for (const x of [-.62, .62]) PM.pz(F.rect(.22, .12, .04), 0x8a5a32, [x, .07, .45], this.B, { tinta: .01, papel: .03 });
      this.lL = cartel([-.62, -.22, .8], 'LÁTEX', RO, '#a02a20', .82, .32, this.B); this.lM = cartel([.62, -.22, .8], 'METÁLICO', 0x8a96b0, '#3a4660', 1.05, .32, this.B);
      this.B.visible = false; },
    update(lt, c) {
      const t = tw(lt), tl = c.w('látex') - .15, tch = c.w('chiquito') - .25, te = c.w('escapa') - .1, tc = c.w('cae') - .1, tm = c.w('metálico') - .15, tag = c.w('aguanta') - .1;
      this.s.update(t); const B = t > tl; this.A1.visible = !B; this.B.visible = B;
      if (!B) {
        this.ms.forEach(m => { const ti = tch + m.i * .06; m.scale.setScalar(pop(t, ti, .3)); A.parpadea(m, t, m.i * .5);
          const ts = te + m.i * .2, k = cl((t - ts) / .7), py = this.poros[m.i % 4];
          if (t < ts) { m.position.set(m.x0 + Math.sin(t * 3 + m.i) * .05, m.y0 + Math.cos(t * 2.6 + m.i) * .05, .4); m.update(t, m.i, .6); }
          else { const k1 = ease(cl(k * 2)), k2 = cl(k * 2 - 1); m.position.set(lerp(m.x0, 0, k1) + k2 * .9, lerp(m.y0, py, k1) + k2 * .5, .4); m.update(t, m.i, 1); }
          m.cara(t > ts ? 'abierta' : 'feliz'); });
        if (t > tch) c.ev('pop', tch, .4); if (t > te) c.ev('whoosh', te, .5);
        this.go.scale.setScalar(pop(t, c.w('goma') - .15, .35)); this.go.rotation.z = Math.sin(t * 2.4) * .03; if (t > c.w('goma') - .15) c.ev('ding', c.w('goma') - .15, .5);
        this.ad.scale.setScalar(pop(t, .15, .3));
        cam([0, 1.15, lerp(9.6, 9.9, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      } else {
        const la = this.la, me = this.me, kc = ease(cl((t - tc) / 1.4));
        la.desinfla(kc * .85); la.cae(kc); la.top.rotation.z = .35 * kc + Math.sin(t * 2) * .04 * (1 - kc); la.cara(kc > .2 ? 'triste' : 'feliz'); A.parpadea(la, t, .3);
        if (kc > .5) (la.head.ojos).forEach(e => e.scale.y = Math.min(e.scale.y, .6));
        me.mece(t, .05, 1); me.brilla(t); me.cara('feliz'); A.parpadea(me, t, 1.7); me.position.y = .02 + Math.sin(t * 2) * .02;
        if (t > tc) c.ev('whoosh', tc, .4); if (t > tag) c.ev('ding', tag, .5);
        this.lL.scale.setScalar(pop(t, tl + .05, .3)); this.lM.scale.setScalar(pop(t, tm, .3)); this.lM.rotation.z = Math.sin(t * 2.4) * .03; if (t > tm) c.ev('pop', tm, .5);
        cam([0, 1.2, 10.0], [0, 1.15, 0], 34);
      }
      rotulo(B ? 'El de látex se cae;' : 'El helio se escapa', B ? 'el metálico aguanta' : 'por la goma', B ? lt - tl : lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿látex o metálicos? ----------
  escena('remate', {
    setup() { this.s = salon({ racimo: [-1.45, .05, -1.4], n: 2 }); this.p = prota([.1, .02, .45], .72);
      this.ls = [[0, 'LÁTEX', RO, '#a02a20'], [1, 'METÁLICOS', 0x8a96b0, '#3a4660']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('látex') - .2, tb = c.w('metálicos') - .2;
      this.s.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .1 + Math.sin(t * 1.5) * .06; this.p.position.y = .02;
      this.p.piernas.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (.1 + .06 * Math.sin(t * 3)));
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Globos de látex', 'o metálicos?', lt - .05, RY);
    }
  });
  P.cierre();
}
