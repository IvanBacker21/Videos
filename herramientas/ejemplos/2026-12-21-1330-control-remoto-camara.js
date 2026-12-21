// Short 21-dic 13:30 (~25 s) · CARTULINA CHIBI · ¿Tu control no le hace caso a la tele? Apúntalo a la cámara del celular.
// El control manda luz infrarroja (invisible para el ojo); el sensor de la cámara del celular sí la capta como un puntito morado que
// parpadea en un código distinto para cada botón. Truco: si no se ve ni con la cámara de selfie, son las pilas.
// Fuentes: Sony Support (revisar la señal infrarroja con la cámara), The Conversation (How do remote controls work), HowStuffWorks.
// Piezas nuevas: PM.controlRemoto (LED infrarrojo, botones, tapa y pilas), PM.celularCamara (app de cámara que ve el puntito).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-21-1330-control-remoto-camara.json OUT ../ejemplos/2026-12-21-1330-control-remoto-camara.js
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
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, MO = 0x9b5cff;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });

  // ---- sala: pared con rayitas, zoclo, piso de duela, ventana de noche y arbolito ----
  const sala = (o = {}) => { ambiente({ top: 0xf7e6c9, bottom: 0xf7e6c9, fog: 0xf7e6c9, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), 0xf3dcb8, [0, 15, -3], null, { tinta: false, papel: false });
    for (let i = -14; i <= 14; i++) PM.det(F.rect(.06, 30, 0), 0xecd0a6, [i * .5, 15, -2.99]);
    PM.pz(F.rect(30, .16, 0), 0xb5763f, [0, .08, -2.95], null, { tinta: .012, papel: false });
    PM.pz(F.rect(30, 3, 0), 0xc98f5a, [0, -1.5, .1], null, { tinta: false, papel: false });
    for (let i = -10; i <= 10; i++) PM.det(F.rect(.03, 3, 0), 0xb57b48, [i * .7, -1.5, .11]);
    PM.det(F.rect(30, .05, 0), 0x9c6436, [0, -.01, .12]);
    if (o.ventana !== false) { const v = group(o.ventana ?? [-1.05, 2.0, -2.8]);
      PM.pz(F.rect(.9, .8, .04), 0xffffff, [0, 0, 0], v, { tinta: .016, papel: .05 }); PM.det(F.rect(.8, .7, .03), 0x26305a, [0, 0, .02], v);
      for (const [x, y] of [[-.25, .2], [.2, .25], [.05, -.1], [-.15, -.2], [.28, -.05]]) PM.det(F.estrella(5, .035, .015), 0xffe08a, [x, y, .03], v);
      PM.det(F.rect(.03, .7, 0), 0xffffff, [0, 0, .035], v); PM.det(F.rect(.8, .03, 0), 0xffffff, [0, 0, .035], v); }
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // ---- tele plana con peli navideña en la pantalla (canvas) sobre su mueble ----
  const tele = (pos, w = 1.2) => { const g = group(pos), h = w * .6;
    PM.pz(F.rect(w * 1.05, .42, .04), 0x8b5a34, [0, -.21 - h * .5 - .06, -.1], g, { tinta: .016, papel: .05 });
    for (const sx of [-1, 1]) PM.det(F.rect(w * .4, .26, .02), 0x7a4c2a, [sx * w * .24, -.21 - h * .5 - .06, -.08], g);
    PM.pz(F.rect(.12, .1, .01), 0x2b2f4a, [0, -h * .5 - .03, -.05], g, { tinta: .01, papel: false });
    PM.pz(F.rect(w, h, .04), 0x1f2233, [0, 0, 0], g, { tinta: .016, papel: .05 });
    const cv = document.createElement('canvas'); cv.width = 320; cv.height = Math.round(320 * .6 * .9 / .94); const x = cv.getContext('2d'), W = cv.width, H = cv.height;
    const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1d2b5e'); gr.addColorStop(1, '#4a5fa8'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(W * .5, H * 1.05, W * .7, H * .3, 0, 0, 7); x.fill();
    x.fillStyle = '#c0392b'; x.fillRect(W * .58, H * .48, W * .26, H * .3); x.fillStyle = '#7b2d26'; x.beginPath(); x.moveTo(W * .55, H * .5); x.lineTo(W * .71, H * .3); x.lineTo(W * .87, H * .5); x.fill();
    x.fillStyle = '#ffd35c'; x.fillRect(W * .62, H * .55, W * .07, H * .08); x.fillRect(W * .74, H * .55, W * .07, H * .08);
    x.fillStyle = '#1e8a4c'; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(W * .12, H * (.72 - k * .14)); x.lineTo(W * .27, H * (.38 - k * .1)); x.lineTo(W * .42, H * (.72 - k * .14)); x.fill(); }
    x.fillStyle = '#ffd35c'; x.beginPath(); x.arc(W * .27, H * .2, W * .03, 0, 7); x.fill();
    x.fillStyle = '#ffffff'; for (let k = 0; k < 26; k++) { x.beginPath(); x.arc((k * 97) % W, (k * 53) % (H * .8), 2 + k % 3, 0, 7); x.fill(); }
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(W * .85, H * .15, W * .05, 0, 7); x.fill();
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(w * .94, h * .9), new THREE.MeshStandardMaterial({ map: tx, roughness: 1, metalness: 0, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .35 }));
    scr.position.z = .03; g.add(scr); PM.det(F.circ(.015), 0xff3b4e, [w * .44, -h * .47, .03], g); return g; };
  // objeto sostenido en la mano: grupo en la mano del brazo br; ang = hacia dónde apunta (0 = arriba, -PI/2 = derecha, PI/2 = izquierda)
  const enMano = (br, z = .1) => group([0, -.5, z], br);
  const orienta = (h, br, ang) => { h.rotation.z = -br.rotation.z + ang; };

  // ---------- 1 · gancho: aprieta el control, la tele ni caso; saca el celular ----------
  escena('gancho', {
    setup() { sala(); this.tv = tele([.72, 1.25, -.4], 1.15); this.pino = PM.pinoNavidad([-1.25, .02, -1.2], { s: .55 });
      this.p = prota([-.42, .02, .3], .62);
      this.hc = enMano(this.p.brazos[1], .12); this.rc = PM.controlRemoto([0, .2, 0], { s: .6 }, this.hc);
      this.hp = enMano(this.p.brazos[0], .1); this.cel = PM.celularCamara([0, .42, 0], { h: .95 }, this.hp);
      this.q = PM.pregunta([.72, 2.25, .2], .6, AM); },
    update(lt, c) {
      const t = tw(lt), p = this.p, b0 = p.brazos[0], b1 = p.brazos[1];
      const tp = [c.w('control') - .05, c.w('caso') - .1, c.w('tele?') - .05], ta = c.w('Apúntalo') - .25, tc = c.w('cámara') - .15;
      this.pino.update(t);
      let ap = 0; tp.forEach(x => { ap = Math.max(ap, Math.max(0, 1 - Math.abs(t - x) / .12)); if (t > x) c.ev('click', x, .25); }); this.rc.aprieta(1, ap);
      this.q.scale.setScalar(.6 * pop(t, tp[1] + .1) * Math.max(.001, 1 - ease(cl((t - ta) / .3)))); this.q.rotation.z = Math.sin(t * 3) * .1; if (t > tp[1] + .1) c.ev('pop', tp[1] + .1, .3);
      const kp = ease(cl((t - ta) / .4)), kc = ease(cl((t - tc + .3) / .4));
      // brazo derecho: apunta a la tele; luego cruza al frente para apuntarle al celular
      const golpe = t < ta ? Math.sin(t * 9) * .04 : 0;
      b1.rotation.z = b1.r0 + lerp(1.35 + golpe, -.25, kc); orienta(this.hc, b1, lerp(-Math.PI / 2 + .1, Math.PI / 2 + .25, kc));
      b0.rotation.z = b0.r0 - lerp(.1, .6, kp) - Math.sin(t * 3) * .02 * kp; orienta(this.hp, b0, 0);
      this.hp.visible = kp > .02; this.cel.scale.setScalar(Math.max(.001, kp)); this.cel.update(t, t > tc + .25 ? .6 + .4 * (Math.sin(t * 22) > 0 ? 1 : 0) : 0);
      if (t > ta) c.ev('whoosh', ta, .3); if (t > tc + .25) c.ev('ding', tc + .25, .3);
      A.parpadea(p, t, .9); respira(p, t, .02); habla(p, t);
      A.preocupa(p, t > tp[1] && t < tc ? .8 : .1); p.boca(t > tp[1] && t < ta ? 'apretada' : t > tc + .3 ? 'feliz' : 'abierta');
      A.ladea(p, t > tp[1] && t < ta ? .12 : 0, 1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('¿No cambia de canal?', 'apúntalo al celular', lt - .05, RY);
    }
  });

  // ---------- 2 · infrarrojo: tus ojos no ven nada; la cámara sí ve el puntito ----------
  escena('infrarrojo', {
    setup() { sala({ ventana: false });
      this.p = prota([-.78, .02, .3], .68);
      this.hc = enMano(this.p.brazos[1], .12); this.rc = PM.controlRemoto([0, .2, 0], { s: .62 }, this.hc);
      this.cel = PM.celularCamara([.72, 1.2, .5], { h: 1.45 });
      PM.pz(F.rect(.08, .55, .02), 0x2b2f4a, [.72, .2, .3], null, { tinta: .01, papel: .03 });
      PM.pz(F.rect(.5, .06, .02), 0x2b2f4a, [.72, -.05, .3], null, { tinta: .01, papel: .03 });
      this.ond = [0, 1, 2, 3, 4, 5].map(i => { const d = PM.det(F.elipse(.05, .022), 0xe0b8c8, [0, 0, .6]); d.i = i; return d; });
      this.L = cartel([-.25, 2.42, .9], 'LUZ INFRARROJA', MO, '#4b1fa8', 1.6, .38);
      this.mx = PM.marca([-.42, 1.62, .9], false, .55); this.mv = PM.marca([.72, 2.15, .9], true, .55); },
    update(lt, c) {
      const t = tw(lt), p = this.p, b1 = p.brazos[1], ti = c.w('infrarroja:') - .1, to = c.w('ojos') - .05, tc = c.w('cámara') - .1;
      b1.rotation.z = b1.r0 + 1.42 + Math.sin(t * 2) * .02; orienta(this.hc, b1, -Math.PI / 2 + .12);
      this.rc.aprieta(1, t > .2 && t < 3.4 ? .5 + .5 * Math.sin(t * 6) : 0);
      // "ondas" invisibles: rayitas muy tenues que viajan del control al celular
      const x0 = -.2, x1 = .45; this.ond.forEach(d => { const q = (t * .9 + d.i / 6) % 1; d.position.set(lerp(x0, x1, q), 1.08 + Math.sin(q * 14) * .05, .6); d.visible = t > ti; d.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI) * .9)); });
      const luz = t > tc ? ease(cl((t - tc) / .25)) * (.7 + .3 * (Math.sin(t * 20) > 0 ? 1 : 0)) : 0; this.cel.update(t, luz); if (t > tc) c.ev('ding', tc, .4);
      this.L.scale.setScalar(pop(t, ti)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > ti) c.ev('pop', ti, .4);
      this.mx.scale.setScalar(.55 * pop(t, to + .15)); if (t > to + .15) c.ev('pop', to + .15, .3);
      this.mv.scale.setScalar(.55 * pop(t, tc + .2)); this.mv.position.y = 2.15 + Math.sin(t * 4) * .02; if (t > tc + .2) c.ev('pop', tc + .2, .3);
      A.parpadea(p, t, .4); respira(p, t, .02, 1); habla(p, t, 1);
      A.preocupa(p, t > to && t < tc + .2 ? .9 : .1); p.boca(t > tc + .3 ? 'feliz' : 'abierta'); A.ladea(p, t > to && t < tc ? .15 : .03 * Math.sin(t * 2), -1);
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - (t > tc + .2 ? .9 + Math.sin(t * 6) * .08 : .15);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Luz infrarroja', 'invisible para tus ojos', lt - .05, RY);
    }
  });

  // ---------- 3 · clave: el puntito parpadea en código; cada botón tiene el suyo ----------
  const PAT = [[1, 0, 1, 1, 0], [0, 0, 1, 0, 1]];   // 1 = rayita larga, 0 = punto
  escena('clave', {
    setup() { sala({ ventana: false });
      this.cel = PM.celularCamara([-.3, 1.08, .4], { h: 1.95 });
      this.rc = PM.controlRemoto([.98, .72, .5], { s: 1.05 });
      this.row = PAT.map(pt => { const gg = group([-.3, 2.42, .9]); let x = 0; const ws = pt.map(v => v ? .3 : .1), tot = ws.reduce((a, b) => a + b, 0) + .1 * (pt.length - 1); x = -tot / 2;
        gg.s = pt.map((v, i) => { const w = ws[i], s = group([x + w / 2, 0, 0], gg); x += w + .1; PM.pz(v ? F.rect(w, .1, .05) : F.circ(.05), MO, [0, 0, 0], s, { tinta: .014, papel: .05 }); s.v = v; return s; }); return gg; });
      this.ring = PM.det(F.arco(.1, .025, 0, Math.PI * 2), AM, [0, 0, .7]); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('botón') - .2;
      const fase = t < tb ? 0 : 1, t0 = fase ? tb + .15 : .05, pt = PAT[fase];
      // secuencia: cada símbolo encendido (largo .32 s / corto .12 s) con huecos de .1 s, y se repite
      const dur = pt.map(v => v ? .32 : .12), ciclo = dur.reduce((a, b) => a + b, 0) + .1 * pt.length + .25;
      let q = (t - t0) % ciclo, on = -1; if (t >= t0) for (let i = 0; i < pt.length; i++) { if (q < dur[i]) { on = i; break; } q -= dur[i] + .1; if (q < 0) break; }
      this.cel.update(t, on >= 0 ? 1 : 0); this.rc.luz(0);
      this.row.forEach((gg, f) => { const k = f === fase ? pop(t, f ? tb + .05 : 0, .3) : Math.max(.001, f === 0 ? 1 - ease(cl((t - tb) / .2)) : .001); gg.scale.setScalar(k); gg.visible = k > .01;
        gg.s.forEach((s, i) => s.scale.setScalar(f === fase && i === on ? 1.35 : 1)); });
      if (t > tb + .05) c.ev('pop', tb + .05, .3);
      // la mano aprieta otro botón al decir "botón"
      const kd = Math.max(0, 1 - Math.abs(t - tb) / .25), kr = cl((t - tb) / .45); this.ring.visible = t > tb && kr < 1; this.ring.position.set(.98 + .04 * 1.05, .72 - .41 * 1.05, .75); this.ring.scale.setScalar(Math.max(.001, .5 + kr * 1.6)); this.ring.children[0].material.transparent = true; this.ring.children[0].material.opacity = 1 - kr;
      this.rc.aprieta(t < tb ? 1 : 0, t < tb ? .4 + .4 * Math.sin(t * 8) : 0); this.rc.aprieta(13, kd); if (t > tb) c.ev('click', tb, .3);
      this.rc.rotation.z = Math.sin(t * 2) * .04;
      cam([lerp(.1, 0, ease(cl(lt / 3))), 1.2, lerp(10.0, 9.6, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Un código por botón', 'la luz parpadea', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: ni con la cámara de selfie → cámbiale las pilas ----------
  escena('truco', {
    setup() { sala({ ventana: false });
      this.cel = PM.celularCamara([.78, 1.5, .4], { h: 1.3 });
      this.rc = PM.controlRemoto([-.55, 1.2, .5], { s: 1.45 });
      this.bn = PM.bateria([-1.15, .02, .8], { s: .55, nivel: 1, cara: 'feliz' });
      this.mx = PM.marca([.78, 2.35, .9], false, .5); this.mv = PM.marca([.78, 2.35, .95], true, .5); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('selfie,') - .3, tc = c.w('cámbiale') - .15, tpi = c.w('pilas.') - .1, tf = tpi + .3;
      const kv = cl((t - ts) / .35); this.cel.voltea(kv); const modo = kv > .5 ? 'selfie' : 'trasera';
      const ok = t > tf + .1; this.cel.update(t, ok ? .7 + .3 * (Math.sin(t * 22) > 0 ? 1 : 0) : 0, modo); if (ts > 0 && t > ts) c.ev('whoosh', ts, .3);
      this.mx.scale.setScalar(.5 * (t < tf ? pop(t, ts + .4) : .001)); this.mx.rotation.z = Math.sin(t * 3) * .08; if (t > ts + .4) c.ev('pop', ts + .4, .3);
      this.mv.scale.setScalar(.5 * pop(t, tf + .15, .25)); if (t > tf + .15) c.ev('ding', tf + .15, .4);
      // tapa: abre al "cámbiale", las pilas viejas salen volando y entran las nuevas, cierra
      const ka = ease(cl((t - tc) / .3)) * (1 - ease(cl((t - tf) / .25))); this.rc.abre(ka); if (t > tc) c.ev('click', tc, .3);
      const ks = cl((t - tpi + .25) / .3), ke = ease(cl((t - tpi - .05) / .25));
      this.rc.pilasG.forEach((pg, i) => { const s = i ? 1 : -1;
        if (ks < 1) { pg.position.set(s * .065 + s * ks * .5, ks * .8 - ks * ks * .3, .01 + ks * .3); pg.rotation.z = s * ks * 2.5; this.rc.pilas(0); }
        else { pg.position.set(s * .065, (1 - ke) * .6, .01); pg.rotation.z = 0; this.rc.pilas(1); } });
      if (t > tpi) c.ev('whoosh', tpi, .3); this.rc.luz(0);
      this.rc.rotation.z = Math.sin(t * 1.6) * .03;
      const kb = pop(t, tpi + .1); this.bn.scale.setScalar(.55 * kb); this.bn.position.y = .02 + Math.abs(Math.sin(t * 5)) * .08 * (t > tpi ? 1 : 0);
      A.parpadea(this.bn, t, .3); if (this.bn.cara) this.bn.cara('feliz'); this.bn.brazos.forEach((b, i) => b.rotation.z = (b.r0 ?? 0) + (i ? 1 : -1) * (.6 + .3 * Math.sin(t * 8 + i)));
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Ni con la de selfie', 'cámbiale las pilas', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿pilas o golpecitos? ----------
  escena('remate', {
    setup() { sala({ ventana: false }); this.pino = PM.pinoNavidad([1.25, .02, -1.2], { s: .55 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'LE CAMBIO\nLAS PILAS', VE, '#0d6b58'], [1, 'LE DOY\nGOLPECITOS', AM, '#8a5a00']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.25, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; });
      this.rc = PM.controlRemoto([.62, .3, .9], { s: .5 }); this.rc.rotation.z = -.4; },
    update(lt, c) {
      const t = tw(lt), ta = c.w('cambias') - .2, tb = c.w('golpecitos?') - .2;
      this.pino.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      // el control "recibe" golpecitos cuando sale ese letrero
      const kg = t > tb ? Math.abs(Math.sin((t - tb) * 14)) : 0; this.rc.position.y = .3 + kg * .05; this.rc.rotation.z = -.4 + kg * .08;
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Pilas o golpecitos?', 'cuando no responde', lt - .05, RY);
    }
  });
  P.cierre();
}
