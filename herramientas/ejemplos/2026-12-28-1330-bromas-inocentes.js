// Short 28-dic 13:30 (~25 s) · CARTULINA CHIBI · ¿Por qué SIEMPRE caes en las bromas del Día de los Inocentes?
// Teoría de la "verdad por defecto" (Timothy Levine): asumimos que lo que nos dicen es verdad; si dudáramos de todo no podríamos comunicarnos.
// Para detectar mentiras le atinamos ~54 % (metaanálisis Bond y DePaulo, 2006): casi como un volado.
// Fuentes: Wikipedia (Truth-default theory), Levine 2014 (J. Language and Social Psychology), PMC8333997.
// Pieza nueva: PM.cajaSorpresa (caja de regalo cuya tapa se abre y sale un resorte con letrero o carita de payaso).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-28-1330-bromas-inocentes.json OUT ../ejemplos/2026-12-28-1330-bromas-inocentes.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const amiga = (pos, es = .62, o = {}) => PM.chibi(pos, { ropa: 0xff8ad8, pelo: 'cola', colPelo: 0x5a3420, pantalon: 0x2ec4a6, boca: 'feliz', mira: -1, escala: es, ...o });
  const cuarto = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6], ...o });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };

  // ---------- 1 · gancho: caja sorpresa → ¡INOCENTE PALOMITA! y sale volando una palomita ----------
  escena('gancho', {
    setup() { cuarto();
      this.p = prota([-.98, .02, .4], .62);
      this.a = amiga([.95, .02, .3], .6);
      this.cj = PM.cajaSorpresa([.14, .02, .7], { w: .62, h: .48, alto: .95, texto: '¡INOCENTE\nPALOMITA!', wt: 1.05, color: AZ });
      this.cj.letrero.scale.setScalar(1);
      this.pa = PM.pajarito([.14, .6, .9], { s: .85, color: 0xffffff, panza: 0xeef2f7 }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, a = this.a, ts = c.w('caes') - .15, tb = c.w('bromas');
      this.cj.tiembla(t, t < ts ? cl((t - .2) / .5) : 0); this.cj.salta(t - ts); if (t > ts) c.ev('pop', ts, .4);
      const u = cl((t - ts - .2) / 2.0), pa = this.pa; pa.visible = t > ts + .2; pa.scale.set(.85 * Math.min(1, (t - ts - .2) / .3 + .2), .85 * Math.min(1, (t - ts - .2) / .3 + .2), .85);
      pa.position.set(lerp(.22, 1.05, u), lerp(1.05, 2.4, ease(u)) + Math.sin(t * 6) * .04, .9); pa.aletea(t, 1); pa.rotation.z = .25 + Math.sin(t * 5) * .1; pa.parpadea?.(t, .3);
      const sus = t > ts + .05, [b0, b1] = p.brazos;
      p.position.y = .02 + (sus && t < ts + .5 ? Math.sin((t - ts) / .5 * Math.PI) * .18 : 0) + (sus ? 0 : Math.abs(Math.sin(t * 2.6)) * .02);
      b0.rotation.z = b0.r0 - (sus ? 1.9 + Math.sin(t * 8) * .1 : .25); b1.rotation.z = b1.r0 + (sus ? 1.9 + Math.sin(t * 8 + 1) * .1 : .25);
      A.parpadea(p, t, .9); p.boca(sus ? 'abierta' : 'feliz'); A.preocupa(p, sus ? .8 : 0); A.ladea(p, sus ? -.15 : 0, 1);
      const [c0, c1] = a.brazos; a.position.y = .02 + (t > tb ? Math.abs(Math.sin(t * 9)) * .05 : Math.abs(Math.sin(t * 2.6 + 1)) * .02);
      c0.rotation.z = c0.r0 - (t > tb ? 1.1 + Math.sin(t * 9) * .2 : .2); c1.rotation.z = c1.r0 + (t > tb ? .6 : .2);
      A.parpadea(a, t, .3); a.boca(t > tb ? 'abierta' : 'feliz'); if (t > tb) habla(a, t * 1.6, 1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué SIEMPRE caes?', 'Día de los Inocentes', lt - .05, RY);
    }
  });

  // ---------- 2 · cerebro: botón verde CREER que se presiona solo ----------
  escena('cerebro', {
    setup() { cuarto();
      this.ce = PM.cerebro([0, 1.6, .5], .5);
      const b = this.bt = group([0, .4, .7]);
      PM.pz(F.rect(1.0, .26, .04), 0x8a8fa3, [0, -.1, -.02], b, { tinta: .014, papel: .05 });
      this.tap = group([0, 0, 0], b); PM.pz(F.elipse(.42, .17), 0x2ec4a6, [0, .06, .02], this.tap, { tinta: .014, papel: .04 });
      PM.det(F.elipse(.2, .05), 0x8ff0d8, [-.1, .14, .05], this.tap);
      this.Lc = cartel([0, .85, 1.0], 'CREER', VE, '#0d6b58', .8, .3);
      this.Li = cartel([0, 2.45, 1.0], 'NO ERES INGENUO', AM, '#8a5a00', 1.35, .3); },
    update(lt, c) {
      const t = tw(lt), ti = c.w('ingenuo') - .1, tp = c.w('programado') - .1, tc = c.w('creer') - .1;
      const ce = this.ce; ce.position.y = 1.6 + Math.sin(t * 2.4) * .03; ce.rotation.z = Math.sin(t * 1.8) * .05; if (ce.head) A.parpadea(ce, t, .3);
      const pres = [tp, tp + .45, tc].reduce((m, x) => Math.max(m, t > x && t < x + .25 ? 1 - Math.abs((t - x) / .125 - 1) : 0), 0);
      this.tap.position.y = -.08 * pres; this.Lc.position.y = .85 - .08 * pres; [tp, tp + .45, tc].forEach(x => { if (t > x) c.ev('click', x, .2); });
      this.Lc.scale.setScalar(pop(t, tp - .2)); this.Lc.rotation.z = Math.sin(t * 2.4) * .04;
      this.Li.scale.setScalar(pop(t, ti)); this.Li.rotation.z = Math.sin(t * 2.2 + 1) * .04; if (t > ti) c.ev('pop', ti, .3);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('No eres ingenuo', 'tu cerebro viene así', lt - .05, RY);
    }
  });

  // ---------- 3 · verdad por defecto: si dudaran de todo, la plática se traba ----------
  escena('defecto', {
    setup() { cuarto();
      this.p = prota([-.8, .02, .4], .6); this.a = amiga([.82, .02, .35], .58);
      this.bp = cartel([-.55, 1.62, .9], 'bla bla', AZ, '#1f3f9e', .62, .28);
      this.ba = cartel([.55, 1.62, .9], 'bla bla', RO, '#b3261e', .62, .28);
      this.L = cartel([0, 2.5, 1.0], 'VERDAD POR DEFECTO', VE, '#0d6b58', 1.6, .34);
      this.qs = [[-.95, 2.05, .9], [.2, 1.25, .5], [1.0, 2.05, .8], [-.25, 2.0, .7], [.0, .55, .4]].map(([x, y, s], i) => { const q = PM.pregunta([x, y, 1.0], s * .6, i % 2 ? 0xffc83d : 0xff8a3d); q.f = i; return q; }); },
    update(lt, c) {
      const t = tw(lt), td = c.w('defecto') - .3, tdu = c.w('dudáramos') - .1, p = this.p, a = this.a, duda = t > tdu;
      this.L.scale.setScalar(pop(t, td)); this.L.rotation.z = Math.sin(t * 2.3) * .04; if (t > td) c.ev('pop', td, .3);
      const turno = Math.floor(t / .55) % 2;
      this.bp.scale.setScalar(duda ? Math.max(.001, 1 - (t - tdu) / .25) : (turno ? .001 : 1)); this.ba.scale.setScalar(duda ? Math.max(.001, 1 - (t - tdu) / .25) : (turno ? 1 : .001));
      this.bp.rotation.z = Math.sin(t * 3) * .05; this.ba.rotation.z = -Math.sin(t * 3) * .05;
      this.qs.forEach((q, i) => { const k = pop(t, tdu + i * .14, .3); q.scale.setScalar(k * .6 * [1, .8, 1, .9, .85][i]); q.rotation.z = Math.sin(t * 3 + i) * .2; q.position.y += Math.sin(t * 2 + i) * .002; if (t > tdu + i * .14) c.ev('pop', tdu + i * .14, .2); });
      [[p, 0], [a, 1]].forEach(([g, i]) => { respira(g, t, .02, i); A.parpadea(g, t, .4 + i * .7); const [b0, b1] = g.brazos, hab = !duda && turno === i;
        b0.rotation.z = b0.r0 - (duda ? .5 : hab ? .7 + Math.sin(t * 8) * .2 : .2); b1.rotation.z = b1.r0 + (duda ? .5 : hab ? .7 + Math.sin(t * 8) * .2 : .2);
        g.boca(duda ? 'apretada' : hab ? 'abierta' : 'feliz'); A.preocupa(g, duda ? .9 : 0); A.ladea(g, duda ? .3 + .08 * Math.sin(t * 3 + i) : 0, i ? -1 : 1); if (hab) habla(g, t, i); });
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Verdad por defecto', 'si dudas de todo, no hay plática', lt - .05, RY);
    }
  });

  // ---------- 4 · volado: para cachar mentiras le atinamos como a un volado ----------
  escena('volado', {
    setup() { cuarto();
      this.p = prota([-.55, .02, .4], .66);
      const m = this.m = group([.6, 1.5, .9]); PM.pz(F.circ(.5), 0xffc83d, [0, 0, 0], m, { tinta: .016, papel: .06 });
      PM.det(F.circ(.41), 0xf0ad1e, [0, 0, .02], m); PM.det(F.circ(.36), 0xffd45a, [0, 0, .03], m);
      this.fV = PM.letrero([0, 0, .05], 'VERDAD', { w: .8, h: .27, hilos: false, color: 0xfff3c4, borde: 0x2ec4a6, tinta: '#0d6b58' }, m);
      this.fM = PM.letrero([0, 0, .05], 'MENTIRA', { w: .8, h: .27, hilos: false, color: 0xfff3c4, borde: 0xff5b5b, tinta: '#b3261e' }, m);
      this.L = cartel([.6, 2.45, 1.0], '¡PURA SUERTE!', RO, '#b3261e', 1.15, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tm = c.w('mentiras') - .1, tv = c.w('volado') - .1;
      const u = cl((t - .15) / (tv - .15)), ang = u * Math.PI * 7, m = this.m;
      m.position.y = 1.5 + Math.sin(u * Math.PI) * .75; m.scale.y = Math.max(.06, Math.abs(Math.cos(ang))); const cara = Math.cos(ang) >= 0;
      this.fV.visible = cara; this.fM.visible = !cara; if (t > tv) { m.scale.y = 1; this.fV.visible = false; this.fM.visible = true; m.rotation.z = Math.sin(t * 3) * .06; }
      if (t > .15) c.ev('whoosh', .15, .4); if (t > tv) c.ev('ding', tv, .35);
      this.L.scale.setScalar(pop(t, tv + .1)); this.L.rotation.z = Math.sin(t * 2.4) * .05;
      const [b0, b1] = p.brazos, enc = t > tv; respira(p, t); A.parpadea(p, t, .5);
      b0.rotation.z = b0.r0 - (enc ? 1.2 + Math.sin(t * 6) * .08 : .3); b1.rotation.z = b1.r0 + (enc ? 1.2 + Math.sin(t * 6) * .08 : .9 + Math.sin(t * 4) * .15);
      p.boca(enc ? 'apretada' : t > tm ? 'abierta' : 'feliz'); A.preocupa(p, t > tm ? .75 : .2); A.ladea(p, enc ? .3 : .15 * Math.sin(t * 2), -1);
      if (t > tm && !enc) habla(p, t);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('Para cachar mentiras', 'le atinamos como a un volado', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿echas bromas o caes? ----------
  escena('remate', {
    setup() { cuarto();
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'ECHO\nBROMAS', AZ, '#1f3f9e'], [1, 'CAIGO', RO, '#b3261e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('bromas') - .2, tb = c.w('caen') - .25;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y tú de cuáles eres?', 'bromista o inocente', lt - .05, RY);
    }
  });
  P.cierre();
}
