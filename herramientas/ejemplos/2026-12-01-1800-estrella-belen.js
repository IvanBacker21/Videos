// Short 1-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 3: ¿qué fue en realidad la estrella de Belén?
// Ideas que proponen astrónomos (sin afirmar cuál fue ni opinar sobre la fe): conjunción triple de Júpiter y Saturno (año 7 a. C., Kepler),
// un cometa que registraron astrónomos chinos (hacia el 5 a. C.) o una nova/supernova. La ciencia no ha podido confirmar ninguna.
// Fuentes: National Geographic en Español (5 teorías), Maldita Ciencia, Xataka.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-01-1800-estrella-belen.json OUT ../ejemplos/2026-12-01-1800-estrella-belen.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, ORO = 0xffd640, NOCHE = 0x2b3466;
  // desierto de noche SIN la estrellota del fondo (la estrella del short la ponemos nosotros)
  const desierto = () => { ambiente({ top: NOCHE, bottom: NOCHE, fog: NOCHE, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.desierto({ noche: true });
    const raiz = group([0, 0, 0]).parent; raiz?.children.forEach(o => { const q = o.position; if (Math.abs(q.x - 1.1) < .01 && Math.abs(q.y - 3.4) < .01 && Math.abs(q.z + 3.8) < .01) o.visible = false; });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // estrella dorada de cartulina con halo (y cola opcional, como en los nacimientos)
  const estrella = (pos, r = .35, o = {}) => { const g = group(pos);
    g.halo = PM.pz(F.circ(r * 1.18), 0xffe7a0, [0, 0, -.06], g, { tinta: false, papel: .03 });
    if (o.cola) { g.cola = group([0, 0, -.03], g); PM.pz(F.poly([[0, r * .3], [-r * 3.2, -r * 1.6], [-r * 3.4, -r * 2.1], [r * .25, -r * .2]]), 0xffc23d, [0, 0, 0], g.cola, { tinta: .014, papel: .05 }); }
    g.cuerpo = PM.pz(F.estrella(5, r, r * .45), ORO, [0, 0, 0], g, { tinta: .016, papel: .06 }); PM.det(F.estrella(5, r * .5, r * .22), 0xfff6c8, [0, 0, .02], g.cuerpo);
    g.brilla = t => g.halo.scale.setScalar(1 + .12 * Math.sin(t * 4)); return g; };
  // destello de cartulina (estrellota de muchas puntas, amarilla con centro blanco)
  const destello = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.estrella(12, .9, .42), 0xffe066, [0, 0, 0], g, { tinta: .014, papel: .04 }); PM.det(F.estrella(12, .55, .28), 0xffffff, [0, 0, .02], g); return g; };
  // astrónomo chino antiguo: túnica roja y gorrito negro con alitas
  const astronomo = (pos, esc) => { const p = PM.chibi(pos, { ropa: 0xc0392b, falda: 0xc0392b, pantalon: 0x5a2a1a, pelo: 'chongo', colPelo: 0x2a1d17, boca: 'feliz', mira: -1, escala: esc });
    const h = group([0, 0, .06], p.head);
    PM.pz(P.blob([[-.46, .5], [-.42, .7], [-.2, .84], [.2, .84], [.42, .7], [.46, .5]]), 0x2a2a33, [0, 0, 0], h, { tinta: .016, papel: .05 });
    PM.det(F.rect(.94, .08, .02), 0xc9a13b, [0, .52, .02], h);
    for (const sx of [-1, 1]) PM.pz(F.rect(.42, .07, .03), 0x2a2a33, [sx * .66, .68, -.01], h, { tinta: .012, papel: false });
    return p; };
  // pergamino con renglones que se van escribiendo y un dibujito de cometa
  const pergamino = (pos) => { const g = group(pos);
    PM.pz(F.rect(.5, .6, .02), 0xfbefcf, [0, 0, 0], g, { tinta: .014, papel: .06 });
    for (const y of [.32, -.32]) PM.pz(F.rect(.6, .06, .04), 0x8a5a2b, [0, y, .02], g, { tinta: .012, papel: false });
    g.renglones = [.16, .06, -.04].map(y => { const r = group([-.18, y, .02], g); PM.det(F.rect(.36, .025, .004), 0x2a1d17, [.18, 0, 0], r); return r; });
    g.dibujo = group([.0, -.17, .02], g); PM.det(F.circ(.035), 0x2a1d17, [.09, 0, 0], g.dibujo); PM.det(F.poly([[.08, .025], [-.15, .05], [-.15, -.05], [.08, -.025]]), 0x2a1d17, [0, 0, 0], g.dibujo);
    g.escribe = k => { g.renglones.forEach((r, i) => r.scale.x = Math.max(.001, cl(k * 4 - i))); g.dibujo.scale.setScalar(Math.max(.001, cl(k * 4 - 3))); };
    g.escribe(0); return g; };
  const cp = () => PM.copos({ n: 9, y0: .2, y1: 3.3 });

  // ---------- 1 · gancho: nacimiento de noche y una estrella dorada con signo de interrogación ----------
  escena('gancho', {
    setup() { desierto(); this.es = PM.establo([-.5, .02, -.5], { s: .95 });
      this.st = estrella([-.2, 1.85, .2], .4); this.q = PM.pregunta([0, -.02, .04], .9, 0x7a3fc4, this.st);
      this.p = PM.chibi([.88, .02, .55], { logo: true, boca: 'feliz', mira: -1, escala: .62 }); this.cp = cp(); },
    update(lt, c) {
      const t = tw(lt), te = c.w('estrella') - .15;
      this.es.brillo(t); this.cp.update(t);
      this.st.scale.setScalar(pop(t, .05, .45)); this.st.rotation.z = Math.sin(t * 2) * .08; this.st.brilla(t);
      this.q.scale.setScalar(.9 * (1 + .1 * Math.sin(t * 5))); this.q.rotation.z = Math.sin(t * 3) * .15;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t); habla(this.p, t);
      const kb = ease(cl((t - .2) / .35)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 2.3, kb) + Math.sin(t * 5) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - Math.sin(t * 2.5) * .05; A.ladea(this.p, .18 * kb, -1);
      this.p.boca(t > te ? 'abierta' : 'feliz');
      c.ev('ding', .05, .5); if (t > te) c.ev('pop', te, .4);
      CAM(lt, .35, .05);
      if (t > te) etiqueta('¿QUÉ FUE?', [0, 2.6, .9], lt - te, 54, '#ffd640', true);
      rotulo('Navidad Cósmica', 'episodio 3', lt - .05, RY);
    }
  });

  // ---------- 2 · idea 1: Júpiter y Saturno se juntan tres veces hasta verse como un solo punto ----------
  escena('planetas', {
    setup() { desierto(); this.xc = .18;
      this.j = PM.jupiter([this.xc - .85, 1.7, .2], .27); this.s = PM.saturno([this.xc + .85, 1.7, .26], .25);
      this.d = destello([this.xc, 1.7, .4], .55);
      this.p = PM.chibi([-1.0, .02, .9], { logo: true, boca: 'feliz', mira: 1, escala: .5 }); this.cp = cp(); },
    update(lt, c) {
      const t = tw(lt), tj = c.w('Júpiter') - .1, ts = c.w('Saturno') - .1, tn = c.w('juntaron') - .15, th = c.w('hace') - .1;
      this.cp.update(t);
      // tres acercamientos: se juntan, se separan… y a la tercera quedan como un solo punto
      const T = .62; let d = .85, n = 0;
      if (t > tn) { const u = (t - tn) / T; n = Math.min(3, Math.floor(u + .5)); d = u < 2.5 ? .16 + .69 * (.5 + .5 * Math.cos(u * Math.PI * 2)) * lerp(1, .55, cl(u / 2.5)) : lerp(.16 + .69 * (.5 + .5 * Math.cos(2.5 * Math.PI * 2)) * .55, 0, ease(cl((u - 2.5) / .5))); }
      this.j.position.x = this.xc - d; this.s.position.x = this.xc + d;
      this.j.scale.setScalar(pop(t, tj, .35)); this.s.scale.setScalar(pop(t, ts, .35));
      this.j.rotation.z = Math.sin(t * 1.5) * .05; this.s.rotation.z = Math.sin(t * 1.3 + 1) * .05;
      const tm = tn + 3 * T, km = ease(cl((t - tm) / .35));
      this.d.scale.setScalar(t < tm ? .001 : Math.max(.001, .55 * spring(cl((t - tm) / .4), 1.4, 7) * (1 + .1 * Math.sin(t * 8)))); this.d.rotation.z = t * .8;
      [this.j, this.s].forEach(g => g.scale.multiplyScalar(lerp(1, .7, km)));
      A.parpadea(this.p, t + .6, .5); respira(this.p, t); habla(this.p, t);
      const kb = ease(cl((t - tj) / .35)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 2.2, kb) + Math.sin(t * 5) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - lerp(0, 1.2, km) - Math.sin(t * 2.5) * .05; A.ladea(this.p, .15 * kb, 1);
      this.p.boca(t > tm ? 'abierta' : 'feliz');
      c.ev('whoosh', .05, .4); if (t > tj) c.ev('pop', tj, .4); if (t > ts) c.ev('pop', ts, .4);
      for (let i = 0; i < 3; i++) { const ti = tn + (i + .5) * T; if (t > ti) c.ev(i < 2 ? 'pop' : 'ding', ti, .4); }
      CAM(lt, .3);
      if (t < tn) etiqueta('JÚPITER + SATURNO', [this.xc, 2.6, .9], lt - Math.max(0, tj), 42, '#ffd640', true);
      else if (t < th) etiqueta(n < 3 ? `¡JUNTOS! ×${Math.max(1, n)}` : '¡TRES VECES!', [this.xc, 2.6, .9], lt - (tn + (Math.max(1, n) - .5) * T), 46, '#ffffff', true);
      else etiqueta('HACE 2 MIL AÑOS', [this.xc, 2.6, .9], lt - th, 44, '#ffd640', true);
      rotulo('Idea 1: Júpiter y', 'Saturno juntitos', lt - .05, RY);
    }
  });

  // ---------- 3 · idea 2: un cometa brillante que anotaron astrónomos chinos ----------
  escena('cometa', {
    setup() { desierto();
      this.co = PM.cometa([-2.4, 2.1, .1], .15, { L: 1.7 }); this.co.rotation.z = -.12;
      this.a = astronomo([.78, .02, .55], .56); this.pg = pergamino([.32, .72, .95]);
      this.p = PM.chibi([-1.0, .02, .7], { logo: true, boca: 'feliz', mira: 1, escala: .48 }); this.cp = cp(); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cometa') - .2, ta = c.w('astrónomos') - .1, tn = c.w('anotaron') - .1;
      this.cp.update(t);
      // el cometa cruza el cielo despacio
      const kx = cl((t - tc + .3) / 4.0); this.co.position.set(lerp(-2.2, 2.4, kx), lerp(2.1, 1.75, kx) + Math.sin(t * 2) * .02, .1); this.co.brilla(t);
      this.co.scale.setScalar(t < tc - .3 ? .001 : 1);
      // el astrónomo voltea al cielo y escribe en su pergamino
      A.parpadea(this.a, t + 1.7, .6); respira(this.a, t, .02, 1); this.a.head.rotation.z = this.a.head.r0 + .12 + Math.sin(t * 2) * .03;
      this.pg.scale.setScalar(pop(t, ta, .35)); this.pg.rotation.z = -.08 + Math.sin(t * 2.2) * .03;
      const kw = cl((t - tn) / 1.2); this.pg.escribe(kw);
      this.a.brazos[0].rotation.z = this.a.brazos[0].r0 - lerp(.2, 1.0, ease(cl((t - ta) / .3))) - (t > tn && kw < 1 ? Math.sin(t * 14) * .12 : 0);
      this.a.brazos[1].rotation.z = this.a.brazos[1].r0 + .25 + Math.sin(t * 2.4) * .05; this.a.boca(t > ta && t < tn ? 'abierta' : 'feliz');
      A.parpadea(this.p, t + .3, .4); respira(this.p, t); habla(this.p, t);
      const kb = ease(cl((t - tc) / .35)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 2.1, kb) + Math.sin(t * 5) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - Math.sin(t * 2.5) * .05; this.p.boca(t > tc && t < ta ? 'abierta' : 'feliz'); A.ladea(this.p, .15 * kb, 1);
      c.ev('whoosh', tc, 1.0); if (t > ta) c.ev('pop', ta, .4); if (t > tn) c.ev('whoosh', tn, .4);
      CAM(lt, .3);
      if (t < ta) etiqueta('¡UN COMETA!', [0, 2.6, .9], lt - Math.max(0, tc), 50, '#bfe9ff', true);
      else if (t < tn) etiqueta('ASTRÓNOMOS CHINOS', [0, 2.6, .9], lt - ta, 42, '#ffffff', true);
      else etiqueta('¡LO ANOTARON!', [0, 2.6, .9], lt - tn, 48, '#ffd640', true);
      rotulo('Idea 2: un cometa', 'brillante', lt - .05, RY);
    }
  });

  // ---------- 4 · idea 3: una estrella que explotó (nova)… y la ciencia aún no sabe cuál fue ----------
  escena('explosion', {
    setup() { desierto();
      this.st = estrella([0, 1.6, .2], .2); this.d = destello([0, 1.6, .3], .78);
      this.op = group([0, 1.55, .3]);
      const o1 = group([-.95, 0, 0], this.op); const j = PM.jupiter([-.11, 0, 0], .13); o1.add(j); const s = PM.saturno([.13, 0, .03], .12); o1.add(s);
      const o2 = group([0, 0, 0], this.op); const cm = PM.cometa([.25, .05, 0], .08, { L: .6 }); o2.add(cm); cm.rotation.z = -.2;
      const o3 = group([.95, 0, 0], this.op); const de = destello([0, 0, 0], .26); o3.add(de);
      this.ops = [o1, o2, o3]; this.qs = this.ops.map(o => PM.pregunta([0, .45, .05], .8, 0xffd640, o));
      this.p = PM.chibi([0, .02, .85], { logo: true, boca: 'feliz', mira: 0, escala: .5 }); this.cp = cp(); },
    update(lt, c) {
      const t = tw(lt), te = c.w('estrella') - .1, tx = c.w('explotó.') - .05, tc = c.w('ciencia') - .15, tn = c.w('no') - .1;
      this.cp.update(t);
      // la estrellita se infla… ¡PUM! destello… y se apaga
      const ki = ease(cl((t - te) / Math.max(.3, tx - te))), ko = ease(cl((t - tx - .15) / .35));
      this.st.scale.setScalar(t < te ? Math.max(.001, pop(t, .02, .3)) : lerp(1, 2.2, ki) * (1 + .08 * Math.sin(t * 18) * ki) * (t > tx ? lerp(.001, 1, 1 - ko) : 1)); this.st.brilla(t);
      this.d.scale.setScalar(t < tx ? .001 : Math.max(.001, .78 * spring(cl((t - tx) / .35), 1.5, 7) * (1 - ko))); this.d.rotation.z = t * .9;
      this.op.visible = t > tc - .05;
      this.ops.forEach((o, i) => { o.scale.setScalar(pop(t, tc + i * .15, .35)); o.position.y = Math.sin(t * 2.2 + i * 2) * .05; });
      this.qs.forEach((q, i) => { q.scale.setScalar(.8 * pop(t, tn + i * .1, .3)); q.rotation.z = Math.sin(t * 3 + i) * .18; });
      this.ops[1].children.forEach(g => g.brilla?.(t));
      A.parpadea(this.p, t + 1.1, .5); respira(this.p, t); if (t < tn) habla(this.p, t);
      // sorpresa con la explosión, luego encoge los hombros: "no sabemos"
      const ks = ease(cl((t - tn) / .3)), kx = Math.sin(cl((t - tx) / .5) * Math.PI);
      this.p.brazos.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = b.r0 + s * (lerp(.2, 1.1, ks) + .9 * kx * (1 - ks)) + Math.sin(t * 4 + i) * .04; });
      A.preocupa(this.p, ks * .7); A.ladea(this.p, .2 * ks * Math.sin(t * 2.5), 1);
      this.p.boca(t > tx && t < tc ? 'abierta' : t > tn ? 'duda' : 'feliz');
      if (t > te) c.ev('whoosh', te, .5); if (t > tx) c.ev('crack', tx, .5); if (t > tc) c.ev('pop', tc, .4); if (t > tn) c.ev('ding', tn, .4);
      CAM(lt, .3);
      if (t < tx) etiqueta('UNA ESTRELLA…', [0, 2.6, .9], lt - Math.max(0, te), 46, '#ffffff', true);
      else if (t < tc) etiqueta('¡EXPLOTÓ!', [0, 2.6, .9], lt - tx, 56, '#ffd640', true);
      else etiqueta('¿CUÁL FUE?', [0, 2.6, .9], lt - tc, 52, '#ffffff', true);
      rotulo('Idea 3: una estrella', 'que explotó', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿la estrella de tu nacimiento va con cola o sin cola? ----------
  escena('remate', {
    setup() { desierto(); this.es = PM.establo([.6, .02, -1.0], { s: .95 });
      this.st = estrella([.75, 2.25, -.9], .22, { cola: true });
      this.p = PM.chibi([-.42, .02, .6], { logo: true, boca: 'feliz', mira: 1, escala: .6 });
      this.ls = [[0, 'CON COLA', 0xffb22e, '#b8692e'], [1, 'SIN COLA', 0x3d9bff, '#2b5fd6']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.3, h: .56, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; });
      this.cp = cp(); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('con') - .2, tb = c.w('sin') - .2;
      this.es.brillo(t); this.cp.update(t); this.st.brilla(t); this.st.rotation.z = Math.sin(t * 2) * .06;
      // la estrella del nacimiento enseña su cola con "con cola" y la esconde con "sin cola"
      this.st.cola.scale.setScalar(Math.max(.001, t < tb ? ease(cl((t - ta) / .3)) : 1 - ease(cl((t - tb) / .25))));
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([.05, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [.05, 1.15, 0], 34);
      rotulo('¿Y la de tu nacimiento?', 'con cola o sin cola', lt - .05, RY);
    }
  });
  P.cierre();
}
