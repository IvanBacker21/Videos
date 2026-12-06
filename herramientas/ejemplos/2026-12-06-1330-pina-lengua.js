// Short 6-dic 13:30 · CARTULINA CHIBI: ¿por qué la piña te raspa la lengua?
// La piña trae bromelina, enzimas que cortan proteínas (proteasas); deshacen un poco la capa protectora de la boca y su acidez arde más.
// Por eso el jugo de piña ablanda la carne; asada o cocida ya no raspa porque el calor desactiva la enzima.
// Fuentes: Live Science, McGill Office for Science and Society, SBS Food.
// Piezas nuevas: PM.pina, PM.rebanadaPina, PM.enzima (tijerita chibi con g.corta / g.duerme), PM.cadena (cadenita de proteína).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-06-1330-pina-lengua.json OUT ../ejemplos/2026-12-06-1330-pina-lengua.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8;
  const casa = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // rayitas rojas de "raspado" junto a la boca de un chibi (k 0..1)
  const raspado = (p) => { const g = group([0, 0, .07], p.head);
    g.rs = [[.27, -.3, .3], [.4, -.16, 0], [-.3, -.28, -.3]].map(([x, y, a], i) => { const r = PM.pz(F.estrella(4, .1, .035), i & 1 ? 0xffa53d : 0xff4d4d, [x, y, 0], g, { tinta: .008, papel: false }); r.rotation.z = a; return r; });
    g.update = (t, k) => g.rs.forEach((r, i) => { r.visible = k > .02; r.scale.setScalar(Math.max(.001, k * (.85 + .25 * Math.sin(t * 16 + i)))); }); g.update(0, 0); return g; };
  // gotitas que caen (jugo o ácido): g.update(t, on, y0, y1)
  const gotas = (x0, x1, color, n = 5, z = .9) => { const g = group([0, 0, z]); g.gs = Array.from({ length: n }, (_, i) => { const d = PM.pz(F.gota(.16), color, [0, 0, 0], g, { tinta: .01, papel: .03 }); d.x = x0 + (x1 - x0) * (i / Math.max(1, n - 1)); d.f = (i * .37) % 1; return d; });
    g.update = (t, on, y0, y1) => g.gs.forEach(d => { const q = (t * 1.3 + d.f) % 1; d.visible = on > 0; d.position.set(d.x, lerp(y0, y1, q), 0); d.scale.setScalar(Math.max(.001, on * Math.min(1, (1 - q) * 4))); }); g.update(0, 0, 0, 0); return g; };
  // chispitas de ardor (estrellitas naranjas que titilan)
  const chispas = (pts, z = .95) => { const g = group([0, 0, z]); g.cs = pts.map(([x, y], i) => { const s = PM.pz(F.estrella(5, .1, .045), i & 1 ? 0xff8a3d : 0xffd23d, [x, y, 0], g, { tinta: .01, papel: false }); s.f = i * 1.3; return s; });
    g.update = (t, k) => g.cs.forEach(s => { s.visible = k > .02; s.scale.setScalar(Math.max(.001, k * (.6 + .5 * Math.abs(Math.sin(t * 9 + s.f))))); s.rotation.z = t * 3 + s.f; }); g.update(0, 0); return g; };
  // brazo con algo en la mano hacia la boca (k 0..1)
  const aBoca = (p, k, t = 0) => { const b = p.brazos[1]; b.rotation.z = b.r0 + 2.75 * k + Math.sin(t * 5) * .03 * k; };

  // ---------- 1 · gancho: muerde la piña… ¡y le raspa la lengua! ----------
  escena('gancho', {
    setup() { casa();
      this.pi = PM.pina([.72, .95, -1.0], { r: .3, expr: 'feliz' });
      this.p = PM.chibi([-.2, .02, .4], { logo: true, boca: 'feliz', mira: 1, escala: .8 });
      this.rb = PM.rebanadaPina([0, -.58, .14], .85, this.p.brazos[1]); this.rs = raspado(this.p); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('piña') - .1, tr = c.w('raspa') - .12, tl = c.w('lengua?') - .1;
      this.pi.update(t); A.parpadea(this.pi, t + .6, .3); A.ladea(this.pi, .25 + .1 * Math.sin(t * 3), -1);
      A.parpadea(this.p, t + 1.1, .3); respira(this.p, t);
      const ku = ease(cl(t / .45)) * (1 - ease(cl((t - tr - .15) / .35)));
      aBoca(this.p, ku, t); this.rb.muerde(ease(cl((t - tp) / .4)));
      const ar = t > tr; this.p.boca(ar ? 'lengua' : (t > tp ? 'apretada' : 'feliz')); A.preocupa(this.p, ar ? .85 : 0);
      this.rs.update(t, ar ? ease(cl((t - tr) / .2)) : 0); if (ar) A.tiembla(this.p, t, .6, -.2);
      if (t > tp) c.ev('pop', tp, .4); if (ar) c.ev('whoosh', tr, .4); if (t > tl) c.ev('pop', tl, .4);
      cam([-.1, 1.5, lerp(8.6, 7.6, ease(cl(lt / 2.4)))], [-.1, 1.45, 0], 34);
      if (ar) etiqueta('¡RASPA!', [.45, 2.45, .9], lt - tr, 64, '#ff6b5b', true);
      rotulo('¿Por qué la piña te', 'raspa la lengua?', lt - .05, RY);
    }
  });

  // ---------- 2 · trae bromelina, una enzima que corta proteínas ----------
  escena('enzima', {
    setup() { casa();
      this.pi = PM.pina([-.98, .02, .9], { r: .4, expr: 'feliz' });
      this.lu = PM.lupa([.32, 1.42, .5], .8, { fondo: 0xffe88a });
      this.ca = [[.28, 0], [-.3, 2]].map(([y, f]) => { const k = PM.cadena([.05, y, .02], { n: 7, sep: .15, r: .065 }, this.lu.dentro); k.f = f; return k; });
      this.en = [[.28, 0], [-.3, .35]].map(([y, d]) => { const e = PM.enzima([0, y, .08], { s: .8 }, this.lu.dentro); e.y0 = y; e.d = d; return e; }); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('bromelina') - .15, te = c.w('enzima') - .1, tc = c.w('corta') - .1, tpr = c.w('proteínas.') - .1;
      this.pi.update(t, t > tb && t < te ? 1 : 0); A.parpadea(this.pi, t + .4, .3); this.pi.cara(t > tb ? 'abierta' : 'feliz'); A.ladea(this.pi, t > te ? .3 : 0, 1);
      this.lu.scale.setScalar(pop(t, tb - .1, .4)); this.lu.rotation.z = Math.sin(t * 1.6) * .02;
      this.en.forEach((e, i) => { const ki = ease(cl((t - te - e.d * .5) / .45)), kc = cl((t - tc - e.d) / .25);
        e.position.set(lerp(-.62, -.33, ki), e.y0 + Math.abs(Math.sin(t * 7 + i)) * .03, .08); e.scale.setScalar(.8 * Math.max(.001, ki));
        e.corta(kc > 0 ? Math.min(1, kc * 2) * (1 - cl((t - tc - e.d - .35) / .3) * .6) : Math.abs(Math.sin(t * 6 + i)) * .5);
        A.parpadea(e, t + i * .9, .2); e.cara(kc > 0 ? 'abierta' : 'feliz');
        this.ca[i].update(t, ease(cl((t - tc - e.d - .1) / .35)), this.ca[i].f); });
      if (t > tb) c.ev('pop', tb, .4); if (t > te) c.ev('whoosh', te, .4); if (t > tc) c.ev('click', tc, .4); if (t > tc + .35) c.ev('click', tc + .35, .4);
      CAM(lt, .25);
      if (t < tc) { if (t > tb) etiqueta('BROMELINA', [.3, 2.5, .9], lt - tb, 52, '#ffd23d', true); }
      else etiqueta('CORTA PROTEÍNAS', [.2, 2.5, .9], lt - tc, 44, '#ffffff', true);
      rotulo('Trae bromelina:', 'corta proteínas', lt - .05, RY);
    }
  });

  // ---------- 3 · tu lengua es proteína: la piña te digiere tantito y su ácido arde más ----------
  escena('lengua', {
    setup() { casa();
      this.p = PM.chibi([-1.1, .02, 1.1], { logo: true, boca: 'lengua', mira: 1, escala: .42 }); this.rs = raspado(this.p);
      this.lu = PM.lupa([.22, 1.42, .5], .84, { fondo: 0xff9fb2 });
      for (const [x, y] of [[-.5, .45], [-.15, .58], [.3, .5], [.55, .2], [-.6, -.1], [.6, -.3], [-.4, -.5], [.05, -.62], [.38, -.55], [-.05, .05]]) PM.det(F.circ(.06), 0xffc2cc, [x, y, .005], this.lu.dentro);
      this.ca = [[.25, 0], [-.28, 2]].map(([y, f]) => { const k = PM.cadena([.05, y, .02], { n: 7, sep: .15, r: .065, colores: [0xff6f8f, 0xffb3c1, 0xe85a7a] }, this.lu.dentro); k.f = f; return k; });
      this.en = [[.25, 0], [-.28, .3]].map(([y, d]) => { const e = PM.enzima([0, y, .08], { s: .78 }, this.lu.dentro); e.y0 = y; e.d = d; e.visible = false; return e; });
      this.go = gotas(-.1, .6, 0xd8f04d, 5, .95); this.ch = chispas([[-.42, 1.0], [.5, .85], [.7, 1.6], [-.3, 1.85], [.15, .78], [-.55, 1.45]]); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('lengua') - .15, tpr = c.w('proteína:') - .1, tpi = c.w('piña') - .1, td = c.w('digiere') - .1, ta = c.w('ácido') - .1, tar = c.w('arde') - .1;
      this.lu.scale.setScalar(pop(t, tl - .05, .4)); this.lu.rotation.z = Math.sin(t * 1.6) * .02;
      this.ca.forEach((k, i) => k.update(t, ease(cl((t - td - i * .3 - .15) / .35)), k.f));
      this.en.forEach((e, i) => { const ks = cl((t - tpi - e.d * .4) / .5); e.visible = ks > 0; if (!ks) return;
        const s = ease(ks); e.position.set(lerp(-.95, -.33, s), e.y0 + Math.sin(ks * Math.PI) * .35 + Math.abs(Math.sin(t * 7 + i)) * .025, .08); e.scale.setScalar(.78 * Math.max(.001, Math.min(1, ks * 2)));
        const kc = cl((t - td - e.d) / .25); e.corta(kc > 0 ? Math.min(1, kc * 2) : Math.abs(Math.sin(t * 6 + i)) * .5); A.parpadea(e, t + i * .7, .2); e.cara(kc > 0 ? 'abierta' : 'feliz'); });
      const ka = ease(cl((t - ta) / .3)); this.go.update(t, ka, 2.35, 1.0); this.ch.update(t, ease(cl((t - tar) / .25)));
      A.parpadea(this.p, t + .8, .4); respira(this.p, t); this.rs.update(t, .55 + .45 * ease(cl((t - tar) / .25)));
      A.preocupa(this.p, .5 + .4 * ease(cl((t - td) / .3))); if (t > tar) A.tiembla(this.p, t, .5, -1.1);
      if (t > tl) c.ev('pop', tl, .4); if (t > tpi) c.ev('whoosh', tpi, .4); if (t > td) c.ev('click', td, .4); if (t > ta) c.ev('pop', ta, .4); if (t > tar) c.ev('whoosh', tar, .4);
      CAM(lt, .25);
      if (t < td) { if (t > tl) etiqueta('TU LENGUA = PROTEÍNA', [.15, 2.5, .9], lt - tl, 38, '#ffffff', true); }
      else if (t < ta) etiqueta('¡TE DIGIERE TANTITO!', [.15, 2.5, .9], lt - td, 38, '#ff7f98', true);
      else etiqueta('+ ÁCIDO = ¡ARDE!', [.15, 2.5, .9], lt - ta, 44, '#d8f04d', true);
      rotulo('Tu lengua es proteína', 'y su ácido arde', lt - .05, RY);
    }
  });

  // ---------- 4 · su jugo ablanda la carne · truco: asada ya no raspa, el calor la apaga ----------
  escena('truco', {
    setup() { casa();
      // parte A: bistec en su plato con jugo de piña
      this.A = group([0, 0, 0]);
      PM.pz(F.elipse(1.0, .2), 0xffffff, [-.05, .45, .3], this.A, { tinta: .016, papel: .05 });
      this.bi = PM.astro([-.05, .82, .4], .42, 0xb5543a, { irregular: true, semilla: 5, expr: 'duda', sombra: 0x8f3f2a }); this.A.add(this.bi);
      for (const [x, y] of [[-.22, .12], [.18, -.1], [-.05, -.22]]) PM.det(F.rect(.18, .035, .01), 0xf3d0b5, [x, y, .016], this.bi.cuerpo, .4);
      this.rj = PM.rebanadaPina([.15, 2.15, .6], 1.3, this.A); this.rj.rotation.z = Math.PI;
      this.gj = gotas(-.08, .38, 0xffd84d, 4, .7);
      // parte B: piña asada en el comal, enzima dormida y el chibi comiendo feliz
      this.B = group([0, 0, 0]);
      this.co = PM.comal([-.45, .0, .4], { w: 1.4 }, this.B);
      this.ra = PM.rebanadaPina([-.62, .6, .5], .85, this.B); this.ra.rotation.z = Math.PI / 2;
      this.mq = []; for (const x of [-.12, .0, .12]) this.mq.push(PM.det(F.rect(.03, .3, .01), 0x8a5a1a, [x, .02, .03], this.ra));
      this.ca = PM.ondasCalor([-.62, 1.0, .5], this.B, { n: 3 });
      this.en = PM.enzima([.0, .66, .7], { s: .8 }, this.B);
      this.p = PM.chibi([.95, .02, .6], { logo: true, boca: 'feliz', mira: -1, escala: .62 }, this.B);
      this.rb = PM.rebanadaPina([0, -.58, .14], .85, this.p.brazos[1]); },
    update(lt, c) {
      const t = tw(lt), tj = c.w('jugo') - .15, tab = c.w('ablanda') - .1, tca = c.w('carne.') - .1, tT = c.w('Truco:') - .1, tas = c.w('asada') - .1, tno = c.w('raspa,') - .1, tcal = c.w('calor') - .1, tap = c.w('apaga.') - .1;
      const B = t > tT; this.A.visible = !B; this.B.visible = B; this.p.visible = B;
      if (!B) { const kj = cl((t - tj) / .3), kb = ease(cl((t - tab) / .4));
        this.rj.position.y = 2.15 - .1 * Math.abs(Math.sin(t * 8)) * (kj > 0 ? 1 : 0); this.rj.scale.set(1.3 * (1 + .12 * kj * Math.abs(Math.sin(t * 8))), 1.3, 1.3); this.rj.visible = true;
        this.gj.update(t, kj > 0 ? 1 : 0, 1.95, 1.05);
        const w = kb * .12 * Math.sin(t * 10); this.bi.scale.set(1 + w + .12 * kb, 1 - w - .1 * kb, 1); this.bi.position.y = .82 - .04 * kb;
        this.bi.cara(t > tca ? 'feliz' : (t > tab ? 'abierta' : 'duda')); A.parpadea(this.bi, t + .3, .2); this.bi.cuerpo.rotation.z = Math.sin(t * 3) * .03 * (1 - kb);
        if (t > tj) c.ev('pop', tj, .4); if (t > tab) c.ev('whoosh', tab, .5);
        CAM(lt, .25);
        if (t > tab) etiqueta('¡ABLANDA LA CARNE!', [-.05, 2.5, .9], lt - tab, 42, '#ffd23d', true);
        rotulo('Su jugo ablanda', 'la carne', lt - .05, RY);
      } else { this.gj.update(t, 0, 0, 0); const lb = lt - tT, kas = ease(cl((t - tas) / .35)), kc = ease(cl((t - tcal) / .4));
        this.co.fuego(pop(t, tT, .3), t); this.ca.update(t, kas);
        this.ra.position.y = .6 + Math.abs(Math.sin(t * 5)) * .03; this.mq.forEach(m => m.visible = kas > .3);
        this.en.cara(t > tcal ? 'feliz' : 'abierta'); this.en.duerme(t, kc); if (kc < .02) A.parpadea(this.en, t, .1);
        this.en.position.set(.0, .66 + (1 - kc) * (.15 + Math.abs(Math.sin(t * 7)) * .05), .7); this.en.rotation.z = -.2 * kc; this.en.corta(kc > 0 ? .3 : Math.abs(Math.sin(t * 6)) * .6);
        A.parpadea(this.p, t + 1.3, .4); respira(this.p, t, .02);
        const kn = cl((t - tno) / .3); aBoca(this.p, ease(cl((t - tno + .3) / .35)) * (.55 + .45 * Math.abs(Math.sin(t * 5))), t); this.rb.muerde(kn * .8);
        this.p.boca(t > tno ? (Math.sin(t * 12) > 0 ? 'feliz' : 'apretada') : 'abierta'); A.preocupa(this.p, 0); if (t > tno) A.ladea(this.p, .2 + .1 * Math.sin(t * 4), -1);
        c.ev('whoosh', tT, .4); if (t > tas) c.ev('click', tas, .4); if (t > tno) c.ev('pop', tno, .4); if (t > tcal) c.ev('ding', tcal, .6);
        cam([0, 1.2, lerp(10.2, 9.95, ease(cl(lb / 3)))], [0, 1.15, 0], 34);
        if (t < tno) { if (t > tas) etiqueta('TRUCO: ¡ASADA!', [-.2, 2.5, .9], lt - tas, 46, '#ffd23d', true); }
        else if (t < tcal) etiqueta('¡YA NO RASPA!', [-.1, 2.5, .9], lt - tno, 48, '#ffffff', true);
        else etiqueta('EL CALOR LA APAGA', [-.1, 2.5, .9], lt - tcal, 40, '#ff8a3d', true);
        rotulo('Truco: asada', 'ya no raspa', lb + .1, RY);
      }
    }
  });

  // ---------- 5 · remate A o B: ¿tacos al pastor con piña o sin piña? ----------
  escena('remate', {
    setup() { casa(); this.pi = PM.pina([1.08, .02, .9], { r: .26, expr: 'feliz' });
      this.p = PM.chibi([-.05, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'CON PIÑA', 0xffc23d, '#c47a00'], [1, 'SIN PIÑA', 0xff6b5b, '#d6453a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('con') - .2, tb = c.w('sin') - .2;
      this.pi.update(t); A.parpadea(this.pi, t + .5, .3); this.pi.cara(t > ta && t < tb + .3 ? 'abierta' : 'feliz');
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('Tacos al pastor:', '¿con o sin piña?', lt - .05, RY);
    }
  });
  P.cierre();
}
