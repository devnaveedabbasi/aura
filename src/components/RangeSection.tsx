import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { RANGE } from '../data/content';
import { CanThumb } from './CanThumb';

interface RangeSectionProps {
  onAsk: (flavorId: string) => void;
}

export function RangeSection({ onAsk }: RangeSectionProps) {
  const [activeId, setActiveId] = useState(RANGE[0].id);
  const active = RANGE.find((f) => f.id === activeId) ?? RANGE[0];

  return (
    <section
      id="range"
      aria-labelledby="range-title"
      className="relative overflow-hidden bg-aura-bg px-6 py-24 sm:px-12 sm:py-32"
    >
      {/* Light from the selected can */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[30%] top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[140px] transition-[background-color] duration-700"
        style={{ backgroundColor: active.color }}
      />

      <div className="relative mx-auto max-w-[1300px]">
        <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <h2
            id="range-title"
            data-aos="fade-up"
            className="display text-[clamp(2.75rem,7vw,6rem)] text-white lg:col-span-7"
          >
            Six cans.
            <br />
            Pick your aura.
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="120"
            className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg lg:col-span-5 lg:justify-self-end"
          >
            One matte black can, six moods. Start with the original, then work your way through the reds.
          </p>
        </div>

        <div className="grid items-center gap-10 sm:gap-12 xl:grid-cols-12 xl:gap-10">
          {/* ── Stage (desktop): all six cans in one row; the chosen one steps forward ── */}
          <ul
            data-aos="zoom-out"
            data-aos-duration="1000"
            aria-label="The AURA range"
            className="relative mx-auto flex w-full max-w-3xl items-start justify-center gap-[1.5%] xl:col-span-8 xl:max-w-none"
          >
            {RANGE.map((f) => {
              const isActive = f.id === activeId;
              return (
                <li key={f.id} className="w-[15.5%]">
                  <button
                    type="button"
                    onClick={() => setActiveId(f.id)}
                    aria-label={`Show ${f.name}`}
                    aria-pressed={isActive}
                    className="group block w-full rounded-2xl"
                  >
                    <CanThumb
                      flavor={f}
                      decorative
                      className={`w-full transition-[filter,transform,opacity] duration-500 ease-out-expo ${
                        isActive
                          ? '-translate-y-3 scale-[1.06] drop-shadow-[0_26px_30px_rgba(0,0,0,0.6)]'
                          : 'opacity-55 brightness-[0.45] saturate-50 group-hover:opacity-90 group-hover:brightness-75'
                      }`}
                    />
                    <span
                      className={`mt-3 hidden text-center text-xs font-semibold leading-tight transition-colors md:block ${
                        isActive ? 'text-white' : 'text-white/45 group-hover:text-white/75'
                      }`}
                    >
                      {f.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* ── Detail + picker ── */}
          <div className="grid gap-8 md:grid-cols-2 md:items-start xl:col-span-4 xl:grid-cols-1">
            <div key={active.id} className="animate-rise flex items-center gap-6">
                            <div aria-live="polite">
                <h3
                  className="display text-[clamp(2rem,4vw,3rem)] transition-colors"
                  style={{ color: active.id === 'classic-aura' ? '#fff' : active.color }}
                >
                  {active.name}
                </h3>
                <p className="mt-3 max-w-sm text-base leading-relaxed text-white/75">{active.notes}</p>
              </div>
            </div>

            <ul className="grid grid-cols-2 gap-2 md:row-span-2" aria-label="Choose a flavour">
              {RANGE.map((f, i) => {
                const isActive = f.id === activeId;
                return (
                  <li key={f.id} data-aos="fade-up" data-aos-delay={60 * i} data-aos-offset="20">
                    <button
                      type="button"
                      onClick={() => setActiveId(f.id)}
                      aria-pressed={isActive}
                      className={`flex h-full w-full min-w-0 items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition-colors ${
                        isActive
                          ? 'border-white/40 bg-white/10 text-white'
                          : 'border-white/10 text-white/70 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-full ring-2 ring-black/40"
                        style={{ backgroundColor: f.color }}
                      />
                      <span className="leading-tight">{f.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => onAsk(active.id)}
              className="group inline-flex items-center justify-center gap-2 justify-self-start rounded-full bg-aura-ember px-7 py-4 text-sm font-bold text-white shadow-[0_14px_34px_-12px_rgba(226,29,43,0.9)] transition-colors hover:bg-[#f2343f] active:translate-y-px"
            >
              Ask about {active.name}
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
