// Short 2-dic 13:30 · CARTULINA CHIBI: ¿por qué al destapar los tamales se te empañan los lentes?
// Los lentes están más fríos que el vapor; al tocar el vidrio frío el vapor se condensa en gotitas diminutas (mini neblina).
// Truco: no tallarlos mojados (se rayan); esperar a que se calienten y se desempañan solos.
// Fuentes: USGS (Water condensing on chilled eye glasses), Correio Braziliense, Maldita Ciencia.
// Pieza nueva: PM.lentes(p) con g.empana(k).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-02-1330-lentes-empanados.json OUT ../ejemplos/2026-12-02-1330-lentes-empanados.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, AZ = 0x3d9bff;
  const cocina = (o) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  // tamalera: olla con tamales parados (hojas de maíz) que asoman cuando no tiene tapa
  const tamalera = (k, x, w = 1.0, o = {}) => { const ol = PM.ollaTapa([x, k.topY + .25, -1], { w, color: 0x8fa3b8, ...o }); const hh = w * .58;
    ol.tam = group([0, hh - .02, -.03], ol);
    [-.3, -.1, .1, .3].forEach((dx, i) => { const t = PM.pz(P.blob([[-.09, 0], [-.08, .2], [-.03, .3], [.03, .32], [.08, .22], [.09, 0]]), 0xe6cf7a, [dx * w, 0, -i * .004], ol.tam, { tinta: .012, papel: .03 });
      t.rotation.z = (i - 1.5) * .12; PM.det(F.rect(.012, .22, .003), 0xc9a94e, [0, .13, .014], t); });
    ol.tam.visible = false; return ol; };

  // ---------- 1 · gancho: destapa los tamales y ¡pum! lentes blancos ----------
  escena('gancho', {
    setup() { const k = cocina(); this.ol = tamalera(k, .55, 1.0); this.ol.tapa(1);
      this.ola = PM.olor([.45, k.topY + .95, -.6], 0xffffff);
      this.p = PM.chibi([-.62, .02, .35], { logo: true, boca: 'feliz', mira: 1, escala: .8 }); this.le = PM.lentes(this.p); },
    update(lt, c) {
      const t = tw(lt), td = c.w('destapar') - .05, te = c.w('empañan') - .25;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t); this.ol.fuego(1, t);
      // la tapa sube y se hace a un lado; salen tamales y una nube de vapor
      const kt = ease(cl((t - td) / .45)); this.ol.tapa(1 - kt); this.ol.tapaG.position.x += 1.6 * ease(cl((t - td - .4) / .35)); this.ol.tam.visible = kt > .55;
      this.ol.vapor(t, kt); this.ola.update(t, kt, -.55);
      const ke = ease(cl((t - te) / .25)); this.le.empana(ke, t);
      // brazo derecho levanta la tapa; con lentes blancos: brazos al aire y tambaleo de "no veo"
      const kb = Math.sin(cl((t - td + .2) / .7) * Math.PI) * (1 - ke);
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 1.5, kb) + lerp(0, 1.9, ke) + Math.sin(t * 7) * .12 * ke;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .15 - lerp(0, 1.9, ke) - Math.sin(t * 7 + 1) * .12 * ke;
      this.p.position.x = -.62 + Math.sin((t - te) * 5) * .06 * ke; A.ladea(this.p, ke * .3 * Math.sin(t * 4), 1);
      A.preocupa(this.p, ke); this.p.boca(t > te ? 'abierta' : 'feliz'); if (t < te) habla(this.p, t);
      c.ev('whoosh', td, .4); if (t > te) c.ev('pop', te, .5);
      CAM(lt, .4, .0);
      if (t > te) etiqueta('¡NO VEO!', [-.62, 2.5, .9], lt - te, 54, '#ffffff', true);
      rotulo('¿Por qué se empañan', 'los lentes?', lt - .05, RY);
    }
  });

  // ---------- 2 · tus lentes están más fríos que el vapor calientito ----------
  escena('frios', {
    setup() { const k = cocina(); this.ol = tamalera(k, .85, 1.0, { tapa: 'no' }); this.ol.tam.visible = true;
      this.ola = PM.olor([.75, k.topY + .95, -.6], 0xffffff);
      this.p = PM.chibi([-.55, .02, .6], { logo: true, boca: 'feliz', mira: 1, escala: 1.0 }); this.le = PM.lentes(this.p);
      this.cp = [-1, 1].map(sx => { const s = PM.pz(F.estrella(6, .09, .045), 0xdff3ff, [-.55 + sx * .55, 1.95, 1.0], null, { tinta: .012, papel: .03 }); return sinSombra(s); });
      this.tf = sinSombra(PM.termometro([-1.22, .5, 1.0], { h: .9, color: AZ, copo: true })); this.tc = sinSombra(PM.termometro([1.3, .5, 1.0], { h: .9, color: 0xff4d5e })); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('lentes') - .1, tf = c.w('fríos') - .1, tv = c.w('vapor') - .1, to = c.w('olla.') - .2;
      A.parpadea(this.p, t + .6, .5); respira(this.p, t); habla(this.p, t); this.ol.fuego(1, t); this.ol.vapor(t, 1); this.ola.update(t, 1, -.6);
      this.le.empana(.6 * ease(cl((t - to) / .5)), t);
      this.cp.forEach((s, i) => { s.scale.setScalar(pop(t, tf + i * .1, .3)); s.rotation.z = t * 1.2 + i; });
      this.tf.scale.setScalar(pop(t, tf, .35)); this.tf.nivel?.(.18); this.tc.scale.setScalar(pop(t, tv, .35)); this.tc.nivel?.(lerp(.2, .92, ease(cl((t - tv - .1) / .6))));
      // señala sus lentes y luego la olla
      const kl = ease(cl((t - tl) / .3)), kv = ease(cl((t - tv) / .3));
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.15, 2.6, kl * (1 - kv)) - .15 * kv;
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 1.5, kv) + Math.sin(t * 5) * .05 * kv;
      A.ladea(this.p, .2 * kv, -1); this.p.boca(t > to + .2 ? 'apretada' : 'abierta');
      if (t > tf) c.ev('ding', tf, .5); if (t > tv) c.ev('whoosh', tv, .5); if (t > to) c.ev('pop', to, .4);
      CAM(lt, .3);
      if (t > tf) etiqueta('FRÍOS', [-.55, 2.5, 1.1], lt - tf, 52, '#8fd3ff', true);
      if (t > tv) etiqueta('CALIENTITO', [.82, 2.5, 1.1], lt - tv, 44, '#ff6b5b', true);
      rotulo('Lentes fríos vs.', 'vapor calientito', lt - .05, RY);
    }
  });

  // ---------- 3 · al tocar el vidrio frío, el vapor se vuelve gotitas: mini neblina ----------
  escena('neblina', {
    setup() { cocina({ ventana: false });
      this.lu = PM.lupa([-.05, 1.25, .5], .98, { fondo: 0xfff4e4 });
      // vidrio del lente visto de lado (placa azul fría a la izquierda)
      this.vi = group([-.5, 0, .02], this.lu.dentro);
      PM.pz(F.rect(.26, 1.4, .02), 0xcfeaff, [0, 0, 0], this.vi, { tinta: .014, papel: .03 }); PM.det(F.rect(.04, 1.2, .003), 0xffffff, [-.04, 0, .016], this.vi);
      const mN = new THREE.MeshBasicMaterial({ color: 0xe8eff4, transparent: true, opacity: 0, depthWrite: false }); this.mN = mN;
      this.nb = new THREE.Mesh(new THREE.PlaneGeometry(.34, 1.42), mN); this.nb.position.set(.13, 0, .018); this.vi.add(this.nb);
      // bolitas de vapor (gas caliente) que vuelan y se pegan como gotitas
      let sm = 7; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.bs = Array.from({ length: 16 }, (_, i) => { const b = PM.pz(F.circ(.06), AZ, [0, 0, .05], this.lu.dentro, { tinta: .008, papel: false });
        b.rayas = PM.det(P.tubo([[.06, 0], [.16, 0]], .012, .012), 0xff8a5b, [0, 0, -.01], b);
        b.x0 = .1 + rnd() * .65; b.y0 = (rnd() - .5) * 1.1; b.f = rnd() * 6; b.th = i * .085 + rnd() * .1; b.gy = (i / 15 - .5) * 1.2 + (rnd() - .5) * .05; b.gx = -.37 + rnd() * .04; return b; });
      this.p = PM.chibi([1.1, .02, 1.0], { logo: true, boca: 'feliz', mira: -1, escala: .45 }); this.le = PM.lentes(this.p); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tocar') - .15, tf = c.w('frío,') - .15, tv = c.w('vuelve') - .1, tg = c.w('gotitas') - .1, tn = c.w('neblina.') - .2;
      this.lu.scale.setScalar(pop(t, 0, .4)); this.lu.rotation.z = Math.sin(t * 1.6) * .02;
      this.bs.forEach((b, i) => { const t0 = tf + b.th * 1.2, k = ease(cl((t - t0) / .45));
        const fx = b.x0 + Math.sin(t * 5 + b.f) * .1, fy = b.y0 + Math.cos(t * 4.3 + b.f) * .12;
        b.position.set(lerp(fx, b.gx, k), lerp(fy, b.gy, k), .05); b.rayas.visible = k < .2; b.rayas.rotation.z = 0;
        const g = ease(cl((t - tv - i * .03) / .3)); b.scale.set(lerp(1, .55, g), lerp(1, .7, g), 1); });
      this.mN.opacity = .8 * ease(cl((t - tn) / .6));
      A.parpadea(this.p, t + 2.0, .2); respira(this.p, t); this.le.empana(.4 + .6 * ease(cl((t - tn) / .6)), t); A.ladea(this.p, .15 * Math.sin(t * 2), 1);
      this.p.boca(t > tn ? 'apretada' : 'feliz');
      if (t > tt) c.ev('whoosh', tt, .4); if (t > tv) c.ev('pop', tv, .4); if (t > tg) c.ev('pop', tg, .4); if (t > tn) c.ev('ding', tn, .5);
      CAM(lt, .3);
      if (t < tg) { if (t > tf) etiqueta('VIDRIO FRÍO', [-.55, 2.55, .9], lt - tf, 44, '#8fd3ff', true); }
      else if (t < tn) etiqueta('GOTITAS DIMINUTAS', [0, 2.55, .9], lt - tg, 42, '#ffffff', true);
      else etiqueta('¡MINI NEBLINA!', [0, 2.55, .9], lt - tn, 50, '#ffffff', true);
      rotulo('El vapor se vuelve', 'gotitas diminutas', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: no los talles mojados; espera y se desempañan solos ----------
  escena('truco', {
    setup() { cocina({ ventana: false });
      this.p = PM.chibi([0, -.45, .6], { logo: true, boca: 'feliz', mira: 0, escala: 1.15 }); this.le = PM.lentes(this.p);
      this.x = PM.marca([1.0, 1.75, 1.0], false, .9); this.ok = PM.marca([1.0, 1.75, 1.0], true, .9); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('talles') - .3, tr = c.w('rayan.') - .15, te = c.w('Espera') - .1, ts = c.w('solos.') - .15;
      A.parpadea(this.p, t + .9, .6); respira(this.p, t, -.45);
      this.le.empana(1 - ease(cl((t - te - .2) / Math.max(.5, ts - te - .2))), t);
      // la mano sube a tallar los lentes… ¡no! y luego espera tranquilo
      const ku = ease(cl((t - tn) / .3)) * (1 - ease(cl((t - tr - .1) / .3)));
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 3.0, ku) + Math.sin(t * 22) * .1 * ku; this.p.brazos[1].position.z = ku > .3 ? .16 : -.012;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .15 - Math.sin(t * 2.4) * .04 - lerp(0, 2.2, ease(cl((t - ts) / .3)));
      this.x.scale.setScalar(pop(t, tr, .3) * .9 * (1 - ease(cl((t - te) / .25)))); this.x.rotation.z = Math.sin(t * 5) * .08;
      this.ok.scale.setScalar(pop(t, ts + .1, .3) * .9);
      this.p.position.x = Math.sin(Math.max(0, t - te) * 6) * .02 * (t > te && t < ts ? 1 : 0);
      A.preocupa(this.p, t > tr && t < te ? .8 : t > te && t < ts ? .3 : 0); A.ladea(this.p, t > te && t < ts ? .12 : 0, 1);
      this.p.boca(t > ts ? 'feliz' : t > te ? 'apretada' : t > tr ? 'abierta' : 'apretada'); if (t < tn) habla(this.p, t);
      if (t > tn) c.ev('whoosh', tn, .4); if (t > tr) c.ev('crack', tr, .4); if (t > ts + .1) c.ev('ding', ts + .1, .5);
      CAM(lt, .5);
      if (t < te) { if (t > tn - .1) etiqueta('¡NO LOS TALLES!', [0, 2.55, 1.1], lt - tn + .1, 46, '#ff6b5b', true); }
      else if (t < ts) etiqueta('ESPERA TANTITO…', [0, 2.55, 1.1], lt - te, 44, '#ffffff', true);
      else etiqueta('¡SOLITOS!', [0, 2.55, 1.1], lt - ts, 52, '#7be08a', true);
      rotulo('Truco: no los talles,', 'espera tantito', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿te los quitas o te aguantas empañado? ----------
  escena('remate', {
    setup() { const k = cocina(); this.ol = tamalera(k, 1.05, .8, { tapa: 'no' }); this.ol.tam.visible = true;
      this.p = PM.chibi([-.05, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 }); this.le = PM.lentes(this.p);
      this.ls = [[0, 'ME LOS QUITO', 0x3d9bff, '#2b5fd6'], [1, 'ME AGUANTO', 0xffb22e, '#b8692e']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('quitas') - .2, tb = c.w('aguantas') - .2;
      this.ol.fuego(1, t); this.ol.vapor(t, .7); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      this.le.empana(.75 + .1 * Math.sin(t * 2), t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Y tú qué haces?', '¿te los quitas o aguantas?', lt - .05, RY);
    }
  });
  P.cierre();
}
