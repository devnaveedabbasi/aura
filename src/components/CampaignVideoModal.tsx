import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface CampaignVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampaignVideoModal: React.FC<CampaignVideoModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#051329] border border-white/20 rounded-3xl max-w-4xl w-full p-6 sm:p-8 text-white relative shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E31E2B] animate-ping" />
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#F32535]">
            Official Brand Campaign Film
          </span>
        </div>

        <h3 className="font-black text-2xl sm:text-4xl uppercase tracking-tight text-white mb-6">
          Taste The Rush • Serving Since 2003
        </h3>

        {/* Video Stage Simulation */}
        <div className="relative w-full aspect-video rounded-2xl bg-black/60 border border-white/10 overflow-hidden flex items-center justify-center group shadow-2xl">
          {/* Animated Background Canvas / Graphics */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#051329] via-[#0d2854] to-[#1a0812] flex items-center justify-center">
            {/* Ambient liquid glow */}
            <div className="w-96 h-96 rounded-full bg-[#E31E2B]/20 blur-3xl animate-pulse" />
            <img
              src="/assets/centralcans.png"
              alt="Evoca Central Lineup"
              className="max-h-[75%] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Overlay Tag */}
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-[11px] font-bold text-white flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#F32535]" />
            4K Ultra HD Commercial Master
          </div>

          {/* Controls Bar */}
          <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-8 h-8 rounded-full bg-[#F32535] flex items-center justify-center text-white cursor-pointer hover:bg-[#d11e2b]"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <span className="text-xs font-mono text-neutral-300">01:24 / 02:45</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-neutral-400 mt-4 leading-relaxed">
          Crafted with black seed extract and high-altitude natural spring water. Watch our 2025 international campaign film celebrating real taste, pure refreshment, and ethical British bottling.
        </p>
      </div>
    </div>
  );
};
