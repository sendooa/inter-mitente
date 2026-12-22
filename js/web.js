/* Portada, páginas y navegación. Todo sale de datos.js. */
import { DORSAL } from './trazos.js';
export const $ = id => document.getElementById(id);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const YO = CLUB.nombre;
const escudos = { [YO]: 'img/escudo.svg' }, original = {};
PARTIDOS.forEach(p => {   // copia ligera en img/; si no la hay, el escudo que dice datos.js
  if (!p.rival) return;
  const ligero = 'img/' + p.escudo.replace(/\.\w+$/, '').replace(/ /g, '-') + '.webp';
  escudos[p.rival] = ligero; original[ligero] = encodeURI(p.escudo);
});
document.addEventListener('error', e => { const o = e.target.tagName === 'IMG' && original[e.target.getAttribute('src')]; if (o) e.target.src = o; }, true);
export const escudoDe = e => escudos[e] || 'img/escudo.svg';
const orden = [...PARTIDOS].sort((a, b) => a.jornada - b.jornada);
export const jugados = orden.filter(p => p.goles);
export const quedan = orden.filter(p => p.rival && !p.goles && !(jugados.at(-1)?.jornada > p.jornada));
export const signo = p => Math.sign(p.goles.nosotros - p.goles.rival);
export const equipos = p => {   // [local, visitante], cada uno con sus goles
  const a = { n: YO, g: p.goles?.nosotros }, b = { n: p.rival, g: p.goles?.rival };
  return p.local ? [a, b] : [b, a];
};
const aFecha = s => { const m = /(\d+)\/(\d+)\/(\d+)/.exec(s || ''); return m && new Date(+m[3], m[2] - 1, +m[1]); };
export const fecha = (p, o = { day: 'numeric', month: 'long' }) => { const d = aFecha(p.fecha); return d ? d.toLocaleDateString('es-ES', o) : 'Sin fecha'; };
export const tabla = CLASIFICACION.map(t => ({ ...t, pts: t.g * 3 + t.e, dif: t.gf - t.gc })).sort((a, b) => b.pts - a.pts);
export const mvps = {}; jugados.forEach(p => p.mvp && (mvps[p.mvp] = (mvps[p.mvp] || 0) + 1));
export const espalda = j => j.espalda || j.nombre.split(' ').at(-1);
export const s = (n, uno, varios = uno + 's') => `${n} ${n === 1 ? uno : varios}`;
const puesto = tabla.findIndex(t => t.equipo === YO) + 1, nuestra = tabla[puesto - 1], lider = tabla[0];


