// Short 18-dic 18:00 (~26 s) · CARTULINA CHIBI · Navidad Cósmica ep. 20: ¿por qué los villancicos dan nostalgia?
// La música activa la corteza prefrontal medial (detrás de la frente), que une la música con los recuerdos autobiográficos
// (Janata, Cerebral Cortex 2009; USC: la música nostálgica activa memoria, recompensa y la red del "yo"). Los villancicos se oyen cada
// diciembre en familia: quedan pegados a la posada y la cena. Pieza nueva: PM.polaroid (foto instantánea de recuerdo que aparece y flota).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-18-1800-villancicos-nostalgia.json OUT ../ejemplos/2026-12-18-1800-villancicos-nostalgia.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, NA = 0xff9a2a, MO = 0x7b5cff, PON = 0xb8541f, BARRO = 0xb5542c;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const sala = () => { ambiente({ top: 0x2a3270, bottom: 0x2a3270, fog: 0x2a3270, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ noche: true, pared: 0xf3d2b0, ventana: [-.95, 1.95], cuadro: [.2, 2.05, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const fondo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // radio vieja de cartulina: caja de madera, bocina de rejilla, perilla, cuadrante y antena
  const radio = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(.78, .5, .08), 0xa0652e, [0, 0, 0], g, { tinta: .014, papel: .05 }); PM.det(F.rect(.7, .08, .02), 0x7a4a1e, [0, .19, .014], g);
    g.boc = PM.pz(F.circ(.17), 0xf1dcb4, [-.16, -.04, .03], g, { tinta: .01, papel: .04 }); for (const r of [.12, .07]) PM.det(F.arco(r, .016, 0, Math.PI * 2), 0xc9a878, [0, 0, .012], g.boc);
    PM.pz(F.rect(.28, .1, .02), 0xfff2b8, [.19, .06, .03], g, { tinta: .008, papel: .02 }); PM.det(F.rect(.012, .08, 0), RO, [.15, .06, .045], g);
    for (const x of [.12, .26]) PM.pz(F.circ(.045), 0x5a3414, [x, -.12, .03], g, { tinta: .008, papel: .02 });
    PM.pz(F.rect(.025, .55, .01), 0x8a93a8, [.25, .48, -.02], g, { tinta: .006, papel: false }).rotation.z = -.4; return g; };
  const mesita = (pos) => { const g = group(pos); PM.pz(F.rect(.9, .08, .03), 0x8a5a2e, [0, .62, 0], g, { tinta: .012, papel: .04 });
    for (const x of [-.36, .36]) PM.pz(F.rect(.06, .62, .02), 0x7a4a1e, [x, .31, -.01], g, { tinta: .01, papel: .03 }); return g; };
  // destello de transición (estrella blanca + aro dorado)
  const destello = (pos) => { const g = group(pos); g.e = PM.det(F.estrella(10, .7, .25), 0xffffff, [0, 0, .02], g); g.a = PM.det(F.estrella(10, .5, .3), AM, [0, 0, .01], g);
    g.update = (t, t0) => { const k = cl((t - t0 + .15) / .5), v = Math.sin(k * Math.PI); g.visible = k > 0 && k < 1; g.scale.setScalar(Math.max(.001, v)); g.rotation.z = t * 2; }; return g; };
  // contenidos de los recuerdos (dentro de las polaroids)
  const recuerdoArbol = (par) => { PM.det(F.rect(2.4, .5, 0), 0xe7c49a, [0, -.85, -.005], par); PM.pinoNavidad([0, -.95, .01], { s: .95 }, par); };
  const recuerdoPinata = (par) => { PM.det(F.rect(2.4, .5, 0), 0xd9b27a, [0, -.85, -.005], par); const pi = PM.pinata([.15, .35, .02], { r: .26, largo: .5, cuerda: .6 }, par); return pi; };
  const recuerdoCena = (par) => { PM.pz(F.rect(2.3, .14, .02), 0xa0652e, [0, -.55, .01], par, { tinta: .01, papel: .03 }); PM.det(F.rect(2.1, .1, .01), 0xffffff, [0, -.47, .02], par);
    PM.vela([-.25, -.48, .03], { alto: .45 }, par); PM.vela([.25, -.48, .03], { alto: .38 }, par); return par; };

  // ---------- 1 · gancho: suena un villancico en la radio y el protagonista se vuelve niño ----------
  escena('gancho', {
    setup() { sala();
      this.pi = PM.pinoNavidad([1.02, .02, -.4], { s: .95 });
      this.me = mesita([-.85, 0, .35]); this.ra = radio([-.85, .9, .45], .95);
      this.no = PM.notas({ n: 4, x: -.75, y: 1.25, ancho: .55, alto: 1.0 });
      this.p = prota([.3, .02, .5], .62);
      this.k = prota([.3, .02, .55], .42, { boca: 'abierta' }); this.k.visible = false;
      this.de = destello([.3, 1.0, .9]);
      this.L = cartel([-.3, 2.55, .85], '¡DE GOLPE!', MO, '#4a2fbf', 1.35, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, kd = this.k, tv = c.w('villancico') - .25, tg = c.w('golpe') - .1;
      this.pi.update(t); this.no.update(t, t > tv ? 1 : 0); if (t > tv) c.ev('ding', tv, .4);
      const bum = t > tv ? 1 + .05 * Math.abs(Math.sin(t * 9)) : 1; this.ra.boc.scale.setScalar(bum); this.ra.rotation.z = t > tv ? Math.sin(t * 9) * .015 : 0;
      this.de.update(t, tg); if (t > tg) c.ev('whoosh', tg - .1, .5);
      const nino = t > tg; p.visible = !nino; kd.visible = nino;
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < tv + .3) habla(p, t); else A.ladea(p, .2 * ease(cl((t - tv - .3) / .4)), -1);
      p.boca(t > tv + .3 ? 'abierta' : 'feliz'); p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (.15 + Math.sin(t * 4 + i) * .04));
      A.parpadea(kd, t, 1.4); kd.position.y = .02 + Math.abs(Math.sin(t * 5)) * .06; kd.boca(t > tg + .6 ? 'feliz' : 'abierta');
      kd.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (1.6 + Math.sin(t * 8 + i) * .25));
      this.L.scale.setScalar(pop(t, tg + .05)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tg + .05) c.ev('pop', tg + .05, .5);
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 20', lt - .05, RY);
    }
  });

  // ---------- 2 · cerebro: las notas entran, se prende la zona detrás de la frente y salen recuerdos ----------
  escena('cerebro', {
    setup() { fondo();
      this.p = prota([0, -.42, .3], 1.0, { boca: 'feliz' });
      const h = this.p.head;
      this.halo = PM.det(F.circ(.2), 0xfff0a8, [0, .43, .12], h); this.zo = PM.det(F.circ(.11), AM, [0, .43, .14], h);
      this.ry = PM.det(F.estrella(12, .32, .2), 0xffe08a, [0, .43, .1], h);
      // notas que viajan desde arriba a la izquierda hasta la frente
      const cols = [MO, RO, VE, AM]; this.ns = cols.map((col, i) => { const g = group([0, 0, .9]); PM.pz(F.elipse(.09, .07), col, [0, 0, 0], g, { tinta: .012, papel: .03, rot: .3 });
        PM.pz(F.rect(.03, .3, .01), col, [.075, .15, .002], g, { tinta: .01, papel: .03 }); if (i % 2) PM.pz(F.poly([[.06, .3], [.2, .2], [.2, .14], [.06, .22]]), col, [0, 0, .003], g, { tinta: .01, papel: .03 }); return g; });
      this.L = cartel([0, 2.4, .9], 'DETRÁS DE LA FRENTE', AM, '#a06a00', 2.0, .42);
      this.fl = PM.det(F.poly([[-.05, .2], [.05, .2], [.05, 0], [.12, 0], [0, -.15], [-.12, 0], [-.05, 0]]), AM, [0, 1.98, .9]);
      this.po = [[-1.0, 1.6, .62, .7, -.12], [1.0, 1.5, .62, .7, .1], [-1.0, .45, .56, .64, .08]].map(([x, y, w, hh, inc], i) => { const g = PM.polaroid([x, y, .95], { w, h: hh, inclina: inc });
        g.dentro.scale.setScalar(.21); [recuerdoArbol, recuerdoPinata, recuerdoCena][i](g.dentro); g.x1 = x; g.y1 = y; return g; }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tm = c.w('música') - .1, tp = c.w('prende') - .05, tf = c.w('frente') - .15, tr = c.w('recuerdos') - .25, tvd = c.w('vida.') - .1;
      A.parpadea(p, t, .7); p.position.y = -.42 + Math.abs(Math.sin(t * 2.4)) * .015;
      // notas: entran en fila hacia la frente y desaparecen al llegar
      const fx = 0, fy = -.42 + 1.66 + .43;
      this.ns.forEach((g, i) => { const k = cl((t - tm - i * .28) / .75); g.visible = k > 0 && k < 1; const e = ease(k);
        g.position.set(lerp(-1.25, fx - .05, e), lerp(2.3, fy + .05, e) + Math.sin(k * Math.PI) * .2, .9); g.scale.setScalar(Math.max(.001, 1 - e * .7)); g.rotation.z = Math.sin(t * 4 + i) * .2; });
      if (t > tm) c.ev('ding', tm + .3, .35);
      const kz = ease(cl((t - tp) / .4)); this.zo.scale.setScalar(Math.max(.001, kz * (1 + .1 * Math.sin(t * 6)))); this.halo.scale.setScalar(Math.max(.001, kz * (1 + .2 * Math.abs(Math.sin(t * 4)))));
      this.ry.scale.setScalar(Math.max(.001, kz * (.8 + .2 * Math.sin(t * 5)))); this.ry.rotation.z = t * .6; if (t > tp) c.ev('pop', tp, .4);
      this.L.scale.setScalar(pop(t, tf)); this.L.rotation.z = Math.sin(t * 2.4) * .02; this.fl.scale.setScalar(pop(t, tf + .1)); this.fl.position.y = 1.98 + Math.sin(t * 6) * .03;
      if (t > tf) c.ev('ding', tf, .45);
      this.po.forEach((g, i) => { const t0 = tr + i * .25, k = cl((t - t0) / .55), e = ease(k); g.aparece(k); g.flota(t, 1);
        g.position.set(lerp(fx, g.x1, e), lerp(fy, g.y1, e), .95); g.brillo(t, ease(cl((t - tvd) / .3))); if (t > t0) c.ev('pop', t0, .35); });
      p.boca(t > tr ? 'abierta' : 'feliz'); A.ladea(p, .12 * Math.sin(t * 1.6), 1);
      p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (.2 + .5 * ease(cl((t - tr) / .5)) + Math.sin(t * 3 + i) * .04));
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Detrás de la frente', 'música + tus recuerdos', lt - .05, RY);
    }
  });

  // ---------- 3 · infancia: cada diciembre en familia; las notas se pegan a la posada y a la cena ----------
  escena('infancia', {
    setup() { fondo();
      this.cal = cartel([0, 2.4, .9], 'CADA DICIEMBRE', RO, '#a8202e', 1.8, .42);
      this.fa = PM.polaroid([0, 1.2, .9], { w: 1.7, h: 1.85, inclina: -.03 }); this.fa.dentro.scale.setScalar(.55);
      const fd = this.fa.dentro; PM.det(F.rect(2.6, .45, 0), 0xe7c49a, [0, -.9, -.005], fd); PM.pinoNavidad([.8, -1.05, .005], { s: .62 }, fd);
      this.ma = PM.chibi([-.6, -1.08, .02], { escala: .62, ropa: 0xff6b9a, pelo: 'chongo', colPelo: 0x5a3220, boca: 'feliz' }); fd.add(this.ma);
      this.ni = PM.chibi([.08, -1.08, .03], { logo: true, escala: .42, boca: 'feliz' }); fd.add(this.ni);
      this.po = PM.polaroid([-.7, 1.55, .95], { w: 1.15, h: 1.3, inclina: -.08 }); this.po.dentro.scale.setScalar(.32);
      this.pin = recuerdoPinata(this.po.dentro); this.am = PM.chibi([-.85, -1.55, .03], { escala: .55, ropa: 0x2ec4a6, boca: 'abierta', mira: 1 }); this.po.dentro.add(this.am);
      this.ce = PM.polaroid([.72, 1.2, 1.0], { w: 1.15, h: 1.3, inclina: .09 }); this.ce.dentro.scale.setScalar(.32);
      this.ab = PM.chibi([0, -1.12, .0], { escala: .62, ropa: MO, pelo: 'chongo', colPelo: 0xe8e8ee, boca: 'feliz' }); this.ce.dentro.add(this.ab);
      PM.pz(F.rect(2.6, .5, .02), 0xa0652e, [0, -.9, .2], this.ce.dentro, { tinta: .01, papel: .03 }); PM.det(F.rect(2.6, .12, .01), 0xffffff, [0, -.66, .22], this.ce.dentro);
      PM.vela([-.8, -.66, .23], { alto: .42 }, this.ce.dentro); PM.vela([.8, -.66, .23], { alto: .36 }, this.ce.dentro);
      [[-.35, -.66], [.38, -.66]].forEach(([x, y]) => PM.taza([x, y, .24], this.ce.dentro, { color: BARRO, liquido: PON }));
      // notas que vuelan y se PEGAN a cada foto
      const mk = (col) => { const g = group([0, 0, 1.1]); PM.pz(F.elipse(.09, .07), col, [0, 0, 0], g, { tinta: .012, papel: .03, rot: .3 });
        PM.pz(F.rect(.03, .3, .01), col, [.075, .15, .002], g, { tinta: .01, papel: .03 }); PM.pz(F.poly([[.06, .3], [.2, .2], [.2, .14], [.06, .22]]), col, [0, 0, .003], g, { tinta: .01, papel: .03 }); return g; };
      this.n1 = mk(MO); this.n2 = mk(VE); this.n3 = mk(AM); },
    update(lt, c) {
      const t = tw(lt), tvl = c.w('villancicos') - .1, td = c.w('diciembre,') - .2, tfa = c.w('familia:') - .2, tpe = c.w('pegados') - .1, tpo = c.w('posada') - .25, tce = c.w('cena.') - .25;
      // la foto familiar se ve primero y se va al fondo cuando llegan las otras dos
      const kf = ease(cl((t - tpo + .1) / .4)); this.fa.aparece(cl((t + .2) / .5)); this.fa.flota(t, .6);
      this.fa.scale.setScalar(Math.max(.001, 1 - kf)); this.fa.visible = kf < .98;
      this.cal.scale.setScalar(pop(t, td) * Math.max(.001, 1 - ease(cl((t - tpo + .1) / .3)))); this.cal.rotation.z = Math.sin(t * 2.4) * .03; if (t > td) c.ev('pop', td, .45);
      A.parpadea(this.ma, t, .4); A.parpadea(this.ni, t, 1.3); this.ni.position.y = -1.08 + Math.abs(Math.sin(t * 4)) * .08; this.ma.head.rotation.z = this.ma.head.r0 + Math.sin(t * 1.8) * .06;
      this.ni.brazos[1].rotation.z = this.ni.brazos[1].r0 + 1.4 + Math.sin(t * 7) * .3; if (t > tfa) { this.ma.boca('abierta'); this.ni.boca('abierta'); }
      this.po.aparece(cl((t - tpo) / .5)); this.po.flota(t, 1); if (t > tpo) c.ev('pop', tpo, .4);
      this.ce.aparece(cl((t - tce) / .5)); this.ce.flota(t, 1); if (t > tce) c.ev('pop', tce, .4);
      this.pin.mece(t, 1); A.parpadea(this.am, t, .8); this.am.brazos[1].rotation.z = this.am.brazos[1].r0 + 2.0 + Math.sin(t * 6) * .4; this.am.position.y = -1.55 + Math.abs(Math.sin(t * 3)) * .05;
      A.parpadea(this.ab, t, .2); this.ab.head.rotation.z = this.ab.head.r0 + Math.sin(t * 1.5) * .06; this.ab.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * (.3 + Math.sin(t * 2 + i) * .08));
      this.ce.dentro.children.forEach(ch => ch.update && ch.update(t, {}));
      // notas: flotan desde los villancicos y se pegan (con un "tap") a la foto familiar y luego a cada foto
      const pega = (n, t0, tgt, fx0, fy0) => { const k = cl((t - t0) / .55), e = ease(k); n.visible = t > tvl; const [x, y] = tgt();
        n.position.set(lerp(fx0 + Math.sin(t * 2) * .1, x, e), lerp(fy0 + Math.sin(t * 3) * .08, y, e), 1.1); n.rotation.z = k < 1 ? Math.sin(t * 4) * .25 : .3;
        n.scale.setScalar(Math.max(.001, pop(t, tvl, .4) * (k >= 1 ? .85 : 1))); };
      const sitio = (g, dx, dy) => () => [g.position.x + dx * g.c.scale.x, g.position.y + dy * g.c.scale.x + g.c.position.y];
      const tg1 = t < tpo ? sitio(this.fa, .62, .68) : sitio(this.po, .42, .52);
      pega(this.n1, t < tpo ? tpe : tpo + .2, tg1, -1.1, .2);
      pega(this.n2, tce + .2, sitio(this.ce, .42, .52), 1.1, .1);
      pega(this.n3, tpe + .15, () => t < tpo ? sitio(this.fa, -.62, .68)() : sitio(this.po, -.4, .55)(), 1.15, .3);
      if (t > tpe + .55) c.ev('impact', tpe + .55, .3); if (t > tce + .75) c.ev('impact', tce + .75, .3);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Pegados a la posada', 'y a la cena en familia', lt - .05, RY);
    }
  });

  // ---------- 4 · remate: ¿un villancico o el olor a ponche? ----------
  escena('remate', {
    setup() { sala();
      this.pi = PM.pinoNavidad([1.15, .02, -.6], { s: .9 });
      this.me = mesita([-1.05, 0, .1]); this.ja = PM.taza([-1.05, .82, .2], null, { color: BARRO, liquido: PON }); this.ja.scale.setScalar(1.4);
      this.no = PM.notas({ n: 3, x: 1.0, y: .6, ancho: .5, alto: .8 });
      this.p = prota([.1, .02, .45], .72);
      this.ls = [[0, 'VILLANCICO', MO, '#4a2fbf'], [1, 'OLOR A PONCHE', NA, '#a04a00']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.05, h: .55, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('villancico') - .2, tb = c.w('ponche?') - .35;
      this.pi.update(t); this.ja.humea(t, 1); this.no.update(t, 1);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .1 + Math.sin(t * 1.5) * .03; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.5, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Un villancico', 'o el olor a ponche?', lt - .05, RY);
    }
  });
  P.cierre();
}
