// Short 17-dic 21:30 (LARGO ~36 s) · CARTULINA CHIBI · ¿Por qué el avión no vuela en línea recta?
// La Tierra es esférica: la ruta más corta entre dos ciudades es un arco de círculo máximo; al aplanar el globo en un mapa todo se deforma
// (sobre todo cerca de los polos) y esa ruta se ve curva hacia el norte. Los Ángeles–Estambul pasa cerca de Groenlandia. Corrientes en chorro:
// vientos de 160 a 320 km/h a 9–12 km de altura, de oeste a este; los vuelos al este las aprovechan y los de regreso las esquivan
// (Nueva York–Londres ~6.5–7 h; Londres–Nueva York ~7.5–8 h). Fuentes: Sciencing, Flightradar24, AeroCorner.
// Pieza nueva: PM.mapaRuta (mapa plano o globo terráqueo de papel con dos ciudades, ruta de puntitos o hilo que se arquea, recta gris,
//   polos que se estiran y avioncito que recorre la ruta).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-17-2130-avion-curva.json OUT ../ejemplos/2026-12-17-2130-avion-curva.js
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
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d6bff;
  const sube = (a, b, t, t0, d = .6) => lerp(a, b, ease(cl((t - t0) / d)));
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });

  // ---- escenarios ----
  const cabina = (o = {}) => { ambiente({ top: 0xeef0f5, bottom: 0xeef0f5, fog: 0xeef0f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.avionCabina(o); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return c; };
  const cielo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // cielo alto (sin suelo): azul con nubes que pasan hacia la izquierda (el avión avanza)
  const cieloAlto = () => { const CI = 0x9fd6f5; ambiente({ top: CI, bottom: CI, fog: CI, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), CI, [0, 2, -3], null, { tinta: false, papel: false }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    const ns = [[-1.2, .3, .7], [.9, .9, .5], [2.4, .1, .8], [-.2, 2.9, .45], [1.8, 2.6, .55], [-2.2, 1.6, .5]].map(([x, y, s], i) => { const n = PM.pz(F.nube(s), 0xffffff, [x, y, -2.4], null, { tinta: .014, papel: .06 }); n.x0 = x; n.v = .25 + (i % 3) * .08; return n; });
    return { update(t, vel = 1) { ns.forEach(n => { n.position.x = ((n.x0 - t * n.v * vel + 3.4) % 6.8 + 6.8) % 6.8 - 3.4; }); } }; };
  // asiento delantero con pantallita en el respaldo (mapa con la ruta)
  const pantallita = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(1.62, 1.45, .2), 0x3d6bff, [0, -.12, -.06], g, { tinta: .016, papel: .05 }); PM.det(F.rect(1.3, .2, .06), 0xffffff, [0, .5, -.04], g);
    PM.pz(F.rect(1.42, .96, .06), 0x2b2f4a, [0, -.12, 0], g, { tinta: .014, papel: false });
    g.m = PM.mapaRuta([0, -.12, .02], { w: 2.5, h: 1.6, estilo: 'puntos' }, g); g.m.scale.setScalar(.52); return g; };
  // cinta de viento (corriente en chorro): tres listones ondulados azules con flechitas que corren a la derecha
  const cinta = (pos, o = {}) => { const g = group(pos), W = o.w ?? 3.4, col = o.color ?? 0x5aa0ff;
    g.ls = [-.13, 0, .13].map((y, i) => { const pts = []; for (let j = 0; j <= 16; j++) pts.push([-W / 2 + j / 16 * W, y + Math.sin(j * .9 + i) * .035]);
      return PM.pz(tubo(pts, .055, .055, false), i === 1 ? col : 0x9cc8ff, [0, 0, i * .004], g, { tinta: .008, papel: .025 }); });
    g.fl = Array.from({ length: 7 }, (_, i) => { const f = PM.pz(F.poly([[-.08, .09], [.07, 0], [-.08, -.09], [-.03, 0]]), 0xffffff, [0, 0, .03], g, { tinta: .008, papel: false }); f.f = i / 7; return f; });
    g.update = (t, vel = 1, k = 1) => { g.scale.set(Math.max(.001, k), Math.max(.001, k), 1);
      g.fl.forEach((f, i) => { const u = ((t * .35 * vel + f.f) % 1 + 1) % 1, x = -W / 2 + u * W; f.position.set(x, (i % 3 - 1) * .13 + Math.sin(u * 14 + i) * .03, .03);
        f.scale.setScalar(Math.max(.001, Math.min(1, (W / 2 - Math.abs(x)) / .3))); }); }; g.update(0, 1, 0); return g; };
  // rayitas de velocidad detrás de un avión
  const rayitas = (par, n = 4) => { const g = group([-.75, 0, -.02], par); g.r = Array.from({ length: n }, (_, i) => PM.det(F.rect(.42, .025, .01), 0xffffff, [0, (i - (n - 1) / 2) * .09, 0], g));
    g.update = (t, k) => { g.visible = k > .02; g.r.forEach((r, i) => { r.position.x = -((t * 3 + i * .37) % 1) * .3; r.scale.x = Math.max(.001, k * (.6 + .4 * Math.sin(t * 9 + i))); }); }; g.update(0, 0); return g; };

  // ---------- 1 · gancho: en el avión, la pantallita muestra la ruta curveada; el prota dibuja una recta que se tacha ----------
  escena('gancho', {
    setup() { this.c = cabina({ ventanas: [-1.3, 1.45] }); this.a = this.c.asiento(-.78);
      this.p = this.a.sienta(prota([0, 0, 0], .62, { boca: 'abierta', mira: 1 }));
      this.sc = pantallita([.58, 1.42, .9], 1); this.x = PM.marca([.58, 1.35, 1.0], false, .7); },
    update(lt, c) {
      const t = tw(lt), p = this.p, m = this.sc.m, tl = c.w('recta') - .45, tp = c.w('pantallita') - .2, tc = c.w('curveada') - .2;
      this.c.update(t); A.parpadea(p, t, .6); p.position.y = .18 + Math.abs(Math.sin(t * 2.6)) * .015;
      m.pines(pop(t, .05, .3)); m.vuela(t > tp ? cl((t - tp) / 1.6) * .5 + .02 : -1);
      // el dedo traza la recta
      const kr = cl((t - tl) / .6); m.recta(kr); const br = p.brazos[1];
      br.rotation.z = br.r0 + lerp(.2, 1.45, ease(cl((t - tl + .35) / .35))) - (t > tc + .5 ? sube(0, 1.1, t, tc + .5, .4) : 0) + Math.sin(kr * Math.PI) * .12;
      p.brazos[0].rotation.z = p.brazos[0].r0 - .15;
      if (t > tl) c.ev('whoosh', tl, .4);
      // la ruta real sale curveada (puntitos) y la recta se tacha
      m.ruta(cl((t - tp) / .8), 1); if (t > tp) c.ev('pop', tp, .5);
      this.x.scale.setScalar(.7 * pop(t, tc, .3)); if (t > tc) c.ev('impact', tc, .5);
      A.ladea(p, t > tp ? .3 + .05 * Math.sin(t * 3) : 0, 1); A.preocupa(p, t > tc ? .5 : 0);
      p.boca(t > tc ? 'abierta' : (t < tl ? 'abierta' : 'feliz')); if (t < tl) habla(p, t);
      cam([0, 1.2, lerp(10.8, 10.2, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué el avión no vuela', 'en línea recta?', lt - .05, RY);
    }
  });

  // ---------- 2 · mapa: la Tierra-pelota se aplana en un mapa y el norte se estira (Groenlandia se infla) ----------
  escena('mapa', {
    setup() { cielo(); this.p = prota([-1.0, .02, .5], .5, { mira: 1 });
      this.ti = PM.tierra([.28, 1.55, .3], .62); this.m = PM.mapaRuta([.28, 1.6, .3], { w: 2.4, h: 1.5 }); this.m.scale.setScalar(.001);
      this.cu = cartel([.12, 2.42, .7], 'CULPA DEL MAPA', RO, '#a02a20', 1.6, .36); this.es = cartel([.28, .62, .7], 'SE ESTIRA', AM, '#8a5a00', 1.2, .36);
      this.fl = [-1, 1].map(s => { const f = PM.flechaAire([.28 + s * .2, 2.36, .75], null, .5); f.rotation.z = Math.PI / 2; return f; }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tm = c.w('mapa') - .2, tt = c.w('Tierra') - .15, tpe = c.w('pelota') - .15, ta = c.w('aplanarla') - .15, te = c.w('estira') - .25;
      this.cu.scale.setScalar(pop(t, tm, .3) * (t < ta ? 1 : .001)); if (t > tm) c.ev('ding', tm, .5);
      // la pelota rebota y luego se aplasta
      const ka = ease(cl((t - ta) / .4)), plano = t > ta + .4;
      this.ti.visible = !plano; this.ti.scale.set(pop(t, tt, .35) * (1 + ka * 1.1), pop(t, tt, .35) * (1 - ka * .85), 1);
      this.ti.position.y = 1.55 + (t > tpe && t < ta ? Math.abs(Math.sin((t - tpe) * 7)) * .12 : 0); this.ti.rotation.z = t < ta ? Math.sin(t * 2) * .08 : 0;
      if (t > tt) c.ev('pop', tt, .5); if (t > ta) c.ev('whoosh', ta, .5);
      this.m.scale.set(plano ? .9 * pop(t, ta + .4, .3) : .001, plano ? .9 * pop(t, ta + .4, .3) : .001, 1);
      const ke = ease(cl((t - te) / .7)); this.m.estira(ke + Math.sin(t * 6) * .03 * ke);
      this.fl.forEach((f, i) => { f.scale.setScalar(.5 * pop(t, te + .1, .3)); f.position.y = 2.36 + Math.sin(t * 6 + i) * .03; f.position.x = .28 + (i ? 1 : -1) * (.2 + .35 * ke); f.rotation.z = (i ? 0 : Math.PI); });
      this.es.scale.setScalar(pop(t, te, .35)); this.es.rotation.z = Math.sin(t * 2.4) * .03; if (t > te) c.ev('ding', te, .5);
      A.parpadea(p, t, .9); respira(p, t); A.ladea(p, .2, 1); p.boca(t > te ? 'abierta' : 'feliz'); if (t < tt) habla(p, t);
      A.preocupa(p, t > te ? .4 : 0); const br = p.brazos[1]; br.rotation.z = br.r0 + (t > tt ? 1.25 + Math.sin(t * 4) * .06 : .2);
      p.brazos[0].rotation.z = p.brazos[0].r0 - (t > te ? .9 + Math.sin(t * 7) * .1 : .15);
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4)))], [0, 1.2, 0], 34);
      rotulo('La Tierra es una pelota:', 'al aplanarla se estira', lt - .05, RY);
    }
  });

  // ---------- 3 · hilo: hilo tenso en el globo entre dos ciudades → se curva al norte = MÁS CORTA; en el mapa se ve curvo ----------
  escena('hilo', {
    setup() { cielo(); this.A1 = group([0, 0, 0]);
      this.g = PM.mapaRuta([.25, 1.5, .3], { globo: true, r: .92, estilo: 'hilo', color: 0xe8283c }, this.A1);
      this.p = prota([-1.05, .02, .55], .5, { mira: 1 }); this.A1.add(this.p);
      this.n = group([.25, 2.5, .7], this.A1); PM.pz(F.poly([[-.1, -.05], [0, .14], [.1, -.05]]), RO, [0, 0, 0], this.n, { tinta: .01, papel: .03 }); cartel([0, -.2, 0], 'NORTE', RO, '#a02a20', .75, .26, this.n);
      this.B = group([0, 0, 0]); this.B.visible = false;
      this.m = PM.mapaRuta([0, 1.5, .3], { w: 2.5, h: 1.55, estilo: 'hilo', color: 0xe8283c, arco: .55 }, this.B);
      this.lc = cartel([-.1, 2.47, .8], 'MÁS CORTA', VE, '#13705e', 1.3, .36); this.ok = PM.marca([.8, 2.47, .85], true, .55); },
    update(lt, c) {
      const t = tw(lt), p = this.p, th = c.w('hilo') - .2, tci = c.w('ciudades') - .25, tcu = c.w('curva') - .2, tn = c.w('norte') - .2, te = c.w('corta') + .45, tco = c.w('corta') - .25, B = t > te;
      this.A1.visible = !B; this.B.visible = B;
      if (!B) { const g = this.g; g.scale.setScalar(pop(t, .02, .35)); if (t > .02) c.ev('pop', .02, .4);
        g.pines(pop(t, tci, .3)); if (t > tci) c.ev('pop', tci, .4);
        // el hilo se estira recto y luego se "acomoda" al norte (lo más corto sobre la pelota)
        g.ruta(cl((t - tci - .3) / .5), sube(0, 1, t, tcu, .6)); if (t > tcu) c.ev('whoosh', tcu, .5);
        this.n.scale.setScalar(pop(t, tn, .3) * (t < tco ? 1 : .001)); this.n.position.y = 2.5 + Math.sin(t * 5) * .03; if (t > tn) c.ev('ding', tn, .4);
        A.parpadea(p, t, .4); respira(p, t); p.boca(t > tcu ? 'abierta' : 'feliz'); if (t < th + .6) habla(p, t); A.ladea(p, t > tcu ? .25 : 0, 1);
        const br = p.brazos[1]; br.rotation.z = br.r0 + (t > th ? 1.3 + Math.sin(t * 4) * .07 : .2); p.brazos[0].rotation.z = p.brazos[0].r0 - .15;
        cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4)))], [0, 1.2, 0], 34);
      } else { const m = this.m; m.scale.setScalar(pop(t, te, .3)); m.pines(1); if (t > te) c.ev('whoosh', te, .4);
        m.recta(1); m.ruta(1, 1); m.vuela(cl((t - te - .2) / 1.3)); if (t > te + .2) c.ev('whoosh', te + .3, .5);
        cam([0, 1.2, 10.2], [0, 1.2, 0], 34);
      }
      this.lc.scale.setScalar(pop(t, tco, .35)); this.lc.rotation.z = Math.sin(t * 2.4) * .03; this.ok.scale.setScalar(.55 * pop(t, tco + .12, .3)); if (t > tco) c.ev('ding', tco, .5);
      rotulo(B ? 'En el mapa plano,' : 'Un hilo en el globo', B ? 'la más corta se ve curva' : 'se va hacia el norte', B ? lt - te : lt - .05, RY);
    }
  });

  // ---------- 4 · groenlandia: ruta Los Ángeles → Estambul pasa sobre Groenlandia; luego la cara pegada a la ventanilla ----------
  escena('groenlandia', {
    setup() { this.A1 = group([0, 0, 0]); cielo();
      this.m = PM.mapaRuta([0, 1.45, .3], { w: 2.6, h: 1.65, a: [-1.0, -.12], b: [.42, -.02], arco: .75, groen: [-.34, .5] }, this.A1); this.m.estira(.6);
      this.la = cartel([-.92, .38, .7], 'LOS ÁNGELES', AZ, '#1d3fa0', 1.05, .28, this.A1); this.es = cartel([.62, .38, .7], 'ESTAMBUL', RO, '#a02a20', .9, .28, this.A1);
      this.B = group([0, 0, 0]); this.B.visible = false;
      PM.pz(F.rect(9, 9, 0), 0xeef0f5, [0, 3.2, -1.4], this.B, { tinta: false, papel: false }); PM.pz(F.rect(9, 3, 0), 0x9fb0dc, [0, -1.3, -1.3], this.B, { tinta: false, papel: false });
      PM.det(F.rect(9, .05, 0), 0xd5dae4, [0, 2.75, -1.39], this.B); PM.det(F.rect(9, .05, 0), 0xd5dae4, [0, .4, -1.39], this.B);
      // ventanilla gigante con hielo blanco abajo
      this.v = group([.68, 1.45, .2], this.B); const VW = .85, VH = 1.2;
      PM.pz(F.rect(VW + .3, VH + .3, .45), 0xd9dee8, [0, 0, 0], this.v, { tinta: .016, papel: .05 });
      PM.pz(F.rect(VW, VH, .4), 0x8fd3ff, [0, 0, .016], this.v, { tinta: .012, papel: false });
      this.hi = group([0, 0, .03], this.v); this.hi.ps = [];
      for (let i = 0; i < 6; i++) { const q = group([0, 0, 0], this.hi); PM.pz(F.poly([[-.24, 0], [-.05, .26 + (i % 3) * .06], [.06, .14], [.18, .3 - (i % 2) * .08], [.3, 0]]), 0xffffff, [0, 0, 0], q, { tinta: .008, papel: false });
        PM.det(F.poly([[.06, .14], [.18, .3 - (i % 2) * .08], [.3, 0], [.12, 0]]), 0xd5ecff, [0, 0, .006], q); q.f = i / 6; this.hi.ps.push(q); }
      PM.det(F.rect(VW - .04, .28, .01), 0xf4fbff, [0, -VH / 2 + .14, .025], this.v);
      PM.det(F.rect(VW - .02, .18, .08), 0xc9ced8, [0, VH / 2 - .1, .05], this.v);
      this.v.VW = VW; this.v.VH = VH;
      this.p = prota([-.42, .02, .55], .66, { mira: 1 }); this.B.add(this.p);
      this.L = cartel([0, 2.42, .8], '¡GROENLANDIA!', 0x8fd3ff, '#1d5f9a', 1.6, .38, this.B);
      this.st = [[.05, 2.08], [-1.05, 1.95], [-1.1, 1.05]].map(([x, y]) => PM.pz(F.estrella(4, .1, .035), AM, [x, y, .85], this.B, { tinta: .01, papel: false })); },
    update(lt, c) {
      const t = tw(lt), tla = c.w('Ángeles') - .3, tes = c.w('Estambul') - .2, tg = c.w('Groenlandia') - .25, B = t > tg;
      this.A1.visible = !B; this.B.visible = B;
      if (!B) { const m = this.m; m.scale.setScalar(pop(t, .02, .3)); m.pines(pop(t, tla, .3));
        this.la.scale.setScalar(pop(t, tla, .3)); this.es.scale.setScalar(pop(t, tes, .3)); if (t > tla) c.ev('pop', tla, .4); if (t > tes) c.ev('pop', tes, .4);
        const u = cl((t - tla) / Math.max(.5, tg - tla)); m.ruta(u, 1); m.vuela(u); m.groen.scale.setScalar(1.96 * (1 + (u > .35 ? .12 * Math.sin(t * 9) : 0)));
        if (t > tla) c.ev('whoosh', tla + .1, .5);
        cam([0, 1.2, 10.3], [0, 1.2, 0], 34);
      } else { const p = this.p, v = this.v, k = ease(cl((t - tg) / .35));
        this.hi.ps.forEach(q => { const u = ((t * .28 + q.f) % 1), x = (.5 - u) * (v.VW + .2); q.position.set(x, -v.VH / 2 + .12, 0); q.scale.setScalar(Math.max(.001, Math.min(1, (v.VW / 2 - .1 - Math.abs(x)) / .15))); });
        // se acerca y pega la cara a la ventanilla
        p.position.x = lerp(-.7, -.36, k); p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015; A.ladea(p, .3 * k, 1); A.parpadea(p, t, .3);
        p.boca('abierta'); p.brazos.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (i ? 1.5 + Math.sin(t * 6) * .06 : .9 + Math.sin(t * 6 + 1) * .08));
        this.L.scale.setScalar(pop(t, tg + .05, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tg) c.ev('ding', tg + .05, .6);
        this.st.forEach((e, i) => { e.scale.setScalar(pop(t, tg + .2 + i * .1, .3) * (1 + .2 * Math.sin(t * 8 + i))); e.rotation.z = t * 2; });
        cam([0, 1.2, lerp(10.2, 9.9, ease(cl((t - tg) / 2)))], [0, 1.2, 0], 34);
      }
      rotulo(B ? '¡Puedes ver Groenlandia' : 'Los Ángeles → Estambul', B ? 'por la ventanilla!' : 'pasa por el norte', B ? lt - tg : lt - .05, RY);
    }
  });

  // ---------- 5 · viento: arriba soplan corrientes en chorro hacia el este; el avión se sube a la cinta y acelera ----------
  escena('viento', {
    setup() { this.s = cieloAlto(); this.ci = cinta([0, 1.95, .3], { w: 3.4 });
      this.av = PM.estelaAvion([-.6, .85, .5], { cara: true, escala: .95, n: 2 }); this.ra = rayitas(this.av.avion);
      this.L = cartel([0, 2.44, .75], 'CORRIENTE EN CHORRO', AZ, '#1d3fa0', 2.0, .34); this.e = cartel([.95, 1.42, .75], 'ESTE →', VE, '#13705e', .85, .3);
      this.ow = cartel([-.95, 1.42, .75], 'OESTE', 0x8a96b0, '#3a4660', .8, .28);
      this.p = prota([-.95, -.62, .6], .46, { mira: 1 }); this.nu = PM.pz(F.nube(.62), 0xffffff, [-.95, -.6, .55], null, { tinta: .014, papel: .05 }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ts = c.w('secreto') - .2, tch = c.w('chorro') - .25, tr = c.w('rapidísimos') - .2, te = c.w('este') - .25;
      const kc = ease(cl((t - tch + .4) / .5)), sb = ease(cl((t - tr) / .6));
      this.s.update(t, 1 + sb * 1.5); this.ci.update(t, 1 + sb * 1.8, kc); if (t > tch - .4) c.ev('whoosh', tch - .4, .6);
      this.L.scale.setScalar(pop(t, tch, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tch) c.ev('ding', tch, .5);
      // el avión sube a la cinta y sale disparado a la derecha
      const av = this.av, x = -.6 + (t > tr ? (t - tr) * (t - tr) * .9 : Math.sin(t * 1.4) * .05);
      av.position.set(x > 2.2 ? -2.2 + (x - 2.2) % .001 : x, lerp(.85, 1.95, sb) + Math.sin(t * 3) * .03, .5); av.rotation.z = Math.sin(Math.PI * cl((t - tr) / .6)) * .25;
      av.visible = x < 2.2; av.update(t, 0); this.ra.update(t, sb); A.parpadea(av, t, .7); if (t > tr) c.ev('whoosh', tr + .2, .6);
      this.e.scale.setScalar(pop(t, te, .3)); this.ow.scale.setScalar(pop(t, te + .1, .3)); this.e.position.x = .95 + Math.sin(t * 6) * .03; if (t > te) c.ev('pop', te, .5);
      this.nu.position.y = -.6 + Math.sin(t * 1.5) * .03; p.position.y = -.42 + Math.sin(t * 1.5) * .03;
      A.parpadea(p, t, 1.4); p.boca(t > ts && t < ts + .8 ? 'abierta' : (t > tr ? 'abierta' : 'feliz')); if (t < tch) habla(p, t);
      const br = p.brazos[1]; br.rotation.z = br.r0 + (t > ts ? 2.2 + Math.sin(t * 5) * .08 : .25); p.brazos[0].rotation.z = p.brazos[0].r0 - (t < ts + .6 && t > ts ? .9 : .15);
      A.ladea(p, t > ts ? .2 : 0, 1);
      cam([0, 1.2, 10.3], [0, 1.2, 0], 34);
      rotulo('Arriba soplan vientos', 'rapidísimos al este', lt - .05, RY);
    }
  });

  // ---------- 6 · regreso: el de ida se sube al viento; el de regreso lo esquiva por abajo; reloj +1 HORA ----------
  escena('regreso', {
    setup() { this.s = cieloAlto(); this.ci = cinta([0, 2.0, .3], { w: 3.4 });
      this.a1 = PM.estelaAvion([-1.8, 2.0, .5], { cara: true, escala: .7, n: 2, color: VE }); this.r1 = rayitas(this.a1.avion);
      this.a2 = PM.estelaAvion([1.8, 1.1, .5], { cara: true, escala: .7, n: 2, color: RO }); this.a2.scale.x = -.7;
      this.l1 = cartel([0, 2.47, .75], 'IDA: CON EL VIENTO', VE, '#13705e', 1.9, .3); this.l2 = cartel([0, .55, .75], 'REGRESO: LO ESQUIVA', RO, '#a02a20', 2.0, .3);
      this.re = P.relojPapel([-.5, .62, .7], { r: .36, color: AM, h: 7 }); this.mas = cartel([.42, .64, .8], '+1 HORA', RO, '#a02a20', 1.0, .4);
      this.p = prota([1.0, -.62, .6], .44, { mira: -1 }); this.nu = PM.pz(F.nube(.6), 0xffffff, [1.0, -.6, .55], null, { tinta: .014, papel: .05 }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ti = c.w('este') - .25, tre = c.w('regreso') - .25, tq = c.w('esquivan') - .25, tv = c.w('vuelta') - .25, th = c.w('hora') - .25;
      this.s.update(t, .6); this.ci.update(t, 2.2, 1);
      // ida: a toda velocidad por la cinta
      const u1 = cl((t - ti + .2) / 1.6); this.a1.position.set(lerp(-1.9, 2.1, ease(u1)), 2.0 + Math.sin(t * 4) * .03, .5); this.a1.update(t, 0); this.r1.update(t, u1 > 0 && u1 < 1 ? 1 : 0); A.parpadea(this.a1, t, .3);
      this.l1.scale.setScalar(pop(t, ti, .3) * (t < tv ? 1 : .001)); if (t > ti) c.ev('whoosh', ti, .6);
      // regreso: va contra el viento, baja para esquivarlo y avanza despacio
      const u2 = cl((t - tre) / 3.2), y2 = 1.62 - Math.sin(u2 * Math.PI) * .45;
      this.a2.position.set(lerp(1.9, -1.9, u2), y2 + Math.sin(t * 3) * .02, .5); this.a2.rotation.z = Math.cos(u2 * Math.PI) * -.25 * (u2 > 0 && u2 < 1 ? 1 : 0); this.a2.update(t, 0); A.parpadea(this.a2, t, 1.1);
      this.l2.scale.setScalar(pop(t, tq, .3) * (t < tv ? 1 : .001)); if (t > tq) c.ev('pop', tq, .5);
      // reloj que corre y suma una hora
      this.re.scale.setScalar(pop(t, tv, .35)); this.re.hora(7 + cl((t - tv) / 1.4) * 1); if (t > tv) c.ev('click', tv + .1, .4);
      this.mas.scale.setScalar(pop(t, th, .35)); this.mas.rotation.z = Math.sin(t * 3) * .04; if (t > th) c.ev('impact', th, .6);
      this.nu.position.y = -.6 + Math.sin(t * 1.5 + 1) * .03; p.position.y = -.42 + Math.sin(t * 1.5 + 1) * .03; A.parpadea(p, t, .8);
      p.boca(t > th ? 'abierta' : 'feliz'); A.preocupa(p, t > th ? .6 : 0); A.ladea(p, t > tq ? .25 : 0, -1);
      const br = p.brazos[0]; br.rotation.z = br.r0 - (t > ti ? 1.3 + Math.sin(t * 4) * .06 : .2); p.brazos[1].rotation.z = p.brazos[1].r0 + (t > th ? 1.0 + Math.sin(t * 8) * .1 : .15);
      cam([0, 1.2, 10.3], [0, 1.2, 0], 34);
      rotulo(t > tv ? 'La vuelta puede tardar' : 'Ida con el viento,', t > tv ? 'una hora más' : 'regreso esquivándolo', t > tv ? lt - tv : lt - .05, RY);
    }
  });

  // ---------- 7 · remate: ¿el mapita o dormido? ----------
  escena('remate', {
    setup() { this.c = cabina({ ventanas: [-1.3, 1.45] }); this.p = prota([.05, .02, .45], .7);
      this.ls = [[0, 'EL MAPITA', AZ, '#1d3fa0'], [1, 'DORMIDO', 0x7b5cff, '#4a2ab0']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; });
    },
    update(lt, c) {
      const t = tw(lt), ta = c.w('mapita') - .2, tb = c.w('dormido') - .2;
      this.c.update(t); A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      this.p.piernas.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (.1 + .06 * Math.sin(t * 3)));
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .35 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿El mapita', 'o dormido?', lt - .05, RY);
    }
  });
  P.cierre();
}
