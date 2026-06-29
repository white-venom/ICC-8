import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Gem, Sparkles, CheckCircle2 } from 'lucide-react';

export function FullscreenModal({ shirt, onClose }) {
  if (!shirt) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-luxury-black/95 backdrop-blur-2xl flex items-center justify-center p-6 md:p-16 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="relative w-full max-w-6xl glass-panel rounded-3xl p-8 md:p-14 border-luxury-gold/40 shadow-[0_0_90px_rgba(212,175,55,0.2)] my-auto overflow-hidden">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-3.5 rounded-full glass-panel text-luxury-ivory hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300 shadow-xl"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: High-Res Generated Photography (5 cols) */}
            <div className="lg:col-span-5 relative h-96 lg:h-[480px] rounded-2xl overflow-hidden border border-luxury-gold/30 shadow-2xl group">
              <img
                src={shirt.image}
                alt={shirt.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] uppercase tracking-[0.35em] text-luxury-gold block font-medium">
                  Atelier Signature Piece
                </span>
                <span className="font-serif text-2xl text-luxury-warmWhite block mt-1">
                  {shirt.colorName}
                </span>
              </div>
            </div>

            {/* Right Column: Specifications & Details (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-luxury-gold/10 border border-luxury-gold/40 text-luxury-gold text-xs uppercase tracking-[0.3em] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cinematic Inspection</span>
              </div>

              <h2 className="font-serif text-4xl md:text-6xl font-light text-luxury-warmWhite">
                {shirt.name}
              </h2>

              <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold block font-medium">
                {shirt.weave}
              </span>

              <p className="text-sm tracking-wide text-luxury-ivory/80 font-light leading-relaxed">
                {shirt.description}
              </p>

              {/* Specifications List */}
              <div className="glass-panel rounded-2xl p-6 border-white/10 space-y-4">
                <h3 className="font-serif text-xl text-luxury-gold font-light border-b border-white/10 pb-3">
                  Tailoring Architecture
                </h3>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {shirt.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs tracking-wide text-luxury-ivory/80 font-light">
                      <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-10 py-4 rounded-full bg-luxury-gold text-luxury-black font-medium text-xs uppercase tracking-[0.3em] hover:bg-luxury-warmWhite transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                >
                  Return To Universe
                </button>
                <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-luxury-ivory/60">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-luxury-gold" /> Guaranteed</span>
                  <span className="flex items-center gap-1.5"><Gem className="w-4 h-4 text-luxury-gold" /> Bespoke</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
