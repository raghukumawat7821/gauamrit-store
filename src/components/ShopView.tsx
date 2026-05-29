/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Filter, ShoppingBag, Eye, Star, SlidersHorizontal, Info } from 'lucide-react';
import { Product } from '../types';
import { products } from '../data';

interface ShopViewProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ShopView({ onSelectProduct, onAddToCart }: ShopViewProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<string>('recommended');

  const tags = ['All', 'Glass Jar', 'Premium Tin', 'Bundle', 'Gift Idea'];
  const sizes = ['All', '500ml', '1L', '2L', '5L'];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by tag
    if (selectedTag !== 'All') {
      result = result.filter(p => p.tag === selectedTag);
    }

    // Filter by size
    if (selectedSize !== 'All') {
      result = result.filter(p => p.size === selectedSize);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortOrder === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'top-rated') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return result;
  }, [selectedTag, selectedSize, searchQuery, sortOrder]);

  return (
    <div className="bg-[#fcf9f8] min-h-screen py-12">
      <div className="px-4 md:px-16 max-w-7xl mx-auto space-y-10">
        
        {/* Header Breadcrumbs & Title */}
        <div className="text-center md:text-left space-y-2">
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-[#594137] tracking-widest uppercase">
            <span>Home</span>
            <span>/</span>
            <span className="text-[#9f3d00] font-bold">Vedic Ghee Shop</span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-[#1c1b1b]">Traditional Ghee Collection</h1>
          <p className="text-[#594137] text-sm max-w-2xl">
            Each size is hand-churned under pristine guidelines to ensure the premium grainy bilona golden texture.
          </p>
        </div>

        {/* Toolbar: Search, Filters, and Sort */}
        <div className="bg-white p-6 rounded-2xl border border-[#e1bfb2]/30 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Search Input */}
            <div className="relative">
              <input 
                id="shop-search-input"
                type="text"
                placeholder="Search premium ghee..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#8d7165]/40 focus:border-[#9f3d00] focus:ring-1 focus:ring-[#9f3d00] font-sans text-sm outline-none text-[#1c1b1b]"
              />
              <Search className="w-4 h-4 text-[#594137] absolute left-4 top-3.5" />
            </div>

            {/* Quick Sizes */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              <span className="text-xs font-sans text-[#594137] font-semibold tracking-wider uppercase shrink-0">Size:</span>
              <div className="flex gap-1.5">
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    id={`filter-sz-${sz}`}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all cursor-pointer border ${
                      selectedSize === sz 
                        ? 'bg-[#9f3d00] text-white border-[#9f3d00]' 
                        : 'bg-[#fcf9f8] text-[#594137] border-[#e1bfb2]/50 hover:border-[#9f3d00]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-sans text-[#594137] font-semibold tracking-wider uppercase shrink-0">Sort:</span>
              <select
                id="shop-sort-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="flex-grow px-4 py-2.5 rounded-xl border border-[#8d7165]/40 focus:border-[#9f3d00] font-sans text-sm text-[#1c1b1b] outline-none bg-white cursor-pointer"
              >
                <option value="recommended">Best Match / Recommended</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
                <option value="top-rated">Rating: Highest First</option>
              </select>
            </div>
          </div>

          {/* Tag Selectors */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#fcf9f8] pt-4">
            <span className="text-xs font-sans text-[#594137] font-semibold tracking-wider uppercase">Category:</span>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tg) => (
                <button
                  key={tg}
                  id={`filter-tag-${tg.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setSelectedTag(tg)}
                  className={`px-4 py-1.5 rounded-full text-xs font-sans transition-all cursor-pointer border ${
                    selectedTag === tg 
                      ? 'bg-[#ffeec7] text-[#9f3d00] border-[#fed255] font-bold' 
                      : 'bg-white text-[#594137] border-[#e1bfb2]/35 hover:border-[#9f3d00]'
                  }`}
                >
                  {tg}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#e1bfb2]/30 space-y-4">
            <Info className="w-12 h-12 text-[#9f3d00]/60 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">No Ghee Pack Found</h3>
            <p className="text-[#594137] text-sm max-w-sm mx-auto">We couldn't find any products matching your specified search filter criteria.</p>
            <button 
              id="reset-filters-btn"
              onClick={() => { setSelectedTag('All'); setSelectedSize('All'); setSearchQuery(''); }}
              className="text-[#9f3d00] hover:underline font-sans text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((p) => (
              <div 
                key={p.id}
                id={`shop-item-${p.id}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-transparent hover:border-[#fed255]/50 hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div 
                    onClick={() => onSelectProduct(p)}
                    className="relative aspect-square overflow-hidden bg-[#f0eded] cursor-pointer"
                  >
                    <img 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      alt={p.name}
                      src={p.image}
                    />
                    {p.tag && (
                      <span className="absolute top-4 left-4 bg-[#276929] text-white px-3 py-1 text-[10px] font-sans uppercase rounded-full tracking-wider font-semibold">
                        {p.tag}
                      </span>
                    )}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="bg-white/95 text-[#1c1b1b] px-4 py-2 rounded-lg font-sans text-xs font-semibold shadow flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-[#9f3d00]" /> Quick View
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs text-[#fed255]">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < Math.floor(p.rating || 4.8) ? 'fill-[#fed255]' : 'text-gray-200'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-[#594137] font-medium">({p.reviewsCount || 48})</span>
                    </div>

                    <h3 
                      onClick={() => onSelectProduct(p)}
                      className="font-serif text-lg text-[#1c1b1b] font-bold line-clamp-1 group-hover:text-[#9f3d00] transition-colors cursor-pointer"
                    >
                      {p.name}
                    </h3>
                    
                    <p className="text-[#594137] text-xs leading-relaxed line-clamp-2">
                      {p.description}
                    </p>
                  </div>
                </div>

                {/* Footer Price & Add */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#fcf9f8]">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif text-xl font-bold text-[#9f3d00]">₹{p.price}</span>
                    {p.originalPrice && (
                      <span className="text-xs text-[#594137] line-through font-serif">₹{p.originalPrice}</span>
                    )}
                  </div>

                  <button 
                    id={`add-to-cart-btn-${p.id}`}
                    onClick={() => onAddToCart(p)}
                    className="bg-[#ffeec7] hover:bg-[#9f3d00] text-[#9f3d00] hover:text-white p-3 rounded-lg transition-all shadow-sm active:scale-95 cursor-pointer"
                    title="Add to Basket"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
