// Short 16-dic 18:00 (~27 s) · CARTULINA CHIBI · Navidad Cósmica ep. 18: ¿Por qué la piñata de las posadas tiene siete picos?
// Frailes agustinos de Acolman (s. XVI) la usaron para evangelizar: siete picos = siete pecados capitales; romperla = vencerlos; dulces = premio.
// Ciencia: sin la vista se pierde el rumbo; en el estudio de Souman (Max Planck, 2009) gente vendada caminó en círculos.
// Fuentes: UNAM Global, México Desconocido, Max Planck (2009), Scientific American. Pieza nueva: PM.pinata (piñata de picos que revienta).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-16-1800-pinata-picos.json OUT ../ejemplos/2026-12-16-1800-pinata-picos.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x27306e, AM = 0xffc83d, RO = 0xff5b5b, ROSA = 0xff4f9a;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);

  // ---- personajes ----
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const venda = (p) => { const v = group([0, -.02, .08], p.head); PM.pz(F.rect(1.1, .22, .02), 0xd8283c, [0, 0, 0], v, { tinta: .01, papel: .04 });
    for (const [r, l] of [[-.5, .22], [-.15, .18]]) { const c = group([.52, -.02, -.01], v); c.rotation.z = r; PM.pz(F.rect(.07, l, .01), 0xd8283c, [0, -l / 2, 0], c, { tinta: .008, papel: false }); }
    return v; };
  const fraile = (pos, es = .62) => { const f = PM.chibi(pos, { ropa: 0x7a5232, falda: 0x7a5232, pantalon: 0x5a3a22, tenis: 0x5a3a22, pelo: 'copete', colPelo: 0x4a2e1a, boca: 'feliz', mira: 1, escala: es });
    PM.pz(F.elipse(.62, .5), 0x6a4528, [0, -.08, -.05], f.head, { tinta: .012, papel: .04 });                       // capucha detrás de la cabeza
    const c = group([0, .86, .09], f); PM.pz(F.rect(.56, .05, .02), 0xf3ead8, [0, 0, 0], c, { tinta: .006, papel: false });   // cordón
    PM.pz(F.rect(.04, .3, .01), 0xf3ead8, [.12, -.16, 0], c, { tinta: .006, papel: false }); return f; };
  const nino = (pos, es = .46, o = {}) => PM.chibi(pos, { ropa: 0xf3ead8, pantalon: 0xf3ead8, tenis: 0xc98a5a, piel: 0xc98a5a, pelo: 'copete', colPelo: 0x1e1410, boca: 'feliz', mira: -1, escala: es, ...o });
  const nina = (pos, es = .5) => PM.chibi(pos, { ropa: ROSA, falda: 0x7b5cff, pelo: 'cola', colPelo: 0x3a2416, boca: 'feliz', mira: 1, escala: es });

  // ---- escenarios ----
  const papelPicado = (y = 2.3, z = -.4) => { const g = group([0, y, z]); PM.det(P.tubo([[-2, .05], [2, .05]], .012, .012), 0xf3ead8, [0, 0, 0], g);
    const cs = [ROSA, AM, 0x2ec4a6, 0x3d6bff, 0xff7a3d, 0x9b5cff]; g.fs = [];
    for (let i = 0; i < 12; i++) { const f = group([-1.85 + i * .34, .05, 0], g); const c = cs[i % cs.length];
      const pts = [[-.13, 0], [.13, 0], [.13, -.24]]; for (let k = 0; k < 4; k++) pts.push([.13 - (k + .5) * .065, -.28 + (k % 2) * .04], [.13 - (k + 1) * .065, -.24]);
      PM.pz(F.poly(pts), c, [0, 0, 0], f, { tinta: .008, papel: .03 }); PM.det(F.circ(.03), 0xffffff, [0, -.12, .012], f); PM.det(F.estrella(4, .04, .015), 0xffffff, [-.06, -.07, .012], f);
      f.f = i * .9; g.fs.push(f); }
    g.update = t => g.fs.forEach(f => { f.rotation.z = Math.sin(t * 2.2 + f.f) * .1; }); return g; };
  const farol = (pos) => { const g = group(pos); PM.det(P.tubo([[0, .2], [0, .9]], .01, .01), 0x3a3a4a, [0, 0, -.02], g);
    PM.det(F.circ(.3), 0x5a5288, [0, 0, -.04], g);
    PM.pz(F.elipse(.16, .2), 0xff8a3d, [0, 0, 0], g, { tinta: .01, papel: .05 }); for (const x of [-.08, 0, .08]) PM.det(F.rect(.012, .34, .004), 0xe0662a, [x, 0, .012], g);
    PM.pz(F.rect(.14, .04, .02), 0x3a3a4a, [0, .2, .01], g, { tinta: .006, papel: false }); PM.pz(F.rect(.14, .04, .02), 0x3a3a4a, [0, -.2, .01], g, { tinta: .006, papel: false });
    g.update = t => { g.rotation.z = Math.sin(t * 1.8 + pos[0]) * .05; }; return g; };
  const posada = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const n = PM.nocheCalle();
    luces({ pos: [-3, 5, 8], hemi: 1.65, sol: 1.4, radio: 6 }); const pp = papelPicado(); const fs = [farol([-1.3, 1.95, -.3]), farol([1.3, 2.0, -.3])];
    return { update(t) { n.update && n.update(t); pp.update(t); fs.forEach(f => f.update(t)); } }; };
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // fachada del convento de Acolman (de papel): muro, portada con arco, espadaña con campanas y cruz
  const convento = (pos) => { const g = group(pos), PI = 0xe8d6b0, PO = 0xd2b98a;
    PM.pz(F.rect(2.6, 1.5, .04), PI, [0, .75, 0], g, { tinta: .016, papel: .08 });
    PM.pz(F.rect(1.1, 1.38, .03), PO, [0, .69, .03], g, { tinta: .012, papel: .06 });
    PM.det(F.rect(.5, .62, .004), 0x6a4528, [0, .31, .05], g); PM.det(F.circ(.25), 0x6a4528, [0, .62, .05], g);
    PM.det(F.circ(.14), 0x9fd0e8, [0, 1.12, .05], g); PM.det(F.circ(.1), 0xf3ead8, [0, 1.12, .055], g);
    for (const x of [-.47, .47]) PM.det(F.rect(.07, 1.3, .004), 0xc4a878, [x, .68, .05], g);
    PM.pz(F.rect(1.0, .62, .03), PI, [0, 1.8, -.01], g, { tinta: .014, papel: .06 });
    g.camps = [-.24, .24].map(x => { PM.det(F.rect(.26, .3, .004), 0x6a4528, [x, 1.78, .02], g); PM.det(F.circ(.13), 0x6a4528, [x, 1.93, .02], g);
      const c = group([x, 1.98, .04], g); PM.pz(F.poly([[-.08, -.17], [.08, -.17], [.05, -.02], [-.05, -.02]]), 0xd9a520, [0, 0, 0], c, { tinta: .006, papel: false }); return c; });
    PM.pz(F.rect(.05, .3, .02), 0x6a4528, [0, 2.24, 0], g, { tinta: .006, papel: false }); PM.pz(F.rect(.2, .05, .02), 0x6a4528, [0, 2.3, 0], g, { tinta: .006, papel: false });
    g.update = t => g.camps.forEach((c, i) => c.rotation.z = Math.sin(t * 3 + i * 1.5) * .15); return g; };
  // palo de piñata: pivote en un extremo, apunta a +y local
  const palo = (L = 1.0) => { const g = group([0, 0, .7]); PM.pz(F.rect(.06, L, .02), 0xb07a3a, [0, L / 2, 0], g, { tinta: .01, papel: .03 });
    for (let k = 0; k < 5; k++) PM.det(F.rect(.065, .04, .004), [RO, AM, 0x2ec4a6][k % 3], [0, L * .45 + k * .1, .012], g, .4); return g; };
  const mano = (p, i) => { p.updateMatrixWorld(true); const v = new THREE.Vector3(0, -.5, .08); p.brazos[i].localToWorld(v); return v; };

  // ---------- 1 · gancho: posada; la piñata se mece y sus siete picos brillan uno por uno ----------
  escena('gancho', {
    setup() { this.s = posada(); this.pi = PM.pinata([-.25, 1.5, .5], { cuerda: 1.3 }); this.pi.scale.setScalar(.95);
      this.p = prota([.98, .02, .55], .56); this.q = PM.letrero([.98, 1.55, .7], '?', { w: .4, h: .44, hilos: false, color: 0xffffff, borde: 0x3d6bff, tinta: '#1d3fa0' }); },
    update(lt, c) {
      const t = tw(lt), pi = this.pi, p = this.p; this.s.update(t); pi.mece(t, .8);
      const t7 = c.w('siete') - .05;
      for (let i = 0; i < 7; i++) { const ti = .3 + i * (t7 + .55 - .3) / 7, k = cl((t - ti) / .45); pi.brilla(i, k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0); if (t > ti) c.ev('pop', ti, .3); }
      A.parpadea(p, t, 1.2); respira(p, t, .02, 1); A.ladea(p, .25 + Math.sin(t * 2) * .05, -1); p.boca(t > 1.0 ? 'abierta' : 'feliz'); A.preocupa(p, .35);
      const pb = p.brazos[1]; pb.rotation.z = pb.r0 + .9 + Math.sin(t * 4) * .05; habla(p, t);
      this.q.scale.setScalar(pop(t, .6, .35)); this.q.rotation.z = Math.sin(t * 3) * .08; if (t > .6) c.ev('pop', .6, .5);
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 18', lt - .05, RY);
    }
  });

  // ---------- 2 · Acolman: un fraile enseña con la piñata; cada pico se numera (siete pecados) ----------
  escena('acolman', {
    setup() { dia(); this.cv = convento([0, 0, -1.2]); this.f = fraile([-1.0, .02, .5], .6); this.n = nino([1.08, .02, .55], .44);
      this.pi = PM.pinata([.42, 1.38, .45], { cuerda: 1.4 }); this.pi.scale.setScalar(.74);
      this.tags = Array.from({ length: 7 }, (_, i) => { const [x, y] = this.pi.punta(i, .2); return PM.letrero([x, y, .1], String(i + 1), { w: .3, h: .3, hilos: false, color: 0xffffff, borde: RO, tinta: '#a02a20' }, this.pi.cu); });
      this.pe = cartel([.42, 2.42, .8], 'PECADOS', RO, '#a02a20', 1.05, .34); },
    update(lt, c) {
      const t = tw(lt), f = this.f, n = this.n, pi = this.pi; this.cv.update(t); pi.mece(t, .25);
      A.parpadea(f, t, .5); respira(f, t); habla(f, t); f.boca(Math.sin(t * 9) > 0 ? 'abierta' : 'feliz');
      const fb = f.brazos[1]; fb.rotation.z = fb.r0 + 1.5 + Math.sin(t * 2.5) * .08;
      A.parpadea(n, t, 1.4); respira(n, t, .02, 2); A.ladea(n, .15, 1); n.boca(t > 2.6 ? 'abierta' : 'feliz');
      const tc = c.w('cada') - .1, tp = c.w('pecado.') + .1;
      this.tags.forEach((g, i) => { const ti = tc + i * (tp - tc) / 7; g.scale.setScalar(pop(t, ti, .3)); g.rotation.z = -pi.cu.parent.rotation.z; if (t > ti) c.ev('pop', ti, .35); });
      for (let i = 0; i < 7; i++) { const ti = tc + i * (tp - tc) / 7, k = cl((t - ti) / .4); pi.brilla(i, k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0); }
      this.pe.scale.setScalar(pop(t, tp + .05, .35)); this.pe.rotation.z = Math.sin(t * 2.4) * .03; if (t > tp + .05) c.ev('ding', tp + .05, .45);
      cam([lerp(-.05, .05, ease(cl(lt / 4.2))), 1.2, 10.3], [lerp(-.05, .05, ease(cl(lt / 4.2))), 1.15, 0], 34);
      rotulo('Acolman, siglo XVI:', 'cada pico, un pecado', lt - .05, RY);
    }
  });

  // ---------- 3 · premio: ¡PAZ! la piñata revienta y caen dulces, naranjas y cañas ----------
  escena('premio', {
    setup() { this.s = posada(); this.pi = PM.pinata([-.15, 1.62, .45], { cuerda: 1.2, piso: -1.55 }); this.pi.scale.setScalar(.95);
      this.p = prota([.78, .02, .55], .6); this.v = venda(this.p); this.pa = palo(1.05); this.ni = nina([-1.1, .02, .5], .5);
      this.cf = PM.confeti({ n: 30, z: .95 }); this.pr = cartel([-.15, 2.25, .9], '¡PREMIO!', AM, '#8a5a00', 1.15, .42); this.kr = cartel([.25, 1.95, .95], '¡CRAC!', 0xff8fc0, '#d6286a', .85, .36); },
    update(lt, c) {
      const t = tw(lt), pi = this.pi, p = this.p, th = .3; this.s.update(t);
      pi.mece(t, t < th ? .6 : .6 * Math.max(0, 1 - (t - th) * 2)); pi.rompe(t, th); if (t > th) { c.ev('crack', th, .8); c.ev('pop', th + .05, .6); }
      this.cf.estalla(t, th, [-.15, 1.62]);
      this.kr.scale.setScalar(pop(t, th, .2) * Math.max(.001, 1 - ease(cl((t - th - .5) / .2)))); this.kr.rotation.z = -.12;
      // golpe: el palo baja desde arriba hacia la piñata y luego festeja
      const br = p.brazos[0], kg = t < th - .15 ? 0 : ease(cl((t - th + .15) / .15)), fest = ease(cl((t - th - .5) / .3));
      br.rotation.z = br.r0 - lerp(2.3, 1.6, kg) + fest * .4 + (fest > 0 ? Math.sin(t * 8) * .1 : 0);
      const h = mano(p, 0); this.pa.position.set(h.x, h.y, .72); this.pa.rotation.z = lerp(-.45, .62, kg) - fest * .9 + (fest > 0 ? Math.sin(t * 8) * .1 : 0);
      A.parpadea(p, t, 1.1); respira(p, t, .02, 1); p.boca(t > th ? 'abierta' : 'apretada');
      const b2 = p.brazos[1]; b2.rotation.z = b2.r0 + fest * 2.2 + Math.sin(t * 8) * .1 * fest;
      const ni = this.ni; A.parpadea(ni, t, .4); ni.position.y = .02 + (t > th ? Math.abs(Math.sin(t * 7)) * .1 : 0); ni.boca(t > th ? 'abierta' : 'feliz');
      ni.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? 1 : -1) * lerp(.2, 2.3, ease(cl((t - th - .1) / .3))) + Math.sin(t * 8 + i) * .1);
      const tpr = c.w('premio.') - .15; this.pr.scale.setScalar(pop(t, tpr, .35)); this.pr.rotation.z = Math.sin(t * 2.4) * .04; if (t > tpr) c.ev('ding', tpr, .5);
      cam([0, 1.2, lerp(10.2, 10.5, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('Romperla = vencerlos;', 'los dulces, el premio', lt - .05, RY);
    }
  });

  // ---------- 4 · vendado: le pega al aire, se marea; vista desde arriba: sus huellas hacen un círculo ----------
  escena('vendado', {
    setup() { this.s = posada(); this.pi = PM.pinata([-.82, 1.72, .4], { cuerda: 1.1 }); this.pi.scale.setScalar(.72);
      this.p = prota([.55, .02, .55], .6); this.v = venda(this.p); this.pa = palo(1.0);
      this.ai = cartel([1.0, 2.25, .85], '¡AL AIRE!', 0x7b5cff, '#4a2aa0', 1.05, .36);
      this.qs = [[.2, 1.75, -.2], [.55, 1.95, .1], [.9, 1.72, .25]].map(([x, y, r]) => { const L = cartel([x, y, .8], '?', 0x3d6bff, '#1d3fa0', .34, .38); L.r = r; return L; });
      // vista desde arriba (tapa todo lo de atrás)
      const B = this.B = group([0, 0, 1.5]); PM.pz(F.rect(7, 9, .01), 0xd8b886, [0, 1.1, 0], B, { tinta: false, papel: .08 });
      for (let i = -6; i <= 6; i++) { PM.det(F.rect(.012, 9, .002), 0xc4a272, [i * .42, 1.1, .01], B); PM.det(F.rect(7, .012, .002), 0xc4a272, [0, 1.1 + i * .42, .01], B); }
      this.C = [-.25, 1.05], this.R = .62;
      this.hu = Array.from({ length: 22 }, (_, i) => { const g = group([0, 0, .04], B); const s = i % 2 ? 1 : -1; PM.det(F.elipse(.035, .055), 0x7a5a3a, [s * .04, 0, 0], g); PM.det(F.circ(.02), 0x7a5a3a, [s * .04, .07, 0], g); g.visible = false; return g; });
      const C = this.C; this.x0 = PM.det(F.estrella(4, .09, .02), RO, [C[0], C[1] - this.R, .05], B);
      this.ini = cartel([C[0], C[1] - this.R - .22, .06], 'INICIO', 0x2ec4a6, '#13705e', .62, .22, B);
      const w = this.w = group([0, 0, .08], B); PM.pz(F.elipse(.2, .12), 0x3d6bff, [0, 0, 0], w, { tinta: .01, papel: .04 }); PM.pz(F.circ(.12), 0x3a2416, [0, 0, .02], w, { tinta: .01, papel: .04 });
      PM.det(F.rect(.25, .05, .004), 0xd8283c, [0, .02, .04], w); for (const sx of [-1, 1]) PM.pz(F.circ(.05), 0xe8b48c, [sx * .22, .05, .01], w, { tinta: .006, papel: false });
      this.pt = PM.pinata([.75, 2.0, .06], { cuerda: .3, n: 7, dulces: 0 }, B); this.pt.scale.setScalar(.42);
      this.ci = cartel([-.25, 2.12, .1], '¡EN CÍRCULOS!', RO, '#a02a20', 1.3, .36, B); B.visible = false; },
    update(lt, c) {
      const t = tw(lt), pi = this.pi, p = this.p, tf = c.w('fallas') - .05, tcut = c.w('hay') - .05, tsv = c.w('Sin') - .1; this.s.update(t); pi.mece(t, .5);
      const B = this.B, vb = t >= tcut; B.visible = vb;
      if (!vb) {
        // swing al aire (la piñata está del otro lado)
        const br = p.brazos[0], kg = ease(cl((t - tf + .1) / .2)), vuelta = t > tsv ? ease(cl((t - tsv) / 1.8)) : 0;
        br.rotation.z = br.r0 - lerp(2.3, 1.2, kg) * (1 - vuelta * .5);
        const h = mano(p, 0); this.pa.position.set(h.x, h.y, .72); this.pa.rotation.z = lerp(-.5, -2.2, kg) * (1 - vuelta) + vuelta * 2.0; if (t > tf) c.ev('whoosh', tf, .6);
        this.ai.scale.setScalar(pop(t, tf + .15, .3) * Math.max(.001, 1 - ease(cl((t - tsv) / .3)))); this.ai.rotation.z = .08; if (t > tf + .15) c.ev('pop', tf + .15, .5);
        // se marea: gira, se tambalea y salen signos de interrogación
        p.rotation.z = Math.sin(t * 4.5) * .16 * vuelta; p.position.x = .55 + Math.sin(t * 2.6) * .22 * vuelta; A.ladea(p, .25 * vuelta * Math.sin(t * 3), 1);
        this.pa.position.x += 0; A.parpadea(p, t, 1.1); respira(p, t, .02, 1); A.preocupa(p, .6); p.boca(t > tf ? 'abierta' : 'apretada');
        const b2 = p.brazos[1]; b2.rotation.z = b2.r0 + .5 + Math.sin(t * 5) * .2;
        this.qs.forEach((L, i) => { const ti = tsv + .4 + i * .45; L.scale.setScalar(pop(t, ti, .3)); L.rotation.z = L.r + Math.sin(t * 4 + i) * .1; L.position.y = [1.75, 1.95, 1.72][i] + Math.sin(t * 3 + i) * .04; if (t > ti) c.ev('pop', ti, .4); });
        cam([0, 1.2, 10.3], [0, 1.15, 0], 34);
        rotulo('Sin ver, tu cerebro', 'pierde el rumbo', lt - .05, RY);
      } else {
        // vista desde arriba: camina vendado y sus huellas cierran un círculo (la piñata, en otro lado)
        const lb = t - tcut, k = ease(cl(lb / 2.6)), [cx, cy] = this.C, R = this.R, a = -Math.PI / 2 + k * Math.PI * 1.9;
        const w = this.w; w.position.set(cx + Math.cos(a) * R, cy + Math.sin(a) * R, .08); w.rotation.z = a + Math.sin(t * 9) * .08;
        this.hu.forEach((g, i) => { const ka = (i + 1) / this.hu.length * 1.9 * Math.PI, ai = -Math.PI / 2 + ka; g.visible = ka < k * Math.PI * 1.9 - .15;
          g.position.set(cx + Math.cos(ai) * R, cy + Math.sin(ai) * R, .04); g.rotation.z = ai; });
        if (lb > .3) c.ev('click', tcut + .3, .25);
        this.pt.mece(t, .3); this.x0.scale.setScalar(pop(lb, .1, .3)); this.ini.scale.setScalar(pop(lb, .15, .3));
        const tci = c.w('círculos.') - .1; this.ci.scale.setScalar(pop(t, tci, .35)); this.ci.rotation.z = Math.sin(t * 2.4) * .03; if (t > tci) c.ev('ding', tci, .5);
        cam([0, 1.2, 10.3], [0, 1.15, 0], 34);
        rotulo('Vendado, hay quien', 'camina en círculos', lt - tcut - .05, RY);
      }
    }
  });

  // ---------- 5 · remate: ¿piñata de picos o de personaje? ----------
  escena('remate', {
    setup() { this.s = posada();
      this.p = prota([.18, .02, .45], .72);
      this.ls = [[0, 'DE PICOS', ROSA, '#a0185a'], [1, 'DE PERSONAJE', 0x3d6bff, '#1d3fa0']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .56, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('picos') - .2, tb = c.w('personaje?') - .2; this.s.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .18 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      this.p.piernas.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (.1 + .06 * Math.sin(t * 3)));
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Tu piñata es de', 'picos o de personaje?', lt - .05, RY);
    }
  });
  P.cierre();
}
