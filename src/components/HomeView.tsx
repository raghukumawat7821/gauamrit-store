/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sprout, Droplets, RotateCcw, Flame, Sparkles, HeartHandshake, ShieldCheck, Heart, Star, Mail, Award, ArrowRight } from 'lucide-react';
import { Product, ViewState } from '../types';
import { products, processSteps, testimonials } from '../data';

interface HomeViewProps {
  onViewChange: (view: ViewState) => void;
  onSelectProduct: (product: Product) => void;
}

export default function HomeView({ onViewChange, onSelectProduct }: HomeViewProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Take first 4 as featured
  const featuredProducts = products.slice(0, 4);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="bg-[#fcf9f8] min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/35 z-10"></div>
          <img 
            className="w-full h-full object-cover animate-scaleUp"
            alt="Majestic Desi Gir Cows grazing in golden pastures at sunset"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK4fJnDtvgD0tY7s5LQBUKiqwxIbgesKKC9vni7RyR0nwHsZEajMJRUl-VbRvld0SLkbwx7bRtWq1CNsTQzqHY9ROahKZ_Vo6dV38nEfI0Q-tqspelNxwjoUN7hA__wTTGA3uvagdLa3Bg_XY7R-wVMC5CCZvw4qoP__fmdENHhfQwhWXR5xb_zXBXgnsmu4ugPCCb1m6gfLdbeSDv1MEs0J2SGYAuujlx29Umc9VK06ytyYS6WlJwG4QcoUeMKOyRtkYmDu99B04"
          />
        </div>
        
        <div className="relative z-20 px-6 md:px-16 max-w-7xl mx-auto w-full text-white space-y-6">
          <span className="text-[#fed255] font-sans text-xs uppercase tracking-widest bg-black/40 px-3 py-1.5 rounded-full inline-block font-bold border border-[#fed255]/30">
            ✦ Traditional Wood-Fired Process
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight leading-none drop-shadow-md text-white max-w-3xl">
            GauAmrit A2 <span className="text-[#fed255]">Bilona</span> Ghee
          </h1>
          <p className="font-serif text-lg md:text-2xl text-[#ffe08e] max-w-2xl drop-shadow">
            Desi Gaayon Ka Shuddh Amrit <span className="font-sans font-light mx-2">|</span> <span className="italic">Paramparik Bilona Vidhi Se</span>
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              id="hero-shop-btn"
              onClick={() => onViewChange('SHOP')}
              className="bg-[#c74e00] hover:bg-[#9f3d00] text-white px-8 py-4 rounded-lg font-sans text-sm font-semibold tracking-wider uppercase shadow-lg transition-all active:scale-95 cursor-pointer border border-[#ffdbcd]/20"
            >
              Shop Luxury Collection
            </button>
            <a 
              href="#story"
              className="border-2 border-[#ffe08e] text-[#ffe08e] hover:bg-[#ffe08e]/10 px-8 py-4 rounded-lg font-sans text-sm font-semibold tracking-wider uppercase transition-all inline-flex items-center gap-2"
            >
              Watch Our Story
            </a>
          </div>
        </div>
      </section>

      {/* 2. Core Pillars / Why GauAmrit */}
      <section id="story" className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <span className="text-[#9f3d00] font-sans text-xs uppercase tracking-widest font-bold">Vedic Wisdom for Modern Living</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1c1b1b]">The Essence of Purity</h2>
          <div className="w-24 h-1 bg-[#755b00] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-8 rounded-xl border border-[#e1bfb2]/30 shadow-sm hover:shadow-md hover:border-[#fed255]/50 transition-all duration-300 text-center space-y-4 group">
            <div className="w-16 h-16 bg-[#9f3d00]/5 rounded-full flex items-center justify-center mx-auto group-hover:bg-[#9f3d00]/10 transition-colors">
              <Award className="w-8 h-8 text-[#9f3d00]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">Pure A2 Protein</h3>
            <p className="text-[#594137] text-sm leading-relaxed">
              Sourced strictly from indigenous Indian Gir cows known for producing wholesome A2 milk that aids digestion.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-[#e1bfb2]/30 shadow-sm hover:shadow-md hover:border-[#fed255]/50 transition-all duration-300 text-center space-y-4 group">
            <div className="w-16 h-16 bg-[#9f3d00]/5 rounded-full flex items-center justify-center mx-auto group-hover:bg-[#9f3d00]/10 transition-colors">
              <RotateCcw className="w-8 h-8 text-[#9f3d00]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">Traditional Bilona</h3>
            <p className="text-[#594137] text-sm leading-relaxed">
              Bi-directionally hand-churned from whole curd, not raw cream, which keeps medicinal qualities intact.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-[#e1bfb2]/30 shadow-sm hover:shadow-md hover:border-[#fed255]/50 transition-all duration-300 text-center space-y-4 group">
            <div className="w-16 h-16 bg-[#9f3d00]/5 rounded-full flex items-center justify-center mx-auto group-hover:bg-[#9f3d00]/10 transition-colors">
              <ShieldCheck className="w-8 h-8 text-[#9f3d00]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">Cultured &amp; Premium</h3>
            <p className="text-[#594137] text-sm leading-relaxed">
              Santhal/Vedic specifications, slow-cooked in clay pots. Zero adulterants, chemical stabilizers, or colors.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-[#e1bfb2]/30 shadow-sm hover:shadow-md hover:border-[#fed255]/50 transition-all duration-300 text-center space-y-4 group">
            <div className="w-16 h-16 bg-[#9f3d00]/5 rounded-full flex items-center justify-center mx-auto group-hover:bg-[#9f3d00]/10 transition-colors">
              <HeartHandshake className="w-8 h-8 text-[#9f3d00]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">Vedic Heritage</h3>
            <p className="text-[#594137] text-sm leading-relaxed">
              Empowering local pastoralist communities while actively preserving age-old cattle rearing practices.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Featured / Luxury Collection */}
      <section className="py-20 bg-[#f6f3f2]">
        <div className="px-6 md:px-16 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <span className="text-[#9f3d00] uppercase font-sans text-xs tracking-widest font-bold block">Artisanal Offerings</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1c1b1b] mt-1">Luxury Collection</h2>
              <p className="text-[#594137] text-sm mt-1">The finest graininess and divine aroma of pure Desi clarified butter.</p>
            </div>
            <button 
              id="view-all-shop-btn"
              onClick={() => onViewChange('SHOP')}
              className="text-[#9f3d00] hover:text-[#755b00] font-sans font-bold text-sm tracking-wider uppercase border-b border-[#9f3d00] pb-1 cursor-pointer transition-all shrink-0"
            >
              View Full Shop
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-transparent hover:border-[#fed255]/50 hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden bg-[#f0eded]">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={p.name}
                    src={p.image}
                  />
                  {p.tag && (
                    <span className="absolute top-4 left-4 bg-[#276929] text-white px-3 py-1 text-[11px] font-sans uppercase rounded-full tracking-wider font-semibold">
                      {p.tag}
                    </span>
                  )}
                </div>
                
                <div className="p-6">
                  <h4 className="font-serif text-lg text-[#1c1b1b] font-bold line-clamp-1 group-hover:text-[#9f3d00] transition-colors">
                    {p.name}
                  </h4>
                  <p className="text-[#594137] text-xs font-sans mt-0.5">{p.size} Premium Pack</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-serif text-xl font-bold text-[#9f3d00]">₹{p.price}</span>
                      {p.originalPrice && (
                        <span className="text-xs text-[#594137] line-through font-serif">₹{p.originalPrice}</span>
                      )}
                    </div>
                    <span className="text-xs font-sans text-[#755b00] group-hover:underline flex items-center gap-1 font-bold">
                      View Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process (The Sacred Journey) */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center mb-16 space-y-3">
          <span className="text-[#9f3d00] font-sans text-xs uppercase tracking-widest font-bold">Crafted with Complete Devotion</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1c1b1b]">The Sacred Journey</h2>
          <p className="text-[#594137] text-sm max-w-lg mx-auto">From ancient green pastures of India to your home sanctuary — our 5-step Vedic journey.</p>
          <div className="w-24 h-1 bg-[#755b00] mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Horizontal line for desktop, hidden on mobile */}
          <div className="absolute top-[48px] left-0 w-full h-0.5 bg-[#e1bfb2]/30 hidden lg:block z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {/* Step 1 */}
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-[#9f3d00]/20 flex items-center justify-center mx-auto shadow-sm group hover:border-[#fed255] transition-all duration-300">
                <Sprout className="w-8 h-8 text-[#9f3d00]" />
              </div>
              <h4 className="font-serif text-lg font-bold text-[#1c1b1b]">{processSteps[0].title}</h4>
              <p className="text-xs text-[#594137] leading-relaxed max-w-xs mx-auto">{processSteps[0].description}</p>
            </div>
            
            {/* Step 2 */}
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-[#9f3d00]/20 flex items-center justify-center mx-auto shadow-sm group hover:border-[#fed255] transition-all duration-300">
                <Droplets className="w-8 h-8 text-[#9f3d00]" />
              </div>
              <h4 className="font-serif text-lg font-bold text-[#1c1b1b]">{processSteps[1].title}</h4>
              <p className="text-xs text-[#594137] leading-relaxed max-w-xs mx-auto">{processSteps[1].description}</p>
            </div>
            
            {/* Step 3 */}
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-[#9f3d00]/20 flex items-center justify-center mx-auto shadow-sm group hover:border-[#fed255] transition-all duration-300">
                <Sparkles className="w-8 h-8 text-[#9f3d00]" />
              </div>
              <h4 className="font-serif text-lg font-bold text-[#1c1b1b]">{processSteps[2].title}</h4>
              <p className="text-xs text-[#594137] leading-relaxed max-w-xs mx-auto">{processSteps[2].description}</p>
            </div>
            
            {/* Step 4 */}
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-[#9f3d00]/20 flex items-center justify-center mx-auto shadow-sm group hover:border-[#fed255] transition-all duration-300">
                <RotateCcw className="w-8 h-8 text-[#9f3d00]" />
              </div>
              <h4 className="font-serif text-lg font-bold text-[#1c1b1b]">{processSteps[3].title}</h4>
              <p className="text-xs text-[#594137] leading-relaxed max-w-xs mx-auto">{processSteps[3].description}</p>
            </div>
            
            {/* Step 5 */}
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-[#9f3d00]/20 flex items-center justify-center mx-auto shadow-sm group hover:border-[#fed255] transition-all duration-300">
                <Flame className="w-8 h-8 text-[#9f3d00]" />
              </div>
              <h4 className="font-serif text-lg font-bold text-[#1c1b1b]">{processSteps[4].title}</h4>
              <p className="text-xs text-[#594137] leading-relaxed max-w-xs mx-auto">{processSteps[4].description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonial Reviews */}
      <section className="py-20 bg-[#9f3d00]/5 border-t border-b border-[#e1bfb2]/20">
        <div className="px-6 md:px-16 max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-3">
            <span className="text-[#9f3d00] font-sans text-xs uppercase tracking-widest font-bold block">Echoes of Satisfaction</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1c1b1b]">Trusted by Multigeneration Families</h2>
            <div className="w-24 h-1 bg-[#755b00] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className="bg-white p-8 rounded-2xl shadow-sm border border-[#e1bfb2]/10 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#fed255] fill-[#fed255]" />
                    ))}
                  </div>
                  <p className="font-serif italic text-sm text-[#594137] leading-relaxed">
                    {t.text}
                  </p>
                </div>
                
                <div className="flex items-center gap-4 pt-4 border-t border-[#f0eded]">
                  <img 
                    className="w-12 h-12 rounded-full object-cover shadow-sm bg-gray-100"
                    alt={t.name}
                    src={t.avatar}
                  />
                  <div>
                    <h5 className="font-sans text-sm font-bold text-[#1c1b1b]">{t.name}</h5>
                    <p className="text-[11px] text-[#594137]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Newsletter Signup */}
      <section className="py-20 bg-white">
        <div className="px-6 md:px-16 max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#1c1b1b]">Join the Desi Ghee Revolution</h2>
            <p className="text-[#594137] text-sm leading-relaxed">
              Subscribe to standard GauAmrit updates to receive exclusive traditional Indian family recipes, discounts, and Vedic wellness tips.
            </p>
          </div>

          {subscribed ? (
            <div className="bg-[#276929]/10 text-[#276929] px-6 py-4 rounded-lg font-sans font-medium text-sm animate-fadeIn">
              ✓ Successfully connected. Welcome to the GauAmrit Vedic community.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-grow px-5 py-3.5 rounded-lg border border-[#8d7165]/50 focus:border-[#9f3d00] focus:ring-1 focus:ring-[#9f3d00] font-sans text-sm text-[#1c1b1b] bg-[#fcf9f8] outline-none"
              />
              <button 
                type="submit"
                className="bg-[#c74e00] hover:bg-[#9f3d00] text-white px-8 py-3.5 rounded-lg font-sans text-sm font-semibold uppercase tracking-wider transition-all whitespace-nowrap active:scale-95 cursor-pointer shadow"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
