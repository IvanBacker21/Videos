// Short 16-dic 13:30 (~25 s) · CARTULINA CHIBI · ¿Por qué le echan una moneda a la olla de los tamales?
// Truco: al hervir, las burbujas hacen brincar la moneda y suena; si se calla, el agua se está acabando: hay que agregar (caliente, para que
// no deje de hervir). No destapar a cada rato: se escapa el vapor que los cuece. Fuentes: Directo al Paladar (chef Dany Orsan), El Imparcial
// (2026), Food Republic, Chilango. Pieza nueva: PM.tamalera (tamalera en corte: agua con moneda que brinca, rejilla, tamales, vapor y tapa).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-16-1330-moneda-tamalera.json OUT ../ejemplos/2026-12-16-1330-moneda-tamalera.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw, tubo } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42, par = null) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta }, par);
  const AM = 0xffc83d, RO = 0xff5b5b;

  // ---- personajes ----
  const prota = (pos, es = .6, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, ...o });
  const abuelita = (pos, es = .64) => { const a = PM.chibi(pos, { pelo: 'chongo', colPelo: 0xc9c9d4, ropa: 0x7b5cff, falda: 0xff8a3d, lentes: true, boca: 'feliz', mira: 1, escala: es });
    // mandil blanco con florecitas
    const m = group([0, .78, .09], a); PM.pz(F.rect(.34, .36, .06), 0xffffff, [0, 0, 0], m, { tinta: .01, papel: false });
    for (const [x, y, c] of [[-.08, .06, 0xff6b8a], [.08, -.06, 0x2ec4a6], [.07, .1, AM]]) PM.det(F.estrella(5, .035, .016), c, [x, y, .014], m);
    return a; };
  // monedita suelta de cartulina (dorada, con destello)
  const moneda = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); PM.pz(F.circ(.075), AM, [0, 0, 0], g, { tinta: .012, papel: .03 });
    PM.det(F.circ(.052), 0xf0a81e, [0, 0, .014], g); PM.det(F.circ(.03), 0xffdd75, [-.012, .012, .018], g);
    g.br = PM.det(F.estrella(4, .07, .015), 0xffffff, [.07, .07, .03], g); return g; };
  // cocina mexicana de cartulina
  const cocina = () => { ambiente({ top: 0xfbe6c8, bottom: 0xfbe6c8, fog: 0xfbe6c8, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const k = PM.cocina(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  // nube de vapor chibi (se va triste)
  const nubeVapor = (pos) => { const g = group(pos); PM.pz(F.nube(.55), 0xffffff, [0, 0, 0], g, { tinta: .014, papel: .04 });
    g.head = group([0, .03, .02], g); g.head.ojos = [-1, 1].map(sx => { const e = group([sx * .07, 0, 0], g.head); PM.det(F.elipse(.022, .035), P.INK, [0, 0, 0], e); return e; });
    PM.det(F.arco(.035, .013, Math.PI * .15, Math.PI * .85), 0x7a1f30, [0, -.08, 0], g.head);
    for (const sx of [-1, 1]) PM.det(F.rect(.05, .012, .005), P.INK, [sx * .07, .05, .004], g.head, sx * -.35);
    return g; };

  // ---------- 1 · gancho: la abuelita echa una moneda a la tamalera; el prota: ¿y eso? ----------
  escena('gancho', {
    setup() { cocina(); this.o = PM.tamalera([0, .3, .25], { tapa: 0 }); this.o.monedaG.visible = false; this.o.tapaG.visible = false;
      this.a = abuelita([-.95, .02, .45], .66); this.p = prota([1.02, .02, .45], .6); this.m = moneda([-.55, 1.2, .9], 1.1);
      this.q = PM.letrero([1.02, 2.15, .7], '?', { w: .42, h: .46, hilos: false, color: 0xffffff, borde: 0x3d6bff, tinta: '#1d3fa0' });
      this.go = [0, 1, 2].map(i => { const d = PM.pz(F.gota(.12), 0x8fd3ff, [0, 0, .5], null, { tinta: .008, papel: .02 }); d.i = i; return d; }); },
    update(lt, c) {
      const t = tw(lt), o = this.o, a = this.a, p = this.p, m = this.m, tm = c.w('moneda') - .1, tsoltar = tm + .25, tcae = tsoltar + .5;
      o.fuego(1, t); o.hierve(t, .8); o.vaporIn(t, .6); o.escapa(t, .5);
      // la abuelita alza la moneda sobre la olla y la suelta
      const ka = ease(cl((t - .2) / .7)), br = a.brazos[1]; br.rotation.z = br.r0 + lerp(.3, 1.45, ka) + Math.sin(t * 3) * .03;
      A.parpadea(a, t, .4); respira(a, t); a.boca(t < tm ? 'feliz' : 'abierta'); if (t < 1.2) habla(a, t);
      a.updateMatrixWorld(true); const v = new THREE.Vector3(0, -.5, .08); br.localToWorld(v); if (t < tsoltar) this.hs = [v.x + .03, v.y + .06];
      const [hx, hy] = this.hs;
      if (t < tsoltar) { m.position.set(hx, hy, .9); m.visible = true; }
      else { const k = cl((t - tsoltar) / .5); m.position.set(lerp(hx, 0, k), lerp(hy, .62, k) + 4 * .55 * k * (1 - k), lerp(.9, .5, k)); m.visible = k < 1; m.rotation.z = k * 6; }
      m.br.scale.setScalar(Math.max(.001, Math.abs(Math.sin(t * 5)))); m.br.rotation.z = t * 2;
      o.monedaG.visible = t >= tcae; o.moneda(t, t > tcae + .3 ? .5 : 0);
      if (t > tcae) c.ev('ding', tcae, .7);
      this.go.forEach(d => { const k = cl((t - tcae) / .45); d.visible = t > tcae && k < 1; d.position.set((d.i - 1) * (.12 + k * .2), .75 + Math.sin(k * Math.PI) * .35, .5); d.scale.setScalar(Math.max(.001, 1 - k * .6)); });
      // el prota: ¿y eso?
      A.parpadea(p, t, 1.3); respira(p, t, .02, 1); const kq = t > tcae ? 1 : 0;
      A.ladea(p, .1 + .3 * ease(cl((t - tm) / .4)), -1); p.boca(t > tcae ? 'abierta' : 'feliz'); A.preocupa(p, .5 * ease(cl((t - tm) / .4)));
      const pb = p.brazos[1]; pb.rotation.z = pb.r0 + lerp(.1, .9, ease(cl((t - tcae) / .3))) + Math.sin(t * 4) * .04 * kq;
      this.q.scale.setScalar(pop(t, tcae + .15, .35)); this.q.rotation.z = Math.sin(t * 3) * .08; if (t > tcae + .15) c.ev('pop', tcae + .15, .5);
      cam([lerp(-.05, .05, ease(cl(lt / 3.3))), 1.2, lerp(10.6, 10.1, ease(cl(lt / 3.3)))], [lerp(-.05, .05, ease(cl(lt / 3.3))), 1.15, 0], 34);
      rotulo('¿Por qué le echan una', 'moneda a los tamales?', lt - .05, RY);
    }
  });

  // ---------- 2 · suena: tamalera en corte; hierve, la moneda brinca: TIN, TIN, TIN ----------
  escena('suena', {
    setup() { cocina(); this.o = PM.tamalera([0, .32, .3], { tapa: 1 }); this.o.scale.setScalar(1.42);
      this.ts = [[-.98, .95, -.12], [.98, 1.35, .12], [-.95, 1.8, -.08]].map(([x, y, r]) => { const L = cartel([x, y, .8], 'TIN', AM, '#8a5a00', .72, .4); L.r = r; return L; });
      this.ar = PM.det(F.arco(.2, .04, 0, Math.PI * 2), RO, [0, .5, .7]); this.ar.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), o = this.o, th = c.w('hervir') - .1, tb = c.w('brinca') - .15, tins = ['tin,', 'tin,', 'tin.'].map((w, i) => c.w(w, i) - .1);
      o.fuego(1, t); const kh = ease(cl((t - th) / .8)); o.hierve(t, kh); o.vaporIn(t, kh);
      o.moneda(t, t > tb ? 1 : kh * .35);
      // aro rojo que señala la moneda
      this.ar.position.set(o.monedaG.position.x * 1.42, .32 + o.monedaG.position.y * 1.42, .7);
      this.ar.scale.setScalar(pop(t, c.w('moneda') - .1, .3) * (1 + Math.sin(t * 6) * .05) * Math.max(.001, 1 - ease(cl((t - tins[0]) / .3)))); if (t > c.w('moneda') - .1) c.ev('pop', c.w('moneda') - .1, .4);
      this.ts.forEach((L, i) => { const k = pop(t, tins[i], .3); L.scale.setScalar(k * (1 + Math.max(0, .15 - (t - tins[i]) * .4) * Math.sin(t * 30))); L.rotation.z = L.r + Math.sin(t * 4 + i) * .04; if (t > tins[i]) c.ev('ding', tins[i], .55); });
      cam([0, 1.25, lerp(10.0, 9.7, ease(cl(lt / 3.6)))], [0, 1.25, 0], 34);
      rotulo('La moneda brinca', 'y suena', lt - .05, RY);
    }
  });

  // ---------- 3 · silencio: se acaba el agua, la moneda se calla; la abuelita echa agua caliente ----------
  escena('silencio', {
    setup() { cocina(); this.o = PM.tamalera([.32, .25, .25], { tapa: 0 }); this.o.tapaG.visible = false;
      const bq = group([-.75, 0, .3]); PM.pz(F.rect(.62, .1, .03), 0xc8864a, [0, .34, 0], bq, { tinta: .012, papel: .04 });
      for (const x of [-.22, .22]) PM.pz(F.rect(.07, .32, .02), 0xa86a36, [x, .15, -.02], bq, { tinta: .01, papel: .03 });
      this.a = abuelita([-.75, .4, .45], .66);
      const h = this.h = group([0, -.5, .08], this.a.brazos[1]); this.j = PM.taza([.2, .2, 0], h, { liquido: 0x8fd3ff }); this.j.scale.set(-1.5, 1.5, 1.5);
      this.ch = group([0, 0, 0]); this.chorro = PM.pz(F.rect(.075, 1, .03), 0x5aaef2, [0, -.5, 0], this.ch, { tinta: .008, papel: false }); this.ch.visible = false;
      this.si = cartel([.32, 2.2, .8], '¡SILENCIO!', 0x7b5cff, '#4a2aa0', 1.35, .42);
      this.ca = cartel([-.75, 2.4, .8], 'CALIENTE', 0xff8a3d, '#a04a10', 1.05, .36);
      this.fl = PM.flechaAire([.32, .75, .9], null, 1.3); this.fl.rotation.z = -Math.PI / 2; this.fl.color(RO); },
    update(lt, c) {
      const t = tw(lt), o = this.o, a = this.a, tc = c.w('calla') - .1, tag = c.w('agua:') - .15, te = c.w('échale') - .15, tca = c.w('caliente.') - .15;
      o.fuego(1, t);
      // el agua baja; la moneda brinca cada vez menos y se calla
      const kb = ease(cl(t / .9)), ks = ease(cl((t - te - .25) / 1.2)); o.nivel(lerp(.85, .12, kb) + ks * .7);
      const km = t < tc ? lerp(.6, 0, cl(t / tc)) : t > te + 1.0 ? .7 * ease(cl((t - te - 1.0) / .4)) : 0;
      if (o.moneda(t, km) && t > te + 1.1) c.ev('ding', Math.round(t * 12) / 12, .4);
      o.hierve(t, t < tc ? .5 : t > te + .6 ? .8 : .1); o.vaporIn(t, .5);
      this.si.scale.setScalar(pop(t, tc, .35) * Math.max(.001, 1 - ease(cl((t - te) / .3)))); this.si.rotation.z = Math.sin(t * 2.4) * .03; if (t > tc) c.ev('impact', tc, .45);
      this.fl.scale.setScalar(1.3 * pop(t, tag, .3) * Math.max(.001, 1 - ease(cl((t - te) / .3)))); this.fl.position.y = .72 + Math.abs(Math.sin(t * 6)) * .06;
      // la abuelita se preocupa, alza la jarra y la inclina sobre la olla
      A.parpadea(a, t, .7); respira(a, t, .4); A.preocupa(a, t > tag && t < te + .4 ? .7 : 0); a.boca(t > tag && t < te + .4 ? 'abierta' : 'feliz');
      const kj = ease(cl((t - te + .3) / .5)), br = a.brazos[1]; br.rotation.z = br.r0 + lerp(.25, 2.55, kj) + Math.sin(t * 2.5) * .02;
      const inc = lerp(0, -1.0, ease(cl((t - te) / .35))); this.h.rotation.z = -br.rotation.z + inc;
      this.j.humea(t, t > tca - .4 ? 1 : .3);
      // chorro de agua desde la orilla de la jarra hasta el agua
      const vierte = t > te + .25 && t < 3.6; this.ch.visible = vierte;
      if (vierte) { a.updateMatrixWorld(true); const v = new THREE.Vector3(-.18, .16, 0); this.j.localToWorld(v);
        const yAg = .25 + o.fondo + o.H * .2 * (lerp(.85, .12, kb) + ks * .7), L = Math.max(.05, v.y - yAg);
        this.ch.position.set(v.x, v.y, .75); this.chorro.scale.y = L; this.chorro.position.y = -L / 2; this.chorro.position.x = Math.sin(t * 20) * .006; }
      if (t > te + .25) c.ev('whoosh', te + .25, .35);
      this.ca.scale.setScalar(pop(t, tca, .35)); this.ca.rotation.z = Math.sin(t * 2.4) * .04; if (t > tca) c.ev('ding', tca, .45);
      cam([lerp(-.05, .05, ease(cl(lt / 3.8))), 1.2, 10.2], [lerp(-.05, .05, ease(cl(lt / 3.8))), 1.18, 0], 34);
      rotulo('Si se calla, échale', 'agua caliente', lt - .05, RY);
    }
  });

  // ---------- 4 · vapor: el prota destapa, el vapor se va triste, tamales crudos; ¡PAF! y la abuelita tapa ----------
  escena('vapor', {
    setup() { cocina(); this.o = PM.tamalera([.05, .3, .25], { tapa: 1 }); this.o.scale.setScalar(1.12);
      this.a = abuelita([-1.05, .02, .45], .64); this.p = prota([1.12, .02, .5], .62);
      this.nv = nubeVapor([.05, 1.8, .9]); this.nv.scale.setScalar(.001);
      this.cr = cartel([-.15, 2.5, .8], '¡CRUDOS!', RO, '#a02a20', 1.2, .42);
      this.paf = cartel([.62, 1.15, .95], '¡PAF!', 0xff8fc0, '#d6286a', .8, .38); },
    update(lt, c) {
      const t = tw(lt), o = this.o, a = this.a, p = this.p, td = c.w('destapes') - .1, tes = c.w('escapa') - .1, tcr = c.w('crudos.') - .15, tpaf = tcr + .55, ttap = tpaf + .1;
      o.fuego(1, t); o.hierve(t, .8); o.moneda(t, .8);
      // tapa: se levanta (la sostiene el prota) y al final la abuelita la regresa
      const kt = t < ttap ? 1 - ease(cl((t - td) / .4)) : ease(cl((t - ttap) / .35)); o.tapa(1); { const e = 1 - kt, tg = o.tapaG;
        tg.position.set(lerp(0, .66, e), lerp(o.H + .03, 1.25, e) + Math.sin(e * Math.PI) * .2, .14); tg.rotation.z = lerp(0, -1.15, e) + (e > .9 ? Math.sin(t * 3) * .03 : 0); }
      if (t > td) c.ev('click', td, .5); if (t > ttap + .3) c.ev('click', ttap + .3, .5);
      o.escapa(t, t > td + .1 && t < ttap + .3 ? 1 : 0); o.vaporIn(t, kt > .5 ? .7 : .2);
      // nube de vapor triste que se va
      const kn = cl((t - tes) / 1.5), nv = this.nv; nv.scale.setScalar(kn <= 0 ? .001 : Math.max(.001, Math.min(1, kn * 4) * (1 - Math.max(0, kn - .8) * 5)));
      nv.position.set(lerp(.05, -1.0, ease(kn)), lerp(1.85, 2.55, ease(kn)), .9); nv.rotation.z = Math.sin(t * 5) * .1; A.parpadea(nv, t, .5); if (t > tes) c.ev('whoosh', tes, .5);
      // tamales tristes: ¡crudos!
      o.tamales.forEach((tg, i) => { A.parpadea(tg, t, i * .7); tg.triste(t > tcr ? 1 : 0); });
      this.cr.scale.setScalar(pop(t, tcr, .35) * Math.max(.001, 1 - ease(cl((t - ttap - .25) / .3)))); this.cr.rotation.z = Math.sin(t * 2.4) * .04; if (t > tcr) c.ev('impact', tcr, .4);
      // el prota sostiene la tapa en alto… ¡PAF! y retira la mano
      A.parpadea(p, t, 1.1); respira(p, t, .02, 1); const pb = p.brazos[0];
      const sube = ease(cl((t - td + .3) / .4)), quita = ease(cl((t - tpaf) / .25));
      pb.rotation.z = pb.r0 - lerp(.15, 2.2, sube * (1 - quita)) - (quita > 0 && quita < 1 ? .3 : 0); p.boca(t > tpaf ? 'apretada' : t > td ? 'abierta' : 'feliz');
      A.preocupa(p, t > tpaf ? .8 : t > tes ? .3 : 0); p.position.x = 1.12 + quita * .1;
      this.paf.scale.setScalar(pop(t, tpaf, .25) * Math.max(.001, 1 - ease(cl((t - tpaf - .45) / .2)))); this.paf.rotation.z = -.15 + Math.sin(t * 20) * .04; if (t > tpaf) c.ev('pop', tpaf, .8);
      // la abuelita: se enoja con "crudos" y da el manotazo
      A.parpadea(a, t, .3); respira(a, t); const ab = a.brazos[1], kpaf = t < tpaf - .25 ? 0 : t < tpaf ? ease(cl((t - tpaf + .25) / .25)) : 1 - ease(cl((t - tpaf - .2) / .4));
      ab.rotation.z = ab.r0 + lerp(.2, 1.9, kpaf) + Math.sin(t * 3) * .03; a.position.x = -1.05 + kpaf * .35;
      A.preocupa(a, t > tes ? .6 : 0); a.boca(t > tcr ? 'abierta' : 'feliz'); A.ladea(a, t > tes ? .2 : 0, 1);
      cam([0, 1.25, lerp(10.4, 10.1, ease(cl(lt / 4.8)))], [0, 1.25, 0], 34);
      rotulo('No la destapes:', 'se escapa el vapor', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿con moneda o sin moneda? ----------
  escena('remate', {
    setup() { cocina(); this.o = PM.tamalera([-1.02, .28, -.3], { tapa: 1 }); this.o.scale.setScalar(.72);
      this.p = prota([.15, .02, .45], .72);
      this.ls = [[0, 'CON MONEDA', AM, '#8a5a00'], [1, 'SIN MONEDA', 0x8a96b0, '#3a4660']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.4, h: .56, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), o = this.o, ta = c.w('moneda') - .2, tb = c.w('no?') - .2;
      o.fuego(1, t); o.hierve(t, .6); o.moneda(t, .6); o.vaporIn(t, .6); o.tamales.forEach((tg, i) => A.parpadea(tg, t, i * .9));
      A.parpadea(this.p, t, 1.1); this.p.position.x = .15 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      this.p.piernas.forEach((q, i) => q.rotation.z = q.r0 + (i ? 1 : -1) * (.1 + .06 * Math.sin(t * 3)));
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Moneda en la', 'tamalera o no?', lt - .05, RY);
    }
  });
  P.cierre();
}
