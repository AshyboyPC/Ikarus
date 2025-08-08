"use client";

import { useState, useEffect, useRef } from 'react';

export default function AboutCreatorSection() {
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
      className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Subtle geometric background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-96 h-96 border border-amber-400/20 rotate-45" />
          <div className="absolute inset-8 border border-slate-400/20 rotate-12" />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-wide" data-macaly="creator-title">
              The Visionary
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8" />
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-center">
            {/* Creator Image/Silhouette */}
            <div className={`lg:col-span-1 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center border-2 border-slate-600 overflow-hidden">
                  {/* Stylized silhouette */}
                  <div className="w-32 h-32 bg-gradient-to-br from-amber-400/20 to-slate-600/40 rounded-full flex items-center justify-center">
                    <div className="text-4xl text-slate-400">✦</div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 border-2 border-amber-400/30 rotate-45" />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 border-2 border-slate-400/30 rounded-full" />
              </div>
            </div>

            {/* Creator Story */}
            <div className={`lg:col-span-2 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-white mb-6" data-macaly="creator-name">
                  The Mind Behind the Myth
                </h3>
                
                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="creator-story-1">
                  Born from a fascination with the stories that have shaped humanity for millennia, 
                  Ikarus emerged from years of studying how ancient civilizations understood the 
                  relationship between ambition, wisdom, and transcendence.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="creator-story-2">
                  The founder's journey began in the quiet corners of libraries, poring over texts 
                  about Greek philosophy, Chinese wisdom traditions, Egyptian mysteries, and Norse 
                  sagas. What emerged was a profound realization: these weren't just old stories—
                  they were blueprints for human potential.
                </p>

                <p className="text-lg text-slate-300 leading-relaxed" data-macaly="creator-story-3">
                  "I wanted to create something that honored the eternal human spirit while speaking 
                  to the modern soul seeking meaning beyond the superficial. Fashion became the 
                  medium, but the message is timeless: we are all capable of legendary things."
                </p>

                {/* Creator Values */}
                <div className="mt-8 pt-8 border-t border-slate-700">
                  <h4 className="text-xl font-bold text-white mb-4" data-macaly="creator-values-title">
                    Guiding Principles
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-amber-400 rounded-full" />
                      <span className="text-slate-300">Authenticity over trends</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                      <span className="text-slate-300">Quality over quantity</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span className="text-slate-300">Meaning over materialism</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full" />
                      <span className="text-slate-300">Legacy over profit</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inspirational Quote */}
          <div className={`mt-20 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <div className="text-6xl text-amber-400/20 absolute -top-4 -left-4">"</div>
                <blockquote className="text-2xl text-slate-300 italic leading-relaxed pl-8" data-macaly="creator-quote">
                  Every great civilization understood that clothing is more than fabric—
                  it's a declaration of who you choose to become. Ikarus is for those 
                  who choose to become legendary.
                </blockquote>
                <div className="text-6xl text-amber-400/20 absolute -bottom-8 -right-4 rotate-180">"</div>
              </div>
              <div className="mt-8">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-slate-400 to-transparent mx-auto mb-4" />
                <p className="text-slate-400 font-medium tracking-wide">Founder & Creative Director</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}