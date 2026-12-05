// Short 5-dic 13:30 · CARTULINA CHIBI: ¿por qué se te tapan los oídos al bajar a Cuernavaca (o en avión)?
// Detrás del tímpano (oído medio) hay aire; al bajar de altura la presión de afuera aumenta y empuja el tímpano, que queda estirado y
// se oye apagado. La trompa de Eustaquio (tubito oído–garganta) se abre al tragar, bostezar o mascar chicle, iguala la presión: ¡pop!
// Fuentes: Mayo Clinic (airplane ear), MedlinePlus (ear blocked at high altitudes), Mount Sinai.
// Pieza nueva: PM.oidoCorte(pos, o, padre) con g.tambor / g.presion / g.aire / g.abre / g.burbuja.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-05-1330-oidos-tapados.json OUT ../ejemplos/2026-12-05-1330-oidos-tapados.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5;
  const cielo = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // manos a las orejas (k 0..1)
  const orejas = (p, k, t = 0) => p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (2.55 * k) + Math.sin(t * 6 + i) * .04 * k; });
  // corte del oído en la misma posición en las escenas 2–4 (S escala, X/Y origen) y un ayudante para pasar puntos locales a mundo
  const S = .64, X = .36, Y = .8, W = (p, dy = 0) => [X + p[0] * S, Y + p[1] * S + dy, 1.0];
  const corte = () => PM.oidoCorte([X, Y, .3], {}, null);
  const estrellas = (pos) => { const g = group(pos); g.es = Array.from({ length: 8 }, (_, i) => { const s = PM.pz(F.estrella(5, .09, .04), [0xffd23d, 0xffffff][i % 2], [0, 0, 0], g, { tinta: .01, papel: false }); s.a = i / 8 * Math.PI * 2; return s; });
    g.update = (t, k) => { g.visible = k > 0 && k < 1; if (!g.visible) return; const q = ease(cl(k)); g.es.forEach(s => { s.position.set(Math.cos(s.a) * .55 * q, Math.sin(s.a) * .55 * q, 0); s.rotation.z = t * 4; s.scale.setScalar(Math.max(.001, 1 - cl((k - .6) / .4))); }); };
    g.update(0, 0); return g; };

  // ---------- 1 · gancho: bajando a Cuernavaca en el carro… ¡se le tapan los oídos! ----------
  escena('gancho', {
    setup() { cielo();
      for (const [x, y, w, h, c] of [[-1.3, -.1, 2.2, 1.9, 0x8fcf7a], [1.2, -.1, 2.6, 1.5, 0x6fbf6a]]) PM.pz(F.elipse(w, h), c, [x, y, -1.6], null, { tinta: .018, papel: .06 });
      this.cm = PM.camino({ y: -.22, z: -.9 });
      this.se = group([.75, 0, -.7]); PM.pz(F.rect(.07, 2.2, .03), 0x8a8f9c, [0, 1.1, 0], this.se, { tinta: .012, papel: false });
      PM.letrero([0, 2.25, .05], 'CUERNAVACA', { w: 1.25, h: .34, hilos: false, color: 0x2e8b57, borde: 0xffffff, tinta: '#ffffff' }, this.se);
      this.car = PM.carro([-.15, .0, .2], { color: 0x3d9bff, asientos: [-.45], escala: .9 });
      this.p = this.car.sube(PM.chibi([0, 0, 0], { logo: true, boca: 'feliz', mira: 1, escala: .72 }), -.45);
      this.on = [-1, 1].map(s => PM.ondas([s * .5, 1.75, .6], s, 0x9aa0ad, this.p)); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tapan') - .15, to = c.w('oídos') - .1;
      this.cm.update(t, 1); this.car.update(t, 1);
      this.car.rotation.z = -.05 + Math.sin(t * 2.4) * .025;
      A.parpadea(this.p, t + 1.1, .3);
      const k = ease(cl((t - tt) / .35)); orejas(this.p, k, t); A.preocupa(this.p, .7 * k);
      this.p.boca(t > to ? 'abierta' : 'feliz'); if (t < tt) habla(this.p, t); else this.p.head.rotation.z = this.p.head.r0 + Math.sin(t * 3) * .08;
      this.on.forEach(o => o.update(t, t > to ? 1 : 0));
      c.ev('whoosh', .05, .5); if (t > tt) c.ev('pop', tt, .4);
      CAM(lt, .3);
      if (t > to) etiqueta('¿QUÉ?', [-.55, 2.5, .9], lt - to, 58, '#ffffff', true);
      rotulo('¿Por qué se te tapan', 'los oídos al bajar?', lt - .05, RY);
    }
  });

  // ---------- 2 · detrás del tímpano hay aire; al bajar, la presión de afuera aumenta ----------
  escena('presion', {
    setup() { cielo(); this.o = corte();
      this.p = PM.chibi([-1.12, .02, 1.1], { logo: true, boca: 'feliz', mira: 1, escala: .42 }); },
    update(lt, c) {
      const t = tw(lt), tti = c.w('tímpano') - .15, ta = c.w('aire,') - .15, tp = c.w('presión') - .1, tu = c.w('aumenta.') - .1;
      this.o.scale.setScalar(S * pop(t, 0, .4)); A.parpadea(this.o, t + 2.3, .2);
      this.o.aire(t, pop(t, ta, .35)); const kp = ease(cl((t - tp) / .4)) * (.55 + .45 * ease(cl((t - tu) / .4)));
      this.o.presion(t, kp); this.o.tambor(t, .05 + .35 * ease(cl((t - tu) / .6)));
      A.parpadea(this.p, t + .7, .4); respira(this.p, t); A.ladea(this.p, t > tti && t < tp ? .3 : 0, 1);
      this.p.boca(t > tu ? 'abierta' : 'feliz'); A.preocupa(this.p, .4 * ease(cl((t - tu) / .3)));
      if (t > tti) c.ev('pop', tti, .4); if (t > ta) c.ev('pop', ta, .4); if (t > tp) c.ev('whoosh', tp, .5); if (t > tu) c.ev('whoosh', tu, .4);
      CAM(lt, .25);
      if (t < ta) { if (t > tti) etiqueta('TÍMPANO', [.75, 2.35, .9], lt - tti, 46, '#ff7f98', true); }
      else if (t < tp) etiqueta('AQUÍ HAY AIRE', [.2, 2.35, .9], lt - ta, 44, '#ffffff', true);
      else if (t < tu) etiqueta('PRESIÓN DE AFUERA', [.35, 2.35, .9], lt - tp, 40, '#ff6b5b', true);
      else etiqueta('¡AUMENTA!', [.45, 2.35, .9], lt - tu, 56, '#ff6b5b', true);
      rotulo('Detrás del tímpano', 'hay aire', lt - .05, RY);
    }
  });

  // ---------- 3 · empuja el tímpano como tambor estirado y todo se oye apagado ----------
  escena('tambor', {
    setup() { cielo(); this.o = corte();
      this.p = PM.chibi([-1.12, .02, 1.1], { logo: true, boca: 'feliz', mira: 1, escala: .42 });
      this.n = PM.notas({ n: 4, color: 0x9aa0ad, x: -1.12, y: 1.05, ancho: .5, alto: .7 }); },
    update(lt, c) {
      const t = tw(lt), te = c.w('Empuja') - .1, tt = c.w('tambor') - .1, ts = c.w('estirado') - .1, tap = c.w('apagado.') - .2;
      this.o.scale.setScalar(S); A.parpadea(this.o, t + .4, .2); this.o.aire(t, 1); this.o.presion(t, 1);
      const kt = .4 + .6 * ease(cl((t - te) / .9)); this.o.tambor(t, kt, t > tt && t < ts ? .25 : 0);
      this.n.update(t, t > tap ? 1 : 0);
      A.parpadea(this.p, t + 1.9, .4); respira(this.p, t);
      const ko = ease(cl((t - tap) / .3)); orejas(this.p, .85 * ko, t); A.preocupa(this.p, .3 + .5 * ko); this.p.boca(t > tap ? 'apretada' : 'abierta');
      A.ladea(this.p, t > tap ? .25 : 0, 1);
      if (t > te) c.ev('whoosh', te, .4); if (t > tt) c.ev('click', tt, .4); if (t > ts) c.ev('pop', ts, .4); if (t > tap) c.ev('pop', tap, .4);
      CAM(lt, .25);
      if (t < ts) { if (t > tt) etiqueta('COMO TAMBOR', [.6, 2.35, .9], lt - tt, 46, '#ffffff', true); else if (t > te) etiqueta('¡LO EMPUJA!', [.6, 2.35, .9], lt - te, 50, '#ff6b5b', true); }
      else if (t < tap) etiqueta('¡ESTIRADO!', [.6, 2.35, .9], lt - ts, 54, '#ff7f98', true);
      else etiqueta('SE OYE APAGADO', [.25, 2.35, .9], lt - tap, 42, '#c9ccd6', true);
      rotulo('Empuja el tímpano', 'y se oye apagado', lt - .05, RY);
    }
  });

  // ---------- 4 · un tubito une oído y garganta: al tragar o mascar chicle se abre y ¡pop! ----------
  escena('tubito', {
    setup() { cielo(); this.o = corte();
      this.p = PM.chibi([-1.12, .02, 1.1], { logo: true, boca: 'feliz', mira: 1, escala: .42 });
      this.ch = PM.chicle([0, -.55, .12], .14, this.p.brazos[1], { cara: false });
      this.n = PM.notas({ n: 4, x: -1.12, y: 1.05, ancho: .5, alto: .7 }); this.ng = PM.notas({ n: 4, color: 0x9aa0ad, x: -1.12, y: 1.05, ancho: .5, alto: .7 });
      this.es = estrellas(W(this.o.pTim)); },
    update(lt, c) {
      const t = tw(lt), tu = c.w('tubito') - .15, tg = c.w('garganta:') - .1, ttr = c.w('tragar') - .1, tm = c.w('mascar') - .1, ta = c.w('abre') - .1, tp = c.w('¡pop!') - .05;
      this.o.scale.setScalar(S); A.parpadea(this.o, t + 1.7, .2); this.o.aire(t, 1);
      const pp = t > tp; this.o.presion(t, pp ? Math.max(0, 1 - (t - tp) / .3) : 1);
      this.o.tambor(t, pp ? 1 - ease(cl((t - tp) / .25)) : 1, pp && t < tp + .5 ? .3 : 0);
      this.o.abre(t > ta ? 1 : 0); this.o.burbuja((t - ta) / Math.max(.2, tp - ta), t > ta && t < tp + .1 ? 1 : 0);
      this.es.update(t, pp ? (t - tp) / .7 : 0);
      this.ng.update(t, pp ? 0 : 1); this.n.update(t, pp ? 1 : 0);
      A.parpadea(this.p, t + .9, .5); respira(this.p, t);
      const km = ease(cl((t - tm) / .3)), b = this.p.brazos[1]; b.rotation.z = b.r0 + 1.6 * km; this.ch.visible = km > .05; this.ch.scale.setScalar(Math.max(.001, km));
      const mas = t > ttr && !pp; if (mas) this.p.boca(Math.sin(t * 14) > 0 ? 'apretada' : 'abierta'); else this.p.boca(pp ? 'abierta' : 'feliz');
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 + (pp ? -2.2 * ease(cl((t - tp) / .25)) : 0);
      A.preocupa(this.p, pp ? 0 : .3); A.ladea(this.p, t > tu && t < ttr ? .25 : 0, 1);
      if (t > tu) c.ev('pop', tu, .4); if (t > tg) c.ev('click', tg, .4); if (t > ttr) c.ev('pop', ttr, .4); if (t > ta) c.ev('whoosh', ta, .4); if (pp) c.ev('ding', tp, .6);
      CAM(lt, .25);
      if (t < ta) { if (t > tm) etiqueta('MASCAR CHICLE', [.3, 2.35, .9], lt - tm, 44, '#ff8fc2', true); else if (t > ttr) etiqueta('TRAGAR', [.3, 2.35, .9], lt - ttr, 54, '#ffffff', true); else if (t > tu) etiqueta('OÍDO ↔ GARGANTA', [.3, 2.35, .9], lt - tu, 42, '#ff9fb2', true); }
      else if (!pp) etiqueta('¡SE ABRE!', [.4, 2.35, .9], lt - ta, 54, '#8fd3ff', true);
      else etiqueta('¡POP!', [.6, 2.35, .9], lt - tp, 68, '#ffd23d', true);
      rotulo('Un tubito al tragar', 'deja pasar aire', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿en avión o en carretera? ----------
  escena('remate', {
    setup() { cielo(); this.p = PM.chibi([-.05, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'EN AVIÓN', 0x3d9bff, '#2b5fd6'], [1, 'EN CARRETERA', 0x2ec4a6, '#178a73']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('avión') - .2, tb = c.w('carretera?') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Dónde se te tapan más?', '¿avión o carretera?', lt - .05, RY);
    }
  });
  P.cierre();
}
