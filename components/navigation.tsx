
"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero-section');
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        setIsScrolled(window.scrollY > heroBottom - 100);
      }
    };

    // Initial check in case page loads with scroll position
    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>

      
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 transform ${
        isScrolled 
          ? 'translate-y-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800' 
          : '-translate-y-full'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-2xl font-bold text-white tracking-wider hover:text-amber-400 transition-colors duration-300"
              data-macaly="nav-logo"
            >
              IKARUS
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('legend')}
              className="text-slate-300 hover:text-white transition-colors duration-300 font-medium"
            >
              Legend
            </button>
            <button 
              onClick={() => scrollToSection('shop')}
              className="text-slate-300 hover:text-white transition-colors duration-300 font-medium"
            >
              Collection
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-slate-300 hover:text-white transition-colors duration-300 font-medium"
            >
              Brand
            </button>
            <button 
              onClick={() => scrollToSection('join')}
              className="text-slate-300 hover:text-white transition-colors duration-300 font-medium"
            >
              Order
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center">

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
            <div className="px-6 py-4 space-y-4">
              <button 
                onClick={() => scrollToSection('legend')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors duration-300 font-medium py-2"
              >
                Legend
              </button>
              <button 
                onClick={() => scrollToSection('shop')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors duration-300 font-medium py-2"
              >
                Collection
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors duration-300 font-medium py-2"
              >
                Brand
              </button>
              <button 
                onClick={() => scrollToSection('join')}
                className="block w-full text-left text-slate-300 hover:text-white transition-colors duration-300 font-medium py-2"
              >
                Order
              </button>
            </div>
          </div>
        )}

        </div>
      </nav>


    </>
  );
}
