// Short 10-dic 13:30 · CARTULINA CHIBI: "¿Por qué en la CDMX el agua hierve sin llegar a cien grados?"
// A ~2,240 m hay menos presión de aire sobre la olla → el agua hierve cerca de 92–93 °C (≈1 °C menos cada 300 m). Por eso frijoles y pasta
// tardan más: el agua burbujea pero está menos caliente. La olla exprés encierra el vapor, sube la presión y el agua vuelve a pasar los 100 °C.
// Fuentes: Meteored, USDA FSIS (cocina en altitud), Billiken.
// Pieza nueva: PM.ollaExpres (tapa que se traba con "clac", válvula que se mece y silba chorritos de vapor, vibra de presión).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-10-1330-agua-hierve-cdmx.json OUT ../ejemplos/2026-12-10-1330-agua-hierve-cdmx.js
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

  // cocina con volcanes y edificios de la CDMX en la ventana
  const cocina = () => { ambiente({ top: 0xfbe6c8, bottom: 0xfbe6c8, fog: 0xfbe6c8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    const v = group([0, k.topY + 1.95, -2.88]);
    PM.det(F.poly([[-.48, -.36], [-.2, .12], [-.12, .1], [.08, -.36]]), 0x8a7bd1, [-.05, 0, 0], v);          // Popo
    PM.det(F.poly([[-.17, .08], [-.12, .1], [-.2, .12], [-.26, .02]]), 0xffffff, [-.05, 0, .002], v);
    PM.det(F.poly([[.0, -.36], [.18, -.02], [.42, .0], [.48, -.36]]), 0xa597e0, [0, 0, -.001], v);              // Izta
    PM.det(F.poly([[.16, -.04], [.18, -.02], [.42, .0], [.44, -.06]]), 0xffffff, [0, 0, .001], v);
    for (const [x, hh, c] of [[-.38, .22, 0x5a6b8c], [-.24, .32, 0x6c7fa3], [-.06, .18, 0x5a6b8c], [.1, .4, 0x4b5a78], [.26, .25, 0x6c7fa3], [.4, .3, 0x5a6b8c]]) {
      const b = PM.det(F.rect(.12, hh, .0), c, [x, -.38 + hh / 2, .004], v);
      for (let j = 0; j < Math.floor(hh / .09); j++) PM.det(F.rect(.03, .03, 0), 0xffe27a, [0, -hh / 2 + .06 + j * .09, .002], b); }
    return k; };
  const afuera = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const yo = (pos, es, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  // termómetro con la rayita roja de 100°
  const termo = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    g.t = PM.termometro([0, 0, 0], { h: 1.0, color: 0xff4d5e, copo: false }, g);
    PM.det(F.rect(.3, .03, .01), 0xff2d3d, [0, .82, .03], g);
    g.l = PM.letrero([.42, .82, .03], '100°', { w: .46, h: .24, hilos: false, color: 0xffffff, borde: 0xff4d5e, tinta: '#d61f2f' }, g); sombraNo(g); return g; };
  // frijol chibi (café, con brillito y carita)
  const frijol = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(P.blob([[-.14, .05], [-.1, .09], [0, .085], [.1, .09], [.14, .05], [.13, -.05], [.06, -.09], [-.06, -.09], [-.13, -.05]]), 0x7a3b22, [0, 0, 0], g, { tinta: .01, papel: .03 });
    PM.det(F.elipse(.04, .015), 0xd99a7a, [-.06, .055, .012], g, .2);
    g.head = group([0, -.005, .014], g); g.head.ojos = [-1, 1].map(sx => PM.det(F.elipse(.016, .024), 0xffffff, [sx * .045, .01, 0], g.head));
    g.zz = PM.det(F.rect(.05, .01, 0), 0xffffff, [0, -.04, 0], g.head);                                                  // boquita aburrida
    g.ri = PM.det(F.arco(.03, .012, Math.PI * 1.15, Math.PI * 1.85), 0xffffff, [0, -.03, 0], g.head); g.ri.visible = false;
    g.feliz = on => { g.zz.visible = !on; g.ri.visible = on; }; sombraNo(g); return g; };

  // ---------- 1 · gancho: el agua hierve, pero el termómetro no llega a 100 ----------
  escena('gancho', {
    setup() { const k = this.k = cocina();
      this.o = PM.ollaTapa([.4, k.topY + .25, -1], { w: 1.4, tapa: 'no' });
      this.te = termo([.68, k.topY + .55, -1.04], 1.1);
      this.p = yo([-.72, -.45, .5], .78); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('México') - .1, th = c.w('hierve') - .1, tc = c.w('cien') - .15;
      A.parpadea(this.p, t + .3, .3); respira(this.p, t, -.45);
      this.o.fuego(1, t); this.o.hierve(t, 1); this.o.vapor(t, .8);
      // la columna sube rápido y se atora antes del 100 (tiembla)
      const kn = .12 + .62 * ease(cl((t - .2) / 2.2)); this.te.t.nivel(kn + (t > 2.4 ? Math.sin(t * 18) * .006 : 0));
      this.te.l.scale.setScalar(pop(t, tc - .2, .3));
      // se rasca la cabeza al oír "cien"
      const br = this.p.brazos[1], kb = ease(cl((t - tc) / .3)); br.rotation.z = br.r0 + 2.5 * kb + Math.sin(t * 16) * .12 * kb;
      A.ladea(this.p, t > tc ? .3 : 0, 1); A.preocupa(this.p, t > tc ? .8 : 0);
      this.p.boca(t > tc ? 'apretada' : (t < tc ? 'abierta' : 'feliz')); if (t < tc) habla(this.p, t);
      if (t > tc) c.ev('pop', tc, .3);
      CAM(lt, .4);
      if (t < tc) etiqueta('AGUA HIRVIENDO', [0, 2.5, 1.2], lt - .02, 50, '#ffffff', true);
      else etiqueta('¡NO LLEGA A 100°!', [0, 2.5, 1.2], lt - tc, 48, '#ff8a8a', true);
      rotulo('¿Por qué en la CDMX', 'no llega a 100°?', lt - .05, RY);
    }
  });

  // ---------- 2 · menos aire empujando arriba: hierve cerca de 93 ----------
  escena('presion', {
    setup() { afuera();
      this.mo = group([.72, -.62, .2]);
      PM.pz(F.poly([[-.78, 0], [-.42, .62], [-.22, .92], [.22, .92], [.42, .62], [.78, 0]]), 0x9b7a5a, [0, 0, 0], this.mo, { tinta: .018, papel: .06 });
      PM.det(F.poly([[-.22, .92], [.22, .92], [.3, .8], [-.3, .8]]), 0x7cbf5a, [0, 0, .02], this.mo);
      this.oA = PM.ollaTapa([-.72, -.2, .3], { w: .62, tapa: 'no' });
      this.oB = PM.ollaTapa([.72, .5, .3], { w: .62, tapa: 'no' });
      this.lA = PM.letrero([-.72, -.47, .9], 'NIVEL DEL MAR', { w: 1.1, h: .26, hilos: false, color: 0xffffff, borde: 0x3d9bff, tinta: '#1e5fb8' });
      this.lB = PM.letrero([.72, -.12, .9], 'CDMX', { w: .75, h: .26, hilos: false, color: 0xffffff, borde: 0xff8a3d, tinta: '#c2551f' });
      this.fA = [0, 1, 2, 3, 4].map(i => { const f = PM.flechaAire([-.72, .55 + i * .36, .5], null, .8); f.rotation.z = -Math.PI / 2; f.color(0x3d9bff); f.i = i; return f; });
      this.fB = [0, 1, 2].map(i => { const f = PM.flechaAire([.72, 1.25 + i * .36, .5], null, .8); f.rotation.z = -Math.PI / 2; f.color(0x3d9bff); f.i = i; return f; });
      this.gA = PM.letrero([-.72, .3, .9], '100°', { w: .5, h: .26, hilos: false, color: 0xffffff, borde: 0xff4d5e, tinta: '#d61f2f' });
      this.gB = PM.letrero([.72, 1.0, .9], '≈93°', { w: .55, h: .26, hilos: false, color: 0xfff0c8, borde: 0xff8a3d, tinta: '#c2551f' });
      [this.lA, this.lB, this.gA, this.gB, this.mo, ...this.fA, ...this.fB].forEach(sombraNo); },
    update(lt, c) {
      const t = tw(lt), tme = c.w('menos') - .15, te = c.w('empujando') - .1, th = c.w('hierve') - .1, tn = c.w('noventa') - .15;
      this.oA.fuego(1, t); this.oB.fuego(1, t);
      this.oB.hierve(t, t > th ? 1 : .25); this.oA.hierve(t, .15);
      this.lA.scale.setScalar(pop(t, .05, .3)); this.lB.scale.setScalar(pop(t, .2, .3));
      // flechas de aire que empujan hacia la olla (se mecen hacia abajo)
      this.fA.forEach(f => { f.scale.setScalar(.8 * pop(t, .3 + f.i * .1, .3)); f.position.y = .55 + f.i * .36 - Math.abs(Math.sin(t * 4 + f.i)) * .04; });
      this.fB.forEach(f => { f.scale.setScalar(.8 * pop(t, tme + f.i * .12, .3) * (t > te ? 1 + .12 * Math.sin(t * 8) : 1)); f.position.y = 1.25 + f.i * .36 - Math.abs(Math.sin(t * 4 + f.i)) * .04; });
      this.gA.scale.setScalar(pop(t, tn - .3, .3)); this.gB.scale.setScalar(pop(t, tn, .3) * (1 + .06 * Math.max(0, Math.sin(t * 6))));
      if (t > tme) c.ev('whoosh', tme, .4); if (t > th) c.ev('pop', th, .3); if (t > tn) c.ev('ding', tn, .4);
      CAM(lt, .2);
      if (t < th) etiqueta('MENOS AIRE EMPUJANDO', [0, 2.5, 1.2], lt - .02, 42, '#ffffff', true);
      else etiqueta('¡HIERVE ANTES!', [0, 2.5, 1.2], lt - th, 50, '#ffd75e', true);
      rotulo('Allá arriba hay', 'menos aire empujando', lt - .05, RY);
    }
  });

  // ---------- 3 · los frijoles tardan más: hierve, pero menos caliente ----------
  escena('frijoles', {
    setup() { const k = this.k = cocina();
      this.o = PM.ollaTapa([.35, k.topY + .25, -1], { w: 1.4, tapa: 'no', color: 0xb5542c });
      const top = this.o.topAgua;
      this.fr = [[-.4, .0], [-.13, .05], [.14, -.01], [.41, .04]].map(([x, y], i) => { const f = frijol([x, top + .05 + y, .06], 1.6, this.o); f.i = i; return f; });
      this.d = PM.despertador([-.95, 1.98, .6], .36, { h: 2 }); sombraNo(this.d);
      this.p = yo([-.85, -.45, .5], .72); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frijoles') - .15, tt = c.w('tardan') - .1, ta = c.w('agua') - .1, tme = c.w('menos') - .15;
      A.parpadea(this.p, t + .8, .3); respira(this.p, t, -.45);
      this.o.fuego(1, t); this.o.hierve(t, 1); this.o.vapor(t, .5);
      // frijoles flotando con los ojos medio cerrados (siguen duros)
      this.fr.forEach(f => { f.scale.setScalar(1.6 * pop(t, tf + f.i * .08, .3)); f.position.y = this.o.topAgua + .05 + Math.sin(t * 3 + f.i * 1.7) * .02; f.rotation.z = Math.sin(t * 2 + f.i) * .15;
        f.head.ojos.forEach(o => o.scale.y = .35 + .1 * Math.sin(t * 2 + f.i)); });
      // el reloj gira rápido: pasan las horas
      this.d.scale.setScalar(pop(t, tt, .3)); this.d.hora(2 + 5 * ease(cl((t - tt) / 2.6))); this.d.suena(t, 0);
      // el chibi espera con los brazos en jarra y golpecitos con el pie
      for (const i of [0, 1]) { const b = this.p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * (.35 + .1 * Math.sin(t * 4)); }
      this.p.piernas[1].rotation.z = this.p.piernas[1].r0 + Math.max(0, Math.sin(t * 9)) * .12;
      A.preocupa(this.p, t > tt ? .7 : 0); this.p.boca(t > tme ? 'apretada' : 'abierta');
      if (t > tf) c.ev('pop', tf, .3); if (t > tt) c.ev('whoosh', tt, .4);
      CAM(lt, .3);
      if (t < tt) {} else if (t < ta) etiqueta('¡TARDAN MÁS!', [0, 2.5, 1.2], lt - tt, 50, '#ffffff', true);
      else etiqueta('HIERVE… PERO MENOS CALIENTE', [0, 2.5, 1.2], lt - ta, 34, '#ffb36b', true);
      rotulo('Por eso los frijoles', 'tardan más', lt - .05, RY);
    }
  });

  // ---------- 4 · la olla exprés encierra el vapor y regresa los grados ----------
  escena('olla', {
    setup() { const k = this.k = cocina();
      this.o = PM.ollaExpres([.3, k.topY + .25, -1], { w: 1.15 });
      this.te = termo([-.75, k.topY + .45, -.6], 1.05);
      this.fr = [[-1.05, -.25], [1.05, -.28], [.0, -.36]].map(([x, y], i) => { const f = frijol([x, y, 1.0], 1.8); f.i = i; f.feliz(true); return f; }); },
    update(lt, c) {
      const t = tw(lt), te = c.w('exprés') - .15, tc = c.w('encierra') - .1, tv = c.w('vapor') - .1, tr = c.w('regresa') - .1, tg = c.w('grados') - .15;
      this.o.fuego(1, t);
      const kc = ease(cl((t - tc) / .5)); this.o.cierra(kc);
      const kv = t > tv ? ease(cl((t - tv) / .3)) : 0; this.o.valvula(t, kv); this.o.tiembla(t, kv * .7);
      this.te.t.nivel(.74 + .2 * ease(cl((t - tr) / 1.0))); this.te.l.scale.setScalar(1);
      // frijoles felices brincan cuando se recupera la temperatura
      this.fr.forEach(f => { const s = pop(t, tg - .1 + f.i * .1, .3); f.scale.setScalar(1.8 * s); A.parpadea(f, t + f.i * .7, .3);
        f.position.y = [-.25, -.28, -.36][f.i] + (t > tg ? Math.abs(Math.sin((t - tg) * 7 + f.i)) * .12 : 0); });
      if (t > tc + .45) c.ev('pop', tc + .45, .3); if (t > tv) c.ev('whoosh', tv, .5); if (t > tg) c.ev('ding', tg, .4);
      CAM(lt, .3);
      if (t < tv) etiqueta('OLLA EXPRÉS', [0, 2.5, 1.2], lt - .02, 52, '#ffffff', true);
      else if (t < tr) etiqueta('¡ENCIERRA EL VAPOR!', [0, 2.5, 1.2], lt - tv, 46, '#8fd3ff', true);
      else etiqueta('¡OTRA VEZ ARRIBA DE 100°!', [0, 2.5, 1.2], lt - tr, 38, '#9be37a', true);
      rotulo('La olla exprés le', 'regresa esos grados', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿olla exprés o de barro? ----------
  escena('remate', {
    setup() { this.k = cocina();
      this.p = yo([0, -.38, .45], .78);
      this.ls = [[0, 'OLLA EXPRÉS', 0x9aa3b5, '#3b4660'], [1, 'OLLA DE BARRO', 0xb5542c, '#8a3a18']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.25, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('exprés') - .2, tb = c.w('barro') - .15;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tus frijoles: olla', 'exprés o de barro?', lt - .05, RY);
    }
  });
  P.cierre();
}
