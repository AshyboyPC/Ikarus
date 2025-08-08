


"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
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

interface CartItem {
  productId: number;
  name: string;
  price: number;
  size: string;
  quantity: number;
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
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<{[key: number]: string}>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [addedToCart, setAddedToCart] = useState<{[key: string]: boolean}>({});
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const toggleProductDetails = (productId: number) => {
    setExpandedProduct(expandedProduct === productId ? null : productId);
  };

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

  const handleSizeSelect = (productId: number, size: string) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const handleAddToCart = (product: Product) => {
    const selectedSize = selectedSizes[product.id];
    if (!selectedSize) return;

    const cartKey = `${product.id}-${selectedSize}`;
    
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(
      item => item.productId === product.id && item.size === selectedSize
    );

    let newCart;
    if (existingItemIndex >= 0) {
      // Update quantity if item exists
      newCart = [...cart];
      newCart[existingItemIndex].quantity += 1;
    } else {
      // Add new item to cart
      const newItem: CartItem = {
        productId: product.id,
        name: product.name,
        price: product.price,
        size: selectedSize,
        quantity: 1
      };
      newCart = [...cart, newItem];
    }

    setCart(newCart);

    // Show feedback
    setAddedToCart(prev => ({ ...prev, [cartKey]: true }));
    setTimeout(() => {
      setAddedToCart(prev => ({ ...prev, [cartKey]: false }));
    }, 2000);

    console.log(`Added to cart: ${product.name} - Size: ${selectedSize}`);
    console.log('Updated cart:', newCart);
    
    // Calculate total items in cart
    const totalItems = newCart.reduce((total, item) => total + item.quantity, 0);
    
    // Dispatch custom event to update navigation cart count
    window.dispatchEvent(new CustomEvent('cartUpdated', { 
      detail: { 
        cart: totalItems,
        cartItems: newCart
      } 
    }));
  };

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
                    <p className="text-amber-400 text-sm mb-4">{product.meaning}</p>
                    
                    {expandedProduct === product.id && (
                      <div className="mb-4">
                        <p className="text-slate-400 text-sm mb-4">{product.description}</p>
                        <div className="mb-4">
                          <p className="text-slate-400 text-sm mb-2">Select Size:</p>
                          <div className="flex flex-wrap gap-2">
                            {product.sizes.map((size) => (
                              <Button
                                key={size}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSizeSelect(product.id, size);
                                }}
                                className={`h-8 px-3 text-xs ${
                                  selectedSizes[product.id] === size
                                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                                    : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                                }`}
                                variant="outline"
                              >
                                {size}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex gap-2">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleProductDetails(product.id);
                        }}
                        variant="outline"
                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-200 border-slate-600"
                      >
                        {expandedProduct === product.id ? 'Hide Details' : 'View Details'}
                      </Button>
                      
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (selectedSizes[product.id]) {
                            handleAddToCart(product);
                          } else if (expandedProduct !== product.id) {
                            toggleProductDetails(product.id);
                          }
                        }}
                        disabled={expandedProduct === product.id && !selectedSizes[product.id]}
                        className={`flex-1 ${
                          selectedSizes[product.id] || expandedProduct !== product.id
                            ? 'bg-amber-600 hover:bg-amber-700'
                            : 'bg-slate-700 cursor-not-allowed'
                        } text-white`}
                      >
                        {expandedProduct === product.id && selectedSizes[product.id] 
                          ? (addedToCart[`${product.id}-${selectedSizes[product.id]}`] ? 'Added!' : 'Add to Cart')
                          : 'Add to Cart'}
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal (simplified for now) */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-3xl font-bold text-white">{selectedProduct.name}</h3>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="text-slate-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="text-amber-400 italic mb-4">{selectedProduct.meaning}</p>
              <p className="text-slate-300 mb-6">{selectedProduct.description}</p>
              <div className="text-2xl font-bold text-white mb-4">${selectedProduct.price}</div>
              <Button 
                className="bg-amber-600 hover:bg-amber-700 text-white"
                onClick={() => setSelectedProduct(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* View Full Collection Button */}
      <div className="w-full mt-16 mb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-center">
          <Link 
            href="/store" 
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-md text-amber-50 bg-amber-600 hover:bg-amber-700 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-amber-500/20 transform hover:-translate-y-0.5"
          >
          View Full Collection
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
        </div>
      </div>
    </section>
  );
}
