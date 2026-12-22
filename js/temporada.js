/* "La temporada": un solo recorrido que avanza con el scroll.
   El tiempo t se mide en pantallas bajadas. */
import { $, esc, escudoDe, jugados, quedan, signo, equipos, fecha, tabla, mvps, s, jugador, espalda } from './web.js';
import { ESCUDO } from './trazos.js';

const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = x => { x = lim(x); return x * x * (3 - 2 * x); };
const tramo = (t, a, b) => suave((t - a) / (b - a));
const clave = (t, k) => {   // interpola entre [[t, valor], ...]
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * tramo(t, k[i - 1][0], k[i][0]);
  return k.at(-1)[1];
};
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const AZUL = '#1a42bd', NEGRO = '#0b0b0f';

/* ---- guion ---- */
const T0 = 1.5, PASO = 1, BARRIDO = .42;                      // escudo, y cada partido
const TK = T0 + jugados.length * PASO;                        // empieza la camiseta
const TJ = TK + 4.1, PJ = 1.5;                                // empiezan los jugadores
const goleador = [...JUGADORES].sort((a, b) => b.goles - a.goles || a.partidos - b.partidos)[0];
const mejor = Object.entries(mvps).sort((a, b) => b[1] - a[1])[0];
const mvp = mejor && JUGADORES.find(j => j.nombre === mejor[0]);
const fijos = JUGADORES.filter(j => j.partidos === jugados.length).sort((a, b) => (a.posicion === 'Portero') - (b.posicion === 'Portero'));
const estrellas = [
  [goleador, `${s(goleador.goles, 'gol', 'goles')} en ${s(goleador.partidos, 'partido')}. Es el máximo goleador del equipo.`],
  mvp && mvp !== goleador && [mvp, `${s(mejor[1], 'vez', 'veces')} MVP. Nadie lo ha sido más.${mvp.goles ? ` Y ${s(mvp.goles, 'gol', 'goles')} jugando de ${mvp.posicion.toLowerCase()}.` : ''}`],
  fijos[0] && [fijos[0], `Ha jugado los ${jugados.length} partidos${fijos[1] ? `, igual que ${fijos.slice(1).map(j => j.nombre).join(' y ')}` : ''}.`]
].filter(Boolean);
const TF = TJ + estrellas.length * PJ;                        // se suelta la escena

/* ---- textos ---- */
let pts = 0;
$('jornadas').innerHTML = jugados.map(p => {
  pts += [0, 1, 3][signo(p) + 1];
  const c = COLORES[p.rival] || {}, eq = equipos(p);
  return `<article class="capa jor ${c.oscuro ? 'osc' : ''}"><div class="arr"><div><h2>Jornada ${p.jornada}</h2><p>${fecha(p)}, ${esc(p.campo)}</p></div><div class="pts"><span class="cifra">${pts}</span>${pts === 1 ? 'punto' : 'puntos'}</div></div>
    <div class="mar">${eq.map((e, i) => `<div class="lado ${e.g < eq[1 - i].g ? 'pierde' : ''}"><img src="${escudoDe(e.n)}" alt=""><span class="cifra">${e.g}</span><p>${esc(e.n)}</p></div>`).join('')}</div>
    <div class="aba"><p>${p.goleadores?.length ? `<b>Goles:</b> ${p.goleadores.map(esc).join(', ')}` : 'Nos quedamos sin marcar'}</p>${p.mvp ? `<p><b>MVP:</b> ${esc(p.mvp)}</p>` : ''}</div></article>`;
}).join('');
$('pies').innerHTML = [['La azul y negra', 'Primera equipación. Rayas azules y negras con vivos dorados.'], ['La rosa', 'Segunda equipación. Rosa y lila, con el cuello y los puños negros.'], ...estrellas.map(([j, t]) => [j.nombre, t])]
  .map(([a, b]) => `<div class="capa pie"><h2>${esc(a)}</h2><p>${esc(b)}</p></div>`).join('');
$('todos').innerHTML = JUGADORES.filter(j => !estrellas.some(e => e[0] === j)).sort((a, b) => a.dorsal - b.dorsal).map(jugador).join('');
const num = ['Ninguno', 'Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez'];
$('finT').textContent = quedan.length === 1 ? 'Queda uno' : `Quedan ${(num[quedan.length] || quedan.length + '').toLowerCase()}`;
$('quedan').innerHTML = quedan.slice(0, 6).map(p => `<div><img src="${escudoDe(p.rival)}" alt=""><h3>${esc(p.rival)}</h3><p>${fecha(p)}<br>${p.local ? 'De locales' : 'De visitantes'}</p></div>`).join('');

