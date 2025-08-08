"use client";

import { useState, useEffect, useRef } from 'react';

export default function AboutBrandSection() {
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
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden"
    >
      {/* Ancient Architecture Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          {/* Pillar silhouettes */}
          <div className="absolute left-1/4 top-0 w-2 h-full bg-gradient-to-b from-amber-400/20 to-transparent" />
          <div className="absolute right-1/4 top-0 w-2 h-full bg-gradient-to-b from-amber-400/20 to-transparent" />
          <div className="absolute left-1/2 top-0 w-2 h-full bg-gradient-to-b from-amber-400/30 to-transparent transform -translate-x-1/2" />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-wide" data-macaly="about-brand-title">
              The Brand
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Brand Story */}
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-white mb-6" data-macaly="brand-story-title">
                  Where Ancient Meets Future
                </h3>
                
                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="brand-story-1">
                  Ikarus was born from a simple yet profound realization: the greatest civilizations 
                  in human history understood something we've forgotten in our rush toward the future. 
                  They knew that true power comes not from abandoning the past, but from weaving its 
                  wisdom into tomorrow's vision.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="brand-story-2">
                  Our brand exists at the intersection of timeless mythology and cutting-edge design. 
                  We don't just create clothing—we craft modern armor for the ambitious soul, 
                  pieces that carry the weight of ancient wisdom while embracing the limitless 
                  possibilities of the future.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="brand-story-3">
                  Every thread tells a story. Every stitch connects you to the eternal human 
                  journey of reaching beyond what seems possible. When you wear Ikarus, you're 
                  not just making a fashion statement—you're declaring your allegiance to the 
                  timeless pursuit of greatness.
                </p>
              </div>
            </div>

            {/* Brand Values */}
            <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="space-y-8">
                <div className="border-l-4 border-amber-400 pl-6">
                  <h4 className="text-xl font-bold text-white mb-3" data-macaly="value-1-title">
                    Timeless Ambition
                  </h4>
                  <p className="text-slate-300" data-macaly="value-1-description">
                    We believe in the eternal human drive to transcend limitations, 
                    inspired by mythic figures who dared to reach for the impossible.
                  </p>
                </div>

                <div className="border-l-4 border-emerald-400 pl-6">
                  <h4 className="text-xl font-bold text-white mb-3" data-macaly="value-2-title">
                    Sacred Craftsmanship
                  </h4>
                  <p className="text-slate-300" data-macaly="value-2-description">
                    Every piece is created with the reverence ancient artisans held for their craft, 
                    blending traditional wisdom with modern innovation.
                  </p>
                </div>

                <div className="border-l-4 border-blue-400 pl-6">
                  <h4 className="text-xl font-bold text-white mb-3" data-macaly="value-3-title">
                    Individual Mythology
                  </h4>
                  <p className="text-slate-300" data-macaly="value-3-description">
                    We honor the unique legend within each person, creating pieces that 
                    amplify your personal journey toward greatness.
                  </p>
                </div>

                <div className="border-l-4 border-purple-400 pl-6">
                  <h4 className="text-xl font-bold text-white mb-3" data-macaly="value-4-title">
                    Future Heritage
                  </h4>
                  <p className="text-slate-300" data-macaly="value-4-description">
                    Our designs bridge millennia, creating tomorrow's heirlooms that carry 
                    the wisdom of ages into the world we're building.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Philosophy */}
          <div className={`mt-20 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="max-w-4xl mx-auto">
              <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6" data-macaly="philosophy-title">
                  Our Philosophy
                </h3>
                <p className="text-xl text-slate-300 leading-relaxed italic" data-macaly="philosophy-text">
                  "Like Ikarus, we believe in the courage to soar beyond conventional limits. 
                  But unlike the myth, we've learned to craft wings that won't melt in the sun—
                  wings woven from the wisdom of ages and the dreams of tomorrow."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}