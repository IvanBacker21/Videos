// Short 14-dic 21:30 (LARGO ~37 s) · CARTULINA CHIBI · ¿Por qué el hielo resbala tanto si es sólido?
// Mito de la escuela: tu peso no derrite el hielo (tendrías que pesar miles de kilos; Bowden y Hughes). Weber, Bonn y otros (2018, Univ. de
// Ámsterdam / Max Planck): en la superficie hay moléculas de agua medio sueltas que ruedan como balines. Resbala más a unos -7 °C (temperatura de
// las pistas de patinaje de velocidad); con muchísimo más frío se quedan quietas y el hielo raspa como lija.
// Fuentes: Universidad de Ámsterdam IoP (The slipperiness of ice explained, 2018), Live Science (Why is ice slippery?), Quanta Magazine (dic 2025).
// Piezas nuevas: PM.pistaHielo (escenario), PM.bascula y PM.elefante.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-14-2130-hielo-resbala.json OUT ../ejemplos/2026-12-14-2130-hielo-resbala.js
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

  // ---- personajes ----
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const maestro = (pos, es = .64) => PM.chibi(pos, { ropa: 0x8a5cff, pantalon: 0x4a3a5a, tenis: 0x7a4a2a, lentes: 0x2b2f4a, pelo: 'chongo', colPelo: 0x9a948a, escala: es, boca: 'abierta' });
  // patinador de velocidad: traje rojo, casco amarillo y cuchillas plateadas
  const patinador = (pos, es = .56) => { const p = PM.chibi(pos, { ropa: 0xe8283c, pantalon: 0xe8283c, tenis: 0x2b2f4a, gorra: 0xffc83d, escala: es, boca: 'feliz' });
    p.piernas.forEach(q => PM.pz(F.rect(.4, .035, .01), 0xdfe6f0, [.03, -.54, .03], q, { tinta: .008, papel: .02 }));
    p.lineas = [0, 1, 2].map(i => PM.det(F.rect(.7 - i * .15, .04, .02), 0xffffff, [.75 + i * .1, .45 + i * .4, -.05], p)); return p; };
  // resbalón: piernas en remolino, brazos que manotean, cuerpo que se ladea (k 0..1)
  const resbala = (p, t, k) => { p.piernas.forEach((q, i) => q.rotation.z = q.r0 + Math.sin(t * 17 + i * Math.PI) * .75 * k);
    p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (1.3 + Math.sin(t * 13 + i * 2) * .5) * k); p.rotation.z = Math.sin(t * 8) * .16 * k; };
  // deslizarse feliz (patina): piernas abiertas en tijera suave
  const patina = (p, t, k, f = 0) => { p.piernas.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (.12 + .22 * Math.max(0, Math.sin(t * 3 + f + i * Math.PI))) * k);
    p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * .7 * k + Math.sin(t * 3 + f) * .1 * k); p.rotation.z = Math.sin(t * 3 + f) * .07 * k; };

  // ---- escenarios ----
  const pista = (o = {}) => { ambiente({ top: 0x1f2a5c, bottom: 0x1f2a5c, fog: 0x1f2a5c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.pistaHielo(o); luces({ pos: [-2, 7, 10], hemi: 1.75, sol: 1.45, radio: 6 }); return c; };
  const PARED = 0xf3dfb8;
  const salon = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ sinVentana: true, pared: PARED }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    // pizarrón verde con marco de madera y el dibujo de gis: monito sobre un bloque de hielo
    const pi = group([.25, 1.86, -2.0]); PM.pz(F.rect(2.3, 1.18, .05), 0xb07a4a, [0, 0, 0], pi, { tinta: .016, papel: .05 });
    PM.det(F.rect(2.12, 1.0, .03), 0x2f6b4f, [0, 0, .016], pi); PM.pz(F.rect(2.2, .07, .02), 0x8a5a32, [0, -.6, .03], pi, { tinta: .01, papel: .03 });
    PM.det(F.rect(.14, .04, .01), 0xffffff, [-.6, -.55, .05], pi); PM.det(F.rect(.1, .04, .01), 0xffd0e0, [-.42, -.55, .05], pi);
    const d = pi.dib = group([0, -.05, .03], pi);
    PM.det(F.rect(.9, .2, .03), 0xbfe8ff, [0, -.2, 0], d); PM.det(F.rect(.8, .03, 0), 0xffffff, [-.02, -.13, .004], d);
    const m = d.mon = group([0, -.1, .006], d); const tiza = 0xffffff;
    PM.det(F.arco(.07, .018, 0, Math.PI * 2), tiza, [0, .34, 0], m); PM.det(tubo([[0, .27], [0, .12]], .016, .016), tiza, [0, 0, 0], m);
    PM.det(tubo([[-.08, .22], [0, .2], [.08, .22]], .016, .016), tiza, [0, 0, 0], m); PM.det(tubo([[-.06, 0], [0, .12], [.06, 0]], .016, .016), tiza, [0, 0, 0], m);
    d.flechas = [-.32, .32].map(x => { const f = group([x, .25, .006], d); PM.det(tubo([[0, .14], [0, -.08]], .02, .02), 0xffe27a, [0, 0, 0], f);
      PM.det(F.poly([[-.07, -.06], [.07, -.06], [0, -.16]]), 0xffe27a, [0, 0, 0], f); return f; });
    d.peso = cartel([.72, .3, .01], 'PESO', 0xffc83d, '#8a5a00', .48, .22, d);
    d.gotas = [-.25, 0, .25].map(x => PM.det(F.gota(.12), 0x6fc3ff, [x, -.36, .006], d));
    return pi; };
  // corte gigante del hielo: bloque con moléculas fijas (cristal) y una fila de moléculas sueltas arriba
  const corte = (o = {}) => { ambiente({ top: 0x1f2a5c, bottom: 0x1f2a5c, fog: 0x1f2a5c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), 0x1f2a5c, [0, 8, -4.2], null, { tinta: false, papel: false });
    for (const [x, y] of [[-1.2, 3.3], [-.3, 3.7], [.8, 3.4], [1.5, 3.0], [-1.7, 2.6]]) PM.det(F.estrella(4, .05, .02), 0xfff2b0, [x, y, -4.1]);
    luces({ pos: [-2, 7, 10], hemi: 1.75, sol: 1.45, radio: 6 });
    const b = group([0, .25, -.4]); PM.pz(F.rect(6.4, 3.6, .08), 0xa6daff, [0, -.9, 0], b, { tinta: .02, papel: .06 });
    PM.det(F.rect(6.2, .08, 0), 0xd8f2ff, [0, .82, .02], b);
    for (let j = 0; j < 4; j++) for (let i = -9; i <= 9; i++) { const x = i * .34 + (j % 2) * .17, y = .6 - j * .3;
      PM.det(F.circ(.09), 0x6fb6ea, [x, y, .02], b); if (i < 9) PM.det(F.rect(.18, .025, 0), 0x8cc8f0, [x + .17, y, .018], b); }
    b.escarcha = group([0, 0, .03], b); for (let i = -6; i <= 6; i++) PM.det(F.estrella(6, .08 + (i & 1) * .03, .03), 0xffffff, [i * .33, .85 - (i & 1) * .5, 0], b.escarcha); b.escarcha.visible = false;
    const ms = [-1.38, -.92, -.46, 0, .46, .92, 1.38].map((x, i) => { const m = PM.molecula([x, 1.33, .1], .18, 0x8fd3ff); m.x0 = x; m.i = i; return m; });
    return { b, ms }; };
  // zapato gigante (acercamiento): tenis turquesa con suela, agujetas y la pierna del pantalón que sube; punta hacia -x
  const zapato = (pos, s = 3.0) => { const g = group(pos); g.scale.set(-s, s, s * .2);
    PM.pz(F.rect(.2, 1.6, .05), 0x2b2f4a, [-.03, .85, -.02], g, { tinta: .01, papel: .03 });
    PM.pz(P.blob([[-.15, .02], [-.1, .1], [.04, .11], [.16, .05], [.21, -.03], [.16, -.07], [-.12, -.07]]), 0x2ec4a6, [0, 0, 0], g, { tinta: .008, papel: .02 });
    PM.det(P.blob([[-.15, -.03], [.2, -.03], [.18, -.07], [-.12, -.07]]), 0xfffdf6, [0, 0, .01], g);
    for (const k of [0, 1]) PM.det(tubo([[-.02 + k * .06, .085], [.02 + k * .06, .055]], .012, .012), 0xfffdf6, [0, 0, .012], g);
    g.ch = [0, 1, 2, 3, 4].map(i => PM.pz(F.estrella(4, .05, .018), i % 2 ? 0xffc83d : 0xffffff, [.2 - i * .08, -.08, .03], g, { tinta: .004, papel: false }));
    return g; };

  // ---------- 1 · gancho: entra a la pista, se resbala y se agarra del barandal ----------
  escena('gancho', {
    setup() { this.c = pista({ arbol: 1.15 }); this.p = prota([-1.0, .02, .45], .64); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tr = c.w('resbala') - .15, tg = c.w('sólido') - .1;
      this.c.update(t);
      // entra deslizándose, se resbala en el centro y llega al barandal (se queda tambaleándose agarrado)
      const ke = ease(cl(t / .9)), kg = ease(cl((t - tg) / .5));
      p.position.x = t < tg ? lerp(-1.0, .1, ke) + (t > tr ? Math.sin((t - tr) * 9) * .12 : 0) : lerp(.1 + Math.sin((tg - tr) * 9) * .12, .45, kg);
      const k = t < tr ? 0 : t < tg ? 1 : lerp(1, .35, kg);
      if (t < tr) patina(p, t, .7, .4); else resbala(p, t, k);
      if (t > tg) { const b = p.brazos[1]; b.rotation.z = b.r0 + lerp(1.3, 1.45, kg); }
      p.position.y = .02 + (t > tr ? Math.abs(Math.sin(t * 9)) * .05 * k : 0);
      A.parpadea(p, t, .4); A.preocupa(p, t > tr ? .8 : 0); p.boca(t > tr ? 'abierta' : 'feliz');
      if (t > tr) c.ev('whoosh', tr, .6); if (t > tg) c.ev('click', tg + .4, .6);
      cam([lerp(-.1, .15, ease(cl(lt / 3.4))), 1.2, lerp(10.4, 9.8, ease(cl(lt / 3.4)))], [lerp(-.1, .15, ease(cl(lt / 3.4))), 1.15, 0], 34);
      rotulo('¿Por qué el hielo', 'resbala tanto?', lt - .05, RY);
    }
  });

  // ---------- 2 · escuela: el maestro explica "tu peso derrite el hielo" ----------
  escena('escuela', {
    setup() { this.pi = salon(); this.m = maestro([-1.0, .02, .45]); this.p = prota([1.05, .02, .45], .58); },
    update(lt, c) {
      const t = tw(lt), m = this.m, p = this.p, d = this.pi.dib, tp = c.w('peso') - .1, td = c.w('derrite') - .05, tpa = c.w('patinas') - .1;
      // maestro señala el pizarrón y habla
      A.parpadea(m, t, .5); respira(m, t); habla(m, t); m.boca(Math.sin(t * 9) > 0 ? 'abierta' : 'feliz');
      const b = m.brazos[1]; b.rotation.z = b.r0 + 2.0 + Math.sin(t * 4) * .1; A.ladea(m, .15, 1);
      // flechas de peso que empujan, gotitas que salen y el monito que patina sobre "agua"
      d.flechas.forEach((f, i) => { f.scale.setScalar(pop(t, tp + i * .1, .3)); f.position.y = .25 - (t > tp ? Math.abs(Math.sin(t * 5 + i)) * .05 : 0); });
      d.peso.scale.setScalar(pop(t, tp + .05, .3)); if (t > tp) c.ev('pop', tp, .5);
      d.gotas.forEach((g, i) => { const k = cl((t - td - i * .15) / .5); g.scale.setScalar(Math.max(.001, ease(k))); g.position.y = -.36 - (k >= 1 ? ((t - td - i * .15 - .5) * .15) % .08 : 0); });
      if (t > td) c.ev('pop', td, .4);
      d.mon.position.x = t > tpa ? Math.sin((t - tpa) * 5) * .26 : 0; d.mon.rotation.z = t > tpa ? Math.cos((t - tpa) * 5) * .2 : 0; if (t > tpa) c.ev('whoosh', tpa, .4);
      // el alumno (prota) asiente y voltea al pizarrón
      A.parpadea(p, t, 1.6); respira(p, t, .02, 1); p.head.rotation.z = p.head.r0 + .18 + Math.sin(t * 5) * .06; p.boca('feliz');
      cam([0, 1.25, lerp(10.6, 10.2, ease(cl(lt / 4.5)))], [0, 1.25, 0], 34);
      rotulo('Lo que te dijeron', 'en la escuela', lt - .05, RY);
    }
  });

  // ---------- 3 · mito: sello MITO; báscula y un elefante encima: miles de kilos ----------
  escena('mito', {
    setup() { this.pi = salon(); this.m = maestro([-1.05, .02, .45], .6);
      this.se = PM.letrero([-.45, 1.98, -1.7], 'MITO', { w: 1.1, h: .5, hilos: false, color: 0xff5b5b, borde: 0xffffff, tinta: '#ffffff' });
      this.ba = PM.bascula([.6, .02, .5], { s: .92 }); this.el = PM.elefante([.55, 3.5, .62], { s: .62 });
      this.L = cartel([.5, 1.5, .9], 'MILES DE KILOS', 0xff6b5b, '#a02a20', 1.55, .42); },
    update(lt, c) {
      const t = tw(lt), m = this.m, tpe = c.w('pesar') - .3, tmi = c.w('miles') - .25, tki = c.w('kilos') - .1, tel = c.w('elefante') - .1;
      // sello que cae de golpe sobre el pizarrón
      const ks = cl((t - .05) / .22); this.se.scale.setScalar(t < .05 ? .001 : Math.max(.001, lerp(2.2, 1, ease(ks)) * (1 - ease(cl((t - tki + .2) / .25))))); this.se.rotation.z = -.16; if (t > .2) c.ev('impact', .2, .8);
      // el maestro se sorprende
      A.parpadea(m, t, .9); respira(m, t); m.boca('abierta'); A.preocupa(m, t > .25 ? .7 : 0);
      m.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (t > .25 ? 2.3 + Math.sin(t * 6 + i) * .1 : .2));
      // báscula; cae el elefante y la aguja se vuelve loca
      this.ba.scale.setScalar(.92 * pop(t, tpe, .35)); if (t > tpe) c.ev('pop', tpe, .5);
      const kc = cl((t - tmi) / .35), yTop = .02 + this.ba.topY * .92;
      this.el.position.y = t < tmi ? 3.5 : lerp(2.3, yTop, kc * kc); this.el.visible = t > tmi;
      if (kc >= 1) { this.ba.loca(t, 1); this.el.scale.y = .62 * (1 - .08 * Math.max(0, 1 - (t - tmi - .35) * 4)); c.ev('impact', tmi + .35, .9); }
      else this.ba.aguja(t > tpe ? .12 + .04 * Math.sin(t * 6) : 0);
      A.parpadea(this.el, t, .7); this.el.trompa.rotation.z = t > tel ? .5 + Math.sin(t * 5) * .1 : .1 * Math.sin(t * 3);
      this.L.scale.setScalar(pop(t, tki, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tki) c.ev('ding', tki, .5);
      cam([0, 1.25, 10.3], [0, 1.25, 0], 34);
      rotulo('¡Mito! Pesarías', 'miles de kilos', lt - .05, RY);
    }
  });

  // ---------- 4 · canicas: moléculas sueltas que ruedan y el zapato que se desliza encima ----------
  escena('canicas', {
    setup() { const k = corte(); this.b = k.b; this.ms = k.ms; this.z = zapato([2.8, 1.72, .5]);
      this.L = cartel([-.55, 2.5, .8], 'SUPERFICIE', 0x3d9bff, '#1d4f9a', 1.3, .4); },
    update(lt, c) {
      const t = tw(lt), tsu = c.w('superficie') - .1, tmo = c.w('moléculas') - .2, tsl = c.w('sueltas') - .1, tru = c.w('ruedan') - .1, tza = c.w('zapato') - .3, tde = c.w('desliza') - .1;
      this.L.scale.setScalar(pop(t, tsu, .35) * Math.max(.001, 1 - ease(cl((t - tru) / .3)))); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tsu) c.ev('pop', tsu, .5);
      // moléculas: aparecen, tiemblan sueltas y luego ruedan como canicas
      const vr = 1.1;
      this.ms.forEach(m => { const ti = tmo + m.i * .09; m.scale.setScalar(pop(t, ti, .3)); if (t > ti) c.ev('pop', tmo + .2, .4);
        A.parpadea(m, t, m.i * .45 + .3); m.cara(t > tsl ? 'abierta' : 'feliz');
        if (t < tru) { m.update(t, m.i, t > tsl ? 1 : .3); m.position.x = m.x0; m.cuerpo.rotation.z = 0; }
        else { const dx = (t - tru) * vr; let x = m.x0 - dx; x = ((x + 1.61) % 3.22 + 3.22) % 3.22 - 1.61; m.position.x = x; m.cuerpo.rotation.z = dx / .18; m.update(t, m.i, .3); } });
      if (t > tru) c.ev('whoosh', tru, .4);
      // el zapato llega y se desliza encima
      const kz = ease(cl((t - tza) / .5)), kd = cl((t - tde) / 1.3);
      this.z.position.x = lerp(2.8, .9, kz) - lerp(0, 2.0, ease(kd)); this.z.position.y = 1.72 + Math.sin(t * 12) * .01;
      this.z.ch.forEach(s => s.visible = false); if (t > tde) c.ev('whoosh', tde, .6);
      cam([0, 1.15, lerp(12.2, 10.4, ease(cl(lt / 1.6)))], [0, 1.15, 0], 34);
      rotulo('Moléculas de agua', 'ruedan como canicas', lt - .05, RY);
    }
  });

  // ---------- 5 · sorpresa: resbala más a -7 °C; el patinador de velocidad pasa volando ----------
  escena('sorpresa', {
    setup() { this.c = pista({ arbol: -1.3 }); this.p = prota([.55, .02, .45], .62); this.s = patinador([2.6, .02, .6], .58);
      this.te = PM.termometro([-1.05, .25, .7], { h: 1.3 }); this.T = cartel([-.35, 1.85, .9], '-7 °C', 0x3d9bff, '#1d4f9a', .9, .42);
      this.es = PM.pz(F.estrella(5, .14, .06), 0xffc83d, [.25, 2.05, .95], null, { tinta: .01, papel: .03 }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, s = this.s, tso = c.w('sorpresa') - .2, tsi = c.w('siete') - .1, tpi = c.w('pistas') - .2, tve = c.w('velocidad') + .3;
      this.c.update(t);
      // termómetro que baja hasta -7 y su letrero con estrellita
      this.te.scale.setScalar(pop(t, .05, .35)); this.te.nivel(lerp(.75, .4, ease(cl((t - tso) / (tsi - tso + .4)))));
      this.T.scale.setScalar(pop(t, tsi, .35)); this.T.rotation.z = Math.sin(t * 2.4) * .03; if (t > tsi) c.ev('ding', tsi, .5);
      this.es.scale.setScalar(pop(t, tsi + .15, .35)); this.es.rotation.z = t * 2;
      // prota se desliza feliz de lado a lado
      p.position.x = .55 + Math.sin(t * 1.6) * .28; patina(p, t, 1, 0); A.parpadea(p, t, .5); p.boca('feliz');
      if (t > tpi) A.ladea(p, .3, 1);
      // patinador de velocidad: dos pasadas rapidísimas con rayitas de velocidad
      const pas = (t0, d) => cl((t - t0) / d); const k1 = pas(tpi, 1.1), k2 = pas(tve, 1.0), on = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1);
      s.visible = on; s.position.x = k2 > 0 ? lerp(2.4, -2.4, k2) : lerp(2.4, -2.4, k1); s.rotation.z = .25;
      A.anda(s, t * 1.4, 1, .02); s.rotation.z = .25; A.parpadea(s, t, .2);
      if (k1 > 0) c.ev('whoosh', tpi, .7); if (k2 > 0) c.ev('whoosh', tve, .7);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      rotulo('Resbala más a', 'siete grados bajo cero', lt - .05, RY);
    }
  });

  // ---------- 6 · lija: muchísimo frío, las canicas se duermen y el zapato frena raspando ----------
  escena('lija', {
    setup() { const k = corte(); this.b = k.b; this.ms = k.ms; this.z = zapato([2.8, 1.72, .5]);
      this.te = PM.termometro([-1.22, 1.72, .9], { h: .9 }); this.te.scale.setScalar(.85);
      this.F1 = cartel([.25, 2.52, .8], 'MUCHÍSIMO FRÍO', 0x3d9bff, '#1d4f9a', 1.75, .42); this.L = cartel([.25, 2.52, .85], 'COMO LIJA', 0xff8a3d, '#8a3a00', 1.4, .42);
      this.zz = this.ms.filter(m => m.i % 2 === 0).map(m => { const z = P.zzz([.08, .2, .1], { color: 0x7b5cff }, m); z.scale.setScalar(.3); return z; });
      this.cp = PM.copos({ n: 12, y0: .3, y1: 3.0 }); },
    update(lt, c) {
      const t = tw(lt), tmu = c.w('muchísimo') - .2, tqu = c.w('quietas') - .2, tra = c.w('raspa') - .4, tli = c.w('lija') - .15;
      // termómetro baja muchísimo y cae escarcha
      this.te.nivel(lerp(.4, .04, ease(cl((t - tmu) / 1.0)))); this.cp.update(t, t > tmu ? 1 : 0); this.b.escarcha.visible = t > tmu + .2;
      this.b.escarcha.scale.setScalar(Math.max(.001, ease(cl((t - tmu - .2) / .5))));
      this.F1.scale.setScalar(pop(t, tmu, .35) * Math.max(.001, 1 - ease(cl((t - tra) / .25)))); this.F1.rotation.z = Math.sin(t * 2.4) * .03; if (t > tmu) c.ev('pop', tmu, .5);
      // moléculas: ruedan, frenan y se quedan quietas (dormidas)
      const kq = ease(cl((t - tqu) / .5));
      this.ms.forEach(m => { const dx = Math.min(t, tqu) * .9 + (t > tqu ? .25 * kq : 0); let x = m.x0 - dx; x = ((x + 1.61) % 3.22 + 3.22) % 3.22 - 1.61;
        m.position.x = x; m.cuerpo.rotation.z = (dx / .18) * (1 - kq); m.update(t, m.i, 1 - kq);
        const ojo = t > tqu ? Math.max(.12, 1 - kq) : (((t + m.i * .45 + .3) % 3.2) < .1 ? .12 : 1); (m.head.ojos ?? []).forEach(e => e.scale.y = ojo);
        m.cara(t > tqu ? 'feliz' : 'abierta'); });
      this.zz.forEach((z, i) => { z.update(t + i * .3, kq); z.visible = kq > .05; });
      if (t > tqu) c.ev('click', tqu, .4);
      // el zapato llega deslizando y frena de golpe con chispitas
      const kz = ease(cl((t - tra) / .45));
      this.z.position.x = lerp(2.8, .55, kz) + (t > tra + .45 ? Math.sin(t * 40) * .015 : 0);
      this.z.ch.forEach((s, i) => { s.visible = t > tra + .3 && t < tli + 1.2; const q = ((t * 3 + i * .23) % 1); s.position.set(-.22 - q * .25, -.06 + Math.sin(q * Math.PI) * .1, .03); s.scale.setScalar(Math.max(.001, 1 - q)); });
      if (t > tra + .3) c.ev('crack', tra + .45, .7);
      this.L.scale.setScalar(pop(t, tli, .35)); this.L.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > tli) c.ev('ding', tli, .5);
      cam([0, 1.15, 10.4], [0, 1.15, 0], 34);
      rotulo('Con muchísimo frío', 'raspa como lija', lt - .05, RY);
    }
  });

  // ---------- 7 · remate: ¿patinas o vas pegado al barandal? ----------
  escena('remate', {
    setup() { this.c = pista({ arbol: 1.3 }); this.p = prota([.1, .02, .45], .72);
      this.ls = [[0, 'PATINO', 0x3d9bff, '#1d4f9a'], [1, 'BARANDAL', 0xff6b5b, '#a02a20']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('patinas') - .2, tb = c.w('barandal') - .2;
      this.c.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .1 + Math.sin(t * 1.5) * .06; this.p.position.y = .02;
      this.p.piernas.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (.1 + .06 * Math.sin(t * 3)));
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Patinas o vas', 'pegado al barandal?', lt - .05, RY);
    }
  });
  P.cierre();
}
