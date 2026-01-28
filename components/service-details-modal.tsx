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
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-background rounded-t-lg sm:rounded-lg max-w-2xl w-full sm:max-h-[90vh] max-h-[95vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between p-4 sm:p-6 border-b bg-background">
          <h2 className="text-xl sm:text-2xl font-serif text-primary pr-4 truncate">{service.name}</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
          >
            <X className="w-5 sm:w-6 h-5 sm:h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {service.image && (
            <div className="relative w-full h-48 sm:h-64 rounded-lg overflow-hidden -mx-4 sm:mx-0 px-4 sm:px-0">
              <Image
                src={service.image || "/placeholder.svg"}
                alt={service.name}
                fill
                className="object-cover"
              />
            </div>
          )}

          <div>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">{service.details}</p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold text-primary mb-3 sm:mb-4">What's Included</h3>
            <ul className="space-y-2 sm:space-y-3">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-4 sm:w-5 h-4 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t pt-4 sm:pt-6">
            <p className="text-xs sm:text-sm text-muted-foreground mb-4">
              Price includes all standard services and arrangements
            </p>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-6 gap-2">
              <span className="text-sm sm:text-lg font-semibold text-foreground">Total Price</span>
              <span className="text-3xl sm:text-4xl font-bold text-primary">
                PKR {service.price.toLocaleString()}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => onAddToCart(service)}
                className="flex-1 bg-primary hover:opacity-90 text-primary-foreground h-10 sm:h-11 text-sm sm:text-base"
              >
                Add to Cart
              </Button>
              <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent h-10 sm:h-11 text-sm sm:text-base">
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
