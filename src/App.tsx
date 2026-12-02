import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeaderNavbar } from './components/HeaderNavbar';
import { HeroCarousel } from './components/HeroCarousel';
import AboutSection from './components/About';
import { CrackOpenSection } from './components/CrackOpenSection';
import { RangeSection } from './components/RangeSection';
import { MarkhorSection } from './components/MarkhorSection';
import { StockistSection } from './components/StockistSection';
import { SiteFooter } from './components/SiteFooter';
import { ShopModal } from './components/ShopModal';
import SmoothScroll from './components/Smoothscroll';
import { Preloader } from './components/Preloader';
import { scrollToTarget } from './lib/scroll';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['top', 'about', 'open', 'range', 'mark', 'stock'];

export default function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [isScrolled, setIsScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState('classic-aura');

  const [revealed, setRevealed] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  const glowRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Hero intro, part 1: park the hero pieces before first paint (hidden under the loader)
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.set('[data-intro="header"]', { yPercent: -140, autoAlpha: 0 });
    gsap.set('[data-intro="title"]', { yPercent: 105 });
    gsap.set('[data-intro="sub"], [data-intro="cta"]', { y: 24, autoAlpha: 0 });
    gsap.set('[data-intro="can"]', { y: 90, scale: 0.82, rotate: -8, autoAlpha: 0 });
    gsap.set('[data-intro="feature"]', { x: 36, autoAlpha: 0 });
    gsap.set('[data-intro="stats"]', { yPercent: 100 });
  }, []);

  // Hero intro, part 2: play as the loader's curtain lifts
  useEffect(() => {
    if (!revealed) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const all = '[data-intro]';
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out' },
      // hand the elements back to their own animations (hero crossfade, hover, etc.)
      onComplete: () => gsap.set(all, { clearProps: 'transform,opacity,visibility' }),
    });
    tl.to('[data-intro="can"]', { y: 0, scale: 1, rotate: 0, autoAlpha: 1, duration: 1.4, ease: 'expo.out' }, 0.15)
      .to('[data-intro="title"]', { yPercent: 0, duration: 1.1 }, 0.35)
      .to('[data-intro="sub"]', { y: 0, autoAlpha: 1, duration: 0.9 }, 0.55)
      .to('[data-intro="cta"]', { y: 0, autoAlpha: 1, duration: 0.9 }, 0.65)
      .to('[data-intro="feature"]', { x: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 }, 0.6)
      .to('[data-intro="stats"]', { yPercent: 0, duration: 1 }, 0.75)
      .to('[data-intro="header"]', { yPercent: 0, autoAlpha: 1, duration: 1 }, 0.85);
    return () => {
      tl.kill();
    };
  }, [revealed]);

  const handleReveal = useCallback(() => setRevealed(true), []);
  const handleLoaderDone = useCallback(() => {
    setLoaderDone(true);
    ScrollTrigger.refresh();
  }, []);

  // Navbar tint: state only changes when the value flips
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section for the nav, via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Page progress rail, scrubbed by ScrollTrigger (no React renders)
  useEffect(() => {
    if (!progressRef.current) return;
    const tween = gsap.fromTo(
      progressRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  // Pointer glow, moved with a ref + rAF so the page never re-renders on mouse move
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

  const openShop = useCallback((flavorId?: string) => {
    if (flavorId) setSelectedProductId(flavorId);
    setShopOpen(true);
  }, []);
  const closeShop = useCallback(() => setShopOpen(false), []);

  return (
    <SmoothScroll>
      {!loaderDone && <Preloader onReveal={handleReveal} onDone={handleLoaderDone} />}

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="relative min-h-screen overflow-x-clip font-sans text-aura-text">
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-30 h-[600px] w-[600px] rounded-full mix-blend-screen will-change-transform"
          style={{
            transform: 'translate3d(-1000px, -1000px, 0)',
            background: 'radial-gradient(circle, rgba(224,40,15,0.10) 0%, transparent 70%)',
          }}
        />

        {/* Scroll progress rail (the native scrollbar is hidden in index.css) */}
        <div aria-hidden="true" className="fixed right-3 top-1/2 z-40 hidden h-40 w-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/10 lg:block">
          <div
            ref={progressRef}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-aura-silver to-aura-ember"
          />
        </div>

        <HeaderNavbar isScrolled={isScrolled} onShop={() => openShop()} activeSection={activeSection} />

        <main id="main">
          <section id="top" aria-label="AURA energy drink">
            <HeroCarousel
              onExploreFlavors={() => scrollToTarget('range', -24)}
              onWatchCampaign={() => scrollToTarget('stock', -24)}
            />
          </section>

          <section id="about" aria-label="About AURA">
            <AboutSection />
          </section>

          <CrackOpenSection />
          <RangeSection onAsk={openShop} />
          <MarkhorSection />
          <StockistSection />
        </main>

        <SiteFooter onShop={() => openShop()} />

        <ShopModal
          isOpen={shopOpen}
          onClose={closeShop}
          initialProductId={selectedProductId}
          onRequestContact={() => {
            setShopOpen(false);
            requestAnimationFrame(() => scrollToTarget('contact', -110));
          }}
        />
      </div>
    </SmoothScroll>
  );
}
