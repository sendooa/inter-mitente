/* Camiseta 3D. crearCamiseta(canvas) devuelve { medir, dorsal, pintar }.
   La forma sale de un patrón plano cosido y simulado como tela, así que los dibujos se hacen
   en plano, en centímetros, igual que el diseño de una equipación: x=0 en el centro, y=0 en el hombro, hacia abajo. */
import * as T from './three.module.min.js';
import { MALLA } from './camiseta-malla.js';
import { ESCUDO, MAMBA, S10, RAPIDO, DORSAL } from './trazos.js';

const AZUL = '#17569f', NEGRO = '#0f0f11', ORO = '#d9a033', PETROLEO = '#133c5c', ROSA = '#f04a78', LILA = '#dd9fc0', CIELO = '#97bfec';
const ANCHO = 90, ALTO = 80;   // cm que cubre cada textura (delante o espalda)

/* ---------- patrón ---------- */
const lados = (c, f) => [1, -1].forEach(s => { c.save(); c.scale(s, 1); f(c, s); c.restore(); });
const sisa = c => { c.moveTo(22.2, 5); c.quadraticCurveTo(21.8, 15, 26.8, 26.2); };          // costura de la manga
const enManga = (c, f) => { c.save(); c.translate(22.2, 5); c.rotate(33 * Math.PI / 180); f(c); c.restore(); };   // x: del hombro al puño (25,5), y: hacia la axila
const LARGO = 25.5;

/* calco centrado en x, y con el ancho dado en cm */
function calco(c, t, x, y, ancho, col, giro = 0) {
  const k = ancho / t.w; c.save(); c.translate(x, y); c.rotate(giro); c.scale(k, k); c.translate(-t.w / 2, -t.h / 2); c.fillStyle = col; c.fill(new Path2D(t.d), 'evenodd'); c.restore();
}
function escudo(c, x, y, r, col) {
  c.save(); c.translate(x - r, y - r); c.scale(r / 270, r / 270);
  for (const [rad, t] of [[270, col], [252, NEGRO], [206, col], [193, NEGRO]]) { c.fillStyle = t; c.beginPath(); c.arc(270, 270, rad, 0, 7); c.fill(); }
  c.fillStyle = col; c.fill(new Path2D(ESCUDO), 'evenodd'); c.restore();
}
/* costura cosida: surco oscuro, canto con luz y pespunte */
function pespunte(c, f, tinta, w = .09) { c.save(); c.setLineDash([.3, .16]); c.lineWidth = w; c.strokeStyle = tinta; c.beginPath(); f(c); c.stroke(); c.restore(); }
function surco(c, f) { c.save(); c.lineWidth = .3; c.strokeStyle = '#0003'; c.beginPath(); f(c); c.stroke(); c.lineWidth = .11; c.strokeStyle = '#000a'; c.beginPath(); f(c); c.stroke(); c.restore(); }
function costuras(c, delante, rosa) {
  for (const y of rosa ? [71.2, 72.4] : [71.4]) pespunte(c, c => { c.moveTo(-40, y); c.quadraticCurveTo(0, y + 1.2, 40, y); }, rosa ? '#6b5a78cc' : '#000b');
  lados(c, () => { surco(c, sisa); enManga(c, c => { for (const x of rosa ? [LARGO - 1, LARGO - 1.9] : [LARGO - 1.9, LARGO - 3.1]) pespunte(c, c => { c.moveTo(x, -4); c.lineTo(x, 24); }, rosa ? '#4a4a52' : '#000c', .12); }); });
  if (!delante) { const canesu = c => c.ellipse(0, 1.4, 9.9, 9.9, 0, 0, Math.PI); pespunte(c, canesu, rosa ? '#a8486fcc' : '#000d', .11); }
}
/* puño negro */
function puno(c, a) { lados(c, () => enManga(c, c => { c.fillStyle = NEGRO; c.fillRect(LARGO - a, -8, 12, 27); })); }
/* tirilla cruzada del cuello por delante; por detrás solo la costura */
function cuello(c, delante, rosa) {
  if (!delante) { pespunte(c, c => { c.moveTo(-9, .7); c.bezierCurveTo(-7.6, 2.2, -5.5, 2.75, 0, 2.75); c.bezierCurveTo(5.5, 2.75, 7.6, 2.2, 9, .7); }, rosa ? '#a8486f' : '#000a'); return; }
  const v = (c, d = 0) => { c.moveTo(-9.6, 1.4 + d); c.lineTo(-7.2, 4.7 + d); c.quadraticCurveTo(-4.4, 7.9 + d, 0, 10.6 + d); c.quadraticCurveTo(4.4, 7.9 + d, 7.2, 4.7 + d); c.lineTo(9.6, 1.4 + d); };
  c.fillStyle = NEGRO; c.beginPath(); v(c); c.lineTo(9, -6); c.lineTo(-9, -6); c.fill();
  c.save(); c.beginPath(); v(c); c.clip(); c.strokeStyle = '#000'; c.lineWidth = .34; c.beginPath(); c.moveTo(-1, 7.2); c.lineTo(4, 9.6); c.stroke();
  c.strokeStyle = '#3a3a42'; c.lineWidth = .13; c.beginPath(); c.moveTo(-1, 7.45); c.lineTo(4, 9.85); c.stroke(); c.restore();
  c.strokeStyle = '#0006'; c.lineWidth = .4; c.beginPath(); v(c, .05); c.stroke();
  pespunte(c, c => v(c, .62), rosa ? '#b23b68' : '#000a');
}