/* números con la letra del dorsal; el guion solo separa marcadores */
export function num(t) {
  let x = 0, d = '';
  for (const c of String(t)) {
    if (c === '-') { d += `<rect x="${x + .6}" y="11.6" width="6.6" height="4.2"/>`; x += 9.6; continue; }
    const [w, p, vuelta] = DORSAL[c]; d += `<path fill-rule="evenodd" transform="translate(${x})${vuelta ? `rotate(180 ${w / 2} 13.65)` : ''}" d="${p}"/>`; x += w + 2.2;
  }
  return `<svg class="num" viewBox="0 0 ${(x - 2.2).toFixed(1)} 27.3" fill="currentColor" role="img" aria-label="${esc(t)}">${d}</svg>`;
}
const marcador = p => equipos(p).map(e => e.g).join('-');
const color = r => COLORES[r] || { fondo: '#17357d' };
const pinta = r => `style="background:${color(r).fondo}"`, osc = r => color(r).oscuro ? 'osc' : '';
const resultado = p => ['Derrota', 'Empate', 'Victoria'][signo(p) + 1];
const mayus = t => t.replace(',', '').replace(/^./, c => c.toUpperCase());
const sitio = p => p.hora || p.campo ? [p.hora, p.campo].filter(Boolean).join(', ') : 'Hora y campo por confirmar';
const cuando = p => [p.fecha, p.hora && p.hora + 'h'].filter(Boolean).join(', ');
const whatsapp = (texto, lineas) => `<a class="boton b" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(lineas.filter(Boolean).join('\n'))}">${texto}</a>`;
const contarlo = p => { const [a, b] = equipos(p); return whatsapp('Compartir', [`${a.n} ${a.g} - ${b.g} ${b.n} (Jornada ${p.jornada})`, p.goleadores?.length && `Goles: ${p.goleadores.join(', ')}`, p.mvp && `MVP: ${p.mvp}`]); };
const convocar = p => { const [a, b] = equipos(p); return whatsapp('Compartir', [`⚽ Jornada ${p.jornada}: ${a.n} vs ${b.n}`, `📅 ${cuando(p) || 'Fecha por confirmar'}`, p.campo && `📍 ${p.campo}`, p.mapa, '¡Vamos Inter Mitente!']); };
function calendario(p) {   // archivo .ics; solo cuando ya se sabe la hora
  const d = aFecha(p.fecha), h = /(\d+):(\d+)/.exec(p.hora || ''); if (!d || !h) return '';
  d.setHours(+h[1], +h[2]);
  const dos = n => String(n).padStart(2, '0'), txt = t => String(t).replace(/[\\,;]/g, c => '\\' + c), [a, b] = equipos(p);
  const f = x => `${x.getFullYear()}${dos(x.getMonth() + 1)}${dos(x.getDate())}T${dos(x.getHours())}${dos(x.getMinutes())}00`;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Inter Mitente FC//ES', 'BEGIN:VEVENT', `UID:jornada-${p.jornada}-${CLUB.temporada.replace('/', '-')}@intermitente`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`, `DTSTART:${f(d)}`, `DTEND:${f(new Date(+d + 54e5))}`, `SUMMARY:${txt(`${a.n} vs ${b.n} (Jornada ${p.jornada})`)}`,
    p.campo && `LOCATION:${txt(p.campo)}`, p.mapa && `URL:${p.mapa}`, 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
  return `<a class="boton b" download="jornada-${p.jornada}.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}">Añadir al calendario</a>`;
}
const mapa = p => p.mapa ? `<a class="boton b" target="_blank" rel="noopener" href="${esc(p.mapa)}">Cómo llegar</a>` : '';
const verCartel = p => p.cartel ? `<button class="boton b" data-foto="${esc(p.cartel)}">Ver cartel</button>` : '';
const goles = p => p.goleadores?.length ? `<dl><dt>Goles</dt>${p.goleadores.map(g => `<dd>${esc(g)}</dd>`).join('')}</dl>` : '';
const mvp = p => p.mvp ? `<dl><dt>MVP</dt><dd>${esc(p.mvp)}</dd></dl>` : '';

/* portada: los dos escudos cara a cara */
const sig = quedan[0], ult = jugados.at(-1);
if (sig) {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const d = aFecha(sig.fecha), dias = d ? Math.round((d - hoy) / 864e5) : -1, [a, b] = equipos(sig);
  const campo = (e, c) => `<div class="campo ${c} ${e.n === YO ? 'yo' : osc(e.n)}" ${e.n === YO ? '' : pinta(e.n)}><img src="${escudoDe(e.n)}" alt=""><h${c === 'a' ? 1 : 2}>${esc(e.n)}</h${c === 'a' ? 1 : 2}></div>`;
  $('cara').innerHTML = `<div class="duelo">${campo(a, 'a')}${campo(b, 'b')}</div>
    <div class="faja"><div class="caja"><div class="dia"><b>${esc(mayus(fecha(sig, { weekday: 'long', day: 'numeric', month: 'long' })))}</b><span>Jornada ${sig.jornada}. ${esc(sitio(sig))}</span></div>
    ${dias > 1 ? `<div class="faltan">${num(dias)}<span>días <br>para jugar</span></div>` : dias >= 0 ? `<div class="faltan"><b>${dias ? 'Mañana' : 'Hoy'}</b></div>` : ''}<div class="acc">${calendario(sig)}${mapa(sig)}${verCartel(sig)}${convocar(sig)}</div></div></div>`;
} else $('cara').hidden = true;

