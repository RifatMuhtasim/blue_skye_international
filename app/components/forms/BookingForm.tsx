import { services } from '../../content/services'
import { ChoiceGroup, ConsentField, ErrorSummary, Honeypot, SelectField, SpamProtectionSlot, TextArea, TextField, type Errors } from './fields'
import { PrivacyNote, SubmitError, SuccessMessage } from './FormShell'
import { useFormHandler } from './useFormHandler'
import * as v from './validation'
import { useClientValue } from '../../lib/useClientValue'

// 30-minute consultation slots, Mon–Fri 9:00am–6:00pm (last slot starts 5:30pm).
const SLOTS = Array.from({ length: 18 }, (_, i) => {
  const mins = 9 * 60 + i * 30
  const h = Math.floor(mins / 60)
  const m = mins % 60
  const value = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
  const h12 = h > 12 ? h - 12 : h
  return { value, label: `${h12}:${String(m).padStart(2, '0')}${h >= 12 ? 'pm' : 'am'}` }
})

const toISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

function nextWorkingDay(from = new Date()) {
  const d = new Date(from)
  do d.setDate(d.getDate() + 1)
  while (d.getDay() === 0 || d.getDay() === 6)
  return d
}

function validate(fd: FormData): Errors {
  const e: Errors = {}
  v.required(fd, e, 'name', 'Enter your name')
  v.phone(fd, e)
  v.email(fd, e)
  if (!fd.get('callType')) e.callType = 'Choose a phone call or video call'
  const date = v.str(fd, 'date')
  if (!date) e.date = 'Choose a date for your appointment'
  else {
    const d = new Date(`${date}T12:00:00`)
    if (Number.isNaN(d.getTime())) e.date = 'Enter a real date'
    else if (d.getDay() === 0 || d.getDay() === 6) e.date = 'Choose a weekday — we’re open Monday to Friday'
    else if (date < toISO(nextWorkingDay())) e.date = 'Choose a date from the next working day onwards'
  }
  v.required(fd, e, 'time', 'Choose a time for your appointment')
  v.consent(fd, e)
  return e
}

/** Appointment request form — phone or video consultation, Mon–Fri 9am–6pm (brief §8). */
export function BookingForm() {
  const { errors, status, onSubmit, summaryRef, successRef } = useFormHandler('booking', validate)
  // Compute the minimum date on the client so the prerendered HTML never contains a stale date.
  const minDate = useClientValue<string | undefined>(() => toISO(nextWorkingDay()), undefined)

  if (status === 'success') {
    return (
      <SuccessMessage title="Thanks — your appointment request has been sent" successRef={successRef}>
        <p>We’ll email you to confirm your appointment time. If that slot isn’t available, we’ll suggest the nearest alternative.</p>
      </SuccessMessage>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="form-reveal relative space-y-6" aria-labelledby="booking-form-title">
      <h2 id="booking-form-title" className="text-[1.5rem] tracking-[-0.025em]">
        Request an appointment
      </h2>
      <p className="text-muted">
        Fields marked <span className="text-danger">*</span> are required.
      </p>
      <ErrorSummary errors={errors} summaryRef={summaryRef} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="name" label="Your name" required autoComplete="name" error={errors.name} />
        <TextField name="businessName" label="Business name" autoComplete="organization" error={errors.businessName} />
        <TextField name="phone" label="Phone number" type="tel" required autoComplete="tel" inputMode="tel" error={errors.phone} />
        <TextField name="email" label="Email address" type="email" required autoComplete="email" spellCheck={false} error={errors.email} />
      </div>

      <ChoiceGroup
        name="callType"
        legend="How would you like to meet?"
        type="radio"
        required
        options={[
          { value: 'phone', label: 'Phone call' },
          { value: 'video', label: 'Video call' },
        ]}
        error={errors.callType}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="date"
          label="Preferred date"
          type="date"
          required
          min={minDate}
          hint="Monday to Friday only."
          error={errors.date}
        />
        <SelectField name="time" label="Preferred time" required options={SLOTS} hint="UK time, 9am to 5:30pm." error={errors.time} />
      </div>

      <SelectField
        name="topic"
        label="What would you like to discuss?"
        options={services.map((s) => ({ value: s.slug, label: s.shortName }))}
        error={errors.topic}
      />
      <TextArea name="notes" label="Anything else we should know?" rows={4} error={errors.notes} />

      <ConsentField error={errors.consent}>
        <PrivacyNote />
      </ConsentField>
      <Honeypot />
      <SpamProtectionSlot />
      {status === 'error' && <SubmitError />}
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Request appointment'}
      </button>
    </form>
  )
}
