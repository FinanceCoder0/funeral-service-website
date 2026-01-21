'use client';

import { Button } from '@/components/ui/button';
import { X, Check } from 'lucide-react';
import Image from 'next/image';

interface ServiceDetailsModalProps {
  service: {
    id: number;
    name: string;
    price: number;
    description: string;
    details: string;
    features: string[];
    image?: string;
  };
  onAddToCart: (service: any) => void;
  onClose: () => void;
}

export default function ServiceDetailsModal({
  service,
  onAddToCart,
  onClose,
}: ServiceDetailsModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between p-6 border-b bg-background">
          <h2 className="text-2xl font-serif text-primary">{service.name}</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {service.image && (
            <div className="relative w-full h-64 rounded-lg overflow-hidden">
              <Image
                src={service.image || "/placeholder.svg"}
                alt={service.name}
                fill
                className="object-cover"
              />
            </div>
          )}

          <div>
            <p className="text-muted-foreground mb-4">{service.details}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">What's Included</h3>
            <ul className="space-y-3">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t pt-6">
            <p className="text-sm text-muted-foreground mb-4">
              Price includes all standard services and arrangements
            </p>
            <div className="flex items-baseline justify-between mb-6">
              <span className="text-lg font-semibold text-foreground">Total Price</span>
              <span className="text-4xl font-bold text-primary">
                PKR {service.price.toLocaleString()}
              </span>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => onAddToCart(service)}
                className="flex-1 bg-primary hover:opacity-90 text-primary-foreground"
              >
                Add to Cart
              </Button>
              <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
