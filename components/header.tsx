'use client';

import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X } from 'lucide-react';
import Image from 'next/image';
import ThemeToggle from './theme-toggle';
import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2 min-w-0">
          <Image
            src="/serenity-logo.svg"
            alt="Serenity Funeral Home Logo"
            width={32}
            height={32}
            className="flex-shrink-0 w-8 h-8"
          />
          <span className="text-lg sm:text-xl font-semibold text-primary truncate">Serenity</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#services"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Services
          </a>
          <a
            href="#categories"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Product Categories
          </a>
          <a
            href="/contact"
            className="text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={onCartClick}
            className="relative h-10 w-10"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-10 w-10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container max-w-screen-2xl flex flex-col gap-0 px-4 sm:px-6 py-4">
            <a
              href="#services"
              onClick={closeMobileMenu}
              className="py-3 px-2 text-foreground hover:text-primary transition-colors rounded-md hover:bg-secondary/50"
            >
              Services
            </a>
            <a
              href="#categories"
              onClick={closeMobileMenu}
              className="py-3 px-2 text-foreground hover:text-primary transition-colors rounded-md hover:bg-secondary/50"
            >
              Product Categories
            </a>
            <a
              href="/contact"
              onClick={closeMobileMenu}
              className="py-3 px-2 text-foreground hover:text-primary transition-colors rounded-md hover:bg-secondary/50"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
