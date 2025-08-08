"use client";

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Filter, Search, ShoppingCart } from 'lucide-react';
import { CartSidebar } from '@/components/cart-sidebar';

interface Product {
  id: number;
  name: string;
  meaning: string;
  price: number;
  image: string;
  mythology: string;
  sizes: string[] | string;
}

interface CartItem extends Omit<Product, 'sizes'> {
  size: string;
  quantity: number;
}

const allProducts: Product[] = [
  {
    id: 1,
    name: "Emberborn Phoenix",
    meaning: "Rebirth from the ashes",
    price: 65,
    image: "/phenix.png",
    mythology: "Greek",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 2,
    name: "Celestial Dragon",
    meaning: "Ancient power and wisdom",
    price: 65,
    image: "/dragon.png",
    mythology: "Chinese",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 3,
    name: "Solaris Icarus",
    meaning: "Ambition and hubris",
    price: 65,
    image: "",
    mythology: "Greek",
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 4,
    name: "Thunderbird",
    meaning: "Power and protection",
    price: 65,
    image: "",
    mythology: "Native American",
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 5,
    name: "Fenrir's Howl",
    meaning: "Untamed strength",
    price: 65,
    image: "",
    mythology: "Norse",
    sizes: ["M", "L", "XL", "XXL"]
  },
  {
    id: 6,
    name: "Anubis Shroud",
    meaning: "Guide to the afterlife",
    price: 65,
    image: "",
    mythology: "Egyptian",
    sizes: ["S", "M", "L", "XL"]
  },
  ...Array.from({ length: 12 }, (_, i) => ({
    id: i + 7,
    name: `Mythic Hoodie ${i + 1}`,
    meaning: "Legendary design",
    price: 65,
    image: "",
    mythology: ["Greek", "Norse", "Egyptian", "Japanese", "Celtic"][i % 5],
    sizes: ["S", "M", "L"][i % 3]
  }))
];

const mythologies = Array.from(new Set(allProducts.map(p => p.mythology)));
const sizes = ["S", "M", "L", "XL", "XXL"];

export default function StorePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMythologies, setSelectedMythologies] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProductSizes, setSelectedProductSizes] = useState<Record<number, string>>({});

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesMythology = selectedMythologies.length === 0 || 
                           selectedMythologies.includes(product.mythology);
    
    const matchesSize = selectedSizes.length === 0 || 
                       (Array.isArray(product.sizes) ? product.sizes : [product.sizes]).some(
                         (size: string) => selectedSizes.includes(size)
                       );
    
    return matchesSearch && matchesMythology && matchesSize;
  });

  const toggleMythology = (mythology: string) => {
    setSelectedMythologies(prev => 
      prev.includes(mythology) 
        ? prev.filter(m => m !== mythology)
        : [...prev, mythology]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const addToCart = (product: Product, size: string) => {
    setCartItems(prevItems => {
      // Check if item with same ID and size already exists in cart
      const existingItemIndex = prevItems.findIndex(
        item => item.id === product.id && item.size === size
      );

      if (existingItemIndex >= 0) {
        // If exists, increment quantity
        const newItems = [...prevItems];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + 1
        };
        return newItems;
      } else {
        // If not exists, add new item
        const newItem: CartItem = {
          ...product,
          size,
          quantity: 1
        };
        return [...prevItems, newItem];
      }
    });
    
    // Open the cart when adding an item
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCartItems(prevItems => {
      const newItems = [...prevItems];
      newItems.splice(index, 1);
      return newItems;
    });
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity < 1) return;
    
    setCartItems(prevItems => {
      const newItems = [...prevItems];
      newItems[index] = {
        ...newItems[index],
        quantity
      };
      return newItems;
    });
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Mythology Collection</h1>
        <p className="text-slate-400 max-w-2xl mx-auto">Discover legendary designs inspired by myths from around the world</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name or meaning..."
              className="pl-10 bg-slate-800 border-slate-700 text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button 
            variant="outline" 
            className="bg-slate-800 text-white border-slate-700 hover:bg-slate-700 flex items-center gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4" />
            Filters
          </Button>
          <Button 
            variant="outline" 
            className="bg-slate-800 text-white border-slate-700 hover:bg-slate-700 flex items-center gap-2 relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="h-5 w-5" />
            Cart
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-slate-800 p-4 rounded-lg mb-6">
            <div className="mb-4">
              <h3 className="text-white font-medium mb-2">Mythology</h3>
              <div className="flex flex-wrap gap-2">
                {mythologies.map((myth) => (
                  <Button
                    key={myth}
                    variant={selectedMythologies.includes(myth) ? "default" : "outline"}
                    size="sm"
                    className={`${
                      selectedMythologies.includes(myth)
                        ? 'bg-amber-600 hover:bg-amber-700'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                    onClick={() => toggleMythology(myth)}
                  >
                    {myth}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-white font-medium mb-2">Sizes</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSizes.includes(size) ? "default" : "outline"}
                    size="sm"
                    className={`${
                      selectedSizes.includes(size)
                        ? 'bg-amber-600 hover:bg-amber-700'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                    onClick={() => toggleSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-slate-400">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="bg-slate-800 border-slate-700 overflow-hidden hover:shadow-lg hover:shadow-amber-900/20 transition-transform hover:scale-[1.02] duration-300">
            <div className="aspect-square bg-slate-900 flex items-center justify-center p-4">
              {product.image ? (
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="h-full w-full object-contain transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = '/placeholder-hoodie.png';
                  }}
                />
              ) : (
                <div className="text-slate-400 text-center p-4">
                  <div className="text-6xl mb-4">Ω</div>
                  <p className="text-lg">Image Coming Soon</p>
                </div>
              )}
            </div>
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
                  <p className="text-slate-400 text-sm">{product.meaning}</p>
                </div>
                <span className="text-amber-400 font-bold text-xl">${product.price}</span>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-3 items-center">
                <Badge variant="outline" className="bg-slate-700/50 text-slate-300 border-slate-600 text-xs py-1 px-2">
                  {product.mythology}
                </Badge>
                <select
                  value={selectedProductSizes[product.id] || ''}
                  onChange={(e) => setSelectedProductSizes(prev => ({
                    ...prev,
                    [product.id]: e.target.value
                  }))}
                  className="bg-slate-700 border-slate-600 text-white text-sm rounded px-3 py-1.5 border focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                >
                  <option value="">Select size</option>
                  {Array.isArray(product.sizes) ? product.sizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  )) : (
                    <option value={product.sizes}>{product.sizes}</option>
                  )}
                </select>
              </div>
              
              <Button 
                className="w-full mt-6 py-5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-base font-medium transition-all"
                onClick={() => {
                  const size = selectedProductSizes[product.id];
                  if (size) {
                    addToCart(product, size);
                  }
                }}
                disabled={!selectedProductSizes[product.id]}
              >
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Cart Sidebar */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
}
