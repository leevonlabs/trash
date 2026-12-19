import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function SalonImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E7E1D8] to-[#DDD5C9] text-[#5C564F] p-6 text-center ${className}`}
      >
        <Scissors className="w-6 h-6 mb-3 stroke-[1.25] text-[#1E2D24]" aria-hidden="true" />
        <span className="font-serif text-lg text-[#1A1816]">
          {fallbackLabel || 'Maison Verve'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
