// Short 27-dic 13:30 (~26 s) · CARTULINA CHIBI · ¿Por qué el cafecito de la mañana te manda directo al baño?
// El café estimula el colon (reflejo parecido al gastrocólico): en el estudio de Brown, Cann y Read (Gut, 1990) al 29 % de los voluntarios
// el café les daba ganas de ir al baño; el descafeinado también estimula el colon (menos), así que no es solo la cafeína.
// Fuentes: PubMed 2338272 (Effect of coffee on distal colon function), McGill Office for Science and Society, Cleveland Clinic.
// Pieza nueva: PM.frasco (frasco de vidrio con etiqueta de texto, contenido con granitos, tapa que se destapa, aroma y carita opcional).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-27-1330-cafe-bano.json OUT ../ejemplos/2026-12-27-1330-cafe-bano.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, CAFE = 0x6b3a22;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const cocina = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const tazaMano = p => { const tz = PM.taza([0, -.6, .12], p.brazos[1], { liquido: CAFE }); return tz; };

  // ---------- 1 · gancho: sorbo de café… y cara de "¡ya me anda!" ----------
  escena('gancho', {
    setup() { cocina();
      this.oc = PM.ollaCafe([-1.0, .95, -1.05], { w: .6 });
      this.p = prota([-.15, .02, .4], .72); this.tz = tazaMano(this.p);
      this.L = cartel([.62, 2.3, 1.0], '¡AL BAÑO!', RO, '#b3261e', 1.05, .38);
      this.q = PM.pregunta([1.05, 1.5, .9], .5); },
    update(lt, c) {
      const t = tw(lt), p = this.p, td = c.w('directo') - .1, tb = c.w('baño?') - .1;
      this.oc.humea?.(t, 1); this.tz.humea(t, t < td ? 1 : .4);
      const [b0, b1] = p.brazos, sorbo = t < td ? .5 + .5 * Math.sin(Math.min(t, td) * 2.2 - 1.2) : 0;
      b1.rotation.z = b1.r0 + lerp(.9, 2.3, t < td ? ease(cl(sorbo)) : 0); this.tz.rotation.z = -b1.rotation.z + (t < td ? .35 * sorbo : 0);
      b0.rotation.z = b0.r0 - (t > td ? .5 + Math.sin(t * 9) * .1 : .15);
      const sus = t > td; p.position.x = -.15 + (sus ? Math.sin(t * 38) * .02 : 0); respira(p, t);
      A.parpadea(p, t, .9); habla(p, t);
      p.boca(sus ? 'abierta' : t < 1.2 ? 'feliz' : 'apretada'); A.preocupa(p, sus ? .8 : 0); A.ladea(p, sus ? .3 : 0, 1);
      if (t > td) c.ev('zap', td, .35);
      this.L.scale.setScalar(pop(t, tb)); this.L.rotation.z = Math.sin(t * 2.4) * .05; if (t > tb) c.ev('pop', tb, .3);
      this.q.scale.setScalar(.5 * pop(t, td)); this.q.rotation.z = Math.sin(t * 3) * .12;
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.4)))], [0, 1.15, 0], 34);
      rotulo('¿Café y directo al baño?', 'le pasa a muchos', lt - .05, RY);
    }
  });

  // ---------- 2 · estudio: tres de cada diez ----------
  escena('estudio', {
    setup() { cocina();
      this.p = prota([-.98, .02, .45], .6); this.tz = tazaMano(this.p);
      this.pe = PM.personitas([.38, 1.05, .7], 10, { porFila: 5, sep: .34, s: .95, color: CAFE });
      this.L = cartel([.38, 2.3, 1.0], '3 DE CADA 10', AM, '#8a5a00', 1.25, .38);
      this.no = cartel([-.75, 2.3, 1.0], 'NO A TODOS', AZ, '#1f3f9e', 1.0, .32); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tt = c.w('todos:') - .15, t3 = c.w('tres') - .1, t10 = c.w('diez.') - .1;
      this.pe.marca(t > t3 ? 3 : 0); if (t > t3) c.ev('pop', t3, .3);
      this.no.scale.setScalar(pop(t, tt)); this.no.rotation.z = Math.sin(t * 2.4) * .04;
      this.L.scale.setScalar(pop(t, t10)); this.L.rotation.z = Math.sin(t * 2.2 + 1) * .04; if (t > t10) c.ev('ding', t10, .35);
      this.tz.humea(t, 1);
      const [b0, b1] = p.brazos; b1.rotation.z = b1.r0 + .9 + Math.sin(t * 2) * .05; this.tz.rotation.z = -b1.rotation.z;
      b0.rotation.z = b0.r0 - (t > t3 - .2 ? 1.5 + Math.sin(t * 6) * .08 : .2);
      A.parpadea(p, t, .4); respira(p, t, .02, 1); habla(p, t, 1); p.boca(t > t3 ? 'abierta' : 'feliz'); A.ladea(p, t > t3 ? .3 : 0, 1);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('No le pasa a todos', 'a tres de cada diez', lt - .05, RY);
    }
  });

  // ---------- 3 · intestino: el café lo despierta y lo pone a apretar ----------
  escena('intestino', {
    setup() { cocina();
      this.x = PM.panzaRayosX([.25, 1.12, .3], .98);
      this.gota = group([0, 0, .06], this.x.dentro); PM.pz(F.circ(.075), CAFE, [0, 0, 0], this.gota, { tinta: .01, papel: false });
      this.tz = PM.taza([-1.0, 1.0, .9], null, { liquido: CAFE }); this.tz.scale.setScalar(1.4);
      this.L = cartel([-.85, 2.38, 1.1], '¡A TRABAJAR!', VE, '#0d6b58', 1.05, .34);
      this.z = PM.zzz([.62, 1.3, .7], { s: .7 }); },
    update(lt, c) {
      const t = tw(lt), x = this.x, tc = c.w('café') - .1, td = c.w('despierta') - .1, ti = c.w('intestino'), ta = c.w('apretar,') - .15;
      const u = lerp(0, .62, ease(cl((t - tc) / (ti - tc + .4)))); const [gx, gy] = x.ruta(u); this.gota.position.set(gx, gy, .06); this.gota.visible = t > tc && u < .6;
      this.z.update?.(t, t < td ? 1 : 0); this.z.visible = t < td + .2;
      x.flechas(t * (t > ta ? 2.2 : 1), t > ta ? 1 : 0);
      const ap = t > ta ? Math.sin(t * 9) * .025 : 0; x.dentro.scale.set(1 + ap, 1 - ap, 1);
      this.tz.humea(t, 1); this.tz.rotation.z = Math.sin(t * 2) * .06;
      if (t > td) c.ev('ding', td, .3); if (t > ta) c.ev('whoosh', ta, .4);
      this.L.scale.setScalar(pop(t, ta)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      cam([0, 1.2, lerp(10.2, 9.8, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Despierta tu intestino', 'y lo pone a apretar', lt - .05, RY);
    }
  });

  // ---------- 4 · descafeinado: no es solo la cafeína ----------
  escena('descafeinado', {
    setup() { cocina();
      this.p = prota([-.75, .02, .4], .66);
      this.m = PM.mesaCena([.55, .02, .3], { w: 1.6, alto: .44 });
      this.f = PM.frasco([.6, .46, .55], { h: 1.3, etiqueta: 'DESCAFEI-\nNADO', cara: true, tapa: 0x2ec4a6, borde: 0x2ec4a6, tinta: '#0d6b58' });
      this.Lc = cartel([-.75, 2.32, 1.0], 'CAFEÍNA', AM, '#8a5a00', .95, .34); this.xm = PM.marca([-.13, 2.32, 1.05], false, .45);
      this.L = cartel([.74, 2.3, 1.0], '¡TAMBIÉN!', RO, '#b3261e', .95, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, f = this.f, tk = c.w('cafeína:') - .15, td = c.w('descafeinado') - .1, tb = c.w('baño.') - .15;
      this.Lc.scale.setScalar(pop(t, tk)); this.xm.scale.setScalar(.45 * pop(t, tk + .35)); if (t > tk + .35) c.ev('impact', tk + .35, .35);
      f.scale.setScalar(pop(t, td - .25, .4)); f.destapa(.4 * ease(cl((t - td - .3) / .4))); f.aroma(t, t > td + .3 ? 1 : 0); if (t > td - .25) c.ev('pop', td - .25, .3);
      f.tiembla(t, t > tb ? 1 : 0); f.cara(t > tb ? 'abierta' : 'feliz'); A.parpadea(f, t, 1.4);
      this.L.scale.setScalar(pop(t, tb)); this.L.rotation.z = Math.sin(t * 2.4) * .05; if (t > tb) c.ev('impact', tb, .35);
      const [b0, b1] = p.brazos; b0.rotation.z = b0.r0 - .2; b1.rotation.z = b1.r0 + (t > td ? 1.1 + Math.sin(t * 6) * .08 : .3);
      A.parpadea(p, t, .5); respira(p, t, .02, 2); habla(p, t, 2);
      p.boca(t > tb ? 'abierta' : 'feliz'); A.preocupa(p, t > tb ? .6 : 0); A.ladea(p, t > td ? .3 : 0, 1);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('No es solo la cafeína', 'el descafeinado también', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿a ti sí te manda al baño o no? ----------
  escena('remate', {
    setup() { cocina();
      this.p = prota([-.05, .02, .4], .72);
      this.tz = PM.taza([1.05, 1.0, .9], null, { liquido: CAFE }); this.tz.scale.setScalar(1.3);
      this.ls = [[0, '¡SÍ,\nDIRECTO!', RO, '#b3261e'], [1, 'PARA\nNADA', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('sí') - .2, tb = c.w('no?') - .25;
      this.tz.humea(t, 1); this.tz.rotation.z = Math.sin(t * 2) * .05;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿A ti sí te pasa?', 'el cafecito y el baño', lt - .05, RY);
    }
  });
  P.cierre();
}
