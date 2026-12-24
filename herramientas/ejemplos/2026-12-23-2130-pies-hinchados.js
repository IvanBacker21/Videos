// Short 23-dic 21:30 (largo ~39 s) · CARTULINA CHIBI · ¿Por qué después de un viaje largo ya no te entran los zapatos?
// Al ir sentado horas sin moverte, la sangre de las piernas sube con más trabajo: los músculos de la pantorrilla la empujan al caminar
// (bomba muscular). Quieto, se estanca y algo de líquido sale a los tejidos de pies y tobillos. La culpa principal es la inactividad
// (no la altura del avión): pasa igual en camión o carretera. Truco: mover los tobillos, caminar cada que se pueda. Si se hincha una sola
// pierna y duele: al médico (posible coágulo). Fuentes: Mayo Clinic (Pies hinchados durante viajes aéreos), UNAM Global (¿Por qué se hinchan los pies?).
// Pieza nueva: PM.piernaCorte (corte de pierna con vena, compuertas, músculo-bomba chibi, sangre que sube o se estanca, líquido e hinchazón).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-23-2130-pies-hinchados.json OUT ../ejemplos/2026-12-23-2130-pies-hinchados.js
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
  const fondo = () => { ambiente({ top: 0xbfe3f5, bottom: 0xbfe3f5, fog: 0xbfe3f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 }); PM.diorama(); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); };
  const cabina = (o = {}) => { ambiente({ top: 0xeef0f5, bottom: 0xeef0f5, fog: 0xeef0f5, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.avionCabina(o); luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.5, radio: 6 }); return c; };
  const prota = (pos, es = .62, o = {}) => PM.chibi(pos, { logo: true, boca: 'feliz', mira: 0, escala: es, pantalon: 0x7b5cff, ...o });
  // tenis suelto de cartulina (punta a +x)
  const tenis = (pos, s = 1, parent = null) => { const g = group(pos, parent); g.scale.setScalar(s);
    PM.pz(F.rect(.62, .07, .03), 0xffffff, [.02, -.1, 0], g, { tinta: .01, papel: false });
    PM.pz(P.blob ? P.blob([[-.3, -.08], [-.3, .12], [-.12, .2], [.05, .1], [.25, .02], [.32, -.08]]) : F.rect(.6, .25, .05), VE, [0, 0, .01], g, { tinta: .014, papel: .04 });
    for (const x of [-.06, .04, .14]) PM.pz(F.rect(.06, .02, 0), 0xffffff, [x, .1 - (x + .06) * .3, .03], g, { tinta: false, papel: false });
    return g; };
  // pies hinchados en un chibi (descalzo + escala)
  const C0 = new THREE.Color(0xe8b48c), C1 = new THREE.Color(0xff8f8f);
  const tinta = (f, k) => { const m = f.children[0].children[0].material; m.color.copy(C0).lerp(C1, k); };
  const piesGordos = (p) => { PM.descalzo(p); const fs = p.piernas.map(pi => pi.children[pi.children.length - 1]); return k => fs.forEach(f => { f.scale.set(1 + .75 * k, 1 + 1.1 * k, 1); tinta(f, .55 * k); }); };

  // ---------- 1 · gancho: el chibi baja del viaje con los pies inflados y el tenis no le entra ----------
  escena('gancho', {
    setup() { fondo();
      this.ma = PM.caja([1.0, .32, -.3], .62, .6, 0xff6b5b); PM.pz(F.rect(.3, .06, .03), 0x8a3a30, [0, .34, .01], this.ma, { tinta: .01, papel: false });
      this.p = prota([-.35, .02, .3], .66); this.pg = piesGordos(this.p);
      const br = this.p.brazos[1]; this.h = group([0, -.5, .08], br); this.tn = tenis([.15, 0, .02], 1.3, this.h);
      this.N = cartel([.45, 2.35, .9], '¡NO ENTRA!', RO, '#b3261e', 1.25, .4); },
    update(lt, c) {
      const t = tw(lt), tl = c.w('largo') - .2, te = c.w('entran') - .1, tz = c.w('zapatos?') - .1, p = this.p, br = p.brazos[1];
      this.pg(.55 + .45 * ease(cl((t - tl) / .6)) + Math.sin(t * 5) * .03);
      const k = ease(cl((t - .1) / .4)); br.rotation.z = br.r0 + lerp(.2, 1.1, k) + (t > te ? Math.sin(t * 14) * .12 : 0); this.h.rotation.z = -br.rotation.z + .2;
      this.N.scale.setScalar(pop(t, tz)); this.N.rotation.z = Math.sin(t * 2.4) * .05; if (t > tz) c.ev('pop', tz, .4); if (t > te) c.ev('click', te, .3);
      A.parpadea(p, t, .9); respira(p, t, .02); if (t < tz) habla(p, t);
      p.boca(t > te ? 'abierta' : 'feliz'); A.preocupa(p, t > te ? .8 : .2); A.ladea(p, t > tz ? .25 : 0, -1);
      cam([0, 1.2, lerp(10.6, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Ya no te entran?', 'después de un viaje largo', lt - .05, RY);
    }
  });

  // ---------- 2 · sentado: en el avión, horas sin moverse (reloj que corre) ----------
  escena('sentado', {
    setup() { this.c = cabina({ ventanas: [-1.25, 1.3] }); this.a = this.c.asiento(-.3);
      this.p = this.a.sienta(prota([0, 0, 0], .62, { mira: 1 }));
      this.cr = PM.cronometro([.62, 1.85, .8], { r: .28, color: AZ });
      this.L = cartel([.45, 2.45, .9], 'HORAS SENTADO', MO, '#5a2bb3', 1.35, .32); },
    update(lt, c) {
      const t = tw(lt), th = c.w('horas') - .1, tp = c.w('piernas.') - .1, p = this.p;
      this.c.update(t, 1);
      this.cr.scale.setScalar(pop(t, th - .3)); this.cr.update(t > th - .3 ? (t - th + .3) * 2.2 : 0, 1); if (t > th - .3) c.ev('ding', th - .3, .3);
      this.L.scale.setScalar(pop(t, th)); this.L.rotation.z = Math.sin(t * 2.4) * .04; if (t > th) c.ev('pop', th, .3);
      A.parpadea(p, t, .4); habla(p, t, 1); p.boca(t > tp ? 'apretada' : 'abierta'); A.preocupa(p, t > tp ? .5 : 0);
      p.brazos[1].rotation.z = p.brazos[1].r0 + .3 + Math.sin(t * 2) * .05; p.head.rotation.z = p.head.r0 + Math.sin(t * 1.3) * .06;
      cam([-.15, 1.2, lerp(10.2, 9.8, ease(cl(lt / 4)))], [-.15, 1.15, 0], 34);
      rotulo('Horas sin moverte', 'en el camión o el avión', lt - .05, RY);
    }
  });

  // ---------- 3 · bomba: al caminar la pantorrilla aprieta y la sangre sube al corazón ----------
  escena('bomba', {
    setup() { fondo();
      this.k = PM.piernaCorte([-.45, -.3, .4], { s: 1.05 });
      this.B = cartel([.85, 1.45, .9], 'BOMBA', RO, '#b3261e', .95, .36);
      this.S = cartel([.78, 2.3, .9], 'SANGRE ↑', AZ, '#1f4fbf', 1.05, .34);
      this.p = prota([.95, .02, .5], .36); },
    update(lt, c) {
      const t = tw(lt), ts = c.w('sangre') - .1, tpa = c.w('pantorrillas') - .1, te = c.w('empujen') - .1, tc = c.w('caminar.') - .1;
      const kb = ease(cl((t - tpa) / .4)); this.k.bomba(t, kb); this.k.sangre(t, .25 + .75 * ease(cl((t - te) / .5)));
      this.S.scale.setScalar(pop(t, ts)); this.S.rotation.z = Math.sin(t * 2.4) * .04; if (t > ts) c.ev('pop', ts, .3);
      this.B.scale.setScalar(pop(t, tpa + .2)); this.B.rotation.z = -Math.sin(t * 2.4) * .04; if (t > tpa + .2) c.ev('pop', tpa + .2, .3);
      this.k.cor.scale.setScalar(1 + .12 * Math.max(0, Math.sin(t * 8)) * kb);
      const p = this.p; A.parpadea(p, t, 1.4); A.anda(p, t, t > tc - .6 ? 1 : 0, .02); if (t <= tc - .6) respira(p, t, .02, 1); p.boca('feliz');
      p.position.x = .95 + (t > tc - .6 ? Math.sin((t - tc) * 2) * .06 : 0);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Tus pantorrillas', 'empujan la sangre', lt - .05, RY);
    }
  });

  // ---------- 4 · estanca: sentado la bomba se apaga; la sangre se queda abajo y sale líquido al tobillo ----------
  escena('estanca', {
    setup() { fondo();
      this.k = PM.piernaCorte([-.45, -.3, .4], { s: 1.05 });
      this.Z = cartel([.82, 1.55, .9], 'APAGADA', MO, '#5a2bb3', 1.05, .34);
      this.L = cartel([.92, .55, .9], 'LÍQUIDO', AZ, '#1f4fbf', .95, .32); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('apaga:') - .1, te = c.w('estanca') - .1, tl = c.w('líquido') - .1, tt = c.w('tobillos.') - .1;
      const ko = 1 - ease(cl((t - ta) / .4)); this.k.bomba(t, ko); this.k.sangre(t, ko * .9 * (1 - ease(cl((t - te) / .6))));
      this.Z.scale.setScalar(pop(t, ta)); this.Z.rotation.z = Math.sin(t * 2.4) * .04; if (t > ta) c.ev('impact', ta, .3);
      this.k.liquido(t, ease(cl((t - tl) / .5))); this.k.hincha(ease(cl((t - tl) / 1.4)));
      this.L.scale.setScalar(pop(t, tl)); this.L.rotation.z = -Math.sin(t * 2.4) * .04; if (t > tl) c.ev('pop', tl, .3);
      if (t > tt) c.ev('whoosh', tt, .3);
      cam([0, 1.2, lerp(10.2, 9.7, ease(cl(lt / 5)))], [0, 1.0, 0], 34);
      rotulo('Se estanca', 'y se te hinchan', lt - .05, RY);
    }
  });

  // ---------- 5 · altura: no es la altura del avión (tache); en carretera pasa igual: la culpa es estar quieto ----------
  escena('altura', {
    setup() { fondo();
      this.av = PM.estelaAvion([-.55, 1.95, .2], { largo: 1.2, escala: .8 });
      this.xa = PM.marca([-.5, 1.95, 1.0], false, .5);
      this.AL = cartel([-.5, 2.5, .9], 'ALTURA', AZ, '#1f4fbf', .95, .32);
      this.ca = PM.carro([2.6, .02, .3], { escala: .42, color: 0xff6b5b }); this.p = this.ca.sube(prota([0, 0, 0], .5, { mira: 1 }), -.4);
      this.cam0 = PM.camino({ y: .05, z: -.9 });
      this.Q = cartel([.45, 1.32, .9], 'ESTAR QUIETO', RO, '#b3261e', 1.4, .36);
      this.ok = PM.marca([1.2, 1.32, 1.0], true, .3); },
    update(lt, c) {
      const t = tw(lt), tal = c.w('altura') - .2, tca = c.w('carretera') - .3, tcu = c.w('culpa') - .1;
      this.av.position.x = -.5 + Math.sin(t * .8) * .1; this.av.update?.(t, .2, 1, 0); this.av.position.y = 2.0 + Math.sin(t * 2) * .03;
      this.AL.scale.setScalar(pop(t, tal - .2)); this.AL.rotation.z = Math.sin(t * 2.4) * .04; this.xa.scale.setScalar(.5 * pop(t, tal + .3)); if (t > tal + .3) c.ev('impact', tal + .3, .35);
      const kc = ease(cl((t - tca) / .9)); this.ca.position.x = lerp(2.6, .15, kc); this.ca.update(t, kc < 1 ? 1 : .4); this.cam0.update(t, .5); if (t > tca) c.ev('whoosh', tca, .4);
      const p = this.p; A.parpadea(p, t, .7); p.boca(t > tcu ? 'apretada' : 'feliz'); A.preocupa(p, t > tcu ? .6 : 0);
      this.Q.scale.setScalar(pop(t, tcu)); this.Q.rotation.z = Math.sin(t * 2.4) * .04; if (t > tcu) c.ev('pop', tcu, .35);
      this.ok.scale.setScalar(.3 * pop(t, tcu + .5));
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('No es la altura', 'la culpa es estar quieto', lt - .05, RY);
    }
  });

  // ---------- 6 · truco: mueve los tobillos (pedal) y la bomba se prende; luego párate a caminar ----------
  escena('truco', {
    setup() { this.c = cabina({ ventanas: [-1.25, 1.3] });
      this.k = PM.piernaCorte([-.75, -.2, .5], { s: .9 });
      this.ped = group([-.35, -.25, .45]); PM.pz(F.rect(.42, .12, .03), 0x34313d, [0, 0, 0], this.ped, { tinta: .012, papel: false });
      this.A1 = cartel([.75, 2.3, .9], 'ACELERADOR', AM, '#8a5a00', 1.25, .34);
      this.p = prota([2.2, .02, .4], .55); this.p.visible = false;
      this.C = cartel([.75, 1.75, .9], '¡CAMINA!', VE, '#0d6b58', 1.05, .34); },
    update(lt, c) {
      const t = tw(lt), tt = c.w('tobillos') - .2, ta = c.w('acelerador,') - .1, tp = c.w('párate') - .1, tc = c.w('caminar') - .1;
      this.c.update(t, 1);
      const kf = ease(cl((t - tt) / .3)); const fl = Math.max(0, Math.sin(t * 7)) * .35 * kf; this.k.flex(fl); this.ped.rotation.z = -fl * .6; this.ped.position.y = -.25 - fl * .1;
      this.k.bomba(t, kf); this.k.sangre(t, .2 + .8 * kf); this.k.hincha(.6 * (1 - ease(cl((t - ta) / 1.6))));
      this.A1.scale.setScalar(pop(t, ta - .2)); this.A1.rotation.z = Math.sin(t * 2.4) * .04; if (t > ta - .2) c.ev('pop', ta - .2, .3);
      const kp = ease(cl((t - tp) / .5)); this.p.visible = t > tp; this.p.position.x = lerp(2.2, .9, kp); A.anda(this.p, t, t > tp ? 1 : 0, .02);
      A.parpadea(this.p, t, .6); this.p.boca('feliz');
      this.C.scale.setScalar(pop(t, tc)); this.C.rotation.z = -Math.sin(t * 2.4) * .04; if (t > tc) c.ev('pop', tc, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 5)))], [0, 1.15, 0], 34);
      rotulo('Mueve los tobillos', 'y camina cada que puedas', lt - .05, RY);
    }
  });

  // ---------- 7 · médico: si solo se hincha UNA pierna y duele → al médico ----------
  escena('medico', {
    setup() { fondo();
      this.p = prota([-.45, .02, .3], .66); PM.descalzo(this.p); this.f = this.p.piernas[1].children[this.p.piernas[1].children.length - 1];
      this.M = cartel([.7, 2.2, .9], 'VE AL MÉDICO', RO, '#b3261e', 1.3, .4);
      this.ay = cartel([.35, .55, .9], '¡AY!', RO, '#b3261e', .62, .3);
      this.cz = group([.7, 1.6, .95]); PM.pz(F.rect(.4, .4, .05), 0xffffff, [0, 0, 0], this.cz, { tinta: .014, papel: .04 }); PM.pz(F.rect(.28, .09, .02), 0xe8283f, [0, 0, .02], this.cz, { tinta: false, papel: false }); PM.pz(F.rect(.09, .28, .02), 0xe8283f, [0, 0, .025], this.cz, { tinta: false, papel: false }); },
    update(lt, c) {
      const t = tw(lt), tu = c.w('una') - .2, td = c.w('duele,') - .1, tm = c.w('médico.') - .3, p = this.p;
      const kh = ease(cl((t - tu) / .5)); this.f.scale.set(1 + 1.0 * kh, 1 + 1.4 * kh, 1); tinta(this.f, .75 * kh);
      this.ay.scale.setScalar(pop(t, td)); this.ay.rotation.z = Math.sin(t * 9) * .08;
      A.parpadea(p, t, .3); respira(p, t, .02); if (t < td) habla(p, t);
      p.boca(t > td ? 'apretada' : 'abierta'); A.preocupa(p, t > td ? 1 : .3); if (t > td && t < td + .6) A.tiembla(p, t, .6, -.45); else p.position.x = -.45;
      const b0 = p.brazos[0]; b0.rotation.z = b0.r0 + (t > td ? -.5 : 0);
      this.cz.scale.setScalar(pop(t, tm - .2)); this.cz.rotation.z = Math.sin(t * 3) * .06; if (t > tm - .2) c.ev('ding', tm - .2, .3);
      this.M.scale.setScalar(pop(t, tm)); this.M.rotation.z = Math.sin(t * 2.4) * .04; if (t > tm) c.ev('pop', tm, .3);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Solo una pierna?', 'y te duele: al médico', lt - .05, RY);
    }
  });

  // ---------- 8 · remate: ¿te quitas los zapatos o te los dejas? ----------
  escena('remate', {
    setup() { fondo();
      this.p = prota([-.05, .02, .4], .72);
      this.ls = [[0, 'ME LOS QUITO', AM, '#8a5a00'], [1, 'ME LOS DEJO', VE, '#0d6b58']].map(([i, tx, bo, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.2, .02], tx, { w: 1.25, h: .5, hilos: false, color: 0xffffff, borde: bo, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('quitas') - .2, tb = c.w('dejas') - .2;
      A.parpadea(this.p, t, 1.1); this.p.position.x = -.05 + Math.sin(t * 1.5) * .05; this.p.position.y = .02;
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > tb ? .6 : .2);
      this.p.boca(t > tb + .4 ? 'apretada' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3)))], [0, 1.15, 0], 34);
      rotulo('¿Te los quitas?', 'en el viaje en carretera', lt - .05, RY);
    }
  });
  P.cierre();
}
