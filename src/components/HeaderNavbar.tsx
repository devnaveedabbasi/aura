import React, { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../data/content';
import { scrollToTarget } from '../lib/scroll';

interface HeaderNavbarProps {
  isScrolled: boolean;
  onShop: () => void;
  activeSection?: string;
}

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Flavours', id: 'range' },
  { label: 'The markhor', id: 'mark' },
  { label: 'Stockists', id: 'stock' },
  { label: 'Contact', id: 'contact' },
];

const ring = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aura-silver';

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({ isScrolled, onShop, activeSection }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (e: React.MouseEvent, id: string | number) => {
    e.preventDefault();
    setOpen(false);
    // Wait a frame so Lenis is running again after the mobile menu closes
    requestAnimationFrame(() => scrollToTarget(id, id === 'contact' ? -110 : -24));
  };

  const shop = () => {
    setOpen(false);
    onShop();
  };

  const solid = isScrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <div
        data-intro="header"
        className={`relative z-50 mx-auto flex w-full max-w-[1280px] items-center justify-between rounded-full px-3 py-2 transition-[background-color,box-shadow,backdrop-filter] duration-300 sm:px-6 ${
          solid ? 'bg-black/85 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => go(e, 0)}
          aria-label={`${BRAND.name}, back to top`}
          className={`flex shrink-0 items-center rounded-lg ${ring}`}
        >
          <img
            src="/assets/logo-1.png"
            alt=""
            width={669}
            height={373}
            className="h-10 w-auto object-contain sm:h-12 md:h-14 lg:h-16"
            draggable={false}
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                aria-current={active ? 'location' : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium transition-colors hover:text-white xl:px-4 ${
                  active ? 'text-white' : 'text-white/65'
                } ${ring}`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-aura-ember transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={shop}
            className={`relative flex items-center gap-2 whitespace-nowrap rounded-full bg-aura-ember px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(226,29,43,0.8)] transition-colors hover:bg-[#f2343f] active:translate-y-px ${ring}`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{BRAND.shopLabel}</span>
            <span className="sm:hidden">Shop</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden ${ring}`}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
                <span className="h-0.5 w-full rounded bg-white" />
                <span className="h-0.5 w-3/5 rounded bg-white" />
              </span>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          data-lenis-prevent
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-aura-bg px-6 pb-8 pt-28 sm:px-10 lg:hidden"
        >
          <nav aria-label="Mobile">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                style={{ animationDelay: `${i * 50}ms` }}
                className={`animate-rise display block border-b border-white/10 py-5 text-4xl text-white transition-colors hover:text-aura-silver ${ring}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={shop}
            className={`mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-aura-ember py-4 font-semibold text-white ${ring}`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {BRAND.shopLabel}
          </button>
        </div>
      )}
    </header>
  );
};
