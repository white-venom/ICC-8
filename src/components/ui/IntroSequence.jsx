import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export function IntroSequence({ onComplete, audioActive, onToggleAudio }) {
  const [stage, setStage] = useState('stitching'); // 'stitching', 'explosion', 'complete'

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStage('explosion');
    }, 3200);

    const timer2 = setTimeout(() => {
      setStage('complete');
      onComplete();
    }, 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  if (stage === 'complete') return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-luxury-black flex flex-col items-center justify-center overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 1.5, ease: 'easeInOut' } }}
      >
        {/* Ambient music toggle button in intro */}
        <div className="absolute top-8 right-8 z-50">
          <button
            onClick={onToggleAudio}
            className="flex items-center gap-3 px-6 py-3 rounded-full glass-panel border-luxury-gold/30 text-luxury-ivory text-xs tracking-widest uppercase hover:border-luxury-gold transition-all duration-300 group"
          >
            {audioActive ? <Volume2 className="w-4 h-4 text-luxury-gold animate-pulse" /> : <VolumeX className="w-4 h-4 text-luxury-ivory/60" />}
            <span>{audioActive ? 'Ambient Soundscape' : 'Enable Sound'}</span>
          </button>
        </div>

        {/* Floating background thread particles during intro */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(45)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-luxury-gold/40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={stage === 'explosion' ? {
                scale: [1, 5, 0],
                x: (Math.random() - 0.5) * 700,
                y: (Math.random() - 0.5) * 700,
                opacity: [0.8, 1, 0],
              } : {
                y: [0, -35, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: stage === 'explosion' ? 1.2 : 3 + Math.random() * 2,
                repeat: stage === 'explosion' ? 0 : Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Logo Thread Stitching Reveal Perfectly Aligned with Logo Badge */}
        <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
          <div className="relative mb-10">
            {/* Perfectly Aligned Logo Badge Container */}
            <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-3xl bg-gradient-to-b from-luxury-surface via-luxury-black to-black p-5 border border-luxury-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.35)] flex items-center justify-center overflow-hidden">
              {/* Animated thread stitching SVG aligned precisely to the inner edge of the logo container */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none p-1">
                <motion.rect
                  x="4"
                  y="4"
                  width="calc(100% - 8px)"
                  height="calc(100% - 8px)"
                  rx="20"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                  initial={{ strokeDashoffset: 400 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 3, ease: 'easeInOut' }}
                />
              </svg>

              <motion.img
                src="/assets/logo/logo.png"
                alt="Ink & Cotton Club Logo"
                className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(212,175,55,0.5)]"
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                animate={stage === 'explosion' ? {
                  scale: 1.4,
                  opacity: 0,
                  filter: 'blur(20px)',
                } : {
                  opacity: 1,
                  scale: 1,
                  filter: 'blur(0px)',
                }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </div>
          </div>

          <motion.h1
            className="font-serif text-4xl md:text-5xl tracking-[0.25em] gold-gradient-text uppercase font-light drop-shadow-lg"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            Ink & Cotton Club
          </motion.h1>

          <motion.p
            className="mt-3 text-xs tracking-[0.45em] text-luxury-ivory/70 uppercase font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
          >
            Living Luxury Artwork
          </motion.p>
        </div>

        {/* Enter Prompt */}
        <motion.div
          className="absolute bottom-12 flex items-center gap-2.5 text-xs uppercase tracking-[0.35em] text-luxury-gold/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="w-4 h-4 text-luxury-gold" />
          <span>Entering Fabric Universe</span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
