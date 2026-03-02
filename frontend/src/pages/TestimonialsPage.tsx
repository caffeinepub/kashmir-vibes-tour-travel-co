import { usePageMeta } from '../hooks/usePageMeta';
import { testimonials } from '../data/testimonials';
import TestimonialCard from '../components/testimonials/TestimonialCard';
import TrustBadges from '../components/site/TrustBadges';

export default function TestimonialsPage() {
  usePageMeta(
    'Testimonials',
    'Read what our happy customers say about their Kashmir tours with Kashmir Vibes. Real reviews from real travelers.'
  );

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-kashmir-primary/10 to-background py-20">
        <div className="container text-center">
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">What Our Guests Say</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Real experiences from travelers who explored Kashmir with us
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y border-border/40 bg-muted/30 py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-bold">Why Travelers Trust Us</h2>
          <TrustBadges />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Create Your Own Story?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join hundreds of happy travelers who discovered Kashmir with us
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/packages"
              className="inline-flex h-11 items-center justify-center rounded-md bg-kashmir-primary px-8 text-sm font-medium text-white transition-colors hover:bg-kashmir-primary/90"
            >
              Explore Packages
            </a>
            <a
              href="/planner"
              className="inline-flex h-11 items-center justify-center rounded-md border border-kashmir-primary px-8 text-sm font-medium text-kashmir-primary transition-colors hover:bg-kashmir-primary/10"
            >
              Plan Custom Tour
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
