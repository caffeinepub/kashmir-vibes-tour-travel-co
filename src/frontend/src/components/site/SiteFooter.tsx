import { Link } from '@tanstack/react-router';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { businessInfo } from '../../config/businessInfo';

export default function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-kashmir-primary">Kashmir Vibes</h3>
            <p className="text-sm text-muted-foreground">
              Your trusted partner for unforgettable Kashmir experiences. We specialize in creating personalized tours
              that showcase the beauty and culture of Kashmir.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/about" className="text-sm text-muted-foreground hover:text-kashmir-primary">
                About Us
              </Link>
              <Link to="/packages" className="text-sm text-muted-foreground hover:text-kashmir-primary">
                Tour Packages
              </Link>
              <Link to="/planner" className="text-sm text-muted-foreground hover:text-kashmir-primary">
                Custom Planner
              </Link>
              <Link to="/testimonials" className="text-sm text-muted-foreground hover:text-kashmir-primary">
                Testimonials
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${businessInfo.email}`}
                className="flex items-start gap-2 text-muted-foreground hover:text-kashmir-primary"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="break-all">{businessInfo.email}</span>
              </a>
              <a
                href={`tel:${businessInfo.phone1}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-kashmir-primary"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{businessInfo.phone1}</span>
              </a>
              <a
                href={`tel:${businessInfo.phone2}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-kashmir-primary"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{businessInfo.phone2}</span>
              </a>
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="text-xs">{businessInfo.address}</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href={businessInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-kashmir-primary hover:text-white"
                aria-label="Facebook"
              >
                <SiFacebook className="h-4 w-4" />
              </a>
              <a
                href={businessInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-kashmir-primary hover:text-white"
                aria-label="Instagram"
              >
                <SiInstagram className="h-4 w-4" />
              </a>
              <a
                href={businessInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-kashmir-primary hover:text-white"
                aria-label="Twitter"
              >
                <SiX className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © 2026. Built with <Heart className="inline h-4 w-4 text-red-500" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-kashmir-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
