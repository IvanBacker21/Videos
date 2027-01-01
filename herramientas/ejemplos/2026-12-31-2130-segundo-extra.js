// Short 31-dic 21:30 (LARGO ~37 s + cierre) · CARTULINA CHIBI · Hace diez años el 31 de diciembre duró un segundo MÁS.
// Segundo intercalar: 31-dic-2016 23:59:60 UTC (el minuto tuvo 61 s). La Luna frena el giro de la Tierra por las mareas y los relojes
// atómicos no se atrasan, así que se agrega un segundo; el de 2012 tumbó Reddit y sistemas de aerolíneas (Qantas). Sorpresa: ahora la
// Tierra gira un poco más rápido y quizá haga falta un segundo NEGATIVO (~2029); el deshielo de los polos la frena (patinadora que abre los brazos).
// Fuentes: timeanddate (leap seconds / negative leap second), PBS NewsHour-AP (Agnew, Nature), NPR (2016), Scientific American.
// Pieza nueva: PM.relojDigital (reloj digital de cartulina con números LED que cambian, apagado/parpadeo y carita opcional).
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, ORO = '#ffd23d', LEDR = '#ff4d4d';
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, parent = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, parent);
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const alza = (p, i, k, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * k + Math.sin(t * 3 + f) * .04; };
  const cuarto = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const cielo = () => { ambiente({ top: 0x1f2a5c, bottom: 0x1f2a5c, fog: 0x1f2a5c, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const e = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return e; };
  const hh = (s) => `23:59:${String(s).padStart(2, '0')}`;
  // chispitas de freno (estrellitas amarillas que saltan): g.update(t, k)
  const chispas = (pos, n = 5, parent = null) => { const g = group(pos, parent);
    g.cs = Array.from({ length: n }, (_, i) => { const c = PM.pz(F.estrella(5, .07, .03), i % 2 ? AM : 0xffffff, [0, 0, 0], g, { tinta: .008, papel: false }); c.a = .3 + i / n * 1.6; c.f = i * .37; return c; });
    g.update = (t, k) => g.cs.forEach(c => { const ph = ((t * 2.2 + c.f) % 1); c.position.set(Math.cos(c.a) * ph * .4, Math.sin(c.a) * ph * .4 - ph * ph * .25, .1); c.scale.setScalar(Math.max(.001, k * (1 - ph))); c.rotation.z = t * 6; }); g.update(0, 0); return g; };
  // líneas de velocidad en arco alrededor de un círculo de radio r: g.update(t, k)
  const giroLineas = (pos, r, parent = null) => { const g = group(pos, parent); g.ls = [0, 1, 2, 3].map(i => PM.det(F.arco(r * (1.18 + (i % 2) * .12), .035, 0, Math.PI * .5), 0xffffff, [0, 0, -.02], g, i * Math.PI / 2));
    g.update = (t, k) => { g.rotation.z = -t * 6; g.scale.setScalar(Math.max(.001, k)); }; g.update(0, 0); return g; };
  // átomo de caricatura (núcleo + 3 órbitas con electrones)
  const atomo = (pos, r = .28, parent = null) => { const g = group(pos, parent);
    g.orb = [0, 1, 2].map(i => { const o = group([0, 0, .01 * i], g); o.rotation.z = i * Math.PI / 3; const e = group([0, 0, 0], o); e.scale.y = .36; PM.det(F.arco(r, .022, 0, Math.PI * 2), 0x2b2f4a, [0, 0, 0], e);
      o.el = PM.pz(F.circ(.035), AZ, [r, 0, .03], o, { tinta: .006, papel: false }); return o; });
    PM.pz(F.circ(.075), RO, [0, 0, .05], g, { tinta: .01, papel: false });
    g.update = t => g.orb.forEach((o, i) => { const a = t * 4 + i * 2.1; o.el.position.set(Math.cos(a) * r, Math.sin(a) * r * .36, .03); }); g.update(0); return g; };
  // Tierra chibi: tierra con cara; g.gira(t, vel) rota los continentes
  // integral determinista de una velocidad vf(t) desde 0 (no depende de los cuadros anteriores: el render va en partes)
  const integra = (vf, t) => { let a = 0; for (let x = 0; x < t; x += 1 / 48) a += vf(x) / 48; return a; };
  const tierraChibi = (pos, r) => { const g = PM.tierra(pos, r, { cara: true }); g.gira = (t, vf) => { g.mapa.rotation.z = integra(vf, t); }; return g; };

  // ---------- 1 · gancho: cuenta regresiva … 59 … ¡60! ----------
  escena('gancho', {
    setup() { cuarto();
      this.p = prota([-.85, .02, .4], .62); PM.gorroFiesta(this.p, { color: AZ });
      this.r = PM.relojDigital([.42, 1.62, .5], { w: 1.75, h: .66 });
      this.L = cartel([.42, .62, .9], '+1 SEGUNDO', AM, '#8a5a00', 1.3, .4); this.L.scale.setScalar(.001);
      this.cf = PM.confeti({ n: 14, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('segundo') - .05, tm = c.w('más') - .1;
      const s = t < ts ? Math.min(59, 56 + Math.floor(t / .8)) : 60;
      this.r.set(hh(s), s === 60 ? ORO : LEDR); if (s === 60) this.r.apaga(((t - ts) % .5) > .38);
      this.r.scale.setScalar(s === 60 ? 1 + .08 * Math.max(0, 1 - (t - ts) * 3) : 1); this.r.rotation.z = s === 60 ? Math.sin(t * 20) * .02 * Math.max(0, 1 - (t - ts)) : 0;
      if (t > ts) c.ev('ding', ts, .4);
      for (let k = 1; k <= 3; k++) if (t > k * .8 && k * .8 < ts) c.ev('pop', k * .8, .12);
      const p = this.p; A.parpadea(p, t, .9); respira(p, t);
      if (t < ts) { habla(p, t); p.boca('feliz'); alza(p, 1, 1.1 + Math.sin(t * 8) * .1, t); alza(p, 0, .35, t, 1); A.preocupa(p, 0); A.ladea(p, 0, 1); }
      else { p.boca('abierta'); A.preocupa(p, .7); alza(p, 0, 2.7 + Math.sin(t * 14) * .12, t); alza(p, 1, .4, t, 1); A.ladea(p, .35, 1); }
      this.L.scale.setScalar(pop(t, tm)); this.L.rotation.z = Math.sin(t * 2.5) * .04; if (t > tm) c.ev('pop', tm, .3);
      this.cf.lluvia(t, cl((t - .2) / .5) * .6);
      cam([0, 1.2, lerp(10.7, 10.0, ease(cl(lt / 4.2)))], [0, 1.15, 0], 34);
      rotulo('¡Un segundo de MÁS!', '31 de diciembre de 2016', lt - .05, RY);
    }
  });

  // ---------- 2 · el minuto de 61 segundos ----------
  escena('minuto', {
    setup() { dia();
      this.r = PM.relojDigital([-.15, 1.55, .5], { w: 2.0, h: .72, color: AZ });
      this.L = cartel([-.15, 2.42, .9], '¡61 SEGUNDOS!', RO, '#c62828', 1.6, .4); this.L.scale.setScalar(.001);
      this.p = prota([.92, .02, .55], .5); },
    update(lt, c) {
      const t = tw(lt), t61 = c.w('sesenta') - .1, tm = c.w('marcar') - .05, t60 = c.w('sesenta', 1) - .05;
      const s = t < t60 ? Math.min(59, 57 + Math.floor(t / 1.1)) : 60;
      this.r.set(hh(s), s === 60 ? ORO : LEDR); this.r.apaga(s === 60 && ((t - t60) % .5) > .38);
      this.r.scale.setScalar(s === 60 ? 1 + .1 * Math.max(0, 1 - (t - t60) * 3) : 1); if (t > t60) c.ev('ding', t60, .4);
      this.L.scale.setScalar(pop(t, t61)); this.L.rotation.z = Math.sin(t * 2.6) * .03; if (t > t61) c.ev('pop', t61, .3);
      const p = this.p; A.parpadea(p, t, .4); respira(p, t);
      if (t < tm) { habla(p, t); p.boca('feliz'); alza(p, 1, .35, t); alza(p, 0, lerp(.35, 1.5, ease(cl((t - t61) / .4))), t, 1); A.preocupa(p, 0); }
      else { p.boca('abierta'); A.preocupa(p, .6); alza(p, 0, 2.5 + Math.sin(t * 12) * .1, t, 1); alza(p, 1, 2.5 + Math.sin(t * 12 + 1) * .1, t); p.position.y = .02 + Math.abs(Math.sin((t - tm) * 7)) * .06; }
      const kc = ease(cl((t - tm + .3) / .8));
      cam([lerp(.1, -.05, kc), 1.2, lerp(10.6, 9.6, kc)], [lerp(.1, -.05, kc), 1.2, 0], 34);
      rotulo('Minuto de 61 segundos', 'el reloj marcó :60', lt - .05, RY);
    }
  });

  // ---------- 3 · la Luna jala los mares y frena el giro ----------
  escena('luna', {
    setup() { this.e = cielo();
      this.mar = group([-.3, 1.05, .25]); PM.pz(F.elipse(.82, .66), 0x6fc3ff, [0, 0, 0], this.mar, { tinta: .014, papel: .05 }); this.mar.scale.setScalar(.001);
      this.T = tierraChibi([-.3, 1.05, .35], .62);
      this.Lu = PM.astro([1.0, 2.15, .3], .26, 0xfff0b8, { crateres: [[-.3, .2, .18], [.3, -.25, .14]] });
      this.ch = chispas([.25, .65, .5]);
      this.L = cartel([.15, -.12, .9], 'FRENA POQUITO A POCO', RO, '#c62828', 1.9, .36); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('luna') - .1, tj = c.w('jala') - .1, tf = c.w('frena') - .1, tp = c.w('poquito') - .1;
      this.e.update(t);
      const kj = ease(cl((t - tj) / .7)), kf = cl((t - tf) / .5);
      this.mar.scale.set(Math.max(.001, lerp(.001, 1.0, kj)) * (1 + .03 * Math.sin(t * 5)), Math.max(.001, lerp(.001, .9, kj)), 1);
      this.mar.rotation.z = Math.atan2(2.15 - 1.05, 1.3) + Math.sin(t * 2) * .03;
      this.T.gira(t, x => lerp(2.2, .9, cl((x - tf) / .5))); A.parpadea(this.T, t, .5); this.T.head.rotation.z = t > tf ? Math.sin(t * 18) * .05 : Math.sin(t * 2) * .04;
      this.ch.update(t, t > tf ? 1 : 0); if (t > tf) c.ev('impact', tf, .25);
      this.Lu.position.y = 2.15 + Math.sin(t * 2) * .04; A.parpadea(this.Lu, t, 1.2); this.Lu.scale.setScalar(pop(t, tl - .2) * (t > tj ? 1 + .05 * Math.sin(t * 8) : 1)); if (t > tl) c.ev('pop', tl - .2, .2);
      if (t > tj) c.ev('whoosh', tj, .25);
      this.L.scale.setScalar(pop(t, tp)); if (t > tp) c.ev('ding', tp, .3);
      cam([.1, 1.2, lerp(10.6, 10.0, ease(cl(lt / 5)))], [.1, 1.15, 0], 34);
      rotulo('La Luna la frena', 'las mareas rozan el mar', lt - .05, RY);
    }
  });

  // ---------- 4 · el reloj atómico espera a la Tierra ----------
  escena('atomicos', {
    setup() { dia();
      this.r = PM.relojDigital([-.6, 1.28, .5], { w: 1.25, h: .5, color: AZ, cara: 'serio', led: '#5dff9e' });
      this.at = atomo([-.6, 2.15, .55], .28);
      this.L = cartel([.45, 2.42, .9], 'RELOJ ATÓMICO', AZ, '#1f4fbf', 1.45, .36); this.L.scale.setScalar(.001);
      this.T = tierraChibi([2.2, .48, .5], .38);
      this.su = PM.det(F.gota(.18), 0x8fd3ff, [.3, .3, .05], this.T.head);
      this.L2 = cartel([.68, 1.55, .9], '+1 SEGUNDO', AM, '#8a5a00', 1.2, .36); this.L2.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('atómicos') - .1, te = c.w('esperan') - .3, tx = c.w('extra') - .25;
      const r = this.r; A.parpadea(r, t, .7);
      const s = t < te ? 50 + Math.floor(t * 1.0) : (t < tx ? 59 : 60);
      r.set(hh(s), s === 60 ? ORO : '#5dff9e'); r.apaga(t > te && t < tx && ((t - te) % .6) > .42);
      r.position.y = 1.28 + (t > te && t < tx ? Math.abs(Math.sin(t * 9)) * .04 : 0);
      r.head.rotation.z = t > te && t < tx ? Math.sin(t * 2.5) * .06 : 0; A.preocupa(r, t > te && t < tx ? .5 : 0);
      this.at.update(t); this.at.position.y = 2.15 + Math.sin(t * 3) * .03;
      this.L.scale.setScalar(pop(t, ta)); if (t > ta) c.ev('pop', ta, .25);
      // la Tierra llega tarde, jadeando
      const kt = ease(cl((t - te + .4) / 1.1)); const T = this.T; T.position.x = lerp(2.2, .75, kt); T.position.y = .48 + Math.abs(Math.sin(t * 9)) * .12 * (kt < 1 ? 1 : .25);
      T.gira(t, x => ease(cl((x - te + .4) / 1.1)) < 1 ? -6 : -.6); A.parpadea(T, t, .2); T.head.rotation.z = Math.sin(t * 6) * .06; this.su.visible = kt > .3; this.su.position.y = .3 - ((t * 1.5) % 1) * .15;
      if (t > te - .4) c.ev('whoosh', te - .4, .25);
      this.L2.scale.setScalar(pop(t, tx)); this.L2.rotation.z = Math.sin(t * 3) * .04; if (t > tx) c.ev('ding', tx, .35);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 5.6)))], [0, 1.15, 0], 34);
      rotulo('Los relojes atómicos', 'no se atrasan nunca', lt - .05, RY);
    }
  });

  // ---------- 5 · un segundito tumbó páginas y aerolíneas ----------
  escena('fallas', {
    setup() { cuarto();
      this.M = group([-.48, 1.25, .45]);
      PM.pz(F.rect(.16, .4, .02), 0x8a90a6, [0, -.62, -.02], this.M, { tinta: .01, papel: false }); PM.pz(F.rect(.6, .08, .03), 0x8a90a6, [0, -.82, -.01], this.M, { tinta: .01, papel: false });
      PM.pz(F.rect(1.5, 1.05, .08), 0x2b2f4a, [0, 0, 0], this.M, { tinta: .016, papel: .05 });
      this.pan = group([0, .02, .02], this.M); PM.pz(F.rect(1.34, .88, .04), 0xffffff, [0, 0, 0], this.pan, { tinta: false, papel: false });
      this.err = PM.letrero([0, -.12, .02], 'ERROR', { w: 1.0, h: .38, hilos: false, color: 0xffffff, borde: RO, tinta: '#c62828' }, this.pan);
      const cr = group([0, .24, .03], this.pan); for (const sx of [-1, 1]) { PM.det(F.rect(.11, .025), 0x1f1b2e, [sx * .14, 0, 0], cr, .78); PM.det(F.rect(.11, .025), 0x1f1b2e, [sx * .14, 0, .002], cr, -.78); }
      this.av = PM.avion([-.42, 2.12, .6], .5); this.av.rotation.y = 0;
      this.tab = PM.relojDigital([.8, 1.95, .5], { w: 1.05, h: .42, color: 0x2b2f4a, patas: false });
      this.x = PM.marca([1.25, 2.2, .8], false, .45);
      this.p = prota([.82, .02, .6], .5); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tumbó') - .1, ta = c.w('aerolíneas') - .2;
      const ke = t > tt; this.err.scale.setScalar(ke ? pop(t, tt) : .001); this.err.rotation.z = ke ? Math.sin(t * 20) * .03 : 0;
      this.pan.children[0].visible = true; this.M.position.x = -.48 + (ke && t < tt + .8 ? Math.sin(t * 40) * .02 : 0);
      if (t > tt) c.ev('impact', tt, .35);
      const kb = pop(t, ta); this.av.scale.setScalar(.7 * kb); this.tab.scale.setScalar(kb); this.x.scale.setScalar(.45 * pop(t, ta + .35));
      this.tab.set('RETRASO', '#ffb02e'); this.tab.apaga(t > ta && ((t - ta) % .6) > .45); this.av.position.y = 2.12 + Math.sin(t * 3) * .03; this.av.rotation.z = Math.sin(t * 2) * .05;
      if (t > ta) c.ev('pop', ta, .3); if (t > ta + .35) c.ev('ding', ta + .35, .25);
      const p = this.p; A.parpadea(p, t, .3); respira(p, t);
      if (!ke) { habla(p, t); p.boca('feliz'); alza(p, 1, .35, t); alza(p, 0, .35, t, 1); A.preocupa(p, 0); }
      else { p.boca('abierta'); A.preocupa(p, .8); alza(p, 0, 2.75 + Math.sin(t * 10) * .08, t, 1); alza(p, 1, 2.75 + Math.sin(t * 10 + 1) * .08, t); p.head.rotation.z = p.head.r0 + Math.sin(t * 9) * .05; }
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 4.6)))], [0, 1.15, 0], 34);
      rotulo('Tumbó páginas', 'y sistemas de aerolíneas', lt - .05, RY);
    }
  });

  // ---------- 6 · sorpresa: ahora gira más rápido → ¿quitar un segundo? ----------
  escena('sorpresa', {
    setup() { this.e = cielo();
      this.T = tierraChibi([-.35, 1.3, .35], .62);
      this.gl = giroLineas([-.35, 1.3, .35], .62);
      this.L0 = cartel([-.35, 2.42, .9], '¡MÁS RÁPIDO!', VE, '#0d6b58', 1.4, .38); this.L0.scale.setScalar(.001);
      this.r = PM.relojDigital([.72, .3, .5], { w: 1.05, h: .42 });
      this.fl = group([.72, .78, .6]); PM.pz(F.poly([[-.32, 0], [-.1, .14], [-.1, .05], [.3, .05], [.3, -.05], [-.1, -.05], [-.1, -.14]]), RO, [0, 0, 0], this.fl, { tinta: .01, papel: false }); this.fl.scale.setScalar(.001);
      this.L = cartel([.15, -.22, .95], '¿QUITAR UN SEGUNDO?', RO, '#c62828', 1.85, .36); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('gira') - .1, tr = c.w('rápido') - .1, tq = c.w('quitar') - .1;
      this.e.update(t);
      const kg = ease(cl((t - tg) / .6)); this.T.gira(t, x => lerp(1.2, 9, ease(cl((x - tg) / .6)))); A.parpadea(this.T, t, .6); this.gl.update(t, kg);
      this.T.head.rotation.z = Math.sin(t * 3) * .05; this.T.position.x = -.35 + (kg > .5 ? Math.sin(t * 30) * .012 : 0);
      if (t > tg) c.ev('whoosh', tg, .3);
      this.L0.scale.setScalar(pop(t, tr)); this.L0.rotation.z = Math.sin(t * 3) * .04; if (t > tr) c.ev('pop', tr, .25);
      this.r.set(t < tq + .4 ? '00:00:00' : '23:59:59', LEDR); this.r.scale.setScalar(pop(t, .2));
      this.fl.scale.setScalar(pop(t, tq)); this.fl.position.x = .72 - (t > tq ? ((t - tq) % .8) * .12 : 0);
      this.L.scale.setScalar(pop(t, tq)); if (t > tq) c.ev('impact', tq, .3);
      cam([.1, 1.2, lerp(10.6, 10.0, ease(cl(lt / 5)))], [.1, 1.15, 0], 34);
      rotulo('Ahora gira más rápido', 'quizá haya que quitar uno', lt - .05, RY);
    }
  });

  // ---------- 7 · el deshielo la frena, como patinadora que abre los brazos ----------
  escena('deshielo', {
    setup() { this.e = cielo();
      this.T = tierraChibi([-.68, 1.45, .35], .55);
      this.cap = [1, -1].map(sy => { const g = group([0, sy * .43, .03], this.T.cuerpo); PM.pz(F.elipse(.34, .17), 0xffffff, [0, 0, 0], g, { tinta: .01, papel: false }); g.sy = sy; return g; });
      this.go = Array.from({ length: 6 }, (_, i) => { const g = PM.pz(F.gota(.16), 0xeaf8ff, [0, 0, 0], this.T.cuerpo, { tinta: .01, papel: false }); g.i = i; return g; });
      this.L = cartel([-.68, 2.42, .9], 'LA FRENA', RO, '#c62828', 1.1, .36); this.L.scale.setScalar(.001);
      this.k = PM.chibi([.72, .02, .55], { escala: .6, ropa: 0xff7ab8, falda: 0xff7ab8, pelo: 'chongo', boca: 'feliz', mira: 0 });
      this.gl = giroLineas([.72, .8, .45], .5); },
    update(lt, c) {
      const t = tw(lt), td = c.w('deshielo') - .1, tf = c.w('frena') - .1, tp = c.w('patinadora') - .2, ta = c.w('abre') - .1;
      this.e.update(t);
      const kd = ease(cl((t - td) / 2.5)); this.cap.forEach(g => g.scale.set(Math.max(.001, 1 - kd * .55), Math.max(.001, 1 - kd * .45), 1));
      this.go.forEach(g => { const ph = ((t * .9 + g.i / 6) % 1), lado = g.i % 2 ? 1 : -1, sy = g.i < 3 ? 1 : -1, a = Math.PI / 2 - ph * Math.PI / 2 * .9;
        g.position.set(lado * Math.cos(a) * .5, sy * Math.sin(a) * .5, .04); g.rotation.z = sy > 0 ? lado * (Math.PI / 2 - a) : Math.PI - lado * (Math.PI / 2 - a); g.scale.setScalar(Math.max(.001, kd > .02 ? 1 - ph * .4 : .001)); });
      const kf = ease(cl((t - tf) / .6)); this.T.gira(t, x => lerp(3, .9, ease(cl((x - tf) / .6)))); A.parpadea(this.T, t, .3); this.T.head.rotation.z = Math.sin(t * 2.5) * .05;
      this.L.scale.setScalar(pop(t, tf)); if (t > tf) c.ev('pop', tf, .25);
      // patinadora: gira rápido con brazos pegados; al abrirlos se frena
      const q = this.k, kab = ease(cl((t - ta) / .5)), vel = lerp(14, 4, kab); q.ang = integra(x => lerp(14, 4, ease(cl((x - ta) / .5))), t);
      q.scale.x = .6 * (.25 + .75 * Math.abs(Math.cos(q.ang))) * (Math.cos(q.ang) < 0 ? -1 : 1); q.scale.y = .6; q.scale.z = .6;
      A.parpadea(q, t, 1.0); alza(q, 0, lerp(.1, 1.55, kab), t); alza(q, 1, lerp(.1, 1.55, kab), t, 1); q.boca(kab > .5 ? 'abierta' : 'feliz');
      q.visible = t > tp - .6; this.gl.visible = q.visible; this.gl.update(q.ang / 6, lerp(1, .45, kab)); if (t > tp - .6) c.ev('whoosh', tp - .6, .25);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 4.2)))], [0, 1.15, 0], 34);
      rotulo('El deshielo la frena', 'como patinadora', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿adelantado o a la hora exacta? ----------
  escena('remate', {
    setup() { cuarto();
      this.p = prota([-.15, .02, .4], .7); PM.gorroFiesta(this.p, { color: AM });
      this.ls = [[0, 'ADELANTADO', RO, '#c62828'], [1, 'HORA EXACTA', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L;
        const ic = group([.52, .2, .05], L); PM.pz(F.circ(.12), 0xffffff, [0, 0, 0], ic, { tinta: .01, papel: false }); PM.det(F.rect(.02, .08), 0x1f1b2e, [0, .04, .01], ic); PM.det(F.rect(.06, .02), 0x1f1b2e, [.03, 0, .01], ic);
        if (i === 0) PM.pz(F.poly([[.1, .06], [.22, 0], [.1, -.06]]), RO, [.06, 0, .01], ic, { tinta: .006, papel: false });
        else { const m = PM.marca([.13, -.1, .02], true, .3); ic.add(m); m.position.set(.13, -.1, .02); }
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('adelantado') - .2, tb = c.w('exacta') - .35;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .9 ? 'apretada' : 'abierta'); if (t < tb + .8) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.05, 1.15, 0], 34);
      rotulo('¿Adelantado o exacto?', '¿cómo traes tu reloj?', lt - .05, RY);
    }
  });
  P.cierre();
}
