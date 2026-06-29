import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Sparkles, ShieldCheck, Gem, Layers, Scissors, Award, Compass } from 'lucide-react';

export function ScrollSectionOverlay({ onExploreClick }) {
  const scenes = [
    {
      id: 'scene-1',
      step: 'Scene 01',
      title: 'Thousands of cotton fibers appear.',
      subtitle: 'Raw Egyptian long-staple cotton harvested under dawn sunlight.',
      icon: Layers,
      specLabel: 'Raw Material Purity',
      specValue: '100% Giza 45 Sea Island',
      highlights: ['Hand-picked dawn harvest', 'Micro-length 45mm staple fibers', 'Zero synthetic blends']
    },
    {
      id: 'scene-2',
      step: 'Scene 02',
      title: 'Fibers merge into yarn.',
      subtitle: 'Spun with microscopic precision into unbroken ultra-fine threads.',
      icon: Compass,
      specLabel: 'Thread Count',
      specValue: '200s 2-Ply Precision',
      highlights: ['Unbroken filament spin', 'Double-twisted for durability', 'Natural luster retention']
    },
    {
      id: 'scene-3',
      step: 'Scene 03',
      title: 'Yarn becomes woven fabric.',
      subtitle: 'Interlaced upon bespoke wooden looms in Como, Italy.',
      icon: Gem,
      specLabel: 'Weaving Heritage',
      specValue: 'Como Atelier Looms',
      highlights: ['Traditional shuttle weaving', 'Fluid silk-cotton drape', 'Obsidian twill finish']
    },
    {
      id: 'scene-4',
      step: 'Scene 04',
      title: 'Fabric folds itself.',
      subtitle: 'Sculpted to drape flawlessly across architectural silhouettes.',
      icon: Scissors,
      specLabel: 'Drape Metric',
      specValue: 'Bespoke Architectural Fit',
      highlights: ['Floating interlining canvas', 'Wrinkle-resisting memory', 'Ergonomic torso taper']
    },
    {
      id: 'scene-5',
      step: 'Scene 05',
      title: 'Collar appears.',
      subtitle: 'A rigid cutaway structure crafted for regal posture.',
      icon: Award,
      specLabel: 'Collar Architecture',
      specValue: 'Cutaway Italian Spread',
      highlights: ['Removable brass stay slots', 'Hand-stitched band lining', 'State banquet posture']
    },
    {
      id: 'scene-6',
      step: 'Scene 06',
      title: 'Buttons attach.',
      subtitle: 'Australian mother-of-pearl, hand-stitched with golden wire.',
      icon: Sparkles,
      specLabel: 'Hardware Precision',
      specValue: '4mm Australian Pearl',
      highlights: ['Cross-stitched gold wire', 'Shatterproof pearl casing', 'Concave laser monogramming']
    },
    {
      id: 'scene-7',
      step: 'Scene 07',
      title: 'Sleeves grow.',
      subtitle: 'Ergonomically articulated for uncompromised fluid movement.',
      icon: Layers,
      specLabel: 'Articulated Sleeves',
      specValue: 'Split-Yoke Construction',
      highlights: ['Pleated French cuff placket', 'Gauntlet button closure', 'Unbound shoulder rotation']
    },
    {
      id: 'scene-8',
      step: 'Scene 08',
      title: 'Luxury shirt completed.',
      subtitle: 'A masterpiece where textile engineering meets digital tailoring.',
      icon: ShieldCheck,
      specLabel: 'Stitch Density',
      specValue: '22 Stitches Per Inch',
      highlights: ['Single-needle french seams', 'Hand-rolled hem gussets', 'Individual atelier serial number']
    },
    {
      id: 'scene-9',
      step: 'Scene 09',
      title: 'Finished shirt floats.',
      subtitle: 'Suspended in infinite space. Pure textile mastery.',
      icon: Gem,
      specLabel: 'Final Integrity',
      specValue: '100% Bespoke Guarantee',
      highlights: ['Museum-grade packaging', 'Bespoke monogram embroidery', 'Eternal garment warranty']
    },
  ];

  return (
    <div className="relative z-10 w-full text-luxury-ivory pointer-events-none">
      {/* HERO SECTION */}
      <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative py-24">
        <motion.div
          className="max-w-4xl space-y-8 pointer-events-auto flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <span className="text-xs uppercase tracking-[0.5em] text-luxury-gold font-sans block font-medium">
            The Living Textile Universe
          </span>
          
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight leading-none text-luxury-warmWhite">
            Luxury Begins With Fabric.
          </h1>

          <p className="max-w-xl mx-auto text-sm md:text-base tracking-widest text-luxury-ivory/70 font-light">
            Step beyond conventional garments into an artwork woven from light, precision, and floating fibers.
          </p>

          <div className="pt-4">
            <button
              onClick={onExploreClick}
              className="group relative inline-flex items-center gap-4 px-10 py-4 rounded-full glass-panel border-luxury-gold/50 text-luxury-warmWhite uppercase tracking-[0.3em] text-xs hover:border-luxury-gold hover:bg-luxury-gold/15 transition-all duration-500 shadow-[0_0_35px_rgba(212,175,55,0.25)]"
            >
              <span>Explore Beyond</span>
              <ArrowRight className="w-4 h-4 text-luxury-gold group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-luxury-gold/70 pointer-events-auto"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>Scroll To Discover</span>
          <ChevronDown className="w-4 h-4 text-luxury-gold" />
        </motion.div>
      </section>

      {/* METAMORPHOSIS SCROLL SECTIONS */}
      <div id="craftsmanship" className="w-full space-y-16 py-16">
        {scenes.map((scene, index) => {
          const IconComp = scene.icon;
          return (
            <section
              key={scene.id}
              className={`flex items-center px-6 md:px-16 ${
                index % 2 === 0 ? 'justify-start' : 'justify-end'
              }`}
            >
              <div className="w-full max-w-3xl glass-panel p-6 md:p-10 rounded-3xl border-luxury-gold/30 pointer-events-auto hover:border-luxury-gold/60 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Column: Title & Overview */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center gap-3 text-luxury-gold text-xs uppercase tracking-[0.3em] font-medium">
                      <IconComp className="w-4 h-4 text-luxury-gold" />
                      <span>{scene.step}</span>
                    </div>

                    <h2 className="font-serif text-2xl md:text-4xl font-light tracking-wide leading-tight text-luxury-warmWhite">
                      {scene.title}
                    </h2>

                    <p className="text-xs md:text-sm font-light tracking-widest text-luxury-ivory/70 leading-relaxed">
                      {scene.subtitle}
                    </p>

                    <div className="pt-1 flex items-center gap-3">
                      <span className="h-px w-12 bg-luxury-gold/40" />
                      <span className="text-[10px] uppercase tracking-[0.35em] text-luxury-gold font-medium">
                        {scene.specValue}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Filled Craftsmanship Spec Card */}
                  <div className="lg:col-span-5 bg-luxury-surface/80 rounded-2xl p-5 border border-white/10 space-y-3 shadow-inner">
                    <div className="border-b border-white/10 pb-2 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-medium">
                        {scene.specLabel}
                      </span>
                      <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold/70" />
                    </div>

                    <ul className="space-y-2">
                      {scene.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-center gap-2.5 text-[11px] tracking-wider text-luxury-ivory/80 font-light">
                          <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
