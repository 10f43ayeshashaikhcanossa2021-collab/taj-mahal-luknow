import { useEffect, useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  title?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  title,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F1E9] via-[#E7DFD2] to-[#F5F1E9] text-[#302C27] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 text-[#C0A16B] mb-3 opacity-85"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24 6C19 13 13 16 13 24V38H35V24C35 16 29 13 24 6Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M8 38H40" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="23" r="3" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-serif text-lg tracking-wide text-[#302C27]">
          {title || 'Taj Mahal, Lucknow'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
