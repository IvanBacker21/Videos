// Short 20-dic 13:30 (~27 s) · CARTULINA CHIBI · ¿Qué lado del papel aluminio va hacia la comida?
// Mito: da igual. En el último laminado pasan dos hojas juntas por los rodillos: el lado que toca el rodillo pulido sale brillante y el que
// toca la otra hoja sale opaco. Los dos cocinan prácticamente igual; solo en el aluminio antiadherente el lado opaco va hacia la comida
// (Reynolds). Fuentes: The Kitchn (Why aluminum foil is shiny on one side), Tom's Guide (Is there a right side of aluminum foil).
// Piezas nuevas: PM.hojaAluminio (hoja que se voltea, cara brillante animada / cara opaca), PM.rodillos (laminadora), PM.rolloAlu.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-20-1330-aluminio-lado-brillante.json OUT ../ejemplos/2026-12-20-1330-aluminio-lado-brillante.js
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
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, GR = 0x8a93a3;

  const prota = (pos, es = .55, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  const cocina = () => { ambiente({ top: 0xfbe6c8, bottom: 0xfbe6c8, fog: 0xfbe6c8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const co = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return co; };
  const muro = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), 0xdff1fb, [0, 15, -3], null, { tinta: false, papel: false }); PM.pz(F.rect(8, 3, 0), 0xb9dcef, [0, -1.5, .1], null, { tinta: false, papel: false });
    PM.det(F.rect(8, .05, 0), 0x8fbcd8, [0, -.01, .12]);
    for (let i = -12; i <= 12; i++) PM.det(F.rect(.05, 30, 0), 0xcfe7f6, [i * .55, 15, -2.99]);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };

  // ---------- 1 · gancho: el protagonista voltea la hoja de aluminio sin saber qué lado va adentro ----------
  escena('gancho', {
    setup() { const co = cocina(); this.pv = PM.pavo([.82, co.topY, co.z], { s: .95 });
      this.p = prota([-.5, .02, .3], .62);
      this.h = PM.hojaAluminio([-.5, .72, .75], { w: .95, h: .62 });
      this.q = [[-1.05, 1.62, .9, -.25], [.08, 1.72, .9, .2]].map(([x, y, z, r]) => { const g = PM.pregunta([x, y, z], .75, AM); g.rotation.z = r; g.r0 = r; return g; }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, h = this.h, tb = c.w('brillante') - .35, tc = c.w('comida') - .3, tq = c.w('comida') - .05;
      this.pv.update(t); this.pv.vapor(t, 1);
      const f = ease(cl((t - tb) / .45)) + ease(cl((t - tc) / .45)); h.voltea(f); h.update(t, 1);
      h.position.y = .72 + Math.sin(t * 2.4) * .015; h.rotation.z = Math.sin(t * 1.8) * .05;
      if (t > tb + .2) c.ev('whoosh', tb + .2, .3); if (t > tc + .2) c.ev('whoosh', tc + .2, .3);
      this.q.forEach((g, i) => { g.scale.setScalar(.75 * pop(t, tq + i * .12)); g.rotation.z = g.r0 + Math.sin(t * 3 + i) * .08; if (t > tq + i * .12) c.ev('pop', tq + i * .12, .3); });
      A.parpadea(p, t, .9); respira(p, t, .02); habla(p, t);
      A.preocupa(p, t > tb ? .7 : .2); p.boca(t > tq ? 'apretada' : 'abierta'); A.ladea(p, t > tb ? .14 + .05 * Math.sin(t * 2) : 0, -1);
      const b0 = p.brazos[0], b1 = p.brazos[1]; b0.rotation.z = b0.r0 - .75 - Math.sin(t * 3) * .04; b1.rotation.z = b1.r0 + .75 + Math.sin(t * 3 + 1) * .04;
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Qué lado va adentro?', 'del papel aluminio', lt - .05, RY);
    }
  });

  // ---------- 2 · fábrica: "da igual", todo nace en la fábrica (rollo gigante) ----------
  escena('fabrica', {
    setup() { muro();
      const fa = group([-.42, .02, -.5]);
      PM.pz(F.rect(1.3, .95, .03), 0x9fb3c8, [0, .475, 0], fa, { tinta: .016, papel: .05 });
      PM.pz(F.poly([[-.65, .93], [-.65, 1.2], [-.22, .93], [-.22, 1.2], [.22, .93], [.22, 1.2], [.65, .93]]), 0x7f93ab, [0, 0, -.02], fa, { tinta: .014, papel: .05 });
      PM.pz(F.rect(.2, .7, .02), 0xb0423c, [-.42, 1.35, -.06], fa, { tinta: .014, papel: .04 });
      for (const [x, y] of [[-.38, .62], [0, .62], [.38, .62]]) PM.det(F.rect(.22, .2, .03), 0xffe08a, [x, y, .015], fa);
      PM.pz(F.rect(.3, .42, .02), 0x5a6b80, [0, .21, .02], fa, { tinta: .01, papel: false });
      this.hu = [0, 1, 2].map(i => { const n = PM.det(F.nube(.13), 0xffffff, [-.42, 1.7, -.04], fa); n.f = i / 3; return n; }); this.fa = fa;
      this.ro = PM.rolloAlu([.62, .6, .3], { R: .56, hoja: .78 });
      this.p = prota([-1.0, .02, .7], .46);
      this.L = cartel([.05, 2.32, .9], 'DA IGUAL', VE, '#0d6b58', 1.3, .42); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ti = c.w('igual') - .1, tf = c.w('fábrica') - .1;
      this.hu.forEach(n => { const q = (t * .45 + n.f) % 1; n.position.set(-.42 + q * .25, 1.72 + q * .55, -.04); n.scale.setScalar(Math.max(.001, .6 + q * .7)); });
      this.ro.update(t); this.ro.scale.setScalar(1 + .05 * Math.max(0, Math.sin(cl((t - tf) / .5) * Math.PI)));
      if (t > tf) c.ev('ding', tf, .4);
      this.L.scale.setScalar(pop(t, ti)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > ti) c.ev('pop', ti, .45);
      A.parpadea(p, t, .3); respira(p, t, .02, 1); habla(p, t, 1); p.boca('feliz'); A.preocupa(p, 0);
      const k = ease(cl((t - ti + .2) / .35)), b0 = p.brazos[0], b1 = p.brazos[1];
      b0.rotation.z = b0.r0 - lerp(.15, .9, k) - Math.sin(t * 4) * .04; b1.rotation.z = b1.r0 + lerp(.15, .9, k) + Math.sin(t * 4) * .04; A.ladea(p, k * .12, 1);
      cam([0, 1.2, lerp(10.5, 10.1, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('Nace en la fábrica', 'de aluminio', lt - .05, RY);
    }
  });

  // ---------- 3 · rodillos: dos hojas juntas; lo que toca el rodillo sale brillante, lo de en medio, opaco ----------
  escena('rodillos', {
    setup() { muro(); this.r = PM.rodillos([-.42, 1.4, .4], { s: 1.3, L: 1.45, R: .42, grosor: .07 });
      this.Ld = cartel([-1.0, 1.84, .95], 'DOS HOJAS', GR, '#3d4452', .8, .3);
      this.Lb = cartel([.82, 2.52, .95], 'BRILLANTE', AM, '#8a5a00', 1.0, .34);
      this.fb = PM.flechaAire([.82, 2.24, .95], null, .55); this.fb.rotation.z = -Math.PI / 2; this.fb.color(AM);
      this.Lo = cartel([.92, 1.4, 1.0], 'OPACO', GR, '#3d4452', .62, .26); },
    update(lt, c) {
      const t = tw(lt), r = this.r, th = c.w('hojas') - .15, tl = c.w('lado') - .2, tb = c.w('brillante') - .15, to = c.w('opaco') - .15, tp = c.w('pulidos') - .1;
      r.update(t, .55, ease(cl((t - tl) / .6)));
      r.rod.forEach((ro, i) => ro.scale.setScalar(1 + .05 * Math.max(0, Math.sin(cl((t - tp - i * .1) / .45) * Math.PI))));
      if (t > tp) c.ev('ding', tp, .35);
      this.Ld.scale.setScalar(pop(t, th) * Math.max(.001, 1 - ease(cl((t - tb) / .3)))); this.Ld.rotation.z = Math.sin(t * 2.4) * .03; if (t > th) c.ev('pop', th, .4);
      const kb = pop(t, tb); this.Lb.scale.setScalar(kb); this.Lb.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > tb) c.ev('pop', tb, .45);
      this.fb.scale.setScalar(.55 * kb); this.fb.position.y = 2.24 - Math.abs(Math.sin(t * 4)) * .05;
      this.Lo.scale.setScalar(pop(t, to)); this.Lo.rotation.z = Math.sin(t * 2.4 + 2) * .03; if (t > to) c.ev('pop', to, .45);
      cam([0, 1.2, lerp(10.4, 10.05, ease(cl(lt / 6)))], [0, 1.17, 0], 34);
      rotulo('Dos hojas a la vez', 'el brillo es del rodillo', lt - .05, RY);
    }
  });

  // ---------- 4 · antiadherente: los dos lados cocinan igual; solo el antiadherente tiene lado ----------
  escena('antiadherente', {
    setup() { const co = cocina();
      this.pv = [-.86, .86].map((x, i) => { const g = PM.pavo([x, co.topY + .06, co.z + .1], { s: .78 });
        const h = PM.hojaAluminio([x, co.topY + .03, co.z + .05], { w: .95, h: .13 }); h.voltea(i); g.h = h; return g; });
      this.m = [-.86, .86].map(x => PM.marca([x, 1.82, .4], true, .6));
      this.p = prota([0, .02, .45], .56);
      this.La = cartel([0, 2.3, .9], 'ANTIADHERENTE', AZ, '#1d3fa0', 1.55, .38);
      this.Lo = cartel([0, 1.86, .9], 'OPACO A LA COMIDA', GR, '#3d4452', 1.5, .3); },
    update(lt, c) {
      const t = tw(lt), p = this.p, ti = c.w('igual') - .2, ta = c.w('antiadherente') - .15, to = c.w('opaco') - .15;
      this.pv.forEach((g, i) => { g.update(t + i); g.vapor(t + i * .4, 1); g.h.update(t + i, 1); });
      this.m.forEach((m, i) => { m.scale.setScalar(.6 * pop(t, ti + i * .12) * Math.max(.001, 1 - ease(cl((t - ta + .2) / .3)))); if (t > ti + i * .12) c.ev('ding', ti + i * .12, .3); });
      this.La.scale.setScalar(pop(t, ta)); this.La.rotation.z = Math.sin(t * 2.4) * .03; if (t > ta) c.ev('pop', ta, .45);
      this.Lo.scale.setScalar(pop(t, to)); this.Lo.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > to) c.ev('pop', to, .45);
      A.parpadea(p, t, .6); respira(p, t, .02, 2); habla(p, t, 2); A.preocupa(p, 0);
      p.boca(t > ti && t < ta ? 'feliz' : 'abierta');
      const b0 = p.brazos[0], b1 = p.brazos[1], kd = ease(cl((t - ta) / .35));
      b0.rotation.z = b0.r0 - lerp(.7, .2, kd) - Math.sin(t * 4) * .04; b1.rotation.z = b1.r0 + lerp(.7, 1.6, kd) + Math.sin(t * 5) * .05;
      A.ladea(p, .08 * Math.sin(t * 1.6), 1);
      cam([0, 1.2, lerp(10.4, 10.1, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Cocinan igual', 'menos el antiadherente', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿brillante adentro o afuera? ----------
  escena('remate', {
    setup() { const co = cocina(); this.pv = PM.pavo([1.0, co.topY, co.z], { s: .8 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'BRILLANTE\nADENTRO', AM, '#8a5a00'], [1, 'BRILLANTE\nAFUERA', AZ, '#1d3fa0']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.25, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('comida') - .2, tb = c.w('afuera') - .2;
      this.pv.update(t); this.pv.vapor(t, 1);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Brillo adentro o afuera?', 'cuando envuelves', lt - .05, RY);
    }
  });
  P.cierre();
}
