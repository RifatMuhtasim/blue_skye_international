import { partners } from '../content/partners'

/** Partner names sliding right to left in an endless loop. The second copy only exists to close the loop. */
export function PartnerMarquee() {
  return (
    <section aria-labelledby="partners-heading" className="border-b border-line py-12 sm:py-14">
      <div className="container-page">
        <h2 id="partners-heading" className="mono-label">
          Partners in our team
        </h2>
      </div>
      <div className="marquee mt-8">
        <div className="marquee-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className={copy ? 'marquee-group marquee-copy' : 'marquee-group'}>
              {partners.map((name) => (
                <li key={name} className="text-[1.25rem] font-semibold tracking-[-0.02em] whitespace-nowrap text-muted transition-colors hover:text-heading">
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
