// Short 25-dic 21:30 (LARGO ~37 s + cierre) · CARTULINA CHIBI · ¿Por qué los gatos prefieren la caja al regalo?
// 1) Esconderse les da seguridad: en un refugio de Países Bajos (Vinke y col., Utrecht, Applied Animal Behaviour Science 2014) los gatos
// con caja bajaron su estrés más rápido. 2) Calor: su zona de confort térmico es más alta que la nuestra y una caja chica guarda el calor.
// 3) Cazador de emboscada. 4) Sorpresa: se sientan dentro de un cuadrado ilusorio de Kanizsa (Smith y col., 2021). 5) Truco: caja en un rincón.
// Fuentes: Discover Magazine, Smithsonian, NPR, Inverse.
// Piezas nuevas: PM.cajaCarton (caja abierta con solapas; lo de adentro queda tapado por el frente) y PM.cuadradoIlusion (Kanizsa en el piso).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-25-2130-gatos-cajas.json OUT ../ejemplos/2026-12-25-2130-gatos-cajas.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const cuarto = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  // regalo con moño (caja roja con listón y dos lazos)
  const regalo = (pos, parent = null, s = 1) => { const g = group(pos, parent); g.scale.setScalar(s); PM.caja([0, 0, 0], .42, .36, RO, g, { color2: AM });
    for (const sx of [-1, 1]) PM.det(F.elipse(.09, .055), AM, [sx * .08, .22, .02], g, sx * .5); PM.det(F.circ(.04), 0xe0a020, [0, .2, .03], g); return g; };
  // ojos del gato: k = 1 abiertos, .12 cerrados; .s agranda (susto)
  const ojosGato = (g, k, s = 1) => (g.head?.ojos ?? []).forEach(e => e.scale.set(s, k * s, 1));
  // pelo erizado (gato nervioso): picos negros detrás del cuerpo y la cabeza
  const erizo = (g) => { const z = group([0, .55, -.08], g), pts = [];
    for (let i = 0; i <= 22; i++) { const a = Math.PI * (-.15 + 1.3 * i / 22), r = i % 2 ? .52 : .7; pts.push([Math.cos(a) * r, Math.sin(a) * r * 1.15]); }
    PM.pz(F.poly([[.5, -.4], ...pts, [-.5, -.4]]), 0x2b2833, [0, 0, 0], z, { tinta: .012, papel: .03 }); z.visible = false; g.erizo = z; return z; };
  // salto en arco: de (x0,y0) a (x1,y1), altura hA, progreso k
  const salto = (g, x0, y0, x1, y1, hA, k) => { const e = ease(k); g.position.x = lerp(x0, x1, e); g.position.y = lerp(y0, y1, e) + Math.sin(k * Math.PI) * hA; };
  // barra de estrés de cartulina (tubito con columna que baja de rojo a verde)
  const barra = (pos) => { const g = group(pos), H = .7; PM.pz(F.rect(.18, H + .08, .04), 0xffffff, [0, H / 2, 0], g, { tinta: .014, papel: .04 });
    const col = group([0, .02, .02], g); const m = PM.pz(F.rect(.11, 1, .02), RO, [0, .5, 0], col, { tinta: false, papel: false }); col.scale.y = H - .04;
    const mats = []; m.traverse(o => { if (o.material) { o.material = o.material.clone(); mats.push(o.material); } });
    g.nivel = k => { col.scale.y = Math.max(.02, (H - .04) * k); const c = new THREE.Color(VE).lerp(new THREE.Color(RO), k); mats.forEach(mt => mt.color.copy(c)); }; return g; };
  // jaulita de refugio: fondo claro + marco + barrotes al frente (z alto)
  const jaula = (pos, w = 1.2, h = 1.15) => { const g = group(pos); PM.pz(F.rect(w, h, .03), 0xfff4e0, [0, h / 2, -.2], g, { tinta: .014, papel: .05 });
    const fr = group([0, 0, .5], g); for (let i = 0; i <= 6; i++) PM.det(F.rect(.03, h, .01), 0x8a93a6, [-w / 2 + i * w / 6, h / 2, 0], fr);
    PM.pz(F.rect(w + .06, .07, .02), 0x6b7488, [0, h, .01], fr, { tinta: .01, papel: false }); PM.pz(F.rect(w + .06, .07, .02), 0x6b7488, [0, .02, .01], fr, { tinta: .01, papel: false }); return g; };

  // ---------- 1 · gancho: el chibi le da el regalo al gato; el gato lo ignora y salta a la caja vacía ----------
  escena('gancho', {
    setup() { const k = cuarto({ ventana: [-1.0, 2.05] }); k.ventana?.abre(1); this.pi = PM.pinoNavidad([-1.35, 0, -2.2], { s: .95 });
      this.p = prota([-.85, .02, .5], .6);
      this.mano = group([0, -.5, .1], this.p.brazos[1]); this.rg = regalo([.1, -.05, 0], this.mano, .9);
      this.cj = PM.cajaCarton([.92, .02, .2], { s: 1.05 });
      this.ga = PM.gatoPM([.2, .02, .32], { escala: .6 });
      this.q = PM.pregunta([-.45, 2.05, .9], .7); this.q.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, b1 = p.brazos[1], tr = c.w('regalo') - .1, tp = c.w('prefiere') - .05, tj = tp + .25, tc = c.w('caja.');
      this.pi.update?.(t);
      const ko = ease(cl((t - .1) / .5)) * (1 - ease(cl((t - tc - .1) / .4)) * .6);
      b1.rotation.z = b1.r0 + lerp(.2, 1.25, ko) + Math.sin(t * 2.5) * .03; this.mano.rotation.z = -b1.rotation.z;
      // gato: mira el regalo, ladea; voltea a la caja; salta
      const g = this.ga, kj = cl((t - tj) / (tc - tj + .05));
      if (t < tj) { g.position.set(.2, .02, .32); A.ladea(g, t > tr ? .4 : .15, t < tp ? -1 : 1); A.cola(g, t, 4, .2); }
      else { salto(g, .2, .02, .92, -.02, .75, kj); g.head.rotation.z = g.head.r0; if (t > tj) c.ev('whoosh', tj, .35); }
      if (kj >= 1) { g.position.y = -.02 + (1 - ease(cl((t - tc) / .25))) * .06; this.cj.tiembla(t, 1 - cl((t - tc) / .6)); c.ev('pop', tc, .4); }
      A.parpadea(g, t, .4); ojosGato(g, ((t + .4) % 3.2) < .1 ? .12 : 1);
      // chibi: "¿neta?"
      A.parpadea(p, t, .9); respira(p, t); if (t < tc) habla(p, t);
      p.boca(t > tc + .1 ? 'apretada' : 'abierta'); A.preocupa(p, t > tc ? .8 : 0); A.ladea(p, t > tc + .1 ? .35 : 0, 1);
      this.q.scale.setScalar(.7 * pop(t, tc + .15)); this.q.rotation.z = Math.sin(t * 3) * .1;
      cam([0, 1.2, lerp(10.8, 10.2, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué ama las cajas?', 'tu gato, más que el regalo', lt - .05, RY);
    }
  });

  // ---------- 2 · seguro: solo asoman orejas y ojos; "escondido" y palomita de "seguro" ----------
  escena('seguro', {
    setup() { cuarto({ ventana: [-1.0, 2.05] });
      this.p = prota([-.95, .02, .5], .56);
      this.cj = PM.cajaCarton([.38, .02, .2], { s: 1.45 });
      this.ga = PM.gatoPM([.38, .0, .34], { escala: .84 });
      this.L = cartel([.38, 1.95, .9], 'ESCONDIDO', AZ, '#1f4fbf', 1.2, .38); this.L.scale.setScalar(.001);
      this.ok = PM.marca([1.2, 1.35, .9], true, .7); this.ok.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, g = this.ga, te = c.w('escondido') - .1, ts = c.w('seguro.') - .05;
      // el gato se agacha un poquito y mira a los lados
      g.position.y = lerp(.0, -.06, ease(cl((t - te) / .4))) + Math.sin(t * 2) * .008;
      g.head.position.x = Math.sin(t * 1.6) * .05; g.head.rotation.z = g.head.r0 + Math.sin(t * 1.6) * .06;
      A.orejas(g, .15 + .15 * Math.sin(t * 5) * (t < te ? 1 : 0)); ojosGato(g, ((t + 1.3) % 3.2) < .1 ? .12 : 1);
      this.L.scale.setScalar(pop(t, te)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > te) c.ev('pop', te, .3);
      this.ok.scale.setScalar(.7 * pop(t, ts)); if (t > ts) c.ev('ding', ts, .35);
      A.parpadea(p, t, 2.1); respira(p, t, .02, 1); habla(p, t, 1); p.boca(t > ts + .4 ? 'feliz' : 'abierta');
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + .9 + Math.sin(t * 3) * .05; A.ladea(p, .1, 1);
      cam([.1, 1.2, lerp(10.5, 9.9, ease(cl(lt / 3.7)))], [.1, 1.1, 0], 34);
      rotulo('Escondido = seguro', 'no es grosería', lt - .05, RY);
    }
  });

  // ---------- 3 · refugio: dos jaulitas; el gato con caja se relaja (zzz, barra baja), el otro sigue erizado ----------
  escena('refugio', {
    setup() { cuarto({ sinVentana: true, pared: 0xe7eef6, piso: 0xb9c3cf });
      this.R = PM.letrero([0, 2.3, .8], 'REFUGIO', { w: 1.3, h: .4, color: 0xffffff, borde: AM, tinta: '#8a5a00' });
      this.ja = jaula([-.7, .02, 0]); this.jb = jaula([.7, .02, 0]);
      this.cj = PM.cajaCarton([-.82, .04, .02], { s: .78 }); this.g1 = PM.gatoPM([-.82, .02, .12], { escala: .45 });
      this.g2 = PM.gatoPM([.6, .04, .12], { escala: .45 }); erizo(this.g2).visible = true;
      this.zz = PM.zzz([-.62, .62, .62], { s: .55 });
      this.b1 = barra([-.22, .14, .4]); this.b2 = barra([1.18, .14, .4]);
      this.La = cartel([-.7, 1.6, .9], 'CON CAJA', VE, '#0d6b58', 1.05, .32); this.Lb = cartel([.7, 1.6, .9], 'SIN CAJA', RO, '#b3261e', 1.05, .32);
      [this.La, this.Lb].forEach(l => l.scale.setScalar(.001)); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('refugio') - .1, tc = c.w('con') - .1, tk = c.w('calmaron') - .1, tn = c.w('no', 1) - .1;
      this.R.scale.setScalar(pop(t, tr - .25)); this.R.rotation.z = Math.sin(t * 2) * .03;
      this.La.scale.setScalar(pop(t, tc)); if (t > tc) c.ev('pop', tc, .3);
      this.Lb.scale.setScalar(pop(t, tn)); if (t > tn) c.ev('pop', tn, .3);
      const kr = ease(cl((t - tk) / 1.2));
      // gato con caja: se relaja, cierra los ojos, zzz
      this.g1.position.y = .02 - .04 * kr; ojosGato(this.g1, kr > .6 ? .12 : (((t + .7) % 3.2) < .1 ? .12 : 1)); this.g1.head.rotation.z = this.g1.head.r0 + .2 * kr;
      A.orejas(this.g1, .6 * (1 - kr)); this.zz.update(t, kr > .5 ? 1 : 0); this.b1.nivel(lerp(.92, .2, kr));
      // gato sin caja: tiembla y sigue erizado
      A.tiembla(this.g2, t, .8, .6); A.orejas(this.g2, .9); ojosGato(this.g2, ((t + 2.1) % 3.2) < .1 ? .12 : 1, 1.18);
      this.g2.erizo.scale.setScalar(1 + Math.sin(t * 9) * .04); this.b2.nivel(.9 + Math.sin(t * 6) * .05);
      if (t > tk + .6) c.ev('ding', tk + .6, .3);
      cam([0, 1.15, lerp(10.6, 10.3, ease(cl(lt / 4.8)))], [0, 1.1, 0], 34);
      rotulo('Con caja, menos estrés', 'estudio en un refugio', lt - .05, RY);
    }
  });

  // ---------- 4 · calor: frío afuera (copos, vaho), la caja es su cobija; termómetro sube y ondas de calor ----------
  escena('calor', {
    setup() { const k = cuarto({ ventana: [-1.0, 2.05] }); k.ventana?.abre(1);
      this.cp = PM.copos({ n: 9, x0: -1.45, x1: -.25, y0: .2, y1: 3.0 });
      this.p = prota([-.9, .02, .5], .56, { mira: 1 });
      this.al = PM.aliento([.3, -.27, .05], this.p.head);
      this.cj = PM.cajaCarton([.45, .02, .2], { s: 1.35 });
      this.ga = PM.gatoPM([.45, -.08, .34], { escala: .76 });
      this.oc = PM.ondasCalor([.45, .85, .65], null, { color: 0xff5b4d, largo: .3, sep: .22 });
      this.te = PM.termometro([1.22, .45, .6], { h: 1.0, color: 0xff4d5e });
      this.L1 = cartel([.45, 2.1, .9], '¡SU COBIJA!', RO, '#b3261e', 1.2, .4);
      this.L2 = cartel([.3, 2.1, .9], 'MÁS CALOR QUE NOSOTROS', RO, '#b3261e', 2.3, .46); [this.L1, this.L2].forEach(l => l.scale.setScalar(.001)); },
    update(lt, c) {
      const t = tw(lt), p = this.p, g = this.ga, tf = c.w('frío') - .1, tb = c.w('cobija') - .1, tg = c.w('gusta') - .1, tcal = c.w('calor') - .1, tch = c.w('chiquita') - .1;
      this.cp.update(t, 1); this.al.update(t, 1, 1);
      // chibi temblando de frío y luego más tranquilo
      const fr = 1 - ease(cl((t - tg) / .6)) * .6; A.tiembla(p, t, .5 * fr, -.9); A.parpadea(p, t, .5); habla(p, t, 2);
      p.boca(t > tg ? 'abierta' : 'apretada'); A.preocupa(p, .6 * fr);
      p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? -1 : 1) * .7 * fr + Math.sin(t * 20 + i) * .04 * fr);
      // gato hecho bolita dentro: ojos cerrados, se acurruca
      g.position.y = -.08 + Math.sin(t * 2.2) * .01; ojosGato(g, .12); g.head.rotation.z = g.head.r0 + .25; A.orejas(g, .2);
      this.L1.scale.setScalar(t < tg - .1 ? pop(t, tb) : Math.max(.001, 1 - cl((t - tg + .1) / .2))); if (t > tb) c.ev('pop', tb, .3);
      this.L2.scale.setScalar(pop(t, tg + .1)); this.L2.rotation.z = Math.sin(t * 2.4) * .03; if (t > tg + .1) c.ev('pop', tg + .1, .3);
      this.te.nivel(lerp(.25, .9, ease(cl((t - tcal) / 1.2)))); if (t > tcal) c.ev('ding', tcal + .8, .3);
      this.oc.update(t, ease(cl((t - tch) / .4)));
      const kz = ease(cl((t - tg) / 1.5));
      cam([lerp(0, .2, kz), 1.2, lerp(10.5, 10.0, kz)], [lerp(0, .2, kz), 1.15, 0], 34);
      rotulo(t < tg ? 'La caja es su cobija' : 'Ama el calor', t < tg ? 'con este frío' : 'y la caja chica lo guarda', lt - .05, RY);
    }
  });

  // ---------- 5 · cazador: espía la pelotita desde la caja… y salta por sorpresa ----------
  escena('cazador', {
    setup() { cuarto({ ventana: [-1.0, 2.05] });
      this.p = prota([-1.08, .02, .5], .52);
      this.cj = PM.cajaCarton([.62, .02, .2], { s: 1.3 });
      this.ga = PM.gatoPM([.62, .0, .34], { escala: .74 });
      this.pe = PM.pelota([-.35, .14, .7], .13);
      this.L = cartel([.5, 2.05, .9], 'CAZADOR', AM, '#8a5a00', 1.05, .38); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, g = this.ga, tz = c.w('cazador') - .1, tv = c.w('vean') - .1, ta = c.w('ataca') - .15, tl = ta + .45;
      const bx = t < tl ? -.35 + Math.sin(t * 1.4) * .22 : -.35 + Math.sin(tl * 1.4) * .22 - Math.min(.45, (t - tl) * .5);
      this.pe.position.x = bx; this.pe.rota(-bx * 6);
      if (t < ta) { g.position.set(.62, lerp(0, -.07, ease(cl((t - tv) / .3))), .34);
        g.head.position.x = cl((bx - .62) / 3) * .25; g.head.rotation.z = g.head.r0 - (bx - .3) * .15; A.orejas(g, 0); ojosGato(g, ((t + .3) % 3.2) < .1 ? .12 : 1, 1.12); }
      else { const kj = cl((t - ta) / .45); salto(g, .62, -.07, -.32, .02, .7, kj); g.head.position.x = 0; g.head.rotation.z = g.head.r0;
        ojosGato(g, 1, 1.15); c.ev('whoosh', ta, .4); if (kj >= 1) { c.ev('pop', tl, .45); A.cola(g, t, 10, .3); } }
      this.L.scale.setScalar(pop(t, tz)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tz) c.ev('pop', tz, .3);
      A.parpadea(p, t, 1.4); respira(p, t, .02, 2); if (t < tl) habla(p, t, 2);
      p.boca(t > tl ? 'abierta' : 'feliz'); A.preocupa(p, t > tl ? .5 : 0); A.ladea(p, t > tl ? .3 : .1, -1);
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + (t > tl ? 1.6 : .5) + Math.sin(t * 3) * .04;
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4.6)))], [0, 1.15, 0], 34);
      rotulo('Su escondite de cazador', 'espía sin que lo vean', lt - .05, RY);
    }
  });

  // ---------- 6 · ilusión (SORPRESA): cuatro pacmans forman un cuadrado que no existe; el gato llega y se sienta en medio ----------
  escena('ilusion', {
    setup() { cuarto({ ventana: [-1.0, 2.05] });
      this.p = prota([-1.08, .02, .5], .52);
      this.ki = PM.cuadradoIlusion([.25, .14, .55], { L: 1.55, r: .27, persp: .42, k: 0 });
      this.gw = PM.gatoPM([1.7, .02, .7], { escala: .5, pose: 'perfil' }); this.gw.scale.x *= -1;
      this.gs = PM.gatoPM([.25, .06, .7], { escala: .55 }); this.gs.visible = false;
      this.L = cartel([.25, 2.15, .9], '¡NO EXISTE!', RO, '#b3261e', 1.25, .42); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, te = c.w('experimento') - .1, tw0 = c.w('sentaban') - .2, td = c.w('dentro') + .25, tq = c.w('cuadrado') - .1, ts = c.w('solo') - .1;
      this.ki.aparece(cl((t - te) / .9)); if (t > te) c.ev('pop', te, .5);
      this.ki.contorno(ease(cl((t - tq) / .6))); this.ki.brilla(t, t > tq + .6 ? 1 : 0);
      const kw = cl((t - tw0) / (td - tw0));
      if (t < td) { this.gw.position.x = lerp(1.7, .25, ease(kw)); A.anda(this.gw, t, t > tw0 ? 1 : 0); A.parpadea(this.gw, t, 1.1); this.gw.visible = true; this.gs.visible = false; }
      else { this.gw.visible = false; this.gs.visible = true; this.gs.position.y = .06 + (1 - ease(cl((t - td) / .25))) * .05; A.cola(this.gs, t, 3, .25);
        A.parpadea(this.gs, t, .2); this.gs.head.rotation.z = this.gs.head.r0 + Math.sin(t * 1.5) * .06; c.ev('pop', td, .35); }
      this.L.scale.setScalar(pop(t, ts)); this.L.rotation.z = Math.sin(t * 2.6) * .05; if (t > ts) c.ev('ding', ts, .4);
      A.parpadea(p, t, 2.6); respira(p, t, .02, 1); if (t < ts) habla(p, t, 1);
      p.boca(t > ts ? 'abierta' : 'feliz'); A.preocupa(p, t > ts ? .7 : 0); A.ladea(p, t > ts ? .3 : 0, 1);
      p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (t > ts ? (i ? 1 : -1) * 1.3 * ease(cl((t - ts) / .3)) : 0) + Math.sin(t * 4 + i) * .03);
      cam([.1, 1.2, lerp(10.4, 10.0, ease(cl(lt / 6)))], [.1, 1.1, 0], 34);
      rotulo('Un cuadrado que no existe', 'y aun así se sientan', lt - .05, RY);
    }
  });

  // ---------- 7 · truco: llegan visitas, el gato se pone nervioso; el chibi le deja una caja en el rincón y se mete tranquilo ----------
  escena('truco', {
    setup() { cuarto({ ventana: [-1.0, 2.05] });
      this.p = prota([-1.0, .02, .5], .54);
      this.ga = PM.gatoPM([.05, .02, .4], { escala: .55 }); erizo(this.ga);
      this.cj = PM.cajaCarton([.86, .02, .25], { s: 1.0 }); this.cj.scale.setScalar(.001);
      this.Lv = cartel([-.35, 2.15, .9], '¡VISITAS!', AM, '#8a5a00', 1.1, .38); this.Lv.scale.setScalar(.001);
      this.ok = PM.marca([.86, 1.0, .9], true, .65); this.ok.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), p = this.p, g = this.ga, tn = c.w('nervioso') - .1, tv = c.w('visitas') - .1, tc = c.w('caja') - .15, tr = c.w('rincón') - .05, tl = tr + .45;
      this.Lv.scale.setScalar(pop(t, tv)); this.Lv.rotation.z = Math.sin(t * 6) * .05; if (t > tv) c.ev('ding', tv, .5);
      const kc = pop(t, tc); this.cj.scale.setScalar(kc); if (t > tc) c.ev('pop', tc, .35);
      const ner = t > tn && t < tl ? 1 : 0;
      if (t < tr) { g.position.set(.05, .02, .4); A.tiembla(g, t, ner, .05); g.erizo.visible = ner > 0; A.orejas(g, ner); ojosGato(g, ((t + .8) % 3.2) < .1 ? .12 : 1, ner ? 1.18 : 1); }
      else { const kj = cl((t - tr) / .45); salto(g, .05, .02, .86, -.02, .55, kj); g.erizo.visible = false; A.orejas(g, 1 - kj); if (t > tr) c.ev('whoosh', tr, .35);
        if (kj >= 1) { ojosGato(g, .55); g.position.y = -.02 + Math.sin(t * 2) * .006; this.cj.tiembla(t, 1 - cl((t - tl) / .5)); } else ojosGato(g, 1); }
      this.ok.scale.setScalar(.65 * pop(t, tl + .2)); if (t > tl + .2) c.ev('ding', tl + .2, .3);
      A.parpadea(p, t, 1.7); respira(p, t, .02, 2); habla(p, t, 2);
      p.boca(t > tl ? 'feliz' : 'abierta'); A.preocupa(p, ner ? .5 : 0);
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + (t > tc - .2 ? 1.45 : .3) + Math.sin(t * 3) * .04;
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4.4)))], [0, 1.15, 0], 34);
      rotulo('Truco: dale una caja', 'si llegan visitas', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿se las guardas o las tiras? (el gato asoma de la caja) ----------
  escena('remate', {
    setup() { const k = cuarto({ ventana: [-1.0, 2.05] }); k.ventana?.abre(1);
      this.p = prota([-.25, .02, .4], .7);
      this.cj = PM.cajaCarton([1.08, .02, .1], { s: .9 }); this.ga = PM.gatoPM([1.08, .0, .2], { escala: .52 });
      this.ls = [[0, 'LAS GUARDO', VE, '#0d6b58'], [1, 'LAS TIRO', RO, '#b3261e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('guardas') - .2, tb = c.w('tiras') - .2;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.25 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .6 ? 'apretada' : 'abierta'); if (t < tb + .5) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      const g = this.ga; g.head.position.x = Math.sin(t * 1.3) * .04; g.head.rotation.z = g.head.r0 + Math.sin(t * 1.3) * .08; A.parpadea(g, t, .6);
      ojosGato(g, ((t + .6) % 3.2) < .1 ? .12 : 1, t > tb ? 1.15 : 1);
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.05, 1.15, 0], 34);
      rotulo('¿Le guardas las cajas?', 'o las tiras', lt - .05, RY);
    }
  });
  P.cierre();
}
