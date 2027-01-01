// Short 1-ene 13:30 (~28 s) · CARTULINA CHIBI · ¿Por qué el caldo de pollo amanece como GELATINA en el refri?
// Los huesos, la piel, el cartílago y las patitas tienen colágeno; con horas de hervor se deshace en gelatina que queda disuelta en el caldo.
// Al enfriarse, las moléculas de gelatina se enredan en una red que atrapa el agua y el caldo se cuaja; al calentarlo (más o menos a la
// temperatura del cuerpo) la red se deshace y vuelve a ser líquido. Un caldo que cuaja tiene mucha gelatina: salió sustancioso.
// Fuentes: Harold McGee, On Food and Cooking (Gelatin jellies); Cook's Illustrated (All About Gelatin); Scientific American (What is Jell-O?).
// Pieza nueva: PM.caldoGel (tóper de caldo con carita que se cuaja y tiembla + vista de cerca de la red de gelatina que atrapa gotitas).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2027-01-01-1330-caldo-gelatina.json OUT ../ejemplos/2027-01-01-1330-caldo-gelatina.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, NA = 0xff9a3d;
  const cocina = (o) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const prota = (pos, es = .78, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const meneo = (L, t, f = 0) => { L.rotation.z = Math.sin(t * 2.4 + f) * .04; };
  // ingredientes de cartulina: hueso, pedazo de piel y patita de pollo
  const hueso = (pos) => { const g = group(pos); PM.pz(F.rect(.34, .09, .04), 0xfaf3e3, [0, 0, 0], g, { tinta: .012, papel: .04 });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) PM.pz(F.circ(.06), 0xfaf3e3, [sx * .17, sy * .045, -.005], g, { tinta: .012, papel: .04 }); return g; };
  const piel = (pos) => { const g = group(pos); PM.pz(F.nube(.34), 0xf7d2a6, [0, 0, 0], g, { tinta: .012, papel: .04 });
    for (const [x, y] of [[-.08, .02], [.05, .06], [.1, -.02], [-.02, -.04]]) PM.det(F.circ(.012), 0xd9a577, [x, y, .012], g); return g; };
  const patita = (pos) => { const g = group(pos), OR = 0xf2a23a; PM.pz(F.rect(.06, .2, .03), OR, [0, .06, 0], g, { tinta: .012, papel: .04 });
    for (const a of [-.55, 0, .55]) { const d = group([0, -.04, .005], g); d.rotation.z = a; PM.pz(F.rect(.045, .18, .02), OR, [0, -.08, 0], d, { tinta: .012, papel: .04 }); } return g; };

  // ---------- 1 · gancho: abre el refri y el caldo está… ¡temblando como gelatina! ----------
  escena('gancho', {
    setup() { cocina();
      this.r = PM.refri([-.45, 0, -.6], { w: 1.15, h: 2.3 });
      this.cg = PM.caldoGel([0, 1.125, .05], { k: 1 }, this.r.dentro); this.cg.scale.setScalar(.85);
      this.p = prota([.78, .02, .4], .78, { mira: -1 });
      this.L = cartel([-.45, 2.4, 1.2], 'CALDO DE POLLO', NA, '#b85a00', 1.55, .38);
      this.G = cartel([.25, .08, 1.3], '¿GELATINA?', RO, '#c62828', 1.45, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tc = c.w('caldo') - .15, tg = c.w('gelatina') - .12;
      const ab = ease(cl((t - .05) / .5)); this.r.abre(ab); this.r.frio(t, ab * .8);
      const cg = this.cg; cg.cuaja(1, t); A.parpadea(cg, t, .4);
      const kt = t > tg ? Math.exp(-(t - tg) * 1.4) : 0; cg.tiembla(t, kt > .02 ? .4 + kt * .6 : 0); cg.cara(t > tg ? 'abierta' : 'feliz');
      A.parpadea(p, t, 1.1); respira(p, t);
      const sor = ease(cl((t - tg) / .3)); p.boca(t > tg ? 'abierta' : 'feliz'); A.preocupa(p, sor * .8); if (t < tg) habla(p, t); else A.ladea(p, .35 * sor, -1);
      const br = p.brazos[0]; br.rotation.z = br.r0 - lerp(.1, 1.2, ease(cl((t - tc) / .35))) + Math.sin(t * 3) * .04;     // señala el refri
      this.L.scale.setScalar(pop(t, tc)); meneo(this.L, t);
      this.G.scale.setScalar(pop(t, tg)); meneo(this.G, t, 1);
      c.ev('whoosh', .05, .5); if (t > tc) c.ev('pop', tc, .3); if (t > tg) c.ev('pop', tg, .4);
      const zm = ease(cl((t - tg + .5) / .7)); cam([lerp(0, -.15, zm), lerp(1.2, 1.35, zm), lerp(lerp(10.4, 9.8, ease(cl(lt / 3.4))), 9.2, zm)], [lerp(0, -.15, zm), lerp(1.15, 1.3, zm), 0], 34);
      rotulo('¿Caldo de pollo', 'como GELATINA?', lt - .05, RY);
    }
  });

  // ---------- 2 · colágeno: huesos, piel y patitas a la olla; con horas de hervor sueltan gelatina ----------
  escena('colageno', {
    setup() { const k = cocina();
      this.o = PM.ollaTapa([.45, k.topY + .25, -1.0], { w: 1.2, agua: 0xf2b84b, tapa: 'no' }); this.o.quitaTapa?.();
      this.topO = k.topY + .25 + 1.2 * .58;
      this.p = prota([-.78, .02, .4], .78);
      this.ing = [hueso([.2, 2.6, -.6]), piel([.45, 2.6, -.6]), patita([.7, 2.6, -.6])];
      this.hil = [0, 1, 2, 3].map(i => { const g = group([.45 + (i - 1.5) * .26, 0, -.7]); const pts = []; for (let j = 0; j <= 8; j++) pts.push([Math.sin(j * 1.1 + i) * .04, j * .05]);
        PM.det(P.tubo ? P.tubo(pts, .045, .045) : F.rect(.03, .4, .01), 0xffd166, [0, 0, 0], g); g.f = i * .25; return g; });
      this.C1 = cartel([-.85, -.27, 1.3], 'HUESOS', AZ, '#1f5fbf', .85, .36);
      this.C2 = cartel([0, -.27, 1.3], 'PIEL', RO, '#c62828', .62, .36);
      this.C3 = cartel([.87, -.27, 1.3], 'PATITAS', NA, '#b85a00', .92, .36);
      this.K = cartel([.4, 2.5, 1.2], 'COLÁGENO', MO, '#3f2a99', 1.2, .4);
      this.G = cartel([.4, 2.5, 1.2], '→ GELATINA', VE, '#167a68', 1.4, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, th = [c.w('huesos'), c.w('piel'), c.w('patitas')].map(x => x - .15), tk = c.w('colágeno') - .15, tv = c.w('hervir') - .15, tg = c.w('gelatina') - .15;
      const o = this.o; o.fuego(1, t); o.hierve?.(t, t > tv ? 1 : .45); o.vapor?.(t, t > tv ? .6 : .25);
      this.ing.forEach((g, i) => { const q = cl((t - th[i]) / .45); g.visible = q > 0 && q < 1; g.position.y = lerp(2.5, this.topO - .05, q * q); g.rotation.z = q * 2.5 * (i % 2 ? -1 : 1); if (q >= 1 || q <= 0) g.visible = false; if (q > 0 && q < 1) c.ev('whoosh', th[i], .3); });
      this.hil.forEach(g => { const q = ((t - tv) * .6 + g.f) % 1; g.visible = t > tv; g.position.y = this.topO + q * .75; g.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI) * cl((t - tv) / .4))); });
      A.parpadea(p, t, .7); respira(p, t);
      const br = p.brazos[1]; br.rotation.z = br.r0 + 1.15 + Math.sin(t * 5) * .25;       // menea la olla desde lejos con la cuchara imaginaria: brazo arriba
      p.boca(t < tg + .4 ? 'abierta' : 'feliz'); if (t < tg + .4) habla(p, t); A.preocupa(p, 0);
      [this.C1, this.C2, this.C3].forEach((L, i) => { L.scale.setScalar(pop(t, th[i])); meneo(L, t, i); if (t > th[i]) c.ev('pop', th[i], .3); });
      this.K.scale.setScalar(t < tg ? pop(t, tk) : .001); meneo(this.K, t);
      this.G.scale.setScalar(pop(t, tg)); meneo(this.G, t, 2);
      if (t > tk) c.ev('ding', tk, .3); if (t > tg) c.ev('pop', tg, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Huesos, piel y patitas', 'tienen colágeno', lt - .05, RY);
    }
  });

  // ---------- 3 · la red: con el frío los hilitos de gelatina se enredan y atrapan el agua ----------
  escena('red', {
    setup() { const k = cocina();
      this.cg = PM.caldoGel([-.75, k.topY, -.95], {}); this.cg.scale.setScalar(.8);
      this.te = PM.termometro([-1.3, k.topY + .14, -.9], { h: .7, copo: true }); this.te.scale.setScalar(.85);
      this.lu = PM.lupa([.45, 1.55, .6], .88, { fondo: 0xf7d58a }); this.red = PM.caldoGel([0, 0, 0], { vista: 'red' }, this.lu.dentro); this.red.scale.setScalar(.9);
      this.R = cartel([-.62, 2.2, 1.2], 'RED', AM, '#9a6b00', .8, .38);
      this.T = cartel([.2, -.27, 1.3], 'ATRAPA EL AGUA', AZ, '#1f5fbf', 1.75, .4);
      this.S = cartel([-.62, 2.2, 1.2], '¡SE CUAJA!', RO, '#c62828', 1.3, .4); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frío') - .15, tr = c.w('red') - .3, ta = c.w('atrapa') - .15, tq = c.w('cuaja') - .15;
      this.te.nivel?.(lerp(.6, .12, ease(cl((t - tf) / .7))));
      const k = cl((t - tr + .4) / (ta - tr + .6)); this.red.cuaja(k, t); this.red.gotas.forEach((d, i) => A.parpadea(d, t, i * .37));
      const kc = cl((t - tr) / (tq - tr + .2)); this.cg.cuaja(kc, t); this.cg.tiembla(t, t > tq ? .5 * Math.exp(-(t - tq) * 2) : 0); A.parpadea(this.cg, t, .2); this.cg.cara(t > tq ? 'abierta' : 'feliz');
      this.lu.rotation.z = Math.sin(t * 1.6) * .03;
      this.R.scale.setScalar(t < tq ? pop(t, tr + .2) : .001); meneo(this.R, t);
      this.T.scale.setScalar(pop(t, ta)); meneo(this.T, t, 1);
      this.S.scale.setScalar(pop(t, tq)); meneo(this.S, t, 2);
      if (t > tr + .2) c.ev('pop', tr + .2, .3); if (t > ta) c.ev('pop', ta, .3); if (t > tq) c.ev('pop', tq, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Con el frío', 'la gelatina atrapa el agua', lt - .05, RY);
    }
  });

  // ---------- 4 · al calentarlo vuelve a ser caldo; si cuaja, salió sustancioso ----------
  escena('calienta', {
    setup() { const k = this.k = cocina();
      this.mw = PM.microondas([-.78, k.topY, -1.0], { w: 1.05 });
      this.cg = PM.caldoGel([.15, k.topY, -.95], { k: 1, tapa: false });
      this.oc = PM.ondasCalor([.15, k.topY + .72, -.9]);
      this.p = prota([.98, .02, .4], .72, { mira: -1 });
      this.ok = PM.marca([.6, 1.95, 1.0], true, .6);
      this.L = cartel([.0, -.27, 1.3], '¡OTRA VEZ CALDO!', NA, '#b85a00', 1.85, .4);
      this.S = cartel([-.55, 2.45, 1.2], 'SUSTANCIOSO', VE, '#167a68', 1.45, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tc = c.w('calentarlo') - .1, tl = c.w('caldo') - .1, ts = c.w('señal') - .15, tu = c.w('sustancioso') - .15;
      const cg = this.cg, mv = this.mw.position, es = 1;
      const vx = mv.x + this.mw.vent[0], vy = mv.y + this.mw.vent[1] - .15;
      const ida = ease(cl((t - tc) / .35)), vuelta = ease(cl((t - tl) / .35)), dentro = t > tc + .35 && t < tl;
      const x = t < tl ? lerp(.15, vx, ida) : lerp(vx, .15, vuelta), y = t < tl ? lerp(this.k.topY, vy, ida) : lerp(vy, this.k.topY, vuelta);
      const s = t < tl ? lerp(1, .3, ida) : lerp(.3, 1, vuelta); cg.position.set(x, y, t < tl ? lerp(-.95, -1.2, ida) : lerp(-1.2, -.95, vuelta)); cg.scale.setScalar(s); cg.visible = !dentro;
      cg.cuaja(t < tl ? 1 : 0, t); cg.cara(t > tl ? 'feliz' : 'abierta'); A.parpadea(cg, t, .5); cg.tiembla(t, t < tc ? .15 : 0);
      this.mw.update(t, dentro || (t > tc + .2 && t < tl + .1) ? 1 : 0);
      this.oc.update(t, t > tl + .2 ? 1 : 0);
      A.parpadea(p, t, 1.4); respira(p, t);
      const kp = ease(cl((t - ts) / .3)); const br = p.brazos[0]; br.rotation.z = br.r0 - lerp(.1, 2.3, kp) + Math.sin(t * 4) * .05 * kp;   // pulgar arriba
      p.boca(t > ts ? 'feliz' : 'abierta'); if (t < ts + 1) habla(p, t); A.preocupa(p, 0);
      this.ok.scale.setScalar(pop(t, ts + .1) * .6);
      this.L.scale.setScalar(pop(t, tl)); meneo(this.L, t);
      this.S.scale.setScalar(pop(t, tu)); meneo(this.S, t, 1);
      if (t > tc) c.ev('whoosh', tc, .4); if (t > tl - .1) c.ev('ding', tl - .1, .4); if (t > ts + .1) c.ev('pop', ts + .1, .3); if (t > tu) c.ev('pop', tu, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Al calentarlo', 'vuelve a ser caldo', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿caldo con patitas o sin patitas? ----------
  escena('remate', {
    setup() { const k = cocina();
      this.p = prota([.05, .02, .4], .76);
      this.ls = [[0, 'CON\nPATITAS', NA, '#b85a00'], [1, 'SIN\nPATITAS', AZ, '#1f5fbf']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .6, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('con') - .2, tb = c.w('sin') - .25;
      A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y tú?', 'con patitas o sin patitas', lt - .05, RY);
    }
  });
  P.cierre();
}
