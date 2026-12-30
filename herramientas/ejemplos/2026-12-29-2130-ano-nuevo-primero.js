// Short 29-dic 21:30 (LARGO ~38 s + cierre) · CARTULINA CHIBI · ¿Quién recibe el Año Nuevo PRIMERO?
// Kiritimati (Kiribati, UTC+14) es de los primeros lugares en recibir el año; de los últimos habitados, Samoa Americana (UTC−11):
// unas veinticinco horas entre unos y otros. Samoa cruzó la línea de cambio de fecha en 2011 y se saltó el viernes 30 de diciembre
// (del jueves 29 pasó al sábado 31). En México: Quintana Roo va una hora adelante del centro; Baja California, dos atrás (invierno).
// Fuentes: National Geographic, EarthSky, UnoTV, DOF (Ley del Sistema de Horario, 28/10/2022).
// Piezas nuevas: PM.isla (islita con palmera y mar) y PM.gorroFiesta (gorrito de fiesta para chibis).
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, NOCHE = 0x1d2560;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, parent = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, parent);
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const alza = (p, i, k, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * k + Math.sin(t * 3 + f) * .04; };
  const mano = (p, i) => group([0, -.55, .12], p.brazos[i]);
  const cuarto = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const noche = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const e = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.3, radio: 6 }); return e; };
  // reloj de pared de cartulina: g.set(h, m) mueve las manecillas
  const reloj = (pos, r = .3, col = AZ, parent = null) => { const g = group(pos, parent);
    PM.pz(F.circ(r * 1.14), col, [0, 0, 0], g, { tinta: .014, papel: .05 }); PM.pz(F.circ(r), 0xffffff, [0, 0, .02], g, { tinta: .01, papel: .04 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; PM.det(F.rect(.022, i % 3 ? r * .1 : r * .18), 0x1f1b2e, [Math.sin(a) * r * .82, Math.cos(a) * r * .82, .03], g, -a); }
    const hh = group([0, 0, .04], g), mm = group([0, 0, .05], g);
    PM.det(F.rect(.045, r * .52), 0x1f1b2e, [0, r * .24, 0], hh); PM.det(F.rect(.03, r * .78), RO, [0, r * .37, 0], mm); PM.det(F.circ(.035), 0x1f1b2e, [0, 0, .06], g);
    g.set = (h, m) => { mm.rotation.z = -m / 60 * Math.PI * 2; hh.rotation.z = -(h % 12 + m / 60) / 12 * Math.PI * 2; }; g.set(12, 0); return g; };
  // copa de sidra (base en el origen, sube hacia +y)
  const copa = (pos, parent = null, s = 1) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.rect(.18, .03, .01), 0xe8f4ff, [0, 0, 0], g, { tinta: .008, papel: false }); PM.pz(F.rect(.03, .2, .01), 0xe8f4ff, [0, .1, 0], g, { tinta: .008, papel: false });
    PM.pz(F.poly([[-.11, .2], [.11, .2], [.13, .46], [-.13, .46]]), 0xe8f4ff, [0, 0, 0], g, { tinta: .01, papel: false });
    PM.det(F.poly([[-.1, .22], [.1, .22], [.115, .4], [-.115, .4]]), 0xffd35c, [0, 0, .012], g);
    for (const [x, y] of [[-.03, .3], [.04, .35], [0, .26]]) PM.det(F.circ(.012), 0xffffff, [x, y, .02], g); return g; };
  // flecha de cartulina que apunta hacia +x local
  const flecha = (pos, col, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.poly([[-.35, -.07], [.1, -.07], [.1, -.17], [.35, 0], [.1, .17], [.1, .07], [-.35, .07]]), col, [0, 0, 0], g, { tinta: .014, papel: .05 }); return g; };
  // chibi parado sobre la arena de una isla (coordenadas de la isla)
  const sobre = (is, x, z, o = {}) => { const ch = PM.chibi([x, is.suelo(x) - .06, z], { boca: 'feliz', ...o }); is.add(ch); return ch; };
  const solecito = (pos, r = .16, parent = null) => { const g = group(pos, parent);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; PM.det(F.rect(.05, r * .5), 0xffb02e, [Math.sin(a) * r * 1.45, Math.cos(a) * r * 1.45, -.01], g, -a); }
    PM.pz(F.circ(r), AM, [0, 0, 0], g, { tinta: .012, papel: .04 }); return g; };

  // ---------- 1 · gancho: cena del 31, reloj casi en 12; burbuja con una isla donde YA ES 1 DE ENERO ----------
  escena('gancho', {
    setup() { cuarto();
      this.r = reloj([-.95, 2.15, -.3], .28);
      this.p = prota([-.6, .02, .35], .64); PM.gorroFiesta(this.p, { color: AZ });
      this.co = copa([0, -.05, .05], mano(this.p, 1), 1.1);
      this.me = PM.mesaCena([0, 0, .8], { w: 3.0, alto: .5 });
      copa([.75, .5, .82], null, .9); copa([-1.15, .5, .82], null, .9);
      this.b = PM.burbujaCabeza([.55, 1.85, .9], { w: 1.7, h: 1.35, cola: [-.8, -.6] });
      const d = this.b.dentro;
      this.is = PM.isla([0, -.3, .02], { s: .4, w: 2.4, alto: .45, anchoMar: 2.9 }, d);
      this.ch = sobre(this.is, -.45, .1, { escala: .62, ropa: RO, boca: 'abierta' }); PM.gorroFiesta(this.ch, { color: AM });
      this.so = solecito([.5, .12, .01], .09, d);
      this.ya = cartel([0, .42, .06], 'YA ES 1 DE ENERO', VE, '#0d6b58', 1.4, .28, d);
      this.co2 = PM.confeti({ n: 18, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 }); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('brindes') - .15, td = c.w('doce') - .1, ti = c.w('isla') - .25, tc = c.w('casi');
      const p = this.p; A.parpadea(p, t, .9); respira(p, t); habla(p, t);
      // reloj: 11:59 → 12:00 en "doce"
      this.r.set(t < td ? 11 : 12, t < td ? 59 : 0); if (t > td) c.ev('ding', td, .3);
      const kb = ease(cl((t - tb) / .4)); alza(p, 1, lerp(.5, 2.5, kb) + (t > td ? Math.sin(t * 7) * .1 : 0), t); alza(p, 0, .35, t, 1);
      this.co.rotation.z = -(p.brazos[1].rotation.z) - .1;
      p.boca(t > ti + .5 ? 'abierta' : 'feliz'); if (t > ti + .5) A.preocupa(p, .5);
      this.co2.lluvia(t, cl((t - td) / .4)); if (t > td) c.ev('pop', td + .1, .3);
      // burbuja con la isla
      this.b.abre(cl((t - ti) / .6)); this.b.flota(t); if (t > ti) c.ev('whoosh', ti, .3);
      this.is.update(t); A.parpadea(this.ch, t, .4); this.ch.position.y = this.is.suelo(-.45) - .06 + Math.abs(Math.sin(t * 6)) * .05;
      alza(this.ch, 0, 2.5 + Math.sin(t * 7) * .2, t); alza(this.ch, 1, 2.5 + Math.sin(t * 7 + 1) * .2, t, 1);
      this.so.rotation.z = t * .5; this.ya.scale.setScalar(pop(t, tc - .1)); if (t > tc - .1) c.ev('pop', tc - .1, .3);
      cam([0, 1.2, lerp(10.8, 10.1, ease(cl(lt / 4.8)))], [0, 1.15, 0], 34);
      rotulo('¿Quién festeja PRIMERO?', 'algunos ya van en el día uno', lt - .05, RY);
    }
  });

  // ---------- 2 · Kiritimati de noche: fiesta en la isla con cohetes ----------
  escena('kiritimati', {
    setup() { noche(); this.lu = PM.luna([-1.05, 2.2, -1.5], .22, {});
      this.cs = [[-1.0, RO], [1.05, AM], [-.3, VE], [.55, MO]].map(([x, col], i) => PM.cohete([x, .35, -.6], { color: col, alto: 1.05 + (i % 2) * .25, oculto: true }));
      this.is = PM.isla([0, .35, 0], { w: 2.7, alto: .55, noche: true });
      this.ch = [[-.62, RO, AM, 0], [-.05, VE, RO, 1], [.32, MO, AZ, 2]].map(([x, ropa, gc, i]) => { const ch = sobre(this.is, x, .12 + i * .02, { escala: .42, ropa, boca: 'abierta' }); PM.gorroFiesta(ch, { color: gc }); return ch; });
      this.L = cartel([0, 2.26, .9], 'KIRITIMATI', AZ, '#1f4fbf', 1.3, .4); this.L.scale.setScalar(.001);
      this.L2 = cartel([0, -.3, .9], '¡DE LOS PRIMEROS!', VE, '#0d6b58', 1.55, .38); this.L2.scale.setScalar(.001);
      this.co = PM.confeti({ n: 20, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 }); },
    update(lt, c) {
      const t = tw(lt), tk = c.w('kiritimati') - .1, tp = c.w('primeros') - .15;
      this.is.update(t);
      this.cs.forEach((g, i) => { const t0 = .15 + i * .9; g.update(t, t0); if (t > t0) c.ev('whoosh', t0, .2); if (t > t0 + .7) c.ev('impact', t0 + .7, .25); });
      this.ch.forEach((ch, i) => { const x = ch.position.x; A.parpadea(ch, t, i * .9); ch.position.y = this.is.suelo(x) - .06 + Math.abs(Math.sin(t * 6 + i * 1.3)) * .06;
        alza(ch, 0, 2.3 + Math.sin(t * 7 + i) * .25, t, i); alza(ch, 1, 2.3 + Math.sin(t * 7 + i + 1.5) * .25, t, i + 1); ch.head.rotation.z = ch.head.r0 + Math.sin(t * 6 + i) * .08; });
      this.L.scale.setScalar(pop(t, tk)); this.L.rotation.z = Math.sin(t * 2.5) * .04; if (t > tk) c.ev('pop', tk, .3);
      this.L2.scale.setScalar(pop(t, tp)); if (t > tp) c.ev('ding', tp, .3);
      this.co.lluvia(t, 1);
      cam([0, 1.2, lerp(10.9, 10.1, ease(cl(lt / 4.7)))], [0, 1.15, 0], 34);
      rotulo('Kiritimati, en el Pacífico', 'de los primeros en el año nuevo', lt - .05, RY);
    }
  });

  // ---------- 3 · la medianoche da la vuelta al mundo (Tierra desde el polo norte) + ≈ 25 horas ----------
  escena('vuelta', {
    setup() { noche();
      this.ti = PM.tierraNoche([.15, 1.3, 0], .95, { ladoSol: 1 });
      this.so = solecito([1.3, 1.3, -.2], .17);
      { const pts = []; for (let i = 0; i <= 24; i++) { const a = Math.PI / 2 + i / 24 * Math.PI; pts.push([Math.cos(a) * .97, Math.sin(a) * .97]); }
        const sm = PM.det(F.poly(pts), 0x0a0e30, [.15, 1.3, .09]); sm.children[0].material = new THREE.MeshBasicMaterial({ color: 0x0a0e30, transparent: true, opacity: .45 }); }
      const [mx, my] = this.ti.puntoNoche(0, 1.12);
      this.mx = .15 + mx; this.my = 1.3 + my;
      this.r = reloj([this.mx - .05, this.my + .55, .5], .2, MO); this.r.scale.setScalar(.001);
      this.fl = flecha([this.mx - .05, this.my + .25, .5], MO, .55); this.fl.rotation.z = -Math.PI / 2; this.fl.scale.setScalar(.001);
      this.cf = [0, 1, 2, 3, 4, 5].map(() => PM.confeti({ n: 9, z: .6, s: .7 }));
      this.L = cartel([-.15, -.25, .9], '¡UNAS 25 HORAS!', RO, '#c62828', 1.5, .4); this.L.scale.setScalar(.001);
      this.cr = PM.cronometro([1.0, -.2, .9], { r: .26, color: AM }); this.cr.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('medianoche') - .2, tt = c.w('tarda') - .1, tv = c.w('veinticinco') - .1;
      this.ti.update(t < tt ? t * .55 : tt * .55 + (t - tt) * .55 + ease(cl((t - tt) / 1.2)) * (t - tt) * 1.6, 1);
      this.so.rotation.z = t * .4;
      this.r.scale.setScalar(pop(t, tm)); this.r.set(12, 0); this.r.rotation.z = Math.sin(t * 4) * .06; this.fl.scale.setScalar(.55 * pop(t, tm + .15));
      this.fl.position.y = this.my + .25 + Math.abs(Math.sin(t * 5)) * .04; if (t > tm) c.ev('pop', tm, .3);
      // confeti en la medianoche cada vez que "llega" a otro lugar
      const cada = t < tt ? .75 : .4;
      this.cf.forEach((cf, i) => { const t0 = tm + .3 + i * cada; cf.estalla(t, t0, [this.mx + .1, this.my]); if (t > t0) c.ev('pop', t0, .15); });
      this.L.scale.setScalar(pop(t, tv)); if (t > tv) c.ev('impact', tv, .35);
      this.cr.scale.setScalar(pop(t, tv + .2)); this.cr.update(t, 1.4);
      cam([0, 1.2, lerp(10.7, 10.1, ease(cl(lt / 6.8)))], [0, 1.15, 0], 34);
      rotulo(t < tt ? 'La medianoche da la vuelta' : 'Unas 25 horas', t < tt ? 'mientras la Tierra gira' : 'para llegar a todo el mundo', lt - .05, RY);
    }
  });

  // ---------- 4 · Samoa Americana: de los últimos; un chibi bostezando esperando ----------
  escena('ultimos', {
    setup() { noche(); this.lu = PM.luna([1.0, 2.15, -1.5], .25, {});
      this.is = PM.isla([0, .35, 0], { w: 2.4, alto: .5, noche: true, lado: -1 });
      this.ch = sobre(this.is, .3, .15, { escala: .48, ropa: AM }); this.g = PM.gorroFiesta(this.ch, { color: RO, inclina: .45 });
      this.z = PM.zzz([.55, 1.55, .6], { s: .7, dir: 1 });
      this.ce = PM.cohete([-.75, .55, -.4], { color: MO, alto: 1.0, oculto: true });
      this.L = cartel([0, 2.28, .9], 'SAMOA AMERICANA', MO, '#4b2fbf', 1.75, .4); this.L.scale.setScalar(.001);
      this.L2 = cartel([0, -.3, .9], '¡DE LOS ÚLTIMOS!', RO, '#c62828', 1.5, .38); this.L2.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tu = c.w('últimos') - .15, ts = c.w('samoa') - .1, tf = c.w('festejar');
      this.is.update(t);
      const ch = this.ch, x = .3; A.parpadea(ch, t, .5);
      if (t < ts + .2) { // bostezo esperando
        ch.position.y = this.is.suelo(x) - .06; ch.boca('abierta'); A.preocupa(ch, .3); ch.head.rotation.z = ch.head.r0 + .14 + Math.sin(t * 1.5) * .04;
        ch.head.ojos.forEach(e => e.scale.y = .25); alza(ch, 0, 2.6, t); alza(ch, 1, .25, t, 1); this.z.update(t, 1);
      } else { // ¡por fin! festeja (todavía medio dormido)
        const k = t - ts - .2; ch.position.y = this.is.suelo(x) - .06 + Math.abs(Math.sin(k * 5)) * .04; ch.boca('feliz'); A.preocupa(ch, 0); ch.head.rotation.z = ch.head.r0 + Math.sin(k * 4) * .06;
        alza(ch, 0, 2.2 + Math.sin(k * 5) * .15, t); alza(ch, 1, 2.2 + Math.sin(k * 5 + 1) * .15, t, 1); this.z.update(t, 0); }
      this.g.mece(t * .4);
      this.ce.update(t, ts + .1); if (t > ts + .1) c.ev('whoosh', ts + .1, .2); if (t > ts + .8) c.ev('pop', ts + .8, .25);
      this.L2.scale.setScalar(pop(t, tu)); if (t > tu) c.ev('ding', tu, .3);
      this.L.scale.setScalar(pop(t, ts)); this.L.rotation.z = Math.sin(t * 2.5) * .04; if (t > ts) c.ev('pop', ts, .3);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 3.3)))], [0, 1.15, 0], 34);
      rotulo('Samoa Americana', 'de los últimos en festejar', lt - .05, RY);
    }
  });

  // ---------- 5 · SORPRESA: Samoa brinca la línea de cambio de fecha y se salta el VIERNES 30 ----------
  escena('samoa', {
    setup() { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      PM.pz(F.rect(30, 30, 0), 0xa9dcf5, [0, 8, -4], null, { tinta: false, papel: false });
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      // A: línea de cambio de fecha
      this.A = group([0, 0, 0]);
      PM.pz(F.ola(30, .05, .55, 40, -8), 0x3d9bff, [0, 0, -1], this.A, { tinta: .014, papel: .05 });
      for (let i = 0; i < 9; i++) PM.pz(F.rect(.06, .16, .02), RO, [0, -.4 + i * .3, .2], this.A, { tinta: .008, papel: false });
      this.ln = cartel([0, 2.28, .9], 'LÍNEA DE CAMBIO\nDE FECHA', RO, '#c62828', 1.4, .5, this.A);
      this.lo = cartel([0, 2.28, .95], '¡LO MÁS LOCO!', AM, '#8a5a00', 1.5, .42, this.A); this.lo.scale.setScalar(.001);
      this.ad = cartel([-.78, 1.6, .8], 'UN DÍA\nADELANTE', VE, '#0d6b58', .95, .46, this.A); this.at = cartel([.78, 1.6, .8], 'UN DÍA\nATRÁS', AZ, '#1f4fbf', .9, .46, this.A);
      this.sa = group([.78, .3, .4], this.A);
      this.is = PM.isla([0, 0, 0], { s: .55, w: 1.9, alto: .45, anchoMar: 2.4 }, this.sa);
      this.ch = sobre(this.is, -.3, .1, { escala: .7, ropa: VE }); PM.gorroFiesta(this.ch, { color: AM });
      this.ls = cartel([0, -.35, .5], 'SAMOA', VE, '#0d6b58', .8, .3, this.sa);
      // B: calendario de tres días
      this.B = group([0, 0, 0]); this.B.visible = false;
      PM.pz(F.rect(30, 30, 0), PARED, [0, 8, -3.9], this.B, { tinta: false, papel: false });
      PM.pz(F.rect(30, 1.4, 0), 0xd9a77a, [0, -.7, -3.8], this.B, { tinta: false, papel: false });
      this.hd = cartel([0, 2.32, .9], 'SAMOA · DICIEMBRE 2011', RO, '#c62828', 1.95, .38, this.B);
      this.d = [['JUEVES\n29', AZ, '#1f4fbf'], ['VIERNES\n30', RO, '#c62828'], ['SÁBADO\n31', VE, '#0d6b58']].map(([tx, bo, ti], i) => { const g = group([(i - 1) * .9, 1.75, .7 + i * .01], this.B);
        cartel([0, 0, 0], tx, bo, ti, .8, .64, g); return g; });
      this.arc = group([0, 2.2, .95], this.B); const pts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); pts.push([-Math.cos(a) * .9, Math.sin(a) * .28]); }
      this.arcP = pts.map(([x, y], i) => PM.det(F.circ(.035), AM, [x, y, 0], this.arc)); this.fA = flecha([.9, -.04, .02], AM, .45, this.arc); this.fA.rotation.z = -1.0;
      this.p = prota([0, .02, .5], .5); this.B.add(this.p); this.p.position.set(0, .02, .5); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('loco') - .2, tc = c.w('cambió') - .1, tB = c.w('dos') - .3, tsal = c.w('saltó') - .1, tj = c.w('jueves') - .15, tp = c.w('pasó') - .1, tsa = c.w('sábado') - .15;
      const B = t > tB; this.A.visible = !B; this.B.visible = B; if (B) c.ev('whoosh', tB, .3);
      if (!B) {
        this.lo.scale.setScalar(t < tc ? pop(t, 0) : Math.max(.001, 1 - ease(cl((t - tc) / .2)))); this.ln.scale.setScalar(t < tc ? .001 : pop(t, tc));
        if (t > 0) c.ev('whoosh', 0, .3);
        const k = ease(cl((t - tc) / .9)); this.sa.position.set(lerp(.78, -.78, k), .3 + Math.sin(k * Math.PI) * .75, .4); this.sa.rotation.z = Math.sin(k * Math.PI) * .25;
        if (t > tc) c.ev('whoosh', tc, .3); if (t > tc + .9) c.ev('impact', tc + .9, .3);
        this.is.update(t); const ch = this.ch; A.parpadea(ch, t, .3); ch.boca(t > tc && t < tc + 1.1 ? 'abierta' : 'feliz');
        alza(ch, 0, t > tc ? 2.6 : .4, t); alza(ch, 1, t > tc ? 2.6 : .4, t, 1);
        [this.ad, this.at].forEach((l, i) => { l.rotation.z = Math.sin(t * 2 + i * 2) * .04; l.scale.setScalar(1 + ((i === 0 && k > .95) ? .08 * Math.max(0, 1 - (t - tc - .9) * 2) : 0)); });
        cam([0, 1.2, lerp(10.7, 10.2, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
        rotulo('Lo más loco', 'Samoa se cambió de lado', lt - .05, RY);
      } else {
        // el VIERNES 30 se arranca y sale volando
        const kv = cl((t - tsal) / 1.0), v = this.d[1];
        v.position.set(kv * 2.6, 1.75 + Math.sin(kv * Math.PI) * .7 + kv * .6, .72); v.rotation.z = -kv * 4; if (t > tsal) c.ev('whoosh', tsal, .35);
        this.d[0].scale.setScalar(1 + (t > tj && t < tsa ? .12 : 0)); this.d[2].scale.setScalar(t > tsa ? 1.1 + .15 * Math.sin(cl((t - tsa) / .35) * Math.PI) : 1);
        this.d.forEach((g, i) => { if (i !== 1) g.rotation.z = Math.sin(t * 2.3 + i) * .03; });
        // flecha en arco de jueves a sábado
        const ka = cl((t - tp) / .5); this.arcP.forEach((d, i) => d.visible = i / 16 <= ka); this.fA.visible = ka >= 1; if (t > tp) c.ev('whoosh', tp, .25); if (t > tsa) c.ev('ding', tsa, .3);
        const p = this.p; A.parpadea(p, t, 1.3); respira(p, t);
        if (t > tsal + .3) { p.boca('abierta'); A.preocupa(p, .6); alza(p, 0, 2.1, t); alza(p, 1, 2.1, t, 1); p.position.y = .02 + Math.abs(Math.sin((t - tsal) * 7)) * .03 * Math.max(0, 1.5 - (t - tsal)); }
        else { p.boca('feliz'); habla(p, t); alza(p, 0, .3, t); alza(p, 1, .3, t, 1); }
        cam([0, 1.2, lerp(10.5, 10.0, ease(cl((t - tB) / 4.8)))], [0, 1.15, 0], 34);
        rotulo('¡Se saltó el viernes!', 'del jueves 29 al sábado 31', lt - .05, RY);
      }
    }
  });

  // ---------- 6 · México: Tijuana 10, capital 11, Cancún 12 (a la misma hora) ----------
  escena('mexico', {
    setup() { dia();
      this.c = [['TIJUANA', AZ, '#1f4fbf', 10], ['CDMX', VE, '#0d6b58', 11], ['CANCÚN', RO, '#c62828', 12]].map(([n, bo, ti, h], i) => { const g = group([(i - 1) * .92, 1.7, .7]);
        g.r = reloj([0, 0, 0], .3, bo, g); g.r.set(h, 0); g.L = cartel([0, .55, .05], n, bo, ti, .82, .28, g); g.scale.setScalar(.001); return g; });
      this.an = cartel([.92, 1.1, .8], '1 HORA\nANTES', RO, '#c62828', .8, .44); this.an.scale.setScalar(.001);
      this.de = cartel([-.92, 1.1, .8], '2 HORAS\nDESPUÉS', AZ, '#1f4fbf', .85, .44); this.de.scale.setScalar(.001);
      this.cf = PM.confeti({ n: 14, z: .9, s: .8 });
      this.p = prota([0, .02, .55], .42); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cancún') - .15, ta = c.w('antes') - .1, tk = c.w('capital') - .15, tt = c.w('tijuana') - .15, td = c.w('después') - .1;
      const T = [tt, tk, tc];
      this.c.forEach((g, i) => { g.scale.setScalar(pop(t, T[i])); g.rotation.z = Math.sin(t * 2 + i) * .03; if (t > T[i]) c.ev('pop', T[i], .3); });
      this.c[2].r.rotation.z = t > tc ? Math.sin((t - tc) * 14) * .08 * Math.max(0, 1 - (t - tc) * .7) : 0;
      this.cf.estalla(t, tc + .2, [.92, 2.0]);
      this.an.scale.setScalar(pop(t, ta)); this.de.scale.setScalar(pop(t, td)); if (t > ta) c.ev('ding', ta, .3); if (t > td) c.ev('ding', td, .3);
      const p = this.p; A.parpadea(p, t, .7); respira(p, t); habla(p, t); p.boca(t > tc + .2 && t < tc + 1 ? 'abierta' : 'feliz');
      // señala hacia el reloj del que se habla
      const lado = t > tt ? -1 : t > tk ? 0 : t > tc ? 1 : 0;
      alza(p, 1, lado === 1 ? 2.2 : lado === 0 && t > tk ? 2.8 : .35, t); alza(p, 0, lado === -1 ? 2.2 : .35, t, 1); A.ladea(p, lado ? .25 : 0, lado);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 6.2)))], [0, 1.15, 0], 34);
      rotulo('En México también', 'Cancún primero, Tijuana al final', lt - .05, RY);
    }
  });

  // ---------- 7 · remate: ¿de los primeros o de los últimos? ----------
  escena('remate', {
    setup() { cuarto(); this.r = reloj([1.0, 2.15, -.3], .26);
      this.p = prota([-.15, .02, .4], .7); PM.gorroFiesta(this.p, { color: AM });
      this.ls = [[0, 'DE LOS\nPRIMEROS', AM, '#8a5a00'], [1, 'DE LOS\nÚLTIMOS', MO, '#4b2fbf']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L;
        if (i === 0) solecito([.5, .22, .05], .09, L); else { const lu = PM.luna([.52, .2, .05], .1, { halo: false }); L.add(lu); lu.position.set(.52, .2, .05); }
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('primeros') - .2, tb = c.w('últimos') - .2;
      this.r.set(11, 58 + Math.min(2, t * .4));
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .9 ? 'apretada' : 'abierta'); if (t < tb + .8) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.05, 1.15, 0], 34);
      rotulo('¿Primeros o últimos?', '¿cuándo quisieras tu año nuevo?', lt - .05, RY);
    }
  });
  P.cierre();
}
