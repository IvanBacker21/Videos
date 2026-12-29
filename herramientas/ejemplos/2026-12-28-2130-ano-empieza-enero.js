// Short 28-dic 21:30 (LARGO ~37 s + cierre) · CARTULINA CHIBI · ¿Por qué el año empieza en ENERO?
// El primer calendario romano (atribuido a Rómulo) tenía diez meses y empezaba en marzo: septiembre (siete), octubre (ocho), diciembre (diez).
// Numa agregó enero y febrero; enero (Ianuarius) por Jano, dios de las puertas y los comienzos, con dos caras. Julio César (calendario
// juliano, 46 a. C.) hizo un año de 445 días ("año de la confusión"). En la Edad Media muchos países movieron el inicio al 25 de marzo o a
// Navidad; el calendario gregoriano (1582) lo dejó en el 1 de enero.
// Fuentes: National Geographic, History.com, Live Science, Time.
// Pieza nueva: PM.romano (chibi con toga, falda de toga, sandalias y corona de laurel; capa opcional).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-28-2130-ano-empieza-enero.json OUT ../ejemplos/2026-12-28-2130-ano-empieza-enero.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, blob } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, PIEDRA = 0xf3ead8, GRIS = 0xb9bfcc;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, parent = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, parent);
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const alza = (p, i, k, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * k + Math.sin(t * 3 + f) * .04; };
  const mano = (p, i) => group([0, -.55, .12], p.brazos[i]);
  const cuarto = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // columna romana de cartulina (base en y = 0)
  const columna = (pos, h = 2.3, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.rect(.34, h - .28, .04), PIEDRA, [0, h / 2, 0], g, { tinta: .014, papel: .05 });
    for (const x of [-.09, 0, .09]) PM.det(F.rect(.025, h - .4, .01), 0xd9cdb0, [x, h / 2, .03], g);
    PM.pz(F.rect(.52, .14, .04), PIEDRA, [0, h - .07, .01], g, { tinta: .014, papel: .05 }); PM.pz(F.rect(.48, .14, .04), PIEDRA, [0, .07, .01], g, { tinta: .014, papel: .05 });
    for (const sx of [-1, 1]) PM.det(F.circ(.05), 0xd9cdb0, [sx * .2, h - .07, .04], g); return g; };
  // templo romano: dos columnas y frontón (fondo)
  const templo = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    for (const x of [-1.5, -.75, .75, 1.5]) columna([x, 0, 0], 2.4, 1, g);
    PM.pz(F.rect(3.6, .2, .04), PIEDRA, [0, 2.5, .02], g, { tinta: .014, papel: .05 });
    PM.pz(F.poly([[-1.9, 2.6], [1.9, 2.6], [0, 3.3]]), PIEDRA, [0, 0, .02], g, { tinta: .014, papel: .05 }); PM.det(F.poly([[-1.4, 2.68], [1.4, 2.68], [0, 3.12]]), 0xe6d9bc, [0, 0, .05], g); return g; };
  // hojita de mes (tarjeta de calendario)
  const hoja = (pos, tx, borde = RO, tinta = '#b3261e', w = .4, h = .34) => cartel(pos, tx, borde, tinta, w, h);
  // flecha de cartulina que apunta hacia +x local
  const flecha = (pos, col, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.poly([[-.35, -.07], [.1, -.07], [.1, -.17], [.35, 0], [.1, .17], [.1, .07], [-.35, .07]]), col, [0, 0, 0], g, { tinta: .014, papel: .05 }); return g; };
  // JANO: estatua de cabeza con dos caras (una mira a la izquierda = atrás, otra a la derecha = adelante) sobre pedestal
  const jano = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); const ST = 0xf2e3c6;
    PM.pz(F.rect(.7, .75, .04), PIEDRA, [0, .375, 0], g, { tinta: .014, papel: .05 }); PM.pz(F.rect(.86, .12, .04), PIEDRA, [0, .8, .01], g, { tinta: .014, papel: .05 });
    g.ins = cartel([0, .4, .05], 'JANO', AM, '#8a5a00', .56, .26, g);
    PM.pz(F.rect(.22, .2, .03), ST, [0, .94, -.01], g, { tinta: .012, papel: .04 });
    const h = g.head = group([0, 1.36, .03], g), Q = [];
    // silueta con DOS PERFILES espalda con espalda: frente, nariz, labios y barbilla a cada lado
    for (const [x, y] of [[0, .46], [.26, .44], [.4, .3], [.43, .14], [.6, .0], [.45, -.06], [.5, -.14], [.44, -.2], [.47, -.3], [.3, -.44], [0, -.46]]) Q.push([x, y]);
    const sil = Q.concat(Q.slice(1, -1).reverse().map(([x, y]) => [-x, y]));
    PM.pz(blob(sil), ST, [0, 0, 0], h, { tinta: .018, papel: .06 });
    PM.pz(blob([[0, .47], [.28, .45], [.42, .3], [.36, .24], [.2, .32], [0, .3], [-.2, .32], [-.36, .24], [-.42, .3], [-.28, .45]]), 0x9a8f7a, [0, 0, .02], h, { tinta: .01, papel: false });   // pelo
    PM.det(F.rect(.03, .66, .01), 0x9a8f7a, [0, -.06, .03], h);   // raya que separa las dos caras
    h.caras = [-1, 1].map(sx => { const c = group([0, 0, .03], h);
      const ojo = group([sx * .3, .1, .01], c); PM.det(F.elipse(.075, .065), 0xffffff, [0, 0, 0], ojo); PM.det(F.elipse(.04, .05), 0x1f1b2e, [sx * .03, -.005, .004], ojo); PM.det(F.circ(.012), 0xffffff, [sx * .04, .015, .008], ojo); c.ojo = ojo;
      PM.det(F.rect(.14, .035), 0x7a705e, [sx * .3, .2, .01], c, -sx * .15);   // ceja
      PM.det(F.rect(.1, .025), 0xb0574a, [sx * .41, -.17, .01], c, sx * .1);   // boca de perfil
      PM.det(F.elipse(.05, .03), 0xffa0a0, [sx * .27, -.08, .008], c);   // chapita
      PM.pz(blob([[sx * .06, -.26], [sx * .42, -.27], [sx * .34, -.42], [sx * .18, -.5], [sx * .06, -.44]]), 0x9a8f7a, [0, 0, .01], c, { tinta: .01, papel: false });   // barba
      return c; });
    g.parpadea = (t) => h.caras.forEach((c, i) => { c.ojo.scale.y = ((t + i * 1.3) % 3.2) < .1 ? .12 : 1; });
    return g; };
  // castillo medieval de cartulina (fondo; base en y = 0)
  const castillo = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(2.4, 1.5, .04), GRIS, [0, .75, 0], g, { tinta: .014, papel: .06 });
    for (let i = 0; i < 6; i++) PM.pz(F.rect(.22, .2, .04), GRIS, [-1.0 + i * .4, 1.58, 0], g, { tinta: .014, papel: false });
    PM.pz(F.poly([[-.3, 0], [.3, 0], [.3, .55], [0, .78], [-.3, .55]]), 0x7a5230, [0, 0, .03], g, { tinta: .014, papel: false });
    for (const sx of [-1, 1]) { const t = group([sx * 1.35, 0, .05], g); PM.pz(F.rect(.62, 2.3, .04), 0xa9b0c0, [0, 1.15, 0], t, { tinta: .014, papel: .06 });
      PM.pz(F.poly([[-.42, 2.28], [.42, 2.28], [0, 3.0]]), 0xd8283c, [0, 0, .02], t, { tinta: .014, papel: .05 });
      PM.det(F.rect(.12, .26), 0x4a4560, [0, 1.6, .03], t); PM.pz(F.rect(.03, .3, .02), 0x8a6a4a, [0, 3.12, 0], t, { tinta: .008, papel: false });
      PM.pz(F.poly([[0, 3.26], [.26, 3.18], [0, 3.1]]), AM, [0, 0, .01], t, { tinta: .008, papel: false }); }
    for (let i = 0; i < 9; i++) PM.det(F.rect(.18, .08), 0xa0a8b8, [-1 + (i % 3) * .8 + (i > 2 ? .4 : 0), .3 + Math.floor(i / 3) * .4, .03], g);
    return g; };
  // gorro de bufón (tres puntas con cascabeles) sobre la cabeza de un chibi
  const gorroBufon = (p) => { const g = group([0, .36, .06], p.head); const cs = [0xd8283c, AM, MO];
    [[-.62, .5], [0, .62], [.62, .5]].forEach(([x, y], i) => { PM.pz(F.poly([[-.3 + i * .25, 0], [-.05 + i * .25, 0], [x, y]]), cs[i], [0, 0, i === 1 ? .01 : 0], g, { tinta: .012, papel: .04 });
      PM.pz(F.circ(.06), AM, [x, y, .02], g, { tinta: .01, papel: .03 }); });
    PM.pz(F.rect(.92, .12, .03), MO, [0, .02, .03], g, { tinta: .012, papel: .04 }); return g; };
  // perilla con flecha que apunta (hacia +y local): g.rotation.z gira
  const perilla = (pos, L = .8) => { const g = group(pos), f = g.f = group([0, 0, .02], g);
    PM.pz(F.poly([[-.04, 0], [.04, 0], [.04, L - .2], [.12, L - .2], [0, L], [-.12, L - .2], [-.04, L - .2]]), RO, [0, 0, 0], f, { tinta: .014, papel: .05 });
    PM.pz(F.circ(.11), 0x1f1b2e, [0, 0, .03], g, { tinta: .01, papel: .04 }); PM.det(F.circ(.04), AM, [0, 0, .05], g); return g; };
  // candado dorado
  const candado = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.rect(.06, .2, .02), 0x9aa3b5, [-.09, .2, -.01], g, { tinta: .01, papel: false }); PM.pz(F.rect(.06, .2, .02), 0x9aa3b5, [.09, .2, -.01], g, { tinta: .01, papel: false });
    PM.pz(F.rect(.24, .06, .02), 0x9aa3b5, [0, .3, -.01], g, { tinta: .01, papel: false });
    PM.pz(F.rect(.36, .3, .04), AM, [0, 0, 0], g, { tinta: .014, papel: .05 }); PM.det(F.circ(.04), 0x5a3a00, [0, .03, .03], g); PM.det(F.rect(.025, .08), 0x5a3a00, [0, -.04, .03], g); return g; };
  // rosca de reyes vista de frente (óvalo con hoyo, azúcar y ate)
  const rosca = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.elipse(.46, .24), 0xd9954a, [0, 0, 0], g, { tinta: .016, papel: .05 }); PM.det(F.elipse(.22, .085), 0x8a5a2e, [0, .02, .015], g);
    [[-.32, .06, 0xd8283c], [-.1, .17, 0x4caf50], [.16, .17, AM], [.34, .04, 0xd8283c], [.05, -.16, 0x4caf50], [-.24, -.13, AM], [.28, -.12, 0xd8283c]].forEach(([x, y, c], i) => {
      PM.det(F.rect(.11, .035), c, [x, y, .02], g, i * .7); PM.det(F.elipse(.05, .02), 0xfff6e0, [x + .06, y - .05, .018], g); });
    return g; };

  // ---------- 1 · gancho: fiesta de Año Nuevo; el calendario ENERO se voltea a MARZO; sello "¿ANTES?" ----------
  escena('gancho', {
    setup() { cuarto();
      this.ca = PM.calendarioPared([.72, 1.62, -.2], { mes: 'ENERO', w: 1.15, h: 1.12, hojas: 0, color: AZ });
      this.cm = PM.calendarioPared([.72, 1.62, -.2], { mes: 'MARZO', w: 1.15, h: 1.12, hojas: 0, color: VE }); this.cm.scale.x = .001;
      this.p = prota([-.55, .02, .5], .64);
      this.gl = [PM.globo([-1.25, 1.1, -.6], { color: AM, r: .26, hilo: .8 }), PM.globo([1.3, .4, -.5], { color: RO, r: .24, hilo: .9 })];
      this.co = PM.confeti({ n: 24, x0: -1.4, x1: 1.4, y0: -.3, y1: 3.2, z: 1.2 });
      this.q = PM.pregunta([-1.05, 2.3, .9], .5); this.q.scale.setScalar(.001);
      this.se = cartel([.72, 1.55, .9], '¿ANTES?', RO, '#c62828', 1.2, .46); this.se.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('antes') - .15, tm = c.w('marzo') - .05;
      this.co.lluvia(t, t < tm ? 1 : 1 - cl((t - tm) / .6)); this.gl.forEach((g, i) => g.mece(t + i, .06));
      // el calendario se voltea solo: ENERO → MARZO
      const kf = cl((t - tf) / .45), cf = Math.cos(kf * Math.PI);
      this.ca.scale.x = Math.max(.001, kf < .5 ? cf : .001); this.cm.scale.x = Math.max(.001, kf >= .5 ? -cf : .001); if (t > tf) c.ev('whoosh', tf, .35);
      const p = this.p; A.parpadea(p, t, .9); respira(p, t);
      if (t < tf) { habla(p, t); alza(p, 1, 2.2 + Math.sin(t * 8) * .15, t); alza(p, 0, .4, t, 1); p.boca('feliz'); }
      else { alza(p, 1, lerp(2.2, .9, ease(cl((t - tf) / .4))), t); alza(p, 0, .4, t, 1); p.boca('abierta'); A.ladea(p, .3, 1); A.preocupa(p, .8); }
      this.q.scale.setScalar(.5 * pop(t, tf + .2)); this.q.rotation.z = Math.sin(t * 3) * .1; if (t > tf + .2) c.ev('pop', tf + .2, .3);
      const kb = cl((t - tm) / .22); this.se.scale.setScalar(t < tm ? .001 : lerp(2.2, 1, ease(kb))); this.se.rotation.z = -.16;
      if (t > tm) c.ev('impact', tm + .2, .4);
      cam([0, 1.2, lerp(10.8, 10.1, ease(cl(lt / 3.7)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué empieza en ENERO?', 'antes empezaba en marzo', lt - .05, RY);
    }
  });

  // ---------- 2 · Roma: el romano cuelga un calendario de solo DIEZ hojas que empieza en MARZO ----------
  const MESES = ['MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  escena('diez-meses', {
    setup() { dia(); this.te = templo([0, 0, -2.2], .95);
      this.r = PM.romano([-1.02, .02, .6], { escala: .5 });
      this.h = MESES.map((m, i) => hoja([-.48 + (i % 5) * .43, 1.95 - Math.floor(i / 5) * .48, .8], m, i === 0 ? VE : RO, i === 0 ? '#0d6b58' : '#b3261e'));
      this.h.forEach(l => l.scale.setScalar(.001));
      this.n = cartel([.38, 2.5, .9], '10 MESES', AM, '#8a5a00', 1.2, .4); this.n.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), t0 = c.w('calendario') - .1, td = c.w('diez') - .15, tm = c.w('marzo') - .1, dt = (td - t0) / 10;
      this.h.forEach((l, i) => { const s = pop(t, t0 + i * dt, .3); l.scale.setScalar(i === 0 && t > tm ? s * (1.25 + Math.sin((t - tm) * 9) * .06 * Math.max(0, 1 - (t - tm))) : s);
        l.rotation.z = Math.sin(t * 2.4 + i) * .04; if (t > t0 + i * dt && i % 3 === 0) c.ev('pop', t0 + i * dt, .2); });
      this.n.scale.setScalar(pop(t, td)); if (t > td) c.ev('impact', td, .3);
      if (t > tm) c.ev('ding', tm, .3);
      const r = this.r; A.parpadea(r, t, .4); respira(r, t); habla(r, t); r.boca(t > td ? 'abierta' : 'feliz');
      alza(r, 1, t > tm ? 2.4 : lerp(.4, 1.8, ease(cl((t - t0) / .5))), t); alza(r, 0, .3, t, 1);
      cam([0, 1.2, lerp(10.7, 10.1, ease(cl(lt / 4.6)))], [0, 1.15, 0], 34);
      rotulo('Roma: solo 10 meses', 'y el año empezaba en marzo', lt - .05, RY);
    }
  });

  // ---------- 3 · los nombres: SEPTIEMBRE = 7, OCTUBRE = 8, DICIEMBRE = 10 ----------
  escena('nombres', {
    setup() { dia(); this.te = templo([0, 0, -2.2], .95);
      this.f = [['SEPTIEMBRE', '7'], ['OCTUBRE', '8'], ['DICIEMBRE', '10']].map(([m, n], i) => { const y = 2.4 - i * .5;
        const a = cartel([-.62, y, .8], m, RO, '#b3261e', 1.18, .38), fl = flecha([.18, y, .8], AZ, .62), b = cartel([.62, y, .85], n, AM, '#8a5a00', .44, .4);
        [a, fl, b].forEach(x => x.scale.setScalar(.001)); return { a, fl, b }; });
      this.p = prota([1.0, .02, .6], .44); },
    update(lt, c) {
      const t = tw(lt), T = [[c.w('septiembre'), c.w('siete')], [c.w('octubre'), c.w('ocho')], [c.w('diciembre'), c.w('diez')]], tz = c.w('diez') - .1;
      this.f.forEach(({ a, fl, b }, i) => { const [ta, tb] = T[i];
        a.scale.setScalar(pop(t, ta - .15)); fl.scale.setScalar(.62 * pop(t, ta + .15)); b.scale.setScalar(pop(t, tb - .12, .3) * (t > tb ? 1 + Math.max(0, .25 - (t - tb) * .5) : 1));
        fl.position.x = .18 + Math.sin(t * 6 + i) * .02; b.rotation.z = Math.sin(t * 3 + i) * .06;
        if (t > ta - .15) c.ev('pop', ta - .15, .25); if (t > tb - .12) c.ev('ding', tb - .12, .25); });
      const p = this.p; A.parpadea(p, t, 1.3); respira(p, t);
      if (t > tz) { alza(p, 1, 2.75, t); alza(p, 0, 2.75, t, 1); p.boca('abierta'); A.preocupa(p, .5); p.position.y = .02 + Math.abs(Math.sin((t - tz) * 8)) * .04 * Math.max(0, 1 - (t - tz)); }
      else { alza(p, 0, .3, t); alza(p, 1, .3, t, 1); p.boca('feliz'); A.ladea(p, .2, -1); }
      cam([0, 1.25, lerp(10.6, 10.1, ease(cl(lt / 4.3)))], [0, 1.2, 0], 34);
      rotulo('SEPTIEMBRE viene de siete', 'octubre ocho, diciembre diez', lt - .05, RY);
    }
  });

  // ---------- 4 · agregan ENERO y FEBRERO al principio; luego JANO, el dios de dos caras ----------
  const DOCE = ['ENE', 'FEB', ...MESES];
  escena('jano', {
    setup() { dia(); this.te = templo([0, 0, -2.2], .95);
      // A: los diez meses se recorren y entran ENE y FEB
      this.A = group([0, 0, 0]);
      this.h = DOCE.map((m, i) => { const l = hoja([0, 0, .8], m, i < 2 ? VE : RO, i < 2 ? '#0d6b58' : '#b3261e', .38, .32); l.z0 = .8 + i * .035; this.A.add(l); return l; });
      this.r = PM.romano([0, .02, .6], { escala: .46, colPelo: 0x8a8a8a, pelo: 'chongo', franja: 0xd8283c }); this.A.add(this.r);
      // B: Jano en la puerta
      this.B = group([0, 0, 0]); this.B.visible = false;
      for (const sx of [-1, 1]) columna([sx * .62, 0, -.3], 2.25, .95, this.B);
      PM.pz(F.rect(1.6, .2, .04), PIEDRA, [0, 2.2, -.28], this.B, { tinta: .014, papel: .05 });
      PM.pz(F.rect(.9, 2.0, .02), 0x6b4a2e, [0, 1.0, -.4], this.B, { tinta: .012, papel: false });
      this.ja = jano([0, 0, .2], .95); this.B.add(this.ja);
      this.fa = flecha([-.9, 1.75, .9], AZ, .9, this.B); this.fa.rotation.z = Math.PI; this.la = cartel([-.92, 2.15, .9], 'ATRÁS', AZ, '#1f4fbf', .8, .32, this.B);
      this.fd = flecha([.9, 1.75, .9], VE, .9, this.B); this.ld = cartel([.92, 2.15, .9], 'ADELANTE', VE, '#0d6b58', .95, .32, this.B);
      [this.fa, this.la, this.fd, this.ld].forEach(x => x.scale.setScalar(.001));
      this.p = prota([1.05, .02, .7], .4); this.B.add(this.p); this.p.position.set(1.08, .02, .7); },
    update(lt, c) {
      const t = tw(lt), te = c.w('enero') - .15, tf = c.w('febrero') - .15, tB = c.w('enero', 1) - .12, tj = c.w('jano') - .1, tdc = c.w('caras') - .1, ta = c.w('atrás') - .15, td = c.w('adelante') - .15;
      const B = t > tB; this.A.visible = !B; this.B.visible = B; if (B) c.ev('whoosh', tB, .3);
      if (!B) {
        const viejo = i => [-.86 + (i % 5) * .43, 2.25 - Math.floor(i / 5) * .45], nuevo = i => [-1.05 + (i % 6) * .42, 2.25 - Math.floor(i / 6) * .45];
        const kr = ease(cl((t - te + .1) / .6));
        this.h.forEach((l, i) => { if (i < 2) { const t0 = i ? tf : te, k = ease(cl((t - t0) / .45)), [x, y] = nuevo(i);
            l.position.set(lerp(-2.2, x, k), y + Math.sin(k * Math.PI) * .25, .8); l.scale.setScalar(k > 0 ? 1 : .001); l.rotation.z = (1 - k) * .6; if (t > t0) c.ev('pop', t0 + .4, .3); }
          else { const [x0, y0] = viejo(i - 2), [x1, y1] = nuevo(i); l.position.set(lerp(x0, x1, kr), lerp(y0, y1, kr) + Math.sin(kr * Math.PI) * .12, l.z0); l.scale.setScalar(1); l.rotation.z = Math.sin(t * 2.4 + i) * .03; } });
        const r = this.r; A.parpadea(r, t, .8); respira(r, t); habla(r, t); r.boca('feliz');
        alza(r, 0, t > te - .2 ? 2.3 + Math.sin(t * 6) * .1 : .4, t); alza(r, 1, t > tf - .2 ? 2.3 + Math.sin(t * 6 + 1) * .1 : .4, t, 1);
        cam([0, 1.2, lerp(10.6, 10.2, ease(cl(lt / 2.3)))], [0, 1.15, 0], 34);
        rotulo('Luego agregaron', 'enero y febrero', lt - .05, RY);
      } else {
        const ja = this.ja; ja.parpadea(t); ja.ins.scale.setScalar(pop(t, tj)); if (t > tj) c.ev('ding', tj, .3);
        ja.head.position.y = 1.36 + Math.sin(t * 2) * .015;
        // en "dos caras" la cabeza gira un poquito de un lado al otro; en atrás/adelante se inclina hacia ese lado
        const lado = t > td ? -1 : t > ta ? 1 : t > tdc ? Math.sin((t - tdc) * 7) : 0; ja.head.rotation.z = lado * .12;
        ja.head.caras.forEach((cc, i) => cc.scale.setScalar(1 + (((i === 0 && t > ta && t < td) || (i === 1 && t > td)) ? .06 : 0)));
        this.fa.scale.setScalar(.9 * pop(t, ta)); this.la.scale.setScalar(pop(t, ta + .1)); this.fa.position.x = -.9 - Math.abs(Math.sin(t * 5)) * .05 * (t > ta ? 1 : 0);
        this.fd.scale.setScalar(.9 * pop(t, td)); this.ld.scale.setScalar(pop(t, td + .1)); this.fd.position.x = .9 + Math.abs(Math.sin(t * 5)) * .05 * (t > td ? 1 : 0);
        if (t > ta) c.ev('pop', ta, .3); if (t > td) c.ev('pop', td, .3);
        const p = this.p; A.parpadea(p, t, 2.1); respira(p, t, .02, 1); p.boca(t > tdc ? 'abierta' : 'feliz'); A.ladea(p, .25, -1); alza(p, 0, .3, t); alza(p, 1, .3, t, 1);
        cam([0, 1.25, lerp(10.4, 10.0, ease(cl((t - tB) / 4.5)))], [0, 1.2, 0], 34);
        rotulo('Enero viene de Jano', 'el dios de dos caras', lt - .05, RY);
      }
    }
  });

  // ---------- 5 · SORPRESA: Julio César y el año de 445 días (pergamino que se desenrolla fuera de cuadro) ----------
  escena('julio-cesar', {
    setup() { dia(); this.te = templo([0, 0, -2.2], .95);
      this.lo = cartel([0, 2.45, .9], '¡LO MÁS LOCO!', AM, '#8a5a00', 1.6, .42); this.lo.scale.setScalar(.001);
      this.c = PM.romano([-1.0, .02, .6], { escala: .56, capa: 0xd8283c, laurel: AM, franja: MO, pelo: 'copete' });
      this.Lc = cartel([-1.0, 2.0, .9], 'JULIO CÉSAR', MO, '#4b2fbf', .9, .3); this.Lc.scale.setScalar(.001);
      // pergamino: tira que crece hacia la derecha desde la mano del César
      this.ro = group([-.72, 1.38, .75]); const tira = this.tira = group([0, 0, 0], this.ro);
      PM.pz(F.rect(3.4, .42, .02), 0xf6e7c1, [1.7, 0, 0], tira, { tinta: .012, papel: .04 });
      for (let i = 0; i < 26; i++) PM.det(F.rect(.016, .24), 0xc9a86a, [.1 + i * .13, 0, .02], tira);
      this.ex = group([0, 0, .05], this.ro); PM.pz(F.elipse(.08, .24), 0xe9d3a6, [0, 0, 0], this.ex, { tinta: .012, papel: .04 }); PM.det(F.elipse(.04, .14), 0xc9a86a, [0, 0, .02], this.ex);
      PM.pz(F.elipse(.07, .22), 0xe9d3a6, [0, 0, .02], this.ro, { tinta: .012, papel: .04 });
      this.L = cartel([.35, 2.1, .95], '445 DÍAS', RO, '#c62828', 1.45, .52); this.L.scale.setScalar(.001);
      this.p = prota([.95, .02, .65], .44); this.z = PM.zzz([1.0, 1.12, .95], { s: .75, dir: -1 }); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('loco') - .15, tc = c.w('calendario') - .1, tj = c.w('julio') - .1, tn = c.w('cuatrocientos') - .1, tb = c.w('cinco') - .2;
      this.lo.scale.setScalar(t < tj ? pop(t, tl) : Math.max(.001, 1 - ease(cl((t - tj) / .25)))); this.lo.rotation.z = Math.sin(t * 2.6) * .04; if (t > tl) c.ev('whoosh', tl, .3);
      this.Lc.scale.setScalar(pop(t, tj)); if (t > tj) c.ev('pop', tj, .3);
      // el pergamino se desenrolla (y se sale del cuadro)
      const k = ease(cl((t - tc) / 3.6)), L = .02 + k * 3.3; this.tira.scale.x = Math.max(.001, L / 3.4); this.ex.position.x = L; this.ex.rotation.z = -k * 12;
      if (t > tc) c.ev('whoosh', tc, .5);
      this.L.scale.setScalar(pop(t, tn) * (t > tn ? 1 + Math.sin((t - tn) * 6) * .03 : 1)); this.L.rotation.z = -.05; if (t > tn) c.ev('impact', tn, .4);
      const r = this.c; A.parpadea(r, t, .3); respira(r, t); r.boca(t > tn ? 'abierta' : 'feliz'); if (t < tn) habla(r, t);
      alza(r, 1, 1.35 + Math.sin(t * 2) * .05, t); alza(r, 0, t > tn ? 2.4 : .4, t, 1); r.head.rotation.z = r.head.r0 + (t > tn ? -.12 : .08);
      // el protagonista bosteza de lo largo
      const p = this.p; A.parpadea(p, t, 1.7); respira(p, t, .02, 1);
      if (t > tb) { p.boca('abierta'); alza(p, 0, 2.6, t); alza(p, 1, .3, t, 1); A.preocupa(p, .4); p.head.rotation.z = p.head.r0 + .15; p.head.ojos.forEach(e => e.scale.y = .25); }
      else { p.boca(t > tn ? 'abierta' : 'feliz'); alza(p, 0, .3, t); alza(p, 1, .3, t, 1); A.ladea(p, .2, -1); }
      this.z.update(t, t > tb + .2 ? 1 : 0);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 6.3)))], [0, 1.15, 0], 34);
      rotulo(t < tj ? 'Lo más loco' : 'El año de la confusión', t < tj ? 'para arreglar el calendario…' : 'Julio César: 445 días', lt - .05, RY);
    }
  });

  // ---------- 6 · Edad Media: el bufón mueve la flecha entre MARZO y NAVIDAD; hoy: clavada en ENERO con candado ----------
  escena('edad-media', {
    setup() { dia();
      this.cs = castillo([0, 0, -2.0], .95);
      this.pe = perilla([.3, 1.12, .7], .78);
      this.m = cartel([-.42, 2.1, .85], 'MARZO', VE, '#0d6b58', .8, .34); this.nv = cartel([1.02, 2.1, .85], 'NAVIDAD', RO, '#c62828', .78, .34);
      this.en = cartel([.3, 2.38, .9], 'ENERO', AZ, '#1f4fbf', .82, .36); this.en.scale.setScalar(.001);
      this.ca = candado([.3, 1.12, .95], .9); this.ca.scale.setScalar(.001);
      this.b = PM.chibi([-1.0, .02, .6], { ropa: MO, pantalon: 0xd8283c, tenis: AM, boca: 'feliz', escala: .5 }); gorroBufon(this.b);
      this.p = prota([-1.0, .02, .6], .5); this.p.visible = false; },
    update(lt, c) {
      const t = tw(lt), tm = c.w('marzo') - .1, tn = c.w('navidad') - .1, tB = c.w('calendario') - .2, te = c.w('enero') - .1, ts = c.w('siempre') - .15;
      const B = t > tB; this.cs.visible = !B; this.b.visible = !B; this.p.visible = B; if (B) c.ev('whoosh', tB, .3);
      const aM = .78, aN = -.62;
      let ang;
      if (!B) { // la flecha se mueve de un lado a otro, juguetona
        ang = t < tm ? Math.sin(t * 3) * .4 : t < tn ? lerp(0, aM, ease(cl((t - tm) / .3))) : lerp(aM, aN, ease(cl((t - tn) / .35)));
        if (t > tn + .5) ang = aN + Math.sin((t - tn) * 5) * .7 * Math.min(1, t - tn - .5);
        this.m.scale.setScalar(1 + (Math.abs(ang - aM) < .15 ? .12 : 0)); this.nv.scale.setScalar(1 + (Math.abs(ang - aN) < .15 ? .12 : 0));
        if (t > tm) c.ev('pop', tm, .25); if (t > tn) c.ev('pop', tn, .25);
        const b = this.b; A.parpadea(b, t, .6); respira(b, t); b.position.y = .02 + Math.abs(Math.sin(t * 7)) * .05; b.boca('abierta');
        alza(b, 1, 1.6 + Math.sin(t * 6) * .3, t); alza(b, 0, .8 + Math.sin(t * 6 + 2) * .3, t, 1); b.head.rotation.z = b.head.r0 + Math.sin(t * 6) * .1;
        rotulo('En la Edad Media', 'lo movieron a marzo o Navidad', lt - .05, RY);
      } else {
        const ke = ease(cl((t - te) / .25)); ang = t < te ? aN + Math.sin((t - tB) * 5) * .5 : lerp(aN * .3, 0, ke);
        this.en.scale.setScalar(pop(t, tB + .25)); if (t > tB + .25) c.ev('pop', tB + .25, .25); if (t > te) c.ev('impact', te + .2, .3);
        this.m.scale.setScalar(t > te ? Math.max(.001, 1 - ke * .25) : 1); this.nv.scale.setScalar(t > te ? Math.max(.001, 1 - ke * .25) : 1);
        const kc = cl((t - ts) / .25); this.ca.scale.setScalar(t < ts ? .001 : .9 * lerp(1.8, 1, ease(kc))); this.ca.position.y = 1.12 + (1 - ease(kc)) * .5; if (t > ts) c.ev('ding', ts + .2, .3);
        const p = this.p; A.parpadea(p, t, 1.1); respira(p, t); p.boca(t > te ? 'feliz' : 'abierta'); habla(p, t);
        alza(p, 1, t > te ? 2.4 : 1.6, t); alza(p, 0, t > ts ? 2.4 : .4, t, 1);
        rotulo('El calendario de hoy', 'lo dejó en enero para siempre', lt - .05, RY);
      }
      this.pe.f.rotation.z = ang;
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 7.4)))], [0, 1.15, 0], 34);
    }
  });

  // ---------- 7 · remate: ¿para ti el año empieza en enero o hasta después de Reyes? ----------
  escena('remate', {
    setup() { cuarto();
      this.ro = rosca([1.08, .55, -.6], .8);
      this.p = prota([-.15, .02, .4], .7);
      this.ls = [[0, 'EN\nENERO', AZ, '#1f4fbf'], [1, 'DESPUÉS\nDE REYES', RO, '#b3261e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('enero') - .2, tb = c.w('después') - .2;
      this.ro.rotation.z = Math.sin(t * 2) * .03;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .9 ? 'apretada' : 'abierta'); if (t < tb + .8) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [.05, 1.15, 0], 34);
      rotulo('¿Enero o después de Reyes?', '¿cuándo arranca tu año?', lt - .05, RY);
    }
  });
  P.cierre();
}
