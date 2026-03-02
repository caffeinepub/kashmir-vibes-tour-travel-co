import { useNavigate } from '@tanstack/react-router';
import { Compass, Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { businessInfo } from '../../config/businessInfo';

export default function PrimaryCtas() {
  const navigate = useNavigate();

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello Kashmir Vibes! I'm interested in planning a Kashmir tour. Can you help me?`
    );
    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button
        size="lg"
        className="bg-kashmir-primary hover:bg-kashmir-primary/90"
        onClick={() => navigate({ to: '/packages' })}
      >
        <Compass className="mr-2 h-5 w-5" />
        Explore Packages
      </Button>
      <Button
        size="lg"
        variant="outline"
        className="border-kashmir-primary text-kashmir-primary hover:bg-kashmir-primary/10"
        onClick={() => navigate({ to: '/planner' })}
      >
        <Calendar className="mr-2 h-5 w-5" />
        Plan Your Trip
      </Button>
      <Button
        size="lg"
        variant="secondary"
        onClick={handleWhatsApp}
      >
        <MessageCircle className="mr-2 h-5 w-5" />
        WhatsApp Us
      </Button>
    </div>
  );
}
