import Image from 'next/image';

interface StrapiImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

export default function StrapiImage({ src, alt, width, height, className }: StrapiImageProps) {
  if (!src) return null;

  const imageUrl = src.startsWith('/') ? `${STRAPI_API_URL}${src}` : src;

  return (
    <Image
      src={imageUrl}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}