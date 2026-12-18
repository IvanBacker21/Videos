// Short 18-dic 13:30 (~26 s) · CARTULINA CHIBI · ¿Por qué la cortina del baño se te pega al bañarte?
// Efecto cortina de baño: no es solo el aire caliente (pasa también con agua fría); David Schmidt (UMass) lo simuló en 2001: el chorro
// de gotitas arma un remolino de aire "acostado" con baja presión en el centro que jala la cortina. Fuentes: Scientific American,
// Popular Science, Wikipedia (Shower-curtain effect). Piezas nuevas: PM.cortinaTela (tela que se panza) y PM.remolino (vórtice de flechas).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-18-1330-cortina-regadera.json OUT ../ejemplos/2026-12-18-1330-cortina-regadera.js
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
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, CEL = 0x8fd3ff;

  const prota = (pos, es = .55, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
    p.esp = PM.espuma([0, .62, .06], { w: .62, n: 12, semilla: 7 }, p.head); return p; };
  const fondo = (o = {}) => { ambiente({ top: 0xbfe6f5, bottom: 0xbfe6f5, fog: 0xbfe6f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const b = PM.bano({ sinCortina: true, sinTapete: true, ...o }); if (!o.sinPiso) PM.pz(F.rect(6, 3, 0), 0xe4f2fb, [0, -1.5, .12], null, { tinta: false, papel: false }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return b; };
  // regadera EN CORTE: pared de azulejo a la izquierda, tubo y regadera, plato del piso, gotitas que caen y vapor opcional
  const regadera = () => { const g = group([0, 0, .3]);
    PM.pz(F.rect(.2, 2.9, .03), 0xe4f2fb, [-1.38, 1.4, -.05], g, { tinta: .012, papel: .04 });
    for (let j = 0; j < 9; j++) PM.det(F.rect(.2, .02, .005), 0xa9cfe4, [-1.38, .1 + j * .32, -.03], g);
    PM.pz(F.rect(.36, .06, .02), 0xc9ced9, [-1.12, 2.12, 0], g, { tinta: .01, papel: false });
    const hd = PM.pz(F.elipse(.17, .075), 0xb5bccb, [-.92, 2.05, .02], g, { tinta: .012, papel: false }); hd.rotation.z = -.55;
    PM.pz(F.rect(2.15, .1, .03), 0xffffff, [-.38, -.02, .05], g, { tinta: .012, papel: .03 });
    let sm = 11; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.gotas = Array.from({ length: 18 }, (_, i) => { const d = PM.det(F.gota(.05), CEL, [0, 0, .25], g); d.f = i / 18; d.xe = -1.2 + rnd() * .95; return d; });
    g.vap = [0, 1, 2, 3].map(i => { const n = PM.pz(F.nube(.22), 0xffffff, [0, 0, .2], g, { tinta: .008, papel: .03 }); n.f = i / 4; n.x0 = -1.05 + i * .28; return n; });
    g.update = (t, k = 1, vap = 0) => { g.gotas.forEach(d => { const q = (t * 1.25 + d.f) % 1; d.visible = k > .05;
        d.position.set(lerp(-.9, d.xe, q), lerp(1.98, .06, q * q * .55 + q * .45), .25); d.scale.setScalar(.7 + .5 * Math.sin(q * Math.PI)); });
      g.vap.forEach(n => { const q = (t * .25 + n.f) % 1; n.position.set(n.x0 + Math.sin(t + n.f * 6) * .08, .5 + q * 1.6, -.25); n.scale.setScalar(Math.max(.001, vap * Math.sin(q * Math.PI) * .9)); }); };
    return g; };
  const cortina = (k0 = 0) => { const c = PM.cortinaTela([.55, 2.25, .45], { alto: 2.2, amp: .86, grosor: .1, color: 0xffffff, punto: 0x7bc6ff });
    PM.pz(F.rect(.03, .05, .01), 0xc9ced9, [.55, 2.3, .4]); c.infla(0, k0); return c; };

  // ---------- 1 · gancho: te bañas y la cortina se infla y se te pega ----------
  escena('gancho', {
    setup() { fondo(); this.r = regadera(); this.c = cortina(); this.p = prota([-.62, .02, .2], .55); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tc = c.w('cortina') - .1, tp = c.w('pega') - .25;
      this.r.update(t, 1, 1); p.esp.update(t, 1);
      const k = ease(cl((t - tc) / (tp - tc + .2))) * .95 + Math.sin(t * 5) * .02 * cl(t - tp); this.c.infla(t, k);
      if (t > tc) c.ev('whoosh', tc, .5); if (t > tp + .15) c.ev('impact', tp + .15, .4);
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < tp) habla(p, t);
      const fr = t > tp + .1; A.preocupa(p, fr ? .85 : 0); p.boca(fr ? 'apretada' : 'abierta'); A.ladea(p, fr ? .18 : 0, -1);
      const b = p.brazos[1]; b.rotation.z = b.r0 + lerp(.15, 1.35, ease(cl((t - tp - .1) / .3))) + Math.sin(t * 9) * .08 * cl(t - tp - .3);
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - .15 - Math.sin(t * 3) * .05;
      p.position.x = -.62 - ease(cl((t - tp) / .4)) * .08;
      cam([-.05, 1.2, lerp(10.7, 10.2, ease(cl(lt / 3.6)))], [-.05, 1.15, 0], 34);
      rotulo('¿Por qué se te pega?', 'la cortina del baño', lt - .05, RY);
    }
  });

  // ---------- 2 · mito: no es el agua caliente; con fría también pasa ----------
  escena('mito', {
    setup() { fondo(); this.r = regadera(); this.c = cortina(.8); this.p = prota([-.8, .02, .2], .55);
      const kn = this.kn = group([-1.36, 1.3, .42]); PM.pz(F.circ(.13), 0xffffff, [0, 0, 0], kn, { tinta: .012, papel: .03 });
      this.kr = PM.pz(F.circ(.09), RO, [0, 0, .015], kn, { tinta: .01, papel: false }); this.kb = PM.pz(F.circ(.09), 0x3d9bff, [0, 0, .02], kn, { tinta: .01, papel: false });
      this.ag = group([0, 0, .035], kn); PM.det(F.rect(.03, .1, .005), 0xffffff, [0, .045, 0], this.ag);
      this.L = cartel([-.2, 2.42, .8], 'AGUA CALIENTE', RO, '#a02a20', 1.75, .42); this.x = PM.marca([.72, 2.42, .95], false, .75);
      this.ok = cartel([.0, 1.75, .8], 'TAMBIÉN CON FRÍA', AZ, '#1d3fa0', 1.85, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ta = c.w('agua') - .2, tca = c.w('caliente:'), tf = c.w('fría.') - .35, tm = c.w('también') - .1;
      const fria = ease(cl((t - tm) / .5));
      this.r.update(t, 1, 1 - fria); p.esp.update(t, 1);
      this.ag.rotation.z = lerp(.9, -.9, fria); this.kb.scale.setScalar(Math.max(.001, fria)); if (t > tm) c.ev('click', tm, .5);
      this.c.infla(t, .8 + Math.sin(t * 4) * .06 + fria * .15 * Math.max(0, Math.sin((t - tm) * 3)));
      this.L.scale.setScalar(pop(t, ta) * Math.max(.001, 1 - ease(cl((t - tf - .2) / .25)))); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > ta) c.ev('pop', ta, .45);
      this.x.scale.setScalar(.75 * pop(t, tca) * Math.max(.001, 1 - ease(cl((t - tf - .2) / .25)))); if (t > tca) c.ev('impact', tca, .45);
      this.ok.position.y = lerp(1.75, 2.42, ease(cl((t - tf - .2) / .3))); this.ok.scale.setScalar(pop(t, tf + .2)); this.ok.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > tf + .2) c.ev('ding', tf + .2, .5);
      A.parpadea(p, t, .3); respira(p, t, .02, 1); habla(p, t, 1);
      p.boca(t > tf ? 'abierta' : 'feliz'); A.preocupa(p, .55); A.ladea(p, .15, -1);
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - lerp(.2, 1.2, ease(cl((t - tm + .2) / .3))) - Math.sin(t * 4) * .04;
      const b = p.brazos[1]; b.rotation.z = b.r0 + .25 + Math.sin(t * 3) * .05;
      cam([-.05, 1.2, lerp(10.4, 10.15, ease(cl(lt / 3)))], [-.05, 1.17, 0], 34);
      rotulo('No es el agua caliente', 'pasa con fría también', lt - .05, RY);
    }
  });

  // ---------- 3 · remolino: en 2001 un ingeniero lo simuló: el chorro arma un remolino acostado ----------
  escena('remolino', {
    setup() { fondo(); this.r = regadera(); this.c = cortina(.55);
      this.rm = PM.remolino([-.25, 1.1, .7], { r: .5, n: 9, color: 0x3d9bff, colCentro: 0xbfe6f5 });
      this.ch = [0, 1, 2].map(i => { const a = PM.flechaAire([-.92, 1.6, .75], null, .6); a.rotation.z = -Math.PI / 2 - .25; a.color(0x3d9bff); a.i = i; return a; });
      const mo = this.mo = group([1.03, 1.55, .5]); PM.pz(F.rect(.74, .56, .03), 0x3d3a5a, [0, 0, 0], mo, { tinta: .014, papel: .04 });
      PM.pz(F.rect(.64, .46, .01), 0x1f2a4a, [0, 0, .02], mo, { tinta: false, papel: false }); PM.pz(F.rect(.07, .16, .02), 0x3d3a5a, [0, -.35, -.01], mo, { tinta: .01, papel: false });
      this.mini = PM.remolino([0, 0, .04], { r: .17, n: 6, color: 0x7be0ff, colCentro: 0x1f2a4a }, mo);
      this.an = cartel([1.03, 2.38, .7], '2001', AM, '#8a5a00', .8, .4);
      this.ing = PM.chibi([1.05, .02, .2], { boca: 'feliz', mira: 0, escala: .42, ropa: 0xffffff, colPelo: 0x8a5a2a }); },
    update(lt, c) {
      const t = tw(lt), ti = c.w('ingeniero') - .2, tch = c.w('chorro') - .15, tre = c.w('remolino') - .2, tac = c.w('acostado.') - .2;
      this.r.update(t, 1, 0); this.c.infla(t, .55 + ease(cl((t - tre) / 1.2)) * .3);
      this.an.scale.setScalar(pop(t, .05)); this.an.rotation.z = Math.sin(t * 2.4) * .03; if (t > .05) c.ev('pop', .05, .45);
      this.mo.scale.setScalar(pop(t, ti - .1)); this.mini.update(t, cl((t - ti) / .8), 1.3); this.mini.centro(t, 0); if (t > ti) c.ev('pop', ti - .1, .45);
      this.ing.scale.set(.42 * pop(t, ti - .25), .42 * pop(t, ti - .25), .42 * .2);
      A.parpadea(this.ing, t, .6); respira(this.ing, t, .02, 2); this.ing.boca(t > tre ? 'abierta' : 'feliz');
      const bi = this.ing.brazos[0]; bi.rotation.z = bi.r0 - lerp(.2, 1.6, ease(cl((t - ti) / .4))) - Math.sin(t * 4) * .06;
      this.ch.forEach(a => { const q = ((t - tch) * .9 + a.i / 3) % 1; a.visible = t > tch && t < tre + .8; a.position.set(-.9 + q * .35, 1.75 - q * 1.0, .75); a.scale.setScalar(.6 * Math.sin(q * Math.PI) + .001); });
      if (t > tch) c.ev('whoosh', tch, .45);
      this.rm.update(t, cl((t - tre) / .9), -1); this.rm.centro(t, 0); if (t > tre) c.ev('whoosh', tre, .5);
      this.rm.rotation.z = 0; this.rm.scale.set(1, 1 + .06 * Math.sin(t * 3) * cl(t - tac), 1);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 5)))], [0, 1.17, 0], 34);
      rotulo('Un remolino acostado', 'simulado en 2001', lt - .05, RY);
    }
  });

  // ---------- 4 · succión: el centro tiene baja presión y jala la cortina hacia ti ----------
  escena('succion', {
    setup() { fondo(); this.r = regadera(); this.c = cortina(.5); this.p = prota([-.68, .02, .2], .5);
      this.rm = PM.remolino([-.08, 1.68, .7], { r: .36, n: 8, color: 0x3d9bff, colCentro: AZ });
      this.L = cartel([-.08, 2.48, .85], 'BAJA PRESIÓN', AZ, '#1d3fa0', 1.6, .4);
      this.fl = [.55, .95].map((y, i) => { const a = PM.flechaAire([.32, y, .8], null, .75); a.rotation.z = Math.PI; a.color(VE); a.i = i; return a; }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tce = c.w('centro') - .2, tb = c.w('baja') - .15, tj = c.w('jala') - .15, ti = c.w('ti.') - .2;
      this.r.update(t, 1, 0); p.esp.update(t, 1);
      this.rm.update(t, 1, -1); this.rm.centro(t, pop(t, tce, .4));
      this.L.scale.setScalar(pop(t, tb)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tb) c.ev('pop', tb, .45);
      const kj = ease(cl((t - tj) / .55)); this.c.infla(t, .5 + kj * .5 + Math.sin(t * 6) * .02 * kj); if (t > tj) c.ev('whoosh', tj, .5);
      this.fl.forEach(a => { a.scale.setScalar(.75 * pop(t, tj + a.i * .1) * Math.max(.001, 1 - ease(cl((t - ti - .4) / .3)))); a.position.x = .32 - kj * .35 - Math.abs(Math.sin(t * 6 + a.i)) * .06; });
      if (t > ti + .1) c.ev('impact', ti + .1, .4);
      A.parpadea(p, t, .5); respira(p, t, .02, 2);
      const fr = t > ti; A.preocupa(p, fr ? .9 : .3); p.boca(fr ? 'apretada' : 'abierta'); A.ladea(p, fr ? .2 : .05, -1);
      const b = p.brazos[1]; b.rotation.z = b.r0 + lerp(.2, 1.3, ease(cl((t - ti) / .3))) + Math.sin(t * 9) * .07 * cl(t - ti - .2);
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - .2 - Math.sin(t * 3) * .05;
      cam([-.05, 1.2, lerp(10.2, 9.95, ease(cl(lt / 4)))], [-.05, 1.2, 0], 34);
      rotulo('Baja presión', 'jala la cortina hacia ti', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿cortina o cancel? ----------
  escena('remate', {
    setup() { const b = this.b = fondo({ sinCortina: false, sinTapete: false, sinPiso: true, tapete: 0x7b5cff });
      this.p = prota([.15, .02, .4], .72);
      this.ls = [[0, 'CORTINA', 0xff5d8f, '#a0204a'], [1, 'CANCEL', AZ, '#1d3fa0']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .56, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('cortina') - .2, tb = c.w('cancel') - .2;
      this.b.update(t, .6); this.p.esp.update(t, 1);
      A.parpadea(this.p, t, 1.1); this.p.position.x = .15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([.1, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.1, 1.15, 0], 34);
      rotulo('¿Cortina o cancel?', 'en tu regadera', lt - .05, RY);
    }
  });
  P.cierre();
}
