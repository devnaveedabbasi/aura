import React, { useState } from 'react';
import { FLAVORS } from '../data/flavors';
import { CanMockup } from './CanMockup';
import { Sparkles, CheckCircle2, Info, Compass, Shield, Zap } from 'lucide-react';

export const BotanicalScienceSection: React.FC = () => {
  const [activeOrbitPoint, setActiveOrbitPoint] = useState<string>('thymoquinone');
  const signatureFlavor = FLAVORS[0]; // Obsidian Kola

  const orbitPoints = [
    {
      id: 'thymoquinone',
      title: 'Active Thymoquinone',
      tag: 'Ancient Adaptogen',
      description: 'Cold-extracted from organic Nigella Sativa seeds. A powerhouse antioxidant known for cellular protection, immune support, and complex earthy warmth.',
      badge: '320mg Bio-Actives',
      positionClass: 'top-2 -left-4 sm:-left-12',
    },
    {
      id: 'artesian',
      title: 'Artesian Spring Minerals',
      tag: 'Untouched Purity',
      description: 'Naturally filtered through deep granite strata for 80 years. Provides optimal calcium and magnesium balances for velvety micro-effervescence.',
      badge: 'pH 7.4 Balanced',
      positionClass: 'top-4 -right-4 sm:-right-12',
    },
    {
      id: 'clean-label',
      title: 'Zero Synthetic Additives',
      tag: 'True Clean Label',
      description: 'Zero artificial food dyes, zero phosphoric acid, and zero synthetic preservatives. 100% plant-based, Halal certified, and Non-GMO project verified.',
      badge: '100% Plant Derived',
      positionClass: 'bottom-8 -left-4 sm:-left-12',
    },
    {
      id: 'aluminum',
      title: 'Infinite Circularity',
      tag: 'Eco Packaging',
      description: 'Our slim aluminum cans are 100% infinitely recyclable without quality loss. Up to 75% less shipping carbon footprint than heavyweight glass.',
      badge: 'Zero Plastic',
      positionClass: 'bottom-6 -right-4 sm:-right-12',
    },
  ];

  const currentPoint = orbitPoints.find((p) => p.id === activeOrbitPoint) || orbitPoints[0];

  return (
    <section id="alchemy" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#03060e] overflow-hidden">
      {/* Decorative background grid and light bleed */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
      <div className="absolute -top-40 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            The Botanical Alchemy
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[1.05]">
            ANATOMY OF A <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-rose-400 to-amber-400">PURE ELIXIR</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
            We discarded conventional soda formulas laden with phosphoric acid and high-fructose corn syrup to engineer a clean, functional sparkling beverage rooted in real botanical pharmacopeia.
          </p>
        </div>

        {/* 2-Column Grid: Left Features & Right Interactive Orbit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: 3 Pillar Cards */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-white/10 hover:border-rose-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 font-display font-black text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  01
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white uppercase tracking-wider mb-2">
                    Cold-Pressed Nigella Sativa (Black Seed)
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Celebrated since antiquity across the Mediterranean and Levant. Our sub-critical CO2 extraction captures the volatile thymoquinone aromatics and delicate peppery terpenes that give Aura its iconic complexity.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/5 text-neutral-300 border border-white/10">
                      Adaptogenic Depth
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/5 text-neutral-300 border border-white/10">
                      Zero Bitterness
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-white/10 hover:border-cyan-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-display font-black text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  02
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white uppercase tracking-wider mb-2">
                    Untouched Mountain Artesian Water
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Carbonated drinks are 90% water. We reject municipal tap water in favor of high-altitude artesian springs rich in natural calcium and bicarbonate minerals for ultra-smooth champagne-style bubbles.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/5 text-neutral-300 border border-white/10">
                      Micro-Bubbles
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/5 text-neutral-300 border border-white/10">
                      Granite Filtered
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-white/10 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-display font-black text-lg flex-shrink-0 group-hover:scale-110 transition-transform">
                  03
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white uppercase tracking-wider mb-2">
                    Whole Cold-Pressed Fruit & Zero Synthetics
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    No artificial 'nature-identical' aroma chemicals. Real wild alpine strawberries, Kochi yuzu zest, and Ratnagiri mango purées deliver an authentic sensory rush that lingers clean on the palate.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/5 text-neutral-300 border border-white/10">
                      No Red 40 Dye
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/5 text-neutral-300 border border-white/10">
                      Certified Vegan
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Constellation Card */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-lg bg-gradient-to-b from-slate-900/80 to-slate-950/90 rounded-[40px] border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl flex flex-col items-center">
              {/* Top Tag */}
              <div className="w-full flex items-center justify-between pb-4 border-b border-white/5 mb-6">
                <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-neutral-400 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-rose-400" />
                  Formula Anatomy Matrix
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Batch #2026-Reserve
                </span>
              </div>

              {/* Orbit Center with Can */}
              <div className="relative my-4 flex items-center justify-center w-full min-h-[380px]">
                {/* Concentric Orbit Rings */}
                <div className="absolute w-72 sm:w-80 h-72 sm:h-80 rounded-full border border-white/10 animate-spin [animation-duration:40s] pointer-events-none" />
                <div className="absolute w-56 sm:w-64 h-56 sm:h-64 rounded-full border border-dashed border-rose-500/20 pointer-events-none" />

                {/* Central Can */}
                <div className="relative z-10 scale-90 sm:scale-100">
                  <CanMockup flavor={signatureFlavor} size="md" interactive={true} />
                </div>

                {/* Interactive Orbit Callout Pins */}
                {orbitPoints.map((point) => {
                  const isSelected = activeOrbitPoint === point.id;
                  return (
                    <button
                      key={point.id}
                      onClick={() => setActiveOrbitPoint(point.id)}
                      className={`absolute z-20 transition-all duration-300 group ${point.positionClass}`}
                    >
                      <div
                        className={`px-3 py-1.5 rounded-xl backdrop-blur-xl border text-left shadow-xl flex items-center gap-2 transition-all ${
                          isSelected
                            ? 'bg-rose-950/90 border-rose-500 shadow-rose-900/50 scale-105'
                            : 'bg-black/70 border-white/15 hover:border-white/30 hover:bg-black/90'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelected ? 'bg-rose-400 animate-ping' : 'bg-neutral-500'
                          }`}
                        />
                        <div>
                          <p className="text-[11px] font-bold text-white uppercase tracking-wider whitespace-nowrap">
                            {point.title}
                          </p>
                          <span className="text-[9px] text-neutral-400 font-medium block">
                            {point.tag}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Point Detail Card */}
              <div className="w-full mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-left transition-all">
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-rose-400" />
                    {currentPoint.title}
                  </h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    {currentPoint.badge}
                  </span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {currentPoint.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
