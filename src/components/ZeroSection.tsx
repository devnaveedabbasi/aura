import React, { useState } from 'react';
import { FLAVORS } from '../data/flavors';
import { Flavor } from '../types';
import { CanMockup } from './CanMockup';
import { ShoppingBag, Sparkles, Zap, ShieldCheck, HeartPulse } from 'lucide-react';

interface ZeroSectionProps {
  onAddToCart: (flavor: Flavor, packId: string) => void;
}

export const ZeroSection: React.FC<ZeroSectionProps> = ({ onAddToCart }) => {
  const zeroFlavor = FLAVORS.find((f) => f.id === 'aura-zero') || FLAVORS[4];
  const [cansPerWeek, setCansPerWeek] = useState<number>(7);

  // Sugar saved calculation (typical standard soda has ~39g sugar and ~140 calories per can)
  const sugarSavedGrams = cansPerWeek * 39;
  const sugarCubesSaved = Math.round(sugarSavedGrams / 4);
  const caloriesSaved = cansPerWeek * 139;

  return (
    <section id="zero" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#02050b] overflow-hidden">
      {/* Electric Cyan Horizontal Strike Ribbon (Elevated original red stripe) */}
      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-44 bg-gradient-to-r from-transparent via-cyan-950/40 to-transparent border-y border-cyan-500/20 pointer-events-none" />

      {/* Atmospheric Cyan Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px] bg-cyan-600/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: 3D Frosted Zero Can */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative">
              {/* Cold Frost Ring */}
              <div className="absolute -inset-4 rounded-full bg-cyan-500/20 blur-2xl animate-pulse pointer-events-none" />
              <CanMockup flavor={zeroFlavor} size="lg" interactive={true} />
            </div>

            <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-black uppercase tracking-[0.2em]">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              1 Calorie • 0g Sugar • 100% Monkfruit
            </div>
          </div>

          {/* Right Column: Zero Philosophy & Interactive Sugar Savings Calculator */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              The Clean Kola Revolution
            </span>

            <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tight text-white leading-[0.95]">
              START FROM <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400">
                ABSOLUTE ZERO
              </span>
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
              Most zero-sugar drinks mask lack of flavor with chemical acesulfame potassium and sucralose. Aura Obsidian Zero harnesses cold-pressed African kola nut, roasted chicory, organic monk fruit, and Nigella Sativa black seed extract for a round, complex, authentic cola rush with zero chemical aftertaste.
            </p>

            {/* Interactive Calculator: Sugar & Calorie Impact */}
            <div className="glass-panel p-6 rounded-3xl border border-cyan-500/20 bg-slate-950/60 max-w-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <HeartPulse className="w-4 h-4 text-cyan-400" />
                  Your Clean Switch Impact
                </span>
                <span className="text-xs font-extrabold text-white">
                  {cansPerWeek} cans / week
                </span>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="1"
                max="21"
                value={cansPerWeek}
                onChange={(e) => setCansPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />

              {/* Impact Metrics Grid */}
              <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-white/5 text-center">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                    Sugar Avoided
                  </span>
                  <span className="text-lg font-black text-cyan-400">
                    {sugarSavedGrams}g
                  </span>
                  <span className="text-[9px] text-neutral-400 block mt-0.5">
                    ≈ {sugarCubesSaved} sugar cubes
                  </span>
                </div>

                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                    Calories Cut
                  </span>
                  <span className="text-lg font-black text-emerald-400">
                    -{caloriesSaved}
                  </span>
                  <span className="text-[9px] text-neutral-400 block mt-0.5">
                    kcal / week
                  </span>
                </div>

                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                    Insulin Spike
                  </span>
                  <span className="text-lg font-black text-white">
                    0.0
                  </span>
                  <span className="text-[9px] text-neutral-400 block mt-0.5">
                    Glycemic index
                  </span>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
              <button
                onClick={() => onAddToCart(zeroFlavor, 'case-12')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-display font-extrabold text-sm uppercase tracking-[0.16em] shadow-[0_10px_30px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 transform active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Zero 12-Pack Case ($35.00)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
