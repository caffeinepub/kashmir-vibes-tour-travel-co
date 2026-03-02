import { Mountain, Heart, Users, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AboutPage() {
  usePageMeta(
    'About Us',
    'Learn about Kashmir Vibes Tour & Travel Co - your trusted local experts for authentic Kashmir experiences.'
  );

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-kashmir-primary/10 to-background py-20">
        <div className="container text-center">
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">About Kashmir Vibes</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Your trusted local partner for authentic Kashmir experiences
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <h2 className="mb-6 text-3xl font-bold">Our Story</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Kashmir Vibes Tour & Travel Co was born from a deep love for our homeland and a passion for sharing its
              beauty with the world. Based in Qazigund, we are locals who have grown up surrounded by the majestic
              mountains, pristine lakes, and rich culture of Kashmir.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We understand that travel is not just about visiting places – it's about creating memories, experiencing
              cultures, and connecting with people. That's why we go beyond standard tour packages to offer
              personalized experiences that reflect the true spirit of Kashmir.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-muted/30 py-20">
        <div className="container">
          <h2 className="mb-12 text-center text-3xl font-bold">What Drives Us</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Mountain,
                title: 'Local Expertise',
                description:
                  'Born and raised in Kashmir, we know every trail, every view, and every story that makes this place special.',
              },
              {
                icon: Heart,
                title: 'Passion for Service',
                description:
                  'We treat every guest like family, ensuring your comfort, safety, and satisfaction throughout your journey.',
              },
              {
                icon: Users,
                title: 'Personalized Approach',
                description:
                  'No two travelers are alike. We customize every itinerary to match your interests, pace, and budget.',
              },
              {
                icon: Award,
                title: 'Quality & Trust',
                description:
                  'Transparent pricing, handpicked accommodations, and reliable service – we never compromise on quality.',
              },
            ].map((value) => (
              <Card key={value.title} className="text-center transition-shadow hover:shadow-lg">
                <CardContent className="flex flex-col items-center gap-4 p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-kashmir-primary/10">
                    <value.icon className="h-8 w-8 text-kashmir-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Why Choose Kashmir Vibes?</h2>
            <div className="space-y-6">
              {[
                {
                  title: 'Authentic Local Experience',
                  description:
                    'We take you beyond tourist spots to experience the real Kashmir – hidden valleys, local markets, traditional homes, and authentic Kashmiri cuisine.',
                },
                {
                  title: 'Safety First',
                  description:
                    'Your safety is our priority. We work with trusted partners, maintain well-serviced vehicles, and stay updated on local conditions.',
                },
                {
                  title: 'Transparent Pricing',
                  description:
                    'No hidden costs, no surprises. What you see is what you pay. We believe in honest, upfront pricing.',
                },
                {
                  title: '24/7 Support',
                  description:
                    'From the moment you book until you return home, we are available round the clock to assist you with anything you need.',
                },
                {
                  title: 'Flexible Itineraries',
                  description:
                    'Want to spend an extra day in Gulmarg? Interested in a sunrise Shikara ride? We adapt to your preferences on the go.',
                },
              ].map((item) => (
                <Card key={item.title} className="transition-shadow hover:shadow-md">
                  <CardContent className="p-6">
                    <h3 className="mb-2 text-lg font-semibold text-kashmir-primary">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-br from-kashmir-primary/10 to-background py-16">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold">Let's Create Your Kashmir Story</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Get in touch with us to start planning your dream Kashmir vacation
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-md bg-kashmir-primary px-8 text-sm font-medium text-white transition-colors hover:bg-kashmir-primary/90"
            >
              Contact Us
            </a>
            <a
              href="/packages"
              className="inline-flex h-11 items-center justify-center rounded-md border border-kashmir-primary px-8 text-sm font-medium text-kashmir-primary transition-colors hover:bg-kashmir-primary/10"
            >
              View Packages
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
