/* App instalable: copia guardada para cuando no hay cobertura y aviso de instalación */
const $ = id => document.getElementById(id);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

const ua = navigator.userAgent;
const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const safari = ios && !/CriOS|FxiOS|EdgiOS|Instagram|FBAN|FBAV|WhatsApp|GSA/.test(ua);
const caja = $('instalar'), boton = $('instalarB');
let aviso = null, cerrado = false;
try { cerrado = localStorage.getItem('installDismissed') === '1'; } catch { }

function mostrar(html, conBoton) { $('instalarT').innerHTML = html; boton.hidden = !conBoton; caja.hidden = false; }
function ofrecer(aMano) {
  if (cerrado && !aMano) return;
  if (aviso) mostrar('Tenla en tu pantalla de inicio, como cualquier otra app.', true);
  else if (safari) mostrar('Pulsa <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11v9h12v-9"/></svg> <b>Compartir</b> y luego «Añadir a pantalla de inicio».', false);
  else if (ios) mostrar('Abre esta página en <b>Safari</b> para poder instalarla.', false);
}
function enlacePie() {   // para volver a ver el aviso
  if ($('instalarE')) return;
  const a = document.createElement('a'); a.href = '#'; a.id = 'instalarE'; a.textContent = 'Instalar app';
  a.addEventListener('click', e => { e.preventDefault(); ofrecer(true); }); $('pieE').append(a);
}
if (!instalada) {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); aviso = e; enlacePie(); ofrecer(false); });
  addEventListener('appinstalled', () => caja.hidden = true);
  boton.addEventListener('click', async () => { if (!aviso) return; aviso.prompt(); await aviso.userChoice; aviso = null; caja.hidden = true; });
  $('instalarX').addEventListener('click', () => { caja.hidden = true; cerrado = true; try { localStorage.setItem('installDismissed', '1'); } catch { } });
  if (ios) { enlacePie(); setTimeout(() => ofrecer(false), 1500); }
}
