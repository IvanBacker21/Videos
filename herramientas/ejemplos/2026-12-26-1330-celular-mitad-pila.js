// Short 26-dic 13:30 (~26 s) · CARTULINA CHIBI · ¿Por qué tu celular nuevo SIEMPRE viene a la mitad de pila?
// Las baterías de litio se desgastan si pasan meses guardadas al cien y se dañan si se vacían del todo: por eso salen de fábrica cerca
// de la mitad. Cargarlo ocho horas antes de usarlo es mito de las pilas viejas de níquel (efecto memoria).
// Fuentes: BGR, Apple (Why Lithium-ion?), New Electronics.
// Pieza nueva: PM.pilaVieja (pila vieja "abuelita" con chongo, lentes y bastón).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-26-1330-celular-mitad-pila.json OUT ../ejemplos/2026-12-26-1330-celular-mitad-pila.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  // sala navideña del 26: cuarto + pino + papel de regalo roto en el piso
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cuarto({ ventana: [-1.0, 2.05], abierta: 1, cuadro: [9, 1.7, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
    const pi = o.pino === false ? null : PM.pinoNavidad(o.pinoPos ?? [1.25, .02, -.9], { s: .9 });
    const pila = (o.papeles ?? [[-1.2, .1, -.4, 0xe8283c], [-.95, .1, -.55, 0x2e8b57], [-1.3, .1, -.65, 0xffc83d]])
      .map(([x, y, z, c], i) => PM.papelRegalo([x, y, z], { color: c, k: 1, r: .17, brillo: i % 2 === 0, semilla: 4 + i * 5 }));
    return { update(t) { k.update(t); pi?.update?.(t); pila.forEach(p => p.titila(t)); } }; };

  // ---------- 1 · gancho: abre la caja, saca el celular nuevo… y prende a la mitad ----------
  escena('gancho', {
    setup() { this.s = sala({ pinoPos: [-1.2, .02, -.95], papeles: [[-.6, .1, -.6, 0xe8283c], [-.35, .1, -.7, 0x2e8b57]] });
      this.p = prota([-.72, .02, .5], .66);
      this.cj = PM.cajaCarton([.62, .02, .2], { w: .8, h: .42, color: 0xf2f2f6 });
      this.cel = PM.celular([.62, .4, .35], { h: .95, pct: 50 }); this.cel.apaga(true);
      this.L = cartel([-.2, 2.42, 1.0], '¿A LA MITAD?', AM, '#8a5a00', 1.35, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, cel = this.cel, cj = this.cj;
      const tn = c.w('nuevo') - .1, ts = c.w('SIEMPRE') - .05, tm = c.w('mitad') - .1;
      this.s.update(t);
      cj.solapas(ease(cl((t - .1) / .35)));
      const ku = ease(cl((t - .35) / .7));                          // sale de la caja y sube flotando
      cel.position.set(lerp(.62, .5, ku), lerp(.4, 1.4, ku) + (ku > .99 ? Math.sin(t * 2.2) * .03 : 0), ku > .45 ? .6 : .32);
      cel.rotation.z = lerp(0, -.12, ku) + Math.sin(t * 1.8) * .02;
      if (t > .35) c.ev('whoosh', .35, .35);
      if (t > tn) { cel.pct(50); cel.cara(t > tm ? 'triste' : 'ninguna'); } else cel.apaga(true);
      cel.scale.setScalar(t > tn && t < tn + .3 ? 1 + Math.sin((t - tn) / .3 * Math.PI) * .08 : 1); if (t > tn) c.ev('ding', tn, .3);
      this.L.scale.setScalar(pop(t, tm)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tm) c.ev('pop', tm, .3);
      const [b0, b1] = p.brazos; b1.rotation.z = b1.r0 + 1.1 + Math.sin(t * 3) * .05; b0.rotation.z = b0.r0 - .2;
      A.parpadea(p, t, .9); respira(p, t); habla(p, t);
      p.boca(t > ts ? 'abierta' : 'feliz'); A.preocupa(p, t > tm ? .7 : t > ts ? .3 : 0); A.ladea(p, t > tm ? .3 : 0, 1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué viene a la mitad?', 'tu celular nuevo', lt - .05, RY);
    }
  });

  // ---------- 2 · litio: guardada meses al cien, la pila se cansa ----------
  escena('litio', {
    setup() { this.s = sala({ pino: false, papeles: [] });
      this.cajas = [[-1.05, .02, -.3], [-.55, .02, -.35], [-.8, .5, -.4]].map(([x, y, z]) => PM.cajaCarton([x, y, z], { w: .5, h: .44, color: 0xf2f2f6 }));
      this.cajas.forEach(k => k.solapas(0));
      this.cal = PM.calendario([.95, 1.85, -.2], 'MESES', 1, { w: .7, h: .8, color: AZ });
      this.b = PM.bateria([.05, .25, .5], { s: .95, nivel: 1, cara: 'feliz' });
      this.Lt = cartel([-.55, 2.45, 1.0], 'NO ES TACAÑERÍA', RO, '#b3261e', 1.45, .36);
      this.L = cartel([.05, 1.3, 1.1], 'AL 100%', VE, '#0d6b58', .9, .34);
      this.mes = 1; },
    update(lt, c) {
      const t = tw(lt), b = this.b, tl = c.w('litio') - .15, tme = c.w('meses') - .1, tc = c.w('cien.') - .1;
      this.s.update(t);
      this.Lt.scale.setScalar(pop(t, .05) * (t > tl ? 1 - ease(cl((t - tl) / .25)) : 1) + .001); this.Lt.rotation.z = Math.sin(t * 2.4) * .04;
      b.scale.setScalar(.95 * pop(t, tl - .1)); if (t > tl - .1) c.ev('pop', tl - .1, .3);
      // el calendario pasa hojas: 1 → 9 meses
      const km = cl((t - tme) / 1.6), mes = 1 + Math.floor(km * 8.99), fh = (km * 8.99) % 1;
      if (mes !== this.mes) { this.mes = mes; this.cal.texto('MESES', mes); c.ev('click', t, .15); }
      this.cal.scale.x = t > tme && km < 1 ? Math.max(.15, Math.abs(Math.cos(fh * Math.PI))) : 1;
      const kc = ease(cl((t - tme) / 1.6));                          // se cansa
      b.calor(kc * .35, t); b.cara(kc > .5 ? 'triste' : 'feliz'); A.preocupa(b, kc);
      b.head.rotation.z = Math.sin(t * 2) * .04 * (1 - kc) + kc * .15; b.scale.y = .95 * pop(t, tl - .1) * (1 - kc * .1);
      b.brazos.forEach((br, i) => br.rotation.z = br.r0 * (1 - kc * .8) + Math.sin(t * 3 + i) * .05 * (1 - kc));
      A.parpadea(b, t, .7);
      this.L.scale.setScalar(pop(t, tc)); this.L.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > tc) c.ev('ding', tc, .3);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Al cien se desgasta', 'si pasa meses guardada', lt - .05, RY);
    }
  });

  // ---------- 3 · mitad: vacía se daña, al cien se cansa, a la mitad está feliz ----------
  escena('mitad', {
    setup() { this.s = sala({ pino: false, papeles: [] });
      this.v = PM.bateria([-.95, .38, .4], { s: .86, nivel: .001, cara: 'triste' });
      this.m = PM.bateria([0, .42, .5], { s: .95, nivel: .5, cara: 'feliz' });
      this.f = PM.bateria([.95, .38, .4], { s: .86, nivel: 1, cara: 'triste' });
      this.cur = [[-.05, .1, .07, .7], [.08, -.12, .07, -.6]].map(([x, y, z, r]) => PM.curita([x, y, z], { largo: .36, ancho: .12, rot: r }, this.v));
      this.Lv = cartel([-.95, 1.2, 1.0], 'VACÍA', RO, '#b3261e', .72, .3);
      this.Lf = cartel([.95, 1.2, 1.0], 'AL 100', AM, '#8a5a00', .72, .3);
      this.Lm = cartel([-.12, 1.72, 1.0], 'LA MITAD', VE, '#0d6b58', 1.0, .34);
      this.ok = PM.marca([.58, 1.72, 1.1], true, .55); },
    update(lt, c) {
      const t = tw(lt), td = c.w('dañan;') - .1, tm = c.w('mitad.') - .2;
      this.s.update(t);
      const v = this.v, m = this.m, f = this.f;
      v.scale.setScalar(.86 * pop(t, -.1)); f.scale.setScalar(.86 * pop(t, .25)); m.scale.setScalar(.95 * pop(t, tm - .5));
      this.cur.forEach((k, i) => k.scale.setScalar(pop(t, td + i * .15))); if (t > td) c.ev('pop', td, .3);
      v.position.x = -.95 + (t > td && t < td + .5 ? Math.sin(t * 45) * .02 : 0); A.preocupa(v, .8); v.cara('triste');
      v.brazos.forEach(br => br.rotation.z = br.r0 * .2);
      f.calor(.3, t); A.preocupa(f, .6); f.brazos.forEach(br => br.rotation.z = br.r0 * .3);
      m.cara(t > tm ? 'abierta' : 'feliz'); A.preocupa(m, 0); m.position.y = .42 + (t > tm ? Math.abs(Math.sin((t - tm) * 6)) * .06 : 0);
      m.brazos.forEach((br, i) => br.rotation.z = br.r0 + (t > tm ? (i ? 1 : -1) * (1.6 + Math.sin(t * 8) * .15) : 0));
      A.parpadea(v, t, .3); A.parpadea(m, t, 1.4); A.parpadea(f, t, 2.2);
      this.Lv.scale.setScalar(pop(t, .1)); this.Lf.scale.setScalar(pop(t, .45));
      this.Lm.scale.setScalar(pop(t, tm)); this.Lm.rotation.z = Math.sin(t * 2.4) * .03; this.ok.scale.setScalar(.55 * pop(t, tm + .15));
      if (t > tm) c.ev('ding', tm, .35);
      cam([0, 1.2, lerp(10.2, 9.9, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Ni vacía ni al cien', 'por eso viene a la mitad', lt - .05, RY);
    }
  });

  // ---------- 4 · mito: ¿ocho horas cargando? mito de las pilas viejas (llega la pila abuelita) ----------
  escena('mito', {
    setup() { this.s = sala({ pinoPos: [-1.25, .02, -.95], papeles: [[-.9, .1, -.6, 0xffc83d]] });
      this.p = prota([-.82, .02, .5], .6);
      this.r = PM.cronometro([.1, 1.5, .6], { r: .42, color: AZ });
      this.L8 = cartel([.1, 2.35, 1.0], '¿8 HORAS?', AM, '#8a5a00', 1.1, .36);
      this.x = PM.marca([.1, 1.5, 1.1], false, 1.0);
      this.Lm = cartel([.1, 2.35, 1.05], '¡MITO!', RO, '#b3261e', 1.0, .38);
      this.v = PM.pilaVieja([2.4, .02, .5], { s: .95 }); },
    update(lt, c) {
      const t = tw(lt), p = this.p, v = this.v, to = c.w('ocho') - .15, tmi = c.w('Mito') - .1, tp = c.w('pilas') - .7;
      this.s.update(t);
      this.r.scale.setScalar(pop(t, -.1)); this.r.update(t, t < tmi ? 1.6 : tmi * 1.6);
      this.L8.scale.setScalar(pop(t, to) * (t > tmi ? 1 - ease(cl((t - tmi) / .2)) : 1) + .001); this.L8.rotation.z = Math.sin(t * 2.4) * .04;
      this.x.scale.setScalar(pop(t, tmi)); if (t > tmi) c.ev('impact', tmi, .4);
      this.Lm.scale.setScalar(pop(t, tmi + .1)); this.Lm.rotation.z = -Math.sin(t * 2.4) * .04;
      const kv = ease(cl((t - tp) / 1.0)); v.position.x = lerp(2.4, .88, kv); v.camina(t, kv < .99 ? 1 : .25);
      v.cara(t > tp + .9 ? 'abierta' : 'feliz'); A.parpadea(v, t, 1.7); A.ladea(v, t > tp + 1 ? .25 : 0, -1);
      if (t > tp) c.ev('whoosh', tp, .3);
      const [b0, b1] = p.brazos; b1.rotation.z = b1.r0 + (t > tmi ? .9 + Math.sin(t * 6) * .1 : .3); b0.rotation.z = b0.r0 - .2;
      A.parpadea(p, t, .4); respira(p, t, .02, 1); habla(p, t, 1);
      p.boca(t > tmi ? 'abierta' : 'feliz'); A.preocupa(p, t > to && t < tmi ? .5 : 0); A.ladea(p, t < tmi && t > to ? .25 : 0, 1);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('¿Cargarlo ocho horas?', 'mito de las pilas viejas', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿lo cargas a cada rato o hasta que se apaga? ----------
  escena('remate', {
    setup() { this.s = sala();
      this.p = prota([-.05, .02, .4], .72);
      this.cel = PM.celular([1.0, .55, .3], { h: .6, pct: 50 }); this.cel.cara('feliz');
      this.ls = [[0, 'A CADA\nRATO', AZ, '#1f3f9e'], [1, 'HASTA QUE\nSE APAGA', RO, '#b3261e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.15, h: .55, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('cada') - .2, tb = c.w('hasta') - .2;
      this.s.update(t); this.cel.rotation.z = Math.sin(t * 2) * .06;
      this.cel.pct(t < tb ? 50 + Math.min(50, (t - ta) * 30) * (t > ta ? 1 : 0) : Math.max(1, 100 - (t - tb) * 120));
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Cómo lo cargas tú?', 'a cada rato o hasta el 0%', lt - .05, RY);
    }
  });
  P.cierre();
}
