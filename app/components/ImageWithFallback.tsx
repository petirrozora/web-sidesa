'use client';

import { useState, useEffect } from 'react';
import { isIndexedDBRef, getIndexedDBKey, getImage } from '@/lib/image-store';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc: string;
}

export default function ImageWithFallback({ src, fallbackSrc, alt, ...rest }: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState<string>(fallbackSrc);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!src) {
      setImgSrc(fallbackSrc);
      setLoading(false);
      return;
    }

    // If it's an IndexedDB reference, load from IndexedDB
    if (isIndexedDBRef(src)) {
      const key = getIndexedDBKey(src);
      getImage(key).then((dataUrl) => {
        setImgSrc(dataUrl || fallbackSrc);
        setLoading(false);
      }).catch(() => {
        setImgSrc(fallbackSrc);
        setLoading(false);
      });
    } else {
      // Regular URL or path
      setImgSrc(src as string);
      setLoading(false);
    }
  }, [src, fallbackSrc]);

  return (
    <>
      {loading && (
        <div className="w-full h-full bg-slate-100 animate-pulse rounded-lg" />
      )}
      <img
        {...rest}
        src={imgSrc || fallbackSrc}
        alt={alt}
        onError={() => setImgSrc(fallbackSrc)}
        style={{ display: loading ? 'none' : undefined, ...rest.style }}
      />
    </>
  );
}
