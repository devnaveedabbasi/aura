import React from 'react';
import { ArrowUp, Sparkles, Leaf, Zap } from 'lucide-react';

interface ZeroAndFooterProps {
  onOrderZero: () => void;
  onScrollToTop: () => void;
}

export const ZeroAndFooterSection: React.FC<ZeroAndFooterProps> = ({
  onOrderZero,
  onScrollToTop,
}) => {
  return (
    <section
      id="zero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#04070f] pt-20"
    >
      {/* ───────── Background atmosphere ───────── */}
      <div className="pointer-events-none absolute inset-0">
        {/* Deep navy → black base */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_#0b1a33_0%,_#050a15_45%,_#02040a_100%)]" />

        {/* Red halo behind the can */}
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(243,37,53,0.35)_0%,_rgba(180,20,40,0.15)_40%,_transparent_70%)] blur-[120px]" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage:
              'radial-gradient(ellipse at center, black 40%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at center, black 40%, transparent 75%)',
          }}
        />
      </div>

      {/* ───────── Animated red stripes ───────── */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#F32535]/70 to-transparent shadow-[0_0_40px_rgba(243,37,53,0.8)]" />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[120px] -translate-y-1/2 bg-[linear-gradient(90deg,transparent_0%,rgba(243,37,53,0.06)_50%,transparent_100%)]" />

      {/* ───────── Main Content ───────── */}
      <div className="relative z-10 mx-auto my-auto !flex-row-reverse flex w-full max-w-[1300px]   items-center justify-between gap-12 px-6 py-16 sm:px-12 md:flex-row lg:gap-20">
        {/* ── LEFT — Can with orbit + reflection ── */}
        <div className="relative flex flex-1 items-center justify-center">
          {/* Orbit ring */}
          <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full border border-white/[0.06] sm:h-[520px] sm:w-[520px]" />
          <div className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-[#F32535]/20 sm:h-[400px] sm:w-[400px]" />

          {/* Glow under can */}
          <div className="pointer-events-none absolute bottom-[10%] h-[60px] w-[280px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,_rgba(243,37,53,0.75)_0%,_rgba(150,10,30,0.35)_45%,_transparent_80%)] blur-[28px]" />

          <img
            src="/assets/Zero.png"
            alt="Evoca Cola Zero"
            className="relative z-10 h-[52vh] max-h-[580px] min-h-[300px] w-auto object-contain drop-shadow-[0_50px_80px_rgba(0,0,0,0.95)] transition-transform duration-500 ease-out hover:scale-[1.06]"
            style={{
              filter: 'contrast(1.1) saturate(1.05)',
            }}
          />

          {/* Reflection */}
          <img
            src="/assets/Zero.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-140px] z-0 h-[52vh] max-h-[580px] min-h-[300px] w-auto scale-y-[-1] object-contain opacity-[0.12] blur-[3px]"
            style={{
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1), transparent 70%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1), transparent 70%)',
            }}
          />
        </div>

        {/* ── RIGHT — Text ── */}
        <div className="flex flex-[1.2] flex-col gap-6 text-center md:text-left">
          {/* Badge */}
          <div className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-[#F32535]/30 bg-[#F32535]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[2px] text-[#ff8a94] md:self-start">
            <Sparkles className="h-3.5 w-3.5" />
            Zero Compromise
          </div>

          <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-tight text-white sm:text-7xl lg:text-8xl">
            START FROM
            <br />
            <span className="bg-gradient-to-r from-[#F32535] via-[#ff5e6b] to-[#F32535] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(243,37,53,0.5)]">
              ZERO
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-neutral-300/90 sm:text-base md:mx-0">
            Introducing <span className="font-semibold text-white">Evoca Cola Zero</span> —
            the bold, refreshing taste of cola with none of the guilt. Zero sugar,
            just 1 calorie per can, and the same invigorating flavor you love.
            <br />
            <br />
            Stay energized, stay sharp, and keep your calorie count in check —
            without ever compromising on taste.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1 md:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80 backdrop-blur-sm">
              <Leaf className="h-3.5 w-3.5 text-[#F32535]" />
              0g Sugar
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80 backdrop-blur-sm">
              <Zap className="h-3.5 w-3.5 text-[#F32535]" />1 Calorie
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#F32535]" />
              Vitamin B Enriched
            </span>
          </div>

          {/* CTA */}
          <div className="pt-3">
            <button
              onClick={onOrderZero}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-[#F32535] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-[0_15px_40px_-10px_rgba(243,37,53,0.9)] transition-all hover:bg-[#d11e2b] hover:shadow-[0_20px_50px_-10px_rgba(255,80,90,0.9)] active:scale-[0.97]"
            >
              {/* shine */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Order Evoca Cola Zero</span>
              <span className="relative transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ───────── Footer ───────── */}
      <footer
        id="contact"
        className="relative z-10 w-full border-t border-white/10 bg-black/50 px-6 py-8 backdrop-blur-md sm:px-12"
      >
        <div className="mx-auto flex w-full max-w-[1300px] flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/assets/Evoca Logo.png"
              alt="Evoca Logo"
              className="h-9 w-auto object-contain opacity-90 transition-opacity hover:opacity-100"
            />
          </div>

          {/* Copyright */}
          <div className="text-xs font-medium text-neutral-400 sm:text-sm">
            <p>© 2025 Evoca Drinks. All rights reserved.</p>
          </div>

          {/* Social + Scroll top */}
          <div className="flex items-center gap-5 text-neutral-400">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/evocadrinks/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-all hover:scale-110 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@evoca.drinks"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="transition-all hover:scale-110 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/evocadrinks"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-all hover:scale-110 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/evocadrinks/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-all hover:scale-110 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            {/* Divider */}
            <span className="h-5 w-px bg-white/15" />

            {/* Scroll to top */}
            <button
              onClick={onScrollToTop}
              aria-label="Scroll to top"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-all hover:border-[#F32535]/60 hover:bg-[#F32535]/10"
            >
              <ArrowUp className="h-4 w-4 text-neutral-400 transition-all group-hover:-translate-y-0.5 group-hover:text-[#F32535]" />
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
};