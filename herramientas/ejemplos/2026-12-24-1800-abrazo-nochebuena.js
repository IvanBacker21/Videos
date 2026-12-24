// Short 24-dic 18:00 (~28 s) · CARTULINA CHIBI · Navidad Cósmica ep. 26 (Especial Nochebuena): ¿por qué un abrazo se siente tan bien?
// El contacto afectuoso libera oxitocina y se asocia con menos cortisol. Packheiser et al., PLOS One 2022: un abrazo antes de una prueba de
// estrés bajó la respuesta de cortisol (en mujeres). Cohen et al., Psychological Science 2014 (Carnegie Mellon): más abrazos, síntomas de gripa más leves.
// Fuentes: CNN en Español (23-may-2022), Carnegie Mellon University (17-dic-2014), PubMed 25526910.
// Pieza nueva: PM.medidorHormona (tubo con líquido que sube/baja, ícono corazón/rayo, etiqueta y flecha verde/roja).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-24-1800-abrazo-nochebuena.json OUT ../ejemplos/2026-12-24-1800-abrazo-nochebuena.js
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
  const RO = 0xe8283c, VE = 0x2e8b57, DO = 0xffc83d, AZ = 0x3d9bff, ROSA = 0xff5b8a, MO = 0x8f5cff;
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const abuela = (pos, es = .52, o = {}) => PM.chibi(pos, { escala: es, ropa: 0xd8283c, falda: 0x2e8b57, pelo: 'chongo', colPelo: 0xd9d6cf, lentes: 0x6a4a3a, boca: 'feliz', mira: -1, ...o });
  const amiga = (pos, es = .58, o = {}) => PM.chibi(pos, { escala: es, ropa: 0x2ec4a6, pantalon: 0x3a3a4a, pelo: 'cola', colPelo: 0x5a2e16, boca: 'feliz', mira: -1, ...o });
  const sala = (o = {}) => { ambiente({ top: 0x2a3270, bottom: 0x2a3270, fog: 0x2a3270, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cuarto({ noche: true, pared: 0xf3d2b0, ventana: o.ventana ?? [-.95, 1.95], sinVentana: o.sinVentana, cuadro: o.cuadro ?? [9, 1.7, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // abrazo entre dos chibis: a (izquierda) y b (derecha) se acercan y se rodean con los brazos (k 0..1)
  const abrazo = (a, b, k, t, xa, xb, d = .06) => {
    a.position.x = xa + d * k; b.position.x = xb - d * k; a.rotation.z = -.08 * k; b.rotation.z = .08 * k;
    a.brazos[1].rotation.z = lerp(a.brazos[1].r0 + Math.sin(t * 3) * .06, 1.8, k); a.brazos[0].rotation.z = a.brazos[0].r0 + Math.sin(t * 2.5) * .05;
    b.brazos[0].rotation.z = lerp(b.brazos[0].r0 - Math.sin(t * 3) * .06, -1.6, k); b.brazos[1].rotation.z = b.brazos[1].r0 - Math.sin(t * 2.2) * .05;
    if (k > .5) { a.rotation.z += Math.sin(t * 3) * .03 * k; b.rotation.z += Math.sin(t * 3) * .03 * k; } };
  // corazoncitos de papel que salen con pop y suben flotando
  const corazones = (pos, n = 5, s = 1) => { const g = group(pos); g.cs = Array.from({ length: n }, (_, i) => { const c = group([0, 0, 0], g);
      PM.pz(F.corazon(.32 * s * (i % 2 ? .8 : 1)), i % 3 === 1 ? 0xff5b8a : RO, [0, 0, 0], c, { tinta: .01, papel: .03 }); c.f = i / n; c.dx = (i - (n - 1) / 2) * .22 * s; return c; });
    g.update = (t, t0) => g.cs.forEach(c => { const u = t - t0 - c.f * .5; c.visible = u > 0; if (u <= 0) return; const v = (u % 2.2) / 2.2;
      c.position.set(c.dx + Math.sin(u * 3 + c.f * 9) * .06, v * .9, 0); c.scale.setScalar(Math.max(.001, (u < 2.2 ? pop(u, 0, .35) : 1) * (v < .8 ? 1 : (1 - v) / .2))); c.rotation.z = Math.sin(u * 2 + c.f * 5) * .2; });
    return g; };
  // reloj de pared (manecillas)
  const reloj = (pos) => { const g = group(pos); PM.pz(F.circ(.3), 0x8a5a2e, [0, 0, 0], g, { tinta: .016, papel: .05 }); PM.det(F.circ(.25), 0xfff8ea, [0, 0, .012], g);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; PM.det(F.rect(.02, i % 3 ? .025 : .05, 0), 0x2b2f4a, [Math.sin(a) * .21, Math.cos(a) * .21, .016], g, -a); }
    g.h = group([0, 0, .02], g); PM.det(F.rect(.032, .12, 0), 0x2b2f4a, [0, .055, 0], g.h); g.m = group([0, 0, .025], g); PM.det(F.rect(.02, .19, 0), RO, [0, .085, 0], g.m);
    PM.det(F.circ(.025), 0x2b2f4a, [0, 0, .03], g); g.hora = hh => { g.h.rotation.z = -hh / 12 * Math.PI * 2; g.m.rotation.z = -(hh % 1) * Math.PI * 2; }; return g; };

  // ---------- 1 · gancho: Nochebuena, el protagonista y su abuelita se abrazan junto al árbol; salen corazoncitos ----------
  escena('gancho', {
    setup() { sala();
      this.pi = PM.pinoNavidad([1.05, .02, -.8], { s: .95 });
      this.p = prota([-.42, .02, .2], .62); this.ab = abuela([.36, .02, .25], .52);
      this.co = corazones([0, 1.55, .6], 5, 1); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('abrazo') - .25, tb = c.w('bien?') - .1;
      this.pi.update(t);
      const k = ease(cl((t - ta) / .45)); abrazo(this.p, this.ab, k, t, -.42, .36, .1);
      A.parpadea(this.p, t, .9); A.parpadea(this.ab, t, 2.1); respira(this.ab, t, .02, 1); this.p.position.y = .02;
      if (t < tb + .3) habla(this.p, t); this.p.boca(t > tb + .3 ? 'feliz' : 'abierta'); this.ab.boca('feliz');
      this.co.update(t, ta + .35); if (t > ta + .35) c.ev('pop', ta + .35, .35);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 2.7)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 26', lt - .05, RY);
    }
  });

  // ---------- 2 · oxitocina: mientras se abrazan, el medidor de OXITOCINA sube y el de CORTISOL baja ----------
  escena('oxitocina', {
    setup() { sala({ ventana: [-.95, 2.05] });
      this.p = prota([-1.17, .02, .2], .46); this.ab = abuela([-.62, .02, .25], .39);
      this.co = corazones([-.89, 1.25, .6], 3, .7);
      this.ox = PM.medidorHormona([.22, .55, .6], { etiqueta: 'OXITOCINA', color: ROSA, icono: 'corazon', h: 1.15, we: .82, lado: -1, nivel: .2 });
      this.cr = PM.medidorHormona([1.04, .55, .6], { etiqueta: 'CORTISOL', color: MO, icono: 'rayo', h: 1.15, we: .78, lado: -1, nivel: .75 });
      this.H = cartel([.22, 2.36, .9], 'CARIÑO', ROSA, '#a3204e', .8, .28);
      this.S = cartel([1.04, 2.36, .9], 'ESTRÉS', MO, '#4b2a99', .78, .28); },
    update(lt, c) {
      const t = tw(lt), to = c.w('oxitocina,') - .15, tc = c.w('cariño,') - .1, tk = c.w('cortisol,') - .15, te = c.w('estrés.') - .1;
      abrazo(this.p, this.ab, 1, t, -1.17, -.62, .06);
      A.parpadea(this.p, t, .4); A.parpadea(this.ab, t, 1.7); this.p.boca('feliz'); this.ab.boca('feliz');
      this.co.update(t, -.3);
      this.ox.scale.setScalar(pop(t, to - .5)); this.cr.scale.setScalar(pop(t, to - .3)); this.ox.update(t); this.cr.update(t);
      const ko = ease(cl((t - to) / 1.2)), kc = ease(cl((t - tk) / 1.2));
      this.ox.nivel(lerp(.2, .92, ko)); this.ox.flecha(1, pop(t, to + .2)); if (t > to) c.ev('whoosh', to, .4);
      this.cr.nivel(lerp(.75, .15, kc)); this.cr.flecha(-1, pop(t, tk + .2)); if (t > tk) c.ev('whoosh', tk, .4);
      this.H.scale.setScalar(pop(t, tc)); this.H.rotation.z = Math.sin(t * 2.4) * .04; if (t > tc) c.ev('pop', tc, .3);
      this.S.scale.setScalar(pop(t, te)); this.S.rotation.z = -Math.sin(t * 2.4) * .04; if (t > te) c.ev('ding', te, .35);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Oxitocina arriba,', 'estrés abajo', lt - .05, RY);
    }
  });

  // ---------- 3 · estudio: antes de una PRUEBA DIFÍCIL, una amiga lo abraza y su cortisol se queda bajito ----------
  escena('estudio', {
    setup() { sala({ sinVentana: true });
      this.pz = PM.pz(F.rect(1.5, 1.0, .04), 0x2f5d4a, [-.45, 1.8, -2.4], null, { tinta: .016, papel: .04 });   // pizarrón al fondo
      PM.det(F.rect(1.62, 1.12, .04), 0x8a5a2e, [-.45, 1.8, -2.42]);
      this.p = prota([-.6, .02, .2], .6, { mira: 1 }); this.am = amiga([.2, .02, .25], .56);
      this.cr = PM.medidorHormona([1.05, .6, .6], { etiqueta: 'CORTISOL', color: MO, icono: 'rayo', h: 1.0, we: .78, lado: -1, nivel: .45 });
      this.L = cartel([-.35, 2.32, .9], 'PRUEBA DIFÍCIL', RO, '#9e1b2c', 1.55, .36);
      this.M = cartel([1.0, 2.25, .9], '¡MENOS!', VE, '#1d5e3a', .8, .3); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('abrazo') - .25, tp = c.w('prueba') - .1, tm = c.w('menos') - .1;
      const k = ease(cl((t - ta) / .45)); abrazo(this.p, this.am, k, t, -.6, .2, .1);
      A.parpadea(this.p, t, 1.3); A.parpadea(this.am, t, .3); respira(this.am, t, .02, 2);
      const nerv = t < ta + .2 ? 1 : 1 - ease(cl((t - ta - .2) / 1.2));
      A.preocupa(this.p, .7 * nerv); if (t < ta) A.tiembla(this.p, t, .35, -.6); this.p.position.y = .02;
      this.p.boca(nerv > .5 ? 'apretada' : 'feliz'); this.am.boca('feliz');
      this.L.scale.setScalar(pop(t, tp)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tp) c.ev('pop', tp, .3);
      this.cr.scale.setScalar(pop(t, .15)); this.cr.update(t);
      const km = ease(cl((t - tm) / .9)); this.cr.nivel(lerp(.45 + .12 * ease(cl((t - tp) / .6)), .18, km)); this.cr.flecha(-1, pop(t, tm + .1));
      this.M.scale.setScalar(pop(t, tm + .2)); this.M.rotation.z = -Math.sin(t * 2.4) * .04; if (t > tm) c.ev('ding', tm, .35);
      cam([0, 1.2, lerp(10.2, 9.8, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Antes de la prueba,', 'un abrazo: menos cortisol', lt - .05, RY);
    }
  });

  // ---------- 4 · gripa: con bufanda, estornuda chiquito en el codo; su abuelita lo abraza y la gripa sale LEVE ----------
  escena('gripa', {
    setup() { sala();
      this.pi = PM.pinoNavidad([1.15, .02, -.8], { s: .85 });
      this.p = prota([-.42, .02, .2], .62); PM.bufanda(this.p, 0xe8283c, 0xffffff); this.es = PM.estornudo(this.p, { n: 4 });
      this.ab = abuela([.38, .02, .25], .52);
      this.co = corazones([-.02, 1.5, .6], 3, .8);
      this.L = cartel([0, 2.3, .9], 'GRIPA MÁS LEVE', VE, '#1d5e3a', 1.55, .36); },
    update(lt, c) {
      const t = tw(lt), ts = .75, ta = c.w('abrazaban') - .2, tl = c.w('leves.') - .2;
      this.pi.update(t);
      const k = ease(cl((t - ta) / .45)); abrazo(this.p, this.ab, k, t, -.42, .38, .1);
      A.parpadea(this.p, t, 2.3); A.parpadea(this.ab, t, .6); respira(this.ab, t, .02, 1); this.p.position.y = .02;
      this.es.scale.setScalar(.55); this.es.update(t, ts); if (t > ts) c.ev('pop', ts, .25);
      this.p.boca(t < ta ? 'abierta' : 'feliz'); this.ab.boca('feliz'); A.preocupa(this.p, t < ta ? .4 : 0);
      this.co.update(t, ta + .35);
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tl) c.ev('ding', tl, .35);
      cam([0, 1.2, lerp(10.0, 9.7, ease(cl(lt / 3.7)))], [0, 1.15, 0], 34);
      rotulo('Más abrazos,', 'gripas más leves', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿abrazo largo o rapidito? El reloj marca las doce: ¡Feliz Navidad! ----------
  escena('remate', {
    setup() { sala({ sinVentana: true });
      this.pi = PM.pinoNavidad([1.15, .02, -.9], { s: .95 });
      this.rj = reloj([0, 2.12, -2.5]);
      this.p = prota([-.05, .02, .4], .72, { mira: 0 });
      this.ls = [[0, 'ABRAZO\nLARGO', ROSA, '#a3204e'], [1, 'ABRAZO\nRAPIDITO', AZ, '#1f4fbf']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; });
      this.cf = PM.confeti({ n: 22, y0: .2, y1: 2.6, colores: [0xffc83d, 0xe8283c, 0x2e8b57, 0xffffff, 0xffd23d] }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('largo') - .25, tb = c.w('rapidito?') - .25, tn = c.w('¡Feliz') - .1;
      this.pi.update(t);
      this.rj.hora(lerp(11.92, 12, ease(cl((t - tn + .5) / .5)))); if (t > tn) c.ev('ding', tn, .5);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, kk = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, kk) + Math.sin(t * 5 + i) * .04 * kk; h.rotation.z = -br.rotation.z - s * .36 * kk; h.visible = kk > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * kk + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta && t < tn ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta && t < tn ? .5 : 0);
      this.p.boca(t > tn ? 'abierta' : t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4 || t > tn) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      this.cf.lluvia(t, t > tn ? ease(cl((t - tn) / .3)) : 0);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.9)))], [0, 1.15, 0], 34);
      rotulo(t > tn - .1 ? '¡Feliz Navidad!' : '¿Largo o rapidito?', t > tn - .1 ? 'Navidad Cósmica' : 'tu abrazo de las doce', t > tn - .1 ? lt - tn + .1 : lt - .05, RY);
    }
  });
  P.cierre();
}
