// Short 21-dic 21:30 (LARGO ~37 s + cierre) · CARTULINA CHIBI · ¿Por qué el recalentado (pozole, mole, tamales) sabe más rico al día siguiente?
// Después de cocinar siguen las reacciones: los compuestos de azufre de la cebolla y el ajo se suavizan, la carne suelta aminoácidos (umami) y
// las especias liposolubles se disuelven en la grasa y se reparten. MITO: dejar enfriar la olla afuera; el USDA dice que la comida caliente
// puede ir directo al refri, antes de dos horas (bacterias entre 4 y 60 °C). Truco: trastes chiquitos y poco hondos; recalentar hasta que hierva.
// Fuentes: Irish Times (Why do leftovers taste so good?), Mental Floss, USDA FSIS (Sobras y seguridad alimentaria), USDA blog (Leftovers).
// Piezas nuevas: PM.ollaBarro (olla de barro con carita, vapor, química, tapa y escarcha) + PM.bacterias (colonia que se multiplica y se congela).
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
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, NA = 0xff8a1a, MOLE = 0x6a2c1c;
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const cocina = () => { ambiente({ top: 0xfff3dc, bottom: 0xfff3dc, fog: 0xfff3dc, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const co = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return co; };
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const mano = (p, i) => group([0, -.5, .08], p.brazos[i]);
  const estallido = (pos, r = .3, col = 0xffd640, parent = null) => { const s = PM.pz(F.estrella(10, r, r * .55), col, pos, parent, { tinta: .014, papel: .04 }); s.scale.setScalar(.001); return s; };
  const animEst = (s, t, t0, d = .45, sMax = 1) => { const q = cl((t - t0) / d); s.visible = t > t0 && q < 1; s.scale.setScalar(Math.max(.001, sMax * (.3 + .9 * q) * (q < .6 ? 1 : 1 - (q - .6) / .4))); s.rotation.z = q * .5; };
  const estufa = (pos, w = .9) => { const g = group(pos);   // estufita de cartulina con hornilla y flamas (g.fuego(k, t)); arriba en y = .5
    PM.pz(F.rect(w, .5, .05), 0xf4f6fb, [0, .25, -.05], g, { tinta: .016, papel: .05 }); PM.det(F.rect(w - .1, .05, .02), 0x34313d, [0, .49, -.02], g);
    for (const x of [-.25, 0, .25]) PM.det(F.circ(.045), 0x34313d, [x * w, .2, -.02], g);
    g.fl = [-2, -1, 0, 1, 2].map(i => { const l = PM.pz(F.gota(.16), i & 1 ? 0xffc83d : 0xff8a3d, [i * w * .12, .56, -.035], g, { tinta: .01, papel: .025 }); l.f = i * 1.7; return l; });
    g.fuego = (k, t) => g.fl.forEach(l => l.scale.set(Math.max(.001, k * (.9 + .15 * Math.sin(t * 11 + l.f))), Math.max(.001, k * (.85 + .25 * Math.sin(t * 13 + l.f * 2))), 1)); return g; };
  const tamal = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);   // tamalito en su hoja
    PM.pz(F.poly([[-.16, -.05], [.16, -.05], [.1, .07], [-.1, .07]]), 0xd8c27a, [0, 0, 0], g, { tinta: .01, papel: .04 }); PM.det(F.elipse(.09, .035), 0xf6d36b, [0, .03, .012], g); return g; };
  const traste = (pos, parent = null) => { const g = group(pos, parent);   // traste chiquito y poco hondo con pozole y tapa azul
    PM.pz(F.rect(.44, .17, .05), 0xe9f6ff, [0, .085, 0], g, { tinta: .012, papel: .04 }); PM.det(F.rect(.38, .07, .03), 0xd8452b, [0, .1, .014], g);
    g.tapa = group([0, .19, .02], g); PM.pz(F.rect(.48, .06, .03), 0x3d9bff, [0, 0, 0], g.tapa, { tinta: .01, papel: .03 }); return g; };

  // ---------- 1 · gancho: la cena del 24 y el recalentado del 25 ----------
  escena('gancho', {
    setup() { cocina();
      this.c24 = PM.calendario([-1.02, 2.05, -.6], 'DIC', 24, { w: .62, h: .7 }); this.c25 = PM.calendario([-1.02, 2.05, -.58], 'DIC', 25, { w: .62, h: .7, color: VE });
      this.p = prota([-.05, .02, -.15], .7);
      this.h = mano(this.p, 1); this.cu = group([0, 0, .04], this.h); PM.pz(F.rect(.05, .3, .02), 0xc9ced8, [0, .1, 0], this.cu, { tinta: .008, papel: false }); PM.pz(F.elipse(.07, .05), 0xc9ced8, [0, .26, 0], this.cu, { tinta: .008, papel: false });
      this.me = PM.mesaCena([0, .02, .35], { w: 2.9, alto: .62 });
      this.po = PM.ollaBarro([.78, .64, .45], { w: .55 });
      this.mo = PM.ollaBarro([-.85, .64, .5], { w: .42, caldo: MOLE, color: 0xc4663a });
      this.ta = [[-.4, .7, .6, .85], [.3, .7, .62, .85], [.42, .74, .6, .75]].map(([x, y, z, s]) => tamal([x, y, z], s));
      this.st = [[-.42, 1.95], [.62, 1.8], [-.3, 2.3]].map(([x, y]) => estallido([x, y, .9], .13, AM));
      this.L = cartel([.3, 2.45, .95], '¡MMM!', NA, '#9a4a00', .9, .36); },
    update(lt, c) {
      const t = tw(lt), p = this.p, td = c.w('día') - .15, tr = c.w('ricos') - .15;
      const k25 = t > td ? 1 : 0; this.c24.visible = !k25; this.c25.scale.setScalar(k25 ? pop(t, td) : .001); this.c25.visible = !!k25; if (t > td) c.ev('ding', td, .4);
      this.c24.columpia(t, .03); if (k25) this.c25.rotation.z = Math.sin(t * 2.4) * .04;
      [this.po, this.mo].forEach((o, i) => { A.parpadea(o, t, .5 + i * 1.1); o.humea(t, 1); o.cara(t > tr ? 'abierta' : 'feliz'); o.position.y = .64 + Math.abs(Math.sin(t * 2.6 + i)) * .015; });
      const b0 = p.brazos[0], b1 = p.brazos[1], kc = ease(cl((t - (tr - .5)) / .45));
      b0.rotation.z = b0.r0 - .25 - Math.sin(t * 3) * .04; b1.rotation.z = b1.r0 + lerp(.5, 2.35, kc) + Math.sin(t * 2.5) * .04; this.cu.rotation.z = -b1.rotation.z + .2;
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < tr) habla(p, t); else A.ladea(p, .2 + .05 * Math.sin(t * 3), 1);
      if (t > tr + .2) p.head.ojos.forEach(e => e.scale.y = .2);
      p.boca(t > tr ? 'feliz' : 'abierta');
      this.st.forEach((s, i) => { s.scale.setScalar(pop(t, tr + .1 + i * .1) * (.85 + .2 * Math.sin(t * 6 + i))); s.rotation.z = t * 1.5 + i; });
      this.L.scale.setScalar(pop(t, tr + .05)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tr) c.ev('pop', tr + .05, .45);
      cam([0, 1.2, lerp(10.7, 10.15, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('El recalentado', '¿por qué sabe mejor?', lt - .05, RY);
    }
  });

  // ---------- 2 · reacciones: se apaga la estufa, la olla entra al refri y la química sigue ----------
  escena('reacciones', {
    setup() { cocina();
      this.es = estufa([-.78, .02, .1], .95);
      this.rf = PM.refri([.62, .02, -.35], { w: 1.15, h: 2.3 });
      this.o = PM.ollaBarro([-.78, .52, .2], { w: .62 });
      this.L = cartel([-.35, 2.45, .95], '¡SIGUE LA QUÍMICA!', VE, '#0d6b5a', 1.75, .34); },
    update(lt, c) {
      const t = tw(lt), o = this.o, ta = c.w('apaga') - .1, tf = c.w('refri') - .6, tq = c.w('reacciones') - .2;
      this.es.fuego(1 - ease(cl((t - ta) / .35)), t); if (t > ta) c.ev('whoosh', ta, .25);
      const ka = ease(cl((t - (tf - .4)) / .4)); this.rf.abre(ka);
      const km = ease(cl((t - tf) / .7)), x0 = -.78, y0 = .52, x1 = .62, y1 = 1.12;
      o.position.set(lerp(x0, x1, km), lerp(y0, y1, km) + Math.sin(km * Math.PI) * .35 + Math.abs(Math.sin(t * 2.6)) * .012 * (1 - km), lerp(.2, -.3, km)); o.rotation.z = Math.sin(km * Math.PI) * -.25;
      o.scale.setScalar(lerp(1, .85, km)); if (t > tf) c.ev('whoosh', tf, .35);
      o.humea(t, 1 - km * .8); o.quimica(t, ease(cl((t - tq) / .35))); this.rf.frio(t, km);
      A.parpadea(o, t, .7); o.cara(t > tq ? 'abierta' : t > ta && t < tf ? 'duda' : 'feliz'); A.preocupa(o, t > ta && t < tf ? .7 : 0);
      this.L.scale.setScalar(pop(t, tq)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tq) { c.ev('pop', tq, .45); c.ev('ding', tq + .15, .35); }
      cam([0, 1.2, lerp(10.6, 10.2, ease(cl(lt / 5.5)))], [0, 1.15, 0], 34);
      rotulo('La cocina sigue', 'dentro del refri', lt - .05, RY);
    }
  });

  // ---------- 3 · cebolla y ajo se suavizan; la carne suelta sabor ----------
  escena('cebolla', {
    setup() { dia();
      const cebF = r => P.blob([[0, r * 1.25], [r * .35, r * .75], [r * .95, r * .15], [r * .85, -r * .6], [0, -r * .95], [-r * .85, -r * .6], [-r * .95, r * .15], [-r * .35, r * .75]]);
      const ajoF = r => P.blob([[0, r * 1.2], [r * .3, r * .7], [r * .9, r * .05], [r * .75, -r * .7], [0, -r * .9], [-r * .75, -r * .7], [-r * .9, r * .05], [-r * .3, r * .7]]);
      this.ce = PM.astro([-.72, .95, .5], .34, 0xe7c3e8, { forma: cebF(.34), expr: 'duda' });
      for (const x of [-.12, 0, .12]) PM.det(F.rect(.02, .5, .01), 0xc99acb, [x, -.05, .016], this.ce.cuerpo, x * 1.2);
      PM.pz(F.rect(.05, .2, .02), 0x6cbf6a, [0, .5, -.02], this.ce, { tinta: .008, papel: false });
      this.aj = PM.astro([.0, .7, .45], .27, 0xfaf1e0, { forma: ajoF(.27), expr: 'duda' });
      for (const x of [-.09, .09]) PM.det(F.rect(.016, .38, .01), 0xe2d6bf, [x, -.03, .016], this.aj.cuerpo, x * 1.5);
      this.carne = [[.72, .55, .5], [.98, .72, .45], [.62, .85, .4]].map(([x, y, z], i) => { const g = group([x, y, z]);
        PM.pz(F.rect(.3, .22, .08), 0xa9583a, [0, 0, 0], g, { tinta: .014, papel: .05 }); PM.det(F.rect(.2, .05, .02), 0xd88a66, [-.02, .04, .014], g, .2);
        g.ol = PM.olor([0, .1, .1], 0xffcf5a, g); g.f = i; return g; });
      this.st = [this.ce, this.aj].map(a => estallido([0, 0, -.05], .5, 0xfff3a8, a));
      this.L = cartel([-.35, 2.42, .95], 'SE SUAVIZAN', VE, '#0d6b5a', 1.35, .34);
      this.L2 = cartel([.65, 1.95, .95], '+ SABOR', NA, '#9a4a00', 1.0, .32); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('suavizan') - .15, tc = c.w('carne') - .15;
      [this.ce, this.aj].forEach((a, i) => { const kk = t > ts + i * .1 ? 1 : 0; A.parpadea(a, t, i * 1.4); a.cara(kk ? 'feliz' : 'duda');
        a.head.cejas.forEach(cj => { cj.rotation.z = kk ? 0 : -cj.sx * .45; });   // enojadas → tranquilas
        a.rotation.z = kk ? Math.sin(t * 1.6 + i) * .05 : Math.sin(t * 18 + i) * .05; a.position.y = (i ? .7 : .95) + (kk ? Math.abs(Math.sin(t * 2.4 + i)) * .03 : 0);
        animEst(this.st[i], t, ts + i * .1, .5, .9); });
      if (t > ts) c.ev('ding', ts, .4);
      this.carne.forEach((g, i) => { g.ol.update(t + i * .3, t > tc ? 1 : .001, .05); g.position.y = [.55, .72, .85][i] + Math.abs(Math.sin(t * 3 + i)) * .015; g.rotation.z = Math.sin(t * 2 + i) * .04; });
      this.L.scale.setScalar(pop(t, ts)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > ts) c.ev('pop', ts, .4);
      this.L2.scale.setScalar(pop(t, tc + .3)); this.L2.rotation.z = Math.sin(t * 2.6 + 1) * .04; if (t > tc + .3) c.ev('pop', tc + .3, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Cebolla y ajo', 'se suavizan', lt - .05, RY);
    }
  });

  // ---------- 4 · especias: se disuelven en la grasa y nadan por todo el guiso ----------
  escena('especias', {
    setup() { dia();
      this.o = PM.ollaBarro([-.95, .02, .55], { w: .62 });
      this.lu = PM.lupa([.2, 1.3, .5], .95, { fondo: 0xd8452b });
      const D = this.lu.dentro;
      this.gr = [[-.35, .45], [0, .55], [.35, .42], [-.1, .32], [.22, .62]].map(([x, y], i) => { const g = PM.det(F.circ(.1 + (i % 2) * .03), 0xffd65a, [x, y, .005], D); g.f = i; return g; });
      const COL = [0xb3121e, 0x8a5a2a, 0x4caf50];   // chile, comino, orégano
      this.bs = Array.from({ length: 12 }, (_, i) => { const g = group([0, 0, .02], D); PM.pz(F.circ(.065), COL[i % 3], [0, 0, 0], g, { tinta: .01, papel: .03 });
        g.halo = PM.det(F.circ(.1), 0xffe27a, [0, 0, -.005], g); g.a = i / 12 * Math.PI * 2; g.rr = .2 + (i % 4) * .14; g.x0 = (i % 6 - 2.5) * .16; g.f = i * .7; return g; });
      this.L = cartel([.2, 2.45, .95], 'SE REPARTEN', NA, '#9a4a00', 1.4, .34); },
    update(lt, c) {
      const t = tw(lt), o = this.o, te = c.w('especias') - .2, tg = c.w('grasa') - .2, tr = c.w('reparten') - .15;
      this.lu.scale.setScalar(Math.max(.001, spring(cl((t - .05) / .5), 1.3, 7))); this.lu.rotation.z = Math.sin(t * 1.3) * .03;
      A.parpadea(o, t, .4); o.humea(t, .8); o.cara(t > tr ? 'abierta' : 'feliz'); o.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015;
      this.gr.forEach(g => { g.scale.setScalar(pop(t, tg + g.f * .06) * (1 + .06 * Math.sin(t * 3 + g.f))); g.position.x += 0; });
      if (t > tg) c.ev('pop', tg, .3);
      const kf = ease(cl((t - te) / .7)), kr = ease(cl((t - tr) / .9));
      this.bs.forEach((g, i) => { const yCae = lerp(.85, .5 + (i % 3) * .05, kf), xa = g.x0;
        const xr = Math.cos(g.a + t * 1.4) * g.rr, yr = Math.sin(g.a + t * 1.4) * g.rr * .9 - .05;
        g.position.set(lerp(xa, xr, kr), lerp(yCae, yr, kr), .02); g.visible = t > te - .1;
        const kd = ease(cl((t - tg - i * .03) / .4)); g.scale.setScalar(Math.max(.001, (t > te - .1 ? 1 : .001) * lerp(1, .7, kd))); g.halo.visible = kd > .05; g.halo.scale.setScalar(Math.max(.001, kd)); });
      this.L.scale.setScalar(pop(t, tr)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tr) c.ev('pop', tr, .45);
      cam([0, 1.2, lerp(10.5, 10.05, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Especias en la grasa', 'por todo el guiso', lt - .05, RY);
    }
  });

  // ---------- 5 · mito: "déjalo enfriar afuera" (sorpresa) ----------
  escena('mito', {
    setup() { cocina();
      this.es = estufa([-.85, .02, .1], .9);
      this.o = PM.ollaBarro([-.85, .52, .2], { w: .6 });
      this.ti = PM.chibi([.55, .02, .3], { boca: 'abierta', mira: -1, escala: .62, ropa: 0xff8fb1, pelo: 'cola', colPelo: 0x5a3a2a });
      this.p = prota([1.12, .02, .5], .5);
      this.se = group([0, 1.45, 1.0]); PM.letrero([0, 0, 0], 'MITO', { w: 1.6, h: .62, hilos: false, color: 0xffffff, borde: 0xe0283c, tinta: '#c0142a' }, this.se); this.se.rotation.z = .18;
      PM.marca([-.85, -.02, .05], false, .9, this.se);
      this.L = cartel([-.25, 2.45, .95], '¿ENFRIAR AFUERA?', AZ, '#1d3fa0', 1.7, .34); },
    update(lt, c) {
      const t = tw(lt), o = this.o, ti = this.ti, p = this.p, td = c.w('enfriar') - .2, tm = c.w('mito') - .15;
      this.es.fuego(.001, t); A.parpadea(o, t, .3); o.humea(t, 1); o.cara(t > tm ? 'abierta' : 'feliz'); o.position.y = .52 + Math.abs(Math.sin(t * 2.6)) * .012;
      A.parpadea(ti, t, 1.2); respira(ti, t, .02, 1); if (t < tm) habla(ti, t, 1);
      const b0 = ti.brazos[0], b1 = ti.brazos[1], kd = ease(cl((t - td) / .35));
      b0.rotation.z = b0.r0 - lerp(.2, 1.4, kd) - Math.sin(t * 4) * .06 * kd; b1.rotation.z = b1.r0 + .2 + Math.sin(t * 3) * .04;   // señala la olla
      const ks = ease(cl((t - tm) / .25)); ti.boca(t > tm ? 'apretada' : 'abierta'); A.preocupa(ti, .7 * ks); A.ladea(ti, .2 * ks, 1);
      A.parpadea(p, t, .5); respira(p, t, .02, 2); p.boca(t > tm ? 'abierta' : 'feliz'); A.preocupa(p, .8 * ks);
      const pb0 = p.brazos[0], pb1 = p.brazos[1]; pb0.rotation.z = pb0.r0 - lerp(.2, 2.3, ks) - Math.sin(t * 6) * .05 * ks; pb1.rotation.z = pb1.r0 + lerp(.2, 2.3, ks) + Math.sin(t * 6) * .05 * ks;
      p.position.y = .02 + (t > tm && t < tm + .4 ? Math.sin((t - tm) / .4 * Math.PI) * .12 : 0);
      this.L.scale.setScalar(pop(t, td)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > td) c.ev('pop', td, .4);
      const kse = t < tm ? .001 : Math.max(.001, spring(cl((t - tm) / .3), 1.6, 8)); this.se.scale.setScalar(lerp(1.8, 1, cl((t - tm) / .2)) * kse); this.se.rotation.z = .18 + Math.sin(t * 2) * .02;
      if (t > tm) { c.ev('pop', tm, 1); c.ev('ding', tm + .1, .4); }
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('¿Enfriar afuera?', '¡es un mito!', lt - .05, RY);
    }
  });

  // ---------- 6 · bacterias: se multiplican afuera; la olla se guarda caliente antes de 2 horas ----------
  escena('bacterias', {
    setup() { cocina();
      this.me = PM.mesaCena([-.75, .02, .2], { w: 1.25, alto: .62 });
      this.rf = PM.refri([.72, .02, -.35], { w: 1.15, h: 2.3 });
      this.o = PM.ollaBarro([-.75, .64, .3], { w: .66 });
      this.ba = PM.bacterias([0, .6, .09], { n: 8, r: .2, s: .75 }, this.o);
      this.cr = PM.cronometro([-1.05, 2.0, .7], { r: .24, color: RO });
      this.L = cartel([-.1, 2.45, .95], '¡ANTES DE 2 HORAS!', RO, '#a3172a', 1.75, .34); },
    update(lt, c) {
      const t = tw(lt), o = this.o, tb = c.w('bacterias') - .2, tx = c.w('rapidísimo') + .4, tg = c.w('guárdalo') - .2, th = c.w('horas') - .3, tca = c.w('caliente') - .1;
      const n = 1 + 7 * cl((t - tb) / (tx - tb)); this.ba.update(t, t < tb ? .001 : n, ease(cl((t - tca) / .4)));
      if (t > tb) c.ev('pop', tb, .3); if (t > (tb + tx) / 2) c.ev('pop', (tb + tx) / 2, .3);
      const ka = ease(cl((t - (tg - .3)) / .4)); this.rf.abre(ka);
      const km = ease(cl((t - tg) / .8)), x0 = -.75, y0 = .64, x1 = .72, y1 = 1.12;
      o.position.set(lerp(x0, x1, km), lerp(y0, y1, km) + Math.sin(km * Math.PI) * .4, lerp(.3, -.3, km)); o.rotation.z = Math.sin(km * Math.PI) * -.25; o.scale.setScalar(lerp(1, .82, km));
      if (t > tg) c.ev('whoosh', tg, .35);
      o.humea(t, 1); this.rf.frio(t, km); o.frio(ease(cl((t - tca) / .6)) * .6);
      A.parpadea(o, t, .8); const kb = t > tb + .4 && t < tg + .4; o.cara(kb ? 'duda' : 'feliz'); A.preocupa(o, kb ? .8 : 0);
      this.cr.update(t > th ? t - th : 0, .35); this.cr.scale.setScalar(pop(t, th - .1)); this.cr.clic(t > th && t < th + .2 ? 1 : 0);
      this.L.scale.setScalar(pop(t, th)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > th) { c.ev('pop', th, .45); }
      if (t > tca) c.ev('ding', tca, .4);
      cam([0, 1.2, lerp(10.6, 10.2, ease(cl(lt / 6.5)))], [0, 1.15, 0], 34);
      rotulo('Bacterias a lo loco', 'guárdalo antes de 2 h', lt - .05, RY);
    }
  });

  // ---------- 7 · truco: trastes chiquitos y recalentar hasta que hierva ----------
  escena('truco', {
    setup() { cocina();
      this.me = PM.mesaCena([0, .02, .2], { w: 3.0, alto: .62 });
      this.o = PM.ollaBarro([-.95, .64, .25], { w: .5 });
      this.tr = [[-.4, .64, .32], [.05, .64, .32], [-.18, .83, .34]].map(p => traste(p));
      this.br = this.tr.map(g => { const s = PM.pz(F.estrella(4, .1, .03), 0xbfe6ff, [.17, .3, .1], g, { tinta: .006, papel: false }); s.scale.setScalar(.001); return s; });
      this.ot = PM.ollaTapa([.85, .82, .3], { w: .6, agua: 0xd8452b, tapa: 'no' }); this.ot.quitaTapa?.();
      this.p = prota([.25, .02, -.25], .55);
      this.L = cartel([-.45, 2.45, .95], 'TRASTES CHIQUITOS', AZ, '#1d3fa0', 1.7, .34);
      this.L2 = cartel([.75, 1.95, .95], '¡QUE HIERVA!', RO, '#a3172a', 1.15, .32); },
    update(lt, c) {
      const t = tw(lt), o = this.o, p = this.p, tt = c.w('trastes') - .25, tch = c.w('chiquitos') - .1, trc = c.w('recaliéntalo') - .2, thv = c.w('hierva') - .2;
      A.parpadea(o, t, .3); o.humea(t, .7); o.cara(t > tt ? 'feliz' : 'abierta'); o.position.y = .64 + Math.abs(Math.sin(t * 2.6)) * .012;
      this.tr.forEach((g, i) => { g.scale.setScalar(pop(t, tt + i * .15)); g.tapa.position.y = .19 + (1 - ease(cl((t - tch - i * .1) / .3))) * .3; g.tapa.visible = t > tch - .2;
        this.br[i].scale.setScalar(t > tch + i * .1 ? pop(t, tch + i * .1) * (.7 + .3 * Math.sin(t * 7 + i)) : .001); this.br[i].rotation.z = t * 2; });
      if (t > tt) c.ev('pop', tt, .3); if (t > tch) c.ev('ding', tch, .35);
      const ko = ease(cl((t - trc) / .3)); this.ot.scale.setScalar(Math.max(.001, spring(cl((t - trc) / .4), 1.3, 7))); this.ot.visible = t > trc;
      this.ot.fuego(ko, t); this.ot.hierve(t, ease(cl((t - thv) / .3))); if (this.ot.vapor) this.ot.vapor(t, ease(cl((t - thv) / .4)));
      if (t > trc) c.ev('whoosh', trc, .3);
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < thv) habla(p, t); p.boca(t > thv ? 'feliz' : 'abierta');
      const b0 = p.brazos[0], b1 = p.brazos[1]; b0.rotation.z = b0.r0 - (t < trc ? 1.0 : .25) - Math.sin(t * 3) * .04; b1.rotation.z = b1.r0 + (t > trc ? 1.0 : .25) + Math.sin(t * 3) * .04;
      A.ladea(p, .15, t < trc ? -1 : 1);
      this.L.scale.setScalar(pop(t, tt)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tt) c.ev('pop', tt, .4);
      this.L2.scale.setScalar(pop(t, thv)); this.L2.rotation.z = Math.sin(t * 2.6 + 1) * .04; if (t > thv) c.ev('pop', thv, .4);
      cam([0, 1.2, lerp(10.5, 10.1, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Truco', 'trastes chiquitos', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿pozole o mole? ----------
  escena('remate', {
    setup() { dia();
      this.o = PM.ollaBarro([-1.05, .02, .6], { w: .45 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'POZOLE', RO, '#a3172a'], [1, 'MOLE', 0x8a4a2a, '#5a2412']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.15, h: .6, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('pozole') - .2, tb = c.w('mole') - .2;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      A.parpadea(this.o, t, .3); this.o.humea(t, .8); this.o.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .02; this.o.cara(t > tb ? 'abierta' : 'feliz');
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Pozole o mole?', 'recalentado', lt - .05, RY);
    }
  });
  P.cierre();
}
