import type { InputHTMLAttributes, ReactNode, RefObject, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

export type Errors = Record<string, string>

const control =
  'mt-2 block min-h-11 w-full rounded-lg border bg-field px-3.5 py-2.5 text-base text-heading sm:text-[0.9375rem] transition-shadow placeholder:text-muted/80 focus:border-blue-brand focus:shadow-[0_0_0_4px_rgb(0_173_241/0.22)] focus:outline-none'
const border = (error?: string) => (error ? 'border-danger' : 'border-line-strong')

function Label({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={id} className="block text-[0.875rem] font-medium text-heading">
      {label}
      {required ? (
        <span className="ml-1 text-danger" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="ml-1.5 text-sm font-normal text-muted">(optional)</span>
      )}
    </label>
  )
}

function Hint({ id, hint }: { id: string; hint?: ReactNode }) {
  return hint ? (
    <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
      {hint}
    </p>
  ) : null
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-danger">
      <span aria-hidden="true">⚠</span> {error}
    </p>
  ) : null
}

const describedBy = (id: string, hint?: ReactNode, error?: string) =>
  [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined

type Common = { name: string; label: string; error?: string; hint?: ReactNode; required?: boolean; className?: string }

export function TextField({ name, label, error, hint, required, className = '', ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}`
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} />
      <Hint id={id} hint={hint} />
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${control} ${border(error)}`}
        {...rest}
      />
      <ErrorText id={id} error={error} />
    </div>
  )
}

export function TextArea({ name, label, error, hint, required, className = '', ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `f-${name}`
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} />
      <Hint id={id} hint={hint} />
      <textarea
        id={id}
        name={name}
        rows={5}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${control} ${border(error)}`}
        {...rest}
      />
      <ErrorText id={id} error={error} />
    </div>
  )
}

export function SelectField({
  name,
  label,
  error,
  hint,
  required,
  className = '',
  options,
  ...rest
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { options: { value: string; label: string }[] }) {
  const id = `f-${name}`
  return (
    <div className={className}>
      <Label id={id} label={label} required={required} />
      <Hint id={id} hint={hint} />
      <select
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${control} ${border(error)} appearance-auto`}
        {...rest}
      >
        <option value="">Please choose…</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ErrorText id={id} error={error} />
    </div>
  )
}

/** Group of checkboxes or radios in a fieldset with a legend. */
export function ChoiceGroup({
  name,
  legend,
  type,
  options,
  error,
  hint,
  required,
  defaultValues = [],
  columns = 2,
}: {
  name: string
  legend: string
  type: 'checkbox' | 'radio'
  options: { value: string; label: string }[]
  error?: string
  hint?: ReactNode
  required?: boolean
  defaultValues?: string[]
  columns?: 1 | 2
}) {
  const id = `f-${name}`
  return (
    <fieldset aria-describedby={describedBy(id, hint, error)} aria-invalid={error ? true : undefined} id={id} tabIndex={-1}>
      <legend className="text-[0.875rem] font-medium text-heading">
        {legend}
        {required && (
          <span className="ml-1 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <Hint id={id} hint={hint} />
      <div className={`mt-3 grid gap-3 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-[0.9375rem] transition-colors hover:bg-surface has-[:checked]:border-sky-brand has-[:checked]:bg-surface ${border(error)}`}
          >
            <input
              type={type}
              name={name}
              value={o.value}
              defaultChecked={defaultValues.includes(o.value)}
              className="size-5 shrink-0 accent-blue-brand"
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      <ErrorText id={id} error={error} />
    </fieldset>
  )
}

export function ConsentField({ error, children }: { error?: string; children: ReactNode }) {
  const id = 'f-consent'
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 accent-blue-brand"
        />
        <span className="leading-relaxed">
          {children}
          <span className="ml-1 text-danger" aria-hidden="true">
            *
          </span>
        </span>
      </label>
      <ErrorText id={id} error={error} />
    </div>
  )
}

/** Hidden field that only bots fill in. Submissions with a value are silently dropped. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="f-company-website">Leave this field empty</label>
      <input id="f-company-website" type="text" name="company_website" tabIndex={-1} autoComplete="off" />
    </div>
  )
}

/**
 * Spam protection slot. TODO(backend): render Cloudflare Turnstile here once a site key
 * exists (https://developers.cloudflare.com/turnstile/) and verify the token server-side.
 */
export function SpamProtectionSlot() {
  return <div data-turnstile-slot className="hidden" />
}

export function ErrorSummary({ errors, summaryRef }: { errors: Errors; summaryRef: RefObject<HTMLDivElement | null> }) {
  const entries = Object.entries(errors)
  if (!entries.length) return null
  return (
    <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-2xl border-2 border-danger bg-danger-surface p-5">
      <h2 className="font-sans text-lg font-semibold text-danger">There {entries.length === 1 ? 'is a problem' : `are ${entries.length} problems`} with your form</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {entries.map(([field, message]) => (
          <li key={field}>
            <a href={`#f-${field}`} className="font-semibold text-danger underline underline-offset-2">
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
