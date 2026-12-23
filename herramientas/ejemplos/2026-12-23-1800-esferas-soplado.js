// Short 23-dic 18:00 (~26 s) · CARTULINA CHIBI · Navidad Cósmica ep. 25: las esferas del árbol nacieron del vidrio soplado.
// Lauscha, Alemania (tradición: vidriero sin dinero para manzanas hizo frutas de vidrio; ~1847-1848); se sopla vidrio caliente y por dentro
// se platea; en Chignahuapan, Puebla, uno de cada cinco habitantes es soplador de vidrio. Fuentes: Thüringen entdecken, Atlas Obscura, México Desconocido.
// Pieza nueva: PM.sopladorVidrio (caña con burbuja que se calienta al rojo, se infla, se platea; fogata de papel).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-23-1800-esferas-soplado.json OUT ../ejemplos/2026-12-23-1800-esferas-soplado.js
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
  const RO = 0xe8283c, VE = 0x2e8b57, DO = 0xffc83d, AZ = 0x3d9bff;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const artesano = (pos, es = .55, o = {}) => PM.chibi(pos, { escala: es, ropa: 0xc0532f, pantalon: 0x3a3a4a, colPelo: 0x2b1a10, boca: 'feliz', mira: 1, ...o });
  const exterior = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // esfera de árbol suelta (vidrio de color con brillo y tapita dorada)
  const esfera = (pos, r, col, parent = null) => { const g = group(pos, parent);
    PM.pz(F.circ(r), col, [0, 0, 0], g, { tinta: .012, papel: .03 });
    PM.det(F.elipse(r * .22, r * .12), 0xffffff, [-r * .4, r * .42, .02], g, .6); PM.det(F.circ(r * .07), 0xffffff, [-r * .12, r * .6, .02], g);
    PM.pz(F.rect(r * .5, r * .22, .02), DO, [0, r * 1.05, .005], g, { tinta: .01, papel: false }); return g; };
  // fruta de vidrio (esfera con hojita)
  const frutaVidrio = (pos, r, col, parent = null) => { const g = esfera(pos, r, col, parent); PM.det(F.elipse(r * .3, r * .13), VE, [r * .3, r * 1.15, .03], g, .5); return g; };
  // casita alpina de cartulina con nieve en el techo
  const casita = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(1.0, .8, .02), 0xf4e3c3, [0, .4, 0], g, { tinta: .014, papel: .05 });
    PM.pz(F.poly([[-.66, .78], [0, 1.36], [.66, .78]]), 0xa0442c, [0, 0, .01], g, { tinta: .014, papel: .05 });
    PM.det(F.poly([[-.5, 1.0], [0, 1.4], [.5, 1.0], [.3, 1.08], [0, 1.26], [-.3, 1.08]]), 0xffffff, [0, 0, .03], g);
    PM.pz(F.rect(.24, .42, .02), 0x7a4f2a, [.2, .21, .02], g, { tinta: .01, papel: false });
    PM.pz(F.rect(.24, .22, .02), 0xffe08a, [-.22, .48, .02], g, { tinta: .01, papel: false });
    for (const x of [-.22]) { PM.det(F.rect(.02, .22, .002), 0x7a4f2a, [x, .48, .035], g); PM.det(F.rect(.24, .02, .002), 0x7a4f2a, [x, .48, .035], g); }
    PM.pz(F.rect(.14, .3, .02), 0x8a8a96, [-.32, 1.25, -.02], g, { tinta: .01, papel: .03 });
    return g; };

  // ---------- 1 · gancho: una esfera se infla de un tubito y se cuelga sola en el árbol ----------
  escena('gancho', {
    setup() { exterior(); this.cp = PM.copos({ z: .9, y0: -.2 }); this.cp.cs.forEach(sombraNo);
      this.pino = PM.pinoNavidad([.72, 0, -.2], { s: .95, esferas: false }); sombraNo(this.pino);
      this.p = prota([-.92, .02, .4], .55);
      this.s = PM.sopladorVidrio([-.84, .86, .62], { largo: .5, r: .16, inc: .12, color: RO }); sombraNo(this.s);
      this.e = esfera([0, 0, .8], .16, RO); sombraNo(this.e);
      this.L = cartel([-.35, 2.15, .9], '¡FUUU!', AZ, '#1f3f9e', 1.0, .38); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('soplido') - .05, p = this.p, s = this.s, e = this.e;
      this.cp.update(t); this.pino.update?.(t);
      const inf = ease(cl((t - .1) / (ts - .35))), so = t < ts ? 1 : 0;
      s.update(t, { infla: inf, sopla: so });
      A.parpadea(p, t, 1.1); respira(p, t, .02);
      p.boca(t < ts ? 'apretada' : 'feliz'); p.head.scale.x = t < ts ? 1.04 + Math.sin(t * 6) * .015 : 1;
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + 1.25; // sostiene la caña
      if (t > ts) { A.ladea(p, .25, -1); b1.rotation.z = b1.r0 + 1.25 + Math.sin(t * 6) * .05; }
      // la esfera se suelta y vuela a una rama del pino
      const kv = ease(cl((t - ts) / .55)); s.bola.visible = t < ts; e.visible = t >= ts;
      const x0 = -.84 + s.punta[0] + .16 * .9 * 0, y0 = .86 + s.punta[1], x1 = .48, y1 = .95;
      e.position.set(lerp(x0 + .1, x1, kv), lerp(y0, y1, kv) + Math.sin(kv * Math.PI) * .4, .8);
      e.rotation.z = t > ts + .55 ? Math.sin((t - ts) * 5) * .25 * Math.max(0, 1 - (t - ts - .55) / 1.2) : -kv * 6.28;
      this.L.scale.setScalar(pop(t, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03;
      if (t > .35) c.ev('whoosh', .35, .3); if (t > ts) c.ev('pop', ts, .4); if (t > ts + .55) c.ev('ding', ts + .55, .3);
      cam([0, 1.2, lerp(10.5, 9.9, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 25', lt - .05, RY);
    }
  });

  // ---------- 2 · origen: vidriero sin dinero para manzanas hace frutas de vidrio ----------
  escena('origen', {
    setup() { exterior(); this.cp = PM.copos({ z: .9, y0: -.2 }); this.cp.cs.forEach(sombraNo);
      this.ca = casita([-.92, 0, -.3], .85); sombraNo(this.ca);
      this.La = cartel([-.92, 1.62, .5], 'ALEMANIA', RO, '#8a0f1f', 1.05, .34);
      this.pino = PM.pinoNavidad([.88, 0, -.2], { s: .82, esferas: false, luces: false }); sombraNo(this.pino);
      this.v = artesano([.02, .02, .45], .52);
      this.m = PM.manzana([.02, 1.42, .8], .17); sombraNo(this.m); this.x = PM.marca([.2, 1.3, .9], false, .55);
      this.fr = [[.62, .5, RO], [1.08, .62, DO], [.78, .95, 0x3fbf6f], [1.0, 1.2, RO], [.86, 1.45, DO]].map(([x, y, col], i) => { const f = frutaVidrio([x, y, .5], .1, col); f.i = i; sombraNo(f); return f; });
      this.Lv = cartel([.3, -.22, 1.0], 'DE VIDRIO', DO, '#8a5a00', 1.15, .36); },
    update(lt, c) {
      const t = tw(lt), td = c.w('dinero') - .1, tm = c.w('manzanas') - .1, tf = c.w('frutas') - .1, v = this.v;
      this.cp.update(t);
      A.parpadea(v, t, .7); respira(v, t, .02, .5);
      const triste = t > td && t < tf; A.preocupa(v, triste ? .9 : 0); v.boca(t > tf ? 'feliz' : triste ? 'apretada' : 'abierta');
      if (t < td) habla(v, t);
      // bolsillos vacíos: manos abiertas a los lados
      const k = ease(cl((t - td) / .3)) * (1 - ease(cl((t - tf) / .3)));
      v.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * .7 * k; });
      if (t > tf) { const b1 = v.brazos[1]; b1.rotation.z = b1.r0 + 1.3 + Math.sin(t * 5) * .1; A.ladea(v, .2, 1); }
      this.m.visible = t > tm && t < tf + .2; this.m.scale.setScalar(pop(t, tm) * (t > tf ? Math.max(.001, 1 - (t - tf) / .2) : 1)); this.m.rotation.z = Math.sin(t * 3) * .1;
      this.x.visible = this.m.visible; this.x.scale.setScalar(pop(t, tm + .2) * .55);
      this.fr.forEach(f => { const t0 = tf + .12 * f.i; f.scale.setScalar(pop(t, t0)); f.rotation.z = Math.sin(t * 3 + f.i) * .12; });
      this.La.scale.setScalar(pop(t, .1)); this.Lv.scale.setScalar(pop(t, c.w('vidrio.') - .15)); this.Lv.rotation.z = Math.sin(t * 2.4) * .03;
      if (t > tm) c.ev('pop', tm, .3); if (t > tf) c.ev('ding', tf, .4);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 4.7)))], [0, 1.15, 0], 34);
      rotulo('Lauscha, Alemania', 'según la tradición, 1847', lt - .05, RY);
    }
  });

  // ---------- 3 · soplado: vidrio al rojo vivo, se sopla como globo y se platea por dentro ----------
  escena('soplado', {
    setup() { exterior();
      this.a = artesano([-1.0, .02, .4], .6);
      this.s = PM.sopladorVidrio([-.91, .94, .62], { largo: 1.05, r: .32, inc: -.06, color: null, fuego: true }); sombraNo(this.s);
      this.Lg = cartel([.55, 2.3, .9], 'COMO GLOBO', AZ, '#1f3f9e', 1.25, .36);
      this.Lp = cartel([.55, -.25, 1.0], 'PLATA POR DENTRO', 0x8a90a0, '#3a3f4a', 1.6, .36); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('calienta') - .1, ts = c.w('sopla') - .1, tg = c.w('globo') - .1, tp = c.w('platea') - .15, a = this.a;
      const inf = .3 + .7 * ease(cl((t - ts) / (tg + .4 - ts))), calor = t < ts ? ease(cl((t - tc + .3) / .5)) : 1 - ease(cl((t - ts) / (tg + .6 - ts)));
      this.s.update(t, { infla: inf, calor, platea: ease(cl((t - tp) / .7)), sopla: t > ts && t < tg + .4 ? 1 : 0, fuego: t < tg + .5 ? 1 : 1 - ease(cl((t - tg - .5) / .4)) });
      A.parpadea(a, t, .4); respira(a, t, .02, .3);
      const sopl = t > ts && t < tg + .4; a.boca(sopl ? 'apretada' : t > tp + .4 ? 'feliz' : 'abierta'); a.head.scale.x = sopl ? 1.05 + Math.sin(t * 6) * .015 : 1;
      const b1 = a.brazos[1]; b1.rotation.z = b1.r0 + 1.25 + Math.sin(t * 2) * .03;
      if (!sopl) habla(a, t, .6);
      this.Lg.scale.setScalar(pop(t, tg)); this.Lg.rotation.z = Math.sin(t * 2.4) * .03;
      this.Lp.scale.setScalar(pop(t, tp)); this.Lp.rotation.z = Math.sin(t * 2.2 + 1) * .03;
      if (t > ts) c.ev('whoosh', ts, .4); if (t > tg) c.ev('pop', tg, .3); if (t > tp) c.ev('ding', tp, .4);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 4.3)))], [0, 1.15, 0], 34);
      rotulo('Vidrio soplado', 'y plateado por dentro', lt - .05, RY);
    }
  });

  // ---------- 4 · Chignahuapan: uno de cada cinco vecinos sopla vidrio ----------
  escena('chignahuapan', {
    setup() { exterior(); this.cp = PM.copos({ z: .9, y0: -.2 }); this.cp.cs.forEach(sombraNo);
      this.Lc = cartel([0, 2.32, .9], 'CHIGNAHUAPAN, PUEBLA', VE, '#0f5a2e', 2.3, .4);
      this.pe = PM.personitas([0, 1.58, .6], 5, { porFila: 5, sep: .5, s: 1.7, color: RO }); sombraNo(this.pe);
      this.a = artesano([-.95, .02, .4], .46);
      this.s = PM.sopladorVidrio([-.89, .72, .62], { largo: .62, r: .2, inc: -.04, color: RO }); sombraNo(this.s);
      this.L5 = cartel([.75, .3, 1.0], '1 DE CADA 5', RO, '#8a0f1f', 1.25, .4); },
    update(lt, c) {
      const t = tw(lt), tch = c.w('chignahuapan') - .15, tu = c.w('uno') - .1, tci = c.w('cinco') - .1, tso = c.w('sopla') - .1, a = this.a;
      this.cp.update(t);
      this.pe.marca(t > tu ? 1 : 0, t); this.pe.scale.setScalar(pop(t, .15, .4));
      this.s.update(t, { infla: .2 + .8 * ease(cl((t - tso + .6) / 1.4)), sopla: t > tso - .6 ? 1 : 0 });
      A.parpadea(a, t, .8); respira(a, t, .02, .9); a.boca('apretada'); a.head.scale.x = 1.04 + Math.sin(t * 6) * .015;
      const b1 = a.brazos[1]; b1.rotation.z = b1.r0 + 1.25 + Math.sin(t * 2) * .03;
      this.Lc.scale.setScalar(pop(t, tch)); this.Lc.rotation.z = Math.sin(t * 2) * .02;
      this.L5.scale.setScalar(pop(t, tci)); this.L5.rotation.z = Math.sin(t * 2.4) * .03;
      if (t > tch) c.ev('pop', tch, .3); if (t > tu) c.ev('ding', tu, .3); if (t > tci) c.ev('pop', tci, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.2)))], [0, 1.15, 0], 34);
      rotulo('Chignahuapan', 'pueblo de esferas', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿esferas de vidrio o de plástico? ----------
  escena('remate', {
    setup() { exterior(); this.cp = PM.copos({ z: .9, y0: -.2 }); this.cp.cs.forEach(sombraNo);
      this.pino = PM.pinoNavidad([1.15, 0, -.5], { s: .8 }); sombraNo(this.pino);
      this.p = prota([0, .02, .4], .66);
      this.ls = [[0, 'VIDRIO', AZ, '#1f3f9e'], [1, 'PLÁSTICO', RO, '#8a0f1f']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.15, .02], tx, { w: 1.05, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('vidrio') - .2, tb = c.w('plástico') - .15, p = this.p;
      this.cp.update(t); this.pino.update?.(t);
      A.parpadea(p, t, 1.1); p.position.x = Math.sin(t * 1.5) * .04; p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      A.ladea(p, t > ta ? .3 + .1 * Math.sin(t * 3) : -.25, t < tb ? -1 : 1); A.preocupa(p, t > tb ? .6 : .2);
      p.boca(t > tb + .3 ? 'apretada' : t < ta ? 'abierta' : 'feliz'); if (t < ta) habla(p, t);
      if (t > ta) c.ev('pop', ta, .5); if (t > tb) c.ev('pop', tb, .5);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y en tu árbol?', 'vidrio o plástico', lt - .05, RY);
    }
  });
  P.cierre();
}
