import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ShoppingBag, Sparkles } from 'lucide-react';

interface AllFlavoursSectionProps {
  onSelectFlavor: (flavorName: string) => void;
}

const ALL_FLAVORS = [
  {
    id: 'original',
    name: 'AURA Original Kola',
    short: 'Original Kola',
    badge: 'Black Seed Reserve',
    img: '/assets/1.png',
    tagline: 'Cold-Extracted Nigella Sativa & Natural Mineral Spring Water',
    color: '#e11d48',
    glowColor: 'rgba(225, 29, 72, 0.4)',
    calories: '42 kcal',
    sugar: '8.4g',
    notes: 'Complex kola nut, warm black seed, Madagascar vanilla',
  },
  {
    id: 'berry',
    name: 'AURA Wild Berry',
    short: 'Wild Berry',
    badge: 'Bestseller',
    img: '/assets/2.png',
    tagline: 'Pressed Wild Mountain Strawberries & Crimson Hibiscus',
    color: '#be123c',
    glowColor: 'rgba(190, 18, 60, 0.4)',
    calories: '38 kcal',
    sugar: '7.8g',
    notes: 'Alpine strawberry sweetness, tart hibiscus, lemon zest',
  },
  {
    id: 'citrus',
    name: 'AURA Sparkling Citrus',
    short: 'Sparkling Citrus',
    badge: 'Electrolyte Infused',
    img: '/assets/4.png',
    tagline: 'Zesty Kochi Yuzu & Sun-Soaked Moro Blood Orange',
    color: '#f97316',
    glowColor: 'rgba(249, 115, 22, 0.35)',
    calories: '36 kcal',
    sugar: '7.2g',
    notes: 'Aromatic yuzu blossom, ruby blood orange, Himalayan salt',
  },
  {
    id: 'mango',
    name: 'AURA Tropical Mango',
    short: 'Tropical Mango',
    badge: 'Adaptogen Infused',
    img: '/assets/3.png',
    tagline: 'Sun-Ripened Alphonso Mango & Ashwagandha Extract',
    color: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.35)',
    calories: '40 kcal',
    sugar: '8.0g',
    notes: 'Golden mango purée, tart passionfruit, lemongrass',
  },
  {
    id: 'zero',
    name: 'AURA Obsidian Zero',
    short: 'Obsidian Zero',
    badge: '1 Calorie • 0g Sugar',
    img: '/assets/5.png',
    tagline: 'Stealth Black Seed Kola Sweetened with Monk Fruit',
    color: '#fb7185',
    glowColor: 'rgba(251, 113, 133, 0.35)',
    calories: '1 kcal',
    sugar: '0.0g',
    notes: 'Roasted kola, peppery black seed, clean zero-aftertaste',
  },
];

