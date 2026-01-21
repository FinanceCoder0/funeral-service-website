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
    <section id="services" className="w-full py-16 md:py-24">
      <div className="container max-w-screen-2xl">
        <div className="space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-primary">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Choose from our range of compassionate funeral and cremation services tailored to your needs and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <Card key={service.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl text-primary">{service.name}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="mb-4 flex-1">
                  <p className="text-3xl font-bold text-primary mb-4">PKR {service.price.toLocaleString()}</p>
                </div>
                <Button
                  onClick={() => setSelectedService(service)}
                  className="w-full bg-primary hover:opacity-90"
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
