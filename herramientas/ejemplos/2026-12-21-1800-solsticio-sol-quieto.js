// Short 21-dic 18:00 (~27 s) · CARTULINA CHIBI · Navidad Cósmica ep. 23: hoy es la noche más larga del año y el Sol "se detiene".
// Solsticio = sol + sistere ("sol quieto"): el punto por donde sale el Sol deja de irse al sur y regresa. Desde mañana los días se alargan.
// Sorpresa (ecuación del tiempo): en CDMX ya oscurece más tarde desde finales de noviembre, pero el amanecer se sigue atrasando hasta enero.
// Fuentes: N+ (INAOE), Star Walk, UDEP Castellano Actual, timeanddate (earliest sunset), USNO, sunrise-sunset.org (CDMX dic-2026).
// Pieza nueva: PM.horizonteSoles (horizonte con marcas de salida del Sol que se juntan, sol con carita y flecha de vuelta).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-21-1800-solsticio-sol-quieto.json OUT ../ejemplos/2026-12-21-1800-solsticio-sol-quieto.js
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
  const sombraNo = o => o.traverse(m => { if (m.isMesh) m.castShadow = false; });
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, MO = 0x9b5cff, NA = 0xff8a3d, NOCHE = 0x27306e;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  // calle de noche con Luna
  const calleNoche = (luna = [1.1, 3.2]) => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const nc = PM.nocheCalle({ cielo: NOCHE }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    if (luna) PM.luna([luna[0], luna[1], nc.zLuna], .3, { cielo: NOCHE }); return nc; };
  // cielo de amanecer liso
  const cieloAlba = (c = 0xffd9b8) => { ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), c, [0, 10, -3], null, { tinta: false, papel: false });
    PM.det(F.rect(30, 1.2, 0), 0xffc49a, [0, 1.3, -2.98]); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };

  // ---------- 1 · gancho: la noche se estira (reloj gira y gira) y el Sol frena en seco ----------
  escena('gancho', {
    setup() { this.nc = calleNoche(null);
      this.r = P.relojPapel([-.78, 1.95, .3], { r: .42, color: MO }); sombraNo(this.r);
      this.p = prota([-.05, .02, .4], .6);
      this.s = PM.astro([2.4, 2.05, .5], .3, 0xffd23d, { rayos: true, expr: 'abierta' }); sombraNo(this.s);
      this.fr = [0, 1, 2].map(i => { const d = PM.det(F.rect(.34, .045, .01), 0xffffff, [0, 0, .45]); d.i = i; return d; }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tn = c.w('noche') - .05, tl = c.w('larga') - .1, ts = c.w('Sol') - .25, td = c.w('detiene.');
      this.nc.update(t);
      // reloj: manecillas giran rapidísimo (la noche se estira) y se calman cuando frena el Sol
      const vel = t < td ? lerp(2, 9, ease(cl((t - tn) / .6))) : 9 * Math.max(0, 1 - (t - td) / .4);
      this.hh = (this.hh ?? 0); this.r.hora(18 + (t < td ? (t * (2 + 7 * ease(cl((t - tn) / .6)))) * .5 : (td * 4.5) + (1 - Math.max(0, 1 - (t - td) / .4)) * .3));
      this.r.rotation.z = Math.sin(t * 9) * .04 * (t < td ? 1 : 0); this.r.scale.setScalar(pop(t, 0, .3) * (1 + .06 * Math.max(0, 1 - Math.abs(t - tl) / .2)));
      // Sol: entra desde la derecha y frena en seco (aplasta y rebota) con rayitas de freno
      const kx = ease(cl((t - ts) / (td - ts + .05))); const x = lerp(2.4, .78, kx); const tf = t - td;
      const sq = tf > 0 ? Math.sin(Math.min(tf, .5) * 18) * Math.max(0, 1 - tf / .5) * .18 : 0;
      this.s.position.x = x + (tf > 0 ? Math.sin(Math.min(tf, .5) * 18) * Math.max(0, 1 - tf / .5) * .05 : 0); this.s.scale.set(1 - sq, 1 + sq * .6, 1);
      this.s.rotation.z = tf > 0 ? -.25 * Math.max(0, 1 - tf / .4) : .1 * Math.sin(t * 6);
      if (this.s.rayos) this.s.rayos.rotation.z = t * (t < td ? 4 : .6);
      this.s.cara(t > td + .35 ? 'feliz' : 'abierta'); A.parpadea({ head: this.s.head }, t, .5);
      this.fr.forEach(d => { const on = t > ts && t < td + .45; d.visible = on; d.position.set(this.s.position.x + .42 + d.i * .1, 2.05 + (d.i - 1) * .13, .45); d.scale.x = Math.max(.001, (t < td ? .6 : 1.2 * Math.max(0, 1 - (t - td) / .45)) * (1 + .3 * Math.sin(t * 20 + d.i))); });
      if (t > ts) c.ev('whoosh', ts, .4); if (t > td) c.ev('pop', td, .4); if (t > tl) c.ev('ding', tl, .3);
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < ts) habla(p, t);
      A.preocupa(p, t > tl && t < td ? .7 : .1); p.boca(t > td ? 'abierta' : 'feliz');
      A.ladea(p, t < ts ? .12 : -.14, t < ts ? 1 : -1);
      const b0 = p.brazos[0], b1 = p.brazos[1]; b0.rotation.z = b0.r0 - (t > tl ? .9 + Math.sin(t * 5) * .06 : .15); b1.rotation.z = b1.r0 + (t > td ? 1.1 : .15);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 23', lt - .05, RY);
    }
  });

  // ---------- 2 · sol quieto: las salidas del Sol se van al sur, se juntan, se detienen y regresan ----------
  escena('sol-quieto', {
    setup() { cieloAlba();
      this.h = PM.horizonteSoles([0, .7, 0], { w: 2.3, n: 6, yS: .36, r: .26 });
      this.L = cartel([0, 2.38, .8], 'SOL QUIETO', AM, '#8a5a00', 1.45, .4);
      this.sur = cartel([1.05, .2, .8], 'SUR', AZ, '#1f3f9e', .55, .26);
      this.lat = PM.det(F.rect(.03, .03, 0), 0xffffff, [0, 0, -5]);
      this.p = prota([-.95, -.35, .9], .42); },
    update(lt, c) {
      const t = tw(lt), tq = c.w("'sol") - .1, tsu = c.w('sur') - .15, tr = c.w('regresa.') - .1;
      // avance a velocidad constante: como las marcas se juntan, el Sol "frena" solo; al final regresa un poquito
      const k = ease(cl((t - .15) / (tsu - .1))) , kb = ease(cl((t - tr) / .5)) * .1;
      this.h.update(t, k - kb, pop(t, tr - .05, .3));
      this.h.sol.cara(t > tr ? 'feliz' : t > tsu ? 'duda' : 'abierta'); A.parpadea({ head: this.h.sol.head }, t, .3);
      this.L.scale.setScalar(pop(t, tq)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tq) c.ev('pop', tq, .4);
      this.sur.scale.setScalar(pop(t, tsu)); if (t > tsu) c.ev('pop', tsu, .3); if (t > tr) c.ev('whoosh', tr, .4);
      const p = this.p; A.parpadea(p, t, .2); respira(p, t, -.35, 1); habla(p, t, 1);
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + 1.6 + Math.sin(t * 3) * .05; A.ladea(p, .12, -1); A.preocupa(p, t > tsu && t < tr ? .5 : .1); p.boca(t > tr ? 'feliz' : 'abierta');
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Solsticio = sol quieto', 'del latín', lt - .05, RY);
    }
  });

  // ---------- 3 · alargan: la barra de luz del día empieza a crecer poquito ----------
  escena('alargan', {
    setup() { cieloAlba(0xcfeaf7);
      PM.pz(F.rect(30, 3, 0), 0x8fd18a, [0, -1.5, .1], null, { tinta: false, papel: false }); PM.det(F.rect(30, .05, 0), 0x5fae5c, [0, 0, .12]);
      this.s = PM.astro([1.05, 1.2, -.5], .24, 0xffd23d, { rayos: true }); sombraNo(this.s);
      const b = this.b = group([0, 2.2, .6]);
      PM.pz(F.rect(2.3, .4, .05), 0xffffff, [0, 0, 0], b, { tinta: .016, papel: .05 }); PM.det(F.rect(2.16, .27, .02), 0x2b3366, [0, 0, .03], b);
      this.fill = group([-1.08, 0, .05], b); PM.pz(F.rect(1, .25, .02), AM, [.5, 0, 0], this.fill, { tinta: false, papel: .04 });
      this.br = [0, 1, 2, 3].map(i => { const s = PM.det(F.estrella(4, .07, .025), 0xffffff, [0, 0, .1], b); s.i = i; return s; });
      this.L = cartel([-.4, 2.68, .7], 'LUZ DEL DÍA', AM, '#8a5a00', 1.2, .3);
      this.p = prota([-.35, .02, .4], .6); sombraNo(b); sombraNo(this.L); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('mañana,') - .1, ta = c.w('alargarse.') - .1;
      const k = .46 + .14 * ease(cl((t - tm) / (ta - tm + .6)));
      this.b.scale.setScalar(pop(t, 0, .3)); this.L.scale.setScalar(pop(t, .1)); this.fill.scale.x = 2.16 * k;
      const xe = -1.08 + 2.16 * k; this.br.forEach(s => { const q = ((t * 1.4 + s.i / 4) % 1); s.visible = t > tm; s.position.set(xe + .05, (s.i % 2 ? 1 : -1) * (.06 + q * .2), .1); s.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI))); s.rotation.z = t * 2 + s.i; });
      if (t > tm) c.ev('ding', tm, .4); if (t > ta) c.ev('pop', ta, .3);
      this.s.position.y = 1.2 + ease(cl(t / 3)) * .22; this.s.rayos.rotation.z = t * .5; A.parpadea({ head: this.s.head }, t, .7);
      const p = this.p; A.parpadea(p, t, .5); respira(p, t, .02, 2); if (t < ta) habla(p, t, 2);
      const b0 = p.brazos[0], b1 = p.brazos[1], kc = ease(cl((t - ta) / .3));
      b0.rotation.z = b0.r0 - lerp(.2, 2.3, kc) - Math.sin(t * 8) * .1 * kc; b1.rotation.z = b1.r0 + lerp(.2, 2.3, kc) + Math.sin(t * 8) * .1 * kc;
      p.position.y += kc * Math.abs(Math.sin(t * 7)) * .08; p.boca(t > ta ? 'feliz' : 'abierta'); A.ladea(p, .08 * Math.sin(t * 2), 1);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('Desde mañana', 'días más largos', lt - .05, RY);
    }
  });

  // ---------- 4 · sorpresa: atardecer ya más tarde (bien) pero amanecer también más tarde (¡hasta enero!) ----------
  escena('sorpresa', {
    setup() { cieloAlba(0xf6dcc6);
      PM.pz(F.rect(30, 3, 0), 0xd7b48e, [0, -1.5, .1], null, { tinta: false, papel: false }); PM.det(F.rect(30, .05, 0), 0xb89068, [0, 0, .12]);
      this.ra = P.relojPapel([-.78, 1.75, .3], { r: .4, color: NA, h: 17 + 57 / 60 }); sombraNo(this.ra);
      this.rm = P.relojPapel([.78, 1.75, .3], { r: .4, color: AZ, h: 7 + 6 / 60 }); sombraNo(this.rm);
      this.La = cartel([-.78, 2.42, .7], 'ATARDECER', NA, '#8a3a00', 1.15, .32);
      this.Lm = cartel([.78, 2.42, .7], 'AMANECER', AZ, '#1f3f9e', 1.15, .32);
      this.ma = PM.marca([-.42, 1.38, .8], true, .4); this.mm = PM.marca([1.14, 1.38, .8], false, .4);
      this.p = prota([0, .02, .5], .56); },
    update(lt, c) {
      const t = tw(lt), to = c.w('oscurece') - .15, tn = c.w('noviembre,') - .1, tam = c.w('amaneciendo') - .15, te = c.w('enero.') - .1;
      this.La.scale.setScalar(pop(t, to - .2)); this.Lm.scale.setScalar(pop(t, tam - .2));
      if (t > to - .2) c.ev('pop', to - .2, .3); if (t > tam - .2) c.ev('pop', tam - .2, .3);
      // manecillas: atardecer 5:57 → 6:03; amanecer 7:06 → 7:10 (las dos se van más tarde)
      this.ra.hora(17 + 57 / 60 + 6 / 60 * ease(cl((t - to) / (tn - to + .4))));
      this.rm.hora(7 + 6 / 60 + 4 / 60 * ease(cl((t - tam) / (te - tam + .4))));
      const sa = 1 + .07 * Math.max(0, 1 - Math.abs(t - tn) / .25), sm = 1 + .07 * Math.max(0, 1 - Math.abs(t - te) / .25);
      this.ra.scale.setScalar(pop(t, 0, .3) * sa); this.rm.scale.setScalar(pop(t, .1, .3) * sm);
      this.ma.scale.setScalar(.4 * pop(t, tn + .15)); this.mm.scale.setScalar(.4 * pop(t, te + .15)); this.mm.rotation.z = Math.sin(t * 4) * .1;
      if (t > tn + .15) c.ev('ding', tn + .15, .3); if (t > te + .15) c.ev('pop', te + .15, .3);
      const p = this.p, mira = t < tam - .3 ? -1 : 1; A.parpadea(p, t, .8); respira(p, t, .02, 3); habla(p, t, 3);
      A.ladea(p, .18 + .05 * Math.sin(t * 3), mira); p.position.x = Math.sin(t * 1.2) * .04;
      A.preocupa(p, t > tam ? .9 : .2); p.boca(t > te ? 'apretada' : 'abierta');
      const b0 = p.brazos[0], b1 = p.brazos[1];
      b0.rotation.z = b0.r0 - (mira < 0 ? 1.5 + Math.sin(t * 4) * .05 : .2); b1.rotation.z = b1.r0 + (mira > 0 ? 1.5 + Math.sin(t * 4) * .05 : .2);
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Lo raro', t < tam ? 'ya oscurece más tarde' : 'pero amanece más tarde', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿despertar a oscuras o salir de noche? ----------
  escena('remate', {
    setup() { this.nc = calleNoche([1.12, 3.25]);
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'DESPERTAR\nA OSCURAS', AZ, '#1f3f9e'], [1, 'SALIR\nDE NOCHE', MO, '#4b1fa8']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.25, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; });
      this.d = PM.despertador([-1.05, .3, .9], .22, { h: 6.5 }); sombraNo(this.d); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('despertar') - .2, tb = c.w('salir') - .2;
      this.nc.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      this.d.suena(t, t > ta && t < tb ? 1 : 0);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Qué te pesa más?', 'en diciembre', lt - .05, RY);
    }
  });
  P.cierre();
}
