// Short 31-dic 13:30 (~30 s) · CARTULINA CHIBI · ¿Por qué después de gritar ¡feliz año! amaneces ronco?
// La voz sale de las cuerdas (pliegues) vocales, que vibran y chocan entre sí cientos de veces por segundo. Gritar las hace chocar más fuerte:
// se irritan y se hinchan; hinchadas vibran más lento e irregular y la voz sale ronca. Truco: agua y descanso de la voz.
// Fuentes: NIH News in Health (Keep your voice sound), PBS NewsHour (Take care of your voice if you're yelling this weekend),
// The Conversation (Why might you wake up without a voice?), NIDCD (Hoarseness).
// Pieza nueva: PM.cuerdasVocales (cuerdas vocales vistas desde arriba que respiran, vibran, chocan con chispitas y se hinchan).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-31-1330-voz-ronca.json OUT ../ejemplos/2026-12-31-1330-voz-ronca.js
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
  const guirnalda = (y, z) => { const g = group([0, y, z]); const cols = [RO, AM, AZ, VE, MO];
    for (let i = 0; i < 9; i++) { const x = -1.6 + i * .4, yy = -Math.sin(i / 8 * Math.PI) * .18;
      PM.pz(F.poly([[-.13, 0], [.13, 0], [0, -.26]]), cols[i % 5], [x, yy, 0], g, { tinta: .01, papel: .035 }); } return g; };
  // tarjeta blanca con una ONDA de voz (lisa o chueca) que se dibuja de izquierda a derecha: g.dibuja(k)
  const tarjetaOnda = (pos, chueca, col) => { const g = group(pos), W = 1.0, H = .62;
    PM.pz(F.rect(W, H, .06), 0xffffff, [0, 0, 0], g, { tinta: .016, papel: .05 });
    PM.det(F.rect(W - .12, .012, 0), 0xd8d2e6, [0, 0, .014], g);
    const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = -W * .42 + u * W * .84;
      const y = chueca ? (Math.sin(u * 22) * .11 + Math.sin(u * 53 + 1) * .07 + Math.sin(u * 9.3) * .05) : Math.sin(u * Math.PI * 6) * .17; pts.push([x, y]); }
    const lin = group([-W * .42, 0, .02], g); PM.det(P.tubo(pts.map(([x, y]) => [x + W * .42, y]), .028, .028), col, [0, 0, 0], lin);
    g.dibuja = k => { lin.scale.x = Math.max(.001, k); }; g.dibuja(0); return g; };

  // ---------- 1 · gancho: ¡FELIZ AÑO! a todo pulmón… y luego la mano a la garganta: ¿ronco? ----------
  escena('gancho', {
    setup() { cuarto(FIESTA); guirnalda(2.45, -1.6);
      this.co = PM.confeti({ n: 16, z: .9 });
      this.p = prota([0, .02, .4], .72); this.gf = PM.gorroFiesta(this.p, {});
      this.on = PM.ondas([.32, 1.5, .6], 1, MO);
      this.ir = PM.ondasCalor([.3, -.36, .12], this.p.head, { color: RO, largo: .22, sep: .09, grosor: .03 });
      this.L = cartel([0, 2.3, 1.2], '¡FELIZ AÑO!', RO, '#c62828', 1.6, .42);
      this.R = cartel([0, 2.3, 1.25], '¿RONCO?', MO, '#3f2a99', 1.25, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tf = c.w('¡feliz') - .1, ta = c.w('amaneces') + .05;
      const ron = t > ta, kr = ease(cl((t - ta) / .35));
      this.co.lluvia(t, 1 - kr); this.gf.mece(t); this.on.update(t, (!ron && t > tf - .3) ? 1 : 0);
      A.parpadea(p, t, .9); respira(p, t);
      const [b0, b1] = p.brazos; const arr = ease(cl((t - tf + .3) / .3)) * (1 - kr);
      b0.rotation.z = b0.r0 - lerp(.15, 2.4, arr) - Math.sin(t * 9) * .08 * arr;
      b1.rotation.z = b1.r0 + lerp(.15, 2.4, arr) + Math.sin(t * 9 + 1) * .08 * arr;
      this.ir.visible = kr > .05; this.ir.update?.(t, kr);
      if (ron) A.tiembla(p, t, .35 * kr, 0);
      p.boca(ron ? 'apretada' : (t > tf - .3 ? 'abierta' : 'feliz')); A.preocupa(p, kr * .9);
      if (!ron) habla(p, t); else p.head.rotation.z = p.head.r0 + Math.sin(t * 2) * .03 - .08;
      this.L.scale.setScalar(pop(t, tf) * (1 - ease(cl((t - ta + .25) / .2))) + .001); this.L.rotation.z = Math.sin(t * 9) * .04;
      this.R.scale.setScalar(pop(t, ta)); this.R.rotation.z = Math.sin(t * 2.6) * .05;
      if (t > tf) c.ev('pop', tf, .3); if (t > ta) c.ev('pop', ta, .3); c.ev('whoosh', .05, .5);
      cam([0, 1.2, lerp(10.4, 9.7, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Amaneces ronco?', 'después de gritar', lt - .05, RY);
    }
  });

  // ---------- 2 · cuerdas: vistas desde arriba, respiran abiertas y al hablar chocan rapidísimo ----------
  escena('cuerdas', {
    setup() { diorama(ROSA);
      this.cv = PM.cuerdasVocales([0, 1.05, .5], { s: 1.12 });
      this.L = cartel([0, 2.35, 1.2], 'CUERDAS VOCALES', MO, '#3f2a99', 1.75, .36);
      this.N = cartel([0, -.28, 1.3], 'CIENTOS DE VECES\nPOR SEGUNDO', RO, '#c62828', 1.6, .44); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cuerdas') - .15, tch = c.w('chocan') - .1, tn = c.w('cientos') - .1;
      const vi = ease(cl((t - tch) / .25)), ab = 1 - ease(cl((t - tch + .4) / .4));
      this.cv.update(t, { abre: ab * (.75 + .25 * Math.sin(t * 2.5)), vibra: vi });
      this.cv.cuerdas.forEach((cu, i) => A.parpadea(cu, t, .4 + i * 1.3));
      this.cv.rotation.z = Math.sin(t * 1.3) * .03;
      this.L.scale.setScalar(pop(t, tc)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      this.N.scale.setScalar(pop(t, tn)); this.N.rotation.z = -.03 + Math.sin(t * 2.6) * .03;
      if (t > tc) c.ev('pop', tc, .3); if (t > tn) c.ev('pop', tn, .3); c.ev('whoosh', .05, .4);
      cam([0, 1.2, lerp(9.6, 10.3, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Tu voz: dos cuerdas', 'que chocan muy rápido', lt - .05, RY);
    }
  });

  // ---------- 3 · grito: chocan fuertísimo (chispitas) y se hinchan ----------
  escena('grito', {
    setup() { diorama(ROSA);
      this.cv = PM.cuerdasVocales([0, 1.05, .5], { s: 1.12 });
      this.on = PM.ondas([-1.4, 1.95, .9], 1, RO);
      this.L = cartel([0, 2.35, 1.2], '¡AAAAAH!', RO, '#c62828', 1.3, .38);
      this.N = cartel([0, -.27, 1.3], 'SE HINCHAN', MO, '#3f2a99', 1.4, .36); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('gritar') - .1, tl = c.w('lastiman') - .1, th = c.w('hinchan') - .15;
      const cq = ease(cl((t - tg) / .3)) * (1 - .6 * ease(cl((t - th) / .5))), hi = ease(cl((t - tl) / (th - tl + .4)));
      this.cv.update(t, { choca: cq, hincha: hi, vibra: .4 });
      this.cv.cuerdas.forEach((cu, i) => A.parpadea(cu, t, 1.1 + i * 1.5));
      this.on.update(t, t > tg && t < th + .3 ? 1 : 0);
      this.L.scale.setScalar(pop(t, tg)); this.L.rotation.z = Math.sin(t * 11) * .05;
      this.N.scale.setScalar(pop(t, th)); this.N.rotation.z = Math.sin(t * 2.6) * .04;
      if (t > tg) c.ev('whoosh', tg, .5); if (t > th) c.ev('pop', th, .3);
      cam([0, 1.2, lerp(10.3, 9.5, ease(cl(lt / 3.7)))], [0, 1.15, 0], 34);
      rotulo('Al gritar chocan fuerte', 'y se hinchan', lt - .05, RY);
    }
  });

  // ---------- 4 · ronca: hinchadas vibran lento y chueco → la onda de la voz sale toda chueca ----------
  escena('ronca', {
    setup() { diorama(ROSA);
      this.cv = PM.cuerdasVocales([-.72, 1.15, .5], { s: .72 });
      this.ta = tarjetaOnda([.68, 1.55, .6], false, VE); this.tb = tarjetaOnda([.68, .72, .6], true, RO);
      this.ma = PM.marca([1.14, 1.82, .75], true, .45); this.mb = PM.marca([1.14, .99, .75], false, .45);
      this.L = cartel([0, 2.4, 1.2], 'LENTO Y CHUECO', MO, '#3f2a99', 1.65, .36);
      this.N = cartel([0, -.27, 1.3], 'VOZ RONCA', RO, '#c62828', 1.3, .36); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('vibran') - .1, tle = c.w('lento') - .1, tr = c.w('ronca') - .15;
      this.cv.update(t, { hincha: 1, vibra: 1 }); this.cv.cuerdas.forEach((cu, i) => A.parpadea(cu, t, .7 + i * 1.4));
      this.ta.dibuja(ease(cl(lt / .8))); this.tb.dibuja(ease(cl((t - tv) / 1.4)));
      this.ma.scale.setScalar(pop(t, .5) * .45); this.mb.scale.setScalar(pop(t, tr) * .45);
      this.ta.rotation.z = Math.sin(t * 1.7) * .02; this.tb.rotation.z = Math.sin(t * 1.9 + 1) * .02;
      this.L.scale.setScalar(pop(t, tle)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      this.N.scale.setScalar(pop(t, tr)); this.N.rotation.z = Math.sin(t * 2.6) * .04;
      if (t > tle) c.ev('pop', tle, .3); if (t > tr) c.ev('pop', tr, .3); c.ev('whoosh', .05, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Vibran lento y chueco', 'y la voz sale ronca', lt - .05, RY);
    }
  });

  // ---------- 5 · truco: vaso de agua y la voz a descansar (con su almohadita) ----------
  escena('truco', {
    setup() { cuarto(0xf6d7b8);
      this.ca = PM.calendarioPared([.1, 1.85, -1.6], { mes: 'ENERO', w: 1.1, h: 1.05, hojas: 2 });
      this.p = prota([-.62, .02, .4], .7);
      const br = this.p.brazos[1]; this.mano = group([0, -.5, .1], br);
      this.v = PM.vasoHielos([0, -.12, 0], { w: .3, h: .44, liquido: 0x8fd3ff, n: 0 }, this.mano); this.v.llena(.8); this.v.espuma.visible = false;
            this.A1 = cartel([.72, 1.55, 1.1], 'TOMA AGUA', AZ, '#1f5fbf', 1.1, .34);
      this.A2 = cartel([.72, 1.0, 1.1], 'DESCANSA\nLA VOZ', VE, '#167a68', 1.1, .5);
      this.ok = PM.marca([1.05, .45, 1.1], true, .6); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tag = c.w('agua') - .15, td = c.w('descansar') - .1, tp = c.w('días') - .1;
      A.parpadea(p, t, .5); respira(p, t);
      const br = p.brazos[1], kv = ease(cl((t - tag + .3) / .35)) * (1 - ease(cl((t - td) / .4)) * .5);
      br.rotation.z = br.r0 + lerp(.15, 1.5, kv) + Math.sin(t * 4) * .03; this.mano.rotation.z = -br.rotation.z + br.r0;
      this.mano.visible = kv > .05 || t > td;
      const des = ease(cl((t - td) / .4)); p.boca(des > .5 ? 'feliz' : 'abierta'); if (des < .5) habla(p, t); else p.head.rotation.z = p.head.r0 + .12 * des;
            this.A1.scale.setScalar(pop(t, tag)); this.A1.rotation.z = Math.sin(t * 2.4) * .04;
      this.A2.scale.setScalar(pop(t, td)); this.A2.rotation.z = Math.sin(t * 2.6 + 1) * .04;
      this.ok.scale.setScalar(pop(t, tp) * .6);
      if (t > tag) c.ev('pop', tag, .3); if (t > td) c.ev('pop', td, .3); if (t > tp) c.ev('ding', tp, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Truco', 'agua y descanso', lt - .05, RY);
    }
  });

  // ---------- 6 · remate: ¿tú gritas la cuenta regresiva o nomás abrazas? ----------
  escena('remate', {
    setup() { cuarto(FIESTA); guirnalda(2.45, -1.6);
      this.p = prota([-.05, .02, .4], .72); this.gf = PM.gorroFiesta(this.p, {});
      this.ls = [[0, '¡GRITO!', RO, '#c62828'], [1, 'ABRAZO', MO, '#3f2a99']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .55, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('gritas') - .2, tb = c.w('abrazas') - .25;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02; this.gf.mece(t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y tú qué haces?', 'gritas o abrazas', lt - .05, RY);
    }
  });
  P.cierre();
}
