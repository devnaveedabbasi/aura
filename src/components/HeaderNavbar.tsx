import React, { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { BRAND } from '../data/content';

type ModalName = 'about' | 'distributors' | 'contact' | 'shop';

interface HeaderNavbarProps {
  isScrolled: boolean;
  onNavigate: (sectionIndex: number) => void;
  onOpenModal: (modal: ModalName) => void;
  cartCount: number;
  activeSection?: number;
}

type NavItem =
  | { label: string; type: 'section'; target: number }
  | { label: string; type: 'modal'; target: ModalName };

const NAV_ITEMS: NavItem[] = [
  { label: 'Flavors', type: 'section', target: 4 },
  { label: 'About us', type: 'modal', target: 'about' },
  { label: 'Distributors', type: 'modal', target: 'distributors' },
  { label: 'Contact us', type: 'modal', target: 'contact' },
];

const ring =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volk-primary-light';

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  isScrolled,
  onNavigate,
  onOpenModal,
  cartCount,
  activeSection,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (item: NavItem) => {
    setOpen(false);
    if (item.type === 'section') onNavigate(item.target);
    else onOpenModal(item.target);
  };

  const shop = () => {
    setOpen(false);
    onOpenModal('shop');
  };

  const solid = isScrolled || open;

  return (
    <header
      className={`inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5 `}
    >
      {/* ${isScrolled ? 'fixed' : 'absolute'
         */}
      {/* ring-1 ring-aura-primary/30  //backdrop-blur-md */}
      <div
        className={`relative z-50 mx-auto flex w-full max-w-[1280px] items-center justify-between rounded-full px-3 py-2 transition-all duration-300 sm:px-6 ${solid
          ? 'bg-black shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]  shadow-lg '
          : 'bg-transparent'
          }`}
      >
        <button
          onClick={() => {
            setOpen(false);
            onNavigate(0);
          }}
          aria-label={`${BRAND.name}, back to top`}
          className={`flex shrink-0 items-center ${ring}`}
        >
          <img
            src="/assets/logo-1.png"
            alt={`${BRAND.name} logo`}
            className="h-10 w-auto object-contain sm:h-12 md:h-14 lg:h-16"
            draggable={false}
          />
        </button>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.type === 'section' && activeSection === item.target;
            return (
              <button
                key={item.label}
                onClick={() => pick(item)}
                aria-current={active ? 'true' : undefined}
                className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:text-volk-primary-light ${active ? 'text-white' : 'text-white/70'
                  } ${ring}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={shop}
            className={`relative flex items-center gap-2 rounded-full border border-volk-primary/40 bg-volk-primary-dark px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(197,42,42,0.8)] transition-all hover:bg-volk-primary hover:shadow-[0_10px_28px_-6px_rgba(255,94,94,0.6)] active:scale-[0.97] ${ring}`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{BRAND.shopLabel}</span>
            <span className="sm:hidden">Shop</span>
            {cartCount > 0 && (
              <span
                aria-label={`${cartCount} in cart`}
                className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-volk-primary-dark"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden ${ring}`}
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
        <div className="fixed inset-0 z-40 flex flex-col bg-gradient-to-b from-volk-surface-deep to-volk-bg px-6 pb-8 pt-24 md:hidden">
          <nav aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => pick(item)}
                className={`block w-full border-b border-white/10 py-5 text-left text-3xl font-semibold text-white transition-colors hover:text-volk-primary-light ${ring}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            onClick={shop}
            className={`mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-volk-primary-dark py-4 font-semibold text-white shadow-[0_10px_30px_-8px_rgba(197,42,42,0.8)] ${ring}`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {BRAND.shopLabel}
          </button>
        </div>
      )}
    </header>
  );
};