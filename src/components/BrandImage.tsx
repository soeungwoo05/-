import React, { useState } from 'react';

interface BrandImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
}

export const BrandImage: React.FC<BrandImageProps> = ({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#EFECE6] via-[#E5DFD5] to-[#D7CFC2] flex flex-col items-center justify-center p-6 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="text-[#8C6239] mb-3 opacity-80"
        >
          <path
            d="M27.5 10C19.5 10 13 16.5 13 24.5C13 32.5 19.5 39 27.5 39C31.2 39 34.6 37.6 37.2 35.2C32.4 36.2 27.2 33.8 24.8 29.1C22.3 24.3 23.4 18.2 27.6 14.5C29.4 12.9 31.6 11.9 33.9 11.5C32 10.5 29.8 10 27.5 10Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse cx="31" cy="24.5" rx="4.2" ry="6.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M31 18.5C30 22 32 27 31 30.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-display text-lg tracking-wide text-[#171513]">{title || alt}</span>
        <span className="text-xs text-[#5C564E] mt-1">LUNO DESIGN Archive</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
