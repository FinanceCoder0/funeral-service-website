'use client';

import React from "react"

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
}

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submittedTotal, setSubmittedTotal] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    deceasedName: '',
    serviceDate: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem('cartItems');
    if (saved) {
      setCartItems(JSON.parse(saved));
    }
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    if (!formData.deceasedName.trim()) newErrors.deceasedName = 'Deceased name is required';
    if (!formData.serviceDate) newErrors.serviceDate = 'Service date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      const currentTotal = cartItems.reduce((sum, item) => sum + item.price, 0);
      setSubmittedTotal(currentTotal);
      setSubmitted(true);
      localStorage.removeItem('cartItems');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header cartCount={0} onCartClick={() => {}} />
        <main className="flex-1 py-16 md:py-24">
          <div className="container max-w-screen-2xl">
            <div className="max-w-2xl mx-auto">
              <Card className="border-2 border-primary">
                <CardContent className="pt-12 text-center space-y-6">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Check className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  <h1 className="text-3xl font-serif text-primary">Order Submitted Successfully</h1>
                  <p className="text-lg text-muted-foreground">
                    Thank you for choosing Serenity Funeral Home. We have received your arrangement request for{' '}
                    <span className="font-semibold text-foreground">{formData.deceasedName}</span>.
                  </p>
                  <p className="text-muted-foreground">
                    A confirmation email has been sent to <span className="font-medium">{formData.email}</span>. Our
                    team will contact you shortly to finalize the details and answer any questions.
                  </p>
                  <div className="bg-secondary rounded-lg p-6 my-6 text-left">
                    <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>
                    <div className="space-y-2 mb-4">
                      {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span>{item.name}</span>
                            <span className="font-medium">PKR {item.price.toLocaleString()}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">No items in order (cleared after submission)</p>
                      )}
                    </div>
                    <div className="border-t pt-4 flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-primary">PKR {submittedTotal.toLocaleString()}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Confirmation #: <span className="font-mono">{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                  </p>
                  <Link href="/">
                    <Button className="bg-primary hover:opacity-90 text-primary-foreground">
                      Return to Home
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartItems.length} onCartClick={() => {}} />
      <main className="flex-1 py-8 md:py-16">
        <div className="container max-w-screen-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">Service Arrangement Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Contact Information */}
                    <div>
                      <h3 className="text-lg font-semibold text-primary mb-4">Your Information</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.firstName ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.firstName && (
                            <p className="text-sm text-destructive mt-1">{errors.firstName}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.lastName ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.lastName && (
                            <p className="text-sm text-destructive mt-1">{errors.lastName}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.email ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.email && (
                            <p className="text-sm text-destructive mt-1">{errors.email}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Phone *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.phone ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.phone && (
                            <p className="text-sm text-destructive mt-1">{errors.phone}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <h3 className="text-lg font-semibold text-primary mb-4">Address</h3>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Street Address *
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                            errors.address ? 'border-destructive' : 'border-border'
                          }`}
                        />
                        {errors.address && (
                          <p className="text-sm text-destructive mt-1">{errors.address}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            City *
                          </label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.city ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.city && (
                            <p className="text-sm text-destructive mt-1">{errors.city}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            State *
                          </label>
                          <input
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.state ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.state && (
                            <p className="text-sm text-destructive mt-1">{errors.state}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            ZIP Code *
                          </label>
                          <input
                            type="text"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.zipCode ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.zipCode && (
                            <p className="text-sm text-destructive mt-1">{errors.zipCode}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Service Details */}
                    <div>
                      <h3 className="text-lg font-semibold text-primary mb-4">Service Details</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Deceased Name *
                          </label>
                          <input
                            type="text"
                            name="deceasedName"
                            value={formData.deceasedName}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.deceasedName ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.deceasedName && (
                            <p className="text-sm text-destructive mt-1">{errors.deceasedName}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Preferred Service Date *
                          </label>
                          <input
                            type="date"
                            name="serviceDate"
                            value={formData.serviceDate}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                              errors.serviceDate ? 'border-destructive' : 'border-border'
                            }`}
                          />
                          {errors.serviceDate && (
                            <p className="text-sm text-destructive mt-1">{errors.serviceDate}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:opacity-90 text-primary-foreground py-6 text-lg"
                    >
                      Complete Arrangement
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cartItems.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">Your cart is empty</p>
                  ) : (
                    <>
                      <div className="space-y-3">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-foreground">{item.name}</span>
                            <span className="font-semibold text-primary">
                              PKR {item.price.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex justify-between">
                          <span className="font-semibold text-foreground">Subtotal</span>
                          <span className="font-bold text-primary text-lg">
                            PKR {total.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground pt-4 border-t">
                        Prices are estimates and subject to change based on final service selections.
                      </p>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
