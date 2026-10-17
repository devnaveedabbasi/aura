import React from 'react';
import { X, Award, Droplets, Leaf } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#051329] border border-white/20 rounded-3xl max-w-3xl w-full p-6 sm:p-10 text-white relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-xs font-bold uppercase tracking-[2px] text-[#F32535] block mb-2">
          Our Heritage
        </span>
        <h2 className="font-black text-3xl sm:text-5xl uppercase tracking-tight text-white mb-6">
          Serving You Since 2003
        </h2>

        <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
          <p>
            Founded with a vision to redefine what carbonated drinks can be, Evoca combines centuries-old botanical knowledge with modern, high-precision blending.
          </p>
          <p>
            At the heart of every can is our exclusive <strong>Black Seed (Nigella Sativa)</strong> extract, balanced with crystal-clear natural mineral water and authentic fruit juices. We pride ourselves on creating drinks that are bold, memorable, and crafted without controversial additives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
            <Droplets className="w-6 h-6 text-[#3191f7] mx-auto mb-2" />
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">Pure Mineral Water</h4>
            <p className="text-[11px] text-neutral-400 mt-1">Naturally balanced springs</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
            <Leaf className="w-6 h-6 text-[#10b981] mx-auto mb-2" />
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">Black Seed Extract</h4>
            <p className="text-[11px] text-neutral-400 mt-1">Ancient botanical vitality</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
            <Award className="w-6 h-6 text-[#F32535] mx-auto mb-2" />
            <h4 className="font-bold text-xs uppercase tracking-wider text-white">20+ Years Excellence</h4>
            <p className="text-[11px] text-neutral-400 mt-1">Ultra premium standard</p>
          </div>
        </div>
      </div>
    </div>
  );
};
