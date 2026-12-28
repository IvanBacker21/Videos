// Short 28-dic 18:00 (~26 s) · CARTULINA CHIBI · ¿Por qué con el aire frío te lloran los ojos?
// El viento frío y seco evapora la película lagrimal; el ojo reseco dispara lagrimeo reflejo (la glándula lagrimal suelta muchas lágrimas);
// y con el frío el drenaje por los conductos lagrimales es más lento, así que se desbordan.
// Fuentes: CU Anschutz Ophthalmology (How cold winter weather affects the eyes), All About Vision, CBS News (Why does cold weather make our eyes water?).
// Pieza nueva: PM.ojoLlave (ojo gigante con capa de lágrimas, glándula-llave, lagrimal-desagüe con hielitos, charco y gotas que se desbordan).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-28-1800-ojos-lloran-frio.json OUT ../ejemplos/2026-12-28-1800-ojos-lloran-frio.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const afuera = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const cerca = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // lágrimas de un chibi: gotitas que salen de cada ojo y resbalan por la mejilla
  const lagrimas = p => { const ds = []; for (const sx of [-1, 1]) for (const f of [0, .5]) {
      const g = group([sx * .19, -.04, .12], p.head); const m = PM.pz(F.gota(.14), 0x8fd3ff, [0, 0, 0], g, { tinta: .01, papel: .02 }); PM.det(F.circ(.01), 0xffffff, [-.01, -.01, .014], m); g.f = f + (sx > 0 ? .25 : 0); g.sx = sx; ds.push(g); }
    return (t, k) => ds.forEach(g => { const u = (t * .9 + g.f) % 1; g.visible = k > .05; g.position.set(g.sx * (.2 + u * .06), -.08 - u * u * .45, .12); g.scale.setScalar(Math.max(.001, k * Math.min(1, u * 6))); }); };
  // viento: flechitas de aire que cruzan de izquierda a derecha
  const viento = (n, y0, y1, z = 1.2) => { const fs = []; for (let i = 0; i < n; i++) { const f = PM.flechaAire([0, 0, z], null, .9 + (i % 2) * .3); f.color(i % 2 ? 0x9fdcff : 0x3d9bff); f.f = i / n; f.y = y0 + (y1 - y0) * ((i * 3) % n) / (n - 1); fs.push(f); }
    return (t, k) => fs.forEach(f => { const u = (t * .7 + f.f) % 1; f.visible = k > .05; f.position.set(-1.8 + u * 3.6, f.y + Math.sin(t * 5 + f.f * 9) * .05, z); f.scale.setScalar(Math.max(.001, k * (1 + (f.f > .5 ? .3 : 0)) * Math.min(1, Math.sin(u * Math.PI) * 3))); }); };

  // ---------- 1 · gancho: viento frío y lagrimotas, ¡pero no está triste! ----------
  escena('gancho', {
    setup() { afuera();
      this.p = prota([0, .02, .4], .82, { boca: 'apretada' }); this.b = PM.bufanda(this.p, 0xff6b5b, 0xffffff);
      this.lg = lagrimas(this.p); this.vi = viento(5, .5, 2.4, .15);
      this.L = cartel([0, 2.5, 1.0], '¿TRISTE? ¡NO!', AM, '#8a5a00', 1.3, .34); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tl = c.w('lloran') - .2;
      this.vi(t, 1); this.b.mece(t * 2.2); this.lg(t, cl((t - .2) / .5));
      p.position.y = .02 + Math.abs(Math.sin(t * 2.6)) * .015; p.position.x = Math.sin(t * 9) * .012;
      const [b0, b1] = p.brazos; b0.rotation.z = b0.r0 - (.35 + Math.sin(t * 9) * .08); b1.rotation.z = b1.r0 + (t > tl ? 1.1 + Math.sin(t * 6) * .25 : .35 + Math.sin(t * 9 + 1) * .08);
      A.parpadea(p, t, .9); p.boca(t < tl ? 'apretada' : 'abierta'); A.preocupa(p, .8); A.ladea(p, .2 + .06 * Math.sin(t * 3), 1); if (t > tl) habla(p, t);
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.4) * .05; if (t > tl) c.ev('pop', tl, .3);
      if (t > .1) c.ev('whoosh', .1, .5);
      cam([0, 1.2, lerp(10.6, 9.8, ease(cl(lt / 2.8)))], [0, 1.15, 0], 34);
      rotulo('¿Te lloran los ojos?', 'con el aire frío', lt - .05, RY);
    }
  });

  // ---------- 2 · viento: la capa de lágrimas se evapora ----------
  escena('viento', {
    setup() { cerca();
      this.o = PM.ojoLlave([0, 1.05, .4], { glandula: false, desague: false });
      this.vi = viento(5, .4, 1.9, .75);
      this.L = cartel([.45, 2.38, 1.2], 'CAPA DE LÁGRIMAS', AZ, '#1f3f9e', 1.55, .32); },
    update(lt, c) {
      const t = tw(lt), tv = c.w('viento') - .2, te = c.w('evapora') - .1, tc = c.w('capa') - .2;
      const ev = cl((t - te) / 1.6);
      this.vi(t, cl((t - tv) / .4));
      const bl = ((t + .3) % 3.1 < .16 ? Math.sin(((t + .3) % 3.1) / .16 * Math.PI) : 0);
      this.o.update(t, { pelicula: 1 - ev, evapora: ev > 0 && ev < 1 ? Math.sin(ev * Math.PI) : 0, parpado: bl });
      this.L.scale.setScalar(pop(t, tc)); this.L.rotation.z = Math.sin(t * 2.2) * .04; if (t > tc) c.ev('pop', tc, .3);
      if (t > tv) c.ev('whoosh', tv, .5);
      cam([0, 1.2, lerp(10.2, 9.8, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('Viento frío y seco', 'se lleva tus lágrimas', lt - .05, RY);
    }
  });

  // ---------- 3 · emergencia: ojo reseco → la glándula abre la llave a todo ----------
  escena('emergencia', {
    setup() { cerca();
      this.o = PM.ojoLlave([0, 1.0, .4], { desague: false });
      this.L = cartel([.35, 2.5, 1.2], '¡EMERGENCIA!', RO, '#b3261e', 1.3, .34); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('resequedad') - .1, tm = c.w('manda') - .1, ti = c.w('inundación') - .1, tem = c.w('emergencia') - .2;
      const rj = cl((t - tr) / .5), ll = ease(cl((t - tm) / .5)), ch = cl((t - tm - .3) / .4);
      const bl = (t + 1.2) % 3.0 < .16 ? Math.sin(((t + 1.2) % 3.0) / .16 * Math.PI) : 0;
      this.o.update(t, { pelicula: .15 + .85 * cl((t - ti) / 1.2), rojo: rj * (1 - .5 * cl((t - ti - .6) / 1.5)), llave: ll, chorro: ch, nivel: cl((t - ti) / 1.2), derrama: cl((t - ti - 1.0) / .5), parpado: bl });
      this.o.glandula.scale.setScalar(1 + (t > tm ? .06 * Math.sin(t * 9) : 0));
      this.L.scale.setScalar(pop(t, tem)); this.L.rotation.z = Math.sin(t * 2.6) * .05; if (t > tem) c.ev('pop', tem, .3);
      if (t > tm) c.ev('click', tm, .2); if (t > ti) c.ev('whoosh', ti, .5);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 4.8)))], [0, 1.15, 0], 34);
      rotulo('Ojo reseco', 'manda lágrimas de más', lt - .05, RY);
    }
  });

  // ---------- 4 · desagüe: el lagrimal drena lento con el frío y se desbordan ----------
  escena('desague', {
    setup() { cerca();
      this.o = PM.ojoLlave([-.25, 1.15, .4], {});
      this.L = cartel([.25, 2.5, 1.2], 'DRENAJE LENTO', AZ, '#1f3f9e', 1.4, .32); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('frío') - .2, td = c.w('drenaje') - .1, tl = c.w('lento') - .1, tdes = c.w('desbordan') - .3;
      const bl = (t + 2.0) % 3.2 < .16 ? Math.sin(((t + 2.0) % 3.2) / .16 * Math.PI) : 0;
      this.o.update(t, { pelicula: 1, llave: 1, chorro: 1, hielo: cl((t - tf) / .6), drena: 1 - cl((t - tf) / .8), nivel: .5 + .5 * cl((t - td) / 1.5), derrama: cl((t - tdes) / .4) * 1 + .0, parpado: bl });
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.3) * .04; if (t > tl) c.ev('pop', tl, .3);
      if (t > tf) c.ev('ding', tf, .3); if (t > tdes) c.ev('whoosh', tdes, .5);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('El lagrimal drena lento', 'y se desbordan', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿lágrimas o mocos? ----------
  escena('remate', {
    setup() { afuera();
      this.p = prota([-.05, .02, .4], .72); PM.bufanda(this.p, 0xff6b5b, 0xffffff);
      this.lg = lagrimas(this.p); this.go = PM.gotaNariz(this.p);
      this.ls = [[0, 'LÁGRIMAS', AZ, '#1f3f9e'], [1, 'MOCOS', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .6, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('lágrimas') - .2, tb = c.w('mocos') - .25;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      this.lg(t, t > ta - .1 ? cl((t - ta + .1) / .3) : 0); this.go.update(t, t > tb - .1 ? cl((t - tb + .1) / .3) : 0, 0);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i] - .15, .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Y a ti qué te pasa?', 'lágrimas o mocos', lt - .05, RY);
    }
  });
  P.cierre();
}
