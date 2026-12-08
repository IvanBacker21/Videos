// Short 7-dic 21:30 (LARGO ~37 s) · CARTULINA CHIBI: "¿La espuma del agua oxigenada significa que la herida está infectada?"
// No: la catalasa (enzima de casi todas las células vivas, incluidas las bacterias) rompe el peróxido de hidrógeno en agua y oxígeno;
// las burbujas salen con o sin infección (hasta una papa cruda hace espuma). Segundo mito: "entre más burbujea mejor cura": también daña
// células sanas y puede hacer más lenta la cicatrización; hoy se recomienda lavar con agua limpia y cubrir.
// Fuentes: Live Science, Houston Methodist, University of Utah Health.
// Piezas nuevas: PM.aguaOxigenada (botella café de botiquín con chorrito), PM.espuma (montoncito de burbujas que crece) y PM.papa.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-07-2130-agua-oxigenada.json OUT ../ejemplos/2026-12-07-2130-agua-oxigenada.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, ROJO = 0xe8283c, INK = 0x1f1b2e, PIEL = 0xe8b48c;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const V = new THREE.Vector3();
  const mundo = (o, x, y, z = 0) => { o.updateWorldMatrix(true, false); V.set(x, y, z); o.localToWorld(V); return [V.x, V.y]; };
  const sombraNo = o => o.traverse(m => { if (m.isMesh) m.castShadow = false; });

  const cocina = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const yo = (pos, es, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: -1, escala: es, ...o });
  const mama = (pos, es, o = {}) => PM.chibi(pos, { pelo: 'cola', ropa: 0xff6b9b, pantalon: 0x2b2f4a, tenis: 0x7b5cff, colPelo: 0x2a1a12, aretes: true, boca: 'feliz', mira: 1, escala: es, ...o });
  // raspón en la rodilla: el pantalón roto deja ver la piel con rayitas rojas; devuelve el grupo de la rodilla (para espuma o curita)
  const raspon = (p, i = 0) => { const r = group([0, -.12, .03], p.piernas[i]);
    PM.pz(F.elipse(.115, .09), PIEL, [0, 0, 0], r, { tinta: .01, papel: false });
    for (const [x, y, a] of [[-.03, .02, .3], [.02, -.01, .25], [.0, .035, .35]]) PM.det(F.rect(.1, .016, .01), 0xd9263c, [x, y, .014], r, a);
    return r; };
  // botella en la mano: el ángulo es el del MUNDO (0 = parada, ≈ -2 = echando hacia +x)
  const enMano = (p, i, o = {}) => PM.aguaOxigenada([0, -.52, .09], { h: .72, ...o }, p.brazos[i]);
  const angMano = (p, i, b, ang) => { b.rotation.z = ang - p.brazos[i].rotation.z; };

  // ---------- 1 · gancho: la mamá le echa agua oxigenada al raspón y hace espuma ----------
  escena('gancho', {
    setup() { this.k = cocina();
      this.m = mama([-.72, -.36, .4], .8); this.b = enMano(this.m, 1);
      this.p = yo([.6, -.36, .55], .7, { boca: 'apretada' }); this.r = raspon(this.p, 0);
      this.es = PM.espuma([0, .02, .05], { w: .42 }, this.r);
      this.l = PM.letrero([.62, 2.05, .9], '¿INFECCIÓN?', { w: 1.25, h: .44, hilos: false, color: 0xffffff, borde: 0x7ccf4a, tinta: '#2e7d32' }); sombraNo(this.l); },
    update(lt, c) {
      const t = tw(lt), te = c.w('espuma') - .25, ti = c.w('infectada') - .15;
      A.parpadea(this.m, t + .7, .3); respira(this.m, t, -.36, .5); this.m.boca('feliz');
      const br = this.m.brazos[1], kb = ease(cl((t - .05) / .45)); br.rotation.z = br.r0 + lerp(.2, 1.45, kb) + Math.sin(t * 6) * .03 * kb;
      const kv = ease(cl((t - .35) / .4)); angMano(this.m, 1, this.b, lerp(-.3, -2.05, kv));
      const kr = mundo(this.r, 0, .02, 0); this.b.chorro(t, t > .6 && t < 2.6 ? 1 : 0, kr);
      this.es.update(t, cl((t - te) / 1.3));
      A.parpadea(this.p, t + 1.9, .3); respira(this.p, t, -.36, 1); A.preocupa(this.p, t > te ? .8 : .3);
      this.p.boca(t > ti ? 'abierta' : 'apretada'); if (t > ti) habla(this.p, t);
      for (const i of [0, 1]) { const b = this.p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * .35 * ease(cl((t - te) / .3)) + Math.sin(t * 6 + i) * .04; }
      this.l.scale.setScalar(pop(t, ti, .4)); this.l.rotation.z = Math.sin(t * 3) * .06;
      if (t > .6) c.ev('whoosh', .6, .4); if (t > te) c.ev('pop', te, .3); if (t > ti) c.ev('ding', ti, .4);
      CAM(lt, .5);
      if (t > .05 && t < te) etiqueta('AGUA OXIGENADA', [0, 2.45, 1.2], lt - .05, 50, '#ffffff', true);
      else if (t > te) etiqueta('¡ESPUMA!', [0, 2.45, 1.2], lt - te, 56, '#8fd3ff', true);
      rotulo('Agua oxigenada', 'en la herida', lt - .05, RY);
    }
  });

  // ---------- 2 · ¡no! la espuma sale igual con o sin infección ----------
  escena('mito', {
    setup() { this.k = cocina();
      this.p = yo([-.55, -.36, .55], .7, { mira: 1 }); this.r = raspon(this.p, 1); this.es = PM.espuma([0, .02, .05], { w: .42 }, this.r);
      this.l = PM.letrero([-.55, 1.95, .9], '¿INFECCIÓN?', { w: 1.25, h: .44, hilos: false, color: 0xffffff, borde: 0x7ccf4a, tinta: '#2e7d32' });
      this.x = PM.marca([-.55, 1.95, 1.0], false, 1.3);
      // dos rodillas en tarjetitas: CON infección (virus) y SIN infección, las dos con espuma
      this.ts = [[.55, 1.25, true], [.55, .2, false]].map(([x, y, vir]) => { const g = group([x, y, .7]);
        PM.pz(F.rect(1.05, .82, .03), 0xffffff, [0, 0, 0], g, { tinta: .014, papel: .05 }); PM.pz(F.elipse(.3, .18), PIEL, [0, -.2, .02], g, { tinta: .01, papel: false });
        for (const [xx, yy, a] of [[-.06, -.18, .3], [.05, -.22, .25]]) PM.det(F.rect(.2, .025, .01), 0xd9263c, [xx, yy, .035], g, a);
        g.es = PM.espuma([0, -.2, .05], { w: .42, semilla: vir ? 3 : 8 }, g);
        if (vir) { g.v = PM.virus([.36, .26, .08], { s: .55 }, g); }
        g.tx = PM.letrero([vir ? -.12 : 0, .26, .16], vir ? 'CON INFECCIÓN' : 'SIN INFECCIÓN', { w: .78, h: .22, hilos: false, color: vir ? 0xe9f8df : 0xe8f4ff, borde: vir ? 0x7ccf4a : 0x3d9bff, tinta: vir ? '#2e7d32' : '#1f5fbf' }, g);
        sombraNo(g); return g; });
      sombraNo(this.l); sombraNo(this.x); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('con') - .2, ts = c.w('sin') - .2;
      A.parpadea(this.p, t + .4, .3); respira(this.p, t, -.36); A.preocupa(this.p, t < .4 ? .6 : 0); this.p.boca(t < .5 ? 'abierta' : 'feliz');
      this.es.update(t + 2, 1);
      this.l.scale.setScalar(1); this.l.rotation.z = Math.sin(t * 3) * .05;
      this.x.scale.setScalar(1.3 * pop(t, .05, .35)); this.x.rotation.z = Math.sin(t * 3) * .08;
      this.ts.forEach((g, i) => { const t0 = i ? ts : tc; g.scale.setScalar(pop(t, t0, .35)); g.es.update(t, cl((t - t0 - .1) / .7));
        if (g.v) { g.v.update(t); A.parpadea(g.v, t, .5); } g.rotation.z = Math.sin(t * 2 + i) * .03; });
      const b = this.p.brazos[1]; b.rotation.z = b.r0 + 1.2 * ease(cl((t - tc) / .3)) + Math.sin(t * 5) * .04;     // señala las tarjetas
      if (t > .05) c.ev('ding', .05, .4); if (t > tc) c.ev('pop', tc, .3); if (t > ts) c.ev('pop', ts, .3);
      CAM(lt, .3);
      if (t > .02 && t < tc) etiqueta('¡NO!', [0, 2.45, 1.2], lt - .02, 64, '#ff8a8a', true);
      else if (t > tc) etiqueta('¡SALE IGUAL!', [0, 2.45, 1.2], lt - tc, 54, '#ffc83d', true);
      rotulo('La espuma sale igual,', 'con infección o sin ella', lt - .05, RY);
    }
  });

  // ---------- 3 · zoom a la piel: la catalasa (tijerita) la rompe en agua y oxígeno ----------
  escena('catalasa', {
    setup() { this.k = cocina();
      this.p = yo([-1.05, -.36, .6], .5, { mira: 1 });
      this.l = PM.lupa([.2, 1.12, .55], 1.08, { fondo: 0xffd0d6 });
      // células de fondo (piel)
      this.cs = [[-.55, .55], [.5, .62], [-.62, -.5], [.55, -.55]].map(([x, y], i) => { const a = PM.astro([x, y, -.02], .2, 0xff9fb6, { expr: 'feliz', papel: false }); this.l.dentro.add(a); a.f = i * .8; a.traverse(m => { if (m.isMesh) m.castShadow = false; }); return a; });
      this.en = PM.enzima([-.42, 0, .06], { s: 1.7 }, this.l.dentro);
      this.mols = [0, 1, 2].map(i => { const g = group([0, 0, .08], this.l.dentro); g.f = i;
        g.a = group([0, 0, 0], g); for (const sx of [-1, 1]) { PM.pz(F.circ(.075), 0xff5d5d, [sx * .08, 0, 0], g.a, { tinta: .01, papel: false }); PM.pz(F.circ(.04), 0xffffff, [sx * .17, .05 * sx, -.005], g.a, { tinta: .008, papel: false }); }
        g.gota = PM.pz(F.gota(.13), 0x5cb8ec, [0, 0, 0], g, { tinta: .01, papel: .02 });
        g.bu = group([0, 0, .01], g); PM.pz(F.circ(.075), 0xffffff, [0, 0, 0], g.bu, { tinta: .01, papel: false }); PM.det(F.circ(.02), 0xbfe3f5, [-.025, .025, .014], g.bu);
        return g; }); },
    update(lt, c) {
      const t = tw(lt), tk = c.w('catalasa') - .2, tr = c.w('rompe') - .2, ta = c.w('agua') - .15, tb = c.w('burbujas') - .2;
      A.parpadea(this.p, t + 1.2, .3); respira(this.p, t, -.36); this.p.boca(t > tb ? 'abierta' : 'feliz');
      const kl = pop(t, .1, .45); this.l.scale.set(kl, kl, 1);
      this.cs.forEach((a, i) => { A.parpadea(a, t + a.f, .2); a.position.y += 0; a.rotation.z = Math.sin(t * 2 + a.f) * .08; });
      const ke = pop(t, tk, .4); this.en.scale.setScalar(1.7 * ke); A.parpadea(this.en, t + .5, .3); this.en.cara(t > tk ? 'abierta' : 'feliz');
      // moléculas que llegan de la derecha cada 1.1 s; al llegar a la punta, la tijerita corta: gota de agua baja, burbuja de oxígeno sube
      let corta = 0;
      this.mols.forEach((g, i) => { const t0 = tr - .7 + i * 1.1, u = t - t0; g.visible = u > 0 && t > tk; if (!g.visible) return;
        const ll = ease(cl(u / .7)), cut = u > .7;
        g.a.visible = !cut; g.a.position.set(lerp(.95, .22, ll), Math.sin(t * 5 + i) * .03, 0); g.a.rotation.z = Math.sin(t * 4 + i) * .2;
        const v = Math.max(0, u - .7); if (u > .55 && u < .9) corta = Math.max(corta, Math.sin(cl((u - .55) / .35) * Math.PI));
        g.gota.visible = cut; g.gota.position.set(.22 + v * .25, -v * .9, 0); g.gota.scale.setScalar(Math.max(.001, cl(v * 5)));
        g.bu.visible = cut; g.bu.position.set(.22 + Math.sin(v * 6) * .05, v * 1.0, .01); g.bu.scale.setScalar(Math.max(.001, cl(v * 5) * (1 + v * .8)));
        if (cut) { g.gota.visible = g.gota.position.y > -1.0; g.bu.visible = g.bu.position.y < .95; } });
      this.en.corta(corta);
      if (t > .1) c.ev('whoosh', .1, .4); if (t > tk) c.ev('pop', tk, .3); for (let i = 0; i < 3; i++) { const tt = tr + i * 1.1; if (t > tt) c.ev('pop', tt, .25); }
      CAM(lt, .3);
      if (t > .05 && t < tk) etiqueta('TUS CÉLULAS…', [0, 2.45, 1.2], lt - .05, 50, '#ffffff', true);
      else if (t > tk && t < ta) etiqueta('CATALASA', [0, 2.45, 1.2], lt - tk, 56, '#ff8fc2', true);
      else if (t > ta && t < tb) etiqueta('AGUA + OXÍGENO', [0, 2.45, 1.2], lt - ta, 48, '#8fd3ff', true);
      else if (t > tb) etiqueta('¡LAS BURBUJAS!', [0, 2.45, 1.2], lt - tb, 50, '#ffffff', true);
      if (t < ta) rotulo('Tus células traen', 'una enzima: catalasa', lt - .05, RY); else rotulo('La rompe en', 'agua y oxígeno', lt - ta, RY);
    }
  });

  // ---------- 4 · sorpresa: una papa cruda también hace espuma ----------
  escena('papa', {
    setup() { this.k = cocina();
      this.p = yo([-.82, -.36, .55], .66, { mira: 1 }); this.b = enMano(this.p, 1);
      const pl = group([.45, -.32, .5]); PM.pz(F.elipse(.62, .12), 0xffffff, [0, 0, 0], pl, { tinta: .014, papel: .04 }); PM.det(F.elipse(.45, .07), 0xe8eef5, [0, .01, .014], pl);
      this.pa = PM.papa([.45, .02, .55], { r: .4, expr: 'duda' });
      this.es = PM.espuma([.45, .3, .62], { w: .55, semilla: 11 }); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('raro') - .2, te = c.w('échale') - .15, tp = c.w('papa') - .2, ty = c.w('también') - .3;
      A.parpadea(this.p, t + .3, .3); respira(this.p, t, -.36);
      const br = this.p.brazos[1], kb = ease(cl((t - te + .3) / .4)); br.rotation.z = br.r0 + lerp(.1, 1.75, kb) + Math.sin(t * 6) * .03 * kb;
      const kv = ease(cl((t - te) / .4)); angMano(this.p, 1, this.b, lerp(-.2, -2.0, kv) + (t > ty + .4 ? .9 * ease(cl((t - ty - .4) / .4)) : 0));
      this.b.chorro(t, t > te + .3 && t < ty + .3 ? 1 : 0, [.45, .38]);
      this.es.update(t, cl((t - ty + .35) / .9));
      A.parpadea(this.pa, t + 1.1, .3); this.pa.cara(t > ty ? 'abierta' : (t > tp ? 'feliz' : 'duda')); this.pa.rotation.z = Math.sin(t * 2.5) * .05;
      this.pa.position.y = .02 + (t > ty ? Math.abs(Math.sin((t - ty) * 8)) * .05 * Math.max(0, 1 - (t - ty)) : 0);
      // sorpresa del protagonista: brinquito y boca abierta
      const sorp = t > ty; this.p.boca(sorp ? 'abierta' : (t < tr + .3 ? 'abierta' : 'feliz')); A.preocupa(this.p, sorp ? .2 : 0);
      if (sorp) { this.p.position.y += Math.abs(Math.sin((t - ty) * 7)) * .06 * Math.max(0, 1 - (t - ty) * .8); const b0 = this.p.brazos[0]; b0.rotation.z = b0.r0 - 1.6 * ease(cl((t - ty) / .3)); }
      if (t > te) c.ev('whoosh', te, .4); if (t > ty) c.ev('pop', ty, .4);
      CAM(lt, .4);
      if (t > .05 && t < tp) etiqueta('LO RARO…', [0, 2.45, 1.2], lt - .05, 54, '#ffc83d', true);
      else if (t > tp && t < ty) etiqueta('¿UNA PAPA CRUDA?', [0, 2.45, 1.2], lt - tp, 48, '#ffffff', true);
      else if (t > ty) etiqueta('¡TAMBIÉN ESPUMA!', [0, 2.45, 1.2], lt - ty, 50, '#8fd3ff', true);
      rotulo('Una papa cruda', t < ty ? 'con agua oxigenada…' : '¡también hace espuma!', lt - .05, RY);
    }
  });

  // ---------- 5 · casi todo lo vivo tiene catalasa: hoja, champiñón y bacteria con su tijerita ----------
  escena('vivo', {
    setup() { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      const hoja = () => { const g = group([0, 0, 0]); const a = PM.astro([0, 0, 0], .26, 0x6cc04a, { forma: P.blob([[0, -.34], [.24, -.16], [.3, .08], [.18, .28], [0, .38], [-.18, .28], [-.3, .08], [-.24, -.16]]), papel: .06 });
        g.add(a); g.head = a.head; g.cara = a.cara; PM.pz(F.rect(.04, .16, .01), 0x3f8a2c, [0, -.42, -.01], g, { tinta: .008, papel: .03 }); return g; };
      const hongo = () => { const g = group([0, 0, 0]); const a = PM.astro([0, -.06, 0], .2, 0xf3ead8, { forma: F.elipse(.17, .21), papel: .06 }); g.add(a); g.head = a.head; g.cara = a.cara;
        const dom = []; for (let i = 0; i <= 20; i++) { const u = Math.PI * i / 20; dom.push([Math.cos(u) * .34, .1 + Math.sin(u) * .26]); }
        const ca = PM.pz(P.blob(dom), 0xe8423c, [0, .06, .02], g, { tinta: .012, papel: .06 }); for (const [x, y, r] of [[-.17, .22, .05], [.1, .28, .04], [.2, .16, .035], [-.03, .32, .03]]) PM.det(F.circ(r), 0xffffff, [x, y, .016], ca); return g; };
      const bacteria = () => { const g = group([0, 0, 0]); for (const sy of [-1, 0, 1]) PM.pz(F.rect(.2, .02, .01), 0x9b7be0, [.36, sy * .06, -.02], g, { tinta: .006, papel: false, rot: sy * .3 });
        const a = PM.astro([0, 0, 0], .2, 0xb89cff, { forma: F.elipse(.3, .17), papel: .06 }); g.add(a); g.head = a.head; g.cara = a.cara; return g; };
      this.ss = [[hoja(), -.85, 1.35], [hongo(), .1, 1.45], [PM.papa([0, 0, 0], { r: .22 }), .95, 1.3], [bacteria(), .0, .25]].map(([g, x, y], i) => {
        g.position.set(x, y, .7); g.x0 = x; g.y0 = y; g.f = i * 1.3; g.en = PM.enzima([0, 0, 0], { s: .65 }); g.en.position.set(x + (i === 3 ? -.55 : .32), y - .3, .85); sombraNo(g); sombraNo(g.en); return g; }); },
    update(lt, c) {
      const t = tw(lt), tt = [c.w('todo') - .15, c.w('vivo') - .15, c.w('catalasa') - .15, c.w('bacterias') - .2];
      this.ss.forEach((g, i) => { const k = pop(t, tt[i], .4), s = i === 3 ? 1.5 : 1; g.scale.setScalar(k * s); g.en.scale.setScalar(.65 * pop(t, tt[i] + .15, .35) * (i === 3 ? 1.3 : 1));
        g.position.y = g.y0 + Math.sin(t * 3 + g.f) * .04; g.rotation.z = Math.sin(t * 2.2 + g.f) * .06; A.parpadea(g, t + g.f, .3); g.cara(i === 3 && t > tt[3] + .3 ? 'abierta' : 'feliz');
        g.en.corta(.5 + .5 * Math.sin(t * 8 + g.f)); A.parpadea(g.en, t + g.f + .4, .3); g.en.position.y = g.y0 - .3 + Math.sin(t * 3 + g.f) * .04; });
      for (let i = 0; i < 4; i++) if (t > tt[i]) c.ev('pop', tt[i], .3);
      CAM(lt, .3);
      if (t > .02 && t < tt[3]) etiqueta('CASI TODO LO VIVO', [0, 2.45, 1.2], lt - .02, 46, '#ffffff', true);
      else if (t > tt[3]) etiqueta('¡HASTA BACTERIAS!', [0, 2.45, 1.2], lt - tt[3], 48, '#c9b3ff', true);
      rotulo('Casi todo lo vivo', 'tiene catalasa', lt - .05, RY);
    }
  });

  // ---------- 6 · segundo mito: "entre más burbujea, mejor cura" → también daña células sanas y sanas más lento ----------
  escena('mito2', {
    setup() { this.k = cocina();
      // parte A: el protagonista echa y echa; espuma gigante
      this.A = group([0, 0, 0]);
      this.p = yo([-.55, -.36, .55], .7, { mira: 1 }); this.A.add(this.p); this.b = enMano(this.p, 1); this.r = raspon(this.p, 1);
      this.es = PM.espuma([0, .05, .06], { w: .75, n: 20, semilla: 4 }, this.r);
      this.l = PM.letrero([.55, 1.9, .9], '+ ESPUMA = + CURA', { w: 1.6, h: .44, hilos: false, color: 0xffffff, borde: 0x3d9bff, tinta: '#1f5fbf' }); this.A.add(this.l);
      this.x = PM.marca([.55, 1.9, 1.0], false, 1.3); this.A.add(this.x); sombraNo(this.l); sombraNo(this.x);
      // parte B: lupa con células sanas a las que les pegan las burbujas; barra de "sanando" que avanza lento
      this.B = group([0, 0, 0]);
      this.lu = PM.lupa([0, 1.25, .55], 1.05, { fondo: 0xffd0d6 }); this.B.add(this.lu);
      this.cs = [[-.45, .3, 0xff9fb6], [.45, .3, 0xff9fb6], [-.4, -.4, 0], [.42, -.38, 0xff9fb6]].map(([x, y, col], i) => {
        const a = col ? PM.astro([x, y, .02], .22, col, { expr: 'feliz', papel: false }) : PM.defensa([x, y, .02], { s: 1.35 }); if (col) this.lu.dentro.add(a); else { this.lu.dentro.add(a); }
        a.x0 = x; a.y0 = y; a.f = i * .9; return a; });
      this.bus = Array.from({ length: 6 }, (_, i) => { const b = group([0, 0, .12], this.lu.dentro); PM.pz(F.circ(.07 + (i % 3) * .02), 0xffffff, [0, 0, 0], b, { tinta: .01, papel: false }); PM.det(F.circ(.02), 0xbfe3f5, [-.02, .02, .014], b); b.f = i / 6; return b; });
      const ba = group([0, -.22, .7]); this.B.add(ba); this.ba = ba;
      PM.pz(F.rect(1.9, .3, .03), 0xffffff, [0, 0, 0], ba, { tinta: .014, papel: .05 });
      this.fill = group([-.88, 0, .03], ba); PM.pz(F.rect(1, .18, .02), 0x2ec4a6, [.5, 0, 0], this.fill, { tinta: false, papel: false });
      this.cu = PM.curita([-1.18, -.22, .75], { largo: .5, ancho: .18, rot: .3 }); this.B.add(this.cu);
      this.ca = group([1.12, -.2, .78]); this.B.add(this.ca);                                                      // caracolito = "lento"
      PM.pz(F.elipse(.2, .07), 0xb5d86a, [0, -.08, 0], this.ca, { tinta: .01, papel: .04 }); const co = PM.pz(F.circ(.14), 0xd99a4e, [-.02, .06, .02], this.ca, { tinta: .012, papel: .04 });
      PM.det(F.arco(.08, .025, 0, Math.PI * 1.6), 0x9a5b2a, [0, 0, .016], co); PM.det(F.circ(.022), INK, [.16, -.02, .03], this.ca);
      [this.B].forEach(sombraNo); this.B.visible = false; },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cura') - .2, tt = c.w('También') - .2, td = c.w('daña') - .15, tsa = c.w('sanes') - .2;
      const enA = t < tt; this.A.visible = enA; this.B.visible = !enA;
      this.r.visible = enA;
      if (enA) {
        A.parpadea(this.p, t + .3, .3); respira(this.p, t, -.36); this.p.boca('feliz'); A.preocupa(this.p, 0);
        const br = this.p.brazos[1], kb = ease(cl((t - .05) / .35)); br.rotation.z = br.r0 + lerp(.1, 1.6, kb) + Math.sin(t * 9) * .12 * kb;    // la sacude
        angMano(this.p, 1, this.b, lerp(-.2, -2.3, ease(cl((t - .15) / .3))) + Math.sin(t * 9) * .15);
        this.b.chorro(t, t > .3 ? 1 : 0, mundo(this.r, 0, .02, 0));
        this.es.update(t, cl((t - .3) / 1.6) * (1 + .0)); this.r.scale.setScalar(1 + .15 * ease(cl((t - .3) / 1.6)));
        this.l.scale.setScalar(pop(t, c.w('entre') - .2, .4)); this.l.rotation.z = Math.sin(t * 3) * .05;
        this.x.scale.setScalar(1.3 * pop(t, tc, .35)); this.x.rotation.z = Math.sin(t * 3) * .08;
      } else { this.b.chorro(t, 0); }
      if (!enA) { const u = t - tt;
        const kl = pop(t, tt, .4); this.lu.scale.set(kl, kl, 1);
        let golpe = [0, 0, 0, 0];
        this.bus.forEach((b, i) => { const q = (u * .8 + b.f) % 1, tgt = this.cs[i % 4], sx = i % 2 ? 1.1 : -1.1;
          b.visible = u > .3; b.position.set(lerp(sx * .2, tgt.x0, q), lerp(1.0, tgt.y0, q), .12); b.scale.setScalar(q > .9 ? Math.max(.001, (1 - q) * 10) : 1);
          if (q > .8) golpe[i % 4] = 1; });
        this.cs.forEach((a, i) => { A.parpadea(a, t + a.f, .2); const g = golpe[i] && u > td - tt;
          if (a.cara) a.cara(g ? 'triste' : (u > td - tt ? 'duda' : 'feliz')); a.position.x = a.x0 + (g ? Math.sin(t * 40) * .03 : 0);
          if (a.frio) { a.frio(t, 0); a.listo(t, 0); } });
        const kb = u < tsa - tt ? .35 * ease(cl(u / 1.2)) : .35 + .12 * ease(cl((t - tsa) / 1.5)); this.fill.scale.x = Math.max(.001, kb * 1.76);
        this.ba.scale.setScalar(pop(t, tsa - .3, .35)); this.cu.scale.setScalar(pop(t, tsa - .2, .35)); this.ca.scale.setScalar(pop(t, tsa + .2, .35));
        this.ca.position.set(-.88 + kb * 1.76 + .05, -.02 + Math.abs(Math.sin(t * 3)) * .015, .78); this.cu.rotation.z = .3 + Math.sin(t * 3) * .05;
      }
      if (t > c.w('entre') - .2) c.ev('pop', c.w('entre') - .2, .3); if (t > tc) c.ev('ding', tc, .4); if (t > tt) c.ev('whoosh', tt, .4); if (t > tsa) c.ev('pop', tsa, .3);
      CAM(lt, .3);
      if (t > .02 && t < tt) etiqueta('OTRO MITO', [0, 2.45, 1.2], lt - .02, 56, '#ffc83d', true);
      else if (t > tt && t < tsa) etiqueta('¡DAÑA CÉLULAS SANAS!', [0, 2.45, 1.2], lt - tt, 42, '#ff8a8a', true);
      else if (t > tsa) etiqueta('SANAS MÁS LENTO', [0, 2.45, 1.2], lt - tsa, 48, '#9be37a', true);
      if (t < tt) rotulo('"Entre más burbujea,', 'mejor cura"', lt - .05, RY); else if (t < tsa) rotulo('También daña', 'tus células sanas', lt - tt, RY); else rotulo('y puedes sanar', 'más lento', lt - tsa, RY);
    }
  });

  // ---------- 7 · el truco: lavar con agua limpia y tapar ----------
  escena('truco', {
    setup() { this.k = cocina();
      this.d = PM.chibi([-1.0, -.36, .35], { ropa: 0xffffff, pantalon: 0x3d6bff, tenis: 0x9aa0aa, colPelo: 0x6b4a2a, lentes: 0x2b2f4a, boca: 'feliz', mira: 1, escala: .62 });
      PM.det(F.rect(.12, .1, .01), 0xe8423c, [.14, .95, .05], this.d); PM.det(F.rect(.04, .1, .01), 0xffffff, [.14, .95, .06], this.d); PM.det(F.rect(.1, .035, .01), 0xffffff, [.14, .95, .06], this.d);  // cruz roja
      this.m = mama([-.2, -.36, .42], .74); this.b = enMano(this.m, 1, { color: 0x8fd3ff, tapa: 0x3d9bff, texto: 'AGUA', gota: 0x5cb8ec });
      this.p = yo([.78, -.36, .55], .7); this.r = raspon(this.p, 0);
      this.cu = PM.curita([0, .0, .06], { largo: .4, ancho: .16, rot: .2 }, this.r);
      this.ok = PM.marca([.95, 1.75, .9], true, 1.1); sombraNo(this.ok); },
    update(lt, c) {
      const t = tw(lt), tdc = c.w('doctores') - .15, tl = c.w('lavar') - .2, tp = c.w('tapar') - .15;
      A.parpadea(this.d, t + .2, .3); respira(this.d, t, -.36, .3); this.d.boca(t > tdc && t < tl ? 'abierta' : 'feliz'); if (t > tdc && t < tl) habla(this.d, t);
      const bd = this.d.brazos[1]; bd.rotation.z = bd.r0 + (t > tdc ? 2.4 : .1) * ease(cl((t - tdc) / .3)) + Math.sin(t * 5) * .05;   // dedo arriba
      A.parpadea(this.m, t + 1.0, .3); respira(this.m, t, -.36, .6); this.m.boca('feliz');
      const br = this.m.brazos[1], kb = ease(cl((t - tl + .45) / .4)); br.rotation.z = br.r0 + lerp(.15, 1.45, kb) + Math.sin(t * 6) * .03 * kb;
      const pour = t > tl && t < tp - .1; angMano(this.m, 1, this.b, lerp(-.2, -2.1, ease(cl((t - tl + .2) / .35))) * (t < tp - .1 ? 1 : 1 - ease(cl((t - tp + .1) / .3))));
      this.b.chorro(t, pour ? 1 : 0, mundo(this.r, 0, .02, 0));
      A.parpadea(this.p, t + 1.6, .3); respira(this.p, t, -.36, 1); this.p.boca(t > tp ? 'feliz' : 'apretada'); A.preocupa(this.p, t < tp ? .3 : 0);
      this.cu.scale.setScalar(pop(t, tp + .1, .35)); this.ok.scale.setScalar(1.1 * pop(t, tp + .35, .35)); this.ok.rotation.z = Math.sin(t * 3) * .08;
      if (t > tdc) c.ev('ding', tdc, .4); if (t > tl) c.ev('whoosh', tl, .4); if (t > tp + .1) c.ev('pop', tp + .1, .3);
      CAM(lt, .4);
      if (t > .02 && t < tl) etiqueta('LOS DOCTORES DICEN…', [0, 2.45, 1.2], lt - .02, 44, '#ffffff', true);
      else if (t > tl && t < tp) etiqueta('AGUA LIMPIA', [0, 2.45, 1.2], lt - tl, 54, '#8fd3ff', true);
      else if (t > tp) etiqueta('¡Y A TAPAR!', [0, 2.45, 1.2], lt - tp, 56, '#9be37a', true);
      rotulo('Lava con agua limpia', 'y tapa la herida', lt - .05, RY);
    }
  });

  // ---------- 8 · remate A o B: ¿agua oxigenada o alcohol? ----------
  escena('remate', {
    setup() { this.k = cocina();
      this.p = yo([0, -.38, .45], .78, { mira: 0 }); this.r = raspon(this.p, 0); PM.curita([0, .0, .06], { largo: .4, ancho: .16, rot: .2 }, this.r);
      this.ls = [[0, 'AGUA OXIGENADA', 0x6b3a1f, '#6b3a1f'], [1, 'ALCOHOL', 0x3d9bff, '#1f5fbf']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.2, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('agua') - .2, tb = c.w('alcohol') - .15;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Agua oxigenada', 'o alcohol?', lt - .05, RY);
    }
  });
  P.cierre();
}
