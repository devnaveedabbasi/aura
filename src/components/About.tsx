'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
  const containerRef = useRef(null);
  const marqueeRef = useRef(null);

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    // 1. Infinite Background Marquee Animation
    gsap.to(marqueeRef.current, {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1,
    });

    // 2. Entrance Animations for Text and Grid (ScrollTrigger)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%", // Jab section screen ke 75% hisse par aaye tab chale
        toggleActions: "play none none reverse",
      }
    });

    // Left Text slide up & fade in
    tl.from('.about-text', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out"
    })
      // Bento Grid Cards scale & fade in
      .from('.bento-card', {
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.5)"
      }, "-=0.4"); // Text animation khatam hone se thoda pehle shuru ho

  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-black overflow-hidden py-24 flex items-center justify-center"
    >
      {/* Background Marquee Text */}
      <div aria-hidden="true" className="absolute top-1/2 left-0 -translate-y-1/2 w-[200%] flex pointer-events-none select-none z-0">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap text-[12vw] md:text-[15vw] font-black uppercase tracking-tighter opacity-10"
          style={{ WebkitTextStroke: '2px #333', color: 'transparent' }}
        >
          <span>UNLEASH THE AURA • UNLEASH THE AURA • UNLEASH THE AURA • UNLEASH THE AURA •&nbsp;</span>
          <span>UNLEASH THE AURA • UNLEASH THE AURA • UNLEASH THE AURA • UNLEASH THE AURA •&nbsp;</span>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Side: Typography */}
        <div className="flex flex-col space-y-6">
          <h2 className="about-text text-balance text-[2.75rem] sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl font-bold text-white uppercase leading-[1.1] tracking-wide">
            Not Just A Drink. <br />
            <span className="text-[#FF0000] drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]">
              It's Pure Adrenaline.
            </span>
          </h2>
          <p className="about-text text-white/70 text-lg md:text-xl max-w-lg leading-relaxed">
            Born from the desire to push boundaries. AURA is engineered for athletes, creators, and night owls who refuse to settle. A clean, explosive energy blend designed to keep you sharp, focused, and unstoppable.
          </p>
        </div>

        {/* Right Side: Bento Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 h-[380px] sm:h-[460px] md:h-[520px] lg:h-[500px]">

          {/* Card 1 */}
          <div className="bento-card col-span-1 bg-[#111] border border-gray-800 rounded-3xl p-6 flex flex-col justify-end relative overflow-hidden group hover:border-[#FF0000] transition-colors duration-500">
            <img
              loading="lazy"
              decoding="async"
              src="/assets/about/2.jpg"
              alt="Close-up of a cold AURA can ring-pull"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-100 transition-[transform,opacity] duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FF0000]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <h3 className="text-white font-bold text-2xl z-10 relative">0% CRASH</h3>
            <p className="text-white/75 text-sm z-10 relative mt-1">Sustained energy flow.</p>
          </div>

          {/* Card 2 (Placeholder for Mascot/Image) */}
          <div className="bento-card col-span-1 row-span-2 bg-[#111] border border-gray-800 rounded-3xl relative overflow-hidden group hover:border-[#FF0000] transition-colors duration-500">
            {/* Yahan apne Goat mascot wali image ka path daalna */}
            <img
              loading="lazy"
              decoding="async"
              src="/assets/about/3.png"
              alt="Classic Aura can rising out of dark smoke"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-100 transition-[transform,opacity] duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-white font-bold text-2xl uppercase tracking-wider">The Aura</h3>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bento-card col-span-1 bg-[#111] border border-gray-800 rounded-3xl p-6 flex flex-col justify-end relative overflow-hidden group hover:border-[#FF0000] transition-colors duration-500">
            <img
              loading="lazy"
              decoding="async"
              src="/assets/about/1.jpg"
              alt="The markhor emblem on a Classic Aura can, beaded with condensation"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-100 transition-[transform,opacity] duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FF0000]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <h3 className="text-white font-bold text-2xl z-10 relative leading-tight">PURE<br />FOCUS</h3>
            <p className="text-white/75 text-sm z-10 relative mt-1">B-Vitamin Complex.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
