'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/header';
import Hero from '@/components/hero';
import ProductCategories from '@/components/product-categories';
import ServicesCatalog from '@/components/services-catalog';
import Cart from '@/components/cart';
import Footer from '@/components/footer';

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cartItems');
    if (saved) {
      setCartItems(JSON.parse(saved));
    }
    setIsMounted(true);
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems, isMounted]);

  const addToCart = (service: any) => {
    setCartItems([...cartItems, { ...service, id: Date.now() }]);
  };

  const removeFromCart = (itemId: number) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />
      {isCartOpen && (
        <Cart
          items={cartItems}
          onRemove={removeFromCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}
      <Hero />
      <ProductCategories />
      <ServicesCatalog onAddToCart={addToCart} />
      <Footer />
    </div>
  );
}
