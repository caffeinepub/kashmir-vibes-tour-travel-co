import { useNavigate } from '@tanstack/react-router';
import { MapPin, Clock, IndianRupee } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { TourPackage } from '../../data/tourPackages';

interface PackageCardProps {
  package: TourPackage;
}

export default function PackageCard({ package: pkg }: PackageCardProps) {
  const navigate = useNavigate();

  const handleEnquire = () => {
    navigate({
      to: '/contact',
      search: {
        package: pkg.name,
        duration: pkg.duration,
        price: pkg.pricePerPerson.toString(),
      },
    });
  };

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:shadow-lg">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-kashmir-primary/20 to-kashmir-accent/20">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Badge className="mb-2 bg-kashmir-primary">{pkg.category}</Badge>
            <h3 className="text-lg font-semibold text-kashmir-primary">{pkg.name}</h3>
          </div>
        </div>
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-xl">{pkg.name}</CardTitle>
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{pkg.places.length} destinations</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <div>
          <h4 className="mb-2 text-sm font-semibold">Places Covered:</h4>
          <p className="text-sm text-muted-foreground">{pkg.places.join(', ')}</p>
        </div>
        <div>
          <h4 className="mb-2 text-sm font-semibold">Highlights:</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {pkg.highlights.slice(0, 3).map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-kashmir-primary" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t pt-4">
        <div className="flex items-baseline gap-1">
          <IndianRupee className="h-4 w-4 text-muted-foreground" />
          <span className="text-2xl font-bold text-kashmir-primary">{pkg.pricePerPerson.toLocaleString('en-IN')}</span>
          <span className="text-sm text-muted-foreground">/person</span>
        </div>
        <Button
          size="sm"
          className="bg-kashmir-primary hover:bg-kashmir-primary/90"
          onClick={handleEnquire}
        >
          Enquire Now
        </Button>
      </CardFooter>
    </Card>
  );
}
