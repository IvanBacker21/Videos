// Short 29-dic 13:30 (~27 s) · CARTULINA CHIBI · ¿Por qué a las doce tu feliz año se queda en "enviando"?
// A medianoche millones mandan mensajes y fotos al mismo tiempo; cada antena atiende a cierta cantidad de gente a la vez y el resto hace fila
// (congestión, como la hora pico). No es falla de tu celular. Truco: mándalo antes o unos minutos después.
// Fuentes: Elite Daily (Verizon: "heavy traffic can cause a momentary slow down"), CTV News (Wireless networks brace for frenzy of New Year's texts).
// Piezas nuevas: PM.celularChat (celular con chat y estado enviando/enviado/error) y PM.burbujaMensaje (burbuja de chat chibi).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-29-1330-feliz-ano-enviando.json OUT ../ejemplos/2026-12-29-1330-feliz-ano-enviando.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, NOCHE = 0x27306e;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const cuarto = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const noche = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const n = PM.nocheCalle(); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.4, radio: 6 }); return n; };
  const mano = (p, i) => group([0, -.55, .12], p.brazos[i]);
  const ICON = ['puntos', 'corazon', 'foto'], COLB = [0xc9f5b4, 0xffffff];
  // burbujas que salen de las casas y suben al cielo (k = cuántas se ven)
  const subida = (n, z = -1.6) => { const bs = []; for (let i = 0; i < n; i++) { const b = PM.burbujaMensaje([0, 0, z], { w: .42 + (i % 3) * .06, icono: ICON[i % 3], color: COLB[i % 2] }); b.f = (i * .37) % 1; b.x = -2.1 + 4.2 * ((i * 7) % n) / (n - 1); b.ph = i; bs.push(b); }
    return (t, k) => bs.forEach((b, i) => { const u = (t * .32 + b.f) % 1; b.visible = i < k * n; b.position.set(b.x + Math.sin(t * 2 + b.ph) * .08, .55 + u * 3.6, z); b.scale.setScalar(Math.max(.001, Math.min(1, u * 8) * Math.min(1, (1 - u) * 6))); b.rotation.z = Math.sin(t * 3 + b.ph) * .12; A.parpadea(b, t, b.ph * .7); }); };

  // ---------- 1 · gancho: dan las doce, confeti… y su feliz año se queda en "enviando" ----------
  escena('gancho', {
    setup() { cuarto();
      this.re = PM.relojPlaza([.95, 0, -1.2], { s: .6 });
      this.p = prota([-.35, .02, .3], .7);
      this.m = mano(this.p, 1); this.ce = PM.celularChat([0, .05, .1], { h: 1.35, texto: '¡FELIZ\nAÑO!', estado: 'enviando' }, this.m);
      this.co = PM.confeti({ n: 26, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 });
      this.L = cartel([.3, 2.45, 1.0], 'ENVIANDO…', RO, '#c62828', 1.3, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, te = c.w('enviando') - .1;
      this.re.update(t, 0); this.co.lluvia(t, 1); this.ce.update(t);
      const br = p.brazos[1]; br.rotation.z = br.r0 + 1.25 + Math.sin(t * 4) * .03; this.m.rotation.z = -br.rotation.z + .05;
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - (t > te ? 1.6 + Math.sin(t * 8) * .15 : .4);
      A.parpadea(p, t, .9); respira(p, t); habla(p, t);
      p.boca(t < te ? 'feliz' : 'abierta'); A.preocupa(p, t > te ? .9 : 0); A.ladea(p, t > te ? .2 : 0, 1);
      this.L.scale.setScalar(pop(t, te)); this.L.rotation.z = Math.sin(t * 2.4) * .05; if (t > te) c.ev('pop', te, .3);
      if (t > .05) c.ev('whoosh', .05, .5);
      cam([0, 1.2, lerp(10.4, 9.4, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Tu feliz año no sale?', 'a las doce en punto', lt - .05, RY);
    }
  });

  // ---------- 2 · millones: de todas las casas salen mensajes al mismo tiempo ----------
  escena('millones', {
    setup() { this.n = noche();
      this.ce = PM.celularChat([-.75, 1.05, .9], { h: .9, texto: '¡FELIZ\nAÑO!', estado: 'enviando', cara: 'feliz' });
      this.su = subida(16);
      this.L = cartel([.45, 2.4, 1.2], 'NO ES TU CELULAR', AZ, '#1f3f9e', 1.6, .32);
      this.M = cartel([.45, 1.85, 1.2], '¡MILLONES!', AM, '#8a5a00', 1.2, .32); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('celular') - .2, tm = c.w('millones') - .1, tf = c.w('tiempo') - .2;
      this.n.update(t); this.ce.update(t); A.parpadea(this.ce, t, .4); this.ce.rotation.z = Math.sin(t * 2) * .06;
      this.ce.scale.setScalar(1 - ease(cl((t - tm) / .4)) * .999); this.ce.visible = t < tm + .45;
      this.su(t + 2, cl((t - tm + .3) / 1.6));
      this.L.scale.setScalar(pop(t, tc) * (1 - ease(cl((t - tm - .2) / .3)) * .999)); this.L.visible = t < tm + .6; this.L.rotation.z = Math.sin(t * 2.2) * .04;
      this.M.scale.setScalar(pop(t, tm + .1)); this.M.rotation.z = Math.sin(t * 2.6) * .05; this.M.position.y = 2.15;
      if (t > tc) c.ev('pop', tc, .3); if (t > tm) c.ev('pop', tm + .1, .3); if (t > tf) c.ev('whoosh', tf, .4);
      cam([0, 1.2, lerp(9.8, 10.6, ease(cl(lt / 4.2)))], [0, 1.15, 0], 34);
      rotulo('Millones a la vez', 'mensajes y fotos', lt - .05, RY);
    }
  });

  // ---------- 3 · antena: atiende a unos cuantos; los demás hacen fila ----------
  escena('antena', {
    setup() { this.n = noche();
      this.to = PM.torreCel([.95, 0, .2], { alto: 1.7, escala: 1 });
      this.bs = []; for (let i = 0; i < 9; i++) { const b = PM.burbujaMensaje([0, 0, .6], { w: .4, icono: ICON[i % 3], color: COLB[i % 2] }); b.ph = i; this.bs.push(b); }
      this.L = cartel([-.65, 1.45, 1.2], 'HACEN FILA', RO, '#c62828', 1.3, .32);
      this.V = cartel([.62, 2.4, 1.0], 'UNOS A LA VEZ', VE, '#0d6b58', 1.25, .28); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('antena') - .2, tv = c.w('vez') - .3, tf = c.w('fila') - .2;
      const k = cl((t - ta) / .4); this.to.update(t, k);
      // fila: cada 0.8 s la primera burbuja sube a la antena con un pop y las demás avanzan un lugar
      const av = Math.max(0, t - .6) / .8, paso = Math.floor(av), fr = ease(cl((av - paso) / .35));
      this.bs.forEach((b, i) => { const q = i - paso - fr; A.parpadea(b, t, b.ph * .6);
        if (q > -1) { const x = .55 - (q + 1) * .44; b.position.set(x, .32 + Math.abs(Math.sin(t * 6 + i)) * .04 * (q > 0 ? 1 : 0), .6); b.scale.setScalar(q < 0 ? Math.max(.001, 1 + q) : 1); b.visible = x > -1.3; b.rotation.z = Math.sin(t * 4 + i) * .06; b.boca(q > 2 ? 'triste' : 'feliz'); }
        else { b.visible = false; } });
      this.V.scale.setScalar(pop(t, tv)); this.V.rotation.z = Math.sin(t * 2.2) * .04;
      this.L.scale.setScalar(pop(t, tf)); this.L.rotation.z = Math.sin(t * 2.6) * .05;
      if (t > ta) c.ev('ding', ta, .3); if (t > tv) c.ev('pop', tv, .3); if (t > tf) c.ev('pop', tf, .3);
      cam([0, 1.2, lerp(10.5, 10.0, ease(cl(lt / 4.2)))], [0, 1.15, 0], 34);
      rotulo('Cada antena', 'atiende a unos cuantos', lt - .05, RY);
    }
  });

  // ---------- 4 · tráfico: embotellamiento de mensajes… truco: mándalo antes y pasa directo ----------
  escena('trafico', {
    setup() { this.n = noche();
      PM.pz(F.rect(6, .5, .02), 0x4a4f63, [0, .12, .2], null, { tinta: .01, papel: .04 });
      for (let i = 0; i < 8; i++) PM.det(F.rect(.3, .05), 0xffffff, [-2.6 + i * .75, .12, .23]);
      this.bs = []; for (let i = 0; i < 8; i++) { const b = PM.burbujaMensaje([-1.2 + i * .42, .52, .5], { w: .4, icono: ICON[i % 3], color: COLB[i % 2] }); b.ph = i; b.x = -1.45 + i * .42; this.bs.push(b); }
      this.H = cartel([0, 2.4, 1.2], 'HORA PICO', AM, '#8a5a00', 1.2, .32);
      this.p = prota([-.45, .02, .5], .66); this.m = mano(this.p, 1);
      this.ce = PM.celularChat([0, .05, .1], { h: 1.35, texto: '¡FELIZ\nAÑO!', estado: 'enviando' }, this.m);
      this.T = cartel([.55, 2.4, 1.2], 'ANTES O DESPUÉS', VE, '#0d6b58', 1.5, .32);
      this.ok = group([.75, 1.55, 1.0]); PM.pz(F.circ(.26), VE, [0, 0, 0], this.ok, { tinta: .014, papel: .04 });
      P_check(this.ok); },
    update(lt, c) {
      const t = tw(lt), th = c.w('tráfico') - .1, tt = c.w('mándalo') - .25, ta = c.w('antes') - .15;
      this.n.update(t); const fase2 = t > tt;
      this.bs.forEach((b, i) => { b.visible = !fase2; A.parpadea(b, t, b.ph * .5); const avanza = Math.max(0, Math.sin(t * 1.6 + i * .3)) * .05;
        b.position.set(b.x + avanza, .52 + Math.abs(Math.sin(t * 7 + i * 2)) * .03, .5); b.rotation.z = Math.sin(t * 5 + i) * .05; b.boca(t > th ? 'triste' : 'feliz'); });
      this.H.visible = !fase2; this.H.scale.setScalar(pop(t, th)); this.H.rotation.z = Math.sin(t * 2.4) * .05;
      const p = this.p; p.visible = fase2; this.ce.visible = fase2; this.T.visible = fase2; this.ok.visible = fase2;
      if (fase2) { const br = p.brazos[1]; br.rotation.z = br.r0 + 1.25 + Math.sin(t * 4) * .03; this.m.rotation.z = -br.rotation.z + .05;
        const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - (t > ta + .3 ? 2.0 + Math.sin(t * 6) * .1 : .4);
        this.ce.estado(t > ta + .3 ? 'enviado' : 'enviando'); this.ce.update(t);
        A.parpadea(p, t, .3); respira(p, t); habla(p, t); p.boca(t > ta + .3 ? 'feliz' : 'abierta'); A.ladea(p, .12 * Math.sin(t * 2), 1);
        this.T.scale.setScalar(pop(t, ta)); this.T.rotation.z = Math.sin(t * 2.2) * .04;
        this.ok.scale.setScalar(pop(t, ta + .3)); this.ok.rotation.z = Math.sin(t * 3) * .08; }
      if (t > th) c.ev('pop', th, .3); if (t > tt) c.ev('whoosh', tt, .4); if (t > ta + .3) c.ev('ding', ta + .3, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      if (!fase2) rotulo('Como la hora pico', 'todos a la vez', lt - .05, RY);
      else rotulo('Truco', 'mándalo antes o después', lt - tt - .05, RY);
    }
  });
  function P_check(g) { PM.det(P.tubo([[-.12, .0], [-.03, -.09], [.13, .1]], .035, .035), 0xffffff, [0, 0, .03], g); }

  // ---------- 5 · remate: ¿a las doce o al otro día? ----------
  escena('remate', {
    setup() { cuarto();
      this.co = PM.confeti({ n: 18, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'A LAS DOCE', AM, '#8a5a00'], [1, 'AL OTRO DÍA', AZ, '#1f3f9e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .6, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('doce') - .2, tb = c.w('otro') - .25;
      this.co.lluvia(t, .6);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y tú cuándo lo mandas?', 'a las doce o al otro día', lt - .05, RY);
    }
  });
  P.cierre();
}