/* ---- fondo a rayas: cada color entra en barras verticales ---- */
const e1 = $('e1'), e2 = $('e2'), plano = e1.firstElementChild;
const jor = [...$('jornadas').children], pies = [...$('pies').children];
const colores = jugados.map(p => COLORES[p.rival]?.fondo || AZUL);
const pasos = colores.map((c, i) => ({ t: T0 + i * PASO - BARRIDO, c: [c] })).slice(1);
pasos.push({ t: TK - BARRIDO, c: [AZUL, NEGRO] });
const fondo = $('cFondo').getContext('2d'), ec = $('cEsc').getContext('2d');
const camino = new Path2D(ESCUDO);
let W = 0, H = 0, D = 1;
function pintarFondo(t) {
  const n = W < 700 ? 6 : 12, a = W / n;
  let base = [colores[0]], sig = null, q = 0;
  for (const p of pasos) { if (t >= p.t + BARRIDO) base = p.c; else if (t > p.t) { sig = p.c; q = (t - p.t) / BARRIDO; } }
  for (let i = 0; i < n; i++) {
    fondo.fillStyle = base[i % base.length]; fondo.fillRect(Math.floor(i * a), 0, Math.ceil(a) + 1, H);
  }
  if (sig) for (let i = 0; i < n; i++) {
    const w = suave(q * 1.5 - .5 * i / n) * a;
    if (w > 0) { fondo.fillStyle = sig[i % sig.length]; fondo.fillRect(Math.floor(i * a), 0, Math.ceil(w) + (w > a - 1 ? 1 : 0), H); }
  }
}

/* ---- escudo: la cámara entra por el triángulo del centro ---- */
function pintarEscudo(t) {
  const c = $('cEsc'), v = t < T0; c.style.visibility = v ? 'visible' : 'hidden'; if (!v) return;
  const q = tramo(t, .1, T0 - .05), s0 = Math.min(W * .74, H * .5) / 540, s1 = Math.hypot(W, H) / 2 / 2.6;
  const k = s0 * (s1 / s0) ** q, r = 1 - suave(q * 1.8);
  ec.setTransform(D, 0, 0, D, 0, 0); ec.fillStyle = '#000'; ec.fillRect(0, 0, W, H);
  ec.translate(W / 2, H / 2 - H * .07 * r); ec.scale(k, k);
  ec.translate(-(273 - 3 * r * s0 / k), -(193.6 + 76.4 * r * s0 / k));
  const aro = (rad, col) => { ec.fillStyle = col; ec.beginPath(); ec.arc(270, 270, rad, 0, 7); ec.fill(); };
  if (k < W / 100) { aro(270, '#b0995f'); aro(252, '#000'); aro(206, '#b0995f'); aro(193, '#000'); }
  ec.fillStyle = '#b0995f'; ec.fill(camino, 'evenodd');
  ec.globalCompositeOperation = 'destination-out'; ec.globalAlpha = tramo(q, .15, .4);
  ec.beginPath(); ec.moveTo(273.15, 180.06); ec.lineTo(282.17, 197.55); ec.lineTo(264.13, 197.55); ec.fill();
  ec.globalCompositeOperation = 'source-over'; ec.globalAlpha = 1;
}

function capa(el, op, y = 0) {
  el.style.visibility = op > .01 ? 'visible' : 'hidden'; el.style.opacity = op;
  el.style.transform = quieto ? '' : `translate3d(0,${y}px,0)`;
}

/* ---- clasificación jornada a jornada ---- */
const js = [...new Set([...Object.keys(TABLAS).map(Number), jugados.at(-1).jornada])].sort((a, b) => a - b);
const tablas = js.map((j, i) => i < js.length - 1 && TABLAS[j] || tabla.map(t => [t.equipo, t.pts]));
const nombres = tabla.map(t => t.equipo);
const lugar = nombres.map(n => tablas.map(t => t.findIndex(x => x[0] === n)));
const puntos = nombres.map(n => tablas.map(t => t.find(x => x[0] === n)[1]));
const yo = nombres.indexOf(CLUB.nombre);
const orden = ['Primeros', 'Segundos', 'Terceros', 'Cuartos', 'Quintos', 'Sextos', 'Séptimos', 'Octavos', 'Novenos', 'Décimos', 'Undécimos'];
const corto = n => n.replace(/ (F\.?C|F\.T\.|Fkt|Kt|94)$/i, '');
$('graf').innerHTML = `<g>${js.map(j => `<text class="eje" text-anchor="middle">J${j}</text>`).join('')}</g>` +
  nombres.map((n, i) => i).sort((a, b) => (a === yo) - (b === yo)).map(i => `<g data-i="${i}"><path fill="none" stroke="${i === yo ? '#f0c04f' : '#7f9bf0'}" stroke-width="${i === yo ? 7 : 2}" stroke-linecap="round"/><image href="${escudoDe(nombres[i])}"/><text ${i === yo ? 'style="fill:#f0c04f"' : ''}>${esc(corto(nombres[i]))}</text><text text-anchor="end" ${i === yo ? 'style="fill:#f0c04f"' : ''}></text></g>`).join('');
