'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';
import ServiceDetailsModal from './service-details-modal';
import { SERVICES } from '@/lib/services-data';

interface ServicesCatalogProps {
  onAddToCart: (service: (typeof SERVICES)[0]) => void;
}

export default function ServicesCatalog({ onAddToCart }: ServicesCatalogProps) {
  const [selectedService, setSelectedService] = useState<(typeof SERVICES)[0] | null>(null);

  const handleAddToCart = (service: (typeof SERVICES)[0]) => {
    onAddToCart(service);
    setSelectedService(null);
  };

  return (
    <section id="services" className="w-full py-12 sm:py-16 md:py-24 bg-background">
      <div className="container max-w-screen-2xl px-4 sm:px-6">
        <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-primary">Our Services</h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Choose from our range of compassionate funeral and cremation services tailored to your needs and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((service) => (
            <Card key={service.id} className="flex flex-col h-full">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg sm:text-xl text-primary line-clamp-2">{service.name}</CardTitle>
                <CardDescription className="text-xs sm:text-sm line-clamp-2">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col pt-0">
                <div className="mb-4 flex-1">
                  <p className="text-2xl sm:text-3xl font-bold text-primary">PKR {service.price.toLocaleString()}</p>
                </div>
                <Button
                  onClick={() => setSelectedService(service)}
                  className="w-full bg-primary hover:opacity-90 text-sm sm:text-base h-10 sm:h-11"
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {selectedService && (
        <ServiceDetailsModal
          service={selectedService}
          onAddToCart={handleAddToCart}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}
