// Short 2-ene 13:30 (~28 s) · CARTULINA CHIBI · ¿Por qué se te pone todo NEGRO al levantarte rápido?
// Al ponerte de pie, la gravedad jala cerca de 800 ml de sangre hacia las piernas y el abdomen; por unos segundos baja la presión y le
// llega menos sangre al cerebro: se nubla la vista, te mareas. Los barorreceptores lo detectan y el corazón late más rápido y los vasos se
// aprietan para subir la presión. Truco: levantarse despacio (en dos tiempos). Si pasa seguido o te desmayas: al médico.
// Fuentes: Better Health Channel (Dizziness and orthostatic hypotension); Manual MSD (Mareos o aturdimiento al ponerse de pie); Mayo Clinic (Hipotensión ortostática).
// Piezas nuevas: PM.cuerpoSangre (cuerpo "transparente" con sangre que baja a las piernas, cabeza que palidece y corazón que late) y
// PM.vistaNublada (marco negro de nubecitas que se cierra con estrellitas).
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff, MO = 0x7b5cff, NA = 0xff9a3d;
  const cuarto = (o) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ abierta: 1, ...o }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const prota = (pos, es = .78, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: MO, ...o });
  const meneo = (L, t, f = 0) => { L.rotation.z = Math.sin(t * 2.4 + f) * .04; };
  const bambolea = (p, t, k, x0) => { p.rotation.z = Math.sin(t * 2.2) * .09 * k; p.position.x = x0 + Math.sin(t * 2.2) * .05 * k; };
  // rayitas de "¡zas!" (movimiento rápido hacia arriba)
  const rayitas = (pos) => { const g = group(pos); g.r = [-.32, 0, .32].map((x, i) => PM.det(F.rect(.045, .36, .02), 0xffffff, [x, -.1 * (i % 2), 0], g)); return g; };

  // ---------- 1 · gancho: se levanta de un brinco de la cama… y se le pone todo negro ----------
  escena('gancho', {
    setup() { const k = cuarto();
      this.cama = PM.cama([-.35, 0, -.9], { w: 2.1, color: VE });
      this.ps = prota([0, 0, 0], .72); this.piv = PM.acuesta(this.ps, this.cama, .15); this.piv.sienta(1);
      this.p = prota([.3, .02, .5], .78); this.mr = PM.mareo([0, 2.05, .3], .9, this.p);
      this.ry = rayitas([.3, .9, .6]);
      this.vn = PM.vistaNublada(); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('levantarte') - .35, tn = c.w('negro') - .25;
      const ps = this.ps, p = this.p, arriba = t > tl;
      ps.visible = !arriba; this.piv.visible = !arriba; p.visible = arriba;
      A.parpadea(ps, t, .6); ps.boca('feliz'); habla(ps, t);
      A.parpadea(p, t, 1.3);
      const sj = spring(cl((t - tl) / .4), 1.3, 7); p.position.y = lerp(.35, .02, cl(sj)); p.scale.y = .78 * lerp(1.15, 1, cl(sj));
      const mar = ease(cl((t - tn) / .5)); bambolea(p, t, mar, .3);
      p.boca(t > tn ? 'abierta' : 'feliz'); A.preocupa(p, mar * .9); if (t > tn) A.ladea(p, .3 * mar + .08 * Math.sin(t * 2.2), 1);
      for (const i of [0, 1]) { const br = p.brazos[i]; br.rotation.z = br.r0 + (i ? 1 : -1) * mar * (.5 + Math.sin(t * 3 + i) * .12); }   // brazos abiertos buscando equilibrio
      this.mr.update(t, mar);
      const rk = cl((t - tl) / .35); this.ry.visible = rk > 0 && rk < 1; this.ry.position.y = lerp(.6, 1.6, rk); this.ry.r.forEach(r => r.scale.y = Math.max(.001, Math.sin(rk * Math.PI)));
      const vk = t < tn ? 0 : Math.min(.86, ease(cl((t - tn) / .55)) * .86) - Math.max(0, (t - 3.05) / .6) * .2;
      this.vn.update(t, vk, .3, 1.55);
      if (t > tl) c.ev('whoosh', tl, .4); if (t > tn) c.ev('pop', tn, .3);
      cam([lerp(0, .15, ease(cl((t - tn) / .6))), 1.2, lerp(10.4, 9.6, ease(cl(lt / 3.4)))], [lerp(0, .15, ease(cl((t - tn) / .6))), 1.2, 0], 34);
      rotulo('¿Todo negro', 'al pararte rápido?', lt - .05, RY);
    }
  });

  // ---------- 2 · gravedad: casi un litro de sangre baja a las piernas ----------
  escena('gravedad', {
    setup() { cuarto();
      this.p = prota([-.85, .02, .4], .66);
      this.cs = PM.cuerpoSangre([.5, .02, .3], { s: .86 });
      this.fl = [0, 1].map(i => { const f = PM.flechaAire([1.18, 1.55 - i * .55, .8], null, 2.2); f.rotation.z = -Math.PI / 2; f.color(MO); return f; });
      this.G = cartel([-.55, 2.45, 1.2], 'GRAVEDAD', MO, '#3f2a99', 1.25, .4);
      this.L = cartel([.15, -.3, 1.3], 'CASI UN LITRO', RO, '#c62828', 1.7, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tg = c.w('gravedad') - .15, tj = c.w('jala') - .1, tl = c.w('litro') - .2, tp = c.w('piernas');
      const kb = ease(cl((t - tj) / (tp - tj + .4)));
      this.cs.sangre(t, { piernas: lerp(.28, 1, kb), cabeza: lerp(1, .55, kb), flujo: t > tj - .1 && t < tp + .7 ? -1 : 0, latido: 1.3 });
      A.parpadea(this.cs, t, .9); this.cs.cara(t > tl ? 'abierta' : 'feliz'); this.cs.head.rotation.z = Math.sin(t * 2) * .04;
      this.fl.forEach((f, i) => { const q = ((t * 1.1 + i * .5) % 1); f.visible = t > tg; f.position.y = 1.75 - i * .6 - q * .35; f.scale.setScalar(Math.max(.001, Math.sin(q * Math.PI)) * 2.2 * cl((t - tg) / .3)); });
      A.parpadea(p, t, 1.7); respira(p, t);
      const br = p.brazos[1]; br.rotation.z = br.r0 + lerp(.1, 1.25, ease(cl((t - tg) / .35))) + Math.sin(t * 3) * .05;   // señala el cuerpo
      p.boca(t < tp + .5 ? 'abierta' : 'feliz'); if (t < tp + .5) habla(p, t); A.preocupa(p, kb * .4);
      this.G.scale.setScalar(pop(t, tg)); meneo(this.G, t);
      this.L.scale.setScalar(pop(t, tl)); meneo(this.L, t, 1);
      if (t > tg) c.ev('pop', tg, .3); if (t > tj) c.ev('whoosh', tj, .4); if (t > tl) c.ev('pop', tl, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('La gravedad jala', 'la sangre a tus piernas', lt - .05, RY);
    }
  });

  // ---------- 3 · cerebro: menos sangre arriba, se nubla la vista… hasta que el corazón acelera ----------
  escena('cerebro', {
    setup() { cuarto();
      this.cs = PM.cuerpoSangre([.38, .02, .3], { s: 1 });
      this.M = cartel([-.88, 2.2, 1.2], 'MENOS\nSANGRE', AZ, '#1f5fbf', 1.0, .6);
      this.C = cartel([-.88, 1.05, 1.2], '¡PUM PUM!', RO, '#c62828', 1.1, .42);
      this.vn = PM.vistaNublada(); },
    update(lt, c) {
      const t = tw(lt), tm = c.w('menos') - .15, tn = c.w('nubla') - .2, tc = c.w('corazón') - .15, ta = c.w('acelera');
      const sube = ease(cl((t - tc - .2) / 1.0)), baja = ease(cl((t - tm) / .7));
      const cab = t < tc ? lerp(.55, .08, baja) : lerp(.08, 1, sube);
      this.cs.sangre(t, { piernas: lerp(1, .45, sube), cabeza: Math.min(1, cab), flujo: t > tc ? 1.3 : 0, latido: t > tc ? 3.2 : 1.1 });
      A.parpadea(this.cs, t, .4);
      this.cs.cara(t > tc + .7 ? 'feliz' : t > tm ? 'duda' : 'feliz'); this.cs.head.rotation.z = Math.sin(t * 2.2) * .06 * (t > tn && t < tc + .5 ? 1 : .3);
      this.M.scale.setScalar(t < tc + .8 ? pop(t, tm) : Math.max(.001, 1 - (t - tc - .8) / .2)); meneo(this.M, t);
      this.C.scale.setScalar(pop(t, tc)); this.C.rotation.z = Math.sin(t * 20) * .05 * (t > tc ? 1 : 0);
      const vk = t < tn ? 0 : Math.min(ease(cl((t - tn) / .5)), 1 - ease(cl((t - tc - .25) / .7))) * .78;
      this.vn.update(t, vk, .2, 1.55);
      if (t > tm) c.ev('pop', tm, .3); if (t > tn) c.ev('whoosh', tn, .5); if (t > tc) c.ev('ding', tc, .3);
      cam([0, 1.2, lerp(10.4, 9.9, ease(cl(lt / 5)))], [0, 1.2, 0], 34);
      rotulo('Menos sangre', 'al cerebro', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: en dos tiempos (primero siéntate) ----------
  escena('truco', {
    setup() { cuarto();
      this.cama = PM.cama([-.2, 0, -.9], { w: 2.1, color: VE });
      this.ps = prota([0, 0, 0], .72); this.piv = PM.acuesta(this.ps, this.cama, .05); this.piv.sienta(1);
      this.cr = PM.cronometro([-.95, 1.6, .6], { r: .3, color: AZ });
      this.T = cartel([.55, 2.45, 1.2], 'TRUCO', AM, '#9a6b00', .95, .4);
      this.L1 = cartel([-.66, -.3, 1.3], '1 · SIÉNTATE', VE, '#167a68', 1.35, .4);
      this.L2 = cartel([.72, -.3, 1.3], '2 · PÁRATE', MO, '#3f2a99', 1.2, .4);
      this.ok = PM.marca([.95, 1.55, .9], true, .6); },
    update(lt, c) {
      const t = tw(lt), ps = this.ps, td = c.w('dos') - .1, tp = c.w('primero') - .1, ts = c.w('siéntate') - .1, tu = c.w('segundos');
      A.parpadea(ps, t, .8); ps.boca(t < tu + .5 ? 'abierta' : 'feliz'); if (t < tu + .5) habla(ps, t); A.preocupa(ps, 0);
      const br = ps.brazos[1]; br.rotation.z = br.r0 + lerp(0, 2.3, ease(cl((t - tu) / .35)));                          // pulgar arriba al final
      this.cr.update(t > ts ? t - ts : 0, .5); this.cr.clic(t > ts && t < ts + .2 ? 1 : 0); this.cr.scale.setScalar(pop(t, ts - .1));
      this.T.scale.setScalar(pop(t, .05)); meneo(this.T, t);
      this.L1.scale.setScalar(pop(t, td) * (t > tp ? 1.08 : 1)); meneo(this.L1, t, 1);
      this.L2.scale.setScalar(pop(t, td + .25)); meneo(this.L2, t, 2);
      this.ok.scale.setScalar(pop(t, tu + .1) * .6);
      if (t > .05) c.ev('pop', .05, .3); if (t > td) c.ev('pop', td, .3); if (t > td + .25) c.ev('pop', td + .25, .3); if (t > ts) c.ev('ding', ts, .3); if (t > tu + .1) c.ev('pop', tu + .1, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Truco: párate', 'en dos tiempos', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿te pasa más al salir de la cama o del sillón? ----------
  escena('remate', {
    setup() { cuarto();
      this.p = prota([.05, .02, .4], .76);
      this.ls = [[0, 'DE LA\nCAMA', VE, '#167a68'], [1, 'DEL\nSILLÓN', NA, '#b85a00']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .6, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('cama') - .2, tb = c.w('sillón') - .25;
      A.parpadea(this.p, t, 1.1); this.p.position.x = .05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .5 : .1);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y a ti?', 'de la cama o del sillón', lt - .05, RY);
    }
  });
  P.cierre();
}
