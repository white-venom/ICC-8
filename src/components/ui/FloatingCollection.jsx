import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Gem } from 'lucide-react';

export const signatureShirts = [
  {
    id: 'sovereign-silk',
    name: 'The Sovereign Silk',
    weave: '200s 2-Ply Sea Island Cotton',
    colorName: 'Ivory & Soft Gold',
    image: '/assets/shirts/sovereign_silk.png',
    colorHex: [0.95, 0.93, 0.88],
    description: 'Woven with microscopic precision from rare West Indian Sea Island cotton. Imbued with a natural silk sheen and hand-stitched gold wire accents.',
    details: ['Hand-carved Australian Mother-of-Pearl buttons', 'Cutaway formal spread collar', 'Split French cuffs with gold piping', 'Single-needle 22-stitch per inch tailored seams']
  },
  {
    id: 'midnight-twill',
    name: 'The Midnight Twill',
    weave: '180s Italian Obsidian Twill',
    colorName: 'Charcoal & Onyx',
    image: '/assets/shirts/midnight_twill.png',
    colorHex: [0.15, 0.15, 0.18],
    description: 'A dark, brooding masterpiece woven in Como, Italy. Offers an ethereal drape under dim ambient light with understated luxury shimmer.',
    details: ['Black Tahitian mother-of-pearl buttons', 'Semispread formal architectural collar', 'Floating canvas interlining', 'Hand-rolled hem stitches']
  },
  {
    id: 'royal-oxford',
    name: 'The Royal Oxford',
    weave: '240s Superfine Pinpoint Oxford',
    colorName: 'Warm White & Pearl',
    image: '/assets/shirts/royal_oxford.png',
    colorHex: [0.98, 0.97, 0.95],
    description: 'The archetype of formal elegance. Crafted for state banquets and royal galas, featuring an indestructible structure that breathes like silk.',
    details: ['Genuine freshwater pearl buttons', 'Classic British point collar', 'Double-fused cuffs', 'Custom monogramming available on left sleeve rib']
  }
];

export function FloatingCollection({ onSelectShirt }) {
  const [hoveredShirt, setHoveredShirt] = useState(null);

  return (
    <section id="collection" className="min-h-screen py-32 px-6 md:px-16 relative z-20 pointer-events-auto">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <span className="text-xs uppercase tracking-[0.5em] text-luxury-gold block mb-3 font-medium">
          Signature Collection Atelier
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-luxury-warmWhite">
          The Masterpiece Trilogy.
        </h2>
        <p className="max-w-xl mx-auto mt-4 text-xs md:text-sm tracking-widest text-luxury-ivory/60 font-light">
          Hover to inspect fabric motion. Select to experience cinematic fullscreen immersion.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {signatureShirts.map((shirt) => {
          const isHovered = hoveredShirt === shirt.id;
          return (
            <motion.div
              key={shirt.id}
              className="group relative glass-panel rounded-3xl p-8 border-luxury-gold/20 hover:border-luxury-gold/70 transition-all duration-700 cursor-pointer flex flex-col justify-between overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.6)]"
              onMouseEnter={() => setHoveredShirt(shirt.id)}
              onMouseLeave={() => setHoveredShirt(null)}
              onClick={() => onSelectShirt(shirt)}
              whileHover={{ y: -14 }}
            >
              {/* Shimmering hover ambient glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-luxury-gold/15 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none" />

              <div>
                <div className="flex items-center justify-between text-xs text-luxury-gold uppercase tracking-widest mb-6">
                  <span className="flex items-center gap-1.5 font-medium"><Gem className="w-3.5 h-3.5 text-luxury-gold" /> Collection</span>
                  <Maximize2 className="w-4 h-4 text-luxury-ivory/50 group-hover:text-luxury-gold group-hover:scale-125 transition-all duration-300" />
                </div>

                {/* Card Header */}
                <h3 className="font-serif text-3xl font-light text-luxury-warmWhite group-hover:text-luxury-gold transition-colors duration-300">
                  {shirt.name}
                </h3>
                <span className="text-[11px] uppercase tracking-[0.25em] text-luxury-gold/80 block mt-1 font-medium">
                  {shirt.weave}
                </span>

                {/* High Fashion Photography Showcase */}
                <div className="my-8 h-64 rounded-2xl bg-gradient-to-b from-luxury-surface via-luxury-black to-black p-3 relative overflow-hidden border border-white/10 group-hover:border-luxury-gold/40 transition-colors duration-500 shadow-inner">
                  <img
                    src={shirt.image}
                    alt={shirt.name}
                    className="w-full h-full object-cover rounded-xl group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                <p className="text-xs tracking-wide text-luxury-ivory/70 line-clamp-3 font-light leading-relaxed">
                  {shirt.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-luxury-gold uppercase tracking-[0.25em] group-hover:text-luxury-warmWhite transition-colors">
                <span className="font-medium">Inspect Piece</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300 text-lg">→</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
