"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function JoinOrderSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log('Email submitted:', email);
      setIsSubmitted(true);
      // Email signup functionality will be implemented later
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-slate-900 to-black relative overflow-hidden"
    >
      {/* Ancient scroll background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `
                 repeating-linear-gradient(
                   0deg,
                   transparent,
                   transparent 40px,
                   rgba(255, 215, 0, 0.1) 40px,
                   rgba(255, 215, 0, 0.1) 42px
                 )
               `
             }} 
        />
      </div>

      {/* Sacred geometry */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-64 h-64 border border-amber-400/10 rounded-full animate-pulse" />
          <div className="absolute inset-8 border border-slate-400/10 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-16 border border-emerald-400/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-wide" data-macaly="join-title">
              Join the Order
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8" />
          </div>

          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed" data-macaly="join-description">
              Become part of an ancient brotherhood of modern legends. Be the first to know 
              when new mythic pieces are forged, and receive exclusive access to the stories 
              behind each creation.
            </p>
          </div>

          {/* Scroll-like signup form */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="max-w-md mx-auto">
              <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border-2 border-amber-400/20 rounded-lg p-8 shadow-2xl">
                {/* Decorative corners */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-amber-400/40" />
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-amber-400/40" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-amber-400/40" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-amber-400/40" />

                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2" data-macaly="signup-title">
                        Sacred Invitation
                      </h3>
                      <p className="text-slate-400 text-sm" data-macaly="signup-subtitle">
                        Enter your seal to join the legendary order
                      </p>
                    </div>

                    <div className="relative">
                      <Input
                        type="email"
                        placeholder="your.email@realm.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 focus:border-amber-400 focus:ring-amber-400/20 text-center py-3"
                        required
                      />
                      <div className="absolute inset-0 pointer-events-none border border-amber-400/20 rounded-md animate-pulse" />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-3 tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/25 transform hover:scale-105"
                    >
                      Seal the Pact
                    </Button>

                    <p className="text-xs text-slate-500 text-center leading-relaxed">
                      By joining, you become part of an exclusive circle that receives 
                      early access to new collections and the mythic stories behind each piece.
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-4">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                      <div className="text-2xl text-white">✓</div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Welcome to the Order</h3>
                    <p className="text-slate-300">Your legend begins now. Check your email for the sacred scroll.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mystical elements removed as requested */}
        </div>
      </div>
    </section>
  );
}