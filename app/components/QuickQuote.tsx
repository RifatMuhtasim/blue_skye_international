import { services } from '../content/services'
import { site } from '../content/site'
import { Icon } from './Icon'

/**
 * Two-field quote starter. Submits with GET to the full Request a Quote form,
 * which pre-fills the chosen service and postcode. Works without JavaScript.
 */
export function QuickQuote({ service, idPrefix = 'qq', heading }: { service?: string; idPrefix?: string; heading?: string }) {
  const field =
    'mt-2 block min-h-13 w-full rounded-lg border border-line-strong bg-white px-4 text-base text-navy placeholder:text-muted/80 focus:border-navy focus:shadow-[0_0_0_4px_rgb(31_94_168/0.15)] focus:outline-none'
  return (
    <form action="/contact/request-a-quote" method="get" aria-label={heading ?? 'Start your free quote'}>
      <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr_auto] sm:items-end">
        <div>
          <label htmlFor={`${idPrefix}-service`} className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            Service
          </label>
          <select id={`${idPrefix}-service`} name="service" defaultValue={service} className={`${field} appearance-auto`}>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.shortName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${idPrefix}-postcode`} className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            Business postcode
          </label>
          <input id={`${idPrefix}-postcode`} name="postcode" autoComplete="postal-code" placeholder="e.g. E1 6AN" className={field} />
        </div>
        <button type="submit" className="btn-primary min-h-13">
          Continue <Icon name="arrow" data-arrow className="size-4" />
        </button>
      </div>
      <p className="mt-4 text-sm text-muted">
        Free and no obligation. Prefer to talk?{' '}
        <a href={`tel:${site.phone.tel}`} className="link">
          Call {site.phone.display}
        </a>
      </p>
    </form>
  )
}
