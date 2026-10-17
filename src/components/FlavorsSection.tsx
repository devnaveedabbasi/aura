import React, { useState } from 'react';
import { FLAVORS, PACK_OPTIONS } from '../data/flavors';
import { Flavor } from '../types';
import { CanMockup } from './CanMockup';
import { Sparkles, ShoppingBag, Check, Activity, ArrowRight, Star } from 'lucide-react';

interface FlavorsSectionProps {
  onAddToCart: (flavor: Flavor, packId: string) => void;
}

export const FlavorsSection: React.FC<FlavorsSectionProps> = ({ onAddToCart }) => {
  const [selectedFlavorId, setSelectedFlavorId] = useState<string>(FLAVORS[0].id);
  const [selectedPackId, setSelectedPackId] = useState<string>('case-12');
  const [showNutritionModal, setShowNutritionModal] = useState<boolean>(false);
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  const activeFlavor = FLAVORS.find((f) => f.id === selectedFlavorId) || FLAVORS[0];
  const activePack = PACK_OPTIONS.find((p) => p.id === selectedPackId) || PACK_OPTIONS[1];

  const handleAdd = () => {
    onAddToCart(activeFlavor, selectedPackId);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <section id="flavors" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#040812] overflow-hidden">
      {/* Background glow matching active flavor */}
      <div
        className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[150px] opacity-20 pointer-events-none transition-colors duration-700"
        style={{ background: activeFlavor.themeColor.primary }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            Botanical Catalog • Five Signature Profiles
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[1.05]">
            TASTE THE <span style={{ color: activeFlavor.themeColor.primary }}>RESERVE</span>
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
            Every recipe is formulated with organic botanical concentrates, raw artesian mineral springs, and cold-pressed juices.
          </p>

          {/* Flavor Selection Pills Carousel */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {FLAVORS.map((flavor) => {
              const isActive = flavor.id === activeFlavor.id;
              return (
                <button
                  key={flavor.id}
                  onClick={() => setSelectedFlavorId(flavor.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center gap-2.5 border ${
                    isActive
                      ? 'text-white border-white/30 shadow-xl scale-105'
                      : 'bg-white/5 text-neutral-400 border-white/5 hover:text-white hover:bg-white/10'
                  }`}
                  style={{
                    backgroundColor: isActive ? flavor.themeColor.primary : undefined,
                    boxShadow: isActive ? `0 10px 25px ${flavor.themeColor.glow}` : undefined,
                  }}
                >
                  <span className="w-2 h-2 rounded-full bg-white/80" />
                  <span>{flavor.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Showcase Stage Box */}
        <div className="glass-panel rounded-[36px] sm:rounded-[44px] border border-white/10 p-6 sm:p-10 lg:p-14 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Interactive 3D Can Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              <div className="relative py-6">
                <CanMockup flavor={activeFlavor} size="lg" interactive={true} />
              </div>

              {/* Verified Quality Rating */}
              <div className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-black/50 border border-white/10">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-white">{activeFlavor.rating}</span>
                <span className="text-[11px] text-neutral-400">({activeFlavor.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Right Column: Flavor Profile, Tasting Notes, Pack Selector */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              {/* Badge & Category */}
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${activeFlavor.themeColor.badgeBg}`}>
                  {activeFlavor.badge}
                </span>
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
                  {activeFlavor.category}
                </span>
              </div>

              {/* Title & Headline */}
              <div>
                <h3 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white mb-2">
                  {activeFlavor.name}
                </h3>
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-300">
                  {activeFlavor.heroHeadline}
                </h4>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                {activeFlavor.description}
              </p>

              {/* Sensory Tasting Notes (Top, Heart, Base) */}
              <div className="bg-black/40 rounded-2xl p-4 sm:p-5 border border-white/5 flex flex-col gap-3">
                <div className="text-[11px] uppercase tracking-[0.2em] font-extrabold text-neutral-400 flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-rose-400" />
                  Aromatic Tasting Notes
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">Top Note</span>
                    <p className="text-xs text-neutral-200 mt-1 font-medium">{activeFlavor.tastingNotes.top}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">Heart Note</span>
                    <p className="text-xs text-neutral-200 mt-1 font-medium">{activeFlavor.tastingNotes.heart}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">Base Note</span>
                    <p className="text-xs text-neutral-200 mt-1 font-medium">{activeFlavor.tastingNotes.base}</p>
                  </div>
                </div>
              </div>

              {/* Nutrition Quick Strip & Modal Button */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-4 sm:gap-6 text-xs text-neutral-300">
                  <div>
                    <span className="text-neutral-500 text-[10px] uppercase font-bold block">Calories</span>
                    <span className="font-extrabold text-white text-sm">{activeFlavor.nutrition.calories} kcal</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 text-[10px] uppercase font-bold block">Sugar</span>
                    <span className="font-extrabold text-white text-sm">{activeFlavor.nutrition.sugar}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 text-[10px] uppercase font-bold block">Caffeine</span>
                    <span className="font-extrabold text-white text-sm">{activeFlavor.nutrition.caffeine}</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowNutritionModal(true)}
                  className="text-xs font-bold text-rose-400 hover:text-rose-300 underline underline-offset-4"
                >
                  Full Nutrition Sheet &rarr;
                </button>
              </div>

              {/* Pack Selector */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-300 mb-3 flex items-center justify-between">
                  <span>Select Quantity Pack:</span>
                  <span className="text-neutral-400 text-[11px] font-normal">Free delivery on orders $40+</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {PACK_OPTIONS.map((pack) => {
                    const isSelected = pack.id === selectedPackId;
                    return (
                      <button
                        key={pack.id}
                        onClick={() => setSelectedPackId(pack.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all relative ${
                          isSelected
                            ? 'bg-rose-950/60 border-rose-500 shadow-lg shadow-rose-950/50'
                            : 'bg-black/40 border-white/10 hover:border-white/20'
                        }`}
                      >
                        {pack.savings && (
                          <span className="absolute -top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-black text-[9px] font-black uppercase tracking-wider">
                            {pack.savings}
                          </span>
                        )}
                        <span className="text-xs font-extrabold text-white block mb-0.5">{pack.name}</span>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-base font-black text-rose-400">${pack.price.toFixed(2)}</span>
                          <span className="text-[10px] text-neutral-400">(${(pack.price / pack.cansCount).toFixed(2)}/can)</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add to Tasting Bag Button */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
                <button
                  onClick={handleAdd}
                  disabled={addedAnimation}
                  className="w-full sm:flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-display font-extrabold text-sm uppercase tracking-[0.16em] shadow-[0_10px_30px_rgba(225,29,72,0.4)] hover:shadow-[0_15px_40px_rgba(225,29,72,0.6)] transition-all flex items-center justify-center gap-2 transform active:scale-95"
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-5 h-5 text-emerald-300 animate-bounce" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>Add {activePack.name} • ${activePack.price.toFixed(2)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nutrition Facts Modal */}
      {showNutritionModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-[#0b1324] border border-white/20 rounded-3xl max-w-md w-full p-6 sm:p-8 text-white relative shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <h3 className="font-display font-black text-xl uppercase tracking-wider text-white">
                  Nutrition & Botanicals
                </h3>
                <span className="text-xs text-rose-400 font-bold">{activeFlavor.name}</span>
              </div>
              <button
                onClick={() => setShowNutritionModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-neutral-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-400">Serving Size</span>
                <span className="font-bold">{activeFlavor.nutrition.servingSize}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-400">Energy</span>
                <span className="font-bold text-rose-400">{activeFlavor.nutrition.calories} Calories</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-400">Total Sugars</span>
                <span className="font-bold">{activeFlavor.nutrition.sugar}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-400">Natural Caffeine</span>
                <span className="font-bold">{activeFlavor.nutrition.caffeine}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/5">
                <span className="text-neutral-400">Active Polyphenols</span>
                <span className="font-bold text-emerald-400">{activeFlavor.nutrition.antioxidants}</span>
              </div>

              <div className="pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">
                  Key Botanical Ingredients:
                </span>
                <ul className="space-y-1.5 text-xs text-neutral-300">
                  {activeFlavor.keyBotanicals.map((b, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => setShowNutritionModal(false)}
              className="mt-6 w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Close Fact Sheet
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
