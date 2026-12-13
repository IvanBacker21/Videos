// Short 12-dic 21:30 (LARGO ~37 s) · CARTULINA CHIBI · ¿Por qué en el metro lleno sudas aunque afuera haga frío?
// Un adulto quieto suelta unos cien watts de calor (como un foco incandescente). Cada respiración y el sudor sueltan vapor de agua:
// con el aire muy húmedo el sudor ya no se evapora y no te enfrías → bochorno. 12 de diciembre: millones de peregrinos en la Basílica.
// Kungsbrohuset (Estocolmo), junto a la estación central de trenes, se calienta en parte con el calor de los viajeros.
// Fuentes: Big Think (human energy to heat buildings), ARH Foundation (why a room heats up with people), ACI Prensa (13 millones).
// Pieza nueva: PM.vagonMetro (vagón naranja de perfil con puertas corredizas y ventanas; vista 'dentro' = escenario del interior).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-12-2130-calor-multitud.json OUT ../ejemplos/2026-12-12-2130-calor-multitud.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CHAM = 0x2ec4a6;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };

  // ---- personajes ----
  const prota = (pos, es = .6, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o }); p.cham = PM.chamarra(p, CHAM); return p; };
  const amigaN = (pos, es = .6) => PM.chibi(pos, { ropa: 0xff8a3d, pelo: 'cola', colPelo: 0x5a2e1a, boca: 'feliz', mira: 1, escala: es });
  const amigoM = (pos, es = .6) => PM.chibi(pos, { ropa: 0x7b5cff, colPelo: 0x2b1a10, boca: 'feliz', mira: -1, escala: es, gorra: 0xff5b5b });
  // gotitas de sudor en la frente: f(t, k 0..1, cae 0..1 → 0 se quedan pegadas, 1 escurren)
  const sudor = (p, n = 2) => { const gs = Array.from({ length: n }, (_, i) => { const sx = i % 2 ? 1 : -1;
      const d = PM.pz(F.gota(.11), 0x8fd3ff, [sx * (.3 + (i >> 1) * .08), .2 - (i >> 1) * .12, .07], p.head, { tinta: .01, papel: .02 }); d.y0 = d.position.y; d.f = i * .37; return d; });
    return (t, k, cae = 0) => gs.forEach(d => { const q = ((t * .6 + d.f) % 1) * cae; d.visible = k > .02;
      d.position.y = d.y0 - q * .3; d.scale.setScalar(Math.max(.001, k * (cae ? Math.min(1, Math.sin(Math.max(.05, q) * Math.PI) + .3) : 1) * (1 + .06 * Math.sin(t * 5 + d.f * 9)))); }); };
  // interior del vagón con tres pasajeros apretados
  const dentro = () => { ambiente({ top: 0xf3e2c0, bottom: 0xf3e2c0, fog: 0xf3e2c0, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const v = PM.vagonMetro([0, 0, 0], { vista: 'dentro' }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); return v; };
  const tres = (es = .6) => ({ a: amigaN([-.66, .02, .3], es), p: prota([0, .02, .45], es), b: amigoM([.66, .02, .3], es) });
  const vivos = (G, t, hablaP = false) => { A.parpadea(G.p, t + 1.3, .3); A.parpadea(G.a, t + .4, .3); A.parpadea(G.b, t + 2.2, .3);
    respira(G.p, t, .02); respira(G.a, t, .02, 1.5); respira(G.b, t, .02, 3); G.a.rotation.z = Math.sin(t * 4.5) * .02; G.b.rotation.z = Math.sin(t * 4.5 + 1) * .02;
    if (hablaP) habla(G.p, t); };

  // ---------- 1 · gancho: entra al metro con frío y adentro… suda ----------
  escena('gancho', {
    setup() { ambiente({ top: 0xcfe4f2, bottom: 0xcfe4f2, fog: 0xcfe4f2, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      this.fu = group([0, 0, 0]);
      PM.pz(F.rect(30, 30, 0), 0xcfe4f2, [0, 15, -2.6], this.fu, { tinta: false, papel: false });
      for (let i = -14; i <= 14; i++) PM.det(F.rect(.025, 30, 0), 0xb9d2e3, [i * .45, 15, -2.59], this.fu);
      for (let j = 0; j < 10; j++) PM.det(F.rect(30, .025, 0), 0xb9d2e3, [0, j * .45, -2.59], this.fu);
      PM.pz(F.rect(30, 6, 0), 0x9aa0ab, [0, -3, -1.6], this.fu, { tinta: false, papel: false });
      PM.det(F.rect(30, .12, 0), 0xffd23d, [0, -.12, -1.0], this.fu);
      this.copos = []; for (let i = 0; i < 14; i++) { const c = PM.det(F.estrella(6, .05, .02), 0xffffff, [0, 0, 1.0], this.fu); c.f = i * .71; c.x0 = -1.6 + (i * .53) % 3.2; this.copos.push(c); }
      this.v = PM.vagonMetro([.55, 0, -.7], { w: 2.2, n: 3 }, this.fu); this.v.puertas(1);
      this.pf = prota([-1.12, .02, .4], .6, { mira: 1 }); this.fu.add(this.pf);
      this.al = PM.aliento([.3, -.27, .05], this.pf.head, { n: 4 });
      this.L = PM.letrero([-.55, 2.25, .5], '¡AFUERA: FRÍO!', { w: 1.5, h: .46, hilos: false, color: 0xffffff, borde: 0x3d9bff, tinta: '#1d4f8a' }, this.fu); this.L.scale.setScalar(.001);
      this.fd = group([0, 0, 0]); this.vd = PM.vagonMetro([0, 0, 0], { vista: 'dentro' }); this.fd.add(this.vd);
      this.G = tres(.6); for (const k of ['a', 'p', 'b']) this.fd.add(this.G[k]);
      this.su = sudor(this.G.p, 2); this.fd.visible = false; luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); },
    update(lt, c) {
      const t = tw(lt), tcut = c.w('sudas') - .1, tsu = c.w('sudas') - .1, taf = c.w('afuera') - .15;
      const fuera = t < tcut; this.fu.visible = fuera; this.fd.visible = !fuera;
      if (fuera) { this.copos.forEach(cp => { const q = (t * .35 + cp.f) % 1; cp.position.set(cp.x0 + Math.sin(t * 2 + cp.f) * .1, 2.6 - q * 3.0, 1.0); cp.rotation.z = t + cp.f; });
        const xd = .55 + this.v.huecos[0][0], k = cl(t / Math.max(.6, tcut - .2));
        this.pf.position.x = lerp(-1.12, xd, k); A.anda(this.pf, t, k < 1 ? 1 : 0, .02); this.pf.position.z = k < .97 ? .4 : -1.4;
        A.parpadea(this.pf, t + .6, .3); this.pf.boca('feliz'); this.al.update(t, 1, 1, .7, .8); A.tiembla(this.pf, t, .5, this.pf.position.x);
        this.L.scale.setScalar(.85 * pop(t, .25, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03;
        cam([0, 1.1, 9.4], [0, 1.0, 0], 34); }
      else { const lt2 = t - tcut; this.vd.update(t, .6); vivos(this.G, t);
        // los de los lados se aprietan contra el prota
        const ap = ease(cl(lt2 / .4)); this.G.a.position.x = lerp(-.9, -.52, ap) + Math.sin(t * 4.5) * .015; this.G.b.position.x = lerp(.9, .52, ap) - Math.sin(t * 4.5) * .015;
        this.G.p.boca(t > tsu + .2 ? 'apretada' : 'abierta'); A.preocupa(this.G.p, t > tsu ? .8 : .2); this.su(t, ease(cl((t - tsu) / .3)), 1);
        brazo(this.G.p, 0, .12, t); brazo(this.G.p, 1, .12, t); brazo(this.G.a, 1, 2.5, t); brazo(this.G.b, 0, 2.5, t, 1);
        cam([0, 1.2, lerp(10.0, 9.4, ease(cl(lt2 / 1.6)))], [0, 1.1, 0], 34);
        if (t > tsu) etiqueta('¡SUDANDO!', [0, -.3, 1.3], lt - tsu, 54, '#3d9bff', true); }
      if (t > .2) c.ev('whoosh', .2, .4); if (t > tcut) c.ev('pop', tcut, .4); if (t > tsu) c.ev('ding', tsu, .5);
      rotulo('Metro lleno', 'en pleno diciembre', lt - .05, RY);
    }
  });

  // ---------- 2 · foco: cada persona es un calentador: suelta tanto calor como un foco de cien watts ----------
  escena('foco', {
    setup() { this.v = dentro(); this.G = tres(.6);
      this.on = ['a', 'p', 'b'].map((k, i) => PM.ondasCalor([this.G[k].position.x, 1.35, .9], null, { color: 0xff6b3d, largo: .35, sep: .12 }));
      this.fo = ['a', 'p', 'b'].map((k, i) => { const f = PM.foco([this.G[k].position.x, 1.95, .8], .15); f.scale.setScalar(.001); return f; });
      this.L = PM.letrero([0, 2.45, .9], '100 WATTS', { w: 1.5, h: .46, hilos: false, color: 0xffd23d, borde: 0xff8a3d, tinta: '#7a3a00' }); this.L.scale.setScalar(.001);
      this.su = sudor(this.G.p, 2); },
    update(lt, c) {
      const t = tw(lt), tca = c.w('calentador') - .15, tqu = c.w('quieto') - .15, tfo = c.w('foco') - .15, tci = c.w('cien') - .15;
      this.v.update(t, .6); vivos(this.G, t);
      this.on.forEach((o, i) => { o.position.y = 1.35 + Math.sin(t * 2 + i) * .02; o.update(t + i * .3, t < tca ? 0 : Math.min(1, (t - tca) / .4) * (t > tfo ? .5 : 1)); });
      this.fo.forEach((f, i) => { const t0 = tfo + i * .15; f.scale.setScalar(pop(t, t0, .35)); f.prende(t > t0 + .15 ? 1 : 0, t + i); f.rotation.z = Math.sin(t * 3 + i) * .06; });
      this.L.scale.setScalar(pop(t, tci, .35)); this.L.rotation.z = Math.sin(t * 2.6) * .03;
      // el prota se señala: "tu cuerpo"
      brazo(this.G.p, 1, t > tqu && t < tfo ? 1.2 : .15, t); brazo(this.G.p, 0, .15, t); brazo(this.G.a, 1, .2, t); brazo(this.G.b, 0, .2, t);
      this.G.p.boca(t > tci ? 'abierta' : 'feliz'); if (t < tci) habla(this.G.p, t); A.preocupa(this.G.p, .4); this.su(t, .8, 1);
      this.G.a.boca(t > tfo ? 'abierta' : 'feliz'); this.G.b.boca(t > tfo + .2 ? 'abierta' : 'feliz');
      if (t > tca) c.ev('whoosh', tca, .4); for (let i = 0; i < 3; i++) if (t > tfo + i * .15) c.ev('pop', tfo + i * .15, .35); if (t > tci) c.ev('ding', tci, .5);
      cam([0, 1.2, t < tqu ? 10.4 : lerp(10.4, 9.8, ease(cl((t - tqu) / 1.5)))], [0, 1.2, 0], 34);
      if (t > tfo) etiqueta('¡COMO UN FOCO!', [0, -.3, 1.3], lt - tfo, 52, '#ffd23d', true);
      else if (t > tca) etiqueta('ERES UN CALENTADOR', [0, -.3, 1.3], lt - tca, 44, '#ff8a3d', true);
      rotulo('Eres un foco', 'de cien watts', lt - .05, RY);
    }
  });

  // ---------- 3 · vagón: decenas de focos en una caja cerrada; el calor no tiene por dónde salir ----------
  escena('vagon', {
    setup() { ambiente({ top: 0xcfe4f2, bottom: 0xcfe4f2, fog: 0xcfe4f2, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      PM.pz(F.rect(30, 30, 0), 0xcfe4f2, [0, 15, -2.6], null, { tinta: false, papel: false });
      for (let i = -14; i <= 14; i++) PM.det(F.rect(.025, 30, 0), 0xb9d2e3, [i * .45, 15, -2.59]);
      for (let j = 0; j < 10; j++) PM.det(F.rect(30, .025, 0), 0xb9d2e3, [0, j * .45, -2.59]);
      PM.pz(F.rect(30, 6, 0), 0x9aa0ab, [0, -3, -1.6], null, { tinta: false, papel: false }); PM.det(F.rect(30, .12, 0), 0xffd23d, [0, -.12, -1.0]);
      this.v = PM.vagonMetro([-.15, .25, 0], { w: 2.5, n: 4 }); this.v.puertas(1);
      // focos dentro de ventanas y puertas
      this.fo = []; const pon = (par, x, y) => { const f = PM.foco([x, y, .06], .075, par); f.scale.setScalar(.001); this.fo.push(f); };
      this.v.ventanas.forEach(w => { pon(w, -.08, -.02); pon(w, .09, .0); });
      this.v.huecos.forEach(([x, y]) => { pon(this.v.caja, x - .1, y + .12); pon(this.v.caja, x + .1, y + .05); pon(this.v.caja, x, y - .2); });
      this.ond = this.v.ventanas.map(w => PM.ondasCalor([0, -.05, .1], w, { color: 0xff5b4d, largo: .22, sep: .08, grosor: .025 }));
      this.th = PM.termometro([1.15, 1.75, .5], { h: .85, color: 0xff4d5e, copo: false }); this.th.nivel(.2);
      this.x = PM.marca([.95, 2.2, .7], false, .8); this.x.scale.setScalar(.001); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 }); },
    update(lt, c) {
      const t = tw(lt), tde = c.w('decenas') - .15, tce = c.w('cerrada') - .15, tca = c.w('calor') - .15, tsa = c.w('salir') - .15;
      this.v.update(t, .4); this.v.puertas(1 - ease(cl((t - tce) / .45)));
      this.fo.forEach((f, i) => { const t0 = tde + i * .09; f.scale.setScalar(pop(t, t0, .3)); f.prende(t > t0 + .1 ? 1 : 0, t + i * .4); });
      const hot = cl((t - tca) / 1.0); this.ond.forEach((o, i) => o.update(t + i * .25, hot));
      this.th.nivel(lerp(.2, .95, ease(cl((t - tde) / Math.max(1, tsa - tde))))); this.th.rotation.z = hot > .5 ? Math.sin(t * 30) * .03 : 0;
      this.x.scale.setScalar(.8 * pop(t, tsa, .3));
      for (let i = 0; i < this.fo.length; i += 3) if (t > tde + i * .09) c.ev('pop', tde + i * .09, .25);
      if (t > tce) c.ev('whoosh', tce, .5); if (t > tsa) c.ev('ding', tsa, .5);
      cam([0, 1.2, lerp(8.6, 10.8, ease(cl(t / 1.4)))], [0, 1.15, 0], 34);
      if (t > tsa) etiqueta('¡EL CALOR NO SALE!', [0, -.3, 1.3], lt - tsa, 48, '#ff6b5b', true);
      else if (t > tce) etiqueta('CAJA CERRADA', [0, -.3, 1.3], lt - tce, 50, '#ffffff', true);
      else if (t > tde) etiqueta('¡DECENAS DE FOCOS!', [0, -.3, 1.3], lt - tde, 48, '#ffd23d', true);
      rotulo('Un vagón lleno', 'es como un horno', lt - .05, RY);
    }
  });

  // ---------- 4 · humedad: con cada respiración sueltas vapor de agua (se junta arriba y empaña las ventanas) ----------
  escena('humedad', {
    setup() { this.v = dentro(); this.G = tres(.6);
      this.al = ['a', 'p', 'b'].map((k, i) => { const g = PM.aliento([0, -.2, .05], this.G[k].head, { n: 4, color: 0xe3f3ff, vel: .7 }); g.rotation.z = Math.PI / 2; return g; });
      this.nub = group([0, 2.42, .2]); this.nbs = [-1.3, -.65, 0, .65, 1.3].map((x, i) => { const n = PM.pz(F.nube(.42), 0xeef7ff, [x, (i % 2) * .08, 0], this.nub, { tinta: .012, papel: .04 }); n.f = i; return n; });
      this.gotas = []; },
    update(lt, c) {
      const t = tw(lt), thu = c.w('humedad') - .15, tre = c.w('respiraci') - .15, tva = c.w('vapor') - .15;
      this.v.update(t, .6); vivos(this.G, t);
      this.al.forEach((g, i) => g.update(t + i * .33, t > tre - .2 ? 1 : 0, 1, 1.2, .9));
      const k = ease(cl((t - tre) / 2.2)); this.nbs.forEach(n => { n.scale.setScalar(Math.max(.001, k * (1 + .05 * Math.sin(t * 2 + n.f)))); n.position.x = [-1.3, -.65, 0, .65, 1.3][n.f] + Math.sin(t * .8 + n.f) * .04; });
      this.v.empana(ease(cl((t - tva) / 1.2)));
      ['a', 'p', 'b'].forEach((q, i) => { const p = this.G[q]; p.boca(t > tre + i * .2 ? 'abierta' : 'feliz'); A.preocupa(p, t > thu ? .5 : .1); brazo(p, 0, .15, t, i); brazo(p, 1, .15, t, i); });
      if (t < tre) habla(this.G.p, t);
      if (t > thu) c.ev('ding', thu, .5); if (t > tre) c.ev('whoosh', tre, .4); if (t > tva) c.ev('pop', tva, .4);
      cam([0, 1.2, 10.4], [0, 1.2, 0], 34);
      if (t > tva) etiqueta('VAPOR DE AGUA', [0, -.3, 1.3], lt - tva, 52, '#8fd3ff', true);
      else if (t > thu) etiqueta('¡LO PEOR: LA HUMEDAD!', [0, -.3, 1.3], lt - thu, 42, '#ffd23d', true);
      rotulo('Lo peor:', 'la humedad', lt - .05, RY);
    }
  });

  // ---------- 5 · sudor: con el aire húmedo el sudor ya no se evapora y no te enfrías ----------
  escena('sudor', {
    setup() { this.v = dentro(); this.v.empana(.8);
      this.p = prota([0, .02, .4], .7); this.su = sudor(this.p, 4);
      this.fl = PM.flechaAire([.66, 1.6, .9], null, 1); this.fl.rotation.z = Math.PI / 2; this.fl.color(0x8fd3ff); this.fl.scale.setScalar(.001);
      this.x = PM.marca([.66, 1.5, 1.0], false, .5); this.x.scale.setScalar(.001);
      this.on = PM.ondasCalor([-.62, 1.55, .9], null, { color: 0xff5b4d, largo: .32, sep: .11 }); },
    update(lt, c) {
      const t = tw(lt), tsu = c.w('sudor') - .15, tev = c.w('evapora') - .15, ten = c.w('enfr') - .15;
      this.v.update(t, .6); A.parpadea(this.p, t + .9, .3); respira(this.p, t);
      this.su(t, ease(cl((t - tsu + .3) / .4)) * (1 + .25 * cl((t - tev) / 1)), 0);
      this.fl.scale.setScalar(1.7 * pop(t, tsu + .1, .35)); this.fl.position.y = 1.6 + Math.sin(t * 3) * .03;
      this.x.scale.setScalar(.5 * pop(t, tev, .3));
      this.on.update(t, cl((t - ten) / .4));
      A.preocupa(this.p, t > tev ? 1 : .5); this.p.boca(t > ten ? 'abierta' : 'apretada'); A.ladea(this.p, t > ten ? .25 : 0, 1);
      brazo(this.p, 0, t > ten ? 1.0 + Math.sin(t * 10) * .25 : .15, t); brazo(this.p, 1, .15, t);
      if (t > tsu) c.ev('pop', tsu, .4); if (t > tev) c.ev('pop', tev, .5); if (t > ten) c.ev('whoosh', ten, .4);
      cam([0, 1.1, lerp(8.4, 7.6, ease(cl(t / 3)))], [0, 1.05, 0], 34);
      if (t > ten) etiqueta('¡NO TE ENFRÍAS!', [0, -.15, 1.3], lt - ten, 50, '#ff6b5b', true);
      else if (t > tev) etiqueta('YA NO SE EVAPORA', [0, -.15, 1.3], lt - tev, 46, '#8fd3ff', true);
      rotulo('El sudor', 'ya no se evapora', lt - .05, RY);
    }
  });

  // ---------- 6 · basílica: peregrinación con bochorno aunque sea diciembre ----------
  escena('basilica', {
    setup() { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
      // edificio de techo de lona (sin detalles religiosos)
      const b = group([0, 0, -1.4]);
      PM.pz(F.rect(3.0, .75, .04), 0xe9e4d8, [0, .38, 0], b, { tinta: .016, papel: .05 });
      for (let i = -6; i <= 6; i++) PM.det(F.rect(.14, .32, .01), 0x8fb6d6, [i * .22, .42, .03], b);
      PM.pz(F.poly([[-1.6, .74], [1.6, .74], [.9, 1.15], [.15, 1.75], [-.25, 1.62], [-1.0, 1.1]]), 0x5aa86a, [0, 0, .02], b, { tinta: .018, papel: .06 });
      for (const x of [-.9, -.3, .3, .9]) PM.det(F.rect(.025, .7, .01), 0x478a55, [x, 1.05, .04], b, x * -.35);
      this.L = PM.letrero([0, 2.3, .4], 'BASÍLICA', { w: 1.4, h: .44, hilos: false, color: 0xffffff, borde: 0x5aa86a, tinta: '#2c5a34' }); this.L.scale.setScalar(.001);
      this.cal = PM.calendario([-1.0, 2.05, .5], 'DIC', '12', { w: 1.1, h: 1.25, color: 0xff6b5b }); this.cal.scale.setScalar(.001);
      this.ps = [
        PM.chibi([-.72, .02, .5], { ropa: 0xff8a3d, pelo: 'cola', colPelo: 0x5a2e1a, boca: 'feliz', mira: 1, escala: .52 }),
        prota([0, .02, .62], .52, { mira: 1 }),
        PM.chibi([.72, .02, .5], { ropa: 0xffc83d, colPelo: 0x2b1a10, boca: 'feliz', mira: 1, escala: .52, gorra: 0x3d9bff })];
      // rosas en la mano y estandarte de papel
      const rosas = (br) => { const r = group([0, -.55, .06], br); PM.pz(F.rect(.03, .4, .01), 0x3e9a4a, [0, .1, -.01], r, { tinta: .008, papel: false });
        for (const [x, y] of [[-.06, .32], [.06, .34], [0, .42]]) { PM.pz(F.circ(.075), 0xff4d6d, [x, y, 0], r, { tinta: .01, papel: false }); PM.det(F.arco(.04, .015, 0, 4), 0xc9184a, [x, y, .012], r); } return r; };
      rosas(this.ps[2].brazos[1]); rosas(this.ps[1].brazos[1]);
      const es = group([0, -.55, .07], this.ps[0].brazos[1]); PM.pz(F.rect(.04, 1.5, .01), 0x8a6a4a, [0, .7, -.01], es, { tinta: .008, papel: false });
      const ban = PM.pz(F.rect(.62, .5, .03), 0xffffff, [.32, 1.25, 0], es, { tinta: .014, papel: .03 }); PM.det(F.rect(.56, .06, .01), 0x3e9a4a, [0, -.19, .016], ban);
      for (const [x, y] of [[-.06, .04], [.07, .06], [0, .14]]) PM.det(F.circ(.07), 0xff4d6d, [x, y, .018], ban);
      this.es = es; this.on = [-.72, 0, .72].map(x => PM.ondasCalor([x, 1.45, .9], null, { color: 0xff5b4d, largo: .32, sep: .11 }));
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); },
    update(lt, c) {
      const t = tw(lt), tpe = c.w('peregrina') - .15, tba = c.w('Bas') - .15, tbo = c.w('bochorno') - .15, tdi = c.w('diciembre') - .15;
      this.ps.forEach((p, i) => { A.anda(p, t + i * .3, .45, .02); A.parpadea(p, t + i * 1.1, .3); p.position.x = [-.72, 0, .72][i] + Math.sin(t * .9 + i) * .03;
        p.boca(t > tbo + i * .15 ? 'abierta' : 'feliz'); A.preocupa(p, t > tbo ? .6 : 0); });
      this.ps[0].brazos[1].rotation.z = this.ps[0].brazos[1].r0 + 1.2; this.es.rotation.z = -1.2 + Math.sin(t * 3) * .05;
      this.ps[1].brazos[1].rotation.z = this.ps[1].brazos[1].r0 + .9 + Math.sin(t * 4) * .05; this.ps[2].brazos[1].rotation.z = this.ps[2].brazos[1].r0 + .9 + Math.sin(t * 4 + 1) * .05;
      this.L.scale.setScalar(pop(t, tba, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03;
      this.cal.scale.setScalar(.5 * pop(t, tdi, .35)); this.cal.rotation.z = Math.sin(t * 2) * .04;
      this.on.forEach((o, i) => o.update(t + i * .3, cl((t - tbo) / .4)));
      if (t > tpe) c.ev('whoosh', tpe, .3); if (t > tba) c.ev('pop', tba, .4); if (t > tbo) c.ev('ding', tbo, .5); if (t > tdi) c.ev('pop', tdi, .4);
      cam([0, 1.2, lerp(10.8, 10.2, ease(cl(t / 4)))], [0, 1.15, 0], 34);
      if (t > tdi) etiqueta('¡EN DICIEMBRE!', [0, -.3, 1.3], lt - tdi, 52, '#ffd23d', true);
      else if (t > tbo) etiqueta('¡BOCHORNO!', [0, -.3, 1.3], lt - tbo, 56, '#ff6b5b', true);
      rotulo('Peregrinación', 'a la Basílica', lt - .05, RY);
    }
  });

  // ---------- 7 · suecia: un edificio que se calienta con el calor de la gente del metro ----------
  escena('suecia', {
    setup() { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
      const b = group([-.15, 0, -.4]); this.b = b;
      PM.pz(F.rect(2.3, .72, .05), 0x3a4566, [0, .36, 0], b, { tinta: .016, papel: .05 });                         // estación
      PM.det(F.rect(2.1, .5, .01), 0x252c45, [0, .32, .03], b);
      const T = group([-.85, .5, .06], b); PM.pz(F.circ(.14), 0x3d6bff, [0, 0, 0], T, { tinta: .012, papel: false });
      PM.det(F.rect(.15, .14, .03), 0xffffff, [0, .02, .014], T); PM.det(F.rect(.11, .05, .01), 0x3d6bff, [0, .05, .02], T);   // trencito de frente
      for (const sx of [-1, 1]) PM.det(F.circ(.018), 0x3d6bff, [sx * .04, -.02, .02], T); PM.det(F.rect(.03, .05, .01), 0xffffff, [-.05, -.08, .014], T, .4); PM.det(F.rect(.03, .05, .01), 0xffffff, [.05, -.08, .014], T, -.4);
      PM.pz(F.rect(1.75, 1.45, .05), 0xe9e4d8, [.1, 1.45, -.02], b, { tinta: .016, papel: .05 });                     // edificio
      PM.det(F.rect(1.75, .08, .01), 0xc9c3b4, [.1, 2.12, .01], b);
      this.ven = []; for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) { const w = group([.1 - .64 + q * .32, .88 + r * .3, .02], b);
        const fr = PM.det(F.rect(.2, .18, .01), 0x8fb6d6, [0, 0, 0], w), ca = PM.det(F.rect(.2, .18, .01), 0xffb84d, [0, 0, .004], w); w.ca = ca; w.r = r; ca.visible = false; this.ven.push(w); }
      const fl = group([.78, 2.18, -.01], b); PM.pz(F.rect(.03, .5, .01), 0x8a8fa8, [0, .25, 0], fl, { tinta: .008, papel: false });
      this.ban = PM.pz(F.rect(.42, .27, .02), 0x2f5fd0, [.22, .36, .01], fl, { tinta: .012, papel: .02 });
      PM.det(F.rect(.42, .06, .01), 0xffd23d, [0, 0, .014], this.ban); PM.det(F.rect(.06, .27, .01), 0xffd23d, [-.07, 0, .015], this.ban);
      this.gen = PM.personitas([.1, .28, .08], 6, { porFila: 6, sep: .26, s: .7, color: 0xff8a3d }); b.add(this.gen); this.gen.position.set(.15, .3, .06);
      this.fl = [-.4, .1, .6].map(x => { const o = PM.ondasCalor([x, .9, .3], b, { color: 0xff5b4d, largo: .38, sep: .12 }); return o; });
      this.L = PM.letrero([-.75, 2.35, .5], 'ESTOCOLMO', { w: 1.35, h: .42, hilos: false, color: 0xffffff, borde: 0x2f5fd0, tinta: '#1d3a8a' }); this.L.scale.setScalar(.001);
      this.p = prota([1.1, .02, .6], .45, { mira: -1 }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); },
    update(lt, c) {
      const t = tw(lt), tsu = c.w('Suecia') - .15, ted = c.w('edificio') - .15, tca = c.w('calienta') - .15, tge = c.w('gente') - .15;
      this.L.scale.setScalar(pop(t, tsu, .35)); this.L.rotation.z = Math.sin(t * 2.4) * .03;
      this.ban.rotation.z = Math.sin(t * 3) * .05; this.ban.scale.y = 1 + Math.sin(t * 6) * .04;
      this.gen.marca(t > tge - .3 ? 6 : 6 * cl(t / 1.5), t);
      const k = cl((t - tca) / 1.6); this.fl.forEach((o, i) => o.update(t + i * .3, cl((t - tca + .3) / .4)));
      this.ven.forEach(w => { w.ca.visible = k > (w.r + 1) / 5; });
      A.parpadea(this.p, t + .4, .3); respira(this.p, t); brazo(this.p, 0, t > ted ? 2.3 : .2, t); brazo(this.p, 1, .2, t);
      this.p.boca(t > tge ? 'abierta' : 'feliz'); if (t < tge) habla(this.p, t); A.ladea(this.p, t > tca ? .25 : 0, -1);
      if (t > tsu) c.ev('pop', tsu, .4); if (t > tca) c.ev('whoosh', tca, .4); if (t > tge) c.ev('ding', tge, .5);
      cam([0, 1.2, lerp(10.0, 10.6, ease(cl(t / 4)))], [0, 1.2, 0], 34);
      if (t > tge) etiqueta('¡CALEFACCIÓN CON GENTE!', [0, -.3, 1.3], lt - tge, 40, '#ffd23d', true);
      else if (t > tca) etiqueta('SE CALIENTA SOLO', [0, -.3, 1.3], lt - tca, 46, '#ff8a3d', true);
      rotulo('En Suecia', 'calor de pasajeros', lt - .05, RY);
    }
  });

  // ---------- 8 · remate A o B: ¿te quitas la chamarra o aguantas? ----------
  escena('remate', {
    setup() { this.v = dentro(); this.p = prota([-.05, .02, .45], .72); this.su = sudor(this.p, 2);
      this.ls = [[0, 'ME LA QUITO', 0x2ec4a6, '#11695a'], [1, 'AGUANTO', 0xff8a3d, '#a04a00']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('quitas') - .2, tb = c.w('aguantas') - .2;
      this.v.update(t, .6); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t); this.su(t, .8, 1);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : .2);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Te la quitas', 'o aguantas?', lt - .05, RY);
    }
  });
  P.cierre();
}
