// Short 3-dic 13:30 · CARTULINA CHIBI: ¿por qué la herida te da comezón cuando ya se está curando?
// Al sanar, los mastocitos sueltan histamina (ayuda a reparar y activa los nervios de la comezón); los nervios de la piel se reconectan
// y mandan señales revueltas. Truco: no rascar (arrancar la costra retrasa la curación), mejor algo frío o palmaditas.
// Fuentes: Healthline (Why do scabs itch), HMP Wounds (Why do wounds itch), Scientific American (Why we itch).
// Piezas nuevas: PM.curita(pos, o, padre) y PM.comezon(pos, o, padre) con g.update(t, k).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-03-1330-herida-comezon.json OUT ../ejemplos/2026-12-03-1330-herida-comezon.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, AZ = 0x3d9bff;
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cuarto({ ventana: [-1.0, 2.0], cuadro: [1.35, 2.05, -2.6], ...o }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // chibi con curita en el antebrazo izquierdo (cruzado frente a la panza) y la otra mano lista para rascar
  const herido = (pos, s, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: s, ...o });
    p.brazos[0].rotation.z = .5; p.brazos[0].position.z = .14;
    p.cu = PM.curita([0, -.34, .07], { largo: .26, ancho: .12, rot: .1 }, p.brazos[0]);
    p.co = PM.comezon([0, -.34, .12], { r: .2, s: .9 }, p.brazos[0]); return p; };
  // rascar: k = cuánto rasca (0 = brazo abajo); la mano derecha se cruza encima de la curita y tiembla
  const rasca = (p, t, k, vel = 22) => { const b = p.brazos[1]; b.position.z = k > .05 ? .17 : -.012;
    b.rotation.z = lerp(b.r0, -.77 + Math.sin(t * vel) * .13, k); p.brazos[0].rotation.z = .5 + Math.sin(t * vel + 1) * .04 * k; };
  // piel en corte dentro de una lupa: aire arriba, epidermis rosada, dermis clara; herida en V con costra
  const R = .95, chord = (y) => Math.sqrt(Math.max(0, R * R - y * y));
  const banda = (y0, y1) => { const pts = []; for (let i = 0; i <= 8; i++) { const y = lerp(y0, y1, i / 8); pts.push([chord(y), y]); }
    for (let i = 8; i >= 0; i--) { const y = lerp(y0, y1, i / 8); pts.push([-chord(y), y]); } return F.poly(pts); };
  const pielLupa = (x = -.05, y = 1.25) => { const lu = PM.lupa([x, y, .5], .98, { fondo: 0xdff1fb }); const d = lu.dentro;
    PM.pz(banda(-.94, .02), 0xf9d3bd, [0, 0, 0], d, { tinta: false, papel: .04 });
    PM.pz(banda(.02, .34), 0xe9a07f, [0, 0, .006], d, { tinta: .01, papel: .04 });
    lu.herida = group([0, .34, .012], d);
    PM.det(F.poly([[-.22, 0], [.22, 0], [0, -.42]]), 0xc9465a, [0, 0, 0], lu.herida);
    lu.costra = PM.pz(P.blob([[-.26, -.02], [-.18, .07], [0, .1], [.18, .07], [.26, -.02], [0, -.05]]), 0x9a5a3a, [0, .34, .02], d, { tinta: .01, papel: .04 });
    lu.cicatriz = PM.det(F.rect(.24, .025, .004), 0xf4b9a0, [0, .3, .016], d);
    lu.co = PM.comezon([0, .48, .03], { r: .24, n: 7 }, d); return lu; };
  const mastocitos = (d) => { const ms = [[-.5, -.42], [.06, -.6], [.52, -.38]].map(([x, y], i) => { const m = group([x, y, .02], d);
      PM.pz(P.blob([[-.15, 0], [-.1, .11], [.04, .14], [.14, .06], [.15, -.06], [.05, -.13], [-.1, -.1]]), 0xb48cff, [0, 0, 0], m, { tinta: .01, papel: .03 });
      for (const [gx, gy] of [[-.07, -.05], [.06, -.07], [.09, .04], [-.04, .07]]) PM.det(F.circ(.02), 0x6a3fc9, [gx, gy, .012], m);
      for (const sx of [-1, 1]) PM.det(F.elipse(.018, .028), 0x1f1b2e, [sx * .04, .02, .014], m);
      m.f = i * 2.1; return m; });
    let sm = 5; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    const ch = Array.from({ length: 12 }, (_, i) => { const s = PM.pz(F.estrella(5, .055, .026), 0xffd23d, [0, 0, .05], d, { tinta: .008, papel: false }); s.m = ms[i % 3]; s.f = rnd(); s.dx = (rnd() - .5) * .3; return s; });
    return { ms, update(t, k) { ms.forEach(m => { m.rotation.z = Math.sin(t * 3 + m.f) * .1; m.scale.setScalar(1 + .05 * Math.sin(t * 5 + m.f)); });
      ch.forEach(s => { s.visible = k > .02; if (!s.visible) return; const u = (t * .7 + s.f) % 1, x0 = s.m.position.x, y0 = s.m.position.y;
        s.position.set(lerp(x0, s.dx, u) + Math.sin(t * 6 + s.f * 9) * .04, lerp(y0 + .1, .3, u), .05); s.rotation.z = t * 3 + s.f * 5; s.scale.setScalar(Math.max(.001, k * Math.min(1, u * 5, (1 - u) * 4))); }); } }; };

  // ---------- 1 · gancho: se rasca la curita con desesperación ----------
  escena('gancho', {
    setup() { sala(); this.p = herido([0, .02, .4], 1.0); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('comezón') - .1;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t);
      const k = ease(cl((t - .15) / .25)); rasca(this.p, t, k); this.p.co.update(t, ease(cl((t - .1) / .3)));
      A.preocupa(this.p, .3 + .5 * k); A.ladea(this.p, .25 * k, 1); this.p.boca(t > tc ? 'abierta' : 'apretada');
      this.p.position.x = Math.sin(t * 9) * .02 * k;
      c.ev('whoosh', .15, .4); if (t > tc) c.ev('pop', tc, .5);
      CAM(lt, .5);
      if (t > tc) etiqueta('¡QUÉ COMEZÓN!', [0, 2.5, .9], lt - tc, 52, '#ff6b5b', true);
      rotulo('¿Por qué da comezón', 'la herida al sanar?', lt - .05, RY);
    }
  });

  // ---------- 2 · buena señal: los mastocitos sueltan histamina, repara y da comezón ----------
  escena('histamina', {
    setup() { sala({ sinVentana: true }); this.lu = pielLupa(); this.ma = mastocitos(this.lu.dentro);
      this.ok = PM.marca([-1.08, 2.0, 1.0], true, .55);
      this.p = herido([1.12, .02, 1.0], .45, { mira: -1 }); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('buena') - .1, ts = c.w('suelta') - .1, th = c.w('histamina') - .1, tr = c.w('reparar,') - .1, tc = c.w('comezón.') - .15;
      this.lu.scale.setScalar(pop(t, 0, .4)); this.lu.rotation.z = Math.sin(t * 1.6) * .02;
      const kr = ease(cl((t - tr) / 1.4)); this.lu.herida.scale.set(Math.max(.001, 1 - kr), Math.max(.001, 1 - .7 * kr), 1);
      this.lu.costra.scale.setScalar(Math.max(.001, 1 - .35 * kr)); this.lu.cicatriz.visible = kr > .6;
      this.ma.update(t, ease(cl((t - ts) / .4))); this.lu.co.update(t, ease(cl((t - tc) / .3)));
      this.ok.scale.setScalar(pop(t, tb, .3) * .55 * (1 - ease(cl((t - th) / .25)))); this.ok.rotation.z = Math.sin(t * 4) * .08;
      A.parpadea(this.p, t + 2.0, .2); respira(this.p, t); this.p.co.update(t, ease(cl((t - tc) / .3)));
      rasca(this.p, t, ease(cl((t - tc) / .25))); A.preocupa(this.p, t > tc ? .7 : 0); this.p.boca(t > tc ? 'apretada' : 'feliz');
      if (t > tb) c.ev('ding', tb, .5); if (t > ts) c.ev('pop', ts, .4); if (t > tr) c.ev('whoosh', tr, .4); if (t > tc) c.ev('pop', tc, .5);
      CAM(lt, .3);
      if (t < th) { if (t > tb) etiqueta('¡BUENA SEÑAL!', [0, 2.55, .9], lt - tb, 48, '#7be08a', true); }
      else if (t < tc) etiqueta('HISTAMINA', [0, 2.55, .9], lt - th, 54, '#ffd23d', true);
      else etiqueta('¡Y DA COMEZÓN!', [0, 2.55, .9], lt - tc, 50, '#ff6b5b', true);
      rotulo('Histamina: repara', 'y da comezón', lt - .05, RY);
    }
  });

  // ---------- 3 · los nervios de la piel se reconectan y mandan señales revueltas ----------
  escena('nervios', {
    setup() { sala({ sinVentana: true }); this.lu = pielLupa(); this.lu.herida.visible = false; this.lu.costra.scale.setScalar(.65); this.lu.cicatriz.visible = true;
      const d = this.lu.dentro;
      this.ni = group([0, 0, .03], d); this.nd = group([0, 0, .03], d);
      this.nl = PM.nervio([[-.5, -.64], [-.4, -.44], [-.22, -.22], [-.06, -.12]], { ancho: .06 }, this.ni);
      this.nr = PM.nervio([[.5, -.66], [.4, -.46], [.22, -.23], [.06, -.12]], { ancho: .06 }, this.nd);
      this.ch = [0xff4d5e, AZ, 0x2ec4a6, 0xffd23d, 0xff8ad8, 0xff9f1c].map((col, i) => { const s = PM.pz(F.estrella(5, .07, .032), col, [0, 0, .06], d, { tinta: .008, papel: false }); s.f = i * 1.37; return s; });
      this.p = herido([1.12, .02, 1.0], .45, { mira: -1 }); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nerviecitos') - .1, tr = c.w('reconectando') - .15, tm = c.w('mandan') - .1, ts = c.w('señales') - .1, tv = c.w('revueltas.') - .1;
      this.lu.scale.setScalar(pop(t, 0, .4)); this.lu.rotation.z = Math.sin(t * 1.6) * .02;
      const kn = ease(cl((t - tn) / .35)); this.ni.scale.setScalar(Math.max(.001, kn)); this.nd.scale.setScalar(Math.max(.001, kn));
      const kc = ease(cl((t - tr) / .6)); this.ni.position.x = lerp(-.2, 0, kc); this.nd.position.x = lerp(.2, 0, kc);
      this.ni.position.y = this.nd.position.y = Math.sin(t * 4) * .015;
      const kp = ease(cl((t - tm) / .3)); this.nl.brilla(kp); this.nr.brilla(kp); this.nl.pulso(t, kp, 1.1); this.nr.pulso(t, kp, 1.4);
      const ks = ease(cl((t - ts) / .3)); this.ch.forEach((s, i) => { s.visible = ks > .02; const a = t * 5 + s.f, r = .12 + .16 * Math.abs(Math.sin(t * 7 + s.f));
        s.position.set(Math.cos(a * 1.3) * r, -.08 + Math.sin(a) * r * .9, .06); s.rotation.z = t * 6 + i; s.scale.setScalar(Math.max(.001, ks * (.8 + .3 * Math.sin(t * 13 + i)))); });
      this.lu.co.update(t, ease(cl((t - tv) / .3)));
      A.parpadea(this.p, t + .7, .5); respira(this.p, t); this.p.co.update(t, ease(cl((t - tv) / .3)));
      rasca(this.p, t, ease(cl((t - tv) / .25))); A.preocupa(this.p, t > ts ? .7 : .1); this.p.boca(t > tv ? 'apretada' : t > ts ? 'abierta' : 'feliz');
      if (t > tn) c.ev('pop', tn, .4); if (t > tr + .5) c.ev('ding', tr + .5, .5); if (t > ts) c.ev('whoosh', ts, .5);
      CAM(lt, .3);
      if (t < tr) { if (t > tn) etiqueta('NERVIOS', [0, 2.55, .9], lt - tn, 54, '#ffd23d', true); }
      else if (t < ts) etiqueta('¡SE RECONECTAN!', [0, 2.55, .9], lt - tr, 46, '#ffffff', true);
      else etiqueta('¡SEÑALES REVUELTAS!', [0, 2.55, .9], lt - ts, 40, '#ff8ad8', true);
      rotulo('Los nervios se', 'reconectan', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: no te rasques; algo frío o palmaditas ----------
  escena('truco', {
    setup() { sala({ sinVentana: true, cuadro: [-1.3, 2.05, -2.6] }); this.p = herido([0, -.45, .6], 1.15);
      this.x = PM.marca([1.0, 1.85, 1.0], false, .8);
      // hielito envuelto en trapo en la mano derecha
      this.hi = group([0, -.58, .1], this.p.brazos[1]);
      PM.pz(P.blob([[-.17, -.1], [-.18, .08], [-.06, .14], [.08, .12], [.18, .06], [.16, -.1], [0, -.14]]), 0x7fd0ff, [0, 0, 0], this.hi, { tinta: .01, papel: .03 });
      for (let i = -1; i <= 1; i++) PM.det(F.rect(.025, .2, .004), 0xffffff, [i * .09, 0, .012], this.hi);
      PM.pz(F.rect(.12, .1, .02), 0xe9f8ff, [.02, .14, .01], this.hi, { tinta: .01, papel: false });
      this.hi.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('no') - .1, tf = c.w('frío') - .25, tp = c.w('dale') - .1, tpp = c.w('palmaditas.');
      A.parpadea(this.p, t + .9, .6); respira(this.p, t, -.45);
      // rasca... ¡NO! la mano se aleja; luego hielito; luego palmaditas
      const p = this.p, b = p.brazos[1];
      if (t < tn) rasca(p, t, ease(cl(t / .2)));
      else if (t < tf) { const k = ease(cl((t - tn) / .25)); b.position.z = .17; b.rotation.z = lerp(-.77, .5, k) + Math.sin(t * 30) * .03 * (1 - k); p.brazos[0].rotation.z = .5; }
      else if (t < tp) { const k = ease(cl((t - tf) / .25)); b.position.z = .17; b.rotation.z = lerp(.5, -.8, k); }
      else { b.position.z = .17; b.rotation.z = -.8 + .22 * Math.abs(Math.sin((t - tp) * 7)); }
      this.hi.scale.setScalar(Math.max(.001, t < tp ? pop(t, tf - .1, .3) : 1 - ease(cl((t - tp) / .2))));
      p.co.update(t, t < tn ? 1 : t < tf ? .8 : 1 - ease(cl((t - tf) / Math.max(.5, tpp + .6 - tf))));
      this.x.scale.setScalar(pop(t, tn, .3) * .8 * (1 - ease(cl((t - tf) / .25)))); this.x.rotation.z = Math.sin(t * 5) * .08;
      A.preocupa(p, t < tf ? .7 : .1); A.ladea(p, t < tn ? .25 : t > tf ? .12 : 0, 1);
      p.boca(t > tpp ? 'feliz' : t > tf ? 'feliz' : t > tn ? 'abierta' : 'apretada'); if (t > tn && t < tf) habla(p, t);
      if (t > tn) c.ev('crack', tn, .4); if (t > tf) c.ev('whoosh', tf, .4); if (t > tp) c.ev('pop', tp, .4); if (t > tpp + .3) c.ev('ding', tpp + .3, .5);
      CAM(lt, .5);
      if (t < tf) { if (t > tn - .05) etiqueta('¡NO TE RASQUES!', [0, 2.55, 1.1], lt - tn + .05, 46, '#ff6b5b', true); }
      else if (t < tp) etiqueta('¡ALGO FRÍO!', [0, 2.55, 1.1], lt - tf, 50, '#8fd3ff', true);
      else etiqueta('¡PALMADITAS!', [0, 2.55, 1.1], lt - tp, 50, '#7be08a', true);
      rotulo('Truco: no te rasques,', 'frío o palmaditas', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿raspón o cortada? ----------
  escena('remate', {
    setup() { sala(); this.p = PM.chibi([-.05, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      PM.curita([0, -.3, .07], { largo: .26, ancho: .12, rot: .1 }, this.p.brazos[0]);
      this.ls = [[0, 'UN RASPÓN', 0xff6b5b, '#c7364a'], [1, 'UNA CORTADA', 0x3d9bff, '#2b5fd6']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('raspón') - .2, tb = c.w('cortada?') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Qué te da más comezón?', '¿raspón o cortada?', lt - .05, RY);
    }
  });
  P.cierre();
}
