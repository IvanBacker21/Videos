// Short 17-dic 13:30 (~26 s) · CARTULINA CHIBI · ¿Por qué el papel a veces se rompe derechito y a veces chueco?
// La veta del papel: en la máquina la pulpa corre sobre una banda y casi todas las fibras se alinean con el flujo; a favor de la veta se
// rasga recto, en contra sale mordido. Truco: rasgar una esquinita de prueba. Fuentes: CreativePro (Paper Tips: Going Against the Grain),
// British Letterpress (Machine or Grain Direction in Paper). Pieza nueva: PM.hojaRasga (hoja que se rasga recta o mordida, con fibras).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-17-1330-papel-derecho.json OUT ../ejemplos/2026-12-17-1330-papel-derecho.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, tubo } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, ROJO = 0xff5b7a, AZ = 0x5b8cff;

  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const fondo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // mesa de cartulina con rollo de papel de regalo, cinta y caja
  const mesa = (x = 0, w = 2.8, y = .42, z = .62) => { const m = group([x, 0, z]); PM.pz(F.rect(w, .12, .03), 0xc8864a, [0, y, 0], m, { tinta: .012, papel: .04 });
    for (const sx of [-1, 1]) PM.pz(F.rect(.09, y, .02), 0xa86a36, [sx * (w / 2 - .18), y / 2 - .02, -.03], m, { tinta: .01, papel: .03 });
    return m; };
  const rollo = (pos, col = ROJO, par = null) => { const g = group(pos, par); PM.pz(F.rect(.8, .2, .03), col, [0, 0, 0], g, { tinta: .012, papel: .04 });
    for (let x = -.3; x <= .31; x += .15) PM.det(F.estrella(5, .04, .018), 0xffffff, [x, 0, .014], g);
    PM.pz(F.circ(.1), osc(col, .8), [.4, 0, .02], g, { tinta: .01, papel: .03 }); PM.det(F.circ(.04), 0xc8a06a, [.4, 0, .036], g); return g; };
  const osc = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
  const regalo = (pos, s = 1, col = VE) => { const g = group(pos); g.scale.setScalar(s); PM.caja([0, 0, 0], .5, .4, col, g, { color2: AM });
    PM.pz(F.elipse(.1, .06), AM, [-.07, .24, .02], g, { tinta: .008, papel: .02 }); PM.pz(F.elipse(.1, .06), AM, [.07, .24, .02], g, { tinta: .008, papel: .02 }); return g; };

  // ---------- 1 · gancho: una hoja se rompe derechito, la otra chueca; el prota se frustra ----------
  escena('gancho', {
    setup() { fondo(); this.p = prota([0, .02, .2], .62); mesa(0, 2.9, .42, .55); this.r = rollo([-.85, .6, .62]); this.g = regalo([.95, .69, .62], .8);
      this.h = [PM.hojaRasga([-.92, 1.38, .9], { w: .7, h: .95, recto: true, semilla: 3 }), PM.hojaRasga([.92, 1.38, .9], { w: .7, h: .95, recto: false, color: AZ, semilla: 9 })];
      this.m = [PM.marca([-.92, 2.15, 1.0], true, .8), PM.marca([.92, 2.15, 1.0], false, .8)]; },
    update(lt, c) {
      const t = tw(lt), p = this.p, td = c.w('derechito') - .15, tc = c.w('chueco?') - .15;
      this.h[0].rasga(ease(cl((t - td) / .45))); this.h[1].rasga(ease(cl((t - tc) / .45)));
      this.h.forEach((h, i) => { h.rotation.z = Math.sin(t * 2 + i * 2) * .03; h.position.y = 1.38 + Math.sin(t * 2.2 + i) * .02; });
      if (t > td) c.ev('whoosh', td, .5); if (t > tc) c.ev('whoosh', tc, .5);
      this.m[0].scale.setScalar(.8 * pop(t, td + .35)); this.m[1].scale.setScalar(.8 * pop(t, tc + .35));
      if (t > td + .35) c.ev('ding', td + .35, .5); if (t > tc + .35) c.ev('impact', tc + .35, .45);
      A.parpadea(p, t, .9); respira(p, t, .02); habla(p, t);
      const ka = ease(cl((t - .1) / .5)); p.brazos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = b.r0 + s * lerp(.2, 1.1, ka) + Math.sin(t * 6 + i) * .05; });
      const fr = t > tc + .2; A.preocupa(p, fr ? .8 : 0); p.boca(fr ? 'apretada' : t > td ? 'abierta' : 'feliz'); A.ladea(p, fr ? .2 : 0, 1);
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué sale chueco?', 'el papel de regalo', lt - .05, RY);
    }
  });

  // ---------- 2 · fábrica: la pulpa corre por la banda y las fibras se acomodan hacia el mismo lado ----------
  escena('fabrica', {
    setup() { fondo(); const b = this.b = group([0, .55, .5]);
      PM.pz(F.rect(3.4, .2, .08), 0x5a5670, [0, 0, 0], b, { tinta: .012, papel: .04 });
      this.rod = [-1.3, -.65, 0, .65, 1.3].map(x => { const r = group([x, 0, .03], b); PM.pz(F.circ(.09), 0x8a96b0, [0, 0, 0], r, { tinta: .008, papel: false }); PM.det(F.rect(.14, .025, .005), 0x3d3a5a, [0, 0, .014], r); return r; });
      PM.pz(F.rect(3.4, .1, .03), 0xf3ead8, [0, .15, .02], b, { tinta: .01, papel: .03 });
      // caja de donde sale la pulpa
      const cj = group([-1.2, 1.05, .45]); PM.pz(F.rect(.6, .55, .04), 0x7b5cff, [0, 0, 0], cj, { tinta: .014, papel: .05 }); this.gota = PM.pz(F.gota(.16), 0xf3ead8, [.05, -.38, .05], cj, { tinta: .008, papel: .02 });
      this.cj = cj; PM.letrero([0, .05, .05], 'PULPA', { w: .5, h: .2, hilos: false, color: 0xffffff, borde: 0x7b5cff, tinta: '#4a2aa0' }, cj);
      let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.fi = []; for (let i = 0; i < 22; i++) { const f = PM.det(F.rect(.3, .04, .004), 0x8a5a2a, [0, 0, .58]); f.u = rnd(); f.a0 = (rnd() - .5) * 2.8; f.dy = (rnd() - .5) * .07; this.fi.push(f); }
      this.fl = [0, 1, 2].map(i => { const a = PM.flechaAire([-.6 + i * .7, 1.0, .7], null, .8); a.color(AZ); a.i = i; return a; });
      this.L = cartel([.25, 2.15, .8], 'TODAS HACIA ACÁ', AZ, '#1d3fa0', 1.9, .42); this.ma = PM.flechaAire([1.22, 2.15, .85], null, .9); this.ma.color(AZ); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('fibras') - .2, ta = c.w('acomodadas') - .2, tm = c.w('mismo') - .2;
      this.rod.forEach(r => r.rotation.z = -t * 3);
      const al = ease(cl((t - ta) / .9));
      this.fi.forEach(f => { const u = (f.u + t * .16) % 1, x = -1.45 + u * 2.95; f.position.set(x, .76 + f.dy, .58);
        const ka = Math.max(al, ease(cl((x + .6) / 1.4)) * .35 * cl((t - tf) / .3)); f.rotation.z = f.a0 * (1 - ka) + Math.sin(t * 3 + f.u * 9) * .08 * (1 - ka);
        f.scale.setScalar(pop(t, f.u * .5, .3)); f.visible = x > -1.4 && x < 1.48; });
      const kg = (t * 1.2) % 1; this.gota.position.y = -.33 - kg * .28; this.gota.scale.setScalar(Math.max(.001, Math.sin(kg * Math.PI)));
      this.fl.forEach(a => { a.scale.setScalar(.8 * pop(t, .3 + a.i * .15)); a.position.x = -.55 + a.i * .7 + ((t * .4) % .3); });
      this.L.scale.setScalar(pop(t, tm, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tm) c.ev('pop', tm, .5);
      this.ma.scale.setScalar(.9 * pop(t, tm + .15, .35)); this.ma.position.x = 1.22 + Math.sin(t * 6) * .04;
      if (t > ta) c.ev('whoosh', ta, .35);
      cam([0, 1.2, lerp(10.0, 9.7, ease(cl(lt / 4.5)))], [0, 1.2, 0], 34);
      rotulo('Las fibras se acomodan', 'en la fábrica', lt - .05, RY);
    }
  });

  // ---------- 3 · veta: a favor de las fibras = recto ✔; en contra = mordido ✘ ----------
  escena('veta', {
    setup() { fondo();
      this.h = [PM.hojaRasga([-.7, 1.1, .7], { w: .8, h: 1.25, recto: true, fibras: 'v', color: 0xfff0d6, patron: null, colFibra: 0xc8a06a, semilla: 4 }),
        PM.hojaRasga([.7, 1.1, .7], { w: .8, h: 1.25, recto: false, fibras: 'h', color: 0xfff0d6, patron: null, colFibra: 0xc8a06a, semilla: 12 })];
      this.L = [cartel([-.72, 2.2, .8], 'A FAVOR', VE, '#137a66', 1.05, .4), cartel([.72, 2.2, .8], 'EN CONTRA', RO, '#a02a20', 1.15, .4)];
      this.m = [PM.marca([-.72, -.05, 1.0], true, .9), PM.marca([.72, -.05, 1.0], false, .9)];
      this.ar = [-1, 1].map(s => { const a = PM.flechaAire([s * .72, 1.85, .95], null, .55); a.rotation.z = -Math.PI / 2; a.color(s < 0 ? VE : RO); return a; }); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('favor') - .2, tr = c.w('recto;') - .3, tc = c.w('contra,') - .2, tmo = c.w('mordido.') - .3;
      this.h.forEach((h, i) => { h.fibras(ease(cl((t - .05 - i * .15) / .5))); h.rotation.z = Math.sin(t * 2 + i * 2) * .02; });
      this.h[0].rasga(ease(cl((t - tr) / .45))); this.h[1].rasga(ease(cl((t - tmo) / .45)));
      if (t > tr) c.ev('whoosh', tr, .45); if (t > tmo) c.ev('whoosh', tmo, .45);
      this.L[0].scale.setScalar(pop(t, tf)); this.L[1].scale.setScalar(pop(t, tc)); this.L.forEach((L, i) => L.rotation.z = Math.sin(t * 2.4 + i) * .03);
      if (t > tf) c.ev('pop', tf, .45); if (t > tc) c.ev('pop', tc, .45);
      this.ar.forEach((a, i) => { const t0 = i ? tc : tf; a.scale.setScalar(.55 * pop(t, t0 + .1)); a.position.y = 1.85 + Math.abs(Math.sin(t * 6)) * .05; });
      this.m[0].scale.setScalar(.9 * pop(t, tr + .4)); this.m[1].scale.setScalar(.9 * pop(t, tmo + .4));
      if (t > tr + .4) c.ev('ding', tr + .4, .5); if (t > tmo + .4) c.ev('impact', tmo + .4, .45);
      cam([0, 1.15, lerp(10.2, 9.9, ease(cl(lt / 3.9)))], [0, 1.12, 0], 34);
      rotulo('A favor: recto', 'en contra: mordido', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: rasga una esquinita de prueba (lupa) y luego rompe la hoja por donde sale recto ----------
  escena('truco', {
    setup() { fondo(); this.p = prota([-.98, .02, .3], .56);
      this.h = PM.hojaRasga([.42, 1.05, .7], { w: 1.25, h: 1.5, recto: true, color: ROJO, semilla: 6 });
      this.lu = PM.lupa([-.3, 1.95, .95], .4, { fondo: 0xffffff, mango: 0x7b5cff }); this.lu.rotation.z = Math.PI / 2;
      this.mini = PM.hojaRasga([0, -.02, 0], { w: .5, h: .55, recto: true, color: ROJO, fibras: 'v', fibrasK: 1, semilla: 2 }, this.lu.dentro); this.mini.rotation.z = -Math.PI / 2;
      this.br = PM.det(F.estrella(4, .2, .06), 0xffffff, [-.3, 1.95, 1.1]);
      this.ok = cartel([.42, 2.3, .85], '¡POR AQUÍ!', VE, '#137a66', 1.2, .4); this.fl = PM.flechaAire([.42, 1.85, .95], null, .7); this.fl.rotation.z = -Math.PI / 2; this.fl.color(VE);
      this.m = PM.marca([1.18, .25, 1.0], true, .8); },
    update(lt, c) {
      const t = tw(lt), p = this.p, te = c.w('esquinita') - .2, tp = c.w('prueba') - .1, tro = c.w('romper') - .1;
      this.lu.scale.setScalar(pop(t, te - .1, .35) * Math.max(.001, 1 - ease(cl((t - tp - .45) / .25)))); if (t > te - .1) c.ev('pop', te - .1, .45);
      this.mini.rasga(ease(cl((t - tp) / .4))); if (t > tp) c.ev('whoosh', tp, .35);
      this.br.scale.setScalar(Math.max(.001, pop(t, tp + .35, .25) * Math.abs(Math.sin((t - tp) * 5)) * (1 - ease(cl((t - tro) / .3))))); this.br.rotation.z = t * 2;
      if (t > tp + .35) c.ev('ding', tp + .35, .5);
      this.ok.scale.setScalar(pop(t, tp + .45) * Math.max(.001, 1 - ease(cl((t - tro - .6) / .3)))); this.ok.rotation.z = Math.sin(t * 2.4) * .03;
      this.fl.scale.setScalar(.7 * pop(t, tp + .55) * Math.max(.001, 1 - ease(cl((t - tro) / .3)))); this.fl.position.y = 1.85 + Math.abs(Math.sin(t * 6)) * .05;
      this.h.rasga(ease(cl((t - tro) / .5))); this.h.rotation.z = Math.sin(t * 2) * .02; if (t > tro) c.ev('whoosh', tro, .5);
      this.m.scale.setScalar(.8 * pop(t, tro + .5)); if (t > tro + .5) c.ev('ding', tro + .5, .5);
      A.parpadea(p, t, .4); respira(p, t, .02); if (t < 1.2) habla(p, t);
      const b = p.brazos[1]; b.rotation.z = b.r0 + lerp(.2, 1.5, ease(cl((t - te + .2) / .4))) + Math.sin(t * 4) * .05;
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - .2 - Math.sin(t * 3) * .05;
      p.boca(t > tro + .4 ? 'feliz' : 'abierta'); A.ladea(p, .15, 1);
      cam([lerp(-.05, .05, ease(cl(lt / 3.7))), 1.2, 10.2], [lerp(-.05, .05, ease(cl(lt / 3.7))), 1.18, 0], 34);
      rotulo('Rasga una esquinita', 'de prueba', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿tijeras o a mano? ----------
  escena('remate', {
    setup() { fondo(); mesa(0, 2.9, .42, .7); this.r = rollo([-.9, .6, .78]); this.g = regalo([1.0, .69, .78], .75);
      this.ti = PM.tijeras([.32, .62, .85], .6);
      this.p = prota([.05, .02, .35], .72);
      this.ls = [[0, 'TIJERAS', 0xff5d8f, '#a0204a'], [1, 'A MANO', AZ, '#1d3fa0']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .56, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('tijeras') - .2, tb = c.w('rompes?') - .2;
      this.ti.corta((Math.sin(t * 6) + 1) / 2 * (t > ta ? 1 : .3)); this.ti.rotation.z = .2 + Math.sin(t * 2) * .05;
      A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Tijeras o a mano?', 'papel de regalo', lt - .05, RY);
    }
  });
  P.cierre();
}
