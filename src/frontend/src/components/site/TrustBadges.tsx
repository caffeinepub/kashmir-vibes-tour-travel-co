import { Shield, Award, Clock, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';

const badges = [
  {
    icon: Shield,
    title: 'Local Expertise',
    description: 'Born and raised in Kashmir',
  },
  {
    icon: Award,
    title: 'Handpicked Stays',
    description: 'Quality verified accommodations',
  },
  {
    icon: Clock,
    title: 'Transparent Pricing',
    description: 'No hidden costs',
  },
  {
    icon: Heart,
    title: '24/7 Support',
    description: 'Always here to help',
  },
];

export default function TrustBadges() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {badges.map((badge) => (
        <Card key={badge.title} className="flex flex-col items-center gap-3 p-6 text-center transition-shadow hover:shadow-md">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-kashmir-primary/10">
            <badge.icon className="h-6 w-6 text-kashmir-primary" />
          </div>
          <h3 className="font-semibold">{badge.title}</h3>
          <p className="text-sm text-muted-foreground">{badge.description}</p>
        </Card>
      ))}
    </div>
  );
}
