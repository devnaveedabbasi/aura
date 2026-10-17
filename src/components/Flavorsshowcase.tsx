'use client';

// components/FlavorsShowcase.tsx
import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SHOWCASE_FLAVORS } from '../data/Flavorss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FlavorsShowcaseProps {
    onShop?: () => void;
}

const pad = (n: number) => String(n + 1).padStart(2, '0');

export const FlavorsShowcase: React.FC<FlavorsShowcaseProps> = ({ onShop }) => {
    const sectionRef = useRef<HTMLElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);
    const total = SHOWCASE_FLAVORS.length;
    const first = SHOWCASE_FLAVORS[0];

    useGSAP(
        () => {
            const root = sectionRef.current;
            if (!root) return;

            const cans = gsap.utils.toArray<HTMLElement>('[data-can]', root);
            const texts = gsap.utils.toArray<HTMLElement>('[data-text]', root);
            const dots = gsap.utils.toArray<HTMLElement>('[data-dot]', root);
            const steps = total - 1;

            /* Initial states: first flavor visible, the rest waiting */
            cans.forEach((el, i) =>
                gsap.set(el, {
                    autoAlpha: i === 0 ? 1 : 0,
                    scale: i === 0 ? 1 : 0.8,
                    y: i === 0 ? 0 : 50,
                    rotate: i === 0 ? 0 : 6,
                    force3D: true,
                })
            );
            texts.forEach((el, i) =>
                gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 60 })
            );
            gsap.set(dots, { scaleX: 1, opacity: 0.3 });
            gsap.set(dots[0], { scaleX: 1, opacity: 1 });

            const tl = gsap.timeline({
                defaults: { ease: 'power2.inOut' },
                scrollTrigger: {
                    trigger: root,
                    start: 'top top',
                    end: () => `+=${window.innerHeight * steps * 0.9}`,
                    pin: true,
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
                        const idx = Math.round(self.progress * steps);
                        if (counterRef.current) counterRef.current.textContent = pad(idx);
                    },
                },
            });

            /* Progress bar across the whole scrub */
            tl.fromTo(
                '[data-progress]',
                { scaleX: 0 },
                { scaleX: 1, ease: 'none', duration: steps },
                0
            );

            /* One transition per flavor change, each occupying 1 timeline unit */
            for (let i = 1; i < total; i++) {
                const t = i - 1;
                const next = SHOWCASE_FLAVORS[i];

                // Current can out
                tl.to(
                    cans[i - 1],
                    { autoAlpha: 0, scale: 0.8, y: -50, rotate: -6, duration: 0.5 },
                    t + 0.1
                );
                // Next can in
                tl.to(
                    cans[i],
                    { autoAlpha: 1, scale: 1, y: 0, rotate: 0, duration: 0.6 },
                    t + 0.4
                );

                // Typography: slide up + fade out, new one in from below
                tl.to(
                    texts[i - 1],
                    { autoAlpha: 0, y: -60, duration: 0.4, ease: 'power2.in' },
                    t + 0.05
                );
                tl.to(
                    texts[i],
                    { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' },
                    t + 0.5
                );

                // Glow + accent morph (CSS variables on the section)
                tl.to(
                    root,
                    {
                        '--accent': next.accent,
                        '--glow': next.glow,
                        '--glow-soft': next.glowSoft,
                        duration: 0.9,
                        ease: 'none',
                    },
                    t + 0.05
                );

                // Indicator dots
                tl.to(dots[i - 1], { opacity: 0.3, scaleX: 1, duration: 0.3 }, t + 0.2);
                tl.to(dots[i], { opacity: 1, scaleX: 1, duration: 0.3 }, t + 0.5);
            }
        },
        { scope: sectionRef, dependencies: [total] }
    );

    return (
        <section
            ref={sectionRef}
            aria-label="AURA flavors"
            className="relative h-[100svh] w-full overflow-hidden bg-[#050000] text-white"
            style={
                {
                    '--accent': first.accent,
                    '--glow': first.glow,
                    '--glow-soft': first.glowSoft,
                } as React.CSSProperties
            }
        >
            {/* Dynamic radial glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        'radial-gradient(ellipse 70% 60% at 50% 42%, var(--glow) 0%, var(--glow-soft) 40%, transparent 72%)',
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80"
            />

            {/* Section label + counter */}
            <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8 lg:px-14">
                <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-white/70">
                    The Flavors
                </span>
                <span className="text-[11px] font-bold tabular-nums tracking-[0.3em] text-white/70">
                    <span ref={counterRef} className="text-white">
                        01
                    </span>{' '}
                    / {pad(total - 1)}
                </span>
            </div>

            <div className="relative z-10 mx-auto grid h-full w-full max-w-[1400px] grid-rows-[minmax(0,1fr)_auto] px-6 pb-10 pt-16 sm:px-10 md:pb-12 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-6 lg:px-14 lg:py-0">
                {/* CAN — top on mobile, right/center on desktop */}
                <div className="relative min-h-0 lg:order-2 lg:col-span-7 lg:h-[78svh]">
                    {SHOWCASE_FLAVORS.map((f, i) => (
                        <div
                            key={f.name}
                            data-can
                            className="absolute inset-0 will-change-transform"
                        >
                            <img
                                src={f.src}
                                alt={f.name}
                                loading={i === 0 ? 'eager' : 'lazy'}
                                draggable={false}
                                sizes="(max-width: 768px) 70vw, (max-width: 1024px) 50vw, 700px"
                                className="pointer-events-none select-none object-contain p-2 sm:p-4 md:p-6"
                                style={{ filter: 'drop-shadow(0 30px 40px var(--glow-soft))' }}
                            />
                        </div>
                    ))}
                </div>

                {/* TEXT — below on mobile, left & vertically centered on desktop */}
                <div className="relative z-20 mt-4 flex flex-col gap-5 text-center lg:order-1 lg:col-span-5 lg:mt-0 lg:text-left">
                    <div className="grid">
                        {SHOWCASE_FLAVORS.map((f, i) => (
                            <div
                                key={f.name}
                                data-text
                                className="col-start-1 row-start-1 flex flex-col items-center gap-3 will-change-transform lg:items-start lg:gap-5"
                            >
                                {f.signature && (
                                    <span
                                        className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em]"
                                        style={{ background: 'var(--glow-soft)' }}
                                    >
                                        Signature
                                    </span>
                                )}
                                <h2 className="text-balance text-[2rem] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
                                    {f.name}
                                </h2>
                                <p className="max-w-md text-[13px] leading-relaxed text-white/80 sm:text-[15px]">
                                    {f.details.includes(',') ? (
                                        f.details.split(',').map((part, k) => (
                                            <span
                                                key={k}
                                                className={
                                                    k === 0
                                                        ? 'block font-bold uppercase tracking-widest text-white'
                                                        : 'block'
                                                }
                                            >
                                                {part.trim()}
                                            </span>
                                        ))
                                    ) : (
                                        f.details
                                    )}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col items-center gap-5 lg:items-start">
                        <button
                            onClick={onShop}
                            className="rounded-md border border-white/10 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-transform duration-300 active:scale-[0.97]"
                            style={{
                                background:
                                    'linear-gradient(to bottom, var(--accent), color-mix(in srgb, var(--accent) 55%, black))',
                                boxShadow: '0 10px 30px -8px var(--glow)',
                            }}
                        >
                            Shop Flavors
                        </button>

                        {/* Indicators + progress */}
                        <div className="flex w-full max-w-[260px] flex-col gap-3" aria-hidden="true">
                            <div className="flex items-center justify-center gap-2 lg:justify-start">
                                {SHOWCASE_FLAVORS.map((f) => (
                                    <span
                                        key={f.name}
                                        data-dot
                                        className="block h-1.5 w-6 origin-left rounded-full"
                                        style={{ background: f.accent }}
                                    />
                                ))}
                            </div>
                            <div className="h-px w-full bg-white/15">
                                <div
                                    data-progress
                                    className="h-full origin-left"
                                    style={{ background: 'var(--accent)' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FlavorsShowcase;