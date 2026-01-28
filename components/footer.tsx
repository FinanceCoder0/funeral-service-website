import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-secondary border-t">
      <div className="container max-w-screen-2xl py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-6 h-6 bg-primary rounded-full flex-shrink-0" />
              <span className="text-base sm:text-lg font-semibold text-primary">Serenity</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Compassionate funeral and cremation services dedicated to honoring your loved ones.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Services</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Traditional Funerals
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Cremation Services
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Memorial Services
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Pre-planning
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Company</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Contact</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li>
                <a href="tel:03162376273" className="hover:text-primary transition-colors">
                  03162376273
                </a>
              </li>
              <li>
                <a href="mailto:syedhasan.s3234@gmail.com" className="hover:text-primary transition-colors">
                  syedhasan.s3234@gmail.com
                </a>
              </li>
              <li className="pt-2">
                <span className="text-foreground font-medium">Available 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between text-xs sm:text-sm text-muted-foreground">
          <p>&copy; 2024 Serenity Funeral Home. All rights reserved.</p>
          <div className="flex gap-4 sm:gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
