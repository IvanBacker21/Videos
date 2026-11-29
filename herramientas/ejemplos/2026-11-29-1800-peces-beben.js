// Short 29-nov 18:00 · CARTULINA CHIBI · NAVIDAD CÓSMICA ep. 2: los peces en el río… ¿de verdad beben?
// Los peces de agua dulce casi no beben: por ósmosis el agua se les mete sola por branquias y piel, y la sacan con mucha orina diluida.
// Los de mar pierden agua hacia el mar salado: beben agua de mar todo el tiempo y sacan la sal por las branquias.
// Fuentes: McGill OSS (Do fish drink?), Live Science (Do fish get thirsty?), WSU Ask Dr. Universe.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-29-1800-peces-beben.json OUT ../ejemplos/2026-11-29-1800-peces-beben.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const fondo = (o = {}) => { const c = o.mar ? 0x9fd3f5 : 0xbfe3f5;
    ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const r = PM.rio(o); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return r; };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  // vasito de cartulina con agua (lo sostiene la aleta del pez). o.popote: popote rayado
  const vasito = (par, o = {}) => { const g = group([0, 0, .06], par), w = o.w ?? .2, h = o.h ?? .26;
    PM.pz(F.poly([[-w / 2, h], [w / 2, h], [w * .38, 0], [-w * .38, 0]]), 0xe6f6ff, [0, 0, 0], g, { tinta: .01, papel: .03 });
    const liq = g.liq = group([0, .02, .012], g); PM.det(F.poly([[-w * .4, h * .7], [w * .4, h * .7], [w * .36, 0], [-w * .36, 0]]), o.liquido ?? 0x6cc4ff, [0, 0, 0], liq);
    if (o.popote) { const p = group([-w * .1, h * .2, .02], g); p.rotation.z = o.popote; PM.pz(F.rect(.035, h * 1.2, .01), 0xffffff, [0, h * .6, 0], p, { tinta: .008, papel: false });
      for (let i = 0; i < 4; i++) PM.det(F.rect(.035, .03, .01), 0xff5b5b, [0, h * .1 + i * h * .3, .008], p); }
    return g; };
  // gotitas azules que llegan solas al pez (ósmosis): salen de un círculo alrededor y se meten por puntos del cuerpo (coordenadas del mundo)
  const gotitas = (n, puntos, R = 1.0) => { const gs = [];
    for (let i = 0; i < n; i++) { const d = PM.pz(F.gota(.13), 0x3d9bff, [0, 0, .9], null, { tinta: .008, papel: .025 }); d.f = i / n; d.p = puntos[i % puntos.length]; d.a = i * 2.4 + .3; gs.push(d); }
    return { update(t, k, cx, cy) { gs.forEach(d => { const u = ((t * .55 + d.f) % 1 + 1) % 1, [tx, ty] = d.p(cx, cy), sx = tx + Math.cos(d.a) * R, sy = ty + Math.sin(d.a) * R * .8;
      const e = ease(u); d.position.set(lerp(sx, tx, e), lerp(sy, ty, e), .9); d.rotation.z = Math.atan2(sy - ty, sx - tx) - Math.PI / 2;
      d.scale.setScalar(Math.max(.001, k * Math.min(1, Math.sin(u * Math.PI) * 2.2) * (u > .9 ? (1 - u) * 10 : 1))); d.visible = k > .02; }); } }; };

  // ---------- 1 · gancho: pececitos con gorrito navideño cantan en el río; uno con su vasito ----------
  escena('gancho', {
    setup() { this.r = fondo();
      this.p = PM.pez([.05, 1.05, .3], { escala: 1.25, gorrito: true, boca: 'abierta' });
      this.v = vasito(this.p.mano, { w: .2, h: .26 }); this.v.position.set(.1, -.1, .06);
      this.a = PM.pez([-.95, 1.85, .1], { escala: .55, gorrito: true, color: 0xffd640, aletas: 0xff8a3d });
      this.b = PM.pez([.95, .25, .1], { escala: .5, gorrito: true, color: 0xff7aa2, aletas: 0xffd640 }); this.b.scale.x = -.5;
      this.n = PM.notas({ n: 4, x: 0, y: 2.0, ancho: 2.2, alto: .55 }); this.cp = PM.copos({ n: 9, y0: 2.3, y1: 3.4 }); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('beben') - .15;
      this.r.update(t); this.n.update(t, 1); this.cp.update(t, 1);
      this.p.nada(t, 1); A.parpadea(this.p, t + 1.3, .3);
      this.p.boca(t > tb && t < tb + .9 ? 'sorbe' : (Math.sin(t * 9) > 0 ? 'abierta' : 'o'));
      this.p.aleta.rotation.z = this.p.aleta.r0 + (t > tb ? -.9 : Math.sin(t * 7) * .2);   // acerca el vasito a la boca al "beben"
      this.p.position.x = .05 + Math.sin(t * 1.2) * .08;
      [this.a, this.b].forEach((f, i) => { f.nada(t + i, 1); A.parpadea(f, t + i * 1.7, .6 + i); f.boca(Math.sin(t * 8 + i * 2) > 0 ? 'abierta' : 'o'); f.position.x = (i ? .95 : -.95) + Math.sin(t * 1.4 + i * 2) * .1; });
      c.ev('pop', .1, .4); if (t > tb) c.ev('ding', tb + .1, .5);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      if (t > tb) etiqueta('¿BEBEN Y BEBEN?', [0, 2.45, .9], lt - tb, 56, '#ff5b5b', true);
      rotulo('Navidad Cósmica', 'episodio 2', lt - .05, RY);
    }
  });

  // ---------- 2 · ¡casi nada!: deja el vasito; el agua dulce se le mete solita por la piel y las branquias ----------
  escena('rio', {
    setup() { this.r = fondo();
      this.p = PM.pez([-.1, 1.0, .3], { escala: 1.35, gorrito: true, boca: 'no' });
      this.v = vasito(null, { w: .27, h: .35 }); this.v.position.set(.75, .9, .4);
      const p = this.p, s = 1.35;
      this.g = gotitas(10, [(x, y) => [x + .08 * s, y + .02], (x, y) => [x - .2 * s, y + .2 * s], (x, y) => [x - .15 * s, y - .22 * s], (x, y) => [x + .08 * s, y - .12 * s], (x, y) => [x - .35 * s, y + .05]], 1.05); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('agua') - .2, tm = c.w('mete') - .1, tp = c.w('piel') - .1, tbq = c.w('branquias') - .1, ka = ease(cl((t - ta) / .5));
      this.r.update(t); this.p.nada(t, .8); A.parpadea(this.p, t + .7, .5);
      // "¡casi nada!": niega con el cuerpo y empuja el vasito
      const kn = cl(t / .9), no = Math.sin(t * 16) * .12 * (1 - kn);
      this.p.rotation.y = no; this.p.boca(t < .9 ? 'no' : (t > tbq ? 'o' : 'feliz'));
      this.p.aleta.rotation.z = this.p.aleta.r0 + (t < .8 ? .6 + Math.sin(t * 14) * .3 : Math.sin(t * 7) * .2);
      this.v.position.x = .75 + ease(cl(t / .7)) * .55; this.v.rotation.z = -ease(cl(t / .7)) * .25; this.v.scale.setScalar(Math.max(.001, 1 - ease(cl((t - .7) / .4))));
      const hy = this.p.head.position.y * 1.35;
      this.g.update(t, ka, this.p.position.x, this.p.position.y + hy);
      c.ev('whoosh', .05, .4); if (t > ta) c.ev('pop', ta + .1, .4); if (t > tp) c.ev('pop', tp, .5); if (t > tbq) c.ev('ding', tbq, .5);
      cam([-.1, 1.2, lerp(10.4, 9.0, ease(cl((t - ta) / 2.5)))], [-.1, 1.12, 0], 34);
      if (t < ta) etiqueta('¡CASI NADA!', [0, 2.45, .9], lt - .15, 60, '#ff5b5b', true);
      else if (t < tp) etiqueta('SE LE METE SOLITA', [-.1, 2.45, .9], lt - ta, 50, '#ffffff', true);
      if (t > tp) etiqueta('PIEL', [-.75, .1, .9], lt - tp, 50, '#ffd640', true);
      if (t > tbq) etiqueta('BRANQUIAS', [.15, 2.2, .9], lt - tbq, 50, '#ffffff', true);
      rotulo('Agua dulce', 'entra solita', lt - .05, RY);
    }
  });

  // ---------- 3 · le entra tanta que hace pipí a cada rato (chorritos de burbujas, contador) ----------
  escena('pipi', {
    setup() { this.r = fondo();
      this.p = PM.pez([.1, 1.05, .3], { escala: 1.3, gorrito: true });
      const s = 1.3; this.g = gotitas(6, [(x, y) => [x + .08 * s, y], (x, y) => [x - .2 * s, y + .2 * s], (x, y) => [x - .1 * s, y - .22 * s]], .9);
      this.bs = []; for (let i = 0; i < 14; i++) { const b = PM.pz(F.circ(.06 + (i % 3) * .025), 0xfff3b8, [0, 0, .85], null, { tinta: .008, papel: .02 }); PM.det(F.circ(.015), 0xffffff, [.015, .015, .015], b); b.f = i / 14; this.bs.push(b); } },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tanta') - .1, tpp = c.w('pipí') - .15, tc = c.w('cada') - .1, tr = c.w('rato') - .05;
      const chorros = [tpp, tpp + .6, tpp + 1.15].filter(x => x < c.dur + .5);
      this.r.update(t); this.p.nada(t, 1); A.parpadea(this.p, t + 2.1, .5);
      // se infla un poquito con tanta agua y se desinfla en cada chorrito
      let infla = ease(cl((t - tt) / .5)) * .1; chorros.forEach(tc0 => { if (t > tc0) infla *= .45; });
      this.p.head.scale.set(1 + infla, 1 + infla * .8, 1);
      const enChorro = chorros.some(tc0 => t > tc0 && t < tc0 + .4);
      this.p.boca(enChorro ? 'feliz' : (t > tt && t < tpp ? 'o' : 'feliz')); A.preocupa(this.p, t > tt && t < tpp ? .7 : 0);
      this.g.update(t, 1 - ease(cl((t - tpp) / .8)) * .5, this.p.position.x, this.p.position.y + this.p.head.position.y * 1.3);
      // chorritos de burbujas que salen por detrás y abajo
      const ox = this.p.position.x - .3 * 1.3, oy = this.p.position.y - .2 * 1.3;
      this.bs.forEach((b, i) => { const ci = i % chorros.length, t0 = chorros[ci] + (Math.floor(i / chorros.length) * .05);
        const u = cl((t - t0) / 1.1); b.visible = t > t0 && u < 1; const e = ease(u);
        b.position.set(ox - e * (.6 + (i % 4) * .12), oy - e * .25 + u * u * .9 + Math.sin(u * 8 + i) * .04, .85); b.scale.setScalar(Math.max(.001, Math.min(1, u * 6) * (1 - u * .4))); });
      c.ev('pop', .05, .3); if (t > tt) c.ev('pop', tt + .05, .3); chorros.forEach(tc0 => { if (t > tc0) c.ev('whoosh', tc0, .35); });
      cam([.0, 1.2, 9.3], [.0, 1.12, 0], 34);
      const nch = chorros.filter(tc0 => t > tc0).length;
      if (t > tpp) etiqueta('PIPÍ A CADA RATO', [0, 2.45, .9], lt - tpp, 52, '#ffd640', true);
      if (nch) etiqueta('x' + nch, [-1.05, 1.75, .9], lt - chorros[nch - 1], 64, '#ffffff', true);
      rotulo('¡Pipí', 'a cada rato!', lt - .05, RY);
    }
  });

  // ---------- 4 · ¿ves? te dije: los de mar sí beben y beben (popote) y sacan la sal por las branquias ----------
  escena('mar', {
    setup() { this.r = fondo({ mar: true });
      this.p = PM.pez([-.25, 1.0, .3], { escala: 1.3, tipo: 'mar', gorrito: true, boca: 'sorbe' });
      this.v = vasito(this.p.mano, { w: .3, h: .38, popote: .62, liquido: 0x2f7fd6 }); this.v.position.set(.5, -.2, .06);
      this.sal = []; for (let i = 0; i < 12; i++) { const s = PM.pz(F.rect(.085, .085, .01), 0xffffff, [0, 0, .85], null, { tinta: .014, papel: false, rot: i }); s.f = i / 12; this.sal.push(s); }
      this.lb = PM.letrero([.95, 2.0, .6], 'AGUA DE MAR', { w: 1.05, h: .32, color: 0xffffff, borde: 0x2463b8, tinta: '#1d4f9a' }); },
    update(lt, c) {
      const t = tw(lt), tsi = c.w('sí') - .1, tm = c.w('mar') - .1, ts = c.w('salada') - .1, tre = c.w('reseca') - .1, kre = ease(cl((t - tre) / .4));
      this.r.update(t); this.p.nada(t, 1); A.parpadea(this.p, t + .4, .9);
      // sorbe sin parar: el vaso baja y se rellena, y el pez sigue con el popote
      const sorbo = (t * 1.6) % 1; this.v.liq.scale.y = Math.max(.05, 1 - sorbo * .9); this.v.liq.position.y = .02;
      this.p.aleta.rotation.z = this.p.aleta.r0 - .55 + Math.sin(t * 6) * .04;
      this.p.boca(t < .5 ? 'abierta' : 'sorbe'); this.p.head.scale.set(1 + Math.sin(t * 10) * .02, 1, 1);
      A.preocupa(this.p, kre * .8);
      // la sal sale por las branquias
      const s = 1.3, gx = this.p.position.x + .08 * s, gy = this.p.position.y + this.p.head.position.y * s;
      this.sal.forEach((g, i) => { const u = (t * .7 + g.f) % 1, a = Math.PI * (.38 + (i % 4) * .1); g.visible = t > ts;
        g.position.set(gx + Math.cos(a) * u * 1.0 - .05, gy + Math.sin(a) * u * .7, .85); g.rotation.z = t * 3 + i; g.scale.setScalar(Math.max(.001, Math.min(1, u * 5) * (1 - u * .5) * ease(cl((t - ts) / .4)))); });
      this.lb.scale.setScalar(Math.max(.001, pop(t, ts, .4))); this.lb.columpia?.(t, .05);
      c.ev('whoosh', .05, .5); if (t > tsi) c.ev('ding', tsi, .5); if (t > ts) c.ev('pop', ts, .5); if (t > tre) c.ev('pop', tre, .5);
      cam([-.05, 1.2, lerp(10.4, 9.6, ease(cl(lt / 4.8)))], [-.05, 1.15, 0], 34);
      if (t > tsi && t < ts) etiqueta('¡ESTOS SÍ BEBEN!', [0, 2.45, .9], lt - tsi, 54, '#ffd640', true);
      if (t > ts) etiqueta('SACAN LA SAL', [-.95, 2.45, .9], lt - ts, 46, '#ffffff', true);
      rotulo(t < tm ? '¿Ves? ¡Te dije!' : 'Los de mar', t < tm ? 'los de mar sí beben' : 'beben y beben', lt - (t < tm ? .05 : tm), RY);
    }
  });

  // ---------- 5 · remate A o B: ¿sigues cantando "beben y beben" o lo corriges? ----------
  escena('remate', {
    setup() { this.r = fondo({ nivel: .78, fondo: -1.2, orilla: { x0: -6, x1: 6, y: .02 } });
      this.p = PM.chibi([0, .02, .3], { logo: true, boca: 'abierta', escala: .8 });
      this.f = PM.pez([1.15, .55, -1.2], { escala: .55, gorrito: true }); this.f.scale.x = -.55;
      this.n = PM.notas({ n: 4, x: 0, y: 2.25, ancho: 2.2, alto: .45 }); this.cp = PM.copos({ n: 10, y0: .2, y1: 3.3 });
      this.ls = [[0, 'SIGO CANTANDO', 0x2e7d5b, '#1f6b4a'], [1, 'YA LO CORRIJO', 0xc0392b, '#b02a1e']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .62, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('cantando') - .2, tb = c.w('corriges') - .2;
      this.r.update(t); this.n.update(t, 1); this.cp.update(t, 1);
      A.parpadea(this.p, t + 1.1, .4); this.p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .5 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .5 * k + Math.sin(t * 3 + i * 2) * .04; });
      A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, t < tb ? -1 : 1); A.preocupa(this.p, t > ta ? .6 : 0);
      this.p.boca(t > tb + .6 ? 'apretada' : 'abierta');
      // el pececito se asoma y brinca
      this.f.nada(t, 1); A.parpadea(this.f, t + .5, .8); const u = (t * .55) % 1; this.f.position.y = .55 + Math.max(0, Math.sin(u * Math.PI * 2)) * .35; this.f.boca(u < .5 ? 'abierta' : 'feliz');
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
      rotulo('¿Sigues cantando', 'o lo corriges?', lt - .05, RY);
    }
  });
  P.cierre();
}
