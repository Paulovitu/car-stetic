import { useState, type ImgHTMLAttributes } from 'react';

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  /** Local file used if the remote photo fails to load */
  fallback?: string;
  alt: string;
}

/** <img> with a local fallback, so a broken remote URL never leaves a blank hole. */
export function Photo({ src, fallback, alt, ...rest }: Props) {
  const [failed, setFailed] = useState(false);
  return <img src={failed && fallback ? fallback : src} alt={alt} onError={() => setFailed(true)} {...rest} />;
}
