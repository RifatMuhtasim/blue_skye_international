import { services } from '../../content/services'
import { ChoiceGroup, ConsentField, ErrorSummary, Honeypot, SpamProtectionSlot, TextField, type Errors } from './fields'
import { PrivacyNote, SubmitError, SuccessMessage } from './FormShell'
import { useFormHandler } from './useFormHandler'
import * as v from './validation'

function validate(fd: FormData): Errors {
  const e: Errors = {}
  v.required(fd, e, 'businessName', 'Enter your business name')
  v.required(fd, e, 'contactName', 'Enter your name')
  v.phone(fd, e)
  v.email(fd, e)
  v.postcode(fd, e)
  if (!fd.getAll('services').length) e.services = 'Choose at least one service you’re interested in'
  const file = fd.get('bill')
  if (file instanceof File && file.size > 0) {
    if (!v.ALLOWED_UPLOAD_TYPES.includes(file.type)) e.bill = 'Upload your bill as a PDF, JPG or PNG file'
    else if (file.size > v.MAX_UPLOAD_BYTES) e.bill = 'Your bill must be smaller than 10 MB'
  }
  v.consent(fd, e)
  return e
}

/** Request a Quote form — fields per brief §8.1. */
export function QuoteForm({ preselected, postcode, plan }: { preselected?: string; postcode?: string; plan?: string }) {
  const { errors, status, onSubmit, summaryRef, successRef } = useFormHandler('quote', validate)

  if (status === 'success') {
    return (
      <SuccessMessage title="Thanks — your quote request is on its way" successRef={successRef}>
        <p>Our team will review your details and email you a tailored quote. If we need anything else, we’ll be in touch.</p>
        <p>Want to talk sooner? Call us or send a WhatsApp message during opening hours.</p>
      </SuccessMessage>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="form-reveal relative space-y-6" aria-labelledby="quote-form-title" encType="multipart/form-data">
      <h2 id="quote-form-title" className="text-[1.5rem] tracking-[-0.025em]">
        Your business details
      </h2>
      <p className="text-muted">
        Fields marked <span className="text-danger">*</span> are required.
      </p>
      <ErrorSummary errors={errors} summaryRef={summaryRef} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="businessName" label="Business name" required autoComplete="organization" error={errors.businessName} />
        <TextField name="contactName" label="Contact name" required autoComplete="name" error={errors.contactName} />
        <TextField name="phone" label="Phone number" type="tel" required autoComplete="tel" inputMode="tel" error={errors.phone} />
        <TextField name="email" label="Email address" type="email" required autoComplete="email" spellCheck={false} error={errors.email} />
        <TextField
          name="postcode"
          label="Business postcode"
          required
          autoComplete="postal-code"
          defaultValue={postcode}
          className="sm:col-span-1"
          error={errors.postcode}
        />
      </div>

      <ChoiceGroup
        name="services"
        legend="Services you’re interested in"
        type="checkbox"
        required
        hint="Choose as many as you like."
        options={services.map((s) => ({ value: s.slug, label: s.shortName }))}
        defaultValues={preselected ? [preselected] : []}
        error={errors.services}
      />

      <TextField
        name="plan"
        label="Machine or plan you’re interested in"
        hint="Optional — e.g. a card machine or EPOS package from our price list."
        defaultValue={plan}
        error={errors.plan}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="currentSupplier" label="Current supplier" hint="If you know it." error={errors.currentSupplier} />
        <TextField name="contractEndDate" label="Contract end date" type="date" hint="If you know it." error={errors.contractEndDate} />
      </div>

      <TextField
        name="bill"
        label="Upload a recent bill"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        hint="PDF, JPG or PNG, up to 10 MB. We only use your bill to prepare your quote and store it securely."
        className="[&_input]:file:mr-4 [&_input]:file:rounded-full [&_input]:file:border-0 [&_input]:file:bg-sky-100 [&_input]:file:px-4 [&_input]:file:py-2 [&_input]:file:font-semibold [&_input]:file:text-heading"
        error={errors.bill}
      />

      <ConsentField error={errors.consent}>
        <PrivacyNote />
      </ConsentField>

      <Honeypot />
      <SpamProtectionSlot />
      {status === 'error' && <SubmitError />}

      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Request my free quote'}
      </button>
    </form>
  )
}
