// Short 7-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 9: "¡Ponte un suéter o te vas a enfermar!"
// Los resfriados los causan virus, no el frío; Bleier y col. (J. Allergy Clin. Immunol. 2022, Mass Eye and Ear / Northeastern):
// al enfriarse la nariz unos 5 °C, la respuesta de defensa (vesículas extracelulares que atrapan virus) baja más de 40 %;
// y en invierno pasamos más tiempo encerrados y juntos. Fuentes: Healthline, PBS NewsHour.
// Piezas nuevas: PM.virus (virus chibi verde) y PM.defensa (soldadito de defensa con casco y escudo: g.frio, g.duerme, g.listo).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-07-1800-ponte-sueter.json OUT ../ejemplos/2026-12-07-1800-ponte-sueter.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, ROJO = 0xe8283c, VERDE = 0x2e8b57, INK = 0x1f1b2e;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };

  // ---- escenario: sala navideña de noche (ventana con nieve, arbolito con foquitos y esferas) ----
  const pino = (x, z, s) => { const g = group([x, 0, z]); g.scale.setScalar(s);
    PM.pz(F.rect(.3, .22, .03), 0xc0392b, [0, .05, .02], g, { tinta: .012, papel: .04 });                         // maceta
    PM.pz(F.rect(.12, .3, .02), 0x7a5232, [0, .2, 0], g, { tinta: .012, papel: .04 });
    [[.3, .55, .25], [.6, .45, .2], [.85, .32, .15]].forEach(([y, w, h], i) => PM.pz(F.poly([[-w, 0], [w, 0], [0, h * 2.2]]), 0x2e7d5b, [0, y, .01 + i * .01], g, { tinta: .014, papel: .05 }));
    PM.pz(F.estrella(5, .14, .06), 0xffc83d, [0, 1.52, .05], g, { tinta: .012, papel: .03 });
    const es = [[-.3, .42, ROJO], [.28, .5, 0xffc83d], [-.15, .78, 0x3d6bff], [.2, .9, ROJO], [0, 1.15, 0xffc83d], [-.36, .63, 0xff8fc2]]
      .map(([ex, ey, c]) => PM.pz(F.circ(.055), c, [ex, ey, .06], g, { tinta: .01, papel: .02 }));
    const sl = PM.serieLuces([0, 0, .045], { pts: [[-.5, .38], [.45, .55], [-.38, .8], [.3, .98], [-.15, 1.2]] }, g);
    return { g, update(t) { sl.update(t, 1); es.forEach((e, i) => e.rotation.z = Math.sin(t * 2 + i) * .2); } }; };
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, ventana: [-.95, 1.8], cuadro: [6, 1.7, -2.6] });
    const cp = PM.copos({ n: 6, x0: -1.4, x1: -.5, y0: 1.35, y1: 2.25, z: -2.46 });
    c.ventana.abre(1); const pi = o.arbol === false ? null : pino(1.3, -2.2, 1.05);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t) { c.update(t); cp.update(t, 1); pi?.update(t); } }; };
  const yo = (pos, es, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: -1, escala: es, ...o });
  const mama = (pos, es, o = {}) => { const m = PM.chibi(pos, { pelo: 'cola', ropa: 0xff6b9b, pantalon: 0x2b2f4a, tenis: 0x7b5cff, colPelo: 0x2a1a12, aretes: true, boca: 'feliz', mira: 1, escala: es, ...o });
    m.su = PM.sueter(m, 0x2ec4a6, { fino: true }); return m; };
  // suéter navideño colgando de la mano (rojo con franja blanca y pinitos verdes)
  const sueterMano = (br) => { const h = group([0, -.5, .08], br), L = group([0, -.02, .03], h); h.L = L;
    for (const sx of [-1, 1]) PM.pz(F.rect(.15, .44, .02), ROJO, [sx * .31, -.3, -.006], L, { tinta: .012, papel: .04, rot: sx * .18 });
    PM.pz(F.rect(.52, .5, .02), ROJO, [0, -.3, 0], L, { tinta: .014, papel: .05 });
    PM.det(F.rect(.52, .1, .01), 0xffffff, [0, -.3, .016], L);
    for (const x of [-.16, 0, .16]) PM.det(F.poly([[-.045, -.04], [.045, -.04], [0, .05]]), VERDE, [x, -.3, .022], L);
    PM.det(F.rect(.52, .06, .01), 0xb81f30, [0, -.52, .016], L); PM.det(F.rect(.2, .07, .01), 0xffffff, [0, -.07, .018], L);
    return h; };
  // copo de nieve chibi con bracitos: g.manos(k) los levanta ("¡yo no fui!")
  const copoChibi = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    g.bz = [-1, 1].map(sx => { const b = group([sx * .2, -.05, -.01], g); PM.pz(F.rect(.07, .3, .02), 0xbfe3ff, [0, -.13, 0], b, { tinta: .01, papel: false });
      PM.pz(F.circ(.06), 0xffffff, [0, -.28, .01], b, { tinta: .01, papel: false }); b.sx = sx; return b; });
    PM.pz(F.estrella(6, .34, .17), 0xffffff, [0, 0, 0], g, { tinta: .016, papel: .04 }); PM.pz(F.circ(.17), 0xeaf4ff, [0, 0, .012], g, { tinta: .01, papel: false });
    const h = g.head = group([0, 0, .03], g); h.ojos = [-1, 1].map(sx => { const e = group([sx * .06, .03, 0], h); PM.det(F.elipse(.024, .038), INK, [0, 0, 0], e); PM.det(F.circ(.009), 0xffffff, [.007, .014, .003], e); return e; });
    PM.det(F.circ(.035), INK, [0, -.06, 0], h);                                                         // boquita de "¡oh!"
    for (const sx of [-1, 1]) PM.det(F.elipse(.03, .016), 0xff9fb2, [sx * .11, -.04, 0], h);
    g.manos = (k, t) => g.bz.forEach(b => { b.rotation.z = b.sx * lerp(-.3, -2.7, k) + Math.sin(t * 9 + b.sx) * .12 * k; }); g.manos(0, 0); return g; };

  // ---------- 1 · gancho: la mamá persigue al protagonista con el suéter ----------
  escena('gancho', {
    setup() { this.s = sala();
      this.m = mama([-.68, -.36, .4], .8); this.h = sueterMano(this.m.brazos[1]);
      this.p = yo([.78, -.36, .55], .64, { boca: 'abierta' });
      this.q = PM.pregunta([.98, 1.45, .6], 1.3, 0xffc83d); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('mamá') - .12;
      this.s.update(t);
      A.parpadea(this.m, t + .7, .3); respira(this.m, t, -.36, .5); this.m.boca(t < tm - .2 ? 'abierta' : 'feliz'); if (t < tm - .2) habla(this.m, t, 1);
      const br = this.m.brazos[1], kb = ease(cl((t - .05) / .3));
      br.rotation.z = br.r0 + lerp(.2, 1.55, kb) + Math.sin(t * 8) * .12 * kb; this.h.rotation.z = -br.rotation.z; this.h.L.rotation.z = Math.sin(t * 8 + 1) * .12;
      this.m.position.x = -.68 + .1 * ease(cl(t / 1.2));                                               // se le acerca
      A.parpadea(this.p, t + 1.9, .3); respira(this.p, t, -.36, 1); A.preocupa(this.p, t < tm ? .7 : .3);
      this.p.boca(t > tm ? 'abierta' : 'apretada'); if (t > tm) habla(this.p, t);
      this.p.position.x = .78 + .08 * ease(cl((t - .2) / .5));                                         // se hace para atrás
      for (const i of [0, 1]) { const b = this.p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * .25 * ease(cl((t - .3) / .3)) + Math.sin(t * 6 + i) * .04; }
      this.q.scale.setScalar(1.3 * pop(t, tm, .4)); this.q.rotation.z = Math.sin(t * 3) * .12;
      if (t > .05) c.ev('whoosh', .05, .4); if (t > tm) c.ev('pop', tm, .4);
      CAM(lt, .5);
      if (t > .05 && t < tm) etiqueta('¡PONTE UN SUÉTER!', [0, 2.45, 1.2], lt - .05, 50, '#ff8a8a', true);
      else if (t > tm) etiqueta('¿TENÍA RAZÓN?', [0, 2.45, 1.2], lt - tm, 54, '#ffc83d', true);
      rotulo('Navidad Cósmica', 'episodio 9', lt - .05, RY);
    }
  });

  // ---------- 2 · los culpables son los virus; el copo levanta las manos ----------
  escena('virus', {
    setup() { this.s = sala({ arbol: false });
      this.p = yo([-.15, -.36, .55], .64, { mira: 1 });
      this.vs = [[.62, 1.05, 1.2], [1.02, .45, 1.05], [1.05, 1.65, .95]].map(([x, y, s], i) => { const v = PM.virus([x, y, .8], { s }); v.x0 = x; v.y0 = y; v.f = i * 1.7; return v; });
      this.cc = copoChibi([-.92, .95, .8], 1.25); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('virus') - .12, tn = c.w('no') - .15;
      this.s.update(t);
      A.parpadea(this.p, t + .4, .3); respira(this.p, t, -.36); A.preocupa(this.p, t > .4 ? .6 : 0); this.p.boca(t > tv ? 'abierta' : 'feliz');
      A.ladea(this.p, t > .4 ? .2 + .05 * Math.sin(t * 3) : 0, 1);
      this.vs.forEach((v, i) => { const t0 = .1 + i * .3, k = ease(cl((t - t0) / .5));
        v.position.set(lerp(1.9, v.x0, k), v.y0 + Math.abs(Math.sin(t * 5 + v.f)) * .1, .8); v.scale.setScalar((t > t0 ? 1 : .001) * [1.2, 1.05, .95][i]);
        v.update(t, v.f); A.parpadea(v, t + v.f, .3); v.cara(t > tv && i === 0 ? 'abierta' : 'feliz'); });
      const kc = pop(t, tn - .35, .4); this.cc.scale.setScalar(1.25 * kc); this.cc.manos(ease(cl((t - tn) / .3)), t); A.parpadea(this.cc, t + 2.2, 0);
      this.cc.rotation.z = Math.sin(t * 4) * .1; this.cc.position.y = .95 + Math.sin(t * 3) * .04;
      if (t > .1) c.ev('pop', .1, .3); if (t > tv) c.ev('ding', tv, .4); if (t > tn - .35) c.ev('pop', tn - .35, .4);
      CAM(lt, .3);
      if (t > .05 && t < tv) etiqueta('EL RESFRIADO…', [0, 2.45, 1.2], lt - .05, 48, '#ffffff', true);
      else if (t > tv && t < tn) etiqueta('¡SON VIRUS!', [0, 2.45, 1.2], lt - tv, 56, '#9be37a', true);
      else if (t > tn) etiqueta('¡NO EL FRÍO!', [0, 2.45, 1.2], lt - tn, 54, '#8fd3ff', true);
      rotulo('Los resfriados', t < tn ? 'los causan virus' : 'no los causa el frío', lt - .05, RY);
    }
  });

  // ---------- 3 · zoom a la nariz: se enfría y las defensas bajan casi a la mitad ----------
  escena('nariz', {
    setup() { this.s = sala();
      this.p = yo([-1.0, -.36, .55], .5, { mira: 1 });
      this.nz = PM.pz(F.circ(.06), 0xff9f9f, [0, -.115, .045], this.p.head, { tinta: .006, papel: false });
      this.nz.children[0].material = this.nz.children[0].material.clone();
      this.tm = PM.termometro([-1.18, .98, .7], { h: .85, color: 0xff4d5e });
      this.l = PM.lupa([.32, 1.25, .55], .98, { fondo: 0xffc4cc });
      this.ds = [[-.5, .3], [0, .36], [.5, .3], [-.5, -.28], [0, -.22], [.5, -.28]].map(([x, y], i) => { const d = PM.defensa([x, y, .02], { s: 1.15 }, this.l.dentro); d.f = i * .9; d.duerm = i % 2 === 1; return d; });
      this.v = PM.virus([0, 0, .06], { s: .8 }, this.l.dentro); },
    update(lt, c) {
      const t = tw(lt), te = c.w('enfría') - .12, td = c.w('defensas') - .12, tb = c.w('bajan') - .1, tmi = c.w('mitad') - .15;
      this.s.update(t);
      A.parpadea(this.p, t + 1.2, .3); respira(this.p, t, -.36); const kf = ease(cl((t - te) / .5));
      A.preocupa(this.p, .7 * kf); this.p.boca(t > tb ? 'abierta' : 'feliz');
      this.nz.children[0].material.color.set(0xff9f9f).lerp(new THREE.Color(0x6fb6ff), kf); this.nz.scale.setScalar(1 + .25 * kf + .05 * Math.sin(t * 9) * kf);
      this.tm.nivel(lerp(.8, .2, kf)); this.tm.rotation.z = Math.sin(t * 30) * .03 * kf;
      const kl = pop(t, .15, .45); this.l.scale.set(kl, kl, 1);
      this.ds.forEach((d, i) => { A.parpadea(d, t + d.f, .2); d.position.y += 0;
        d.listo(t, (1 - kf) * (t > .5 ? 1 : 0)); d.frio(t, kf * .85);
        d.duerme(t, d.duerm ? ease(cl((t - tb - i * .08) / .45)) : 0);
        d.scale.setScalar(1.15 * (1 + (t > td && t < td + .5 && !d.duerm ? .12 * Math.sin((t - td) * 12) : 0))); });
      const kv = ease(cl((t - tmi + .3) / .7)); this.v.visible = kv > .01; this.v.position.set(lerp(1.0, .02, kv), lerp(-.6, -.02, kv), .06); this.v.update(t); A.parpadea(this.v, t, .5);
      if (t > .15) c.ev('whoosh', .15, .4); if (t > te) c.ev('ding', te, .4); if (t > tb) c.ev('pop', tb, .4);
      CAM(lt, .3);
      if (t > .05 && t < te) etiqueta('UN ESTUDIO…', [0, 2.45, 1.2], lt - .05, 50, '#ffffff', true);
      else if (t > te && t < td) etiqueta('NARIZ FRÍA', [0, 2.45, 1.2], lt - te, 54, '#8fd3ff', true);
      else if (t > td) etiqueta('¡DEFENSAS A LA MITAD!', [0, 2.45, 1.2], lt - td, 40, '#ffc83d', true);
      if (t < td) rotulo('Si se te enfría', 'la nariz…', lt - .05, RY); else rotulo('sus defensas bajan', 'casi a la mitad', lt - td, RY);
    }
  });

  // ---------- 4 · en invierno, encerrados y juntitos: el virus brinca de uno a otro ----------
  escena('encerrados', {
    setup() { this.s = sala();
      this.m = mama([-.82, -.2, .35], .62); this.p = yo([.02, -.2, .38], .58, { mira: 0 });
      this.ab = PM.chibi([.84, -.2, .35], { pelo: 'chongo', colPelo: 0xc9c9d4, ropa: 0x7b5cff, falda: 0x2ec4a6, lentes: true, boca: 'feliz', mira: -1, escala: .6 });
      // sillón de cartulina delante (tapa las piernas: se ven sentados)
      const so = group([0, 0, .5]); PM.pz(F.rect(2.7, .46, .03), 0xd9534f, [0, -.1, 0], so, { tinta: .016, papel: .05 });
      for (const sx of [-1, 1]) PM.pz(F.rect(.26, .62, .03), 0xb8423f, [sx * 1.33, -.08, .02], so, { tinta: .016, papel: .05 });
      for (const x of [-.65, .65]) PM.det(F.rect(.03, .36, .01), 0xb8423f, [x, -.1, .02], so);
      this.cabs = [this.m, this.p, this.ab];
      this.v = PM.virus([0, 0, .9], { s: .62 }); this.mk = PM.marca([-1.12, 1.25, .8], true, 1.1);
      for (const o of [this.v, this.mk]) o.traverse(m => { if (m.isMesh) m.castShadow = false; }); },   // sin sombras sobre las caras
    update(lt, c) {
      const t = tw(lt), te = c.w('encerrados') - .12, tr = c.w('razón') - .12, tme = c.w('medias') - .12;
      this.s.update(t);
      this.cabs.forEach((q, i) => { A.parpadea(q, t + i * 1.1, .3); respira(q, t, -.2, i); });
      // se arriman (apretaditos)
      const ka = ease(cl((t - .2) / .8)); this.m.position.x = -.82 + .14 * ka; this.ab.position.x = .84 - .14 * ka;
      // el virus brinca de cabeza en cabeza
      const xs = [this.m.position.x, this.p.position.x, this.ab.position.x], on = t > te - .3, per = .62, u = Math.max(0, t - (te - .3)) / per, j = Math.floor(u) % 4, q = u % 1;
      const ruta = [0, 1, 2, 1], a0 = ruta[j], a1 = ruta[(j + 1) % 4];
      this.v.visible = on; this.v.scale.setScalar(.62 * pop(t, te - .3, .3));
      this.v.position.set(lerp(xs[a0], xs[a1], q), .95 + Math.sin(q * Math.PI) * .3, .9); this.v.update(t); A.parpadea(this.v, t, .4);
      this.cabs.forEach((p2, i) => { const golpe = on && q < .25 && a0 === i; A.preocupa(p2, golpe ? .7 : 0); });
      this.p.boca(on && q < .25 && a0 === 1 ? 'abierta' : 'feliz'); this.ab.boca(on && q < .25 && a0 === 2 ? 'abierta' : 'feliz');
      // la mamá: "tenía razón… a medias" (manos en la cintura y luego encoge un hombro)
      const kr = ease(cl((t - tr) / .35)); this.m.boca(t > tr ? 'abierta' : (on && q < .25 && a0 === 0 ? 'abierta' : 'feliz'));
      for (const i of [0, 1]) { const b = this.m.brazos[i], s = i ? 1 : -1; b.rotation.z = b.r0 + s * .9 * kr * (i === 1 && t > tme ? 1.5 : 1) + Math.sin(t * 5 + i) * .03; }
      if (t > tme) A.ladea(this.m, .25 + .05 * Math.sin(t * 3), 1);
      this.mk.scale.setScalar(1.1 * pop(t, tme, .4)); this.mk.rotation.z = Math.sin(t * 3) * .1;
      if (on) c.ev('pop', te - .3, .3); if (t > tr) c.ev('ding', tr, .4); if (t > tme) c.ev('pop', tme, .4);
      CAM(lt, .4);
      if (t > .05 && t < te) etiqueta('EN INVIERNO…', [0, 2.45, 1.2], lt - .05, 50, '#ffffff', true);
      else if (t > te && t < tr - .5) etiqueta('¡TODOS JUNTITOS!', [0, 2.45, 1.2], lt - te, 48, '#9be37a', true);
      else if (t > tr - .5) etiqueta('¡RAZÓN A MEDIAS!', [0, 2.45, 1.2], lt - tr + .5, 48, '#ffc83d', true);
      if (t < tr - .5) rotulo('Encerrados y juntitos:', 'el virus brinca', lt - .05, RY); else rotulo('Tu mamá tenía razón…', '¡a medias!', lt - tr + .5, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿sin suéter o con bufanda hasta la nariz? ----------
  escena('remate', {
    setup() { this.s = sala();
      this.p = yo([0, -.38, .45], .78, { mira: 0 }); this.bu = PM.bufanda(this.p, 0x2ec4a6, 0xffffff); this.bn = PM.bufandaNariz(this.p, 0x2ec4a6, 0xffffff);
      this.ls = [[0, 'SIN SUÉTER', ROJO, '#c0392b'], [1, 'CON BUFANDA', 0x2ec4a6, '#1f8a6f']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.12, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('sin') - .2, tb = c.w('bufanda') - .15, th = c.w('hasta') - .1;
      this.s.update(t); this.bu.mece(t);
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const kn = ease(cl((t - th) / .4)); this.bn.sube(kn);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > th ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6); if (t > th) c.ev('whoosh', th, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Sin suéter o con', 'bufanda hasta la nariz?', lt - .05, RY);
    }
  });
  P.cierre();
}
