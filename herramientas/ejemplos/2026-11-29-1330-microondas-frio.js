// Short 29-nov 13:30 · CARTULINA CHIBI: ¿por qué el microondas deja la comida hirviendo por fuera y helada en medio?
// Mito: no calienta de adentro hacia afuera. Las microondas solo penetran unos dos centímetros (más o menos de uno a tres); el centro se
// calienta después, por conducción, con el calor de las orillas. Truco: acomodar la comida como dona (hueco al centro) y menear a la mitad.
// Fuentes: COMSOL (Why does a microwave heat food unevenly?), Today I Found Out (Microwaves don't cook from the inside out), xkcd what-if 131.
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-11-29-1330-microondas-frio.json OUT ../ejemplos/2026-11-29-1330-microondas-frio.js
import { kitPapel } from '../motor3d/papel.js';
import { kitPM } from '../motor3d/papel_pm.js';
export async function build(E) {
  const { THREE, group, cam, ambiente, rotulo, etiqueta, escena, ease, eout, spring, lerp, cl } = E;
  const P = kitPapel(E), { F, luces, tw } = P;
  const PM = kitPM(P, THREE, group), { A } = PM;
  const RY = 1600, PARED = 0xfbe6c8;
  const cocina = (o) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); const k = PM.cocina(o);
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return k; };
  const CAM = (lt, d = 0) => cam([0, 1.2, lerp(10.4, 10.4 - d, ease(cl(lt / 4)))], [0, 1.15, 0], 34);
  const pop = (t, t0, d = .35) => t < t0 ? .001 : Math.max(.001, spring(cl((t - t0) / d), 1.4, 7));
  const habla = (p, t, f = 0) => { p.head.rotation.z = p.head.r0 + Math.sin(t * 7 + f) * .05; };
  const respira = (p, t, y0 = .02, f = 0) => { p.position.y = y0 + Math.abs(Math.sin(t * 2.6 + f)) * .02; };
  const sinSombra = g => { g.traverse(m => { if (m.isMesh) m.castShadow = false; }); return g; };
  // tenedor de cartulina (puntas hacia abajo, punta en y = 0)
  const tenedor = (pos) => { const g = group(pos); PM.pz(F.rect(.07, .62, .02), 0xc9cfdb, [0, .5, 0], g, { tinta: .01, papel: .03 });
    PM.pz(F.rect(.2, .07, .02), 0xc9cfdb, [0, .18, 0], g, { tinta: .01, papel: false });
    [-.075, -.025, .025, .075].forEach(x => PM.pz(F.rect(.03, .2, .01), 0xc9cfdb, [x, .07, 0], g, { tinta: .008, papel: false })); return g; };
  // cubito de hielo con brillo
  const hielo = (pos, s = 1) => { const g = group(pos); g.scale.setScalar(s); PM.pz(F.rect(.26, .24, .05), 0x8fd3ff, [0, 0, 0], g, { tinta: .016, papel: .05 });
    PM.det(F.rect(.06, .12, .02), 0xffffff, [-.07, .03, .02], g); PM.det(F.circ(.025), 0xffffff, [.07, -.06, .02], g); return g; };

  // ---------- 1 · gancho: sale del micro hirviendo… y en medio, ¡hielo! ----------
  escena('gancho', {
    setup() { const k = this.k = cocina();
      this.m = PM.microondas([.62, k.topY, -1.0], { w: 1.05 });
      this.pl = PM.platoComida([-.02, k.topY + .05, -.75], { w: 1.0 });
      this.oc = PM.ondasCalor([-.02, k.topY + .3, -.6], null, { color: 0xff5b4d, largo: .3 });
      this.f = tenedor([-.02, 2.6, -.5]); this.h = hielo([0, -.1, .06], 1.5); this.f.add(this.h);
      this.p = PM.chibi([-.82, .02, .35], { logo: true, boca: 'feliz', mira: 1, escala: .8 }); },
    update(lt, c) {
      const t = tw(lt), tp = .9, th = c.w('hirviendo') - .2, tl = c.w('helada') - .25;
      // el micro trabaja, pita y aparece el plato humeante
      this.m.update(t, t < tp ? 1 : 0); this.pl.scale.setScalar(pop(t, tp + .15, .4)); this.pl.vapor(t, 1);
      this.oc.update(t, cl((t - th) / .3)); this.oc.visible = t > th;
      // el tenedor baja, pica el centro y sube con un cubito de hielo
      const kb = ease(cl((t - (tl - .45)) / .4)), ks = ease(cl((t - tl - .1) / .45));
      this.f.position.y = lerp(2.6, this.k.topY + .12, kb) + .55 * ks; this.f.visible = t > tl - .5;
      this.h.visible = t > tl; this.h.scale.setScalar(1.5 * pop(t, tl, .3)); this.f.rotation.z = Math.sin(t * 6) * .04 * ks;
      A.parpadea(this.p, t + 1.3, .3); respira(this.p, t); habla(this.p, t);
      const kh = ease(cl((t - tl) / .3));
      this.p.boca(t > tl ? 'abierta' : t > th ? 'feliz' : 'feliz'); A.preocupa(this.p, kh);
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.25, 1.0, eout(cl((t - th) / .35))) + Math.sin(t * 5) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.15, 1.2, kh) - Math.sin(t * 8) * .05 * kh;
      this.p.position.x = -.82 + Math.sin(t * 22) * .012 * kh;
      if (t > tp) c.ev('ding', tp, .4); if (t > th) c.ev('pop', th, .4); if (t > tl) c.ev('crack', tl, .5);
      CAM(lt, .4);
      if (t > th && t < tl) etiqueta('¡HIRVIENDO!', [0, 2.55, .9], lt - th, 46, '#ff6b5b', true);
      if (t > tl) etiqueta('¡HELADA EN MEDIO!', [0, 2.55, .9], lt - tl, 46, '#8fd3ff', true);
      rotulo('¿Por qué el centro', 'queda FRÍO?', lt - .05, RY);
    }
  });

  // ---------- 2 · mito: NO calienta desde adentro; las ondas solo entran ~2 cm ----------
  escena('mito', {
    setup() { cocina();
      this.cc = PM.comidaCorte([.2, .55, .5], { r: 1.0, pw: 2.2 }); sinSombra(this.cc);
      this.fa = PM.flechaAire([.2, .78, .7], null, 1.6); this.fa.rotation.z = Math.PI / 2; this.fa.color(0xff8a3d); sinSombra(this.fa);
      this.x = PM.marca([.2, 1.5, .8], false, 1.1);
      // regla: corchete que mide la capa de afuera (lado derecho)
      this.reg = group([.2 + 1.0 * .91, .55 + .08, .75]); PM.pz(F.rect(.16, .03, .01), 0x1f1b2e, [0, -.03, 0], this.reg, { tinta: false, papel: .02 });
      PM.pz(F.rect(.03, .14, .01), 0x1f1b2e, [-.08, 0, 0], this.reg, { tinta: false, papel: .02 }); PM.pz(F.rect(.03, .14, .01), 0x1f1b2e, [.08, 0, 0], this.reg, { tinta: false, papel: .02 });
      this.p = PM.chibi([-1.2, .02, 1.0], { logo: true, boca: 'feliz', mira: 1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), tn = c.w('no') - .1, to = c.w('ondas') - .15, te = c.w('entran') - .1, td = c.w('dos') - .15;
      this.cc.scale.setScalar(pop(t, .02, .4));
      // flecha "de adentro hacia afuera" con tache, y luego se va
      const kf = pop(t, tn, .35) * (1 - ease(cl((t - to + .1) / .3))), kx = pop(t, tn + .35, .35) * (1 - ease(cl((t - to + .1) / .3)));
      this.fa.scale.setScalar(Math.max(.001, 1.6 * kf)); this.x.scale.setScalar(Math.max(.001, 1.1 * kx)); this.x.rotation.z = Math.sin(t * 5) * .08;
      // las microondas entran solo por la orilla y la calientan
      this.cc.ondas(t - to, ease(cl((t - to) / .3))); this.cc.calor(ease(cl((t - te) / Math.max(.4, td - te + .2))), 0); this.cc.flechas(0, 0);
      this.reg.scale.setScalar(pop(t, td, .35));
      A.parpadea(this.p, t + .7, .5); respira(this.p, t, .02); habla(this.p, t);
      const kp = ease(cl((t - tn) / .3)); this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.9, kp) + Math.sin(t * 6) * .06;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - Math.sin(t * 2.5) * .05; this.p.boca(t > td ? 'abierta' : 'feliz'); A.ladea(this.p, .2 * kp, -1);
      c.ev('whoosh', .05, .4); if (t > tn) c.ev('pop', tn, .4); if (t > tn + .35) c.ev('crack', tn + .35, .4); if (t > to) c.ev('whoosh', to, .6); if (t > td) c.ev('ding', td, .5);
      CAM(lt, .3);
      if (t > tn && t < to) etiqueta('NO EMPIEZA ADENTRO', [0, 2.55, .9], lt - tn, 42, '#ffffff', true);
      if (t > to && t < td) etiqueta('MICROONDAS', [0, 2.55, .9], lt - to, 44, '#ffd640', true);
      if (t > td) etiqueta('¡SOLO ~2 CM!', [0, 2.55, .9], lt - td, 50, '#ffd640', true);
      if (t < to) rotulo('Mito: no calienta', 'desde adentro', lt - .05, RY);
      else rotulo('Las ondas solo', 'entran unos 2 cm', lt - to, RY);
    }
  });

  // ---------- 3 · el centro se calienta después, con el calor de las orillas ----------
  escena('centro', {
    setup() { cocina();
      this.cc = PM.comidaCorte([.2, .55, .5], { r: 1.0, pw: 2.2 }); sinSombra(this.cc); this.cc.calor(1, 0);
      this.p = PM.chibi([-1.2, .02, 1.0], { logo: true, boca: 'feliz', mira: 1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), tc = c.w('centro') - .1, td = c.w('después,') - .1, tca = c.w('calor') - .15, tor = c.w('orillas.') - .1;
      const k = cl((t - td) / Math.max(1, tor + .7 - td));
      this.cc.calor(1, k); this.cc.flechas(t, ease(cl((t - td + .3) / .4))); this.cc.ondas(t, 0);
      this.cc.scale.setScalar(1 + .03 * Math.sin(cl((t - tca) / .4) * Math.PI));
      // el protagonista espera golpeando el pie y se alegra cuando el centro ya está caliente
      A.parpadea(this.p, t + .2, .8); respira(this.p, t); habla(this.p, t);
      this.p.position.y = .02 + Math.abs(Math.sin(t * 6)) * .025 * (1 - k);
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.3, 1.8, ease(cl((t - tc) / .3))) * (1 - .5 * k) + Math.sin(t * 4) * .05;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - .2 - lerp(0, 1.4, ease(cl((t - tor) / .3)));
      this.p.boca(k > .9 ? 'feliz' : t > tc ? 'abierta' : 'feliz'); A.preocupa(this.p, (1 - k) * .4);
      c.ev('whoosh', .05, .4); if (t > td) c.ev('pop', td, .4); if (t > tca) c.ev('pop', tca, .4); if (t > tor + .6) c.ev('ding', tor + .6, .5);
      CAM(lt, .35);
      if (t < tca) etiqueta('EL CENTRO, DESPUÉS…', [0, 2.55, .9], lt - Math.max(0, tc), 42, '#8fd3ff', true);
      else etiqueta('¡CALOR DE LAS ORILLAS!', [0, 2.55, .9], lt - tca, 40, '#ff8a3d', true);
      rotulo('El centro se calienta', 'poquito a poco', lt - .05, RY);
    }
  });

  // ---------- 4 · truco: acomódalo como dona y menéale a la mitad ----------
  escena('truco', {
    setup() { cocina();
      this.pl = PM.platoComida([.3, .75, .6], { w: 2.1 }); sinSombra(this.pl);
      this.p = PM.chibi([-1.2, .02, 1.0], { logo: true, boca: 'feliz', mira: 1, escala: .5 }); },
    update(lt, c) {
      const t = tw(lt), td = c.w('dona') - .15, tm = c.w('menéale') - .1, tmi = c.w('mitad.') - .1;
      this.pl.scale.setScalar(pop(t, .02, .4)); this.pl.vapor(t, 1);
      this.pl.dona(cl((t - td) / .4)); this.pl.menea(t - tm, ease(cl((t - tm) / .25)));
      A.parpadea(this.p, t + .9, .6); respira(this.p, t); habla(this.p, t);
      const kp = ease(cl((t - .2) / .3)), kpul = ease(cl((t - tmi) / .3));
      this.p.brazos[1].rotation.z = this.p.brazos[1].r0 + lerp(.2, 1.8, kp) + Math.sin(t * 6) * .06;
      this.p.brazos[0].rotation.z = this.p.brazos[0].r0 - lerp(.2, 2.3, kpul) - Math.sin(t * 7) * .05 * kpul;
      this.p.boca(t > td ? 'abierta' : 'feliz'); A.ladea(this.p, .2 * kp, -1);
      c.ev('whoosh', .05, .4); if (t > td) c.ev('pop', td, .4); if (t > tm) c.ev('whoosh', tm, .6); if (t > tmi) c.ev('ding', tmi, .5);
      CAM(lt, .3);
      etiqueta(t < tm ? 'COMO DONA' : '¡MENÉALE A LA MITAD!', [0, 2.55, .9], lt - (t < tm ? Math.max(0, td) : tm), t < tm ? 50 : 42, t < tm ? '#ffd640' : '#ffffff', true);
      rotulo('Truco: acomódalo', 'como dona', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿le meneas a la mitad o esperas a que pite? ----------
  escena('remate', {
    setup() { const k = cocina();
      this.m = PM.microondas([.95, k.topY, -1.0], { w: .9 });
      this.p = PM.chibi([0, .02, .35], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'LE MENEO', 0x3d9bff, '#2b5fd6'], [1, 'HASTA QUE PITE', 0xff6b5b, '#e0453a']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.45, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('meneas') - .2, tb = c.w('dejas') - .2, tsi = c.w('mitad'), tno = c.w('pite?');
      this.m.update(t, t < tno ? 1 : 0); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35) * (1 + .18 * Math.sin(cl((t - [tsi, tno][i]) / .3) * Math.PI))); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6); if (t > tsi) c.ev('whoosh', tsi, .4); if (t > tno) c.ev('ding', tno, .4);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Le meneas a la mitad', 'o esperas el pip?', lt - .05, RY);
    }
  });
  P.cierre();
}