/* vivo dorado: del cuello a la sisa y por el costado hasta el bajo */
const vivo = c => { c.lineTo(17, 8.3); c.quadraticCurveTo(19.4, 11, 21.6, 14.6); c.bezierCurveTo(23.4, 17.8, 24.6, 20.4, 24.6, 25.5); c.lineTo(24.3, 50); c.lineTo(24.4, 90); };
function rayas(c, delante, d) {
  c.fillStyle = AZUL; c.fillRect(-50, -10, 100, 100);
  lados(c, () => {
    c.fillStyle = NEGRO; c.beginPath();
    if (delante) {
      c.rect(4.85, -10, 7.5, 100); c.fill();
      c.beginPath(); c.moveTo(13.4, 3.9); c.lineTo(17, 8.3); c.quadraticCurveTo(18.6, 10.1, 19.8, 11.9); c.lineTo(19.8, 90); c.lineTo(40, 90); c.lineTo(40, 15); c.lineTo(22.2, 7.7); c.fill();
      c.save(); c.beginPath(); c.moveTo(13.4, 3.9); vivo(c); c.lineTo(60, 90); c.lineTo(60, 0); c.clip(); c.fillStyle = PETROLEO; c.fillRect(0, 20.6, 60, 80); c.restore();
      c.strokeStyle = ORO; c.lineWidth = .66; c.lineCap = 'butt'; c.beginPath(); c.moveTo(13.4, 3.9); vivo(c); c.stroke();
    } else {
      c.moveTo(4, 4.9); c.lineTo(12.3, 5.5); c.lineTo(12.3, 90); c.lineTo(4, 90); c.fill();
      c.beginPath(); c.moveTo(18.7, 7.4); c.quadraticCurveTo(20.4, 9.6, 20.4, 13); c.lineTo(20.3, 90); c.lineTo(40, 90); c.lineTo(40, 14); c.lineTo(22.2, 8.8); c.fill();
      c.fillStyle = PETROLEO; c.fillRect(24.6, 21, 40, 80);
    }
    /* manga: azul arriba, negro en medio y petróleo hacia la axila */
    c.save(); c.beginPath(); c.moveTo(22.2, -10); c.lineTo(22.2, 5); c.quadraticCurveTo(21.8, 15, 26.8, 26.2); c.lineTo(30, 50); c.lineTo(80, 50); c.lineTo(80, -10); c.clip();
    enManga(c, c => {
      c.fillStyle = AZUL; c.fillRect(-20, -20, 80, 60);
      c.fillStyle = NEGRO; c.beginPath(); c.moveTo(-10, delante ? 6 : 2.6); c.lineTo(2, delante ? 6.2 : 3.6); c.lineTo(LARGO, 6.8); c.lineTo(40, 7); c.lineTo(40, 40); c.lineTo(-10, 40); c.fill();
      c.fillStyle = PETROLEO; c.beginPath(); c.moveTo(-4, 9.5); c.lineTo(40, 15.9); c.lineTo(40, 40); c.lineTo(-4, 40); c.fill();
    }); c.restore();
  });
  puno(c, 1.1); costuras(c, delante); cuello(c, delante); mangas(c, delante, ORO);
  if (delante) frente(c, ORO); else espalda(c, d, ORO);
}
function espalda(c, d, tinta) {
  const local = tinta === ORO, k = local ? 1 : .87;   // en la rosa no va el 2019, y el nombre y el dorsal son algo más pequeños
  c.fillStyle = tinta; c.textAlign = 'center'; c.letterSpacing = '.12px';
  if (local) { c.font = '400 2.95px "Bebas Neue"'; c.fillText('2019', 0, 8); }
  if (!d) return;
  c.font = `400 ${6.05 * k}px "Staatliches"`; c.letterSpacing = '.1px'; c.fillText(d.nombre.toUpperCase(), 0, 19.4, 27 * k);
  const n = [...String(d.dorsal)].map(x => DORSAL[x]).filter(Boolean), hueco = 2.3; let x = -(n.reduce((s, e) => s + e[0], 0) + hueco * (n.length - 1)) / 2;
  c.save(); c.translate(0, local ? 23.9 : 21.6); c.scale(k, k);
  for (const [w, t, vuelta] of n) { c.save(); c.translate(x, 0); if (vuelta) { c.translate(w, 27.3); c.rotate(Math.PI); } c.fill(new Path2D(t), 'evenodd'); c.restore(); x += w + hueco; }
  c.restore();
}
/* S10 en la manga izquierda del jugador, Fútbol Rápido en la derecha; van sobre el doblez del hombro, mitad en cada pieza */
function mangas(c, delante, tinta) {
  const a = 33 * Math.PI / 180, en = (s, t, x, w, g) => calco(c, t, s * (22.2 + x * Math.cos(a)), 5 + x * Math.sin(a), w, tinta, -s * (Math.PI / 2 - a) + g);
  const izq = delante ? 1 : -1; en(izq, S10, 17.6, 4.7, 0); en(-izq, RAPIDO, 16.4, 6.8, .09);
}

