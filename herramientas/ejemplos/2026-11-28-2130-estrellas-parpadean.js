// Short 28-nov 21:30 (LARGO 40 s) · CARTULINA CHIBI: ¿por qué las estrellas parpadean y los planetas no?
// Centelleo: la luz de la estrella llega como un punto; al cruzar la atmósfera, capas de aire de distinta temperatura (turbulencia) la desvían
// de un lado a otro y su brillo y posición "tiemblan". Desde el espacio (sin aire) las estrellas no parpadean.
// Los planetas, mucho más cercanos, se ven como discos diminutos (muchos puntos): los temblores de cada punto se promedian → luz fija.
// Truco: luz brillante que no parpadea = planeta. Finales de nov-2026: Saturno visible al anochecer.
// Fuentes: EarthSky (Why don't planets twinkle as stars do?), Britannica (Why do stars twinkle?), Old Farmer's Almanac, Sky & Telescope (nov-2026).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-28-2130-estrellas-parpadean.json OUT ../ejemplos/2026-11-28-2130-estrellas-parpadean.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, NOCHE = 0x27306e, ESP = 0x232a63;
  const noche = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const n = PM.nocheCalle(); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.4, radio: 6 }); return n; };
  const espacio = () => { ambiente({ top: ESP, bottom: ESP, fog: ESP, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const n = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.4, radio: 6 }); return n; };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  // estrellita de 4 picos (brillo del cielo). g.titila(t, k): k = 0 quieta, 1 parpadea fuerte
  const chispa = (pos, r = .14) => { const g = group(pos); PM.pz(F.estrella(4, r, r * .28), 0xfff6c8, [0, 0, 0], g, { tinta: .01, papel: .03 });
    const c = PM.pz(F.circ(r * .3), 0xffffff, [0, 0, .02], g, { tinta: false, papel: false }); g.r0 = 1;
    g.titila = (t, k, f = 0) => { const v = .5 * Math.sin(t * 13 + f) + .35 * Math.sin(t * 23 + f * 2) + .15 * Math.sin(t * 37); g.scale.setScalar(Math.max(.001, g.r0 * (1 + k * .45 * v))); g.rotation.z = k * .15 * Math.sin(t * 9 + f); c.visible = k < .1 || v > -.2; };
    return sinSombra(g); };
  // rayo de luz hecho de puntitos amarillos. g.set(fn(u) → [x, y], k 0..1 cuánto se ha dibujado)
  const rayoP = (n = 24, r = .032, col = 0xfff2a8) => { const g = group([0, 0, .5]); const ds = Array.from({ length: n }, () => PM.pz(F.circ(r), col, [0, 0, 0], g, { tinta: .008, papel: false }));
    g.set = (fn, k = 1) => ds.forEach((d, i) => { const u = i / (n - 1); d.visible = u <= k + 1e-6; if (d.visible) { const [x, y] = fn(u); d.position.set(x, y, 0); } }); return sinSombra(g); };
  const anillo = (pos, r, col = 0xffd640) => sinSombra(PM.pz(F.arco(r, .035, 0, Math.PI * 2), col, pos, null, { tinta: .01, papel: false }));

  // ---------- 1 · gancho: la estrella parpadea… el planeta no ----------
  escena('gancho', {
    setup() { this.n = noche();
      this.e = chispa([-.05, 2.25, -1], .2); this.s = PM.saturno([.95, 1.7, -1], .19);
      this.p = PM.chibi([-.8, .02, .35], { logo: true, boca: 'abierta', mira: 1, escala: .78 }); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('parpadean') - .1, tpl = c.w('planetas') - .1;
      this.n.update(t); this.e.titila(t, 1); this.s.position.y = 1.7 + Math.sin(t * 1.2) * .01;
      this.s.scale.setScalar(1 + (t > tpl ? .2 * Math.sin(cl((t - tpl) / .4) * Math.PI) : 0));
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const kb = eout(cl((t - .1) / .4)), kp = ease(cl((t - tpl) / .35));
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, lerp(2.5, 2.05, kp), kb) + Math.sin(t * 5) * .04;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .15; this.p.head.rotation.z = this.p.head.r0 - .14 + Math.sin(t * 4) * .03;
      this.p.boca(t > tpl + .6 ? 'feliz' : 'abierta'); A.preocupa(this.p, t > tpl ? .5 : 0);
      c.ev('whoosh', 0, .5); if (t > tp) c.ev('ding', tp, .4); if (t > tpl) c.ev('pop', tpl, .4);
      cam([0, 1.2, lerp(10.9, 10.3, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      if (t > tp && t < tpl) etiqueta('¡PARPADEA!', [0, -.28, .9], lt - tp, 52, '#fff2a8', true);
      if (t > tpl) etiqueta('…¿Y EL PLANETA NO?', [0, -.28, .9], lt - tpl, 44, '#ffc06a', true);
      rotulo('¿Por qué las estrellas', 'parpadean?', lt - .05, RY);
    }
  });

  // ---------- 2 · viaje: la luz viaja tranquila por el espacio… y choca con nuestro aire ----------
  escena('viaje', {
    setup() { this.n = espacio();
      this.e = PM.astro([-.95, 2.3, 0], .3, 0xfff2a8, { rayos: true, expr: 'feliz' });
      this.atm = sinSombra(PM.pz(F.circ(.78), 0x8fd3ff, [.72, .32, -.08], null, { tinta: .01, papel: false }));
      this.t = PM.tierra([.72, .32, 0], .58, { cara: true }); this.r = rayoP(26); },
    update(lt, c) {
      const t = tw(lt), tno = c.w('parpadea') - .1, tv = c.w('viaja') - .15, tch = c.w('choca') - .15, tai = c.w('aire') - .1;
      this.n.update(t); A.parpadea(this.e, t + .4, .7); A.parpadea(this.t, t + 1.3, 1.6);
      this.e.rayos.rotation.z = t * .3; this.e.scale.setScalar(pop(t, 0, .4)); this.e.position.y = 2.3 + Math.sin(t * 1.5) * .02;
      this.t.mapa.rotation.z = t * .2; this.t.cara(t > tch ? 'abierta' : 'feliz'); this.atm.scale.setScalar(1 + (t > tch ? .05 * Math.sin(t * 9) : 0));
      // rayo recto y calmado hasta la orilla del aire; al chocar, el último tramo se zarandea
      const a = [-.72, 2.1], b = [.42, .72], k = cl((t - tv) / (tch - tv + .1));
      this.r.set(u => { const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u), w = t > tch ? Math.max(0, (u - .78) / .22) : 0;
        return [x + w * .1 * Math.sin(t * 17 + u * 30), y + w * .06 * Math.sin(t * 13 + u * 25)]; }, k);
      this.e.cara(t > tch ? 'abierta' : 'feliz');
      c.ev('whoosh', tv, .6); if (t > tch) c.ev('pop', tch, .5); if (t > tno) c.ev('ding', tno, .3);
      cam([0, 1.2, lerp(10.6, 10.2, ease(cl(lt / 5.5)))], [0, 1.15, 0], 34);
      const et = t < tv ? ['NO PARPADEA', '#ffffff', Math.max(0, tno)] : t < tch ? ['VIAJA AÑOS, TRANQUILA', '#fff2a8', tv] : ['¡CHOCA CON EL AIRE!', '#8fd3ff', tch];
      if (t > tno) etiqueta(et[0], [0, -.3, .9], lt - et[2], t < tch ? 42 : 46, et[1], true);
      rotulo(t < tch ? 'Su luz viaja años' : '…y choca con', t < tch ? 'por el espacio' : 'nuestro aire', lt - (t < tch ? .05 : tch), RY);
    }
  });

  // ---------- 3 · aire revuelto: capas frías y calientes doblan la luz ----------
  escena('aire', {
    setup() { this.n = noche();
      this.ca = PM.capasAire([0, 1.88, -.4], { n: 4, w: 4.4, alto: 1.05 });
      this.lf = PM.letrero([-.8, 0, .06], 'FRÍAS', { w: .9, h: .34, hilos: false, color: 0xffffff, borde: 0x3d9bff, tinta: '#2b5fd6' }, this.ca.fs[2]);
      this.lc = PM.letrero([-.55, 0, .06], 'CALIENTES', { w: 1.25, h: .34, hilos: false, color: 0xffffff, borde: 0xff8a3d, tinta: '#d9541c' }, this.ca.fs[1]);
      this.e = chispa([.2, 2.6, -.6], .15);
      this.p = PM.chibi([.75, .02, .35], { logo: true, boca: 'abierta', mira: -1, escala: .55 }); this.r = rayoP(30); },
    update(lt, c) {
      const t = tw(lt), trv = c.w('revuelve') - .15, tf = c.w('frías') - .1, tc = c.w('calientes') - .1, td = c.w('doblan') - .1;
      this.n.update(t); const kr = .25 + .75 * ease(cl((t - trv) / .4)); this.ca.update(t, kr);
      this.lf.scale.setScalar(pop(t, tf, .35)); this.lc.scale.setScalar(pop(t, tc, .35));
      this.e.titila(t, t > td ? 1 : .2);
      A.parpadea(this.p, t + .8, .5); respira(this.p, t); this.p.head.rotation.z = this.p.head.r0 + .12 + Math.sin(t * 3) * .03;
      this.p.boca(t > td ? 'abierta' : 'feliz'); A.preocupa(this.p, t > td ? .45 : 0);
      // rayo que baja de la estrella al ojo del chibi; dentro del aire se dobla de un lado a otro
      const a = [.2, 2.5], b = [.7, 1.05], kd = ease(cl((t - td + .3) / .4));
      this.r.set(u => { const y = lerp(a[1], b[1], u); return [lerp(a[0], b[0], u) + this.ca.desvio(y, t, .4 + 1.6 * kd) * 1.6, y]; }, cl(t / 1.0));
      c.ev('whoosh', 0, .4); if (t > tf) c.ev('pop', tf, .3); if (t > tc) c.ev('pop', tc, .3); if (t > td) c.ev('ding', td, .4);
      cam([0, 1.2, lerp(10.2, 10.5, ease(cl(lt / 6)))], [0, 1.15, 0], 34);
      if (t > trv && t < td) etiqueta('¡AIRE REVUELTO!', [0, -.3, .9], lt - trv, 48, '#ffffff', true);
      if (t > td) etiqueta('¡LA LUZ SE DOBLA!', [0, -.3, .9], lt - td, 46, '#fff2a8', true);
      rotulo('Capas frías y calientes', 'doblan la luz', lt - .05, RY);
    }
  });

  // ---------- 4 · tan lejos que es un solo puntito… y cualquier empujón la hace temblar ----------
  escena('puntito', {
    setup() { this.n = noche();
      this.e = PM.astro([.15, 2.15, -.8], .34, 0xfff2a8, { rayos: true, expr: 'feliz' });
      this.ch = chispa([.15, 2.15, -.75], .13); this.an = anillo([.15, 2.15, -.7], .3);
      this.fl = PM.flechaAire([-1.0, 2.15, -.6], null, .9); this.fl.color(0x8fd3ff); sinSombra(this.fl);
      this.p = PM.chibi([-.72, .02, .35], { logo: true, boca: 'feliz', mira: 1, escala: .72 }); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('lejos') - .2, tpu = c.w('puntito') - .1, tem = c.w('empujón') - .15, tte = c.w('temblar') - .1;
      this.n.update(t);
      // se aleja: la estrella con carita se encoge hasta volverse un puntito
      const ks = ease(cl((t - tl) / 1.0)); const se = lerp(1, .08, ks); this.e.scale.setScalar(Math.max(.001, se)); this.e.visible = se > .1;
      this.e.rayos.rotation.z = t * .3; A.parpadea(this.e, t + .2, .8); this.e.cara(t > tl ? 'abierta' : 'feliz');
      this.ch.visible = ks > .9; this.an.scale.setScalar(t > tpu && t < tem ? pop(t, tpu, .35) * (1 + .06 * Math.sin(t * 6)) : .001);
      // empujón: la flechita de aire lo golpea y el puntito brinca y parpadea
      const kf = cl((t - tem + .25) / .35); this.fl.visible = t > tem - .25 && t < tem + .6;
      this.fl.position.x = lerp(-1.1, -.25, ease(kf)); this.fl.scale.setScalar(.9 * (t > tem + .3 ? Math.max(.001, 1 - (t - tem - .3) / .3) : 1));
      const kj = t > tem ? 1 : 0; this.ch.position.set(.15 + kj * (.09 * Math.sin(t * 11) + .05 * Math.sin(t * 23)), 2.15 + kj * (.06 * Math.sin(t * 13 + 1) + .03 * Math.sin(t * 29)), -.75);
      this.ch.titila(t, kj ? 1 : .15);
      A.parpadea(this.p, t + 1.4, .3); respira(this.p, t); this.p.head.rotation.z = this.p.head.r0 - .12 + Math.sin(t * 3) * .03;
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 2.3, eout(cl((t - tpu) / .35))) * (t < tem + .2 ? 1 : 0) + Math.sin(t * 5) * .04;
      if (t < tem) habla(this.p, t); this.p.boca(t > tte ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tem ? .5 : 0);
      if (t > tl) c.ev('whoosh', tl, .6); if (t > tpu) c.ev('ding', tpu, .4); if (t > tem) c.ev('pop', tem, .4);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      const et = t < tpu ? ['¡TAN LEJOS!', '#ffffff', Math.max(0, tl)] : t < tem ? ['UN SOLO PUNTITO', '#ffd640', tpu] : ['¡TIEMBLA!', '#8fd3ff', tem];
      if (t > tl) etiqueta(et[0], [0, -.3, .9], lt - et[2], 48, et[1], true);
      rotulo('Llega como un puntito', 'y tiembla con nada', lt - .05, RY);
    }
  });

  // ---------- 5 · astronautas: arriba del aire, las estrellas están quietas ----------
  escena('astronauta', {
    setup() { this.n = espacio();
      this.atm = sinSombra(PM.pz(F.circ(1.62), 0x8fd3ff, [0, -1.25, -.6], null, { tinta: .01, papel: false }));
      this.t = PM.tierra([0, -1.25, -.5], 1.45);
      this.es = [[-1.05, 2.4], [1.1, 2.25], [-.8, 1.0], [1.05, 1.15], [.15, 2.55]].map(([x, y], i) => { const s = chispa([x, y, -.4], .1 + (i % 2) * .04); return s; });
      this.p = PM.chibi([.05, .95, .3], { logo: true, boca: 'feliz', mira: 0, escala: .62 });
      this.ca = PM.cascoAstronauta(this.p); },
    update(lt, c) {
      const t = tw(lt), tas = c.w('astronautas') - .15, tar = c.w('arriba') - .1, tq = c.w('quietas') - .1;
      this.t.mapa.rotation.z = t * .05;
      this.ca.aparece(1); this.ca.foco(t);
      this.p.position.set(.05 + Math.sin(t * .9) * .05, .95 + Math.sin(t * 1.4) * .07, .3); this.p.rotation.z = Math.sin(t * .8) * .12;
      A.parpadea(this.p, t + .9, .5); this.p.boca(t > tq ? 'feliz' : 'abierta');
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? 1 : -1) * (.7 + .15 * Math.sin(t * 2 + i)); });
      this.es.forEach((s, i) => { s.titila(t, 0, i); s.scale.setScalar(1 + (t > tq ? .25 * Math.sin(cl((t - tq - i * .06) / .35) * Math.PI) : 0)); });
      if (t > tas) c.ev('whoosh', tas, .5); if (t > tq) c.ev('ding', tq, .5);
      cam([0, 1.2, lerp(10.5, 10.1, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      if (t > tar && t < tq) etiqueta('ARRIBA DEL AIRE', [0, 2.62, .9], lt - tar, 42, '#8fd3ff', true);
      if (t > tq) etiqueta('¡QUIETAS!', [0, 2.62, .9], lt - tq, 54, '#fff2a8', true);
      rotulo('En el espacio', 'no parpadean', lt - .05, RY);
    }
  });

  // ---------- 6 · el planeta es una bolita de muchos puntos: si uno tiembla, los demás lo tapan ----------
  escena('planeta', {
    setup() { this.n = espacio();
      this.e = chispa([-.78, 1.75, 0], .16); this.ae = anillo([-.78, 1.75, .05], .3); this.le = PM.letrero([-.78, .95, .2], '1 PUNTO', { w: 1.0, h: .34, hilos: false, color: 0xffffff, borde: 0xfff2a8, tinta: '#2b2f4a' });
      this.s = PM.saturno([.62, 1.75, 0], .42); this.lp = PM.letrero([.62, .95, .2], 'MUCHOS PUNTOS', { w: 1.3, h: .34, hilos: false, color: 0xffffff, borde: 0xe0b25a, tinta: '#2b2f4a' });
      this.ds = [[0, 0], [-.2, .18], [.2, .18], [-.24, -.12], [.24, -.12], [0, .3], [0, -.28], [-.05, .08]].map(([x, y], i) => { const d = PM.pz(F.circ(.05), 0xffffff, [x, y, .1], this.s, { tinta: .008, papel: false }); d.x0 = x; d.y0 = y; d.f = i * 1.3; return d; }); sinSombra(this.s); },
    update(lt, c) {
      const t = tw(lt), tce = c.w('cerca') - .15, tbo = c.w('bolitas') - .1, tmu = c.w('muchos') - .1, tti = c.w('tiembla') - .1, tta = c.w('tapan') - .1;
      // el planeta se acerca (crece) en "cerca"; la estrella sigue lejos, chiquita y temblando
      const kc = ease(cl((t - tce) / .6)); this.s.scale.setScalar(lerp(.45, 1, kc)); this.s.position.y = 1.75 + Math.sin(t * 1.3) * .015; this.s.anillo.rotation.z = .3 + Math.sin(t * .8) * .03;
      this.e.titila(t, 1); this.e.position.set(-.78 + .05 * Math.sin(t * 11), 1.75 + .04 * Math.sin(t * 14 + 1), 0);
      this.ds.forEach((d, i) => { const on = t > tmu + i * .06; d.scale.setScalar(on ? pop(t, tmu + i * .06, .3) : .001);
        const fuerte = i === 0 && t > tti; d.position.set(d.x0 + (fuerte ? .07 * Math.sin(t * 15) : .012 * Math.sin(t * 9 + d.f)), d.y0 + (fuerte ? .05 * Math.sin(t * 19) : .012 * Math.sin(t * 11 + d.f)), .1); });
      this.le.scale.setScalar(pop(t, .1, .35)); this.ae.scale.setScalar(pop(t, .1, .35) * (1 + .05 * Math.sin(t * 6))); this.lp.scale.setScalar(pop(t, tbo, .35));
      if (t > tce) c.ev('whoosh', tce, .5); if (t > tmu) c.ev('pop', tmu, .4); if (t > tti) c.ev('pop', tti, .3); if (t > tta) c.ev('ding', tta, .4);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      const et = t < tmu ? ['MÁS CERCA', '#ffc06a', Math.max(0, tce)] : t < tta ? ['¡MUCHOS PUNTOS!', '#ffffff', tmu] : ['…¡LUZ FIJA!', '#fff2a8', tta];
      if (t > tce) etiqueta(et[0], [0, 2.62, .9], lt - et[2], 44, et[1], true);
      rotulo('El planeta: muchos', 'puntos → luz fija', lt - .05, RY);
    }
  });

  // ---------- 7 · truco: luz que no parpadea = planeta (estas noches: Saturno) ----------
  escena('truco', {
    setup() { this.n = noche();
      this.es = [[-.25, 2.6, .17], [.15, 1.95, .12], [1.1, 2.45, .14], [-1.15, 2.0, .11]].map(([x, y, r]) => chispa([x, y, -1], r));
      this.s = PM.saturno([.72, 1.65, -1], .17); this.an = anillo([.72, 1.65, -.95], .36);
      this.p = PM.chibi([-.78, .02, .35], { logo: true, boca: 'abierta', mira: 1, escala: .76 });
      this.tr = PM.letrero([-.78, 2.0, .3], '¡TRUCO!', { w: .9, h: .32, hilos: false, color: 0xfff6e0, borde: 0xffc83d, tinta: '#2b2f4a' }); },
    update(lt, c) {
      const t = tw(lt), tpa = c.w('parpadea') - .15, tpl = c.w('planeta') - .1, tsa = c.w('Saturno') - .15;
      this.n.update(t); this.es.forEach((s, i) => s.titila(t, 1, i * 2));
      this.s.position.y = 1.65 + Math.sin(t * 1.2) * .01; this.s.scale.setScalar(1 + (t > tsa ? .3 * Math.sin(cl((t - tsa) / .45) * Math.PI) : 0));
      this.an.scale.setScalar(t > tpa ? pop(t, tpa, .35) * (1 + .06 * Math.sin(t * 6)) : .001);
      this.tr.scale.setScalar(t < tpa ? pop(t, 0, .35) : Math.max(.001, 1 - (t - tpa) / .25)); this.tr.rotation.z = Math.sin(t * 3) * .05;
      A.parpadea(this.p, t + .6, .5); respira(this.p, t);
      const kb = eout(cl((t - tpa) / .35)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 2.15, kb) + Math.sin(t * 5) * .04;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .15; this.p.head.rotation.z = this.p.head.r0 - .1 * kb + Math.sin(t * 4) * .03;
      if (t < tsa) habla(this.p, t); this.p.boca(t > tsa + .3 ? 'feliz' : 'abierta');
      c.ev('pop', 0, .4); if (t > tpa) c.ev('ding', tpa, .4); if (t > tsa) c.ev('pop', tsa, .5);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      const et = t < tsa ? ['¿NO PARPADEA? = PLANETA', '#fff2a8', Math.max(0, tpa)] : ['¡ES SATURNO!', '#ffc06a', tsa];
      if (t > tpa) etiqueta(et[0], [0, -.3, .9], lt - et[2], t < tsa ? 38 : 50, et[1], true);
      rotulo(t < tsa ? 'Luz que no parpadea' : 'Estas noches,', t < tsa ? '= planeta' : 'al oscurecer: Saturno', lt - (t < tsa ? .05 : tsa), RY);
    }
  });

  // ---------- 8 · remate A o B: ¿en tu ciudad se ven estrellas o ni una? ----------
  escena('remate', {
    setup() { this.n = noche();
      this.p = PM.chibi([0, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, '¡SÍ, MUCHAS!', 0x3d9bff, '#2b5fd6'], [1, '¡NI UNA!', 0xff6b5b, '#e0453a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('estrellas') - .25, tb = c.w('ni') - .25, tsi = c.w('estrellas'), tno = c.w('una?');
      this.n.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35) * (1 + .18 * Math.sin(cl((t - [tsi, tno][i]) / .3) * Math.PI))); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.0)))], [0, 1.15, 0], 34);
      rotulo('¿En tu ciudad', 'se ven estrellas?', lt - .05, RY);
    }
  });
  P.cierre();
}
