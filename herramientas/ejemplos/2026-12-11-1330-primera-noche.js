// Short 11-dic 13:30 · CARTULINA CHIBI: "¿Por qué la primera noche fuera de casa duermes tan mal?"
// Efecto de la primera noche: en un lugar nuevo, durante el sueño profundo el hemisferio IZQUIERDO se queda más despierto (de guardia),
// responde más a sonidos raros y te despierta más rápido; parecido al sueño de medio cerebro de delfines y aves; a la segunda noche desaparece.
// Fuentes: Tamaki et al. 2016, Current Biology (PubMed 27112296) · Brown University News (21-abr-2016) · PBS NewsHour.
// Pieza nueva: PM.cerebroMitades (cerebro visto desde arriba con dos mitades con carita: duerme/vigila/alarma).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-11-1330-primera-noche.json OUT ../ejemplos/2026-12-11-1330-primera-noche.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sombraNo = o => o.traverse(m => { if (m.isMesh) m.castShadow = false; });
  const ojos = (p, k) => p.head.ojos.forEach(o => o.scale.y = Math.min(o.scale.y, k));

  // recámara de visita (casa de la abuela): pared verde menta, de noche
  const recamara = () => { ambiente({ top: 0xd6ecd2, bottom: 0xd6ecd2, fog: 0xd6ecd2, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cuarto({ noche: true, pared: 0xcfe6c8, piso: 0xb88a5e, cortina: 0xff8a3d }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const fondoLiso = (c) => { ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.pz(F.rect(30, 30, 0), c, [0, 10, -3], null, { tinta: false, papel: false }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const yo = (pos, es, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  // cama con chibi acostado
  const camaYo = (x = -.2, y = -.25, s = .85, col = 0xffc83d) => { const cg = group([x, y, .3]); const c = PM.cama([0, 0, 0], { color: col }, cg); cg.scale.setScalar(s); c.cobija.position.x += .22;
    const p = yo([0, 0, 0], .8, { boca: 'feliz' }); const pv = PM.acuesta(p, c, 0); return { cg, c, p, pv }; };
  // maleta de viaje junto a la cama
  const maleta = (pos) => { const g = group(pos); PM.pz(F.rect(.62, .5, .08), 0xff6b5b, [0, .25, 0], g, { tinta: .016, papel: .05 });
    PM.det(F.rect(.62, .06, .01), 0xffffff, [0, .32, .02], g); PM.pz(F.rect(.22, .07, .03), 0x3b3f55, [0, .54, -.01], g, { tinta: .01, papel: false });
    for (const sx of [-1, 1]) PM.det(F.circ(.04), 0x3b3f55, [sx * .22, .0, .02], g); sombraNo(g); return g; };
  // ondas de ruido (arcos) que salen de un punto hacia la izquierda
  const ondas = (pos, col = 0xff8a3d) => { const g = group(pos); g.a = [0, 1, 2].map(i => { const a = PM.det(F.arco(.18 + i * .14, .04, Math.PI * .7, Math.PI * 1.3), col, [0, 0, 0], g); a.i = i; return a; });
    g.update = (t, k) => g.a.forEach(a => { const u = (t * 1.6 + a.i / 3) % 1; a.scale.setScalar(Math.max(.001, k * (.6 + u * .8))); a.position.x = -u * .25; }); return g; };
  // delfín de cartulina de perfil (mira a +x)
  const delfin = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); const GR = 0x7f9cc4;
    g.cola = group([-.78, .02, -.01], g); PM.pz(F.poly([[0, 0], [-.22, .2], [-.16, 0], [-.22, -.2]]), GR, [0, 0, 0], g.cola, { tinta: .012, papel: .04 });
    PM.pz(P.blob([[-.85, .02], [-.4, .2], [.1, .3], [.5, .22], [.7, .08], [.95, .02], [.7, -.06], [.4, -.18], [-.1, -.2], [-.6, -.1]]), GR, [0, 0, 0], g, { tinta: .016, papel: .05 });
    PM.pz(F.poly([[-.05, .27], [.12, .55], [.2, .25]]), GR, [0, 0, -.01], g, { tinta: .012, papel: .04 });
    PM.det(P.blob([[-.6, -.06], [-.1, -.17], [.4, -.15], [.72, -.04], [.4, -.08], [-.1, -.08]]), 0xdfe8f5, [0, 0, .016], g);
    PM.pz(F.poly([[.1, -.12], [.25, -.32], [.32, -.12]]), osc(GR), [0, 0, .02], g, { tinta: .01, papel: .03 });
    g.head = group([.55, .1, .03], g); g.head.r0 = 0; g.head.ojos = [group([0, 0, 0], g.head)]; PM.det(F.elipse(.04, .055), 0x1d2233, [0, 0, 0], g.head.ojos[0]);
    PM.det(F.arco(.08, .018, Math.PI * 1.2, Math.PI * 1.7), 0x1d2233, [.2, -.05, 0], g.head); sombraNo(g); return g; };
  const osc = c => new THREE.Color(c).multiplyScalar(.8).getHex();

  // ---------- 1 · gancho: primera noche en casa ajena, con los ojos pelones ----------
  escena('gancho', {
    setup() { this.k = recamara();
      const b = camaYo(-.15, -.3, .85); Object.assign(this, b);
      this.d = PM.despertador([.95, 1.95, .6], .3, { h: 3 }); sombraNo(this.d);
      this.m = maleta([1.05, -.42, .9]); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('primera') - .1, tc = c.w('casa') - .1, tm = c.w('mal') - .15;
      A.parpadea(this.p, t + .3, .3);
      const ks = ease(cl((t - tm + .3) / .4)); this.pv.sienta(ks * .85);
      this.p.head.rotation.z = Math.sin(t * 2.4) * .12 * (1 - ks) + (ks > 0 ? Math.sin(t * 7) * .04 * ks : 0);
      this.p.boca(t > tm ? 'apretada' : 'abierta'); A.preocupa(this.p, .3 + .6 * ks);
      this.d.scale.setScalar(pop(t, tp, .3)); this.d.hora(3 + .2 * ease(cl(t / 3)));
      this.m.scale.setScalar(pop(t, tc, .3));
      if (t > tp) c.ev('pop', tp, .3); if (t > tc) c.ev('pop', tc, .3); if (t > tm) c.ev('whoosh', tm, .4);
      CAM(lt, .4);
      if (t < tm) etiqueta('PRIMERA NOCHE FUERA', [0, 2.5, 1.2], lt - .02, 44, '#ffffff', true);
      else etiqueta('¡NO PUEDO DORMIR!', [0, 2.5, 1.2], lt - tm, 48, '#ffb36b', true);
      rotulo('¿Por qué duermes mal', 'la primera noche?', lt - .05, RY);
    }
  });

  // ---------- 2 · medio cerebro se queda de guardia ----------
  escena('guardia', {
    setup() { fondoLiso(0x2a3270);
      for (const [x, y] of [[-1.2, 2.3], [1.15, 2.1], [-.9, .1], [1.25, .4], [.2, 2.45]]) { const e = PM.det(F.estrella(5, .07, .03), 0xfff2a8, [x, y, -.3]); e.i = x; }
      this.lu = PM.luna([1.05, 2.25, -.5], .22, {}); sombraNo(this.lu);
      this.cb = PM.cerebroMitades([0, 1.05, .4], {}); this.cb.scale.setScalar(1.15); sombraNo(this.cb);
      this.lg = PM.letrero([-.6, -.25, .9], 'DE GUARDIA', { w: 1.05, h: .3, hilos: false, color: 0xffffff, borde: 0xff8a3d, tinta: '#c2551f' });
      this.ld = PM.letrero([.62, -.25, .9], 'DORMIDA', { w: .9, h: .3, hilos: false, color: 0xffffff, borde: 0x7b5cff, tinta: '#4b2fb0' }); sombraNo(this.lg); sombraNo(this.ld); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cerebro') - .1, tm = c.w('mitad') - .1, tg = c.w('guardia') - .15;
      this.cb.scale.setScalar(1.15 * pop(t, .05, .35));
      A.parpadea(this.cb.izq, t + .4, .3); A.parpadea(this.cb.der, t + 1.3, .3);
      this.cb.duerme('der', ease(cl((t - tm + .2) / .5)), t); this.cb.vigila(t, ease(cl((t - tm) / .4)));
      this.cb.duerme('izq', 0, t); this.cb.alarma(t, 0);
      this.cb.position.y = 1.05 + Math.sin(t * 1.6) * .03;
      this.ld.scale.setScalar(pop(t, tm + .3, .3)); this.lg.scale.setScalar(pop(t, tg, .3)); this.lg.rotation.z = Math.sin(t * 3) * .04;
      if (t > tm) c.ev('whoosh', tm, .4); if (t > tg) c.ev('pop', tg, .3);
      CAM(lt, .3);
      if (t < tg) etiqueta('MEDIO CEREBRO DESPIERTO', [0, 2.5, 1.2], lt - .02, 40, '#ffffff', true);
      else etiqueta('¡DE GUARDIA!', [0, 2.5, 1.2], lt - tg, 52, '#ffd75e', true);
      rotulo('Una mitad de tu cerebro', 'se queda de guardia', lt - .05, RY);
    }
  });

  // ---------- 3 · el lado izquierdo oye un ruido raro y te despierta ----------
  escena('izquierdo', {
    setup() { this.k = recamara();
      this.A = group([0, 0, 0]);
      this.cb = PM.cerebroMitades([-.15, 1.1, .4], {}, this.A); this.cb.scale.setScalar(.95);
      this.li = PM.letrero([-.55, -.3, .9], 'IZQUIERDO', { w: 1.0, h: .3, hilos: false, color: 0xffffff, borde: 0xff8a3d, tinta: '#c2551f' }, this.A);
      this.o = ondas([1.2, 1.2, .5]); this.A.add(this.o); sombraNo(this.A);
      this.B = group([0, 0, 0]); const b = camaYo(-.15, -.3, .85); this.B.add(b.cg); Object.assign(this, b);
      this.mb = PM.cerebroMitades([.85, 1.85, .6], {}, this.B); this.mb.scale.setScalar(.42);
      sombraNo(this.B); this.B.visible = false; },
    update(lt, c) {
      const t = tw(lt), ti = c.w('izquierdo') - .15, tr = c.w('ruidito') - .1, tra = c.w('raro') - .15, td = c.w('despierta') - .2;
      const enA = t < td; this.A.visible = enA; this.B.visible = !enA;
      if (enA) {
        A.parpadea(this.cb.izq, t + .4, .3); A.parpadea(this.cb.der, t + 1.3, .3);
        this.cb.duerme('der', 1, t); this.cb.duerme('izq', 0, t); this.cb.vigila(t, 1);
        this.cb.izq.scale.setScalar(1 + .12 * ease(cl((t - ti) / .3)) * (1 - ease(cl((t - ti - .5) / .3))));
        this.li.scale.setScalar(pop(t, ti, .3)); this.o.update(t, t > tr ? (t > tra ? 1.4 : .7) : 0);
        this.cb.alarma(t, ease(cl((t - tra) / .25)));
      } else {
        const u = t - td; A.parpadea(this.p, t + .8, .3);
        this.pv.sienta(ease(cl(u / .25))); A.preocupa(this.p, 1); this.p.boca('abierta');
        this.p.head.rotation.z = Math.sin(t * 9) * .06;
        this.mb.duerme('der', 1, t); this.mb.duerme('izq', 0, t); this.mb.vigila(t, 1); this.mb.alarma(t, 1); this.mb.scale.setScalar(.42 * pop(t, td, .3));
      }
      if (t > ti) c.ev('pop', ti, .3); if (t > tra) c.ev('whoosh', tra, .4); if (t > td) c.ev('pop', td, .3);
      CAM(lt, .3);
      if (t < tra) etiqueta('ESCUCHA CADA RUIDITO', [0, 2.5, 1.2], lt - .02, 42, '#ffffff', true);
      else if (t < td) etiqueta('¿QUÉ FUE ESO?', [0, 2.5, 1.2], lt - tra, 50, '#ff8a8a', true);
      else etiqueta('¡Y TE DESPIERTA!', [0, 2.5, 1.2], lt - td, 50, '#ffd75e', true);
      rotulo('El lado izquierdo oye', 'cada ruidito', lt - .05, RY);
    }
  });

  // ---------- 4 · como los delfines, que duermen con medio cerebro ----------
  escena('delfines', {
    setup() { fondoLiso(0x6fc3ec);
      PM.pz(F.rect(30, 6, 0), 0x3d8fd6, [0, -1.2, -1], null, { tinta: false, papel: false });
      for (let i = -6; i <= 6; i++) PM.det(F.arco(.25, .05, 0, Math.PI), 0xbfe8ff, [i * .55, 1.82, -.98]);
      PM.pz(F.rect(30, 3.2, 0), 0x4aa8e8, [0, .2, -.99], null, { tinta: false, papel: false });
      PM.pz(F.rect(30, 3, 0), 0x3d8fd6, [0, -2.2, .1], null, { tinta: false, papel: false });
      this.bur = [0, 1, 2, 3].map(i => { const b = PM.det(F.circ(.05 + i * .01), 0xdff4ff, [-1 + i * .6, 0, .2]); b.i = i; return b; });
      this.d = delfin([-.1, .6, .4], 1.05);
      this.cb = PM.cerebroMitades([.15, 2.0, .6], {}); this.cb.scale.setScalar(.55); sombraNo(this.cb);
      this.pb = [[.45, 1.05, .05], [.35, 1.3, .07], [.25, 1.55, .09]].map(([x, y, r]) => PM.det(F.circ(r), 0xffffff, [x, y, .5])); },
    update(lt, c) {
      const t = tw(lt), tdf = c.w('delfines') - .1, tme = c.w('medio') - .1;
      this.d.position.set(-.1 + Math.sin(t * .8) * .15, .6 + Math.sin(t * 2) * .1, .4); this.d.rotation.z = Math.cos(t * 2) * .1;
      this.d.cola.rotation.z = Math.sin(t * 5) * .35; this.d.scale.setScalar(1.05 * pop(t, .02, .35));
      // un ojo abierto (el que vemos), parpadea a veces
      A.parpadea(this.d, t + .5, .3);
      this.bur.forEach(b => { const u = (t * .35 + b.i * .27) % 1; b.position.y = -.4 + u * 2.0; b.position.x = -1.1 + b.i * .7 + Math.sin(t * 2 + b.i) * .08; b.scale.setScalar(Math.max(.001, Math.sin(u * Math.PI))); });
      this.pb.forEach((b, i) => { b.scale.setScalar(pop(t, tme - .4 + i * .1, .25)); b.position.x = [.45, .35, .25][i] + (this.d.position.x + .1); }); this.cb.scale.setScalar(.55 * pop(t, tme - .1, .35)); this.cb.position.y = 2.0 + Math.sin(t * 2) * .03;
      A.parpadea(this.cb.izq, t + .2, .3); this.cb.duerme('der', 1, t); this.cb.duerme('izq', 0, t); this.cb.vigila(t, 1); this.cb.alarma(t, 0);
      if (t > tdf) c.ev('pop', tdf, .3); if (t > tme) c.ev('ding', tme, .4);
      CAM(lt, .3);
      if (t < tme) etiqueta('COMO LOS DELFINES', [0, 2.6, 1.2], lt - .02, 46, '#ffffff', true);
      else etiqueta('DUERMEN CON MEDIO CEREBRO', [0, 2.6, 1.2], lt - tme, 36, '#ffd75e', true);
      rotulo('Algo parecido a', 'los delfines', lt - .05, RY);
    }
  });

  // ---------- 5 · a la segunda noche ya duermes mejor ----------
  escena('segunda', {
    setup() { this.k = recamara();
      const b = camaYo(-.15, -.3, .85); Object.assign(this, b);
      this.z = P.zzz([.15, 1.25, .9], { color: 0x7b5cff }); this.z.scale.setScalar(.8);
      this.l2 = PM.letrero([.95, 2.0, .7], '2ª NOCHE', { w: .85, h: .32, hilos: false, color: 0xffffff, borde: 0x2ec4a6, tinta: '#13806b' });
      this.cb = PM.cerebroMitades([-.85, 1.95, .6], {}); this.cb.scale.setScalar(.42);
      this.m = maleta([1.05, -.42, .9]); [this.z, this.l2, this.cb].forEach(sombraNo); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('segunda') - .15, tr = c.w('relaja') - .15, tm = c.w('mejor') - .15;
      this.p.boca('feliz'); ojos(this.p, .1); this.pv.sienta(0);
      this.cg.position.y = -.3 + Math.abs(Math.sin(t * 1.6)) * .008;
      this.l2.scale.setScalar(pop(t, ts, .3)); this.l2.rotation.z = Math.sin(t * 3) * .04;
      this.cb.scale.setScalar(.42 * pop(t, .05, .3));
      this.cb.duerme('der', 1, t); this.cb.duerme('izq', ease(cl((t - tr) / .5)), t); this.cb.vigila(t, 1 - ease(cl((t - tr) / .4))); this.cb.alarma(t, 0);
      this.z.update(t, 1);
      if (t > ts) c.ev('pop', ts, .3); if (t > tr) c.ev('whoosh', tr, .4); if (t > tm) c.ev('ding', tm, .4);
      CAM(lt, .3);
      if (t < tm) etiqueta('SE RELAJA', [0, 2.5, 1.2], lt - .02, 52, '#ffffff', true);
      else etiqueta('¡YA DUERMES MEJOR!', [0, 2.5, 1.2], lt - tm, 46, '#9be37a', true);
      rotulo('A la segunda noche', 'ya duermes mejor', lt - .05, RY);
    }
  });

  // ---------- 6 · remate A o B: ¿llevas tu almohada o te aguantas? ----------
  escena('remate', {
    setup() { this.k = recamara();
      this.p = yo([0, -.38, .45], .78);
      this.ls = [[0, 'MI ALMOHADA', 0xffc83d, '#a87400'], [1, 'ME AGUANTO', 0x7b5cff, '#4b2fb0']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.25, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('almohada') - .2, tb = c.w('aguantas') - .15;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Llevas tu almohada', 'o te aguantas?', lt - .05, RY);
    }
  });
  P.cierre();
}
