// Short 8-dic 13:30 · CARTULINA CHIBI: ¿por qué el hielo casero sale blanco por dentro?
// El agua de la llave trae aire disuelto; en la charola el cubo se congela de afuera hacia adentro y empuja el aire al centro, donde queda
// atrapado en burbujitas que dispersan la luz (lo blanco). El hielo de bolsa se congela despacio y en una dirección: el aire escapa y sale transparente.
// Fuentes: HowStuffWorks, Purdue Engineering (MSE), America's Test Kitchen.
// Pieza nueva: PM.hieloNube(pos, o, padre) con g.update(t, {congela, nube}) y PM.burbujaAire(pos, o, padre).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-08-1330-hielo-blanco.json OUT ../ejemplos/2026-12-08-1330-hielo-blanco.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, AGUA = 0x8fd3ff;
  const casa = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const bailan = (bs, t, f0 = 0) => bs.forEach((b, i) => A.parpadea(b, t + f0 + i * .7, i * .37));

  // ---------- 1 · gancho: sacas un hielo del congelador… ¡y está blanco por dentro! ----------
  escena('gancho', {
    setup() { casa();
      this.r = PM.refri([-.8, -.25, -.35], { w: 1.3, h: 2.6 }); this.r.abre(1);
      this.h = PM.hieloNube([-.05, 1.45, 1.2], { s: 1.1, n: 12 }); this.h.update(0, { congela: 1, nube: 0 });
      this.q = PM.pregunta([.62, 2.2, 1.2], 1.0);
      this.p = PM.chibi([.88, .02, .45], { logo: true, boca: 'feliz', mira: -1, escala: .7 }); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('blanco') - .1, td = c.w('dentro?') - .1;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t); this.r.frio(t, .7);
      this.h.scale.setScalar(pop(t, 0, .4)); this.h.rotation.z = Math.sin(t * 2.2) * .05; this.h.position.y = 1.45 + Math.sin(t * 2.6) * .03;
      const kn = ease(cl((t - tb) / .4)); this.h.update(t, { congela: 1, nube: kn });
      bailan(this.h.burbs, t);
      this.q.scale.setScalar(pop(t, td, .35)); this.q.rotation.z = Math.sin(t * 4) * .12;
      A.preocupa(this.p, t > tb ? .45 : 0); this.p.boca(t > tb ? 'abierta' : 'feliz'); if (t < tb) habla(this.p, t);
      A.ladea(this.p, t > td ? .3 : 0, -1);
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? -1 : 1) * .9 * ease(cl((t - tb) / .3)); });
      c.ev('whoosh', .05, .4); if (t > tb) c.ev('pop', tb, .5); if (t > td) c.ev('ding', td, .5);
      CAM(lt, .5, -.1);
      if (t > tb) etiqueta('¿BLANCO?', [-.05, 2.5, 1.2], lt - tb, 60, '#ffffff', true);
      rotulo('¿Por qué tu hielo', 'sale blanco por dentro?', lt - .05, RY);
    }
  });

  // ---------- 2 · el agua de la llave trae aire disuelto que no ves ----------
  escena('aire', {
    setup() { casa();
      this.v = group([-.82, .05, .5]); this.v.scale.setScalar(1.75);
      this.va = PM.vasoHielos([0, 0, 0], { liquido: AGUA, n: 0 }, this.v);
      this.lu = PM.lupa([.42, 1.5, .6], .72, { fondo: 0xb7e2ff });
      this.bs = [[-.3, .25, 1.15], [.22, .32, .95], [-.05, -.05, 1.3], [.32, -.28, 1], [-.32, -.32, .9]].map(([x, y, k], i) => { const b = PM.burbujaAire([x, y, .02 + i * .003], { r: .1 * k }, this.lu.dentro); b.f = i * 1.1; return b; }); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('llave') - .15, ta = c.w('aire') - .15, tv = c.w('ves.') - .1;
      this.v.scale.setScalar(1.75 * pop(t, 0, .4));
      const kll = ease(cl(t / Math.max(.5, ta))); this.va.llena(.12 + .73 * kll); this.va.chorro(t, t < ta ? 1 : 1 - cl((t - ta) / .3), .5);
      this.lu.scale.setScalar(pop(t, ta - .25, .4)); this.lu.rotation.z = Math.sin(t * 1.6) * .03;
      this.bs.forEach((b, i) => { const t0 = ta + i * .14; b.scale.setScalar(pop(t, t0, .3)); b.position.y += 0;
        b.head.position.x = Math.sin(t * 2.4 + b.f) * .012; b.rotation.z = Math.sin(t * 3 + b.f) * .2; });
      bailan(this.bs, t, .4);
      if (t > tl) c.ev('whoosh', tl, .4); if (t > ta) c.ev('pop', ta, .5); if (t > tv) c.ev('ding', tv, .4);
      CAM(lt, .3);
      if (t < ta) { if (t > tl) etiqueta('AGUA DE LA LLAVE', [-.2, 2.55, .9], lt - tl, 42, '#ffffff', true); }
      else if (t < tv) etiqueta('AIRE DISUELTO', [0, 2.55, .9], lt - ta, 46, '#ffffff', true);
      else etiqueta('¡NO SE VE!', [0, 2.55, .9], lt - tv, 52, '#ffd23d', true);
      rotulo('El agua de la llave', 'trae aire escondido', lt - .05, RY);
    }
  });

  // ---------- 3 · se congela de afuera hacia adentro y empuja el aire al centro ----------
  escena('congela', {
    setup() { casa();
      this.h = PM.hieloNube([-.22, 1.32, .5], { s: 1.7, n: 14 });
      this.fl = [0, 1, 2, 3].map(i => { const f = PM.flechaAire([0, 0, .95], null, .55); f.a = i * Math.PI / 2; f.rotation.z = f.a + Math.PI; f.color(0x3d9bff); return f; });
      this.p = PM.chibi([1.12, .02, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .45 }); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('congela') - .1, ta = c.w('afuera') - .1, td = c.w('adentro') - .1, te = c.w('empuja') - .1, tc = c.w('centro.') - .1;
      this.h.scale.setScalar(pop(t, 0, .4)); this.h.rotation.z = Math.sin(t * 1.5) * .02;
      const k = ease(cl((t - ta) / Math.max(.5, tc + .3 - ta)));
      this.h.update(t, { congela: k, nube: 0 }); bailan(this.h.burbs, t, .2);
      this.fl.forEach(f => { const q = (t * 1.3 + f.a) % 1, r = .98 - .25 * q; const s = pop(t, ta, .3) * (1 - ease(cl((t - tc - .2) / .3)));
        f.scale.setScalar(Math.max(.001, .55 * s * Math.min(1, (1 - q) * 4))); f.position.set(-.22 + Math.cos(f.a) * r, 1.32 + Math.sin(f.a) * r, .95); });
      A.parpadea(this.p, t + .7, .5); respira(this.p, t);
      A.preocupa(this.p, t > te ? .4 : 0); this.p.boca(t > tc ? 'abierta' : 'feliz'); A.ladea(this.p, t > td && t < te ? .3 : 0, -1);
      if (t > tg) c.ev('crack', tg, .4); if (t > ta) c.ev('whoosh', ta, .5); if (t > te) c.ev('pop', te, .4); if (t > tc) c.ev('ding', tc, .5);
      CAM(lt, .3);
      if (t < ta) { if (t > tg) etiqueta('SE CONGELA…', [-.1, 2.55, .9], lt - tg, 46, '#ffffff', true); }
      else if (t < te) etiqueta(t > td ? '…HACIA ADENTRO' : 'DE AFUERA…', [-.1, 2.55, .9], lt - (t > td ? td : ta), 46, '#8fd3ff', true);
      else etiqueta(t > tc ? '¡AIRE AL CENTRO!' : 'EMPUJA EL AIRE', [-.1, 2.55, .9], lt - (t > tc ? tc : te), 46, '#ffd23d', true);
      rotulo('Se congela de afuera', 'hacia adentro', lt - .05, RY);
    }
  });

  // ---------- 4 · burbujitas atrapadas = lo blanco · el de bolsa se congela despacio y sale transparente ----------
  escena('burbujas', {
    setup() { casa();
      this.h = PM.hieloNube([-.22, 1.32, .5], { s: 1.7, n: 14 });
      this.B = group([.5, 1.3, .6]);
      this.cl = [[-.2, -.18, .2], [.21, -.13, .22], [0, .2, .24]].map(([x, y, z], i) => { const h = PM.hieloNube([x, y, z], { s: .42, claro: true }, this.B); h.rotation.z = (i - 1) * .2; return h; });
      this.bo = PM.bolsa([0, .02, -.08], 1.0, 1.0, this.B);
      this.rel = PM.despertador([1.15, 2.15, .9], .2);
      this.p = PM.chibi([1.15, .02, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .42 }); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('burbujitas') - .1, tt = c.w('atrapadas:') - .1, tw2 = c.w('blanco.') - .2, tb = c.w('bolsa') - .25,
        tds = c.w('despacio') - .1, ttr = c.w('transparente.') - .15;
      const kn = ease(cl((t - tw2) / .45)), kb = ease(cl((t - tb) / .45));
      this.h.update(t, { congela: 1, nube: kn }); bailan(this.h.burbs, t, .9);
      this.h.burbs.forEach((b, i) => { if (t > tq && t < tw2) b.position.x += Math.sin(t * 9 + i) * .01; });
      this.h.scale.setScalar(pop(t, 0, .35) * lerp(1, .62, kb)); this.h.position.set(lerp(-.22, -.78, kb), lerp(1.32, 1.4, kb), .5);
      this.h.rotation.z = Math.sin(t * 1.5) * .02;
      this.B.visible = kb > .01; this.B.scale.setScalar(pop(t, tb, .4)); this.B.rotation.z = Math.sin(t * 1.8) * .03;
      this.cl.forEach((h, i) => h.update(t + i, {}));
      this.rel.visible = t > tds; this.rel.scale.setScalar(pop(t, tds, .35)); this.rel.min.rotation.z = -(t - tds) * 1.2; this.rel.hor.rotation.z = -(t - tds) * .1;
      A.parpadea(this.p, t + .3, .5); respira(this.p, t);
      this.p.boca(t > tw2 && t < tb ? 'abierta' : 'feliz'); A.ladea(this.p, t > ttr ? .3 : 0, -1); if (t > tb && t < ttr) habla(this.p, t);
      if (t > tq) c.ev('pop', tq, .4); if (t > tw2) c.ev('whoosh', tw2, .5); if (t > tb) c.ev('pop', tb, .5); if (t > tds) c.ev('click', tds, .4); if (t > ttr) c.ev('ding', ttr, .5);
      CAM(lt, .3);
      if (t < tb) { if (t > tw2) etiqueta('= BLANCO', [-.22, 2.55, .9], lt - tw2, 60, '#ffffff', true); else if (t > tq) etiqueta('BURBUJITAS', [-.22, 2.55, .9], lt - tq, 50, '#8fd3ff', true); }
      else { etiqueta('CASERO', [-.78, .55, 1.0], lt - tb, 36, '#ffffff', true); etiqueta('DE BOLSA', [.5, .55, 1.0], lt - tb, 36, '#ffffff', true);
        if (t > ttr) etiqueta('¡TRANSPARENTE!', [0, 2.55, .9], lt - ttr, 46, '#8fd3ff', true); else if (t > tds) etiqueta('DESPACIO', [0, 2.55, .9], lt - tds, 46, '#ffd23d', true); }
      rotulo(t < tb ? 'Aire atrapado' : 'El de bolsa: despacio', t < tb ? '= hielo blanco' : 'y transparente', lt - (t < tb ? .05 : tb), RY);
    }
  });

  // ---------- 5 · remate A o B: ¿charolas o bolsa? ----------
  escena('remate', {
    setup() { casa(); this.p = PM.chibi([-.05, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'CHAROLAS', 0x3d9bff, '#2b5fd6'], [1, 'EN BOLSA', 0x2ec4a6, '#178a73']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('charolas') - .2, tb = c.w('bolsa?') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tu hielo es de', 'charola o de bolsa?', lt - .05, RY);
    }
  });
  P.cierre();
}
