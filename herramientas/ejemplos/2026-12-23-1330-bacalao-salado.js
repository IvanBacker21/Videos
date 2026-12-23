// Short 23-dic 13:30 (~25 s) · CARTULINA CHIBI · ¿Por qué el bacalao de Navidad viene tieso y saladísimo?
// México no pesca bacalao: casi todo el de la cena viene de Noruega (84 % de lo importado en 2025, Expansión 18-dic-2026). Se conserva en
// salazón: la sal le saca el agua y sin agua los microbios no crecen (FAO, Fish salting). Truco: desalarlo en frío (refri) uno o dos días
// cambiando el agua cada doce horas (Directo al Paladar). Fuentes: Expansión, FAO, Directo al Paladar, Consumer.
// Pieza nueva: PM.bacalao (bacalao seco en salazón con cristales de sal, gotitas de agua que salen y remojo que lo esponja).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-23-1330-bacalao-salado.json OUT ../ejemplos/2026-12-23-1330-bacalao-salado.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff, MO = 0x9b5cff;
  const cocina = () => { ambiente({ top: 0xfff3dc, bottom: 0xfff3dc, fog: 0xfff3dc, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const co = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return co; };
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });

  // ---------- 1 · gancho: el chibi levanta el bacalao tieso; lo sacude y ni se dobla; ¡saladísimo! ----------
  escena('gancho', {
    setup() { cocina();
      this.p = prota([-.6, .02, .3], .66);
      const br = this.p.brazos[1]; this.h = group([0, -.5, .08], br);
      this.b = PM.bacalao([0, .34, .06], { h: .85, cara: 'feliz' }, this.h);
      this.T = cartel([.72, 2.38, .9], '¡TIESO!', AZ, '#1f4fbf', 1.05, .38);
      this.S = cartel([.55, 1.9, .9], '¡SALADÍSIMO!', RO, '#b3261e', 1.45, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, br = p.brazos[1], tt = c.w('tieso') - .1, ts = c.w('saladísimo?') - .1;
      const k = ease(cl((t - .05) / .35));
      // sacudida: el brazo se mueve, el bacalao gira entero como tabla (no se dobla)
      const sac = t > tt && t < tt + 1.0 ? Math.sin((t - tt) * 16) * .28 * (1 - (t - tt)) : 0;
      br.rotation.z = br.r0 + lerp(.1, 1.45, k) + sac * .5; this.h.rotation.z = -br.rotation.z + .1 + sac;
      if (t > tt) c.ev('click', tt + .05, .5); if (t > tt + .25) c.ev('click', tt + .3, .45);
      this.T.scale.setScalar(pop(t, tt)); this.T.rotation.z = Math.sin(t * 2.4) * .04;
      this.S.scale.setScalar(pop(t, ts)); this.S.rotation.z = -Math.sin(t * 2.4) * .04; if (t > ts) c.ev('pop', ts, .4);
      const sal = t > ts ? 1 + .35 * Math.abs(Math.sin((t - ts) * 9)) * Math.max(0, 1 - (t - ts)) : 1; this.b.sal(sal);
      this.b.cara(t > ts ? 'apretada' : 'feliz'); this.b.parpadea(t, .5);
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < ts) habla(p, t);
      p.boca(t > ts + .1 ? 'apretada' : 'abierta'); A.preocupa(p, t > ts ? .7 : 0); A.ladea(p, t > ts ? .25 : 0, -1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué tan salado?', 'el bacalao de Navidad', lt - .05, RY);
    }
  });

  // ---------- 2 · origen: mapa; México con tache (no se pesca); la ruta llega desde Noruega ----------
  escena('origen', {
    setup() { cocina();
      this.m = PM.mapaRuta([0, 1.68, .35], { w: 2.4, h: 1.5, estilo: 'hilo', a: [.6, .42], b: [-.62, -.22] }); this.m.scale.setScalar(.88);
      this.N = cartel([.53, 2.18, .9], 'NORUEGA', AZ, '#1f4fbf', .95, .28);
      this.M = cartel([-.55, 1.86, .9], 'MÉXICO', VE, '#0d6b58', .9, .28);
      this.x = PM.marca([-.55, 1.5, 1.0], false, .4);
      this.p = prota([-.8, .02, .5], .44);
      this.b = PM.bacalao([.75, .5, .6], { h: .7, cara: 'feliz' }); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('pesca:') - .15, tn = c.w('Noruega.') - .3, tmx = c.w('México') - .1;
      this.m.pines?.(ease(cl(t / .4)));
      this.M.scale.setScalar(pop(t, tmx)); if (t > tmx) c.ev('pop', tmx, .35);
      this.x.scale.setScalar(.4 * pop(t, tp)); if (t > tp) c.ev('impact', tp, .35);
      const kr = ease(cl((t - tn + .4) / 1.2)); this.m.ruta(kr, 1); this.m.vuela?.(kr, 1); if (t > tn - .4) c.ev('whoosh', tn - .4, .4);
      this.N.scale.setScalar(pop(t, tn - .5));
      const p = this.p; A.parpadea(p, t, 1.3); respira(p, t, .02, 1); if (t < tn) habla(p, t, 1);
      const [, b1] = p.brazos; b1.rotation.z = b1.r0 + lerp(0, 2.1, ease(cl((t - .3) / .35))) + Math.sin(t * 4) * .05; p.boca(t > tp && t < tn ? 'abierta' : 'feliz');
      A.preocupa(p, t > tp && t < tn - .3 ? .5 : 0);
      // el bacalao brinca de gusto cuando llega la ruta
      this.b.position.y = .5 + (t > tn + .6 ? Math.abs(Math.sin((t - tn) * 6)) * .08 : Math.abs(Math.sin(t * 2.4)) * .02); this.b.rotation.z = Math.sin(t * 3) * .06; this.b.parpadea(t, 1.7);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Viene desde Noruega', 'México no lo pesca', lt - .05, RY);
    }
  });

  // ---------- 3 · sal: le cae sal, le salen gotitas de agua; las bacterias se quedan sin agua y no crecen ----------
  escena('sal', {
    setup() { cocina();
      this.b = PM.bacalao([-.35, 1.3, .4], { h: 1.15, cara: 'feliz' });
      this.bac = PM.bacterias([.92, .72, .5], { n: 6, r: .32, s: .8 });
      this.x = PM.marca([.92, 1.3, 1.0], false, .45);
      let sm = 3; const rnd = () => (sm = (sm * 16807) % 2147483647) / 2147483647;
      this.granos = Array.from({ length: 16 }, () => { const g = PM.pz(F.rect(.06, .06, .02), 0xffffff, [0, 0, .9], null, { tinta: .008, papel: false }); g.x0 = -.85 + rnd() * 1.0; g.f = rnd(); return g; });
      this.L = cartel([-.35, 2.42, .9], 'SAL', AM, '#8a5a00', .8, .34);
      this.A = cartel([.92, 2.0, .9], 'SIN AGUA', AZ, '#1f4fbf', 1.0, .32); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sal,') - .2, ta = c.w('saca') - .05, tsin = c.w('sin') - .05, tc = c.w('crecen.') - .1;
      // sal que cae
      this.granos.forEach(g => { const u = (t - ts) * 1.3 - g.f * .5; g.visible = u > 0 && u < 1; g.position.set(g.x0 + Math.sin(u * 6 + g.f * 9) * .04, 2.6 - u * 1.3, .9); g.rotation.z = u * 4 + g.f * 6; });
      if (t > ts) c.ev('whoosh', ts, .3);
      this.L.scale.setScalar(pop(t, ts)); this.L.rotation.z = Math.sin(t * 2.4) * .04;
      this.b.sal(.4 + .6 * ease(cl((t - ts - .3) / .8))); this.b.gotas(t, t > ta ? Math.min(1, (t - ta) / .3) * (t < tc + .8 ? 1 : .3) : 0); if (t > ta) c.ev('pop', ta, .3);
      this.b.cara(t > ta && t < tsin ? 'abierta' : t > ts && t < ta ? 'apretada' : 'feliz'); this.b.parpadea(t, .3);
      this.b.rotation.z = Math.sin(t * 2) * .03; this.b.position.y = 1.3 + Math.sin(t * 2.6) * .015;
      // bacterias: al principio se acercan con ganas; sin agua se quedan quietas (no se multiplican) y les sale tache
      const kq = ease(cl((t - tsin) / .5)); this.bac.update(t, 2 + (t < tsin ? Math.min(1.2, t * .4) : 1.2), 0); this.bac.position.x = .92 - (1 - kq) * Math.sin(t * 2) * .03;
      this.A.scale.setScalar(pop(t, tsin)); this.A.rotation.z = Math.sin(t * 2.4) * .04; if (t > tsin) c.ev('pop', tsin, .3);
      this.x.scale.setScalar(.45 * pop(t, tc)); if (t > tc) c.ev('impact', tc, .35);
      cam([0, 1.2, lerp(10.2, 9.8, ease(cl(lt / 4.5)))], [0, 1.15, 0], 34);
      rotulo('La sal le saca el agua', 'y frena a las bacterias', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: en el refri, en agua, uno o dos días; cambia el agua ----------
  escena('truco', {
    setup() { cocina();
      this.r = PM.refri([.62, .02, -.4], { w: 1.15, h: 2.3 });
      this.cu = PM.cubetaAgua([0, .55, .02], { w: .82, h: .46 }, this.r.dentro);
      this.b = PM.bacalao([0, 1.02, -.01], { h: .62, cara: 'feliz' }, this.r.dentro);
      this.p = prota([-.85, .02, .5], .58);
      this.cal = PM.calendario([-.85, 2.0, .7], 'DÍAS', 1, { w: .62, h: .58, color: AZ }); this.n = 1;
      this.L = cartel([.38, 2.47, 1.0], 'CAMBIA EL AGUA', AZ, '#1f4fbf', 1.5, .34);
      [this.L, this.cal].forEach(g => g.traverse(o => { o.castShadow = false; })); },
    update(lt, c) {
      const t = tw(lt), tr = c.w('refri') - .2, td = c.w('días') - .2, ta = c.w('cámbiale') - .1, tg = c.w('seguido.');
      const ka = ease(cl((t - tr) / .5)); this.r.abre(ka); this.cu.visible = this.b.visible = ka > .55; if (t > tr) c.ev('whoosh', tr, .3);
      const kc = pop(t, td - .5); this.cal.scale.setScalar(kc); if (t > td - .5) c.ev('pop', td - .5, .3);
      const n = t > td ? 2 : 1; if (n !== this.n) { this.n = n; this.cal.texto('DÍAS', n); c.ev('ding', td, .35); }
      this.cal.columpia?.(t, .04);
      this.cu.ola?.(t, t > ta && t < tg + .6 ? 1 : .15);
      this.b.remojo(ease(cl((t - td) / 1.6))); this.b.position.y = 1.02 + Math.sin(t * 3) * .015; this.b.parpadea(t, .8); this.b.cara(t > td ? 'feliz' : 'apretada');
      this.L.scale.setScalar(pop(t, ta)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > ta) c.ev('pop', ta, .4);
      const p = this.p, [, b1] = p.brazos; A.parpadea(p, t, .6); respira(p, t, .02, 2); habla(p, t, 2);
      b1.rotation.z = b1.r0 + lerp(.1, 1.6, ease(cl((t - tr + .2) / .35))) + Math.sin(t * 5) * .05 * ka; p.boca(t > tg ? 'feliz' : 'abierta');
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Remójalo en el refri', 'y cámbiale el agua', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿bacalao o romeritos? ----------
  escena('remate', {
    setup() { cocina(); this.pino = PM.pinoNavidad([1.2, .02, -.9], { s: .5 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'BACALAO', AM, '#8a5a00'], [1, 'ROMERITOS', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.2, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('bacalao') - .2, tb = c.w('romeritos?') - .2;
      this.pino.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Bacalao o romeritos?', 'en tu cena de Navidad', lt - .05, RY);
    }
  });
  P.cierre();
}
