'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAVORS } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface HeroCarouselProps {
  onExploreFlavors: () => void;
  onWatchCampaign?: () => void;
  header?: React.ReactNode;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onExploreFlavors,
  onWatchCampaign,
  header,
}) => {
  // index     → drives theme / glow / dots (changes as soon as scroll crosses a step)
  // textIndex → drives headline / features text (changes mid-crossfade)
  const [index, setIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const indexRef = useRef(0);
  const reduceMotion = useRef(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const canRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const splashRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Text block refs for crossfade
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);

  /* ─────────────── INIT (unchanged) ─────────────── */
  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    canRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        autoAlpha: i === 0 ? 1 : 0,
        scale: i === 0 ? 1 : 0.85,
        xPercent: 0,
        yPercent: 0,
        y: i === 0 ? 0 : 30,
        rotateY: i === 0 ? 0 : 18,
        transformOrigin: '50% 50%',
        force3D: true,
      });
    });

    const ctx = gsap.context(() => {
      if (reduceMotion.current) return;

      floatRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          y: -14,
          duration: 3 + i * 0.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      if (splashRef.current) {
        gsap.to(splashRef.current, {
          scale: 1.06,
          opacity: 0.9,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, containerRef);

    return () => {
      ctx.revert();
      canRefs.current.forEach((el) => el && gsap.killTweensOf(el));
      floatRefs.current.forEach((el) => el && gsap.killTweensOf(el));
    };
  }, []);

  /* ─────────────── SCROLL: PIN + SCRUB ───────────────
   * Layout effect so this pin is created before later sections' pins
   * (useGSAP also runs as a layout effect), keeping their start positions right. */
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const cans = canRefs.current.filter(Boolean) as HTMLDivElement[];
    const steps = cans.length - 1;
    if (steps < 1) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const textEls = () =>
      [textLeftRef.current, textRightRef.current].filter(
        Boolean
      ) as HTMLElement[];

    // Text swap: fade/slide old text out → swap content → new text in
    const changeTo = (idx: number) => {
      indexRef.current = idx;
      setIndex(idx);

      if (reduce) {
        setTextIndex(idx);
        return;
      }

      const els = textEls();
      gsap.killTweensOf(els);
      gsap.to(els, {
        autoAlpha: 0,
        y: -10,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          setTextIndex(indexRef.current);
          gsap.fromTo(
            els,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out' }
          );
        },
      });
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${window.innerHeight * steps * 0.85}`,
          pin: true,
          pinSpacing: true,
          refreshPriority: 10,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / steps,
            duration: { min: 0.2, max: 0.6 },
            delay: 0.05,
            ease: 'power1.inOut',
          },
          onUpdate: (self) => {
            const idx = Math.min(Math.round(self.progress * steps), steps);
            if (idx !== indexRef.current) changeTo(idx);
          },
        },
      });

      stRef.current = tl.scrollTrigger ?? null;

      const travel = 60;
      const yOffset = 40;

      for (let i = 1; i <= steps; i++) {
        const t = i - 1;

        // current can out (same motion as before)
        tl.to(
          cans[i - 1],
          reduce
            ? { autoAlpha: 0, duration: 0.9 }
            : {
              xPercent: -travel,
              y: yOffset,
              scale: 0.75,
              rotateY: -22,
              autoAlpha: 0,
              duration: 0.9,
            },
          t
        );

        // next can in
        tl.fromTo(
          cans[i],
          reduce
            ? { autoAlpha: 0 }
            : {
              xPercent: travel,
              y: yOffset,
              scale: 0.75,
              rotateY: 22,
              autoAlpha: 0,
            },
          reduce
            ? { autoAlpha: 1, duration: 0.9, immediateRender: false }
            : {
              xPercent: 0,
              y: 0,
              scale: 1,
              rotateY: 0,
              autoAlpha: 1,
              duration: 0.9,
              immediateRender: false,
            },
          t + 0.05
        );
      }

      // make timeline length exactly `steps` so snapping lines up with each can
      tl.set({}, {}, steps);
    }, root);

    return () => {
      ctx.revert();
      stRef.current = null;
      gsap.killTweensOf(textEls());
    };
  }, []);

  /* ─────────────── DOT CLICK → scroll to that flavor ─────────────── */
  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    const steps = FLAVORS.length - 1;
    const top = st.start + (st.end - st.start) * (i / steps);
    const lenis = (window as any).__lenis;
    if (lenis) lenis.scrollTo(top, { duration: 1.2 });
    else window.scrollTo({ top, behavior: 'smooth' });
  };

  const currentFlavor = FLAVORS[index];
  const textFlavor = FLAVORS[textIndex];
  const theme = currentFlavor.theme;

  /* ─────────────── RENDER ─────────────── */
  return (
    <div
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#1a0505] text-white"
    >
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1400px] flex-col justify-center">
        <div className="relative flex min-h-svh w-full flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-gradient-to-b from-[#050000] via-[#0d0404] to-[#140505] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)]">
          {/* Dynamic atmosphere — colors change with flavor */}
          <div className="pointer-events-none absolute inset-0 transition-all duration-700">
            <div
              className="absolute bottom-0 left-1/2 h-[85%] w-[90%] -translate-x-1/2 transition-all duration-700"
              style={{
                background: `radial-gradient(ellipse at 50% 100%, ${theme.glow} 0%, ${theme.glowSoft} 38%, transparent 72%)`,
              }}
            />
            <div className="absolute left-0 top-0 h-full w-[35%] bg-gradient-to-r from-black/60 to-transparent" />
            <div className="absolute right-0 top-0 h-full w-[25%] bg-gradient-to-l from-black/60 to-transparent" />
          </div>

          {header}

          <div className="relative flex flex-1 flex-col justify-center px-6 pb-1 pt-24 sm:px-10 sm:pt-28 lg:px-14">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
              {/* LEFT — Text (crossfades on change) */}
              <div
                ref={textLeftRef}
                className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-4"
              >
                {/* Mask so the intro can raise the headline from below */}
                <div className="overflow-hidden pb-1">
                  <h1
                    data-intro="title"
                    className="text-[2.5rem] font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-[2.9rem] xl:text-[3.2rem]"
                  >
                    {textFlavor.headline}
                  </h1>
                </div>

                <p data-intro="sub" className="max-w-md text-sm leading-relaxed text-white/85">
                  {textFlavor.subline}
                </p>

                <div data-intro="cta" className="mt-2 flex flex-wrap gap-3">
                  <button
                    onClick={onExploreFlavors}
                    className="rounded-md border border-white/10 px-7 py-3 text-sm font-bold uppercase tracking-widest text-white transition-[background,box-shadow,transform] duration-500 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    style={{
                      background: `linear-gradient(to bottom, ${theme.base}, ${theme.dark})`,
                      boxShadow: `0 10px 30px -8px ${theme.glow}`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `linear-gradient(to bottom, ${theme.light}, ${theme.base})`;
                      e.currentTarget.style.boxShadow = `0 12px 36px -6px ${theme.light}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `linear-gradient(to bottom, ${theme.base}, ${theme.dark})`;
                      e.currentTarget.style.boxShadow = `0 10px 30px -8px ${theme.glow}`;
                    }}
                  >
                    Explore the range
                  </button>
                  {onWatchCampaign && (
                    <button
                      onClick={onWatchCampaign}
                      className="rounded-md border border-white/20 px-6 py-3 text-sm font-bold uppercase tracking-widest text-white/85 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Find a stockist
                    </button>
                  )}
                </div>
              </div>

              {/* CENTER — Can carousel (Dead center with 4-4-4 grid) */}
              <div
                ref={containerRef}
                className="relative order-1 flex flex-col items-center justify-center mx-auto w-full lg:order-2 lg:col-span-4"
              >
                {/* Splash glow — dynamic color */}
                <div
                  ref={splashRef}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px] transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle, ${theme.glow} 0%, ${theme.glowSoft} 45%, transparent 70%)`,
                  }}
                />

                <div data-intro="can" className="relative mx-auto flex h-[300px] w-full max-w-[380px] items-center justify-center sm:h-[400px] lg:-ml-8 lg:h-[450px]">
                  {FLAVORS.map((can, i) => (
                    <div
                      key={can.id}
                      ref={(el) => {
                        canRefs.current[i] = el;
                      }}
                      className="absolute inset-0 flex items-center justify-center will-change-transform"
                      style={{ perspective: '1200px' }}
                    >
                      <div
                        ref={(el) => {
                          floatRefs.current[i] = el;
                        }}
                        className="relative flex flex-col items-center justify-center h-full will-change-transform"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-[10px] left-1/2 h-[40px] w-[200px] -translate-x-1/2 rounded-[50%] blur-[20px]"
                          style={{
                            background: `radial-gradient(ellipse at center, ${theme.glow} 0%, ${theme.glowSoft} 35%, rgba(80,0,0,0.25) 60%, transparent 80%)`,
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-[18px] h-[16px] w-[130px] -translate-x-1/2 rounded-[50%] blur-[8px]"
                          style={{
                            background: `radial-gradient(ellipse at center, ${theme.glow} 0%, ${theme.glowSoft} 50%, transparent 85%)`,
                          }}
                        />
                        <img
                          src={can.src}
                          alt={i === 0 ? `${can.name} energy drink can` : ""}
                          width={400}
                          height={680}
                          decoding="async"
                          fetchPriority={i === 0 ? 'high' : 'low'}
                          draggable={false}
                          className="pointer-events-none relative z-10 mx-auto block h-[280px] w-auto object-contain sm:h-[380px] lg:h-[430px]"
                          style={{
                            filter: `drop-shadow(0 20px 30px ${theme.glowSoft})`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dots commented out as requested */}
                {/*
                <div className="relative z-20 mt-2 flex items-center justify-center gap-2">
                  {FLAVORS.map((can, i) => (
                    <button
                      key={can.id}
                      onClick={() => goTo(i)}
                      aria-label={`Show ${can.name}`}
                      aria-current={i === index}
                      className="group flex h-8 w-8 items-center justify-center"
                    >
                      <span
                        className="block rounded-full transition-all duration-300"
                        style={
                          i === index
                            ? {
                              height: '0.5rem',
                              width: '2rem',
                              background: `linear-gradient(to right, ${theme.base}, ${theme.light})`,
                              boxShadow: `0 0 14px ${theme.glow}`,
                            }
                            : {
                              height: '0.5rem',
                              width: '0.5rem',
                              background: 'rgba(255,255,255,0.25)',
                            }
                        }
                      />
                    </button>
                  ))}
                </div>
                */}

                <p
                  aria-live="polite"
                  className="mt-1 text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-500 lg:hidden"
                  style={{ color: theme.light }}
                >
                  {currentFlavor.name}
                </p>
              </div>

              {/* RIGHT — Features (crossfades on change) */}
              <div
                ref={textRightRef}
                className="order-3 hidden flex-col gap-4 lg:col-span-4 lg:flex"
              >
                {textFlavor.features.map((f, idx) => (
                  <div
                    key={idx}
                    data-intro="feature"
                    className="border-b border-white/15 pb-4 last:border-b-0 last:pb-0"
                  >
                    <h3 className="mb-1 text-lg font-extrabold uppercase tracking-widest text-white">
                      {f.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-white/75">
                      {f.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats strip — pulled up closer to the can */}
          <div
            className="relative mt-8 overflow-hidden border-t border-white/10 lg:-mt-20 backdrop-blur-sm transition-[background] duration-700"
            style={{
              background: `linear-gradient(to right, ${theme.stripFrom}, ${theme.stripVia}, ${theme.stripTo})`,
            }}
          >
            <div data-intro="stats" className="mx-auto grid max-w-none grid-cols-3 gap-0">
              {currentFlavor.stats.map((s, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center justify-center gap-1 px-2 py-3 text-center sm:flex-row sm:gap-4 sm:px-6 sm:py-3.5 sm:text-left lg:px-8 ${idx !== currentFlavor.stats.length - 1
                    ? 'border-r border-white/10'
                    : ''
                    }`}
                >
                  <span
                    className="text-2xl font-bold leading-none transition-colors duration-700 sm:text-4xl lg:text-5xl"
                    style={{ color: '#fff' }}
                  >
                    {s.n}
                  </span>
                  <span aria-hidden="true" className="hidden h-10 w-px bg-white/40 sm:block" />
                  <div>
                    <p className="text-[11px] font-extrabold uppercase leading-tight tracking-wide text-white sm:text-sm lg:text-base">
                      {s.title}
                    </p>
                    <p className="mt-0.5 hidden max-w-[170px] text-[11px] leading-snug text-white/70 md:block">
                      {s.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};