export const AllFlavoursSection: React.FC<AllFlavoursSectionProps> = ({
  onSelectFlavor,
}) => {
  const [selectedId, setSelectedId] = useState('original');
  const active = ALL_FLAVORS.find((f) => f.id === selectedId) || ALL_FLAVORS[0];

  const canRefs = useRef<(HTMLDivElement | null)[]>([]);
  const infoRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const indexRef = useRef(0);

  // Initial setup
  useEffect(() => {
    canRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        autoAlpha: i === 0 ? 1 : 0,
        scale: i === 0 ? 1 : 0.85,
        y: i === 0 ? 0 : 30,
        rotateY: 0,
        x: 0,
      });
    });
  }, []);

  const goTo = useCallback((nextId: string) => {
    const nextIndex = ALL_FLAVORS.findIndex((f) => f.id === nextId);
    const currentIndex = indexRef.current;

    if (busy.current || nextIndex === currentIndex || nextIndex === -1) return;

    const from = canRefs.current[currentIndex];
    const to = canRefs.current[nextIndex];
    if (!from || !to) return;

    busy.current = true;
    indexRef.current = nextIndex;
    setSelectedId(nextId);
    // ❌ REMOVED: onSelectFlavor(...) — order modal must NOT open on flavor change.

    const dir = nextIndex > currentIndex ? 1 : -1;

    // Prep incoming can
    gsap.set(to, {
      x: dir * 140,
      y: 50,
      scale: 0.7,
      rotateY: dir * 25,
      autoAlpha: 0,
      transformOrigin: '50% 50%',
    });

    // Animate info card subtly (fade + slide)
    if (infoRef.current) {
      gsap.fromTo(
        infoRef.current,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 0.15 }
      );
    }

    const tl = gsap.timeline({
      defaults: { duration: 0.75, ease: 'power3.inOut' },
      onComplete: () => {
        busy.current = false;
      },
    });

    tl.to(
      from,
      {
        x: -dir * 140,
        y: 50,
        scale: 0.7,
        rotateY: -dir * 25,
        autoAlpha: 0,
      },
      0
    )
      .to(
        to,
        {
          x: 0,
          y: 0,
          scale: 1.06,
          rotateY: 0,
          autoAlpha: 1,
        },
        0.05
      )
      .to(to, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-aura-bg px-6 py-24 sm:px-12">
      {/* Dynamic glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[140px] transition-all duration-700"
        style={{ background: active.color }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* ───────── LEFT — Featured Can (GSAP) ───────── */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-[90px] transition-all duration-700"
            style={{ background: active.glowColor }}
          />

          <div className="relative h-[min(55vh,520px)] w-full max-w-[380px]">
            {ALL_FLAVORS.map((flavor, i) => (
              <div
                key={flavor.id}
                ref={(el) => {
                  canRefs.current[i] = el;
                }}
                className="absolute inset-0 flex items-center justify-center will-change-transform"
                style={{ perspective: '1000px' }}
              >
                <img
                  src={flavor.img}
                  alt={flavor.name}
                  className="h-full w-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ───────── RIGHT — Details + Selector ───────── */}
        <div className="flex flex-col gap-8 lg:col-span-7">
          {/* Header */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[2px] text-aura-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Aura Botanic Range
            </div>

            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl">
              All <span className="text-aura-primary">Flavours</span>
            </h2>
          </div>

          {/* Active Flavor Info */}
          <div
            ref={infoRef}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
          >
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span
                className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
                style={{ background: active.color }}
              >
                {active.badge}
              </span>
              <span className="text-sm text-aura-muted">
                {active.calories} · {active.sugar} sugar
              </span>
            </div>

            <h3 className="mb-2 text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
              {active.name}
            </h3>

            <p className="mb-4 text-sm leading-relaxed text-aura-muted sm:text-base">
              {active.tagline}
            </p>

            <p className="mb-6 text-sm italic text-white/60">
              “{active.notes}”
            </p>

            {/* ✅ ONLY this button opens the order modal */}
            <button
              onClick={() => onSelectFlavor(active.name)}
              className="inline-flex items-center gap-2 rounded-xl bg-aura-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-aura-primary-dark active:scale-[0.97]"
            >
              <ShoppingBag className="h-4 w-4" />
              Order {active.short}
            </button>
          </div>

          {/* Flavor Selector */}
          <div className="flex flex-wrap gap-3">
            {ALL_FLAVORS.map((flavor) => {
              const isActive = flavor.id === selectedId;
              return (
                <button
                  key={flavor.id}
                  onClick={() => goTo(flavor.id)}
                  className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 transition-all ${
                    isActive
                      ? 'border-aura-primary/50 bg-aura-primary/10'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                  }`}
                >
                  <img
                    src={flavor.img}
                    alt={flavor.short}
                    className="h-12 w-auto object-contain transition-transform group-hover:scale-110"
                  />
                  <span
                    className={`text-xs font-bold uppercase tracking-wide ${
                      isActive ? 'text-white' : 'text-aura-muted'
                    }`}
                  >
                    {flavor.short}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};