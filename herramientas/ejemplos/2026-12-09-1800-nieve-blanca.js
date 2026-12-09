// Short 9-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 11: ¿por qué la nieve es blanca si el agua es transparente?
// El agua y un bloque liso de hielo dejan pasar la luz; un copo está hecho de muchísimos cristalitos de hielo con muchas caras.
// La luz se refleja y refracta en esas caras y rebota para todos lados; regresan todos los colores casi por igual y juntos se ven blancos
// (igual que el hielo raspado o un vidrio hecho pedacitos). Fuentes: Live Science, Union University.
// Piezas nuevas: PM.copoCristal (copo gigante de cristalitos facetados con carita) y PM.raspado (raspado con hielo blanco y jarabe).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-09-1800-nieve-blanca.json OUT ../ejemplos/2026-12-09-1800-nieve-blanca.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, ROJO = 0xe8283c, NOCHE = 0x2a3270;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };

  // ---- escenario: sala navideña de noche con ventana nevada y arbolito ----
  const pino = (x, z, s) => { const g = group([x, 0, z]); g.scale.setScalar(s);
    PM.pz(F.rect(.3, .22, .03), ROJO, [0, .05, .02], g, { tinta: .012, papel: .04 });
    PM.pz(F.rect(.12, .3, .02), 0x7a5232, [0, .2, 0], g, { tinta: .012, papel: .04 });
    [[.3, .55, .25], [.6, .45, .2], [.85, .32, .15]].forEach(([y, w, h], i) => PM.pz(F.poly([[-w, 0], [w, 0], [0, h * 2.2]]), 0x2e7d5b, [0, y, .01 + i * .01], g, { tinta: .014, papel: .05 }));
    PM.pz(F.estrella(5, .14, .06), 0xffc83d, [0, 1.52, .05], g, { tinta: .012, papel: .03 });
    const es = [[-.3, .42, ROJO], [.28, .5, 0xffc83d], [-.15, .78, 0x3d6bff], [.2, .9, ROJO], [0, 1.15, 0xffc83d], [-.36, .63, 0xff8fc2]]
      .map(([ex, ey, c]) => PM.pz(F.circ(.055), c, [ex, ey, .06], g, { tinta: .01, papel: .02 }));
    const sl = PM.serieLuces([0, 0, .045], { pts: [[-.5, .38], [.45, .55], [-.38, .8], [.3, .98], [-.15, 1.2]] }, g);
    return { g, update(t) { sl.update(t, 1); es.forEach((e, i) => e.rotation.z = Math.sin(t * 2 + i) * .2); } }; };
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, ventana: [-.95, 1.8], cuadro: [6, 1.7, -2.6] });
    PM.det(F.poly([[-.55, -.525], [.55, -.525], [.55, -.27], [.3, -.2], [.02, -.3], [-.28, -.18], [-.55, -.26]]), 0xffffff, [0, 0, .025], c.ventana);   // nieve en el suelo de afuera
    const cp = PM.copos({ n: 7, x0: -1.4, x1: -.5, y0: 1.35, y1: 2.25, z: -2.46 });
    c.ventana.abre(1); const pi = o.arbol === false ? null : pino(1.3, -2.2, 1.05);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t) { c.update(t); cp.update(t, 1); pi?.update(t); } }; };
  // fondo de "acercamiento": azul noche con copitos cayendo
  const fondoNoche = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), NOCHE, [0, 10, -3], null, { tinta: false, papel: false });
    const cp = PM.copos({ n: 16, x0: -1.6, x1: 1.6, y0: -.6, y1: 3.0, z: -1.5 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); return cp; };
  const bolaNieve = (pos, s, padre) => { const g = group(pos, padre); g.scale.setScalar(s);
    PM.pz(F.circ(.2), 0xffffff, [0, 0, 0], g, { tinta: .016, papel: .05 }); PM.det(F.arco(.15, .05, Math.PI * 1.1, Math.PI * 1.7), 0xd6ecff, [0, 0, .014], g);
    PM.det(F.circ(.04), 0xffffff, [-.07, .08, .02], g); g.chis = [[.08, .09], [-.1, -.05], [.05, -.1]].map(([x, y]) => { const c = PM.det(F.estrella(4, .05, .012), 0xa9dcff, [x, y, .03], g); return c; });
    return g; };
  // algo que el chibi sostiene en la mano i (se queda derecho aunque el brazo gire)
  const enMano = (p, i) => { const h = group([0, -.5, .1], p.brazos[i]); return h; };

  // ---------- 1 · gancho: vaso de agua transparente vs bola de nieve blanca ----------
  escena('gancho', {
    setup() { this.s = sala();
      this.p = PM.chibi([0, -.36, .55], { logo: true, boca: 'feliz', mira: 0, escala: .74 });
      this.hv = enMano(this.p, 0); this.v = PM.vasoHielos([0, -.35, 0], { w: .5, h: .7, liquido: 0xbfe9ff, n: 0 }, this.hv); this.v.llena(.85);
      this.hb = enMano(this.p, 1); this.b = bolaNieve([0, -.05, .02], 1.25, this.hb);
      this.q = PM.pregunta([.05, 1.75, .7], .8, 0xffc83d); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('transparente,') - .15, tb = c.w('blanca?') - .15;
      this.s.update(t); A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.36);
      [this.hv, this.hb].forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, sube = i ? (t > tb ? 1 : .55) : (t > ta ? 1 : .55);
        br.rotation.z = br.r0 + s * (.75 + .25 * ease(cl(sube))) + Math.sin(t * 3 + i * 2) * .04; h.rotation.z = -br.rotation.z; });
      const K0 = 1.3, kv = pop(t, ta, .35), kb = pop(t, tb, .35); this.hv.scale.setScalar(K0 * (t > ta ? lerp(1, 1.12, Math.min(1, kv)) * (1 + .04 * Math.sin(t * 6)) : 1));
      this.hb.scale.setScalar(K0 * (t > tb ? 1.12 * (1 + .04 * Math.sin(t * 6)) : 1));
      this.b.chis.forEach((ch, i) => ch.scale.setScalar(Math.max(.001, Math.abs(Math.sin(t * 4 + i * 2)))));
      this.q.scale.setScalar(.8 * pop(t, tb, .35)); this.q.rotation.z = Math.sin(t * 3) * .12;
      A.ladea(this.p, t > ta ? .25 : 0, t > tb ? 1 : -1); A.preocupa(this.p, t > tb ? .5 : 0);
      this.p.boca(t > tb ? 'abierta' : 'feliz'); if (t < tb) habla(this.p, t);
      if (t > .05) c.ev('whoosh', .05, .4); if (t > ta) c.ev('pop', ta, .4); if (t > tb) c.ev('ding', tb, .5);
      CAM(lt, .4);
      if (t > tb) etiqueta('¿Y BLANCA?', [.75, 2.2, 1.2], lt - tb, 54, '#ffffff', true);
      else if (t > ta) etiqueta('TRANSPARENTE', [-.55, 2.2, 1.2], lt - ta, 48, '#8fd3ff', true);
      rotulo('Navidad Cósmica', 'episodio 11', lt - .05, RY);
    }
  });

  // ---------- 2 · acercamiento: el copo está hecho de cristalitos con muchas caritas ----------
  escena('copo', {
    setup() { this.cp = fondoNoche();
      this.k = PM.copoCristal([0, 1.35, .3], { R: 1.05, r: .14 });
      this.p = PM.chibi([1.02, -.38, 1.0], { logo: true, boca: 'abierta', mira: -1, escala: .4 }); },
    update(lt, c) {
      const t = tw(lt), tcr = c.w('cristalitos') - .15, tca = c.w('caritas.') - .15;
      this.cp.update(t, 1);
      const ka = ease(cl(t / Math.max(.6, tcr + .2))); this.k.arma(ka); this.k.rotation.z = lerp(.6, 0, ka) + Math.sin(t * .8) * .04;
      this.k.scale.setScalar(lerp(.55, 1, ka)); this.k.brilla(t, t > tca ? 1 : .25 * ka); A.parpadea(this.k, t + .5, .8);
      A.parpadea(this.p, t + 1.7, .4); respira(this.p, t, -.38); A.ladea(this.p, .3, -1); this.p.boca(t > tca ? 'abierta' : 'feliz');
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (t > tca ? 1.6 : .35) * ease(cl((t - (t > tca ? tca : .2)) / .3)) + Math.sin(t * 4 + i) * .04; });
      if (t > .1) c.ev('whoosh', .1, .5); if (t > tcr) c.ev('pop', tcr, .4); if (t > tca) c.ev('ding', tca, .5);
      cam([0, 1.2, lerp(11.2, 10.3, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      if (t > tca) etiqueta('¡MUCHAS CARITAS!', [-.35, -.22, 1.3], lt - tca, 50, '#ffd23d', true);
      else if (t > tcr) etiqueta('CRISTALITOS DE HIELO', [-.3, -.22, 1.3], lt - tcr, 42, '#8fd3ff', true);
      rotulo('Cada copo tiene', 'muchos cristalitos', lt - .05, RY);
    }
  });

  // ---------- 3 · la luz choca con las caritas y rebota para todos lados con todos sus colores ----------
  escena('rebote', {
    setup() { this.cp = fondoNoche();
      this.k = PM.copoCristal([0, 1.3, .3], { R: 1.05, r: .14, s: .82 }); this.k.arma(1);
      this.r = PM.rayoLuz([-1.65, 2.25, .9], { largo: 2.5, abreEn: .55, abanico: .28, bolitas: 3, vel: .5 }); this.r.rotation.z = -.5;
      this.p = PM.chibi([1.02, -.38, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .4 }); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('luz') - .15, tch = c.w('choca') - .15, tr = c.w('rebota') - .15, tlad = c.w('lados,') - .15, tco = c.w('colores.') - .15;
      this.cp.update(t, 1); A.parpadea(this.k, t + 1.1, .6); this.k.rotation.z = Math.sin(t * .8) * .04;
      const ab = ease(cl((t - tl) / .5)), kr = ease(cl((t - tch) / .5));
      this.r.update(t, ab, [0, 1, 2, 3, 4, 5], kr);
      this.k.brilla(t, t > tch ? 1 : .2); this.k.scale.setScalar(.82 * (1 + (t > tch ? .04 * Math.sin(t * 9) : 0)));
      A.parpadea(this.p, t + .6, .4); respira(this.p, t, -.38); this.p.boca(t > tr ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tlad && t < tco ? .3 : 0);
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (t > tlad ? 1.4 : .3) + Math.sin(t * 5 + i) * .05; });
      A.ladea(this.p, t > tr ? .3 * Math.sin(t * 3) : .2, -1);
      if (t > tl) c.ev('whoosh', tl, .5); if (t > tch) c.ev('pop', tch, .5); if (t > tlad) c.ev('whoosh', tlad, .5); if (t > tco) c.ev('ding', tco, .5);
      cam([0, 1.2, lerp(10.6, 10.2, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      if (t > tco) etiqueta('¡TODOS LOS COLORES!', [-.3, -.22, 1.3], lt - tco, 44, '#ffd23d', true);
      else if (t > tlad) etiqueta('¡PARA TODOS LADOS!', [-.3, -.22, 1.3], lt - tlad, 44, '#ffffff', true);
      else if (t > tch) etiqueta('¡CHOCA!', [-.3, -.22, 1.3], lt - tch, 54, '#8fd3ff', true);
      rotulo('La luz rebota', 'para todos lados', lt - .05, RY);
    }
  });

  // ---------- 4 · todos los colores juntos = blanco; por eso el raspado también es blanco ----------
  escena('blanco', {
    setup() { this.s = sala({ arbol: false });
      const cols = [0xff4d5e, 0xff9a3d, 0xffd640, 0x2ec4a6, 0x3d7bff, 0x9b5cff];
      this.cs = cols.map((c, i) => { const g = PM.pz(F.circ(.2), c, [0, 0, 1], null, { tinta: .014, papel: .04 }); PM.det(F.circ(.06), 0xffffff, [-.06, .06, .016], g); g.a = i / 6 * Math.PI * 2; return g; });
      this.bl = group([.3, 1.45, 1.05]); PM.pz(F.estrella(12, .66, .5), 0xffd640, [0, 0, -.02], this.bl, { tinta: .012, papel: .03 });
      PM.pz(F.circ(.5), NOCHE, [0, 0, -.01], this.bl, { tinta: .012, papel: false }); PM.pz(F.circ(.42), 0xffffff, [0, 0, 0], this.bl, { tinta: .016, papel: .05 }); PM.det(F.circ(.1), 0xeaf6ff, [-.14, .14, .016], this.bl);
      this.ra = PM.raspado([.38, .02, .8], { w: .6, h: .55 }); this.ra.scale.setScalar(1.45);
      this.p = PM.chibi([-.85, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .55 }); },
    update(lt, c) {
      const t = tw(lt), tj = c.w('juntos') - .15, tbl = c.w('blancos;') - .15, tra = c.w('raspado') - .25, tam = c.w('también') - .15;
      this.s.update(t);
      const kj = ease(cl((t - tj) / Math.max(.4, tbl - tj))), fuera = ease(cl((t - tra + .3) / .3));
      this.cs.forEach((g, i) => { const R = lerp(.75, 0, kj), a = g.a + t * 1.2;
        g.position.set(.3 + Math.cos(a) * R, 1.45 + Math.sin(a) * R, 1); g.scale.setScalar(Math.max(.001, pop(t, .05 + i * .08, .3) * (1 - kj * .7) * (1 - fuera))); });
      const kb = t > tbl ? pop(t, tbl, .4) * (1 - fuera) : .001; this.bl.scale.setScalar(Math.max(.001, kb)); this.bl.rotation.z = t * .5;
      this.ra.scale.setScalar(1.45 * pop(t, tra, .4)); this.ra.brilla(t, t > tam ? 1 : .4); this.ra.rotation.z = Math.sin(t * 2) * .03;
      A.parpadea(this.p, t + .8, .4); respira(this.p, t); this.p.boca(t > tbl ? 'abierta' : 'feliz'); if (t < tj) habla(this.p, t);
      A.ladea(this.p, t > tra ? .3 : .15, 1);
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (t > tam ? 1.5 : t > tbl ? 1.0 : .3) * ease(cl((t - (t > tam ? tam : t > tbl ? tbl : 0)) / .3)) + Math.sin(t * 4 + i) * .04; });
      if (t > tj) c.ev('whoosh', tj, .5); if (t > tbl) c.ev('ding', tbl, .5); if (t > tra) c.ev('pop', tra, .5); if (t > tam) c.ev('ding', tam, .5);
      CAM(lt, .3);
      if (t > tam) etiqueta('¡TAMBIÉN BLANCO!', [.35, 2.3, 1.2], lt - tam, 50, '#ffffff', true);
      else if (t > tra) etiqueta('RASPADO', [.35, 2.3, 1.2], lt - tra, 54, '#ff8fc2', true);
      else if (t > tbl) etiqueta('¡BLANCO!', [.3, 2.4, 1.2], lt - tbl, 56, '#ffffff', true);
      else if (t > tj) etiqueta('TODOS JUNTOS', [.3, 2.4, 1.2], lt - tj, 48, '#ffd23d', true);
      rotulo('Todos los colores', 'juntos = blanco', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿ya conoces la nieve o sigues soñando? ----------
  escena('remate', {
    setup() { this.s = sala(); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'YA LA CONOZCO', 0x3d9bff, '#2b5fd6'], [1, 'SIGO SOÑANDO', 0xff8fc2, '#c43d7a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('conoces') - .2, tb = c.w('soñando') - .2;
      this.s.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Ya conoces', 'la nieve?', lt - .05, RY);
    }
  });
  P.cierre();
}
