// Short 30-dic 13:30 (~25 s) · CARTULINA CHIBI · ¿Por qué después de la fiesta te zumban los oídos?
// En el oído interno hay células ciliadas (con "pelitos") que se mueven con el sonido; el ruido muy fuerte las daña o agota y el cerebro
// percibe un pitido (tinnitus) que no viene de afuera. Suele quitarse en uno o dos días, pero el daño se acumula con cada exposición.
// Fuentes: Healthline (Ears ringing after concert), Cleveland Clinic (Ears ringing from a loud concert: why that's not a good sign).
// Piezas nuevas: PM.bocina (bocina de fiesta con anillos de sonido) y PM.celulasCiliadas (células con pelitos que se mecen, doblan y cansan).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-30-1330-oidos-zumban.json OUT ../ejemplos/2026-12-30-1330-oidos-zumban.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, FIESTA = 0xd7cdf5, ROSA = 0xffd9e2;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const cuarto = (pared) => { ambiente({ top: pared, bottom: pared, fog: pared, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ pared, sinVentana: true, cuadro: [7, 1.7, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const diorama = (c) => { ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // guirnalda de banderitas de papel colgada de la pared
  const guirnalda = (y, z) => { const g = group([0, y, z]); const cols = [RO, AM, AZ, VE, MO];
    for (let i = 0; i < 9; i++) { const x = -1.6 + i * .4, yy = -Math.sin(i / 8 * Math.PI) * .18;
      PM.pz(F.poly([[-.13, 0], [.13, 0], [0, -.26]]), cols[i % 5], [x, yy, 0], g, { tinta: .01, papel: .035 }); } return g; };
  // manos en las orejas (k 0..1)
  const orejas = (p, k, t) => p.brazos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = b.r0 + s * lerp(.15, 2.55, k) + Math.sin(t * 9 + i) * .04 * k; });

  // ---------- 1 · gancho: termina la fiesta y el chibi se tapa las orejas: ¡piii! ----------
  escena('gancho', {
    setup() { cuarto(FIESTA); guirnalda(2.45, -1.6);
      this.co = PM.confeti({ n: 16, z: .9 });
      this.b = PM.bocina([.95, .02, -.2], { h: 1.25, cara: true });
      this.p = prota([-.45, .02, .4], .7); this.gf = PM.gorroFiesta(this.p, {});
      this.z = PM.zumbido([0, .05, .12], { r: .5, alto: .4 }, this.p.head);
      this.L = cartel([-.45, 2.25, 1.2], 'PIIIIII', MO, '#3f2a99', 1.25, .36); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tz = c.w('zumban') - .15;
      this.co.lluvia(t, 1); this.b.update(t, 1 - .7 * cl((t - tz) / .8)); A.parpadea(this.b, t, .4); this.gf.mece(t);
      A.parpadea(p, t, .9); respira(p, t);
      const k = ease(cl((t - tz + .25) / .35)); orejas(p, k, t);
      this.z.update(t, cl((t - tz) / .2));
      p.boca(t < tz ? 'abierta' : 'apretada'); A.preocupa(p, k * .9); if (t < tz) habla(p, t); else p.head.rotation.z = p.head.r0 + Math.sin(t * 13) * .04;
      this.L.scale.setScalar(pop(t, tz)); this.L.rotation.z = Math.sin(t * 9) * .04;
      if (t > tz) c.ev('pop', tz, .3); c.ev('whoosh', .05, .5);
      cam([0, 1.2, lerp(10.4, 9.6, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Te zumban los oídos?', 'después de la fiesta', lt - .05, RY);
    }
  });

  // ---------- 2 · pelitos: dentro del oído, células chibi con pelitos que se mecen con el sonido ----------
  escena('pelitos', {
    setup() { diorama(ROSA);
      this.cc = PM.celulasCiliadas([.32, .55, .5], { n: 4, sep: .45, s: 1.05 });
      this.on = PM.ondas([-1.45, .95, .9], 1, MO);
      this.L = cartel([0, 2.3, 1.3], 'CÉLULAS CON PELITOS', MO, '#3f2a99', 1.9, .32); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('células') - .2, tm = c.w('mueven') - .2;
      const m = .25 + .75 * ease(cl((t - tm) / .5)); this.cc.update(t, m, 0, 0); this.on.update(t, t > tm - .3 ? 1 : .35);
      this.cc.celdas.forEach((cd, i) => A.parpadea(cd, t, cd.f));
      this.L.scale.setScalar(pop(t, tc)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      if (t > tc) c.ev('pop', tc, .3); c.ev('whoosh', .05, .4);
      cam([0, 1.2, lerp(9.4, 10.2, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Dentro de tu oído', 'células con pelitos', lt - .05, RY);
    }
  });

  // ---------- 3 · pitido: el ruido fuerte las dobla y las cansa; el cerebro oye un PIII que no existe ----------
  escena('pitido', {
    setup() { diorama(ROSA);
      this.b = PM.bocina([-1.0, .02, .2], { h: .95, alcance: 2.8 });
      this.cc = PM.celulasCiliadas([.42, .1, .5], { n: 3, sep: .5 });
      this.ce = PM.cerebro([.55, 1.7, .6], .36);
      this.L = cartel([.55, 2.4, 1.2], 'PIIIIII', MO, '#3f2a99', 1.2, .32);
      this.N = cartel([-.55, 1.75, 1.2], 'NO EXISTE', RO, '#c62828', 1.05, .3); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('fuerte') - .3, tc = c.w('cansan,') - .1, tp = c.w('pitido') - .15, te = c.w('existe.') - .2;
      const v = ease(cl((t - tf + .3) / .3)) * (1 - .8 * cl((t - tc - .4) / .6));
      this.b.update(t, .3 + .7 * v);
      const d = ease(cl((t - tf) / .25)) * (1 - ease(cl((t - tc) / .4))), ca = ease(cl((t - tc) / .5));
      this.cc.update(t, .3 * (1 - ca), d, ca); this.cc.celdas.forEach(cd => A.parpadea(cd, t, cd.f));
      this.ce.cara(t > tp ? 'abierta' : 'feliz'); A.parpadea(this.ce, t, .6);
      this.ce.position.x = .55 + (t > tp ? Math.sin(t * 30) * .015 : 0); this.ce.position.y = 1.7 + Math.sin(t * 2) * .03;
      this.L.scale.setScalar(pop(t, tp)); this.L.rotation.z = Math.sin(t * 9) * .04;
      this.N.scale.setScalar(pop(t, te)); this.N.rotation.z = -.06 + Math.sin(t * 2.6) * .04;
      if (t > tf) c.ev('whoosh', tf, .5); if (t > tp) c.ev('pop', tp, .3); if (t > te) c.ev('pop', te, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('El ruido las cansa', 'y oyes un pitido', lt - .05, RY);
    }
  });

  // ---------- 4 · suma: pasan uno o dos días y el zumbido se va… pero el daño cae como monedita al frasco ----------
  escena('suma', {
    setup() { cuarto(0xf6d7b8);
      this.ca = PM.calendarioPared([-.05, 1.8, -1.6], { mes: 'ENERO', w: 1.1, h: 1.05, hojas: 4 });
      this.p = prota([-.75, .02, .4], .66);
      this.z = PM.zumbido([0, .05, .12], { r: .5, alto: .4 }, this.p.head);
      this.fr = PM.frasco([.78, .02, .3], { h: 1.0, etiqueta: 'DAÑO', contenido: AM, nivel: .3, tapa: RO, borde: RO, tinta: '#c62828' });
      this.mo = [0, 1, 2].map(i => { const m = group([.78 + (i - 1) * .08, 2.4, .32]); PM.pz(F.circ(.11), AM, [0, 0, 0], m, { tinta: .012, papel: .04 });
        PM.det(F.circ(.065), 0xffe08a, [0, 0, .014], m); m.i = i; return m; });
      this.L = cartel([0, -.27, 1.3], 'EL DAÑO SE SUMA', RO, '#c62828', 1.7, .3); },
    update(lt, c) {
      const t = tw(lt), p = this.p, td = c.w('días,') - .1, ts = c.w('sumando.') - .5, tu = c.w('uno') - .2;
      this.ca.vuela(t, ease(cl((t - tu) / (td - tu + .2))));
      this.z.update(t, 1 - cl((t - tu) / (td - tu)));
      const ok = t > td; A.parpadea(p, t, .5); respira(p, t); habla(p, t);
      p.boca(t < tu ? 'apretada' : (ok && t < ts ? 'feliz' : 'abierta')); A.preocupa(p, t < tu ? .8 : (t > ts ? .7 : 0));
      const b = p.brazos[0]; b.rotation.z = b.r0 - (ok && t < ts ? 1.9 + Math.sin(t * 7) * .12 : .2);
      let golpe = 0;
      this.mo.forEach(m => { const t0 = td - .15 + m.i * .45, u = cl((t - t0) / .4); m.visible = t > t0 && u < 1; m.position.y = lerp(2.4, 1.0, u * u); m.rotation.z = t * 6 + m.i;
        if (u > 0 && u < 1) golpe = Math.max(golpe, u > .8 ? 1 : 0); if (t > t0 + .4) c.ev('ding', t0 + .4, .2); });
      this.fr.tiembla(t, golpe); this.fr.cara?.(t > ts ? 'triste' : 'feliz'); A.parpadea(this.fr, t, .2);
      this.L.scale.setScalar(pop(t, ts)); this.L.rotation.z = Math.sin(t * 2.6) * .04;
      if (t > ts) c.ev('pop', ts, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Se quita en días', 'pero el daño se suma', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿te zumban más por los cohetes o por la música? ----------
  escena('remate', {
    setup() { cuarto(FIESTA); guirnalda(2.45, -1.6);
      this.b = PM.bocina([1.05, .02, -.6], { h: 1.0, cara: true });
      this.co = PM.cohete([-1.05, .02, -.6], { alto: 1.4 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'COHETES', RO, '#c62828'], [1, 'MÚSICA', MO, '#3f2a99']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .55, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('cohetes') - .2, tb = c.w('música?') - .25;
      this.b.update(t, t > tb - .1 ? .6 : .2); A.parpadea(this.b, t, .3); this.co.update(t, 99);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y a ti qué te pasa?', 'cohetes o música', lt - .05, RY);
    }
  });
  P.cierre();
}
