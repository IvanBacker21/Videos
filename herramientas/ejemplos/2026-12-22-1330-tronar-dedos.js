// Short 22-dic 13:30 (~27 s) · CARTULINA CHIBI · ¿Tronarte los dedos te da artritis?
// El truenito es una burbuja de gas que se forma en el líquido de la articulación al estirarla (cavitación; MRI de Kawchuk, 2015);
// hay que esperar unos veinte minutos para volver a tronarlo. El doctor Donald Unger se tronó solo la mano izquierda por más de
// sesenta años y ninguna mano tuvo artritis (Ig Nobel 2009). Fuentes: Science News, Popular Science, The Conversation.
// Pieza nueva: PM.nudilloCorte (corte del nudillo con huesitos, bolsita de líquido y burbuja de gas).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-22-1330-tronar-dedos.json OUT ../ejemplos/2026-12-22-1330-tronar-dedos.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, MO = 0x9b5cff;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const tia = (pos, es = .6) => PM.chibi(pos, { pelo: 'chongo', colPelo: 0x5a3420, ropa: 0xff5b8a, falda: 0x7b5cff, pantalon: 0x7b5cff, aretes: 0xffd640, boca: 'feliz', mira: -1, escala: es });
  const doctor = (pos, es = .7) => PM.chibi(pos, { pelo: 'chongo', colPelo: 0xd9d9e0, ropa: 0xf6f7fb, pantalon: 0x5b8cff, lentes: 0x2b2f4a, boca: 'feliz', mira: 0, escala: es });
  // estrellita "¡CRAC!" (onomatopeya de cartulina)
  const crac = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); P.bam([0, 0, 0], g); g.add(cartel([0, 0, .1], '¡CRAC!', RO, '#b3261e', .78, .3)); return g; };
  // trueno de dedos: brazos al frente, manos juntas a la altura del pecho; k 0..1 (1 = manos juntas), tr 0..1 = sacudida del truenito
  const truena = (p, k, tr = 0) => { const [b0, b1] = p.brazos; b0.rotation.z = b0.r0 + lerp(-.12, .78, k) + tr * .12; b1.rotation.z = b1.r0 - lerp(-.12, .78, k) - tr * .12; };

  // ---- sala: pared con rayitas, zoclo, piso de duela, ventana de noche ----
  const sala = (o = {}) => { ambiente({ top: 0xf7e6c9, bottom: 0xf7e6c9, fog: 0xf7e6c9, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), 0xf3dcb8, [0, 15, -3], null, { tinta: false, papel: false });
    for (let i = -14; i <= 14; i++) PM.det(F.rect(.06, 30, 0), 0xecd0a6, [i * .5, 15, -2.99]);
    PM.pz(F.rect(30, .16, 0), 0xb5763f, [0, .08, -2.95], null, { tinta: .012, papel: false });
    PM.pz(F.rect(30, 3, 0), 0xc98f5a, [0, -1.5, .1], null, { tinta: false, papel: false });
    for (let i = -10; i <= 10; i++) PM.det(F.rect(.03, 3, 0), 0xb57b48, [i * .7, -1.5, .11]);
    PM.det(F.rect(30, .05, 0), 0x9c6436, [0, -.01, .12]);
    if (o.ventana) { const v = group(o.ventana);
      PM.pz(F.rect(.9, .8, .04), 0xffffff, [0, 0, 0], v, { tinta: .016, papel: .05 }); PM.det(F.rect(.8, .7, .03), 0x26305a, [0, 0, .02], v);
      for (const [x, y] of [[-.25, .2], [.2, .25], [.05, -.1], [-.15, -.2], [.28, -.05]]) PM.det(F.estrella(5, .035, .015), 0xffe08a, [x, y, .03], v);
      PM.det(F.rect(.03, .7, 0), 0xffffff, [0, 0, .035], v); PM.det(F.rect(.8, .03, 0), 0xffffff, [0, 0, .035], v); }
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };

  // ---------- 1 · gancho: se truena los dedos; la tía: "¿artritis?" ----------
  escena('gancho', {
    setup() { sala(); this.pino = PM.pinoNavidad([-1.3, .02, -1.2], { s: .5 });
      this.p = prota([-.5, .02, .3], .66); this.t = tia([.72, .02, .2], .62);
      this.cr = crac([.0, .66, .9], .5);
      this.L = cartel([.62, 2.38, .9], '¿ARTRITIS?', MO, '#4b1fa8', 1.35, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ti = .05, tc = c.w('dedos') - .05, ta = c.w('artritis?') - .15;
      this.pino.update(t);
      const k = ease(cl((t - ti) / .3)), tr = t > tc ? Math.max(0, 1 - (t - tc) / .25) : 0; truena(p, k, tr * Math.sin((t - tc) * 40));
      this.cr.scale.setScalar(.5 * pop(t, tc, .3)); this.cr.rotation.z = .1 + Math.sin(t * 5) * .06; if (t > tc) c.ev('crack', tc, 1);
      p.boca(t > tc && t < tc + .5 ? 'apretada' : 'feliz'); A.parpadea(p, t, .9); respira(p, t, .02);
      // la tía: brinca del susto y levanta el dedo
      const q = this.t, b1 = q.brazos[1], kq = ease(cl((t - tc - .1) / .3));
      q.position.y = .02 + (t > tc ? Math.max(0, Math.sin(cl((t - tc) / .35) * Math.PI)) * .12 : 0);
      b1.rotation.z = b1.r0 + lerp(0, 2.5, kq) + Math.sin(t * 9) * .08 * kq; A.preocupa(q, kq); q.boca(kq > .5 ? 'abierta' : 'feliz'); A.parpadea(q, t, 2.1); if (t < tc) habla(q, t, 1);
      A.ladea(q, kq * .3, -1);
      this.L.scale.setScalar(pop(t, ta)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > ta) c.ev('pop', ta, .4);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 2.4)))], [0, 1.15, 0], 34);
      rotulo('¿Te truenas los dedos?', 'el mito de la artritis', lt - .05, RY);
    }
  });

  // ---------- 2 · burbuja: al estirar el dedo se separan los huesitos y sale la burbuja de gas ----------
  escena('burbuja', {
    setup() { sala();
      this.n = PM.nudilloCorte([-.12, 1.25, .4], { s: .95 });
      this.fl = [-1, 1].map(sx => { const g = group([sx * .62, 1.95, .8]); PM.pz(F.poly([[0, .09], [sx * .22, 0], [0, -.09]]), AZ, [sx * .12, 0, 0], g, { tinta: .012, papel: false });
        PM.pz(F.rect(.22, .06, .03), AZ, [0, 0, 0], g, { tinta: .012, papel: false }); g.sx = sx; return g; });
      this.G = cartel([0, 2.4, .9], 'BURBUJA DE GAS', AZ, '#1f4fbf', 1.7, .38);
      this.Li = cartel([0, .2, .9], 'LÍQUIDO', AM, '#8a5a00', 1.0, .32);
      this.pt = PM.pz(F.poly([[-.06, 0], [.06, 0], [0, .16]]), AM, [0, .43, .9], null, { tinta: .01, papel: false }); },
    update(lt, c) {
      const t = tw(lt), te = c.w('estirar') - .1, tb = c.w('burbujita') - .05, tl = c.w('líquido') - .1;
      const sep = ease(cl((t - te) / .5)), burb = t > tb ? spring(cl((t - tb) / .4), 1.4, 7) : 0;
      this.n.update(t, sep, burb); if (t > tb) c.ev('pop', tb, .8);
      this.fl.forEach(g => { const k = t > te && t < te + 1.4 ? 1 : 0; g.visible = k > 0; g.position.x = g.sx * (.62 + ((t - te) % .7) * .25); });
      if (t > te) c.ev('whoosh', te, .3);
      this.G.scale.setScalar(pop(t, tb + .1)); this.G.rotation.z = Math.sin(t * 2.4) * .03;
      const kl = pop(t, tl); this.Li.scale.setScalar(kl); this.pt.scale.setScalar(kl); if (t > tl) c.ev('pop', tl, .3);
      this.n.rotation.z = Math.sin(t * 1.5) * .015;
      cam([0, 1.2, lerp(10.0, 9.6, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Es una burbuja de gas', 'dentro del nudillo', lt - .05, RY);
    }
  });

  // ---------- 3 · esperar: el reloj corre 20 minutos; luego vuelve a sonar ----------
  escena('esperar', {
    setup() { sala();
      this.p = prota([-.55, .02, .3], .66);
      this.r = P.relojPapel([.72, 1.55, -.2], { r: .5 });
      this.M = cartel([.72, 2.38, .9], '20 MIN', AZ, '#1f4fbf', 1.0, .38);
      this.q = PM.pregunta([-.55, 2.3, .6], .55, AM);
      this.cr = crac([-.55, 1.95, .9], .7); },
    update(lt, c) {
      const t = tw(lt), p = this.p, te = c.w('esperar') - .1, tv = c.w('veinte') - .05, tm = c.w('minutos') + .45, tt = c.w('tronarlo.') - .05;
      // intenta tronar al inicio (no suena), luego espera, y al final ¡crac!
      const intento = Math.max(0, 1 - Math.abs(t - .5) / .4), final = ease(cl((t - tt + .35) / .3));
      const k = Math.max(ease(cl(intento * 1.6)), final); truena(p, Math.min(1, k), t > tt ? Math.max(0, 1 - (t - tt) / .25) * Math.sin((t - tt) * 40) : 0);
      this.q.scale.setScalar(.55 * (t < tt - .2 ? pop(t, .75) : .001)); this.q.rotation.z = Math.sin(t * 3) * .12; if (t > .75) c.ev('pop', .75, .3);
      // reloj: la manecilla de minutos da vueltas rápido mientras espera
      const kr = cl((t - te) / Math.max(.5, tm - te)); this.r.hora(12 + kr * .33 + (t > te && t < tm ? 0 : 0)); this.r.min.rotation.z = -kr * Math.PI * 2 * 3; this.r.hor.rotation.z = -kr * .17;
      this.r.rotation.z = t > te && t < tm ? Math.sin(t * 18) * .03 : 0; if (t > te) c.ev('whoosh', te, .3);
      this.M.scale.setScalar(pop(t, tv)); this.M.rotation.z = Math.sin(t * 2.4) * .04; if (t > tv) c.ev('ding', tv, .4);
      this.cr.scale.setScalar(.7 * pop(t, tt, .3)); this.cr.rotation.z = .1 + Math.sin(t * 5) * .06; if (t > tt) c.ev('crack', tt, 1);
      A.parpadea(p, t, .4); respira(p, t, .02, 1);
      A.preocupa(p, t > .7 && t < tt - .3 ? .7 : .1); A.ladea(p, t > .7 && t < te + .6 ? .25 : 0, 1);
      p.boca(t > tt ? 'apretada' : t > tt - .3 ? 'feliz' : t > .7 && t < te ? 'abierta' : 'feliz');
      if (t > te && t < tt - .4) p.head.rotation.z = p.head.r0 + Math.sin(t * 2) * .04;
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Espera unos 20 minutos', 'y vuelve a sonar', lt - .05, RY);
    }
  });

  // ---------- 4 · doctor: más de 60 años tronándose solo la mano izquierda; ninguna con artritis ----------
  escena('doctor', {
    setup() { sala();
      this.d = doctor([.3, .02, .3], .74);
      // bata: solapas y bolsita con pluma (sobre el torso del doctor)
      const bt = group([0, 1.08, .6], this.d);
      for (const sx of [-1, 1]) PM.pz(F.poly([[0, .02], [sx * .17, .08], [sx * .07, -.22]]), 0xdfe3ee, [sx * .02, 0, 0], bt, { tinta: .01, papel: false });
      PM.pz(F.rect(.14, .1, .02), 0xdfe3ee, [-.15, -.25, 0], bt, { tinta: .01, papel: false }); PM.det(F.rect(.02, .12, 0), AZ, [-.12, -.2, .02], bt);
      PM.det(F.circ(.045), RO, [.15, -.2, .02], bt); PM.det(F.rect(.05, .015, 0), 0xffffff, [.15, -.2, .03], bt); PM.det(F.rect(.015, .05, 0), 0xffffff, [.15, -.2, .03], bt);
      this.cal = PM.calendario([-.82, 1.55, .5], 'AÑOS', 1, { w: .9, h: 1.0, color: MO });
      this.cr = [0, 1, 2].map(i => crac([0, 0, 1], .42));
      this.L = cartel([-.15, 2.42, .9], '¿ARTRITIS?', MO, '#4b1fa8', 1.35, .4);
      this.ok = [0, 1].map(() => PM.marca([0, 0, 1.1], true, .5)); this.n = 1; },
    update(lt, c) {
      const t = tw(lt), d = this.d, [b0, b1] = d.brazos;
      const ti = c.w('izquierda') - .1, ts = c.w('sesenta') - .05, tA = c.w('¿Artritis?') - .1, tn = c.w('ninguna.') - .1;
      // mano izquierda (lado derecho de la pantalla) arriba, tronando; la derecha quieta abajo
      const ku = ease(cl((t - .2) / .35)), kb = ease(cl((t - tA + .2) / .35));
      b1.rotation.z = b1.r0 + lerp(.1, 1.75, ku) + Math.sin(t * 14) * .06 * ku * (1 - kb) + kb * .2; b0.rotation.z = b0.r0 - lerp(.1, 1.75, kb);
      const mano = (br) => { const v = new THREE.Vector3(0, -.5, .1); br.localToWorld(v); return v; };
      d.updateMatrixWorld(true); const m1 = mano(b1), m0 = mano(b0);
      this.cr.forEach((g, i) => { const per = .55, u = ((t - .4 - i * per / 3) % per + per) % per / per, on = t > .4 + i * per / 3 && t < tA - .1;
        g.visible = on; g.position.set(m1.x + .12 + (i - 1) * .2, m1.y + .25 + u * .35, 1); g.scale.setScalar(on ? .42 * Math.sin(u * Math.PI) + .001 : .001); });
      if (t > .45) c.ev('crack', .45, .5); if (t > 1.6) c.ev('crack', 1.6, .4);
      // calendario: los años corren de 1 a 60
      const n = Math.round(lerp(1, 60, ease(cl((t - ti) / Math.max(.6, ts + .5 - ti))))); if (n !== this.n) { this.n = n; this.cal.texto('AÑOS', n); }
      this.cal.columpia(t, n < 60 && t > ti ? .08 : .03); this.cal.position.y = 1.55 + (n < 60 && t > ti ? Math.abs(Math.sin(t * 12)) * .03 : 0);
      if (t > ts + .5) c.ev('ding', ts + .5, .4);
      this.L.scale.setScalar(pop(t, tA)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tA) c.ev('pop', tA, .4);
      this.ok.forEach((g, i) => { const m = i ? m1 : m0; g.position.set(m.x, m.y + .3, 1.1); g.scale.setScalar(.5 * pop(t, tn + i * .2)); if (t > tn + i * .2) c.ev('ding', tn + i * .2, .35); });
      A.parpadea(d, t, 1.4); respira(d, t, .02, 2); if (t < tA) habla(d, t, 2);
      d.boca(t > tn ? 'feliz' : t > tA ? 'abierta' : 'feliz'); A.ladea(d, t > tA && t < tn ? .2 : 0, -1); A.preocupa(d, 0);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Más de 60 años', 'tronándose una mano', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿te los truenas o te da cosa? ----------
  escena('remate', {
    setup() { sala({ ventana: [-1.05, 2.0, -2.8] }); this.pino = PM.pinoNavidad([1.25, .02, -1.2], { s: .55 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'ME LOS\nTRUENO', VE, '#0d6b58'], [1, 'ME DA\nCOSA', AM, '#8a5a00']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('truenas') - .2, tb = c.w('cosa') - .2;
      this.pino.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Te los truenas?', 'o te da cosa oírlo', lt - .05, RY);
    }
  });
  P.cierre();
}
