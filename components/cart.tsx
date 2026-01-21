'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { X, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface CartItem {
  id: number;
  name: string;
  price: number;
}

interface CartProps {
  items: CartItem[];
  onRemove: (itemId: number) => void;
  onClose: () => void;
}

export default function Cart({ items, onRemove, onClose }: CartProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Save to localStorage
    localStorage.setItem('cartItems', JSON.stringify(items));
  }, [items]);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-end md:items-center justify-end md:justify-center">
      <div className="bg-background w-full md:w-96 h-[600px] md:h-auto md:max-h-[90vh] rounded-t-lg md:rounded-lg shadow-lg flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-primary">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!isMounted ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : items.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">Your cart is empty</p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between p-4 bg-secondary rounded-lg"
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{item.name}</h3>
                    <p className="text-lg font-semibold text-primary mt-1">
                      PKR {item.price.toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors ml-4"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-foreground font-medium">Subtotal</span>
              <span className="text-2xl font-bold text-primary">
                PKR {total.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              * Final pricing may vary based on additional selections during checkout
            </p>
            <Link
              href="/checkout"
              onClick={onClose}
              className="block"
            >
              <Button className="w-full bg-primary hover:opacity-90 text-primary-foreground">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
