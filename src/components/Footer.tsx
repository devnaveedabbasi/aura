import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Instagram, Linkedin, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenDistributors: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDistributors }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="relative bg-[#020409] border-t border-white/10 pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-neutral-400 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-rose-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 p-[1.5px] shadow-[0_0_20px_rgba(225,29,72,0.4)]">
                <div className="w-full h-full bg-[#040812] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-rose-400" />
                </div>
              </div>
              <div>
                <span className="font-display font-black text-2xl tracking-[0.2em] text-white block leading-none">
                  AURA
                </span>
                <span className="text-[10px] font-bold tracking-[0.25em] text-rose-400 uppercase block">
                  BOTANIC ELIXIRS
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              Reinventing sparkling sodas through ancient pharmacological botany, pure high-altitude artesian minerals, and organic cold-pressed botanicals. Formulated without synthetic shortcuts.
            </p>

            {/* Certifications strip */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-neutral-300">
                100% Recyclable Can
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-neutral-300">
                Non-GMO Project
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-neutral-300">
                Certified Vegan
              </span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3 text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-white mb-2">
              Exploration & Trade
            </h4>
            <button
              onClick={() => onNavigate('hero')}
              className="text-xs hover:text-white transition-colors text-left py-0.5"
            >
              Overview & Philosophy
            </button>
            <button
              onClick={() => onNavigate('flavors')}
              className="text-xs hover:text-white transition-colors text-left py-0.5"
            >
              The Five Reserve Flavors
            </button>
            <button
              onClick={() => onNavigate('alchemy')}
              className="text-xs hover:text-white transition-colors text-left py-0.5"
            >
              Nigella Sativa Science
            </button>
            <button
              onClick={() => onNavigate('zero')}
              className="text-xs hover:text-white transition-colors text-left py-0.5"
            >
              Aura Obsidian Zero (1 Calorie)
            </button>
            <button
              onClick={onOpenDistributors}
              className="text-xs hover:text-white transition-colors text-left py-0.5"
            >
              Global Distributors Directory
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="text-xs hover:text-white transition-colors text-left py-0.5"
            >
              Trade Desk & Sample Flight
            </button>
          </div>

          {/* Newsletter & Reserve Club (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-left">
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-white">
              The Aura Botanical Journal
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe for private batch releases, sommelier tasting pairings, and regional stockist announcements.
            </p>

            {newsletterSuccess ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Welcome to the Reserve. Check your inbox for your 10% code.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-rose-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center transition-all"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="flex items-center gap-4 mt-2">
              <a
                href="#instagram"
                aria-label="Instagram"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#global"
                aria-label="Global distribution network"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Notice & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>© {new Date().getFullYear()} AURA BOTANICS ELIXIRS LTD. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-neutral-400 cursor-pointer">Privacy Charter</span>
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Commercial Dispatch</span>
            <span className="hover:text-neutral-400 cursor-pointer">Certificate of Authenticity</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
