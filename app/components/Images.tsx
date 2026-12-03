import type { CSSProperties } from 'react'
import { isLocalPhoto, stockUrl, type LocalPhoto, type SiteImage } from '../content/stockImages'
import type { Picture } from '../lib/picture'

const WIDTHS = [480, 768, 1080, 1440]
const FALLBACK_FORMATS = ['jpeg', 'jpg', 'png']

type StockProps = {
  image: SiteImage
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
 * Content photo cropped to `aspect`. Renders a local bsi_image photo when the entry has one,
 * otherwise a temporary Unsplash stock photo (served as AVIF/WebP with a responsive srcset and
 * marked with data-placeholder="stock" so every remaining stock photo is easy to find and replace).
 */
export function StockImage(props: StockProps) {
  const { image } = props
  if (isLocalPhoto(image)) return <CroppedLocalImage {...props} image={image} />
  const { aspect, sizes, className = '', priority = false, maxWidth = 1440, quality = 70 } = props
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

/**
 * Local photo cropped to an aspect ratio with CSS (object-fit), mirroring StockImage's Unsplash crop.
 * The focal point comes from the photo entry: `portraitPosition` for portrait slots (aspect < 1),
 * otherwise `position`; `mobilePosition` overrides both below the `sm` breakpoint.
 */
function CroppedLocalImage({ image, aspect, sizes, className = '', priority = false }: StockProps & { image: LocalPhoto }) {
  const { sources, img } = image.picture
  const fallbackSrcSet = FALLBACK_FORMATS.map((f) => sources[f]).find(Boolean)
  const position = (aspect < 1 ? image.portraitPosition : undefined) ?? image.position ?? 'center'
  const focus = { '--focus': position, '--focus-sm': image.mobilePosition ?? position } as CSSProperties
  return (
    <picture>
      {Object.entries(sources)
        .filter(([fmt]) => !FALLBACK_FORMATS.includes(fmt))
        .map(([fmt, srcset]) => (
          <source key={fmt} type={`image/${fmt}`} srcSet={srcset} sizes={sizes} />
        ))}
      <img
        src={img.src}
        srcSet={fallbackSrcSet}
        sizes={fallbackSrcSet ? sizes : undefined}
        alt={image.alt}
        width={img.w}
        height={Math.round(img.w / aspect)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={`h-full w-full object-cover [object-position:var(--focus)] max-sm:[object-position:var(--focus-sm)] ${className}`}
        style={{ aspectRatio: String(aspect), ...focus }}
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
