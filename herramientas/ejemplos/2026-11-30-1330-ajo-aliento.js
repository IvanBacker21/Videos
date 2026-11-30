// Short 30-nov 13:30 · CARTULINA CHIBI: ¿por qué el aliento a ajo te dura horas aunque te laves los dientes?
// El ajo trae compuestos de azufre; uno (sulfuro de alil metilo) no se descompone en la digestión: pasa a la sangre y sale por los pulmones
// durante horas, por eso el cepillo o el chicle casi no sirven. Truco: manzana cruda (Ohio State, 2016) o leche (2010) reducen esos compuestos.
// Fuentes: Popular Science, NPR (Science of stink), PubMed 27649517, PubMed 20722910.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-30-1330-ajo-aliento.json OUT ../ejemplos/2026-11-30-1330-ajo-aliento.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, blob, tubo } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, VERDE = 0xa8e070;
  const cocina = (o) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const CAM = (lt, d = 0) => cam([0, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  // diente de ajo de cartulina (gota con punta arriba, rayitas) con carita opcional
  const ajo = (pos, r = .2, cara = true, padre = null) => { const g = group(pos, padre);
    PM.pz(blob([[0, r * 1.25], [r * .25, r * .9], [r * .75, r * .2], [r * .7, -r * .55], [0, -r * .78], [-r * .7, -r * .55], [-r * .75, r * .2], [-r * .25, r * .9]]), 0xfff4dc, [0, 0, 0], g, { tinta: .014, papel: .05 });
    for (const x of [-.35, .3]) PM.det(tubo([[x * r, r * .7], [x * r * 1.4, -r * .1], [x * r, -r * .6]], r * .04, r * .04), 0xe8d6b0, [0, 0, .014], g);
    PM.det(F.elipse(r * .14, r * .05), 0xd8c08a, [0, -r * .74, .015], g);
    if (cara) { for (const sx of [-1, 1]) PM.det(F.elipse(r * .08, r * .12), 0x1f1b2e, [sx * r * .22, 0, .018], g);
      for (const sx of [-1, 1]) PM.det(F.elipse(r * .1, r * .05), 0xffb0a8, [sx * r * .42, -r * .16, .018], g);
      PM.det(F.arco(r * .14, r * .05, Math.PI * 1.15, Math.PI * 1.85), 0x7a1f30, [0, -r * .08, .018], g); }
    return g; };
  // cepillo de dientes (cerdas a la izquierda, mango hacia +x) con espuma
  const cepillo = (pos, padre) => { const g = group(pos, padre);
    PM.pz(F.rect(.5, .06, .03), 0x3dd1c0, [.22, 0, 0], g, { tinta: .01, papel: .03 });
    PM.pz(F.rect(.12, .07, .02), 0xffffff, [-.02, .06, .01], g, { tinta: .01, papel: false });
    g.esp = [[-.08, .1, .04], [.02, .13, .035], [-.03, -.05, .03], [.06, .09, .03]].map(([x, y, r]) => PM.pz(F.circ(r), 0xffffff, [x, y, .03], g, { tinta: .008, papel: false }));
    return g; };
  // brillito (estrellita) que hace pop
  const brillo = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); PM.pz(F.estrella(4, .14, .05), 0xffe066, [0, 0, 0], g, { tinta: .01, papel: .03 }); return g; };

  // ---------- 1 · gancho: se lava los dientes… y sopla nube verde de ajo ----------
  escena('gancho', {
    setup() { const k = cocina();
      this.aj = ajo([.15, k.topY + .2, -1.0], .22, false); this.aj2 = ajo([.38, k.topY + .16, -1.0], .17, false); this.aj2.rotation.z = -.3;
      this.p = PM.chibi([-.72, .02, .35], { logo: true, boca: 'apretada', mira: 1, escala: .8 });
      this.c = cepillo([.06, -.26, .1], this.p.head);
      this.al = PM.aliento([.28, -.27, .06], this.p.head, { n: 5, color: VERDE, vel: .9 });
      this.q = PM.chibi([.82, .02, .3], { ropa: 0xff8a3d, pelo: 'cola', colPelo: 0x5a3220, boca: 'feliz', mira: -1, escala: .74 });
    },
    update(lt, c) {
      const t = tw(lt), tl = c.w('laves') + .05, ts = tl + .25, tq = ts + .35;
      // se cepilla hasta "laves", suelta el cepillo y sopla
      const kc = 1 - ease(cl((t - tl) / .2)); this.c.position.x = .06 + Math.sin(t * 22) * .05 * kc; this.c.scale.setScalar(Math.max(.001, kc));
      this.c.esp.forEach((e, i) => e.scale.setScalar(Math.max(.001, .8 + .3 * Math.sin(t * 9 + i * 2))));
      const br = this.p.brazos[1]; br.rotation.z = br.r0 + lerp(2.5, .3, ease(cl((t - tl) / .25))) + Math.sin(t * 22) * .08 * kc;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .15 - Math.sin(t * 2.4) * .05;
      this.p.boca(t > ts ? 'abierta' : 'apretada'); this.al.update(t - ts, ease(cl((t - ts) / .2)), 1, 1.1, 1.2);
      A.parpadea(this.p, t + 1.1, .3); respira(this.p, t); if (t < tl) habla(this.p, t, 0);
      // el cuate huele… y se tapa la nariz
      const kq = ease(cl((t - tq) / .25));
      A.parpadea(this.q, t + .4, 1.6); respira(this.q, t, .02, 1);
      const bq = this.q.brazos[1]; bq.rotation.z = bq.r0 + lerp(.2, 2.75, kq) + Math.sin(t * 10) * .04 * kq;
      this.q.brazos[0].rotation.z = this.q.brazos[0].r0 - .15 - Math.sin(t * 2.2) * .05;
      this.q.boca(t > tq ? 'apretada' : 'feliz'); A.preocupa(this.q, kq); A.ladea(this.q, .5 * kq, -1);
      this.q.position.x = .82 + .12 * kq + Math.sin(t * 25) * .01 * kq;
      c.ev('whoosh', .05, .4); if (t > ts) c.ev('whoosh', ts, .6); if (t > tq) c.ev('pop', tq, .4);
      CAM(lt, .35);
      if (t > tq) etiqueta('¡SIGUE OLIENDO!', [0, 2.55, .9], lt - tq, 46, '#7fcf4a', true);
      rotulo('¿Por qué el aliento', 'a AJO no se quita?', lt - .05, RY);
    }
  });

  // ---------- 2 · el ajo trae azufre que tu panza no logra deshacer ----------
  escena('azufre', {
    setup() { cocina();
      this.cu = PM.cuerpoCorte([.28, .9, .5], { n: 6 }); this.cu.scale.setScalar(.72); sinSombra(this.cu);
      this.aj = ajo([0, 0, .1], .17, true, this.cu);
      this.p = PM.chibi([-1.15, .02, 1.0], { logo: true, boca: 'feliz', mira: 1, escala: .48 }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('ajo') - .1, tz = c.w('azufre') - .1, tp = c.w('panza') - .15, tn = c.w('no') - .05, td = c.w('deshacer.') - .1;
      // el diente de ajo cae a la boca, baja por el esófago y en la panza se vuelve bolitas de azufre
      const ka = cl((t - ta) / .35), ke = ease(cl((t - ta - .35) / Math.max(.4, tz - ta - .45)));
      const [ex, ey] = this.cu.esofago(ke); this.aj.position.set(ka < 1 ? 0 : ex, ka < 1 ? lerp(2.3, 1.06, ease(ka)) : ey, .1);
      this.aj.scale.setScalar(t < ta ? .001 : t > tz ? Math.max(.001, 1 - cl((t - tz) / .15)) : lerp(1, .7, ke)); this.aj.rotation.z = Math.sin(t * 8) * .2;
      this.cu.bolitas(t, pop(t, tz, .35), 0, 0); this.cu.cara(t > ta && t < ta + .4 ? 'abierta' : t > tn ? 'duda' : 'feliz');
      // los jugos dan vueltas… y salen botados
      this.cu.jugos(t, pop(t, tp, .35), ease(cl((t - tn) / .3)) * (1 - .3 * Math.sin(cl((t - tn) / .5) * Math.PI)));
      this.cu.respira(t, .3); A.parpadea(this.cu, t + .6, .9);
      A.parpadea(this.p, t + .7, .5); respira(this.p, t); habla(this.p, t);
      const kp = ease(cl((t - tz) / .3)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.9, kp) + Math.sin(t * 6) * .06;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - Math.sin(t * 2.5) * .05; this.p.boca(t > tz ? 'abierta' : 'feliz'); A.ladea(this.p, .2 * kp, -1);
      c.ev('whoosh', .05, .4); if (t > ta) c.ev('whoosh', ta, .4); if (t > tz) c.ev('pop', tz, .4); if (t > tn) c.ev('crack', tn, .4); if (t > td) c.ev('ding', td, .4);
      CAM(lt, .25);
      if (t > tz && t < tn) etiqueta('AZUFRE', [0, 2.55, .9], lt - tz, 52, '#ffd640', true);
      if (t > tn) etiqueta('¡NO LO DESHACE!', [0, 2.55, .9], lt - tn, 46, '#ffffff', true);
      rotulo('El ajo trae', 'AZUFRE', lt - .05, RY);
    }
  });

  // ---------- 3 · pasa a la sangre y sale por los pulmones ----------
  escena('pulmones', {
    setup() { cocina();
      this.cu = PM.cuerpoCorte([.28, .9, .5], { n: 6 }); this.cu.scale.setScalar(.72); sinSombra(this.cu);
      this.al = PM.aliento([.28 + .05, .9 + 1.06 * .72, .62], null, { n: 5, color: VERDE, vel: .9 });
      this.p = PM.chibi([-1.15, .02, 1.0], { logo: true, boca: 'feliz', mira: 1, escala: .48 }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sangre') - .1, tu = c.w('pulmones:') - .1, th = c.w('¡hueles') - .1;
      // primero viajan por la sangre hasta los pulmones; luego suben y salen por la boca
      if (t < tu) this.cu.bolitas(t, 1, t < ts ? 0 : 0, t < ts ? 0 : .6, .55); else this.cu.bolitas(t, 1, .3, 1, .5);
      this.cu.respira(t, t > tu ? 1 : .3); this.cu.jugos(t, 0);
      this.al.update(t - th, ease(cl((t - th) / .2)), 1, 1.0, 1.1); this.cu.cara(t > th ? 'abierta' : 'feliz'); A.parpadea(this.cu, t + .2, .9);
      A.parpadea(this.p, t + 1.4, .5); respira(this.p, t); habla(this.p, t);
      const kh = ease(cl((t - th) / .3));
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.3, 1.8, ease(cl((t - ts) / .3))) + Math.sin(t * 5) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.2, 2.6, kh) - Math.sin(t * 9) * .04 * kh;
      this.p.boca(t > th ? 'apretada' : 'abierta'); A.preocupa(this.p, kh);
      c.ev('whoosh', .05, .4); if (t > ts) c.ev('whoosh', ts, .5); if (t > tu) c.ev('pop', tu, .4); if (t > th) c.ev('whoosh', th, .6);
      CAM(lt, .25);
      if (t > ts && t < tu) etiqueta('SANGRE', [0, 2.55, .9], lt - ts, 52, '#ff6b5b', true);
      if (t > tu && t < th) etiqueta('PULMONES', [0, 2.55, .9], lt - tu, 50, '#ff8fa8', true);
      if (t > th) etiqueta('¡DESDE ADENTRO!', [0, 2.55, .9], lt - th, 46, '#7fcf4a', true);
      rotulo('Hueles a ajo', 'desde ADENTRO', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: manzana cruda o vaso de leche > chicle ----------
  escena('truco', {
    setup() { const k = cocina();
      this.p = PM.chibi([-.85, .02, .35], { logo: true, boca: 'abierta', mira: 1, escala: .78 });
      this.al = PM.aliento([.28, -.27, .06], this.p.head, { n: 5, color: VERDE, vel: .9 });
      this.ol = PM.olor([-.3, 1.4, .5], VERDE);
      this.m = PM.manzana([.2, k.topY + .3, -.5], .3);
      this.v = PM.vasoHielos([.85, k.topY, -.5], { n: 0, liquido: 0xffffff, w: .52, h: .78 }); this.v.llena(.85); this.v.burbs.forEach(b => b.scale.setScalar(.001)); this.v.espuma.visible = false; this.lc = PM.leche([1.15, k.topY, -.75], .85);
      this.br = [[-.55, 1.9], [-.05, 2.15], [.45, 1.75], [-.3, 1.45], [.15, 1.4]].map(([x, y]) => brillo([x, y, .7], .9));
      this.ch = PM.chicle([.55, 2.0, .7], .16, null, { cara: true }); this.x = PM.marca([.85, 2.15, .75], false, .55); sinSombra(this.ch); sinSombra(this.x); this.br.forEach(sinSombra); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('manzana') - .15, tl = c.w('leche') - .15, ta = c.w('apagan') - .1, tc = c.w('chicle.') - .25;
      this.m.scale.setScalar(pop(t, tm, .35)); this.m.rotation.z = Math.sin(t * 3) * .05;
      this.v.scale.setScalar(pop(t, tl, .35)); this.lc.scale.setScalar(.85 * pop(t, tl - .1, .35)); this.lc.update(t);
      // la nube verde se apaga con brillitos
      const kv = 1 - ease(cl((t - ta) / .5)); this.al.update(t, kv, 1, 1.0, 1.1); this.ol.update(t, kv * .9, .1);
      this.br.forEach((b, i) => { const k = pop(t, ta + i * .07, .3) * (1 - ease(cl((t - ta - .9 - i * .05) / .3))); b.scale.setScalar(Math.max(.001, .9 * k)); b.rotation.z = t * 2 + i; });
      // el chicle… no sirve tanto
      this.ch.scale.setScalar(pop(t, tc, .3)); this.ch.rotation.z = Math.sin(t * 5) * .1; this.x.scale.setScalar(.55 * pop(t, tc + .2, .3));
      A.parpadea(this.p, t + .9, .6); respira(this.p, t); habla(this.p, t);
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.8, ease(cl((t - tm) / .3))) + Math.sin(t * 6) * .06;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.2, 2.4, ease(cl((t - ta) / .3))) - Math.sin(t * 7) * .05 * (t > ta ? 1 : 0);
      this.p.boca(t > ta ? 'feliz' : 'abierta'); A.ladea(this.p, t > tl && t < ta ? .25 : 0, -1);
      c.ev('whoosh', .05, .4); if (t > tm) c.ev('pop', tm, .4); if (t > tl) c.ev('pop', tl, .4); if (t > ta) c.ev('ding', ta, .6); if (t > tc + .2) c.ev('crack', tc + .2, .4);
      CAM(lt, .3);
      if (t < ta) etiqueta('TRUCO', [0, 2.55, .9], lt - Math.max(0, tm), 52, '#ffd640', true);
      else if (t < tc) etiqueta('¡LO APAGAN!', [0, 2.55, .9], lt - ta, 50, '#ffffff', true);
      else etiqueta('MEJOR QUE EL CHICLE', [0, 2.55, .9], lt - tc, 40, '#ffffff', true);
      rotulo('Truco: manzana', 'o leche', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿ajo sin miedo o lo evitas antes de una cita? ----------
  escena('remate', {
    setup() { const k = cocina();
      this.aj = ajo([-.95, k.topY + .2, -1.0], .2, false); this.aj2 = ajo([1.0, k.topY + .17, -1.0], .17, false); this.aj2.rotation.z = .3;
      this.p = PM.chibi([0, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'SIN MIEDO', 0x2ec4a6, '#1f8f78'], [1, 'LO EVITO', 0xff6b5b, '#e0453a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('sin') - .2, tb = c.w('evitas') - .2, tmi = c.w('miedo'), tci = c.w('cita?');
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35) * (1 + .18 * Math.sin(cl((t - [tmi, tci][i]) / .3) * Math.PI))); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6); if (t > tmi) c.ev('whoosh', tmi, .4); if (t > tci) c.ev('ding', tci, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Ajo sin miedo', 'o lo evitas?', lt - .05, RY);
    }
  });
  P.cierre();
}
