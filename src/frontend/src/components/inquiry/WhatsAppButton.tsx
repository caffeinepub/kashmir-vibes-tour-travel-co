import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { businessInfo } from '../../config/businessInfo';

interface WhatsAppButtonProps {
  context?: string;
  className?: string;
}

export default function WhatsAppButton({ context = '', className = '' }: WhatsAppButtonProps) {
  const handleClick = () => {
    let message = `Hello Kashmir Vibes! I'm interested in planning a Kashmir tour.`;
    
    if (context) {
      message += `\n\n${context}`;
    }

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${encodedMessage}`, '_blank');
  };

  return (
    <Button
      onClick={handleClick}
      className={`bg-green-600 hover:bg-green-700 ${className}`}
      size="lg"
    >
      <MessageCircle className="mr-2 h-5 w-5" />
      Chat on WhatsApp
    </Button>
  );
}
