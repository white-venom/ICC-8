import React, { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { FabricUniverse } from './components/canvas/FabricUniverse';
import { IntroSequence } from './components/ui/IntroSequence';
import { LuxuryHeader } from './components/ui/LuxuryHeader';
import { ScrollSectionOverlay } from './components/ui/ScrollSectionOverlay';
import { FloatingCollection } from './components/ui/FloatingCollection';
import { FullscreenModal } from './components/ui/FullscreenModal';
import { luxuryAudio } from './utils/audioSynthesizer';

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedShirt, setSelectedShirt] = useState(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', (e) => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? e.scroll / totalHeight : 0;
      setScrollProgress(progress);
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  // Track mouse movement for 3D physics repulsion and lighting shifts
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleToggleAudio = () => {
    const active = luxuryAudio.toggle();
    setAudioActive(active);
  };

  const handleExploreClick = () => {
    const elem = document.getElementById('craftsmanship');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-luxury-black text-luxury-ivory overflow-x-hidden">
      {/* Intro sequence black screen & thread stitching */}
      {!introComplete && (
        <IntroSequence
          onComplete={() => setIntroComplete(true)}
          audioActive={audioActive}
          onToggleAudio={handleToggleAudio}
        />
      )}

      {/* R3F 3D Canvas Background Engine */}
      <FabricUniverse scrollProgress={scrollProgress} mousePos={mousePos} />

      {/* Floating Header Navigation */}
      <LuxuryHeader
        audioActive={audioActive}
        onToggleAudio={handleToggleAudio}
        onExploreClick={handleExploreClick}
      />

      {/* Main Story & Scroll Experience */}
      <main className="relative z-10">
        <ScrollSectionOverlay
          onExploreClick={handleExploreClick}
          onShirtSelect={setSelectedShirt}
        />
        <FloatingCollection onSelectShirt={setSelectedShirt} />
      </main>

      {/* Minimal Luxury Footer */}
      <footer className="relative z-20 py-16 px-6 text-center border-t border-white/5 bg-luxury-black/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="font-serif text-2xl tracking-[0.2em] font-light text-luxury-gold">
            INK & COTTON CLUB
          </p>
          <p className="text-[10px] uppercase tracking-[0.4em] text-luxury-ivory/40">
            © {new Date().getFullYear()} Living Luxury Artwork. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Fullscreen Shirt Inspection Modal */}
      <FullscreenModal shirt={selectedShirt} onClose={() => setSelectedShirt(null)} />
    </div>
  );
}
