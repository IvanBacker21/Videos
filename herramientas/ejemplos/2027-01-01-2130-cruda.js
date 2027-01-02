// Short 1-ene 21:30 (LARGO ~38 s) · CARTULINA CHIBI · ¿Por qué la CRUDA se siente tan horrible?
// El alcohol inhibe la hormona antidiurética (vasopresina): los riñones no guardan agua, se orina más y amaneces con sed y boca seca.
// El hígado convierte el alcohol en acetaldehído, tóxico (náusea). Sorpresa: bebidas oscuras (más congéneres: whisky, vino tinto) dan
// peor cruda que el vodka. Mito 1: "curarla con otra" solo la aplaza. Mito 2: el café no la cura; lo único seguro es el tiempo (hasta ~48 h).
// Fuentes: Swift y Davidson, Alcohol hangover: mechanisms and mediators (NIAAA, PMC6761819); Smithsonian Magazine; PBS NewsHour; Monash Lens.
// Tono informativo, sin mostrar a nadie bebiendo.
// Pieza nueva: PM.vasoChibi (vaso chibi con líquido de color, carita, espuma y capita opcionales).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2027-01-01-2130-cruda.json OUT ../ejemplos/2027-01-01-2130-cruda.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, NA = 0xff9a3d;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const meneo = (L, t, f = 0) => { L.rotation.z = Math.sin(t * 2.4 + f) * .04; };
  const ojos = (p, k) => p.head.ojos.forEach(e => e.scale.y = Math.min(e.scale.y, k));
  // protagonista desvelado: ojeras y mareo listos
  const prota = (pos, es = .78, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: MO, ...o });
    p.oj = PM.ojeras(p); p.oj(1); p.ma = PM.mareo([0, 2.45, .3], .85, p); p.ma.update(0, 0); return p; };
  const recamara = () => { ambiente({ top: 0xf6d7b8, bottom: 0xf6d7b8, fog: 0xf6d7b8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ ventana: [-.95, 1.9] }); c.ventana?.abre?.(1);
    const bu = PM.pz(F.rect(.7, .55, .05), 0xb27a4c, [1.15, .28, -.6], null, { tinta: .014, papel: .05 });     // burócrata
    PM.det(F.rect(.5, .05, .01), 0x8a5a3a, [0, .05, .03], bu); PM.det(F.circ(.035), AM, [0, -.08, .03], bu);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return c; };
  // "por dentro del cuerpo": fondo rosita liso con puntitos
  const fondoLiso = (col = 0xfde3ee, pt = 0xf9cfe0) => { ambiente({ top: col, bottom: col, fog: col, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), col, [0, 15, -3], null, { tinta: false, papel: false });
    for (let i = -10; i <= 10; i++) for (let j = 0; j < 3; j++) PM.det(F.circ(.05), pt, [i * .7 + (j & 1) * .35, 3.2 - j * 1.1, -2.98]);
    const piso = group([0, 0, 0]); PM.pz(F.rect(30, 6, 0), col, [0, -3, -1.7], piso, { tinta: false, papel: false }); piso.traverse(m => m.receiveShadow = false);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // gotita de alcohol morada con carita
  const gotaAlcohol = (pos, s = .2, cara = true) => { const g = PM.astro(pos, s, 0xa77bff, { forma: F.gota(s * 1.15), cara, papel: .05 }); g.head.position.y = -s * .35; g.head.scale.setScalar(.75); return g; };
  // cactus de cartulina (boca seca)
  const cactus = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); const V = 0x4fae5a;
    PM.pz(F.rect(.16, .55, .08), V, [0, .27, 0], g, { tinta: .014, papel: .05 });
    PM.pz(F.rect(.1, .22, .05), V, [-.13, .32, -.01], g, { tinta: .012, papel: .04 }); PM.pz(F.rect(.1, .16, .05), V, [.13, .4, -.01], g, { tinta: .012, papel: .04 });
    PM.pz(F.rect(.2, .12, .05), 0xd9774a, [0, 0, .02], g, { tinta: .012, papel: .04 }); PM.det(F.circ(.035), 0xff7fa8, [0, .56, .05], g); return g; };
  // reloj de arena de cartulina: g.arena(k 0..1) pasa la arena de arriba a abajo; g.chorro(t, on)
  const relojArena = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); const MA = 0x9a6a42, AR = 0xf2c25a;
    for (const y of [-.02, 1.02]) PM.pz(F.rect(.6, .09, .05), MA, [0, y, .02], g, { tinta: .014, papel: .05 });
    for (const x of [-.26, .26]) PM.pz(F.rect(.05, 1.0, .03), MA, [x, .5, .03], g, { tinta: .012, papel: .04 });
    PM.pz(F.poly([[-.2, 1.0], [.2, 1.0], [.025, .52], [-.025, .52]]), 0xdff3ff, [0, 0, 0], g, { tinta: .012, papel: .04 });
    PM.pz(F.poly([[-.025, .48], [.025, .48], [.2, .02], [-.2, .02]]), 0xdff3ff, [0, 0, 0], g, { tinta: .012, papel: .04 });
    const top = group([0, .53, .016], g), bot = group([0, .03, .016], g);
    PM.det(F.poly([[-.17, .4], [.17, .4], [0, 0]]), AR, [0, 0, 0], top); PM.det(F.poly([[-.17, 0], [.17, 0], [0, .38]]), AR, [0, 0, 0], bot);
    const ch = PM.det(F.rect(.018, .46, .01), AR, [0, .27, .02], g);
    g.arena = k => { k = cl(k); top.scale.setScalar(Math.max(.001, Math.sqrt(1 - k))); bot.scale.setScalar(Math.max(.001, Math.sqrt(k))); };
    g.chorro = (t, on) => { ch.visible = on; ch.scale.x = 1 + Math.sin(t * 20) * .3; }; g.arena(0); return g; };
  const V3 = new THREE.Vector3();

  // ---------- 1 · gancho: amanece crudo y un camioncito de juguete le pasa por encima ----------
  escena('gancho', {
    setup() { this.c = recamara();
      this.de = PM.despertador([1.15, .72, -.45], .2); this.de.hora(7.0);
      this.p = prota([.2, .02, .35], .8);
      this.tr = PM.camion([-3, .02, .8], { escala: .3, color: RO });
      this.L = cartel([-.62, 2.3, 1.1], '¿CRUDA?', MO, '#3f2a99', 1.3, .44); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tq = c.w('cruda') - .15, ta = c.w('atropellado') - .3;
      this.de.suena(t, t < 1.2 ? 1 : 0); this.c.update(t);
      // camión: cruza de izquierda a derecha; aplasta al pasar por el chibi
      const x = lerp(-2.7, 2.9, cl((t - (ta - .45)) / 1.15)); this.tr.position.x = x; this.tr.update(t, 1.2); this.tr.visible = x > -2.6 && x < 2.8;
      const enc = Math.abs(x - .2) < .45, pas = t > ta + .35;
      A.parpadea(p, t, .4); ojos(p, pas ? 1 : .62);
      const sq = enc ? .42 : pas ? 1 - .35 * Math.exp(-(t - ta - .35) * 7) * Math.cos((t - ta - .35) * 18) : 1;
      p.scale.y = .8 * sq; if (!enc) respira(p, t); else p.position.y = .02;
      if (enc) c.ev('pop', ta + .15, .5);
      p.ma.update(t, pas ? 1 : t < ta ? .45 : 0);
      p.boca(enc ? 'apretada' : pas ? 'abierta' : 'apretada'); A.preocupa(p, pas ? .9 : .55); if (pas) A.ladea(p, .25 * Math.sin(t * 4), 1); else habla(p, t);
      this.L.scale.setScalar(pop(t, tq)); meneo(this.L, t); if (t > tq) c.ev('pop', tq, .35);
      if (t > ta - .4) c.ev('whoosh', ta - .4, .4);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 4.3)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué la cruda', 'se siente tan mal?', lt - .05, RY);
    }
  });

  // ---------- 2 · hormona: el alcohol apaga la hormona que le pide a los riñones guardar agua ----------
  escena('hormona', {
    setup() { fondoLiso();
      this.rs = [-1.02, -.18].map((x, i) => { const r = PM.astro([x, 1.15, .3], .34, 0xd9605a, { forma: PM.formaRinon(.4) }); if (i) r.cuerpo.scale.x = -1; return r; });
      this.cu = PM.cubetaAgua([-.6, .02, .35], { w: .62, h: .52 });
      this.gs = [0, 1, 2, 3, 4].map(i => PM.pz(F.gota(.09), 0x5ab4ff, [-.6, -5, .5], null, { tinta: .008, papel: false }));
      this.me = PM.medidorHormona([.92, .25, .3], { h: 1.2, color: AZ, icono: 'gota', etiqueta: 'HORMONA', we: .9 }); this.me.nivel(.85);
      this.al = gotaAlcohol([2, 2.4, .6], .22);
      this.La = cartel([.92, 2.35, 1.0], 'ALCOHOL', MO, '#3f2a99', 1.0, .34);
      this.Lr = cartel([-.6, 2.15, 1.0], 'RIÑONES', RO, '#c62828', 1.1, .38); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('alcohol') - .2, tp = c.w('apaga') - .1, tr = c.w('riñones') - .15, tg = c.w('guardar') - .1;
      // gotita de alcohol entra volando y se sienta sobre el medidor
      const q = ease(cl((t - tl) / .55)), al = this.al; al.position.set(lerp(2, .92, q), lerp(2.6, 1.98, q) + Math.sin(t * 5) * .03 * q, .6);
      A.parpadea(al, t, .3); al.cara(t > tp ? 'feliz' : 'abierta'); al.rotation.z = Math.sin(t * 4) * .1;
      this.La.scale.setScalar(t < tr ? pop(t, tl) : .001); meneo(this.La, t);
      const ba = ease(cl((t - tp) / .9)); this.me.nivel(lerp(.85, .12, ba)); this.me.flecha(-1, pop(t, tp + .1)); this.me.update(t);
      this.rs.forEach((r, i) => { A.parpadea(r, t, i * 1.1); r.position.y = 1.15 + Math.sin(t * 2.4 + i) * .03; r.cara(t > tg ? 'duda' : t > tr ? 'abierta' : 'feliz'); });
      // los riñones ya no guardan el agua: la cubeta se voltea y se va el agua
      const vo = ease(cl((t - tg) / .4)); this.cu.rotation.z = -1.0 * vo; this.cu.position.x = -.6 + .12 * vo; this.cu.ola(t, vo);
      this.gs.forEach((g, i) => { const u = ((t - tg - .25) * 1.4 + i * .2) % 1; g.visible = t > tg + .25 && vo > .9;
        g.position.set(-.2 + i * .07 + u * .35, .55 - u * u * .8, .5); g.scale.setScalar(Math.max(.001, 1 - u * .5)); });
      this.Lr.scale.setScalar(pop(t, tr)); meneo(this.Lr, t, 1);
      if (t > tl) c.ev('whoosh', tl, .35); if (t > tp) c.ev('pop', tp, .35); if (t > tr) c.ev('pop', tr, .3); if (t > tg) c.ev('whoosh', tg + .1, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('El alcohol apaga', 'la hormona del agua', lt - .05, RY);
    }
  });

  // ---------- 3 · baño una y otra vez… y amaneces con la boca seca ----------
  escena('boca-seca', {
    setup() { ambiente({ top: 0xbfe6f5, bottom: 0xbfe6f5, fog: 0xbfe6f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      this.b = PM.bano({ sinCortina: true }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.p = prota([0, .02, .4], .76);
      this.n = [0, 1, 2].map(i => cartel([-.9 + i * .9, 2.35, 1.0], ['1.ª VEZ', '2.ª VEZ', '3.ª VEZ'][i], AZ, '#1f5fbf', .82, .34));
      this.cs = [[-.88, .02, .5, 1.1], [.88, .02, .5, 1.0]].map(([x, y, z, s]) => cactus([x, y, z], s));
      this.so = PM.ondasCalor([0, 1.95, .6]);
      this.L = cartel([0, .35, 1.2], 'BOCA SECA', NA, '#b85a00', 1.3, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tb = c.w('baño') - .1, to = c.w('otra') - .1, tv = c.w('vez,') - .05, tm = c.w('amaneces') - .1, ts = c.w('boca') - .15;
      this.b.update(t, 0);
      A.parpadea(p, t, .7);
      const corre = t < tm; const u = (t * 1.35) % 2, x = u < 1 ? lerp(-.95, .95, ease(u)) : lerp(.95, -.95, ease(u - 1));
      if (corre) { A.anda(p, t, 1); p.position.x = x; p.boca('apretada'); A.preocupa(p, .6); }
      else { const k = ease(cl((t - tm) / .35)); p.position.x = lerp(p.position.x, 0, k); respira(p, t); p.boca(t > ts ? 'lengua' : 'apretada'); A.preocupa(p, .8); habla(p, t);
        p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * .15 * Math.sin(t * 4)); p.piernas.forEach(l => l.rotation.z = l.r0); }
      [tb, to, tv].forEach((t0, i) => { this.n[i].scale.setScalar(t < tm ? pop(t, t0) : .001); meneo(this.n[i], t, i); if (t > t0 && t < tm) c.ev('pop', t0, .3); });
      this.cs.forEach((q, i) => { q.scale.setScalar((i ? 1.0 : 1.1) * pop(t, ts + i * .15)); q.rotation.z = Math.sin(t * 3 + i) * .06; });
      this.so.visible = t > ts; this.so.update?.(t, t > ts ? 1 : 0);
      this.L.scale.setScalar(pop(t, ts)); meneo(this.L, t, 2); if (t > ts) c.ev('ding', ts, .4);
      const z = ease(cl((t - tm) / .6)); cam([0, lerp(1.2, 1.25, z), lerp(10.4, 8.6, z)], [0, lerp(1.15, 1.2, z), 0], 34);
      rotulo(t < tm ? 'Al baño y al baño…' : 'y boca de desierto', t < tm ? 'una y otra vez' : 'por tanta agua perdida', lt - .05, RY);
    }
  });

  // ---------- 4 · hígado: convierte el alcohol en acetaldehído, tóxico, que revuelve el estómago ----------
  escena('higado', {
    setup() { fondoLiso(0xfde3ee, 0xf5c9dc);
      this.h = PM.astro([-.72, 1.15, .3], .48, 0xb0483e, { forma: P.blob([[-.6, .2], [-.2, .45], [.35, .42], [.62, .22], [.5, -.05], [.1, -.32], [-.35, -.38], [-.62, -.12]]) });
      const ca = this.ca = group([0, .42, .05], this.h); PM.pz(F.elipse(.26, .2), AM, [0, .06, 0], ca, { tinta: .014, papel: .05 }); PM.pz(F.rect(.62, .07, .03), AM, [0, -.04, .01], ca, { tinta: .012, papel: .04 });
      this.e = PM.astro([.78, .55, .3], .42, 0xff9fb6, { forma: P.blob([[-.45, .35], [-.1, .5], [.35, .42], [.5, .05], [.4, -.35], [0, -.5], [-.35, -.35], [-.3, 0], [-.5, .15]]) });
      this.gs = [0, 1, 2].map(i => gotaAlcohol([-2, 1.3, .5], .13, false));
      this.ac = PM.astro([-.72, 1.15, .55], .2, 0x8fd14f, { expr: 'duda' }); this.ac.visible = false;
      this.Le = cartel([-.55, .35, 1.15], 'HÍGADO', RO, '#c62828', 1.0, .34);
      this.La = cartel([.2, 2.35, 1.1], 'ACETALDEHÍDO', VE, '#167a68', 1.9, .42);
      this.Lt = cartel([.2, 1.8, 1.15], '¡TÓXICO!', RO, '#c62828', 1.05, .38);
      this.Ls = cartel([.8, -.2, 1.15], 'ESTÓMAGO', NA, '#b85a00', 1.15, .34); },
    update(lt, c) {
      const t = tw(lt), th = c.w('hígado') - .15, tl = c.w('alcohol') - .35, ta = c.w('acetaldehído,') - .1, tx = c.w('tóxica') - .15, tr = c.w('revuelve') - .2;
      const h = this.h; A.parpadea(h, t, .5); h.cara(t > ta - .1 && t < ta + .4 ? 'abierta' : 'feliz'); h.position.y = 1.15 + Math.sin(t * 2.2) * .03;
      h.cuerpo.scale.set(1 + Math.max(0, Math.sin((t - tl) * 14)) * .05 * (t > tl + .3 && t < ta ? 1 : 0), 1, 1);       // trabaja (late)
      this.Le.scale.setScalar(t < ta ? pop(t, th) : .001); meneo(this.Le, t);
      // gotitas de alcohol entran al hígado
      this.gs.forEach((g, i) => { const k = cl((t - tl - i * .18) / .55); g.visible = k > 0 && k < 1; g.position.set(lerp(-1.75, -.78, k), 1.3 + Math.sin(k * Math.PI) * .35, .5); g.rotation.z = -k; });
      // sale la bolita verde gruñona y se va al estómago a darle vueltas
      const ac = this.ac, sal = pop(t, ta, .35); ac.visible = t > ta; A.parpadea(ac, t, .2); ac.cara('duda'); ac.head.cejas.forEach(cj => { cj.rotation.z = -cj.sx * .5; });
      const vq = ease(cl((t - ta) / .5)), ir = ease(cl((t - tr + .3) / .5)), ang = (t - tr) * 6;
      const x0 = lerp(-.72, -.05, vq), y0 = lerp(1.15, 1.2, vq) + Math.sin(t * 6) * .03;
      ac.position.set(lerp(x0, .78 + Math.cos(ang) * .55, ir), lerp(y0, .55 + Math.sin(ang) * .42, ir), lerp(.55, .7, ir)); ac.scale.setScalar(sal); ac.rotation.z = Math.sin(t * 8) * .2;
      const e = this.e, mal = ease(cl((t - tr) / .3)); A.parpadea(e, t, 1.4); e.cara(t > tr ? 'triste' : 'feliz'); e.rotation.z = Math.sin(t * 9) * .12 * mal; e.position.x = .78 + Math.sin(t * 11) * .03 * mal;
      this.La.scale.setScalar(pop(t, ta)); meneo(this.La, t, 1);
      this.Lt.scale.setScalar(t < tr ? pop(t, tx) : .001); meneo(this.Lt, t, 2);
      this.Ls.scale.setScalar(pop(t, tr)); meneo(this.Ls, t, 3);
      if (t > th) c.ev('pop', th, .3); if (t > tl) c.ev('whoosh', tl, .35); if (t > ta) c.ev('pop', ta, .4); if (t > tx) c.ev('ding', tx, .35); if (t > tr) c.ev('whoosh', tr, .4);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 6.3)))], [0, 1.15, 0], 34);
      rotulo('El hígado lo vuelve', 'acetaldehído: tóxico', lt - .05, RY);
    }
  });

  // ---------- 5 · sorpresa: las bebidas oscuras pesan más en la balanza de la cruda que el vodka ----------
  escena('oscuras', {
    setup() { ambiente({ top: 0xfbe6c8, bottom: 0xfbe6c8, fog: 0xfbe6c8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      PM.pz(F.rect(30, 30, 0), 0xfbe6c8, [0, 15, -3], null, { tinta: false, papel: false });
      for (let i = -10; i <= 10; i++) PM.det(F.rect(.05, 30, 0), 0xf3dcba, [i * .55, 15, -2.99]);
      PM.pz(F.rect(30, 6, 0), 0xc98f5e, [0, -3, -1.7], null, { tinta: false, papel: false });
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.b = PM.balanza([0, .02, .3], { w: 1.75, color: AM }); this.b.scale.setScalar(1.15);
      this.vo = PM.vasoChibi([0, 0, .06], { liquido: 0xe6f4ff, h: .62, w: .42 }, this.b.platos[0]);
      this.wh = PM.vasoChibi([-.12, 0, .06], { liquido: 0x8a4a14, h: .6, w: .36, expr: 'malo' }, this.b.platos[1]);
      this.vi = PM.vasoChibi([.15, 0, .08], { liquido: 0x7a1530, h: .5, w: .3, expr: 'malo' }, this.b.platos[1]);
      this.S = cartel([0, 2.45, 1.1], '¡SORPRESA!', MO, '#3f2a99', 1.5, .44);
      this.Lo = cartel([.82, 2.2, 1.1], 'WHISKY\nVINO TINTO', RO, '#c62828', 1.2, .56);
      this.Lv = cartel([-.82, 2.2, 1.1], 'VODKA', AZ, '#1f5fbf', 1.0, .38);
      this.Lp = cartel([.85, -.25, 1.15], 'PEOR CRUDA', RO, '#c62828', 1.3, .38); },
    update(lt, c) {
      const t = tw(lt), to = c.w('oscuras,') - .15, tw2 = c.w('whisky') - .15, tp = c.w('peor') - .15, tv = c.w('vodka.') - .15;
      const a = ease(cl((t - tp) / .5)); this.b.inclina(.32 * a + Math.sin(t * 2) * .02 * (1 - a) + (t > tp ? Math.exp(-(t - tp - .5) * 5) * .05 * Math.sin((t - tp) * 14) * (t > tp + .5 ? 1 : 0) : 0));
      [this.vo, this.wh, this.vi].forEach((v, i) => { A.parpadea(v, t, i * .9); v.rotation.z = Math.sin(t * 2.5 + i) * .04; });
      this.wh.scale.setScalar(pop(t, to - .1)); this.vi.scale.setScalar(pop(t, tw2 + .5));
      this.vo.cara(t > tp ? 'feliz' : 'feliz'); this.wh.cara(t > tp ? 'malo' : 'malo'); this.vi.cara('malo');
      this.S.scale.setScalar(t < tw2 ? pop(t, 0) : .001); meneo(this.S, t);
      this.Lo.scale.setScalar(pop(t, tw2)); meneo(this.Lo, t, 1);
      this.Lp.scale.setScalar(pop(t, tp)); meneo(this.Lp, t, 2);
      this.Lv.scale.setScalar(pop(t, tv)); meneo(this.Lv, t, 3);
      c.ev('pop', .05, .4); if (t > to) c.ev('pop', to, .3); if (t > tw2) c.ev('pop', tw2, .35); if (t > tp) c.ev('whoosh', tp, .4); if (t > tv) c.ev('pop', tv, .35);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 5.5)))], [0, 1.15, 0], 34);
      rotulo('Sorpresa: las oscuras', 'dan peor cruda', lt - .05, RY);
    }
  });

  // ---------- 6 · mito 1: la "otra cerveza" súper héroe… ¡MITO!: solo la aplaza ----------
  escena('otra-cerveza', {
    setup() { this.c = recamara();
      this.de = PM.despertador([1.15, .72, -.45], .2); this.de.hora(10.5);
      this.p = prota([-.6, .02, .35], .76, { mira: 1 }); this.p.ma.update(0, 1);
      this.cv = PM.vasoChibi([2.2, 2.4, .7], { liquido: 0xf4b63a, espuma: true, capa: RO, h: .55, w: .4 });
      this.M = cartel([.05, 2.35, 1.2], '¡MITO!', RO, '#c62828', 1.25, .5);
      this.m2 = PM.mareo([1.15, 1.05, -.3], .55); this.m2.update(0, 0);
      this.Ll = cartel([.6, .25, 1.2], '+ ALCOHOL', MO, '#3f2a99', 1.2, .36); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('curarla') - .1, tm = c.w('Mito:') - .15, ta = c.w('aplazas') - .15, tl = c.w('más') - .15;
      const p = this.p, cv = this.cv; this.c.update(t);
      // llega volando la cerveza con capita
      const q = ease(cl((t - tc) / .8)); cv.position.set(lerp(2.2, .45, q), lerp(2.4, 1.3, q) + Math.sin(t * 4) * .04, .7); cv.rotation.z = lerp(-.5, 0, q) + Math.sin(t * 3) * .05; cv.ondea(t, 1);
      A.parpadea(cv, t, .2); cv.cara(t > tm ? 'triste' : 'feliz');
      // mareo: se va al despertador ("luego") y regresa más grande
      const ida = ease(cl((t - ta) / .45)), vuelta = ease(cl((t - tl) / .45));
      p.updateMatrixWorld(true); const mk = t < ta ? 1 : t < tl ? lerp(1, .001, ida) : lerp(.001, 1.35, vuelta);
      p.ma.update(t, mk); p.ma.position.set(0, 2.45, .3);
      this.m2.update(t, t > ta && t < tl ? ida : t >= tl ? 1 - vuelta : 0); this.de.suena(t, t > ta + .2 && t < tl ? .6 : 0);
      A.parpadea(p, t, .8); respira(p, t); ojos(p, t > ta && t < tl ? 1 : .5);
      p.oj(t > ta && t < tl ? .4 : 1); p.boca(t > ta && t < tl ? 'feliz' : t > tl ? 'apretada' : 'abierta'); A.preocupa(p, t > ta && t < tl ? .1 : .7);
      if (t < tm) habla(p, t); else A.ladea(p, t > tl ? .25 : 0, 1);
      const st = t < tm ? .001 : Math.max(.001, lerp(1.8, 1, ease(cl((t - tm) / .18)))); this.M.scale.setScalar(st); this.M.rotation.z = -.14;
      this.Ll.scale.setScalar(pop(t, tl)); meneo(this.Ll, t, 1);
      if (t > tc) c.ev('whoosh', tc, .4); if (t > tm) c.ev('pop', tm, .5); if (t > ta) c.ev('whoosh', ta, .35); if (t > tl) c.ev('pop', tl, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.9)))], [0, 1.15, 0], 34);
      rotulo(t < ta ? '¿Curarla con otra?' : 'Solo la aplazas', t < ta ? 'Mito' : 'y le sumas alcohol', lt - .05, RY);
    }
  });

  // ---------- 7 · mito 2: el café no la cura; lo único seguro es el tiempo (hasta dos días) ----------
  escena('cafe', {
    setup() { this.c = recamara();
      this.p = prota([-.55, .02, .35], .76, { mira: 1 }); this.p.ma.update(0, .8);
      this.tz = PM.taza([0, -.6, .12], this.p.brazos[1], { liquido: 0x6b3a1e }); this.tz.scale.setScalar(1.3);
      this.x = PM.marca([-.05, 2.2, 1.0], false, 1.1);
      this.Lc = cartel([-.75, 2.2, 1.0], 'CAFÉ', NA, '#b85a00', .85, .38);
      this.ra = relojArena([.85, .35, .4], .95);
      this.Lt = cartel([.72, 2.3, 1.1], 'EL TIEMPO', VE, '#167a68', 1.25, .4);
      this.Ld = cartel([.72, 1.75, 1.15], 'HASTA DOS DÍAS', AZ, '#1f5fbf', 1.3, .36); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('café') - .15, tn = c.w('tampoco') - .1, tu = c.w('único') - .15, tt = c.w('tiempo,') - .2, td = c.w('dos') - .15;
      const p = this.p; this.c.update(t);
      const sb = t < tu ? Math.max(0, Math.sin(cl((t - .05) / 1.2) * Math.PI)) : 0, br = p.brazos[1];
      br.rotation.z = lerp(1.0, 2.0, sb) + Math.sin(t * 3) * .03; this.tz.rotation.z = -br.rotation.z + sb * .35; this.tz.humea(t, 1);
      A.parpadea(p, t, .3); respira(p, t); ojos(p, t > td ? .8 : .45); p.oj(lerp(1, .55, ease(cl((t - tt) / 2.5))));
      p.ma.update(t, lerp(.8, .35, ease(cl((t - tt) / 2.5))));
      p.boca(sb > .6 ? 'apretada' : t > tn && t < tu ? 'abierta' : 'feliz'); A.preocupa(p, t < tt ? .6 : .3); if (sb < .3) habla(p, t);
      this.Lc.scale.setScalar(t < tt ? pop(t, tf) : .001); meneo(this.Lc, t);
      this.x.scale.setScalar(t < tt ? 1.1 * pop(t, tn) : .001);
      this.ra.scale.setScalar(.95 * pop(t, tu)); this.ra.arena(cl((t - tu) / 3.5)); this.ra.chorro(t, t > tu + .2); this.ra.rotation.z = Math.sin(t * 2) * .03;
      this.Lt.scale.setScalar(pop(t, tt)); meneo(this.Lt, t, 1);
      this.Ld.scale.setScalar(pop(t, td)); meneo(this.Ld, t, 2);
      if (t > tf) c.ev('pop', tf, .3); if (t > tn) c.ev('pop', tn, .35); if (t > tu) c.ev('pop', tu, .35); if (t > tt) c.ev('ding', tt, .4); if (t > td) c.ev('pop', td, .35);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5.4)))], [0, 1.15, 0], 34);
      rotulo(t < tu ? 'El café no la cura' : 'Solo el tiempo', t < tu ? 'tampoco' : 'hasta dos días', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿menudo o chilaquiles? ----------
  escena('remate', {
    setup() { this.c = recamara();
      this.p = prota([.05, .02, .4], .76); this.p.oj(.4);
      this.ls = [[0, 'MENUDO', NA, '#b85a00'], [1, 'CHILAQUILES', RO, '#c62828']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.15, h: .46, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('menudo') - .2, tb = c.w('chilaquiles') - .25; this.c.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 2.15, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y tú?', '¿menudo o chilaquiles?', lt - .05, RY);
    }
  });
  P.cierre();
}