/* estampado de la rosa, medido en las fotos rectificadas. Unidad: media punta central. El dibujo es simétrico y se repite cada 2 en vertical.
   Hay dos bandas en diagonal: una va de cielo a rosa en un ancho y la otra en dos; en la columna del centro queda además la punta rosa lisa. */
function estampado(c, ux, uy, base, cols, y0, y1) {
  c.save(); c.translate(0, base); c.scale(ux, uy);
  const e = .012, tri = (x, y, p, col) => { c.fillStyle = col; c.beginPath(); p.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a + (a ? e : -e), y + b)); c.fill(); };
  const deg = (x, w) => { const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, CIELO); g.addColorStop(.22, '#bfb3dc'); g.addColorStop(.5, LILA); g.addColorStop(.75, '#ea78a0'); g.addColorStop(1, ROSA); return g; };
  lados(c, () => {
    for (let n = 0; n < cols; n++) {
      const corta = deg(n, 1), larga = deg(n, 2), sigue = deg(n - 1, 2);
      for (let k = Math.floor((y0 - base) / uy / 2) - 1; k * 2 * uy < y1 - base; k++) {
        const y = 2 * k - (n ? n - 1 : 0) % 2;
        if (!n) {   // bajo cada base: banda larga, banda corta y punta
          tri(0, y, [[0, 0], [1, 0], [1, 2], [0, 2]], ROSA); tri(0, y, [[0, -e], [1, -e], [1, 2], [0, 1]], corta); tri(0, y, [[0, -e], [1, -e], [1, 1]], larga);
        } else {
          tri(n, y, [[0, 0], [1, 0], [1, 2.02], [0, 2.02]], corta); tri(n, y, [[0, 0], [1, 1], [0, 1]], sigue); tri(n, y, [[0, 1], [1, 1], [1, 2]], larga);
        }
      }
    }
  }); c.restore();
}
function rosa(c, delante, d) {
  estampado(c, 5.5, 5.25, 11, 6, -6, 80);
  c.fillStyle = NEGRO; lados(c, () => { c.beginPath(); c.moveTo(25.4, 24); c.lineTo(26.5, 80); c.lineTo(40, 80); c.lineTo(40, 24); c.fill(); });
  /* la manga lleva el mismo dibujo a la mitad, con las puntas mirando al hombro */
  for (const s of [1, -1]) {
    c.save(); c.scale(s, 1); c.beginPath(); c.moveTo(22.2, -10); c.lineTo(22.2, 5); c.quadraticCurveTo(21.8, 15, 26.8, 26.2); c.lineTo(30, 50); c.lineTo(80, 50); c.lineTo(80, -10); c.clip();
    enManga(c, c => { c.rotate(-Math.PI / 2); estampado(c, 2.7, 2.6, 5.6, 9, -8, 34); }); c.restore();
  }
  puno(c, 2.1); costuras(c, delante, true); cuello(c, delante, true); mangas(c, delante, NEGRO);
  if (delante) frente(c, NEGRO); else espalda(c, d, NEGRO);
}
function frente(c, tinta) { calco(c, MAMBA, 0, 36.4, 26.4, tinta); calco(c, S10, -12, 18.6, 5.2, tinta); escudo(c, 11.5, 19, 3.25, tinta === ORO ? ORO : '#cdb265'); }
/* interior de la espalda: canesú azul con las etiquetas estampadas, el resto sin teñir */
function dentro(c, tela, tinta) {
  c.fillStyle = '#b9bcc4'; c.fillRect(-50, -10, 100, 100); c.fillStyle = tela; c.beginPath(); c.rect(-24, -10, 48, 14); c.ellipse(0, 1.4, 9.9, 9.9, 0, 0, 7); c.fill();
  c.scale(-1, 1); c.fillStyle = '#e9e4dc';
  lados(c, () => { c.beginPath(); c.moveTo(1, 7.6); c.lineTo(5.3, 7.6); c.lineTo(7.2, 4); c.lineTo(3.1, 4); c.closePath(); c.fill(); });
  calco(c, S10, 0, 4.4, 1.4, tinta); escudo(c, -4.2, 5.4, 1.15, '#a98f55');
  c.textAlign = 'center'; c.fillStyle = tinta; c.font = '700 1.1px Arial'; c.fillText('S', 0, 6.5); c.font = '700 .72px Arial'; c.fillText('www.s10equipaciones.com', 0, 8.7);
  c.fillStyle = '#333'; c.font = '700 .5px Arial'; c.fillText('PRODUCTO OFICIAL', -3.4, 7.3); c.fillText('100% POLIESTER', 4.4, 5.3); c.fillText('MADE IN SPAIN', 3.4, 7.2);
}

