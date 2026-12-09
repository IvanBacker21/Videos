// Short 8-dic 21:30 (LARGO ~38 s) · CARTULINA CHIBI: "¿Por qué el espejo voltea izquierda y derecha, pero no arriba y abajo?"
// No las voltea: invierte adelante-atrás (el eje perpendicular al espejo). Sentimos que cambió de mano porque imaginamos al reflejo
// como otra persona que se dio la vuelta. Sorpresa: la cara del espejo no es la que ven los demás (Mita, Dermer y Knight, 1977:
// la gente prefirió su imagen de espejo y sus amigos la real). Extra: 'AMBULANCIA' va escrito en espejo para leerse en el retrovisor.
// Fuentes: West Texas A&M (C. Baird), Big Think (Ethan Siegel), Psychology Today, Gizmodo, Wikipedia (mirror writing).
// Piezas nuevas: PM.espejo (espejo de cuerpo entero / retrovisor con g.dentro), PM.reflejo (copia espejeada con r.copia(p)),
// PM.espalda (chibi de espaldas) y PM.ambulancia (de frente, con el texto en espejo).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-08-2130-espejo-reves.json OUT ../ejemplos/2026-12-08-2130-espejo-reves.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xcfeee8, AMA = 0xffc83d;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const V = new THREE.Vector3();
  const mundo = (o, x, y, z = 0) => { o.updateWorldMatrix(true, false); V.set(x, y, z); o.localToWorld(V); return [V.x, V.y, V.z]; };
  const sombraNo = o => o.traverse(m => { if (m.isMesh) m.castShadow = false; });

  const bano = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cuarto({ pared: PARED, piso: 0xb9c4d6, sinVentana: true, cuadro: [6, 1.7, -2.6] }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const afuera = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const OPC = { logo: true, boca: 'feliz' };
  const yo = (pos, es, o = {}) => PM.chibi(pos, { ...OPC, mira: -1, escala: es, ...o });
  const amiga = (pos, es, o = {}) => PM.chibi(pos, { pelo: 'cola', ropa: 0xff6b9b, pantalon: 0x2b2f4a, tenis: 0x7b5cff, colPelo: 0x2a1a12, aretes: true, boca: 'feliz', mira: -1, escala: es, ...o });
  // espejo de cuerpo entero con el reflejo espejeado del protagonista adentro
  const espejoCon = (pos, w, h, es, o = {}) => { const e = PM.espejo(pos, { w, h, pata: true, ...o }); sombraNo(e);
    e.r = PM.reflejo(null, [0, -h / 2 + .1, 0], { ...OPC, mira: 1, escala: es, ...(o.chibi ?? {}) }); e.dentro.add(e.r); sombraNo(e.r); return e; };
  const estrella = (pos, s = 1, col = AMA) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(F.poly([[0, .2], [.055, .06], [.2, .05], [.085, -.03], [.13, -.18], [0, -.09], [-.13, -.18], [-.085, -.03], [-.2, .05], [-.055, .06]]), col, [0, 0, 0], g, { tinta: .01, papel: .04 }); sombraNo(g); return g; };
  const corazon = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s);
    PM.pz(P.blob([[0, -.2], [.17, -.04], [.2, .08], [.13, .16], [.05, .15], [0, .08], [-.05, .15], [-.13, .16], [-.2, .08], [-.17, -.04]]), 0xff5d7a, [0, 0, 0], g, { tinta: .01, papel: .04 }); sombraNo(g); return g; };
  const flecha = (pos, ang, col, s = 1.6) => { const f = PM.flechaAire(pos, null, s); f.rotation.z = ang; f.color(col); sombraNo(f); return f; };

  // ---------- 1 · gancho: el reflejo le guiña; ¿por qué voltea izq-der y no arriba-abajo? ----------
  escena('gancho', {
    setup() { this.k = bano();
      this.p = yo([-.72, -.36, .6], .7, { mira: 1 });
      this.e = espejoCon([.62, .98, .2], .95, 2.0, .62);
      this.fh = [flecha([-.08, 1.55, 1.0], 0, 0x3d9bff), flecha([-.08, 1.55, 1.0], Math.PI, 0x3d9bff)];
      this.fv = [flecha([1.28, 1.55, 1.0], Math.PI / 2, 0xff8a3d, 1.3), flecha([1.28, .55, 1.0], -Math.PI / 2, 0xff8a3d, 1.3)];
      this.x = PM.marca([1.28, 1.05, 1.1], false, .8); sombraNo(this.x); },
    update(lt, c) {
      const t = tw(lt), te = c.w('engaña') - .1, ti = c.w('izquierda') - .15, ta = c.w('arriba') - .15;
      A.parpadea(this.p, t + .3, .3); respira(this.p, t, -.36);
      this.p.boca(t > te && t < te + .9 ? 'abierta' : 'feliz'); A.preocupa(this.p, t > te ? .5 : 0); if (t > ti) habla(this.p, t);
      const br = this.p.brazos[1], kb = ease(cl((t - ti) / .3)); br.rotation.z = br.r0 + 1.25 * kb + Math.sin(t * 5) * .04 * kb;     // señala el espejo
      const r = this.e.r; r.copia(this.p); r.position.y = -.9 + (this.p.position.y + .36);
      const gu = t > te && t < te + .6; if (gu) { r.head.ojos[1].scale.y = .12; r.boca('feliz'); r.head.rotation.z = r.head.r0 - .12; }  // el reflejo te guiña
      this.e.estrella(gu ? pop(t, te, .25) : (t > te ? Math.max(.001, 1 - (t - te - .6) * 4) : 0)); this.e.brilla(t);
      this.fh.forEach((f, i) => { const k = pop(t, ti + .1, .35); f.scale.setScalar(1.6 * k); f.position.x = -.08 + (i ? -1 : 1) * (.18 + .03 * Math.sin(t * 6)); });
      this.fv.forEach((f, i) => { const k = pop(t, ta, .35); f.scale.setScalar(1.3 * k); f.position.y = (i ? .55 : 1.55) + (i ? -1 : 1) * .03 * Math.sin(t * 6); });
      this.x.scale.setScalar(.8 * pop(t, ta + .5, .3));
      if (t > te) c.ev('ding', te, .4); if (t > ti + .1) c.ev('whoosh', ti + .1, .4); if (t > ta) c.ev('pop', ta, .3);
      CAM(lt, .4);
      if (t < ti) etiqueta('TU ESPEJO TE ENGAÑA', [0, 2.45, 1.2], lt, 46, '#ffffff', true);
      else if (t < ta) etiqueta('¿VOLTEA IZQ Y DER?', [0, 2.45, 1.2], lt - ti, 48, '#8fd3ff', true);
      else etiqueta('¿Y ARRIBA-ABAJO NO?', [0, 2.45, 1.2], lt - ta, 46, '#ffc08a', true);
      rotulo('¿Por qué el espejo', 'voltea izquierda-derecha?', lt - .05, RY);
    }
  });

  // ---------- 2 · spoiler: no las voltea. De espaldas: levantas la derecha y el reflejo levanta la del MISMO lado ----------
  escena('mano', {
    setup() { this.k = bano();
      this.e = espejoCon([.42, 1.12, -.2], .95, 2.0, .6);
      this.p = PM.espalda(PM.chibi([-.5, -.62, 1.3], { escala: .86, mira: 0, boca: 'feliz' })); this.p.scale.x = -this.p.es;
      this.l = PM.letrero([.42, 2.0, 1.0], 'IZQ / DER', { w: 1.2, h: .42, hilos: false, color: 0xffffff, borde: 0x3d9bff, tinta: '#1f5fbf' }); sombraNo(this.l);
      this.x = PM.marca([.42, 2.0, 1.12], false, 1.1); sombraNo(this.x);
      this.st = [estrella([0, 0, 1.4], .9), estrella([0, 0, 1.4], .75)]; },
    update(lt, c) {
      const t = tw(lt), tv = c.w('voltea') - .1, tl = c.w('Levanta') - .1, tm = c.w('mismo') - .15;
      respira(this.p, t, -.62, .4); A.parpadea(this.p, t + .9, .3); this.p.boca('feliz');
      const br = this.p.brazos[0], kb = ease(cl((t - tl) / .35)); br.rotation.z = br.r0 - 2.35 * kb + Math.sin(t * 6) * .06 * kb;   // su mano DERECHA (a la derecha de la pantalla)
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0;
      const r = this.e.r; r.copia(this.p); r.position.y = -.9 + Math.abs(Math.sin(t * 2.6 + .4)) * .02;
      this.e.brilla(t);
      const kl = t < tl ? pop(t, .02, .35) : Math.max(.001, 1 - ease(cl((t - tl) / .25))); this.l.scale.setScalar(kl); this.x.scale.setScalar(1.1 * (t < tl ? pop(t, tv, .3) : kl));
      const h0 = mundo(this.p.brazos[0], 0, -.5, .1), h1 = mundo(r.brazos[0], 0, -.5, .1);
      this.st[0].position.set(h0[0], h0[1] + .05, 1.5); this.st[1].position.set(h1[0], h1[1] + .05, 1.0);
      this.st.forEach((s, i) => { s.scale.setScalar((i ? .75 : .9) * pop(t, tm + i * .12, .3)); s.rotation.z = t * 2; });
      if (t > tv) c.ev('ding', tv, .4); if (t > tl) c.ev('whoosh', tl, .4); if (t > tm) c.ev('pop', tm, .3);
      CAM(lt, .3);
      if (t < tl) etiqueta('¡NO LAS VOLTEA!', [0, 2.45, 1.2], lt - .02, 52, '#ff8a8a', true);
      else if (t < tm) etiqueta('TU MANO DERECHA', [0, 2.45, 1.2], lt - tl, 50, '#ffffff', true);
      else etiqueta('¡DEL MISMO LADO!', [0, 2.45, 1.2], lt - tm, 50, '#ffd75e', true);
      rotulo('Levantas la derecha…', '¡y él la del mismo lado!', lt - .05, RY);
    }
  });

  // ---------- 3 · lo que invierte es adelante-atrás: tu nariz apunta al espejo y la suya hacia ti (vista de lado) ----------
  escena('nariz', {
    setup() { this.k = bano();
      this.p = yo([-.78, -.36, .6], .7, { mira: 1 });
      this.r = PM.fantasma(PM.reflejo(null, [.78, -.36, .6], { ...OPC, mira: 1, escala: .7 }), .75, 0xd6eef8);
      // el espejo visto de canto: una tira de vidrio con marco
      this.es = group([0, .95, .45]); PM.pz(F.rect(.16, 2.2, .04), 0xc98f5e, [0, 0, 0], this.es, { tinta: .014, papel: .05 }); PM.pz(F.rect(.06, 2.05, 0), 0xd6eef8, [0, 0, .03], this.es, { tinta: false, papel: false });
      this.le = PM.letrero([0, 2.15, .9], 'ESPEJO', { w: .9, h: .3, hilos: false, color: 0xffffff, borde: 0xc98f5e, tinta: '#8a5a2b' }); sombraNo(this.le); sombraNo(this.es);
      this.fa = flecha([-.32, .74, 1.1], 0, 0x3d9bff, 1.5); this.fb = flecha([.32, .74, 1.1], Math.PI, 0xff8a3d, 1.5);
      this.ta = PM.letrero([-.78, 1.55, 1.2], 'ADELANTE', { w: .95, h: .3, hilos: false, color: 0xe8f4ff, borde: 0x3d9bff, tinta: '#1f5fbf' });
      this.tb = PM.letrero([.78, 1.55, 1.2], 'ATRÁS', { w: .95, h: .3, hilos: false, color: 0xfff0e0, borde: 0xff8a3d, tinta: '#c2571a' }); sombraNo(this.ta); sombraNo(this.tb); },
    update(lt, c) {
      const t = tw(lt), ti = c.w('invierte') - .1, tad = c.w('adelante') - .1, tat = c.w('atrás') - .1, tn = c.w('nariz') - .15, ts = c.w('suya') - .15;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.36); this.p.boca(t < 1.9 ? 'abierta' : 'feliz'); if (t < 1.9) habla(this.p, t);
      this.r.copia(this.p); this.r.position.y = this.p.position.y;
      this.le.scale.setScalar(pop(t, .05, .35));
      this.fa.scale.setScalar(1.5 * pop(t, tn, .35)); this.fb.scale.setScalar(1.5 * pop(t, ts, .35));
      this.fa.position.x = -.32 + .04 * Math.sin(t * 7); this.fb.position.x = .32 - .04 * Math.sin(t * 7);
      this.ta.scale.setScalar(pop(t, tad, .3)); this.tb.scale.setScalar(pop(t, tat, .3)); this.ta.rotation.z = Math.sin(t * 3) * .04; this.tb.rotation.z = -Math.sin(t * 3) * .04;
      if (t > tad) c.ev('pop', tad, .3); if (t > tat) c.ev('pop', tat, .3); if (t > tn) c.ev('whoosh', tn, .3); if (t > ts) c.ev('whoosh', ts, .3);
      CAM(lt, .3);
      if (t < tad) etiqueta('LO QUE INVIERTE…', [0, 2.5, 1.2], lt - .02, 48, '#ffffff', true);
      else etiqueta('¡ADELANTE Y ATRÁS!', [0, 2.5, 1.2], lt - tad, 48, '#8fd3ff', true);
      rotulo('Invierte adelante', 'y atrás', lt - .05, RY);
    }
  });

  // ---------- 4 · tu cerebro imagina que el reflejo es otra persona que se dio la vuelta ----------
  escena('vuelta', {
    setup() { this.k = bano();
      this.p = yo([-.85, -.36, .6], .66, { mira: 1 });
      this.e = PM.espejo([.7, .98, .2], { w: .95, h: 2.0, pata: true }); sombraNo(this.e);
      this.ce = PM.cerebro([-.85, 1.78, .9], .3); sombraNo(this.ce);
      this.g = PM.fantasma(yo([-.85, -.36, .7], .62, { mira: 1 }), .6, 0xe6f0ff);
      this.lp = PM.letrero([.15, 1.95, 1.0], 'OTRA PERSONA', { w: 1.25, h: .34, hilos: false, color: 0xffffff, borde: 0x9b7be0, tinta: '#5a3fb0' }); sombraNo(this.lp);
      this.x = PM.marca([.15, 1.95, 1.12], false, .9); sombraNo(this.x); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cerebro') - .1, tim = c.w('imagina') - .1, tp = c.w('persona') - .15, tv = c.w('vuelta') - .2;
      A.parpadea(this.p, t + .8, .3); respira(this.p, t, -.36); this.p.boca('feliz'); A.ladea(this.p, t > tim ? .35 : 0, 1);
      this.ce.scale.setScalar(pop(t, tc, .35)); A.parpadea(this.ce, t + .4, .3); this.ce.cara(t > tp ? 'abierta' : 'feliz'); this.ce.rotation.z = Math.sin(t * 3) * .08;
      // la copia "fantasma" sale de ti, camina hasta el espejo y se da la vuelta como cartulina
      const u = ease(cl((t - tim) / 1.7)), anda = t > tim && t < tim + 1.7 ? 1 : 0;
      this.g.opacidad(t > tim ? 1 : 0); this.g.position.x = lerp(-.85, .7, u);
      A.anda(this.g, t, anda, -.36 + .02); this.g.position.z = .7;
      A.voltea(this.g, ease(cl((t - tv) / .5)), 1);
      A.parpadea(this.g, t + 2.0, .3); this.g.boca('feliz');
      this.lp.scale.setScalar(pop(t, tp, .3)); this.x.scale.setScalar(.9 * pop(t, tv + .55, .3)); this.lp.rotation.z = Math.sin(t * 3) * .04;
      this.e.brilla(t);
      if (t > tc) c.ev('pop', tc, .3); if (t > tim) c.ev('whoosh', tim, .4); if (t > tv) c.ev('whoosh', tv, .3); if (t > tv + .55) c.ev('ding', tv + .55, .4);
      CAM(lt, .3);
      if (t < tp) etiqueta('TU CEREBRO IMAGINA…', [0, 2.5, 1.2], lt - .02, 46, '#ffffff', true);
      else if (t < tv + .55) etiqueta('…QUE SE DIO LA VUELTA', [0, 2.5, 1.2], lt - tp, 42, '#c9b3ff', true);
      else etiqueta('¡Y NO ES ASÍ!', [0, 2.5, 1.2], lt - tv - .55, 52, '#ff8a8a', true);
      rotulo('Tu cerebro imagina', 'que se dio la vuelta', lt - .05, RY);
    }
  });

  // marcos de "cara de espejo" (espejeada) y "cara de foto" (la real) para las escenas 5 y 6
  const dosCaras = (y = 1.5, es = .4) => {
    const e = espejoCon([-.66, y, .3], .62, 1.08, es, { pata: false }); e.r.position.y = -.5;
    const f = PM.espejo([.66, y, .3], { w: .62, h: 1.08, marco: 0xffffff, vidrio: 0xbfe3f5, borde: .1 }); sombraNo(f); f.br.visible = false;
    f.r = yo([0, -.5, 0], es, { mira: -1 }); f.dentro.add(f.r); sombraNo(f.r);
    const la = PM.letrero([-.66, y + .78, 1.0], 'ESPEJO', { w: .82, h: .28, hilos: false, color: 0xe8f4ff, borde: 0x3d9bff, tinta: '#1f5fbf' });
    const lb = PM.letrero([.66, y + .78, 1.0], 'FOTO', { w: .82, h: .28, hilos: false, color: 0xfff6e0, borde: 0xff6b5b, tinta: '#c2361f' }); sombraNo(la); sombraNo(lb);
    return { e, f, la, lb }; };

  // ---------- 5 · sorpresa: esa cara no es la que ven los demás ----------
  escena('sorpresa', {
    setup() { this.k = bano(); this.d = dosCaras(1.45, .4);
      this.p = yo([0, -.4, .95], .52, { mira: 0 }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cara') - .15, tn = c.w('ven') - .15;
      A.parpadea(this.p, t + .5, .3); respira(this.p, t, -.4); this.p.boca(t > tn ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tn ? .7 : 0);
      if (t > tn) { this.p.position.y += Math.abs(Math.sin((t - tn) * 8)) * .05 * Math.max(0, 1 - (t - tn)); for (const i of [0, 1]) { const b = this.p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * 1.2 * ease(cl((t - tn) / .25)); } }
      const { e, f, la, lb } = this.d;
      e.scale.setScalar(pop(t, .03, .35)); f.scale.setScalar(pop(t, tn - .1, .35)); la.scale.setScalar(pop(t, tc, .3)); lb.scale.setScalar(pop(t, tn, .3));
      e.r.copia(this.p); A.parpadea(f.r, t + 1.4, .3); f.r.boca('feliz'); e.brilla(t); e.rotation.z = Math.sin(t * 2) * .02; f.rotation.z = -Math.sin(t * 2) * .02;
      if (t > .03) c.ev('pop', .03, .3); if (t > tn) c.ev('ding', tn, .4);
      CAM(lt, .25);
      if (t < tn) etiqueta('LO MEJOR…', [0, 2.6, 1.2], lt - .02, 54, '#ffc83d', true);
      else etiqueta('¡LOS DEMÁS VEN OTRA!', [0, 2.6, 1.2], lt - tn, 44, '#ff8a8a', true);
      rotulo('Esa cara no es la', 'que ven los demás', lt - .05, RY);
    }
  });

  // ---------- 6 · el estudio: tú prefieres tu cara de espejo; tus amigos, la de foto → por eso odias tus fotos ----------
  escena('fotos', {
    setup() { this.k = bano(); this.d = dosCaras(1.5, .4);
      this.p = yo([-.78, -.38, .85], .52, { mira: -1 }); this.a = amiga([.82, -.38, .8], .5, { mira: 1 });
      this.cs = [0, 1, 2].map(i => corazon([0, 0, 1.2], .8));
      this.ok = PM.marca([1.12, 2.2, 1.2], true, .7); sombraNo(this.ok); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('gente') - .1, te = c.w('espejo') - .15, ta = c.w('amigos') - .15, to = c.w('odias') - .15;
      const { e, f, la, lb } = this.d; e.scale.setScalar(1); f.scale.setScalar(1); la.scale.setScalar(1); lb.scale.setScalar(1);
      A.parpadea(this.p, t + .7, .3); respira(this.p, t, -.38);
      const asco = t > to; this.p.boca(asco ? 'lengua' : 'feliz'); A.preocupa(this.p, asco ? .8 : 0);
      for (const h of this.p.head.ojos) h.position.x = (h.x0 ??= h.position.x) + (t > ta ? .03 : -.03);   // mira al espejo y luego a la foto
      const b1 = this.p.brazos[0]; b1.rotation.z = b1.r0 - (t > te && t < ta ? 1.4 : 0) * ease(cl((t - te) / .3)) + Math.sin(t * 5) * .04;
      if (asco) { this.p.position.x = -.78 - .06 * ease(cl((t - to) / .3)); this.p.head.rotation.z = this.p.head.r0 + .18; }
      if (!asco) e.r.copia(this.p); else { e.r.boca('feliz'); A.preocupa(e.r, 0); A.parpadea(e.r, t + .7, .3); } e.brilla(t);
      // corazones que suben hacia el espejo cuando "prefiere su cara de espejo"
      this.cs.forEach((h, i) => { const u = ((t - te) * .8 + i / 3) % 1, on = t > te && t < ta + .4; h.visible = on;
        h.position.set(lerp(-.72, -.6, u) + Math.sin(u * 9 + i) * .08, lerp(.9, 1.4, u), 1.2); h.scale.setScalar(.7 * Math.max(.001, Math.sin(u * Math.PI))); });
      // la amiga aplaude la foto
      A.parpadea(this.a, t + 2.1, .3); respira(this.a, t, -.38, .9); const ap = t > ta ? 1 : 0; this.a.boca(ap ? 'abierta' : 'feliz');
      { const k = this.a.es * Math.max(.001, pop(t, tg + .2, .35)); this.a.scale.set(k, k, k * .2); }
      for (const i of [0, 1]) { const b = this.a.brazos[i], s = i ? 1 : -1; b.rotation.z = b.r0 + s * (ap ? 1.9 + Math.sin(t * 16 + i * Math.PI) * .3 : .1); }
      this.ok.scale.setScalar(.7 * pop(t, ta + .3, .3)); f.rotation.z = asco ? Math.sin(t * 30) * .04 : 0; f.r.boca('feliz'); A.parpadea(f.r, t + 1.4, .3);
      if (t > te) c.ev('pop', te, .3); if (t > ta) c.ev('ding', ta, .4); if (t > to) c.ev('pop', to, .3);
      CAM(lt, .25);
      if (t < te) etiqueta('UN ESTUDIO (1977)…', [0, 2.62, 1.2], lt - .02, 46, '#ffffff', true);
      else if (t < ta) etiqueta('TÚ: LA DE ESPEJO', [0, 2.62, 1.2], lt - te, 46, '#8fd3ff', true);
      else if (t < to) etiqueta('TUS AMIGOS: LA DE FOTO', [0, 2.62, 1.2], lt - ta, 40, '#ffb3a8', true);
      else etiqueta('¡POR ESO ODIAS TUS FOTOS!', [0, 2.62, 1.2], lt - to, 38, '#ffd75e', true);
      if (t < ta) rotulo('Tú prefieres tu', 'cara de espejo', lt - .05, RY); else if (t < to) rotulo('Tus amigos prefieren', 'tu cara de foto', lt - ta, RY); else rotulo('Por eso odias', 'tus fotos', lt - to, RY);
    }
  });

  // ---------- 7 · extra: 'AMBULANCIA' va al revés en el cofre → en el retrovisor se lee bien ----------
  escena('ambulancia', {
    setup() { afuera();
      this.A = group([0, 0, 0]); this.am = PM.ambulancia([.25, -.38, .5], { escala: .8 }); this.A.add(this.am); sombraNo(this.am);
      this.p = yo([-1.05, -.38, .9], .48, { mira: 1 }); this.A.add(this.p);
      this.lu = estrella([.25, .0, 1.2], 1.0); this.A.add(this.lu);
      this.B = group([0, 0, 0]);
      this.rv = PM.espejo([0, 1.3, .4], { w: 2.4, h: 1.05, retrovisor: true }, this.B);
      this.am2 = PM.ambulancia([0, -.5, 0], { escala: .56 }, this.rv.dentro); this.am2.scale.x = -this.am2.es; sombraNo(this.rv);
      this.c = yo([.0, -.5, .9], .5, { mira: 0 }); this.B.add(this.c);
      this.ok = PM.marca([1.15, 1.95, 1.0], true, .7); this.B.add(this.ok); sombraNo(this.B); this.B.visible = false; },
    update(lt, c) {
      const t = tw(lt), tam = c.w('ambulancia') - .1, tr = c.w('revés') - .15, ts = c.w('así') - .1, tle = c.w('lee') - .15;
      const enA = t < ts; this.A.visible = enA; this.B.visible = !enA;
      if (enA) {
        const k = ease(cl(t / 2.6)); this.am.scale.setScalar(this.am.es * lerp(.75, 1, k)); this.am.position.y = -.38 + Math.abs(Math.sin(t * 9)) * .015; this.am.sirena(t);
        A.parpadea(this.p, t + .6, .3); respira(this.p, t, -.38); A.ladea(this.p, t > tr ? .4 : 0, 1); this.p.boca(t > tr ? 'abierta' : 'feliz'); A.preocupa(this.p, t > tr ? .6 : 0);
        const [x, y] = mundo(this.am.texto, 0, 0, 0); this.lu.position.set(x + .62, y + .18, 1.2); this.lu.scale.setScalar(.6 * pop(t, tr, .3)); this.lu.rotation.z = t * 2;
      } else { const u = t - ts;
        this.rv.scale.setScalar(pop(t, ts, .35)); this.rv.brilla(t); this.am2.sirena(t); this.am2.position.y = -.5 + Math.abs(Math.sin(t * 9)) * .01;
        this.am2.scale.set(-this.am2.es * lerp(.85, 1, ease(cl(u / 2))), this.am2.es * lerp(.85, 1, ease(cl(u / 2))), this.am2.es);
        A.parpadea(this.c, t + 1.1, .3); respira(this.c, t, -.5); for (const h of this.c.head.ojos) h.position.y = .04;
        this.c.boca(t > tle ? 'abierta' : 'feliz'); const b = this.c.brazos[1]; b.rotation.z = b.r0 + 2.3 * ease(cl((t - tle) / .3)) + Math.sin(t * 5) * .05;
        this.ok.scale.setScalar(.7 * pop(t, tle + .2, .3)); }
      if (t > tam) c.ev('whoosh', tam, .4); if (t > tr) c.ev('pop', tr, .3); if (t > ts) c.ev('whoosh', ts, .4); if (t > tle) c.ev('ding', tle, .4);
      CAM(lt, .25);
      if (t < tr) etiqueta('AMBULANCIA', [0, 2.45, 1.2], lt - .02, 54, '#ffffff', true);
      else if (t < ts) etiqueta('¿AL REVÉS?', [0, 2.45, 1.2], lt - tr, 56, '#ff8a8a', true);
      else if (t < tle) etiqueta('EN EL RETROVISOR…', [0, 2.45, 1.2], lt - ts, 48, '#ffffff', true);
      else etiqueta('¡SE LEE BIEN!', [0, 2.45, 1.2], lt - tle, 54, '#9be37a', true);
      if (t < ts) rotulo('"Ambulancia" va', 'al revés en el cofre', lt - .05, RY); else rotulo('En el retrovisor', 'se lee bien', lt - ts, RY);
    }
  });

  // ---------- 8 · remate A o B: ¿volteas tus selfies o las dejas como en el espejo? ----------
  escena('remate', {
    setup() { this.k = bano();
      this.p = yo([0, -.38, .45], .78, { mira: 0 });
      this.ls = [[0, 'LA VOLTEO', 0x3d9bff, '#1f5fbf'], [1, 'COMO ESPEJO', 0xc98f5e, '#8a5a2b']].map(([i, txt, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, 0, 0], txt, { w: 1.2, h: .58, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('volteas') - .2, tb = c.w('dejas') - .15;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38);
      const tt = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - tt[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, tt[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .6 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Volteas tus selfies', 'o como en el espejo?', lt - .05, RY);
    }
  });
  P.cierre();
}
