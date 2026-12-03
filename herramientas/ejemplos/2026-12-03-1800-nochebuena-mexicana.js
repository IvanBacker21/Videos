// Short 3-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 5: la nochebuena es mexicana (y lo rojo no son pétalos).
// Euphorbia pulcherrima, originaria de México; los mexicas la llamaban cuetlaxóchitl; en otros países, poinsettia (por Joel R. Poinsett).
// Lo rojo son brácteas (hojas modificadas) que se pintan con noches largas; la flor de verdad son los ciatios amarillos del centro.
// Fuentes: Gaceta UNAM, UNAM Global, Gobierno de México (SADER/SNICS), México Desconocido.
// Pieza nueva: PM.nochebuena (brácteas con nervaduras, g.rojo(k), g.seca(k), g.centro con los botoncitos).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-03-1800-nochebuena-mexicana.json OUT ../ejemplos/2026-12-03-1800-nochebuena-mexicana.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, CIELO = 0xbfe3f5;
  const dia = () => { ambiente({ top: CIELO, bottom: CIELO, fog: CIELO, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama();
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const cuarto = () => { ambiente({ top: 0xf6d7b8, bottom: 0xf6d7b8, fog: 0xf6d7b8, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.cuarto();
    const sl = PM.serieLuces([0, 0, -2.5], { pts: [[-1.9, 2.42], [-1.0, 2.12], [-.2, 2.36], [.6, 2.1], [1.5, 2.38], [2.1, 2.2]] });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return sl; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };

  // ---------- 1 · gancho: el mundo gira, se detiene en México y brota una nochebuena gigante; luego minis en otros países ----------
  escena('gancho', {
    setup() { dia(); this.cp = PM.copos({ n: 12, z: 1.4, y1: 3.2 });
      this.T = PM.tierra([.3, 1.05, .3], .9);
      this.nb = PM.nochebuena([-.36 * .9, .32 * .9, .2], { maceta: false, s: .75 }, this.T.mapa);
      this.mx = PM.letrero([-.36 * .9, -.08, .25], 'MÉXICO', { w: .9, h: .3, hilos: false, color: 0xffffff, borde: 0x2ec4a6, tinta: '#1f8a6f' }, this.T.mapa);
      this.minis = [[.35, .12], [-.1, -.42], [.52, -.42], [.15, .5]].map(([x, y]) => PM.nochebuena([x * .9, y * .9, .15], { maceta: false, s: .28 }, this.T.mapa));
      this.p = PM.chibi([-.98, -.35, .7], { logo: true, boca: 'feliz', mira: 1, escala: .62 }); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('nació') - .1, tm = c.w('méxico') - .1, tmu = c.w('mundo') - .3;
      this.cp.update(t, 1); A.parpadea(this.p, t + 1.3, .3); respira(this.p, t, -.35);
      // gira rápido y frena justo en "México"
      const kg = ease(cl(t / Math.max(.5, tn))); this.T.mapa.rotation.z = (1 - kg) * 4.2; this.T.rotation.z = Math.sin(t * 1.5) * .03;
      this.nb.scale.setScalar(.75 * pop(t, tm - .15, .45)); this.nb.mece(t); this.nb.rotation.z = -this.T.mapa.rotation.z;
      this.mx.scale.setScalar(pop(t, tm, .35)); this.mx.rotation.z = -this.T.mapa.rotation.z;
      this.minis.forEach((m, i) => { m.scale.setScalar(.28 * pop(t, tmu + i * .12 + (t > tm ? 0 : 99), .3)); m.mece(t + i); m.rotation.z = -this.T.mapa.rotation.z; });
      // el chibi señala la Tierra y se sorprende
      const kb = ease(cl((t - tm) / .3)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 1.6, kb) + Math.sin(t * 5) * .04 * kb;
      this.p.boca(t > tm ? 'abierta' : 'abierta'); if (t < tm) habla(this.p, t); A.ladea(this.p, .15 * kb, 1);
      if (t > tm - .15) c.ev('pop', tm - .15, .5); if (t > 0) c.ev('whoosh', 0, .4);
      CAM(lt, .3);
      if (t > tm + .2) etiqueta('¡ES MEXICANA!', [0, 2.5, 1.2], lt - tm - .2, 50, '#ffffff', true);
      rotulo('Navidad Cósmica', 'episodio 5', lt - .05, RY);
    }
  });

  // ---------- 2 · cuetlaxóchitl (mexica con penacho) y poinsettia ----------
  escena('nombre', {
    setup() { dia(); this.cp = PM.copos({ n: 10, z: 1.4, y1: 3.2 });
      this.m = PM.chibi([-.85, -.35, .6], { boca: 'feliz', mira: 1, escala: .66, ropa: 0xf2e6c9, pantalon: 0xc98b4a, piel: 0xc98e64, tenis: 0x9a6a3a });
      // penacho sencillo de plumas de cartulina
      const pe = group([0, .3, -.06], this.m.head); [[-.26, .5, 0x2ec4a6], [-.13, .25, 0xffc83d], [0, 0, 0xff6b5b], [.13, -.25, 0xffc83d], [.26, -.5, 0x2ec4a6]].forEach(([x, r, col]) => {
        const f = group([x, 0, 0], pe); f.rotation.z = r * .6; PM.pz(F.elipse(.07, .22), col, [0, .2, 0], f, { tinta: .01, papel: .03 }); });
      PM.pz(F.rect(.56, .08, .02), 0xd9a441, [0, .02, .03], pe, { tinta: .01, papel: false });
      this.p = PM.chibi([.95, -.35, .6], { logo: true, boca: 'feliz', mira: -1, escala: .66 });
      this.nb = PM.nochebuena([.05, -.38, .4], { s: .82 });
      this.L1 = PM.letrero([-.45, 2.25, 1.0], 'CUETLAXÓCHITL', { w: 1.75, h: .42, hilos: false, color: 0xd9c19a, borde: 0x8a5a2b, tinta: '#5a3416' });
      this.L2 = PM.letrero([.5, 1.72, 1.05], 'POINSETTIA', { w: 1.45, h: .38, hilos: false, color: 0xffffff, borde: 0x3d9bff, tinta: '#2b5fd6' }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('cuetlax') - .15, tp = c.w('poinsettia') - .15, to = c.w('otros') - .1;
      this.cp.update(t, 1); A.parpadea(this.m, t + .4, .1); A.parpadea(this.p, t + 1.9, .7); respira(this.m, t, -.35); respira(this.p, t, -.35, 1);
      this.nb.mece(t);
      // el mexica presenta la flor (habla en "cuetlaxóchitl"); luego el protagonista dice "poinsettia"
      const k1 = ease(cl((t - tc + .2) / .3)); this.m.brazos[1].rotation.z = this.m.brazos[1].r0 + lerp(.15, 1.3, k1) * (t < to + .3 ? 1 : .6);
      if (t > tc - .4 && t < to) habla(this.m, t); this.m.boca(t > tc - .4 && t < to ? 'abierta' : 'feliz');
      const k2 = ease(cl((t - tp + .2) / .3)); this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.15, 1.3, k2);
      if (t > to) habla(this.p, t, 1); this.p.boca(t > to && t < tp + .9 ? 'abierta' : 'feliz'); A.ladea(this.p, t > tp ? .2 : 0, -1);
      this.L1.scale.setScalar(pop(t, tc, .35)); this.L1.rotation.z = Math.sin(t * 3) * .03;
      this.L2.scale.setScalar(pop(t, tp, .35)); this.L2.rotation.z = Math.sin(t * 3 + 1) * .03;
      if (t > tc) c.ev('pop', tc, .5); if (t > tp) c.ev('pop', tp, .5);
      CAM(lt, .3);
      rotulo(t < to ? 'Los mexicas la' : 'Afuera le dicen', t < to ? 'llamaban así' : 'poinsettia', t < to ? lt - .05 : lt - to, RY);
    }
  });

  // ---------- 3 · lo rojo no son pétalos: son hojas (nervaduras); se pintan cuando llegan las noches largas ----------
  escena('hojas', {
    setup() { dia();
      // la "noche" es una cartulina azul que baja como telón, con Luna y estrellitas
      this.N = group([0, 7, -1.2]); PM.pz(F.rect(7, 3.4, .02), 0x27306e, [0, 0, 0], this.N, { tinta: false, papel: false });
      this.lu = PM.luna([-1.0, 1.1, .1], .32, { cielo: 0x27306e }); this.N.add(this.lu); this.lu.position.set(1.12, .42, .1); this.lu.scale.setScalar(.8);
      this.es = [[.55, .95], [-1.1, .55], [-.6, 1.05], [1.25, -.3], [-1.3, -.4]].map(([x, y]) => PM.det(F.estrella(5, .07, .03), 0xfff2a8, [x, y, .05], this.N));
      this.nb = PM.nochebuena([0, -.12, .5], { s: 1.85 });
      this.fl = PM.flechaAire([-.95, 1.25, 1.1], null, .9); this.fl.color(0xffffff);
      this.tache = PM.marca([1.0, 2.2, 1.2], false, .9); },
    update(lt, c) {
      const t = tw(lt), tpe = c.w('pétalos') - .1, th = c.w('hojas') - .15, tpi = c.w('pintan') - .2, tno = c.w('noches') - .2, tla = c.w('largas') - .1;
      this.nb.mece(t);
      // rojo → (se "despinta" a verde) → baja la noche y se vuelve a pintar de rojo
      const kv = ease(cl((t - tpi) / .3)), kr = ease(cl((t - tno) / Math.max(.6, c.dur - tno - .5)));
      this.nb.rojo(t < tpi ? 1 : Math.max(1 - kv, kr));
      this.nb.nervios(t > th && t < tpi + .2 ? .5 + .5 * Math.sin(t * 10) : 0);
      this.N.position.y = lerp(7, 1.9, ease(cl((t - tno + .1) / .5)));
      this.es.forEach((s, i) => s.scale.setScalar(.8 + .3 * Math.sin(t * 4 + i * 1.7)));
      this.tache.scale.setScalar(t < th ? pop(t, tpe, .3) * .9 : .001);
      this.fl.scale.setScalar(t > th && t < tpi + .1 ? .9 * pop(t, th, .3) : .001); this.fl.rotation.z = -.5 + Math.sin(t * 6) * .06;
      if (t > tpe) c.ev('pop', tpe, .4); if (t > th) c.ev('ding', th, .4); if (t > tno) c.ev('whoosh', tno, .4);
      CAM(lt, .2);
      if (t > tpe - .3 && t < th) etiqueta('¿PÉTALOS?', [0, 2.45, 1.2], lt - tpe + .3, 52, '#ffffff', true);
      else if (t > th && t < tpi + .1) etiqueta('¡SON HOJAS!', [0, 2.45, 1.2], lt - th, 52, '#7be08a', true);
      else if (t > tla) etiqueta('NOCHES LARGAS', [0, 2.45, 1.2], lt - tla, 50, '#ffc83d', true);
      rotulo(t < tno ? 'Lo rojo son hojas,' : 'Se pintan con', t < tno ? 'no pétalos' : 'noches largas', t < tno ? lt - .05 : lt - tno, RY);
    }
  });

  // ---------- 4 · la flor de verdad: lupa sobre los botoncitos amarillos ----------
  escena('flor', {
    setup() { dia(); this.cp = PM.copos({ n: 8, z: .3, y1: 3.2 });
      this.nb = PM.nochebuena([-.42, -.4, .4], { s: .9 });
      this.p = PM.chibi([-1.16, -.35, .75], { logo: true, boca: 'feliz', mira: 1, escala: .5 });
      this.lu = PM.lupa([.66, 1.3, .9], .72, { fondo: 0xc9ecd0 });
      const d = this.lu.dentro; this.bot = [];
      for (const [x, y] of [[0, 0], [.22, .14], [-.22, .12], [.15, -.22], [-.18, -.2], [0, .28]]) { const b = group([x, y, 0], d);
        PM.pz(F.circ(.14), 0x7cc043, [0, 0, 0], b, { tinta: .014, papel: .03 }); PM.det(F.circ(.09), 0xffd23f, [0, .02, .016], b); PM.det(F.circ(.035), 0xff9f1c, [0, .03, .022], b); this.bot.push(b); }
      // rayitas de la lupa hacia el centro de la planta
      this.L = PM.letrero([.5, 2.3, 1.1], 'LA FLOR DE VERDAD', { w: 1.9, h: .4, hilos: false, color: 0xfff6e0, borde: 0xffc83d, tinta: '#b8692e' }); },
    update(lt, c) {
      const t = tw(lt), tf = c.w('flor') - .1, tv = c.w('verdad') - .15, tb = c.w('botoncito') - .1, ta = c.w('amarillo') - .1;
      this.cp.update(t, 1); this.nb.mece(t); A.parpadea(this.p, t + .8, .2); respira(this.p, t, -.35);
      this.lu.scale.setScalar(pop(t, tf - .2, .4)); this.lu.rotation.z = Math.sin(t * 2) * .04;
      this.bot.forEach((b, i) => b.scale.setScalar(t > ta ? 1 + .12 * Math.max(0, Math.sin(t * 8 - i)) : 1));
      this.nb.centro.scale.setScalar(t > tb ? 1 + .25 * Math.max(0, Math.sin(t * 8)) : 1);
      this.L.scale.setScalar(pop(t, tv, .35)); this.L.rotation.z = Math.sin(t * 3) * .03;
      const kb = ease(cl((t - tb) / .3)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.15, 1.4, kb);
      this.p.boca(t > tb ? 'abierta' : 'abierta'); if (t < tb) habla(this.p, t); A.ladea(this.p, .2 * kb, 1);
      if (t > tf - .2) c.ev('whoosh', tf - .2, .4); if (t > tv) c.ev('pop', tv, .5); if (t > ta) c.ev('ding', ta, .4);
      CAM(lt, .2);
      rotulo('La flor de verdad:', 'el botoncito amarillo', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿llega viva a enero o se te seca? ----------
  escena('remate', {
    setup() { this.sl = cuarto();
      this.p = PM.chibi([0, -.38, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'VIVA', 'EN ENERO', 0x2ec4a6, '#1f8a6f'], [1, 'SE', 'SECÓ', 0xb8692e, '#8a4a1e']].map(([i, a, b, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = group([0, 1.2, .02], h); h.L = L;
        PM.letrero([0, .21, 0], a, { w: 1.2, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        PM.letrero([0, -.19, -.01], b, { w: 1.2, h: .42, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, L);
        h.nb = PM.nochebuena([0, .5, .03], { maceta: true, s: .36 }, L); if (i === 1) h.nb.seca(1);
        return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('viva') - .25, tb = c.w('seca') - .2;
      A.parpadea(this.p, t + 1.1, .4); respira(this.p, t, -.38); this.sl.update(t, 1);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02;
        h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; if (i === 0) h.nb.mece(t); });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .5 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Tu nochebuena…', 'llega viva a enero?', lt - .05, RY);
    }
  });
  P.cierre();
}
