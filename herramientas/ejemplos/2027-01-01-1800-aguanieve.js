// Short 1-ene 18:00 (~25 s) · CARTULINA CHIBI · ¿Por qué a veces cae AGUANIEVE y no nieve?
// Los copos se forman en la nube; si toda la columna de aire hasta el suelo está bajo cero, llegan intactos como nieve. Si en el camino
// atraviesan una capa de aire más cálido se derriten en parte y al suelo llega una mezcla de agua y cristalitos de hielo: aguanieve.
// Tendencia: frente frío 16 y tormenta invernal con pronóstico de nieve y aguanieve en el norte de México en Año Nuevo 2027.
// Fuentes: Meteored (¿Qué está cayendo del cielo? Así se forman las precipitaciones del invierno); N+ (Nieve, aguanieve y granizo:
// en qué se diferencian); N+ (Frente frío 16 ocasionará caída de nieve y aguanieve).
// Pieza nueva: PM.copoChibi (copo de nieve chibi con carita que se derrite: copo → mitad copo/mitad gota → gota; suda).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2027-01-01-1800-aguanieve.json OUT ../ejemplos/2027-01-01-1800-aguanieve.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xc9d9ea;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, NA = 0xff9a3d;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const meneo = (L, t, f = 0) => { L.rotation.z = Math.sin(t * 2.4 + f) * .04; };
  const prota = (pos, es = .78, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
    p.buf = PM.bufanda(p, RO); PM.gorro([0, 0, .05], AM, {}, p.head); return p; };
  const V = new THREE.Vector3();
  // cielo de invierno nublado + nubes grises de papel
  const cielo = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), CIELO, [0, 8, -4], null, { tinta: false, papel: false });
    for (const [x, y, s] of [[-1.9, 3.9, 1.3], [1.4, 4.3, 1.1], [.2, 3.5, .9]]) PM.pz(F.nube(s * 1.6), 0xe9eef5, [x, y, -3.6], null, { tinta: .02, papel: .1 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // calle del norte con techos blancos (casitas de cartulina con nieve encima y banqueta)
  const casitas = (y0 = 0, z = -2.2, esc = 1) => { const cols = [0xf2a65a, 0x7fb7e6, 0xf0d36b, 0xe98a8a, 0x9fd49a, 0xc9a2e8]; let x = -3.2, i = 0;
    while (x < 3.3) { const w = (.6 + (i * 37 % 10) * .03) * esc, h = (.5 + (i * 53 % 10) * .04) * esc, c = cols[i % cols.length];
      const cs = PM.pz(F.rect(w, h, .015), c, [x + w / 2, y0 + h / 2, z - (i % 2) * .06], null, { tinta: .016, papel: .05 });
      PM.pz(F.poly([[-w / 2 - .05, 0], [w / 2 + .05, 0], [0, .24 * esc]]), 0x9a5a3a, [0, h / 2, .005], cs, { tinta: .014, papel: false });
      PM.pz(F.poly([[-w / 2 - .07, .02], [-w / 2 + .02, -.05], [w / 2 - .02, -.05], [w / 2 + .07, .02], [.06, .26 * esc], [-.06, .26 * esc]]), 0xffffff, [0, h / 2 + .02, .012], cs, { tinta: .012, papel: .03 });
      PM.det(F.rect(.14 * esc, .16 * esc, .015), 0xfff3c4, [0, -h * .12, .016], cs);
      x += w + .06; i++; } };
  const calle = () => { cielo(); casitas();
    PM.pz(F.rect(30, 6, 0), 0xdfe6ee, [0, -2.95, -1.7], null, { tinta: false, papel: false });
    PM.pz(F.rect(30, .07, 0), 0xb9c4d2, [0, .03, -1.69], null, { tinta: false, papel: false });
    for (let k = -14; k < 14; k++) { PM.det(F.rect(.18, .03, .01), 0xffffff, [k * .4, -.35, -1.68]); PM.det(F.rect(.18, .03, .01), 0xf0f4f8, [k * .4 + .2, -1.3, -1.68]); } };
  // aguanieve que cae: gotitas y cristalitos mezclados
  const mezcla = (n, x0, x1, top, piso, z = .3) => { const ps = Array.from({ length: n }, (_, i) => { const q = PM.copoChibi([0, 0, z + (i % 3) * .03], { s: i % 2 ? .42 : .4, cara: false, k: i % 2 ? 1 : 0 });
      q.x = x0 + (x1 - x0) * ((i * .618 + .13) % 1); q.f = (i * .377) % 1; return q; });
    return { ps, update(t, k = 1) { ps.forEach((q, i) => { const u = (t * .75 + q.f) % 1; q.visible = k > .02 && i / n < k; q.position.x = q.x + Math.sin(t * 1.3 + i) * .04; q.position.y = lerp(top, piso, u); q.rotation.z = i % 2 ? 0 : t * 1.5 + i; q.scale.setScalar(u > .93 ? Math.max(.001, (1 - u) / .07) : 1); }); } }; };
  // corte del cielo: nube arriba, capas de aire y techitos nevados abajo
  const columna = (calor) => { cielo();
    const ca = PM.capasAire([0, 1.2, -.6], { n: 3, w: 3.6, alto: 2.0, frio: 0x9fd6ff, calor: calor ? 0xffa45c : 0xbfe4ff });
    const nu = PM.nubeCobija([-.25, 2.42, .1], { s: .85, color: 0xf6f9ff }); nu.cobija.visible = false;
    casitas(-.42, -.3, .62);
    PM.pz(F.rect(30, 6, 0), 0xdfe6ee, [0, -3.42, -.35], null, { tinta: false, papel: false });
    PM.pz(F.rect(30, .07, 0), 0xffffff, [0, -.42, -.34], null, { tinta: false, papel: false });
    return { ca, nu }; };
  const Ls = [.53, 1.2, 1.87];           // centros de las capas (abajo → arriba)
  const xs = [-.95, -.5, -.05, .42];

  // ---------- 1 · gancho: saca la mano y le cae un copo medio derretido… ¡chof! ----------
  escena('gancho', {
    setup() { calle();
      this.p = prota([.55, .02, .4], .8, { mira: -1 });
      this.mano = group([0, -.52, .1], this.p.brazos[0]);
      this.cg = PM.copoChibi([0, 3, .9], { s: 1.0, k: .5 });
      this.gs = [0, 1, 2, 3, 4].map(i => PM.pz(F.gota(.12), 0x9fdcff, [0, -5, .95], null, { tinta: .008, papel: false }));
      this.m = mezcla(9, -1.4, 1.4, 3.2, .05, -.2);
      this.L = cartel([-.42, 2.3, 1.2], '¿AGUANIEVE?', AZ, '#1f5fbf', 1.5, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ta = c.w('aguanieve') - .15, tn = c.w('nieve?') - .1, tc = .95;
      this.m.update(t, 1);
      A.parpadea(p, t, .4); respira(p, t); p.buf.mece(t);
      const br = p.brazos[0], ab = ease(cl((t - .05) / .35)); br.rotation.z = br.r0 - lerp(.1, 1.35, ab) + (t > tc ? Math.exp(-(t - tc) * 6) * .25 * Math.sin((t - tc) * 30) : 0);
      p.updateMatrixWorld(true); this.mano.getWorldPosition(V);
      const q = cl((t - .15) / (tc - .15)), cg = this.cg;
      cg.visible = t < tc + .05; cg.position.set(lerp(V.x - .1, V.x, q), lerp(3.0, V.y + .12, q * q), .9); cg.rotation.z = Math.sin(t * 5) * .2;
      cg.cara(q > .6 ? 'abierta' : 'feliz'); A.parpadea(cg, t, .3); cg.suda(t, .8);
      this.gs.forEach((g, i) => { const u = cl((t - tc) / .45), a = -.4 + i * .45 + Math.PI / 2 - 1; g.visible = t > tc && u < 1;
        g.position.set(V.x + Math.cos(a + .8) * u * .45, V.y + .1 + Math.sin(a + .8) * u * .35 - u * u * .3, .95); g.scale.setScalar(Math.max(.001, 1 - u * .6)); });
      if (t > tc) c.ev('pop', tc, .5);
      const sor = ease(cl((t - tc) / .25)); p.boca(t > tc ? 'abierta' : 'feliz'); A.preocupa(p, sor * .85);
      if (t > tc) A.ladea(p, .3 * sor, 1); else habla(p, t);
      this.L.scale.setScalar(pop(t, ta)); meneo(this.L, t); if (t > ta) c.ev('pop', ta, .35);
      c.ev('whoosh', .15, .35);
      const zm = ease(cl((t - tc + .2) / .6)); cam([lerp(0, .05, zm), lerp(1.2, 1.3, zm), lerp(lerp(10.4, 10.1, ease(cl(lt / 1))), 9.5, zm)], [lerp(0, .05, zm), lerp(1.15, 1.25, zm), 0], 34);
      rotulo('¿Aguanieve', 'y no nieve?', lt - .05, RY);
    }
  });

  // ---------- 2 · bajo cero: los copos nacen en la nube y bajan por capas todas frías: llega nieve ----------
  escena('bajo-cero', {
    setup() { const k = this.k = columna(false);
      this.cs = xs.map((x, i) => { const q = PM.copoChibi([x, 2.2, .45], { s: 1.0 }); q.f = i * .27; return q; });
      this.T = Ls.map((y, i) => cartel([1.05, y, 1.1], ['−2 °C', '−5 °C', '−8 °C'][i], AZ, '#1f5fbf', .68, .34));
      this.B = cartel([-.2, 1.98, 1.25], 'BAJO CERO', AZ, '#1f5fbf', 1.3, .4);
      this.N = cartel([-.2, .45, 1.25], '¡NIEVE!', VE, '#167a68', 1.0, .42); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nube') - .2, tz = c.w('cero') - .15, tv = c.w('nieve.') - .15;
      const k = this.k; k.ca.update(t, .5); A.parpadea(k.nu, t, .6); k.nu.cara(t < tv + .3 ? 'abierta' : 'feliz'); k.nu.position.y = 2.42 + Math.sin(t * 2) * .02;
      this.cs.forEach((q, i) => { const t0 = tn + i * .18, u = ((Math.max(0, t - t0) * .42) + q.f) % 1, nace = pop(t, t0, .3);
        q.visible = t > t0; q.position.x = xs[i] + Math.sin(t * 1.8 + i) * .06; q.position.y = lerp(2.2, -.2, u);
        q.scale.setScalar(Math.min(nace, u > .9 ? Math.max(.001, (1 - u) / .1) : 1)); q.rotation.z = Math.sin(t * 2 + i) * .25;
        A.parpadea(q, t, i * .7); q.cara(i % 2 ? 'feliz' : (t > tv ? 'abierta' : 'feliz')); q.derrite(0); });
      this.T.forEach((L, i) => { L.scale.setScalar(pop(t, tz - .25 + (2 - i) * .12)); meneo(L, t, i); });
      this.B.scale.setScalar(t < tv ? pop(t, tz) : .001); meneo(this.B, t);
      this.N.scale.setScalar(pop(t, tv)); meneo(this.N, t, 2);
      if (t > tn) c.ev('pop', tn, .3); if (t > tz) c.ev('ding', tz, .3); if (t > tv) c.ev('pop', tv, .4);
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Si todo está bajo cero', 'llega nieve', lt - .05, RY);
    }
  });

  // ---------- 3 · capa tibia: en medio hay aire calientito y los copos se derriten a medias ----------
  escena('capa-tibia', {
    setup() { const k = this.k = columna(true);
      k.ca.fs[1].scale.x = .001;            // la capa tibia entra al decir "calientito"
      this.cs = xs.map((x, i) => { const q = PM.copoChibi([x, 2.2, .45], { s: 1.0 }); q.f = i * .25; return q; });
      this.T = Ls.map((y, i) => cartel([1.05, y, 1.1], ['−3 °C', '−5 °C', '−8 °C'][i], AZ, '#1f5fbf', .68, .34));
      this.Tc = cartel([1.05, Ls[1], 1.12], '+3 °C', NA, '#b85a00', .68, .34);
      this.te = PM.termometro([-1.18, Ls[1] - .3, .9], { h: .62, color: 0xff4d5e, copo: false }); this.te.scale.setScalar(.8);
      this.C = cartel([-.15, 1.98, 1.25], 'AIRE TIBIO', NA, '#b85a00', 1.3, .4);
      this.D = cartel([-.15, .3, 1.25], '¡A MEDIAS!', RO, '#c62828', 1.25, .42); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('pero') , tk = c.w('calientito') - .3, td = c.w('derriten') - .15, tm = c.w('medias') - .15;
      const k = this.k, cal = ease(cl((t - tk) / .5)); k.ca.update(t, .5); k.ca.fs[1].scale.x = Math.max(.001, cal);
      A.parpadea(k.nu, t, 1.3); k.nu.cara('feliz'); k.nu.position.y = 2.42 + Math.sin(t * 2) * .02;
      const yt = Ls[1] + .33, yb = Ls[1] - .33;
      this.cs.forEach((q, i) => { const u = ((t * .42) + q.f) % 1, y = lerp(2.2, -.2, u);
        q.visible = true; q.position.x = xs[i] + Math.sin(t * 1.8 + i) * .06; q.position.y = y;
        q.scale.setScalar(u > .9 ? Math.max(.001, (1 - u) / .1) : (u < .05 ? Math.max(.001, u / .05) : 1)); q.rotation.z = Math.sin(t * 2 + i) * .2;
        const m = cl((yt - y) / (yt - yb)) * .5 * cal; q.derrite(m); q.suda(t + i * .3, y < yt && y > yb - .1 ? cal : 0);
        A.parpadea(q, t, i * .7); q.cara(m > .05 ? (y > yb ? 'preocupa' : 'abierta') : 'feliz'); A.preocupa(q, y < yt && y > yb ? cal : 0); });
      this.T.forEach((L, i) => { L.scale.setScalar(i === 1 ? Math.max(.001, 1 - cal) : 1); meneo(L, t, i); });
      this.Tc.scale.setScalar(pop(t, tk)); meneo(this.Tc, t, 3);
      this.te.nivel(lerp(.2, .85, cal)); this.te.scale.setScalar(.8 * Math.max(.001, pop(t, tk)));
      this.C.scale.setScalar(t < tm ? pop(t, tk + .1) : .001); meneo(this.C, t);
      this.D.scale.setScalar(pop(t, tm)); meneo(this.D, t, 2);
      if (t > tk) c.ev('whoosh', tk, .35); if (t > tk + .1) c.ev('pop', tk + .1, .3); if (t > tm) c.ev('pop', tm, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('Con una capa tibia', 'se derriten a medias', lt - .05, RY);
    }
  });

  // ---------- 4 · al suelo llega una mezcla de agua y hielitos: aguanieve ----------
  escena('mezcla', {
    setup() { calle();
      this.p = prota([-.85, .02, .4], .76, { mira: 1 });
      this.mano = group([0, -.52, .1], this.p.brazos[1]);
      this.ch = PM.pz(F.elipse(.62, .13), 0x8fcdf5, [.45, .07, .55], null, { tinta: .012, papel: .03 });
      PM.det(F.elipse(.42, .06), 0xbfe6ff, [-.06, .02, .014], this.ch);
      this.hi = [[-.3, .01], [-.05, -.03], [.2, .02], [.38, -.01], [.05, .04]].map(([x, y], i) => { const q = PM.copoChibi([x, y, .03], { s: .22, cara: false, k: 0 }, this.ch); q.rotation.z = i; return q; });
      this.m = mezcla(14, -.35, 1.35, 3.0, .08, .35);
      this.hero = PM.copoChibi([.45, 2.6, .8], { s: .7, k: .5 });
      this.A1 = cartel([.05, 2.25, 1.2], 'AGUA', AZ, '#1f5fbf', .82, .4);
      this.A2 = cartel([.95, 2.25, 1.2], '+ HIELO', MO, '#3f2a99', 1.0, .4);
      this.G = cartel([.45, 1.6, 1.25], 'AGUANIEVE', VE, '#167a68', 1.5, .46); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ts = c.w('suelo') - .15, tg = c.w('agua') - .12, th = c.w('hielitos') - .12, tv = c.w('aguanieve') - .15;
      this.m.update(t, cl((t + .3) / .8));
      A.parpadea(p, t, .9); respira(p, t); p.buf.mece(t);
      const br = p.brazos[1]; br.rotation.z = br.r0 + lerp(.1, 1.3, ease(cl(t / .4))) + Math.sin(t * 3) * .04;      // mano afuera, palma al cielo
      p.boca(t < tv + .3 ? 'abierta' : 'feliz'); if (t < tv + .3) habla(p, t); A.preocupa(p, t < tv ? .35 : 0); A.ladea(p, t > tv ? .2 : 0, 1);
      const hq = cl((t - ts) / .9), hero = this.hero; hero.visible = hq < 1; hero.position.y = lerp(2.6, .12, hq * hq); hero.position.x = .45 + Math.sin(t * 4) * .05;
      A.parpadea(hero, t, .2); hero.cara(hq > .5 ? 'abierta' : 'feliz'); hero.suda(t, .7); hero.rotation.z = Math.sin(t * 5) * .15;
      if (hq >= 1) c.ev('pop', ts + .9, .45);
      const sp = ease(cl((t - ts - .9) / .3)); this.ch.scale.set(1 + .08 * sp * Math.exp(-(t - ts - .9) * 3), 1, 1);
      this.hi.forEach((q, i) => { q.position.y = [.01, -.03, .02, -.01, .04][i] + Math.sin(t * 3 + i) * .012; });
      this.A1.scale.setScalar(t < tv ? pop(t, tg) : .001); meneo(this.A1, t);
      this.A2.scale.setScalar(t < tv ? pop(t, th) : .001); meneo(this.A2, t, 1);
      this.G.scale.setScalar(pop(t, tv)); meneo(this.G, t, 2);
      if (t > tg) c.ev('pop', tg, .3); if (t > th) c.ev('pop', th, .3); if (t > tv) c.ev('ding', tv, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Agua + hielitos', '= aguanieve', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿en tu ciudad ya cayó aguanieve, sí o no? ----------
  escena('remate', {
    setup() { calle();
      this.m = mezcla(8, -1.4, 1.4, 3.2, .05, -.3);
      this.p = prota([.05, .02, .4], .76);
      this.ls = [[0, 'SÍ, YA\nCAYÓ', AZ, '#1f5fbf'], [1, 'NO,\nNUNCA', NA, '#b85a00']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.05, h: .56, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('sí') - .2, tb = c.w('no?') - .25;
      this.m.update(t, 1);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02; this.p.buf.mece(t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 2.15, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y en tu ciudad?', '¿ya cayó aguanieve?', lt - .05, RY);
    }
  });
  P.cierre();
}
