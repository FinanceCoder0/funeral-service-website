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
    <div className="fixed inset-0 z-40 bg-black/50 flex items-end md:items-center justify-center">
      <div className="bg-background w-full md:w-96 h-[85vh] md:h-auto md:max-h-[90vh] rounded-t-lg md:rounded-lg shadow-lg flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-semibold text-primary">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {!isMounted ? (
            <p className="text-muted-foreground text-sm">Loading...</p>
          ) : items.length === 0 ? (
            <p className="text-muted-foreground text-center py-8 text-sm">Your cart is empty</p>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between p-3 sm:p-4 bg-secondary rounded-lg gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground text-sm sm:text-base truncate">{item.name}</h3>
                    <p className="text-base sm:text-lg font-semibold text-primary mt-1">
                      PKR {item.price.toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 sm:w-5 h-4 sm:h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-4 sm:p-6 space-y-3 sm:space-y-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-foreground font-medium text-sm sm:text-base">Subtotal</span>
              <span className="text-xl sm:text-2xl font-bold text-primary">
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
