import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { Testimonial } from '../../data/testimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full transition-shadow hover:shadow-md">
      <CardContent className="flex h-full flex-col gap-4 p-6">
        <div className="flex gap-1">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
          "{testimonial.review}"
        </p>
        <div className="border-t pt-4">
          <p className="font-semibold text-kashmir-primary">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.location}</p>
        </div>
      </CardContent>
    </Card>
  );
}
