import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { FLAVORS } from '../data/content';

interface PreloaderProps {
  /** Called as the curtain starts to lift, so the hero intro plays underneath it. */
  onReveal: () => void;
  /** Called once the curtain is gone; the parent unmounts the loader. */
  onDone: () => void;
}

const CRITICAL_IMAGES = ['/assets/logo-1.png', ...FLAVORS.map((f) => f.src)];
const MIN_SHOW_MS = 1600; // long enough to read, short enough not to annoy
const MAX_WAIT_MS = 7000; // never trap a slow connection behind the loader

/** Resolves when an image is decoded (or fails: a broken image must not block the page). */
const loadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => (img.decode ? img.decode().catch(() => {}).then(() => resolve()) : resolve());
    img.onerror = () => resolve();
    img.src = src;
  });

export function Preloader({ onReveal, onDone }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Lock the page before the first paint; SmoothScroll reads this class too
  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.classList.add('is-loading');
    return () => document.documentElement.classList.remove('is-loading');
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = { value: 0 };
    let target = 0;
    let finished = false;

    const render = () => {
      const v = Math.round(progress.value);
      if (countRef.current) countRef.current.textContent = String(v).padStart(3, '0');
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.value / 100})`;
    };

    const tasks: Promise<void>[] = [...CRITICAL_IMAGES.map(loadImage), document.fonts ? document.fonts.ready.then(() => {}) : Promise.resolve()];
    let done = 0;
    tasks.forEach((t) =>
      t.then(() => {
        done += 1;
        target = (done / tasks.length) * 100;
      })
    );

    // Each frame the counter eases toward the real load fraction, but never
    // faster than the minimum show time, so a cached visit still counts up
    // smoothly instead of jumping straight to 100.
    const startedAt = performance.now();
    const tick = () => {
      const timeCap = ((performance.now() - startedAt) / MIN_SHOW_MS) * 100;
      const goal = Math.min(target, timeCap, 99);
      progress.value += (goal - progress.value) * 0.12;
      render();
    };
    if (!reduce) gsap.ticker.add(tick);

    const finish = () => {
      if (finished) return;
      finished = true;
      gsap.ticker.remove(tick);
      gsap.killTweensOf(progress);

      const unlock = () => {
        document.documentElement.classList.remove('is-loading');
        window.__lenis?.start();
      };

      if (reduce) {
        progress.value = 100;
        render();
        onReveal();
        unlock();
        gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: onDone });
        return;
      }

      gsap
        .timeline({ onComplete: onDone })
        .to(progress, { value: 100, duration: 0.45, ease: 'power2.out', onUpdate: render })
        .to('.pl-brand', { yPercent: -120, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, '+=0.1')
        .to('.pl-count', { yPercent: 110, duration: 0.55, ease: 'power3.in' }, '<')
        .to('.pl-foot', { autoAlpha: 0, duration: 0.3 }, '<')
        .add(() => {
          onReveal();
          unlock();
        })
        // Curtain lifts off the page. Explicit 4-value insets on both ends:
        // browsers shorten computed inset() values, which breaks GSAP's matching.
        .fromTo(
          root.current,
          { clipPath: 'inset(0.01% 0.02% 0.03% 0.04%)' },
          { clipPath: 'inset(0.01% 0.02% 100% 0.04%)', duration: 1.05, ease: 'power4.inOut' },
          '<0.15'
        );
    };

    const minDelay = new Promise((r) => setTimeout(r, reduce ? 300 : MIN_SHOW_MS));
    Promise.all([Promise.all(tasks), minDelay]).then(() => finish());
    const bail = setTimeout(finish, MAX_WAIT_MS);

    // Entrance of the loader itself
    if (!reduce) {
      gsap.from('.pl-brand', { yPercent: 60, autoAlpha: 0, duration: 0.9, ease: 'power3.out' });
      gsap.from('.pl-count', { yPercent: 100, duration: 0.9, ease: 'power3.out', delay: 0.1 });
    }

    return () => {
      clearTimeout(bail);
      gsap.ticker.remove(tick);
      gsap.killTweensOf(progress);
    };
  }, [onReveal, onDone]);

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Loading AURA"
      className="fixed inset-0 z-100 flex flex-col overflow-hidden bg-[#070303] text-white"
    >
      {/* Ember glow rising from the floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(226,29,43,0.28)_0%,rgba(138,15,28,0.12)_40%,transparent_70%)]"
      />

      {/* Brand + progress line */}
      <div className="relative flex flex-1 items-center justify-center px-6">
        <div className="pl-brand flex w-full max-w-[300px] flex-col items-center gap-7 sm:max-w-[360px]">
          <img src="/assets/logo-1.png" alt="AURA Energy Drink" width={669} height={373} className="h-auto w-full" />
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            {/* Inline transform, not a scale-x-0 class: Tailwind v4 uses the separate
                `scale` property, which would multiply with the transform we animate. */}
            <div
              ref={barRef}
              className="h-full w-full origin-left bg-gradient-to-r from-aura-crimson via-aura-ember to-aura-silver"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>

      {/* Footer row: tagline + big counter */}
      {/* Phones: tagline on its own line, counter gets the full row.
          sm and up: side by side. */}
      <div className="relative flex flex-col items-end gap-3 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-12 sm:pb-10">
        <p className="pl-foot self-start whitespace-nowrap text-sm leading-relaxed text-white/55 sm:self-auto sm:pb-4">
          Unleash the aura.
        </p>
        {/* Clip only vertically (the slide-in mask); never cut digits sideways */}
        <div className="min-w-0 max-w-full overflow-x-visible overflow-y-clip">
          <span
            ref={countRef}
            className="pl-count display block whitespace-nowrap text-[clamp(3.5rem,19vw,12rem)] leading-[0.85] text-transparent [-webkit-text-stroke:1.5px_rgba(201,202,205,0.55)] [font-variant-numeric:tabular-nums]"
          >
            000
          </span>
        </div>
      </div>
    </div>
  );
}
