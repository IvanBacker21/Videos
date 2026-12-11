// Short 10-dic 21:30 (LARGO ~40 s) · CARTULINA CHIBI: "¿Por qué te salen ampollas al caminar mucho?"
// Peregrinación del 12 de diciembre. La fricción repetida separa las capas de la epidermis; el hueco se llena de suero (líquido claro
// que se filtra de los vasos sanguíneos, no es pus); la ampolla funciona como vendaje natural que protege la piel nueva; reventarla
// aumenta el riesgo de infección: mejor cubrirla. Truco: pies secos (el sudor aumenta la fricción), calcetines de repuesto y no estrenar
// zapatos ese día. Fuentes: Harvard Health (Friction blisters), Cleveland Clinic, PubMed 8570998 (Knapik y col.).
// Piezas nuevas: PM.corteCapasPiel (corte de piel en capas: despega, llena, gotas, piel nueva, cara y capa) y PM.calcetin (mojado/chispas).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-10-2130-ampollas.json OUT ../ejemplos/2026-12-10-2130-ampollas.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sombraNo = o => o.traverse(m => { if (m.isMesh) m.castShadow = false; });

  // basílica de cartulina (silueta sencilla al fondo: cuerpo, cúpula y dos torres)
  const basilica = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); const MU = 0xf3dcb0, CU = 0xe8a640, OS = 0x9a6a42;
    PM.pz(F.rect(1.3, .8, .04), MU, [0, .4, 0], g, { tinta: .014, papel: .05 });
    PM.pz(P.blob(Array.from({ length: 11 }, (_, i) => { const a = Math.PI * i / 10; return [-Math.cos(a) * .4, Math.sin(a) * .42]; })), CU, [0, .8, -.01], g, { tinta: .014, papel: .05 });
    PM.pz(F.rect(.08, .16, .02), CU, [0, 1.28, -.01], g, { tinta: .01, papel: .03 });
    for (const sx of [-1, 1]) { PM.pz(F.rect(.32, 1.4, .04), MU, [sx * .72, .7, .01], g, { tinta: .014, papel: .05 });
      PM.pz(F.poly([[-.18, 0], [.18, 0], [0, .32]]), CU, [sx * .72, 1.4, .01], g, { tinta: .012, papel: .04 });
      for (const y of [.55, 1.05]) PM.det(P.blob([[-.06, -.1], [.06, -.1], [.06, .04], [0, .1], [-.06, .04]]), OS, [sx * .72, y, .04], g); }
    PM.det(P.blob([[-.15, 0], [.15, 0], [.15, .28], [0, .4], [-.15, .28]]), OS, [0, 0, .03], g);
    for (const x of [-.36, .36]) PM.det(F.circ(.07), OS, [x, .5, .03], g); sombraNo(g); return g; };
  // mochila (detrás del chibi: asoma por los lados) + tirantes
  const mochila = (p, col = 0xff6b5b) => { const g = group([0, .95, -.6], p); PM.pz(P.blob([[-.42, -.32], [.42, -.32], [.44, .26], [.3, .42], [-.3, .42], [-.44, .26]]), col, [0, 0, 0], g, { tinta: .014, papel: .05 });
    PM.det(F.rect(.5, .1, .01), 0xffd75e, [0, .2, .02], g);
    for (const sx of [-1, 1]) PM.det(F.rect(.07, .42, .01), 0x34313d, [sx * .17, .98, .2], p); sombraNo(g); return g; };
  // banderín de peregrino en la mano
  const banderin = (br, col) => { const g = group([0, -.55, .3], br); PM.pz(F.rect(.035, 1.1, .02), 0xc8a06a, [0, .4, 0], g, { tinta: .008, papel: false });
    const f = group([.02, .85, .02], g); PM.pz(F.poly([[0, .14], [.42, .0], [0, -.14]]), col, [0, 0, 0], f, { tinta: .01, papel: .03 }); g.f = f; sombraNo(g); return g; };
  // tenis de cartulina de lado (punta a +x, suela en y = 0)
  const tenis = (pos, s = 1, col = 0x3d9bff, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(P.blob([[-.5, .06], [-.48, .42], [-.3, .5], [-.12, .44], [.12, .36], [.38, .3], [.5, .22], [.52, .06]]), col, [0, 0, 0], g, { tinta: .014, papel: .05 });
    PM.pz(P.blob([[-.54, -.06], [.56, -.06], [.58, .04], [.54, .1], [-.52, .1], [-.56, .04]]), 0xffffff, [0, .02, .02], g, { tinta: .012, papel: .04 });
    PM.det(P.blob([[.25, .08], [.5, .08], [.52, .2], [.36, .28]]), 0xffffff, [0, 0, .02], g);
    for (let i = 0; i < 3; i++) PM.det(F.rect(.1, .025, .01), 0xffffff, [-.08 + i * .12, .4 - i * .04, .025], g, -.35);
    PM.det(F.rect(.06, .14, .01), 0xffd75e, [-.47, .36, .025], g); sombraNo(g);
    g.head = group([-.2, .22, .04], g); g.head.r0 = 0; g.head.ojos = [-1, 1].map(sx => { const e = group([sx * .07, .02, 0], g.head); PM.det(F.elipse(.024, .036), P.INK, [0, 0, 0], e); PM.det(F.circ(.009), 0xffffff, [.006, .012, .004], e); return e; });
    g.head.cejas = [-1, 1].map(sx => { const c = PM.det(F.rect(.045, .011, .006), P.INK, [sx * .07, .085, 0], g.head); c.sx = sx; return c; });
    g.bT = PM.det(F.arco(.032, .012, Math.PI * .15, Math.PI * .85), P.INK, [0, -.06, 0], g.head); g.bF = PM.det(F.arco(.036, .012, Math.PI * 1.15, Math.PI * 1.85), P.INK, [0, -.03, 0], g.head);
    g.cara = e => { g.bF.visible = e === 'feliz'; g.bT.visible = e !== 'feliz'; }; g.cara('triste');
    g.brillos = [[-.35, .62], [.1, .55], [.55, .42]].map(([x, y], i) => { const b = group([x, y, .05], g); PM.det(F.poly([[0, .09], [.025, .025], [.09, 0], [.025, -.025], [0, -.09], [-.025, -.025], [-.09, 0], [-.025, .025]]), 0xffd84a, [0, 0, 0], b); b.i = i; return b; });
    g.brilla = (t, k) => g.brillos.forEach(b => b.scale.setScalar(Math.max(.001, k * (.6 + .5 * Math.abs(Math.sin(t * 5 + b.i * 1.7)))))); return g; };
  // aguja de coser (punta hacia abajo-izquierda)
  const aguja = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.poly([[0, 0], [.04, .1], [.05, 1.1], [.03, 1.16], [-.03, 1.16], [-.05, 1.1], [-.04, .1]]), 0xc9d0dc, [0, 0, 0], g, { tinta: .01, papel: .02 });
    PM.det(F.elipse(.015, .05), 0xbfe3f5, [0, 1.06, .015], g); PM.det(F.rect(.012, .9, .005), 0xffffff, [-.015, .6, .015], g); g.rotation.z = .6; sombraNo(g); return g; };
  // ampollita en el talón (para PM.pie)
  const ampollita = (pos, parent) => { const g = group(pos, parent);
    const b = PM.det(P.blob(Array.from({ length: 11 }, (_, i) => { const a = Math.PI * i / 10; return [-Math.cos(a) * .13, Math.sin(a) * .11]; })), 0xfff1a8, [0, 0, 0], g);
    PM.det(F.elipse(.025, .035), 0xffffff, [-.05, .06, .01], g, .5); g.rotation.z = Math.PI * .5; sombraNo(g); return g; };

  const cielo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const amanecer = () => { ambiente({ top: 0xffd9b0, bottom: 0xffd9b0, fog: 0xffd9b0, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const piel = () => { ambiente({ top: 0xffe9dc, bottom: 0xffe9dc, fog: 0xffe9dc, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const casa = () => { ambiente({ top: 0xf6d7b8, bottom: 0xf6d7b8, fog: 0xf6d7b8, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({}); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const yo = (pos, es, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const piel0 = (o = {}) => { const k = PM.corteCapasPiel([0, .5, .3], o); k.scale.setScalar(1.05); sombraNo(k); return k; };

  // ---------- 1 · gancho: peregrinos rumbo a la Basílica… ¡auch! ----------
  escena('gancho', {
    setup() { amanecer();
      this.ba = basilica([.0, .45, -1.6], 1.2);
      this.cm = PM.camino({ y: -.55, z: -.5 });
      this.a = PM.chibi([-1.0, -.55, .1], { escala: .6, ropa: 0xffc83d, gorra: 0xe8283c, boca: 'feliz' }); this.ma = mochila(this.a, 0x7b5cff); this.fa = banderin(this.a.brazos[0], 0x2ec4a6);
      this.b = PM.chibi([1.0, -.55, .1], { escala: .6, ropa: 0x2ec4a6, pelo: 'cola', colPelo: 0x5a3220, boca: 'feliz' }); this.mb = mochila(this.b, 0xffc83d); this.fb = banderin(this.b.brazos[1], 0xff6b5b);
      this.p = yo([0, -.6, .5], .72); this.mp = mochila(this.p); },
    update(lt, c) {
      const t = tw(lt), tb = c.w('Basílica') - .1, ta = c.w('ampollas') - .15;
      const anda = t < ta ? 1 : Math.max(0, 1 - (t - ta) * 4);
      this.cm.update(Math.min(t, ta + .2), 1);
      [[this.a, .2], [this.b, 1.4]].forEach(([q, f]) => { A.anda(q, t + f, 1, -.55); A.parpadea(q, t + f, .3); });
      this.fa.f.rotation.z = Math.sin(t * 6) * .15; this.fb.f.rotation.z = Math.sin(t * 6 + 1) * .15;
      this.fa.rotation.z = -this.a.brazos[0].rotation.z + this.a.brazos[0].r0; this.fb.rotation.z = -this.b.brazos[1].rotation.z + this.b.brazos[1].r0;
      A.parpadea(this.p, t + .8, .3);
      if (t < ta) A.anda(this.p, t, anda, -.6);
      else { const k = ease(cl((t - ta) / .25)); this.p.position.y = -.6 + .05 * k; this.p.piernas[0].rotation.z = this.p.piernas[0].r0 - .7 * k; this.p.piernas[1].rotation.z = this.p.piernas[1].r0;
        this.p.brazos.forEach((b, i) => b.rotation.z = b.r0 + (i ? -1 : 1) * .6 * k); this.p.head.rotation.z = this.p.head.r0 + .12 * k;
        this.p.position.x = Math.sin(t * 40) * .012 * Math.max(0, 1 - (t - ta) * 1.5); }
      this.p.boca(t > ta ? 'apretada' : (t > tb - .3 && t < tb + .6 ? 'abierta' : 'feliz')); A.preocupa(this.p, t > ta ? 1 : 0);
      this.ba.position.y = .45 + Math.sin(t * 1.5) * .005;
      if (t > tb) c.ev('pop', tb, .3); if (t > ta) c.ev('whoosh', ta, .4);
      CAM(lt, .3);
      if (t < ta) etiqueta('RUMBO A LA BASÍLICA', [0, 2.45, 1.2], lt - .02, 48, '#ffffff', true);
      else etiqueta('¡AUCH! ¡AMPOLLAS!', [0, 2.45, 1.2], lt - ta, 50, '#ffb36b', true);
      rotulo('¿Por qué salen ampollas', 'al caminar mucho?', lt - .05, RY);
    }
  });

  // ---------- 2 · fricción: el zapato talla y la capa de arriba se despega como calcomanía ----------
  escena('friccion', {
    setup() { piel(); this.k = piel0();
      this.z = tenis([0, .58, .6], .95, 0x3d9bff); this.z.cara('feliz');
      this.lA = PM.letrero([-.85, -.22, 1.0], 'TU PIEL', { w: .9, h: .3, hilos: false, color: 0xffffff, borde: 0xff9fb6, tinta: '#c2365a' }); sombraNo(this.lA); },
    update(lt, c) {
      const t = tw(lt), tz = c.w('zapato') - .1, tt = c.w('talla') - .1, tc = c.w('capas') - .1, td = c.w('despegan') - .1;
      const roza = t > tt && t < td + .2 ? 1 : 0, sube = ease(cl((t - td) / .5));
      this.z.position.x = Math.sin(t * 9) * .32 * roza + sube * .9; this.z.position.y = .58 + sube * 1.0 + Math.abs(Math.sin(t * 9)) * .02 * roza;
      this.z.scale.setScalar(.95 * pop(t, .02, .35)); A.parpadea(this.z, t + .4, .3); this.z.cara(t > tt ? 'triste' : 'feliz');
      this.k.despega(ease(cl((t - td) / .7))); this.k.llena(0);
      this.lA.scale.setScalar(pop(t, tc, .3));
      if (t > tz) c.ev('pop', tz, .3); if (t > tt) c.ev('whoosh', tt, .4); if (t > td) c.ev('pop', td, .3);
      CAM(lt, .3);
      if (t < tt) etiqueta('EL ZAPATO TALLA…', [0, 2.5, 1.2], lt - .02, 48, '#ffffff', true);
      else if (t < td) etiqueta('…Y TALLA Y TALLA', [0, 2.5, 1.2], lt - tt, 48, '#ffd75e', true);
      else etiqueta('¡SE DESPEGA LA CAPA!', [0, 2.5, 1.2], lt - td, 44, '#ff8a8a', true);
      if (t < td) rotulo('El roce talla', 'tu piel una y otra vez', lt - .05, RY); else rotulo('La capa de arriba se', 'despega: calcomanía', lt - td, RY);
    }
  });

  // ---------- 3 · líquido transparente que viene de la sangre; no es pus ----------
  escena('liquido', {
    setup() { piel(); this.k = piel0();
      this.lP = PM.letrero([.85, 1.75, 1.0], 'PUS', { w: .8, h: .36, hilos: false, color: 0xffffff, borde: 0xb8c25a, tinta: '#6f7a1a' }); sombraNo(this.lP);
      this.x = PM.marca([1.18, 1.62, 1.1], false, .75); sombraNo(this.x);
      this.lS = PM.letrero([-.8, -.22, 1.0], 'VASITOS DE SANGRE', { w: 1.3, h: .28, hilos: false, color: 0xffffff, borde: 0xe8423c, tinta: '#b8233f' }); sombraNo(this.lS); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('llena') - .15, ttr = c.w('transparente') - .1, ts = c.w('sangre') - .15, tp = c.w('pus') - .15;
      this.k.despega(1); this.k.llena(ease(cl((t - tl) / 2.2))); this.k.gotas(t, t > tl ? 1 : 0);
      this.k.vasos.forEach((v, i) => v.scale.y = 1 + (t > ts ? .25 * Math.abs(Math.sin(t * 6 + i)) : 0));
      this.lS.scale.setScalar(pop(t, ts, .3)); this.lP.scale.setScalar(pop(t, tp - .25, .3)); this.lP.rotation.z = .08;
      this.x.scale.setScalar(.75 * pop(t, tp + .1, .3));
      if (t > tl) c.ev('whoosh', tl, .4); if (t > ts) c.ev('pop', ts, .3); if (t > tp) c.ev('pop', tp + .1, .3);
      CAM(lt, .35);
      if (t < ttr) etiqueta('EL HUECO SE LLENA', [0, 2.5, 1.2], lt - .02, 48, '#ffffff', true);
      else if (t < tp - .25) etiqueta('SALE DE TU SANGRE', [0, 2.5, 1.2], lt - ttr, 48, '#ff8a8a', true);
      else etiqueta('¡NO ES PUS!', [0, 2.5, 1.2], lt - tp + .25, 56, '#9be37a', true);
      if (t < tp - .25) rotulo('Un líquido transparente', 'de tu propia sangre', lt - .05, RY); else rotulo('Líquido transparente:', 'no es pus', lt - tp + .25, RY);
    }
  });

  // ---------- 4 · sorpresa: la burbuja es una curita natural (con capa) que protege la piel nueva ----------
  escena('curita', {
    setup() { piel(); this.k = piel0(); this.k.despega(1); this.k.llena(1);
      this.es = [[-1.05, 1.9], [1.05, 2.0], [-.9, .2], [1.1, .3]].map(([x, y], i) => { const g = group([x, y, .8]);
        PM.pz(F.poly([[0, .13], [.035, .04], [.13, .04], [.055, -.02], [.08, -.12], [0, -.06], [-.08, -.12], [-.055, -.02], [-.13, .04], [-.035, .04]]), i % 2 ? 0xffd84a : 0xffffff, [0, 0, 0], g, { tinta: .008, papel: .02 }); g.i = i; sombraNo(g); return g; }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sorpresa') - .15, tb = c.w('burbuja') - .15, tc = c.w('curita') - .15, tpr = c.w('protege') - .15, tn = c.w('nueva') - .25;
      this.k.gotas(t, .5); this.k.cara(pop(t, tb, .35), t < tc ? 'abierta' : 'feliz'); A.parpadea(this.k, t + .3, .3);
      this.k.capa(pop(t, tc, .4), t); this.k.nueva(pop(t, tn, .35)); this.k.nv.ojos.forEach(o => o.scale.y = 1);
      this.k.head.rotation.z = t > tc ? Math.sin(t * 3) * .06 : 0;
      this.es.forEach(g => { g.scale.setScalar(pop(t, ts + g.i * .12, .3) * (.8 + .25 * Math.sin(t * 6 + g.i))); g.rotation.z = t * .8 + g.i; });
      if (t > ts) c.ev('ding', ts, .4); if (t > tb) c.ev('pop', tb, .3); if (t > tc) c.ev('whoosh', tc, .4); if (t > tn) c.ev('pop', tn, .3);
      cam([0, 1.2, lerp(10.4, 9.2, ease(cl((t - tc) / 1.2)))], [0, lerp(1.15, .95, ease(cl((t - tc) / 1.2))), 0], 34);
      if (t < tc) etiqueta('¡SORPRESA!', [0, 2.5, 1.2], lt - .02, 56, '#ffd75e', true);
      else if (t < tpr) etiqueta('¡ES UNA CURITA NATURAL!', [0, 2.5, 1.2], lt - tc, 40, '#ffffff', true);
      else etiqueta('PROTEGE LA PIEL NUEVA', [0, 2.5, 1.2], lt - tpr, 44, '#ffb3c8', true);
      if (t < tc) rotulo('Esa burbuja es…', '', lt - .05, RY); else rotulo('Una curita natural que', 'protege la piel nueva', lt - tc, RY);
    }
  });

  // ---------- 5 · mito: no la revientes (se infecta); tápala y déjala sanar ----------
  escena('mito', {
    setup() { piel();
      this.f = PM.pie([-.55, .25, .3], { s: 1.55 }); sombraNo(this.f);
      this.am = ampollita([-.07, .13, .1], this.f); this.am.scale.setScalar(1.25);
      this.ag = aguja([-1.4, 1.6, .9], 1.0);
      this.vi = [[-1.12, 1.05], [-1.05, -.05]].map(([x, y], i) => { const v = PM.virus([x, y, 1.0], { s: .9 }); sombraNo(v); v.i = i; return v; });
      this.cu = PM.curita([-.72, .45, 1.1], { largo: .7, ancho: .3, rot: Math.PI / 2 }); sombraNo(this.cu);
      this.no = PM.letrero([.55, 1.95, 1.1], 'NO LA REVIENTES', { w: 1.35, h: .34, hilos: false, color: 0xffffff, borde: 0xff3b3b, tinta: '#d61f1f' }); sombraNo(this.no);
      this.ok = PM.marca([.9, .2, 1.1], true, .8); sombraNo(this.ok); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('reventarla') - .4, ti = c.w('infectarse') - .15, tt = c.w('tápala') - .15, ts = c.w('sanar') - .15;
      // la aguja se acerca a la ampolla y se detiene / se va
      const kin = ease(cl((t - .1) / (tr + .3))), kout = ease(cl((t - tt + .3) / .4));
      this.ag.position.set(lerp(-1.4, -.84, kin) - kout * 1.0, lerp(1.6, .5, kin) + kout * 1.2 + Math.sin(t * 9) * .01 * (1 - kout), .9);
      this.ag.rotation.z = .6 + (t > ti && t < tt ? Math.sin(t * 18) * .05 : 0);
      this.vi.forEach(v => { const k = t < tt ? pop(t, ti + v.i * .15, .3) : Math.max(.001, 1 - ease(cl((t - tt) / .3))); v.scale.setScalar(.9 * k); v.rotation.z = Math.sin(t * 5 + v.i) * .15; });
      this.no.scale.setScalar(pop(t, tr, .3)); this.no.rotation.z = Math.sin(t * 3) * .03;
      const kc = ease(cl((t - tt) / .35)); this.cu.position.set(-.72, lerp(2.6, .45, kc), 1.1); this.cu.scale.setScalar(t < tt ? .001 : 1.25);
      this.ok.scale.setScalar(.8 * pop(t, ts, .3));
      this.am.scale.setScalar(1 + .05 * Math.sin(t * 4));
      this.f.position.y = .25 + Math.abs(Math.sin(t * 2)) * .01;
      if (t > tr) c.ev('pop', tr, .3); if (t > ti) c.ev('pop', ti, .3); if (t > tt) c.ev('whoosh', tt, .4); if (t > ts) c.ev('ding', ts, .4);
      CAM(lt, .25);
      if (t < ti) etiqueta('¿REVENTARLA?', [0, 2.5, 1.2], lt - .02, 54, '#ffffff', true);
      else if (t < tt) etiqueta('¡SE PUEDE INFECTAR!', [0, 2.5, 1.2], lt - ti, 46, '#ff8a8a', true);
      else etiqueta('TÁPALA Y DÉJALA SANAR', [0, 2.5, 1.2], lt - tt, 42, '#9be37a', true);
      if (t < tt) rotulo('Reventarla no es', 'buena idea', lt - .05, RY); else rotulo('Mejor tápala', 'y déjala sanar', lt - tt, RY);
    }
  });

  // ---------- 6 · truco: pies secos; el sudor hace que el calcetín talle más; lleva repuesto ----------
  escena('truco', {
    setup() { cielo();
      this.cm = PM.calcetin([-.8, .5, .6], { s: 1.05 }); sombraNo(this.cm);
      this.p = yo([.45, -.5, .45], .72); this.mp = mochila(this.p);
      this.cs = PM.calcetin([0, -.62, .3], { s: .5, franja: 0x2ec4a6 }, this.p.brazos[1]); this.cs.rotation.z = Math.PI; sombraNo(this.cs); },
    update(lt, c) {
      const t = tw(lt), tse = c.w('secos') - .15, tsu = c.w('sudor') - .15, tta = c.w('talle') - .15, tr = c.w('repuesto') - .5;
      A.parpadea(this.cm, t + .5, .3); A.parpadea(this.p, t + 1.1, .3); respira(this.p, t, -.5);
      this.cm.scale.setScalar(1.05 * pop(t, .02, .35)); this.cm.mojado(ease(cl((t - tsu) / .4)), t); this.cm.chispas(t, t > tta ? pop(t, tta, .3) : 0);
      this.cm.cara(t > tsu ? 'triste' : 'feliz'); A.preocupa(this.cm, t > tsu ? .8 : 0); this.cm.rotation.z = t > tta ? Math.sin(t * 16) * .04 : Math.sin(t * 2) * .03;
      const br = this.p.brazos[1], kb = ease(cl((t - tr) / .4)); br.rotation.z = br.r0 + 1.35 * kb + Math.sin(t * 6) * .08 * kb;
      this.cs.scale.setScalar(.75 * pop(t, tr + .15, .3)); this.cs.rotation.z = -br.rotation.z; this.cs.cara('feliz'); A.parpadea(this.cs, t + 2, .3);
      this.p.boca(t > tr ? 'feliz' : (t > tsu && t < tr ? 'abierta' : 'feliz')); if (t < tse) habla(this.p, t);
      if (t > tsu) c.ev('pop', tsu, .3); if (t > tta) c.ev('whoosh', tta, .4); if (t > tr) c.ev('ding', tr + .15, .4);
      CAM(lt, .25);
      if (t < tsu) etiqueta('EL TRUCO: PIES SECOS', [0, 2.5, 1.2], lt - .02, 46, '#ffffff', true);
      else if (t < tr) etiqueta('EL SUDOR TALLA MÁS', [0, 2.5, 1.2], lt - tsu, 46, '#8fd3ff', true);
      else etiqueta('¡LLEVA UN PAR DE REPUESTO!', [0, 2.5, 1.2], lt - tr, 38, '#9be37a', true);
      if (t < tr) rotulo('El sudor hace que', 'el calcetín talle más', lt - .05, RY); else rotulo('Lleva calcetines', 'de repuesto', lt - tr, RY);
    }
  });

  // ---------- 7 · no estrenes zapatos ese día: úsalos antes para que se amolden ----------
  escena('zapatos', {
    setup() { this.k = casa();
      this.z = tenis([.55, .25, .6], 1.15, 0xff6b5b); this.z.cara('triste');
      this.x = PM.marca([1.05, 1.15, 1.0], false, .75); sombraNo(this.x);
      this.ca = PM.calendario([.6, 1.75, .7], 'LUNES', '7', { w: 1.0, h: 1.1 }); sombraNo(this.ca);
      this.p = yo([-.7, -.5, .45], .72); },
    update(lt, c) {
      const t = tw(lt), te = c.w('estrenes') - .15, tu = c.w('úsalos') - .15, tam = c.w('amolden') - .15;
      this.z.scale.setScalar(1.15 * pop(t, .02, .35)); A.parpadea(this.z, t + .3, .3);
      this.z.brilla(t, t < tu ? 1 : Math.max(0, 1 - (t - tu) * 2)); this.z.cara(t > tam ? 'feliz' : 'triste'); A.preocupa(this.z, t < tam ? .6 : 0);
      this.z.scale.y = 1.15 * pop(t, .02, .35) * (t > tam ? 1 - .06 * Math.abs(Math.sin((t - tam) * 6)) : 1);
      this.x.scale.setScalar(t < tu ? .75 * pop(t, te, .3) : Math.max(.001, .75 * (1 - ease(cl((t - tu) / .25)))));
      // calendario: pasan los días mientras camina en casa
      this.ca.scale.setScalar(pop(t, tu, .3)); const dias = [['LUNES', '7'], ['MARTES', '8'], ['MIÉRC.', '9'], ['JUEVES', '10']];
      const fd = Math.max(0, (t - tu) / .45), i = Math.min(3, Math.floor(fd)), fr = i < 3 ? fd - i : 1;
      if (t > tu) { if (this.ca.i !== i) { this.ca.texto(...dias[i]); this.ca.i = i; } this.ca.scale.x = Math.max(.04, Math.abs(Math.cos(Math.min(1, fr) * Math.PI))) * (i < 3 ? 1 : 1); }
      A.parpadea(this.p, t + .9, .3);
      if (t > tu) { A.anda(this.p, t, 1, -.5); this.p.boca('feliz'); } else { respira(this.p, t, -.5); this.p.boca(t > te ? 'abierta' : 'feliz'); A.preocupa(this.p, t > te ? .5 : 0); }
      if (t > te) c.ev('pop', te, .3); if (t > tu) c.ev('whoosh', tu, .4); if (t > tam) c.ev('ding', tam, .4);
      CAM(lt, .25);
      if (t < tu) etiqueta('¿ZAPATOS NUEVOS ESE DÍA?', [0, 2.5, 1.2], lt - .02, 40, '#ffffff', true);
      else if (t < tam) etiqueta('ÚSALOS ANTES', [0, 2.5, 1.2], lt - tu, 52, '#9be37a', true);
      else etiqueta('¡SE AMOLDAN A TU PIE!', [0, 2.5, 1.2], lt - tam, 44, '#9be37a', true);
      if (t < tu) rotulo('No estrenes zapatos', 'ese día', lt - .05, RY); else rotulo('Úsalos antes para', 'que se amolden', lt - tu, RY);
    }
  });

  // ---------- 8 · remate A o B: ¿talón o dedos? ----------
  escena('remate', {
    setup() { amanecer(); this.ba = basilica([.0, .45, -1.6], 1.2);
      this.p = yo([0, -.38, .45], .78); this.mp = mochila(this.p);
      this.ls = [[0, 'TALÓN', 0xff6b5b, '#c2361f'], [1, 'DEDOS', 0x7b5cff, '#4b2fb0']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.15, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('talón') - .2, tb = c.w('dedos') - .15;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Te salen en el talón', 'o en los dedos?', lt - .05, RY);
    }
  });
  P.cierre();
}
