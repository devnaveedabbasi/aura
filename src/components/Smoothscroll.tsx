'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AOS from 'aos';
import '../lib/scroll';

import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * One Lenis instance for the whole page, driven by GSAP's ticker so
 * ScrollTrigger pins and scrubs stay in lockstep with the smoothed scroll.
 * AOS is initialised here too and re-measured whenever ScrollTrigger
 * refreshes (pin spacers change the page height).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: () => reduce,
    });
    const refreshAos = () => AOS.refresh();
    ScrollTrigger.addEventListener('refresh', refreshAos);

    // Fonts and images change layout after first paint
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(onLoad);

    if (reduce) {
      return () => {
        ScrollTrigger.removeEventListener('refresh', refreshAos);
        window.removeEventListener('load', onLoad);
      };
    }

    // Avoids pin jitter when mobile browser toolbars show/hide.
    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;
    // The preloader may still be up; it calls lenis.start() when it lifts
    if (document.documentElement.classList.contains('is-loading')) lenis.stop();

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.__lenis = null;
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.removeEventListener('refresh', refreshAos);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  return <>{children}</>;
}
