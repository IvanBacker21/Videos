// Short 14-dic 18:00 · CARTULINA CHIBI · Navidad Cósmica ep. 16: ¿por qué las luces de Navidad te ponen de buenas?
// Hougaard y otros (BMJ 2015, edición navideña): estudio chiquito (20 personas) y medio en broma en Copenhague: con imágenes navideñas,
// a quienes celebran la Navidad se les activaron más zonas del cerebro. La pista más sólida: la nostalgia sube el ánimo (Wildschut y otros, 2006).
// Piezas nuevas: PM.escaner (resonancia de cartulina con camilla y pantallita) y PM.zonasCerebro (zonas doradas que se encienden en PM.cerebro).
// Render: cd herramientas/motor3d && PR=1.5 node render3d.js ../ejemplos/2026-12-14-1800-luces-navidad.json OUT ../ejemplos/2026-12-14-1800-luces-navidad.js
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

  // ---- escenario: sala navideña de noche con serie de luces en la pared ----
  const sala = (o = {}) => { ambiente({ top: PARED, bottom: PARED, fog: PARED, near: 80, far: 160, sunInt: .01, hemiInt: .01 });
    const c = PM.cuarto({ noche: true, ventana: [-.95, 1.8], cuadro: [6, 1.7, -2.6] });
    PM.det(F.poly([[-.55, -.525], [.55, -.525], [.55, -.27], [.3, -.2], [.02, -.3], [-.28, -.18], [-.55, -.26]]), 0xffffff, [0, 0, .025], c.ventana);
    const cp = PM.copos({ n: 7, x0: -1.4, x1: -.5, y0: 1.35, y1: 2.25, z: -2.46 });
    c.ventana.abre(1); const pi = o.arbol !== false ? PM.pinoNavidad([1.3, 0, -2.2], { s: 1.05 }) : null;
    const sl = PM.serieLuces([0, 2.62, -2.5], { modo: 'recta', largo: 3.6, fase: 1 });
    luces({ pos: [-3, 5, 8], hemi: 1.75, sol: 1.45, radio: 6 });
    return { update(t, on = 1) { c.update(t); cp.update(t, 1); pi?.update(t); sl.update(t, on); } }; };
  // corazoncitos que salen alrededor de una cabeza: update(t, k)
  const corazones = (parent, y = .3) => { const g = group([0, y, .06], parent);
    g.cs = [0, 1, 2, 3].map(i => PM.det(F.corazon(.2), i % 2 ? 0xff5d8f : 0xff8fb1, [Math.cos(i * 1.57 + .6) * .6, Math.sin(i * 1.57 + .6) * .45, 0], g));
    g.update = (t, k) => g.cs.forEach((e, i) => { e.visible = k > .02; const f = (t * .8 + i * .25) % 1; e.scale.setScalar(Math.max(.001, k * (.7 + .4 * Math.abs(Math.sin(t * 4 + i))))); e.position.y = Math.sin(i * 1.57 + .6) * .45 + f * .12; });
    g.update(0, 0); return g; };
  // banderita de Dinamarca en su palito
  const bandera = pos => { const g = group(pos);
    PM.pz(F.rect(.035, .62, .01), 0x8a5a3a, [-.3, -.18, -.02], g, { tinta: .012, papel: .03 });
    const b = group([0, 0, 0], g); g.tela = b; PM.pz(F.rect(.58, .4, .03), 0xd2102e, [0, 0, 0], b, { tinta: .014, papel: .05 });
    PM.det(F.rect(.075, .4, .01), 0xffffff, [-.08, 0, .016], b); PM.det(F.rect(.58, .075, .01), 0xffffff, [0, 0, .02], b); return g; };
  // arbolito para la pantallita del escáner
  const arbolito = parent => { const g = group([0, -.12, .03], parent);
    PM.det(F.poly([[0, .27], [.16, 0], [-.16, 0]]), 0x2e8b57, [0, 0, 0], g); PM.det(F.rect(.05, .06, .01), 0x7a5232, [0, -.03, 0], g);
    PM.det(F.estrella(5, .05, .022), 0xffc83d, [0, .28, .004], g); for (const [x, y, c] of [[-.05, .07, 0xff5b5b], [.06, .12, 0x3d9bff], [-.02, .18, 0xffc83d]]) PM.det(F.circ(.022), c, [x, y, .004], g); return g; };
  const FAN = { ropa: 0xe8283c, pelo: 'cola', colPelo: 0x6a3a1a, boca: 'feliz' }, OTRO = { ropa: 0x8a93a8, colPelo: 0x1f1a14, boca: 'apretada' };
  // escáner a la izquierda con un chibi acostado y cerebro a la derecha
  const estudio = (self, quien) => { self.e = PM.escaner([-.36, .05, .2], { s: .78 }); self.e.ar = arbolito(self.e.pantalla);
    self.p = PM.chibi([0, 0, 0], { ...quien, escala: .6, mira: 0 }); self.piv = PM.acuesta(self.p, self.e, -.5);
    self.c = PM.cerebro([1.0, 1.62, .4], .38, { expr: 'feliz' }); self.z = PM.zonasCerebro(self.c, { r: .38, n: 4 }); };

  // ---------- 1 · gancho: se prenden las luces y le sale una sonrisa enorme con corazoncitos ----------
  escena('gancho', {
    setup() { this.s = sala(); this.p = PM.chibi([-.1, .02, .55], { logo: true, boca: 'feliz', mira: 0, escala: .78 }); this.h = corazones(this.p.head, .15); },
    update(lt, c) {
      const t = tw(lt), tlu = c.w('luces') - .15, tbu = c.w('buenas?') - .1;
      const on = t > tlu ? 1 : 0; this.s.update(t, on); respira(this.p, t); A.parpadea(this.p, t + 1.3, .3);
      const ku = ease(cl((t - tlu) / .35));
      brazo(this.p, 0, .2 + 1.6 * ku, t); brazo(this.p, 1, .2 + 1.6 * ku, t, 1);
      this.p.head.scale.setScalar(1 + .06 * ku); this.h.update(t, ease(cl((t - tlu - .1) / .3)));
      this.p.boca(t > tlu && t < tbu ? 'abierta' : 'feliz'); A.ladea(this.p, .2 * Math.sin(t * 2.4) * ku, 1); if (t < tlu) habla(this.p, t);
      if (t > tlu) c.ev('ding', tlu, .5); if (t > tbu) c.ev('pop', tbu, .4);
      CAM(lt, .4);
      if (t > tbu) etiqueta('¡DE BUENAS!', [-.1, 2.3, 1.2], lt - tbu, 52, '#ffd23d', true);
      rotulo('Navidad Cósmica', 'episodio 16', lt - .05, RY);
    }
  });

  // ---------- 2 · cerebro: fan de la Navidad en el escáner ve un arbolito; su cerebro se enciende ----------
  escena('cerebro', {
    setup() { this.s = sala({ arbol: false }); estudio(this, FAN); this.b = bandera([-1.05, 2.15, .6]); this.b.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tdi = c.w('Dinamarca,') - .1, tfo = c.w('fotos') - .15, tfa = c.w('fans') - .15, tpr = c.w('prendieron') - .15, tce = c.w('cerebro.') - .1;
      this.s.update(t); this.e.update(t, 1); A.parpadea(this.p, t + .9, .3); A.parpadea(this.c, t + 2.2, .6);
      this.b.scale.setScalar(.55 * pop(t, tdi)); this.b.tela.rotation.z = Math.sin(t * 5) * .06;
      this.e.ar.scale.setScalar(pop(t, tfo)); this.e.ar.rotation.z = Math.sin(t * 3) * .05;
      const kz = ease(cl((t - tpr) / 1.1)); this.z.enciende(kz, t);
      this.c.position.y = 1.62 + Math.sin(t * 2) * .03; this.c.rotation.z = Math.sin(t * 1.6) * .04;
      this.p.boca(t > tpr ? 'abierta' : 'feliz'); brazo(this.p, 1, t > tfa ? .9 + .15 * Math.sin(t * 6) : .2, t);
      this.p.head.rotation.z = this.p.head.r0 + Math.sin(t * 2) * .04;
      if (t > tdi) c.ev('pop', tdi, .4); if (t > tfo) c.ev('pop', tfo, .4); if (t > tfa) c.ev('ding', tfa, .5); if (t > tpr) c.ev('whoosh', tpr, .5); if (t > tce) c.ev('ding', tce, .5);
      CAM(lt, .3);
      if (t > tpr) etiqueta('¡SE ENCIENDE!', [.85, 2.45, 1.2], lt - tpr, 46, '#ffd23d', true);
      else if (t > tfa) etiqueta('FAN DE LA NAVIDAD', [-.4, 2.3, 1.2], lt - tfa, 42, '#ffffff', true);
      rotulo('Escanearon cerebros', 'con fotos navideñas', lt - .05, RY);
    }
  });

  // ---------- 3 · broma: al que no celebra, cerebro gris; letrero "estudio chiquito" y guiño ----------
  escena('broma', {
    setup() { this.s = sala({ arbol: false }); estudio(this, OTRO); this.e.ar.scale.setScalar(1); this.z.apaga(1);
      this.L = PM.letrero([0, 2.05, .8], 'ESTUDIO CHIQUITO', { w: 1.9, h: .46, hilos: false, color: 0xffffff, borde: 0xffc83d, tinta: '#c07a00' }); this.L.scale.setScalar(.001); },
    update(lt, c) {
      const t = tw(lt), tno = c.w('no.') - .15, toj = c.w('Ojo:') - .1, tch = c.w('chiquito') - .15, tbr = c.w('broma.') - .2;
      this.s.update(t); this.e.update(t, 1); A.parpadea(this.p, t + .4, .3); A.parpadea(this.c, t + 1.7, .5);
      this.c.position.y = 1.62 + Math.sin(t * 2) * .02; this.c.rotation.z = (t > tno ? .12 : 0) * Math.sin(t * 5);
      // se sienta en la camilla y guiña
      const ks = ease(cl((t - tbr) / .4)); this.piv.sienta(ks * .85);
      this.p.boca(t > tbr ? 'feliz' : 'apretada');
      if (t > tbr + .25) { const o = this.p.head.ojos[1]; if (o) o.scale.y = .12; }
      brazo(this.p, 1, t > tbr ? 1.2 + .1 * Math.sin(t * 6) : .15, t);
      this.L.scale.setScalar(pop(t, tch, .35)); this.L.rotation.z = Math.sin(t * 3) * .04;
      if (t > tno) c.ev('pop', tno, .4); if (t > toj) c.ev('whoosh', toj, .4); if (t > tch) c.ev('pop', tch, .5); if (t > tbr) c.ev('ding', tbr, .5);
      CAM(lt, .2);
      if (t > tno && t < tch) etiqueta('A LOS DEMÁS, NO', [.75, 2.45, 1.2], lt - tno, 42, '#ffffff', true);
      rotulo('Estudio chiquito', 'y medio en broma', lt - .05, RY);
    }
  });

  // ---------- 4 · recuerdos: burbuja con álbum de posada; se abraza calientito y el medidor sube ----------
  escena('recuerdos', {
    setup() { this.s = sala(); this.p = PM.chibi([-.5, .02, .55], { logo: true, boca: 'feliz', mira: 1, escala: .7 });
      this.bu = PM.burbujaCabeza([.62, 1.82, .7], { w: 1.55, h: 1.1, cola: [-.75, -.55] });
      this.al = PM.album([0, 0, .05], { w: 1.2, h: .78 }, this.bu.dentro);
      const pinata = PM.det(F.estrella(7, .2, .1), 0xff5d8f, [0, .02, .03], this.al.fotos[0]); PM.det(F.circ(.09), 0xffc83d, [0, 0, .006], pinata);
      PM.taza([0, -.1, .03], this.al.fotos[1], { liquido: 0xd9822b, vapor: false }).scale.setScalar(.45);
      this.m = PM.medidorFelicidad([-1.22, .25, .4], { s: .7 }); this.h = corazones(this.p.head, .15); },
    update(lt, c) {
      const t = tw(lt), tre = c.w('recuerdos:') - .2, tno = c.w('nostalgia') - .15, tsu = c.w('sube') - .15;
      this.s.update(t); respira(this.p, t); A.parpadea(this.p, t + 2.4, .2);
      this.bu.abre(ease(cl((t - .05) / .6))); this.bu.flota(t);
      // se abraza a sí mismo (brazos cruzados al frente) y se mece
      const ka = ease(cl((t - tno) / .35)); brazo(this.p, 0, .2 - 1.1 * ka, t); brazo(this.p, 1, .2 - 1.1 * ka, t, 1);
      this.p.rotation.z = Math.sin(t * 3) * .05 * ka; A.ladea(this.p, .3 * ka, 1);
      this.p.boca(t < tno ? 'abierta' : 'feliz'); if (t < tre) habla(this.p, t);
      this.h.update(t, ease(cl((t - tno - .2) / .3)));
      const km = ease(cl((t - tsu) / .7)); this.m.nivel(.2 + .72 * km + .02 * Math.sin(t * 6) * km); this.m.update(t);
      if (t > .05) c.ev('pop', .05, .4); if (t > tno) c.ev('whoosh', tno, .5); if (t > tsu) c.ev('ding', tsu, .5);
      CAM(lt, .2);
      rotulo('La nostalgia', 'te sube el ánimo', lt - .05, RY);
    }
  });

  // ---------- 5 · remate A o B: ¿desde noviembre o hasta diciembre? ----------
  escena('remate', {
    setup() { this.s = sala(); this.p = PM.chibi([-.05, .02, .45], { logo: true, boca: 'feliz', mira: 0, escala: .78 });
      this.ls = [[0, 'NOVIEMBRE', 0xff8a3d, '#c0560f'], [1, 'DICIEMBRE', 0x2ec46a, '#1f8a5b']].map(([i, tx, b, ti]) => { const br = this.p.brazos[i];
        const h = group([0, -.5, .08], br); PM.pz(F.rect(.06, 1.0, .02), 0xc8a06a, [0, .5, -.01], h, { tinta: .008, papel: false });
        const L = PM.letrero([0, 1.25, .02], tx, { w: 1.5, h: .6, hilos: false, color: 0xffffff, borde: b, tinta: ti }, h); h.L = L; return h; }); },
    update(lt, c) {
      const t = tw(lt), ta = c.w('noviembre') - .2, tb = c.w('diciembre?') - .2;
      this.s.update(t); A.parpadea(this.p, t + 1.1, .4); respira(this.p, t);
      const th = [ta, tb]; this.ls.forEach((h, i) => { const br = this.p.brazos[i], s = i ? 1 : -1, k = ease(cl((t - th[i] + .15) / .3));
        br.rotation.z = br.r0 + s * lerp(.15, 1.9, k) + Math.sin(t * 5 + i) * .04 * k; h.rotation.z = -br.rotation.z - s * .36 * k; h.visible = k > .02; h.L.scale.setScalar(pop(t, th[i], .35)); h.L.rotation.z = s * .36 * k + Math.sin(t * 3 + i * 2) * .04; });
      const lado = t < tb ? -1 : 1; A.ladea(this.p, t > ta ? .35 + .1 * Math.sin(t * 3) : 0, lado); A.preocupa(this.p, t > ta ? .5 : 0);
      this.p.boca(t > tb + .4 ? 'feliz' : 'abierta'); if (t < ta) habla(this.p, t);
      if (t > ta) c.ev('pop', ta, .6); if (t > tb) c.ev('pop', tb, .6);
      cam([0, 1.2, lerp(10.4, 10.0, ease(cl(lt / 3.2)))], [0, 1.15, 0], 34);
      rotulo('¿Desde noviembre', 'o hasta diciembre?', lt - .05, RY);
    }
  });
  P.cierre();
}
