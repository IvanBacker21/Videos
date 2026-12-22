// Short 22-dic 18:00 (~28 s) · CARTULINA CHIBI · Navidad Cósmica ep. 24: el muérdago de los besos es una planta "vividora" (hemiparásita).
// Vive sobre las ramas y con raíces especiales (haustorios) le toma agua y minerales al árbol; pero tiene hojas verdes y hace parte de su comida;
// los pájaros comen sus bayas pegajosas y dejan las semillas en otras ramas. Fuentes: N+ (planta parásita), Meteored (su insólita forma de vivir).
// Piezas nuevas: PM.muerdago (ramito con carita, raicitas que chupan agua, lentes, destellos de fotosíntesis, bayas) y PM.pajarito.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-22-1800-muerdago-vividor.json OUT ../ejemplos/2026-12-22-1800-muerdago-vividor.js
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
  const RO = 0xe8283c, VE = 0x2e8b57, DO = 0xffc83d, AZ = 0x3d9bff, CAFE = 0x8a5a33;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const exterior = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // sala navideña con marco de puerta (dintel en y = yd)
  const sala = (yd = 2.2) => { ambiente({ top: 0xf6dcc0, bottom: 0xf6dcc0, fog: 0xf6dcc0, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ pared: 0xf3d9bd, sinVentana: true }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    const m = group([0, 0, -.6]);
    PM.pz(F.rect(1.9, yd, .02), 0xb98a63, [0, yd / 2, -.02], m, { tinta: .014, papel: false });
    for (const sx of [-1, 1]) PM.pz(F.rect(.18, yd + .1, .02), CAFE, [sx * 1.04, yd / 2, 0], m, { tinta: .014, papel: .04 });
    PM.pz(F.rect(2.3, .2, .03), CAFE, [0, yd + .05, .01], m, { tinta: .014, papel: .04 });
    for (let i = 0; i < 9; i++) PM.det(F.circ(.045), [RO, DO, VE][i % 3], [-1 + i * .25, yd - .06, .04], m);
    const pino = PM.pinoNavidad([1.3, 0, -.4], { s: .7 }); sombraNo(m); return { c, pino }; };
  // rama de árbol en corte (cáscara café, madera clara y canal de savia azul) con carita
  const rama = (pos, w, h, o = {}) => { const g = group(pos);
    PM.pz(F.rect(w, h, h * .45), 0x9a6a3e, [0, 0, 0], g, { tinta: .016, papel: .05 });
    for (let i = 0; i < Math.floor(w * 4); i++) PM.det(F.rect(.16, .025, .01), 0x7a4f2a, [-w / 2 + .2 + i * .26, (i % 2 ? .3 : -.32) * h, .014], g);
    if (o.corte) { PM.pz(F.rect(w * .82, h * .62, h * .2), 0xf1d6a8, [0, -h * .02, .015], g, { tinta: .01, papel: false });
      g.savia = PM.det(F.rect(w * .78, h * .2, .04), 0x8fd3ff, [0, -h * .12, .03], g);
      g.flechas = [0, 1, 2, 3].map(i => { const d = PM.det(F.poly([[-.05, .03], [.05, 0], [-.05, -.03]]), AZ, [0, -h * .12, .04], g); d.i = i; return d; }); }
    if (o.cara) { const cx = o.cara; g.ojos = [-1, 1].map(sx => PM.det(F.elipse(.04, .06), 0x2b2236, [cx + sx * .12, h * .22, .05], g));
      g.cejas = [-1, 1].map(sx => PM.det(F.rect(.09, .025, .01), 0x2b2236, [cx + sx * .12, h * .36, .05], g));
      g.bF = PM.det(F.arco(.07, .025, Math.PI + .5, Math.PI * 2 - .5), 0x2b2236, [cx, h * .02, .05], g);
      g.bT = PM.det(F.arco(.07, .025, .5, Math.PI - .5), 0x2b2236, [cx, -h * .06, .05], g);
      g.cara = (t, preoc) => { const b = (t * .7 + .4) % 3.1 < .12 ? .12 : 1; g.ojos.forEach(e => e.scale.y = b); g.bF.visible = !preoc; g.bT.visible = !!preoc;
        g.cejas.forEach((c, i) => { c.rotation.z = (i ? -1 : 1) * (preoc ? .4 : .05); }); }; }
    return g; };

  // ---------- 1 · gancho: pareja bajo el muérdago... ¡que es una planta vividora! ----------
  escena('gancho', {
    setup() { this.s = sala(2.2);
      this.m = PM.muerdago([0, 1.78, .3], { r: .27, lazo: true, cinta: .2 }); sombraNo(this.m);
      this.a = prota([-.42, .02, .4], .55, { mira: 1 });
      this.b = PM.chibi([.42, .02, .4], { escala: .55, pelo: 'cola', ropa: 0xff6b8a, pantalon: 0x2b3a67, boca: 'feliz', mira: -1 });
      this.cor = PM.det(F.corazon(.5), 0xff4d6d, [0, 1.25, .9]);
      this.L = cartel([0, -.2, 1.0], 'VIVIDORA', RO, '#8a0f1f', 1.25, .38); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('vividora.') - .1, tb = c.w('besos') - .1, a = this.a, b = this.b, m = this.m;
      this.s.pino.update?.(t);
      // se acercan para el beso y a "vividora" se separan de golpe y voltean arriba
      const kc = ease(cl((t - .1) / 1.6)) * (1 - ease(cl((t - tv) / .25)));
      a.position.x = -.42 + kc * .13; b.position.x = .42 - kc * .13; a.rotation.z = -kc * .12; b.rotation.z = kc * .12;
      A.parpadea(a, t, .9); A.parpadea(b, t, 1.7); respira(a, t, .02); respira(b, t, .02, 1.3);
      a.boca(t > tv ? 'abierta' : 'feliz'); b.boca(t > tv ? 'abierta' : 'feliz'); A.preocupa(a, t > tv ? .8 : 0); A.preocupa(b, t > tv ? .8 : 0);
      A.ladea(a, t > tv ? -.35 : .2, 1); A.ladea(b, t > tv ? -.35 : .2, -1);
      if (t > tv) { A.tiembla(a, t, .5, a.position.x); A.tiembla(b, t + .3, .5, b.position.x); }
      this.cor.visible = t > tb && t < tv; this.cor.scale.setScalar(Math.max(.001, pop(t, tb) * (1 + Math.sin(t * 9) * .08)) * .7); this.cor.position.y = 1.25 + (t - tb) * .08;
      m.rotation.z = Math.sin(t * 2) * .06; m.cara(t > tv - .2 ? 'picara' : 'feliz'); m.parpadea(t, .3); m.head.rotation.z = t > tv ? Math.sin(t * 5) * .1 : 0;
      this.L.scale.setScalar(pop(t, tv)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tv) c.ev('pop', tv, .4); if (t > tb) c.ev('ding', tb, .3);
      cam([0, 1.2, lerp(10.5, 9.9, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 24', lt - .05, RY);
    }
  });

  // ---------- 2 · raíces: vive pegado a la rama y le mete raicitas para chuparle agua ----------
  escena('raices', {
    setup() { exterior();
      this.r = rama([0, .85, .2], 3.4, .62, { corte: true, cara: -.95 });
      this.m = PM.muerdago([.3, 1.4, .35], { r: .4 }); sombraNo(this.m);
      this.L = cartel([.3, 2.38, .8], 'RAICITAS ESPÍA', VE, '#0f5a2e', 1.4, .36); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('pegado') - .1, tr = c.w('raíces') - .15, tc = c.w('chuparle') - .1, m = this.m, r = this.r;
      // aterriza en la rama (cae con rebote)
      const ka = ease(cl((t - 0) / .5)); m.position.y = lerp(2.3, 1.4, ka) + (t > .5 ? Math.max(0, Math.sin((t - .5) * 12)) * .04 * Math.max(0, 1 - (t - .5) / .6) : 0);
      m.scale.setScalar(1 + (t > tp && t < tp + .3 ? Math.sin((t - tp) / .3 * Math.PI) * .06 : 0));
      m.raices(ease(cl((t - tr) / .6))); m.chupa(t, t > tc - .2 ? 1 : 0); m.parpadea(t, .2);
      m.cara(t > tc ? 'abierta' : t > tr ? 'picara' : 'feliz'); m.rotation.z = Math.sin(t * 2.2) * .04;
      if (t > tc) m.head.scale.setScalar(1 + Math.sin(t * 10) * .03);
      r.flechas.forEach(d => { const q = (t * .5 + d.i / 4) % 1; d.position.x = -1.3 + q * 2.6; d.visible = true; });
      r.cara(t, t > tc); r.savia.scale.y = t > tc ? 1 - .3 * ease(cl((t - tc) / 1)) : 1;
      this.L.scale.setScalar(pop(t, tr)); this.L.rotation.z = Math.sin(t * 2.4) * .03;
      if (t > .45) c.ev('pop', .45, .3); if (t > tr) c.ev('whoosh', tr, .4); if (t > tc) c.ev('ding', tc, .3);
      cam([.1, 1.2, lerp(10.4, 9.8, ease(cl(lt / 5)))], [.1, 1.15, 0], 34);
      rotulo('Raíces especiales', 'se llaman haustorios', lt - .05, RY);
    }
  });

  // ---------- 3 · no tan gorrón: con sus hojas verdes hace parte de su comida ----------
  escena('gorron', {
    setup() { exterior();
      this.r = rama([.2, .55, .2], 3.2, .5, {});
      this.m = PM.muerdago([.35, 1.08, .35], { r: .42 }); sombraNo(this.m); this.m.raices(.6);
      this.s = PM.astro([-.95, 2.15, .3], .26, 0xffd23d, { rayos: true }); sombraNo(this.s);
      this.ry = [0, 1, 2, 3, 4].map(i => { const d = PM.det(F.rect(.16, .04, .02), 0xffd23d, [0, 0, .7]); d.i = i; return d; });
      this.L = cartel([.55, 2.4, .8], 'NO TAN GORRÓN', DO, '#8a5a00', 1.45, .36);
      this.p = prota([-.95, -.35, .9], .42); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('gorrón:') - .15, th = c.w('hojas') - .1, tco = c.w('comida.') - .1, m = this.m;
      m.lentes(pop(t, tg, .3)); m.sol(t, ease(cl((t - th) / .4))); m.parpadea(t, .6); m.cara(t > tco ? 'feliz' : t > tg ? 'picara' : 'duda');
      m.rotation.z = Math.sin(t * 2) * .05; m.scale.setScalar(1 + (t > tco ? .06 * Math.sin(cl((t - tco) / .4) * Math.PI) : 0));
      // rayitos de sol que viajan a las hojas
      this.ry.forEach(d => { const q = (t * 1.1 + d.i / 5) % 1, x0 = -.7, y0 = 1.98, x1 = .35 + (d.i - 2) * .12, y1 = 1.25 + (d.i % 2) * .15;
        d.visible = t > th - .3; d.position.set(lerp(x0, x1, q), lerp(y0, y1, q), .7); d.rotation.z = Math.atan2(y1 - y0, x1 - x0); d.scale.x = Math.max(.001, Math.sin(q * Math.PI)); });
      this.s.rayos.rotation.z = t * .8; this.s.cara(t > th ? 'feliz' : 'abierta'); A.parpadea({ head: this.s.head }, t, .9);
      this.L.scale.setScalar(pop(t, tg)); this.L.rotation.z = Math.sin(t * 2.4) * .03;
      if (t > tg) c.ev('pop', tg, .4); if (t > th) c.ev('ding', th, .3); if (t > tco) c.ev('pop', tco, .3);
      const p = this.p; A.parpadea(p, t, .2); respira(p, t, -.35, 1); habla(p, t, 1);
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + 1.5 + Math.sin(t * 3) * .05; A.ladea(p, .12, -1); p.boca(t > tco ? 'feliz' : 'abierta');
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Hace fotosíntesis', 'con sus hojas verdes', lt - .05, RY);
    }
  });

  // ---------- 4 · pájaros: se comen sus bolitas y siembran las semillas en otra rama ----------
  escena('pajaros', {
    setup() { exterior();
      this.r1 = rama([-1.0, 1.1, .1], 1.9, .32, {}); this.r2 = rama([1.0, .35, .1], 1.9, .32, {});
      this.m = PM.muerdago([-.75, 1.48, .3], { r: .3 }); sombraNo(this.m);
      this.bb = PM.muerdago([.72, .64, .3], { r: .15 }); sombraNo(this.bb);
      this.pj = PM.pajarito([2, 2.3, .6], { s: .9 }); sombraNo(this.pj);
      this.se = [0, 1, 2].map(i => { const d = PM.pz(F.circ(.035), 0xfffbea, [0, 0, .6], null, { tinta: .008, papel: .02 }); d.i = i; return d; }); },
    update(lt, c) {
      const t = tw(lt), tpa = c.w('pájaros:') - .2, tco = c.w('comen') - .05, tsi = c.w('siembran') - .15, tse = c.w('semillas') - .1, tot = c.w('otras') - .05;
      const pj = this.pj, m = this.m;
      // vuelo: entra (derecha → junto al muérdago), come, vuela a la rama de la derecha
      let x, y, vol, dir = -1, pk = 0;
      if (t < tco - .1) { const k = ease(cl((t - 0) / (tco - .1))); x = lerp(1.8, -.28, k); y = lerp(2.3, 1.55, k) + Math.sin(k * Math.PI) * .2; vol = 1; }
      else if (t < tsi) { x = -.28; y = 1.55; vol = 0; pk = Math.max(0, Math.sin((t - tco) * 14)); }
      else { const k = ease(cl((t - tsi) / .7)); x = lerp(-.28, 1.2, k); y = lerp(1.55, .82, k) + Math.sin(k * Math.PI) * .35; vol = k < 1 ? 1 : 0; dir = 1; }
      if (t > tsi + .7) vol = 0;
      pj.position.set(x, y, .6); pj.scale.x = dir * pj.es; pj.aletea(t, vol); pj.picotea(pk); pj.patas(vol < .5); pj.parpadea(t, .4);
      m.come(t < tco ? 0 : Math.min(4, Math.floor((t - tco) / .22) + 1)); m.cara(t > tco ? 'duda' : 'feliz'); m.parpadea(t, .8); m.rotation.z = Math.sin(t * 2) * .04;
      this.se.forEach(d => { const t0 = tse + d.i * .18, k = cl((t - t0) / .45); d.visible = t > t0; d.position.set(.62 + d.i * .14, lerp(.78, .53, k * k), .6); });
      this.bb.visible = t > tot; this.bb.scale.setScalar(pop(t, tot, .4)); this.bb.parpadea(t, .1); this.bb.cara('feliz'); this.bb.rotation.z = Math.sin(t * 3) * .06;
      if (t > tpa) c.ev('whoosh', tpa, .3); if (t > tco) c.ev('pop', tco, .3); if (t > tsi) c.ev('whoosh', tsi, .3); if (t > tot) c.ev('ding', tot, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Viaja en pájaro', 'y siembra otra rama', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿beso bajo el muérdago, sí o no? ----------
  escena('remate', {
    setup() { this.s = sala(2.35);
      this.m = PM.muerdago([0, 2.05, .3], { r: .22, lazo: true, cinta: .12 }); sombraNo(this.m);
      this.p = prota([0, .02, .4], .66);
      this.ls = [[0, 'SÍ, BESO', RO, '#8a0f1f'], [1, 'NI LOCO', AZ, '#1f3f9e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.15, .02], tx, { w: 1.05, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('sí') - .2, tb = c.w('no?') - .15, p = this.p, m = this.m;
      this.s.pino.update?.(t);
      A.parpadea(p, t, 1.1); p.position.x = Math.sin(t * 1.5) * .04; p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      A.ladea(p, t > ta ? .3 + .1 * Math.sin(t * 3) : -.25, t < tb ? -1 : 1); A.preocupa(p, t > tb ? .6 : .2);
      p.boca(t > tb + .3 ? 'apretada' : t < ta ? 'abierta' : 'feliz'); if (t < ta) habla(p, t);
      m.rotation.z = Math.sin(t * 2) * .07; m.cara(t > tb ? 'duda' : 'picara'); m.parpadea(t, .5);
      if (t > ta) c.ev('pop', ta, .5); if (t > tb) c.ev('pop', tb, .5);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Tú qué harías?', 'bajo el muérdago', lt - .05, RY);
    }
  });
  P.cierre();
}
