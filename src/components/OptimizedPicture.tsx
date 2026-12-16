import React from 'react';

interface OptimizedPictureProps {
  avifSrc: string;
  webpSrc: string;
  fallbackSrc: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
  ariaHidden?: boolean;
}

export const OptimizedPicture: React.FC<OptimizedPictureProps> = ({
  avifSrc,
  webpSrc,
  fallbackSrc,
  alt,
  width,
  height,
  className,
  style,
  loading,
  fetchPriority,
  decoding = 'async',
  ariaHidden,
}) => (
  <picture className="contents">
    <source srcSet={avifSrc} type="image/avif" />
    <source srcSet={webpSrc} type="image/webp" />
    <img
      src={fallbackSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      aria-hidden={ariaHidden}
      style={style}
      className={className}
    />
  </picture>
);

