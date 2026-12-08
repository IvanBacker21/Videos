// Short 8-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 10: "¿Por qué tiemblas cuando tienes frío?"
// Temblar es la calefacción de emergencia: al enfriarte, el hipotálamo manda a los músculos a apretarse y soltarse muchas veces
// por segundo; ese trabajo quema energía y suelta calor (termogénesis por escalofrío). Truco: muévete, abrázate, tápate cabeza y cuello.
// Fuentes: Live Science, The Conversation, Physiological Society.
// Pieza nueva: PM.musculo (bíceps chibi que se aprieta y suelta rapidísimo; g.update(t, {late, calor})).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-08-1800-temblar-frio.json OUT ../ejemplos/2026-12-08-1800-temblar-frio.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, ROJO = 0xe8283c, VERDE = 0x2e8b57, INK = 0x1f1b2e;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const castanea = (p, t) => p.boca(Math.floor(t * 12) % 2 ? 'apretada' : 'abierta');                 // dientes castañeando

  // ---- escenario: sala navideña de noche (ventana con nieve, arbolito con foquitos y esferas) ----
  const pino = (x, z, s) => { const g = group([x, 0, z]); g.scale.setScalar(s);
    PM.pz(F.rect(.3, .22, .03), 0xc0392b, [0, .05, .02], g, { tinta: .012, papel: .04 });
    PM.pz(F.rect(.12, .3, .02), 0x7a5232, [0, .2, 0], g, { tinta: .012, papel: .04 });
    [[.3, .55, .25], [.6, .45, .2], [.85, .32, .15]].forEach(([y, w, h], i) => PM.pz(F.poly([[-w, 0], [w, 0], [0, h * 2.2]]), 0x2e7d5b, [0, y, .01 + i * .01], g, { tinta: .014, papel: .05 }));
    PM.pz(F.estrella(5, .14, .06), 0xffc83d, [0, 1.52, .05], g, { tinta: .012, papel: .03 });
    const es = [[-.3, .42, ROJO], [.28, .5, 0xffc83d], [-.15, .78, 0x3d6bff], [.2, .9, ROJO], [0, 1.15, 0xffc83d], [-.36, .63, 0xff8fc2]]
      .map(([ex, ey, c]) => PM.pz(F.circ(.055), c, [ex, ey, .06], g, { tinta: .01, papel: .02 }));
    const sl = PM.serieLuces([0, 0, .045], { pts: [[-.5, .38], [.45, .55], [-.38, .8], [.3, .98], [-.15, 1.2]] }, g);
    return { g, update(t) { sl.update(t, 1); es.forEach((e, i) => e.rotation.z = Math.sin(t * 2 + i) * .2); } }; };
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, ventana: [-.95, 1.8], cuadro: [6, 1.7, -2.6] });
    const cp = PM.copos({ n: 6, x0: -1.4, x1: -.5, y0: 1.35, y1: 2.25, z: -2.46 });
    c.ventana.abre(1); const pi = o.arbol === false ? null : pino(1.3, -2.2, 1.05);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t) { c.update(t); cp.update(t, 1); pi?.update(t); } }; };
  const yo = (pos, es, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o }); p.su = PM.sueter(p, 0xd9534f); return p; };
  // calentador de cartulina con sirena (la "calefacción de emergencia"): g.prende(k 0..1, t) rejilla gris → roja brillante y la sirena gira
  const calentador = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(.72, .52, .05), 0xfff0d6, [0, 0, 0], g, { tinta: .016, papel: .05 });
    const gris = [-.2, -.07, .07, .2].map(x => PM.det(F.rect(.075, .36, .01), 0x9aa0b4, [x, -.01, .03], g));
    const roja = [-.2, -.07, .07, .2].map(x => PM.det(F.rect(.075, .36, .01), 0xff5a2e, [x, -.01, .034], g));
    for (const sx of [-1, 1]) PM.pz(F.rect(.1, .08, .03), 0x6a7088, [sx * .26, -.3, -.01], g, { tinta: .01, papel: false });
    PM.pz(F.rect(.16, .06, .03), 0x6a7088, [0, .29, -.01], g, { tinta: .01, papel: false });
    const sir = group([0, .38, .02], g); PM.pz(F.circ(.09), ROJO, [0, 0, 0], sir, { tinta: .012, papel: .03 }); PM.det(F.elipse(.03, .02), 0xffb3b3, [-.03, .03, .016], sir);
    const ray = group([0, .38, -.02], g); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; PM.pz(F.rect(.035, .1, .02), 0xffc83d, [Math.cos(a) * .17, Math.sin(a) * .17, 0], ray, { tinta: .008, papel: false, rot: a - Math.PI / 2 }); }
    g.prende = (k, t = 0) => { roja.forEach((r, i) => { r.visible = k > .02; r.scale.y = Math.max(.001, k * (.85 + .15 * Math.sin(t * 8 + i))); });
      ray.visible = k > .5; ray.rotation.z = t * 4; ray.scale.setScalar(.8 + .2 * Math.abs(Math.sin(t * 6))); sir.scale.setScalar(1 + (k > .5 ? .12 * Math.abs(Math.sin(t * 6)) : 0)); };
    g.prende(0); return g; };
  // megáfono de cartulina (apunta a +x)
  const megafono = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(.16, .14, .03), 0x6a7088, [-.2, 0, 0], g, { tinta: .012, papel: false });
    PM.pz(F.poly([[-.12, -.09], [.24, -.22], [.24, .22], [-.12, .09]]), 0xffc83d, [0, 0, .01], g, { tinta: .014, papel: .04 });
    PM.det(F.rect(.05, .44, .01), 0xff6b5b, [.22, 0, .03], g); return g; };

  // ---------- 1 · gancho: el protagonista tiembla con todo y suéter ----------
  escena('gancho', {
    setup() { this.s = sala();
      this.p = yo([0, -.36, .55], .74, { boca: 'apretada' });
      this.z = PM.zumbido([0, .55, .9], { r: .78, alto: .5, color: 0x8fd3ff });
      this.tm = PM.termometro([-1.08, .25, .7], { h: .9 });
      this.q = PM.pregunta([1.0, 1.5, .6], 1.2, 0xffc83d); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frío') - .15;
      this.s.update(t);
      A.parpadea(this.p, t + 1.9, .3); A.tiembla(this.p, t, 1, 0); this.p.position.y = -.36;
      A.preocupa(this.p, .8); castanea(this.p, t);
      for (const i of [0, 1]) { const b = this.p.brazos[i]; b.rotation.z = b.r0 + (i ? -1 : 1) * .35 + Math.sin(t * 50 + i) * .05; }
      this.z.update(t, 1); this.z.position.x = this.p.position.x;
      this.tm.nivel(lerp(.6, .15, ease(cl(t / 1.4)))); this.tm.rotation.z = Math.sin(t * 40) * .03;
      this.q.scale.setScalar(1.2 * pop(t, tf, .4)); this.q.rotation.z = Math.sin(t * 3) * .12;
      if (t > .05) c.ev('whoosh', .05, .4); if (t > tf) c.ev('pop', tf, .4);
      CAM(lt, .5);
      if (t > .05) etiqueta('¿POR QUÉ TIEMBLAS?', [0, 2.22, 1.2], lt - .05, 50, '#8fd3ff', true);
      rotulo('Navidad Cósmica', 'episodio 10', lt - .05, RY);
    }
  });

  // ---------- 2 · temblar = calefacción de emergencia (se prende en su pecho) ----------
  escena('calefaccion', {
    setup() { this.s = sala();
      this.p = yo([0, -.36, .55], .74, { boca: 'apretada' });
      this.h = calentador([0, .12, 1.0], .8); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('calefacción') - .12, te = c.w('emergencia') - .12;
      this.s.update(t);
      A.parpadea(this.p, t + .6, .3); const kt = 1 - .6 * ease(cl((t - te) / .6)); A.tiembla(this.p, t, kt, 0); this.p.position.y = -.36;
      A.preocupa(this.p, t > te ? .3 : .7); if (t < te) castanea(this.p, t); else this.p.boca('abierta');
      this.h.scale.setScalar(.8 * pop(t, tc, .4)); this.h.position.x = this.p.position.x; this.h.prende(ease(cl((t - te) / .3)), t);
      if (t > tc) c.ev('pop', tc, .4); if (t > te) c.ev('ding', te, .5);
      CAM(lt, .4);
      if (t > .05 && t < te) etiqueta('TEMBLAR ES TU…', [0, 2.22, 1.2], lt - .05, 50, '#ffffff', true);
      else if (t > te) etiqueta('¡CALEFACCIÓN!', [0, 2.22, 1.2], lt - te, 56, '#ffc83d', true);
      rotulo('Tu calefacción', 'de emergencia', lt - .05, RY);
    }
  });

  // ---------- 3 · el cerebro manda a los músculos a apretarse y soltarse rapidísimo ----------
  escena('musculos', {
    setup() { this.s = sala({ arbol: false });
      this.c = PM.cerebro([-.78, 1.45, .6], .42); this.mg = megafono([-.2, 1.38, .7], .9);
      this.tm = PM.termometro([-1.15, -.2, .7], { h: .75 });
      this.ms = [[.62, 1.2], [.62, .1]].map(([x, y], i) => { const m = PM.musculo([x, y, .6], { s: .95, fase: i }); m.y0 = y; m.f = i * 1.3; return m; });
      this.ns = [[[-.05, 1.38], [.25, 1.3], [.08, 1.22]], [[-.05, 1.38], [.15, .7], [.08, .12]]].map(pts => PM.nervio(pts, { z: .55, ancho: .05 })); },
    update(lt, c) {
      const t = tw(lt), te = c.w('enfrías') - .12, tm = c.w('manda') - .12, ta = c.w('apretarse') - .12, tmu = c.w('muchas') - .12;
      this.s.update(t);
      A.parpadea(this.c, t + .4, .3); this.c.cara(t < tm ? (t > te ? 'duda' : 'feliz') : 'abierta'); this.c.rotation.z = Math.sin(t * 3) * .05;
      const kf = ease(cl((t - te) / .6)); this.tm.nivel(lerp(.7, .15, kf)); this.tm.rotation.z = Math.sin(t * 40) * .03 * kf;
      this.mg.scale.setScalar(.9 * pop(t, tm - .25, .35)); this.mg.rotation.z = Math.sin(t * 6) * .06;
      this.ns.forEach((n, i) => { n.pulso(t, t > tm ? 1 : 0, 1.4); n.brilla(t > ta ? 1 : 0); });
      const kl = ease(cl((t - ta) / .3)), kmu = t > tmu ? 1 : .8;
      this.ms.forEach((m, i) => { m.update(t, { late: kl * kmu }); if (kl < .1) A.parpadea(m, t + m.f, .2); m.position.y = m.y0 + Math.sin(t * 2 + m.f) * .02; });
      if (t > tm - .25) c.ev('pop', tm - .25, .4); if (t > ta) c.ev('whoosh', ta, .4); if (t > tmu) c.ev('ding', tmu, .4);
      CAM(lt, .3);
      if (t > .05 && t < tm) etiqueta('TE ENFRÍAS…', [0, 2.22, 1.2], lt - .05, 52, '#8fd3ff', true);
      else if (t > tm && t < ta) etiqueta('TU CEREBRO MANDA', [0, 2.22, 1.2], lt - tm, 46, '#ffffff', true);
      else if (t > ta && t < tmu) etiqueta('¡APRIETA Y SUELTA!', [0, 2.22, 1.2], lt - ta, 46, '#ffc83d', true);
      else if (t > tmu) etiqueta('¡MUCHAS VECES POR SEGUNDO!', [0, 2.22, 1.2], lt - tmu, 36, '#ff8a8a', true);
      if (t < ta) rotulo('Tu cerebro le habla', 'a tus músculos', lt - .05, RY); else rotulo('Se aprietan y sueltan', 'rapidísimo', lt - ta, RY);
    }
  });

  // ---------- 4 · eso suelta calor · truco: muévete, abrázate, tápate cabeza y cuello ----------
  escena('calor', {
    setup() { this.s = sala();
      this.A = group([0, 0, 0]); this.B = group([0, 0, 0]);
      this.ms = [[-.42, 1.0], [.12, -.05]].map(([x, y], i) => { const m = PM.musculo([x, y, .6], { s: 1.0, fase: i }); this.A.add(m); m.f = i; return m; });
      this.tm = PM.termometro([1.12, -.2, .7], { h: 1.0, color: 0xff4d5e }); this.A.add(this.tm);
      this.p = yo([0, -.36, .5], .74, { boca: 'feliz' }); this.B.add(this.p); this.B.visible = false;
      this.go = PM.gorro([0, 0, .05], 0x2ec4a6, {}, this.p.head); this.bu = PM.bufanda(this.p, 0x2ec4a6, 0xffffff); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('quema') - .12, tc = c.w('calor') - .12, tt = c.w('truco') - .12, tmv = c.w('muévete') - .12, tab = c.w('abrázate') - .12,
        tca = c.w('cabeza') - .12, tcu = c.w('cuello') - .12;
      this.s.update(t);
      const fase2 = t > tt; this.A.visible = !fase2; this.B.visible = fase2;
      if (!fase2) { const kc = ease(cl((t - tc + .2) / .5));
        this.ms.forEach(m => m.update(t, { late: 1, calor: Math.max(kc, t > tq ? .6 : 0) }));
        this.tm.nivel(lerp(.15, .9, ease(cl((t - tq) / (tt - tq))))); }
      else { const p = this.p, u = t - tt;
        A.parpadea(p, t + .8, .3); A.preocupa(p, lerp(.5, 0, ease(cl((t - tca) / .5))));
        const kb = t > tmv && t < tab ? Math.abs(Math.sin((t - tmv) * 9)) : 0; p.position.y = -.36 + kb * .18;      // brinca
        const kab = ease(cl((t - tab) / .3));                                                                     // se abraza
        for (const i of [0, 1]) { const b = p.brazos[i], s = i ? 1 : -1;
          b.rotation.z = kab > .01 ? b.r0 - s * 1.25 * kab + Math.sin(t * 4 + i) * .03 : b.r0 + s * (kb > 0 ? 2.2 : .1) * (kb > 0 ? 1 : ease(cl(u / .2))); }
        this.go.scale.setScalar(pop(t, tca, .35)); this.bu.scale.setScalar(pop(t, tcu, .35)); this.bu.mece(t);
        p.boca(t > tcu + .3 ? 'feliz' : 'abierta'); if (t < tcu) habla(p, t); }
      if (t > tq) c.ev('pop', tq, .4); if (t > tc) c.ev('ding', tc, .4); if (t > tt) c.ev('whoosh', tt, .4); if (t > tca) c.ev('pop', tca, .4); if (t > tcu) c.ev('pop', tcu, .4);
      CAM(lt, .3);
      if (!fase2) { if (t > .05 && t < tc) etiqueta('QUEMA ENERGÍA…', [0, 2.22, 1.2], lt - .05, 50, '#ffffff', true);
        else if (t > tc) etiqueta('¡Y SUELTA CALOR!', [0, 2.22, 1.2], lt - tc, 50, '#ff8a5b', true);
        rotulo('Ese movimiento', 'suelta calor', lt - .05, RY); }
      else { if (t < tca) etiqueta('TRUCO', [0, 2.22, 1.2], t - tt, 58, '#9be37a', true);
        else etiqueta('¡CABEZA Y CUELLO!', [0, 2.22, 1.2], t - tca, 48, '#9be37a', true);
        rotulo('Muévete, abrázate', 'y tápate cabeza y cuello', t - tt, RY); }
    }
  });

  // ---------- 5 · remate A o B: ¿tiemblas con todo y suéter o andas en playera? ----------
  escena('remate', {
    setup() { this.s = sala();
      this.p = yo([0, -.38, .45], .78);
      this.ls = [[0, 'CON SUÉTER', 0xd9534f, '#c0392b'], [1, 'EN PLAYERA', 0x3d6bff, '#2a4fd0']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.12, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('suéter') - .2, tb = c.w('playera') - .15;
      this.s.update(t);
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tiemblas con suéter', 'o andas en playera?', lt - .05, RY);
    }
  });
  P.cierre();
}
