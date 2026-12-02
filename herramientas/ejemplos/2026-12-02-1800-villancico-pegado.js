// Short 2-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 4: ¿por qué no te puedes sacar un villancico de la cabeza?
// Gusanos musicales: a casi 9 de cada 10 personas se les pega una canción cada semana; el cerebro repite el pedacito sin terminar (como un pendiente).
// Truco con estudios: terminar la canción o mascar chicle (ocupa la "voz interna"; Beaman, U. de Reading).
// Fuentes: Cleveland Clinic, Scientific American, British Psychological Society.
// Piezas nuevas: PM.notasOrbita (notas que giran en bucle alrededor de la cabeza) y PM.burbujaCabeza (burbuja de pensamiento con g.dentro).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-02-1800-villancico-pegado.json OUT ../ejemplos/2026-12-02-1800-villancico-pegado.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const cuarto = () => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto();
    const sl = PM.serieLuces([0, 0, -2.5], { pts: [[-1.9, 2.42], [-1.0, 2.12], [-.2, 2.36], [.6, 2.1], [1.5, 2.38], [2.1, 2.2]] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return sl; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cabeza = (x, y, es) => [x, y + 2.12 * es, .9];
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };

  // ---------- 1 · gancho: las notas le dan vueltas a la cabeza; se tapa los oídos y siguen ----------
  escena('gancho', {
    setup() { this.sl = cuarto();
      this.p = PM.chibi([0, -.3, .6], { logo: true, boca: 'feliz', mira: 0, escala: 1.0 });
      this.no = sinSombra(PM.notasOrbita(cabeza(0, -.3, 1.0), { n: 5, rx: .72, ry: .2, rz: .6 })); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sacar') - .1, tc = c.w('cabeza') - .1;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.3); this.sl.update(t, 1);
      this.no.update(t, pop(t, 0, .4), 2.0);
      // se tapa los oídos (las dos manos a la cabeza) y sacude la cabeza: las notas siguen
      const ko = ease(cl((t - ts) / .3));
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.15, 2.75, ko) - Math.sin(t * 9) * .05 * ko;
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 2.75, ko) + Math.sin(t * 9) * .05 * ko;
      this.p.brazos.forEach(b => b.position.z = ko > .4 ? .16 : -.012);
      this.p.head.rotation.z = this.p.head.r0 + Math.sin(t * 8) * .09 * ko; if (t < ts) habla(this.p, t);
      A.preocupa(this.p, ko); this.p.boca(t > ts ? 'apretada' : 'abierta');
      if (t > ts) c.ev('whoosh', ts, .4); if (t > tc) c.ev('pop', tc, .4);
      CAM(lt, .4);
      if (t > tc) etiqueta('¡OTRA VEZ!', [0, 2.55, 1.2], lt - tc, 52, '#ffffff', true);
      rotulo('Navidad Cósmica', 'episodio 4', lt - .05, RY);
    }
  });

  // ---------- 2 · a casi nueve de cada diez se les pega una canción cada semana ----------
  escena('comun', {
    setup() { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); this.cp = PM.copos({ n: 12, z: 1.4, y1: 3.2 });
      this.g = PM.personitas([0, 1.05, .8], 10, { porFila: 5, sep: .52, s: 1.55, color: 0x3d9bff });
      // una notita sobre cada personita (las 9 que se iluminan)
      this.ns = this.g.children.map((q, i) => { if (i >= 5) q.position.y -= .14; const n = group([.2, .3, .05], q); n.scale.setScalar(.45);
        PM.pz(F.elipse(.09, .07), [0x7b5cff, 0xff6b5b, 0x2ec4a6, 0xffc83d][i % 4], [0, 0, 0], n, { tinta: .012, papel: .03, rot: .3 });
        PM.pz(F.rect(.03, .3, .01), [0x7b5cff, 0xff6b5b, 0x2ec4a6, 0xffc83d][i % 4], [.075, .15, .002], n, { tinta: .01, papel: .03 }); return n; }); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nueve') - .05, td = c.w('diez') + .1, tp = c.w('pega') - .1, ts = c.w('semana') - .1;
      this.cp.update(t, 1);
      const k = 9 * cl((t - tn) / Math.max(.3, td - tn)); this.g.marca(k > .05 ? Math.ceil(k) : 0, t);
      this.ns.forEach((n, i) => { const on = i < 9 && t > tp + i * .04; n.scale.setScalar(on ? .45 * pop(t, tp + i * .04, .3) : .001); n.position.y = .3 + Math.sin(t * 5 + i) * .03; n.rotation.z = Math.sin(t * 4 + i) * .2; });
      // la décima personita (gris) se encoge de hombros: a ella no
      const u = this.g.children[9]; u.rotation.z = Math.sin(t * 2.2) * .08; u.position.y = -.49 + Math.abs(Math.sin(t * 2.2)) * .02;
      if (t > tn) c.ev('ding', tn, .4); if (t > tp) c.ev('pop', tp, .5); if (t > ts) c.ev('ding', ts, .4);
      CAM(lt, .3);
      if (t < ts) { if (t > tn) etiqueta('9 DE CADA 10', [0, 2.45, 1.2], lt - tn, 54, '#ffffff', true); }
      else etiqueta('¡CADA SEMANA!', [0, 2.45, 1.2], lt - ts, 52, '#ffc83d', true);
      rotulo('Casi a todos se les', 'pega una canción', lt - .05, RY);
    }
  });

  // ---------- 3 · el cerebro repite el pedacito sin terminar, como un pendiente ----------
  escena('pendiente', {
    setup() { this.sl = cuarto();
      this.p = PM.chibi([-.82, -.35, .6], { logo: true, boca: 'feliz', mira: 1, escala: .68 });
      this.b = PM.burbujaCabeza([.3, 1.55, .9], { w: 2.25, h: 1.75, cola: [-.95, -.62] });
      const d = this.b.dentro;
      PM.det(F.arco(.47, .11, 0, Math.PI * 2), 0x8a7f9e, [0, .2, 0], d);                        // la "cinta" en bucle
      PM.det(F.arco(.47, .03, 0, Math.PI * 2), 0xc9c0d8, [0, .2, .004], d);
      PM.pz(F.poly([[-.12, 0], [.12, 0], [0, .16]]), 0x8a7f9e, [.47, .2, .01], d, { tinta: .01, papel: false, rot: Math.PI });
      this.no = sinSombra(PM.notasOrbita([0, .2, .02], { n: 3, rx: .47, ry: .47, rz: 0, s: .8 }, d));
      this.L = PM.letrero([0, -.6, .03], 'PENDIENTE', { w: 1.25, h: .36, hilos: false, color: 0xfff6e0, borde: 0xff6b5b, tinta: '#c0392b' }, d); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cerebro') - .1, tr = c.w('repite') - .1, tt = c.w('terminar') - .1, tp = c.w('pendiente') - .15;
      A.parpadea(this.p, t + .7, .5); respira(this.p, t, -.35); this.sl.update(t, 1); if (t < tt) habla(this.p, t);
      this.b.abre(ease(cl((t - tc + .1) / .55))); this.b.flota(t);
      this.no.update(t, 1, t > tr ? 3.2 : 1.2);
      this.L.scale.setScalar(pop(t, tp, .35)); this.L.rotation.z = Math.sin(t * 3) * .04;
      // mira hacia arriba a su pensamiento y se rasca la cabeza
      const kr = ease(cl((t - tt) / .3)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 2.6, kr) + Math.sin(t * 14) * .08 * kr; this.p.brazos[1].position.z = kr > .3 ? .16 : -.012;
      A.ladea(this.p, .25 * kr, -1); A.preocupa(this.p, t > tt ? .7 : .2); this.p.boca(t > tt ? 'apretada' : 'abierta');
      if (t > tc) c.ev('whoosh', tc, .4); if (t > tp) c.ev('pop', tp, .5);
      CAM(lt, .3);
      if (t > tt && t < tp) etiqueta('SIN TERMINAR…', [.3, 2.58, 1.2], lt - tt, 42, '#ffffff', true);
      rotulo('Tu cerebro lo repite', 'como un pendiente', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: termina la canción o masca chicle ----------
  escena('truco', {
    setup() { this.sl = cuarto();
      this.p = PM.chibi([0, -.4, .6], { logo: true, boca: 'feliz', mira: 0, escala: 1.05 });
      this.no = sinSombra(PM.notasOrbita(cabeza(0, -.4, 1.05), { n: 5, rx: .78, ry: .2, rz: .6 }));
      // barra de la canción que llega a FIN
      this.bar = group([0, 2.25, 1.1]); PM.pz(F.rect(1.9, .26, .1), 0xffffff, [0, 0, 0], this.bar, { tinta: .014, papel: .05 });
      this.fill = group([-.88, 0, .02], this.bar); PM.det(F.rect(1.0, .16, .06), 0x2ec4a6, [.5, 0, 0], this.fill);
      this.fin = PM.letrero([1.15, 0, .05], 'FIN', { w: .55, h: .34, hilos: false, color: 0xffffff, borde: 0x2ec4a6, tinta: '#1f8a6f' }, this.bar);
      this.ch = PM.chicle([0, -.27, .14], .1, this.p.head, { cara: false }); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('termina') - .1, tm = c.w('masca') - .1, tb = c.w('mover') - .1, tg = c.w('gana') - .1, tu = c.w('música') - .1;
      A.parpadea(this.p, t + .9, .6); respira(this.p, t, -.4); this.sl.update(t, 1);
      // 1) canta hasta el final: la barra se llena y sale FIN
      const kf = cl((t - tt) / Math.max(.4, tm - tt - .25)); this.fill.scale.set(Math.max(.001, 1.76 * kf), 1, 1);
      this.bar.scale.setScalar(pop(t, tt - .15, .3) * (1 - ease(cl((t - tm - .35) / .25))) + .001); this.bar.visible = t < tm + .6;
      this.fin.scale.setScalar(pop(t, tm - .25, .3));
      // 2) masca chicle: boca que se mueve y burbuja rosa que crece y truena; las notas se desvanecen
      const masca = t > tm; this.p.boca(masca ? (Math.sin(t * 12) > 0 ? 'apretada' : 'abierta') : (t > tt ? 'abierta' : 'feliz'));
      if (masca) this.p.head.rotation.z = this.p.head.r0 + Math.sin(t * 12) * .03; else habla(this.p, t);
      const kb = t < tb ? 0 : ((t - tb) % 1.1) / 1.1; this.ch.scale.setScalar(t < tb ? .001 : Math.max(.001, .4 + 2.2 * ease(kb)) * (kb > .9 ? 0 : 1) + .001);
      this.no.update(t, 1 - ease(cl((t - tg) / Math.max(.4, tu - tg + .2))), 2.0);
      A.preocupa(this.p, 0); A.ladea(this.p, masca ? .12 * Math.sin(t * 2) : 0, 1);
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 2.2, ease(cl((t - tu) / .3))); this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .15 - Math.sin(t * 2.4) * .04;
      if (t > tt) c.ev('whoosh', tt, .4); if (t > tm - .25) c.ev('ding', tm - .25, .4); if (t > tb + 1.0) c.ev('pop', tb + 1.0, .4); if (t > tu) c.ev('ding', tu, .5);
      CAM(lt, .4);
      if (t > tm + .45 && t < tu) etiqueta('¡MASCA CHICLE!', [0, 2.5, 1.2], lt - tm - .45, 48, '#ff5fa2', true);
      else if (t > tu) etiqueta('¡SE FUE!', [0, 2.5, 1.2], lt - tu, 54, '#7be08a', true);
      rotulo(t < tm ? 'Truco: termina' : 'Truco: masca', t < tm ? 'la canción' : 'chicle', t < tm ? lt - .05 : lt - tm, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿cuál se te pega más? ----------
  escena('remate', {
    setup() { this.sl = cuarto();
      this.p = PM.chibi([0, -.38, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'LOS PECES', 'EN EL RÍO', 0x3d9bff, '#2b5fd6'], [1, 'CAMPANA SOBRE', 'CAMPANA', 0xffb22e, '#b8692e']].map(([i, a, b, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, .21, 0], a, { w: 1.25, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        PM.letrero([0, -.19, -.01], b, { w: 1.25, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        if (i === 0) { const pz = PM.pez([0, 0, 0], { escala: .32 }); L.add(pz); pz.position.set(0, .62, .02); }
        else { const cm = group([0, .64, .02], L), G = 0xffc83d;
          PM.pz(P.blob([[-.17, -.1], [-.13, .02], [-.1, .13], [0, .19], [.1, .13], [.13, .02], [.17, -.1]]), G, [0, 0, 0], cm, { tinta: .012, papel: .04 });
          PM.det(F.circ(.04), 0xb8692e, [0, -.13, .014], cm); PM.pz(F.rect(.12, .04, .01), 0xff6b5b, [0, .2, .005], cm, { tinta: .008, papel: .03 }); h.cm = cm; }
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('peces') - .25, tb = c.w('campana') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38); this.sl.update(t, 1);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; if (h.cm) h.cm.rotation.z = Math.sin(t * 7) * .25; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Cuál se te pega más?', 'peces o campana', lt - .05, RY);
    }
  });
  P.cierre();
}
