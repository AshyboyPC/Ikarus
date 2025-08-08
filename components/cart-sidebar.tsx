"use client";

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  meaning: string;
  price: number;
  image: string;
  mythology: string;
  size: string;
  quantity: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onUpdateQuantity: (index: number, quantity: number) => void;
}

export function CartSidebar({ isOpen, onClose, cartItems, onRemoveItem, onUpdateQuantity }: CartSidebarProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    alert('Checkout functionality will be implemented with payment processing!');
    console.log('Proceeding to checkout with items:', cartItems);
  };

  if (!isMounted) return null;

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-[100] backdrop-blur-sm bg-black/70 transition-opacity"
          onClick={onClose}
        />
      )}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl z-[101] transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Your Cart</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 -mr-2"
            aria-label="Close cart"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        {/* Cart Items */}
        <div className="h-[calc(100%-200px)] overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="text-slate-400 mb-6">
                <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-full h-full text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
                  </svg>
                </div>
                <p className="text-lg text-slate-300">Your cart is empty</p>
                <p className="text-sm text-slate-500 mt-1">Add some items to get started</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div key={`${item.id}-${item.size}-${index}`} className="flex items-start justify-between p-4 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-slate-700 rounded-md flex-shrink-0 flex items-center justify-center overflow-hidden">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-slate-500">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{item.name}</h4>
                      <p className="text-sm text-slate-400">Size: {item.size}</p>
                      <p className="text-amber-400 font-medium mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                      
                      <div className="flex items-center mt-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            if (item.quantity > 1) {
                              onUpdateQuantity(index, item.quantity - 1);
                            }
                          }}
                          className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center border border-slate-600 rounded-l"
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateQuantity(index, item.quantity + 1);
                          }}
                          className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center border border-slate-600 rounded-r"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <button 
                    className="text-slate-500 hover:text-red-400 p-1 -mr-2 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveItem(index);
                    }}
                    aria-label="Remove item from cart"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-slate-800 bg-slate-900/80 backdrop-blur-sm">
          <div className="flex justify-between items-center mb-6">
            <span className="text-slate-300 text-lg">Total:</span>
            <span className="text-2xl font-bold text-white">${getTotalPrice().toFixed(2)}</span>
          </div>
          <Button 
            onClick={handleCheckout}
            className="w-full bg-amber-600 hover:bg-amber-700 h-14 text-lg font-medium transition-colors"
            disabled={cartItems.length === 0}
          >
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </>
  );
}
