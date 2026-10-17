import React, { useState, useRef } from 'react';
import { Flavor } from '../types';

interface CanMockupProps {
  flavor: Flavor;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  interactive?: boolean;
  className?: string;
  showCondensation?: boolean;
}

export const CanMockup: React.FC<CanMockupProps> = ({
  flavor,
  size = 'md',
  interactive = true,
  className = '',
  showCondensation = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Normalized tilt between -12 and +12 deg
    setTilt({
      x: (y / (rect.height / 2)) * -10,
      y: (x / (rect.width / 2)) * 12,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const sizeStyles = {
    sm: 'w-32 h-64',
    md: 'w-48 h-96',
    lg: 'w-64 h-[480px]',
    hero: 'w-72 sm:w-80 md:w-96 h-[440px] sm:h-[520px] md:h-[600px]',
  }[size];

  const { canVisual, themeColor, name, category } = flavor;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative flex items-center justify-center select-none perspective-[1000px] transition-transform duration-200 ${sizeStyles} ${className}`}
      style={{
        transform: interactive
          ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.03 : 1})`
          : undefined,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Dynamic Ambient Color Halo */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-60 pointer-events-none transition-all duration-700 animate-glow"
        style={{
          background: `radial-gradient(circle, ${themeColor.glow} 0%, transparent 70%)`,
          transform: 'scale(1.2)',
        }}
      />

      {/* Atmospheric Carbonation Bubbles / Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-visible">
        <div
          className="absolute -top-4 left-6 w-2.5 h-2.5 rounded-full blur-[0.5px] animate-bounce"
          style={{ background: themeColor.accent, opacity: 0.6 }}
        />
        <div
          className="absolute top-1/4 -right-4 w-3.5 h-3.5 rounded-full blur-[1px] animate-pulse"
          style={{ background: themeColor.accent, opacity: 0.5 }}
        />
        <div
          className="absolute bottom-1/3 -left-5 w-2 h-2 rounded-full blur-[0.5px]"
          style={{ background: themeColor.primary, opacity: 0.7 }}
        />
        <div
          className="absolute -bottom-2 right-8 w-3 h-3 rounded-full blur-[0.8px] animate-ping"
          style={{ background: themeColor.accent, opacity: 0.3 }}
        />
      </div>

      {/* High-Fidelity SVG 3D-Shader Beverage Can */}
      <svg
        viewBox="0 0 300 620"
        className="w-full h-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] filter relative z-10 transition-transform duration-300"
        style={{ filter: `drop-shadow(0 20px 40px ${themeColor.glow})` }}
      >
        <defs>
          {/* Top Aluminum Crimp Gradients */}
          <linearGradient id={`metal-top-${flavor.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#71717a" />
            <stop offset="20%" stopColor="#e4e4e7" />
            <stop offset="45%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#a1a1aa" />
            <stop offset="85%" stopColor="#f4f4f5" />
            <stop offset="100%" stopColor="#52525b" />
          </linearGradient>

          {/* Can Cylinder Body Radial & Linear Gradient */}
          <linearGradient id={`body-sheen-${flavor.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#020408" stopOpacity="0.85" />
            <stop offset="18%" stopColor={canVisual.baseColor} />
            <stop offset="40%" stopColor={canVisual.accentColor} stopOpacity="0.8" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="65%" stopColor={canVisual.baseColor} />
            <stop offset="90%" stopColor={canVisual.accentColor} stopOpacity="0.5" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
          </linearGradient>

          {/* Specular White Highlight Stripe for Metallic Cylinder Illusion */}
          <linearGradient id="specular-light" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="56%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Bottom Tapered Heel Gradient */}
          <linearGradient id={`heel-grad-${flavor.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3f3f46" />
            <stop offset="30%" stopColor="#a1a1aa" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#71717a" />
            <stop offset="100%" stopColor="#27272a" />
          </linearGradient>

          {/* Condensation Drop Filter */}
          <filter id="droplet-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="0.8" floodColor="#000000" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* ── TOP CHIME & PULL-TAB BEVEL ── */}
        {/* Top Rim Lip */}
        <ellipse cx="150" cy="45" rx="98" ry="16" fill={`url(#metal-top-${flavor.id})`} />
        <ellipse cx="150" cy="44" rx="92" ry="14" fill="#27272a" />
        <ellipse cx="150" cy="43" rx="88" ry="12" fill={`url(#metal-top-${flavor.id})`} opacity="0.9" />
        
        {/* Pull tab indentation & rivet */}
        <ellipse cx="150" cy="41" rx="42" ry="6" fill="#18181b" />
        <rect x="138" y="34" width="24" height="12" rx="4" fill="#a1a1aa" opacity="0.85" />
        <circle cx="150" cy="40" r="3" fill="#3f3f46" />

        {/* Neck Taper Transition */}
        <path
          d="M 52,45 L 35,95 Q 35,100 38,102 L 262,102 Q 265,100 265,95 L 248,45 Z"
          fill={`url(#metal-top-${flavor.id})`}
        />
        <path
          d="M 52,45 L 35,95 L 265,95 L 248,45 Z"
          fill={canVisual.baseColor}
          opacity="0.35"
        />

        {/* ── MAIN CAN BODY (Tall Slim 330ml Can) ── */}
        <path
          d="M 35,98 L 265,98 L 265,540 Q 265,555 240,570 L 60,570 Q 35,555 35,540 Z"
          fill={`url(#body-sheen-${flavor.id})`}
        />

        {/* Botanical Waves / Dynamic Ribbon Vector Pattern on Can Body */}
        <g opacity="0.45" className="mix-blend-overlay">
          <path
            d="M 35,180 Q 90,130 150,220 T 265,240 L 265,420 Q 200,470 150,380 T 35,390 Z"
            fill={canVisual.accentColor}
          />
          <path
            d="M 35,270 Q 110,210 180,310 T 265,340"
            stroke={canVisual.stripColor}
            strokeWidth="8"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M 35,310 Q 120,250 170,350 T 265,380"
            stroke="#ffffff"
            strokeWidth="3"
            strokeDasharray="6,4"
            fill="none"
            opacity="0.6"
          />
        </g>

        {/* ── BRANDING & GRAPHICS ON THE CAN ── */}
        {/* Top Arc Tag */}
        <text
          x="150"
          y="135"
          textAnchor="middle"
          fill="#ffffff"
          opacity="0.8"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="3"
        >
          {flavor.badge.toUpperCase()}
        </text>

        {/* Central Hexagonal Botanical Crest */}
        <g transform="translate(150, 195)">
          <circle cx="0" cy="0" r="34" fill="#000000" opacity="0.4" />
          <circle cx="0" cy="0" r="32" stroke={canVisual.accentColor} strokeWidth="1.5" fill="none" opacity="0.8" />
          {/* Leaf / Botanical Emblem */}
          <path
            d="M 0,-18 C 12,-6 14,10 0,20 C -14,10 -12,-6 0,-18 Z"
            fill={themeColor.accent}
            opacity="0.9"
          />
          <path
            d="M 0,-14 L 0,16"
            stroke="#000000"
            strokeWidth="1.2"
            opacity="0.6"
          />
        </g>

        {/* Bold Brand Name "AURA" */}
        <text
          x="150"
          y="275"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="44"
          fontWeight="900"
          fontFamily="Syne, sans-serif"
          letterSpacing="8"
          style={{ textShadow: `0 4px 18px ${themeColor.primary}` }}
        >
          AURA
        </text>

        {/* Botanical Subtitle Banner */}
        <rect
          x="80"
          y="290"
          width="140"
          height="18"
          rx="9"
          fill={themeColor.primary}
          opacity="0.95"
        />
        <text
          x="150"
          y="302"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="8.5"
          fontWeight="800"
          letterSpacing="2.5"
        >
          BOTANICAL ELIXIR
        </text>

        {/* Flavor Title */}
        <text
          x="150"
          y="348"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="17"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1"
        >
          {name.length > 20 ? name.split(' ')[0] : name}
        </text>

        {name.length > 20 && (
          <text
            x="150"
            y="368"
            textAnchor="middle"
            fill={canVisual.metalTone}
            fontSize="14"
            fontWeight="700"
            letterSpacing="0.5"
          >
            {name.split(' ').slice(1).join(' ')}
          </text>
        )}

        {/* Formula Details Bottom Badges */}
        <g transform="translate(150, 420)">
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize="8"
            fontWeight="600"
            letterSpacing="1.5"
            opacity="0.8"
          >
            NIGELLA SATIVA • SPARKLING ARTESIAN WATER
          </text>
          <text
            x="0"
            y="16"
            textAnchor="middle"
            fill={themeColor.accent}
            fontSize="9"
            fontWeight="800"
            letterSpacing="2"
          >
            {flavor.nutrition.calories} KCAL • {category.toUpperCase()}
          </text>
          <text
            x="0"
            y="32"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="7.5"
            letterSpacing="1.5"
          >
            330 ML e • 100% RECYCLABLE
          </text>
        </g>

        {/* ── CONDENSATION DROPLETS (Crisp ice-cold illusion) ── */}
        {showCondensation && (
          <g filter="url(#droplet-shadow)">
            {/* Droplet clusters */}
            <circle cx="75" cy="140" r="3.2" fill="#ffffff" opacity="0.75" />
            <circle cx="78" cy="143" r="1.5" fill="#38bdf8" opacity="0.6" />
            <circle cx="210" cy="180" r="2.8" fill="#ffffff" opacity="0.7" />
            <circle cx="225" cy="240" r="3.6" fill="#ffffff" opacity="0.8" />
            <circle cx="70" cy="280" r="2.5" fill="#ffffff" opacity="0.65" />
            <circle cx="65" cy="330" r="4.2" fill="#ffffff" opacity="0.75" />
            <circle cx="230" cy="380" r="3.2" fill="#ffffff" opacity="0.8" />
            <circle cx="85" cy="460" r="4.5" fill="#ffffff" opacity="0.85" />
            <circle cx="90" cy="470" r="2.0" fill="#ffffff" opacity="0.6" />
            <circle cx="215" cy="490" r="3.8" fill="#ffffff" opacity="0.7" />
            
            {/* Slow running condensation tear droplet */}
            <path
              d="M 195,300 C 196,308 198,322 195,335 C 193,340 197,344 198,340 C 200,325 198,308 195,300 Z"
              fill="#ffffff"
              opacity="0.55"
            />
          </g>
        )}

        {/* Specular White Glare Layer Over Entire Can Body */}
        <path
          d="M 35,98 L 265,98 L 265,540 Q 265,555 240,570 L 60,570 Q 35,555 35,540 Z"
          fill="url(#specular-light)"
          pointerEvents="none"
        />

        {/* ── BOTTOM TAPERED RIM HEEL ── */}
        <path
          d="M 60,570 Q 35,555 35,540 L 45,585 Q 50,600 70,604 L 230,604 Q 250,600 255,585 L 265,540 Q 265,555 240,570 Z"
          fill={`url(#heel-grad-${flavor.id})`}
        />
        <ellipse cx="150" cy="604" rx="80" ry="8" fill="#18181b" />
        <ellipse cx="150" cy="602" rx="72" ry="6" fill="#3f3f46" opacity="0.7" />
      </svg>
    </div>
  );
};
