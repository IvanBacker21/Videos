// Short 10-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 12: "¿Los dulces del aguinaldo ponen a los niños como locos?"
// Mito: metaanálisis de Wolraich y col. (JAMA 1995, 16 estudios doble ciego): el azúcar no cambia la conducta de los niños. Hoover y Milich (1994):
// a mamás les dijeron que su hijo había tomado azúcar (era placebo) y lo calificaron más hiperactivo. Lo que alborota es la posada.
// Fuentes: PubMed 7474248, PubMed 7963081, Medical News Today.
// Pieza nueva: PM.bolsaAguinaldo (bolsita de celofán con dulces, olanes y moño; se mece, los dulces brincan, se vacía).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-10-1800-azucar-hiperactivos.json OUT ../ejemplos/2026-12-10-1800-azucar-hiperactivos.js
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
  const NOCHE = 0x27306e;
  const linea = (pts, w, color, parent, z = .016) => PM.det(P.tubo(pts, w, w), color, [0, 0, z], parent);

  // patio de posada de noche: calle con casitas, papel picado y serie de foquitos
  const posada = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const nc = PM.nocheCalle({ cielo: NOCHE }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    PM.luna([1.15, 3.35, nc.zLuna], .32, { cielo: NOCHE });
    const pp = [], cols = [0xff5b9b, 0xffc83d, 0x3dd6c6, 0x9b5de5, 0xff8a3d, 0x7cd35a];
    for (const [y, z, off] of [[2.3, -1.4, 0]]) { linea([[-3, y + .14], [3, y + .14]], .012, 0xf3ead8, null, z + .01);
      for (let i = 0; i < 20; i++) { const fl = group([-3 + i * .3 + .15, y + .14, z]); fl.scale.setScalar(.72); const c = cols[(i + off) % cols.length];
        PM.pz(F.poly([[-.14, 0], [.14, 0], [.14, -.3], [.09, -.36], [.04, -.3], [0, -.36], [-.04, -.3], [-.09, -.36], [-.14, -.3]]), c, [0, 0, 0], fl, { tinta: .008, papel: .03 });
        for (const [x, yy] of [[-.06, -.1], [.06, -.1], [0, -.2]]) PM.det(F.poly([[x, yy + .035], [x + .03, yy], [x, yy - .035], [x - .03, yy]]), NOCHE, [0, 0, .006], fl);
        fl.f = i * .9; sombraNo(fl); pp.push(fl); } }
    const sl = PM.serieLuces([0, 2.55, -1.0], { modo: 'recta', largo: 4.2 }); sombraNo(sl);
    return { update(t) { nc.update(t); sl.update?.(t, 1); pp.forEach(f => f.rotation.z = Math.sin(t * 2.2 + f.f) * .08); } }; };
  const nino = (pos, o = {}) => PM.chibi(pos, { boca: 'feliz', mira: 0, escala: .56, ...o });
  // bolsita colgando de la mano de un chibi (se queda vertical aunque el brazo se mueva)
  const conBolsa = (p, i, o = {}) => { const h = group([0, -.5, .1], p.brazos[i]); h.b = PM.bolsaAguinaldo([0, 0, 0], { w: .62, h: .72, ...o }, h); sombraNo(h); return h; };
  const cuelga = (p, i, h, t, k = 1) => { h.rotation.z = -p.brazos[i].rotation.z; h.b.mece(t, k); };
  // vasito de papel con popote (fondo en y = 0)
  const vaso = (pos, color, parent = null) => { const g = group(pos, parent);
    PM.pz(F.poly([[-.11, 0], [.11, 0], [.15, .34], [-.15, .34]]), 0xffffff, [0, 0, 0], g, { tinta: .01, papel: .04 });
    PM.det(F.rect(.27, .07, .01), color, [0, .2, .012], g);
    const po = PM.pz(F.rect(.03, .3, .01), 0xff8fc2, [.05, .42, -.01], g, { tinta: .006, papel: false }); po.rotation.z = -.25; sombraNo(g); return g; };
  // letrero de dos renglones (para el remate)
  const cartel = (pos, l1, l2, borde, tinta, parent) => { const g = group(pos, parent), w = 1.25, hh = .66;
    PM.pz(F.rect(w, hh, .06), borde, [0, 0, 0], g, { tinta: .016, papel: .06 }); PM.pz(F.rect(w - .09, hh - .09, .04), 0xffffff, [0, 0, .016], g, { tinta: false, papel: false });
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * (hh - .09) / (w - .09)); const x = cv.getContext('2d');
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, cv.width, cv.height); x.fillStyle = tinta; x.textAlign = 'center'; x.textBaseline = 'middle';
    let fs = cv.height * .38; const ajusta = () => { x.font = `900 ${fs}px Poppins, "Arial Black", sans-serif`; };
    ajusta(); while (Math.max(x.measureText(l1).width, x.measureText(l2).width) > cv.width * .9 && fs > 10) { fs -= 4; ajusta(); }
    x.fillText(l1, cv.width / 2, cv.height * .3); x.fillText(l2, cv.width / 2, cv.height * .74);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w - .09, hh - .09), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0 })); m.position.z = .036; g.add(m); return g; };
  // piñata de estrella de siete picos colgada de un mecate (pivote arriba)
  const pinata = (pos) => { const g = group(pos), cuerpo = group([0, -.95, 0], g);
    linea([[0, 0], [0, -.8]], .016, 0xc8a06a, g, 0);
    const cols = [0xff5b9b, 0xffc83d, 0x3dd6c6, 0xff8a3d, 0x9b5de5, 0x7cd35a, 0x3d9bff];
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + .2, pk = group([0, 0, -.01], cuerpo); pk.rotation.z = a;
      PM.pz(F.poly([[-.07, .16], [.07, .16], [0, .5]]), cols[i], [0, 0, 0], pk, { tinta: .01, papel: .04 });
      for (const sx of [-1, 0, 1]) PM.det(F.rect(.018, .14, 0), cols[(i + 2) % 7], [sx * .025, .57, .005], pk, sx * .2); }
    PM.pz(F.circ(.2), 0xfff0c8, [0, 0, .01], cuerpo, { tinta: .014, papel: .05 }); PM.det(F.estrella(5, .1, .05), 0xff5b9b, [0, 0, .03], cuerpo);
    g.cuerpo = cuerpo; sombraNo(g); return g; };

  // ---------- 1 · gancho: niños brincando con su bolsita; la tía "te lo dije" ----------
  escena('gancho', {
    setup() { this.pz = posada();
      this.a = nino([-.85, -.45, .5], { logo: true }); this.b = nino([-.1, -.45, .45], { ropa: 0xff6b9b, pelo: 'cola', colPelo: 0x5a3018, falda: 0xffc83d });
      this.ta = PM.chibi([1.0, -.45, -.2], { escala: .76, boca: 'feliz', mira: 0, pelo: 'chongo', colPelo: 0x4a2a1a, ropa: 0x9b5de5, falda: 0x6a3fb0, aretes: 0xffd23d });
      this.ba = conBolsa(this.a, 0); this.bb = conBolsa(this.b, 1, { color: 0x3dd6c6, mono: 0xff5b9b }); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('locos') - .15;
      this.pz.update(t);
      // brincan con la bolsita y el otro brazo arriba
      [[this.a, 0, this.ba, 0], [this.b, 1, this.bb, 1.3]].forEach(([p, i, h, f]) => {
        p.position.y = -.45 + Math.abs(Math.sin(t * 8 + f)) * .28; A.parpadea(p, t + f, .5 + f);
        const o = 1 - i, so = o ? 1 : -1; p.brazos[o].rotation.z = p.brazos[o].r0 + so * (2.3 + Math.sin(t * 16 + f) * .3);
        p.brazos[i].rotation.z = p.brazos[i].r0 + (i ? 1 : -1) * (.5 + Math.sin(t * 8 + f) * .2); cuelga(p, i, h, t, 1.4); h.b.agita(t, 1);
        p.boca(Math.sin(t * 4 + f) > -.3 ? 'abierta' : 'feliz'); p.head.rotation.z = p.head.r0 + Math.sin(t * 8 + f) * .08; });
      // la tía: brazos cruzados, cabeza ladeada y sonrisita de "se los dije"
      A.parpadea(this.ta, t + 2.1, .9); respira(this.ta, t, -.45, 1);
      for (const i of [0, 1]) { const b = this.ta.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * .9; }
      A.ladea(this.ta, t > tl - .6 ? .55 : .15, -1); this.ta.boca(t > tl ? 'feliz' : 'apretada'); A.preocupa(this.ta, t > tl ? -.3 : 0);
      if (t > tl) c.ev('pop', tl, .3);
      CAM(lt, .3);
      if (t > tl) etiqueta('¿COMO LOCOS?', [0, 2.5, 1.2], lt - tl, 52, '#ffd75e', true);
      rotulo('Navidad Cósmica', 'episodio 12', lt - .05, RY);
    }
  });

  // ---------- 2 · estudios: azúcar o endulzante falso → se portan igual ----------
  escena('estudios', {
    setup() { PM.cuarto({ pared: 0xd8ecf7, piso: 0xb7c7d6 }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.ks = [[-.68, { logo: false, ropa: 0xff8a3d }, 'AZÚCAR', 0xff5b9b, '#c2185b'], [.68, { ropa: 0x7cd35a, pelo: 'cola', colPelo: 0x3a2416 }, 'FALSO', 0x9aa3b5, '#3b4660']].map(([x, o, txt, bo, ti], i) => {
        const p = nino([x, -.45, .5], o); p.v = vaso([0, -.5, .12], bo, p.brazos[i ? 0 : 1]);
        p.l = PM.letrero([x, 1.25, .9], txt, { w: 1.0, h: .34, hilos: false, color: 0xffffff, borde: bo, tinta: ti }); sombraNo(p.l); return p; });
      this.ig = PM.pz(F.rect(.3, .06, .02), 0xffffff, [0, .45, .9], null, { tinta: .012, papel: false }); this.ig2 = PM.pz(F.rect(.3, .06, .02), 0xffffff, [0, .33, .9], null, { tinta: .012, papel: false });
      this.ok = PM.marca([0, 1.9, .95], true, 1.0); [this.ig, this.ig2, this.ok].forEach(sombraNo); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('azúcar') - .15, tf = c.w('falso') - .15, tp = c.w('portaron') - .15, ti = c.w('igual') - .15;
      this.ks.forEach((p, i) => { A.parpadea(p, t, .4); const vb = i ? 0 : 1, sv = vb ? 1 : -1;
        p.l.scale.setScalar(pop(t, i ? tf : ta, .3));
        // brazo con el vaso: lo levanta al decir su palabra y "toma"
        const kv = ease(cl((t - (i ? tf : ta) + .1) / .3)); p.brazos[vb].rotation.z = p.brazos[vb].r0 + sv * (.25 + .9 * kv); p.v.rotation.z = -p.brazos[vb].rotation.z;
        // después: los dos se portan EXACTAMENTE igual (mismo bailecito, sincronizados)
        const kd = ease(cl((t - tp) / .3)), d = Math.sin((t - tp) * 7);
        p.position.y = -.45 + kd * Math.abs(d) * .1 + (1 - kd) * Math.abs(Math.sin(t * 2.6 + i)) * .02; p.rotation.z = kd * d * .06;
        const o = 1 - vb, so = o ? 1 : -1; p.brazos[o].rotation.z = p.brazos[o].r0 + so * kd * (.6 + .3 * d);
        p.boca(t > ti ? 'feliz' : (t > (i ? tf : ta) ? 'abierta' : 'feliz')); });
      const k = pop(t, ti, .3); this.ig.scale.setScalar(k); this.ig2.scale.setScalar(k); this.ok.scale.setScalar(pop(t, ti + .25, .3));
      if (t > ta) c.ev('pop', ta, .3); if (t > tf) c.ev('pop', tf, .3); if (t > ti) c.ev('ding', ti, .4);
      CAM(lt, .3);
      if (t < ti) etiqueta('EN ESTUDIOS', [0, 2.5, 1.2], lt - .02, 52, '#ffffff', true);
      else etiqueta('¡SE PORTARON IGUAL!', [0, 2.5, 1.2], lt - ti, 46, '#9be37a', true);
      rotulo('Con azúcar o sin ella,', 'se portaron igual', lt - .05, RY);
    }
  });

  // ---------- 3 · las mamás: les dijeron "comió azúcar" (mentira) y lo vieron más inquieto ----------
  escena('mamas', {
    setup() { PM.cuarto(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.k = nino([-.78, -.45, .5], { ropa: 0xff8a3d }); this.k.v = vaso([0, -.5, .12], 0x9aa3b5, this.k.brazos[1]);
      this.m = PM.chibi([.78, -.45, .4], { escala: .8, boca: 'feliz', mira: 0, pelo: 'cola', colPelo: 0x3a2416, ropa: 0xffc83d, falda: 0xff5b7a });
      this.l = PM.letrero([.62, 1.45, .9], '¡COMIÓ AZÚCAR!', { w: 1.3, h: .34, hilos: false, color: 0xffffff, borde: 0xff5b9b, tinta: '#c2185b' });
      this.lf = PM.letrero([-.78, .92, .9], 'FALSO', { w: .66, h: .26, hilos: false, color: 0xffffff, borde: 0x9aa3b5, tinta: '#3b4660' });
      this.bu = PM.burbujaCabeza([-.15, 1.62, .8], { w: 1.55, h: 1.05, cola: [.72, -.72] });
      this.mini = nino([0, -.42, .02], { escala: .34, ropa: 0xff8a3d }); this.bu.dentro.add(this.mini);
      this.zz = PM.zumbido([0, -.15, .03], { color: 0xff5b5b, r: .2, alto: .22 }, this.bu.dentro);
      [this.l, this.lf, this.bu].forEach(sombraNo); },
    update(lt, c) {
      const t = tw(lt), td = c.w('dijeron') - .15, tm = c.w('mentira') - .15, tv = c.w('vieron') - .15, ti = c.w('inquieto') - .2;
      // el niño real: tranquilo, sentadito con su vaso
      A.parpadea(this.k, t + .4, .3); respira(this.k, t, -.45);
      this.k.brazos[1].rotation.z = this.k.brazos[1].r0 + .6; this.k.v.rotation.z = -this.k.brazos[1].rotation.z; this.k.boca('feliz');
      // la mamá: escucha, se le queda viendo y se preocupa
      A.parpadea(this.m, t + 1.7, 1.1); respira(this.m, t, -.45, 1);
      A.ladea(this.m, t > tv ? .35 : (t > td ? .15 : 0), -1); A.preocupa(this.m, t > tv ? .85 : 0);
      this.m.boca(t > tv ? 'apretada' : (t > td && t < tm ? 'abierta' : 'feliz'));
      const bm = this.m.brazos[0]; bm.rotation.z = bm.r0 - (t > tv ? .4 + .8 * ease(cl((t - tv) / .3)) : 0);
      this.l.scale.setScalar(t < tm + .6 ? pop(t, td, .3) : Math.max(.001, 1 - (t - tm - .6) / .2));
      this.lf.scale.setScalar(pop(t, tm, .3)); this.lf.rotation.z = Math.sin(t * 3) * .04;
      // en su cabeza, el niño se ve acelerado
      this.bu.abre(ease(cl((t - tv) / .45))); this.bu.flota(t);
      const kq = t > ti ? 1 : 0; this.mini.position.x = Math.sin(t * 40) * .04 * kq; this.mini.position.y = -.42 + Math.abs(Math.sin(t * 14)) * .12 * kq;
      this.mini.brazos[0].rotation.z = this.mini.brazos[0].r0 - 2.2 * kq; this.mini.brazos[1].rotation.z = this.mini.brazos[1].r0 + 2.2 * kq;
      this.mini.boca('abierta'); A.parpadea(this.mini, t, .2); this.zz.update(t, kq);
      if (t > td) c.ev('pop', td, .3); if (t > tm) c.ev('pop', tm, .3); if (t > tv + .3) c.ev('whoosh', tv + .3, .4);
      CAM(lt, .3);
      if (t < tm) etiqueta('A UNAS MAMÁS…', [0, 2.5, 1.2], lt - .02, 50, '#ffffff', true);
      else if (t < ti) etiqueta('¡ERA MENTIRA!', [0, 2.5, 1.2], lt - tm, 52, '#ff8a8a', true);
      else etiqueta('¡Y LO VIERON INQUIETO!', [0, 2.5, 1.2], lt - ti, 42, '#ffd75e', true);
      rotulo('Les dijeron que comió', 'azúcar… y era mentira', lt - .05, RY);
    }
  });

  // ---------- 4 · lo que alborota: primos, piñata y desvelada ----------
  escena('posada', {
    setup() { this.pz = posada();
      this.pi = pinata([.35, 2.75, .2]);
      this.yo = nino([-.5, -.45, .55], { logo: true });
      const pa = this.pa = group([0, -.5, .1], this.yo.brazos[1]); PM.pz(F.rect(.07, 2.3, .02), 0xc8a06a, [0, 1.15, 0], pa, { tinta: .008, papel: .03 }); sombraNo(pa);
      this.pr = [0, 1].map(i => { const p = nino([-2, -.45, -.15 - i * .1], { ropa: i ? 0x3dd6c6 : 0xff5b9b, pelo: i ? 'cola' : undefined, colPelo: 0x4a2a1a }); p.i = i; return p; });
      this.d = PM.despertador([1.05, 1.55, .7], .28, { h: 11 }); sombraNo(this.d); },
    update(lt, c) {
      const t = tw(lt), tpr = c.w('primos') - .15, tpi = c.w('piñata') - .15, tde = c.w('desvelada') - .15;
      this.pz.update(t);
      // primos corriendo detrás, de un lado al otro
      this.pr.forEach(p => { const x = -1.95 + ((t - tpr + .3) * 1.35 - p.i * .45); p.position.x = x; p.visible = x > -1.9 && x < 1.95;
        A.anda(p, t * 1.3 + p.i, 1, -.45); A.parpadea(p, t + p.i, .3); p.boca('abierta'); });
      // la piñata se mece y gira; el protagonista le pega con el palo
      const kp = t > tpi ? 1 : .3; this.pi.rotation.z = Math.sin(t * 3.4) * .22 * kp; this.pi.cuerpo.rotation.z = (t > tpi ? (t - tpi) * 2.4 : 0);
      const sw = t > tpi ? Math.max(0, Math.sin((t - tpi) * 9)) : 0, br = this.yo.brazos[1];
      br.rotation.z = br.r0 + 1.2 + sw * .5; this.pa.rotation.z = -br.rotation.z - .55 - sw * .5;
      A.parpadea(this.yo, t + .9, .4); this.yo.position.y = -.45 + Math.abs(Math.sin(t * 6)) * .05;
      // desvelada: el reloj marca tarde y bosteza… pero sigue acelerado
      this.d.scale.setScalar(pop(t, tde, .3)); this.d.hora(11.5 + .4 * ease(cl((t - tde) / 1.2))); this.d.suena(t, t > tde ? .5 : 0);
      const kb = t > tde + .1 ? 1 : 0; this.yo.boca(kb ? 'abierta' : 'feliz'); (this.yo.head.ojos ?? []).forEach(e => { if (kb) e.scale.y = .35; });
      this.yo.head.rotation.z = this.yo.head.r0 + (kb ? .18 : Math.sin(t * 6) * .05);
      if (t > tpr) c.ev('whoosh', tpr, .4); if (t > tpi) c.ev('pop', tpi, .3); if (t > tde) c.ev('ding', tde, .4);
      CAM(lt, .3);
      etiqueta('¡ES LA POSADA!', [0, 2.5, 1.2], lt - .02, 52, '#ffd75e', true);
      rotulo('Lo que los alborota', 'es la posada', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿te duraba días o se acababa esa noche? ----------
  escena('remate', {
    setup() { this.pz = posada();
      this.p = PM.chibi([0, -.38, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'ME DURABA', 'DÍAS', 0x3dd6c6, '#127a6e'], [1, 'SE ACABÓ', 'ESA NOCHE', 0xff5b9b, '#c2185b']].map(([i, l1, l2, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L; cartel([0, 0, 0], l1, l2, bo, ti, L); sombraNo(h); return h; });
      this.bo = PM.bolsaAguinaldo([1.05, .25, .9], { w: .46, h: .54 }); sombraNo(this.bo); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('días') - .2, tb = c.w('noche') - .25;
      this.pz.update(t);
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      // la bolsita a sus pies: llena, y al decir "noche" se vacía
      this.bo.mece(t, .4); this.bo.vacia(ease(cl((t - tb) / .8)));
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tu bolsita duraba días', 'o se acababa esa noche?', lt - .05, RY);
    }
  });
  P.cierre();
}
