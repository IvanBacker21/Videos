// Short 2-dic 21:30 (LARGO ~37 s) · CARTULINA CHIBI · ¿Por qué no te acuerdas de nada de cuando eras bebé?
// Amnesia infantil: casi nadie recuerda antes de los tres años. Yale (Science, 2025) escaneó a 26 bebés con resonancia: el hipocampo SÍ guarda
// recuerdos; lo que falla sería recuperarlos después. Segundo dato: ~4 de cada 10 personas dicen recordar algo de bebés, probablemente ficticio
// (Akhtar, Conway y col., Psychological Science, 2018). Fuentes: Yale News, NPR, APS, City University of London.
// Piezas nuevas: PM.bebe (bebé chibi), PM.album (álbum de fotos que se hojea) y PM.hipocampo (caballito que se ilumina sobre PM.cerebro).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-02-2130-recuerdos-bebe.json OUT ../ejemplos/2026-12-02-2130-recuerdos-bebe.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, CIELO = 0xbfe3f5;
  const cuarto = (o = {}) => { const par = o.pared ?? PARED; ambiente({ top: par, bottom: par, fog: par, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const diorama = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const transp = (g, op) => { const m = g.children[0].material = g.children[0].material.clone(); m.transparent = true; m.opacity = op; m.depthWrite = false; return g; };
  const rasca = (p, t, k) => { p.brazos[1].rotation.z = p.brazos[1].r0 + lerp(.15, 2.6, k) + Math.sin(t * 14) * .08 * k; p.brazos[1].position.z = k > .3 ? .16 : -.012; };
  // biberón y mochila de cartulina (iconos chicos)
  const biberon = (pos, s, par) => { const g = group(pos, par); g.scale.setScalar(s);
    PM.pz(F.rect(.22, .34, .06), 0xffffff, [0, 0, 0], g, { tinta: .012, papel: .04 }); PM.det(F.rect(.16, .14, .03), 0xfff2b0, [0, -.07, .016], g);
    PM.pz(F.rect(.26, .08, .03), 0x7fd1ff, [0, .2, .01], g, { tinta: .01, papel: false }); PM.pz(F.elipse(.06, .08), 0xffc83d, [0, .29, .005], g, { tinta: .01, papel: false });
    for (const y of [-.02, .06]) PM.det(F.rect(.08, .015, .01), 0x7fd1ff, [-.04, y, .02], g); return g; };
  const mochila = (pos, s, par) => { const g = group(pos, par); g.scale.setScalar(s);
    PM.pz(F.arco(.1, .035, 0, Math.PI), 0xb8692e, [0, .17, -.01], g, { tinta: .008, papel: false });
    PM.pz(F.rect(.36, .4, .08), 0xff6b5b, [0, 0, 0], g, { tinta: .012, papel: .04 }); PM.pz(F.rect(.36, .16, .06), 0xe0503f, [0, .1, .012], g, { tinta: .01, papel: false });
    PM.pz(F.rect(.2, .12, .03), 0xffc83d, [0, -.1, .014], g, { tinta: .008, papel: false }); return g; };
  // foto de bebé (marco blanco + bebé chibi)
  const fotoBebe = (pos, w, par, ropa) => { const f = group(pos, par);
    PM.pz(F.rect(w, w * 1.15, .02), 0xffffff, [0, 0, 0], f, { tinta: .012, papel: .04 }); PM.pz(F.rect(w * .84, w * .9, .01), 0xffe7a8, [0, .05 * w, .012], f, { tinta: false, papel: false });
    f.b = PM.bebe([0, -.38 * w, .02], { escala: .36 * w, ropa: ropa ?? 0xffc4d8 }); f.add(f.b); f.b.position.set(0, -.36 * w, .03); return f; };

  // ---------- 1 · gancho: mira su álbum, ve una foto de bebé… y no se acuerda de nada ----------
  escena('gancho', {
    setup() { cuarto();
      this.p = PM.chibi([.72, -.35, .6], { logo: true, boca: 'abierta', mira: -1, escala: .82 });
      this.al = PM.album([-.5, 1.05, .95], { w: 1.55, h: 1.0, fondo: 0xffe7a8 }); this.al.rotation.z = .05;
      const [fi, fd] = this.al.fotos;
      this.b = PM.bebe([0, -.27, .01], { escala: .22, mira: 0 }); fi.add(this.b); this.b.position.set(0, -.27, .01);
      // foto derecha: pastel de un año con su velita
      const pa = group([0, -.12, .01], fd); PM.pz(F.rect(.4, .18, .04), 0xff9eb5, [0, 0, 0], pa, { tinta: .01, papel: .03 }); PM.pz(F.rect(.44, .06, .03), 0xffffff, [0, .09, .01], pa, { tinta: .008, papel: false });
      PM.pz(F.rect(.035, .14, .01), 0x7fd1ff, [0, .19, .005], pa, { tinta: .006, papel: false }); this.flama = PM.pz(F.gota ? F.elipse(.03, .05) : F.circ(.03), 0xffc83d, [0, .29, .01], pa, { tinta: .006, papel: false });
      this.q = PM.pregunta([.72, 2.2, 1.0], 1.15); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nada') - .05, tb = c.w('bebé') - .1;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.35); A.parpadea(this.b, t + .4, .7);
      this.al.hojea(ease(cl((t - .15) / .7))); this.al.position.y = 1.05 + Math.sin(t * 2) * .02; this.flama.scale.set(1 + Math.sin(t * 15) * .15, 1 + Math.sin(t * 11) * .2, 1);
      // sostiene el álbum con la mano izquierda y se rasca la cabeza con la derecha
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - 1.25 - Math.sin(t * 2) * .04;
      const kr = ease(cl((t - tn) / .3)); rasca(this.p, t, kr);
      A.ladea(this.p, .22 * kr, 1); A.preocupa(this.p, kr * .8); this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      this.q.scale.setScalar(1.15 * pop(t, tb, .4)); this.q.rotation.z = Math.sin(t * 3) * .12;
      if (t > .2) c.ev('whoosh', .2, .4); if (t > tb) c.ev('pop', tb, .5);
      CAM(lt, .4);
      rotulo('¿No te acuerdas de', 'cuando eras bebé?', lt - .05, RY);
    }
  });

  // ---------- 2 · línea del tiempo: antes de los tres años, todo borroso (amnesia infantil) ----------
  escena('amnesia', {
    setup() { diorama();
      const X = i => -1.2 + i * .48, Y = .3, Z = .85;
      this.lin = group([0, 0, 0]);
      PM.pz(F.rect(2.6, .12, .05), 0xffffff, [0, Y, Z], this.lin, { tinta: .014, papel: .04 });
      this.nums = [0, 1, 2, 3, 4, 5].map(i => { PM.det(F.rect(.04, .2, .01), 0x2b2f4a, [X(i), Y, Z + .03], this.lin);
        return PM.letrero([X(i), Y - .27, Z + .02], i + '', { w: .3, h: .28, hilos: false, color: 0xffffff, borde: i === 3 ? 0xff6b5b : 0x3d9bff, tinta: i === 3 ? '#c0392b' : '#2b5fd6' }); });
      this.anos = PM.letrero([0, Y - .62, Z + .02], 'AÑOS', { w: .7, h: .26, hilos: false, color: 0xfff6e0, borde: 0xffc83d, tinta: '#b8692e' });
      this.b = PM.bebe([X(.9), Y + .07, Z - .1], { escala: .42, chupon: true });
      this.n = PM.chibi([X(3.9), Y + .07, Z - .1], { escala: .5, ropa: 0x2ec4a6, boca: 'feliz', mira: -1, colPelo: 0x5a3a22 });
      // recuerdos: fotitos de colores encima de los años 3, 4 y 5; grises con "?" antes
      this.rec = [0, 1, 2, 3, 4, 5].map(i => { const g = group([X(i), 1.95 + (i % 2) * .22, Z]);
        const col = i < 3 ? 0xc9c3b8 : [0xff6b5b, 0xffc83d, 0x7b5cff][i - 3];
        PM.pz(F.rect(.34, .38, .03), 0xffffff, [0, 0, 0], g, { tinta: .012, papel: .04 }); PM.pz(F.rect(.27, .24, .01), col, [0, .04, .012], g, { tinta: false, papel: false });
        if (i >= 3) PM.det(F.circ(.05), 0xffffff, [.05, .07, .02], g); else PM.pregunta([0, .04, .03], .45, 0x8a8595, g); g.rotation.z = (i - 2.5) * .06; return g; });
      this.niebla = transp(PM.det(F.rect(1.45, 2.4, .01), 0xe4e7ee, [-.72, 1.15, 1.3]), 0); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('recuerdos') - .1, ta = c.w('antes') - .1, t3 = c.w('tres') - .05, tm = c.w('amnesia') - .1;
      A.parpadea(this.b, t + .6, .4); A.parpadea(this.n, t + 1.4, .3); respira(this.b, t, .37, 1); respira(this.n, t, .37);
      this.b.rotation.z = Math.sin(t * 2.4) * .05; this.n.brazos[1].rotation.z = this.n.brazos[1].r0 + 2.2 + Math.sin(t * 8) * .3;
      this.rec.forEach((g, i) => { const t0 = i >= 3 ? tr + (i - 3) * .12 : ta + i * .1; g.scale.setScalar(pop(t, t0, .35)); g.position.y = 1.95 + (i % 2) * .22 + Math.sin(t * 2 + i) * .03; });
      // a partir de "antes" se pone borroso todo lo de antes de los tres
      this.niebla.children[0].material.opacity = .5 * ease(cl((t - ta) / .5));
      this.nums[3].scale.setScalar(t > t3 ? 1 + .25 * Math.max(0, 1 - (t - t3) / .4) : 1); this.nums[3].rotation.z = t > t3 ? Math.sin(t * 6) * .06 : 0;
      if (t > tr) c.ev('pop', tr, .5); if (t > ta) c.ev('whoosh', ta, .4); if (t > t3) c.ev('ding', t3, .4); if (t > tm) c.ev('pop', tm, .5);
      CAM(lt, .3);
      if (t > tm) etiqueta('AMNESIA INFANTIL', [0, 2.52, 1.4], lt - tm, 46, '#ffffff', true);
      rotulo('Antes de los 3 años', 'casi nadie recuerda', lt - .05, RY);
    }
  });

  // ---------- 3 · se creía que los bebés no guardaban nada: caja de recuerdos vacía ----------
  escena('creencia', {
    setup() { cuarto();
      this.b = PM.bebe([-.62, -.35, .6], { escala: .62, chupon: true, mira: 1 });
      this.cj = group([.6, .05, .8]);
      PM.pz(F.rect(1.0, .2, .02), 0x6b4a2e, [0, .32, -.03], this.cj, { tinta: .01, papel: false });                         // hueco oscuro de la caja
      PM.pz(F.rect(1.0, .7, .05), 0xd9a066, [0, 0, 0], this.cj, { tinta: .016, papel: .05 }); PM.det(F.rect(1.0, .05, .01), 0xb8692e, [0, .2, .02], this.cj);
      PM.letrero([0, -.08, .04], 'RECUERDOS', { w: .8, h: .26, hilos: false, color: 0xfff6e0, borde: 0xb8692e, tinta: '#8a4a1e' }, this.cj);
      this.tapa = group([-.5, .36, .03], this.cj); PM.pz(F.rect(1.04, .14, .04), 0xc98a4e, [.52, 0, 0], this.tapa, { tinta: .014, papel: .04 });
      this.polvo = [0, 1, 2, 3, 4].map(i => transp(PM.det(F.circ(.06 + (i % 2) * .03), 0xb9b2a6, [-.3 + i * .15, .45, .06], this.cj), .8));
      this.L = PM.letrero([0, 1.95, 1.1], 'NO GUARDAN NADA', { w: 2.0, h: .42, hilos: false, color: 0xffffff, borde: 0x8a8595, tinta: '#4a4560' }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('creyó') - .1, tb = c.w('bebés') - .1, ts = c.w('simplemente') - .1, tg = c.w('guardaban') - .15;
      A.parpadea(this.b, t + .8, .5); respira(this.b, t, -.35); this.b.chupon.position.y = -.2 + Math.sin(t * 9) * .01;
      // se abre la caja… y está vacía: sale polvito
      const ko = ease(cl((t - tb) / .45)); this.tapa.rotation.z = 1.9 * ko; this.tapa.position.z = .03 + .06 * ko;
      this.polvo.forEach((p, i) => { const k = cl((t - ts - i * .08) / 1.4); p.position.y = .45 + k * (.5 + i % 3 * .15); p.position.x = -.3 + i * .15 + Math.sin(t * 3 + i) * .05; p.scale.setScalar(k > 0 ? .6 + k : .001); p.children[0].material.opacity = .8 * (1 - k); });
      // el bebé se encoge de hombros
      const kh = ease(cl((t - ts) / .3)) * (1 - ease(cl((t - ts - 1.6) / .4)));
      this.b.brazos[0].rotation.z = this.b.brazos[0].r0 - lerp(.15, 1.3, kh); this.b.brazos[1].rotation.z = this.b.brazos[1].r0 + lerp(.15, 1.3, kh);
      A.ladea(this.b, .18 * kh, 1); this.b.head.position.y = this.b.head.position.y * 0 + 1.6 - .04 * kh;
      this.L.scale.setScalar(pop(t, tg, .35)); this.L.rotation.z = Math.sin(t * 2.5) * .03;
      if (t > tb) c.ev('whoosh', tb, .4); if (t > tg) c.ev('pop', tg, .5);
      CAM(lt, .3);
      if (t > tc && t < tg) etiqueta('SE CREÍA…', [0, 2.5, 1.2], lt - tc, 50, '#ffffff', true);
      rotulo('Por años se creyó', 'que no guardaban nada', lt - .05, RY);
    }
  });

  // ---------- 4 · sorpresa: Yale escaneó cerebros de bebés… ¡y el hipocampo sí guarda! ----------
  escena('sorpresa', {
    setup() { cuarto({ pared: 0xd9f1ea, piso: 0xb9c4cc, sinVentana: true });
      // escáner tipo dona con su camilla
      this.cam_ = PM.pz(F.rect(2.3, .1, .04), 0xffffff, [-.2, .47, .42], null, { tinta: .012, papel: .04 });
      PM.pz(F.rect(.16, .5, .04), 0x9aa0b4, [.55, .2, .4], null, { tinta: .01, papel: .03 });
      this.b = PM.bebe([1.4, .62, .46], { escala: .4, mira: 0 }); this.b.rotation.z = Math.PI / 2;
      PM.pz(F.rect(1.1, .3, .05), 0xc9cfdc, [-.6, -.12, .5], null, { tinta: .014, papel: .04 });
      PM.pz(F.arco(.62, .34, 0, Math.PI * 2), 0xf4f6fb, [-.6, .55, .52], null, { tinta: .018, papel: .05 });
      PM.det(F.arco(.62, .05, 0, Math.PI * 2), 0x7fd1ff, [-.6, .55, .56]); this.luz = PM.det(F.circ(.05), 0x2ec4a6, [-.6, 1.07, .57]);
      // monitor con el cerebro
      this.mon = group([.72, 1.78, .75]);
      PM.pz(F.rect(1.2, .9, .06), 0x2b2f4a, [0, 0, 0], this.mon, { tinta: .016, papel: .05 }); PM.det(F.rect(1.08, .76, .01), 0x1f2a44, [0, .02, .02], this.mon);
      this.cer = PM.cerebro([0, .02, .05], .31, { cara: false }); this.mon.add(this.cer); this.cer.position.set(0, .03, .05);
      this.hip = PM.hipocampo([.02, -.05, .08], .68, this.mon); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('científicos') - .1, te = c.w('escanearon') - .1, tr = c.w('cerebros') - .1, ts = c.w('sí') - .1;
      A.parpadea(this.b, t + .5, .5);
      // el bebé entra al escáner acostado en la camilla
      const ke = ease(cl((t - tc) / 1.6)); this.b.position.x = lerp(1.4, .12, ke); this.b.brazos[0].rotation.z = this.b.brazos[0].r0 - .2 - Math.sin(t * 3) * .15;
      this.b.piernas && this.b.piernas.forEach((p, i) => p.rotation.z = p.r0 + Math.sin(t * 4 + i * 2) * .12 * (1 - ke * .6));
      this.luz.visible = t > te && Math.sin(t * 10) > 0;
      this.mon.scale.setScalar(pop(t, tr, .4)); this.mon.rotation.z = Math.sin(t * 2) * .015;
      this.hip.brilla(ease(cl((t - ts) / .2)), t); this.cer.scale.setScalar(t > ts ? 1 + .04 * Math.sin(t * 8) : 1);
      if (t > tc) c.ev('whoosh', tc, .5); if (t > tr) c.ev('pop', tr, .5); if (t > ts) c.ev('ding', ts, .5);
      CAM(lt, .3);
      if (t > ts) etiqueta('¡SÍ GUARDA!', [.2, 2.48, 1.3], lt - ts, 54, '#ffc83d', true);
      else if (t > tr) etiqueta('HIPOCAMPO', [.72, 2.48, 1.3], lt - tr - .2, 40, '#ffffff', true);
      rotulo('Yale escaneó cerebros', 'de bebés', lt - .05, RY);
    }
  });

  // ---------- 5 · el recuerdo sigue ahí… pero sin camino para llegar (laberinto y puerta con candado) ----------
  escena('camino', {
    setup() { cuarto({ sinVentana: true });
      const S = .3, OX = -.32, OY = .25, Z = .6, mz = this.mz = group([0, 0, Z]);
      PM.pz(F.rect(5 * S + .14, 5 * S + .14, .04), 0xfff6e0, [OX + 2.5 * S, OY + 2.5 * S, 0], mz, { tinta: .016, papel: .05 });
      const muro = (x1, y1, x2, y2) => { const w = Math.abs(x2 - x1) * S + .07, h = Math.abs(y2 - y1) * S + .07;
        PM.pz(F.rect(w, h, .03), 0x7b5cff, [OX + (x1 + x2) / 2 * S, OY + (y1 + y2) / 2 * S, .03], mz, { tinta: .01, papel: .03 }); };
      [[0, 5, 5, 5], [0, 0, 5, 0], [5, 0, 5, 5], [0, 0, 0, 2], [0, 3, 0, 5], [1, 4, 4, 4], [1, 1, 4, 1], [1, 1, 1, 4], [4, 1, 4, 2], [4, 3, 4, 4], [2, 3, 3, 3], [3, 1, 3, 2]].forEach(m => muro(...m));
      // el recuerdo: esfera de luz en el centro
      this.orb = group([OX + 2.5 * S, OY + 2.35 * S, .06], mz); this.halo = transp(PM.det(F.circ(.2), 0xfff2a8, [0, 0, 0], this.orb), .7);
      PM.pz(F.circ(.11), 0xffd23d, [0, 0, .01], this.orb, { tinta: .01, papel: .03 }); PM.det(F.circ(.035), 0xffffff, [-.03, .04, .025], this.orb);
      // puerta con candado en la única entrada al centro
      this.pu = group([OX + 4 * S, OY + 2 * S, .05], mz); const ph = group([0, 0, 0], this.pu); this.ph = ph;
      PM.pz(F.rect(.12, S + .02, .03), 0xb8692e, [0, S / 2, 0], ph, { tinta: .01, papel: .03 });
      this.cand = group([OX + 4 * S + .02, OY + 2.5 * S, .1], mz); PM.pz(F.arco(.07, .03, 0, Math.PI), 0x9aa0b4, [0, .07, -.01], this.cand, { tinta: .008, papel: false });
      PM.pz(F.rect(.2, .16, .04), 0xffc83d, [0, 0, 0], this.cand, { tinta: .01, papel: .03 }); PM.det(F.circ(.025), 0x2b2f4a, [0, .01, .02], this.cand);
      // el chibi con su linterna
      this.p = PM.chibi([-1.0, -.35, .9], { logo: true, boca: 'abierta', mira: 1, escala: .62 });
      const br = this.p.brazos[1]; this.li = group([0, -.42, .1], br);
      PM.pz(F.rect(.12, .26, .05), 0x3d6bff, [0, -.05, 0], this.li, { tinta: .01, papel: .03 }); PM.pz(F.rect(.18, .08, .04), 0x2b2f4a, [0, -.2, .005], this.li, { tinta: .008, papel: false });
      this.haz = transp(PM.det(F.poly([[-.08, -.22], [.08, -.22], [.55, -2.2], [-.55, -2.2]]), 0xfff2a8, [0, 0, -.02], this.li), .45); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('falla') - .1, te = c.w('encontrarlos') - .1, tr = c.w('recuerdo') - .1, ta = c.w('ahí') - .1, tp = c.w('pero') - .05, tc = c.w('camino') - .1;
      A.parpadea(this.p, t + .9, .4); respira(this.p, t, -.35);
      // levanta la linterna y busca (el haz barre el laberinto)
      const kl = ease(cl((t - te + .3) / .4)), br = this.p.brazos[1];
      br.rotation.z = br.r0 + lerp(.2, 1.55, kl) + Math.sin(t * 2.2) * .22 * kl; br.position.z = .1;
      this.haz.visible = kl > .5; this.haz.children[0].material.opacity = .45 + .1 * Math.sin(t * 9);
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .15 - Math.sin(t * 2.6) * .05;
      const ko = 1 + .25 * Math.max(0, 1 - Math.abs(t - ta) / .5); this.orb.scale.setScalar(ko + .06 * Math.sin(t * 6)); this.halo.scale.setScalar(1 + .2 * Math.sin(t * 5));
      // la puerta se cierra y aparece el candado
      this.ph.scale.y = Math.max(.001, ease(cl((t - tp) / .35))); this.cand.scale.setScalar(pop(t, tc - .1, .35)); this.cand.rotation.z = Math.sin(t * 4) * .1;
      A.preocupa(this.p, t > tc ? .8 : 0); this.p.boca(t > tc + .3 ? 'apretada' : 'abierta'); if (t < tc) habla(this.p, t); A.ladea(this.p, t > tc ? .2 : 0, 1);
      if (t > te) c.ev('whoosh', te, .4); if (t > ta) c.ev('ding', ta, .4); if (t > tp + .3) c.ev('impact', tp + .3, .5);
      CAM(lt, .3);
      if (t > tc) etiqueta('¡SIN CAMINO!', [0, 2.45, 1.2], lt - tc, 52, '#ff6b5b', true);
      else if (t > ta - .4) etiqueta('¡SIGUE AHÍ!', [0, 2.45, 1.2], lt - ta + .4, 50, '#ffc83d', true);
      else if (t > tf) etiqueta('FALLA ENCONTRARLOS', [0, 2.45, 1.2], lt - tf, 40, '#ffffff', true);
      rotulo('Lo que falla es', 'encontrarlos después', lt - .05, RY);
    }
  });

  // ---------- 6 · mito: casi 4 de cada 10 juran recordar algo de bebés ----------
  escena('mito', {
    setup() { diorama();
      this.g = PM.personitas([0, 1.05, .8], 10, { porFila: 5, sep: .52, s: 1.55, color: 0x3d9bff });
      this.bs = this.g.children.map((q, i) => { if (i >= 5) q.position.y -= .14; if (i >= 4) return null;
        const bb = group([.0, .36, .06], q); const nb = PM.pz(F.elipse(.16, .13), 0xffffff, [0, 0, 0], bb, { tinta: .01, papel: .03 }); biberon([0, 0, .02], .5, bb); return bb; }).filter(Boolean); },
    update(lt, c) {
      const t = tw(lt), t4 = c.w('cuatro') - .05, td = c.w('diez'), tj = c.w('juran') - .1, tr = c.w('recordar') - .1;
      const k = 4 * cl((t - t4) / Math.max(.3, td - t4)); this.g.marca(k > .05 ? Math.ceil(k) : 0, t);
      this.g.children.forEach((q, i) => { if (i >= 4) { q.rotation.z = Math.sin(t * 2 + i) * .06; } });
      this.bs.forEach((b, i) => { b.scale.setScalar(pop(t, tr + i * .08, .3)); b.position.y = .36 + Math.sin(t * 4 + i) * .02; b.rotation.z = Math.sin(t * 3 + i) * .1; });
      if (t > t4) c.ev('ding', t4, .4); if (t > tj) c.ev('pop', tj, .5);
      CAM(lt, .3);
      if (t < tj) { if (t > t4) etiqueta('4 DE CADA 10', [0, 2.45, 1.2], lt - t4, 54, '#ffffff', true); }
      else etiqueta('"¡YO SÍ ME ACUERDO!"', [0, 2.45, 1.2], lt - tj, 42, '#ffc83d', true);
      rotulo('Casi 4 de cada 10', 'juran recordarlo', lt - .05, RY);
    }
  });

  // ---------- 7 · …pero lo armaron con fotos y con lo que les contó la familia (rompecabezas en la burbuja) ----------
  escena('fotos', {
    setup() { cuarto();
      this.p = PM.chibi([-.82, -.35, .6], { logo: true, boca: 'feliz', mira: 1, escala: .68 });
      this.bu = PM.burbujaCabeza([.3, 1.55, .9], { w: 2.25, h: 1.75, cola: [-.95, -.62] });
      const d = this.bu.dentro;
      this.f = fotoBebe([-.48, .02, .02], .62, d); this.f.rotation.z = -.08;
      const globo = (pos, txt, col, ti) => { const g = group(pos, d); PM.letrero([0, 0, 0], txt, { w: .95, h: .34, hilos: false, color: 0xffffff, borde: col, tinta: ti }, g);
        PM.pz(F.poly([[-.2, -.16], [-.05, -.16], [-.28, -.32]]), col, [0, 0, -.01], g, { tinta: .008, papel: false }); return g; };
      this.g1 = globo([.5, .38, .03], '¡TE CAÍSTE!', 0xff6b5b, '#c0392b'); this.g2 = globo([.5, -.22, .04], '¡LLORABAS!', 0x7b5cff, '#4b2fd6');
      this.pz_ = [this.f, this.g1, this.g2]; this.pz_.forEach(q => q.home = q.position.clone()); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('probablemente') - .1, tf = c.w('fotos') - .25, tc = c.w('contó') - .25, tm = c.w('familia') - .2;
      A.parpadea(this.p, t + .7, .5); respira(this.p, t, -.35); if (t < tm + .5) habla(this.p, t);
      this.bu.abre(ease(cl((t - tp + .1) / .5))); this.bu.flota(t); A.parpadea(this.f.b, t + .3, .6);
      // cada pieza llega volando y encaja, como rompecabezas
      [tf, tc, tm].forEach((t0, i) => { const q = this.pz_[i], k = eout(cl((t - t0) / .45));
        q.visible = t > t0; q.position.set(q.home.x + (1 - k) * (1.2 + i * .2), q.home.y + (1 - k) * (i - 1) * .6, q.home.z); q.rotation.z = (i === 0 ? -.08 : .05 * (i - 1.5)) + (1 - k) * 1.2 + Math.sin(t * 2 + i) * .02; });
      const kr = ease(cl((t - tm - .3) / .3)); rasca(this.p, t, kr * .9); A.ladea(this.p, .2 * kr, -1); A.preocupa(this.p, kr * .5);
      this.p.boca(t > tm + .5 ? 'apretada' : 'abierta');
      if (t > tf) c.ev('whoosh', tf, .4); if (t > tc) c.ev('pop', tc + .3, .4); if (t > tm) c.ev('pop', tm + .3, .4);
      CAM(lt, .3);
      if (t > tm + .4) etiqueta('¿RECUERDO O FOTO?', [.2, 2.55, 1.2], lt - tm - .4, 44, '#ffffff', true);
      rotulo('Lo armaron con fotos', 'y pláticas de familia', lt - .05, RY);
    }
  });

  // ---------- 8 · remate A o B: ¿tu primer recuerdo es de antes o después del kínder? ----------
  escena('remate', {
    setup() { cuarto();
      this.p = PM.chibi([0, -.38, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'ANTES DEL', 'KÍNDER', 0x3d9bff, '#2b5fd6'], [1, 'DESPUÉS DEL', 'KÍNDER', 0xffb22e, '#b8692e']].map(([i, a, b, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, .21, 0], a, { w: 1.25, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        PM.letrero([0, -.19, -.01], b, { w: 1.25, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        h.ic = i === 0 ? biberon([0, .66, .02], .85, L) : mochila([0, .64, .02], .85, L); return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('antes') - .25, tb = c.w('después') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; h.ic.rotation.z = Math.sin(t * 6 + i) * .15; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tu primer recuerdo?', 'antes o después del kínder', lt - .05, RY);
    }
  });
  P.cierre();
}
