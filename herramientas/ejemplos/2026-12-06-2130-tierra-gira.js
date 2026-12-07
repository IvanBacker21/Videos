// Short 6-dic 21:30 (LARGO ~37 s) · CARTULINA CHIBI · ¿Por qué no sientes que la Tierra gira?
// En la CDMX la superficie va a ~1,575 km/h, pero a velocidad constante (sin aceleración) no se siente, como en un avión; el aire gira con
// nosotros; además vamos alrededor del Sol a ~107,000 km/h. Sorpresa: las mareas de la Luna frenan a la Tierra (~1.8 ms por siglo).
// Mito: el remolino del lavabo depende de la forma del lavabo, no del giro de la Tierra (Coriolis).
// Fuentes: Live Science, EarthSky, Scientific American, CORDIS, Snopes, HowStuffWorks. Pieza nueva: PM.velocimetro.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-06-2130-tierra-gira.json OUT ../ejemplos/2026-12-06-2130-tierra-gira.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, blob } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5, ESP = 0x232a63;
  const amb = c => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const dia = () => { amb(CIELO); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const espacio = () => { amb(ESP); const n = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.4, radio: 6 }); return n; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  const brazo = (p, i, k, t, amp = .04) => { const br = p.brazos[i], s = i ? 1 : -1; br.rotation.z = br.r0 + s * k + Math.sin(t * 3 + i) * amp; return br; };
  // pajarito de cartulina de perfil (mira a +x) que aletea
  const pajaro = (pos, col = 0xff8a3d) => { const g = group(pos);
    PM.pz(F.elipse(.13, .09), col, [0, 0, 0], g, { tinta: .012, papel: .035 });
    PM.det(F.circ(.022), 0x1f1b2e, [.07, .03, .016], g); PM.det(F.poly([[.12, .01], [.19, -.01], [.12, -.03]]), 0xffc83d, [0, 0, .014], g);
    g.ala = group([-.02, .02, .03], g); PM.pz(F.elipse(.09, .045), 0xffb36b, [-.04, .03, 0], g.ala, { tinta: .01, papel: .02 });
    g.update = t => { g.ala.rotation.z = Math.sin(t * 14) * .6; }; return g; };
  // nube sencilla con carita (nubeCobija sin cobija)
  const nube = (pos, s = .7) => { const n = PM.nubeCobija(pos, { s }); n.cobija.visible = false; return n; };
  // "cuerda" de cartulina entre dos puntos (rectángulo girado)
  const cuerda = (col = 0xfff0b8) => { const g = group([0, 0, -.05]); g.b = PM.det(F.rect(1, .035, .01), col, [0, 0, 0], g);
    g.une = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1]; g.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -.05); g.rotation.z = Math.atan2(dy, dx); g.b.scale.x = Math.hypot(dx, dy); }; return g; };

  // ---------- 1 · gancho: velocímetro a tope y el chibi tomando su café, tan tranquilo ----------
  escena('gancho', {
    setup() { dia();
      this.v = PM.velocimetro([-.68, 1.25, .5], { r: .7, texto: ' ' }); this.v.le.visible = false;
      this.kmh = PM.letrero([-.68, .25, .9], '+1,500 km/h', { w: 1.3, h: .4, hilos: false, color: 0xffffff, borde: 0x3d6bff, tinta: '#1f3d8f' });
      this.p = PM.chibi([.72, .02, .45], { logo: true, boca: 'feliz', mira: -1, escala: .72 });
      this.ta = PM.taza([0, -.6, .12], this.p.brazos[1], { color: 0xc8693a, liquido: 0x6b3a1e }); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('mil') - .1, th = c.w('hora') - .1, tn = c.w('nada') - .1;
      A.parpadea(this.p, t + .35, .3); respira(this.p, t);
      this.v.scale.setScalar(pop(t, .02, .35));
      const kv = eout(cl((t - tm) / .9)); this.v.aguja(.05 + .93 * kv, t, cl((t - tm - .8) / .3));
      this.kmh.scale.setScalar(pop(t, th, .3)); this.kmh.rotation.z = Math.sin(t * 3) * .03;
      // toma café: sube la taza tantito y la regresa
      const sorbo = Math.max(0, Math.sin(cl((t - tn) / 1.2) * Math.PI));
      const br = brazo(this.p, 1, .35 + .55 * sorbo, t, .02); this.ta.rotation.z = -br.rotation.z + .2 * sorbo; this.ta.humea(t, 1);
      A.ladea(this.p, .1 + .08 * Math.sin(t * 2), -1);
      this.p.boca(t < tn ? 'abierta' : 'feliz'); if (t < tn) habla(this.p, t);
      if (t > .02) c.ev('pop', .02, .4); if (t > tm) c.ev('whoosh', tm, .5); if (t > th) c.ev('ding', th, .4);
      CAM(lt, .3);
      if (t > tn) etiqueta('¡Y NI LO SIENTES!', [0, 2.5, 1.3], lt - tn, 46, '#ff6b7a', true);
      rotulo('Vas a más de 1,500 km/h', 'y no sientes nada', lt - .05, RY);
    }
  });

  // ---------- 2 · desde el espacio: la Tierra gira parejita con el chibi encima ----------
  escena('giro', {
    setup() { this.n = espacio();
      this.T = group([0, 1.3, 0]);
      this.ti = PM.tierra([0, 0, 0], .82, { cara: false }); this.T.add(this.ti);
      this.mx = PM.marca([0, .82, .08], true, .01); this.T.add(this.mx); this.mx.visible = false;
      this.p = PM.chibi([0, .78, .12], { logo: true, boca: 'feliz', mira: 0, escala: .3 }); this.T.add(this.p);
      this.fl = [0, 1, 2].map(i => { const f = PM.flechaAire([0, 0, .2], null, .9); f.color(0xffc83d); f.a = i * 2.09; return f; }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('Ciudad') - .1, tp = c.w('parejita') - .1, tf = c.w('frenar') - .1;
      this.n.update(t); A.parpadea(this.p, t + .6, .3);
      this.T.scale.setScalar(pop(t, .02, .4));
      this.T.rotation.z = t * .55;
      // flechitas que dan vuelta alrededor (giro parejo)
      this.fl.forEach(f => { const a = f.a + t * .55 + Math.PI / 2; f.position.set(Math.cos(a) * 1.18, 1.3 + Math.sin(a) * 1.18, .2); f.rotation.z = a + Math.PI / 2; f.scale.setScalar(.9 * pop(t, tp, .3)); });
      this.p.boca(t > tc && t < tf ? 'abierta' : 'feliz'); brazo(this.p, 1, t > tc ? 1.7 : .2, t);
      if (t > .02) c.ev('whoosh', .02, .4); if (t > tc) c.ev('pop', tc, .4); if (t > tp) c.ev('ding', tp, .4);
      CAM(lt, .2);
      if (t > tf) etiqueta('¡SIN FRENAR!', [0, 2.5, 1.3], lt - tf, 50, '#ffc83d', true);
      else if (t > tp) etiqueta('GIRA PAREJITO', [0, 2.5, 1.3], lt - tp, 48, '#ffffff', true);
      else if (t > tc) etiqueta('CDMX', [0, 2.5, 1.3], lt - tc, 50, '#7fd8ff', true);
      rotulo('La Tierra gira parejita', 'y sin frenar', lt - .05, RY);
    }
  });

  // ---------- 3 · en el avión: a velocidad pareja el refresco ni se mueve ----------
  escena('avion', {
    setup() { amb(0xeef0f5); this.c = PM.avionCabina({ ventanas: [-1.05, 1.05] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.4, radio: 6 });
      this.as = this.c.asiento(-.35, { color: 0x3d6bff });
      this.p = this.as.sienta(PM.chibi([0, 0, 0], { logo: true, boca: 'abierta', mira: 1, escala: .62 }));
      this.me = group([.78, 0, .95]);
      PM.pz(F.rect(.72, .07, .04), 0xc9ced8, [0, .78, 0], this.me, { tinta: .012, papel: .04 });
      PM.pz(F.rect(.06, .78, .02), 0x8a92a4, [0, .39, -.05], this.me, { tinta: .01, papel: false });
      this.va = PM.vasoHielos([0, .82, .04], { w: .3, h: .44, liquido: 0x6e3418, n: 2 }, this.me); this.va.llena(.75); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('velocidad') - .1, tr = c.w('refresco') - .1, tn = c.w('mueve') - .1;
      this.c.update(t, 3); A.parpadea(this.p, t + .2, .3);
      this.me.scale.setScalar(pop(t, .05, .35));
      brazo(this.p, 1, t > tr ? 1.15 : .15, t);
      A.ladea(this.p, t > tn ? .2 : .05, 1); this.p.boca(t > tn + .5 ? 'feliz' : 'abierta'); if (t < tn + .5) habla(this.p, t);
      if (t > .05) c.ev('whoosh', .05, .3); if (t > tv) c.ev('pop', tv, .3); if (t > tn) c.ev('ding', tn, .4);
      CAM(lt, .25);
      if (t > tn) etiqueta('¡NI SE MUEVE!', [.35, 2.5, 1.3], lt - tn, 50, '#ff6b7a', true);
      else if (t > tv) etiqueta('VELOCIDAD PAREJA', [.2, 2.5, 1.3], lt - tv, 44, '#3d6bff', true);
      rotulo('Como en el avión:', 'parejo no se siente', lt - .05, RY);
    }
  });

  // ---------- 4 · el aire gira contigo: nubes y pajaritos van al mismo paso, sin ventarrón ----------
  escena('aire', {
    setup() { dia();
      this.p = PM.chibi([-.55, .02, .45], { logo: true, boca: 'abierta', mira: 1, escala: .62 });
      this.nu = [nube([-.95, 2.05, -.4], .55), nube([.85, 1.75, -.4], .5)];
      this.pa = [pajaro([.55, 1.25, .3]), pajaro([.95, 1.05, .2], 0x2ec4d6)];
      this.fl = [0, 1, 2, 3].map(i => { const f = PM.flechaAire([0, 0, .6], null, 1.1); f.color(0x7fd8ff); f.i = i; return f; });
      this.vt = group([.72, .45, .7]); PM.letrero([0, 0, 0], 'VENTARRÓN', { w: .95, h: .3, hilos: false, color: 0xffffff, borde: 0x7fa0c0, tinta: '#3a4a66' }, this.vt);
      this.vt.x = PM.marca([.44, .15, .08], false, .5, this.vt); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('aire') - .1, tv = c.w('ventarrón') - .1;
      A.parpadea(this.p, t + .9, .3); respira(this.p, t);
      // todos avanzan juntos, suavecito (mismo paso)
      const dx = Math.sin(t * 1.2) * .06;
      this.nu.forEach((n, i) => { n.position.x = (i ? .85 : -.95) + dx; n.update && n.update(t); A.parpadea(n, t + i, .3); });
      this.pa.forEach((q, i) => { q.update(t + i); q.position.x = (i ? .95 : .55) + dx; q.position.y = (i ? 1.05 : 1.25) + Math.sin(t * 3 + i) * .05; });
      this.fl.forEach(f => { const a = t * 1.6 + f.i * Math.PI / 2; f.position.set(-.55 + Math.cos(a) * .72, 1.0 + Math.sin(a) * .95, .6 + Math.sin(a) * .1); f.rotation.z = a + Math.PI / 2; f.scale.setScalar(1.1 * pop(t, ta + f.i * .08, .3)); });
      this.vt.scale.setScalar(pop(t, tv, .3)); this.vt.x.scale.setScalar(.5 * pop(t, tv + .25, .3)); this.vt.rotation.z = Math.sin(t * 3) * .04;
      brazo(this.p, 0, t > ta ? .9 : .15, t, .06); brazo(this.p, 1, t > ta ? .9 : .15, t, .06);
      this.p.boca(t > tv + .6 ? 'feliz' : 'abierta'); if (t < tv + .6) habla(this.p, t);
      if (t > ta) c.ev('whoosh', ta, .4); if (t > tv) c.ev('pop', tv, .4); if (t > tv + .25) c.ev('impact', tv + .25, .3);
      CAM(lt, .25);
      if (t > ta) etiqueta('EL AIRE VA CONTIGO', [0, 2.5, 1.3], lt - ta, 42, '#3d6bff', true);
      rotulo('El aire gira contigo:', 'no hay ventarrón', lt - .05, RY);
    }
  });

  // ---------- 5 · además: la Tierra le da la vuelta al Sol rapidísimo ----------
  escena('sol', {
    setup() { this.n = espacio();
      this.so = PM.astro([0, 1.3, -.2], .42, 0xffd23d, { rayos: true, expr: 'feliz' });
      this.pts = Array.from({ length: 30 }, (_, i) => { const a = i / 30 * Math.PI * 2; return sinSombra(PM.det(F.circ(.025), 0x8fd3ff, [Math.cos(a) * 1.15, 1.3 + Math.sin(a) * .72, -.3], null)); });
      this.ti = PM.tierra([0, 0, 0], .2, { cara: true });
      this.es = [1, 2, 3, 4].map(i => sinSombra(PM.det(F.circ(.07 - i * .012), 0xbfe3ff, [0, 0, 0], null))); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('Sol') - .1, tc = c.w('cien') - .1;
      this.n.update(t); A.parpadea(this.so, t + .4, .3); this.so.rayos.rotation.z = t * .4;
      this.so.scale.setScalar(pop(t, .02, .4)); this.so.cara(t > tc ? 'abierta' : 'feliz');
      const kp = cl((t - .1) / .5); this.pts.forEach((q, i) => q.scale.setScalar(Math.max(.001, cl(kp * 30 - i))));
      // la Tierra recorre la órbita; más rápido desde "cien mil"
      const ang = (k => -Math.PI / 2 + k)(t * .9 + Math.max(0, t - tc) * 1.2), pos = a => [Math.cos(a) * 1.15, 1.3 + Math.sin(a) * .72];
      const [x, y] = pos(ang); this.ti.position.set(x, y, Math.sin(ang) < 0 ? .3 : -.5); this.ti.scale.setScalar(pop(t, .2, .35)); A.parpadea(this.ti, t + .9, .3);
      this.ti.cara(t > tc ? 'abierta' : 'feliz');
      this.es.forEach((e, i) => { const [ex, ey] = pos(ang - (i + 1) * .16); e.position.set(ex, ey, this.ti.position.z - .02); e.visible = t > tc; });
      if (t > .02) c.ev('pop', .02, .4); if (t > ts) c.ev('ding', ts, .4); if (t > tc) c.ev('whoosh', tc, .5);
      CAM(lt, .2);
      if (t > tc) etiqueta('¡+100,000 km/h!', [0, 2.5, 1.3], lt - tc, 48, '#ffc83d', true);
      rotulo('Y le damos la vuelta', 'al Sol rapidísimo', lt - .05, RY);
    }
  });

  // ---------- 6 · sorpresa: la Luna jala las mareas y frena a la Tierra; el día dura un pelito más ----------
  escena('sorpresa', {
    setup() { this.n = espacio();
      this.bu = sinSombra(PM.det(F.elipse(.82, .64), 0x8fd3ff, [-.45, 1.35, -.08], null));
      this.ti = PM.tierra([-.45, 1.35, 0], .58, { cara: true });
      this.lu = PM.luna([.98, 1.85, .1], .27, { cara: true, halo: false });
      this.cu = cuerda(0xfff0b8);
      this.le = PM.letrero([.2, .38, .9], 'EL DÍA: + UN PELITO', { w: 1.35, h: .34, hilos: false, color: 0xffffff, borde: 0xff8a3d, tinta: '#8a3a10' });
      this.p = PM.chibi([1.1, .02, .45], { logo: true, boca: 'abierta', mira: -1, escala: .42 }); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frenando') - .1, tl = c.w('Luna') - .1, tj = c.w('jalan') - .1, tsi = c.w('siglo') - .1, tpe = c.w('pelito') - .1;
      this.n.update(t); A.parpadea(this.ti, t + .3, .3); A.parpadea(this.p, t + .8, .3); respira(this.p, t);
      this.ti.scale.setScalar(pop(t, .02, .4));
      // giro de los continentes: rápido y luego se va frenando
      const v0 = 2.2, v1 = .7, kf = cl((t - tf) / 1.5), ang = t < tf ? t * v0 : tf * v0 + (t - tf) * lerp(v0, v1, kf * .5) ; this.ti.mapa.rotation.z = ang;
      this.ti.cara(t > tf ? 'abierta' : 'feliz');
      // la Luna aparece y jala la marea (abultamiento azul hacia ella)
      this.lu.scale.setScalar(pop(t, tl, .35)); A.parpadea(this.lu, t + 1.1, .3); this.lu.cara(t > tj ? 'abierta' : 'feliz');
      const kj = ease(cl((t - tj) / .5)), tir = Math.sin(t * 5) * .03 * kj;
      const dir = Math.atan2(1.85 - 1.35, .98 + .45);
      this.bu.rotation.z = dir; this.bu.scale.set(Math.max(.001, lerp(.72, 1.0 + tir, kj) * pop(t, .02, .4)), Math.max(.001, .9 * pop(t, .02, .4)), 1);
      this.cu.visible = kj > .02; this.cu.une([-.45 + Math.cos(dir) * .8, 1.35 + Math.sin(dir) * .8], [.98 - Math.cos(dir) * .2, 1.85 - Math.sin(dir) * .2]);
      this.lu.position.x = .98 - tir * .6;
      this.le.scale.setScalar(pop(t, tsi, .35)); this.le.rotation.z = Math.sin(t * 3) * .04;
      A.preocupa(this.p, t > tf ? .6 : .1); A.ladea(this.p, t > tpe ? .2 : 0, -1);
      this.p.boca(t > tpe + .5 ? 'feliz' : 'abierta'); if (t < tpe + .5) habla(this.p, t);
      if (t > .02) c.ev('ding', .02, .4); if (t > tf) c.ev('impact', tf, .4); if (t > tl) c.ev('pop', tl, .4); if (t > tj) c.ev('whoosh', tj, .5); if (t > tsi) c.ev('pop', tsi, .4);
      CAM(lt, .25);
      if (t > tj) etiqueta('LA LUNA JALA LAS MAREAS', [-.1, 2.5, 1.3], lt - tj, 38, '#fff0b8', true);
      else if (t > tf) etiqueta('¡SE ESTÁ FRENANDO!', [-.1, 2.5, 1.3], lt - tf, 46, '#ff6b7a', true);
      rotulo(t < tj ? 'Sorpresa: la Tierra' : 'Cada siglo el día', t < tj ? 'se está frenando' : 'dura un pelito más', lt - .05, RY);
    }
  });

  // ---------- 7 · mito: el remolino del lavabo depende de la forma del lavabo ----------
  escena('mito', {
    setup() { dia();
      const L = this.L = group([-.35, 0, .3]);
      PM.pz(F.rect(.34, .95, .05), 0xf4f6fa, [0, .48, -.1], L, { tinta: .016, papel: .05 });                              // pedestal
      PM.pz(blob([[-.75, 1.25], [.75, 1.25], [.62, 1.0], [.35, .9], [-.35, .9], [-.62, 1.0]]), 0xf4f6fa, [0, 0, 0], L, { tinta: .018, papel: .06 });   // taza del lavabo
      PM.det(F.elipse(.72, .16), 0xdfe6ee, [0, 1.26, .02], L);
      this.ag = PM.det(F.elipse(.6, .12), 0x6fc3ff, [0, 1.25, .04], L);
      this.rem = group([0, 1.25, .06], L); this.rem.scale.y = .2;
      this.rem.arcos = [.42, .3, .18, .08].map((r, i) => PM.det(F.arco(r, .035, i * 1.3, i * 1.3 + Math.PI * 1.25), 0xffffff, [0, 0, .002 * i], this.rem));
      PM.pz(F.rect(.1, .32, .04), 0xb8c2d0, [0, 1.42, -.08], L, { tinta: .012, papel: .03 });                               // llave
      PM.pz(F.rect(.3, .08, .04), 0xb8c2d0, [.1, 1.58, -.06], L, { tinta: .012, papel: .03 });
      this.ti = PM.tierra([-1.0, 2.05, .8], .22, { cara: true }); this.tx = PM.marca([-.82, 1.9, .95], false, .55);
      this.ok = PM.marca([.15, .72, .9], true, .6);
      this.fl = PM.flechaAire([.55, 1.0, .9], null, 1.5); this.fl.color(0xff8a3d); this.fl.rotation.z = Math.PI;
      this.p = PM.chibi([1.02, .02, .45], { logo: true, boca: 'abierta', mira: -1, escala: .55 }); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('mito') - .1, tt = c.w('Tierra') - .1, tf = c.w('forma') - .1;
      A.parpadea(this.p, t + .3, .3); respira(this.p, t);
      this.L.scale.setScalar(pop(t, .02, .4));
      this.rem.rotation.z = t * 3.5; this.rem.arcos.forEach((a, i) => { a.rotation.z = t * (1 + i * .6); });
      this.ti.scale.setScalar(pop(t, tt, .3)); A.parpadea(this.ti, t + .5, .3); this.ti.cara(t > tt + .3 ? 'triste' : 'abierta');
      this.tx.scale.setScalar(.55 * pop(t, tt + .3, .3));
      this.fl.scale.setScalar(1.5 * pop(t, tf, .3)); this.fl.position.x = .55 + Math.sin(t * 6) * .04;
      this.ok.scale.setScalar(.6 * pop(t, tf + .35, .3));
      brazo(this.p, 0, t > tf ? 1.3 : .2, t);
      A.ladea(this.p, t > tt ? .2 : 0, -1); this.p.boca(t > tf + .8 ? 'feliz' : 'abierta'); if (t < tf + .8) habla(this.p, t);
      if (t > .02) c.ev('whoosh', .02, .4); if (t > tt + .3) c.ev('impact', tt + .3, .4); if (t > tf) c.ev('pop', tf, .4); if (t > tf + .35) c.ev('ding', tf + .35, .4);
      CAM(lt, .25);
      if (t > tf) etiqueta('¡LA FORMA DEL LAVABO!', [0, 2.5, 1.3], lt - tf, 42, '#ff8a3d', true);
      else if (t > tm) etiqueta('MITO', [.2, 2.5, 1.3], lt - tm, 50, '#ff6b7a', true);
      rotulo('Mito: el remolino', 'no es por la Tierra', lt - .05, RY);
    }
  });

  // ---------- 8 · remate A o B: si el día durara una hora más… ¿dormir o hacer cosas? ----------
  escena('remate', {
    setup() { dia();
      this.p = PM.chibi([0, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'DORMIR', 0x7b5cff, '#4a2fb0'], [1, 'HACER COSAS', 0xff8a3d, '#a0461a']].map(([i, a, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], a, { w: 1.2, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        h.ic = i ? PM.astro([0, .5, .03], .17, 0xffd23d, { rayos: true, expr: 'feliz' }) : PM.luna([0, .5, .03], .17, { cara: true, halo: false, expr: 'feliz' });
        L.add(h.ic); return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('dormirías') - .25, tb = c.w('harías') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; h.ic.rotation.z = Math.sin(t * 4 + i) * .1; A.parpadea(h.ic, t + i * .7, .3); });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < tb + .5) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Con una hora más,', '¿dormir o hacer cosas?', lt - .05, RY);
    }
  });
  P.cierre();
}
