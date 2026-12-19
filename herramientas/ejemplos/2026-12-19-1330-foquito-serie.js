// Short 19-dic 13:30 (~27 s) · CARTULINA CHIBI · ¿Por qué se apaga toda la serie por un solo foquito?
// Las mini luces van en serie: la corriente pasa por un foco para llegar al siguiente. Cada foco trae un "shunt" (alambrito con recubrimiento
// bajo el filamento): si el filamento se funde, el recubrimiento se quema y el alambrito hace puente. El culpable común es un foco flojo o
// salido del socket: ahí se abre el circuito. Fuentes: HowStuffWorks (How Christmas Lights Work), Departamento de Energía de EU.
// Piezas nuevas: PM.serieFila (serie de focos grandes con estado por foco, foco flojo y corriente) y PM.focoCorte (foco por dentro con shunt).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-19-1330-foquito-serie.json OUT ../ejemplos/2026-12-19-1330-foquito-serie.js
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
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;

  const prota = (pos, es = .55, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const sala = (o = {}) => { ambiente({ top: 0x2a3270, bottom: 0x2a3270, fog: 0x2a3270, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ noche: true, pared: 0xf3d2b0, ventana: [-.95, 1.95], sinVentana: o.sinVentana }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const muro = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), 0xdff1fb, [0, 15, -3], null, { tinta: false, papel: false }); PM.pz(F.rect(8, 3, 0), 0xb9dcef, [0, -1.5, .1], null, { tinta: false, papel: false });
    PM.det(F.rect(8, .05, 0), 0x8fbcd8, [0, -.01, .12]);
    for (let i = -12; i <= 12; i++) PM.det(F.rect(.05, 30, 0), 0xcfe7f6, [i * .55, 15, -2.99]);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };

  // ---------- 1 · gancho: conecta la serie, prende… y se apaga toda ----------
  escena('gancho', {
    setup() { sala(); this.pi = PM.pinoNavidad([1.0, .02, -.6], { s: .9, luces: false });
      this.p = prota([-.92, .02, .3], .52);
      this.s = PM.serieFila([.12, .5, .75], { n: 6, largo: 2.0, s: .72 });
      this.q = PM.pz(F.arco(.17, .035, 0, Math.PI * 2), RO, [0, 0, .9], null, { tinta: .01, papel: .03 }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, s = this.s, ton = -1, tap = c.w('foquito?') - .1, tfo = tap + .2;
      this.pi.update(t);
      const on = t > ton && t < tap ? 1 : 0; s.todos(on); s.update(t); s.corriente(t, 1, on);
      if (t > tap) c.ev('impact', tap, .4);
      // el foco culpable: aro rojo que aparece al decir "foquito"
      const f = s.focos[3], k = pop(t, tfo); this.q.position.set(.12 + f.x * .72, .5 + .34 * .72, .9); this.q.scale.setScalar(k * (1 + .06 * Math.sin(t * 6)));
      if (t > tfo) c.ev('pop', tfo, .4);
      A.parpadea(p, t, .9); respira(p, t, .02); habla(p, t);
      const molesto = t > tap + .15; A.preocupa(p, molesto ? .9 : 0); p.boca(molesto ? 'apretada' : 'feliz'); A.ladea(p, molesto ? .16 : 0, -1);
      const b = p.brazos[1]; b.rotation.z = b.r0 + (molesto ? .25 + .06 * Math.sin(t * 7) : .9 + .05 * Math.sin(t * 4));
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - (molesto ? 1.3 + .1 * Math.sin(t * 8) : .15);
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué se apaga?', 'toda la serie navideña', lt - .05, RY);
    }
  });

  // ---------- 2 · fila: la corriente pasa por uno para llegar al siguiente ----------
  escena('fila', {
    setup() { muro(); this.s = PM.serieFila([0, 1.15, .5], { n: 6, largo: 2.15, s: 1 });
      this.L = cartel([0, 2.3, .8], 'EN FILA', AM, '#8a5a00', 1.3, .42);
      this.p = prota([-.98, .02, .3], .42); },
    update(lt, c) {
      const t = tw(lt), s = this.s, p = this.p, tf = c.w('fila:') - .2, tc = c.w('corriente') - .1, ts = c.w('siguiente.') + .3;
      this.L.scale.setScalar(pop(t, tf)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tf) c.ev('pop', tf, .45);
      const h = t < tc ? 0 : lerp(0, 1.05, ease(cl((t - tc) / (ts - tc))));
      s.corriente(t * .5 + .1, h, t > tc ? 1 : 0);
      s.focos.forEach((f, i) => { const k = h > s.u[i] ? 1 : 0; s.on(i, k); });
      s.focos.forEach((f, i) => { const ti = tc + (ts - tc) * Math.max(0, (s.u[i] - .01)) ; if (t > ti && h > s.u[i]) c.ev('ding', ti, .25); });
      s.update(t);
      A.parpadea(p, t, .4); respira(p, t, .02, 1); habla(p, t, 1); p.boca(t > tc ? 'abierta' : 'feliz');
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 - 1.5 - Math.sin(t * 3) * .06;
      cam([0, 1.2, lerp(10.4, 10.15, ease(cl(lt / 4)))], [0, 1.17, 0], 34);
      rotulo('En fila india', 'la corriente pasa por todos', lt - .05, RY);
    }
  });

  // ---------- 3 · puente: el filamento se funde y un alambrito escondido le hace puente ----------
  escena('puente', {
    setup() { muro(); this.f = PM.focoCorte([0, -.05, .5], { s: .95 });
      this.ve = [-1, 1].map(sx => { const g = group([sx * 1.12, -.05 + .95 * .13, .5]);
        PM.pz(F.rect(.11, .13, .03), 0x286b2b, [0, .065, .04], g, { tinta: .01, papel: .035 });
        g.off = PM.pz(F.gota(.38), sx < 0 ? 0x7a3a44 : 0x2f6a7a, [0, .3, .02], g, { tinta: .012, papel: .04 }); g.off.scale.x = .78;
        g.on = PM.det(F.gota(.38), sx < 0 ? 0xff4b5c : 0x3dd6ff, [0, .3, .05], g); g.on.scale.x = .78;
        g.halo = PM.det(F.circ(.25), sx < 0 ? 0xffb3bb : 0xb3efff, [0, .32, -.18], g); return g; });
      this.La = cartel([0, 2.38, .9], 'SE FUNDE', RO, '#a02a20', 1.2, .4);
      this.Lb = cartel([0, 2.38, .9], 'PUENTE', VE, '#0d6b58', 1.2, .4);
      this.Lc = cartel([.98, .92, .9], 'ALAMBRITO', AM, '#8a5a00', .8, .28); },
    update(lt, c) {
      const t = tw(lt), f = this.f, tf = c.w('funde,') - .05, ta = c.w('alambrito') - .05, tp = c.w('puente') - .15, td = c.w('demás') - .2;
      const roto = t > tf, kp = ease(cl((t - ta) / .6)), fluye = !roto || kp > .6;
      f.prende(t, roto ? 0 : 1); f.funde(ease(cl((t - tf) / .35))); f.chispazo(t > tf && t < tf + .4 ? Math.sin(cl((t - tf) / .4) * Math.PI) : 0);
      if (t > tf) c.ev('impact', tf, .45); f.puente(t, kp); if (t > ta + .3) c.ev('whoosh', ta + .3, .4);
      f.corriente(t, roto ? 1 : 0, fluye ? 1 : 0);
      this.ve.forEach((g, i) => { const on = fluye; g.on.visible = on; g.halo.visible = on; g.halo.scale.setScalar(.9 + .1 * Math.sin(t * 5 + i));
        g.scale.setScalar(1 + (t > td ? .12 * Math.max(0, Math.sin(cl((t - td) / .5) * Math.PI)) : 0)); });
      if (t > td) c.ev('ding', td, .5);
      this.La.scale.setScalar(pop(t, tf) * Math.max(.001, 1 - ease(cl((t - tp + .1) / .25)))); this.La.rotation.z = Math.sin(t * 2.4) * .03;
      this.Lc.scale.setScalar(pop(t, ta)); this.Lc.rotation.z = Math.sin(t * 2.4 + 2) * .03; if (t > ta) c.ev('pop', ta, .4);
      this.Lb.scale.setScalar(pop(t, tp)); this.Lb.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > tp) c.ev('pop', tp, .45);
      cam([0, 1.2, lerp(10.3, 10.0, ease(cl(lt / 5)))], [0, 1.17, 0], 34);
      rotulo('Un puente escondido', 'adentro de cada foco', lt - .05, RY);
    }
  });

  // ---------- 4 · flojo: un foco flojo corta todo; lo aprietas y vuelve a prender ----------
  escena('flojo', {
    setup() { sala({ sinVentana: true });
      this.s = PM.serieFila([-.06, .84, .2], { n: 5, largo: 1.8, s: .78 });
      this.p = prota([1.02, .02, .45], .52);
      this.L = cartel([-.25, 2.35, .9], 'FOCO FLOJO', RO, '#a02a20', 1.45, .42); this.x = PM.marca([.62, 2.3, 1.0], false, .6); },
    update(lt, c) {
      const t = tw(lt), s = this.s, p = this.p, tc = c.w('culpable') - .1, tfl = c.w('flojo') - .2, tco = c.w('corta') - .1, tap = c.w('todo.') + .15, i = 4;
      const kf = t < tap ? ease(cl((t - tc) / (tfl + .3 - tc))) : Math.max(0, 1 - ease(cl((t - tap) / .15)));
      s.flojo(i, kf + Math.sin(t * 9) * .04 * (kf > .05 && kf < .95 ? 1 : 0));
      const abierto = kf > .55, hasta = abierto ? s.u[i] - .07 : 1;
      s.todos(abierto ? 0 : 1); s.update(t); s.corriente(t, hasta, 1);
      if (t > tfl + .3) c.ev('impact', tfl + .3, .4); if (t > tap + .1) { c.ev('click', tap, .4); c.ev('ding', tap + .1, .5); }
      this.L.scale.setScalar(pop(t, tfl)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tfl) c.ev('pop', tfl, .45);
      this.x.scale.setScalar(.6 * pop(t, tco)); if (t > tco) c.ev('pop', tco, .4);
      A.parpadea(p, t, .5); respira(p, t, .02, 2); if (t < tap) habla(p, t, 2);
      const feliz = t > tap + .1; A.preocupa(p, feliz ? 0 : abierto ? .8 : .3); p.boca(feliz ? 'feliz' : abierto ? 'apretada' : 'abierta');
      const br = p.brazos[0], kb = ease(cl((t - tap + .55) / .4)); br.rotation.z = br.r0 - lerp(.2, 1.55, kb) - Math.sin(t * 5) * .04;
      p.position.x = 1.02 - kb * .08; A.ladea(p, kb * .12, -1);
      const b1 = p.brazos[1]; b1.rotation.z = b1.r0 + (feliz ? .5 + .1 * Math.sin(t * 8) : .2);
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('El culpable: un foco flojo', 'ahí se corta todo', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿foco por foco o serie nueva? ----------
  escena('remate', {
    setup() { sala(); this.pi = PM.pinoNavidad([1.08, .02, -.7], { s: .9 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'FOCO\nPOR FOCO', AM, '#8a5a00'], [1, 'SERIE\nNUEVA', AZ, '#1d3fa0']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.25, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('foco') - .2, tb = c.w('compras') - .2;
      this.pi.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Foco por foco o nueva?', 'cuando no prende', lt - .05, RY);
    }
  });
  P.cierre();
}
