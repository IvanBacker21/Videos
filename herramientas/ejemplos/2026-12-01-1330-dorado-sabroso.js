// Short 1-dic 13:30 · CARTULINA CHIBI: ¿por qué la tortilla doradita sabe MÁS rica?
// Mito: no está quemada. Con el calor (arriba de unos ciento cuarenta grados) los azúcares y las proteínas reaccionan (reacción de Maillard)
// y forman cientos de compuestos de sabor y olor (pan tostado, carne asada, tortilla del comal). Truco: secar la carne y no llenar el sartén:
// el agua deja la superficie cerca de cien grados y la cuece al vapor en vez de dorarla.
// Fuentes: Modernist Cuisine (The Maillard Reaction), Jessica Gavin (Maillard Reaction), Kitchen Stories, Tasting Table.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-01-1330-dorado-sabroso.json OUT ../ejemplos/2026-12-01-1330-dorado-sabroso.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8, AZU = 0xffc83d, PRO = 0x8f5cff;
  const cocina = (o) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const CAM = (lt, d = 0, x = 0) => cam([x, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [x, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  const comalTortilla = (k, x, w, o = {}) => { const co = PM.comal([x, k.topY - .02, -1.0], { w, k: 1 }); const to = PM.tortilla([0, co.topY + .035, .02], { w: w * .82, ...o }, co); return { co, to }; };
  // chispa de choque (estrella amarilla con centro blanco)
  const chispa = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s); PM.pz(F.estrella(8, .3, .14), 0xffd640, [0, 0, 0], g, { tinta: .012, papel: .04 }); PM.det(F.estrella(8, .15, .07), 0xffffff, [0, 0, .02], g); return g; };
  // mini bistec dorado (icono de "carne asada")
  const bistec = (pos, r = .14) => { const a = PM.astro(pos, r, 0xb8692e, { forma: P.blob([[-r * 1.1, -r * .25], [-r * .95, r * .45], [-r * .25, r * .7], [r * .55, r * .58], [r * 1.12, r * .12], [r * .85, -r * .5], [0, -r * .62], [-r * .72, -r * .6]]), cara: false, papel: .04 });
    [-.4, 0, .4].forEach(dx => PM.det(F.rect(r * .14, r * .9, .004), 0x6b3415, [dx * r, 0, .02], a.cuerpo, .5)); return a; };

  // ---------- 1 · gancho: el chibi voltea la tortilla y sale doradita y oliendo rico ----------
  escena('gancho', {
    setup() { const k = cocina(); ({ co: this.co, to: this.to } = comalTortilla(k, .45, 1.4, { tostada: 0 }));
      this.ol = PM.olor([.45, k.topY + .6, -.7], 0xffd08a);
      this.p = PM.chibi([-.82, .02, .35], { logo: true, boca: 'feliz', mira: 1, escala: .8 }); },
    update(lt, c) {
      const t = tw(lt), tv = .35, td = c.w('doradita') - .15, tm = c.w('MÁS') - .1;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t); habla(this.p, t); this.co.fuego(1, t);
      // volteo de la tortilla (brinca y gira) y se va dorando
      const kv = cl((t - tv) / .55), cv = Math.cos(kv * Math.PI * 2); this.to.scale.y = Math.abs(cv) < .05 ? .05 * Math.sign(cv || 1) : cv;
      this.to.position.y = this.co.topY + .035 + Math.sin(kv * Math.PI) * .45; this.to.infla(.15 + .1 * Math.sin(t * 3));
      this.to.tuesta(kv >= .5 ? ease(cl((t - tv - .3) / Math.max(.4, td - tv))) : 0);
      this.ol.update(t, ease(cl((t - td) / .4)), -.1);
      // brazo con el que voltea + sorpresa feliz con "MÁS"
      const kb = Math.sin(cl((t - tv + .15) / .5) * Math.PI);
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.2, 1.3, kb) - Math.sin(t * 4) * .04;
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.6, eout(cl((t - tm) / .3))) + Math.sin(t * 5) * .05;
      this.p.position.y += t > tm ? Math.abs(Math.sin((t - tm) * 9)) * .05 * Math.max(0, 1 - (t - tm) * 1.2) : 0;
      this.p.boca(t > td ? 'abierta' : 'feliz');
      c.ev('whoosh', tv, .4); if (t > td) c.ev('pop', td, .5); if (t > tm) c.ev('ding', tm, .5);
      CAM(lt, .4, .05);
      if (t > td) etiqueta('¡DORADITA!', [.45, 2.55, .9], lt - td, 54, '#ffd640', true);
      rotulo('¿Por qué sabe', 'MÁS rica?', lt - .05, RY);
    }
  });

  // ---------- 2 · mito: no está quemada; con el calor reaccionan azúcares y proteínas ----------
  escena('quemado', {
    setup() { const k = cocina(); ({ co: this.co, to: this.to } = comalTortilla(k, .2, 1.4, { tostada: .9, k: .15 }));
      this.x = PM.marca([.2, k.topY + .75, -.4], false, 1.2);
      this.lu = PM.lupa([.15, 1.5, .5], .82, { fondo: 0xf6dd98 });
      this.ms = [];
      [[-.3, .3], [.3, .22], [0, -.33]].forEach(([x, y], i) => { const a = PM.molecula([x - .2, y, .05], .13, AZU, { expr: 'feliz' }, this.lu.dentro), b = PM.molecula([x + .2, y, .05], .13, PRO, { expr: 'feliz' }, this.lu.dentro);
        const ch = chispa([x, y + .17, .12], .5, this.lu.dentro); this.ms.push({ a, b, ch, x, y, f: i * 1.7 }); });
      this.te = PM.termometro([1.12, .55, .6], { h: 1.0, color: 0xff4d5e }); sinSombra(this.te);
      this.p = PM.chibi([-1.15, .02, 1.0], { logo: true, boca: 'feliz', mira: 1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), tq = c.w('quemada:') - .1, tl = c.w('calor') - .15, tr = c.w('reaccionar') - .1, ta = c.w('azúcares') - .1;
      this.co.fuego(1, t); this.to.tuesta(.9);
      this.x.scale.setScalar(pop(t, tq, .3) * 1.2 * (1 - ease(cl((t - tl + .1) / .25)))); this.x.rotation.z = Math.sin(t * 5) * .08;
      // la lupa "acerca" la tortilla
      this.lu.scale.setScalar(pop(t, tl - .1, .4)); this.lu.rotation.z = Math.sin(t * 1.8) * .025;
      this.te.scale.setScalar(pop(t, tl, .35)); this.te.nivel?.(ease(cl((t - tl) / 1.2)) * .9);
      const kj = ease(cl((t - tr) / .5));
      this.ms.forEach((m, i) => { const w = (1 - kj) * .1;
        m.a.position.set(m.x - lerp(.24, .115, kj) + Math.sin(t * 3 + m.f) * w, m.y + Math.cos(t * 2.6 + m.f) * w, .05);
        m.b.position.set(m.x + lerp(.24, .115, kj) + Math.sin(t * 2.7 + m.f + 1) * w, m.y + Math.cos(t * 3.1 + m.f) * w, .05);
        m.a.update(t, m.f, 1); m.b.update(t, m.f + 1, 1);
        const tc = tr + .45 + i * .12; m.ch.scale.setScalar(t < tc ? .001 : Math.max(.001, .5 * spring(cl((t - tc) / .3), 1.4, 7) * lerp(1, .55, ease(cl((t - tc - .35) / .3))) * (1 + .12 * Math.sin(t * 9))));
        m.ch.rotation.z = t * 2; m.a.cara(t > tc ? 'abierta' : 'feliz'); m.b.cara(t > tc ? 'abierta' : 'feliz'); });
      A.parpadea(this.p, t + .7, .5); respira(this.p, t); habla(this.p, t);
      const kp = ease(cl((t - .1) / .3)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.7, kp) + Math.sin(t * 6) * .06;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - Math.sin(t * 2.5) * .05; this.p.boca(t > tr ? 'abierta' : 'feliz'); A.ladea(this.p, .2 * kp, -1);
      if (t > tq) c.ev('crack', tq, .4); if (t > tl) c.ev('whoosh', tl - .1, .5); if (t > tr + .45) c.ev('pop', tr + .45, .4); if (t > tr + .7) c.ev('pop', tr + .7, .4);
      CAM(lt, .3);
      if (t < tl) etiqueta('¿QUEMADA? ¡NO!', [0, 2.55, .9], lt - Math.max(0, tq), 48, '#ffffff', true);
      else if (t < ta) etiqueta('CALOR', [0, 2.55, .9], lt - tl, 50, '#ff6b5b', true);
      else etiqueta('AZÚCARES + PROTEÍNAS', [0, 2.55, .9], lt - ta, 38, '#ffd640', true);
      rotulo('No está quemada:', 'reacciona con el calor', lt - .05, RY);
    }
  });

  // ---------- 3 · reacción de Maillard: de cada choque salen cientos de sabores (pan tostado) ----------
  escena('maillard', {
    setup() { cocina({ ventana: false });
      this.par = group([0, 1.55, .6]); this.az = PM.molecula([-.13, 0, 0], .2, AZU, { expr: 'feliz' }, this.par); this.pr = PM.molecula([.13, 0, .01], .2, PRO, { expr: 'feliz' }, this.par);
      this.ch = chispa([0, .3, .1], .5, this.par);
      // iconos de sabor que brotan: pan tostado, palomita, bistec, cafecito
      this.ic = [];
      for (let i = 0; i < 12; i++) { const ty = i % 4; let g;
        if (ty === 0) g = PM.pan([0, 0, 0], { r: .15, tipo: 'rebanada', cara: false });
        else if (ty === 1) { g = PM.palomita([0, 0, 0], .1); g.revienta(1); }
        else if (ty === 2) g = bistec([0, 0, 0], .13);
        else g = PM.taza([0, 0, 0], null, { liquido: 0x7a4a2a, vapor: false });
        if (ty === 3) g.scale.setScalar(.45);
        g.s0 = ty === 3 ? .45 : 1; g.a = -Math.PI / 2 + (i / 11 - .5) * 2.6 + Math.PI; g.f = i; sinSombra(g); this.ic.push(g); }
      this.pan = PM.pan([.72, 1.0, .7], { r: .42, tipo: 'rebanada', expr: 'feliz' }); this.ol = PM.olor([.72, 1.35, .8], 0xffd08a);
      this.p = PM.chibi([-.85, .02, .9], { logo: true, boca: 'feliz', mira: 1, escala: .62 }); },
    update(lt, c) {
      const t = tw(lt), tM = c.w('Maillard:') - .2, tc = c.w('crea') - .1, tci = c.w('cientos') - .1, tp = c.w('pan') - .15;
      // la pareja que chocó vibra con la chispa; luego se encoge y sube para dejar lugar al pan
      const ks = ease(cl((t - tp + .2) / .4));
      this.par.position.set(lerp(0, -.15, ks), lerp(1.55, 2.0, ks), .6); this.par.scale.setScalar(Math.max(.001, pop(t, .0, .35) * lerp(1, .55, ks)));
      this.az.update(t, 0, 1); this.pr.update(t, 1, 1); this.az.cara('abierta'); this.pr.cara('abierta');
      this.ch.scale.setScalar(.5 * (1 + .15 * Math.sin(t * 10))); this.ch.rotation.z = t * 1.5;
      // brotan los sabores en abanico (cada vez más con "cientos")
      this.ic.forEach((g, i) => { const t0 = (i < 4 ? tc : tci) + (i % 4) * .12 + (i >= 4 ? Math.floor(i / 4 - 1) * .25 : 0);
        const q = ((t - t0) * .55) % 1, on = t > t0 && t < tp + .1; g.visible = on;
        const R = .35 + q * 1.15; g.position.set(this.par.position.x + Math.cos(g.a) * R * 1.05, this.par.position.y + Math.sin(g.a) * R * .75 - q * q * .25, .7 + (i % 3) * .02);
        g.scale.setScalar(Math.max(.001, g.s0 * Math.min(1, q * 5) * (1 - q * .35))); g.rotation.z = Math.sin(t * 3 + i) * .3; });
      // el pan tostado y su olor; el chibi lo huele feliz
      this.pan.scale.setScalar(pop(t, tp, .4)); this.pan.rotation.z = Math.sin(t * 2.4) * .06; this.ol.update(t, ease(cl((t - tp - .1) / .4)), -.25);
      A.parpadea(this.p, t + .4, .7); respira(this.p, t); habla(this.p, t);
      const kh = ease(cl((t - tp - .1) / .4));
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.3, 1.7, ease(cl((t - tc) / .3))) * (1 - .6 * kh) + Math.sin(t * 5) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - lerp(0, 1.4, ease(cl((t - tci) / .3))) * (1 - kh);
      A.ladea(this.p, .25 * kh, 1); this.p.boca(t > tci && t < tp ? 'abierta' : 'feliz');
      c.ev('whoosh', .05, .4); if (t > tM) c.ev('ding', tM, .5); if (t > tc) c.ev('pop', tc, .4); if (t > tci) c.ev('pop', tci, .4); if (t > tp) c.ev('pop', tp, .5);
      CAM(lt, .35);
      if (t < tci) etiqueta('REACCIÓN DE MAILLARD', [0, 2.55, .9], lt - Math.max(0, tM), 38, '#ffd640', true);
      else if (t < tp) etiqueta('¡CIENTOS DE SABORES!', [0, 2.55, .9], lt - tci, 40, '#ffffff', true);
      else etiqueta('¡PAN TOSTADO!', [0, 2.55, .9], lt - tp, 50, '#ffd640', true);
      rotulo('Reacción de Maillard', 'cientos de sabores', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: seca la carne y no llenes el sartén (o se cuece gris al vapor) ----------
  escena('truco', {
    setup() { const k = cocina();
      this.sa = PM.sartenCarne([-.72, 1.32, .3], { w: 1.15, lleno: true, mango: -1.95 }); this.sb = PM.sartenCarne([.72, 1.32, .3], { w: 1.15, mango: -1.2 });
      this.sa.moja(1); this.sb.moja(1);
      this.sv = group([.6, 2.4, .7]); PM.pz(F.rect(.42, .32, .02), 0xffffff, [0, 0, 0], this.sv, { tinta: .012, papel: .04 });
      [-.1, 0, .1].forEach(y => PM.det(F.rect(.4, .025, .004), 0x8fd3ff, [0, y, .015], this.sv)); this.sv.rotation.z = .15;
      this.xa = PM.marca([-.72, 2.05, .8], false, .9); this.ob = PM.marca([.72, 2.05, .8], true, .9);
      this.p = PM.chibi([0, .02, 1.0], { logo: true, boca: 'feliz', mira: 0, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('seca') - .1, tl = c.w('llenes') - .15, tc = c.w('cuece') - .15;
      [this.sa, this.sb].forEach((s, i) => s.scale.setScalar(pop(t, .02 + i * .1, .4)));
      // la servilleta baja y seca el bistec de la derecha
      const kd = ease(cl((t - ts) / .3)), ku = ease(cl((t - ts - .75) / .3));
      this.sv.position.set(.6 + Math.sin((t - ts) * 14) * .12 * kd * (1 - ku), lerp(2.4, 1.42, kd) + 1.2 * ku, .7); this.sv.visible = t > ts - .05 && ku < 1;
      this.sb.moja(1 - ease(cl((t - ts - .15) / .55)));
      // el sartén lleno se "apachurra" con "llenes"
      this.sa.scale.x *= 1 + .08 * Math.sin(cl((t - tl) / .35) * Math.PI); this.sa.piezas.forEach((a, i) => a.rotation.z = Math.sin(t * 6 + i) * .04 * cl((t - tl) / .2));
      // resultado: lleno y mojado = gris al vapor; seco y con espacio = dorado
      const kc = ease(cl((t - tc) / .5));
      this.sa.gris(kc); this.sa.vapor(t, cl((t - tl) / .4) * .6 + kc * .4); this.sa.carita(t > tc ? 'triste' : 'duda');
      this.sb.dora(kc); this.sb.chispas(t, kc); this.sb.carita(t > tc ? 'feliz' : 'duda');
      this.xa.scale.setScalar(pop(t, tc + .3, .3) * .9); this.ob.scale.setScalar(pop(t, tc + .45, .3) * .9);
      A.parpadea(this.p, t + .9, .6); respira(this.p, t); habla(this.p, t);
      const kl = ease(cl((t - tl) / .3)), kr = ease(cl((t - ts) / .3));
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.2, 1.9, kl) - Math.sin(t * 6) * .05 * kl;
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.9, kr * (1 - kl * .4)) + Math.sin(t * 5) * .05;
      A.ladea(this.p, .2 * (t < tl ? kr : -kl), 1); this.p.boca(t > tc ? 'abierta' : 'feliz');
      c.ev('whoosh', .05, .4); if (t > ts) c.ev('whoosh', ts, .4); if (t > tl) c.ev('pop', tl, .4); if (t > tc + .3) c.ev('crack', tc + .3, .4); if (t > tc + .45) c.ev('ding', tc + .45, .5);
      CAM(lt, .3);
      if (t < tl) etiqueta('¡SÉCALA!', [0, 2.55, .9], lt - Math.max(0, ts), 52, '#8fd3ff', true);
      else if (t < tc) etiqueta('NO LO LLENES', [0, 2.55, .9], lt - tl, 48, '#ffffff', true);
      else { etiqueta('GRIS', [-.85, .78, .9], lt - tc, 40, '#ffffff', true); etiqueta('DORADA', [.85, .78, .9], lt - tc, 40, '#ffd640', true); }
      rotulo('Truco: sécala y', 'no llenes el sartén', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿doradita o suavecita? ----------
  escena('remate', {
    setup() { const k = cocina(); ({ co: this.co, to: this.to } = comalTortilla(k, .95, .9, { tostada: .8, k: .2 }));
      this.p = PM.chibi([0, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'DORADITA', 0xffb22e, '#b8692e'], [1, 'SUAVECITA', 0x3d9bff, '#2b5fd6']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('doradita') - .2, tb = c.w('suavecita?') - .2;
      this.co.fuego(1, t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Cómo la quieres?', 'doradita o suavecita', lt - .05, RY);
    }
  });
  P.cierre();
}
