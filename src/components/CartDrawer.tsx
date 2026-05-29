/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Trash2, Plus, Minus, CreditCard, ShoppingBag, ShieldCheck } from 'lucide-react';
import { CartItem, Product, ViewState } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onViewChange: (view: ViewState) => void;
}

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, onViewChange }: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const isFreeShipping = subtotal > 1000;
  const shippingAlertAmount = 1000 - subtotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background overlay backdrop */}
      <div 
        id="cart-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-[#e1bfb2]/30 animate-slideLeft">
          
          {/* Header element */}
          <div className="px-6 py-5 border-b border-[#e1bfb2]/20 flex items-center justify-between bg-[#fbf8f7]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#9f3d00]" />
              <h2 className="font-serif text-lg font-bold text-[#1c1b1b]">Your Heritage Basket</h2>
              <span className="bg-[#9f3d00]/10 text-[#9f3d00] font-sans font-bold text-xs px-2 py-0.5 rounded-full ml-1.5">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </div>
            
            <button 
              id="close-cart-btn"
              onClick={onClose}
              className="p-2 text-[#594137] hover:text-[#9f3d00] hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
              title="Close Drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Shipping Alerts section */}
          {cart.length > 0 && (
            <div className="bg-[#ffeec7]/30 px-6 py-3 border-b border-[#fed255]/30 text-xs">
              {isFreeShipping ? (
                <div className="text-emerald-800 font-medium flex items-center gap-1.5">
                  ✦ <span className="font-bold">Congratulations!</span> You've unlocked free luxury cargo shipping.
                </div>
              ) : (
                <div className="text-[#594137]">
                  Add <span className="font-serif font-bold text-[#9f3d00]">₹{shippingAlertAmount}</span> more to unlock free shipping.
                </div>
              )}
            </div>
          )}

          {/* Cart items listing */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#e1bfb2]/20">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#9f3d00]/30" />
                <h3 className="font-serif text-lg text-[#1c1b1b] font-bold">Your Basket is Empty</h3>
                <p className="text-[#594137] text-xs max-w-[240px]">Explore our natural wooden bilona ghee selections to find standard packs for wellness.</p>
                <button 
                  id="cart-drawer-shop-btn"
                  onClick={() => { onViewChange('SHOP'); onClose(); }}
                  className="bg-[#ffeec7] hover:bg-[#fed255] text-[#9f3d00] font-bold text-xs px-6 py-2.5 rounded-lg uppercase tracking-wider transition-all cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.product.id} className="py-4 flex gap-4">
                  {/* Thumbnail */}
                  <div className="w-16 h-16 bg-[#fbf8f7] rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-1 border border-[#e1bfb2]/10">
                    <img src={item.product.image} className="max-h-full max-w-full object-cover" alt={item.product.name} />
                  </div>

                  {/* Pricing info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-2">
                        <h4 className="font-serif text-xs font-bold text-[#1c1b1b] line-clamp-1">{item.product.name}</h4>
                        <span className="font-serif text-xs font-bold text-[#9f3d00] shrink-0">₹{item.product.price * item.quantity}</span>
                      </div>
                      <span className="text-[10px] text-[#594137] font-sans mt-0.5 block">{item.product.size} Packaging</span>
                    </div>

                    {/* Quantity Selector controls */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#8d7165]/35 rounded bg-[#fcf9f8] text-xs font-semibold">
                        <button
                          id={`drawer-decrement-${item.product.id}`}
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 text-[#594137] hover:text-[#9f3d00] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-[#1c1b1b] font-sans font-bold">{item.quantity}</span>
                        <button
                          id={`drawer-increment-${item.product.id}`}
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-[#594137] hover:text-[#9f3d00] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        id={`drawer-remove-${item.product.id}`}
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                        title="Remove selection"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Subtotal Checkout container */}
          {cart.length > 0 && (
            <div className="border-t border-[#e1bfb2]/20 p-6 bg-[#fbf8f7] space-y-4">
              <div className="space-y-1.5 font-serif">
                <div className="flex justify-between text-xs text-[#594137]">
                  <span>Subtotal Amount:</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-xs text-[#594137]">
                  <span>Vedic Cargo Shipping:</span>
                  <span>{isFreeShipping ? 'FREE' : '₹99'}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#1c1b1b] pt-2 border-t border-[#e1bfb2]/10">
                  <span>Estimated Total:</span>
                  <span className="text-[#9f3d00]">₹{subtotal + (isFreeShipping ? 0 : 99)}</span>
                </div>
              </div>

              {/* Secure note */}
              <div className="flex gap-2 p-3 bg-white rounded-lg border border-[#e1bfb2]/15 text-[10px] text-[#594137] leading-tight">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Our hand-churned packaging preserves active raw micronutrients. Deliveries are executed in customized wood boxes.</span>
              </div>

              <button 
                id="drawer-checkout-btn"
                onClick={() => { onViewChange('CHECKOUT'); onClose(); }}
                className="w-full bg-[#9f3d00] hover:bg-[#c74e00] text-white py-3.5 rounded-xl font-sans text-xs font-bold tracking-widest uppercase shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                Go to Checkout <CreditCard className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
