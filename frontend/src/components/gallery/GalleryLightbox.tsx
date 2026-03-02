import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import type { GalleryImage } from '../../data/galleryImages';

interface GalleryLightboxProps {
  image: GalleryImage;
  onClose: () => void;
}

export default function GalleryLightbox({ image, onClose }: GalleryLightboxProps) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl p-0">
        <DialogClose className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70">
          <X className="h-5 w-5" />
          <span className="sr-only">Close</span>
        </DialogClose>
        <div className="relative">
          <img
            src={image.src}
            alt={image.alt}
            className="h-auto w-full rounded-lg"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h3 className="text-lg font-semibold text-white">{image.title}</h3>
            <p className="text-sm text-white/80">{image.alt}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
