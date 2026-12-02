import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * The page's one authored scroll moment.
 * Pinned: the ring-pull close-up pushes in, then the full can-in-smoke shot
 * opens out of it through a clip-path window while the headline swaps.
 * Reduced motion: no pin, the final frame is shown as a static scene.
 */
export function CrackOpenSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.co-line-b', { yPercent: 110 });
        gsap.set('.co-copy', { autoAlpha: 0, y: 24 });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '+=160%',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to('.co-tab', { scale: 1.35, filter: 'brightness(0.55)', duration: 1 }, 0)
          .to('.co-line-a', { yPercent: -110, duration: 0.35, ease: 'power2.in' }, 0.35)
          // explicit 4-value insets on both ends: the browser shortens computed
          // inset() values, which would misalign GSAP's number matching
          .fromTo(
            '.co-reveal',
            { clipPath: 'inset(36% 38% 36% 38% round 28px)' },
            { clipPath: 'inset(0.01% 0.02% 0.03% 0.04% round 0px)', duration: 0.6, ease: 'power2.inOut', immediateRender: true },
            0.3
          )
          .fromTo('.co-can', { scale: 1.35 }, { scale: 1, duration: 0.7, ease: 'power2.out' }, 0.3)
          .to('.co-line-b', { yPercent: 0, duration: 0.3, ease: 'power3.out' }, 0.62)
          .to('.co-copy', { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0.75);
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      id="open"
      ref={root}
      aria-labelledby="open-title"
      className="relative h-svh min-h-140 w-full overflow-hidden bg-black"
    >
      {/* Layer 1: ring-pull macro */}
      <img
        src="/assets/about/2.jpg"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        loading="lazy"
        decoding="async"
        className="co-tab absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      />

      {/* Layer 2: can in smoke, opened through a clip-path window */}
      <div className="co-reveal absolute inset-0 overflow-hidden">
        <img
          src="/assets/about/3.png"
          alt="A Classic Aura can standing in dark smoke"
          width={2752}
          height={1536}
          loading="lazy"
          decoding="async"
          className="co-can absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.15)_45%,rgba(0,0,0,0.35)_100%)]"
        />
      </div>

      {/* Headline: two lines share one mask so they hand over cleanly */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[14%] z-10 px-6 sm:bottom-[12%] sm:px-12">
        <div className="mx-auto max-w-[1300px]">
          <h2 id="open-title" className="relative overflow-hidden pb-2">
            <span className="co-line-a display block text-[clamp(3rem,11vw,9.5rem)] text-white motion-reduce:hidden">
              Crack it open
            </span>
            <span className="co-line-b display absolute inset-x-0 top-0 block text-[clamp(3rem,11vw,9.5rem)] text-white motion-reduce:static">
              Classic Aura
            </span>
          </h2>
          <p className="co-copy mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
            Original energy blend, flavoured. Matte black can, chrome markhor, ice-cold inside.
          </p>
        </div>
      </div>
    </section>
  );
}