const ejes = [...$('graf').querySelectorAll('.eje')], lineas = [...$('graf').querySelectorAll('[data-i]')];
let ultimo = -1;
function pintarTabla(q) {   // q: 0 .. nº de jornadas - 1
  const caja = Math.min(W, 1200), x0 = (W - caja) / 2 + 30, der = W < 700 ? 184 : 250, ancho = caja - 30 - der - 20;
  const y0 = W < 700 ? 200 : 210, dy = (H - y0 - 34) / nombres.length, m = Math.min(dy * .84, 48);
  const X = v => x0 + ancho * v / (js.length - 1);
  const Y = (i, v) => { const a = Math.floor(v), b = Math.min(js.length - 1, a + 1); return y0 + dy * (lugar[i][a] + (lugar[i][b] - lugar[i][a]) * suave(v - a)); };
  ejes.forEach((e, i) => { e.setAttribute('x', X(i)); e.setAttribute('y', y0 - dy * .5 - 8); e.style.opacity = i <= q + .02 ? 1 : .35; });
  for (const g of lineas) {
    const i = +g.dataset.i, [p, im, t1, t2] = g.children; let d = '';
    for (let v = 0; v < q; v += .1) d += `${d ? 'L' : 'M'}${X(v).toFixed(1)} ${Y(i, v).toFixed(1)}`;
    const x = X(q), y = Y(i, q); p.setAttribute('d', (d || `M${x} ${y}`) + `L${x.toFixed(1)} ${y.toFixed(1)}`);
    im.setAttribute('width', m); im.setAttribute('height', m); im.setAttribute('x', x - m / 2); im.setAttribute('y', y - m / 2);
    t1.setAttribute('x', x + m / 2 + 8); t1.setAttribute('y', y + 6);
    t2.setAttribute('x', x + der - 6); t2.setAttribute('y', y + 6); t2.textContent = puntos[i][Math.round(q)];
  }
  const j = Math.round(q); if (j === ultimo) return; ultimo = j;
  $('puesto').textContent = orden[lugar[yo][j]]; $('pj').innerHTML = `Jornada ${js[j]}<br>${s(puntos[yo][j], 'punto')}`;
}

/* ---- camiseta ---- */
let kit = null;
import('./camiseta.js').then(m => m.crearCamiseta($('cKit'))).then(k => { kit = k; viejo = -1; pedir(); })
  .catch(() => { $('cKit').hidden = true; });          // sin WebGL quedan los textos
const PI = Math.PI;
function pintarCamiseta(t) {
  const c = $('cKit'), v = t > TK - .1; c.style.visibility = v ? 'visible' : 'hidden'; if (!v || !kit) return;
  kit.medir();
  const as = W / H, movil = W < 900, lejos = movil ? Math.max(8.6, 2.75 / (.425 * as)) : 8.4;
  const n = estrellas.length;
  c.style.opacity = tramo(t, TK - .1, TK + .15);
  const dist = clave(t, [[TK, 1.25], [TK + 1.1, lejos], [TJ - .3, lejos], [TJ + .1, lejos * .92], [TF - .3, lejos * .92], [TF + .6, lejos * .92]]);
  let giro = clave(t, [[TK + .1, 0], [TK + 1.2, -.42], [TK + 1.9, .5], [TK + 2.9, 2 * PI - .45], [TK + 3.4, 2 * PI + .25], [TJ + .15, 3 * PI]]);
  for (let i = 1; i < n; i++) giro += 2 * PI * tramo(t, TJ + i * PJ - .35, TJ + i * PJ + .25);
  giro += Math.sin((t - TJ) * 2.2) * .16 * tramo(t, TJ + .1, TJ + .4);
  const i = lim(Math.floor((t - TJ) / PJ + .04), 0, n - 1);
  kit.dorsal(t > TK + 1.9 ? { dorsal: String(estrellas[i][0].dorsal), nombre: espalda(estrellas[i][0]) } : null);
  const cerca = tramo(t, TK, TK + 1);
  kit.pintar({ giro: quieto ? (t > TJ ? PI : 0) : giro, dist, cambio: clave(t, [[TK + 1.75, 0], [TK + 2.35, 1], [TK + 3.3, 1], [TK + 3.9, 0]]),
    x: movil ? 0 : .42 * cerca, y: movil ? .2 * cerca : -.03, alto: -.35 * (1 - cerca) });
}
const ROSA = '#c9d2ff';
function mezcla(t) {   // fondo liso detrás de la camiseta
  const liso = tramo(t, TK + .1, TK + .9); if (!liso) return;
  const r = tramo(t, TK + 1.75, TK + 2.35) - tramo(t, TK + 3.3, TK + 3.9);
  fondo.globalAlpha = liso; fondo.fillStyle = '#0d1c57'; fondo.fillRect(0, 0, W, H);
  if (r > 0) { fondo.globalAlpha = 1; fondo.fillStyle = ROSA; const h = r * H; fondo.fillRect(0, H - h, W, h); }
  fondo.globalAlpha = 1;
}

