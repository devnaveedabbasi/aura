import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const TRAITS = [
  { title: 'Spiral horns', text: 'The twist on every can, outlined in chrome and red.' },
  { title: 'Sure-footed', text: 'Markhor climb cliffs most animals will not try.' },
  { title: 'A little untamed', text: 'Steady, stubborn, and never part of the herd.' },
];

export function MarkhorSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Chrome ring draws itself around the emblem as the section passes
        gsap.fromTo(
          '.mk-ring',
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'center 45%', scrub: 0.6 },
          }
        );
        gsap.fromTo(
          '.mk-emblem',
          { rotate: -5, scale: 0.92 },
          {
            rotate: 4,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        );
        // Macro strip drifts slower than the page
        gsap.fromTo(
          '.mk-macro',
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: { trigger: '.mk-macro-wrap', start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      id="mark"
      ref={root}
      aria-labelledby="mark-title"
      className="relative overflow-hidden bg-[#1b1b1e] px-6 pt-24 sm:px-12 sm:pt-32"
    >
      <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Emblem */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle cx="50" cy="50" r="48.5" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
            <circle
              className="mk-ring"
              cx="50"
              cy="50"
              r="48.5"
              fill="none"
              stroke="url(#mk-grad)"
              strokeWidth="0.6"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="0"
            />
            <defs>
              <linearGradient id="mk-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c9cacd" />
                <stop offset="100%" stopColor="#e21d2b" />
              </linearGradient>
            </defs>
          </svg>
          <img
            src="/assets/logo-2.png"
            alt="The AURA markhor emblem"
            width={2048}
            height={2048}
            loading="lazy"
            decoding="async"
            className="mk-emblem absolute inset-[6%] h-[88%] w-[88%] rounded-full object-cover"
          />
        </div>

        {/* Story */}
        <div className="flex flex-col gap-8">
          <h2
            id="mark-title"
            data-aos="fade-left"
            className="display text-[clamp(2.75rem,7vw,5.75rem)] text-white"
          >
            Wear the horns.
          </h2>
          <p
            data-aos="fade-left"
            data-aos-delay="100"
            className="max-w-lg text-base leading-relaxed text-white/75 sm:text-lg"
          >
            The goat on the can is a markhor, a wild mountain goat known for its spiral horns and for
            climbing where nothing else can. It is the mark on every AURA can, and the attitude in it.
          </p>

          <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {TRAITS.map((t, i) => (
              <div
                key={t.title}
                data-aos="fade-up"
                data-aos-delay={120 + i * 90}
                className="bg-[#1b1b1e] p-5"
              >
                <dt className="font-semibold text-aura-silver">{t.title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/65">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Macro strip: the emblem as it lives on the can */}
      <div className="mk-macro-wrap relative mx-auto mt-24 h-[38vh] min-h-[240px] max-w-[1300px] overflow-hidden rounded-t-[2rem] sm:mt-32">
        <img
          src="/assets/about/1.jpg"
          alt="Close-up of the markhor emblem printed on a cold Classic Aura can"
          width={1376}
          height={768}
          loading="lazy"
          decoding="async"
          className="mk-macro absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-aura-bg/70 to-transparent" />
      </div>
    </section>
  );
}
