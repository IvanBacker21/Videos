// Short 9-dic 21:30 (LARGO ~38 s) · CARTULINA CHIBI: "¿Por qué después de una cena pesada te arde el pecho?"
// Entre el esófago y el estómago hay una válvula de músculo (esfínter esofágico inferior) que se cierra para que el ácido no suba;
// comida grasosa, chocolate, alcohol y comer de más la aflojan → reflujo. Sorpresa: no es el corazón; arde el esófago, que no tiene la
// protección del estómago. Mito: la leche la quita (alivio breve; su grasa puede empeorarla). Truco: esperar dos horas antes de acostarse
// y dormir del lado izquierdo. Fuentes: AboutGERD (IFFGD), Cleveland Clinic, Harvard Health, Healthline, Optum.
// Pieza nueva: PM.estomago (corte esófago + estómago con válvula animable, ácido que sube/baja/rebota, esófago que arde y escudo).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-09-2130-agruras-cena.json OUT ../ejemplos/2026-12-09-2130-agruras-cena.js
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

  const cocina = () => { ambiente({ top: 0xfbe6c8, bottom: 0xfbe6c8, fog: 0xfbe6c8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const rayos = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const recamara = () => { ambiente({ top: 0xf6d7b8, bottom: 0xf6d7b8, fog: 0xf6d7b8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cuarto({ noche: true }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const yo = (pos, es, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });

  // llamita de cartulina (ardor) · pegada al pecho del chibi o suelta
  const flama = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s); g.s0 = s;
    PM.pz(F.poly([[0, .24], [.07, .1], [.11, -.03], [.07, -.12], [-.07, -.12], [-.11, -.03], [-.07, .1]]), 0xff6a1f, [0, 0, 0], g, { tinta: .01, papel: .03 });
    PM.det(F.poly([[0, .12], [.05, -.01], [.03, -.08], [-.03, -.08], [-.05, -.01]]), 0xffd84a, [0, -.02, .012], g); sombraNo(g);
    g.vive = (t, k) => { g.scale.set(Math.max(.001, g.s0 * k * (1 + .1 * Math.sin(t * 13))), Math.max(.001, g.s0 * k * (1 + .18 * Math.sin(t * 17))), g.s0); }; return g; };
  // corazón con carita
  const corazon = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(P.blob([[0, -.36], [.3, -.07], [.36, .14], [.24, .29], [.09, .27], [0, .14], [-.09, .27], [-.24, .29], [-.36, .14], [-.3, -.07]]), 0xff4d6a, [0, 0, 0], g, { tinta: .014, papel: .05 });
    PM.det(F.elipse(.07, .045), 0xffb3c1, [-.18, .17, .014], g, -.5);
    g.head = group([0, .02, .016], g); g.head.r0 = 0;
    g.head.ojos = [-1, 1].map(sx => { const e = group([sx * .09, .04, 0], g.head); PM.det(F.elipse(.03, .045), P.INK, [0, 0, 0], e); PM.det(F.circ(.011), 0xffffff, [.008, .016, .004], e); return e; });
    g.head.cejas = [-1, 1].map(sx => { const c = PM.det(F.rect(.06, .014, .007), P.INK, [sx * .09, .12, 0], g.head); c.sx = sx; return c; });
    PM.det(F.arco(.045, .016, Math.PI * 1.15, Math.PI * 1.85), P.INK, [0, -.04, 0], g.head); sombraNo(g); return g; };
  // tamal de cartulina (hoja de maíz con masa) y plato de pozole
  const tamal = (pos, s = 1, rot = 0) => { const g = group(pos); g.scale.setScalar(s); g.rotation.z = rot;
    PM.pz(F.poly([[-.32, .0], [-.2, .1], [.22, .09], [.34, .0], [.22, -.09], [-.2, -.1]]), 0xd9c27a, [0, 0, 0], g, { tinta: .012, papel: .04 });
    PM.det(F.elipse(.17, .065), 0xf7e3a8, [0, 0, .014], g); for (const x of [-.24, .25]) PM.det(F.rect(.012, .1, .004), 0xb89a4e, [x, 0, .014], g); sombraNo(g); return g; };
  const pozole = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(P.blob([[-.42, .08], [.42, .08], [.36, -.12], [.2, -.24], [-.2, -.24], [-.36, -.12]]), 0xc8693a, [0, 0, 0], g, { tinta: .014, papel: .05 });
    PM.det(F.elipse(.4, .07), 0xd9452b, [0, .09, .014], g);
    for (const [x, y] of [[-.2, .1], [-.06, .08], [.1, .11], [.24, .08], [.0, .12]]) PM.det(F.elipse(.04, .025), 0xfffbe8, [x, y, .02], g);
    for (const [x, y] of [[-.12, .13], [.18, .13]]) PM.det(F.elipse(.06, .02), 0x7ccf4a, [x, y, .022], g);
    PM.det(F.rect(.5, .02, .01), 0xffe2a8, [0, -.08, .014], g); sombraNo(g);
    g.vap = [-.15, .05, .2].map((x, i) => { const v = group([x, .22, .02], g); PM.det(P.tubo([[0, 0], [.04, .08], [-.02, .16], [.02, .24]], .022, .016), 0xffffff, [0, 0, 0], v); v.i = i; return v; });
    g.humea = t => g.vap.forEach(v => { const u = (t * .7 + v.i / 3) % 1; v.position.y = .18 + u * .2; v.scale.setScalar(Math.max(.001, Math.sin(u * Math.PI))); }); return g; };
  // íconos que aflojan la válvula
  const gotaGrasa = (pos, s = 1, triste = false) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.poly([[0, .26], [.1, .08], [.15, -.05], [.12, -.15], [0, -.2], [-.12, -.15], [-.15, -.05], [-.1, .08]]), 0xffc83d, [0, 0, 0], g, { tinta: .012, papel: .04 });
    PM.det(F.elipse(.035, .06), 0xfff1b8, [-.06, .02, .014], g, .3);
    g.head = group([0, -.06, .016], g); g.head.ojos = [-1, 1].map(sx => PM.det(F.elipse(.022, .034), P.INK, [sx * .055, .02, 0], g.head));
    PM.det(triste ? F.arco(.035, .014, Math.PI * .15, Math.PI * .85) : F.arco(.035, .014, Math.PI * 1.15, Math.PI * 1.85), P.INK, [0, triste ? -.07 : -.02, 0], g.head); sombraNo(g); return g; };
  const copa = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(P.blob([[-.17, .22], [.17, .22], [.15, .04], [.06, -.06], [-.06, -.06], [-.15, .04]]), 0xeaf6ff, [0, 0, 0], g, { tinta: .012, papel: .04 });
    PM.det(P.blob([[-.14, .1], [.14, .1], [.12, .03], [.05, -.04], [-.05, -.04], [-.12, .03]]), 0xb8233f, [0, 0, .012], g);
    PM.pz(F.rect(.04, .2, .01), 0xeaf6ff, [0, -.15, -.003], g, { tinta: .01, papel: .03 }); PM.pz(F.elipse(.12, .03), 0xeaf6ff, [0, -.25, 0], g, { tinta: .01, papel: .03 }); sombraNo(g); return g; };

  // ---------- 1 · gancho: cena de posada; te arde el pecho como lumbre ----------
  escena('gancho', {
    setup() { this.k = cocina();
      this.p = yo([0, -.55, .45], .78, { boca: 'feliz' });
      this.fl = flama([.2, 1.06, .7], .8, this.p);
      this.mesa = group([0, -.78, 1.0]); PM.pz(F.rect(3.0, .9, .03), 0xd8283c, [0, 0, 0], this.mesa, { tinta: .016, papel: .05 });
      for (let i = 0; i < 9; i++) PM.det(F.rect(.07, .88, .01), 0xffffff, [-1.32 + i * .33, 0, .014], this.mesa);
      PM.det(F.rect(3.0, .08, .01), 0x2ea05a, [0, .42, .016], this.mesa); sombraNo(this.mesa);
      this.ta = [tamal([-.95, -.22, 1.1], .8, .1), tamal([-.85, -.08, 1.08], .8, -.15), tamal([1.0, -.2, 1.1], .75, -.1)];
      this.po = pozole([.62, -.2, 1.15], .8); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('arde') - .1, tl = c.w('lumbre') - .1;
      A.parpadea(this.p, t + .3, .3); respira(this.p, t, -.55);
      // llenito: la panza se infla un poquito y se toca el pecho
      const ki = ease(cl(t / 1.2)); this.p.scale.x = this.p.es * (1 + .05 * ki);
      const br = this.p.brazos[0], kb = ease(cl((t - ta + .1) / .3)); br.rotation.z = br.r0 + 1.45 * kb + Math.sin(t * 6) * .04 * kb;
      this.p.boca(t > ta ? 'apretada' : (t > .9 && t < 1.8 ? 'abierta' : 'feliz')); A.preocupa(this.p, t > ta ? .9 : 0);
      if (t > ta) this.p.position.x = Math.sin(t * 40) * .01 * Math.max(0, 1 - (t - ta));
      this.fl.vive(t, t > ta ? pop(t, ta, .3) * (t > tl ? 1.35 : 1) : 0);
      this.po.humea(t); this.ta.forEach((g, i) => { g.position.y += Math.sin(t * 3 + i) * .0015; });
      if (t > ta) c.ev('whoosh', ta, .4); if (t > tl) c.ev('pop', tl, .3);
      CAM(lt, .4);
      if (t < ta) etiqueta('CENA DE POSADA', [0, 2.45, 1.2], lt - .02, 52, '#ffffff', true);
      else etiqueta('¡ARDE COMO LUMBRE!', [0, 2.45, 1.2], lt - ta, 48, '#ffb36b', true);
      rotulo('¿Por qué te arde el pecho', 'después de cenar?', lt - .05, RY);
    }
  });

  // ---------- 2 · la válvula de músculo que se cierra como puerta ----------
  escena('valvula', {
    setup() { rayos();
      this.e = PM.estomago([-.1, .7, .3], {}); this.e.scale.setScalar(.95); sombraNo(this.e); this.e.valvula(1);
      this.lE = PM.letrero([-.95, 1.55, 1.0], 'ESÓFAGO', { w: .95, h: .3, hilos: false, color: 0xffffff, borde: 0xff9fb6, tinta: '#c2365a' });
      this.lS = PM.letrero([.95, -.05, 1.0], 'ESTÓMAGO', { w: 1.0, h: .3, hilos: false, color: 0xffffff, borde: 0xff9fb6, tinta: '#c2365a' });
      this.lV = PM.letrero([-.92, .98, 1.0], 'VÁLVULA', { w: 1.05, h: .3, hilos: false, color: 0xfff0c8, borde: 0xff5b6e, tinta: '#b8233f' });
      [this.lE, this.lS, this.lV].forEach(sombraNo);
      this.fv = PM.flechaAire([-.36, .98, 1.05], null, 1.0); this.fv.color(0xff5b6e); sombraNo(this.fv); },
    update(lt, c) {
      const t = tw(lt), te = c.w('esófago') - .1, ts = c.w('estómago') - .1, tv = c.w('válvula') - .1, tc = c.w('cierra') - .1, tp = c.w('puerta') - .1, ta = c.w('ácido') - .1;
      A.parpadea(this.e, t + .5, .3); this.e.cara(t > ta ? 'abierta' : 'feliz'); this.e.rotation.z = Math.sin(t * 2) * .012;
      this.lE.scale.setScalar(pop(t, te, .3)); this.lS.scale.setScalar(pop(t, ts, .3)); this.lV.scale.setScalar(pop(t, tv, .3));
      this.fv.scale.setScalar(1.0 * pop(t, tv + .1, .3)); this.fv.position.x = -.36 + .03 * Math.sin(t * 7);
      // abierta → se cierra con clic; luego "abre y cierra" una vez y el ácido rebota abajo
      const k = t < tc ? 1 : (t < tp ? 1 - ease(cl((t - tc) / .25)) : 0);
      this.e.valvula(k); this.e.acido(t, t > ta - .3 ? pop(t, ta - .3, .3) : 0, 'rebota');
      if (t > te) c.ev('pop', te, .3); if (t > ts) c.ev('pop', ts, .3); if (t > tv) c.ev('pop', tv, .3); if (t > tc + .2) c.ev('ding', tc + .2, .4);
      CAM(lt, .3);
      if (t < tv) etiqueta('TU PANZA POR DENTRO', [0, 2.5, 1.2], lt - .02, 46, '#ffffff', true);
      else if (t < ta) etiqueta('¡SE CIERRA COMO PUERTA!', [0, 2.5, 1.2], lt - tv, 40, '#ffd75e', true);
      else etiqueta('EL ÁCIDO NO SUBE', [0, 2.5, 1.2], lt - ta, 48, '#9be37a', true);
      rotulo('Una válvula de músculo', 'cierra el paso', lt - .05, RY);
    }
  });

  // ---------- 3 · grasa, chocolate, alcohol y comer de más la aflojan → el ácido sube ----------
  escena('afloja', {
    setup() { rayos();
      this.e = PM.estomago([.4, .7, .3], {}); this.e.scale.setScalar(.82); sombraNo(this.e);
      this.ic = [gotaGrasa([-.95, 1.85, 1.0], .95), PM.tablillaChocolate([-.95, 1.2, 1.0], { w: .46, h: .36, cols: 3, filas: 2 }), copa([-.95, .55, 1.0], 1.0), pozole([-.95, -.05, 1.0], .75)];
      this.ic.forEach(sombraNo); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('grasosa') - .15, tch = c.w('chocolate') - .15, tal = c.w('alcohol') - .15, tm = c.w('más') - .15, tps = c.w('posadas') - .15, taf = c.w('aflojan') - .1, tr = c.w('regresa') - .3;
      const tt = [tg, tch, tal, tm];
      this.ic.forEach((g, i) => { const s = pop(t, tt[i], .3); g.scale.setScalar(s * (i === 3 ? .75 + .2 * ease(cl((t - tm) / .4)) : (i === 0 ? .95 : 1))); g.rotation.z = Math.sin(t * 3 + i) * .06;
        if (t > tps) g.position.y = [1.85, 1.2, .55, -.05][i] + Math.abs(Math.sin((t - tps) * 9 + i * .8)) * .06 * Math.max(0, 1 - (t - tps) * .8); });
      this.ic[3].humea(t);
      A.parpadea(this.e, t + 1.1, .3);
      const kf = ease(cl((t - taf) / .4)); this.e.valvula(kf * (.75 + .25 * Math.sin(t * 9) * kf));
      this.e.cara(t > tr ? 'abierta' : (t > taf ? 'triste' : 'feliz')); A.preocupa(this.e, t > taf ? .8 : 0);
      this.e.acido(t, t > tr ? pop(t, tr, .3) : (t > taf ? .8 : 0), t > tr ? 'sube' : 'rebota');
      tt.forEach(x => { if (t > x) c.ev('pop', x, .3); }); if (t > taf) c.ev('whoosh', taf, .4); if (t > tr) c.ev('whoosh', tr, .4);
      CAM(lt, .25);
      if (t < tps) etiqueta('LO QUE LA AFLOJA', [0, 2.5, 1.2], lt - .02, 48, '#ffffff', true);
      else if (t < taf) etiqueta('¡COMO EN LAS POSADAS!', [0, 2.5, 1.2], lt - tps, 42, '#ffd75e', true);
      else etiqueta('¡Y EL ÁCIDO SUBE!', [0, 2.5, 1.2], lt - taf, 48, '#9be37a', true);
      if (t < taf) rotulo('Grasa, chocolate, alcohol', 'y comer de más', lt - .05, RY); else rotulo('La válvula se afloja', 'y el ácido se regresa', lt - taf, RY);
    }
  });

  // ---------- 4 · sorpresa: no es el corazón; arde el esófago, que no tiene la protección del estómago ----------
  escena('sorpresa', {
    setup() { rayos();
      this.co = corazon([-.85, 1.2, 1.0], 1.1);
      this.ln = PM.letrero([-.85, .4, 1.05], 'YO NO FUI', { w: .95, h: .32, hilos: false, color: 0xffffff, borde: 0xff4d6a, tinta: '#c21f3d' }); sombraNo(this.ln);
      this.e = PM.estomago([.45, .72, .3], {}); this.e.scale.setScalar(.8); sombraNo(this.e); this.e.valvula(.8);
      this.fa = PM.flechaAire([-.35, 1.35, 1.1], null, 1.2); this.fa.color(0xffd75e); sombraNo(this.fa); },
    update(lt, c) {
      const t = tw(lt), tco = c.w('corazón') - .15, ta = c.w('arde') - .1, tes = c.w('esófago') - .1, tp = c.w('protección') - .15;
      // el corazón niega con la cabeza
      this.co.scale.setScalar(1.1 * pop(t, .02, .35) * (1 + .06 * Math.max(0, Math.sin(t * 8)))); A.parpadea(this.co, t + .6, .3);
      this.co.rotation.z = t > tco && t < tco + 1.4 ? Math.sin((t - tco) * 14) * .14 : Math.sin(t * 2) * .03;
      A.preocupa(this.co, t > tco ? .7 : 0);
      this.ln.scale.setScalar(pop(t, tco, .3)); this.ln.rotation.z = Math.sin(t * 3) * .05;
      this.fa.scale.setScalar(1.2 * pop(t, ta, .3)); this.fa.position.x = -.35 + .04 * Math.sin(t * 7);
      A.parpadea(this.e, t + 1.6, .3);
      this.e.arde(t > ta ? ease(cl((t - ta) / .4)) : 0, t); this.e.acido(t, t > ta ? .9 : 0, 'sube'); this.e.valvula(.8 + .2 * Math.sin(t * 8));
      this.e.escudo(pop(t, tp, .35)); this.e.cara(t > tp ? 'feliz' : 'abierta');
      if (t > tco) c.ev('pop', tco, .3); if (t > ta) c.ev('whoosh', ta, .4); if (t > tp) c.ev('ding', tp, .4);
      CAM(lt, .25);
      if (t < ta) etiqueta('¡NO ES EL CORAZÓN!', [0, 2.5, 1.2], lt - .02, 48, '#ff8a8a', true);
      else if (t < tp) etiqueta('ARDE TU ESÓFAGO', [0, 2.5, 1.2], lt - ta, 50, '#ffb36b', true);
      else etiqueta('EL ESTÓMAGO SÍ TIENE ESCUDO', [0, 2.5, 1.2], lt - tp, 36, '#8fd3ff', true);
      if (t < ta) rotulo('No tiene nada que ver', 'con el corazón', lt - .05, RY); else rotulo('Arde el esófago:', 'no tiene protección', lt - ta, RY);
    }
  });

  // ---------- 5 · mito: la leche te la quita (alivia un ratito, pero su grasa puede empeorarla) ----------
  escena('leche', {
    setup() { this.k = cocina();
      this.p = yo([-.45, -.4, .5], .78);
      this.fl = flama([.2, 1.06, .7], .8, this.p);
      this.tz = PM.taza([0, -.6, .12], this.p.brazos[1], { liquido: 0xffffff, color: 0xffffff, vapor: false }); sombraNo(this.tz);
      this.le = PM.leche([.85, .1, .5], .8); sombraNo(this.le);
      this.mi = PM.letrero([.85, 1.65, 1.1], 'MITO', { w: .9, h: .4, hilos: false, color: 0xffffff, borde: 0xff3b3b, tinta: '#d61f1f' }); sombraNo(this.mi);
      this.gs = [[-1.05, 1.45], [.15, 1.75], [-1.15, .55]].map(([x, y]) => gotaGrasa([x, y, 1.1], .8, true)); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('leche') - .15, tal = c.w('Alivia') - .15, tg = c.w('grasa') - .15, tem = c.w('empeorarla') - .1;
      A.parpadea(this.p, t + 1.0, .3); respira(this.p, t, -.4);
      // toma leche: sube la taza a la boca
      const kt = t > tal - .4 && t < tg ? ease(cl((t - tal + .4) / .35)) : Math.max(0, 1 - ease(cl((t - tg) / .3)));
      const br = this.p.brazos[1]; br.rotation.z = br.r0 + 2.0 * kt + .3 * (1 - kt); this.tz.rotation.z = -br.rotation.z + .4 * kt;
      this.p.boca(t > tg ? 'apretada' : (kt > .5 ? 'feliz' : 'abierta')); A.preocupa(this.p, t > tg ? .9 : (t < tal ? .5 : 0));
      const kf = t < tal ? 1 : (t < tg ? Math.max(.25, 1 - ease(cl((t - tal) / .5)) * .75) : .25 + .95 * ease(cl((t - tg) / .4)));
      this.fl.vive(t, kf);
      this.le.update?.(t, .3); this.le.rotation.z = Math.sin(t * 2.5) * .04;
      this.mi.scale.setScalar(pop(t, .05, .3) * (t < .4 ? 1.3 - .3 * ease(cl(t / .4)) : 1)); this.mi.rotation.z = -.18;
      this.gs.forEach((g, i) => { g.scale.setScalar(.8 * pop(t, tg + i * .15, .3)); g.position.y += Math.sin(t * 4 + i) * .002; g.rotation.z = Math.sin(t * 3 + i) * .08; });
      if (t > .05) c.ev('ding', .05, .4); if (t > tal) c.ev('pop', tal, .3); if (t > tg) c.ev('pop', tg, .3);
      CAM(lt, .25);
      if (t < tal) etiqueta('¿LA LECHE LA QUITA?', [0, 2.5, 1.2], lt - .02, 46, '#ffffff', true);
      else if (t < tg) etiqueta('ALIVIA UN RATITO…', [0, 2.5, 1.2], lt - tal, 48, '#9be37a', true);
      else etiqueta('¡SU GRASA LA EMPEORA!', [0, 2.5, 1.2], lt - tg, 42, '#ffb36b', true);
      if (t < tal) rotulo('Mito: la leche', 'te la quita', lt - .05, RY); else rotulo('Alivia un ratito, pero', 'su grasa la empeora', lt - tal, RY);
    }
  });

  // ---------- 6 · truco: espera dos horas y duerme del lado izquierdo ----------
  escena('truco', {
    setup() { this.k = recamara();
      this.A = group([0, 0, 0]);
      this.p = yo([-.6, -.4, .6], .78); this.A.add(this.p);
      this.d = PM.despertador([.7, 1.05, .6], .45, { h: 9 }, this.A); sombraNo(this.d);
      this.B = group([0, 0, 0]);
      this.cg = group([-.25, -.25, .3], this.B); this.c = PM.cama([0, 0, 0], { color: 0x7b5cff }, this.cg); this.cg.scale.setScalar(.85); this.c.cobija.position.x += .22;
      this.p2 = yo([0, 0, 0], .8, { boca: 'feliz' }); this.pv = PM.acuesta(this.p2, this.c, 0);
      this.e = PM.estomago([.85, 1.55, .5], {}, this.B); this.e.scale.setScalar(.42);
      this.lI = PM.letrero([-.55, 1.55, 1.0], 'LADO IZQUIERDO', { w: 1.35, h: .34, hilos: false, color: 0xffffff, borde: 0x2ec4a6, tinta: '#13806b' }, this.B);
      sombraNo(this.B); this.B.visible = false; },
    update(lt, c) {
      const t = tw(lt), th = c.w('horas') - .2, td = c.w('duerme') - .1, ti = c.w('izquierdo') - .15, tb = c.w('baja') - .15;
      const enA = t < td; this.A.visible = enA; this.B.visible = !enA;
      if (enA) {
        A.parpadea(this.p, t + .4, .3); respira(this.p, t, -.4); this.p.boca(t > th ? 'abierta' : 'feliz');
        for (const i of [0, 1]) { const b = this.p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * (.35 + .1 * Math.sin(t * 4)); }   // brazos en jarra, esperando
        this.p.piernas[1].rotation.z = this.p.piernas[1].r0 + Math.max(0, Math.sin(t * 9)) * .12;                                  // golpecitos con el pie
        this.d.scale.setScalar(pop(t, .03, .35)); this.d.hora(9 + 2 * ease(cl((t - th) / 1.0))); this.d.suena(t, t > th + 1.0 ? 1 : 0);
      } else {
        A.parpadea(this.p2, t + 1.2, .3); this.p2.boca('feliz'); this.p2.head.ojos.forEach(o => o.scale.y = Math.min(o.scale.y, t > tb ? .12 : 1));
        this.cg.position.y = -.25 + Math.abs(Math.sin(t * 2)) * .006;
        this.lI.scale.setScalar(pop(t, ti, .3)); this.lI.rotation.z = Math.sin(t * 3) * .04;
        this.e.scale.setScalar(.42 * pop(t, tb - .5, .35)); A.parpadea(this.e, t + .3, .3); this.e.valvula(t > tb + .9 ? 0 : 1);
        this.e.acido(t, t > tb - .3 ? 1 : 0, 'baja'); this.e.cara('feliz');
      }
      if (t > th) c.ev('pop', th, .3); if (t > th + 1.0) c.ev('ding', th + 1.0, .4); if (t > td) c.ev('whoosh', td, .4); if (t > ti) c.ev('pop', ti, .3); if (t > tb) c.ev('ding', tb, .4);
      CAM(lt, .25);
      if (t < td) etiqueta('ESPERA DOS HORAS', [0, 2.5, 1.2], lt - .02, 48, '#ffffff', true);
      else if (t < tb) etiqueta('DUERME DEL LADO IZQUIERDO', [0, 2.5, 1.2], lt - td, 36, '#9be37a', true);
      else etiqueta('¡EL ÁCIDO BAJA!', [0, 2.5, 1.2], lt - tb, 50, '#9be37a', true);
      if (t < td) rotulo('Espera dos horas', 'antes de acostarte', lt - .05, RY); else rotulo('Duerme del lado', 'izquierdo', lt - td, RY);
    }
  });

  // ---------- 7 · remate A o B: ¿duermes del lado izquierdo o del derecho? ----------
  escena('remate', {
    setup() { this.k = recamara();
      this.p = yo([0, -.38, .45], .78);
      this.ls = [[0, 'IZQUIERDO', 0x2ec4a6, '#13806b'], [1, 'DERECHO', 0x7b5cff, '#4b2fb0']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.2, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('izquierdo') - .2, tb = c.w('derecho') - .15;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Duermes del lado', 'izquierdo o derecho?', lt - .05, RY);
    }
  });
  P.cierre();
}
