// Short 30-nov 21:30 · CARTULINA CHIBI · SHORT LARGO: si los ríos son de agua dulce, ¿por qué el mar es salado?
// La lluvia (ligeramente ácida) desgasta las rocas y libera sales; los ríos las llevan al mar muy diluidas; en el mar el agua se evapora
// y la sal se queda, acumulándose por millones de años (≈3.5 %). Si se sacara y se esparciera sobre los continentes: capa de más de
// 500 pies (~150 m), como un edificio de 40 pisos. También aportan sales las fuentes hidrotermales/volcanes del fondo. El agua salada es
// más densa → flotas más fácil que en la alberca. Fuentes: USGS Water Science School, NOAA Ocean Service, WHOI, Britannica.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-30-2130-mar-salado.json OUT ../ejemplos/2026-11-30-2130-mar-salado.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, blob, relojPapel } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5;
  const amb = (c = CIELO) => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const luz = () => luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const S = (o, k) => o.scale.setScalar(Math.max(.001, k));
  const rombo = (pos, par, s = 1) => { const c = PM.pz(F.poly([[0, .055 * s], [.042 * s, 0], [0, -.055 * s], [-.042 * s, 0]]), 0xffffff, pos, par, { tinta: .01, papel: false });
    PM.det(F.elipse(.012 * s, .02 * s), 0xdff1ff, [-.01 * s, .015 * s, .012], c); return c; };
  // vasito de agua en la mano (brazos[1])
  const vasito = (p, color) => { const v = group([0, -.52, .08], p.brazos[1]); PM.pz(F.poly([[-.08, .1], [.08, .1], [.06, -.1], [-.06, -.1]]), 0xeaf6ff, [0, 0, 0], v, { tinta: .01, papel: .03 });
    v.ag = [color, 0x2f86d8].map(cc => PM.det(F.poly([[-.07, .04], [.07, .04], [.055, -.085], [-.055, -.085]]), cc, [0, 0, .012], v)); return v; };

  // ---------- 1 · gancho: prueba el agua del río (rica) y luego la del mar (¡guácala!) ----------
  escena('gancho', {
    setup() { amb(); this.co = PM.costa({ sol: false, nube: false }); luz();
      this.p = PM.chibi([-.55, .02, .35], { logo: true, boca: 'feliz', escala: .78 }); this.v = vasito(this.p, 0x8fd3ff); },
    update(lt, c) {
      const t = tw(lt), td = c.w('dulce') - .15, tm = c.w('mar') - .25, ts = c.w('salado') - .1;
      this.co.update(t); A.parpadea(this.p, t + .4, .7);
      const kx = ease(cl((t - tm) / .35)), br = this.p.brazos[1];
      this.p.position.x = lerp(-.55, .75, kx); A.anda(this.p, t, t > tm && t < tm + .35 ? 1 : 0);
      // bebe: sube el vasito a la boca (antes de "dulce" y antes de "salado")
      const sube = t < tm ? ease(cl((t - .15) / .35)) : ease(cl((t - ts + .3) / .3));
      br.rotation.z = br.r0 + sube * 2.5 + Math.sin(t * 6) * .03; this.v.rotation.z = -sube * 1.6;
      this.v.ag[0].visible = t < tm; this.v.ag[1].visible = t >= tm;
      const asco = t > ts + .1;
      this.p.boca(asco ? 'lengua' : t > td - .3 && t < tm ? 'feliz' : sube > .8 ? 'apretada' : 'feliz');
      A.preocupa(this.p, asco ? .9 : 0); A.ladea(this.p, asco ? -.25 : t > td && t < tm ? .2 : 0, 1);
      if (asco) A.tiembla(this.p, t, .6 * (1 - cl((t - ts - .1) / .9)), .75);
      c.ev('pop', .2, .3); if (t > td) c.ev('ding', td, .5); if (t > tm) c.ev('whoosh', tm, .4); if (t > ts) c.ev('pop', ts + .1, .6);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > td && t < tm) etiqueta('¡DULCE!', [-.55, 2.1, .9], lt - td, 54, '#2ec4a6', true);
      if (t > ts) etiqueta('¡SALADO!', [.6, 2.1, .9], lt - ts, 58, '#ff5b5b', true);
      rotulo('¿Por qué el mar', 'es salado?', lt - .05, RY);
    }
  });

  // ---------- 2 · la lluvia desgasta la roca y le arranca poquitas sales ----------
  escena('lluvia', {
    setup() { amb(); this.co = PM.costa({ sol: false }); luz();
      this.gr = group([-.8, 1.38, -2.05]); [[[0, 0], [.08, -.1], [.04, -.2]], [[-.12, .05], [-.2, -.08]], [[.1, .08], [.2, .0]]].forEach(pts => PM.pz(P.tubo(pts, .018, .018), 0x5a4c3e, [0, 0, 0], this.gr, { tinta: false, papel: false })); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('lluvia') - .2, td = c.w('desgastando') - .1, ta = c.w('arranca') - .1, tsa = c.w('sales') - .1;
      const co = this.co; co.update(t); A.parpadea(co.montana, t + 1.3, .3);
      co.lluvia(t, ease(cl((t - tl + .2) / .4))); co.nube.cara(t > tl ? 'sopla' : 'feliz');
      co.montana.cara(t > ta ? 'apretada' : t > td ? 'abierta' : 'feliz'); A.preocupa(co.montana, ease(cl((t - td) / .4)) * .8);
      if (t > td) A.tiembla(co.montana, t, .25, -1.0);
      S(this.gr, ease(cl((t - td - .3) / .6)));
      // los cristalitos brincan afuera de la roca (se quedan en u = 0)
      co.sal(t, t > ta ? .0001 : 0, 6, 0, 1, 1.6 * pop(t, ta, .35));
      c.ev('whoosh', .05, .3); if (t > td) c.ev('pop', td, .4); if (t > ta) c.ev('pop', ta, .6); if (t > tsa) c.ev('ding', tsa, .5);
      const z = lerp(10.4, 8.9, ease(cl(lt / 1.6))), x = lerp(0, -.55, ease(cl(lt / 1.6)));
      cam([x, 1.25, z], [x, 1.25, 0], 34);
      if (t > ta) etiqueta('SALES', [-.15, 1.6, .9], lt - ta, 50, '#ffffff', true);
      rotulo(t < ta ? 'La lluvia' : 'Y le arranca', t < ta ? 'desgasta las rocas' : 'poquitas sales', lt - (t < ta ? .05 : ta), RY);
    }
  });

  // ---------- 3 · los ríos las llevan al mar, tan diluidas que ni las notas (lupa: casi nada) ----------
  escena('rios', {
    setup() { amb(); this.co = PM.costa({ sol: false }); luz();
      this.lu = PM.lupa([.72, 1.72, .6], .42, { fondo: 0xbfe9ff });
      for (let i = 0; i < 6; i++) PM.det(F.rect(.16 + (i % 2) * .1, .025, .01), 0xeaf8ff, [-.2 + (i % 3) * .15, -.25 + i * .09, .01], this.lu.dentro);
      this.lc = [[-.12, .1], [.15, -.12]].map(([x, y]) => rombo([x, y, .03], this.lu.dentro, .9)); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('ríos') - .1, tm = c.w('mar') - .1, tdl = c.w('diluidas') - .15, tn = c.w('ni') - .1;
      const co = this.co; co.update(t); A.parpadea(co.montana, t + 2.0, .3); co.lluvia(t, .6);
      co.sal(t, Math.max(.0001, cl((t - tr) / 1.6)), 6);
      S(this.lu, pop(t, tdl, .4)); this.lu.rotation.z = Math.sin(t * 2) * .05;
      this.lc.forEach((q, i) => { q.position.y = (i ? -.12 : .1) + Math.sin(t * 2 + i * 2) * .03; q.rotation.z = Math.sin(t * 1.5 + i) * .4; });
      c.ev('whoosh', tr, .4); if (t > tdl) c.ev('pop', tdl, .5); if (t > tn) c.ev('ding', tn, .4);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tn) etiqueta('¡CASI NADA!', [.6, 2.42, .9], lt - tn, 46, '#ffd640', true);
      rotulo(t < tdl ? 'Los ríos las' : 'Tan diluidas', t < tdl ? 'llevan al mar' : 'que ni las notas', lt - (t < tdl ? .05 : tdl), RY);
    }
  });

  // ---------- 4 · el sol evapora el agua, la sal NO se va con el vapor y se queda… millones de años ----------
  escena('evaporacion', {
    setup() { amb(); this.co = PM.costa({ sol: true, nube: false }); luz();
      this.cx = rombo([0, 0, 0], null, 1.5);
      this.re = relojPapel([-.45, 1.95, .5], { r: .36, color: 0x7b5cff }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sol') - .15, te = c.w('evapora') - .1, tsl = c.w('sal') - .1, tno = c.w('no') - .1, tq = c.w('queda') - .15, tmi = c.w('millones') - .15;
      const co = this.co; co.update(t);
      co.solOn(t, pop(t, ts, .4) * 1.25); co.sol.cara(t > ts + .3 ? 'feliz' : 'abierta'); A.parpadea(co.montana, t + .7, .3);
      co.vaporMar(t, ease(cl((t - te) / .5)));
      co.acumula(t, .18 + .82 * ease(cl((t - tmi) / 1.3)));
      // un cristal intenta subir con el vapor… y se cae de regreso
      const u = cl((t - tsl) / 1.3), sube = u < .55 ? ease(u / .55) * .5 : .5 * (1 - ease(cl((u - .55) / .3))) + (u > .85 ? Math.abs(Math.sin((u - .85) * 20)) * .06 * (1 - u) * 6 : 0);
      this.cx.visible = t > tsl - .2; this.cx.position.set(1.0 + Math.sin(t * 4) * .03, co.marY - .05 + sube, -2.0); this.cx.rotation.z = Math.sin(t * 6) * .3;
      S(this.re, pop(t, tmi, .35)); this.re.hora(t > tmi ? (t - tmi) * 9 : 12);
      c.ev('pop', ts, .4); if (t > te) c.ev('whoosh', te, .5); if (t > tno) c.ev('pop', tno + .3, .5); if (t > tq) c.ev('ding', tq, .5); if (t > tmi) c.ev('whoosh', tmi, .5);
      const k = ease(cl(lt / 1.2)); cam([lerp(0, .45, k), 1.2, lerp(10.4, 9.8, k)], [lerp(0, .45, k), 1.15, 0], 34);
      if (t > tno && t < tmi) etiqueta('LA SAL SE QUEDA', [.55, 2.48, .9], lt - tno, 46, '#ffffff', true);
      if (t > tmi) etiqueta('MILLONES DE AÑOS', [.35, 2.48, .9], lt - tmi, 46, '#ffd640', true);
      rotulo(t < tq ? 'El sol evapora' : 'Y se queda', t < tq ? 'el agua, no la sal' : 'millones de años', lt - (t < tq ? .05 : tq), RY);
    }
  });

  // ---------- 5 · SORPRESA: toda esa sal regada en los continentes = capa más alta que un edificio de 40 pisos ----------
  escena('sorpresa', {
    setup() { amb(); PM.pz(F.rect(30, 30, 0), CIELO, [0, 8, -4], null, { tinta: false, papel: false });
      for (const [x, y] of [[-1.9, 3.1], [2.2, 3.4]]) PM.pz(F.nube(1.1), 0xffffff, [x, y, -3.5], null, { tinta: .02, papel: .08 });
      luz();
      // continente en corte
      PM.pz(F.rect(6, 3, .04), 0x9a6a42, [0, -1.25, -.2], null, { tinta: .02, papel: .06 }); PM.pz(F.rect(6, .14, .03), 0x7fcf6a, [0, .2, -.17], null, { tinta: .016, papel: .05 });
      for (let i = 0; i < 9; i++) PM.det(F.elipse(.07, .04), 0x845a37, [-2 + i * .5, -.3 - (i % 2) * .35, -.15]);
      // capa de sal (crece hacia arriba desde y = .27)
      const cs = this.capa = group([-.55, .27, 0]); const cc = group([0, 0, 0], cs); this.cc = cc;
      PM.pz(F.rect(2.1, 1, .04), 0xf8fbff, [0, .5, 0], cc, { tinta: .016, papel: .05 });
      for (let i = 0; i < 40; i++) PM.det(F.poly([[0, .04], [.03, 0], [0, -.04], [-.03, 0]]), i % 3 ? 0xa9c4e2 : 0x8fb0d6, [-.95 + (i % 8) * .27 + (Math.floor(i / 8) % 2) * .13, .07 + Math.floor(i / 8) * .2, .03], cc);
      this.cima = group([0, 0, .01], cs); for (let i = 0; i < 9; i++) PM.pz(F.circ(.13), 0xf8fbff, [-.92 + i * .23, 0, 0], this.cima, { tinta: .012, papel: .04 });
      for (let i = 0; i < 6; i++) rombo([-.8 + i * .32, .06 + (i % 2) * .05, .03], this.cima, 1.2);
      // edificio de 40 pisos
      const ed = this.ed = group([.98, .27, -.05]); this.pisos = [];
      for (let i = 0; i < 40; i++) { const f = group([0, i * .046 + .023, 0], ed); PM.det(F.rect(.5, .046, .01), i % 2 ? 0x8a9bd6 : 0x7f90cc, [0, 0, 0], f);
        for (const x of [-.15, 0, .15]) PM.det(F.rect(.08, .024, .01), 0xfff2a8, [x, 0, .012], f); this.pisos.push(f); }
      this.marco = PM.pz(F.rect(.56, 1.86, .02), 0x5a6aa8, [0, .92, -.03], ed, { tinta: .016, papel: .05 });
      this.techo = group([0, 0, 0], ed); PM.pz(F.rect(.58, .07, .02), 0x3d4a80, [0, .035, .02], this.techo, { tinta: .012, papel: .04 }); PM.pz(F.rect(.03, .22, .02), 0x3d4a80, [.15, .15, .01], this.techo, { tinta: .01, papel: .03 });
      // pala gigante con TODA la sal del mar
      const pa = this.pa = group([.6, 2.0, .3]); const mg = group([0, 0, 0], pa);
      PM.pz(F.rect(.09, 1.3, .03), 0xb57a45, [.5, .55, -.02], mg, { tinta: .012, papel: .04, rot: -.6 });
      PM.pz(F.poly([[-.4, .14], [.4, .14], [.32, -.16], [-.32, -.16]]), 0x9aa7b4, [0, 0, 0], mg, { tinta: .016, papel: .05 });
      this.mon = PM.pz(blob([[-.38, .1], [-.25, .32], [0, .42], [.25, .32], [.38, .1]]), 0xffffff, [0, .02, .02], mg, { tinta: .014, papel: .04 });
      this.caen = Array.from({ length: 14 }, (_, i) => { const r = rombo([0, 0, .1], null, 1.1); r.f = i / 14; r.dx = (i % 7) * .1 - .3; return r; });
      this.p = PM.chibi([.35, .27, .4], { logo: true, boca: 'abierta', escala: .42 }); },
    update(lt, c) {
      const t = tw(lt), tto = c.w('toda') - .15, trg = c.w('regaras') - .15, tco = c.w('continentes') - .1, tca = c.w('capa') - .15, tal = c.w('alta') - .1, ted = c.w('edificio') - .15, tpi = c.w('pisos') - .1;
      // pala: entra, se va al centro y se voltea vaciando
      const kin = ease(cl((t - .0) / .5)), kmov = ease(cl((t - trg) / .5)), kout = ease(cl((t - tca - .1) / .5));
      this.pa.position.set(lerp(1.9, .6, kin) - kmov * 1.15, 2.0 + kout * 2.2, .3); this.pa.rotation.z = kmov * 1.0 * (1 - kout * .3) + Math.sin(t * 3) * .03;
      this.mon.scale.setScalar(Math.max(.001, 1 - ease(cl((t - trg - .4) / 1.4)))); this.mon.visible = t < trg + 1.8;
      this.caen.forEach(r => { const u = (t * 1.3 + r.f) % 1, on = t > trg + .35 && t < tca + .2; r.visible = on; r.position.set(-.55 + r.dx + Math.sin(u * 5 + r.f * 9) * .05, lerp(1.75, .4, u), .1); r.rotation.z = u * 6; });
      // capa de sal: delgadita al regar, luego crece hasta pasar el edificio
      const H = 1.86 * 1.06, kc = .06 * ease(cl((t - trg - .5) / 1.4)) + .94 * ease(cl((t - tca) / 1.3));
      this.cc.scale.y = Math.max(.001, kc * H); this.cc.visible = kc > .002; this.cima.position.y = kc * H; this.cima.visible = kc > .002; this.cima.scale.y = Math.min(1, kc * 8);
      // edificio piso por piso
      const np = Math.round(40 * ease(cl((t - ted) / 1.15)));
      this.pisos.forEach((f, i) => f.visible = i < np); this.marco.visible = false; this.techo.position.y = np * .046; this.techo.visible = np > 0;
      // el protagonista mira hacia arriba, asombrado
      const p = this.p; A.parpadea(p, t + 1.5, .5); p.position.y = .27 + Math.abs(Math.sin(t * 3)) * .02;
      A.ladea(p, t > ted ? -.35 : .2, 1); p.boca(t > tpi ? 'abierta' : t > tca ? 'feliz' : 'abierta'); A.preocupa(p, t > tpi ? .5 : 0);
      p.brazos[0].rotation.z = p.brazos[0].r0 - (t > tpi ? 1.9 + Math.sin(t * 8) * .1 : 0); p.brazos[1].rotation.z = p.brazos[1].r0 + (t > tpi ? 1.9 + Math.sin(t * 8 + 1) * .1 : 0);
      c.ev('whoosh', .05, .4); if (t > tto) c.ev('pop', tto, .4); if (t > trg) c.ev('whoosh', trg, .5); if (t > tca) c.ev('pop', tca, .5); if (t > ted) c.ev('whoosh', ted, .5); if (t > tpi) c.ev('ding', tpi, .7);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tto && t < trg + .4) etiqueta('TODA LA SAL DEL MAR', [.1, 2.55, .9], lt - tto, 42, '#ffffff', true);
      if (t > tco && t < tca) etiqueta('CONTINENTES', [-.55, -.1, .9], lt - tco, 40, '#ffffff', true);
      if (t > tal) etiqueta('¡MÁS ALTA!', [-.62, 2.5, .9], lt - tal, 40, '#ffd640', true);
      if (t > ted) etiqueta(`${Math.max(1, np)} PISOS`, [.9, 2.5, .9], lt - ted, 40, '#ffffff', true);
      rotulo(t < tca ? 'Si regaras toda' : 'Más alta que', t < tca ? 'esa sal en la tierra' : 'un edificio de 40 pisos', lt - (t < tca ? .05 : tca), RY);
    }
  });

  // ---------- 6 · también llega sal de volcanes en el fondo del mar ----------
  escena('volcanes', {
    setup() { amb(0x9fd3f5); this.r = PM.rio({ mar: true }); luz();
      const vo = this.vo = group([.35, -.36, -1.9]);
      PM.pz(blob([[-.75, 0], [-.42, .4], [-.18, .78], [.18, .78], [.42, .4], [.75, 0]]), 0x5a4a5e, [0, 0, 0], vo, { tinta: .018, papel: .06 });
      PM.det(blob([[.05, .76], [.18, .78], [.42, .4], [.75, 0], [.35, 0], [.2, .4]]), 0x4a3c4e, [0, 0, .014], vo);
      PM.pz(F.elipse(.2, .06), 0xff7a3d, [0, .78, .02], vo, { tinta: .012, papel: false }); PM.det(F.elipse(.1, .03), 0xffd640, [0, .79, .035], vo);
      this.bu = Array.from({ length: 12 }, (_, i) => { const b = i % 3 === 2 ? rombo([0, 0, 0], vo, 1.1) : PM.pz(F.circ(.05 + (i % 2) * .03), 0xeaf6ff, [0, 0, .03], vo, { tinta: .01, papel: false }); b.f = i / 12; b.sal = i % 3 === 2; return b; });
      this.pez = PM.pez([-.9, 1.55, -1.7], { boca: 'feliz' }); this.pez.scale.setScalar(.6); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('llega') - .15, tv = c.w('volcanes') - .15, tf = c.w('fondo') - .1;
      this.r.update(t);
      const k = ease(cl((t - tl + .3) / .5));
      this.bu.forEach(b => { const u = (t * .55 + b.f) % 1; b.visible = k > .05; b.position.set(Math.sin(u * 8 + b.f * 9) * .12 * u, .85 + u * 2.25, .03); S(b, k * (u < .9 ? 1 : (1 - u) / .1) * (b.sal ? 1 : .9)); b.rotation.z = u * 5; });
      this.vo.position.x = .35 + (t > tv ? Math.sin(t * 50) * .012 : 0);
      const pz = this.pez; pz.nada(t); pz.position.x = lerp(-.95, -.5, ease(cl(lt / 2))); pz.position.y = 1.55 + Math.sin(t * 2) * .05;
      pz.boca(t > tv ? 'o' : 'feliz'); A.parpadea(pz, t + .5, .2);
      c.ev('whoosh', .05, .4); if (t > tv) c.ev('pop', tv, .5); if (t > tf) c.ev('ding', tf, .4);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tv) etiqueta('VOLCANES DEL FONDO', [.2, 2.48, .9], lt - tv, 42, '#ffffff', true);
      rotulo('También sale sal', 'de volcanes del fondo', lt - .05, RY);
    }
  });

  // ---------- 7 · por eso flotas más fácil en el mar que en la alberca: el agua salada pesa más y te empuja ----------
  const tanque = (x, color, borde, sal) => { const g = group([x, 0, 0]);
    PM.pz(F.rect(1.32, 1.12, .03), borde, [0, .5, -.12], g, { tinta: .016, papel: .05 });
    PM.pz(F.rect(1.2, 1.0, .02), color, [0, .48, -.08], g, { tinta: false, papel: .04 });
    if (sal) for (let i = 0; i < 9; i++) rombo([-.45 + (i % 5) * .22, .12 + Math.floor(i / 5) * .32 + (i % 2) * .08, -.05], g, .9);
    const fr = group([0, 0, .5], g); PM.pz(F.rect(1.2, .98, .01), color, [0, .49, 0], fr, { tinta: false, papel: false });
    for (const y of [.6, .35]) PM.det(F.rect(.5, .025, .01), 0xffffff, [-.15 + y * .4, y, .012], fr, 0);
    PM.fantasma(fr, .55, color); g.fr = fr; return g; };
  escena('flotar', {
    setup() { amb(0xffe9c2); PM.pz(F.rect(30, 30, 0), 0xffe9c2, [0, 8, -4], null, { tinta: false, papel: false });
      PM.pz(F.rect(30, 6, 0), 0xe9c48f, [0, -2.95, -1.7], null, { tinta: false, papel: false }); luz();
      this.ma = tanque(-.72, 0x2f86d8, 0xe9c48f, true); this.al = tanque(.72, 0x7fd8f0, 0xffffff, false);
      for (let i = 0; i < 6; i++) PM.det(F.rect(.2, .055, .01), i % 2 ? 0x3d9bff : 0xffffff, [.72 - .5 + i * .2, 1.03, -.1]);
      this.p = PM.chibi([-1.05, .95, .2], { logo: true, boca: 'feliz', escala: .45 });
      this.fa = PM.flechaAire([-.72, .3, .35], null, 2.6); this.fa.rotation.z = Math.PI / 2; this.fa.color(0xffd640);
      this.fb = PM.flechaAire([.72, .3, .35], null, 1.1); this.fb.rotation.z = Math.PI / 2; this.fb.color(0xffd640);
      this.bu = Array.from({ length: 4 }, (_, i) => { const b = PM.pz(F.circ(.035 + i % 2 * .015), 0xeaf6ff, [0, 0, .3], null, { tinta: .008, papel: false }); b.f = i / 4; return b; }); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('mar') - .1, tal = c.w('alberca') - .25, tsa = c.w('salada') - .2, tem = c.w('empuja') - .1;
      const p = this.p, enAl = t > tal && t < tem, kAl = ease(cl((t - tal) / .3)) * (1 - ease(cl((t - tem) / .3)));
      const flota = t > tem ? .08 * ease(cl((t - tem) / .4)) : 0;
      // acostado flotando: mar arriba de la superficie (1.0); alberca más hundido
      p.rotation.z = -Math.PI / 2 + Math.sin(t * 2) * .04;
      p.position.set(lerp(-1.05, .38, kAl), lerp(.97 + flota, .8, kAl) + Math.sin(t * 2.2) * .02, .2);
      A.parpadea(p, t + .8, .6); p.boca(enAl ? 'apretada' : 'feliz'); A.preocupa(p, kAl * .9);
      p.brazos[0].rotation.z = p.brazos[0].r0 - (enAl ? .8 + Math.sin(t * 9) * .3 : .4); p.brazos[1].rotation.z = p.brazos[1].r0 + (enAl ? .8 + Math.sin(t * 9 + 1) * .3 : .4);
      this.bu.forEach(b => { const u = (t * .9 + b.f) % 1; b.visible = enAl; b.position.set(.6 + b.f * .3 + Math.sin(u * 7) * .03, .7 + u * .28, .6); });
      const kf = ease(cl((t - tsa) / .4)), pul = 1 + (t > tem ? Math.sin(t * 8) * .08 : 0);
      S(this.fa, 2.6 * pop(t, tsa, .4) * pul); S(this.fb, 1.0 * pop(t, tsa + .15, .4));
      this.fa.position.y = .3 + (t > tem ? ease(cl((t - tem) / .5)) * .12 : 0);
      c.ev('pop', tm, .4); if (t > tal) c.ev('whoosh', tal, .4); if (t > tsa) c.ev('whoosh', tsa, .4); if (t > tem) c.ev('ding', tem, .6);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      etiqueta('MAR', [-.72, 1.9, .9], lt - .05, 48, '#ffffff', true);
      if (t > tal - .2) etiqueta('ALBERCA', [.72, 1.9, .9], lt - tal + .2, 44, '#ffffff', true);
      if (t > tem) etiqueta('¡TE EMPUJA MÁS!', [0, 2.5, .9], lt - tem, 46, '#ffd640', true);
      rotulo(t < tsa ? 'En el mar flotas' : 'El agua salada', t < tsa ? 'más que en la alberca' : 'pesa más y te empuja', lt - (t < tsa ? .05 : tsa), RY);
    }
  });

  // ---------- 8 · remate A o B: ¿flotas o te hundes como piedra? ----------
  escena('remate', {
    setup() { amb(); this.co = PM.costa({ sol: true, nube: false }); luz();
      this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'abierta', escala: .8 });
      this.ls = [[0, 'FLOTO', 0x2ec4a6, '#1a8a73'], [1, 'ME HUNDO', 0x7b8494, '#3d4552']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .62, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; });
      this.go = Array.from({ length: 4 }, (_, i) => { const d = PM.det(F.gota(.07), 0x5cb8ec, [0, 0, .5]); d.f = i / 4; d.x = [-.28, .25, -.12, .1][i]; return d; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('flotas') - .2, tb = c.w('hundes') - .2;
      this.co.update(t); this.co.solOn(t, 1);
      A.parpadea(this.p, t + 1.1, .4); this.p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .5 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .5 * k + Math.sin(t * 3 + i * 2) * .04; });
      A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, t < tb ? -1 : 1); A.preocupa(this.p, t > tb ? .7 : 0);
      this.p.boca(t > tb + .3 ? 'apretada' : t > ta ? 'feliz' : 'abierta');
      // gotitas: viene mojado de nadar
      this.go.forEach(d => { const u = (t * .8 + d.f) % 1; d.position.set(d.x, lerp(1.0, .1, u * u), .5); S(d, u < .85 ? 1 : (1 - u) / .15); });
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Tú flotas', 'o te hundes?', lt - .05, RY);
    }
  });
  P.cierre();
}
