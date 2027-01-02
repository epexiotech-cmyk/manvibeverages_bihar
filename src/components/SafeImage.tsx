import { type ReactNode, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}

/**
 * Renders an image and gracefully switches to a fluid fallback if the asset
 * has not yet been placed in public/assets/.
 */
export function SafeImage({ src, alt, className = '', fallback }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
