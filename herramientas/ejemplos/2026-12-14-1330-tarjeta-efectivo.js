// Short 14-dic 13:30 · CARTULINA CHIBI · ¿Por qué con tarjeta SIEMPRE gastas más que en efectivo?
// Prelec y Simester (MIT, 2001): en una subasta de boletos de basquetbol, quienes pagarían con tarjeta ofrecieron casi el doble.
// El "dolor de pagar" es menor con tarjeta. Truco: apartar el aguinaldo de los regalos en efectivo.
// Piezas nuevas: PM.tarjeta (tarjeta bancaria con chip y destello) y PM.billetes (fajo de billetes que se abre y se suelta).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-14-1330-tarjeta-efectivo.json OUT ../ejemplos/2026-12-14-1330-tarjeta-efectivo.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xffe3c2;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };
  const enMano = (p, i) => group([0, -.5, .1], p.brazos[i]);
  const derecho = (h, p, i) => { h.rotation.z = -p.brazos[i].rotation.z; };

  // ---- escenario: tienda navideña (pared crema, anaquel al fondo, serie de luces y pino) ----
  const tienda = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ sinVentana: true, pared: PARED });
    if (o.anaquel !== false) PM.anaquel([-1.55, 0, -2.3], { w: 1.5, h: 1.8, semilla: 7 });
    const pi = o.arbol !== false ? PM.pinoNavidad([1.55, 0, -2.2], { s: .95 }) : null;
    const sl = PM.serieLuces([0, 2.75, -2.4], { modo: 'recta', largo: 5.2 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t) { c.update?.(t); pi?.update(t); sl?.update?.(t); } }; };
  // regalo de cartulina: caja con listón y moño
  const regalo = (pos, col, parent, s = 1, cinta = 0xffd23d) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.caja([0, 0, 0], .42, .34, col, g, { color2: cinta });
    for (const sx of [-1, 1]) PM.pz(F.elipse(.09, .06), cinta, [sx * .08, .21, .02], g, { tinta: .01, papel: .03 }).rotation.z = sx * .4;
    PM.det(F.circ(.04), cinta, [0, .2, .04], g); return g; };
  // terminal de pago sobre un pedestal: cuerpo gris, pantallita que se pone verde con el "bip"
  const terminal = (pos) => { const g = group(pos);
    PM.pz(F.rect(.5, .7, .03), 0xb07a4a, [0, .35, 0], g, { tinta: .014, papel: .05 });
    PM.det(F.rect(.42, .06, .01), 0x8a5a32, [0, .63, .02], g);
    const tm = group([0, .92, .05], g); PM.pz(F.rect(.3, .42, .05), 0x3b4152, [0, 0, 0], tm, { tinta: .012, papel: .04 });
    const pa = PM.det(F.rect(.22, .13, .02), 0x9fb4c8, [0, .1, .015], tm), ok = PM.det(F.rect(.22, .13, .02), 0x4fd17a, [0, .1, .02], tm);
    for (let i = 0; i < 6; i++) PM.det(F.rect(.05, .035, .01), 0xdfe4ee, [(i % 3 - 1) * .07, -.06 - Math.floor(i / 3) * .06, .015], tm);
    g.ok = k => { ok.visible = k > .5; }; g.tm = tm; g.ok(0); return g; };
  // paleta de subasta: palito + disco con número
  const paleta = (pos, parent, col, s = 1) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.rect(.05, .5, .02), 0xc8a06a, [0, .25, -.01], g, { tinta: .008, papel: false });
    PM.pz(F.circ(.2), col, [0, .6, 0], g, { tinta: .012, papel: .04 }); PM.det(F.circ(.13), 0xffffff, [0, .6, .015], g); return g; };
  // boleto gigante de basquetbol (cartulina con muescas y balón dibujado)
  const boleto = (pos) => { const g = group(pos);
    PM.pz(F.rect(1.5, .7, .06), 0xffc83d, [0, 0, 0], g, { tinta: .016, papel: .05 });
    for (const sx of [-1, 1]) PM.det(F.circ(.09), PARED, [sx * .75, 0, .02], g);
    PM.det(F.rect(1.2, .5, .04), 0xfff3d1, [0, 0, .012], g);
    const b = group([-.32, 0, .03], g); PM.pz(F.circ(.18), 0xff8a3d, [0, 0, 0], b, { tinta: .01, papel: .03 });
    PM.det(F.rect(.36, .02, .01), 0x5a2a10, [0, 0, .015], b); PM.det(F.rect(.02, .36, .01), 0x5a2a10, [0, 0, .015], b);
    for (const sx of [-1, 1]) PM.det(F.arco(.12, .018, sx > 0 ? -1.2 : 1.94, sx > 0 ? 1.2 : 4.34), 0x5a2a10, [sx * .02, 0, .016], b);
    for (let i = 0; i < 3; i++) PM.det(F.rect(.5 - i * .1, .05, .02), 0xe8283c, [.25, .12 - i * .12, .016], g);
    g.balon = b; return g; };
  // gotita de sudor en la cabeza (k 0..1)
  const gotaSudor = (p) => { const d = PM.pz(F.gota(.1), 0x8fd3ff, [.3, .22, .08], p.head, { tinta: .01, papel: .02 });
    return (t, k) => { d.visible = k > .02; d.scale.setScalar(Math.max(.001, k)); d.position.y = .22 - ((t * .6) % 1) * .1 * k; }; };
  // estrellitas de alegría alrededor de una cabeza
  const brillos = (parent, y = .3) => { const g = group([0, y, .06], parent);
    g.es = [0, 1, 2, 3].map(i => PM.det(F.estrella(4, .1, .035), i % 2 ? 0xffd23d : 0xffffff, [Math.cos(i * 1.57 + .5) * .55, Math.sin(i * 1.57 + .5) * .45, 0], g));
    g.update = (t, k) => g.es.forEach((e, i) => { e.visible = k > .02; e.scale.setScalar(Math.max(.001, k * (.6 + .5 * Math.abs(Math.sin(t * 5 + i * 1.3))))); e.rotation.z = t * 2 + i; });
    g.update(0, 0); return g; };
  const OTRO = { ropa: 0xff8a3d, pelo: 'cola', colPelo: 0x6a3a1a, boca: 'feliz' }, AMIGA = { ropa: 0xb07cff, colPelo: 0x1f1a14, boca: 'feliz' };

  // ---------- 1 · gancho: pasa la tarjeta, "bip" feliz, y detrás crece la pila de regalos ----------
  escena('gancho', {
    setup() { this.s = tienda(); this.p = PM.chibi([.05, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .72 });
      this.tr = terminal([.72, 0, .45]);
      this.mt = enMano(this.p, 1); this.ta = PM.tarjeta([0, -.05, .05], { w: .42 }, this.mt);
      this.pila = [[-.95, .17, 0xe8283c, 0xffd23d], [-.62, .17, 0x3d9bff, 0xffffff], [-.8, .5, 0x2ec4a6, 0xffd23d], [-.78, .83, 0xff8a3d, 0xffffff]]
        .map(([x, y, c, ci]) => regalo([x, y, .1], c, null, 1, ci)); },
    update(lt, c) {
      const t = tw(lt), tta = c.w('tarjeta') - .1, tsi = c.w('SIEMPRE') - .1, tga = c.w('gastas') - .1, tma = c.w('más') - .1, tef = c.w('efectivo?') - .1;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + 1.3, .2);
      // pasa la tarjeta dos veces por la terminal (bip en cada pasada)
      const pas = t < tta ? 0 : Math.abs(Math.sin((t - tta) * 3.2)), bip = (t > tta && t < tta + .5) || (t > tma && t < tma + .5);
      brazo(this.p, 1, .6 + .55 * pas, t); derecho(this.mt, this.p, 1); this.ta.rotation.z = .15;
      this.ta.brilla(t, bip ? cl(((t - (t < tma ? tta : tma)) / .5)) : 0); this.tr.ok(bip ? 1 : 0); this.tr.tm.position.y = .92 + (bip ? .02 * Math.sin(t * 40) : 0);
      brazo(this.p, 0, .2 + .15 * Math.sin(t * 3), t, 1);
      // la pila de regalos crece sola detrás de él
      [tsi, tga, tma, tef].forEach((t0, i) => this.pila[i].scale.setScalar(pop(t, t0 - .25, .35)));
      this.p.boca(t > tef ? 'abierta' : 'feliz'); habla(this.p, t); A.ladea(this.p, t > tef ? .25 : 0, -1);
      if (t > tta) c.ev('ding', tta, .5); if (t > tma) c.ev('ding', tma, .5);
      [tsi, tga, tma, tef].forEach((t0, i) => { if (t > t0 - .25) c.ev('pop', t0 - .25, .4); });
      CAM(lt, .4);
      if (t > tta && t < tta + .9) etiqueta('¡BIP!', [.75, 1.6, 1.2], lt - tta, 54, '#4fd17a', true);
      if (t > tga) etiqueta('¿GASTAS MÁS?', [-.3, 2.45, 1.2], lt - tga, 50, '#ffffff', true);
      rotulo('Con tarjeta', 'gastas más', lt - .05, RY);
    }
  });

  // ---------- 2 · experimento: subasta por un boleto de basquetbol; uno paga con tarjeta, otra con efectivo ----------
  escena('experimento', {
    setup() { this.s = tienda({ arbol: false, anaquel: false });
      this.bo = boleto([0, 1.75, -.6]);
      this.a = PM.chibi([-.8, .02, .55], { ...OTRO, escala: .6, mira: 1 }); this.b = PM.chibi([.8, .02, .55], { ...AMIGA, escala: .6, mira: -1 });
      this.pa = enMano(this.a, 0); this.pa.p = paleta([0, -.05, .03], this.pa, 0x3d5cff, .9);
      this.pb = enMano(this.b, 1); this.pb.p = paleta([0, -.05, .03], this.pb, 0x2ec46a, .9);
      this.ma = enMano(this.a, 1); this.ta = PM.tarjeta([0, -.05, .05], { w: .4 }, this.ma);
      this.mb = enMano(this.b, 0); this.bi = PM.billetes([0, -.05, .05], { w: .42 }, this.mb); },
    update(lt, c) {
      const t = tw(lt), tex = c.w('experimento,') - .1, tpu = c.w('pujaban') - .15, tbo = c.w('boletos') - .15, tba = c.w('basquetbol') - .1,
        tta = c.w('tarjeta') - .15, tef = c.w('efectivo.') - .15;
      this.s.update(t); [this.a, this.b].forEach((q, i) => { respira(q, t, .02, i); A.parpadea(q, t + i * 1.3, .4 + i * .6); });
      this.bo.scale.setScalar(pop(t, tbo, .4)); this.bo.balon.position.y = t > tba ? Math.abs(Math.sin((t - tba) * 7)) * .08 : 0; this.bo.balon.rotation.z = t > tba ? (t - tba) * 4 : 0;
      this.bo.rotation.z = .04 * Math.sin(t * 2);
      // levantan las paletas al pujar (alternando)
      const kp = ease(cl((t - tpu) / .35));
      brazo(this.a, 0, .2 + kp * (1.5 + .25 * Math.max(0, Math.sin(t * 5))), t); derecho(this.pa, this.a, 0); this.pa.p.scale.setScalar(.9 * pop(t, tex, .35));
      brazo(this.b, 1, .2 + kp * (1.5 + .25 * Math.max(0, Math.sin(t * 5 + 2))), t, 1); derecho(this.pb, this.b, 1); this.pb.p.scale.setScalar(.9 * pop(t, tex + .1, .35));
      // muestran con qué pagan
      const ka = ease(cl((t - tta) / .3)), kb = ease(cl((t - tef) / .3));
      brazo(this.a, 1, .2 + .9 * ka, t, 2); derecho(this.ma, this.a, 1); this.ta.scale.setScalar(Math.max(.001, ka)); this.ta.brilla(t, cl((t - tta) / .6));
      brazo(this.b, 0, .2 + .9 * kb, t, 3); derecho(this.mb, this.b, 0); this.bi.scale.setScalar(Math.max(.001, kb)); this.bi.abanico(kb);
      this.a.boca(t > tpu && t < tpu + .6 ? 'abierta' : 'feliz'); this.b.boca(t > tef && t < tef + .6 ? 'abierta' : 'feliz');
      if (t < tpu) habla(this.a, t); if (t > tbo) A.ladea(this.a, .15 * Math.sin(t * 2), 1);
      if (t > tex) c.ev('pop', tex, .4); if (t > tbo) c.ev('whoosh', tbo, .4); if (t > tba) c.ev('pop', tba, .4); if (t > tta) c.ev('ding', tta, .5); if (t > tef) c.ev('pop', tef, .4);
      CAM(lt, .3);
      if (t > tta) etiqueta('TARJETA', [-.8, 2.5, 1.2], lt - tta, 44, '#7f9bff', true);
      if (t > tef) etiqueta('EFECTIVO', [.8, 2.5, 1.2], lt - tef, 44, '#5fd38a', true);
      rotulo('El experimento', 'de la subasta', lt - .05, RY);
    }
  });

  // ---------- 3 · casi el doble: la barra de tarjeta crece al doble; soltar billetes duele, la tarjeta no se siente ----------
  escena('doble', {
    setup() { this.s = tienda({ arbol: false, anaquel: false });
      this.a = PM.chibi([-.85, .02, .55], { ...OTRO, escala: .58, mira: 1 }); this.b = PM.chibi([.85, .02, .55], { ...AMIGA, escala: .58, mira: -1 });
      this.bar = [[-.25, 0x3d5cff], [.25, 0x2ec46a]].map(([x, col]) => { const g = group([x, .02, -.2]); const r = group([0, 0, 0], g);
        PM.pz(F.rect(.34, 1, .04), col, [0, .5, 0], r, { tinta: .014, papel: .05 }); PM.det(F.rect(.06, .8, .02), 0xffffff, [-.08, .5, .014], r); g.r = r; return g; });
      this.ma = enMano(this.a, 1); this.ta = PM.tarjeta([0, -.05, .05], { w: .4 }, this.ma);
      this.mb = enMano(this.b, 0); this.bi = PM.billetes([0, -.05, .05], { w: .42, n: 5 }, this.mb);
      this.su = gotaSudor(this.b); this.br = brillos(this.a.head, .12); },
    update(lt, c) {
      const t = tw(lt), tta = c.w('tarjeta') - .1, tof = c.w('ofrecieron') - .1, tdo = c.w('doble!') - .15, tso = c.w('Soltar') - .1, tdu = c.w('duele;') - .15,
        tpa = c.w('pasar') - .1, tta2 = c.w('tarjeta', 1) - .1, tsi = c.w('siente.') - .15;
      this.s.update(t); [this.a, this.b].forEach((q, i) => { respira(q, t, .02, i); A.parpadea(q, t + i * 1.7, .5 + i * .3); });
      // barras de oferta: la de tarjeta sube casi al doble
      const ku = ease(cl((t - tof) / 1.0)); this.bar[0].r.scale.y = Math.max(.001, .1 + 1.75 * ku); this.bar[1].r.scale.y = Math.max(.001, .1 + .95 * ku);
      if (t > tdo) this.bar[0].r.scale.x = 1 + .06 * Math.sin((t - tdo) * 12) * Math.max(0, 1 - (t - tdo));
      // la amiga suelta los billetes con cara de dolor
      const ks = cl((t - tso) / (tdu + .6 - tso));
      brazo(this.b, 0, .9 + .1 * Math.sin(t * 6), t); derecho(this.mb, this.b, 0); this.bi.suelta(t, ks);
      const dol = ease(cl((t - tso) / .4)); A.preocupa(this.b, dol); this.su(t, dol); this.b.boca(t > tso ? (t > tdu && t < tdu + .5 ? 'abierta' : 'apretada') : 'feliz');
      if (t > tso) A.tiembla(this.b, t, .4 * dol, .85);
      // el otro pasa la tarjeta feliz, con chispitas
      const kt = t > tpa ? Math.abs(Math.sin((t - tpa) * 3.4)) : 0;
      brazo(this.a, 1, .5 + .7 * (t > tpa ? kt : ease(cl((t - tta) / .3))), t, 1); derecho(this.ma, this.a, 1);
      this.ta.brilla(t, t > tta2 ? cl((t - tta2) / .6) : 0); this.br.update(t, ease(cl((t - tpa) / .3)));
      this.a.boca(t > tpa ? 'abierta' : 'feliz'); A.ladea(this.a, t > tpa ? .2 * Math.sin(t * 3) : 0, 1); brazo(this.a, 0, t > tsi ? 1.4 : .2, t, 2);
      if (t < tso) habla(this.a, t);
      if (t > tof) c.ev('whoosh', tof, .5); if (t > tdo) c.ev('ding', tdo, .5); if (t > tso) c.ev('whoosh', tso, .4); if (t > tdu) c.ev('pop', tdu, .4); if (t > tta2) c.ev('ding', tta2, .5);
      CAM(lt, 0);
      if (t > tpa) etiqueta('¡NI SE SIENTE!', [-.5, 2.45, 1.2], lt - tpa, 46, '#ffd23d', true);
      else if (t > tso) etiqueta('¡DUELE!', [.85, 2.2, 1.2], lt - tso, 50, '#ff6b5b', true);
      else if (t > tdo) etiqueta('¡CASI EL DOBLE!', [0, 2.45, 1.2], lt - tdo, 50, '#ffffff', true);
      rotulo('Soltar billetes', 'duele más', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: mete el aguinaldo en efectivo en un sobre de REGALOS ----------
  escena('truco', {
    setup() { this.s = tienda(); this.p = PM.chibi([-.45, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .72 });
      this.ped = group([.65, 0, .45]); PM.pz(F.rect(.55, .7, .03), 0xb07a4a, [0, .35, 0], this.ped, { tinta: .014, papel: .05 });
      this.so = PM.letrero([.65, 1.0, .55], 'REGALOS', { w: .8, h: .5, hilos: false, color: 0xffffff, borde: 0xe8283c, tinta: '#c0392b' });
      this.bi = PM.billetes([0, 0, 0], { w: .42 }); this.bi.position.set(-.05, 1.0, .9); },
    update(lt, c) {
      const t = tw(lt), ttr = c.w('Truco:') - .1, tre = c.w('regalos,') - .15, tap = c.w('apártate') - .1, tag = c.w('aguinaldo') - .1, tef = c.w('efectivo.') - .15;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + .6, .3);
      this.so.scale.setScalar(pop(t, tre, .35)); this.so.rotation.z = .03 * Math.sin(t * 3);
      // los billetes salen de su mano y vuelan al sobre
      const kv = ease(cl((t - tap) / .9)); this.bi.visible = t > ttr && kv < .97; this.bi.abanico(t > ttr ? 1 - kv : 0);
      this.bi.position.set(lerp(-.05, .65, kv), lerp(1.0, 1.05, kv) + .45 * Math.sin(kv * Math.PI), .9);
      this.bi.scale.setScalar(Math.max(.001, pop(t, ttr, .35) * (1 - .6 * kv))); this.bi.rotation.z = -.3 * Math.sin(kv * Math.PI);
      if (kv > .95) this.so.scale.setScalar(1 + .12 * Math.max(0, Math.sin((t - tap - .9) * 10)) * Math.max(0, 1 - (t - tap - .9) * 2));
      brazo(this.p, 1, t < tap ? .2 + .9 * ease(cl((t - ttr) / .3)) : lerp(1.1, .3, kv), t); brazo(this.p, 0, t > tef ? 1.5 + .15 * Math.sin(t * 6) : .25, t, 1);
      this.p.boca(t > tag ? 'abierta' : 'feliz'); A.ladea(this.p, t > tef ? .2 : 0, 1); if (t < tap) habla(this.p, t);
      if (t > ttr) c.ev('pop', ttr, .4); if (t > tre) c.ev('pop', tre, .4); if (t > tap) c.ev('whoosh', tap, .4); if (t > tap + .9) c.ev('ding', tap + .9, .5);
      CAM(lt, .3);
      if (t > tag) etiqueta('AGUINALDO EN EFECTIVO', [.05, 2.45, 1.2], lt - tag, 40, '#ffffff', true);
      else if (t > ttr) etiqueta('¡TRUCO!', [-.45, 2.35, 1.2], lt - ttr, 52, '#ffd23d', true);
      rotulo('Truco para', 'el aguinaldo', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿eres más de tarjeta o de efectivo? ----------
  escena('remate', {
    setup() { this.s = tienda(); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'TARJETA', 0x3d5cff, '#2a3fb8'], [1, 'EFECTIVO', 0x2ec46a, '#1f8a5b']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.25, .02], tx, { w: 1.3, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('tarjeta') - .2, tb = c.w('efectivo?') - .2;
      this.s.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Eres de tarjeta', 'o de efectivo?', lt - .05, RY);
    }
  });
  P.cierre();
}
