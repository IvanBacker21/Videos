// Short 15-dic 13:30 · CARTULINA CHIBI · ¿Por qué con lentes de sol polarizados el celular se ve negro?
// Los lentes polarizados son un filtro ("rejita") que solo deja pasar la luz que vibra en una dirección: así quitan el brillo del pavimento.
// Muchas pantallas (LCD) sacan luz polarizada en la otra dirección: con los filtros cruzados la pantalla se ve negra; girar el celular la regresa.
// Fuentes: All About Vision, Popular Science. Piezas nuevas: PM.lentesSol, PM.rejita, PM.luzVibra.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-15-1330-lentes-polarizados.json OUT ../ejemplos/2026-12-15-1330-lentes-polarizados.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };
  const enMano = (p, i) => group([0, -.5, .1], p.brazos[i]);
  const derecho = (h, p, i) => { h.rotation.z = -p.brazos[i].rotation.z; };

  // ---- escenario: calle a pleno sol (diorama + carretera quieta + sol con rayos) ----
  const calle = (o = {}) => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.diorama(); const ca = PM.camino({ y: -.22, z: -.9 }); ca.update(o.caminoT ?? 0, 1);
    const car = o.carro !== false ? PM.carro([o.carX ?? 1.05, -.15, -.45], { color: 0x3d9bff, asientos: [], escala: .42 }) : null;
    const sol = group(o.sol ?? [1.0, 2.25, -1.4]); PM.pz(F.circ(.26), 0xffd23d, [0, 0, 0], sol, { tinta: .014, papel: .05 });
    const ray = PM.det(F.estrella(10, .42, .3), 0xffe680, [0, 0, -.02], sol);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    return { car, update(t) { ray.rotation.z = t * .5; ray.scale.setScalar(1 + .05 * Math.sin(t * 4)); car?.update(0, 0); } }; };
  const QUIEN = { logo: true, boca: 'feliz', mira: 1, escala: .72 };
  // rayitos de luz que viajan de x0 a la rejita (xw): los acostados rebotan, los parados pasan hasta xe
  const viajeLuz = (b, t, ts, o) => { const v = o.v ?? 1.4, d = t - ts, hit = (o.xw - o.x0) / v;
    if (d < 0 || d > (o.vida ?? 2.4)) { b.visible = false; return null; } b.visible = true; b.dir(o.dir); b.update(t, ts * 3);
    let x, s = o.s ?? 1, y = o.y, ev = null;
    if (d < hit) x = o.x0 + v * d;
    else if (o.dir === 'v') { x = o.xw + v * (d - hit); if (x > o.xe) { b.visible = false; return null; } s *= x > o.xe - .2 ? Math.max(.05, (o.xe - x) / .2) : 1; ev = 'pasa'; }
    else { const r = d - hit; x = o.xw - v * .7 * r; y += .35 * Math.sin(Math.min(1, r / .55) * Math.PI); s *= Math.max(.001, 1 - r / .6); if (r > .6) { b.visible = false; } ev = 'rebota'; }
    b.position.set(x, y, o.z ?? .9); b.scale.setScalar(Math.max(.001, s)); return ev; };

  // ---------- 1 · gancho: con lentes de sol mira el celular… y la pantalla se pone NEGRA ----------
  escena('gancho', {
    setup() { this.s = calle(); this.p = PM.chibi([-.3, .02, .55], QUIEN); this.ls = PM.lentesSol(this.p);
      this.m = enMano(this.p, 1); this.cel = PM.celular([0, .08, .06], { h: .72, pct: 80 }, this.m); },
    update(lt, c) {
      const t = tw(lt), tle = c.w('lentes') - .1, tce = c.w('celular') - .1, tne = c.w('negro?') - .2;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + 1.3, .2);
      const kb = ease(cl((t + .3) / .5)); brazo(this.p, 1, .35 + 1.0 * kb + (t > tne ? .06 * Math.sin((t - tne) * 30) * Math.max(0, 1 - (t - tne) * 2) : 0), t); derecho(this.m, this.p, 1);
      this.m.rotation.z += .12; this.cel.apaga(t > tne);
      brazo(this.p, 0, t > tne ? 1.1 + .1 * Math.sin(t * 5) : .2, t, 1);
      this.ls.scale.setScalar(t < tle ? 1 : 1 + .12 * Math.max(0, Math.sin((t - tle) * 9)) * Math.max(0, 1 - (t - tle) * 2.5));
      const ku = ease(cl((t - tne) / .3)); A.preocupa(this.p, ku); A.ladea(this.p, .28 * ku, -1);
      this.p.boca(t > tne ? 'abierta' : 'feliz'); if (t < tne) habla(this.p, t);
      if (t > tle) c.ev('pop', tle, .4); if (t > tne) c.ev('pop', tne, .5);
      CAM(lt, .4);
      if (t > tne) etiqueta('¿EH?', [-.75, 2.25, 1.2], lt - tne, 56, '#ffffff', true);
      else if (t > tce) etiqueta('¿PANTALLA NEGRA?', [-.05, 2.45, 1.2], lt - tce, 46, '#ffd23d', true);
      rotulo('Lentes de sol', 'y pantalla negra', lt - .05, RY);
    }
  });

  // ---------- 2 · rejita: el lente es una rejita; la luz parada pasa, la acostada rebota ----------
  escena('rejita', {
    setup() { this.s = calle({ carro: false, caminoT: .5 }); this.p = PM.chibi([1.05, .02, .55], { ...QUIEN, escala: .5, mira: -1 }); this.ls = PM.lentesSol(this.p);
      this.r = PM.rejita([.1, 1.3, .7], { w: 1.05, h: .9 }); this.bs = [0, 1, 2, 3, 4, 5, 6, 7].map(() => PM.luzVibra([0, 0, 0], { s: 1.2 })); },
    update(lt, c) {
      const t = tw(lt), tpo = c.w('polarizados') - .1, tre = c.w('rejita:') - .15, tpa = c.w('pasar') - .4, tvi = c.w('vibra') - .1, tdi = c.w('dirección.') - .1;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + .7, .5);
      this.r.scale.setScalar(pop(t, tpo, .4)); this.ls.rejita(ease(cl((t - tre) / .4)));
      let reb = null, pas = null;
      for (let n = 0; n < 12; n++) { const ts = tpa + n * .42, b = this.bs[n % 8]; if (ts > t || ts + 2.4 < t) continue;
        const ev = viajeLuz(b, t, ts, { dir: n % 2 ? 'h' : 'v', x0: -1.65, xw: -.42, xe: .92, y: 1.3, s: 1.2 });
        if (ev === 'rebota' && reb === null) reb = ts + (-.42 + 1.65) / 1.4; if (ev === 'pasa' && pas === null) pas = ts + (-.42 + 1.65) / 1.4; }
      for (let j = 0; j < 8; j++) { const n0 = [...Array(12).keys()].filter(n => n % 8 === j && tpa + n * .42 <= t && tpa + n * .42 + 2.4 >= t); if (!n0.length) this.bs[j].visible = false; }
      const tr1 = tpa + .42 + 1.23 / 1.4;   // primer rayito acostado que choca
      this.r.golpe(t, t > tr1 ? Math.max(0, 1 - ((t - tr1) % .84) / .25) : 0);
      this.p.boca(t > tpa + 1.2 ? 'feliz' : 'abierta'); if (t < tpa) habla(this.p, t); A.ladea(this.p, t > tpa + 1.2 ? .15 * Math.sin(t * 3) : 0, -1);
      brazo(this.p, 0, .25, t); brazo(this.p, 1, t > tdi ? 1.3 + .12 * Math.sin(t * 6) : .25, t, 1);
      if (t > tpo) c.ev('pop', tpo, .4); if (t > tre) c.ev('whoosh', tre, .4); if (t > tr1) c.ev('pop', tr1, .4); if (t > tr1 + .84) c.ev('pop', tr1 + .84, .4);
      CAM(lt, .3);
      if (t > tdi) etiqueta('SOLO UNA DIRECCIÓN', [0, 2.45, 1.2], lt - tdi, 42, '#ffffff', true);
      else if (t > tr1) etiqueta('¡BOING!', [-.75, 2.2, 1.2], lt - tr1, 50, '#ff6b5b', true);
      else if (t > tre) etiqueta('REJITA', [.1, 2.3, 1.2], lt - tre, 52, '#ffd23d', true);
      rotulo('Una rejita', 'para la luz', lt - .05, RY);
    }
  });

  // ---------- 3 · brillo: el destello del pavimento choca con los lentes y desaparece ----------
  escena('brillo', {
    setup() { this.s = calle({ carX: 1.25 }); this.p = PM.chibi([-.65, .02, .55], { ...QUIEN, escala: .7 }); this.ls = PM.lentesSol(this.p);
      this.de = group([.55, -.12, .9]); this.de.e = PM.det(F.estrella(4, .42, .09), 0xffffff, [0, 0, 0], this.de); this.de.f = PM.det(F.estrella(4, .28, .07), 0xffe680, [0, 0, .01], this.de);
      this.bs = [0, 1, 2, 3, 4].map(() => PM.luzVibra([0, 0, 0], { s: 1.0, dir: 'h' })); },
    update(lt, c) {
      const t = tw(lt), tbo = c.w('borran') - .1, tbr = c.w('brillo') - .1, tpa = c.w('pavimento.') - .1;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + .4, .3);
      this.de.rotation.z = .3 * Math.sin(t * 3); this.de.scale.setScalar(.85 + .25 * Math.abs(Math.sin(t * 6)));
      // rayitos acostados que suben del destello a los lentes y se deshacen al tocarlos
      const x0 = .45, y0 = .05, x1 = -.5, y1 = 1.55;
      this.bs.forEach((b, i) => { const ts = -.2 + i * .55, d = ((t - ts) % 2.75 + 2.75) % 2.75, u = d / .9; b.dir('h'); b.update(t, i);
        b.visible = t > ts && u < 1.25; const k = Math.min(1, u); b.position.set(lerp(x0, x1, k), lerp(y0, y1, k), .9);
        b.scale.setScalar(Math.max(.001, 1.0 * (u < 1 ? 1 : 1 - (u - 1) / .25))); });
      const ok = ease(cl((t - tbo) / .3)); this.ls.scale.setScalar(1 + .1 * Math.max(0, Math.sin((t - tbo) * 10)) * Math.max(0, 1 - (t - tbo) * 2) * (t > tbo ? 1 : 0));
      A.preocupa(this.p, 1 - ok); this.p.boca(t > tbo ? 'feliz' : 'apretada'); if (t > tbo) habla(this.p, t);
      brazo(this.p, 1, t > tpa ? 1.4 + .12 * Math.sin(t * 6) : .3, t); brazo(this.p, 0, .2, t, 1);
      if (t > tbo) c.ev('whoosh', tbo, .4); if (t > tbr) c.ev('ding', tbr, .5);
      CAM(lt, .3);
      if (t > tbr) etiqueta('¡ADIÓS BRILLO!', [-.1, 2.45, 1.2], lt - tbr, 48, '#ffd23d', true);
      rotulo('Adiós al brillo', 'del pavimento', lt - .05, RY);
    }
  });

  // ---------- 4 · apagón: la pantalla saca luz acostada (rebota); gira el celular y ¡pasa! ----------
  escena('apagon', {
    setup() { this.s = calle({ carro: false, caminoT: .5 }); this.p = PM.chibi([1.05, .02, .55], { ...QUIEN, escala: .5, mira: -1 }); this.ls = PM.lentesSol(this.p);
      this.cg = group([-.95, 1.25, .7]); this.cel = PM.celular([0, 0, 0], { h: 1.0, pct: 80 }, this.cg);
      this.r = PM.rejita([.25, 1.25, .7], { w: .8, h: .75 }); this.bs = [0, 1, 2, 3, 4, 5, 6, 7].map(() => PM.luzVibra([0, 0, 0], { s: 1.1 })); },
    update(lt, c) {
      const t = tw(lt), tpn = c.w('pantallas') - .1, tsa = c.w('sacan') - .1, tap = c.w('apagan.') - .1, tgi = c.w('Gira') - .1, tre = c.w('regresa!') - .15;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + 1.6, .45);
      this.cg.scale.setScalar(pop(t, -.3, .4)); const kg = ease(cl((t - tgi) / .5)); this.cg.rotation.z = -Math.PI / 2 * kg + (kg > 0 && kg < 1 ? 0 : .04 * Math.sin(t * 2));
      if (t > tgi + .5 && t < tgi + .9) this.cg.scale.setScalar(1 + .1 * Math.sin((t - tgi - .5) / .4 * Math.PI));
      this.r.scale.setScalar(pop(t, .1, .4));
      const xw = .25 - .4 - .08; let r1 = null;
      for (let n = 0; n < 13; n++) { const ts = tsa + n * .36, b = this.bs[n % 8], dir = ts < tgi + .45 ? 'h' : 'v';
        if (ts > t || ts + 2.0 < t) continue; const ev = viajeLuz(b, t, ts, { dir, x0: -.6, xw, xe: .9, y: 1.25, v: 1.3, vida: 2.0, s: 1.1 });
        if (dir === 'h' && r1 === null) r1 = ts + (xw + .6) / 1.3; }
      for (let j = 0; j < 8; j++) { const vivo = [...Array(13).keys()].some(n => n % 8 === j && tsa + n * .36 <= t && tsa + n * .36 + 2.0 >= t); if (!vivo) this.bs[j].visible = false; }
      const tb = tsa + (xw + .6) / 1.3; this.r.golpe(t, t > tb && t < tgi + 1.4 ? Math.max(0, 1 - ((t - tb) % .36) / .2) * .7 : 0);
      const triste = t > tap && t < tre, k = ease(cl((t - tap) / .3)) * (t < tre ? 1 : 0); A.preocupa(this.p, k);
      this.p.boca(t > tre ? 'abierta' : triste ? 'apretada' : 'feliz'); A.ladea(this.p, t > tre ? .2 * Math.sin(t * 4) : .2 * k, -1);
      brazo(this.p, 0, t > tre ? 1.5 + .15 * Math.sin(t * 6) : .25, t); brazo(this.p, 1, t > tre ? 1.5 + .15 * Math.sin(t * 6 + 1) : .25, t, 1);
      if (t > tsa) c.ev('whoosh', tsa, .4); if (t > tap) c.ev('pop', tap, .4); if (t > tgi) c.ev('whoosh', tgi, .5); if (t > tre) c.ev('ding', tre, .5);
      CAM(lt, .2);
      if (t > tre) etiqueta('¡REGRESA!', [.55, 2.45, 1.2], lt - tre, 54, '#4fd17a', true);
      else if (t > tgi) etiqueta('¡GÍRALO!', [-.9, 2.45, 1.2], lt - tgi, 52, '#ffd23d', true);
      else if (t > tap) etiqueta('¡SE APAGA!', [.6, 2.45, 1.2], lt - tap, 50, '#ff6b5b', true);
      else if (t > tpn) etiqueta('PANTALLA', [-.95, 2.3, 1.2], lt - tpn, 46, '#ffffff', true);
      rotulo('Gira el celular', 'y regresa', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿polarizados o del tianguis? ----------
  escena('remate', {
    setup() { this.s = calle({ carX: 1.3 }); this.p = PM.chibi([-.05, .02, .45], { ...QUIEN, escala: .78, mira: 0 }); this.lsol = PM.lentesSol(this.p);
      this.ls = [[0, 'POLARIZADOS', 0x3d5cff, '#2a3fb8'], [1, 'DEL TIANGUIS', 0xff8a3d, '#c0581a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.25, .02], tx, { w: 1.35, h: .58, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('polarizados') - .2, tb = c.w('tianguis?') - .2;
      this.s.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Polarizados', 'o del tianguis?', lt - .05, RY);
    }
  });
  P.cierre();
}
