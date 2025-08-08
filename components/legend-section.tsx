"use client";

import { useState, useEffect, useRef } from 'react';

export default function LegendSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="legend"
      ref={sectionRef}
      className={`relative py-24 bg-gradient-to-b from-slate-900 to-slate-800 overflow-hidden transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Gradient Fade In */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-slate-900 to-transparent -translate-y-full"></div>
      {/* Ancient Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `
                 repeating-linear-gradient(
                   45deg,
                   transparent,
                   transparent 50px,
                   rgba(255, 215, 0, 0.1) 50px,
                   rgba(255, 215, 0, 0.1) 51px
                 )
               `
             }} 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-wide" data-macaly="legend-title">
              The Legend
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-12" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Story Text */}
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div className="text-left space-y-6">
                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="legend-text-1">
                  In the realm where ancient wisdom meets tomorrow's vision, Ikarus was born. 
                  Named after the mythic figure who dared to touch the heavens, our brand 
                  embodies the eternal human spirit of ambition and transcendence.
                </p>
                
                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="legend-text-2">
                  From the marble halls of Olympus to the jade temples of ancient China, 
                  from the golden pyramids of Egypt to the frost-carved runes of the North—
                  we draw power from civilizations that understood the sacred art of creation.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="legend-text-3">
                  Each piece carries the essence of these timeless cultures, woven into 
                  fabric that speaks to the modern soul seeking meaning beyond the ordinary.
                </p>
              </div>
            </div>

            {/* Mythological Symbols Image */}
            <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="relative flex justify-center">
                <img 
                  src="/image-removebg-preview (11).png" 
                  alt="Mythological Symbols" 
                  className="max-w-full h-auto"
                  style={{
                    maxHeight: '600px',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.3))'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}