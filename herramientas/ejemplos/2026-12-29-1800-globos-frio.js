// Short 29-dic 18:00 (~27 s) · CARTULINA CHIBI · ¿Por qué tus globos amanecen arrugados con el frío?
// Ley de Charles: al enfriarse, las moléculas del gas van más lento, chocan menos con la pared y el gas ocupa menos espacio: el globo se
// encoge aunque no se le haya salido nada. En un cuarto calientito el gas se expande y el globo se vuelve a inflar.
// Fuentes: Sciencing (Does cold air cause latex helium-filled balloons to deflate?), Scientific American (Size-changing science), CU Boulder (Shrinking balloon).
// Pieza nueva: PM.globoGas (globo por dentro con bolitas de gas que se frenan y se juntan con el frío).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-29-1800-globos-frio.json OUT ../ejemplos/2026-12-29-1800-globos-frio.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, FRIO = 0xcfe6f5, TIBIO = 0xf6d7b8;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff;
  const COLS = [0xff5b7a, 0xffc83d, 0x3d9bff];
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const cuarto = (pared) => { ambiente({ top: pared, bottom: pared, fog: pared, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ pared, sinVentana: true, cuadro: [7, 1.7, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // ventanita escarchada de cartulina (marco + vidrio azul pálido + copitos)
  const ventana = (pos) => { const g = group(pos); PM.pz(F.rect(1.1, .9, .04), 0xffffff, [0, 0, 0], g, { tinta: .016, papel: .05 });
    PM.det(F.rect(.96, .76, .03), 0xa9d6f5, [0, 0, .014], g); PM.det(F.rect(.04, .76), 0xffffff, [0, 0, .02], g); PM.det(F.rect(.96, .04), 0xffffff, [0, 0, .02], g);
    for (const [x, y] of [[-.36, .28], [.3, -.24], [-.2, -.26], [.38, .26], [.05, .1]]) PM.det(F.estrella(6, .07, .03), 0xffffff, [x, y, .024], g); return g; };
  // calentador eléctrico de cartulina: caja con rejillas naranjas que brillan
  const calentador = (pos) => { const g = group(pos); PM.pz(F.rect(.7, .8, .06), 0xe9eef5, [0, .4, 0], g, { tinta: .016, papel: .05 });
    g.barras = [0, 1, 2].map(i => PM.pz(F.rect(.5, .08, .03), 0xff7a3d, [0, .62 - i * .17, .02], g, { tinta: .008, papel: false }));
    g.barras.forEach(b => b.children[0].material = b.children[0].material.clone());
    PM.det(F.rect(.5, .06), 0x9aa3b5, [0, .1, .02], g);
    g.ondas = PM.ondasCalor([0, .95, .05], g, { n: 3, largo: .4, sep: .16, color: 0xff5b4d });
    g.update = (t, k = 1) => { g.barras.forEach((b, i) => b.children[0].material.color.setHex(new THREE.Color(0xc9a08a).lerp(new THREE.Color(0xff6a2a), k * (.8 + .2 * Math.sin(t * 6 + i))).getHex())); g.ondas.update(t, k); };
    return g; };
  const ramo = (pos, n = 3, es = 1) => Array.from({ length: n }, (_, i) => { const b = PM.globo([pos[0] + (i - (n - 1) / 2) * .34 * es, pos[1], pos[2] + i * .02], { color: COLS[i % 3], r: .3 * es, hilo: .95 * es, cara: true });
    b.f = i * 1.3; return b; });

  // ---------- 1 · gancho: amanece, los globos están chiquitos y arrugados… ¿se ponchó? No ----------
  escena('gancho', {
    setup() { cuarto(FRIO); ventana([-1.0, 1.75, -1.6]);
      this.gs = ramo([.62, .02, .2], 3, .95);
      this.p = prota([-.5, .02, .4], .68); PM.gorro([0, 0, .05], 0xff6b5b, {}, this.p.head); this.bu = PM.bufanda(this.p, 0x3d9bff);
      this.al = PM.aliento([.3, -.27, .05], this.p.head, { n: 3 });
      this.L = cartel([.62, 2.15, 1.2], 'PONCHADO', RO, '#c62828', 1.3, .36);
      this.X = group([.62, 2.15, 1.3]); for (const a of [.5, -.5]) PM.pz(F.rect(1.2, .08, .03), RO, [0, 0, 0], this.X, { tinta: .01, papel: .03, rot: a }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ta = c.w('arrugados') - .2, tp = c.w('ponchan') - .2, tm = c.w('muchas') - .1;
      this.bu.mece?.(t); this.al.update(t, 1, 1);
      this.gs.forEach((g, i) => { g.desinfla(.75); g.mece(t, .05, g.f); g.cara(t > ta ? 'triste' : 'feliz'); A.parpadea(g, t, g.f); });
      A.parpadea(p, t, .9); respira(p, t); if (t < 3.6) habla(p, t);
      const b0 = p.brazos[1]; b0.rotation.z = b0.r0 + (t > ta ? .9 + Math.sin(t * 5) * .08 : .2);
      p.boca(t < ta ? 'abierta' : (t < tm ? 'triste' : 'abierta')); A.preocupa(p, t > ta && t < tp + .3 ? .9 : .2); A.ladea(p, t > ta ? .2 : 0, 1);
      this.L.scale.setScalar(pop(t, tm)); this.L.rotation.z = Math.sin(t * 2.4) * .05;
      this.X.scale.setScalar(pop(t, tp + .2)); this.X.rotation.z = this.L.rotation.z;
      if (t > tm) c.ev('pop', tm, .3); if (t > tp + .2) c.ev('pop', tp + .2, .3); c.ev('whoosh', .05, .5);
      cam([0, 1.2, lerp(10.4, 9.6, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Globos arrugados?', 'no siempre se ponchan', lt - .05, RY);
    }
  });

  // ---------- 2 · gas: por dentro, el frío frena las bolitas de gas y se juntan ----------
  escena('gas', {
    setup() { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.co = PM.copos({ n: 6, x0: -1.45, x1: 1.45, y0: -.2, y1: 3.0, z: 1.1 });
      this.g = PM.globoGas([-.15, 1.25, .5], { r: .78 }); this.g.fl.children[2].visible = false;
      this.th = PM.termometro([1.05, .55, .7], { h: 1.1, copo: true });
      this.L = cartel([-.15, 2.3, 1.3], 'MENOS ESPACIO', AZ, '#1f3f9e', 1.5, .32); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frío') - .1, tj = c.w('junte') - .3, te = c.w('espacio') - .4;
      const fr = ease(cl((t - tf) / 2.4)); this.g.update(t, fr * .5); this.g.cara(fr > .3 ? 'abierta' : 'feliz'); A.parpadea(this.g, t, .3);
      this.g.position.y = 1.25 + Math.sin(t * 1.8) * .04; this.g.rotation.z = Math.sin(t * 1.5) * .04;
      this.g.flechas(ease(cl((t - tj) / .5)));
      this.th.nivel(1 - .8 * fr); this.co.update(t, 1);
      this.L.scale.setScalar(pop(t, te)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      if (t > tf) c.ev('whoosh', tf, .4); if (t > te) c.ev('pop', te, .3);
      cam([0, 1.2, lerp(9.8, 10.4, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('El frío lo junta', 'el gas ocupa menos', lt - .05, RY);
    }
  });

  // ---------- 3 · encoge: el globo se hace chiquito, pero tiene el MISMO gas ----------
  escena('encoge', {
    setup() { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.co = PM.copos({ n: 6, x0: -1.45, x1: 1.45, y0: -.2, y1: 3.0, z: 1.1 });
      this.g = PM.globoGas([0, 1.2, .5], { r: .78 });
      this.L = cartel([0, 2.3, 1.3], 'MISMO GAS', VE, '#0d6b58', 1.3, .34);
      this.N = cartel([0, -.25, 1.3], 'NO SE SALIÓ NADA', AM, '#8a5a00', 1.7, .3); },
    update(lt, c) {
      const t = tw(lt), te = c.w('encoge') - .3, tn = c.w('salido') - .4;
      const fr = .5 + .5 * ease(cl((t - te) / 1.0)); this.g.update(t + 4, fr); this.g.flechas(0);
      this.g.cara(t > tn ? 'feliz' : 'abierta'); A.parpadea(this.g, t, .8); this.g.rotation.z = Math.sin(t * 1.5) * .04; this.co.update(t, 1);
      this.L.scale.setScalar(pop(t, te + .3)); this.L.rotation.z = Math.sin(t * 2.2) * .04;
      this.N.scale.setScalar(pop(t, tn)); this.N.rotation.z = Math.sin(t * 2.6) * .04;
      if (t > te) c.ev('whoosh', te, .4); if (t > tn) c.ev('ding', tn, .3);
      cam([0, 1.2, lerp(10.2, 9.6, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Se encoge', 'pero no se ponchó', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: en un cuarto calientito se vuelve a inflar solito ----------
  escena('truco', {
    setup() { cuarto(TIBIO);
      this.ca = calentador([1.0, .02, -.3]);
      this.th = PM.termometro([1.05, 1.5, .1], { h: .8, color: 0xff4d5e });
      this.p = prota([-.6, .02, .4], .66);
      this.gs = ramo([.2, .02, .5], 3, .95);
      this.L = cartel([-.15, 2.3, 1.3], 'CUARTO CALIENTITO', RO, '#c62828', 1.75, .32); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('calientito') - .3, ti = c.w('inflar') - .9, p = this.p;
      const k = ease(cl((t - ti) / 1.0)); this.ca.update(t, cl((t - tc + .3) / .5)); this.th.nivel(.3 + .6 * cl((t - tc) / 1.2));
      this.gs.forEach((g, i) => { g.desinfla(.75 * (1 - k)); g.mece(t, .06, g.f); g.cara(k > .6 ? 'feliz' : 'triste'); A.parpadea(g, t, g.f + .4); });
      A.parpadea(p, t, .5); respira(p, t); habla(p, t);
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + (k > .5 ? 1.9 + Math.sin(t * 7) * .15 : .3);
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - (k > .5 ? 1.9 + Math.sin(t * 7 + 1) * .15 : .3);
      p.boca(k > .5 ? 'feliz' : 'abierta'); A.ladea(p, .1 * Math.sin(t * 2), 1);
      this.L.scale.setScalar(pop(t, tc)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      if (t > tc) c.ev('pop', tc, .3); if (t > ti + .9) c.ev('ding', ti + .9, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Truco', 'llévalo a lo calientito', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿los tiras o los revives? ----------
  escena('remate', {
    setup() { cuarto(TIBIO);
      this.gs = ramo([.95, .02, -.4], 2, .8);
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'LOS TIRO', RO, '#c62828'], [1, 'LOS REVIVO', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .6, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('tiras') - .2, tb = c.w('revives') - .25;
      this.gs.forEach((g, i) => { g.desinfla(i ? .7 : 0); g.mece(t, .05, g.f); g.cara(i ? 'triste' : 'feliz'); A.parpadea(g, t, g.f + .2); });
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y tú qué haces?', 'los tiras o los revives', lt - .05, RY);
    }
  });
  P.cierre();
}
