import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUp } from 'lucide-react';
import { scrollToTarget } from '../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Classic Aura', id: 'open' },
  { label: 'Flavours', id: 'range' },
  { label: 'The markhor', id: 'mark' },
  { label: 'Stockists', id: 'stock' },
  { label: 'Contact', id: 'contact' },
];

interface SiteFooterProps {
  onShop: () => void;
}

export function SiteFooter({ onShop }: SiteFooterProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.ft-letter',
          { yPercent: 100 },
          {
            yPercent: 0,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom bottom', scrub: 0.7 },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToTarget(id, -24);
  };

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-white/10 bg-black px-6 pt-20 sm:px-12">
      <div className="mx-auto grid max-w-[1300px] gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-5 md:col-span-5">
          <img
            src="/assets/logo-1.png"
            alt="AURA Energy Drink"
            width={669}
            height={373}
            loading="lazy"
            className="h-20 w-auto self-start object-contain"
          />
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            Bold energy for people who bring their own. Made for your next move.
          </p>
          <button
            type="button"
            onClick={onShop}
            className="self-start rounded-full bg-aura-ember px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#f2343f]"
          >
            Shop the range
          </button>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="mb-4 text-sm font-semibold text-white">Explore</p>
          <ul className="flex flex-col gap-2.5">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  className="text-sm text-white/65 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="mb-4 text-sm font-semibold text-white">Get in touch</p>
          <a
            href="#contact"
            onClick={(e) => go(e, 'contact')}
            className="text-sm text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
          >
            Send us an enquiry
          </a>
          <p className="mt-6 max-w-xs text-xs leading-relaxed text-white/50">
            High caffeine content. Not recommended for children or pregnant or breast-feeding women.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1300px] flex-col-reverse items-start justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} <span translate="no">AURA</span> Energy Drink. All rights reserved.
        </p>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-white/70 transition-colors hover:border-white/40 hover:text-white"
        >
          Back to top
          <ArrowUp aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>

      {/* Wordmark rising out of the floor */}
      <div aria-hidden="true" className="ft-mark mx-auto -mb-[3vw] flex max-w-[1400px] justify-center overflow-hidden">
        {'AURA'.split('').map((ch, i) => (
          <span
            key={i}
            className="ft-letter display block text-[clamp(6rem,27vw,24rem)] leading-[0.8] text-transparent [-webkit-text-stroke:2px_rgba(201,202,205,0.35)]"
          >
            {ch}
          </span>
        ))}
      </div>
    </footer>
  );
}
