import { usePageMeta } from '../hooks/usePageMeta';
import { galleryImages } from '../data/galleryImages';
import GalleryGrid from '../components/gallery/GalleryGrid';

export default function GalleryPage() {
  usePageMeta(
    'Gallery',
    'Explore stunning photos of Kashmir - from snow-capped mountains to serene lakes and beautiful gardens. See what awaits you on your Kashmir tour.'
  );

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-kashmir-primary/10 to-background py-20">
        <div className="container text-center">
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">Kashmir Gallery</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A glimpse of the breathtaking beauty that awaits you in Kashmir
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40 bg-muted/30 py-16">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Experience This Beauty?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Let us help you create your own Kashmir memories
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/packages"
              className="inline-flex h-11 items-center justify-center rounded-md bg-kashmir-primary px-8 text-sm font-medium text-white transition-colors hover:bg-kashmir-primary/90"
            >
              View Packages
            </a>
            <a
              href="/contact"
              className="inline-flex h-11 items-center justify-center rounded-md border border-kashmir-primary px-8 text-sm font-medium text-kashmir-primary transition-colors hover:bg-kashmir-primary/10"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
