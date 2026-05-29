/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingCart, Menu, Search, X } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  cartCount: number;
  onCartToggle: () => void;
}

export default function Header({ currentView, onViewChange, cartCount, onCartToggle }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', view: 'HOME' as ViewState },
    { label: 'Shop', view: 'SHOP' as ViewState },
  ];

  const secondaryNavItems = [
    { label: 'Our Story', href: '#story' },
    { label: 'Recipes', href: '#recipes' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="bg-[#fcf9f8]/95 backdrop-blur-md border-b border-[#e1bfb2]/30 shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="flex justify-between items-center w-full px-4 md:px-16 py-4 max-w-7xl mx-auto">
        
        {/* Brand Logo & Normal Nav */}
        <div className="flex items-center gap-8">
          <button 
            id="brand-logo-btn"
            onClick={() => { onViewChange('HOME'); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 focus:outline-none cursor-pointer text-left"
          >
            <div className="h-10 w-10 rounded-full bg-[#9f3d00] flex items-center justify-center text-[#fed255] font-serif font-bold text-xl shadow-md border border-[#e1bfb2]">
              GA
            </div>
            <div>
              <span className="font-serif text-2xl font-bold text-[#9f3d00] tracking-tight block leading-none">GauAmrit</span>
              <span className="text-[10px] uppercase font-sans tracking-widest text-[#594137] bg-[#fed255]/20 px-1.5 rounded mt-0.5 inline-block font-medium">A2 Bilona Ghee</span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                id={`nav-${item.label.toLowerCase()}`}
                onClick={() => onViewChange(item.view)}
                className={`font-sans text-sm tracking-widest uppercase transition-colors duration-200 cursor-pointer pb-1 ${
                  currentView === item.view 
                    ? 'text-[#9f3d00] border-b-2 border-[#755b00] font-bold' 
                    : 'text-[#594137] hover:text-[#9f3d00]'
                }`}
              >
                {item.label}
              </button>
            ))}

            {secondaryNavItems.map((item) => (
              <button
                key={item.label}
                id={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
                onClick={() => {
                  onViewChange('HOME');
                  setTimeout(() => {
                    const el = document.querySelector(item.href);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
                className="font-sans text-sm tracking-widest uppercase text-[#594137] hover:text-[#9f3d00] transition-colors duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-4">
          <button 
            id="search-btn"
            className="p-2 text-[#594137] hover:text-[#9f3d00] rounded-full hover:bg-[#eae7e7] transition-all"
            title="Search Products"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button 
            id="cart-trigger-btn"
            onClick={onCartToggle}
            className="p-2 text-[#9f3d00] hover:text-white rounded-full hover:bg-[#9f3d00] transition-all relative"
            title="Your Basket"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#fed255] text-[#241a00] font-sans font-bold text-xs h-5 w-5 rounded-full flex items-center justify-center border border-white animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Icon */}
          <button 
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#594137] hover:text-[#9f3d00] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fcf9f8] border-t border-[#e1bfb2]/30 px-6 py-4 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                id={`mobile-nav-${item.label.toLowerCase()}`}
                onClick={() => {
                  onViewChange(item.view);
                  setMobileMenuOpen(false);
                }}
                className={`text-left font-sans text-sm tracking-widest uppercase py-1 ${
                  currentView === item.view ? 'text-[#9f3d00] font-bold' : 'text-[#594137]'
                }`}
              >
                {item.label}
              </button>
            ))}

            {secondaryNavItems.map((item) => (
              <button
                key={item.label}
                id={`mobile-nav-${item.label.toLowerCase().replace(' ', '-')}`}
                onClick={() => {
                  onViewChange('HOME');
                  setMobileMenuOpen(false);
                  setTimeout(() => {
                    const el = document.querySelector(item.href);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
                className="text-left font-sans text-sm tracking-widest uppercase py-1 text-[#594137]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
