import { $$ } from './utils';

/* ---------- índice de /diseno-web/ ----------
   Botones (data-ir) que bajan hasta su proyecto (data-proyecto). No son
   enlaces "#salomn" a propósito: con anclas, Google sacaba cada proyecto
   como enlace aparte debajo de AI MANGANELL al buscar la marca
   (20-nov-2026, Álvaro). Quien llegue con un enlace antiguo con #slug
   (guardado, el desvío de /trabajos/ o el de Google mientras lo tenga)
   baja igual hasta su proyecto. */
export function initIndiceTrabajos(): void {
  const proyectos = $$<HTMLElement>('[data-proyecto]');
  if (!proyectos.length) return;
  const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ir(slug: string, comportamiento: ScrollBehavior, enfocar: boolean): void {
    const destino = proyectos.find((p) => p.dataset.proyecto === slug);
    if (!destino) return;
    destino.scrollIntoView({ behavior: comportamiento, block: 'start' });
    const titulo = destino.querySelector<HTMLElement>('.tr-nombre');
    if (enfocar && titulo) {
      titulo.tabIndex = -1;
      titulo.focus({ preventScroll: true });
    }
  }

  $$<HTMLButtonElement>('[data-ir]').forEach((boton) => {
    boton.addEventListener('click', () => ir(boton.dataset.ir || '', suave ? 'smooth' : 'instant', true));
  });

  const ancla = decodeURIComponent(location.hash.slice(1));
  if (ancla) ir(ancla, 'instant', false);
}

/* ---------- página /diseno-web/ ----------
   10-dic-2026 (Álvaro): fuera el scroll obligatorio. Antes cada proyecto se
   quedaba quieto mientras la página hacía pasar su web; ahora la página baja
   siempre normal y la web se recorre por dentro de su recuadro: en el
   ordenador, con el ratón encima y la rueda (con el ratón fuera, baja la
   página); en el móvil, con el dedo sobre el recuadro. Al llegar al final de
   la web, el siguiente movimiento sigue bajando la página.
   El scroll es el del navegador (overflow en .tr-marco, trabajos.css). Aquí
   solo se hace que, en el ordenador, la captura de PC y la de móvil bajen a
   la vez: la que mueves arrastra a la otra en la misma proporción. */
export function initTrabajos(): void {
  $$<HTMLElement>('.tr-visor').forEach((visor) => {
    const marcos = Array.from(visor.querySelectorAll<HTMLElement>('.tr-marco'));
    if (marcos.length < 2) return;
    // El que mueve es el último que ha tocado la persona: así, al mover el
    // otro desde aquí, su propio aviso de scroll no vuelve a mover al primero.
    let lider: HTMLElement | null = null;
    marcos.forEach((marco) => {
      const tomar = (): void => { lider = marco; };
      marco.addEventListener('wheel', tomar, { passive: true });
      marco.addEventListener('touchstart', tomar, { passive: true });
      marco.addEventListener('pointerdown', tomar);
      marco.addEventListener('keydown', tomar);
      marco.addEventListener('scroll', () => {
        if (marco !== lider) return;
        const max = marco.scrollHeight - marco.clientHeight;
        const p = max > 0 ? marco.scrollTop / max : 0;
        marcos.forEach((otro) => {
          if (otro === marco || !otro.offsetParent) return;   // oculto (en el móvil, el de PC)
          otro.scrollTop = p * (otro.scrollHeight - otro.clientHeight);
        });
      }, { passive: true });
    });
  });
}

/* ---------- testimonios de /diseno-web/ ----------
   26-nov-2026: las cinco estrellas se encienden una a una cuando la
   sección llega a la pantalla, como la nota de Google. Sin JavaScript o
   con «reducir movimiento», se ven encendidas desde el principio. */
export function initTestimonios(): void {
  const testimonios = $$<HTMLElement>('.tr-testimonio');
  if (!testimonios.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js-estrellas');
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('anima');
      io.unobserve(e.target);
    });
  }, { threshold: 0.4 });
  testimonios.forEach((t) => io.observe(t));
}
