// Short 27-dic 18:00 (~28 s) · CARTULINA CHIBI · ¿Por qué este año se pasó VOLANDO?
// El cerebro juzga cuánto duró un periodo por cuántos recuerdos nuevos dejó: la rutina deja pocos y al mirar atrás el tiempo se "comprime";
// la novedad deja muchos y se siente largo ("paradoja de las vacaciones", Claudia Hammond, Time Warped).
// Fuentes: Scientific American (Why does time seem to speed up with age), The Marginalian (Time Warped), The Conversation (Why is time going so fast).
// Pieza nueva: PM.albumGordo (álbum de recuerdos cerrado de lado: hojas de color o grises que entran y lo hacen delgadito o gordo).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-27-1800-ano-volando.json OUT ../ejemplos/2026-12-27-1800-ano-volando.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8, CIELO = 0xbfe3f5, GRIS = 0xb0b3bd;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, GR = 0x8a8fa3;
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const cuarto = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cuarto({ sinVentana: true, cuadro: [7, 1.7, -2.6], ...o });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };

  // ---------- 1 · gancho: las hojas del calendario salen volando ----------
  escena('gancho', {
    setup() { cuarto();
      this.cal = PM.calendarioPared([.62, 1.5, -.4], { mes: 'DICIEMBRE', w: 1.3, h: 1.2, hojas: 9 });
      this.p = prota([-.78, .02, .4], .68);
      this.L = cartel([-.62, 2.4, 1.0], '¡VOLANDO!', RO, '#b3261e', .95, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tv = c.w('volando?') - .55, tn = c.w('No');
      this.cal.vuela(t, cl((t - .35) / 3.0)); this.cal.children.forEach(h => { if (h.position.z >= .055 && h.position.y > .6) h.scale.setScalar(Math.max(.001, 1 - (h.position.y - .6) / .9)); }); if (t > .35) c.ev('whoosh', .35, .5);
      this.L.scale.setScalar(pop(t, tv)); this.L.rotation.z = Math.sin(t * 2.4) * .05; if (t > tv) c.ev('pop', tv, .3);
      const [b0, b1] = p.brazos, sus = t > .5;
      b0.rotation.z = b0.r0 - (sus ? .9 + Math.sin(t * 7) * .1 : .15); b1.rotation.z = b1.r0 + (t > tn ? 1.3 + Math.sin(t * 6) * .08 : .25);
      respira(p, t); A.parpadea(p, t, .9); habla(p, t);
      p.boca(t < .5 ? 'feliz' : 'abierta'); A.preocupa(p, sus && t < tn ? .7 : .2); A.ladea(p, sus ? .3 : 0, 1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.6)))], [0, 1.15, 0], 34);
      rotulo('¿El año se pasó volando?', 'no es tu imaginación', lt - .05, RY);
    }
  });

  // ---------- 2 · recuerdos: lo nuevo llena el álbum, la rutina casi nada ----------
  escena('recuerdos', {
    setup() { cuarto();
      this.ce = PM.cerebro([0, 2.0, .5], .4);
      this.an = PM.albumGordo([-.72, .2, .6], { w: .95, max: 7, lado: -1, etiqueta: 'LO NUEVO', tinta: '#0d6b58' });
      this.ar = PM.albumGordo([.72, .2, .6], { w: .95, lado: 1, paginas: [GRIS, GRIS, GRIS], etiqueta: 'RUTINA', color: 0x6b6f80, tinta: '#4a4f63' });
      this.Ln = cartel([-.72, 1.42, 1.0], '¡MUCHOS!', VE, '#0d6b58', .9, .32);
      this.Lr = cartel([.72, 1.42, 1.0], 'CASI NADA', GR, '#4a4f63', .9, .32); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('recuerdos:') - .1, tn = c.w('nuevo') - .05, tm = c.w('muchos,') - .1, tu = c.w('rutina'), tc = c.w('ninguno.') - .1;
      const ce = this.ce; ce.position.y = 2.0 + Math.sin(t * 2.4) * .03; ce.rotation.z = Math.sin(t * 1.8) * .05;
      if (ce.head) A.parpadea(ce, t, .3);
      this.an.llena(cl((t - tn) / (tm + .5 - tn)) * 7); if (t > tn) c.ev('pop', tn, .3);
      this.ar.llena(t > tu ? Math.min(1, (t - tu) / .4) : 0);
      this.Ln.scale.setScalar(pop(t, tm)); this.Ln.rotation.z = Math.sin(t * 2.4) * .04; if (t > tm) c.ev('ding', tm, .35);
      this.Lr.scale.setScalar(pop(t, tc)); this.Lr.rotation.z = Math.sin(t * 2.2 + 1) * .04; if (t > tc) c.ev('pop', tc, .3);
      this.an.etiqueta.scale.setScalar(pop(t, tr)); this.ar.etiqueta.scale.setScalar(pop(t, tr + .15));
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Cuentas recuerdos', 'lo nuevo deja muchos', lt - .05, RY);
    }
  });

  // ---------- 3 · rutina: casa-trabajo-casa en bucle, álbum delgadito ----------
  escena('rutina', {
    setup() { cuarto();
      this.Lc = cartel([-1.0, 2.3, .9], 'CASA', AZ, '#1f3f9e', .7, .3);
      this.Lt = cartel([.05, 2.3, .9], 'TRABAJO', AM, '#8a5a00', .85, .3);
      this.p = prota([-.9, .02, .4], .56);
      this.a = PM.albumGordo([.9, .2, .7], { w: .85, lado: 1, paginas: [GRIS, GRIS], etiqueta: '2026', color: 0x6b6f80, tinta: '#4a4f63' });
      this.L = cartel([.9, 1.0, 1.0], '¡CORTITO!', RO, '#b3261e', .85, .32); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tp = c.w('pura') - .1, tco = c.w('cortito.') - .15;
      const ciclo = t * 1.6, u = .5 - .5 * Math.cos(ciclo); p.position.x = lerp(-.95, .0, u);
      p.scale.x = (Math.sin(ciclo) > 0 ? 1 : -1) * p.es; respira(p, t * 2.2);
      const [b0, b1] = p.brazos; b0.rotation.z = b0.r0 - .25 - Math.sin(t * 9) * .2; b1.rotation.z = b1.r0 + .25 + Math.sin(t * 9) * .2;
      A.parpadea(p, t, .2); p.boca(t > tp ? 'apretada' : 'feliz'); A.preocupa(p, t > tp ? .5 : 0);
      this.Lc.rotation.z = Math.sin(t * 2) * .04; this.Lt.rotation.z = Math.sin(t * 2 + 1) * .04;
      this.Lc.scale.setScalar(1 + (u < .15 ? .08 : 0)); this.Lt.scale.setScalar(1 + (u > .85 ? .08 : 0));
      this.a.llena(Math.min(2, Math.max(0, (t - .3) / .5)));
      this.L.scale.setScalar(pop(t, tco)); this.L.rotation.z = Math.sin(t * 2.4) * .05; if (t > tco) c.ev('impact', tco, .35);
      this.a.tiembla(t, t > tco && t < tco + .5 ? 1 : 0);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Pura rutina', 'al recordarlo: cortito', lt - .05, RY);
    }
  });

  // ---------- 4 · vacaciones: cosas nuevas, el álbum se pone gordo ----------
  escena('vacaciones', {
    setup() { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      PM.pz(F.rect(30, 30, 0), 0xa9dcf5, [0, 8, -4], null, { tinta: false, papel: false });
      PM.pz(F.circ(.38), 0xffc83d, [-1.05, 2.55, -3], null, { tinta: .02, papel: .1 });
      this.mar = PM.olaMarea([0, .35, -2.6], { w: 8, fondo: 2 });
      PM.pz(F.rect(30, 6, 0), 0xf2d49b, [0, -2.62, -1.6], null, { tinta: .02, papel: .08 });
      PM.pz(F.rect(30, 6, 0), 0xf2d49b, [0, -3.3, -.6], null, { tinta: false, papel: false });
      luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.p = prota([-.75, .02, .4], .64); this.ls = PM.lentesSol(this.p);
      this.a = PM.albumGordo([.72, .2, .7], { w: .95, max: 12, lado: 1, etiqueta: 'VACACIONES', tinta: '#0d6b58' });
      this.L = cartel([.72, 2.35, 1.0], '¡LARGUÍSIMO!', VE, '#0d6b58', 1.0, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tn = c.w('nuevas,') - .3, tl = c.w('larguísimas.') - .15;
      this.mar.update(t, .55);
      this.a.llena(cl((t - .2) / (tl - .2)) * 12); if (t > .2) c.ev('pop', .2, .3);
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.4) * .05; if (t > tl) c.ev('ding', tl, .35);
      this.a.tiembla(t, t > tl && t < tl + .5 ? .7 : 0);
      const [b0, b1] = p.brazos; b0.rotation.z = b0.r0 - (1.8 + Math.sin(t * 6) * .15); b1.rotation.z = b1.r0 + (t > tn ? 1.8 + Math.sin(t * 6 + 1) * .15 : .4);
      p.position.y = .02 + Math.abs(Math.sin(t * 5)) * .06; A.parpadea(p, t, .7); habla(p, t, 2);
      p.boca(t > tl ? 'abierta' : 'feliz'); A.ladea(p, .2 * Math.sin(t * 2), 1);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('De vacaciones', 'después se sienten larguísimas', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿se fue volando o se hizo eterno? ----------
  escena('remate', {
    setup() { cuarto();
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'SE FUE\nVOLANDO', RO, '#b3261e'], [1, 'SE HIZO\nETERNO', AZ, '#1f3f9e']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('volando') - .2, tb = c.w('eterno?') - .25;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y para ti cómo fue?', 'volando o eterno', lt - .05, RY);
    }
  });
  P.cierre();
}
