// Short 4-dic 21:30 (LARGO ~38 s) · CARTULINA CHIBI · Si hay tantas estrellas, ¿por qué de noche el cielo es negro? (paradoja de Olbers)
// Universo infinito y eterno → cada mirada acabaría en una estrella. Sorpresa: la primera respuesta la dio Edgar Allan Poe (Eureka, 1848).
// El universo tiene ~13 800 millones de años: la luz lejana aún no llega. Además se expande y estira la luz más antigua hasta microondas
// (fondo cósmico): una partecita de la "lluvia" de las teles analógicas. Fuentes: AMNH, Penn State, Caltech, Scientific American, NPR.
// Pieza nueva: PM.teleVieja (tele de perilla con lluvia animada y "partecita" amarilla).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-04-2130-cielo-negro.json OUT ../ejemplos/2026-12-04-2130-cielo-negro.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x27306e, ESP = 0x232a63, AM = 0xffd36b;
  const amb = c => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const noche = () => { amb(NOCHE); const n = PM.nocheCalle({ estrellas: 40 }); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.4, radio: 6 }); return n; };
  const espacio = () => { amb(ESP); const n = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.4, radio: 6 }); return n; };
  const cuarto = () => { amb(0xf6d7b8); const k = PM.cuarto({ ventana: [-1.0, 2.0], noche: true }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const estrellita = (pos, s = 1, c = 0xffffff, par = null) => { const e = PM.pz(F.estrella(5, .09 * s, .04 * s), c, pos, par, { tinta: .01, papel: .03 }); e.traverse(m => { if (m.isMesh) m.castShadow = false; }); return e; };
  // lentes oscuros sobre la cara de un chibi (g.scale para que aparezcan)
  const lentesSol = p => { const g = group([0, -.01, .05], p.head);
    for (const sx of [-1, 1]) { PM.pz(F.elipse(.15, .11), 0x1f1b2e, [sx * .19, 0, 0], g, { tinta: .012, papel: false }); PM.det(F.elipse(.04, .025), 0x6a6f8f, [sx * .19 - .05, .04, .012], g); }
    PM.det(F.rect(.12, .03, .01), 0x1f1b2e, [0, .03, .006], g); g.scale.setScalar(.001); return g; };
  // capa de luz que cubre el cielo (opacidad 0..1)
  const capaLuz = (z, c = 0xfff1c4) => { const g = PM.det(F.rect(30, 30, 0), c, [0, 6, z], null); const m = g.children[0]; m.material = m.material.clone(); m.material.transparent = true; m.material.opacity = 0; m.material.depthWrite = false; g.op = k => { m.material.opacity = k; g.visible = k > .01; }; g.op(0); return g; };

  // ---------- 1 · gancho: el cielo se llena de estrellas… y sigue negro ----------
  escena('gancho', {
    setup() { this.n = noche();
      this.p = PM.chibi([.35, .02, .4], { logo: true, boca: 'abierta', mira: -1, escala: .8 });
      let sm = 9; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.es = Array.from({ length: 34 }, () => { const e = estrellita([(rnd() - .5) * 2.8, 1.9 + rnd() * 1.0, -1.0], .5 + rnd() * .7, rnd() < .3 ? 0xfff2a8 : 0xffffff); e.f = rnd(); e.k = .7 + rnd() * .5; return e; });
      this.q = PM.pregunta([.95, 2.1, 1.0], 1.0); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('miles') - .1, te = c.w('estrellas') - .1, tn = c.w('negro') - .1;
      A.parpadea(this.p, t + .35, .3); respira(this.p, t); this.n.update(t);
      // van apareciendo miles de estrellitas (de las primeras palabras hasta "estrellas")
      this.es.forEach((e, i) => { const t0 = lerp(tm, te + .4, e.f); e.scale.setScalar(pop(t, t0, .3) * e.k * (.8 + .2 * Math.sin(t * 4 + i))); });
      // señala arriba, se queda viendo
      const br = this.p.brazos[0], kb = ease(cl((t - tm) / .3)); br.rotation.z = br.r0 - lerp(.1, 2.3, kb) + Math.sin(t * 3) * .05 * kb;
      A.ladea(this.p, t > tn ? .25 : 0, -1); A.preocupa(this.p, t > tn ? .7 : 0); this.p.boca(t > tn + .5 ? 'apretada' : 'abierta'); if (t < tn + .5) habla(this.p, t);
      this.q.scale.setScalar(pop(t, tn, .4)); this.q.rotation.z = Math.sin(t * 3) * .12;
      if (t > tm) c.ev('whoosh', tm, .5); if (t > te) c.ev('ding', te, .4); if (t > tn) c.ev('pop', tn, .5);
      CAM(lt, .3);
      if (t > tn) etiqueta('¿NEGRO?', [-.7, .95, 1.3], lt - tn, 56, '#ffffff', true);
      rotulo('¿Por qué el cielo', 'es negro de noche?', lt - .05, RY);
    }
  });

  // ---------- 2 · universo infinito: cada mirada termina en una estrella → la noche brillaría ----------
  escena('infinito', {
    setup() { this.n = espacio(); this.luz = capaLuz(-1.5);
      this.p = PM.chibi([0, .02, .5], { logo: true, boca: 'abierta', mira: 0, escala: .55 }); this.ls = lentesSol(this.p);
      const N = 12; this.c0 = [0, .62];
      this.rs = Array.from({ length: N }, (_, i) => { const a = (i / N) * Math.PI * 2 + .15, L = 1.25 + (i % 3) * .3; const g = group([this.c0[0], this.c0[1], .2]); g.rotation.z = a;
        const r = group([0, 0, 0], g); PM.det(F.rect(L, .025, .01), AM, [L / 2, 0, 0], r); r.L = L;
        const e = estrellita([this.c0[0] + Math.cos(a) * L, this.c0[1] + Math.sin(a) * L, .25], 1.1, i % 2 ? 0xfff2a8 : 0xffffff); return { g, r, e, a }; });
      this.q = PM.pregunta([.7, 1.5, 1.0], .7); },
    update(lt, c) {
      const t = tw(lt), ti = c.w('infinito') - .1, tm = c.w('mires') - .1, ts = c.w('estrella') - .1, tb = c.w('brillaría') - .1, td = c.w('día') - .1;
      A.parpadea(this.p, t + .8, .3); respira(this.p, t); this.n.update(t);
      this.q.scale.setScalar(t < tm ? pop(t, ti, .3) : Math.max(.001, 1 - (t - tm) / .2)); this.q.rotation.z = Math.sin(t * 3) * .1;
      // gira la cabeza mirando a todos lados; salen rayitos de mirada y cada uno acaba en una estrella
      this.p.head.rotation.z = this.p.head.r0 + Math.sin(t * 2.2) * .12 * cl((t - tm) / .3) * (1 - cl((t - tb) / .3));
      this.rs.forEach(({ r, e }, i) => { const k0 = tm + i * .1, kr = eout(cl((t - k0) / .35)); r.scale.set(Math.max(.001, kr), 1, 1); r.visible = t > k0;
        r.children[0].visible = true; r.parent.visible = t < tb + .4; { const ss = pop(t, Math.max(k0 + .3, ts + i * .05), .3) * (1 + 1.2 * ease(cl((t - tb) / .8))); e.scale.set(ss, ss, 1); } e.rotation.z = t * .5 + i; });
      // la luz llena el cielo y se pone lentes oscuros
      const kl = ease(cl((t - tb) / .8)); this.luz.op(.88 * kl);
      this.ls.scale.setScalar(pop(t, td, .3)); this.p.boca(t > td + .3 ? 'feliz' : 'abierta'); if (t < td + .3) habla(this.p, t);
      const br = this.p.brazos[1], kk = ease(cl((t - td) / .3)); br.rotation.z = br.r0 + lerp(.1, 1.9, kk);
      if (t > tm) c.ev('whoosh', tm, .6); if (t > ts) c.ev('pop', ts, .4); if (t > tb) c.ev('whoosh', tb, .6); if (t > td) c.ev('ding', td, .4);
      CAM(lt, .3);
      if (t > tb) etiqueta('¡COMO DE DÍA!', [0, 2.5, 1.3], lt - tb, 50, '#ff8a2e', true);
      else if (t > ts) etiqueta('UNA ESTRELLA EN CADA LADO', [0, 2.5, 1.3], lt - ts, 36, '#ffffff', true);
      rotulo('Universo infinito:', 'la noche brillaría', lt - .05, RY);
    }
  });

  // ---------- 3 · sorpresa: no fue un astrónomo… fue un escritor (Poe) ----------
  escena('poe', {
    setup() { this.k = cuarto();
      // astrónomo con telescopio (se tacha)
      this.ap = PM.chibi([-.85, .02, .3], { boca: 'feliz', mira: 1, escala: .55, ropa: 0xf4f6fb, pelo: 'chongo', colPelo: 0x9a948a });
      this.te = group([-.38, .02, .5]); PM.pz(F.rect(.05, .7, .02), 0x4a4560, [0, .35, 0], this.te, { tinta: .01, papel: .03 });
      const tb = group([0, .78, .02], this.te); tb.rotation.z = .6; PM.pz(F.rect(.6, .14, .05), 0x3d6bff, [0, 0, 0], tb, { tinta: .012, papel: .04 }); PM.det(F.rect(.05, .16, .01), 0xffc83d, [.22, 0, .012], tb);
      this.x = PM.marca([-.02, 1.95, 1.15], false, .6);
      this.la = PM.letrero([-.62, 1.75, 1.0], 'ASTRÓNOMO', { w: 1.05, h: .32, hilos: false, color: 0xffffff, borde: 0x3d6bff, tinta: '#2b5fd6' });
      // escritor genérico de levita con pluma y libro
      this.w = PM.chibi([.7, .02, .4], { boca: 'feliz', mira: -1, escala: .72, ropa: 0x2b2f4a, pantalon: 0x1f1b2e, tenis: 0x3a2416, colPelo: 0x1f1b2e });
      this.pl = PM.pluma([.12, -.25, .1], { color: 0xffffff, largo: .6 }, this.w.brazos[1]);
      this.li = group([0, 0, 0]); PM.pz(F.rect(.62, .44, .04), 0x8e2b3a, [0, 0, 0], this.li, { tinta: .014, papel: .04 });
      PM.letrero([0, .02, .02], 'EUREKA', { w: .5, h: .16, hilos: false, color: 0xffc83d, borde: 0xffc83d, tinta: '#5a1f22' }, this.li);
      this.cu = PM.luna([1.05, 2.35, -1.2], .26, { cara: true, expr: 'abierta' }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('astrónomo') - .15, tE = c.w('Edgar') - .1, tes = c.w('escritor') - .1, tt = c.w('terror') - .1;
      A.parpadea(this.ap, t + .5, .3); A.parpadea(this.w, t + 1.2, .4); respira(this.ap, t); respira(this.w, t, .02, 1);
      this.k.update?.(t);
      const ka = pop(t, .05, .35); this.ap.scale.set(this.ap.es * ka, this.ap.es * ka, this.ap.es * .2); this.te.scale.setScalar(ka);
      this.la.scale.setScalar(t < tE ? pop(t, ta, .3) : Math.max(.001, 1 - (t - tE) / .25)); this.x.scale.setScalar(t < tE ? .6 * pop(t, ta + .5, .3) : Math.max(.001, .6 * (1 - (t - tE) / .25)));
      this.ap.boca(t > ta + .5 ? 'apretada' : 'feliz'); A.preocupa(this.ap, t > ta + .5 ? .6 : 0);
      // entra el escritor con un brinquito y escribe
      const kw = pop(t, tE, .4); this.w.scale.set(this.w.es * kw, this.w.es * kw, this.w.es * .2);
      const bw = this.w.brazos[1]; bw.rotation.z = bw.r0 + .9 + Math.sin(t * 9) * .12 * cl((t - tE - .4) / .2);
      const bl = this.w.brazos[0]; bl.rotation.z = bl.r0 - 1.0; this.li.position.set(.7 - .42, .02 + .62, .7); this.li.scale.setScalar(pop(t, tes, .35)); this.li.rotation.z = -.12 + Math.sin(t * 2) * .03;
      this.w.boca(t > tt ? 'abierta' : 'feliz'); if (t > tE) habla(this.w, t, 1);
      // "terror": la luna pone cara de susto y tiembla
      const kt = cl((t - tt) / .2); this.cu.position.x = 1.05 + Math.sin(t * 40) * .02 * kt; this.cu.scale.setScalar(1 + .15 * kt);
      if (t > ta) c.ev('pop', ta, .4); if (t > ta + .5) c.ev('impact', ta + .5, .4); if (t > tE) c.ev('whoosh', tE, .5); if (t > tes) c.ev('ding', tes, .4); if (t > tt) c.ev('impact', tt, .4);
      CAM(lt, .3);
      if (t > tes) etiqueta('¡UN ESCRITOR!', [.35, 2.5, 1.3], lt - tes, 52, '#ffc83d', true);
      rotulo(t > tE ? 'Edgar Allan Poe,' : 'La primera respuesta…', t > tE ? 'escritor de terror' : 'no fue de un astrónomo', lt - .05, RY);
    }
  });

  // ---------- 4 · edad: el universo tiene edad (reloj) y la luz lejana aún viene en camino ----------
  escena('edad', {
    setup() { this.n = espacio();
      // reloj cósmico
      this.re = group([0, 1.3, .6]); PM.pz(F.circ(.62), 0xfff6e0, [0, 0, 0], this.re, { tinta: .02, papel: .06 });
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; PM.det(F.circ(.035), 0x4a4560, [Math.cos(a) * .5, Math.sin(a) * .5, .016], this.re); }
      this.mh = group([0, 0, .03], this.re); PM.det(F.rect(.05, .42, .02), 0x1f1b2e, [0, .19, 0], this.mh);
      this.mm = group([0, 0, .035], this.re); PM.det(F.rect(.06, .3, .02), 0xff5b5b, [0, .13, 0], this.mm); PM.det(F.circ(.05), 0x1f1b2e, [0, 0, .04], this.re);
      this.ed = PM.letrero([0, 2.25, 1.0], '13 800 MILLONES\nDE AÑOS', { w: 1.6, h: .5, hilos: false, color: 0xffc83d, borde: 0xffc83d, tinta: '#5a1f22' });
      // corredores de luz: de estrellas cercanas (ya llegaron) y lejanas (aún en camino)
      this.p = PM.chibi([-1.05, .02, .5], { logo: true, boca: 'abierta', mira: 1, escala: .5 });
      this.st = [[.9, 2.2, .7], [1.2, 1.55, 1.0], [1.15, .85, 1.0]].map(([x, y, s]) => estrellita([x, y, .3], s * 1.6, 0xfff2a8));
      this.co = [0, 1, 2].map(i => { const g = PM.molecula([0, 0, .5], .12, AM, { expr: 'feliz' }); g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; });
      this.cola = this.co.map(g => { const s = PM.det(F.rect(.5, .06, .02), 0xfff2a8, [.3, 0, -.02], g); return s; }); },
    update(lt, c) {
      const t = tw(lt), te = c.w('eterno') - .1, tt = c.w('trece') - .1, tl = c.w('luz') - .1, tj = c.w('lejanas') - .1, ta = c.w('alcanza') - .1;
      this.n.update(t);
      // parte A: reloj que corre rapidísimo
      const kr = pop(t, .05, .4) * (1 - ease(cl((t - tl + .2) / .35))); this.re.scale.setScalar(Math.max(.001, kr)); this.re.visible = kr > .01;
      this.mh.rotation.z = -t * 9; this.mm.rotation.z = -t * 1.1;
      this.ed.scale.setScalar(t < tl - .2 ? pop(t, tt, .35) : Math.max(.001, 1 - (t - tl + .2) / .3));
      // parte B: corredores de luz
      const kB = cl((t - tl + .2) / .3), on = t > tl - .2;
      this.p.visible = on; this.p.scale.set(this.p.es * Math.max(.001, ease(kB)), this.p.es * Math.max(.001, ease(kB)), this.p.es * .2);
      A.parpadea(this.p, t + .3, .3); respira(this.p, t);
      this.st.forEach((s, i) => { s.scale.setScalar(on ? pop(t, tl + i * .12, .3) * (1 + .1 * Math.sin(t * 4 + i)) : .001); s.rotation.z = t * .3 + i; });
      // 0 (cercana) llega; 1 y 2 (lejanas) avanzan lento y no alcanzan
      const meta = [-.75, .25, .55], vel = [.55, .2, .14];
      this.co.forEach((g, i) => { const [x0, y0] = [this.st[i].position.x, this.st[i].position.y], ty = i === 0 ? 1.0 : (i === 1 ? 1.2 : .7);
        const k = on ? cl((t - tl - .3 - i * .1) * vel[i] / 1.2) : 0, kk = i === 0 ? ease(cl((t - tl - .3) / 1.3)) : k;
        g.visible = on && t > tl + .3 + i * .1; g.position.set(lerp(x0 - .2, meta[i], kk), lerp(y0, ty, kk) + Math.abs(Math.sin(t * 10 + i)) * .04, .5); g.update(t, i); g.scale.set(-1, 1, 1); });
      this.p.boca(t > tj ? 'abierta' : 'feliz'); A.ladea(this.p, t > tj ? .2 : 0, 1); A.preocupa(this.p, t > ta ? .4 : 0); if (t > tl) habla(this.p, t);
      if (t > te) c.ev('whoosh', te, .4); if (t > tt) c.ev('pop', tt, .4); if (t > tl) c.ev('whoosh', tl, .5); if (t > tl + 1.6) c.ev('ding', tl + 1.6, .4); if (t > ta) c.ev('pop', ta, .4);
      CAM(lt, .3);
      if (t > ta) etiqueta('¡AÚN NO LLEGA!', [.4, 2.4, 1.3], lt - ta, 50, '#ffffff', true);
      rotulo(t < tl - .2 ? 'El universo no es eterno:' : 'La luz más lejana', t < tl - .2 ? 'tiene edad' : 'todavía viene en camino', lt - .05, RY);
    }
  });

  // ---------- 5 · se estira: la onda de luz se alarga, cambia a roja y se vuelve invisible ----------
  escena('estira', {
    setup() { this.n = espacio();
      this.gx = [[-1.0, 2.1], [1.0, 2.2], [-.9, .9], [1.05, .95]].map(([x, y], i) => { const g = group([x, y, .2]); PM.pz(F.circ(.14), [0xb48cff, 0x7fc4ff, 0xff9ad5, 0xfff2a8][i], [0, 0, 0], g, { tinta: .012, papel: .03 });
        PM.det(F.arco(.2, .04, 0, 4.2), 0xffffff, [0, 0, .01], g); g.x0 = x; g.y0 = y; return g; });
      const pts = []; for (let i = 0; i <= 64; i++) pts.push([-.75 + i / 64 * 1.5, Math.sin(i / 64 * Math.PI * 8) * .16]);
      this.on = group([0, 1.5, .6]); this.ow = PM.pz(P.tubo ? P.tubo(pts, .045, .045) : F.rect(1.5, .05, .02), AM, [0, 0, 0], this.on, { tinta: .01, papel: .03 });
      this.mats = []; this.on.traverse(m => { if (m.isMesh && m.material && m.position.z > -.2) { m.material = m.material.clone(); this.mats.push(m.material); } });
      for (const mm of this.mats) { mm.transparent = true; }
      this.p = PM.chibi([0, .02, .5], { logo: true, boca: 'abierta', mira: 0, escala: .5 });
      this.manos = [-1, 1].map(sx => { const g = group([sx * .8, 1.5, .62]); PM.pz(F.circ(.09), 0xe8b48c, [0, 0, 0], g, { tinta: .012, papel: .03 }); return g; }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('estira') - .1, tan = c.w('antigua') - .1, tt = c.w('tanto') - .1, tv = c.w('ves') - .1;
      this.n.update(t); A.parpadea(this.p, t + .9, .3); respira(this.p, t);
      const ke = ease(cl((t - ts) / 2.6));
      this.gx.forEach((g, i) => { g.position.x = g.x0 * (1 + .25 * ke); g.position.y = 1.5 + (g.y0 - 1.5) * (1 + .15 * ke); g.rotation.z = t * .6 + i; });
      const sx = 1 + 1.25 * ke; this.on.scale.set(Math.min(sx, 1.85), 1 + .15 * Math.sin(t * 3), 1); this.on.children.forEach(ch => { ch.scale.x = sx / Math.min(sx, 1.85); });
      this.on.position.x = Math.sin(t * 2) * .03;
      this.manos.forEach((m, i) => { m.position.x = (i ? 1 : -1) * Math.min(.8 * sx, 1.35); m.scale.setScalar(t > ts ? pop(t, ts - .2, .3) : .001); });
      const col = new THREE.Color(AM).lerp(new THREE.Color(0xff7a2e), cl((t - tan) / .6)).lerp(new THREE.Color(0xd62828), cl((t - tt) / .5));
      const op = 1 - ease(cl((t - tv + .3) / .7)) * .9; this.mats.forEach(mm => { mm.color.copy(col); mm.opacity = op; });
      A.preocupa(this.p, t > tv ? .5 : 0); A.ladea(this.p, t > tv ? .2 : 0, 1); this.p.boca(t > tv + .4 ? 'apretada' : 'abierta'); if (t < tv + .4) habla(this.p, t);
      if (t > ts) c.ev('whoosh', ts, .6); if (t > tt) c.ev('pop', tt, .4); if (t > tv) c.ev('whoosh', tv, .4);
      CAM(lt, .3);
      if (t > tv) etiqueta('¡YA NO SE VE!', [0, 2.4, 1.3], lt - tv, 50, '#ffffff', true);
      else if (t > ts) etiqueta('¡SE ESTIRA!', [0, 2.4, 1.3], lt - ts, 52, '#ffc83d', true);
      rotulo('Además se estira:', 'su luz ya no se ve', lt - .05, RY);
    }
  });

  // ---------- 6 · ese brillo sigue ahí: la lluvia de la tele vieja ----------
  escena('estatica', {
    setup() { this.k = cuarto();
      this.tv = PM.teleVieja([-.42, .02, .6], { w: 1.35 });
      this.p = PM.chibi([.95, .02, .4], { logo: true, boca: 'abierta', mira: -1, escala: .6 });
 },
    update(lt, c) {
      const t = tw(lt), tb = c.w('brillo') - .1, tm = c.w('microondas') - .1, tll = c.w('lluvia') - .1, tv = c.w('viejas') - .1, te = c.w('eso') - .1;
      A.parpadea(this.p, t + .2, .3); respira(this.p, t); this.k.update?.(t);
      const kt = eout(cl((t - .05) / .35)); this.tv.position.y = lerp(1.2, .02, kt); this.tv.scale.setScalar(.7 + .3 * kt);
      this.tv.update(t, t < tll ? .45 : 1, ease(cl((t - te) / .3)));
      const br = this.p.brazos[0], kb = ease(cl((t - tll) / .3)); br.rotation.z = br.r0 - lerp(.1, 1.5, kb) + Math.sin(t * 3) * .05 * kb;
      A.ladea(this.p, t > te ? .25 : 0, -1); this.p.boca(t > te + .4 ? 'feliz' : 'abierta'); if (t < te + .4) habla(this.p, t);
      if (t > tm) c.ev('whoosh', tm, .4); if (t > tll) c.ev('pop', tll, .4); if (t > te) c.ev('ding', te, .5);
      CAM(lt, .3, -.1);
      if (t > te) etiqueta('¡UN POQUITO: BIG BANG!', [-.2, 2.4, 1.3], lt - te, 40, '#ffc83d', true);
      else if (t > tm) etiqueta('MICROONDAS', [-.2, 2.4, 1.3], lt - tm, 50, '#ffffff', true);
      rotulo('Sigue ahí, en microondas:', 'la lluvia de la tele', lt - .05, RY);
    }
  });

  // ---------- 7 · remate A o B: ¿ves estrellas desde tu casa, sí o no? ----------
  escena('remate', {
    setup() { this.n = noche();
      this.p = PM.chibi([0, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'SÍ VEO', AM, '#b8692e'], [1, 'PURAS LUCES', 0xff6b5b, '#c0392b']].map(([i, a, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], a, { w: 1.3, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        if (i === 0) { h.ic = group([0, .42, .03], L); for (const [x, y, s] of [[-.2, 0, 1.0], [.05, .1, .7], [.25, -.02, .85]]) estrellita([x, y, 0], s * 1.3, 0xfff2a8, h.ic); }
        else { h.ic = group([0, .38, .03], L); for (const [x, w, hh] of [[-.2, .18, .34], [0, .2, .48], [.2, .16, .28]]) { const e = PM.pz(F.rect(w, hh, .01), 0x5a4f8f, [x, hh / 2 - .15, 0], h.ic, { tinta: .01, papel: false }); for (let r = 0; r < 2; r++) PM.det(F.rect(.05, .05, .005), AM, [0, hh / 2 - .08 - r * .12, .012], e); } }
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('estrellas') - .25, tb = c.w('no') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t); this.n.update(t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; h.ic.rotation.z = Math.sin(t * 4 + i) * .08; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Desde tu casa ves', 'estrellas, sí o no?', lt - .05, RY);
    }
  });
  P.cierre();
}
