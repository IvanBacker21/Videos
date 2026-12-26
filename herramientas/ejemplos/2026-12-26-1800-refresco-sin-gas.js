// Short 26-dic 18:00 (~25 s) · CARTULINA CHIBI · ¿Apachurrar la botella de refresco evita que se le vaya el gas?
// Mito: al apretarla queda menos aire, pero el dióxido de carbono sale del refresco hasta volver a llenar y presurizar ese hueco, y la botella
// se reinfla: ese gas ya no está en el refresco. Lo que sí sirve: cerrarla bien y guardarla fría (un líquido frío retiene más gas, ley de Henry).
// Fuentes: Chowhound, McGill Office for Science and Society, Mental Floss.
// Pieza nueva: PM.botellaPET (botella de plástico de dos litros que se apachurra, burbujas que suben, tapa que gira, manitas y carita).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-26-1800-refresco-sin-gas.json OUT ../ejemplos/2026-12-26-1800-refresco-sin-gas.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;
  const prota = (pos, es = .66, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const cocina = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  // brazos del chibi hacia las manitas de una botella que sostiene enfrente (botella centrada en el chibi)
  const sostiene = (p, b, t) => { const es = p.es, xm = b.manos[1].position.x / es; const s = Math.max(-.9, Math.min(.9, (xm - .25) / .5));
    const th = Math.asin(s); p.brazos[1].rotation.z = th + Math.sin(t * 3) * .02; p.brazos[0].rotation.z = -th - Math.sin(t * 3) * .02; };

  // ---------- 1 · gancho: apachurra la botella, la tapa… y cara de orgullo ----------
  escena('gancho', {
    setup() { cocina();
      this.pv = PM.pavo([-.98, .95, -1.05], { s: .55 });
      this.p = prota([-.2, .02, .4], .7);
      this.b = PM.botellaPET([-.2, .1, .75], { h: .74 });
      this.L = cartel([.55, 2.3, 1.0], '¿SIRVE?', AM, '#8a5a00', 1.0, .38);
      this.q = PM.pregunta([1.0, 1.55, .9], .55); },
    update(lt, c) {
      const t = tw(lt), p = this.p, b = this.b, tr = c.w('refresco') - .1, tg = c.w('gas?') - .1;
      this.pv.update?.(t); this.pv.vapor?.(t, .6);
      const ka = ease(cl((t - .3) / .6)); b.apachurra(ka); b.manitas(1);
      if (t > .3) c.ev('crack', .3, .35);
      b.gira(t, t > tr && t < tg ? 1 - ease(cl((t - tg + .5) / .5)) : 0); if (t > tr) c.ev('click', tr, .2);
      b.gas(t, 1); b.sube(t, 0); b.cara(t > tg ? 'feliz' : ka > .3 ? 'abierta' : 'feliz'); A.parpadea(b, t, 1.9); A.preocupa(b, ka > .3 && t < tg ? .6 : 0);
      sostiene(p, b, t);
      A.parpadea(p, t, .9); respira(p, t); habla(p, t);
      p.boca(t > tg ? 'feliz' : t > .3 && t < 1.2 ? 'apretada' : 'abierta'); A.preocupa(p, t > .3 && t < 1.2 ? .4 : 0); A.ladea(p, t > tg ? .35 : 0, -1);
      this.L.scale.setScalar(pop(t, tg)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tg) c.ev('pop', tg, .3);
      this.q.scale.setScalar(.55 * pop(t, tg + .15)); this.q.rotation.z = Math.sin(t * 3) * .12;
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('¿Apachurras la botella?', 'para que no se le vaya el gas', lt - .05, RY);
    }
  });

  // ---------- 2 · botella: el gas sale del refresco y la vuelve a inflar ----------
  escena('botella', {
    setup() { cocina();
      this.p = prota([-.8, .02, -.1], .74);
      this.m = PM.mesaCena([0, .02, .3], { w: 2.8, alto: .44 });
      this.b = PM.botellaPET([.3, .46, .55], { h: 1.3, apachurrada: 1 });
      this.L = cartel([-.6, 2.3, 1.0], 'NO SIRVE', RO, '#b3261e', 1.1, .38);
      this.x = PM.marca([.2, 2.3, 1.05], false, .55); },
    update(lt, c) {
      const t = tw(lt), p = this.p, b = this.b, tg = c.w('gas') - .1, ts = c.w('sale') - .1, ti = c.w('inflar') - .1, tb = c.w('botella.') + .1;
      const ki = ease(cl((t - ts) / (tb - ts)));
      b.apachurra(1 - ki); b.sube(t, cl((t - tg) / .4)); b.gas(t, 1 - ki * .45);
      b.position.x = .3 + (t > tb && t < tb + .3 ? Math.sin((t - tb) * 40) * .015 : 0); b.scale.setScalar(1 + (t > tb && t < tb + .35 ? Math.sin((t - tb) / .35 * Math.PI) * .05 : 0));
      if (t > tb) c.ev('pop', tb, .3); if (t > ts) c.ev('whoosh', ts, .4);
      b.cara(t > ti ? 'abierta' : 'triste'); A.parpadea(b, t, 1.3); A.preocupa(b, .5);
      this.L.scale.setScalar(pop(t, -.05)); this.L.rotation.z = Math.sin(t * 2.4) * .04; this.x.scale.setScalar(.55 * pop(t, .15)); if (t > .15) c.ev('impact', .15, .35);
      const [b0, b1] = p.brazos; b0.rotation.z = b0.r0 - .2; b1.rotation.z = b1.r0 + (t > ti ? 1.0 + Math.sin(t * 6) * .08 : .3);
      A.parpadea(p, t, .5); respira(p, t, .02, 1); habla(p, t, 1);
      p.boca(t > ti ? 'abierta' : 'feliz'); A.preocupa(p, t > ti ? .5 : .2); A.ladea(p, t > ts ? .3 : 0, 1);
      cam([0, 1.2, lerp(10.3, 9.9, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Se vuelve a inflar', 'el gas sale del refresco', lt - .05, RY);
    }
  });

  // ---------- 3 · perdido: rayos X, cada burbuja que sube es gas que ya no está en el refresco ----------
  escena('perdido', {
    setup() { cocina();
      const pa = this.pa = group([0, 1.15, .2]);
      PM.pz(F.rect(2.3, 2.5, .1), 0x1d2a52, [0, 0, 0], pa, { tinta: .02, papel: .05 }); PM.det(F.rect(2.14, 2.34, .08), 0x24346a, [0, 0, .02], pa);
      this.Lr = cartel([-.62, 2.12, .5], 'RAYOS X', AZ, '#1f3f9e', .8, .26);
      this.b = PM.botellaPET([0, .1, .5], { h: 1.75, apachurrada: .5 });
      this.fl = [-1, 1].map(sx => { const f = PM.flechaAire([sx * .62, 1.3, .7], null, 1.1); f.rotation.z = Math.PI / 2; f.color(0x8fd3ff); f.sx = sx; return f; });
      this.L = cartel([.48, 2.12, 1.0], 'GAS PERDIDO', RO, '#b3261e', 1.0, .32); },
    update(lt, c) {
      const t = tw(lt), b = this.b, ti = c.w('infla,') - .15, tg = c.w('gas') - .1, tp = c.w('perdió.') - .15;
      b.apachurra(.5 * (1 - ease(cl((t - ti) / .6)))); b.sube(t, 1); b.gas(t, Math.max(.12, 1 - cl(t / 3.2) * .88));
      b.cara(t > tp ? 'triste' : 'abierta'); A.parpadea(b, t, .7); A.preocupa(b, t > tg ? .8 : .3);
      b.head.rotation.z = Math.sin(t * 2) * .04;
      this.fl.forEach((f, i) => { const u = (t * .9 + i * .5) % 1; f.position.y = 1.15 + u * .5; f.scale.setScalar(Math.max(.001, 1.1 * Math.sin(u * Math.PI) * pop(t, tg - .2))); });
      if (t > ti) c.ev('whoosh', ti, .35);
      this.Lr.scale.setScalar(pop(t, -.1));
      this.L.scale.setScalar(pop(t, tp)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tp) c.ev('impact', tp, .35);
      cam([0, 1.2, lerp(10.2, 9.9, ease(cl(lt / 3.5)))], [0, 1.15, 0], 34);
      rotulo('Ese gas ya no regresa', 'tu refresco lo perdió', lt - .05, RY);
    }
  });

  // ---------- 4 · refri: ciérrala bien y al refri; frío guarda más gas ----------
  escena('refri', {
    setup() { cocina();
      this.r = PM.refri([.78, .02, -.25], { w: 1.0, h: 2.3 });
      this.p = prota([-.55, .02, .4], .66);
      this.b = PM.botellaPET([-.55, .12, .75], { h: .6 });
      this.cp = PM.copos({ n: 6, x0: .3, x1: 1.25, y0: .6, y1: 2.2, z: .9 });
      this.L = cartel([-.45, 2.3, 1.0], 'MÁS GAS', VE, '#0d6b58', .95, .36);
      this.ok = PM.marca([.18, 2.3, 1.05], true, .5); },
    update(lt, c) {
      const t = tw(lt), p = this.p, b = this.b, r = this.r, tc = c.w('ciérrala') - .1, tr = c.w('refri;') - .25, tf = c.w('frío,') - .1, tg = c.w('gas.') - .15;
      r.abre(ease(cl((t - tr + .3) / .4))); r.frio(t, 0); if (t > tr - .3) c.ev('click', tr - .3, .2);
      const kv = ease(cl((t - tr) / .55));                               // vuela al refri (repisa de abajo)
      b.position.set(lerp(-.55, .78, kv), lerp(.12, .56, kv) + Math.sin(kv * Math.PI) * .45, .75); b.scale.setScalar(lerp(1, .82, kv)); b.rotation.z = -Math.sin(kv * Math.PI) * .5;
      if (t > tr) c.ev('whoosh', tr, .4);
      b.gira(t, t > tc && t < tr ? 1 : 0); b.manitas(t < tr ? 1 : 0); b.gas(t, 1); b.sube(t, 0); if (t > tc) c.ev('click', tc, .2);
      b.cara(t > tf ? 'feliz' : 'feliz'); A.parpadea(b, t, 1.2); A.preocupa(b, 0);
      if (t < tr) sostiene(p, b, t); else { const [b0, b1] = p.brazos; const k = ease(cl((t - tr) / .3)); b0.rotation.z = lerp(b0.rotation.z, b0.r0 - .2, k); b1.rotation.z = lerp(b1.rotation.z, b1.r0 + 1.5 + Math.sin(t * 6) * .08, k); }
      A.parpadea(p, t, .3); respira(p, t, .02, 2); habla(p, t, 2); p.boca(t > tf ? 'abierta' : 'feliz'); A.ladea(p, t > tr ? .25 : 0, 1);
      this.cp.update(t, t > tf ? 1 : 0);
      this.L.scale.setScalar(pop(t, tg)); this.L.rotation.z = Math.sin(t * 2.4) * .04; this.ok.scale.setScalar(.5 * pop(t, tg + .15)); if (t > tg) c.ev('ding', tg, .35);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Ciérrala y al refri', 'frío guarda más gas', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿el refresco bien frío o al tiempo? ----------
  escena('remate', {
    setup() { cocina();
      this.p = prota([-.05, .02, .4], .72);
      this.b = PM.botellaPET([1.02, .02, .3], { h: .7 });
      this.ls = [[0, 'BIEN\nFRÍO', AZ, '#1f3f9e'], [1, 'AL\nTIEMPO', AM, '#8a5a00']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.05, h: .55, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('bien') - .2, tb = c.w('al') - .2;
      this.b.gas(t, 1); this.b.rotation.z = Math.sin(t * 2) * .05; this.b.cara(t > tb ? 'abierta' : 'feliz'); A.parpadea(this.b, t, .6);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .5 ? 'apretada' : 'abierta'); if (t < tb + .4) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Cómo te gusta a ti?', 'bien frío o al tiempo', lt - .05, RY);
    }
  });
  P.cierre();
}