/* último partido */
if (!ult) $('ult').hidden = true;
else {
  const [a, b] = equipos(ult), foto = ult.imagen || ult.cartel, u = $('ult');
  u.style.background = color(ult.rival).fondo; u.classList.toggle('osc', !!color(ult.rival).oscuro);
  u.innerHTML = `<div class="caja"><div><h2>${resultado(ult)} contra ${esc(ult.rival)}</h2><p>${esc(mayus(fecha(ult, { weekday: 'long', day: 'numeric', month: 'long' })))}, ${esc(ult.campo)}</p>
    <div class="gran"><img src="${escudoDe(a.n)}" alt="${esc(a.n)}">${num(marcador(ult))}<img src="${escudoDe(b.n)}" alt="${esc(b.n)}"></div><div class="det">${goles(ult)}${mvp(ult)}</div><div class="acc">${contarlo(ult)}</div></div>
    ${foto ? `<button data-foto="${esc(foto)}"><img src="${esc(encodeURI(foto))}" width="1080" height="1080" alt="Imagen del partido publicada en Instagram" loading="lazy"></button>` : ''}</div>`;
}

/* tabla: la barra de fondo mide los puntos desde cero */
const ORD = ['', 'Primeros', 'Segundos', 'Terceros', 'Cuartos', 'Quintos', 'Sextos', 'Séptimos', 'Octavos', 'Novenos', 'Décimos', 'Undécimos'];
const filaLiga = (t, i) => `<li class="${t.equipo === YO ? 'yo' : ''}"><i style="width:${lider.pts ? t.pts / lider.pts * 100 : 0}%"></i><span class="pos">${i + 1}</span><img src="${escudoDe(t.equipo)}" alt="" loading="lazy">
  <div><b>${esc(t.equipo)}</b><small class="largo">${s(t.pj, 'partido')}: ${s(t.g, 'ganado')}, ${s(t.e, 'empatado')}, ${s(t.p, 'perdido')}</small><small class="corto">${t.pj} PJ: ${t.g}G ${t.e}E ${t.p}P</small></div><span class="dif"><b>${t.dif > 0 ? '+' : ''}${t.dif}</b><small>${t.gf} a favor, ${t.gc} en contra</small></span><span class="pts">${num(t.pts)}</span></li>`;
$('liga').innerHTML = tabla.map(filaLiga).join('');
$('ligaT').textContent = $('cercaT').textContent = ORD[puesto] || puesto + 'º';
const dist = puesto > 1 ? `A ${s(lider.pts - nuestra.pts, 'punto')} del primero` : 'Nadie por encima', arriba = tabla[puesto - 2];
$('ligaP').textContent = ult ? `${dist}, tras la jornada ${ult.jornada}.` : 'Todavía no ha empezado la liga.';
$('cercaP').textContent = arriba ? `${dist} y a ${s(arriba.pts - nuestra.pts, 'punto')} de ${arriba.equipo.replace(/\.$/, '')}.` : dist + '.';
{ const d = Math.max(0, Math.min(tabla.length - 5, puesto - 3)); $('cerca').innerHTML = tabla.slice(d, d + 5).map((t, i) => filaLiga(t, d + i)).join(''); }

const idVideo = u => /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(u)?.[1];
const pedir = (cual, j) => `mailto:${CORREO}?subject=${encodeURIComponent(`Pedido camiseta ${cual} - Inter Mitente`)}&body=${encodeURIComponent(`Hola, me gustaría pedir la camiseta ${cual}.\n\nTalla: \nNombre y dorsal (opcional): ${j ? `${espalda(j)}, ${j.dorsal}` : ''}\nMi nombre: \n\nGracias.`)}`;
$('club').innerHTML = SOBRE_NOSOTROS.map(t => `<p>${esc(t)}</p>`).join('');
$('enlaces').innerHTML = [...MEJORES_GOLES.map(g => ['Vídeo: ' + g.titulo, [g.jugador, g.jornada && 'jornada ' + g.jornada].filter(Boolean).join(', '), g.youtube, idVideo(g.youtube)]).filter(v => v[3]),
  ['Pedir la camiseta azul', 'Por correo', pedir('local')], ['Pedir la camiseta rosa', 'Por correo', pedir('visitante')], ['Contacto', CORREO, 'mailto:' + CORREO]]
  .map(([a, b, u, v]) => `<li><a href="${esc(v ? 'https://www.youtube.com/watch?v=' + v : u)}"${v ? ` data-video="${v}"` : ''}>${esc(a)}<span>${esc(b)}</span></a></li>`).join('');

