import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export function LuxuryHeader({ audioActive, onToggleAudio, onExploreClick }) {
  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 py-6 md:px-12 pointer-events-auto flex items-center justify-between">
      {/* Brand Logo Header with Aligned Animated Stitching Frame & Contrast Backing */}
      <div className="flex items-center gap-5 group cursor-pointer">
        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-luxury-surface/95 via-luxury-black to-black p-3 border-2 border-luxury-gold/40 shadow-[0_0_35px_rgba(212,175,55,0.3)] group-hover:border-luxury-gold group-hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all duration-500 flex items-center justify-center overflow-hidden">
          {/* Animated Gold Stitching Line aligned to the perimeter of the logo container */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none p-0.5">
            <rect
              x="3"
              y="3"
              width="calc(100% - 6px)"
              height="calc(100% - 6px)"
              rx="14"
              fill="none"
              stroke="#d4af37"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              className="animate-[dash_20s_linear_infinite]"
            />
          </svg>

          {/* Internal contrast radial glow */}
          <div className="absolute inset-0 bg-radial from-luxury-gold/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <img
            src="/assets/logo/logo.png"
            alt="Ink & Cotton Club"
            className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Ultra-Attractive Harmonized Brand Typography */}
        <div className="flex flex-col">
          <span className="font-serif text-2xl md:text-3xl tracking-[0.2em] font-light gold-gradient-text group-hover:brightness-125 transition-all duration-300 drop-shadow-[0_2px_10px_rgba(212,175,55,0.2)]">
            INK & COTTON
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="h-px w-6 bg-gradient-to-r from-luxury-gold to-transparent" />
            <span className="font-serif text-xs md:text-sm tracking-[0.55em] text-luxury-gold uppercase font-normal drop-shadow">
              CLUB
            </span>
          </div>
        </div>
      </div>

      {/* Floating Minimal Navigation */}
      <nav className="hidden lg:flex items-center gap-10 px-10 py-4 rounded-full glass-panel border-luxury-gold/20 shadow-2xl">
        <a href="#hero" className="text-xs uppercase tracking-[0.3em] text-luxury-ivory/80 hover:text-luxury-gold transition-colors">
          Origin
        </a>
        <a href="#craftsmanship" className="text-xs uppercase tracking-[0.3em] text-luxury-ivory/80 hover:text-luxury-gold transition-colors">
          Metamorphosis
        </a>
        <a href="#collection" className="text-xs uppercase tracking-[0.3em] text-luxury-ivory/80 hover:text-luxury-gold transition-colors">
          Signature Collection
        </a>
      </nav>

      {/* Action Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleAudio}
          className="p-3.5 rounded-full glass-panel text-luxury-ivory hover:text-luxury-gold hover:border-luxury-gold/60 transition-all duration-300 shadow-lg"
          title={audioActive ? 'Mute Ambient Sound' : 'Enable Ambient Sound'}
        >
          {audioActive ? <Volume2 className="w-5 h-5 text-luxury-gold animate-pulse" /> : <VolumeX className="w-5 h-5 text-luxury-ivory/60" />}
        </button>

        <button
          onClick={onExploreClick}
          className="hidden sm:flex items-center gap-2.5 px-7 py-3 rounded-full bg-gradient-to-r from-luxury-gold/20 via-luxury-gold/10 to-luxury-gold/20 border border-luxury-gold/50 text-luxury-warmWhite text-xs uppercase tracking-[0.3em] hover:bg-luxury-gold hover:text-luxury-black transition-all duration-500 shadow-[0_0_25px_rgba(212,175,55,0.25)]"
        >
          <Sparkles className="w-4 h-4 text-luxury-gold hover:text-luxury-black" />
          <span>Explore Beyond</span>
        </button>
      </div>
    </header>
  );
}
