// Short 19-dic 18:00 (~26 s) · CARTULINA CHIBI · Navidad Cósmica ep. 21: ¿por qué después de la cena de Navidad te da tanto sueño?
// Mito del triptófano: el pavo trae más o menos lo mismo que el pollo (Harvard Health: "mito médico"; Live Science). El sueño viene de comer
// muchísimo (el cuerpo gasta energía en digerir), la desvelada, el alcohol del brindis y el cansancio de la fiesta.
// Piezas nuevas: PM.pavo (pavo asado en charola), PM.zzz (Z flotantes), PM.mesaCena (mesa navideña con mantel).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-19-1800-sueno-cena-navidad.json OUT ../ejemplos/2026-12-19-1800-sueno-cena-navidad.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const sueno = (p, k) => p.head.ojos.forEach(e => e.scale.y = Math.min(e.scale.y, Math.max(.12, 1 - .9 * k)));
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, MO = 0x7b5cff, NA = 0xff9a2a, PON = 0xb8541f, BARRO = 0xb5542c;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const sala = (o = {}) => { ambiente({ top: 0x2a3270, bottom: 0x2a3270, fog: 0x2a3270, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ noche: true, pared: 0xf3d2b0, ventana: [-.95, 1.95], sinVentana: o.sinVentana }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const fondo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // copa de cartulina (para el brindis) que va en la mano de un chibi
  const copa = (par) => { const g = group([0, -.36, .08], par);
    PM.pz(F.poly([[-.12, .34], [.12, .34], [.08, .16], [0, .12], [-.08, .16]]), 0xe8f4ff, [0, 0, 0], g, { tinta: .012, papel: .03 });
    PM.det(F.poly([[-.1, .28], [.1, .28], [.07, .17], [0, .14], [-.07, .17]]), 0xd8283c, [0, 0, .012], g);
    PM.pz(F.rect(.03, .14, .01), 0xe8f4ff, [0, .06, -.005], g, { tinta: .008, papel: false }); PM.pz(F.elipse(.07, .02), 0xe8f4ff, [0, -.01, 0], g, { tinta: .008, papel: false }); return g; };
  // reloj de pared (manecillas que giran)
  const reloj = (pos) => { const g = group(pos); PM.pz(F.circ(.36), 0x8a5a2e, [0, 0, 0], g, { tinta: .016, papel: .05 }); PM.det(F.circ(.3), 0xfff8ea, [0, 0, .012], g);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; PM.det(F.rect(.02, i % 3 ? .03 : .06, 0), 0x2b2f4a, [Math.sin(a) * .25, Math.cos(a) * .25, .016], g, -a); }
    g.h = group([0, 0, .02], g); PM.det(F.rect(.035, .15, 0), 0x2b2f4a, [0, .07, 0], g.h); g.m = group([0, 0, .025], g); PM.det(F.rect(.022, .23, 0), RO, [0, .1, 0], g.m);
    PM.det(F.circ(.03), 0x2b2f4a, [0, 0, .03], g); g.hora = hh => { g.h.rotation.z = -hh / 12 * Math.PI * 2; g.m.rotation.z = -(hh % 1) * Math.PI * 2; }; return g; };

  // ---------- 1 · gancho: después de la cena, el protagonista cabecea en la mesa ----------
  escena('gancho', {
    setup() { sala();
      this.pi = PM.pinoNavidad([1.12, .02, -.7], { s: .9 });
      this.p = prota([.05, .02, .05], .8, { boca: 'apretada' });
      this.z = PM.zzz([.32, .32, .1], { s: 1.25 }, this.p.head);
      this.me = PM.mesaCena([0, 0, .5], { w: 2.75, alto: .78 });
      this.pv = PM.pavo([-.75, .78, .62], { s: .78 });
      this.ta = PM.taza([.85, .8, .64], null, { color: BARRO, liquido: PON }); this.ta.scale.setScalar(1.45);
      this.pl = PM.platoComida([.42, .82, .66], { w: .5, color: 0x3f8f3a }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tc = c.w('cena') - .1, ts = c.w('tanto') - .2;
      this.pi.update(t); this.pv.update(t); this.pv.vapor(t, 1); this.ta.humea(t, 1);
      // cabeceo: los ojos se van cerrando, la cabeza cae de lado y se despierta de golpe (ciclo de 1.3 s)
      const ciclo = t > tc ? ((t - tc) % 1.3) / 1.3 : 0, ks = t > tc ? Math.min(1, ciclo * 1.4) : 0, des = ciclo > .82;
      A.parpadea(p, t, .9); sueno(p, des ? 0 : ks);
      p.head.rotation.z = p.head.r0 - (des ? 0 : .35 * ease(ks)) + (t < tc ? Math.sin(t * 7) * .04 : 0);
      p.position.y = .02 - (des ? 0 : .05 * ease(ks)) + Math.abs(Math.sin(t * 2.2)) * .01;
      p.boca(des ? 'abierta' : ks > .5 ? 'apretada' : 'feliz');
      p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? -1 : 1) * (.55 + Math.sin(t * 2 + i) * .04));   // manos a la panza llena
      this.z.update(t, ease(cl((t - ts) / .4))); if (t > ts) c.ev('pop', ts, .4);
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 21', lt - .05, RY);
    }
  });

  // ---------- 2 · pavo: ¿el triptófano? el pollo trae casi lo mismo ----------
  escena('pavo', {
    setup() { fondo();
      this.me = PM.mesaCena([0, 0, .35], { w: 2.85, alto: .5 });
      this.pv = PM.pavo([-.68, .5, .55], { s: 1.05 });
      this.po = PM.pavo([.72, .5, .55], { s: .82, color: 0xe2a04e });
      this.Lp = cartel([-.68, 1.55, .9], 'PAVO', NA, '#a04a00', .8, .32);
      this.Lo = cartel([.72, 1.42, .9], 'POLLO', AM, '#8a5a00', .8, .32);
      this.T = cartel([0, 2.35, .9], 'TRIPTÓFANO', MO, '#4a2fbf', 1.85, .42);
      this.eq = group([0, .98, .95]); for (const y of [.07, -.07]) PM.pz(F.rect(.3, .075, .03), VE, [0, y, 0], this.eq, { tinta: .014, papel: .04 });
      this.x = PM.marca([.98, 2.5, 1.0], false, .55); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('triptófano') - .1, tp = c.w('pavo,') - .15, to = c.w('pollo') - .15, tq = c.w('casi') - .1, tm = c.w('mismo.') - .05;
      this.pv.update(t); this.po.update(t + 1); this.pv.vapor(t, 1); this.po.vapor(t + .7, 1);
      this.T.scale.setScalar(pop(t, tt)); this.T.rotation.z = Math.sin(t * 2.4) * .03; if (t > tt) c.ev('pop', tt, .45);
      this.Lp.scale.setScalar(pop(t, tp)); this.Lp.rotation.z = Math.sin(t * 2.6 + 1) * .04; if (t > tp) c.ev('pop', tp, .4);
      this.Lo.scale.setScalar(pop(t, to)); this.Lo.rotation.z = Math.sin(t * 2.6 + 2) * .04; if (t > to) c.ev('pop', to, .4);
      this.pv.position.y = .5 + (t > tp && t < tp + .4 ? Math.sin(cl((t - tp) / .4) * Math.PI) * .08 : 0);
      this.po.position.y = .5 + (t > to && t < to + .4 ? Math.sin(cl((t - to) / .4) * Math.PI) * .08 : 0);
      this.eq.scale.setScalar(pop(t, tq) * (1 + .06 * Math.sin(t * 6))); if (t > tq) c.ev('ding', tq, .45);
      this.x.scale.setScalar(.55 * pop(t, tm)); if (t > tm) c.ev('impact', tm, .4);
      cam([0, 1.2, lerp(10.4, 10.05, ease(cl(lt / 4.3)))], [0, 1.15, 0], 34);
      rotulo('¿Culpa del triptófano?', 'el pollo trae casi igual', lt - .05, RY);
    }
  });

  // ---------- 3 · digestión: comes muchísimo y la pila del cuerpo se gasta digiriendo ----------
  escena('digestion', {
    setup() { fondo();
      this.es = PM.estomago([-.62, .5, .4], { cara: 'feliz' }); this.es.scale.setScalar(.72);
      const cols = [0xc9782c, 0x3f8f3a, 0xd8283c, 0xffc83d, 0xc9782c, 0x3f8f3a, 0xd8283c, 0xf4e3c0];
      this.co = cols.map((col, i) => { const b = PM.pz(F.circ(.065 + (i % 3) * .015), col, [0, 0, .05], this.es, { tinta: .01, papel: .02 }); b.i = i; b.visible = false; return b; });
      this.ba = PM.bateria([.8, .42, .5], { s: 1.0, nivel: 1, cara: 'feliz' });
      this.L = cartel([0, 2.35, .9], 'EL VERDADERO CULPABLE', RO, '#a02a20', 2.35, .42);
      this.Le = cartel([.8, 1.38, .9], 'ENERGÍA', VE, '#0d6b58', 1.0, .32);
      this.ra = [0, 1, 2, 3].map(i => { const g = group([0, 0, 1.0]); PM.det(F.estrella(6, .08, .036), AM, [0, 0, 0], g); PM.det(F.circ(.03), 0xffffff, [0, 0, .004], g); g.i = i; return g; }); },
    update(lt, c) {
      const t = tw(lt), es = this.es, ba = this.ba, tv = c.w('culpable:') - .5, tco = c.w('comes') - .1, tg = c.w('gasta') - .1, td = c.w('digerir.') + .2;
      this.L.scale.setScalar(pop(t, tv)); this.L.rotation.z = Math.sin(t * 2.4) * .02; if (t > tv) c.ev('pop', tv, .45);
      // la comida baja por el esófago, llena el estómago y se revuelve
      this.co.forEach(b => { const t0 = tco + b.i * .12, k = cl((t - t0) / .45); b.visible = t > t0;
        const ax = .08 + Math.cos(t * 3 + b.i * .8) * (.16 + (b.i % 3) * .06), ay = -.42 + Math.sin(t * 3 + b.i * .8) * .14;
        if (k < 1) b.position.set(lerp(-.15, ax, ease(k)), lerp(1.3, ay, ease(k)), .05); else b.position.set(ax, ay, .05); });
      if (t > tco) c.ev('pop', tco + .3, .35);
      A.parpadea(es, t, .3); es.cara(t > tco + .5 ? 'abierta' : 'feliz'); es.rotation.z = t > tco + .5 ? Math.sin(t * 5) * .025 : 0;
      // la pila del cuerpo baja de verde a roja
      const kb = ease(cl((t - tg) / (td - tg))); ba.nivel(1 - .85 * kb); A.parpadea(ba, t, 1.2); A.preocupa(ba, kb); ba.cara(kb > .6 ? 'triste' : kb > .1 ? 'abierta' : 'feliz');
      ba.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (.1 + (1 - kb) * .3 + Math.sin(t * 3 + i) * .05)); ba.position.y = .42 - kb * .05 + Math.abs(Math.sin(t * 2.5)) * .015;
      this.Le.scale.setScalar(pop(t, tg + .15)); this.Le.rotation.z = Math.sin(t * 2.6) * .03; if (t > tg + .15) c.ev('pop', tg + .15, .4);
      // rayitos de energía que viajan de la pila al estómago
      this.ra.forEach(g => { const f = (t * .9 + g.i / 4) % 1; g.visible = t > tg && t < td + 1.5; g.position.set(lerp(.55, -.38, f), .55 + Math.sin(f * Math.PI) * .35, 1.0); g.rotation.z = t * 4; g.scale.setScalar(Math.max(.001, Math.sin(f * Math.PI))); });
      if (t > tg) c.ev('whoosh', tg, .4);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 4.8)))], [0, 1.15, 0], 34);
      rotulo('Comes muchísimo', 'y digerir gasta energía', lt - .05, RY);
    }
  });

  // ---------- 4 · fiesta: desvelada, brindis y bostezo ----------
  escena('fiesta', {
    setup() { sala({ sinVentana: true });
      this.re = reloj([-.82, 2.0, -2.5]);
      this.p = prota([-.42, .02, .4], .6);
      this.a = PM.chibi([.5, .02, .35], { escala: .58, ropa: 0xff6b9a, pelo: 'chongo', colPelo: 0x5a3220, boca: 'feliz', mira: -1 });
      this.c1 = copa(this.p.brazos[1]); this.c2 = copa(this.a.brazos[0]);
      this.z = PM.zzz([.32, .32, .1], { s: 1.2 }, this.p.head);
      this.cf = PM.confeti({ n: 18, z: 1.1 });
      this.L = cartel([.45, 2.0, .9], 'DESVELADA', MO, '#4a2fbf', 1.2, .36);
      this.ch = PM.det(F.estrella(8, .16, .07), 0xfff2a8, [0, 1.12, .9]); },
    update(lt, c) {
      const t = tw(lt), p = this.p, a = this.a, tde = c.w('desvelada,') - .1, tb = c.w('brindis') - .25, tca = c.w('cansancio') - .15;
      this.re.hora(22 + 5 * ease(cl((t - tde) / 1.0)) + Math.sin(t * .5) * .01); if (t > tde) c.ev('click', tde, .3);
      this.L.scale.setScalar(pop(t, tde)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tde) c.ev('pop', tde, .4);
      // brindis: las dos copas se juntan al centro
      const kb = ease(cl((t - tb) / .3)), baja = ease(cl((t - tca) / .35));
      const b1 = p.brazos[1], b2 = a.brazos[0];
      b1.rotation.z = b1.r0 + lerp(.25, 1.45, kb * (1 - baja)) + Math.sin(t * 4) * .03; this.c1.rotation.z = -b1.rotation.z + b1.r0;
      b2.rotation.z = b2.r0 - lerp(.25, 1.45, kb) - Math.sin(t * 4 + 1) * .03; this.c2.rotation.z = -b2.rotation.z + b2.r0;
      const kc = t > tb + .28 && t < tb + .7 ? Math.sin(cl((t - tb - .28) / .42) * Math.PI) : 0; this.ch.visible = kc > .02; this.ch.scale.setScalar(Math.max(.001, kc)); this.ch.rotation.z = t * 3;
      this.cf.estalla(t, tb + .3, [0, 1.2]); if (t > tb + .28) c.ev('ding', tb + .28, .5);
      // bostezo enorme del protagonista
      A.parpadea(p, t, .9); A.parpadea(a, t, 2.1);
      const kbo = t > tca && t < tca + 1.4 ? Math.sin(cl((t - tca) / 1.4) * Math.PI) : 0;
      sueno(p, Math.min(1, kbo * 1.6)); p.boca(kbo > .15 ? 'abierta' : t > tb ? 'feliz' : 'abierta'); if (t < tb) habla(p, t); else A.ladea(p, .25 * kbo, -1);
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - (.2 + 2.3 * kbo) - Math.sin(t * 3) * .03;
      p.position.y = .02 + kbo * .04 + (kbo < .02 ? Math.abs(Math.sin(t * 2.6)) * .02 : 0);
      this.z.update(t, ease(cl((t - tca - .6) / .4)));
      a.position.y = .02 + Math.abs(Math.sin(t * 3)) * .025; a.boca(t > tb ? 'abierta' : 'feliz'); a.head.rotation.z = a.head.r0 + Math.sin(t * 2) * .05;
      const a1 = a.brazos[1]; a1.rotation.z = a1.r0 + .3 + Math.sin(t * 5) * .1;
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('Desvelada y brindis', 'y el cansancio de la fiesta', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿dos platos o recalentado? ----------
  escena('remate', {
    setup() { sala();
      this.me = PM.mesaCena([0, 0, -.35], { w: 2.6, alto: .62 });
      this.pv = PM.pavo([-.85, .62, -.2], { s: .55 }); this.pv.position.z = -.2;
      this.pi = PM.pinoNavidad([1.15, .02, -.8], { s: .9 });
      this.p = prota([0, .02, .45], .72);
      this.ls = [[0, 'DOS\nPLATOS', AM, '#8a5a00'], [1, 'RECALEN-\nTADO', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('dos') - .2, tb = c.w('recalentado?') - .3;
      this.pi.update(t); this.pv.update(t); this.pv.vapor(t, 1);
      A.parpadea(this.p, t, 1.1); this.p.position.x = Math.sin(t * 1.5) * .04; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Dos platos', 'o recalentado?', lt - .05, RY);
    }
  });
  P.cierre();
}
