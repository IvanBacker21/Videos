// Short 4-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 6: el heno del nacimiento no es musgo (es pariente de la piña).
// Tillandsia usneoides: bromelia sin raíces que cuelga de los árboles y toma agua del aire; epífita (no daña al árbol); casa de bichitos.
// SEMARNAT pide no comprar heno ni musgo silvestres; alternativas: papel, aserrín, ramitas. (Sin multas: es falso que multen.)
// Fuentes: El Financiero, UnoTV, Grupo Animal, Chilango.
// Pieza nueva: PM.heno (mechones colgantes que se mecen; g.verde(k) cuando "bebe").
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-04-1800-heno-nacimiento.json OUT ../ejemplos/2026-12-04-1800-heno-nacimiento.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5, INK = 0x1f1b2e;
  const dia = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const cuarto = () => { ambiente({ top: 0xf6d7b8, bottom: 0xf6d7b8, fog: 0xf6d7b8, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.cuarto();
    const sl = PM.serieLuces([0, 0, -2.5], { pts: [[-1.9, 2.42], [-1.0, 2.12], [-.2, 2.36], [.6, 2.1], [1.5, 2.38], [2.1, 2.2]] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return sl; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };

  // ---- personajitos locales ----
  // ojito con brillo (se guarda en g.head.ojos para A.parpadea)
  const ojito = (g, x, y, r) => { const e = group([x, y, .02], g); PM.det(F.elipse(r, r * 1.35), INK, [0, 0, 0], e); PM.det(F.circ(r * .4), 0xffffff, [r * .3, r * .45, .004], e);
    const H = g.head ?? g; (H.ojos ??= []).push(e); return e; };
  const sonrisa = (g, y, r, col = 0x7a1f30) => PM.det(F.arco(r, r * .45, Math.PI * 1.15, Math.PI * 1.85), col, [0, y, .02], g);
  // piña chibi con corona de hojas, rombitos, carita y bracitos (g.brazos[0] izq, [1] der)
  const pina = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); g.head = g;
    const co = g.corona = group([0, .36, -.03], g);
    [[-.15, .55, .3], [-.07, .22, .42], [0, 0, .52], [.07, -.22, .42], [.15, -.55, .3]].forEach(([x, r, L]) => { const h = group([x, 0, 0], co); h.rotation.z = r;
      PM.pz(P.blob([[-.065, 0], [-.035, L * .6], [0, L], [.035, L * .6], [.065, 0]]), x === 0 ? 0x2f8f4a : 0x46b35c, [0, 0, 0], h, { tinta: .012, papel: .04 }); });
    g.brazos = [-1, 1].map(sx => { const b = group([sx * .3, -.02, -.02], g); b.r0 = 0; PM.pz(P.capsula(.2, .07, .06), 0xf5b83d, [0, 0, 0], b, { tinta: .012, papel: .03 }); b.rotation.z = sx * .35; b.r0 = sx * .35; return b; });
    for (const sx of [-1, 1]) PM.pz(F.elipse(.09, .05), 0xd98a1e, [sx * .14, -.45, -.01], g, { tinta: .012, papel: .03 });
    PM.pz(F.elipse(.34, .44), 0xf5b83d, [0, 0, 0], g, { tinta: .016, papel: .06 });
    for (let i = -3; i <= 3; i++) for (let j = -4; j <= 4; j++) { const x = i * .09 + (j % 2 ? .045 : 0), y = j * .085;
      if ((x / .3) ** 2 + (y / .4) ** 2 > .8 || (Math.abs(x) < .2 && y > -.16 && y < .14)) continue;
      PM.det(F.poly([[0, .034], [.026, 0], [0, -.034], [-.026, 0]]), 0xe0962a, [x, y, .016], g); }
    ojito(g, -.1, .04, .035); ojito(g, .1, .04, .035); sonrisa(g, -.03, .06);
    for (const sx of [-1, 1]) PM.det(F.elipse(.045, .028), 0xff8a8a, [sx * .2, -.05, .02], g);
    return g; };
  // mariquita chibi (vista de frente-arriba): caparazón rojo con puntos, cabecita negra con ojos
  const mariquita = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s); g.head = g;
    PM.pz(F.elipse(.1, .065), INK, [0, .09, -.01], g, { tinta: false, papel: .03 });
    PM.pz(F.circ(.12), 0xe8283c, [0, 0, 0], g, { tinta: .012, papel: .03 }); PM.det(P.tubo([[0, .11], [0, -.11]], .012, .012), INK, [0, 0, .016], g);
    for (const [x, y] of [[-.06, .03], [.06, .03], [-.05, -.06], [.05, -.06]]) PM.det(F.circ(.022), INK, [x, y, .016], g);
    for (const sx of [-1, 1]) { const e = group([sx * .04, .1, .02], g); PM.det(F.circ(.022), 0xffffff, [0, 0, 0], e); PM.det(F.circ(.011), INK, [0, -.003, .004], e); g.ojos = g.ojos ?? []; g.ojos.push(e); }
    return g; };
  // arañita chibi colgando de su hilo (g.hilo crece con g.baja(k))
  const arana = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.head = null; const c = g.cuerpo = group([0, 0, 0], g); c.scale.setScalar(s); c.head = c;
    g.hilo = PM.det(P.tubo([[0, 0], [0, 1]], .008, .008), 0xf3ead8, [0, 0, -.01], g);
    for (const sx of [-1, 1]) for (const [a, L] of [[.5, .13], [.15, .15], [-.2, .15], [-.55, .13]]) {
      PM.det(P.tubo([[0, 0], [sx * Math.cos(a) * L * .6, Math.sin(a) * L * .6 + .03], [sx * Math.cos(a) * L, Math.sin(a) * L - .03]], .014, .01), 0x3b2f5a, [0, 0, -.004], c); }
    PM.pz(F.circ(.08), 0x6a55a8, [0, 0, 0], c, { tinta: .012, papel: .03 });
    ojito(c, -.03, .015, .018); ojito(c, .03, .015, .018); sonrisa(c, -.025, .025, 0xffd0e0);
    g.baja = (k, L) => { c.position.y = -L * k; g.hilo.scale.y = Math.max(.001, L * k); g.hilo.position.y = -L * k; };
    return g; };
  // árbol de cartulina a la izquierda con su rama horizontal (de donde cuelga el heno)
  const arbol = (cara = false) => { const g = group([0, 0, -.6]);
    PM.pz(F.rect(.46, 2.7, .05), 0x9a6a42, [-1.12, .95, 0], g, { tinta: .018, papel: .07 });
    for (const y of [.3, .9, 1.5]) PM.det(P.tubo([[-1.2, y], [-1.15, y + .12], [-1.05, y + .18]], .02, .015), 0x7a5232, [0, 0, .02], g);
    PM.pz(P.tubo([[-1.0, 1.95], [-.3, 2.0], [.4, 1.96], [1.15, 2.02]], .16, .1), 0x9a6a42, [0, 0, .04], g, { tinta: .018, papel: .07 });
    PM.pz(P.tubo([[.5, 1.98], [.75, 2.25], [.9, 2.32]], .07, .04), 0x9a6a42, [0, 0, .03], g, { tinta: .014, papel: .05 });
    for (const [x, y, r] of [[-1.3, 2.4, .5], [-.75, 2.45, .32], [1.0, 2.36, .16], [1.22, 2.08, .14]]) { const c = PM.pz(F.circ(r), 0x4fae5a, [x, y, .06], g, { tinta: .02, papel: .07 }); PM.det(F.circ(r * .3), 0x7fd27a, [-r * .3, r * .3, .014], c); }
    if (cara) { g.head = group([-1.12, 1.42, .03], g); g.head.r0 = 0; ojito(g.head, -.09, .04, .04); ojito(g.head, .09, .04, .04); g.boca = sonrisa(g.head, -.06, .08);
      for (const sx of [-1, 1]) PM.det(F.elipse(.05, .03), 0xe88a7a, [sx * .15, -.05, .02], g.head); }
    return g; };
  const henosRama = (L = 1.15) => [[-.42, 6, L * .95], [.2, 7, L], [.78, 5, L * .85]].map(([x, n, l]) => PM.heno([x, 1.98, -.5], { n, largo: l, ancho: .42 }));

  // ---------- 1 · gancho: nacimiento con heno → "¿musgo?" ✗ → la piña llega y lo abraza: PARIENTES ----------
  escena('gancho', {
    setup() { dia(); this.cp = PM.copos({ n: 12, z: 1.4, y1: 3.2 });
      this.es = PM.establo([-.55, .02, -.5], { s: 1.02 }); const e = this.es;
      this.hs = [PM.heno([-.74, 1.0, .1], { n: 5, largo: .78, ancho: .34 }, e), PM.heno([.74, 1.0, .1], { n: 5, largo: .78, ancho: .34 }, e), PM.heno([0, 1.43, .12], { n: 7, largo: .5, ancho: .6 }, e)];
      this.tache = PM.marca([-.55, 1.95, .8], false, .9);
      this.pi = pina([.36, .2, .1], .9);
      this.p = PM.chibi([1.0, -.35, .6], { logo: true, boca: 'abierta', mira: -1, escala: .55 }); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('musgo') - .15, tp = c.w('pariente') - .1, tpi = c.w('piña') - .05;
      this.cp.update(t, 1); this.es.brillo(t); this.hs.forEach((h, i) => h.mece(t + i * .7));
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.35); A.parpadea(this.pi, t + .6, .2);
      // el chibi habla y señala el heno; en "musgo" pone cara de duda
      const kb = ease(cl((t - .2) / .3)); this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.15, 1.5, kb) - Math.sin(t * 5) * .04 * kb;
      habla(this.p, t); this.p.boca('abierta'); A.preocupa(this.p, t > tm && t < tp ? .6 : 0);
      this.tache.scale.setScalar(t < tp ? .8 * pop(t, tm, .3) : Math.max(.001, .8 * (1 - ease(cl((t - tp) / .2)))));
      // la piña brinca desde abajo y abraza el heno de la orilla
      const kp = pop(t, tp, .45); this.pi.scale.setScalar(.9 * kp); this.pi.position.y = .2 + Math.abs(Math.sin(t * 5)) * .05 * (t > tp ? 1 : 0);
      const ka = ease(cl((t - tpi) / .3)); this.pi.brazos[0].rotation.z = this.pi.brazos[0].r0 - lerp(0, 1.9, ka) + Math.sin(t * 6) * .05 * ka;
      this.pi.brazos[1].rotation.z = this.pi.brazos[1].r0 + lerp(0, .6, ka) + Math.sin(t * 6 + 1) * .1;
      this.pi.rotation.z = lerp(0, .18, ka) + Math.sin(t * 3) * .03; this.pi.corona.rotation.z = Math.sin(t * 4) * .06;
      if (t > tm) c.ev('pop', tm, .4); if (t > tp) c.ev('pop', tp, .5); if (t > tpi) c.ev('ding', tpi, .4);
      CAM(lt, .6);
      if (t > tm - .2 && t < tp) etiqueta('¿MUSGO?', [0, 2.45, 1.2], lt - tm + .2, 52, '#ffffff', true);
      else if (t > tpi - .1) etiqueta('¡PARIENTES!', [0, 2.45, 1.2], lt - tpi + .1, 52, '#ffc83d', true);
      rotulo('Navidad Cósmica', 'episodio 6', lt - .05, RY);
    }
  });

  // ---------- 2 · sin raíces: cuelga de la rama y bebe agua de la lluvia y la neblina (se pone verde) ----------
  escena('sin-raices', {
    setup() { dia(); this.ar = arbol(false); this.hs = henosRama(1.15);
      this.nu = PM.pz(F.nube(.5), 0xffffff, [.95, 2.42, -.2], null, { tinta: .016, papel: .06 });
      let sm = 3; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.go = Array.from({ length: 14 }, (_, i) => { const d = PM.pz(F.gota(.13), 0x6cc4ff, [0, 0, .3], null, { tinta: .008, papel: .02 }); d.x0 = -.7 + rnd() * 1.75; d.f = rnd(); return d; });
      this.ni = [[-.9, .9], [-.2, 1.25], [.5, .8], [1.1, 1.3]].map(([x, y], i) => { const n = PM.pz(F.nube(.22), 0xf4f8ff, [x, y, .5], null, { tinta: false, papel: .03 }); n.x0 = x; n.f = i; return n; });
      this.L = PM.letrero([.12, .18, .9], 'SIN RAÍCES', { w: 1.35, h: .4, hilos: false, color: 0xffffff, borde: 0xff5b5b, tinta: '#c0392b' });
      this.p = PM.chibi([1.12, -.35, .7], { logo: true, boca: 'abierta', mira: -1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('raíces') - .2, tc = c.w('cuelga') - .1, tb = c.w('bebe') - .15, tai = c.w('aire') - .1;
      A.parpadea(this.p, t + .9, .5); respira(this.p, t, -.35); this.p.boca(t < tb + .6 ? 'abierta' : 'feliz'); if (t < tb + .4) habla(this.p, t);
      A.ladea(this.p, .25, 1); this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.15, 1.2, ease(cl((t - tc) / .3)));
      // el heno se columpia (más fuerte en "cuelga") y se pone verde al beber
      const kc = t > tc && t < tc + 1.2 ? 1.8 : 1; this.hs.forEach((h, i) => { h.mece(t * 1.2 + i, kc); h.verde(.85 * ease(cl((t - tb - .3) / 1.0))); });
      this.L.scale.setScalar(t < tc + .9 ? pop(t, tr, .3) : Math.max(.001, 1 - ease(cl((t - tc - .9) / .25)))); this.L.rotation.z = Math.sin(t * 3) * .03;
      // lluvia desde la nube: cada gota cae hasta la punta de un mechón y se "bebe" (se encoge)
      const on = t > tb - .3; this.nu.position.x = .95 + Math.sin(t * 1.2) * .05;
      this.go.forEach(d => { const ph = ((t * .75 + d.f) % 1), y = lerp(2.25, .75, ph); d.position.set(d.x0, y, .3); d.visible = on;
        d.scale.setScalar(on ? Math.max(.001, ph < .85 ? 1 : 1 - (ph - .85) / .15) : .001); });
      // neblina que se acerca a los mechones
      this.ni.forEach(n => { const k = ease(cl((t - tai + .3) / .6)); n.visible = k > .02; n.scale.setScalar(Math.max(.001, k * (1 + .08 * Math.sin(t * 3 + n.f))));
        n.position.x = n.x0 + Math.sin(t * .9 + n.f) * .1; });
      if (t > tr) c.ev('pop', tr, .4); if (t > tb) c.ev('whoosh', tb, .4); if (t > tai) c.ev('ding', tai, .3);
      CAM(lt, .25);
      if (t > tb + .2) etiqueta('¡BEBE DEL AIRE!', [0, 2.45, 1.2], lt - tb - .2, 50, '#7be08a', true);
      rotulo(t < tc ? 'Es una planta' : 'Cuelga y bebe', t < tc ? 'sin raíces' : 'agua del aire', t < tc ? lt - .05 : lt - tc, RY);
    }
  });

  // ---------- 3 · no daña al árbol (el árbol sonríe) y entre sus hilos viven bichitos ----------
  escena('hogar', {
    setup() { dia(); this.ar = arbol(true); this.hs = henosRama(1.1); this.hs.forEach(h => h.verde(.35));
      this.ok = PM.marca([-.55, 1.0, .9], true, .75);
      this.ma = mariquita([.02, -.45, .12], 1.15, this.hs[1].mechones[3]);
      this.ar2 = arana([.48, 1.9, .3], 1.4); },
    update(lt, c) {
      const t = tw(lt), td = c.w('daña') - .15, th = c.w('hilos') - .15, tv = c.w('viven') - .1, tan = c.w('animalitos') - .1;
      this.hs.forEach((h, i) => h.mece(t + i * .8)); A.parpadea(this.ar, t + .3, .1);
      // el árbol sonríe tranquilo (y se mece un poquito)
      this.ar.head.rotation.z = Math.sin(t * 2) * .05; this.ar.head.scale.setScalar(1 + .05 * Math.max(0, Math.sin(t * 4)) * (t > td ? 1 : 0));
      this.ok.scale.setScalar(.75 * pop(t, td + .1, .3)); this.ok.rotation.z = Math.sin(t * 3) * .05;
      // la mariquita se asoma entre los hilos; la arañita baja por su hilo
      this.ma.scale.setScalar(1.15 * pop(t, tv, .35)); this.ma.rotation.z = Math.sin(t * 5) * .15; A.parpadea(this.ma, t + 1.1, .4);
      this.ar2.baja(ease(cl((t - tv - .25) / .6)), .95); this.ar2.visible = t > tv; this.ar2.cuerpo.rotation.z = Math.sin(t * 2.5) * .12;
      A.parpadea(this.ar2.cuerpo, t + 2.0, .6);
      if (t > td) c.ev('ding', td + .1, .4); if (t > tv) c.ev('pop', tv, .4); if (t > tv + .25) c.ev('whoosh', tv + .25, .3);
      CAM(lt, .55);
      if (t > td && t < th) etiqueta('NO LO DAÑA', [0, 2.45, 1.2], lt - td, 52, '#7be08a', true);
      else if (t > tan - .2) etiqueta('¡CASA DE BICHITOS!', [0, 2.45, 1.2], lt - tan + .2, 48, '#ffc83d', true);
      rotulo(t < th ? 'No daña al árbol' : 'Y es casa', t < th ? 'en el que vive' : 'de bichitos', t < th ? lt - .05 : lt - th, RY);
    }
  });

  // ---------- 4 · por eso no lo compres: el heno se va del nacimiento y llegan papel, aserrín y ramitas ----------
  escena('alternativas', {
    setup() { dia(); this.cp = PM.copos({ n: 8, z: 1.4, y1: 3.2 });
      this.es = PM.establo([.45, .02, -.5], { s: .9 }); const e = this.es;
      this.hs = [PM.heno([-.74, 1.0, .1], { n: 5, largo: .62, ancho: .3 }, e), PM.heno([.74, 1.0, .1], { n: 5, largo: .62, ancho: .3 }, e), PM.heno([0, 1.43, .12], { n: 6, largo: .4, ancho: .5 }, e)];
      this.tache = PM.marca([.45, 1.95, .8], false, .8);
      // tiras de papel verde y amarillo colgando del techo
      this.pa = group([0, 1.0, .12], e); [-.72, -.62, .62, .72, -.08, .08].forEach((x, i) => { const s = group([x, i > 3 ? .42 : 0, 0], this.pa);
        const pts = []; for (let j = 0; j <= 6; j++) pts.push([Math.sin(j * 1.6 + i) * .035, -j * .085]);
        PM.pz(P.tubo(pts, .05, .05, false), [0x46b35c, 0xffc83d, 0x2ec4a6][i % 3], [0, 0, 0], s, { tinta: .01, papel: .03 }); });
      // aserrín verde en el piso del nacimiento
      this.as = group([.45, .05, .1]); PM.pz(P.blob([[-.6, -.02], [-.45, .1], [-.1, .14], [.25, .12], [.6, .06], [.62, -.04]]), 0x5fbf5a, [0, 0, 0], this.as, { tinta: .012, papel: .05 });
      let sm = 9; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 22; i++) PM.det(F.circ(.012 + rnd() * .01), rnd() < .5 ? 0x8ad97a : 0x3f9a4a, [-.5 + rnd() * 1.05, .01 + rnd() * .09, .016], this.as);
      // ramitas cruzadas al frente
      this.ra = group([.45, -.15, .55]); [[-.42, -.06, .25, .02], [-.05, .02, .55, -.03], [.3, -.04, .7, .05]].forEach(([x0, y0, x1, y1], i) => {
        PM.pz(P.tubo([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + .03], [x1, y1]], .05, .04), 0x8a5a33, [0, 0, 0], this.ra, { tinta: .012, papel: .04 });
        PM.pz(P.tubo([[(x0 + x1) / 2, (y0 + y1) / 2 + .02], [(x0 + x1) / 2 + .06, (y0 + y1) / 2 + .12]], .025, .02), 0x8a5a33, [0, 0, .005], this.ra, { tinta: .01, papel: .03 }); });
      this.p = PM.chibi([-.95, -.35, .6], { logo: true, boca: 'abierta', mira: 1, escala: .6 }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('Semarnat') - .1, tc = c.w('comprarlo') - .15, tpa = c.w('papel') - .15, tas = c.w('aserrín') - .15, tra = c.w('ramitas') - .15;
      this.cp.update(t, 1); this.es.brillo(t); A.parpadea(this.p, t + .5, .2); respira(this.p, t, -.35);
      habla(this.p, t); this.p.boca(t > tra + .7 ? 'feliz' : 'abierta');
      // primero niega con la mano; luego presenta cada opción
      const kn = ease(cl((t - ts) / .3)) * (1 - ease(cl((t - tpa + .1) / .3))); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 1.3, kn) + Math.sin(t * 9) * .12 * kn;
      A.preocupa(this.p, kn * .6);
      const kp = ease(cl((t - tpa + .15) / .3)); this.p.brazos[1].rotation.z += lerp(0, 1.1, kp) * (1 - kn); this.p.brazos[1].rotation.z += Math.sin(t * 4) * .05 * kp;
      // el heno se encoge y desaparece del nacimiento
      const kh = ease(cl((t - tc - .2) / .4)); this.hs.forEach((h, i) => { h.mece(t + i); h.scale.setScalar(Math.max(.001, 1 - kh)); });
      this.tache.scale.setScalar(t < tpa ? .8 * pop(t, tc, .3) : Math.max(.001, .8 * (1 - ease(cl((t - tpa) / .2)))));
      this.pa.scale.setScalar(pop(t, tpa, .4)); this.pa.children.forEach((s, i) => s.rotation.z = Math.sin(t * 2.2 + i) * .06);
      this.as.scale.setScalar(pop(t, tas, .4)); this.ra.scale.setScalar(pop(t, tra, .4)); this.ra.rotation.z = Math.sin(t * 3) * .02;
      if (t > tc) c.ev('pop', tc, .4); if (t > tpa) c.ev('pop', tpa, .4); if (t > tas) c.ev('pop', tas, .4); if (t > tra) c.ev('pop', tra, .4);
      CAM(lt, .25);
      if (t > tc && t < tpa - .05) etiqueta('NO LO COMPRES', [0, 2.45, 1.2], lt - tc, 50, '#ffffff', true);
      else if (t > tpa - .05 && t < tas) etiqueta('PAPEL', [0, 2.45, 1.2], lt - tpa + .05, 54, '#7be08a', true);
      else if (t > tas && t < tra) etiqueta('ASERRÍN', [0, 2.45, 1.2], lt - tas, 54, '#7be08a', true);
      else if (t > tra) etiqueta('RAMITAS', [0, 2.45, 1.2], lt - tra, 54, '#7be08a', true);
      rotulo(t < tpa ? 'Semarnat pide' : 'Mejor usa papel,', t < tpa ? 'no comprarlo' : 'aserrín o ramitas', t < tpa ? lt - .05 : lt - tpa, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿tu nacimiento lleva heno, sí o no? ----------
  escena('remate', {
    setup() { this.sl = cuarto();
      this.p = PM.chibi([0, -.38, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'SÍ', 'LLEVA', 0x2ec4a6, '#1f8a6f'], [1, 'YA', 'NO', 0xff6b5b, '#c0392b']].map(([i, a, b, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, .21, 0], a, { w: 1.1, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        PM.letrero([0, -.19, -.01], b, { w: 1.1, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        h.he = i === 0 ? PM.heno([0, -.4, -.03], { n: 7, largo: .38, ancho: .8 }, L) : null;
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('sí') - .25, tb = c.w('no?') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38); this.sl.update(t, 1);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; if (h.he) h.he.mece(t + i); });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tu nacimiento lleva', 'heno, sí o no?', lt - .05, RY);
    }
  });
  P.cierre();
}
