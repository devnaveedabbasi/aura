import type Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

/** Scroll to an element id (without #) or a pixel offset, through Lenis when it is running. */
export function scrollToTarget(target: string | number, offset = 0) {
  const lenis = window.__lenis;
  if (typeof target === 'string') {
    const el = document.getElementById(target);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
    else el.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (lenis) lenis.scrollTo(target, { duration: 1.4 });
  else window.scrollTo({ top: target, behavior: 'smooth' });
}
