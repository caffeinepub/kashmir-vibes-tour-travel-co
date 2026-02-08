import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import BrandMark from './BrandMark';
import { businessInfo } from '../../config/businessInfo';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Tour Packages', path: '/packages' },
  { label: 'Custom Planner', path: '/planner' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (path: string) => {
    setIsOpen(false);
    navigate({ to: path });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <BrandMark className="h-10 w-10" />
          <div className="hidden flex-col sm:flex">
            <span className="text-lg font-bold leading-tight text-kashmir-primary">Kashmir Vibes</span>
            <span className="text-xs text-muted-foreground">Tour & Travel Co</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-kashmir-primary focus-visible:text-kashmir-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              activeProps={{ className: 'text-kashmir-primary' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="default"
            size="sm"
            className="hidden bg-kashmir-primary hover:bg-kashmir-primary/90 md:inline-flex"
            onClick={() => navigate({ to: '/contact' })}
          >
            <Phone className="mr-2 h-4 w-4" />
            Enquire Now
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="flex flex-col gap-6 pt-6">
                <div className="flex items-center gap-3">
                  <BrandMark className="h-10 w-10" />
                  <div className="flex flex-col">
                    <span className="text-base font-bold leading-tight text-kashmir-primary">Kashmir Vibes</span>
                    <span className="text-xs text-muted-foreground">Tour & Travel Co</span>
                  </div>
                </div>
                <nav className="flex flex-col gap-3">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.path}>
                      <button
                        onClick={() => handleNavClick(link.path)}
                        className="rounded-md px-3 py-2 text-left text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-kashmir-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {link.label}
                      </button>
                    </SheetClose>
                  ))}
                </nav>
                <Button
                  variant="default"
                  className="w-full bg-kashmir-primary hover:bg-kashmir-primary/90"
                  onClick={() => {
                    setIsOpen(false);
                    navigate({ to: '/contact' });
                  }}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Enquire Now
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
