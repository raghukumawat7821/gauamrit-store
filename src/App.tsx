/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ShopView from './components/ShopView';
import ProductDetailView from './components/ProductDetailView';
import CheckoutView from './components/CheckoutView';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { Product, CartItem, ViewState } from './types';
import { products } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[1]); // Default to 1L
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentView]);

  // Handle Add to Cart action
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  // Handle Update item quantities in Cartesian operations
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Handle Remove Cart entry
  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // Handle fully cleared cart state on transaction finalization
  const handleClearCart = () => {
    setCart([]);
  };

  // Safe handler to select product and open its details screen
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('DETAIL');
  };

  // Calculated count of items currently in cart
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#fcf9f8] flex flex-col justify-between selection:bg-[#fed255] selection:text-[#594137]">
      <div className="flex flex-col">
        {/* Universal Top Header */}
        <Header 
          currentView={currentView}
          onViewChange={setCurrentView}
          cartCount={cartCount}
          onCartToggle={() => setCartOpen(true)}
        />

        {/* View Switch Router */}
        <main className="flex-grow transition-all duration-300">
          {currentView === 'HOME' && (
            <HomeView 
              onViewChange={setCurrentView}
              onSelectProduct={handleSelectProduct}
            />
          )}

          {currentView === 'SHOP' && (
            <ShopView 
              onSelectProduct={handleSelectProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
            />
          )}

          {currentView === 'DETAIL' && selectedProduct && (
            <ProductDetailView 
              product={selectedProduct}
              onBack={() => setCurrentView('SHOP')}
              onAddToCart={handleAddToCart}
              onSelectProduct={handleSelectProduct}
              onViewChange={setCurrentView}
            />
          )}

          {currentView === 'CHECKOUT' && (
            <CheckoutView 
              cart={cart}
              onClearCart={handleClearCart}
              onViewChange={setCurrentView}
            />
          )}
        </main>
      </div>

      {/* Universal Bottom Footer */}
      <Footer onViewChange={setCurrentView} />

      {/* Shopping Cart Drawer Panel overlay */}
      <CartDrawer 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onViewChange={setCurrentView}
      />
    </div>
  );
}