/* ---------- escena ---------- */
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
function malla(d) {
  const g = new T.BufferGeometry(), p = new Int16Array(bytes(d.p)), f = new Float32Array(p.length);
  for (let i = 0; i < p.length; i++) f[i] = p[i] / 32767 * 1.6;
  g.setAttribute('position', new T.BufferAttribute(f, 3));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes(d.n)), 3, true));
  g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(bytes(d.u)), 2, true));
  g.setAttribute('sombra', new T.BufferAttribute(new Uint8Array(bytes(d.a)), 1, true));
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i)), 1));
  return g;
}
/* punto de la tela: relieve muy fino que se repite */
function punto() {
  const n = 64, e = document.createElement('canvas'); e.width = e.height = n; const c = e.getContext('2d'), im = c.createImageData(n, n);
  const h = (x, y) => { const u = x / n * 4 * Math.PI, v = y / n * 4 * Math.PI; return Math.cos(u) * .6 + Math.cos(v + Math.abs(Math.sin(u / 2)) * 2.4) * .55; };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = (y * n + x) * 4; im.data[i] = 128 + (h(x - 1, y) - h(x + 1, y)) * 130; im.data[i + 1] = 128 + (h(x, y + 1) - h(x, y - 1)) * 130; im.data[i + 2] = 255; im.data[i + 3] = 255;
  }
  c.putImageData(im, 0, 0); const t = new T.CanvasTexture(e); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(230, 205); t.anisotropy = 8; return t;
}
/* luz de estudio: paneles blancos sobre fondo gris, convertidos en luz ambiente */
function estudio(r) {
  const s = new T.Scene(), g = new T.BoxGeometry(1, 1, 1);
  const pon = (col, k, x, y, z, a, b, d, lado) => { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(k), side: lado || T.FrontSide })); m.position.set(x, y, z); m.scale.set(a, b, d); s.add(m); };
  pon('#8f97ab', .32, 0, 0, 0, 20, 12, 20, T.BackSide);
  pon('#ffffff', 5, -7, 3.5, 5, .4, 6, 5); pon('#dfe8ff', 4, 8, 2, -3, .4, 7, 4); pon('#ffffff', 2.4, 0, 5.8, 1, 7, .2, 5); pon('#ffffff', .9, 5, 0, 9, 4, 5, .2);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}

