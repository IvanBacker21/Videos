// Short 9-dic 13:30 · CARTULINA CHIBI: ¿por qué la flama de una vela siempre apunta hacia arriba?
// La flama calienta el aire; el aire caliente es menos denso y sube por flotación (convección), estirando la flama en forma de gota y
// jalando aire fresco con oxígeno por abajo. En microgravedad no hay convección: la flama es esférica, azul y sin hollín.
// Fuentes: NASA (Candle Flame 1g vs Microgravity), University of Illinois Physics Van.
// Pieza nueva: PM.vela(pos, o, padre) con g.update(t, {estira, micro, apaga}); la flama compensa la inclinación de la vela.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-09-1330-flama-arriba.json OUT ../ejemplos/2026-12-09-1330-flama-arriba.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0x4a4f96, ESP = 0x232a63, CAL = 0xff8a7a, FRIO = 0x3d9bff;
  const casa = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ pared: PARED, piso: 0x9a6a48, noche: true, ventana: [1.0, 1.85] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const espacio = () => { ambiente({ top: ESP, bottom: ESP, fog: ESP, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const n = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.4, radio: 6 }); return n; };
  const mesita = (x, y, w, z = .2) => { const g = group([x, 0, z]);
    PM.pz(F.rect(w, .09, .05), 0x8a5a3c, [0, y, 0], g, { tinta: .014, papel: .05 });
    for (const sx of [-1, 1]) PM.pz(F.rect(.07, y, .03), 0x7a4a30, [sx * w * .38, y / 2, -.04], g, { tinta: .012, papel: .04 }); return g; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // burbujitas de aire caliente que suben desde la punta de la flama (mundo): v = vela, n burbujas
  const calientes = (v, n = 5) => Array.from({ length: n }, (_, i) => { const b = PM.burbujaAire([0, 0, .9], { r: .085, color: CAL }); b.f = i / n; b.lado = i % 2 ? 1 : -1; return b; });
  const subenBurbujas = (bs, v, t, t0, k = 1, alto = .55, subir = 1) => { const s = v.scale.x, x0 = v.position.x, y0 = v.position.y + v.puntaY * s;
    bs.forEach((b, i) => { const q = (t * .55 + b.f) % 1, on = t > t0 + b.f * .5 ? 1 : 0;
      b.position.set(x0 + b.lado * (.12 + .1 * q) + Math.sin(t * 3 + i) * .03, y0 + .02 + q * alto * subir + (1 - subir) * Math.sin(t * 2 + i * 1.7) * .15, .9);
      b.scale.setScalar(Math.max(.001, on * k * Math.min(1, q * 5) * Math.min(1, (1 - q) * 3)));
      b.rotation.z = Math.sin(t * 3 + i) * .2; A.parpadea(b, t + i * .7, i * .37); }); };

  // ---------- 1 · gancho: inclinas la vela… y la flama sigue apuntando arriba ----------
  escena('gancho', {
    setup() { casa(); this.m = mesita(-.35, .35, 1.3);
      this.v = PM.vela([-.35, .4, .35], { cara: true }); this.v.scale.setScalar(1.45);
      this.fa = PM.flechaAire([-.35, 2.35, .8], null, 1.2); this.fa.rotation.z = Math.PI / 2; this.fa.color(0xffc83d);
      this.q = PM.pregunta([.55, 2.2, 1.2], .85);
      this.p = PM.chibi([.92, .02, .45], { logo: true, boca: 'feliz', mira: -1, escala: .66 }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('siempre') - .1, tap = c.w('apunta') - .1, tar = c.w('arriba?') - .1;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t); A.parpadea(this.v, t + .4, .8);
      this.v.scale.setScalar(1.45 * pop(t, -.3, .4));
      const ki = ease(cl((t - ts) / .35)); this.v.rotation.z = ki * Math.sin((t - ts) * 4.2) * .5;
      this.v.update(t, {});
      const rv = this.v.rotation.z, hv = this.v.puntaY * 1.45 - .2; this.fa.scale.setScalar(1.2 * pop(t, tap, .35)); this.fa.position.set(-.35 - Math.sin(rv) * hv, .4 + Math.cos(rv) * hv + .55 + Math.sin(t * 6) * .04, .8);
      this.q.scale.setScalar(.85 * pop(t, tar, .35)); this.q.rotation.z = Math.sin(t * 4) * .12;
      A.preocupa(this.p, t > ts ? .45 : 0); this.p.boca(t > ts ? 'abierta' : 'feliz'); if (t < ts) habla(this.p, t);
      A.ladea(this.p, t > tar ? .3 : 0, -1);
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? -1 : 1) * .9 * ease(cl((t - ts) / .3)); });
      c.ev('whoosh', .05, .4); if (t > ts) c.ev('whoosh', ts, .4); if (t > tap) c.ev('pop', tap, .5); if (t > tar) c.ev('ding', tar, .5);
      CAM(lt, .4, -.05);
      if (t > tar) etiqueta('¡SIEMPRE ARRIBA!', [-.1, -.22, 1.2], lt - tar, 46, '#ffd23d', true);
      rotulo('¿Por qué la flama', 'siempre apunta arriba?', lt - .05, RY);
    }
  });

  // ---------- 2 · el aire caliente es más ligero, sube y estira la flama ----------
  escena('aire', {
    setup() { casa(); this.m = mesita(-.25, .15, 1.1);
      this.v = PM.vela([-.25, .2, .35], { cara: true }); this.v.scale.setScalar(1.6);
      this.bs = calientes(this.v, 6);
      this.p = PM.chibi([1.08, .02, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .45 }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('calienta') - .1, tca = c.w('caliente') - .1, tl = c.w('ligero') - .1, tsu = c.w('sube,') - .1, te = c.w('estirándola') - .1;
      this.v.scale.setScalar(1.6); A.parpadea(this.v, t + .9, .2);
      const ke = ease(cl((t - te) / .5)); this.v.update(t, { estira: ke });
      subenBurbujas(this.bs, this.v, t, tc, pop(t, tc, .3), t > tsu ? .6 : .45);
      A.parpadea(this.p, t + .7, .5); respira(this.p, t); this.p.boca(t > te ? 'abierta' : 'feliz'); A.ladea(this.p, t > tl ? .3 : 0, -1);
      if (t > tc) c.ev('whoosh', tc, .4); if (t > tca) c.ev('pop', tca, .4); if (t > tsu) c.ev('whoosh', tsu, .5); if (t > te) c.ev('ding', te, .5);
      CAM(lt, .3);
      if (t > tsu) etiqueta('¡SUBE!', [.6, 2.3, 1.1], lt - tsu, 56, '#ffd23d', true);
      else if (t > tl) etiqueta('MÁS LIGERO', [.6, 2.3, 1.1], lt - tl, 48, '#ffffff', true);
      else if (t > tca) etiqueta('AIRE CALIENTE', [.6, 2.3, 1.1], lt - tca, 46, '#ffb0a6', true);
      rotulo('El aire caliente', 'sube y la estira', lt - .05, RY);
    }
  });

  // ---------- 3 · al subir jala aire fresco por abajo, con oxígeno ----------
  escena('oxigeno', {
    setup() { casa(); this.m = mesita(-.25, .15, 1.1);
      this.v = PM.vela([-.25, .2, .35], { cara: true }); this.v.scale.setScalar(1.6);
      this.bs = calientes(this.v, 6);
      this.fl = [0, 1, 2, 3].map(i => { const f = PM.flechaAire([0, 0, .95], null, .7); f.lado = i % 2 ? 1 : -1; f.f = i < 2 ? 0 : .5; f.rotation.z = f.lado > 0 ? Math.PI : 0; f.color(FRIO); return f; });
      this.p = PM.chibi([1.08, .02, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .45 }); },
    update(lt, c) {
      const t = tw(lt), tj = c.w('jala') - .1, tf = c.w('fresco') - .1, ta = c.w('abajo') - .1, tal = c.w('alimenta') - .1, to = c.w('oxígeno') - .1;
      this.v.scale.setScalar(1.6); A.parpadea(this.v, t + .5, .6);
      const kal = ease(cl((t - tal) / .4)); this.v.update(t, { estira: .75 + .25 * kal * (1 + Math.sin(t * 8) * .3) });
      subenBurbujas(this.bs, this.v, t, -1, 1, .6);
      const yb = this.v.position.y + (this.v.topY + .02) * 1.6, xv = this.v.position.x;
      this.fl.forEach(f => { const q = (t * .8 + f.f) % 1, d = lerp(1.15, .3, q), k = pop(t, tj, .3) * Math.min(1, q * 5) * Math.min(1, (1 - q) * 5);
        f.position.set(xv - f.lado * -d, yb - .05 + Math.sin(t * 5 + f.f * 6) * .03, .95); f.scale.setScalar(Math.max(.001, .7 * k)); });
      A.parpadea(this.p, t + .3, .5); respira(this.p, t); this.p.boca(t > to ? 'abierta' : 'feliz'); if (t < tj) habla(this.p, t); A.ladea(this.p, t > ta && t < to ? .3 : 0, -1);
      if (t > tj) c.ev('whoosh', tj, .5); if (t > tf) c.ev('pop', tf, .4); if (t > tal) c.ev('whoosh', tal, .4); if (t > to) c.ev('ding', to, .5);
      CAM(lt, .3);
      if (t > to) etiqueta('¡OXÍGENO!', [.6, 2.3, 1.1], lt - to, 54, '#8fd3ff', true);
      else if (t > ta) etiqueta('POR ABAJO', [.6, 2.3, 1.1], lt - ta, 48, '#ffffff', true);
      else if (t > tf) etiqueta('AIRE FRESCO', [.6, 2.3, 1.1], lt - tf, 48, '#8fd3ff', true);
      rotulo('Jala aire fresco', 'con oxígeno por abajo', lt - .05, RY);
    }
  });

  // ---------- 4 · en el espacio el aire caliente no sube: ¡bolita azul! ----------
  escena('espacio', {
    setup() { this.n = espacio();
      this.p = PM.chibi([-.62, .75, .3], { logo: true, boca: 'feliz', mira: 1, escala: .55 });
      this.ca = PM.cascoAstronauta(this.p);
      this.v = PM.vela([.5, .75, .4], { cara: true, barro: false }); this.v.scale.setScalar(1.5);
      this.bs = calientes(this.v, 5); },
    update(lt, c) {
      const t = tw(lt), te = c.w('espacio') - .1, tno = c.w('no') - .1, tfl = c.w('flama') - .1, tbo = c.w('bolita') - .15;
      this.n.update(t); this.ca.aparece(1); this.ca.foco(t);
      this.p.position.set(-.62 + Math.sin(t * .9) * .05, .75 + Math.sin(t * 1.4) * .07, .3); this.p.rotation.z = Math.sin(t * .8) * .1;
      A.parpadea(this.p, t + .9, .5); this.p.boca(t > tbo ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tno && t < tbo ? .4 : 0);
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (.7 + .15 * Math.sin(t * 2 + i)); });
      this.v.scale.setScalar(1.5 * pop(t, 0, .4)); this.v.position.set(.5 + Math.sin(t * 1.1) * .05, .75 + Math.sin(t * 1.6 + 1) * .08, .4); this.v.rotation.z = -.35 + Math.sin(t * .9) * .25;
      A.parpadea(this.v, t + .2, .7);
      const km = ease(cl((t - tfl) / Math.max(.4, tbo - tfl))); this.v.update(t, { micro: km });
      subenBurbujas(this.bs, this.v, t, te, (1 - km), .5, 0);
      if (t > te) c.ev('whoosh', te, .5); if (t > tno) c.ev('pop', tno, .4); if (t > tbo) c.ev('ding', tbo, .6);
      cam([0, 1.2, lerp(10.5, 10.1, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      if (t > tbo) etiqueta('¡BOLITA AZUL!', [-.4, 2.3, .9], lt - tbo, 54, '#8fd3ff', true);
      else if (t > tno) etiqueta('NO SUBE', [-.4, 2.3, .9], lt - tno, 50, '#ffb0a6', true);
      else if (t > te) etiqueta('EN EL ESPACIO', [-.4, 2.3, .9], lt - te, 46, '#ffffff', true);
      rotulo('En el espacio…', '¡una bolita azul!', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿soplando o con los dedos? ----------
  escena('remate', {
    setup() { casa(); this.p = PM.chibi([-.05, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.m = mesita(1.12, .42, .5, .6); this.v = PM.vela([1.12, .47, .75], { cara: true }); this.v.scale.setScalar(.75);
      this.ls = [[0, 'SOPLANDO', 0xff8a3d, '#c4561a'], [1, 'CON LOS DEDOS', 0x3d9bff, '#2b5fd6']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('soplando') - .2, tb = c.w('dedos?') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t); A.parpadea(this.v, t + .3, 1.1); this.v.update(t, {});
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tú cómo apagas', 'las velas?', lt - .05, RY);
    }
  });
  P.cierre();
}
