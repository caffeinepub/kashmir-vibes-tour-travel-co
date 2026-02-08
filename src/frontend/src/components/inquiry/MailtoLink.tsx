import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { businessInfo } from '../../config/businessInfo';

interface MailtoLinkProps {
  context?: string;
  className?: string;
}

export default function MailtoLink({ context = '', className = '' }: MailtoLinkProps) {
  const handleClick = () => {
    const subject = encodeURIComponent('Kashmir Tour Inquiry');
    let body = `Hello Kashmir Vibes,\n\nI'm interested in planning a Kashmir tour.\n\n`;
    
    if (context) {
      body += `${context}\n\n`;
    }
    
    body += `Please get back to me with more details.\n\nThank you!`;
    
    window.location.href = `mailto:${businessInfo.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Button
      onClick={handleClick}
      variant="outline"
      className={`border-kashmir-primary text-kashmir-primary hover:bg-kashmir-primary/10 ${className}`}
      size="lg"
    >
      <Mail className="mr-2 h-5 w-5" />
      Email Us
    </Button>
  );
}
