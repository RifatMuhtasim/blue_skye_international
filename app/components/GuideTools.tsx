import { useId, useState } from 'react'

const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })

/** Reads a number field; blank, negative or invalid input counts as 0. */
const num = (s: string) => {
  const n = Number.parseFloat(s)
  return Number.isFinite(n) && n > 0 ? n : 0
}

const control =
  'mt-2 block min-h-11 w-full rounded-lg border border-line-strong bg-field px-3.5 py-2.5 text-base text-heading transition-shadow focus:border-blue-brand focus:shadow-[0_0_0_4px_rgb(0_173_241/0.22)] focus:outline-none sm:text-[0.9375rem]'
const label = 'block text-[0.875rem] font-medium text-heading'
const panel = 'mt-10 rounded-(--radius-panel) bg-card p-5 ring-1 ring-line sm:p-8'

function NumberField({ name, value, onChange, step = 'any' }: { name: string; value: string; onChange: (v: string) => void; step?: string }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className={label}>
        {name}
      </label>
      <input id={id} type="number" inputMode="decimal" min="0" step={step} value={value} onChange={(e) => onChange(e.target.value)} className={control} />
    </div>
  )
}

function Choice<T extends string>({ name, value, onChange, options }: { name: string; value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className={label}>
        {name}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as T)} className={control}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

/** HMRC low-use limits (VAT Notice 701/19), in kWh a day. Rates are for 1 October 2026 to 30 June 2027. */
const DAILY_LIMIT = { electricity: 33, gas: 145 }

export function VatChecker() {
  const [fuel, setFuel] = useState<'electricity' | 'gas'>('electricity')
  const [nation, setNation] = useState<'gb' | 'ni'>('gb')
  const [kwh, setKwh] = useState('900')
  const [days, setDays] = useState('30')
  const ready = num(kwh) > 0 && num(days) > 0
  const daily = ready ? num(kwh) / num(days) : 0
  const low = daily <= DAILY_LIMIT[fuel]
  const rate = !low ? '20%' : fuel === 'electricity' && nation === 'gb' ? '0%' : '5%'

  return (
    <section aria-labelledby="tool-heading" className={panel}>
      <h2 id="tool-heading" className="text-[1.25rem] font-semibold tracking-[-0.02em]">
        Business energy VAT checker
      </h2>
      <p className="mt-1.5 text-[0.9375rem] text-muted">Copy the figures from one bill, for one premises. We don’t store what you enter.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Choice name="Type of energy" value={fuel} onChange={setFuel} options={[{ value: 'electricity', label: 'Electricity' }, { value: 'gas', label: 'Gas' }]} />
        <Choice name="Where is the business?" value={nation} onChange={setNation} options={[{ value: 'gb', label: 'England, Scotland or Wales' }, { value: 'ni', label: 'Northern Ireland' }]} />
        <NumberField name="Energy used (kWh)" value={kwh} onChange={setKwh} />
        <NumberField name="Days covered by the bill" value={days} onChange={setDays} step="1" />
      </div>
      <output className="mt-6 block border-t border-line pt-6">
        {ready ? (
          <>
            <span className="block text-[0.875rem] text-muted">Expected VAT rate</span>
            <span className="mt-1 block text-[2rem] leading-none font-semibold tracking-[-0.03em] text-heading">{rate}</span>
            <span className="mt-3 block text-[0.9375rem] leading-relaxed text-ink">
              You use about {daily.toFixed(2)} kWh a day. That is {low ? 'within' : 'over'} the {DAILY_LIMIT[fuel]} kWh limit for {fuel}.
            </span>
          </>
        ) : (
          <span className="text-[0.9375rem] text-ink">Enter the kWh and number of days to see your rate.</span>
        )}
      </output>
      <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">
        For energy used from 1 October 2026 to 30 June 2027. A guide only: charity use, homes and mixed-use buildings can be treated differently.
      </p>
    </section>
  )
}

export function CardFeeCalculator() {
  const [sales, setSales] = useState('8000')
  const [average, setAverage] = useState('16')
  const [rate, setRate] = useState('0.8')
  const [auth, setAuth] = useState('3')
  const [mmsc, setMmsc] = useState('10')
  const [monthly, setMonthly] = useState('20')
  const ready = num(sales) > 0 && num(average) > 0
  const count = ready ? num(sales) / num(average) : 0
  const percentage = num(sales) * (num(rate) / 100)
  const service = Math.max(percentage, num(mmsc))
  const authorisation = (count * num(auth)) / 100
  const total = service + authorisation + num(monthly)
  const rows: [string, number][] = [
    [service > percentage ? 'Transaction fees (minimum charge applies)' : 'Transaction fees', service],
    ['Authorisation fees', authorisation],
    ['Rental, PCI and other monthly charges', num(monthly)],
  ]

  return (
    <section aria-labelledby="tool-heading" className={panel}>
      <h2 id="tool-heading" className="text-[1.25rem] font-semibold tracking-[-0.02em]">
        Card machine fee calculator
      </h2>
      <p className="mt-1.5 text-[0.9375rem] text-muted">The figures shown are examples, not a quote. Replace them with your own. We don’t store what you enter.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <NumberField name="Card sales a month (£)" value={sales} onChange={setSales} />
        <NumberField name="Average card sale (£)" value={average} onChange={setAverage} />
        <NumberField name="Average transaction rate (%)" value={rate} onChange={setRate} />
        <NumberField name="Authorisation fee (pence per sale)" value={auth} onChange={setAuth} />
        <NumberField name="Minimum monthly service charge (£)" value={mmsc} onChange={setMmsc} />
        <NumberField name="Rental, PCI and other monthly charges (£)" value={monthly} onChange={setMonthly} />
      </div>
      <output className="mt-6 block border-t border-line pt-6">
        {ready ? (
          <>
            <span className="block text-[0.875rem] text-muted">Total cost a month</span>
            <span className="mt-1 block text-[2rem] leading-none font-semibold tracking-[-0.03em] text-heading">{gbp.format(total)}</span>
            <span className="mt-3 block text-[0.9375rem] leading-relaxed text-ink">
              That is {((total / num(sales)) * 100).toFixed(2)}% of your card sales, or {gbp.format(total * 12)} a year.
            </span>
            <span className="mt-4 block space-y-1.5 text-[0.875rem] text-muted">
              {rows.map(([name, value]) => (
                <span key={name} className="flex justify-between gap-4">
                  <span>{name}</span>
                  <span className="text-heading tabular-nums">{gbp.format(value)}</span>
                </span>
              ))}
            </span>
          </>
        ) : (
          <span className="text-[0.9375rem] text-ink">Enter your monthly card sales and average sale to see the cost.</span>
        )}
      </output>
      <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">Excludes VAT, set-up and exit fees, and price rises after an introductory offer.</p>
    </section>
  )
}
