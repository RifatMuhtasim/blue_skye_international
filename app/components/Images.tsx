import { stockUrl, type StockImage as StockImageData } from '../content/stockImages'
import type { Picture } from '../lib/picture'

const WIDTHS = [480, 768, 1080, 1440]

type StockProps = {
  image: StockImageData
  /** width / height */
  aspect: number
  sizes: string
  className?: string
  priority?: boolean
  maxWidth?: number
  /** 1–100. Lower values suit images under dark overlays. */
  quality?: number
}

/**
 * Temporary Unsplash stock photo, served as AVIF/WebP with a responsive srcset.
 * Marked with data-placeholder="stock" so every stock photo is easy to find and replace.
 */
export function StockImage({ image, aspect, sizes, className = '', priority = false, maxWidth = 1440, quality = 70 }: StockProps) {
  const widths = WIDTHS.filter((w) => w <= maxWidth)
  const srcset = (fm: 'avif' | 'webp' | 'jpg') => widths.map((w) => `${stockUrl(image.id, w, fm, aspect, quality)} ${w}w`).join(', ')
  const fallbackW = widths[Math.min(1, widths.length - 1)]
  return (
    <picture data-placeholder="stock">
      <source type="image/avif" srcSet={srcset('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset('webp')} sizes={sizes} />
      <img
        src={stockUrl(image.id, fallbackW, 'jpg', aspect, quality)}
        alt={image.alt}
        width={fallbackW}
        height={Math.round(fallbackW / aspect)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={`h-full w-full object-cover ${className}`}
        style={{ aspectRatio: String(aspect) }}
      />
    </picture>
  )
}

/** Locally hosted image processed by vite-imagetools into AVIF/WebP/PNG. */
export function LocalImage({
  picture,
  alt,
  sizes,
  className = '',
  priority = false,
}: {
  picture: Picture
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  return (
    <picture>
      {Object.entries(picture.sources)
        .filter(([fmt]) => fmt !== 'png')
        .map(([fmt, srcset]) => (
          <source key={fmt} type={`image/${fmt}`} srcSet={srcset} sizes={sizes} />
        ))}
      <img
        src={picture.img.src}
        alt={alt}
        width={picture.img.w}
        height={picture.img.h}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
