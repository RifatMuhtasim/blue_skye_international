import { useRef } from 'react'
import { partners } from '../content/partners'
import { useDragMarquee } from './useDragMarquee'

/** Partner logos sliding right to left in an endless loop; visitors can drag or swipe them either way. The second copy only exists to close the loop. */
export function PartnerMarquee() {
  const marquee = useRef<HTMLDivElement>(null)
  useDragMarquee(marquee)

  return (
    <section aria-labelledby="partners-heading" className="border-b border-line py-12 sm:py-14">
      <div ref={marquee} className="marquee">
        <div className="marquee-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className={copy ? 'marquee-group marquee-copy' : 'marquee-group'}>
              {partners.map((p) => (
                <li key={p.name} className="flex h-14 shrink-0 items-center">
                  <span className="flex items-baseline">
                    <img
                      src={`/partners/${p.file}`}
                      alt={copy ? '' : p.name}
                      width={p.width}
                      height={p.height}
                      style={{ width: p.width, height: p.height }}
                      draggable={false}
                      decoding="async"
                      fetchPriority="low"
                      className="max-w-none"
                    />
                    {/* Already part of the image's alt text */}
                    {p.suffix && (
                      <span aria-hidden="true" className="text-xl leading-none font-semibold text-[#a6b6d5]">
                        {p.suffix}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="container-page mt-8">
        <h2 id="partners-heading" className="mono-label text-center">
          Partners in our House team
        </h2>
      </div>
    </section>
  )
}
