/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Truck, Check, QrCode, UploadCloud, Copy, Ticket, AlertCircle, ShoppingCart } from 'lucide-react';
import { CartItem, Product, ViewState } from '../types';

interface CheckoutViewProps {
  cart: CartItem[];
  onClearCart: () => void;
  onViewChange: (view: ViewState) => void;
}

export default function CheckoutView({ cart, onClearCart, onViewChange }: CheckoutViewProps) {
  // Step tracker: 'FORM' | 'UPI' | 'SUCCESS'
  const [checkoutStep, setCheckoutStep] = useState<'FORM' | 'UPI' | 'SUCCESS'>('FORM');

  // Input states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Delhi');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Promo code
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');

  // Payment simulated screenshots
  const [screenshotUploaded, setScreenshotUploaded] = useState(false);
  const [screenshotName, setScreenshotName] = useState('');
  const [orderId, setOrderId] = useState('');

  // Calculate pricing
  const subtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const shippingFee = subtotal > 1000 ? 0 : 99; // Free above ₹1000
  const promoDiscount = Math.round(subtotal * (discountPercent / 100));
  const finalTotal = subtotal - promoDiscount + shippingFee;

  // Promo apply action
  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === 'VEDIC10') {
      setDiscountPercent(10);
      setAppliedPromo('VEDIC10');
      setPromoError('');
    } else if (code === 'BAMPURE') {
      setDiscountPercent(15);
      setAppliedPromo('BAMPURE');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try VEDIC10 or BAMPURE');
      setDiscountPercent(0);
      setAppliedPromo('');
    }
  };

  // Submit form to proceed to payment QR
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone && address && pincode && city) {
      setCheckoutStep('UPI');
    }
  };

  // Finalize order
  const handleConfirmPayment = () => {
    // Generate a random Order ID
    const generatedId = 'GA-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setCheckoutStep('SUCCESS');
    onClearCart();
  };

  // Mock screenshot change
  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setScreenshotName(e.target.files[0].name);
      setScreenshotUploaded(true);
    }
  };

  if (cart.length === 0 && checkoutStep !== 'SUCCESS') {
    return (
      <div className="bg-[#fcf9f8] min-h-screen py-20 px-6 text-center space-y-4">
        <ShoppingCart className="w-16 h-16 text-[#9f3d00]/50 mx-auto" />
        <h2 className="font-serif text-2xl font-bold text-[#1c1b1b]">Your Basket is Empty</h2>
        <p className="text-[#594137] text-sm max-w-sm mx-auto">Please add traditional A2 cow ghee and bundles to your basket prior to checkout steps.</p>
        <button 
          id="checkout-shop-btn"
          onClick={() => onViewChange('SHOP')}
          className="bg-[#9f3d00] text-white px-6 py-3 rounded-lg font-sans text-xs font-bold uppercase tracking-widest cursor-pointer"
        >
          Explore Shop
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#fcf9f8] min-h-screen py-12">
      <div className="px-4 md:px-16 max-w-7xl mx-auto">
        
        {/* Step progress heading */}
        {checkoutStep !== 'SUCCESS' && (
          <div className="flex items-center justify-center gap-6 mb-12">
            <div className="flex items-center gap-2">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-sans font-bold text-xs ${
                checkoutStep === 'FORM' ? 'bg-[#9f3d00] text-white' : 'bg-[#e1bfb2]/30 text-[#9f3d00]'
              }`}>1</span>
              <span className="font-sans text-xs font-bold tracking-wider uppercase text-[#594137]">Shipping</span>
            </div>
            <div className="h-[2px] bg-[#e1bfb2]/30 w-16"></div>
            <div className="flex items-center gap-2">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-sans font-bold text-xs ${
                checkoutStep === 'UPI' ? 'bg-[#9f3d00] text-white' : 'bg-[#e1bfb2]/30 text-[#594137]'
              }`}>2</span>
              <span className="font-sans text-xs font-bold tracking-wider uppercase text-[#594137]">Payment</span>
            </div>
          </div>
        )}

        {/* STEP 1: Billing & Shipping Information */}
        {checkoutStep === 'FORM' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <form onSubmit={handleFormSubmit} className="lg:col-span-7 bg-white p-8 rounded-2xl border border-[#e1bfb2]/30 space-y-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#1c1b1b]">Secure Parcel Delivery</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-sans font-bold text-[#594137] uppercase">Full Name *</label>
                  <input 
                    id="checkout-name-input"
                    type="text" 
                    required
                    placeholder="e.g. Priyesh Govind" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#8d7165]/40 focus:border-[#9f3d00] text-sm text-[#1c1b1b] outline-none bg-[#fcf9f8]"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-sans font-bold text-[#594137] uppercase">WhatsApp Contact *</label>
                  <input 
                    id="checkout-phone-input"
                    type="tel" 
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="e.g. 9876543210" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#8d7165]/40 focus:border-[#9f3d00] text-sm text-[#1c1b1b] outline-none bg-[#fcf9f8]"
                  />
                  <span className="text-[10px] text-[#594137] block">We will send real-time dispatch alerts to this WhatsApp number.</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-sans font-bold text-[#594137] uppercase">Delivery Address *</label>
                <textarea 
                  id="checkout-address-input"
                  required
                  rows={3}
                  placeholder="Street name, house/flat/pack number, landmark, locality details" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#8d7165]/40 focus:border-[#9f3d00] text-sm text-[#1c1b1b] outline-none bg-[#fcf9f8] resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-sans font-bold text-[#594137] uppercase">Pincode *</label>
                  <input 
                    id="checkout-pincode-input"
                    type="text" 
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="6 Digits" 
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#8d7165]/40 focus:border-[#9f3d00] text-sm text-[#1c1b1b] outline-none bg-[#fcf9f8]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-sans font-bold text-[#594137] uppercase">City/Town *</label>
                  <input 
                    id="checkout-city-input"
                    type="text" 
                    required
                    placeholder="e.g. New Delhi" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#8d7165]/40 focus:border-[#9f3d00] text-sm text-[#1c1b1b] outline-none bg-[#fcf9f8]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-sans font-bold text-[#594137] uppercase">State *</label>
                  <select
                    id="checkout-state-select"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-[#8d7165]/40 focus:border-[#9f3d00] text-sm text-[#1c1b1b] outline-none bg-white font-sans cursor-pointer"
                  >
                    <option value="Delhi">Delhi</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Rajasthan">Rajasthan</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-sans font-bold text-[#594137] uppercase">Special Dispatch Note</label>
                <input 
                  id="checkout-notes-input"
                  type="text" 
                  placeholder="e.g. Leave with security guard, knock loudly, etc." 
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[#8d7165]/40 focus:border-[#9f3d00] text-sm text-[#1c1b1b] outline-none bg-[#fcf9f8]"
                />
              </div>

              <button 
                id="submit-shipping-btn"
                type="submit"
                className="w-full bg-[#9f3d00] hover:bg-[#c74e00] text-white py-4 rounded-xl font-sans text-sm font-bold tracking-widest uppercase shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                Proceed to Payment <QrCode className="w-4 h-4" />
              </button>
            </form>

            {/* Sidebar Pricing Summary Column */}
            <div className="lg:col-span-5 bg-[#ffeec7]/10 p-6 rounded-2xl border border-[#e1bfb2]/30 space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#1c1b1b]">Order Summary</h3>
              
              <div className="divide-y divide-[#e1bfb2]/20 max-h-[220px] overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={item.product.id} className="py-3 flex justify-between gap-4">
                    <div className="space-y-0.5">
                      <span className="font-serif text-xs font-bold text-[#1c1b1b] block">{item.product.name}</span>
                      <span className="text-[10px] text-[#594137] font-sans">Qty: {item.quantity} × ₹{item.product.price}</span>
                    </div>
                    <span className="font-serif text-sm font-bold text-[#9f3d00] text-right shrink-0">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Promo Code box */}
              <div className="pt-4 border-t border-[#e1bfb2]/20 space-y-2">
                <label className="text-[10px] font-sans font-bold text-[#594137] uppercase tracking-wider block">Have a Coupon Code?</label>
                <div className="flex gap-2">
                  <input 
                    id="promo-code-input"
                    type="text"
                    placeholder="e.g. VEDIC10"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-grow px-3 py-2 rounded-lg border border-[#8d7165]/30 focus:border-[#9f3d00] font-sans text-xs outline-none bg-white text-[#1c1b1b]"
                  />
                  <button
                    id="apply-promo-btn"
                    type="button"
                    onClick={handleApplyPromo}
                    className="bg-[#ffeec7] hover:bg-[#fed255] text-[#9f3d00] px-4 py-2 rounded-lg font-sans text-xs font-bold transition-all whitespace-nowrap cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-[10px] text-red-600 font-sans flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {promoError}</p>
                )}
                {appliedPromo && (
                  <p className="text-[10px] text-emerald-700 font-sans font-semibold flex items-center gap-1">✓ Coupon code {appliedPromo} applied successfully ({discountPercent}% discount)</p>
                )}
              </div>

              {/* Calculations board */}
              <div className="space-y-3 pt-4 border-t border-[#e1bfb2]/20">
                <div className="flex justify-between text-xs text-[#594137] font-sans">
                  <span>Basket Subtotal</span>
                  <span className="font-serif">₹{subtotal}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-xs text-emerald-700 font-sans font-medium">
                    <span>Vedic Coupon Discount</span>
                    <span className="font-serif">-₹{promoDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#594137] font-sans">
                  <span>Insured Express Cargo Shipping</span>
                  <span className="font-serif">{shippingFee === 0 ? <span className="text-emerald-700 font-semibold">FREE</span> : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#1c1b1b] font-serif pt-2 border-t border-[#e1bfb2]/30">
                  <span>Grand Estimated Total</span>
                  <span className="text-[#9f3d00] text-lg">₹{finalTotal}</span>
                </div>
              </div>

              {/* Safety banner */}
              <div className="p-4 rounded-xl bg-white border border-[#e1bfb2]/20 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[10.5px] font-sans font-bold text-[#1c1b1b] block">GauAmrit Safety Pledge</span>
                  <p className="text-[10px] text-[#594137] leading-tight">Your order is backed by automated refund validation rules. We process refunds instantly if quality specifications differ.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: UPI OR Code Overlay and screenshot proof upload */}
        {checkoutStep === 'UPI' && (
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-[#e1bfb2]/30 space-y-8 shadow-md text-center">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#1c1b1b]">Express UPI Scanner Payment</h2>
              <p className="text-xs text-[#594137] max-w-md mx-auto">
                Scan the standard UPI QR code below using any bank application (GPay, PhonePe, Paytm, BHIM) to execute secure payment of <span className="font-serif font-bold text-[#9f3d00]">₹{finalTotal}</span>.
              </p>
            </div>

            {/* Simulated QR Code card */}
            <div className="bg-[#fcf9f8] p-6 rounded-2xl border border-[#e1bfb2]/30 max-w-sm mx-auto space-y-4 shadow-inner">
              <div className="bg-white p-4 rounded-xl aspect-square flex items-center justify-center border border-[#e1bfb2]/20 mx-auto w-48 shadow-sm">
                <img 
                  id="checkout-upi-qr"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYF_kGZgK6i2PqVp9WkZf-KxOqg5s5_8xL4I9I0J0O2N0W2H2G2F2E2D2B" 
                  alt="UPI Payment QR Code" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fail gracefully with built-in placeholder
                    (e.target as HTMLImageElement).src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=gauamrit@ybl%26am=' + finalTotal + '%26pn=GauAmrit%26cu=INR';
                  }}
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-[#594137] font-sans block uppercase font-bold tracking-wider">UPI Address</span>
                <div className="bg-white px-3 py-1.5 rounded border border-[#e1bfb2]/20 inline-flex items-center gap-2 text-xs font-mono font-medium text-[#c74e00]">
                  gauamrit@ybl <Copy className="w-3.5 h-3.5 text-[#594137] cursor-pointer hover:text-[#9f3d00]" />
                </div>
              </div>
            </div>

            {/* Instruction workflow */}
            <div className="pb-4 border-b border-[#f0eded]">
              <h4 className="font-serif text-sm font-bold text-[#1c1b1b]">Quick Verification Steps:</h4>
              <ol className="text-left text-xs text-[#594137] space-y-2 max-w-md mx-auto mt-3 list-decimal pl-4">
                <li>Execute secure payment of <span className="font-serif font-bold text-[#9f3d00]">₹{finalTotal}</span> through QR scan.</li>
                <li>Take a screenshot of the completed payment receipt.</li>
                <li>Upload the screen grab below using the proof box. Our automated verification engine maps transaction parameters under 10 seconds.</li>
              </ol>
            </div>

            {/* Interactive screenshot drag / upload prove box */}
            <div className="space-y-4">
              <label className="text-xs font-sans font-bold text-[#594137] uppercase block text-left max-w-md mx-auto">Upload Screenshot Proof *</label>
              
              <div className="border-2 border-dashed border-[#8d7165]/40 hover:border-[#9f3d00] rounded-xl p-6 bg-[#fcf9f8] transition-colors relative cursor-pointer max-w-md mx-auto group">
                <input 
                  id="screenshot-file-input"
                  type="file" 
                  accept="image/*"
                  onChange={handleScreenshotChange}
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                />
                
                {screenshotUploaded ? (
                  <div className="space-y-2 text-[#276929]">
                    <Check className="w-10 h-10 mx-auto" />
                    <span className="text-xs font-sans font-bold block">Document Uploaded Successfully</span>
                    <span className="text-[10px] text-[#594137] font-mono block max-w-[200px] mx-auto truncate">{screenshotName}</span>
                  </div>
                ) : (
                  <div className="space-y-2 text-[#594137] text-center">
                    <UploadCloud className="w-10 h-10 mx-auto text-[#9f3d00] group-hover:scale-105 transition-transform" />
                    <span className="text-xs font-sans font-bold block">Choose file or drag and drop here</span>
                    <span className="text-[10px] text-[#594137]/60 block">PNG, JPG, JPEG up to 5MB size limit</span>
                  </div>
                )}
              </div>
            </div>

            {/* Core Action triggers */}
            <div className="flex gap-4 max-w-md mx-auto pt-4">
              <button
                id="back-to-shipping-btn"
                onClick={() => setCheckoutStep('FORM')}
                className="w-1/3 border border-[#8d7165]/50 hover:bg-gray-50 text-[#594137] py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Go Back
              </button>
              
              <button
                id="confirm-payment-btn"
                disabled={!screenshotUploaded}
                onClick={handleConfirmPayment}
                className={`w-2/3 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow ${
                  screenshotUploaded 
                    ? 'bg-[#276929] hover:bg-[#1f5421] text-white' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Verify &amp; Finalize Order <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Order Completed/Success page */}
        {checkoutStep === 'SUCCESS' && (
          <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl border border-[#e1bfb2]/30 space-y-8 shadow-md text-center animate-fadeIn">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
              <Check className="w-10 h-10 text-emerald-600" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-[#9f3d00] font-sans uppercase font-extrabold tracking-widest block">Hari Om! Order Placed Successfully</span>
              <h2 className="font-serif text-3xl font-bold text-[#1c1b1b]">Thank You, {name || 'Patron'}!</h2>
              <p className="text-xs text-[#594137] max-w-sm mx-auto">
                We have received your A2 Bilona Ghee request and verified the transaction credentials with our bank node.
              </p>
            </div>

            {/* Booking Details Invoice voucher */}
            <div className="bg-[#fcf9f8] p-6 rounded-2xl border border-[#e1bfb2]/30 max-w-md mx-auto text-left space-y-3 shadow-inner">
              <div className="flex justify-between border-b border-[#e1bfb2]/20 pb-3">
                <span className="text-xs text-[#594137]">Transaction Order ID</span>
                <span className="font-mono text-xs font-bold text-[#9f3d00]">{orderId}</span>
              </div>
              <div className="flex justify-between border-b border-[#e1bfb2]/20 pb-0.5">
                <span className="text-xs text-[#594137]">Customer Phone</span>
                <span className="font-sans text-xs text-[#1c1b1b]">{phone}</span>
              </div>
              <div className="flex justify-between border-b border-[#e1bfb2]/20 pb-0.5">
                <span className="text-xs text-[#594137]">Transit Destination</span>
                <span className="font-sans text-xs text-[#1c1b1b] truncate max-w-[200px]">{address}, {city}</span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-xs text-[#594137] font-bold">Paid Amount</span>
                <span className="font-serif text-base font-bold text-emerald-800">₹{finalTotal} (UPI Verified)</span>
              </div>
            </div>

            {/* Delivery Estimations timeline */}
            <div className="p-4 rounded-xl border border-dashed border-[#e1bfb2]/50 max-w-md mx-auto flex items-start gap-3 bg-[#ffeec7]/10 text-left">
              <Truck className="w-5 h-5 text-[#9f3d00] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-sans font-bold text-[#1c1b1b]">Estimated Parcel Delivery</span>
                <p className="text-[11px] text-[#594137] leading-relaxed">
                  Your premium parcel will resolve within <span className="font-bold">3 to 5 business days</span>. We will share live GPS-enabled tracker links directly to your registered WhatsApp contact upon courier handover.
                </p>
              </div>
            </div>

            <button
              id="success-home-btn"
              onClick={() => onViewChange('HOME')}
              className="bg-[#9f3d00] hover:bg-[#c74e00] text-white px-8 py-3.5 rounded-lg font-sans text-xs font-bold uppercase tracking-widest cursor-pointer transition-all shadow"
            >
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
