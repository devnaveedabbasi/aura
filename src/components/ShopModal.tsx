import React, { useEffect, useRef, useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { RANGE } from '../data/content';
import { CanThumb } from './CanThumb';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProductId: string;
  onRequestContact: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  isOpen,
  onClose,
  initialProductId,
  onRequestContact,
}) => {
  const [selectedId, setSelectedId] = useState(initialProductId);
  const closeRef = useRef<HTMLButtonElement>(null);
  const product = RANGE.find((f) => f.id === selectedId) ?? RANGE[0];

  useEffect(() => {
    if (isOpen) setSelectedId(initialProductId);
  }, [initialProductId, isOpen]);

  // Lock page scroll (Lenis + native), close on Escape, return focus afterwards
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-60 flex justify-center overflow-y-auto overscroll-contain bg-black/80 p-3 backdrop-blur-md sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="shop-title"
        className="animate-rise relative my-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-[#120909] p-5 text-white shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] sm:rounded-[1.75rem] sm:p-9"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close shop"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        <h2 id="shop-title" className="display pr-12 text-3xl sm:text-4xl">
          Shop the range
        </h2>
        <p className="mt-2 text-sm text-white/65">Pick a flavour to ask about availability near you.</p>

        <ul className="mt-7 grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Flavours">
          {RANGE.map((f) => {
            const isSelected = f.id === selectedId;
            return (
              <li key={f.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(f.id)}
                  aria-pressed={isSelected}
                  className={`flex h-full w-full min-w-0 flex-col items-center gap-2 rounded-2xl border px-1.5 pb-2.5 pt-3 text-center transition-colors ${
                    isSelected ? 'border-white/40 bg-white/10' : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <CanThumb flavor={f} decorative className="h-20 w-auto sm:h-24" />
                  <span className="w-full text-[11px] font-semibold leading-tight text-white/85 sm:text-xs">{f.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div key={product.id} className="animate-rise mt-5 flex items-center gap-4 rounded-2xl border border-white/10 p-4 sm:mt-6 sm:gap-6 sm:p-5">
          <CanThumb flavor={product} className="h-32 w-auto shrink-0 sm:h-44" />
          <div className="min-w-0 flex-1">
            <h3 className="display text-2xl" style={{ color: product.id === 'classic-aura' ? '#fff' : product.color }}>
              {product.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{product.notes}</p>
            <button
              type="button"
              onClick={onRequestContact}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-aura-ember px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#f2343f]"
            >
              Ask about availability
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-xs leading-relaxed text-white/50">
          Online checkout is not live yet. Send us an enquiry and we will point you to a stockist.
        </p>
      </section>
    </div>
  );
};
