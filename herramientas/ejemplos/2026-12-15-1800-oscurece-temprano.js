// Short 15-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 17: ¿por qué en diciembre oscurece tan temprano?
// El eje de la Tierra está inclinado (~23.5°); en diciembre el hemisferio norte apunta lejos del Sol: menos horas de luz.
// Mito: no es por la distancia; a principios de enero (perihelio) estamos más cerca del Sol.
// Fuentes: UnoTV, OpenStax Astronomy §4.2, Popular Science, EarthSky. Pieza nueva: PM.tierraEje.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-15-1800-oscurece-temprano.json OUT ../ejemplos/2026-12-15-1800-oscurece-temprano.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, ESP = 0x232a63, NOCHE = 0x27306e;
  const amb = c => ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
  const espacio = () => { amb(ESP); const n = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.7, sol: 1.4, radio: 6 }); return n; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  const QUIEN = { logo: true, boca: 'feliz', mira: 1, escala: .72 };
  const SOL = (pos, r) => PM.astro(pos, r, 0xffd23d, { rayos: true, expr: 'feliz' });

  // calle navideña de noche (PM.nocheCalle) + serie de foquitos en las casas
  const calleNoche = () => { amb(NOCHE); const n = PM.nocheCalle({ estrellas: 26 });
    const se = PM.serieLuces([0, .95, -2.0], { largo: 3.4, fase: 1 }); luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.3, radio: 6 });
    const cp = PM.copos({ n: 12, x0: -1.6, x1: 1.6, y0: .2, y1: 3.3, z: -1.2 }); return { n, se, cp }; };

  // ---------- 1 · gancho: sale a las seis… y el cielo se pone oscuro de golpe ----------
  escena('gancho', {
    setup() { const c = calleNoche(); this.n = c.n; this.se = c.se; this.cp = c.cp;
      // atardecer que tapa el cielo de noche y se esconde detrás de las casas
      this.at = group([0, 3, -3.55]); const bp = (h, y, col, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(30, h), new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false })); m.position.set(0, y, z); this.at.add(m); (this.mats ??= []).push(m.material); };
      bp(6, 0, 0xffb27a, 0); bp(1.4, -2.3, 0xffd59a, .01); bp(2.2, 2.0, 0x9fc8f0, .01); bp(.8, .6, 0xffc48f, .012);
      this.sol = group([.85, 1.9, -3.5]); PM.pz(F.circ(.3), 0xffc83d, [0, 0, 0], this.sol, { tinta: .014, papel: .05 });
      this.pos = group([-1.05, 0, -.6]); PM.pz(F.rect(.06, 1.35, .02), 0x4a4f6a, [0, .67, 0], this.pos, { tinta: .012, papel: .04 });
      this.rel = P.relojPapel([0, 1.55, .05], { r: .3, color: 0xff6b5b, h: 5.6 }, this.pos);
      this.p = sinSombra(PM.chibi([-.1, .02, .55], QUIEN)); sinSombra(this.pos); },
    update(lt, c) {
      const t = tw(lt), tos = c.w('oscuro') - .15, tse = c.w('seis') - .1;
      this.n.update(t); this.cp.update(t); A.parpadea(this.p, t + 1.2, .25);
      const kn = ease(cl((t - tos) / .45)); this.at.position.y = lerp(3, 2.2, kn); this.mats.forEach(m => { m.opacity = 1 - kn; }); this.at.visible = kn < .99; this.sol.position.y = lerp(1.9, -.4, ease(cl((t - tos + .5) / .7)));
      this.rel.hora(lerp(5.6, 6.0, ease(cl((t - .2) / Math.max(.3, tse - .2)))));
      this.rel.scale.setScalar(t > tse ? 1 + .12 * Math.max(0, Math.sin((t - tse) * 9)) * Math.max(0, 1 - (t - tse) * 2) : 1);
      this.se.update(t, t > tos + .35 ? 1 : 0);
      // camina hacia el centro y se detiene
      const kw = ease(cl(t / 1.1)); this.p.position.x = lerp(-1.25, -.1, kw); const pasos = kw < 1 ? Math.sin(t * 11) : 0;
      this.p.piernas.forEach((pi, i) => { pi.rotation.z = pi.r0 + (i ? -1 : 1) * .25 * pasos; }); this.p.position.y = .02 + (kw < 1 ? Math.abs(Math.sin(t * 11)) * .04 : Math.abs(Math.sin(t * 2.6)) * .02);
      const ku = ease(cl((t - tos) / .3)); A.preocupa(this.p, ku); A.ladea(this.p, .25 * ku, 1);
      brazo(this.p, 0, t > tos ? 1.2 + .1 * Math.sin(t * 5) : .2 + .25 * pasos, t); brazo(this.p, 1, t > tos ? 1.2 + .1 * Math.sin(t * 5 + 1) : .2 - .25 * pasos, t, 1);
      this.p.boca(t > tos ? 'abierta' : 'feliz'); if (t < tos) habla(this.p, t);
      if (t > tos) c.ev('whoosh', tos, .5); if (t > tos + .35) c.ev('ding', tos + .35, .5); if (t > tse) c.ev('pop', tse, .4);
      CAM(lt, .4);
      if (t > tse) etiqueta('¡6 PM Y YA ES DE NOCHE!', [0, 2.5, 1.2], lt - tse, 40, '#ffd23d', true);
      rotulo('Navidad Cósmica', 'episodio 17', lt - .05, RY);
    }
  });

  // ---------- 2 · trompo: la Tierra está inclinada, como trompo chueco ----------
  escena('trompo', {
    setup() { this.n = espacio(); this.so = SOL([-1.15, 2.05, -.3], .34);
      this.ti = PM.tierraEje([.25, 1.15, 0], { r: .66, incl: 0, pin: false }); },
    update(lt, c) {
      const t = tw(lt), tin = c.w('inclinada,') - .15, ttr = c.w('trompo') - .1;
      this.n.update(t); A.parpadea(this.so, t + .3, .3); this.so.rayos.rotation.z = t * .4; this.so.scale.setScalar(pop(t, .02, .4));
      const ki = spring(cl((t - tin) / .5), 1.3, 6); this.ti.inclina(23.5 * Math.PI / 180 * ki);
      this.ti.update(t, 2.2); this.ti.scale.setScalar(pop(t, .05, .4));
      // bamboleo de trompo chueco desde "trompo"
      this.ti.rotation.z = t > ttr ? .07 * Math.sin((t - ttr) * 7) : 0;
      if (t > .05) c.ev('pop', .05, .4); if (t > tin) c.ev('whoosh', tin, .5); if (t > ttr) c.ev('pop', ttr, .4);
      CAM(lt, .3);
      if (t > ttr) etiqueta('TROMPO CHUECO', [.25, 2.5, 1.2], lt - ttr, 48, '#ffd23d', true);
      else if (t > tin) etiqueta('¡INCLINADA!', [.25, 2.5, 1.2], lt - tin, 50, '#ffffff', true);
      rotulo('La Tierra va chueca', 'como trompo', lt - .05, RY);
    }
  });

  // ---------- 3 · ladito: en diciembre el norte apunta lejos del Sol; México tiene más noche que día ----------
  escena('ladito', {
    setup() { this.n = espacio(); this.so = SOL([-1.5, 1.35, -.3], .5);
      this.ti = PM.tierraEje([.42, 1.25, 0], { r: .74, pinLon: -.55 });
      this.rs = [0, 1, 2, 3].map(i => sinSombra(PM.det(F.rect(.34, .035, .015), 0xffe680, [0, 0, .3], null)));
      this.fl = group([0, 0, .2], this.ti.T); PM.pz(F.rect(.05, .3, .02), 0xff5b5b, [0, 0, 0], this.fl, { tinta: .01, papel: .03 });
      PM.pz(F.poly([[-.1, .14], [.1, .14], [0, .3]]), 0xff5b5b, [0, 0, 0], this.fl, { tinta: .01, papel: .03 }); this.fl.position.y = .74 * 1.55; },
    update(lt, c) {
      const t = tw(lt), tmi = c.w('mitad') - .15, tmu = c.w('mundo') - .1, tle = c.w('lejos') - .1, tme = c.w('menos') - .15, tlu = c.w('luz.') - .1;
      this.n.update(t); A.parpadea(this.so, t + .8, .3); this.so.rayos.rotation.z = t * .4;
      this.ti.update(t, .14); this.ti.noche(ease(cl((t - tmi) / .5))); this.ti.paralelo(ease(cl((t - tme) / .6)));
      this.ti.pin.scale.y = 1.5 * pop(t, tmu, .4); this.ti.pin.scale.x *= 1.5;
      // rayitos de sol que llegan de ladito
      this.rs.forEach((r, i) => { const u = ((t * .9 + i / 4) % 1); r.position.set(lerp(-1.0, -.35, u), 1.25 + (i - 1.5) * .32, .3); r.scale.x = Math.max(.001, Math.min(1, (1 - u) * 4)); });
      this.fl.scale.setScalar(pop(t, tle, .4)); this.fl.position.y = .74 * 1.55 + (t > tle ? .05 * Math.sin((t - tle) * 6) : 0);
      if (t > tmi) c.ev('whoosh', tmi, .5); if (t > tmu) c.ev('pop', tmu, .4); if (t > tle) c.ev('pop', tle, .4); if (t > tlu) c.ev('ding', tlu, .5);
      CAM(lt, .2);
      if (t > tlu) etiqueta('MENOS HORAS DE LUZ', [.1, 2.55, 1.2], lt - tlu, 40, '#ffd23d', true);
      else if (t > tle) etiqueta('LEJOS DEL SOL', [.55, 2.55, 1.2], lt - tle, 44, '#ff8a8a', true);
      else if (t > tmu) etiqueta('MÉXICO', [.2, 2.45, 1.2], lt - tmu, 48, '#ffffff', true);
      rotulo('En diciembre: menos', 'horas de luz', lt - .05, RY);
    }
  });

  // ---------- 4 · mito: no es la distancia; en enero estamos más CERCA del Sol ----------
  escena('mito', {
    setup() { this.n = espacio(); this.cx = .25; this.cy = 1.2; this.rx = 1.1; this.ry = .95; this.fc = Math.sqrt(this.rx ** 2 - this.ry ** 2);
      this.so = SOL([this.cx - this.fc, this.cy, -.3], .26);
      this.pts = Array.from({ length: 34 }, (_, i) => { const a = i / 34 * Math.PI * 2; return sinSombra(PM.det(F.circ(.022), 0x8fd3ff, [this.cx + Math.cos(a) * this.rx, this.cy + Math.sin(a) * this.ry, -.3], null)); });
      this.ti = PM.tierraEje([0, 0, .2], { r: .15, pin: false, vertical: false });
      this.le = PM.letrero([-.55, .55, .5], 'ENERO: MÁS CERCA', { w: 1.5, h: .42, hilos: false, color: 0xffffff, borde: 0xffc83d, tinta: '#b07a00' });
      this.tx = sinSombra(PM.marca([1.0, 2.48, .9], false, .5)); sinSombra(this.le); sinSombra(this.ti);
      this.p = sinSombra(PM.chibi([1.0, -.35, .6], { ...QUIEN, escala: .5, mira: -1 })); },
    update(lt, c) {
      const t = tw(lt), tdi = c.w('distancia:') - .15, ten = c.w('enero') - .15, tce = c.w('cerca') - .1;
      this.n.update(t); A.parpadea(this.so, t + .5, .3); this.so.rayos.rotation.z = t * .4; A.parpadea(this.p, t + 1.4, .35); respira(this.p, t, -.35);
      // la Tierra recorre la órbita y llega al punto más cercano (izquierda) en "cerca"
      const a = lerp(Math.PI * .25, Math.PI, ease(cl((t - .1) / Math.max(.5, tce - .1)))) + Math.max(0, t - tce - .4) * .25;
      this.ti.position.set(this.cx + Math.cos(a) * this.rx, this.cy + Math.sin(a) * this.ry, .2); this.ti.update(t, 2);
      this.tx.scale.setScalar(t < ten ? pop(t, tdi, .35) * .5 / .5 : Math.max(.001, 1 - (t - ten) / .25)); this.tx.rotation.z = .1 * Math.sin(t * 4);
      this.le.scale.setScalar(pop(t, ten, .4)); this.le.rotation.z = .04 * Math.sin(t * 3);
      const ks = ease(cl((t - tce) / .3)); this.p.boca(t > tce ? 'abierta' : 'feliz'); if (t < tce) habla(this.p, t);
      A.ladea(this.p, .2 * ks * Math.sin(t * 4), -1); brazo(this.p, 0, t > tce ? 1.5 + .12 * Math.sin(t * 6) : .25, t); brazo(this.p, 1, t > tce ? 1.5 + .12 * Math.sin(t * 6 + 1) : .3, t, 1);
      if (t > tdi) c.ev('pop', tdi, .4); if (t > ten) c.ev('pop', ten, .4); if (t > tce) c.ev('ding', tce, .5);
      CAM(lt, .2);
      if (t > tdi && t < ten) etiqueta('¿LA DISTANCIA?', [.0, 2.48, 1.2], lt - tdi, 46, '#ffffff', true);
      rotulo('Mito: no es', 'por la distancia', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿flojera o navideño? ----------
  escena('remate', {
    setup() { const c = calleNoche(); this.n = c.n; this.se = c.se; this.cp = c.cp;
      this.p = sinSombra(PM.chibi([-.05, .02, .45], { ...QUIEN, escala: .78, mira: 0 }));
      this.go = PM.gorro([0, 0, .05], 0xe8283c, {}, this.p.head);
      this.ls = [[0, 'FLOJERA', 0x7b5cff, '#4a35b0'], [1, 'NAVIDEÑO', 0x2e8b57, '#1d6b3f']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.25, .02], tx, { w: 1.25, h: .58, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); sinSombra(this.p); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('flojera') - .2, tb = c.w('navideño?') - .2;
      this.n.update(t); this.cp.update(t); this.se.update(t, 1); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      this.go.visible = t > tb; this.go.scale.setScalar(pop(t, tb, .35));
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Flojera', 'o navideño?', lt - .05, RY);
    }
  });
  P.cierre();
}
