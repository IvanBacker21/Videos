// Short 20-dic 18:00 (~26 s) · CARTULINA CHIBI · Navidad Cósmica ep. 22: ¿Cómo reparte Santa todos los regalos en una sola noche?
// Juego científico: volando hacia el oeste y aprovechando las zonas horarias, la noche de Navidad le dura unas treinta y una horas; aun así
// iría a cientos o miles de km por segundo (miles de veces la velocidad del sonido) y la fricción con el aire lo calentaría como un meteoro.
// Fuentes: NPR (The physics behind Santa Claus, 2022), Big Think (The physics of Santa Claus), Time (Scientific explanation of Santa).
// Piezas nuevas: PM.trineo (trineo con renos, velocidad y calor), PM.tierraNoche (Tierra desde el polo con su mitad de noche), PM.gorroSanta.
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
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x5b8cff;

  const prota = (pos, es = .55, o = {}) => { const p = PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o }); p.gs = PM.gorroSanta([0, 0, .06], {}, p.head); return p; };
  const cielo = () => { ambiente({ top: 0x232a63, bottom: 0x232a63, fog: 0x232a63, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const es = PM.espacio(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return es; };
  const montana = (x0, y0, s = 1) => { const g = group([x0, y0, .1]); g.scale.setScalar(s); const cols = [RO, VE, AZ, AM, 0xb57bff, 0xff8fb1];
    const filas = [[-.66, -.22, .22, .66], [-.44, 0, .44], [-.22, .22], [0]]; let k = 0;
    filas.forEach((f, j) => f.forEach(x => { const w = .4 - j * .02, h = .38 - j * .03; const c = PM.caja([x, .2 + j * .39, -.01 * j], w, h, cols[k++ % 6], g, { color2: j % 2 ? 0xffffff : AM });
      PM.det(F.circ(.05), 0xffffff, [0, h / 2 + .02, .03], c); })); return g; };

  // ---------- 1 · gancho: montaña de regalos y una sola noche ----------
  escena('gancho', {
    setup() { this.es = cielo(); this.cp = PM.copos({ n: 14, x0: -1.5, x1: 1.5, y0: .0, y1: 2.9 });
      this.m = montana(.62, -.02, 1.05);
      this.p = prota([-.62, .02, .45], .62);
      this.q = [[-1.18, 1.75, .9, -.25], [-.02, 1.85, .9, .2]].map(([x, y, z, r]) => { const g = PM.pregunta([x, y, z], .7, AM); g.rotation.z = r; g.r0 = r; return g; });
      this.L = cartel([.55, 2.42, .95], 'UNA NOCHE', AZ, '#1d3fa0', 1.2, .36); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tr = c.w('regalos') - .2, tn = c.w('noche') - .2;
      this.es.update(t); this.cp.update(t);
      this.m.scale.setScalar(1.05 + .04 * Math.max(0, Math.sin(cl((t - tr) / .45) * Math.PI))); if (t > tr) c.ev('ding', tr, .35);
      this.q.forEach((g, i) => { g.scale.setScalar(.7 * pop(t, tr + .15 + i * .12)); g.rotation.z = g.r0 + Math.sin(t * 3 + i) * .08; if (t > tr + .15 + i * .12) c.ev('pop', tr + .15 + i * .12, .3); });
      this.L.scale.setScalar(pop(t, tn)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tn) c.ev('pop', tn, .45);
      A.parpadea(p, t, .9); respira(p, t, .02); habla(p, t); p.gs.punta.rotation.z = Math.sin(t * 3) * .1;
      A.preocupa(p, t > tr ? .7 : .25); p.boca(t > tn + .3 ? 'apretada' : 'abierta'); A.ladea(p, .12 + .05 * Math.sin(t * 2), 1);
      const b0 = p.brazos[0], b1 = p.brazos[1];   // se rasca la cabeza con la mano derecha
      b0.rotation.z = b0.r0 - .25 - Math.sin(t * 3) * .04; b1.rotation.z = b1.r0 + 2.5 + Math.sin(t * 14) * .12;
      cam([0, 1.2, lerp(10.6, 10.1, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('Navidad Cósmica', 'episodio 22', lt - .05, RY);
    }
  });

  // ---------- 2 · husos: persiguiendo la noche hacia el oeste, la noche le dura más de treinta horas ----------
  escena('husos', {
    setup() { this.es = cielo(); this.T = PM.tierraNoche([-.05, 1.3, .2], .76, { ladoSol: 1 });
      this.sol = PM.astro([1.08, 2.3, .1], .2, 0xffd34d, { rayos: true, cara: true }); this.sol.cara('feliz');
      this.tr = PM.trineo([-1.0, 1.3, .5], { s: .3, renos: 2 }); this.tr.rotation.z = Math.PI / 2;
      this.re = PM.cronometro([1.0, .95, .6], { r: .3, color: VE });
      this.L = cartel([.98, .4, .9], '+30 HORAS', VE, '#0d6b58', .92, .34);
      this.Lo = cartel([-.1, 2.42, .9], 'AL OESTE', AZ, '#1d3fa0', 1.15, .32); },
    update(lt, c) {
      const t = tw(lt), to = c.w('oeste') - .2, tn = c.w('noche') - .15, th = c.w('treinta') - .15;
      this.es.update(t); this.T.update(t, .55); this.sol.rayos.rotation.z = t * .4; A.parpadea(this.sol, t, .4);
      const kv = ease(cl((t - to + .3) / .6)), a = Math.sin(t * 1.4) * .22 * kv, d = .76 + .26, [x, y] = [-Math.cos(a) * d, Math.sin(a) * d];
      this.tr.position.set(-.05 + x, 1.3 + y, .5); this.tr.rotation.z = Math.PI / 2 + a; this.tr.update(t, .35 + .4 * kv);
      this.Lo.scale.setScalar(pop(t, to)); this.Lo.rotation.z = Math.sin(t * 2.4) * .03; if (t > to) c.ev('whoosh', to, .4);
      this.T.scale.setScalar(1 + .03 * Math.max(0, Math.sin(cl((t - tn) / .45) * Math.PI)));
      this.re.update(t, t > th ? 2.4 : .6); this.re.clic(Math.max(0, Math.sin(cl((t - th) / .3) * Math.PI)));
      this.L.scale.setScalar(pop(t, th)); this.L.rotation.z = Math.sin(t * 2.4 + 1) * .03; if (t > th) c.ev('ding', th, .45);
      cam([0, 1.2, lerp(10.5, 10.1, ease(cl(lt / 5)))], [0, 1.17, 0], 34);
      rotulo('Persigue la noche', 'hacia el oeste', lt - .05, RY);
    }
  });

  // ---------- 3 · velocidad: deja atrás al avión y al sonido ----------
  escena('velocidad', {
    setup() { this.es = cielo();
      this.tr = PM.trineo([-.62, 1.15, .4], { s: .62, renos: 2 }); this.p = prota([0, 0, 0], .42); this.tr.asiento.add(this.p); this.p.position.set(0, -.08, 0);
      this.av = PM.avion([.4, 2.0, .3], .55);
      this.on = PM.ondas([.6, .45, .3], -1, 0xffffff); this.Ls = cartel([.95, .05, .8], 'SONIDO', 0x8a93a3, '#3d4452', .7, .26);
      this.L = cartel([0, 2.45, .95], '¡MILES DE VECES!', RO, '#a3172a', 1.55, .38); },
    update(lt, c) {
      const t = tw(lt), p = this.p, tm = c.w('miles') - .2, tr = c.w('rápido') - .25, ts = c.w('sonido') - .2;
      this.es.update(t); this.es.estrellas.forEach((s, i) => { s.position.x = ((s.position.x + 3.5 - .02 * ease(cl((t - tr) / .4)) * (1 + i % 3)) % 7 + 7) % 7 - 3.5; });
      const kv = ease(cl((t - tr) / .5)); this.tr.update(t, .3 + .7 * kv); this.tr.position.y = 1.15 + Math.sin(t * 5) * .03;
      this.tr.renos.forEach(r => r.boca(t > tr + .1 ? 'abierta' : 'feliz'));
      this.av.position.x = .4 - 3.2 * ease(cl((t - tr) / 1.6)); this.av.position.y = 2.0 + Math.sin(t * 4) * .03;
      const kx = ease(cl((t - ts + .3) / 1.4)); this.on.position.x = .6 - 2.6 * kx; this.on.update(t, 1); this.Ls.position.x = .95 - 2.6 * kx;
      this.Ls.scale.setScalar(pop(t, ts - .1)); if (t > ts - .1) c.ev('pop', ts - .1, .35);
      this.L.scale.setScalar(pop(t, tm)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tm) c.ev('pop', tm, .45); if (t > tr) c.ev('whoosh', tr, .5);
      A.parpadea(p, t, .5); habla(p, t); A.preocupa(p, t > tr ? .8 : .3); p.boca(t > tr ? 'abierta' : 'feliz'); p.gs.punta.rotation.z = -.3 - .25 * kv + Math.sin(t * 9) * .08 * kv;
      const b0 = p.brazos[0], b1 = p.brazos[1]; b0.rotation.z = b0.r0 - .6 - kv * .6; b1.rotation.z = b1.r0 + .6 + kv * .6;
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('Más rápido que el sonido', 'miles de veces', lt - .05, RY);
    }
  });

  // ---------- 4 · fugaz: con tanto roce brillaría como estrella fugaz ----------
  escena('fugaz', {
    setup() { ambiente({ top: 0x27306e, bottom: 0x27306e, fog: 0x27306e, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
      this.nc = PM.nocheCalle(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 });
      this.tr = PM.trineo([-.55, 2.05, .2], { s: .46, renos: 2 }); this.tr.rotation.z = -.12;
      this.n = PM.chibi([.72, .02, .6], { boca: 'abierta', mira: -1, escala: .5, ropa: 0xff8fb1, pelo: 'cola' });
      this.pi = PM.pinoNavidad([-.75, .0, .3], { s: .62 });
      this.L = cartel([-.05, 1.42, .95], '¡ESTRELLA FUGAZ!', AM, '#8a5a00', 1.5, .36); },
    update(lt, c) {
      const t = tw(lt), n = this.n, tr = c.w('roce') - .2, tb = c.w('brillaría') - .2, tf = c.w('fugaz') - .2;
      this.nc.update(t); this.pi.update(t);
      const kc = ease(cl((t - tr) / .8)); this.tr.calor(kc); this.tr.titila(t); this.tr.update(t, 1);
      this.tr.position.x = -.55 + .45 * ease(cl(lt / 3.6)); this.tr.position.y = 2.05 - .12 * ease(cl(lt / 3.6));
      this.tr.renos.forEach(r => r.boca(kc > .3 ? 'abierta' : 'feliz'));
      if (t > tr) c.ev('whoosh', tr, .5); if (t > tb) c.ev('ding', tb, .45);
      this.L.scale.setScalar(pop(t, tf)); this.L.rotation.z = Math.sin(t * 2.4) * .03; if (t > tf) c.ev('pop', tf, .45);
      A.parpadea(n, t, .7); respira(n, t, .02, 1); n.boca(t > tb ? 'feliz' : 'abierta'); A.ladea(n, .12 + .04 * Math.sin(t * 2), -1);
      const kd = ease(cl((t - tf) / .35)), b0 = n.brazos[0], b1 = n.brazos[1];   // junta las manos para pedir un deseo
      b0.rotation.z = b0.r0 - lerp(.25, 1.35, kd) - Math.sin(t * 3) * .03; b1.rotation.z = b1.r0 + lerp(.25, 1.35, kd) + Math.sin(t * 3) * .03;
      cam([0, 1.2, lerp(10.4, 10.05, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
      rotulo('Como estrella fugaz', 'por el roce con el aire', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿regalos a las doce o en la mañana? ----------
  escena('remate', {
    setup() { this.es = cielo(); this.cp = PM.copos({ n: 10, x0: -1.5, x1: 1.5, y0: .0, y1: 2.9 });
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'A LAS\nDOCE', AZ, '#1d3fa0'], [1, 'EN LA\nMAÑANA', AM, '#8a5a00']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.15, h: .72, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('doce') - .2, tb = c.w('mañana') - .2;
      this.es.update(t); this.cp.update(t);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02; this.p.gs.punta.rotation.z = Math.sin(t * 3) * .1;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿A las doce o mañana?', 'tus regalos', lt - .05, RY);
    }
  });
  P.cierre();
}