export async function crearCamiseta(canvas) {
  await Promise.all(['Staatliches', 'Bebas Neue'].map(f => document.fonts.load(`80px "${f}"`, 'ARROITA 2019').catch(() => 0)));
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  r.toneMapping = T.NoToneMapping;
  const esc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .1, 50), grupo = new T.Group(); esc.add(grupo);
  esc.environment = estudio(r);
  const luz = (col, i, x, y, z) => { const l = new T.DirectionalLight(col, i); l.position.set(x, y, z); esc.add(l); };
  luz(0xffffff, 1.7, -4, 3, 3); luz(0xd5e0ff, 1.1, 4.5, 1.5, -2);

  const w = Math.min(screen.width, screen.height) < 700 ? 1280 : 2048, h = Math.round(w * ALTO / ANCHO), tejido = punto();
  const pinta = (c, f, a) => { c.setTransform(w / ANCHO, 0, 0, w / ANCHO, w / 2, 3 * h / ALTO); f(c, ...a); };
  const lienzo = (f, ...a) => {
    const e = document.createElement('canvas'); e.width = w; e.height = h; pinta(e.getContext('2d'), f, a);
    const t = new T.CanvasTexture(e); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const corte = { value: -9 };
  /* a = local, b = visitante: la segunda sube desde el bajo con un filo dorado */
  const tela = (a, b, cuello, forro) => {
    const m = new T.MeshPhysicalMaterial({ map: a, color: 0xffffff, roughness: .64, sheen: .14, sheenRoughness: .5, sheenColor: new T.Color('#8fa0d8'), side: cuello ? T.FrontSide : T.DoubleSide,
      normalMap: cuello ? null : tejido, normalScale: new T.Vector2(.22, .22), envMapIntensity: .95 });
    m.onBeforeCompile = s => {
      s.uniforms.mapB = { value: b }; s.uniforms.corte = corte; s.uniforms.forro = { value: forro?.[0] || a }; s.uniforms.forroB = { value: forro?.[1] || b };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float sombra; varying float vS; varying float vY;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvY = position.y; vS = sombra;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vS; varying float vY; uniform sampler2D mapB, forro, forroB; uniform float corte;')
        .replace('#include <map_fragment>', `
          vec4 tA = texture2D(map, vMapUv), tB = texture2D(mapB, vMapUv);
          diffuseColor *= vY < corte ? tB : tA;
          float filo = 1. - smoothstep(.006, .014, abs(vY - corte));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .52, .12), filo);
          ${cuello ? '' : forro ? 'if (!gl_FrontFacing) diffuseColor.rgb = (vY < corte ? texture2D(forroB, vMapUv) : texture2D(forro, vMapUv)).rgb;' : 'if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .43, .47);'}`)
        .replace('#include <aomap_fragment>', `
          float so = gl_FrontFacing ? mix(.12, 1., smoothstep(.12, .95, vS)) : .14 + .5 * smoothstep(.7, 1.2, vY);
          reflectedLight.indirectDiffuse *= so; reflectedLight.indirectSpecular *= so * so; reflectedLight.directDiffuse *= mix(.35, 1., so); reflectedLight.directSpecular *= so;
          sheenSpecularIndirect *= so; sheenSpecularDirect *= so;`);
    };
    return m;
  };
  const delA = lienzo(rayas, true), espA = lienzo(rayas, false), delB = lienzo(rosa, true), espB = lienzo(rosa, false);
  const tapeta = (() => {   // u: a lo largo, v: del pie a la punta
    const e = document.createElement('canvas'); e.width = 2048; e.height = 256; const c = e.getContext('2d'); c.fillStyle = '#0f0f11'; c.fillRect(0, 0, 2048, 256);
    c.strokeStyle = '#34343c'; c.lineWidth = 2; c.setLineDash([9, 5]); c.strokeRect(20, 22, 2008, 400); const t = new T.CanvasTexture(e); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  })();
  grupo.add(new T.Mesh(malla(MALLA.d), tela(delA, delB)), new T.Mesh(malla(MALLA.e), tela(espA, espB, false, [lienzo(dentro, AZUL, '#fff'), lienzo(dentro, '#e8447c', '#1b1b20')])), new T.Mesh(malla(MALLA.c), tela(tapeta, tapeta, true)));

  let ancho = 0, alto = 0, puesto = '';
  return {
    medir() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || (w === ancho && h === alto)) return;
      ancho = w; alto = h; r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setSize(w, h, false);
      cam.aspect = w / h; cam.updateProjectionMatrix();
    },
    /* d = {dorsal, nombre} o null */
    dorsal(d) {
      const k = d ? d.dorsal + d.nombre : ''; if (k === puesto) return; puesto = k;
      pinta(espA.image.getContext('2d'), rayas, [false, d]); pinta(espB.image.getContext('2d'), rosa, [false, d]); espA.needsUpdate = espB.needsUpdate = true;
    },
    /* giro en radianes, cambio 0..1 (local a visitante), dist = distancia de cámara, alto = altura a la que mira, x/y = desplazamiento en pantalla (-1..1) */
    pintar({ giro = 0, cambio = 0, dist = 7, x = 0, y = 0, alto: ay = 0 }) {
      grupo.rotation.y = giro; corte.value = -1.5 + cambio * 3.1;
      const m = Math.tan(cam.fov * Math.PI / 360) * dist;
      cam.position.set(-x * m * cam.aspect, ay - y * m, dist); r.render(esc, cam);
    }
  };
}
