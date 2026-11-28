// Short 28-nov 18:00 · CARTULINA CHIBI: ¿por qué algunos estornudan al salir al sol?
// Reflejo fótico del estornudo (síndrome ACHOO): le pasa a entre el 10 y el 35 % de las personas y se hereda (dominante).
// La explicación más aceptada: el nervio óptico pasa muy cerca del nervio trigémino (el que siente la nariz); un golpe de luz
// brillante "se cruza" y el cerebro lo interpreta como una irritación de la nariz → estornudo.
// Fuentes: MedlinePlus Genetics / PubMed (ACHOO syndrome), Scientific American (Looking at the Sun Can Trigger a Sneeze), PBS NewsHour.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-28-1800-estornudo-sol.json OUT ../ejemplos/2026-11-28-1800-estornudo-sol.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const dia = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  // fondo liso para el corte de la cabeza
  const liso = (c = 0xffe9c2) => { ambiente({ top: c, bottom: c, fog: c, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    PM.pz(F.rect(30, 30, 0), c, [0, 10, -3], null, { tinta: false, papel: false }); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const sol = pos => { const g = group(pos); const r = PM.pz(F.estrella(12, .36, .26), 0xffa53d, [0, 0, 0], g, { tinta: .012, papel: .04 }); PM.pz(F.circ(.24), 0xffd640, [0, 0, .02], g, { tinta: .012, papel: false }); g.rayos = r; return g; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  // haz de luz del sol hacia un punto (tres tiras amarillas). g.update(t, k)
  const haz = (de, a, w = .9) => { const g = group([de[0], de[1], de[2] ?? .1]), dx = a[0] - de[0], dy = a[1] - de[1], L = Math.hypot(dx, dy);
    g.rotation.z = Math.atan2(dy, dx); const ts = [-1, 0, 1].map(i => { const q = group([0, i * w * .09, 0], g);
      PM.pz(F.rect(L, .045, .01), 0xfff2a8, [L / 2, 0, 0], q, { tinta: false, papel: false }); q.f = i; return q; });
    sinSombra(g); g.update = (t, k) => ts.forEach(q => { q.visible = k > .02; q.scale.set(Math.max(.001, k), 1 + .35 * Math.sin(t * 9 + q.f * 2), 1); }); return g; };
  const chispa = pos => { const g = group(pos); PM.pz(F.estrella(8, .2, .08), 0xffffff, [0, 0, 0], g, { tinta: .012, papel: .03 }); PM.pz(F.estrella(8, .12, .05), 0xffd640, [0, 0, .02], g, { tinta: false, papel: false }); return sinSombra(g); };
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  // cabeza en corte con los dos nervios (amarillo = luz del ojo, azul = nariz) y el cerebro atrás
  const cabeza = () => { const g = PM.narizCorte([.2, .98, .3], { n: 5 }); g.scale.setScalar(.8);
    const cb = PM.cerebro([0, 0, 0], .3, {}); g.add(cb); cb.position.set(-.78, .86, .05);
    const ojo = PM.nervio([[.0, .66], [-.22, .77], [-.42, .82], [-.58, .86]], { color: 0xffc83d, luz: 0xfff6c8, ancho: .055 }, g); ojo.position.z = .09;
    const nar = PM.nervio([[.5, .1], [.22, .38], [-.12, .58], [-.4, .7], [-.58, .76]], { color: 0x3d9bff, luz: 0xbfe6ff, ancho: .055 }, g); nar.position.z = .09;
    const brilloOjo = PM.pz(F.circ(.09), 0xfff2a8, [.02, .66, .08], g, { tinta: .008, papel: false });
    sinSombra(g); return { g, cb, ojo, nar, brilloOjo }; };

  // ---------- 1 · gancho: sale al sol… ¡achú! ----------
  escena('gancho', {
    setup() { dia(); this.sol = sol([1.0, 2.35, -.4]);
      this.p = PM.chibi([-.2, .02, .35], { logo: true, boca: 'feliz', mira: 1, escala: .82 });
      this.h = haz([1.0, 2.35, .3], [-.12, 1.5], 1); this.e = PM.estornudo(this.p); },
    update(lt, c) {
      const t = tw(lt), ts0 = c.w('sol') - .1, ts = c.w('estornudar?') + .2;
      this.sol.rayos.rotation.z = t * .5; this.sol.scale.setScalar(1 + .25 * ease(cl((t - ts0) / .4)) + .04 * Math.sin(t * 6));
      this.h.update(t, ease(cl((t - ts0) / .35)));
      A.parpadea(this.p, t + 1.2, .3); respira(this.p, t);
      // mira al sol y se deslumbra (ojos entrecerrados) antes del estornudo
      const kl = ease(cl((t - ts0) / .3)); A.ladea(this.p, .25 * kl * (this.e.fase(t, ts) ? 0 : 1), 1);
      if (!this.e.fase(t, ts)) { this.p.head.ojos.forEach(e => e.scale.y = Math.min(e.scale.y, 1 - .45 * kl)); this.p.boca(kl > .5 ? 'apretada' : 'feliz'); }
      this.e.update(t, ts); if (t < ts - .7) habla(this.p, t);
      this.p.position.x = -.2 + (this.e.fase(t, ts) === 2 ? Math.sin(t * 40) * .015 : 0);
      if (t > ts0) c.ev('ding', ts0, .4); if (t > ts) c.ev('pop', ts, .6);
      cam([0, 1.2, lerp(10.8, 10.3, ease(cl(lt / 2.6)))], [0, 1.15, 0], 34);
      if (t > ts) etiqueta('¡ACHÚ!', [-.2, 2.55, .9], lt - ts, 56, '#ffffff', true);
      rotulo('¿Sales al sol', 'y estornudas?', lt - .05, RY);
    }
  });

  // ---------- 2 · uno de cada cuatro… y se hereda (mamá también) ----------
  escena('cuantos', {
    setup() { dia(); this.sol = sol([1.2, 2.75, -1.2]);
      this.ps = PM.personitas([0, 2.05, .6], 4, { porFila: 4, sep: .62, s: 1.9, color: 0xffc83d }); sinSombra(this.ps);
      this.p = PM.chibi([-.62, .02, .35], { logo: true, boca: 'abierta', mira: 1, escala: .56 });
      this.m = PM.chibi([.66, .02, .3], { pelo: 'cola', ropa: 0xff6b9b, pantalon: 0x7b5cff, colPelo: 0x5a3a24, boca: 'feliz', mira: -1, escala: .6, aretes: true });
      this.em = PM.estornudo(this.m); this.ep = PM.estornudo(this.p);
      this.fl = PM.flechaAire([0, .75, .5], null, 1.3); this.fl.rotation.z = Math.PI; this.fl.color(0xff6b9b); sinSombra(this.fl); },
    update(lt, c) {
      const t = tw(lt), tu = c.w('una') - .1, th = c.w('hereda.') - .1, tm = th + .25, tp = th + .6;
      this.sol.rayos.rotation.z = t * .5;
      this.ps.scale.setScalar(pop(t, .05, .4)); this.ps.marca(t > tu ? 1 : 0, t);
      A.parpadea(this.p, t + 1.7, .5); A.parpadea(this.m, t + .4, 1.4); respira(this.p, t); respira(this.m, t, .02, 1.2);
      // el protagonista señala la personita amarilla; luego mamá y él estornudan uno tras otro
      const ks = ease(cl((t - tu) / .3)) * (t < tm - .7 ? 1 : 0);
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 2.2, ks); this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2;
      if (t < tp - .7) { habla(this.p, t); this.p.boca(t > tu ? 'feliz' : 'abierta'); }
      this.m.head.rotation.z = this.m.head.r0 + Math.sin(t * 2) * .04;
      this.em.update(t, tm); this.ep.update(t, tp);
      this.fl.scale.setScalar(pop(t, th, .35) * 1.3); this.fl.position.x = .02 + Math.sin(t * 6) * .04;
      if (t > tu) c.ev('ding', tu, .4); if (t > tm) c.ev('pop', tm, .5); if (t > tp) c.ev('pop', tp, .5);
      cam([0, 1.2, 10.4], [0, 1.15, 0], 34);
      etiqueta(t < th ? '¡UNA DE CADA CUATRO!' : '¡SE HEREDA!', [0, -.28, .9], lt - (t < th ? Math.max(0, tu) : th), t < th ? 40 : 50, t < th ? '#ffd640' : '#ff8ad0', true);
      rotulo('Le pasa a 1 de cada 4', 'y se hereda', lt - .05, RY);
    }
  });

  // ---------- 3 · los dos nervios pasan pegaditos ----------
  escena('nervios', {
    setup() { liso(); Object.assign(this, cabeza()); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('luz') - .15, tpg = c.w('pegadito') - .1, tn = c.w('nariz.') - .2;
      this.g.scale.setScalar(.8 * pop(t, .02, .45)); this.g.rotation.z = Math.sin(t * 1.5) * .02;
      this.cb.rotation.z = Math.sin(t * 2) * .05;
      this.ojo.brilla(t > tl && t < tpg + .2 ? 1 : 0); this.ojo.pulso(t, ease(cl((t - tl) / .3)), .9);
      this.nar.brilla(t > tn ? 1 : 0); this.nar.pulso(t + .3, ease(cl((t - tn) / .3)), .9);
      this.brilloOjo.scale.setScalar(t > tl ? 1 + .3 * Math.sin(t * 8) : .001);
      // en "pegadito" los dos cables se juntan un poquito más y se encienden juntos
      const kp = ease(cl((t - tpg) / .35)); this.ojo.position.y = -.035 * kp; this.nar.position.y = .02 * kp;
      if (t > tpg && t < tn) { this.ojo.brilla(1); this.nar.brilla(Math.sin(t * 10) > 0 ? 1 : 0); }
      if (t > tl) c.ev('ding', tl, .4); if (t > tpg) c.ev('pop', tpg, .4); if (t > tn) c.ev('ding', tn, .4);
      cam([.05, 1.45, lerp(9.6, 9.1, ease(cl(lt / 4.2)))], [.05, 1.4, 0], 34);
      const et = t < tpg ? ['NERVIO DE LA LUZ', '#ffb800', Math.max(0, tl)] : t < tn ? ['¡PEGADITOS!', '#ff6b5b', tpg] : ['…Y EL DE LA NARIZ', '#2b7fe0', tn];
      if (t > tl) etiqueta(et[0], [0, 2.58, .9], lt - et[2], 42, et[1], true);
      rotulo('El nervio del ojo pasa', 'pegadito al de la nariz', lt - .05, RY);
    }
  });

  // ---------- 4 · golpe de luz → el cerebro cruza las señales → ¡achú! ----------
  escena('cruce', {
    setup() { liso(0xfff1d6); Object.assign(this, cabeza());
      this.sol = sinSombra(sol([.98, 2.4, .2])); this.sol.scale.setScalar(.7);
      this.h = haz([.98, 2.4, .25], [.22, 1.5], .8);
      this.ch = chispa([-.13, 1.59, .6]);
      this.pica = [[.95, 1.02], [1.02, .82], [.8, .72]].map(([x, y], i) => { const s = PM.pz(F.estrella(5, .08, .035), 0xff6b5b, [x, y, .6], null, { tinta: .01, papel: false }); s.f = i; return s; });
      this.nube = sinSombra(PM.pz(F.nube(.3), 0xffffff, [.92, .86, .6], null, { tinta: .012, papel: .05 })); },
    update(lt, c) {
      const t = tw(lt), tg = c.w('golpe') - .15, tc = c.w('cruza') - .15, tcr = c.w('cree') - .1, tpi = c.w('pica') - .1, ta = c.w('¡achú!') - .05;
      this.g.rotation.z = Math.sin(t * 1.5) * .02; this.cb.rotation.z = Math.sin(t * 2) * .05;
      this.sol.rayos.rotation.z = t * .6; const kg = ease(cl((t - tg) / .25)); this.h.update(t, kg * (t < ta ? 1 : .4));
      this.brilloOjo.scale.setScalar(kg > .02 ? 1.2 + .4 * Math.sin(t * 10) : .001);
      // luz → nervio amarillo; en "cruza" salta la chispa al azul; luego la señal va hacia la nariz
      this.ojo.brilla(kg); this.ojo.pulso(t, kg, 1.3);
      const kc = cl((t - tc) / .3); this.ch.scale.setScalar(t > tc && t < ta ? pop(t, tc, .3) * (1 + .2 * Math.sin(t * 14)) : .001); this.ch.rotation.z = t * 4;
      this.nar.brilla(t > tc ? 1 : 0); this.nar.pulso(t, kc, -1.3);
      // la nariz "pica": estrellitas rojas; luego ¡achú! (aire que sale por la nariz + nube)
      this.pica.forEach(s => { s.scale.setScalar(t > tpi && t < ta ? pop(t, tpi + s.f * .08, .25) * (1 + .25 * Math.sin(t * 12 + s.f)) : .001); s.rotation.z = t * 3 + s.f; });
      const u = (t - ta) / .8; this.g.aire(t * 2.5, t > ta ? 1 : 0, -1);
      this.nube.scale.setScalar(t > ta ? Math.max(.001, (.4 + 1.1 * Math.sqrt(cl(u))) * (1 - Math.max(0, u - .7) / .3)) : .001);
      this.g.position.x = .2 + (t > ta && u < 1 ? Math.sin(t * 40) * .02 - .06 * Math.sin(cl(u * 2) * Math.PI) : 0);
      if (t > tg) c.ev('whoosh', tg, .5); if (t > tc) c.ev('ding', tc, .4); if (t > tpi) c.ev('pop', tpi, .4); if (t > ta) c.ev('pop', ta, .7);
      cam([.05, 1.45, 9.2], [.05, 1.4, 0], 34);
      const et = t < tc ? ['¡GOLPE DE LUZ!', '#ffb800', Math.max(0, tg)] : t < ta ? ['¡SE CRUZAN!', '#ff6b5b', tc] : ['¡ACHÚ!', '#2b7fe0', ta];
      if (t > tg) etiqueta(et[0], [0, 2.58, .9], lt - et[2], t < ta ? 42 : 56, et[1], true);
      rotulo(t < tcr ? 'El cerebro cruza' : 'Cree que te pica', t < tcr ? 'las señales' : 'la nariz… ¡achú!', lt - (t < tcr ? .05 : tcr), RY);
    }
  });

  // ---------- 5 · remate A o B: ¿estornudas cuando sales al sol? ----------
  escena('remate', {
    setup() { dia(); this.sol = sol([1.05, 2.75, -1.0]);
      this.p = PM.chibi([0, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, '¡SÍ, A MÍ!', 0x3d9bff, '#2b5fd6'], [1, 'NUNCA', 0xff6b5b, '#e0453a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('estornudas') - .2, tb = c.w('sol,') - .2, tsi = c.w('sí'), tno = c.w('no?');
      this.sol.rayos.rotation.z = t * .5; A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35) * (1 + .18 * Math.sin(cl((t - [tsi, tno][i]) / .3) * Math.PI))); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6); if (t > tsi) c.ev('ding', tsi, .4); if (t > tno) c.ev('ding', tno, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.0)))], [0, 1.15, 0], 34);
      rotulo('¿Estornudas cuando', 'sales al sol?', lt - .05, RY);
    }
  });
  P.cierre();
}
