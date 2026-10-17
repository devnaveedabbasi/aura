import React, { useState, useEffect } from 'react';
import { Flavor } from '../types';
import { CanMockup } from './CanMockup';
import { Sparkles, ArrowRight, ShieldCheck, Flame, Droplets, Leaf } from 'lucide-react';

interface HeroSectionProps {
  flavors: Flavor[];
  activeFlavorIndex: number;
  onSelectFlavorIndex: (index: number) => void;
  onExploreFlavors: () => void;
  onQuickAdd: (flavor: Flavor) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  flavors,
  activeFlavorIndex,
  onSelectFlavorIndex,
  onExploreFlavors,
  onQuickAdd,
}) => {
  const activeFlavor = flavors[activeFlavorIndex] || flavors[0];
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto carousel cycling
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      onSelectFlavorIndex((activeFlavorIndex + 1) % flavors.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activeFlavorIndex, isAutoPlaying, flavors.length, onSelectFlavorIndex]);

  return (
    <section
      id="hero"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center overflow-hidden bg-cosmic-grid"
    >
      {/* Background radial atmosphere glow matching flavor */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] rounded-full blur-[140px] opacity-25 pointer-events-none transition-colors duration-1000"
        style={{ background: activeFlavor.themeColor.primary }}
      />

      {/* Main Container */}
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center relative z-10 my-auto">
        {/* Top Heritage Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 hover:border-white/20 transition-all">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-neutral-300">
            {activeFlavor.badge} • Botanical Purity Guaranteed
          </span>
        </div>

        {/* Central Display Headline */}
        <div className="text-center max-w-4xl mx-auto mb-6">
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight uppercase leading-[0.95] text-white">
            ELEVATED <span style={{ color: activeFlavor.themeColor.primary }}>BOTANIC</span> RUSH
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto font-medium">
            Pure alpine artesian minerals, wild cold-pressed fruits, and ancient adaptogenic black seed.
            No compromises. No synthetic crash.
          </p>
        </div>

        {/* Triple Split Layout: Left Info, Center Can, Right Info */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center justify-between my-2">
          {/* Left Side Highlights (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-6 text-left">
            <div className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all">
              <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 mb-3">
                <Leaf className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wider uppercase text-white mb-1">
                WILD NIGELLA SATIVA
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Ancient black seed extract packed with natural thymoquinone for cellular vitality and depth.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-3">
                <Droplets className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wider uppercase text-white mb-1">
                ALPINE SPRING MINERALS
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Naturally filtered through granite strata for an exceptionally soft, crisp mouthfeel.
              </p>
            </div>
          </div>

          {/* Center Can Stage with Parallax & Lighting */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative py-4">
            <div className="animate-float">
              <CanMockup
                flavor={activeFlavor}
                size="hero"
                interactive={true}
              />
            </div>

            {/* Flavor Switcher Pill Tabs */}
            <div className="mt-6 flex items-center gap-2 sm:gap-3 bg-black/40 backdrop-blur-xl p-2 rounded-full border border-white/10 shadow-2xl z-20">
              {flavors.map((flavor, index) => {
                const isActive = index === activeFlavorIndex;
                return (
                  <button
                    key={flavor.id}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      onSelectFlavorIndex(index);
                    }}
                    className={`relative px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'text-white shadow-lg'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                    style={{
                      background: isActive ? flavor.themeColor.primary : undefined,
                    }}
                  >
                    {flavor.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side Highlights (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-6 text-right">
            <div className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all text-left">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                <Flame className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wider uppercase text-white mb-1">
                CLEAN SUSTAINED ENERGY
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Balanced organic botanicals and green antioxidants. Zero high-fructose syrup or jitter spikes.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all text-left">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm tracking-wider uppercase text-white mb-1">
                CIRCULAR & ETHICAL
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                100% infinitely recyclable aluminum cans, ethically foraged botanicals, certified vegan.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Info Cards (2x2 grid under can) */}
        <div className="grid grid-cols-2 gap-3 w-full lg:hidden my-6">
          <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block mb-0.5">
              BOTANICAL HERITAGE
            </span>
            <p className="text-xs text-neutral-300 font-medium">Nigella Sativa Extract</p>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 block mb-0.5">
              ARTESIAN WATER
            </span>
            <p className="text-xs text-neutral-300 font-medium">Pure Spring Minerals</p>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-0.5">
              CLEAN VITALITY
            </span>
            <p className="text-xs text-neutral-300 font-medium">Zero Synthetic Rush</p>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-0.5">
              CERTIFIED VEGAN
            </span>
            <p className="text-xs text-neutral-300 font-medium">100% Recyclable Can</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
          <button
            onClick={onExploreFlavors}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-display font-extrabold text-sm uppercase tracking-[0.16em] shadow-[0_10px_30px_rgba(225,29,72,0.4)] hover:shadow-[0_15px_40px_rgba(225,29,72,0.6)] transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
          >
            <span>Explore All 5 Flavors</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onQuickAdd(activeFlavor)}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-display font-extrabold text-sm uppercase tracking-[0.16em] backdrop-blur-md transition-all flex items-center justify-center gap-2 hover:border-white/30"
          >
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span>Order Discovery Pack ($13)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
