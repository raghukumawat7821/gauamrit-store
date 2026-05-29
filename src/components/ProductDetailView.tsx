/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, ShieldCheck, HelpCircle, ShoppingCart, Plus, Minus, ArrowLeft, ArrowUpRight, Flame, Heart, RefreshCw, Send, CheckCircle } from 'lucide-react';
import { Product, ViewState } from '../types';
import { products } from '../data';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
  onViewChange: (view: ViewState) => void;
}

export default function ProductDetailView({ product, onBack, onAddToCart, onSelectProduct, onViewChange }: ProductDetailViewProps) {
  const [activeImage, setActiveImage] = useState<string>(product.image);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'process' | 'reviews'>('desc');
  const [addedPopup, setAddedPopup] = useState<boolean>(false);

  // When product changes, reset state
  useEffect(() => {
    setActiveImage(product.image);
    setQuantity(1);
  }, [product]);

  // Handle local add
  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedPopup(true);
    setTimeout(() => setAddedPopup(false), 2500);
  };

  // Get similar products
  const similarProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#fcf9f8] min-h-screen py-10">
      <div className="px-4 md:px-16 max-w-7xl mx-auto space-y-12">
        
        {/* Back Button and Path */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e1bfb2]/20">
          <button 
            id="detail-back-btn"
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-[#594137] hover:text-[#9f3d00] font-sans font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Collection
          </button>
          <div className="text-xs text-[#594137] tracking-widest uppercase hidden sm:block">
            Collection / <span className="text-[#9f3d00] font-bold">{product.size} Packaging</span>
          </div>
        </div>

        {/* Dynamic Add Successful Toast notification */}
        {addedPopup && (
          <div className="bg-[#276929] text-white p-4 rounded-xl shadow-lg flex items-center justify-between w-full max-w-sm fixed top-24 right-6 z-50 animate-bounce">
            <div className="flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-[#fed255]" />
              <div className="text-xs font-sans">
                <span className="font-bold">Added to basket!</span> {quantity} × {product.name}
              </div>
            </div>
            <button 
              id="toast-checkout-shortcut"
              onClick={() => { onViewChange('CHECKOUT'); }}
              className="text-[#fed255] hover:underline text-xs font-sans font-bold"
            >
              Checkout
            </button>
          </div>
        )}

        {/* Core Product Presentation (2 columns layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Column 1: Carousel Gallery */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl overflow-hidden aspect-square border border-[#e1bfb2]/35 shadow-sm p-4 flex items-center justify-center">
              <img 
                id="main-product-image"
                className="max-h-full max-w-full object-contain mix-blend-multiply transition-all duration-300"
                alt={product.name}
                src={activeImage}
              />
            </div>

            {/* Thumbnails list */}
            {product.images && product.images.length > 0 && (
              <div className="grid grid-cols-5 gap-3">
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    id={`thumb-btn-${idx}`}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-square rounded-xl bg-white p-1 border overflow-hidden flex items-center justify-center transition-all cursor-pointer ${
                      activeImage === imgUrl ? 'border-[#9f3d00] ring-2 ring-[#ffeec7]' : 'border-[#e1bfb2]/35 hover:border-[#9f3d00]'
                    }`}
                  >
                    <img src={imgUrl} className="max-h-full max-w-full object-cover mix-blend-multiply" alt="Thumbnail" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Product information and customization panel */}
          <div className="space-y-6">
            <div className="space-y-2">
              {product.tag && (
                <span className="bg-[#9f3d00]/10 text-[#9f3d00] px-3.5 py-1 text-xs font-semibold font-sans tracking-wide rounded-full inline-block uppercase">
                  ✦ {product.tag} Pack
                </span>
              )}
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1c1b1b] leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 fill-[#fed255] text-[#fed255]`} 
                    />
                  ))}
                  <span className="text-sm font-sans font-bold text-[#1c1b1b] ml-1">{product.rating || 4.9}</span>
                </div>
                <span className="text-xs text-[#594137] font-sans">|</span>
                <span className="text-xs font-sans text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded">100% Certified Vedic</span>
                <span className="text-xs text-[#594137] font-sans">|</span>
                <span className="text-xs font-sans text-[#594137]">{product.reviewsCount || 120} verified reviews</span>
              </div>
            </div>

            {/* Price section */}
            <div className="bg-[#ffeec7]/30 p-5 rounded-2xl border border-[#fed255]/40 flex items-center justify-between">
              <div>
                <span className="text-xs text-[#594137] font-sans block uppercase font-semibold">Net Selling Price</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-extrabold text-[#9f3d00]">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-[#594137] line-through font-serif">₹{product.originalPrice}</span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-emerald-800 font-sans font-bold uppercase block">Save ₹{(product.originalPrice || 0) - product.price} today</span>
                <span className="text-xs text-[#594137] font-sans block">Inclusive of crucial GST and local handling fee.</span>
              </div>
            </div>

            {/* Brief overview bullet points */}
            <div className="space-y-4">
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#594137]">Guaranteed Characteristics</h3>
              <div className="grid grid-cols-2 gap-3.5">
                <div className="flex items-center gap-2 text-xs text-[#1c1b1b] font-medium bg-white p-3 rounded-lg border border-[#e1bfb2]/10">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  No Butter/Oil Adulteration
                </div>
                <div className="flex items-center gap-2 text-xs text-[#1c1b1b] font-medium bg-white p-3 rounded-lg border border-[#e1bfb2]/10">
                  <Flame className="w-4 h-4 text-amber-600" />
                  Grainy Granulated Texture
                </div>
                <div className="flex items-center gap-2 text-xs text-[#1c1b1b] font-medium bg-white p-3 rounded-lg border border-[#e1bfb2]/10">
                  <RefreshCw className="w-4 h-4 text-[#9f3d00]" />
                  A2 Gir Cow Churned Ghee
                </div>
                <div className="flex items-center gap-2 text-xs text-[#1c1b1b] font-medium bg-white p-3 rounded-lg border border-[#e1bfb2]/10">
                  <Star className="w-4 h-4 text-[#fed255] fill-[#fed255]" />
                  Firewood Slow Cooked
                </div>
              </div>
            </div>

            {/* Quantity Selector and Add Button */}
            <div className="flex items-center gap-4 pt-4 border-t border-[#e1bfb2]/20">
              <div className="flex items-center border border-[#8d7165]/50 rounded-xl bg-white overflow-hidden p-1 min-w-[120px] justify-between shadow-xs">
                <button 
                  id="qty-decrement"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-[#594137] hover:text-[#9f3d00] transition-colors focus:outline-none cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-sans font-bold text-sm text-[#1c1b1b] px-2">{quantity}</span>
                <button 
                  id="qty-increment"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-[#594137] hover:text-[#9f3d00] transition-colors focus:outline-none cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button 
                id="add-to-basket-full"
                onClick={handleAdd}
                className="flex-grow bg-[#9f3d00] hover:bg-[#c74e00] text-white py-4 px-6 rounded-xl font-sans text-sm font-bold tracking-widest uppercase shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" /> Add To Basket
              </button>
            </div>
          </div>
        </div>

        {/* Informative Tabs: Description, Vedic Process, Reviews */}
        <div className="bg-white rounded-3xl border border-[#e1bfb2]/30 overflow-hidden shadow-sm">
          <div className="flex border-b border-[#e1bfb2]/20 bg-[#fbf8f7] overflow-x-auto scrollbar-none">
            <button
              id="tab-desc-btn"
              onClick={() => setActiveTab('desc')}
              className={`px-8 py-5 font-sans text-xs uppercase tracking-widest font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'desc' ? 'border-[#9f3d00] text-[#9f3d00]' : 'border-transparent text-[#594137] hover:text-[#9f3d00]'
              }`}
            >
              Description &amp; Benefits
            </button>
            <button
              id="tab-process-btn"
              onClick={() => setActiveTab('process')}
              className={`px-8 py-5 font-sans text-xs uppercase tracking-widest font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'process' ? 'border-[#9f3d00] text-[#9f3d00]' : 'border-transparent text-[#594137] hover:text-[#9f3d00]'
              }`}
            >
              The Bilona Process
            </button>
            <button
              id="tab-reviews-btn"
              onClick={() => setActiveTab('reviews')}
              className={`px-8 py-5 font-sans text-xs uppercase tracking-widest font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'reviews' ? 'border-[#9f3d00] text-[#9f3d00]' : 'border-transparent text-[#594137] hover:text-[#9f3d00]'
              }`}
            >
              Verified Reviews ({product.reviewsCount || 48})
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'desc' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl font-bold text-[#1c1b1b]">Pristine Wellness in Each Drop</h3>
                  <p className="text-[#594137] text-sm leading-relaxed">
                    {product.description} Unlike mock, highly processed industrial ghee which uses centrifuge machinery to squeeze milk fats instantly, our A2 Bilona Ghee undergoes standard 36-hour organic fermentation, wood slow-cooking, and traditional filtration.
                  </p>
                  <p className="text-[#594137] text-sm leading-relaxed">
                    This preserves the critical fat-soluble vitamins (A, D, E, K), Omega-3 fatty acids, and Conjugated Linoleic Acid (CLA) which plays a pivotal role in maintaining weight levels and cardiovascular well-being.
                  </p>
                </div>
                
                <div className="p-6 rounded-2xl bg-[#9f3d00]/5 border border-[#e1bfb2]/20 space-y-4">
                  <h4 className="font-serif text-lg font-bold text-[#9f3d00]">Key Wellness Benefits</h4>
                  <ul className="space-y-2.5">
                    {product.benefits?.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-[#594137] font-medium leading-normal">
                        <span className="h-5 w-5 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-800 font-bold shrink-0">✓</span>
                        {benefit}
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-xs text-[#594137] font-medium leading-normal">
                      <span className="h-5 w-5 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-800 font-bold shrink-0">✓</span>
                      Highly digestive medium-chain fatty acids
                    </li>
                    <li className="flex items-start gap-2.5 text-xs text-[#594137] font-medium leading-normal">
                      <span className="h-5 w-5 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-800 font-bold shrink-0">✓</span>
                      Supports active mental clarity and joint lubrication
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'process' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-fadeIn">
                <div className="space-y-4">
                  <h4 className="font-serif text-2xl font-bold text-[#1c1b1b]">Industrial Ghee vs. GauAmrit Bilona Ghee</h4>
                  <div className="overflow-hidden rounded-xl border border-[#e1bfb2]/30">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="bg-[#fbf7f6] text-[#1c1b1b] border-b border-[#e1bfb2]/30">
                          <th className="p-3 font-semibold">Criteria</th>
                          <th className="p-3 font-semibold">Standard Cream Ghee</th>
                          <th className="p-3 font-semibold text-[#c74e00]">GauAmrit Vedic Bilona</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e1bfb2]/20 text-[#594137]">
                        <tr>
                          <td className="p-3 font-medium">Source Material</td>
                          <td className="p-3">Raw industrial cream</td>
                          <td className="p-3 font-bold text-[#9f3d00]">Cultured A2 cow milk yogurt</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">Processing Time</td>
                          <td className="p-3">2-4 Hours max</td>
                          <td className="p-3 font-bold text-[#9f3d00]">36-Hour continuous slow-prep</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">Nutrient Density</td>
                          <td className="p-3">Stale/Stripped in centrifuge</td>
                          <td className="p-3 font-bold text-[#9f3d00]">High, rich in enzymes &amp; vitamins</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-medium">Aromas &amp; Texture</td>
                          <td className="p-3">Plain or chemically enhanced</td>
                          <td className="p-3 font-bold text-[#9f3d00]">Golden yellow granules and real aroma</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-serif text-lg font-bold text-[#c74e00]">Traditional Firewood Churning</h4>
                  <p className="text-[#594137] text-xs leading-relaxed">
                    By making whole curd first (using natural night milk lactobacillus culture fermentation), and then churning the curd bi-directionally with a slow wooden churner, we split water-soluble and oil-soluble nutrients cleanly. 
                  </p>
                  <p className="text-[#594137] text-xs leading-relaxed">
                    This keeps both the butter fat and milk solids safe from scorching. Only wood fuels (such as cow-dung patties or mango firewood) are used under our clay heating pots, providing an incredible woody aroma that steel furnaces can never copy.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row gap-6 items-center justify-between pb-6 border-b border-[#f0eded]">
                  <div className="text-center sm:text-left space-y-1">
                    <h4 className="font-serif text-3xl font-bold text-[#1c1b1b]">{product.rating || 4.9} out of 5</h4>
                    <span className="text-xs text-[#594137] font-sans block">Based on {product.reviewsCount || 120} verified customer acquisitions.</span>
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-1 bg-[#fcf9f8] px-3 py-1.5 rounded-lg text-xs font-sans text-[#594137]">
                        <span>{star} ★</span>
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className={`h-full bg-[#fed255]`} style={{ width: star === 5 ? '85%' : star === 4 ? '12%' : '1%' }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Example detailed review items */}
                <div className="space-y-6 division-y divide-[#f0eded]">
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-3">
                      <span className="font-sans font-bold text-sm text-[#1c1b1b]">Rajesh K.</span>
                      <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-bold uppercase">✓ Verified Buyer</span>
                    </div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(n => <Star key={n} className="w-3.5 h-3.5 fill-[#fed255] text-[#fed255]" />)}
                    </div>
                    <p className="text-xs text-[#594137] italic">
                      "I have been ordering this ghee for over a year now. The granularity is so rich and authentic. It tastes premium on absolutely anything. Standard packing is highly protective."
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Suggestion block (You may also like) */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl font-bold text-[#1c1b1b] text-center md:text-left">Complementary Selections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="bg-white rounded-xl overflow-hidden border border-[#e1bfb2]/20 hover:border-[#fed255]/60 hover:shadow-md transition-all duration-300 p-4 flex gap-4 cursor-pointer group"
              >
                <div className="w-20 h-20 bg-[#fbf8f7] rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-1">
                  <img src={p.image} className="max-h-full max-w-full object-cover transition-transform group-hover:scale-105" alt={p.name} />
                </div>
                <div className="space-y-1 my-auto">
                  <h4 className="font-serif text-sm font-bold text-[#1c1b1b] group-hover:text-[#9f3d00] transition-colors leading-snug line-clamp-1">{p.name}</h4>
                  <p className="text-[11px] text-[#594137]">{p.size} Packaging</p>
                  <p className="font-serif text-sm font-bold text-[#9f3d00]">₹{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
