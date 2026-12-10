import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#2B2723] text-[#E5DEC9] p-6 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Sahacarah Interior project'}
      >
        <Building2 className="w-7 h-7 text-[#B88B58] mb-2 opacity-80" />
        <span className="font-display text-base tracking-wide text-[#FAF8F4]">
          {fallbackTitle || alt || 'Sahacarah Interior'}
        </span>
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
      {...rest}
    />
  );
};
