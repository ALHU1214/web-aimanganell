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

/* ---------- vista previa en el móvil (/diseno-web/) ----------
   10-dic-2026 (Álvaro: en el móvil, recorrer con el dedo un recuadro a todo
   el ancho «queda tosco»). En el móvil cada proyecto se ve como en el
   ordenador, en pequeño, y su web baja sola despacio y vuelve a subir, la de
   PC y la de móvil a la vez, como un vídeo. Solo se mueve mientras está en
   pantalla; con «reducir movimiento», quieta arriba. Los marcos no tienen
   scroll en el móvil (trabajos.css): el dedo baja la página. */
export function initVistaPrevia(): void {
  const visores = $$<HTMLElement>('.tr-visor');
  if (!visores.length || !('animate' in Element.prototype)) return;
  const movil = window.matchMedia('(max-width: 760px)');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  const DURACION = 15000;   // una vuelta: arriba, baja, pausa, sube, pausa

  type Vista = { visor: HTMLElement; anims: Animation[]; enPantalla: boolean; pendiente: number };
  const vistas: Vista[] = visores.map((visor) => ({ visor, anims: [], enPantalla: false, pendiente: 0 }));

  function montar(v: Vista): void {
    v.anims.forEach((a) => a.cancel());
    v.anims = [];
    if (!movil.matches || quieto.matches) return;
    v.visor.querySelectorAll<HTMLElement>('.tr-marco').forEach((marco) => {
      const img = marco.querySelector<HTMLElement>('img');
      if (!img || !marco.offsetParent) return;
      marco.scrollTop = 0;
      const recorrido = img.offsetHeight - marco.clientHeight;
      if (recorrido <= 0) return;
      const abajo = `translateY(-${recorrido}px)`;
      const anim = img.animate([
        { transform: 'none', offset: 0 },
        { transform: 'none', offset: .1, easing: 'cubic-bezier(.45, 0, .25, 1)' },
        { transform: abajo, offset: .64 },
        { transform: abajo, offset: .74, easing: 'cubic-bezier(.45, 0, .25, 1)' },
        { transform: 'none', offset: .94 },
        { transform: 'none', offset: 1 },
      ], { duration: DURACION, iterations: Infinity });
      if (!v.enPantalla) anim.pause();
      v.anims.push(anim);
    });
  }
  // Varias señales seguidas (cargar la imagen, girar el móvil): se monta una vez
  function remontar(v: Vista): void {
    cancelAnimationFrame(v.pendiente);
    v.pendiente = requestAnimationFrame(() => montar(v));
  }

  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      const v = vistas.find((x) => x.visor === e.target);
      if (!v) return;
      v.enPantalla = e.isIntersecting;
      v.anims.forEach((a) => (e.isIntersecting ? a.play() : a.pause()));
    });
  });
  const ro = new ResizeObserver((cambios) => {
    cambios.forEach((c) => {
      const v = vistas.find((x) => x.visor.contains(c.target));
      if (v) remontar(v);
    });
  });
  vistas.forEach((v) => {
    io.observe(v.visor);
    v.visor.querySelectorAll('.tr-marco, .tr-marco img').forEach((el) => ro.observe(el));
  });
  const todas = (): void => vistas.forEach(remontar);
  movil.addEventListener('change', todas);
  quieto.addEventListener('change', todas);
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
