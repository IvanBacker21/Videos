// Short 24-dic 13:30 (~26 s) · CARTULINA CHIBI · ¿Por qué tu carro amanece con hielo si no hizo cero grados?
// El termómetro oficial mide el aire a más de un metro del suelo (NWS). En noches despejadas y sin viento, el techo del carro pierde calor
// por radiación hacia el cielo y queda bajo cero aunque el aire esté a 2–3 °C; el vapor se deposita directo como hielo: escarcha.
// Fuentes: National Weather Service (Dew & Frost), Farmers' Almanac (windshield frost above freezing).
// Pieza nueva: PM.termometroPoste (poste meteorológico con casita de persianas, pantallita con la lectura y flecha de altura).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-24-1330-escarcha-carro.json OUT ../ejemplos/2026-12-24-1330-escarcha-carro.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0x27306e;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;
  const noche = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const nc = PM.nocheCalle(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return nc; };
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const matOp = g => { g.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.transparent = true; m.material.depthWrite = false; } }); return g; };
  const opac = (g, k) => g.traverse(m => { if (m.isMesh) m.material.opacity = k; });

  // escarcha sobre el carro (coordenadas locales de car.cuerpo): capa blanca en techo, cofre y cajuela, vidrio empañado y cristalitos.
  // e.k(k 0..1) la hace crecer; e.cris = cristalitos (pop uno por uno con e.crece(t, t0, dur)); e.azul(k) pinta el techo de azul frío.
  const escarcha = car => { const cu = car.cuerpo, e = {};
    e.vid = group([0, 0, 0], cu);
    PM.det(F.poly([[-1.13, .86], [-1.03, 1.82], [-.84, 2.0], [.42, 2.02], [.66, 1.9], [1.06, .86]]), 0xf2fbff, [0, 0, -.29], e.vid); matOp(e.vid);
    e.azulT = PM.det(F.rect(1.5, .16, .05), 0x3d9bff, [-.27, 2.14, -.24], cu); matOp(e.azulT);
    e.capas = [[-.27, 2.17, 1.5, -.25], [1.1, .95, .8, .53], [-1.25, .95, .55, .53]].map(([x, y, w, z]) => PM.pz(F.rect(w, .09, .04), 0xffffff, [x, y, z], cu, { tinta: .01, papel: false }));
    let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    e.cris = []; for (let i = 0; i < 16; i++) { const enT = i < 11, x = enT ? -.95 + rnd() * 1.4 : (i % 2 ? .8 + rnd() * .6 : -1.45 + rnd() * .4), y = enT ? 2.24 : 1.01, z = enT ? -.22 : .56;
      const c = PM.pz(F.estrella(6, .075 + rnd() * .04, .028), rnd() < .4 ? 0xbfe8ff : 0xffffff, [x, y + rnd() * .05, z], cu, { tinta: .008, papel: false }); c.rotation.z = rnd() * 3; c.f = rnd(); e.cris.push(c); }
    e.k = k => { e.capas.forEach(c => { c.visible = k > .01; c.scale.set(1, Math.max(.001, k), 1); }); opac(e.vid, .55 * k); e.vid.visible = k > .01; };
    e.crece = (t, t0 = 0, dur = 1) => e.cris.forEach(c => c.scale.setScalar(pop(t, t0 + c.f * dur, .3)));
    e.titila = t => e.cris.forEach(c => c.scale.multiplyScalar(.88 + .12 * Math.sin(t * 4 + c.f * 9)));
    e.azul = k => { opac(e.azulT, k); e.azulT.visible = k > .01; };
    e.k(1); e.azul(0); return e; };

  // ---------- 1 · gancho: el chibi sale con su taza y encuentra el carro blanco de hielo; ¡pero el termómetro dice 3 °C! ----------
  escena('gancho', {
    setup() { this.nc = noche();
      this.car = PM.carro([.55, .02, 0], { color: 0xff6b5b, escala: .55, asientos: [] }); this.e = escarcha(this.car);
      this.p = prota([-.9, .02, .6], .6);
      this.tz = PM.taza([0, -.6, .12], this.p.brazos[1], { liquido: 0x6e3418 });
      this.T = PM.termometro([-.25, 1.75, .9], { h: .8, color: 0xff4d5e, copo: false });
      this.L = cartel([.55, 2.45, .9], '3 °C', RO, '#b3261e', .9, .4);
      this.H = cartel([.75, 1.75, .95], '¡HIELO!', AZ, '#1f4fbf', 1.0, .34); },
    update(lt, c) {
      const t = tw(lt), th = c.w('hielo') - .1, tg = c.w('cero') - .1, p = this.p, br = p.brazos[1];
      this.nc.update(t);
      this.e.crece(t, -1, .01); this.e.titila(t);
      br.rotation.z = br.r0 + 1.25 + Math.sin(t * 2) * .05; this.tz.rotation.z = -br.rotation.z + .05; this.tz.humea?.(t, 1);
      this.H.scale.setScalar(pop(t, th)); this.H.rotation.z = Math.sin(t * 2.4) * .04; if (t > th) c.ev('pop', th, .35);
      this.T.scale.setScalar(pop(t, tg)); this.T.nivel(.25 + .1 * ease(cl((t - tg) / .5))); this.L.scale.setScalar(pop(t, tg + .1)); this.L.rotation.z = -Math.sin(t * 2.4) * .04; if (t > tg) c.ev('ding', tg, .35);
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < tg + .4) habla(p, t);
      p.boca(t > th ? 'abierta' : 'feliz'); A.preocupa(p, t > tg ? .6 : 0); A.ladea(p, t > tg ? .25 : 0, 1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Hielo sin cero grados?', 'tu carro en la mañana', lt - .05, RY);
    }
  });

  // ---------- 2 · termómetro: el poste del pronóstico mide el aire a más de un metro; el techo del carro está a -2 °C ----------
  escena('termometro', {
    setup() { this.nc = noche();
      this.tp = PM.termometroPoste([-.55, .02, .3], { h: 1.55, texto: '3 °C' });
      this.car = PM.carro([.78, .02, -.1], { color: 0xff6b5b, escala: .42, asientos: [] }); this.e = escarcha(this.car);
      this.p = prota([-1.12, .02, .7], .44);
      this.M = cartel([.08, .55, 1.0], '+1 METRO', AM, '#8a5a00', .78, .26);
      this.F = cartel([.78, 1.6, 1.0], 'TECHO: -2 °C', AZ, '#1f4fbf', 1.05, .3);
      this.Ai = cartel([-.55, 2.42, 1.0], 'AIRE: 3 °C', RO, '#b3261e', 1.0, .3); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('termómetro') - .1, ta = c.w('aire') - .1, tm = c.w('metro') - .5, ts = c.w('suelo.') - .1;
      this.nc.update(t); this.e.crece(t, -1, .01); this.e.titila(t);
      this.tp.scale.setScalar(pop(t, tt - .1)); this.tp.mece(t);
      this.Ai.scale.setScalar(pop(t, ta)); this.Ai.rotation.z = Math.sin(t * 2.4) * .04; if (t > ta) c.ev('pop', ta, .3);
      this.tp.flecha(ease(cl((t - tm) / .6))); if (t > tm) c.ev('whoosh', tm, .3);
      this.M.scale.setScalar(pop(t, tm + .5)); this.M.rotation.z = -Math.sin(t * 2.4) * .03;
      this.F.scale.setScalar(pop(t, ts)); this.F.rotation.z = Math.sin(t * 2.4 + 1) * .04; if (t > ts) c.ev('ding', ts, .35);
      const p = this.p, [, b1] = p.brazos; A.parpadea(p, t, 1.3); respira(p, t, .02, 1); habla(p, t, 1);
      b1.rotation.z = b1.r0 + lerp(.1, 1.9, ease(cl((t - tt) / .35))) + Math.sin(t * 4) * .05; p.boca(t > ts ? 'abierta' : 'feliz');
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Mide el aire, no el techo', 'a más de un metro', lt - .05, RY);
    }
  });

  // ---------- 3 · cielo: la nube se va; sin nubes, el calor del techo sube al cielo y el techo se pone azul, bajo cero ----------
  escena('cielo', {
    setup() { this.nc = noche();
      this.car = PM.carro([.05, .02, -.1], { color: 0xff6b5b, escala: .6, asientos: [] }); this.e = escarcha(this.car); this.e.k(0);
      this.n = PM.nubeCobija([-.35, 2.15, .3], { s: .6 }); this.n.cobija && (this.n.cobija.visible = false);
      this.x = PM.marca([.15, 2.25, 1.0], false, .4);
      this.f = PM.flechasCalor({ x0: -.6, x1: .3, n: 4, y0: 1.45, y1: 2.3, fin: .25, z: .4, s: 1.4 });
      this.T = PM.termometro([1.05, 1.55, .9], { h: .8 });
      this.B = cartel([0, 1.9, 1.0], 'BAJO CERO', AZ, '#1f4fbf', 1.15, .32);
      this.S = cartel([-.75, 2.5, 1.0], 'SIN NUBES', AM, '#8a5a00', 1.1, .3); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nubes,') + .05, tc = c.w('calor') - .3, tb = c.w('bajo') - .1;
      this.nc.update(t);
      const kn = ease(cl((t - tn - .2) / .8)); this.n.position.x = -.35 + kn * 2.6; this.e.crece(t, 99); this.n.rotation.z = Math.sin(t * 2) * .04; A.parpadea(this.n.head ?? this.n, t, .4); this.n.update?.(t);
      this.x.scale.setScalar(.4 * pop(t, tn) * (1 - kn * .99)); if (t > tn) c.ev('whoosh', tn, .4);
      this.S.scale.setScalar(pop(t, tn + .15)); this.S.rotation.z = Math.sin(t * 2.4) * .03;
      this.f.update(t, ease(cl((t - tc) / .4)), 0, .55); if (t > tc) c.ev('whoosh', tc, .3);
      const kf = ease(cl((t - tc - .2) / .9)); this.e.azul(kf); this.T.nivel(lerp(.55, .08, kf));
      this.B.scale.setScalar(pop(t, tb)); this.B.rotation.z = -Math.sin(t * 2.4) * .04; if (t > tb) c.ev('ding', tb, .35);
      cam([0, 1.2, lerp(10.2, 9.8, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Sin nubes, el calor', 'se escapa al cielo', lt - .05, RY);
    }
  });

  // ---------- 4 · escarcha: puntitos de vapor bajan, tocan el techo helado y se vuelven cristalitos (sin pasar por agua) ----------
  escena('escarcha', {
    setup() { this.nc = noche();
      this.car = PM.carro([.15, -.55, -.1], { color: 0xff6b5b, escala: .78, asientos: [] }); this.e = escarcha(this.car); this.e.k(0); this.e.azul(1);
      let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.v = Array.from({ length: 14 }, (_, i) => { const g = PM.pz(F.circ(.075), 0xbfe8ff, [0, 0, .9], null, { tinta: .008, papel: false }); g.x0 = -.6 + (i / 13) * 1.1 + (rnd() - .5) * .08; g.f = ((i * 5) % 14) / 14 + rnd() * .05; g.traverse(o => { o.castShadow = false; }); return g; });
      this.V = cartel([-.75, 2.62, 1.0], 'VAPOR', AZ, '#1f4fbf', .85, .3);
      this.Es = cartel([.35, 2.62, 1.0], '¡ESCARCHA!', VE, '#0d6b58', 1.2, .34);
      this.N = cartel([.45, .35, 1.0], 'SIN SER AGUA', RO, '#b3261e', 1.2, .28); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('vapor') - .2, th = c.w('hielo') - .2, tsn = c.w('sin') - .1, te = c.w('escarcha.') - .1;
      this.nc.update(t); this.e.azul(1 - .6 * ease(cl((t - th) / 1.5)));
      // el vapor baja ondulando y "se pega" al techo (y ≈ 1.15 en mundo) entre th y te
      const ROOF = -.55 + 2.24 * .78;
      this.v.forEach(g => { const u = cl((t - tv + .3 - g.f * 1.4) / 1.3); g.visible = u > 0 && u < 1; g.position.set(g.x0 + Math.sin(t * 3 + g.f * 9) * .05, lerp(2.4, ROOF + .05, ease(u)), .9); g.scale.setScalar(Math.max(.001, .7 + .3 * Math.sin(t * 5 + g.f * 7))); });
      this.e.crece(t, th - .1, 1.6); this.e.k(ease(cl((t - th) / 1.8))); if (t > th) c.ev('pop', th, .3); if (t > th + .6) c.ev('pop', th + .6, .3);
      this.V.scale.setScalar(pop(t, tv)); this.V.rotation.z = Math.sin(t * 2.4) * .04; if (t > tv) c.ev('pop', tv, .3);
      this.N.scale.setScalar(pop(t, tsn)); this.N.rotation.z = -Math.sin(t * 2.4) * .03;
      this.Es.scale.setScalar(pop(t, te)); this.Es.rotation.z = -Math.sin(t * 2.4) * .04; if (t > te) c.ev('ding', te, .4);
      cam([0, 1.2, lerp(10.0, 9.5, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('El vapor se hace hielo', 'directo: escarcha', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿raspas el hielo o esperas al sol? ----------
  escena('remate', {
    setup() { this.nc = noche();
      this.car = PM.carro([.4, .02, -.9], { color: 0xff6b5b, escala: .5, asientos: [] }); this.e = escarcha(this.car);
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'RASPO', AZ, '#1f4fbf'], [1, 'ESPERO\nEL SOL', AM, '#8a5a00']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('raspas') - .2, tb = c.w('esperas') - .2;
      this.nc.update(t); this.e.crece(t, -1, .01); this.e.titila(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Raspas o esperas?', 'el hielo del carro', lt - .05, RY);
    }
  });
  P.cierre();
}