/* goleadores y MVP: los cinco primeros; si en la cola empatan muchos, van juntos en una línea */
const lista = (id, filas) => {
  const o = filas.filter(f => f[1] > 0).sort((a, b) => b[1] - a[1]), corte = o[4]?.[1], cola = o.filter(f => f[1] === corte);
  const juntos = o.length > 6 && cola.length > 2 && o[0][1] > corte, top = juntos ? o.filter(f => f[1] > corte) : o.filter((f, i) => i < 5 || f[1] === corte);
  $(id).innerHTML = top.map(([n, v]) => { const j = JUGADORES.find(x => x.nombre === n); return `<li>${num(v)}<div><b>${esc(n)}</b>${j ? `<small>${esc(j.posicion)}, dorsal ${j.dorsal}</small>` : ''}</div></li>`; }).join('')
    + (juntos ? `<li>${num(corte)}<p>${cola.map(f => esc(f[0])).join(', ').replace(/, ([^,]*)$/, ' y $1')}</p></li>` : '') || '<li class="nada">Todavía nadie.</li>';
};
lista('goles', JUGADORES.map(j => [j.nombre, j.goles])); lista('mvps', Object.entries(mvps));

/* Instagram: lo más nuevo primero, y el resultado antes que el cartel */
const usuario = /instagram\.com\/([^/?#]+)/.exec(REDES.instagram || '')?.[1];
$('seguir').hidden = !usuario; $('seguir').href = REDES.instagram || '#'; $('seguir').textContent = `Seguir a @${usuario}`;
const posts = [...orden].reverse().flatMap(p => [p.goles && p.imagen && [p.imagen, `Resultado de la jornada ${p.jornada}, contra ${p.rival}`], p.cartel && [p.cartel, `Cartel de la jornada ${p.jornada}, contra ${p.rival}`]].filter(Boolean));
$('fotos').innerHTML = posts.map(([f, t]) => `<li><button data-foto="${esc(f)}"><img src="${esc(encodeURI(f))}" width="1080" height="1080" alt="${esc(t)}" loading="lazy"></button></li>`).join('');
$('instagram').hidden = !usuario && !posts.length;

/* pie y temporada */
$('pieT').textContent = `${YO} FC, Barakaldo. Temporada ${CLUB.temporada}.`; $('anio').textContent = `Temporada ${CLUB.temporada}`;
$('pieE').innerHTML = `<a href="mailto:${CORREO}">Contacto</a>` + Object.entries({ instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', x: 'X' }).filter(([k]) => REDES[k]).map(([k, n]) => `<a href="${esc(REDES[k])}" target="_blank" rel="noopener">${n}</a>`).join('');
if (!ult) document.querySelectorAll('.peli,[href="#temporada"]').forEach(e => e.hidden = true);

/* partidos: cada uno es una raya de la camiseta; en el móvil las rayas van tumbadas y con lo próximo arriba */
const cuenta = [1, 0, -1].map(r => jugados.filter(p => signo(p) === r).length);
$('balance').textContent = `${s(cuenta[0], 'ganado')}, ${s(cuenta[1], 'empatado')} y ${s(cuenta[2], 'perdido')}, con ${s(jugados.reduce((n, p) => n + p.goles.nosotros, 0), 'gol', 'goles')} a favor y ${jugados.reduce((n, p) => n + p.goles.rival, 0)} en contra. Toca una raya para abrirla.`;
let abierta = (ult || sig)?.jornada;
const raya = p => {
  const [a, b] = equipos(p), ya = !!p.goles, foto = p.imagen || p.cartel;
  return `<article class="raya ${osc(p.rival)} ${ya ? signo(p) > 0 ? 'gana' : '' : 'falta'}" data-n="${p.jornada}" style="--c:${color(p.rival).fondo}">
    <button class="lomo" aria-expanded="false" aria-label="${esc(p.rival)}, ${ya ? `${resultado(p)}, ${marcador(p)}` : ''} ${fecha(p)}"><img src="${escudoDe(p.rival)}" alt="" loading="lazy"><b>${esc(p.rival)}</b>${ya ? num(marcador(p)) : `<em>${fecha(p, { day: 'numeric', month: 'short' })}</em>`}<small>${ya ? resultado(p) : p.local ? 'En casa' : 'Fuera'}</small></button>
    <div class="dentro"><div><p>Jornada ${p.jornada}. ${esc(mayus(fecha(p, { weekday: 'long', day: 'numeric', month: 'long' })))}</p><h2>${esc(a.n)}<br>${esc(b.n)}</h2>
      <div class="gran"><img src="${escudoDe(a.n)}" alt="">${ya ? num(marcador(p)) : '<span class="contra">contra</span>'}<img src="${escudoDe(b.n)}" alt=""></div>
      <p>${esc(sitio(p))}</p><div class="det">${ya ? goles(p) + mvp(p) : ''}</div><div class="acc">${ya ? (foto ? `<button class="boton b" data-foto="${esc(foto)}">Ver imagen</button>` : '') + contarlo(p) : calendario(p) + mapa(p) + verCartel(p) + convocar(p)}</div></div></div></article>`;
};
const movil = matchMedia('(max-width:900px)');
function tejer() {
  $('tela').innerHTML = (movil.matches ? [...quedan, ...[...jugados].reverse()] : [...jugados, ...quedan]).map(raya).join(''); abrir(abierta);
}
function abrir(n) {
  abierta = n;
  document.querySelectorAll('.raya').forEach(r => { const si = +r.dataset.n === n; r.classList.toggle('abre', si); r.firstElementChild.setAttribute('aria-expanded', si); r.lastElementChild.inert = !si; });
}
movil.addEventListener('change', tejer); tejer();
$('tela').addEventListener('click', e => { const l = e.target.closest('.lomo'); if (l) { const n = +l.parentElement.dataset.n; abrir(n === abierta && movil.matches ? 0 : n); if (movil.matches && abierta) l.parentElement.scrollIntoView({ block: 'start' }); } });

/* plantilla: camisetas colgadas */
export const jugador = j => `<li><span class="cifra">${j.dorsal}</span><div><h3>${esc(j.nombre)}</h3><small>${esc(j.posicion)}</small></div><div class="d"><b>${j.partidos}</b> ${j.partidos === 1 ? 'partido' : 'partidos'}${j.goles ? `<br><b>${j.goles}</b> ${j.goles === 1 ? 'gol' : 'goles'}` : ''}${mvps[j.nombre] ? `<br><b>${mvps[j.nombre]}</b> MVP` : ''}</div></li>`;
const ORDEN = ['Portero', 'Defensa', 'Ala', 'Centrocampista', 'Delantero'];
const equipo = [...JUGADORES].sort((a, b) => ORDEN.indexOf(a.posicion) - ORDEN.indexOf(b.posicion) || a.dorsal - b.dorsal);
const suma = j => [s(j.partidos, 'partido'), j.goles && s(j.goles, 'gol', 'goles'), mvps[j.nombre] && `${mvps[j.nombre]} MVP`].filter(Boolean).join(', ');
$('perchas').innerHTML = equipo.map((j, i) => `<li><button data-jug="${i}"><span class="prenda"><img src="img/espalda.webp" width="900" height="1000" alt=""><svg class="gancho" viewBox="0 0 100 40" aria-hidden="true"><path d="M50 26V17a6 6 0 1 0-7-6M22 40L50 26L78 40"/></svg><span class="nom">${esc(espalda(j))}</span>${num(j.dorsal)}</span><b>${esc(j.nombre)}</b><small>${esc(j.posicion)}. ${suma(j)}</small></button></li>`).join('');

/* camiseta de un jugador en 3D: gira sola y se puede arrastrar */
const vest = $('vestuario'); let kit, giro = 0, mano = null, meta = Math.PI, vuelo = 0, cambio = 0, rosa = 0, antes = 0, puesta;
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
function girar(t) {
  if (!vest.open || !kit) { vuelo = 0; return; }
  const dt = Math.min(100, t - antes), paso = quieto ? 1 : dt / 900; antes = t;
  const m = meta + (mano || quieto ? 0 : Math.sin(t / 1400) * .22); giro += (m - giro) * (1 - Math.exp(-dt / (mano ? 32 : 270)));
  cambio += Math.max(-paso, Math.min(paso, rosa - cambio)); kit.medir(); kit.pintar({ giro, cambio, dist: Math.max(7.6, 6.1 / ($('cJug').clientWidth / $('cJug').clientHeight)) }); vuelo = requestAnimationFrame(girar);
}
async function vestir(i) {
  const j = equipo[i]; $('datosJug').innerHTML = `<h2>${esc(j.nombre)}</h2><p>${esc(j.posicion)}. ${suma(j)}</p><p class="nota">Arrastra para girarla.</p><button class="boton oro" id="otra">Ver ${rosa ? 'la azul' : 'la rosa'}</button> <a class="boton b" id="pide" href="${pedir(rosa ? 'visitante' : 'local', j)}">Pedir una así</a>`;
  puesta = j; giro = 0; meta = Math.PI; vest.showModal();
  try {
    kit ??= await (await import('./camiseta.js')).crearCamiseta($('cJug'));
    kit.dorsal({ dorsal: String(j.dorsal), nombre: espalda(j) }); if (!vuelo) vuelo = requestAnimationFrame(girar);
  } catch { $('datosJug').querySelector('.nota').textContent = 'Tu navegador no puede enseñar la camiseta en 3D.'; }
}
$('datosJug').addEventListener('click', e => { if (e.target.id === 'otra') { rosa = +!rosa; e.target.textContent = `Ver ${rosa ? 'la azul' : 'la rosa'}`; $('pide').href = pedir(rosa ? 'visitante' : 'local', puesta); } });
$('cJug').addEventListener('pointerdown', e => { mano = e.clientX; e.target.setPointerCapture(e.pointerId); });
$('cJug').addEventListener('pointermove', e => { if (mano != null) { meta += (e.clientX - mano) * .012; mano = e.clientX; } });
['pointerup', 'pointercancel'].forEach(n => $('cJug').addEventListener(n, () => mano = null));

/* ventanas */
const ficha = $('ficha');
document.addEventListener('click', e => {
  const f = e.target.closest('[data-foto]'), j = e.target.closest('[data-jug]');
  const v = e.target.closest('[data-video]');
  if (f) { const u = esc(encodeURI(f.dataset.foto)); ficha.innerHTML = `<button class="cerrar" aria-label="Cerrar">×</button><img src="${u}" width="1080" height="1080" alt="${esc(f.querySelector('img')?.alt || 'Imagen del partido publicada en Instagram')}"><a class="boton oro" href="${u}" download>Descargar</a>`; ficha.showModal(); }
  else if (v) { e.preventDefault(); ficha.innerHTML = `<button class="cerrar" aria-label="Cerrar">×</button><iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.video}?autoplay=1" title="Vídeo del gol" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; ficha.showModal(); }
  else if (j) vestir(+j.dataset.jug);
  else if (e.target.closest('.cerrar') || e.target === ficha || e.target === vest) e.target.closest('dialog').close();
});

ficha.addEventListener('close', () => ficha.innerHTML = '');   // para el vídeo

/* navegación por #: la temporada solo se carga al entrar */
const vistas = ['inicio', 'partidos', 'clasificacion', 'plantilla', ...(ult ? ['temporada'] : [])];
const VIEJOS = { resultados: 'partidos', calendario: 'partidos', equipaciones: 'plantilla' };   // enlaces de la web anterior
const TROZOS = { goleadores: 'goleadores', instagram: 'instagram', nosotros: 'nosotros', 'mejores-goles': 'nosotros' };   // están dentro de la portada
let temporada;
function ruta() {
  const h0 = location.hash.slice(1), h = VIEJOS[h0] || h0, v = vistas.includes(h) ? h : 'inicio';
  document.body.dataset.v = v; [ficha, vest].forEach(d => d.open && d.close());
  ['inicio', 'partidos', 'clasificacion', 'plantilla', 'temporada'].forEach(x => $('v-' + x).hidden = x !== v);
  document.querySelectorAll('.barra nav a,.pie-nav a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (TROZOS[h]) $(TROZOS[h]).scrollIntoView(); else scrollTo(0, 0);
  if (v === 'temporada') (temporada ??= import('./temporada.js')).then(m => m.activar());
}
addEventListener('hashchange', ruta); ruta();
