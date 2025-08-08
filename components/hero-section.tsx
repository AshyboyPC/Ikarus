"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero-section" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Fade */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        <img 
          src="/Mount Olympus Text-Ready Background.png" 
          alt="Mount Olympus Background" 
          className="w-full h-full object-cover object-[center_20%] opacity-45"
        />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-12">
        <div className="mb-8">
          <div 
            className="relative w-full flex justify-center mb-4"
            style={{
              transform: `translateY(${scrollY * -0.1}px)`,
            }}
          >
            <img 
              src="/download.png" 
              alt="IKARUS" 
              className="h-500 md:h-500 w-auto object-contain ml-8 mt-8"
              data-macaly="brand-name"
            />
          </div>
          <div className="w-32 h-px mx-auto -mt-4 mb-0" />
          <p 
            className="text-xl md:text-2xl text-slate-300 font-light tracking-wide -mt-8"
            data-macaly="tagline"
          >
            Fashion Forged by Myth
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center -mt-2">
          <Button 
            size="lg"
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-medium tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/25"
            onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Shop Now
          </Button>
          <Button 
            variant="outline"
            size="lg"
            className="border-slate-400 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-4 text-lg font-medium tracking-wide transition-all duration-300"
            onClick={() => document.getElementById('legend')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Discover the Legend
          </Button>
        </div>
      </div>
    </section>
  );
}
