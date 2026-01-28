'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Flower, Truck, Droplets, Users } from 'lucide-react';

const CATEGORIES = [
  {
    id: 1,
    name: 'Full Funeral Services',
    description: 'Complete funeral arrangements and ceremonies',
    icon: Users,
    color: 'text-purple-600',
  },
  {
    id: 2,
    name: 'Cremation Services',
    description: 'Professional cremation with dignity',
    icon: Heart,
    color: 'text-red-600',
  },
  {
    id: 3,
    name: 'Burial Preparation',
    description: 'Grave preparation and Islamic rites',
    icon: Flower,
    color: 'text-green-600',
  },
  {
    id: 4,
    name: 'Transportation',
    description: 'Professional transport services',
    icon: Truck,
    color: 'text-blue-600',
  },
  {
    id: 5,
    name: 'Aftercare Services',
    description: 'Ongoing grave maintenance',
    icon: Droplets,
    color: 'text-cyan-600',
  },
];

export default function ProductCategories() {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="w-full py-12 sm:py-16 md:py-24 bg-secondary/30">
      <div className="container max-w-screen-2xl px-4 sm:px-6">
        <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-primary">Service Categories</h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Explore our comprehensive range of funeral and memorial services organized by category.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {CATEGORIES.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.id} className="flex flex-col h-full hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className={`${category.color} mb-3`}>
                    <IconComponent className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl text-primary line-clamp-2">{category.name}</CardTitle>
                  <CardDescription className="text-xs sm:text-sm line-clamp-2">{category.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col pt-0">
                  <Button
                    onClick={scrollToServices}
                    variant="outline"
                    className="w-full mt-auto text-sm sm:text-base h-10 sm:h-11 bg-transparent"
                  >
                    Explore
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
