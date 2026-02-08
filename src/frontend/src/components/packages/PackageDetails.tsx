import { Check } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { TourPackage } from '../../data/tourPackages';

interface PackageDetailsProps {
  package: TourPackage;
}

export default function PackageDetails({ package: pkg }: PackageDetailsProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="details">
        <AccordionTrigger className="text-left hover:text-kashmir-primary">
          View Full Details
        </AccordionTrigger>
        <AccordionContent className="space-y-4 pt-4">
          <div>
            <h4 className="mb-3 font-semibold text-kashmir-primary">Places Covered:</h4>
            <div className="flex flex-wrap gap-2">
              {pkg.places.map((place) => (
                <span
                  key={place}
                  className="rounded-full bg-kashmir-primary/10 px-3 py-1 text-sm text-kashmir-primary"
                >
                  {place}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-kashmir-primary">Inclusions:</h4>
            <ul className="space-y-2">
              {pkg.inclusions.map((inclusion, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                  <span>{inclusion}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-kashmir-primary">Highlights:</h4>
            <ul className="space-y-2">
              {pkg.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kashmir-primary" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
