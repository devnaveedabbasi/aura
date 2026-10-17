import React, { useState } from 'react';

export const SignatureConceptSection: React.FC = () => {
  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  const orbitFeatures = [
    {
      id: 'water',
      label: 'CARBONATED WATER',
      desc: 'Crystal-clear artesian water with natural mineral sparkle.',
      posClass: 'top-2 sm:top-6 -left-2 sm:-left-20',
    },
    {
      id: 'flavors',
      label: 'NATURAL FLAVOURS',
      desc: 'Real fruit essences and carefully selected botanical extracts.',
      posClass: 'top-2 sm:top-6 -right-2 sm:-right-20',
    },
    {
      id: 'ethical',
      label: 'ETHICALLY SOURCED',
      desc: 'Responsibly foraged ingredients. Fully vegan & vegetarian.',
      posClass: 'bottom-6 sm:bottom-12 -left-2 sm:-left-20',
    },
    {
      id: 'eco',
      label: 'PLANET FRIENDLY',
      desc: '100% recyclable aluminum cans with a low carbon footprint.',
      posClass: 'bottom-6 sm:bottom-12 -right-2 sm:-right-20',
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-aura-bg py-24 px-6 sm:px-12">
      {/* Soft ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura-primary/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">

        {/* ───────── LEFT COLUMN ───────── */}
        <div className="flex flex-col gap-7 text-left lg:col-span-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[2px] text-aura-secondary backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-aura-primary" />
            There is no one like Aura
          </span>

          <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl">
            What’s{' '}
            <span className="bg-gradient-to-r from-aura-primary to-aura-secondary bg-clip-text text-transparent">
              Special?
            </span>
          </h2>

          <div className="mt-2 flex flex-col gap-4">
            {/* Feature 01 */}
            <div className="group flex items-start gap-5 rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:border-aura-primary/30 hover:bg-white/[0.05] sm:p-6">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-aura-primary/40 bg-aura-primary/10 text-sm font-black text-aura-primary transition-transform group-hover:scale-110">
                01
              </div>
              <div>
                <h4 className="mb-1.5 text-base font-extrabold uppercase tracking-wider text-white sm:text-lg">
                  Finest Natural Ingredients
                </h4>
                <p className="text-xs leading-relaxed text-aura-muted sm:text-sm">
                  Aura is crafted with carefully selected natural fruit extracts, pure spring water, and premium botanicals for a clean, elevated taste.
                </p>
              </div>
            </div>

            {/* Feature 02 */}
            <div className="group flex items-start gap-5 rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:border-aura-secondary/30 hover:bg-white/[0.05] sm:p-6">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-aura-secondary/40 bg-aura-secondary/10 text-sm font-black text-aura-secondary transition-transform group-hover:scale-110">
                02
              </div>
              <div>
                <h4 className="mb-1.5 text-base font-extrabold uppercase tracking-wider text-white sm:text-lg">
                  Unforgettable Flavours
                </h4>
                <p className="text-xs leading-relaxed text-aura-muted sm:text-sm">
                  From bold Cola to vibrant Strawberry and tropical Mango — every flavour is balanced for a memorable, refreshing experience.
                </p>
              </div>
            </div>

            {/* Feature 03 */}
            <div className="group flex items-start gap-5 rounded-2xl border border-white/5 bg-white/[0.03] p-5 transition-all hover:border-aura-primary/30 hover:bg-white/[0.05] sm:p-6">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-aura-primary/40 bg-aura-primary/10 text-sm font-black text-aura-primary transition-transform group-hover:scale-110">
                03
              </div>
              <div>
                <h4 className="mb-1.5 text-base font-extrabold uppercase tracking-wider text-white sm:text-lg">
                  Ethically & Sustainably Made
                </h4>
                <p className="text-xs leading-relaxed text-aura-muted sm:text-sm">
                  Produced with respect for the planet — recyclable packaging, responsible sourcing, and a commitment to lower environmental impact.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ───────── RIGHT COLUMN — Orbit Card ───────── */}
        <div className="relative flex items-center justify-center lg:col-span-6">
          <div className="relative flex min-h-[500px] w-full max-w-[520px] items-center justify-center rounded-[40px] border border-white/10 bg-gradient-to-b from-aura-surface/90 to-aura-bg/95 p-6 shadow-[0_40px_100px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:min-h-[560px] sm:p-10">

            {/* Soft inner glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[40px] bg-[radial-gradient(ellipse_at_center,_rgba(168,85,247,0.12)_0%,_transparent_70%)]" />

            {/* Central Cans Visual */}
            <div className="relative z-10 py-4 transition-transform duration-500 hover:scale-105">
              <img
                src="/assets/about-me.png"
                alt="Aura Cans Range"
                className="max-h-[380px] w-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.7)] sm:max-h-[440px]"
              />
            </div>

            {/* Floating Orbit Labels */}
            {orbitFeatures.map((feat) => {
              const isHovered = activeLabel === feat.id;
              return (
                <div
                  key={feat.id}
                  onMouseEnter={() => setActiveLabel(feat.id)}
                  onMouseLeave={() => setActiveLabel(null)}
                  className={`absolute z-20 ${feat.posClass} transition-all duration-300`}
                >
                  <div
                    className={`rounded-xl border px-4 py-2.5 text-center shadow-xl backdrop-blur-xl transition-all sm:rounded-2xl sm:px-6 sm:py-3 ${
                      isHovered
                        ? 'scale-105 border-aura-primary bg-aura-primary text-white shadow-[0_0_30px_rgba(168,85,247,0.45)]'
                        : 'border-white/15 bg-black/70 text-white hover:border-aura-primary/60'
                    }`}
                  >
                    <h5 className="text-xs font-extrabold uppercase tracking-wider sm:text-sm">
                      {feat.label}
                    </h5>
                    {isHovered && (
                      <p className="mt-1 hidden max-w-[180px] text-[10px] text-white/90 sm:block">
                        {feat.desc}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};