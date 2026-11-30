// Short 30-nov 18:00 · CARTULINA CHIBI: ¿por qué, aunque haga frío, terminas sacando un pie de la cobija?
// Para dormirte, la temperatura interna baja un poco; manos y pies tienen anastomosis arteriovenosas que se abren y sueltan calor
// (el pie afuera funciona como radiador). Sorpresa: con pies fríos, calcetines ayudan: pies tibios dilatan esos vasos y te duermes antes
// (Kräuchi et al., Nature 1999 "Warm feet promote the rapid onset of sleep"). Fuentes: Science ABC, Amerisleep, Nature 1999.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-30-1800-pie-cobija.json OUT ../ejemplos/2026-11-30-1800-pie-cobija.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0x9db4e8, COB = 0x7b5cff;
  const recamara = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cuarto({ noche: true, pared: PARED, piso: 0xb98a62, ventana: o.ventana ?? [-.75, 2.15], cuadro: o.cuadro ?? [.95, 2.2, -2.6], cortina: 0xff8fa8 });
    luces({ pos: [-3, 5, 8], hemi: 1.6, sol: 1.35, radio: 6 }); return k; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  // cama con el protagonista acostado y tapado; el pie (PM.pie) sale por el lado de los pies, debajo de la orilla de la cobija
  //   (boca arriba: el pie va girado 90°, dedos hacia arriba y planta hacia +x; pi.sale(k) lo saca de debajo de la cobija)
  const camaTapado = (x = 0) => { const c = PM.cama([x, 0, 0], { w: 2.3, color: COB }); c.cobija.position.x = .1; c.cobija.position.y -= .04; c.cobija.scale.x = .7;
    const p = PM.chibi([0, 0, 0], { logo: true, boca: 'apretada', mira: 1, escala: .52 }); p.piernas.forEach(l => l.visible = false);
    const piv = PM.acuesta(p, c, -.05);
    const pi = PM.pie([.55, .74, .2], { s: .75 }, c); pi.rotation.z = Math.PI / 2; pi.asoma(1); sinSombra(pi);
    pi.sale = k => { pi.position.x = lerp(.55, 1.04, k); };
    return { c, p, piv, pi }; };
  // radiador de cartulina (aletas blancas) con ondas de calor
  const radiador = (pos) => { const g = group(pos); for (let i = 0; i < 5; i++) PM.pz(F.rect(.11, .55, .04), 0xf2f2f2, [-.24 + i * .12, .3, 0], g, { tinta: .012, papel: .03 });
    PM.pz(F.rect(.66, .06, .03), 0xd0d4dc, [0, .05, .03], g, { tinta: .01, papel: false }); PM.pz(F.rect(.66, .06, .03), 0xd0d4dc, [0, .55, .03], g, { tinta: .01, papel: false });
    g.on = PM.ondasCalor([0, .8, .05], g, { n: 3, largo: .35, sep: .16 }); return g; };
  // cobija vista de cerca (orilla con costura) para las tomas del pie
  const cobijaCerca = (x) => { const g = group([x, .9, .5]); PM.pz(F.rect(1.6, 1.5, .06), COB, [0, 0, 0], g, { tinta: .018, papel: .05 });
    for (let i = 0; i < 4; i++) PM.det(F.rect(.06, 1.4, .01), 0x6447d6, [-.6 + i * .4, 0, .035], g);
    PM.det(F.rect(.05, 1.4, .01), 0xffffff, [.7, 0, .036], g); return g; };

  // ---------- 1 · gancho: tapado con frío… y un pie se sale solo ----------
  escena('gancho', {
    setup() { recamara(); const b = camaTapado(); Object.assign(this, b);
      this.al = PM.aliento([-.3, -.27, .06], this.p.head, { n: 4, color: 0xffffff, vel: .8 }); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frío,') - .1, tp = c.w('pie') - .45, tc = c.w('cobija?');
      A.parpadea(this.p, t + 1.2, .35); habla(this.p, t);
      // vaho de frío y tiembla un poquito
      this.al.update(t, 1, -1, .9, .9); this.piv.position.y = this.c.topY + .05 + .17 + Math.sin(t * 30) * .006 * (t < tp ? 1 : 0);
      // el pie se asoma solo; el protagonista lo descubre
      const ka = ease(cl((t - tp) / .5)); this.pi.sale(ka); this.pi.in.rotation.z = Math.sin(t * 4) * .06 * ka;
      const kv = ease(cl((t - tp - .3) / .3)); A.preocupa(this.p, .6 * kv); this.p.boca(t > tp + .3 ? 'abierta' : 'apretada');
      this.p.head.ojos?.forEach(e => { e.scale.x = 1 + .25 * kv; });
      c.ev('whoosh', .05, .4); if (t > tf) c.ev('crack', tf, .3); if (t > tp) c.ev('whoosh', tp, .5); if (t > tc) c.ev('pop', tc, .4);
      CAM(lt, .3);
      if (t > tf && t < tp + .3) etiqueta('¡QUÉ FRÍO!', [0, 2.6, .9], lt - tf, 48, '#8fd3ff', true);
      if (t > tp + .3) etiqueta('¡UN PIE AFUERA!', [0, 2.6, .9], lt - tp - .3, 46, '#ffffff', true);
      rotulo('¿Por qué sacas un pie', 'de la COBIJA?', lt - .05, RY);
    }
  });

  // ---------- 2 · para dormir, el cuerpo baja un poquito su temperatura ----------
  escena('temperatura', {
    setup() { const k = recamara(); this.v = k.ventana;
      this.lu = PM.luna([-.75, 2.15, -2.3], .26, { cara: true, expr: 'feliz' }); this.lu.scale.setScalar(.001);
      this.p = PM.chibi([-.6, .02, .35], { logo: true, boca: 'feliz', mira: 1, escala: .75 });
      this.z = P.zzz([-.05, 2.05, .8]); sinSombra(this.z);
      this.te = PM.termometro([.75, .25, .4], { h: 1.7, color: 0xff4d5e, copo: false }); this.te.scale.setScalar(.001); sinSombra(this.te);
      this.fl = PM.flechaAire([1.12, 1.25, .45], null, 1.1); this.fl.rotation.z = -Math.PI / 2; this.fl.color(0x3d9bff); },
    update(lt, c) {
      const t = tw(lt), td = c.w('dormirte,') - .1, tc = c.w('cuerpo') - .15, tb = c.w('bajar') - .1, tq = c.w('poquito');
      this.lu.scale.setScalar(pop(t, td, .35)); this.z.scale.setScalar(.7 * pop(t, td + .1, .3)); this.z.update(t, 1);
      this.te.scale.setScalar(pop(t, tc, .35)); this.te.nivel(lerp(.78, .58, ease(cl((t - tb) / .8))));
      const kf = t > tb ? Math.max(0, Math.sin(cl((t - tb) / 1.2) * Math.PI)) : 0; this.fl.visible = kf > .02; this.fl.scale.setScalar(Math.max(.001, 1.1 * kf)); this.fl.position.y = 1.35 - .25 * cl((t - tb) / 1.2);
      A.parpadea(this.p, t + .5, .5); respira(this.p, t); habla(this.p, t);
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.6, ease(cl((t - tc) / .3))) + Math.sin(t * 5) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - Math.sin(t * 2.4) * .05;
      this.p.boca(t > tb ? 'abierta' : 'feliz'); A.ladea(this.p, t > tq ? .25 : 0, -1);
      c.ev('whoosh', .05, .4); if (t > td) c.ev('pop', td, .4); if (t > tc) c.ev('pop', tc, .4); if (t > tb) c.ev('whoosh', tb, .5); if (t > tq) c.ev('ding', tq, .4);
      CAM(lt, .25);
      if (t > td && t < tb) etiqueta('PARA DORMIR…', [0, 2.6, .9], lt - td, 46, '#ffffff', true);
      if (t > tb) etiqueta('¡BAJA UN POQUITO!', [0, 2.6, .9], lt - tb, 44, '#8fd3ff', true);
      rotulo('Para dormir, tu cuerpo', 'se ENFRÍA un poquito', lt - .05, RY);
    }
  });

  // ---------- 3 · los pies tienen vasitos que se abren: radiador ----------
  escena('radiador', {
    setup() { recamara();
      this.cb = cobijaCerca(-1.35); sinSombra(this.cb);
      this.pi = PM.pie([.6, .45, .3], { s: 2.6 }); this.pi.rotation.z = Math.PI / 2; sinSombra(this.pi);
      this.on = PM.ondasCalor([.95, 1.05, .6], null, { n: 3, largo: .45, sep: .22 }); this.on.rotation.z = -Math.PI / 2;
      this.r = radiador([1.0, .05, .6]); this.r.scale.setScalar(.001); sinSombra(this.r); sinSombra(this.on); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('vasitos') - .15, ta = c.w('abren') - .1, ts = c.w('soltar') - .1, tr = c.w('radiador.') - .2;
      this.pi.asoma(1); this.pi.in.rotation.z = Math.sin(t * 2.5) * .015;
      this.pi.vasos(t, t < tv ? 0 : t < ta ? .02 + .08 * ease(cl((t - tv) / .3)) : .1 + .9 * ease(cl((t - ta) / .4)));
      this.pi.vs.forEach((v, i) => { if (t < ta) v.scale.setScalar(pop(t, tv + i * .08, .3)); else v.scale.setScalar(1); });
      this.on.update(t, ease(cl((t - ts) / .4)) * 1.2);
      this.r.scale.setScalar(.7 * pop(t, tr, .35)); this.r.on.update(t, t > tr ? 1 : 0);
      c.ev('whoosh', .05, .4); if (t > tv) c.ev('pop', tv, .4); if (t > ta) c.ev('whoosh', ta, .5); if (t > ts) c.ev('whoosh', ts, .4); if (t > tr) c.ev('ding', tr, .5);
      CAM(lt, .2);
      if (t > tv && t < ta) etiqueta('VASITOS ESPECIALES', [0, 2.6, .9], lt - tv, 40, '#ffffff', true);
      else if (t > ta && t < tr) etiqueta('¡SE ABREN!', [0, 2.6, .9], lt - ta, 50, '#ff6b5b', true);
      else if (t > tr) etiqueta('¡COMO UN RADIADOR!', [0, 2.6, .9], lt - tr, 42, '#ffd640', true);
      rotulo('Tu pie es un', 'RADIADOR', lt - .05, RY);
    }
  });

  // ---------- 4 · sorpresa: pies helados → calcetines → se abren los vasitos → ¡a dormir! ----------
  escena('calcetines', {
    setup() { recamara();
      this.A = group([0, 0, 0]); this.B = group([0, 0, 0]);
      this.cb = cobijaCerca(-1.35); this.A.add(this.cb); sinSombra(this.cb);
      this.pi = PM.pie([.6, .45, .3], { s: 2.6 }, this.A); this.pi.rotation.z = Math.PI / 2; this.pi.asoma(1); sinSombra(this.pi);
      this.cs = [[1.0, 1.95], [1.15, 1.2], [.95, .45]].map(([x, y]) => { const s = PM.pz(F.estrella(6, .12, .04), 0xbfe6ff, [x, y, .7], this.A, { tinta: .01, papel: .03 }); return sinSombra(s); });
      this.on = PM.ondasCalor([.95, 1.05, .6], this.A, { n: 3, largo: .45, sep: .22, color: 0xff8a3d }); this.on.rotation.z = -Math.PI / 2; sinSombra(this.on);
      const b = camaTapado(); this.B.add(b.c); Object.assign(this, { c: b.c, p: b.p, piv: b.piv, pb: b.pi }); this.pb.sale(1); this.pb.calcetin(1);
      this.z = P.zzz([-.75, 1.6, .9]); sinSombra(this.z); this.B.add(this.z); },
    update(lt, c) {
      const t = tw(lt), th = c.w('helados,') - .15, tc = c.w('calcetines;') - .2, tk = c.w('calientitos') - .1, ta = c.w('abren') - .1, td = c.w('duermes') - .15;
      const B = t > td; this.A.visible = !B; this.B.visible = B;
      // pie helado (azul y temblando) → calcetín → tibio → vasitos abiertos
      const kc = ease(cl((t - tc) / .35)), kt = ease(cl((t - tk) / .5));
      this.pi.frio(1 - kc * .3); this.pi.tiembla(t, (1 - kt) * (t > th - .3 ? 1 : .4)); this.pi.calcetin(kc > .01 ? 1 : 0); this.pi.cal.scale.setScalar(pop(t, tc, .35));
      this.cs.forEach((s, i) => { s.scale.setScalar(Math.max(.001, (1 - kt) * (.8 + .2 * Math.sin(t * 4 + i)))); s.rotation.z = t * .8 + i; });
      this.on.update(t, kt); this.pi.vasos(t, t < ta ? 0 : ease(cl((t - ta) / .4)));
      this.pi.vs.forEach((v, i) => v.scale.setScalar(t < ta ? .001 : pop(t, ta + i * .06, .3)));
      // ¡pum! dormido con calcetines
      if (B) { A.parpadea(this.p, t, 99); PM.ojos(this.p, .1); this.p.boca('apretada'); this.piv.position.y = this.c.topY + .05 + .17 + Math.abs(Math.sin(t * 2)) * .01;
        const kb = pop(t, td, .3); this.c.scale.set(1, 1 + .06 * (1 - Math.min(1, kb)), 1); this.z.scale.setScalar(.7 * pop(t, td + .2, .3)); this.z.update(t, 1); }
      c.ev('whoosh', .05, .4); if (t > th) c.ev('crack', th, .4); if (t > tc) c.ev('pop', tc, .4); if (t > ta) c.ev('whoosh', ta, .5); if (t > td) c.ev('pop', td, .6);
      if (B) CAM(lt - td, .25); else CAM(lt, .2);
      if (t < th) etiqueta('SORPRESA', [0, 2.6, .9], lt, 50, '#ffd640', true);
      else if (t < tc) etiqueta('PIES HELADOS', [0, 2.6, .9], lt - th, 48, '#8fd3ff', true);
      else if (t < ta) etiqueta('¡CALCETINES!', [0, 2.6, .9], lt - tc, 48, '#ffffff', true);
      else if (t < td) etiqueta('¡SE ABREN!', [0, 2.6, .9], lt - ta, 50, '#ff8a3d', true);
      else etiqueta('¡TE DUERMES MÁS RÁPIDO!', [0, 2.6, .9], lt - td, 36, '#ffffff', true);
      rotulo('Sorpresa: ponte', 'CALCETINES', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿un pie afuera o calcetines? ----------
  escena('remate', {
    setup() { recamara();
      this.p = PM.chibi([0, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'UN PIE AFUERA', 0x7b5cff, '#5a3fd6'], [1, 'CALCETINES', 0xe8423c, '#c8322c']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('pie') - .25, tb = c.w('calcetines?') - .2, taf = c.w('afuera'), tce = c.w('calcetines?') + .3;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35) * (1 + .18 * Math.sin(cl((t - [taf, tce][i]) / .3) * Math.PI))); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6); if (t > taf) c.ev('whoosh', taf, .4); if (t > tce) c.ev('ding', tce, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Un pie afuera', 'o calcetines?', lt - .05, RY);
    }
  });
  P.cierre();
}
