import { ConsentField, ErrorSummary, Honeypot, SpamProtectionSlot, TextArea, TextField, type Errors } from './fields'
import { PrivacyNote, SubmitError, SuccessMessage } from './FormShell'
import { useFormHandler } from './useFormHandler'
import * as v from './validation'

function validate(fd: FormData): Errors {
  const e: Errors = {}
  v.required(fd, e, 'name', 'Enter your name')
  v.email(fd, e)
  v.phone(fd, e)
  v.required(fd, e, 'message', 'Enter your message')
  v.consent(fd, e)
  return e
}

export function ContactForm() {
  const { errors, status, onSubmit, summaryRef, successRef } = useFormHandler('contact', validate)

  if (status === 'success') {
    return (
      <SuccessMessage title="Thanks for getting in touch" successRef={successRef}>
        <p>We’ve received your message and a member of our team will reply as soon as possible during opening hours.</p>
      </SuccessMessage>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="form-reveal relative space-y-6" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="text-[1.5rem] tracking-[-0.025em]">
        Send us a message
      </h2>
      <ErrorSummary errors={errors} summaryRef={summaryRef} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="name" label="Your name" required autoComplete="name" error={errors.name} className="sm:col-span-2" />
        <TextField name="email" label="Email address" type="email" required autoComplete="email" spellCheck={false} error={errors.email} />
        <TextField name="phone" label="Phone number" type="tel" required autoComplete="tel" inputMode="tel" error={errors.phone} />
      </div>
      <TextArea name="message" label="How can we help?" required error={errors.message} />
      <ConsentField error={errors.consent}>
        <PrivacyNote />
      </ConsentField>
      <Honeypot />
      <SpamProtectionSlot />
      {status === 'error' && <SubmitError />}
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
