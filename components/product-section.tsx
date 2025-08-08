


"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Product {
  id: number;
  name: string;
  meaning: string;
  price: number;
  image: string;
  description: string;
  mythology: string;
  sizes: string[];
}



const products: Product[] = [
  {
    id: 1,
    name: "Emberborn Phoenix",
    meaning: "Rebirth from the ashes",
    price: 65,
    image: "/phenix.png",
    description: "Inspired by the legendary Phoenix of Greek mythology, this hoodie symbolizes renewal and immortality. Wear the fire of rebirth and rise stronger than before.",
    mythology: "Greek",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2,
    name: "Celestial Dragon",
    meaning: "Ancient power and wisdom",
    price: 65,
    image: "/dragon.png",
    description: "Channel the majestic power of Chinese dragons with this hoodie. A symbol of strength, good fortune, and the harmonious balance of nature's elements.",
    mythology: "Chinese",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Solaris Icarus",
    meaning: "Dare to dream higher",
    price: 65,
    image: "", // No image, will show coming soon
    description: "Inspired by the tragic yet ambitious Icarus of Greek legend, this hoodie represents the eternal human spirit that dares to reach for the sun. Coming soon!",
    mythology: "Greek",
    sizes: ["S", "M", "L", "XL", "XXL"]
  }
];

export default function ProductSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);



  return (
    <section 
      id="shop"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `
                 radial-gradient(circle at 25% 25%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
                 radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)
               `
             }} 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-wide" data-macaly="shop-title">
            The Collection
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8" />
          <p className="text-xl text-slate-300 max-w-2xl mx-auto" data-macaly="shop-subtitle">
            Three legendary pieces. Each one a gateway to ancient power.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`transition-all duration-1000 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <div className="aspect-[4/5] bg-gradient-to-br from-slate-700 to-slate-800 relative overflow-hidden flex items-center justify-center">
                    {product.id === 3 ? (
                      <div className="text-center p-6">
                        <div className="text-6xl text-amber-400 mb-4">Ω</div>
                        <div className="text-amber-400 font-bold text-xl">Coming Soon</div>
                        <p className="text-slate-300 mt-2">Be the first to know when this legendary piece arrives</p>
                      </div>
                    ) : (
                      <div className="absolute inset-0">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover object-center"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://via.placeholder.com/400x500/1e293b/64748b?text=${encodeURIComponent(product.name)}`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/70" />
                      </div>
                    )}
                    <Badge className="absolute top-4 left-4 bg-amber-600/80 text-white">
                      {product.mythology}
                    </Badge>
                    <div className="absolute top-4 right-4 bg-slate-900/80 text-white px-3 py-1 rounded-full text-sm font-medium">
                      ${product.price}
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
                    <p className="text-amber-400 text-sm mb-3">{product.meaning}</p>
                    <p className="text-slate-400 text-sm">{product.description}</p>
                    <div className="mt-4 pt-4 border-t border-slate-700">
                      <p className="text-slate-300 text-sm">Available Sizes: {product.sizes.join(', ')}</p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* View More Collections Button */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ 
            opacity: 1, 
            x: 0,
            transition: {
              duration: 0.8,
              ease: [0.25, 0.1, 0.25, 1],
              delay: 0.3
            }
          }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <Link 
            href="/store"
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-md text-amber-50 bg-amber-600 hover:bg-amber-700 transition-all duration-200 shadow-lg hover:shadow-amber-500/20 transform hover:-translate-y-0.5"
          >
            View More Collections
            <svg 
              className="ml-2 -mr-1 h-5 w-5" 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 20 20" 
              fill="currentColor"
              aria-hidden="true"
            >
              <path 
                fillRule="evenodd" 
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" 
                clipRule="evenodd" 
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
