interface BrandMarkProps {
  className?: string;
}

export default function BrandMark({ className = 'h-12 w-12' }: BrandMarkProps) {
  return (
    <img
      src="/assets/generated/kashmir-vibes-logo.dim_512x512.png"
      alt="Kashmir Vibes Tour & Travel Co Logo"
      className={className}
    />
  );
}
