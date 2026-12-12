// Short 12-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 14: ¿por qué el árbol de Navidad huele tan rico?
// El olor viene de los terpenos guardados en la resina (lo pegajoso); el árbol los usa como escudo contra insectos y hongos.
// Dentro de la casa se evaporan y perfuman; lejos del calor el olor dura más. Fuentes: Scientific American, UC Davis.
// Pieza nueva: PM.pinoNavidad (árbol de Navidad de cartulina con esferas, foquitos y gota de resina en el tronco).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-12-1800-olor-pino.json OUT ../ejemplos/2026-12-12-1800-olor-pino.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, ORO = 0xffb52e, VERDE = 0xc7e88a;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const ojosCerrados = (p, k) => p.head.ojos.forEach(e => e.scale.y = k ? .12 : 1);
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };

  // ---- escenario: sala navideña de noche (ventana con nieve) ----
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, ventana: [-.95, 1.8], cuadro: [6, 1.7, -2.6] });
    PM.det(F.poly([[-.55, -.525], [.55, -.525], [.55, -.27], [.3, -.2], [.02, -.3], [-.28, -.18], [-.55, -.26]]), 0xffffff, [0, 0, .025], c.ventana);
    const cp = PM.copos({ n: 7, x0: -1.4, x1: -.5, y0: 1.35, y1: 2.25, z: -2.46 });
    c.ventana.abre(1); const pi = o.arbol ? PM.pinoNavidad([1.3, 0, -2.2], { s: 1.05 }) : null;
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t) { c.update(t); cp.update(t, 1); pi?.update(t); } }; };
  const enMano = (p, i) => group([0, -.5, .1], p.brazos[i]);
  // bichito (escarabajo morado) y hongo de cartulina con carita; g.head.ojos para A.parpadea
  const ojitos = (g, xs, y, r) => { g.head = { ojos: xs.map(x => { const e = group([x, y, .03], g); PM.det(F.circ(r), 0xffffff, [0, 0, 0], e); PM.det(F.circ(r * .55), 0x1f2236, [r * .15, -r * .1, .006], e); return e; }) }; };
  const bicho = pos => { const g = group(pos);
    g.patas = [-.1, 0, .1].map(x => [-1, 1].map(s => PM.det(F.rect(.025, .14, .01), 0x1f2236, [x, -.1, -.01], g, s * .4)));
    PM.pz(F.elipse(.2, .14), 0x7b4fc4, [0, 0, 0], g, { tinta: .014, papel: .04 }); PM.det(F.rect(.012, .26, .004), 0x4a2d80, [0, 0, .014], g, Math.PI / 2);
    for (const [x, y] of [[-.08, .05], [.06, -.05], [-.04, -.06]]) PM.det(F.circ(.025), 0xb08cf0, [x, y, .016], g);
    const h = PM.pz(F.circ(.1), 0x2b2f4a, [.2, .02, .02], g, { tinta: .012, papel: .03 });
    for (const s of [-1, 1]) PM.det(F.rect(.014, .14, .004), 0x1f2236, [.24 + .02 * s, .14, .01], g, -.4 + s * .25);
    ojitos(g, [.17, .24], .04, .032); return g; };
  const hongo = pos => { const g = group(pos);
    PM.pz(F.rect(.16, .2, .02), 0xfff3dc, [0, -.08, 0], g, { tinta: .012, papel: .04 });
    PM.pz(F.poly([[-.24, .02], [-.2, .12], [-.1, .2], [0, .22], [.1, .2], [.2, .12], [.24, .02]]), 0xe8283c, [0, .02, .02], g, { tinta: .014, papel: .04 });
    for (const [x, y, r] of [[-.12, .1, .03], [.05, .17, .025], [.13, .09, .028]]) PM.det(F.circ(r), 0xffffff, [x, y, .036], g);
    ojitos(g, [-.035, .035], -.06, .025); PM.det(F.arco(.03, .012, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -.1, .03], g); return g; };
  // calentador eléctrico de cartulina con rejilla que brilla y ondas de calor
  const calentador = pos => { const g = group(pos);
    PM.pz(F.rect(.5, .62, .04), 0xe9eef5, [0, .36, 0], g, { tinta: .014, papel: .04 }); g.rej = PM.pz(F.rect(.38, .38, .02), 0xff6a2e, [0, .4, .025], g, { tinta: .01, papel: .03 });
    for (let i = 0; i < 4; i++) PM.det(F.rect(.36, .025, .004), 0xb33a1a, [0, .27 + i * .085, .04], g);
    for (const sx of [-1, 1]) PM.det(F.rect(.08, .05, .01), 0x2b2f4a, [sx * .17, .03, .02], g);
    g.ond = PM.ondasCalor([0, .85, .05], g, { color: 0xff5b4d }); return g; };

  // ---------- 1 · gancho: el chibi huele el árbol con los ojos cerrados ----------
  escena('gancho', {
    setup() { this.s = sala(); this.a = PM.pinoNavidad([.55, 0, .2], { s: 1.3 });
      this.p = PM.chibi([-.75, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .72 });
      this.o1 = PM.olor([.15, 1.0, .7], VERDE); this.o2 = PM.olor([.0, 1.3, .3], VERDE); },
    update(lt, c) {
      const t = tw(lt), th = c.w('huele') - .15, tr = c.w('rico?') - .1;
      this.s.update(t); this.a.update(t); respira(this.p, t);
      const huele = t > .7; if (huele) ojosCerrados(this.p, 1); else A.parpadea(this.p, t + 1.3, .3);
      A.ladea(this.p, huele ? .35 + .08 * Math.sin(t * 5) : 0, 1); this.p.boca(t > tr ? 'abierta' : 'feliz');
      this.p.position.x = -.75 + .08 * ease(cl((t - .5) / .6));
      brazo(this.p, 0, t > tr ? 1.3 : .25, t); brazo(this.p, 1, t > tr ? 1.3 : .25, t, 1);
      this.o1.update(t, Math.min(1, t / .6 + .3), -.25); this.o2.update(t + .4, Math.min(1, t / .6), -.15);
      if (t > .05) c.ev('whoosh', .05, .4); if (t > th) c.ev('pop', th, .4); if (t > tr) c.ev('ding', tr, .5);
      CAM(lt, .4);
      if (t > th) etiqueta('¡QUÉ RICO!', [.0, 2.45, 1.2], lt - th, 54, '#ffffff', true);
      rotulo('Navidad Cósmica', 'episodio 14', lt - .05, RY);
    }
  });

  // ---------- 2 · resina: toca el tronco y se le pegan las manos ----------
  escena('resina', {
    setup() { this.s = sala(); this.a = PM.pinoNavidad([.55, 0, .2], { s: 1.3 });
      this.p = PM.chibi([-.1, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .72 });
      this.h = [0, 1].map(i => { const h = enMano(this.p, i); h.gota = PM.pz(F.gota(.12), ORO, [0, 0, .02], h, { tinta: .01, papel: .02 }); h.gota.scale.setScalar(.001); return h; });
      this.hilos = [0, 1, 2].map(() => { const g = group([0, 0, 1.2]); PM.det(F.rect(1, .02, 0), ORO, [0, 0, 0], g); g.visible = false; return g; });
      this.o = PM.olor([.8, 1.25, .3], VERDE); },
    update(lt, c) {
      const t = tw(lt), tre = c.w('resina,') - .15, tpe = c.w('pegajoso') - .15, tch = c.w('chiclosas.') - .15;
      this.s.update(t); this.a.update(t); respira(this.p, t); A.parpadea(this.p, t + .6, .4);
      this.a.resina(cl((t - tre + .3) / 1.2));
      const toca = ease(cl((t - .2) / .5)) * (1 - ease(cl((t - tpe) / .3)));
      const frente = ease(cl((t - tch + .25) / .35));
      brazo(this.p, 1, lerp(.2, 1.45, toca) * (1 - frente) + frente * 1.3, t); brazo(this.p, 0, .2 + frente * 1.1, t, 2);
      this.h[1].gota.scale.setScalar(t > tpe ? pop(t, tpe, .35) : .001); this.h[0].gota.scale.setScalar(t > tch ? pop(t, tch, .35) * .9 : .001);
      this.h.forEach((h, i) => { h.rotation.z = -this.p.brazos[i].rotation.z; });
      // hilitos de resina entre las dos manos
      this.p.updateMatrixWorld(true); const a = new THREE.Vector3(), b = new THREE.Vector3(); this.h[0].getWorldPosition(a); this.h[1].getWorldPosition(b);
      const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy);
      this.hilos.forEach((g, i) => { g.visible = frente > .3; g.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 - .03 - i * .035 - .02 * Math.sin(t * 6 + i), 1.2);
        g.scale.x = Math.max(.001, L * .85); g.rotation.z = Math.atan2(dy, dx) + (i - 1) * .04; });
      this.p.boca(t > tch ? 'apretada' : t > tpe ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tch ? .55 : 0);
      A.ladea(this.p, t > tch ? .25 : .1, t > tch ? -1 : 1); if (t < tre) habla(this.p, t);
      this.o.update(t, 1, .2);
      if (t > .2) c.ev('whoosh', .2, .4); if (t > tre) c.ev('ding', tre, .5); if (t > tpe) c.ev('pop', tpe, .4); if (t > tch) c.ev('pop', tch, .5);
      cam([.2, 1.05, lerp(9.6, 9.0, ease(cl(lt / 4.5)))], [.2, 1.0, 0], 34);
      if (t > tch) etiqueta('¡MANOS CHICLOSAS!', [.2, 2.35, 1.2], lt - tch, 46, '#ffd23d', true);
      else if (t > tre) etiqueta('RESINA', [.2, 2.35, 1.2], lt - tre, 56, '#ffb52e', true);
      rotulo('El olor viene', 'de la resina', lt - .05, RY);
    }
  });

  // ---------- 3 · escudo: los terpenos protegen al árbol de bichos y hongos ----------
  escena('escudo', {
    setup() { this.s = sala(); this.a = PM.pinoNavidad([0, -.1, 0], { s: 1.2 });
      this.os = [[-.3, .75], [.3, 1.05], [0, 1.4]].map(([x, y]) => PM.olor([x, y, .4], VERDE));
      this.esc = Array.from({ length: 14 }, (_, i) => { const g = PM.pz(F.nube(.27), VERDE, [0, 0, .9], null, { tinta: .012, papel: .04 }); g.a = i / 14 * Math.PI * 2; return g; });
      this.b = bicho([-1.9, .75, 1.0]); this.hg = hongo([1.9, .25, 1.0]); },
    update(lt, c) {
      const t = tw(lt), tte = c.w('terpenos:') - .15, tes = c.w('escudo') - .15, tin = c.w('insectos') - .15, tho = c.w('hongos.') - .15;
      this.s.update(t); this.a.update(t);
      this.os.forEach((o, i) => o.update(t + i * .3, ease(cl((t - tte) / .4)), 0));
      this.esc.forEach((g, i) => { const a = g.a + t * .35, k = pop(t, tes + i * .03, .35);
        g.position.set(Math.cos(a) * .85, .95 + Math.sin(a) * 1.05, .9); g.scale.setScalar(Math.max(.001, k * (1 + .06 * Math.sin(t * 5 + i)))); g.rotation.z = Math.sin(t * 2 + i) * .15; });
      // el bichito llega y rebota contra el escudo
      const ib = ease(cl((t - .6) / (tin - .6))), rb = ease(cl((t - tin) / .5));
      this.b.position.x = lerp(-1.9, -1.1, ib) - .55 * rb; this.b.position.y = .75 + Math.abs(Math.sin(t * 9)) * .03 * (1 - rb) + .25 * Math.sin(rb * Math.PI);
      this.b.rotation.z = rb * 1.2 * Math.sin(rb * Math.PI); this.b.patas.forEach((pp, j) => pp.forEach(l => l.rotation.z = (j % 2 ? .4 : -.4) + Math.sin(t * 20 + j) * .3));
      const ih = ease(cl((t - 1.2) / (tho - 1.2))), rh = ease(cl((t - tho) / .5));
      this.hg.position.x = lerp(1.9, .98, ih) + .55 * rh; this.hg.position.y = .25 + Math.abs(Math.sin(t * 7)) * .05 * (1 - rh) + .25 * Math.sin(rh * Math.PI); this.hg.rotation.z = -rh * 1.0 * Math.sin(rh * Math.PI);
      A.parpadea(this.b, t + .4, .7); A.parpadea(this.hg, t + 1.9, .2);
      if (t > tte) c.ev('whoosh', tte, .5); if (t > tes) c.ev('ding', tes, .5); if (t > tin) c.ev('pop', tin, .4); if (t > tho) c.ev('pop', tho, .4);
      CAM(lt, .3);
      if (t > tin) etiqueta('¡FUERA BICHOS!', [0, 2.45, 1.2], lt - tin, 48, '#ffffff', true);
      else if (t > tes) etiqueta('¡ESCUDO!', [0, 2.45, 1.2], lt - tes, 56, '#c7e88a', true);
      else if (t > tte) etiqueta('TERPENOS', [0, 2.45, 1.2], lt - tte, 54, '#c7e88a', true);
      rotulo('Los terpenos', 'son su escudo', lt - .05, RY);
    }
  });

  // ---------- 4 · sala: el olor se evapora y perfuma; lejos del calor dura más ----------
  escena('sala', {
    setup() { this.s = sala(); this.a = PM.pinoNavidad([-.1, 0, .1], { s: 1.15 });
      this.os = [[-.1, 1.3, -.5], [.8, 1.6, .4], [-.85, 1.9, -.4], [.6, .5, .5], [-.5, .8, .3]].map(([x, y, d]) => { const o = PM.olor([x, y, .6], VERDE); o.scale.setScalar(1.4); o.d = d; return o; });
      this.ca = calentador([-1.15, 0, .5]); this.ca.scale.setScalar(.001);
      this.p = PM.chibi([-.75, .02, .65], { logo: true, boca: 'feliz', mira: 1, escala: .62 }); },
    update(lt, c) {
      const t = tw(lt), tev = c.w('evaporan') - .15, tpe = c.w('perfuman') - .15, tle = c.w('lejos') - .15, tca = c.w('calor,') - .15, tdu = c.w('dura') - .15;
      this.s.update(t); this.a.update(t);
      this.os.forEach((o, i) => o.update(t + i * .37, pop(t, tev + i * .12, .4) > .01 ? Math.min(1, pop(t, tev + i * .12, .4)) : 0, o.d));
      const kc = pop(t, tle, .35); this.ca.scale.setScalar(kc); this.ca.ond.update(t, t > tle ? 1 : 0); this.ca.rej.scale.setScalar(1 + .05 * Math.sin(t * 8));
      const em = ease(cl((t - tle - .15) / 1.1)), empuja = t > tle && t < tle + 1.4;
      this.a.position.x = lerp(-.1, .72, em); this.p.position.x = lerp(-.75, -.05, em);
      if (empuja) A.anda(this.p, t, 1, .02); else respira(this.p, t);
      brazo(this.p, 1, t > tle ? 1.35 : t > tpe ? .9 : .25, t); brazo(this.p, 0, t > tle ? 1.0 : t > tpe ? .9 : .25, t, 1);
      const huele = t > tpe + .3 && t < tle; if (huele) ojosCerrados(this.p, 1); else A.parpadea(this.p, t + .9, .4);
      A.ladea(this.p, huele ? .3 : 0, 1); this.p.boca(t > tdu ? 'abierta' : 'feliz'); if (t < tev) habla(this.p, t);
      if (t > tev) c.ev('whoosh', tev, .5); if (t > tpe) c.ev('ding', tpe, .5); if (t > tle) c.ev('pop', tle, .4); if (t > tdu) c.ev('ding', tdu, .5);
      CAM(lt, .3);
      if (t > tdu) etiqueta('¡DURA MÁS!', [.35, 2.45, 1.2], lt - tdu, 56, '#c7e88a', true);
      else if (t > tca) etiqueta('LEJOS DEL CALOR', [.2, 2.45, 1.2], lt - tca, 46, '#ff8a5b', true);
      else if (t > tpe) etiqueta('¡PERFUMA LA SALA!', [0, 2.45, 1.2], lt - tpe, 46, '#c7e88a', true);
      rotulo(t > tle - .1 ? 'Lejos del calor' : 'Se evaporan', t > tle - .1 ? 'dura más el olor' : 'y perfuman', t > tle - .1 ? lt - tle + .1 : lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿natural o de plástico? ----------
  escena('remate', {
    setup() { this.s = sala({ arbol: true }); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'NATURAL', 0x2ec4a6, '#1f8a5b'], [1, 'DE PLÁSTICO', 0x3d9bff, '#2b5fd6']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('natural') - .2, tb = c.w('plástico?') - .2;
      this.s.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Natural o', 'de plástico?', lt - .05, RY);
    }
  });
  P.cierre();
}
