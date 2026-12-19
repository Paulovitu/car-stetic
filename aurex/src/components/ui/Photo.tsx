import { useState, type ImgHTMLAttributes } from 'react';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  src: string;
  /** Local file used if the remote photo fails to load */
  fallback?: string;
  alt: string;
  /** Responsive widths to offer the browser (Unsplash CDN only) */
  widths?: number[];
}

const DEFAULT_WIDTHS = [480, 800, 1200, 1600, 2200];

function buildSrcSet(src: string, widths: number[]) {
  if (!src.includes('images.unsplash.com')) return undefined;
  return widths
    .map((w) => {
      const u = new URL(src);
      u.searchParams.set('w', String(w));
      return `${u.toString()} ${w}w`;
    })
    .join(', ');
}

/** <img> with responsive srcset and a local fallback, so a broken remote URL never leaves a blank hole. */
export function Photo({ src, fallback, alt, widths = DEFAULT_WIDTHS, sizes = '100vw', ...rest }: Props) {
  const [failed, setFailed] = useState(false);
  const useFallback = failed && !!fallback;
  return (
    <img
      src={useFallback ? fallback : src}
      srcSet={useFallback ? undefined : buildSrcSet(src, widths)}
      sizes={sizes}
      alt={alt}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
