import { useNavigate } from '@tanstack/react-router';
import { ArrowRight, Mountain, Users, Shield, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import PrimaryCtas from '../components/site/PrimaryCtas';
import TrustBadges from '../components/site/TrustBadges';
import { usePageMeta } from '../hooks/usePageMeta';
import { tourPackages } from '../data/tourPackages';
import PackageCard from '../components/packages/PackageCard';

export default function HomePage() {
  usePageMeta(
    'Home',
    'Discover the beauty of Kashmir with Kashmir Vibes Tour & Travel Co. Customized tour packages, expert local guides, and unforgettable experiences await you.'
  );

  const navigate = useNavigate();
  const featuredPackages = tourPackages.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] overflow-hidden bg-gradient-to-br from-kashmir-primary/10 via-kashmir-accent/5 to-background">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/generated/kashmir-hero.dim_1600x900.png"
            alt="Kashmir mountains and lakes"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container relative z-10 flex min-h-[600px] flex-col items-center justify-center py-16 text-center">
          <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Experience the Magic of{' '}
            <span className="text-kashmir-primary">Kashmir</span>
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Your trusted partner for unforgettable Kashmir tours. Handcrafted itineraries, local expertise, and
            memories that last a lifetime.
          </p>
          <PrimaryCtas />
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y border-border/40 bg-muted/30 py-16">
        <div className="container">
          <TrustBadges />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Why Choose Kashmir Vibes?</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              We're not just a travel agency – we're your local friends in Kashmir
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Mountain,
                title: 'Local Expertise',
                description: 'Born and raised in Kashmir, we know every hidden gem and scenic spot.',
              },
              {
                icon: Users,
                title: 'Personalized Service',
                description: 'Every tour is customized to match your preferences and budget.',
              },
              {
                icon: Shield,
                title: 'Safe & Reliable',
                description: 'Your safety and comfort are our top priorities throughout the journey.',
              },
              {
                icon: Award,
                title: 'Best Value',
                description: 'Transparent pricing with no hidden costs. Quality experiences at fair prices.',
              },
            ].map((feature) => (
              <Card key={feature.title} className="text-center transition-shadow hover:shadow-lg">
                <CardContent className="flex flex-col items-center gap-4 p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-kashmir-primary/10">
                    <feature.icon className="h-8 w-8 text-kashmir-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="bg-muted/30 py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Featured Tour Packages</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Handpicked packages designed for unforgettable Kashmir experiences
            </p>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} package={pkg} />
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-kashmir-primary text-kashmir-primary hover:bg-kashmir-primary/10"
              onClick={() => navigate({ to: '/packages' })}
            >
              View All Packages
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <Card className="overflow-hidden border-kashmir-primary/20 bg-gradient-to-br from-kashmir-primary/5 to-kashmir-accent/5">
            <CardContent className="p-12 text-center">
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Ready to Explore Kashmir?</h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Let us create a personalized itinerary just for you
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-kashmir-primary hover:bg-kashmir-primary/90"
                  onClick={() => navigate({ to: '/planner' })}
                >
                  Plan Your Custom Tour
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate({ to: '/contact' })}
                >
                  Contact Us
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
