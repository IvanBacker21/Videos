// Short 25-dic 18:00 (~26 s) · CARTULINA CHIBI · ¿Por qué al chocolate caliente siempre le sale nata?
// Al calentar la leche se evapora agua en la superficie; ahí se concentran proteínas (caseína y del suero, que el calor desdobla) y grasa,
// que se pegan entre sí y forman una película: la nata. Truco: tapar la olla o batir con molinillo (la espuma evita que se forme).
// Fuentes: Harold McGee (On Food and Cooking), Cookist, Delighted Cooking, Science News Today.
// Piezas nuevas: PM.molinillo (molinillo de madera que "gira"), PM.cucharaNata (cuchara con telita colgando), PM.redNata (proteínas y grasa que suben y se enlazan).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-25-1800-nata-chocolate.json OUT ../ejemplos/2026-12-25-1800-nata-chocolate.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, escena, ease, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, CHOCO = 0x6e3418, NATA = 0xf1d9a8;
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const cartel = (pos, tx, borde, tinta, w = 1.4, h = .42) => PM.letrero(pos, tx, { w, h, hilos: false, color: 0xffffff, borde, tinta });
  const AM = 0xffc83d, RO = 0xff5b5b, VE = 0x2ec4a6, AZ = 0x3d9bff;
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 1, escala: es, pantalon: 0x7b5cff, ...o });
  const cocina = (o) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  // lupa sobre la superficie del chocolate: arriba aire (crema), abajo chocolate; adentro PM.redNata
  const vistaLupa = (s) => { const k = cocina({ ventana: false });
    s.p = prota([-1.0, .02, .5], .5, { mira: 1 });
    s.lu = PM.lupa([.35, 1.38, .6], .95, { fondo: 0xfff4e0 });
    PM.det(F.poly(Array.from({ length: 33 }, (_, i) => { const a = Math.PI + Math.PI * i / 32; return [Math.cos(a) * .93, Math.sin(a) * .93]; })), CHOCO, [0, 0, -.01], s.lu.dentro);   // mitad de abajo: chocolate
    s.on = PM.ondasCalor([0, -.78, .02], s.lu.dentro, { color: 0xff5b4d, largo: .22, sep: .16 });
    s.red = PM.redNata({ w: 1.45, prof: .5, n: 9 }, s.lu.dentro); s.red.position.y = 0;
    s.cP = cartel([-.12, .22, .9], 'PROTEÍNA', AZ, '#1f4fbf', .78, .26); s.cG = cartel([.66, .22, .9], 'GRASA', AM, '#8a5a00', .62, .26);
    [s.cP, s.cG].forEach(c => c.scale.setScalar(.001)); return k; };
  const animaLupa = (s, t) => { s.on.update(t, 1); s.lu.rotation.z = Math.sin(t * 1.3) * .015;
    A.parpadea(s.p, t, 1.7); respira(s.p, t, .02, 2); s.p.boca('abierta'); A.ladea(s.p, .25 + Math.sin(t * 2) * .05, 1);
    const br = s.p.brazos[1]; br.rotation.z = br.r0 + 1.1 + Math.sin(t * 3) * .05; };

  // ---------- 1 · gancho: el chibi saca con la cuchara una telita que cuelga de su chocolate; cara de "¡guácala!" ----------
  escena('gancho', {
    setup() { cocina();
      this.p = prota([-.3, .02, .5], .74);
      this.tz = PM.taza([0, -.6, .12], this.p.brazos[0], { liquido: CHOCO });
      this.cw = group([0, -.5, .14], this.p.brazos[1]); this.cu = PM.cucharaNata([.72, .12, 0], { s: 1.45 }, this.cw);
      this.L = cartel([.62, 2.4, 1.0], '¡TELITA!', RO, '#b3261e', 1.05, .4); },
    update(lt, c) {
      const t = tw(lt), p = this.p, [b0, b1] = p.brazos, tch = c.w('chocolate') - .1, ts = c.w('sale') - .25, tl = c.w('telita?') - .1;
      b0.rotation.z = b0.r0 - 1.05 + Math.sin(t * 2) * .04; this.tz.rotation.z = -b0.rotation.z; this.tz.humea(t, 1);
      const ku = ease(cl((t - ts) / .55));
      b1.rotation.z = b1.r0 + lerp(.5, 1.05, ku) + Math.sin(t * 2.5) * .03; this.cw.rotation.z = -b1.rotation.z; this.cu.rotation.z = -.1;
      this.cu.cuelga(ease(cl((t - ts) / .7)), t); if (t > ts) c.ev('whoosh', ts, .35);
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > tl) c.ev('pop', tl, .3);
      A.parpadea(p, t, .9); respira(p, t); if (t < tl) habla(p, t);
      p.boca(t > tl ? 'lengua' : t < tch ? 'apretada' : 'abierta'); A.preocupa(p, t > tl - .2 ? .7 : 0); A.ladea(p, t > tl ? .25 : 0, -1);
      cam([0, 1.2, lerp(10.7, 10.0, ease(cl(lt / 3.3)))], [0, 1.15, 0], 34);
      rotulo('¿Por qué sale nata?', 'al chocolate caliente', lt - .05, RY);
    }
  });

  // ---------- 2 · evapora: con la lupa: arriba se va el vapor; las proteínas y la grasa suben a la superficie ----------
  escena('evapora', {
    setup() { vistaLupa(this); },
    update(lt, c) {
      const t = tw(lt), te = c.w('evapora') - .15, tp = c.w('proteínas') - .1, tg = c.w('grasa.') - .1, s = this;
      animaLupa(s, t); s.lu.scale.setScalar(pop(t, -.25, .45));
      s.red.evapora(t, ease(cl((t - te) / .4))); if (t > te) c.ev('whoosh', te, .35);
      s.red.sube(t, ease(cl((t - (tp - .7)) / 1.4))); s.red.enlaza(t, 0);
      s.cP.scale.setScalar(pop(t, tp)); s.cP.rotation.z = Math.sin(t * 2.4) * .03; if (t > tp) c.ev('pop', tp, .3);
      s.cG.scale.setScalar(pop(t, tg)); s.cG.rotation.z = -Math.sin(t * 2.4) * .03; if (t > tg) c.ev('pop', tg, .3);
      cam([0, 1.2, lerp(10.5, 10.1, ease(cl(lt / 4.8)))], [0, 1.15, 0], 34);
      rotulo('Arriba se evapora agua', 'y suben proteína y grasa', lt - .05, RY);
    }
  });

  // ---------- 3 · nata: se toman de la mano y forman la capita ----------
  escena('nata', {
    setup() { vistaLupa(this); this.cP.scale.setScalar(1); this.cG.scale.setScalar(1);
      this.Ln = cartel([.35, 1.92, .95], 'NATA', 0xd9a35a, '#6a3a10', .8, .34); },
    update(lt, c) {
      const t = tw(lt), tp = c.w('pegan') - .15, tn = c.w('nata.') - .15, s = this;
      animaLupa(s, t); s.red.evapora(t, 1); s.red.sube(t, 1);
      s.red.enlaza(t, ease(cl((t - tp) / 1.6))); if (t > tp) c.ev('click', tp, .3);
      s.Ln.scale.setScalar(pop(t, tn)); s.Ln.rotation.z = Math.sin(t * 2.4) * .04; if (t > tn) c.ev('ding', tn, .35);
      s.cP.rotation.z = Math.sin(t * 2.4) * .03; s.cG.rotation.z = -Math.sin(t * 2.4) * .03;
      cam([.15, 1.25, lerp(10.1, 9.6, ease(cl(lt / 3.8)))], [.15, 1.2, 0], 34);
      rotulo('Se pegan y forman', 'una capita: la nata', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: tapa la olla (pop) y bate con molinillo: espuma → sin nata ----------
  escena('truco', {
    setup() { const k = cocina();
      this.ol = PM.ollaTapa([-.78, k.topY + .25, -1.0], { w: .72, agua: CHOCO, tapa: 0 });
      this.po = PM.pocillo([.78, k.topY + .25, -1.0], { w: .7, liquido: 0x8a4a26 });
      this.mo = PM.molinillo([.8, k.topY + .25 + .476 - .1, -1.03], { s: .9, largo: .8 }); this.mo.rotation.z = -.12;
      this.p = prota([0, .02, .5], .6, { mira: 1 });
      this.ok1 = PM.marca([-.78, 2.15, .2], true, .75); this.ok2 = PM.marca([1.18, 2.2, .2], true, .75);
      this.Le = cartel([.62, -.18, 1.0], 'ESPUMA = SIN NATA', VE, '#0d6b58', 1.45, .32); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tápalo') - .15, tb = c.w('bátelo') - .15, te = c.w('espuma') - .1, tf = c.w('formarse.') - .2, p = this.p;
      this.ol.tapa(ease(cl((t - tt) / .4))); this.ol.fuego(.8, t); this.ol.traquetea(t, .4); this.ol.hierve(t, .5); this.ol.vapor(t, .6);
      if (t > tt + .4) c.ev('click', tt + .4, .3);
      this.ok1.scale.setScalar(.75 * pop(t, tt + .4)); if (t > tt + .4) c.ev('ding', tt + .45, .3);
      const km = ease(cl((t - tb) / .4)); this.mo.gira(t, km); this.po.fuego(.8, t); this.po.espuma(.5 * ease(cl((t - tb - .2) / 1.0)), t);
      if (t > tb) c.ev('whoosh', tb, .4);
      this.ok2.scale.setScalar(.75 * pop(t, tf)); if (t > tf) c.ev('ding', tf, .3);
      this.Le.scale.setScalar(pop(t, te)); this.Le.rotation.z = Math.sin(t * 2.4) * .03; if (t > te) c.ev('pop', te, .3);
      const [b0, b1] = p.brazos;
      b0.rotation.z = b0.r0 - (t < tb ? 1.5 * ease(cl((t - tt + .2) / .3)) : lerp(1.5, .1, ease(cl((t - tb) / .3)))) + Math.sin(t * 3) * .03;
      b1.rotation.z = b1.r0 + (t > tb - .1 ? 1.5 * ease(cl((t - tb + .1) / .3)) : .1) + Math.sin(t * 3) * .03;
      A.parpadea(p, t, 2.3); respira(p, t, .02, 1); habla(p, t, 1);
      p.boca(t > tf ? 'feliz' : 'abierta'); A.ladea(p, t < tb ? .2 : 0, t < tb ? -1 : 1);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 4.4)))], [0, 1.15, 0], 34);
      rotulo('Truco: tápalo o bátelo', 'con molinillo', lt - .05, RY);
    }
  });

  // ---------- 5 · remate: ¿te comes la nata o la quitas? ----------
  escena('remate', {
    setup() { const k = cocina();
      this.p = prota([-.05, .02, .4], .72);
      this.tz = PM.taza([1.0, k.topY + .22, -1.0], null, { liquido: NATA }); this.tz.scale.setScalar(1.45);
      this.ls = [[0, '¡ME LA COMO!', AM, '#8a5a00'], [1, 'LA QUITO', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.25, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('comes') - .2, tb = c.w('quitas') - .2;
      this.tz.humea(t, 1);
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .6 ? 'apretada' : 'abierta'); if (t < tb + .5) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Te la comes o la quitas?', 'la nata del chocolate', lt - .05, RY);
    }
  });
  P.cierre();
}
