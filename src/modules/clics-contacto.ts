/* ---------- clics de contacto ----------
   Cuenta en Analytics y en Clarity quién pulsa el correo, el teléfono o
   WhatsApp, además de los formularios (generate_lead). Solo de quien ha
   aceptado las cookies: la política dice que sin aceptar únicamente se envía
   la visita. Con ?no-medir no hay window.gtag y no sale nada. */
function eventoDe(href: string): string {
  if (href.startsWith('mailto:')) return 'clic_correo';
  if (href.startsWith('tel:')) return 'clic_llamar';
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'clic_whatsapp';
  return '';
}

export function initClicsContacto(): void {
  // Delegado y en captura: vale también para los enlaces que se rellenan
  // después (el WhatsApp de /gracias/).
  document.addEventListener('click', (e: Event) => {
    const enlace = (e.target as Element).closest('a[href]');
    const evento = enlace ? eventoDe(enlace.getAttribute('href') || '') : '';
    if (!evento) return;
    try { if (localStorage.getItem('am_cookies') !== 'all') return; } catch (err) { return; }
    window.gtag?.('event', evento);
    window.clarity?.('event', evento);
  }, true);
}
