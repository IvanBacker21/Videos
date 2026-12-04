// Short 4-dic 13:30 · CARTULINA CHIBI: ¿por qué el refresco olvidado en el congelador revienta?
// El agua al congelarse no se encoge: crece casi una décima parte (≈ 9 %). Sus moléculas, unidas por puentes de hidrógeno, se acomodan en
// una red hexagonal tipo panal con huecos y ocupan más lugar; por eso el hielo es menos denso, flota, y los lagos se congelan por arriba.
// Fuentes: HyperPhysics (Georgia State), Iowa DNR, BBC Science Focus, UT Marine Science Institute.
// Pieza nueva: PM.panalHielo(pos, o, padre) con g.update(t, {orden, crece, huecos, puentes}).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-04-1330-hielo-revienta.json OUT ../ejemplos/2026-12-04-1330-hielo-revienta.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, AGUA = 0x8fd3ff, HIELO = 0xdff4ff;
  const casa = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // estallido de cartulina: destello, gotas de refresco y astillas de escarcha que salen volando. g.update(t, k 0..1 desde que revienta)
  const estallido = (pos, parent) => { const g = group(pos, parent); let sm = 3; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
    g.fl = PM.pz(F.estrella(10, .42, .2), 0xfff3a8, [0, 0, -.02], g, { tinta: .012, papel: false });
    g.ps = Array.from({ length: 18 }, (_, i) => { const hi = i % 2, s = hi ? PM.pz(F.estrella(4, .07, .025), 0xffffff, [0, 0, .04], g, { tinta: .008, papel: false })
      : PM.pz(F.gota(.16), 0x6e3418, [0, 0, .04], g, { tinta: .008, papel: false }); s.a = i / 18 * Math.PI * 2 + rnd() * .3; s.v = .55 + rnd() * .5; return s; });
    g.update = (t, k) => { g.visible = k > 0; if (!g.visible) return; const q = ease(cl(k));
      g.fl.scale.setScalar(Math.max(.001, spring(cl(k * 3), 1.6, 7) * (1 - cl((k - .35) / .4)))); g.fl.rotation.z = t * 2;
      g.ps.forEach(s => { s.position.set(Math.cos(s.a) * s.v * q, Math.sin(s.a) * s.v * q - .25 * q * q, .04); s.rotation.z = s.a - Math.PI / 2 + t * 3; s.scale.setScalar(Math.max(.001, 1 - cl((k - .7) / .3))); }); };
    g.update(0, 0); return g; };

  // ---------- 1 · gancho: el refresco olvidado en el congelador se infla y ¡revienta! ----------
  escena('gancho', {
    setup() { casa();
      this.r = PM.refri([.58, -.25, -.35], { w: 1.3, h: 2.6 }); this.r.abre(1);
      this.l = PM.botellaRefresco([0, 1.72, .08], { tipo: 'lata', h: .62, color: 0xff4d5e }, this.r.dentro);
      this.es = estallido([0, 2.03, .2], this.r.dentro); this.es.scale.setScalar(1.6);
      this.mn = group([0, 0, .03], this.r.dentro); for (const [x, y, k, r] of [[-.3, 2.2, .9, .4], [.32, 1.95, .7, -.6], [.05, 1.62, 1.1, 3.1], [-.38, 1.7, .55, 2.2]]) PM.det(F.gota(.22 * k), 0x6e3418, [x, y, 0], this.mn, r);
      for (const [x, y] of [[-.15, 2.0], [.2, 2.3], [.38, 1.7]]) PM.pz(F.estrella(4, .06, .022), 0xffffff, [x, y, .03], this.mn, { tinta: .008, papel: false });
      this.d = PM.despertador([-.42, 2.15, .7], .2);
      this.p = PM.chibi([-.85, .02, .45], { logo: true, boca: 'feliz', mira: 1, escala: .72 }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('olvidado') - .1, tr = c.w('revienta?') - .05;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t);
      this.r.frio(t, .7);
      // el reloj corre rapidísimo (pasan horas)
      this.d.min.rotation.z = -t * 9; this.d.hor.rotation.z = -t * .75; this.d.cuerpo.rotation.z = Math.sin(t * 30) * .05;
      const kb = ease(cl((t - tc) / Math.max(.3, tr - tc))), boom = t > tr;
      this.l.update(t, { agita: boom ? 0 : .15 * kb }); this.l.visible = !boom;
      this.l.in.scale.set(1 + .4 * kb + Math.sin(t * 40) * .03 * kb, 1 + .12 * kb, 1);
      this.es.update(t, boom ? (t - tr) / .7 : 0); this.mn.visible = boom; this.mn.scale.setScalar(pop(t, tr + .05, .3));
      const ks = ease(cl((t - tr) / .2));
      A.preocupa(this.p, .25 + .6 * Math.max(kb, ks)); this.p.boca(boom ? 'abierta' : kb > .3 ? 'apretada' : 'feliz');
      this.p.position.x = -.85 - .12 * ks; if (!boom) habla(this.p, t);
      this.p.brazos.forEach((b, i) => { b.rotation.z = b.r0 + (i ? -1 : 1) * 1.6 * ks; });
      c.ev('whoosh', .1, .4); if (t > tc) c.ev('click', tc, .4); if (boom) c.ev('impact', tr, .8);
      CAM(lt, .4, .1);
      if (boom) etiqueta('¡PUM!', [.5, 2.5, .9], lt - tr, 64, '#ff6b5b', true);
      else if (t > tc) etiqueta('SE INFLA…', [.5, 2.5, .9], lt - tc, 50, '#ffffff', true);
      rotulo('¿Por qué revienta', 'el refresco congelado?', lt - .05, RY);
    }
  });

  // ---------- 2 · el agua es rara: al congelarse no se encoge, CRECE casi una décima parte ----------
  escena('agua-rara', {
    setup() { casa();
      this.g = PM.astro([-.15, 1.25, .5], .5, AGUA, { forma: F.gota(1.5), expr: 'feliz' });
      const mc = this.g.cuerpo.children[0]; mc.material = mc.material.clone(); this.mc = mc;
      this.co = group([0, 0, .06], this.g); [[-.25, -.45], [.28, -.3], [-.05, -.62], [.2, .25]].forEach(([x, y]) => PM.pz(F.estrella(6, .07, .03), 0xffffff, [x, y, 0], this.co, { tinta: .008, papel: false }));
      this.x = PM.marca([-1.12, 1.95, 1.0], false, .55);
      this.fl = [-1, 1].map(s => { const f = PM.flechaAire([s * .78, 1.75, .9], null, .7); if (s < 0) f.rotation.z = Math.PI; f.color(0xff6b5b); return f; });
      this.p = PM.chibi([1.15, .02, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .45 }); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('rara:') - .15, tg = c.w('congelarse') - .1, tn = c.w('encoge,') - .2, tc = c.w('crece') - .1, td = c.w('décima') - .1;
      this.g.scale.setScalar(pop(t, 0, .4)); this.g.rotation.z = Math.sin(t * 2) * .04;
      A.parpadea(this.g, t + .6, .2); A.parpadea(this.p, t + 2.1, .4); respira(this.p, t);
      const kg = ease(cl((t - tg) / .5)); this.mc.material.color.setHex(AGUA).lerp(new THREE.Color(HIELO), kg);
      this.co.visible = kg > .05; this.co.scale.setScalar(Math.max(.001, kg));
      const kn = t > tn && t < tc ? Math.sin(cl((t - tn) / Math.max(.2, tc - tn)) * Math.PI) : 0;   // intenta encogerse… y no
      const kc = ease(cl((t - tc) / .5)), s = pop(t, 0, .4) * (1 - .1 * kn + .2 * kc + .02 * Math.sin(t * 6) * kc);
      this.g.scale.set(s, s, 1); this.g.position.y = 1.25 + .06 * kc;
      this.g.cara(t > tc ? 'abierta' : t > tr && t < tg ? 'duda' : 'feliz');
      this.x.scale.setScalar(pop(t, tn, .3) * .55 * (1 - ease(cl((t - tc) / .25)))); this.x.rotation.z = Math.sin(t * 4) * .08;
      this.fl.forEach((f, i) => { const k = pop(t, tc + .05, .35); f.scale.setScalar(Math.max(.001, k * .7)); f.position.x = (i ? 1 : -1) * (.72 + .12 * kc + .05 * Math.sin(t * 8)); });
      A.preocupa(this.p, t > tc ? .4 : 0); this.p.boca(t > tc ? 'abierta' : 'feliz'); A.ladea(this.p, t > tr && t < tg ? .3 : 0, -1);
      if (t > tr) c.ev('pop', tr, .4); if (t > tg) c.ev('crack', tg, .4); if (t > tn) c.ev('pop', tn, .4); if (t > tc) c.ev('whoosh', tc, .5); if (t > td) c.ev('ding', td, .5);
      CAM(lt, .3);
      if (t < tg) { if (t > tr) etiqueta('¡EL AGUA ES RARA!', [0, 2.55, .9], lt - tr, 42, '#ffffff', true); }
      else if (t < tc) etiqueta(t > tn ? '¿SE ENCOGE? NO' : 'AL CONGELARSE…', [0, 2.55, .9], lt - (t > tn ? tn : tg), 44, '#8fd3ff', true);
      else if (t < td) etiqueta('¡CRECE!', [0, 2.55, .9], lt - tc, 60, '#ff6b5b', true);
      else etiqueta('+ 1/10', [0, 2.55, .9], lt - td, 62, '#ffd23d', true);
      rotulo('Al congelarse el agua', 'crece, no se encoge', lt - .05, RY);
    }
  });

  // ---------- 3 · las moléculas se acomodan como un panal con huequitos y ocupan más lugar ----------
  escena('panal', {
    setup() { casa();
      this.lu = PM.lupa([-.05, 1.25, .5], .98, { fondo: 0xdff1fb }); this.ph = PM.panalHielo([0, 0, .01], { R: .74 }, this.lu.dentro);
      this.fl = [0, 1, 2, 3].map(i => { const f = PM.flechaAire([0, 0, .9], null, .55); f.a = Math.PI / 4 + i * Math.PI / 2; f.rotation.z = f.a; f.color(0xff6b5b); return f; });
      this.p = PM.chibi([1.12, .02, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .45 }); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('moléculas') - .15, ta = c.w('acomodan') - .1, tp = c.w('panal') - .1, th = c.w('huequitos,') - .1, to = c.w('ocupan') - .1;
      this.lu.scale.setScalar(pop(t, 0, .4)); this.lu.rotation.z = Math.sin(t * 1.6) * .02;
      const ko = ease(cl((t - ta) / .9)), kp = ease(cl((t - tp) / .35)), kh = ease(cl((t - th) / .35)), kc = ease(cl((t - to) / .6));
      this.ph.update(t, { orden: ko, puentes: kp, huecos: kh, crece: kc });
      this.fl.forEach(f => { const k = pop(t, to + .1, .35), r = 1.12 + .08 * kc + .04 * Math.sin(t * 8); f.scale.setScalar(Math.max(.001, k * .55)); f.position.set(-.05 + Math.cos(f.a) * r, 1.25 + Math.sin(f.a) * r, .9); });
      A.parpadea(this.p, t + .7, .5); respira(this.p, t);
      A.preocupa(this.p, t < ta && t > tm ? .3 : 0); this.p.boca(t > th ? 'abierta' : 'feliz'); A.ladea(this.p, t > tp && t < th ? .3 : 0, -1);
      if (t > tm) c.ev('pop', tm, .4); if (t > ta) c.ev('whoosh', ta, .5); if (t > tp) c.ev('click', tp, .4); if (t > th) c.ev('pop', th, .4); if (t > to) c.ev('ding', to, .5);
      CAM(lt, .3);
      if (t < ta) { if (t > tm) etiqueta('MOLÉCULAS DE AGUA', [0, 2.55, .9], lt - tm, 40, '#ffffff', true); }
      else if (t < th) { if (t > tp) etiqueta('¡UN PANAL!', [0, 2.55, .9], lt - tp, 54, '#ffd23d', true); }
      else if (t < to) etiqueta('HUEQUITOS', [0, 2.55, .9], lt - th, 54, '#ffffff', true);
      else etiqueta('¡MÁS LUGAR!', [0, 2.55, .9], lt - to, 54, '#ff6b5b', true);
      rotulo('Se acomodan como', 'un panal con huecos', lt - .05, RY);
    }
  });

  // ---------- 4 · por eso el hielo flota… y los lagos se congelan solo por arriba ----------
  escena('flota', {
    setup() { casa();
      this.v = group([-.3, .05, .5]); this.v.scale.setScalar(1.7);
      this.va = PM.vasoHielos([0, 0, 0], { liquido: 0x4f9bf0 }, this.v); this.va.llena(.85);
      this.p = PM.chibi([.95, .02, .7], { logo: true, boca: 'feliz', mira: -1, escala: .55 });
      // lago en corte (entra deslizándose como cartulina)
      const L = this.L = group([0, 0, .3]);
      PM.pz(F.rect(7, 9, .05), 0xbfe3f5, [0, 1.2, -.3], L, { tinta: false, papel: false });
      for (const [x, y] of [[-1.15, 2.3], [.9, 2.55]]) PM.det(F.nube(.45), 0xffffff, [x, y, -.25], L);
      PM.pz(F.rect(7, 3.6, .02), 0x9a6b45, [0, -.45, -.2], L, { tinta: .012, papel: false });
      PM.pz(F.rect(7, .12, .04), 0xffffff, [0, 1.36, -.18], L, { tinta: .01, papel: false });
      for (const x of [-1.35, 1.38]) { const pi = group([x, 1.42, -.15], L); PM.pz(F.rect(.08, .2, .02), 0x7a4a2a, [0, .1, 0], pi, { tinta: .01, papel: false });
        for (let k = 0; k < 3; k++) PM.pz(F.poly([[-.26 + k * .05, .18 + k * .2], [.26 - k * .05, .18 + k * .2], [0, .48 + k * .2]]), 0x2e9e5b, [0, 0, .01 + k * .01], pi, { tinta: .01, papel: false });
        PM.det(F.poly([[-.12, .78], [.12, .78], [0, .9]]), 0xffffff, [0, 0, .05], pi); }
      const bowl = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI; bowl.push([Math.cos(a) * 1.22, 1.32 - Math.sin(a) * 1.55]); }
      PM.pz(F.poly(bowl), 0x2f7de0, [0, 0, -.1], L, { tinta: .014, papel: false });
      PM.det(F.poly(bowl.map(([x, y]) => [x * .9, 1.32 - (1.32 - y) * .85])), 0x4f9bf0, [0, 0, -.085], L);
      this.hi = PM.pz(F.rect(2.5, .26, .06), HIELO, [0, 1.22, -.05], L, { tinta: .014, papel: false });
      for (const [x, r] of [[-.7, .3], [.35, -.4], [.85, .2]]) PM.det(F.rect(.3, .025, .01), 0x9fdcff, [x, .02, .02], this.hi, r);
      this.pe = [PM.pez([-.4, .7, 0], { escala: .4, gorrito: false }), PM.pez([.4, .15, 0], { escala: .35, gorrito: false, color: 0xffd640, aletas: 0xff8a3d })];
      this.pe.forEach(f => L.add(f)); this.pe[1].scale.x = -.35;
      this.q = PM.chibi([0, 1.36, .05], { logo: true, boca: 'feliz', mira: 0, escala: .4 }); L.remove(this.q); L.add(this.q); this.q.position.set(0, 1.36, .05);
      L.visible = false; },
    update(lt, c) {
      const t = tw(lt), th = c.w('hielo') - .1, tf = c.w('flota,') - .1, tl = c.w('lagos') - .2, ta = c.w('arriba.') - .15;
      // vaso con hielos que flotan
      this.v.scale.setScalar(1.7 * pop(t, 0, .4)); this.va.llena(.85 + .02 * Math.sin(t * 3));
      A.parpadea(this.p, t + 1.4, .3); respira(this.p, t);
      this.p.boca(t > tf ? 'abierta' : 'feliz'); A.ladea(this.p, t > tf ? .25 : 0, -1);
      // el lago entra deslizándose
      const kl = ease(cl((t - tl) / .35)); this.L.visible = kl > 0; this.L.position.x = lerp(4.2, 0, kl); this.v.visible = this.p.visible = kl < .6;
      this.pe.forEach((f, i) => { f.nada(t + i, 1); f.position.x = (i ? .4 : -.4) + Math.sin(t * .9 + i * 2) * .25; A.parpadea(f, t + i * 1.3, .2); });
      this.q.position.x = Math.sin(t * 1.4) * .55; this.q.rotation.z = -Math.cos(t * 1.4) * .12; A.parpadea(this.q, t + .4, .9);
      this.q.boca('feliz'); this.q.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? -1 : 1) * .9);
      if (t > th) c.ev('pop', th, .4); if (t > tf) c.ev('ding', tf, .5); if (t > tl) c.ev('whoosh', tl, .5); if (t > ta) c.ev('crack', ta, .4);
      CAM(lt, .3);
      if (t < tl) { if (t > tf) etiqueta('¡FLOTA!', [-.3, 2.55, .9], lt - tf, 60, '#ffffff', true); }
      else if (t < ta) etiqueta('LAGO', [0, 2.55, .9], lt - tl, 54, '#ffffff', true);
      else etiqueta('¡HIELO ARRIBA!', [0, 2.55, .9], lt - ta, 46, '#ffffff', true);
      rotulo('Por eso el hielo flota', 'y el lago, por arriba', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿al congelador o con hielo? ----------
  escena('remate', {
    setup() { casa(); this.p = PM.chibi([-.05, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'AL CONGELADOR', 0x3d9bff, '#2b5fd6'], [1, 'CON HIELO', 0x2ec4a6, '#178a73']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('congelador') - .2, tb = c.w('hielo?') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Cómo enfrías tu refresco?', '¿congelador o hielo?', lt - .05, RY);
    }
  });
  P.cierre();
}
