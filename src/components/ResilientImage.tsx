import React, { useState } from 'react';
import { Users } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initials = fallbackTitle
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#102A43] via-[#1C3D5A] to-[#0F766E] text-white select-none ${className}`}
      >
        {initials ? (
          <span className="font-display text-lg font-bold tracking-tight">{initials}</span>
        ) : (
          <Users className="h-6 w-6 opacity-85" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
