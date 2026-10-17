import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface ProductShowcaseProps {
  onQuickAdd: (flavorName: string) => void;
}

const FLAVORS_DATA = [
  {
    tag: 'Evoca Cola',
    heading: 'CLASSIC TASTE<br/>REIMAGINED',
    desc: 'Our signature Cola blend features natural mineral water and a unique black seed extract for a bold, sophisticated profile.<br/><br/>Experience a refreshing twist on a timeless classic, crafted for those who appreciate premium quality and authentic ingredients.',
    img: '/assets/1.png',
    accentColor: '#103d7c',
  },
  {
    tag: 'Evoca Strawberry',
    heading: 'FRUITY RUSH',
    desc: 'Evoca Strawberry combines freshly pressed strawberry juice and premium ingredients for a naturally refreshing, authentic flavour.<br/><br/>Carefully crafted from real fruit and natural mineral water, it delivers a smooth texture, bold flavour, and revitalising refreshment wherever you are.',
    img: '/assets/2.png',
    accentColor: '#be123c',
  },
  {
    tag: 'Evoca Orange',
    heading: 'ISLAND REFRESHMENT',
    desc: 'Crisp, zesty, and full of life, our Orange flavor is made from the finest citrus extracts and crystal-clear spring water.<br/><br/>A bright and uplifting choice that delivers a natural citrus punch, keeping you refreshed and revitalized from the first sip to the last.',
    img: '/assets/4.png',
    accentColor: '#c2410c',
  },
  {
    tag: 'Evoca Mango',
    heading: 'EVERY DROP<br/>TROPICAL',
    desc: 'Savor the sun-ripened sweetness of exotic mangoes, perfectly balanced with our pure mineral water base.<br/><br/>A vibrant, refreshing escape that brings a burst of tropical energy to your day, with no artificial flavors or compromise.',
    img: '/assets/3.png',
    accentColor: '#ca8a04',
  },
  {
    tag: 'Evoca Cola Zero',
    heading: 'ZERO CALORIES',
    desc: 'Indulge in the full, rich taste of our Cola, now with zero calories. Infused with real kola nut and our exclusive black seed extract, Evoca Cola Zero offers all the bold, sophisticated flavours of the original, without the sugar.<br/><br/>Perfect for those who want the taste they love with none of the calories, Evoca Cola Zero delivers refreshment, energy, and flavour in every sip.',
    img: '/assets/5.png',
    accentColor: '#09090b',
  },
];

export const ProductShowcaseSection: React.FC<ProductShowcaseProps> = ({ onQuickAdd }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const flavor = FLAVORS_DATA[currentIndex];

  const handleSwitchFlavor = (newIndex: number) => {
    if (newIndex === currentIndex) return;

    if (contentRef.current && imageRef.current) {
      gsap.to([contentRef.current, imageRef.current], {
        opacity: 0,
        y: 20,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          setCurrentIndex(newIndex);
          gsap.fromTo(
            [contentRef.current, imageRef.current],
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
          );
        },
      });
    } else {
      setCurrentIndex(newIndex);
    }
  };

  return (
    <section id="flavors" className="relative min-h-screen py-24 px-6 sm:px-12 flex items-center justify-center bg-[#051329] overflow-hidden">
      <div className="w-full max-w-[1300px] mx-auto">
        {/* Showcase Container Box with cardbg background */}
        <div
          className="relative w-full rounded-[36px] border border-white/10 p-8 sm:p-14 lg:p-16 shadow-[0_40px_120px_rgba(0,0,0,0.8)] backdrop-blur-md overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('/assets/cardbg.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Vertical / Mobile Horizontal Pagination Dots */}
          <div className="flex md:flex-col items-center gap-3.5 z-20 order-1 md:order-none">
            {FLAVORS_DATA.map((_, i) => {
              const isActive = i === currentIndex;
              return (
                <button
                  key={i}
                  onClick={() => handleSwitchFlavor(i)}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    isActive
                      ? 'w-5 h-5 bg-[#E31E2B] shadow-[0_0_20px_rgba(227,30,43,0.8)] opacity-100 scale-110'
                      : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/90 opacity-60'
                  }`}
                  aria-label={`Switch to flavor ${i + 1}`}
                />
              );
            })}
          </div>

          {/* Product Center Can Image */}
          <div className="flex-1 flex items-center justify-center relative z-10 py-6 order-2 md:order-none">
            <img
              ref={imageRef}
              src={flavor.img}
              alt={flavor.tag}
              className="h-[46vh] max-h-[500px] min-h-[300px] w-auto object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.85)] filter contrast-110 hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Product Info Description */}
          <div
            ref={contentRef}
            className="flex-1.2 flex flex-col gap-4 text-center md:text-left z-10 order-3 md:order-none"
          >
            {/* Tag */}
            <div>
              <span className="inline-block bg-[#E31E2B] text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-[1.5px] shadow-lg shadow-red-900/50">
                {flavor.tag}
              </span>
            </div>

            {/* Heading */}
            <h2
              dangerouslySetInnerHTML={{ __html: flavor.heading }}
              className="font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-[0.9]"
            />

            {/* Description */}
            <p
              dangerouslySetInnerHTML={{ __html: flavor.desc }}
              className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed max-w-lg mt-2"
            />

            {/* CTA Quick Add */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => onQuickAdd(flavor.tag)}
                className="w-full sm:w-auto btn btn-primary bg-[#F32535] hover:bg-[#d11e2b] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 shadow-xl shadow-red-900/50 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order {flavor.tag} Case</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