/* ---- motor ---- */
let viejo = -1, tv = 0, vivo = false, pedido = false, claro = null, cap = -1;
function medir() {
  const w = plano.clientWidth, h = plano.clientHeight; if (!w || (w === W && h === H)) return;
  W = w; H = h; D = Math.min(devicePixelRatio || 1, 2);
  for (const [c, x, d] of [[$('cFondo'), fondo, 1], [$('cEsc'), ec, D]]) { c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
  e1.style.height = (TF + 1) * H + 'px'; e2.style.height = (js.length * .62 + 1) * H + 'px'; viejo = -1;
}
function cuadro() {
  pedido = false; if (!vivo) return; medir(); if (!W) return;
  const real = -e1.getBoundingClientRect().top / H;
  tv = quieto || Math.abs(real - tv) > 1.5 ? real : tv + (real - tv) * .22;   // un punto de inercia
  if (Math.abs(real - tv) < .0008) tv = real;
  const t = lim(tv, 0, TF + 1);
  if (t !== viejo) {
    viejo = t;
    if (real < TF + 1.1) {
      pintarFondo(t); mezcla(t); pintarEscudo(t);
      capa($('intro'), 1 - tramo(t, .05, .3), -t * 80);
      jor.forEach((el, i) => {
        const a = T0 + i * PASO, ent = i ? tramo(t, a - .3, a - .02) : t > .5 ? 1 : 0, sal = tramo(t, a + PASO - BARRIDO - .02, a + PASO - BARRIDO + .16);
        capa(el, ent * (1 - sal), (1 - ent) * H * .1 - sal * H * .08);
      });
      pintarCamiseta(t);
      [[TK + .7, TK + 1.75], [TK + 2.2, TK + 3.35], ...estrellas.map((_, i) => [TJ + i * PJ, i === estrellas.length - 1 ? 99 : TJ + (i + 1) * PJ - .4])]
        .forEach(([a, b], i) => { const e = tramo(t, a, a + .3), f = tramo(t, b, b + .2); capa(pies[i], e * (1 - f), (1 - e) * 60 - f * 40); });
      pies[1].style.color = '#0b0b0f';
    }
  }
  const r2 = e2.getBoundingClientRect();
  if (r2.top < H && r2.bottom > 0) pintarTabla(lim(-r2.top / (r2.height - H) * 1.12 - .04) * (js.length - 1));
  /* color de la barra y capítulo */
  const g = $('e-grupo').getBoundingClientRect(), act = Math.round((t - T0) / PASO + .18);
  const osc = g.top < 30 && g.bottom > 30 || t > T0 - .3 && t < TK - .3 && jor[lim(act, 0, jor.length - 1)].classList.contains('osc') || t > TK + 2.3 && t < TK + 3.33;
  if (osc !== claro) { claro = osc; $('v-temporada').style.setProperty('--fg', osc ? '#0b0b0f' : '#fff'); }
  const cc = r2.top < H / 2 ? 3 : t > TJ - .3 ? 2 : t > TK - .2 ? 1 : 0;
  if (cc !== cap) { cap = cc; botones.forEach((b, i) => i === cc ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
  if (tv !== real) pedir();
}
const pedir = () => { if (!pedido && vivo) { pedido = true; requestAnimationFrame(cuadro); } };
const botones = [...document.querySelectorAll('.rec button')];
botones.forEach((b, i) => b.onclick = () => scrollTo(0, i === 3 ? e2.offsetTop : [T0, TK + 1.2, TJ + .4][i] * H));
addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir);
addEventListener('hashchange', () => { vivo = location.hash === '#temporada'; });
export function activar() { vivo = true; viejo = -1; tv = 0; pedir(); }
