/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Heart, Facebook, ShieldCheck } from 'lucide-react';
import { ViewState } from '../types';

interface FooterProps {
  onViewChange: (view: ViewState) => void;
}

export default function Footer({ onViewChange }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#1f1a19] text-[#eae2df] border-t border-[#3a2f2b]">
      
      {/* Top detailed widget section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand details */}
        <div className="space-y-4 col-span-1 md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[#fed255] flex items-center justify-center text-[#1f1a19] font-serif font-extrabold text-lg">
              GA
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight text-white">GauAmrit</span>
          </div>
          <p className="text-xs text-[#b8aba6] leading-relaxed max-w-sm">
            Handcrafting the purest A2 Bilona Ghee since generations. Following sacred guidelines of organic nighttime fermentation, wood-powered slow cooking, and bidirectionally manual churning.
          </p>
          <div className="flex items-center gap-2 text-[10.5px] font-sans font-semibold text-[#fed255]">
            <ShieldCheck className="w-4 h-4" /> certified organic, lab validated &amp; non-GMO
          </div>
        </div>

        {/* Quick Nav links */}
        <div className="space-y-3">
          <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#fed255]">Quick Navigation</h4>
          <ul className="space-y-2 text-xs text-[#b8aba6]">
            <li>
              <button onClick={() => onViewChange('HOME')} className="hover:text-[#fed255] transition-colors cursor-pointer text-left">
                Vedic Home Sanctuary
              </button>
            </li>
            <li>
              <button onClick={() => onViewChange('SHOP')} className="hover:text-[#fed255] transition-colors cursor-pointer text-left">
                Artisanal Ghee Shop
              </button>
            </li>
            <li>
              <a href="#story" className="hover:text-[#fed255] transition-colors">
                Our Heritage Chronicles
              </a>
            </li>
          </ul>
        </div>

        {/* Contact info support */}
        <div className="space-y-3">
          <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#fed255]">Patron Support</h4>
          <ul className="space-y-2.5 text-xs text-[#b8aba6]">
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#fed255] shrink-0 mt-0.5" />
              <span>+91 98765 43210 <br /><span className="text-[10px] text-[#b8aba6]/60">(Mon-Sat 10 AM to 6 PM IST)</span></span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#fed255] shrink-0 mt-0.5" />
              <span>curator@gauamritghee.com</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#fed255] shrink-0 mt-0.5" />
              <span>Vrindavan Heritage Goshala, Mathura, UP, India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Sub copyright footer ribbon */}
      <div className="bg-[#171312] py-6 border-t border-[#312724]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col sm:flex-row justify-between items-center text-[10.5px] text-[#b8aba6]/60 gap-4">
          <span>&copy; {new Date().getFullYear()} GauAmrit Ghee. Handcrafted with complete devotion. All rights reserved.</span>
          <div className="flex items-center gap-1.5 font-sans">
            <span>Made with Indian Heritage &amp;</span>
            <Heart className="w-3 h-3 text-red-600 fill-red-600" />
            <span>Traditional Cattle Care.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
