// Short 13-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 15: ¿dar regalos te hace más feliz que recibirlos?
// Dunn, Aknin y Norton (Science 2008): quienes gastaron dinero en otros acabaron el día más felices, sin importar la cantidad.
// Aknin, Hamlin y Dunn (PLoS ONE 2012): bebés de menos de dos años sonríen más al regalar galletitas a un títere que al recibirlas.
// Pieza nueva: PM.medidorFelicidad (tira de cartulina con caritas y barra que sube).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-13-1800-dar-regalos.json OUT ../ejemplos/2026-12-13-1800-dar-regalos.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xf6d7b8;
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const brazo = (p, i, v, t, f = 0) => { const b = p.brazos[i]; b.rotation.z = b.r0 + (i ? 1 : -1) * v + Math.sin(t * 4 + i + f) * .04; };
  const enMano = (p, i) => group([0, -.5, .1], p.brazos[i]);
  const derecho = (h, p, i) => { h.rotation.z = -p.brazos[i].rotation.z; };

  // ---- escenario: sala navideña de noche (ventana con nieve y árbol) ----
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, ventana: [-.95, 1.8], cuadro: [6, 1.7, -2.6] });
    PM.det(F.poly([[-.55, -.525], [.55, -.525], [.55, -.27], [.3, -.2], [.02, -.3], [-.28, -.18], [-.55, -.26]]), 0xffffff, [0, 0, .025], c.ventana);
    const cp = PM.copos({ n: 7, x0: -1.4, x1: -.5, y0: 1.35, y1: 2.25, z: -2.46 });
    c.ventana.abre(1); const pi = o.arbol !== false ? PM.pinoNavidad([1.3, 0, -2.2], { s: 1.05 }) : null;
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t) { c.update(t); cp.update(t, 1); pi?.update(t); } }; };
  // regalo de cartulina: caja con listón y moño de dos lazos
  const regalo = (pos, col, parent, s = 1, cinta = 0xffd23d) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.caja([0, 0, 0], .42, .34, col, g, { color2: cinta });
    for (const sx of [-1, 1]) PM.pz(F.elipse(.09, .06), cinta, [sx * .08, .21, .02], g, { tinta: .01, papel: .03 }).rotation.z = sx * .4;
    PM.det(F.circ(.04), cinta, [0, .2, .04], g); return g; };
  // sobre blanco con billetes de papel que salen en abanico: g.saca(k 0..1)
  const sobre = (pos, parent, s = 1) => { const g = group(pos, parent); g.scale.setScalar(s);
    const bs = [0, 1, 2].map(i => { const b = group([0, 0, -.02 + i * .005], g); PM.pz(F.rect(.36, .18, .02), 0x7fcf7a, [0, 0, 0], b, { tinta: .01, papel: .03 });
      PM.det(F.circ(.05), 0x4f9e4b, [0, 0, .012], b); PM.det(F.rect(.3, .12, .01), 0x9fe09a, [0, 0, .006], b); b.i = i; return b; });
    PM.pz(F.rect(.46, .3, .03), 0xffffff, [0, -.05, .01], g, { tinta: .012, papel: .04 });
    PM.det(F.poly([[-.22, .09], [.22, .09], [0, -.06]]), 0xe9e1d2, [0, 0, .03], g);
    g.saca = k => bs.forEach(b => { const a = (b.i - 1) * .35 * k; b.position.set((b.i - 1) * .1 * k, .02 + .17 * k, -.02 + b.i * .005); b.rotation.z = a; b.visible = k > .02; });
    g.saca(0); return g; };
  // galleta con chispas
  const galleta = (pos, parent, s = 1) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.circ(.12), 0xd9a05b, [0, 0, 0], g, { tinta: .01, papel: .04 });
    for (const [x, y] of [[-.05, .04], [.04, .06], [.05, -.04], [-.03, -.05], [0, 0]]) PM.det(F.circ(.018), 0x5a3418, [x, y, .012], g); return g; };
  // estrellitas de alegría alrededor de una cabeza
  const brillos = (parent, y = .3) => { const g = group([0, y, .06], parent);
    g.es = [0, 1, 2, 3].map(i => PM.det(F.estrella(4, .1, .035), i % 2 ? 0xffd23d : 0xffffff, [Math.cos(i * 1.57 + .5) * .55, Math.sin(i * 1.57 + .5) * .45, 0], g));
    g.update = (t, k) => g.es.forEach((e, i) => { e.visible = k > .02; e.scale.setScalar(Math.max(.001, k * (.6 + .5 * Math.abs(Math.sin(t * 5 + i * 1.3))))); e.rotation.z = t * 2 + i; });
    g.update(0, 0); return g; };
  const OTRO = { ropa: 0xff8a3d, pelo: 'cola', colPelo: 0x6a3a1a, boca: 'feliz' }, AMIGA = { ropa: 0xb07cff, colPelo: 0x1f1a14, boca: 'feliz' };

  // ---------- 1 · gancho: un regalo en cada mano, suben y bajan como balanza ----------
  escena('gancho', {
    setup() { this.s = sala(); this.p = PM.chibi([0, .02, .55], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.h = [0, 1].map(i => { const h = enMano(this.p, i); h.r = regalo([0, -.1, .02], i ? 0x3d9bff : 0xe8283c, h, 1.15, i ? 0xffffff : 0xffd23d); return h; }); },
    update(lt, c) {
      const t = tw(lt), tre = c.w('regalos') - .1, tfe = c.w('feliz') - .15, tri = c.w('recibirlos?') - .1;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + 1.3, .3);
      const sube = ease(cl((t - .05) / .4)), osc = Math.sin(t * 4.2) * .4 * sube;
      brazo(this.p, 0, .25 + .95 * sube + osc, t); brazo(this.p, 1, .25 + .95 * sube - osc, t, 1);
      this.h.forEach((h, i) => { derecho(h, this.p, i); h.r.scale.setScalar(1.15 * pop(t, .05 + i * .12, .35)); });
      A.ladea(this.p, .25 * Math.sin(t * 2.1) * sube, 1); this.p.boca(t > tri ? 'abierta' : 'feliz'); habla(this.p, t);
      if (t > .05) c.ev('pop', .05, .4); if (t > tre) c.ev('whoosh', tre, .4); if (t > tfe) c.ev('ding', tfe, .5);
      CAM(lt, .4);
      if (t > tfe) etiqueta('¿DAR O RECIBIR?', [0, 2.45, 1.2], lt - tfe, 50, '#ffffff', true);
      rotulo('Navidad Cósmica', 'episodio 15', lt - .05, RY);
    }
  });

  // ---------- 2 · experimento: dinero para sí mismo o regalo para alguien más ----------
  escena('experimento', {
    setup() { this.s = sala({ arbol: false });
      this.a = PM.chibi([-.85, .02, .55], { ...OTRO, escala: .6 });
      this.p = PM.chibi([.25, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .6 });
      this.f = PM.chibi([1.15, .02, .45], { ...AMIGA, escala: .56, mira: -1 });
      this.so = [this.a, this.p].map(q => { const h = enMano(q, 1); h.s = sobre([.05, -.05, .03], h, .9); return h; });
      this.ra = enMano(this.a, 0); this.ra.r = regalo([0, -.05, .03], 0xffc83d, this.ra, .95, 0xe8283c);
      this.rp = enMano(this.p, 1); this.rp.r = regalo([.1, -.05, .05], 0x2ec4a6, this.rp, .95, 0xffffff); },
    update(lt, c) {
      const t = tw(lt), tex = c.w('experimento,') - .1, tdi = c.w('dinero') - .15, tmi = c.w('mismos') - .2, tot = c.w('otros') - .15, tal = c.w('alguien') - .15;
      this.s.update(t); [this.a, this.p, this.f].forEach((q, i) => { respira(q, t, .02, i); A.parpadea(q, t + i * 1.1, .3 + i * .5); });
      const ks = ease(cl((t - tex) / .35)), kb = ease(cl((t - tdi) / .4));
      // los dos levantan su sobre y salen los billetes
      [this.a, this.p].forEach((q, i) => { const fuera = i ? ease(cl((t - tot) / .3)) : 0;
        brazo(q, 1, .2 + .9 * ks * (1 - fuera), t, i); derecho(this.so[i], q, 1);
        this.so[i].s.scale.setScalar(.9 * pop(t, tex + i * .1, .35) * (1 - fuera) + .001); this.so[i].s.saca(kb); q.boca(t > tdi && t < tdi + .6 ? 'abierta' : 'feliz'); });
      // el de la izquierda se compra algo para él y lo abraza
      const km = pop(t, tmi, .35); brazo(this.a, 0, t > tmi ? .7 + .05 * Math.sin(t * 6) : .2, t, 2); derecho(this.ra, this.a, 0); this.ra.r.scale.setScalar(.95 * km);
      // el protagonista le da un regalo a su amiga
      const kp = pop(t, tot, .35), da = ease(cl((t - tal) / .5));
      brazo(this.p, 1, t > tot ? lerp(.9, 1.45, da) : .2 + .9 * ks, t); derecho(this.rp, this.p, 1); this.rp.r.scale.setScalar(.95 * kp);
      this.p.position.x = .25 + .15 * da; brazo(this.f, 0, .2 + 1.1 * da, t, 3);
      this.f.boca(da > .6 ? 'abierta' : 'feliz'); A.ladea(this.f, .3 * da, -1); this.p.boca(da > .6 ? 'abierta' : 'feliz');
      if (t < tex) habla(this.p, t);
      if (t > tex) c.ev('pop', tex, .4); if (t > tdi) c.ev('ding', tdi, .5); if (t > tmi) c.ev('pop', tmi, .4); if (t > tot) c.ev('pop', tot, .4); if (t > tal) c.ev('whoosh', tal, .4);
      CAM(lt, .3, .1);
      if (t > tmi) etiqueta('PARA MÍ', [-.85, 2.25, 1.2], lt - tmi, 44, '#ffc83d', true);
      if (t > tal) etiqueta('PARA OTRO', [.7, 2.25, 1.2], lt - tal, 44, '#7fe0c8', true);
      rotulo('Dinero para ti', 'o para alguien más', lt - .05, RY);
    }
  });

  // ---------- 3 · felices: el medidor sube más al que regaló; poco o mucho, da igual ----------
  escena('felices', {
    setup() { this.s = sala({ arbol: false });
      this.a = PM.chibi([-.4, .02, .55], { ...OTRO, escala: .56 }); this.p = PM.chibi([.4, .02, .55], { logo: true, boca: 'feliz', escala: .56 });
      this.m = [PM.medidorFelicidad([-.92, .55, .3], { s: .75 }), PM.medidorFelicidad([.92, .55, .3], { s: .75 })]; this.m[1].scale.x = -.75;
      this.ra = enMano(this.a, 1); this.ra.r = regalo([0, -.05, .03], 0xffc83d, this.ra, .9, 0xe8283c);
      this.so = enMano(this.p, 0); this.so.s = sobre([0, -.05, .03], this.so, .9); this.so.s.saca(1);
      this.b = brillos(this.p.head, .1); },
    update(lt, c) {
      const t = tw(lt), tac = c.w('acabaron') - .15, tfe = c.w('felices,') - .15, tfu = c.w('fuera') - .15, tpo = c.w('poco') - .15, tmu = c.w('mucho.') - .15;
      this.s.update(t); [this.a, this.p].forEach((q, i) => { respira(q, t, .02, i); A.parpadea(q, t + i * 1.4, .6 + i); });
      const ku = ease(cl((t - tac) / 1.0));
      this.m[0].nivel(.08 + .44 * ku + .02 * Math.sin(t * 6) * ku); this.m[1].nivel(.08 + .87 * ku + .02 * Math.sin(t * 6 + 1) * ku);
      this.m.forEach(m => m.update(t));
      this.b.update(t, ease(cl((t - tfe) / .3)));
      brazo(this.a, 1, .45, t); derecho(this.ra, this.a, 1); brazo(this.a, 0, .2, t, 1);
      // el sobre cambia de tamaño (poco / mucho) y el medidor no cambia
      const tam = t < tpo ? 1 : t < tmu ? .55 : 1.45, kt = t < tfu ? 0 : 1;
      this.so.s.scale.setScalar(.9 * lerp(1, tam, kt * ease(cl((t - (t < tmu ? tpo : tmu)) / .25))));
      brazo(this.p, 0, .7 + .05 * Math.sin(t * 5), t); derecho(this.so, this.p, 0); brazo(this.p, 1, t > tfe ? 1.6 + .2 * Math.sin(t * 8) : .25, t, 1);
      this.p.boca(t > tfe ? 'abierta' : 'feliz'); this.a.boca('feliz'); A.ladea(this.a, t > tfe ? .2 : 0, -1);
      if (t < tac) habla(this.p, t);
      if (t > tac) c.ev('whoosh', tac, .5); if (t > tfe) c.ev('ding', tfe, .5); if (t > tpo) c.ev('pop', tpo, .4); if (t > tmu) c.ev('pop', tmu, .4);
      CAM(lt, 0);
      if (t > tpo) etiqueta('¡POCO O MUCHO!', [.1, 2.45, 1.2], lt - tpo, 48, '#ffffff', true);
      else if (t > tfe) etiqueta('¡MÁS FELIZ!', [.4, 2.45, 1.2], lt - tfe, 52, '#8ee8a8', true);
      rotulo('Dar te deja', 'más feliz', lt - .05, RY);
    }
  });

  // ---------- 4 · bebés: el bebé le regala su galleta al títere y sonríe enorme ----------
  escena('bebes', {
    setup() { this.s = sala();
      this.bb = PM.bebe([-.55, .02, .7], { escala: .58, boca: 'feliz', mira: 1 });
      this.p = PM.chibi([1.0, .02, .45], { logo: true, boca: 'feliz', mira: -1, escala: .68 });
      this.mt = enMano(this.p, 0); this.t = PM.calcetin([-.1, -.6, .05], { s: .8 }, this.mt); this.t.scale.x = -.8;
      this.mg = enMano(this.bb, 1); this.g = galleta([0, -.02, .05], this.mg, 1.1);
      this.b = brillos(this.bb.head, .15); this.b.scale.setScalar(1.4); },
    update(lt, c) {
      const t = tw(lt), tbe = c.w('bebés') - .15, tdo = c.w('dos') - .15, tre = c.w('regalar') - .2, tga = c.w('galleta') - .1, tri = c.w('recibirla!') - .1;
      this.s.update(t); respira(this.p, t, .02, 1); A.parpadea(this.p, t + 2.1, .3); A.parpadea(this.t, t + .7, .5);
      const baila = Math.abs(Math.sin(t * 6)) * .02; this.bb.position.y = .02 + baila;
      // el títere en la mano del protagonista, saludando
      brazo(this.p, 0, 1.6 + .08 * Math.sin(t * 5), t); derecho(this.mt, this.p, 0); this.t.rotation.z = .1 * Math.sin(t * 4);
      brazo(this.p, 1, .25, t, 1); this.p.boca(t > tga ? 'abierta' : 'feliz');
      // el bebé estira la galleta hacia el títere; el títere se la come
      const kr = ease(cl((t - tre) / .5)), kc = ease(cl((t - tga - .1) / .45));
      brazo(this.bb, 1, .3 + 1.2 * kr, t, 2); brazo(this.bb, 0, t > tga ? 2.2 + .3 * Math.sin(t * 10) : .3, t);
      derecho(this.mg, this.bb, 1); this.g.scale.setScalar(t < .1 ? .001 : 1.1 * (1 - kc) + .001); this.g.position.x = .45 * kc; this.g.position.y = -.02 + .15 * kc;
      this.t.cara('feliz'); this.t.position.y = -.6 + (kc > 0 && kc < 1 ? .05 * Math.sin(t * 30) : 0);
      const ks = ease(cl((t - tga) / .3)); this.b.update(t, ks); this.bb.boca(t > tga ? 'abierta' : 'feliz');
      this.bb.head.scale.setScalar(1.16 * (1 + .08 * ks)); A.ladea(this.bb, .2 * ks * Math.sin(t * 4), 1);
      A.parpadea(this.bb, t + .4, .9);
      if (t > tbe) c.ev('pop', tbe, .4); if (t > tre) c.ev('whoosh', tre, .4); if (t > tga) c.ev('ding', tga, .5); if (t > tri) c.ev('pop', tri, .4);
      CAM(lt, .3, .15);
      if (t > tga) etiqueta('¡MÁS SONRISAS!', [-.3, 2.45, 1.2], lt - tga, 50, '#ffd23d', true);
      else if (t > tdo) etiqueta('MENOS DE 2 AÑOS', [-.3, 2.45, 1.2], lt - tdo, 44, '#ffffff', true);
      rotulo('Hasta los bebés', 'prefieren regalar', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿ya los tienes o eres de último momento? ----------
  escena('remate', {
    setup() { this.s = sala(); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'YA LOS TENGO', 0x2ec4a6, '#1f8a5b'], [1, 'ÚLTIMO MOMENTO', 0xff6b5b, '#c0392b']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.25, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('tienes') - .2, tb = c.w('último') - .2;
      this.s.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Ya los tienes o', 'de último momento?', lt - .05, RY);
    }
  });
  P.cierre();
}
