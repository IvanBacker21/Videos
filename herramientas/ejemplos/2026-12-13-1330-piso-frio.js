// Short 13-dic 13:30 · CARTULINA CHIBI · ¿Por qué el piso del baño está helado y el tapete no?
// Mito: no están más fríos. En el mismo cuarto la loseta y el tapete están a la misma temperatura; la loseta conduce el calor mucho mejor
// y se lo roba rápido a la piel del pie, mientras que la tela del tapete atrapa aire (conduce muy poco). La piel no mide grados: siente
// qué tan rápido pierde calor. Fuentes: Christopher Baird (West Texas A&M, Science Questions), OpenStax College Physics 2e §14.5.
// Piezas nuevas: PM.bano (escenario de baño), PM.descalzo (pies descalzos con carámbanos), PM.toallaCabeza, PM.flujoCalor (conducción).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-13-1330-piso-frio.json OUT ../ejemplos/2026-12-13-1330-piso-frio.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, LOS = 0xe4f2fb, TAP = 0x7b5cff;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };
  const fondo = (o = {}) => { ambiente({ top: 0xbfe6f5, bottom: 0xbfe6f5, fog: 0xbfe6f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const b = PM.bano({ tapete: TAP, ...o }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return b; };
  // protagonista recién bañado: descalzo y con toalla en la cabeza
  const prota = (pos, es = .62, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o }); PM.descalzo(p); PM.toallaCabeza(p, 0xff8fb1); return p; };

  // ---------- 1 · gancho: pisa la loseta y brinca helado; en el tapete, feliz ----------
  escena('gancho', {
    setup() { this.b = fondo({ tapeteX: .6 }); this.p = prota([-.45, .02, .4], .66); },
    update(lt, c) {
      const t = tw(lt), the = c.w('helado') - .15, tta = c.w('tapete') - .3, D = .45;
      const p = this.p; this.b.update(t, 1); A.parpadea(p, t + .3, .3);
      const k = ease(cl((t - tta) / D)), enT = t > tta + D;
      if (t < tta) { p.position.x = -.45 + Math.sin(t * 60) * .02; p.position.y = .02 + Math.abs(Math.sin(t * 9)) * .13;
        p.pies.frio(lerp(.55, 1, cl((t - the) / .3))); p.boca('abierta'); A.preocupa(p, 1);
        brazo(p, 0, 1.6 + Math.sin(t * 18) * .2, t); brazo(p, 1, 1.6 + Math.sin(t * 18 + 1) * .2, t); }
      else { p.position.x = lerp(-.45, .6, k); p.position.y = .02 + Math.sin(k * Math.PI) * .55 + (enT ? Math.abs(Math.sin((t - tta) * 3)) * .02 : 0);
        p.pies.frio(1 - ease(cl((t - tta - D) / .4))); p.boca(enT ? 'feliz' : 'abierta'); A.preocupa(p, enT ? 0 : .6); A.ladea(p, enT ? .2 : 0, 1);
        brazo(p, 0, enT ? .2 : 1.2, t); brazo(p, 1, enT ? .2 : 1.2, t); }
      if (t > .05) c.ev('whoosh', .05, .3); if (t > the) c.ev('pop', the, .4); if (t > tta) c.ev('whoosh', tta, .4); if (t > tta + D) c.ev('ding', tta + D, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (enT) etiqueta('¡EL TAPETE NO!', [.3, -.3, 1.3], lt - tta - D, 52, '#7b5cff', true);
      else if (t > the) etiqueta('¡HELADO!', [-.3, -.3, 1.3], lt - the, 60, '#3d9bff', true);
      rotulo('Piso del baño', 'helado en diciembre', lt - .05, RY);
    }
  });

  // ---------- 2 · misma: los dos están a la misma temperatura, la del cuarto ----------
  escena('misma', {
    setup() { this.b = fondo({ tapeteX: .95, tapeteW: .8 }); this.p = prota([-.05, .02, .45], .58);
      this.th = [-.95, .95].map(x => { const g = PM.termometro([x, .12, .5], { h: .95, color: 0xff4d5e, copo: false }); g.nivel(0); g.scale.setScalar(.001); return g; });
      this.L = [[-.95, 'LOSETA', 0x3d9bff, '#1d4f8a'], [.95, 'TAPETE', TAP, '#3b2a8a']].map(([x, tx, b, ti]) => { const l = PM.letrero([x, 1.45, .6], tx, { w: .95, h: .34, hilos: false, color: 0xffffff, borde: b, tinta: ti }); l.scale.setScalar(.001); return l; });
      this.eq = group([0, 2.05, .7]); for (const y of [-.09, .09]) PM.pz(F.rect(.5, .1, .03), 0xffc83d, [0, y, 0], this.eq, { tinta: .014, papel: .04 }); this.eq.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tso = c.w('Sorpresa') - .1, tdo = c.w('dos') - .15, tmi = c.w('misma') - .15, tcu = c.w('cuarto') - .15, p = this.p;
      this.b.update(t, .5); A.parpadea(p, t + .9, .3); respira(p, t);
      this.th.forEach((g, i) => { g.scale.setScalar(pop(t, tdo + i * .12, .35)); g.nivel(.12 + .43 * ease(cl((t - tdo - .2) / .8))); g.rotation.z = t > tcu ? Math.sin(t * 6 + i) * .04 : 0; });
      this.L.forEach((l, i) => { l.scale.setScalar(pop(t, tdo + i * .12, .35)); l.rotation.z = Math.sin(t * 2.4 + i) * .03; });
      this.eq.scale.setScalar(pop(t, tmi, .35)); this.eq.rotation.z = Math.sin(t * 3) * .05;
      p.boca(t < tdo ? 'abierta' : 'feliz'); if (t > tdo) habla(p, t); A.ladea(p, t > tso && t < tdo ? .3 : 0, -1); A.preocupa(p, 0);
      brazo(p, 0, t > tdo ? 1.3 : .2, t); brazo(p, 1, t > tdo ? 1.3 : .2, t, 1);
      if (t > tso) c.ev('ding', tso, .4); if (t > tdo) c.ev('pop', tdo, .3); if (t > tdo + .12) c.ev('pop', tdo + .12, .3); if (t > tmi) c.ev('pop', tmi, .5); if (t > tcu) c.ev('whoosh', tcu, .3);
      cam([0, 1.2, lerp(10.6, 10.2, ease(cl(t / 3.5)))], [0, 1.15, 0], 34);
      if (t > tcu) etiqueta('LA DEL CUARTO', [0, -.3, 1.3], lt - tcu, 52, '#ffffff', true);
      else if (t > tmi) etiqueta('¡MISMA TEMPERATURA!', [0, -.3, 1.3], lt - tmi, 42, '#ffc83d', true);
      else if (t > tso) etiqueta('¡SORPRESA!', [0, -.3, 1.3], lt - tso, 56, '#ff6b5b', true);
      rotulo('No está', 'más frío', lt - .05, RY);
    }
  });

  // ---------- 3 · roba: la loseta le roba el calor al pie rapidísimo; el tapete (lleno de aire) casi no ----------
  escena('roba', {
    setup() { this.b = fondo({ sinCortina: true, sinTapete: true });
      // tira de loseta (izquierda) y tira de tapete afelpado (derecha), vistas en corte
      const lo = group([-.8, .3, .7]); PM.pz(F.rect(1.1, .45, .06), LOS, [0, .225, 0], lo, { tinta: .016, papel: .05 });
      for (const x of [-.18, .37]) PM.det(F.rect(.03, .45, .01), 0x9cc7e0, [x, .225, .035], lo);
      PM.det(F.rect(1.1, .05, .01), 0xffffff, [0, .43, .036], lo);
      const ta = group([.8, .3, .7]); PM.pz(F.rect(1.1, .45, .06), TAP, [0, .225, 0], ta, { tinta: .016, papel: .06 });
      for (let i = 0; i < 12; i++) PM.det(F.rect(.025, .42, .01), 0x9b84ff, [-.5 + i * .091, .22, .035], ta, Math.sin(i * 1.7) * .12);
      for (let i = 0; i < 14; i++) PM.det(F.circ(.035), 0x9b84ff, [-.52 + i * .08, .45, .035], ta);
      this.bu = [[-.32, .13], [.05, .3], [.36, .12], [-.1, .1], [.25, .32]].map(([x, y], i) => { const b = PM.burbujaAire([x, y, .06], { r: .075 }, ta); b.y0 = y; b.f = i * 1.3; b.scale.setScalar(.001); return b; });
      this.pl = PM.pie([-1.05, .75, .75], { s: 1.3 }); this.pr = PM.pie([.55, .75, .75], { s: 1.3 });
      // corrientes de calor hacia abajo (pie → piso)
      this.fl = [-.95, -.75, -.55].map(x => { const f = PM.flujoCalor([x, 1.0, .95], { n: 7, largo: .75, s: .9 }); f.rotation.z = -Math.PI / 2; return f; });
      this.fr = [.65, .85].map(x => { const f = PM.flujoCalor([x, 1.0, .95], { n: 7, largo: .75, s: .9 }); f.rotation.z = -Math.PI / 2; return f; });
      this.L = [[-.8, 'LOSETA', 0x3d9bff, '#1d4f8a'], [.8, 'TAPETE', TAP, '#3b2a8a']].map(([x, tx, b, ti]) => { const l = PM.letrero([x, 2.1, .8], tx, { w: .95, h: .34, hilos: false, color: 0xffffff, borde: b, tinta: ti }); l.scale.setScalar(.001); return l; }); },
    update(lt, c) {
      const t = tw(lt), tlo = c.w('loseta') - .15, tro = c.w('roba') - .15, tra = c.w('rapid') - .15, tta = c.w('tapete') - .15, tai = c.w('aire') - .15, tca = c.w('casi') - .15;
      this.b.update(t, 0);
      this.L[0].scale.setScalar(Math.max(.001, pop(t, Math.min(tlo, .05), .35))); this.L[1].scale.setScalar(pop(t, tta, .35)); this.L.forEach((l, i) => l.rotation.z = Math.sin(t * 2.4 + i) * .03);
      const v = t > tra ? 3.2 : 1.6; this.fl.forEach((f, i) => f.update(t + i * .37, v, cl((t - tro) / .3), 1));
      this.fr.forEach((f, i) => f.update(t + i * .5, .45, cl((t - tca + .2) / .3), .3));
      this.pl.frio(.75 * ease(cl((t - tro) / 1.6))); this.pl.tiembla(t, cl((t - tra) / .4) * .7);
      this.pr.frio(0); this.pr.tiembla(t, 0); this.pr.position.y = .75 + Math.sin(t * 2) * .006;
      this.bu.forEach(b => { b.scale.setScalar(pop(t, tai + b.f * .08, .35)); b.position.y = b.y0 + Math.sin(t * 3 + b.f) * .025; A.parpadea(b, t + b.f, .2); });
      if (t > tro) c.ev('whoosh', tro, .4); if (t > tra) c.ev('pop', tra, .4); if (t > tta) c.ev('pop', tta, .4); if (t > tai) c.ev('ding', tai, .5);
      cam([0, 1.2, lerp(10.0, 10.4, ease(cl(t / 5)))], [0, 1.15, 0], 34);
      if (t > tai) etiqueta('AIRE ATRAPADO', [.55, -.3, 1.3], lt - tai, 48, '#b9a8ff', true);
      else if (t > tro) etiqueta('¡TE ROBA EL CALOR!', [-.2, -.3, 1.3], lt - tro, 44, '#ff6b5b', true);
      rotulo('La loseta te roba', 'el calor del pie', lt - .05, RY);
    }
  });

  // ---------- 4 · piel: tu piel no mide grados, siente qué tan rápido se le escapa el calor ----------
  escena('piel', {
    setup() { this.b = fondo({ tapeteX: .7, tapeteW: .9 }); this.p = prota([-.05, .02, .45], .6);
      this.th = PM.termometro([-.85, 1.25, .55], { h: .8, color: 0xff4d5e, copo: false }); this.th.nivel(.5); this.th.scale.setScalar(.001);
      this.x = PM.marca([-.85, 1.65, .75], false, .55); this.x.scale.setScalar(.001);
      this.ve = [[-.82, 'RÁPIDO', 0xff4d5e, '#a0182a'], [.82, 'LENTO', 0x35b86b, '#1d6b3c']].map(([x, tx, b, ti]) => { const v = PM.velocimetro([x, 1.95, .6], { r: .5, texto: tx, borde: b, colorTexto: ti }); v.scale.setScalar(.001); return v; });
      this.Ls = [[-.9, 'LOSETA', 0x3d9bff, '#1d4f8a'], [.9, 'TAPETE', TAP, '#3b2a8a']].map(([x, tx, b, ti]) => { const l = PM.letrero([x, 1.2, .7], tx, { w: .85, h: .3, hilos: false, color: 0xffffff, borde: b, tinta: ti }); l.scale.setScalar(.001); return l; }); },
    update(lt, c) {
      const t = tw(lt), tgr = c.w('grados') - .15, tsi = c.w('siente') - .15, tra = c.w('pido') - .15, tes = c.w('escapa') - .15, p = this.p;
      this.b.update(t, .4); A.parpadea(p, t + 1.7, .3); respira(p, t);
      const sal = ease(cl((t - tsi) / .3)); this.th.scale.setScalar(Math.max(.001, pop(t, .05, .35) * (1 - sal))); this.x.scale.setScalar(Math.max(.001, .55 * pop(t, tgr, .3) * (1 - sal)));
      this.ve.forEach((v, i) => { v.scale.setScalar(pop(t, tsi + i * .15, .35)); const k = ease(cl((t - tra) / .5)); v.aguja(i ? lerp(0, .15, k) : lerp(0, .95, k), t, i ? 0 : k); v.rotation.z = Math.sin(t * 2.2 + i) * .03; });
      this.Ls.forEach((l, i) => { l.scale.setScalar(pop(t, tsi + i * .15, .35)); l.rotation.z = Math.sin(t * 2.6 + i) * .03; });
      p.boca(t > tes ? 'abierta' : 'feliz'); if (t < tes) habla(p, t); A.preocupa(p, t > tgr && t < tsi ? .5 : 0);
      brazo(p, 0, t > tsi ? 1.3 : .2, t); brazo(p, 1, t > tsi + .15 ? 1.3 : .2, t, 1); A.ladea(p, t > tgr && t < tsi ? .3 : 0, -1);
      if (t > .05) c.ev('pop', .05, .3); if (t > tgr) c.ev('pop', tgr, .4); if (t > tsi) c.ev('whoosh', tsi, .4); if (t > tra) c.ev('ding', tra, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      if (t > tra) etiqueta('¡QUÉ TAN RÁPIDO!', [0, -.3, 1.3], lt - tra, 48, '#ffc83d', true);
      else if (t > tgr) etiqueta('NO MIDE GRADOS', [0, -.3, 1.3], lt - tgr, 48, '#ffffff', true);
      rotulo('Tu piel siente', 'qué tan rápido', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿descalzo o con pantuflas? ----------
  escena('remate', {
    setup() { this.b = fondo({ tapeteX: .6 }); this.p = prota([0, .02, .45], .7);
      this.ls = [[0, 'DESCALZO', 0x3d9bff, '#1d4f8a'], [1, 'PANTUFLAS', 0xff8fb1, '#a02a5a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .3], tx, { w: 1.25, h: .55, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('descalzo') - .2, tb = c.w('pantuflas') - .2, p = this.p;
      this.b.update(t, .4); A.parpadea(p, t + 1.1, .4); respira(p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(p, t > ta ? .5 : .2);
      p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Descalzo', 'o con pantuflas?', lt - .05, RY);
    }
  });
  P.cierre();
}
