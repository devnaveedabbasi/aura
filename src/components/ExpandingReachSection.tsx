import React from 'react';

interface ExpandingReachProps {
  onOpenDistributors: () => void;
  onOpenContact: () => void;
}

export const ExpandingReachSection: React.FC<ExpandingReachProps> = ({
  onOpenDistributors,
  onOpenContact,
}) => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-aura-bg px-6 py-24 sm:px-12">
      {/* Soft ambient glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-aura-primary/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        
        {/* ───────── LEFT COLUMN ───────── */}
        <div className="flex flex-col gap-6 text-left lg:col-span-7">
          <h3 className="text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
            Expanding{' '}
            <span className="bg-gradient-to-r from-aura-primary to-aura-secondary bg-clip-text text-transparent">
              Reach
            </span>
          </h3>

          <div className="mt-4 flex flex-col gap-6">
            {/* Card 1 */}
            <div className="border-y border-white/10 py-6 transition-all hover:border-aura-primary/30">
              <h4 className="mb-3 text-2xl font-extrabold uppercase tracking-wider text-aura-primary sm:text-3xl">
                Expanding Across the UK
              </h4>
              <p className="text-sm leading-relaxed text-aura-muted sm:text-base">
                Aura continues to grow its national footprint, now available through major distributors and supplying thousands of QSR and retail outlets across the UK.
                <br /><br />
                We are actively expanding across Europe and beyond.
              </p>
            </div>

            {/* Card 2 */}
            <div className="border-b border-white/10 py-6 transition-all hover:border-aura-secondary/30">
              <h4 className="mb-3 text-2xl font-extrabold uppercase tracking-wider text-aura-secondary sm:text-3xl">
                Stock Aura
              </h4>
              <p className="text-sm leading-relaxed text-aura-muted sm:text-base">
                Whether you are a wholesaler, distributor, restaurant group or independent retailer, Aura offers a premium alternative your customers are actively seeking.
                <br /><br />
                <button
                  onClick={onOpenContact}
                  className="mr-2 cursor-pointer font-bold text-aura-primary underline transition-colors hover:text-white"
                >
                  Contact us
                </button>
                to discuss trade opportunities or visit the{' '}
                <button
                  onClick={onOpenDistributors}
                  className="mx-1 cursor-pointer font-bold text-aura-primary underline transition-colors hover:text-white"
                >
                  distributors page
                </button>
                .
                <br /><br />
                Also available through online marketplaces, including TikTok Shop.
              </p>
            </div>
          </div>
        </div>

        {/* ───────── RIGHT COLUMN ───────── */}
        <div className="relative flex min-h-[460px] items-center justify-center sm:min-h-[580px] lg:col-span-5">
          {/* Soft glow behind can */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura-primary/20 blur-[90px]" />

          {/* Can image */}
          <div className="relative z-10 cursor-pointer transition-transform duration-500 hover:scale-105 hover:rotate-3">
            <img
              src="/assets/EvocaStrawberry.png"
              alt="Aura Strawberry"
              className="h-[52vh] max-h-[540px] min-h-[320px] w-auto object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};