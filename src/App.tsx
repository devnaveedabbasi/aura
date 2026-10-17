import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { HeaderNavbar } from './components/HeaderNavbar';
import { HeroCarousel } from './components/HeroCarousel';
import { SignatureConceptSection } from './components/SignatureConceptSection';
import { ExpandingReachSection } from './components/ExpandingReachSection';
import { AllFlavoursSection } from './components/AllFlavoursSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { ZeroAndFooterSection } from './components/ZeroAndFooterSection';
import { AboutModal } from './components/AboutModal';
import { DistributorsModal } from './components/DistributorsModal';
import { ContactModal } from './components/ContactModal';
import { ShopModal } from './components/ShopModal';
import { CampaignVideoModal } from './components/CampaignVideoModal';
import SmoothScroll from './components/Smoothscroll';
import { FlavorsShowcase } from './components/Flavorsshowcase';
import AboutSection from './components/About';

type ModalName = 'about' | 'distributors' | 'contact' | 'shop' | 'campaignVideo';

const TOTAL_SECTIONS = 6;

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalName | null>(null);
  const [cartCount, setCartCount] = useState(0);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement>(null);

  // Navbar tint: state only changes when the value flips, so this is cheap
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section via IntersectionObserver (no layout reads on every scroll)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Mouse glow: moved with a ref + rAF, so the page never re-renders on mouse move
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
        }
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const navigateToSection = useCallback((index: number) => {
    sectionRefs.current[index]?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // ShopModal already adds to the cart via onAddSuccess, so we only open it here
  const handleQuickAdd = useCallback(() => setActiveModal('shop'), []);
  const closeModal = useCallback(() => setActiveModal(null), []);

  const setRef = (i: number) => (el: HTMLElement | null) => {
    sectionRefs.current[i] = el;
  };

  return (
    <div className="relative min-h-screen overflow-x-clip font-sans text-volk-text selection:bg-volk-primary selection:text-white">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full will-change-transform"
        style={{
          transform: 'translate3d(-1000px, -1000px, 0)',
          background: 'radial-gradient(circle, rgba(224,40,15,0.12) 0%, transparent 70%)',
        }}
      />

      {/* The ONLY scroll indicator: the browser's own scrollbar is hidden in index.css */}
      <div className="fixed right-3 top-1/2 z-40 hidden h-40 w-1.5 -translate-y-1/2 lg:block">
        <div
          role="presentation"
          className="relative h-full w-full cursor-pointer rounded-full bg-white/10"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = (e.clientY - rect.top) / rect.height;
            navigateToSection(Math.min(Math.floor(pct * TOTAL_SECTIONS), TOTAL_SECTIONS - 1));
          }}
        >
          <div
            className="absolute inset-x-0 rounded-full bg-gradient-to-b from-volk-primary-light to-volk-primary-dark shadow-[0_0_12px_rgba(197,42,42,0.7)] transition-all duration-300"
            style={{
              height: `${100 / TOTAL_SECTIONS}%`,
              top: `${(activeSection * 100) / TOTAL_SECTIONS}%`,
            }}
          />
        </div>
      </div>

      <section ref={setRef(0)} data-index={0}>

        <SmoothScroll>
          <HeroCarousel
            header={
              <HeaderNavbar
                isScrolled={isScrolled}
                onNavigate={navigateToSection}
                onOpenModal={setActiveModal}
                cartCount={cartCount}
                activeSection={activeSection}
              />
            }
            onExploreFlavors={() => navigateToSection(4)}
            onWatchCampaign={() => setActiveModal('campaignVideo')}
          />
          {/* <FlavorsShowcase /> */}
        </SmoothScroll>
      </section>


      <section ref={setRef(1)} data-index={1}>
        <AboutSection />
        {/* <SignatureConceptSection /> */}
      </section>

      <section ref={setRef(2)} data-index={2}>
        <ExpandingReachSection
          onOpenDistributors={() => setActiveModal('distributors')}
          onOpenContact={() => setActiveModal('contact')}
        />
      </section>



      <section ref={setRef(3)} data-index={3}>
        <AllFlavoursSection onSelectFlavor={handleQuickAdd} />
      </section>

      {/* <section ref={setRef(4)} data-index={4}>
        <ProductShowcaseSection onQuickAdd={handleQuickAdd} />
      </section> */}

      <section ref={setRef(5)} data-index={5}>
        <ZeroAndFooterSection onOrderZero={handleQuickAdd} onScrollToTop={() => navigateToSection(0)} />
      </section>

      {isScrolled && (
        <button
          onClick={() => navigateToSection(0)}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-volk-primary/40 bg-volk-primary-dark text-white shadow-[0_10px_30px_-6px_rgba(197,42,42,0.8)] transition-all hover:scale-110 hover:bg-volk-primary active:scale-95"
        >
          <ChevronUp className="h-6 w-6" strokeWidth={2.5} />
        </button>
      )}

      <AboutModal isOpen={activeModal === 'about'} onClose={closeModal} />
      <DistributorsModal
        isOpen={activeModal === 'distributors'}
        onClose={closeModal}
        onRequestSample={() => setActiveModal('contact')}
      />
      <ContactModal isOpen={activeModal === 'contact'} onClose={closeModal} />
      <ShopModal
        isOpen={activeModal === 'shop'}
        onClose={closeModal}
        onAddSuccess={() => setCartCount((c) => c + 1)}
      />
      <CampaignVideoModal isOpen={activeModal === 'campaignVideo'} onClose={closeModal} />
    </div>
  );
}