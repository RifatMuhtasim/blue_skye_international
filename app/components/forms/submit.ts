/**
 * Form submission handler.
 *
 * TODO(backend): Forms are front-end only for now. Replace the body of `submitForm`
 * with a real request, for example to a Cloudflare Worker / Pages Function that:
 *   1. verifies the Cloudflare Turnstile token,
 *   2. stores any uploaded bill securely (e.g. a private R2 bucket),
 *   3. emails the enquiry to info@blueskyeint.com and a confirmation to the customer.
 *
 *   const res = await fetch('/api/forms/' + formName, { method: 'POST', body: data })
 *   if (!res.ok) throw new Error('Submission failed')
 *
 * See README.md → "Connecting the forms".
 */
export type FormName = 'quote' | 'contact' | 'booking'

export async function submitForm(formName: FormName, data: FormData): Promise<void> {
  // Bots fill the honeypot field; pretend success and drop the submission.
  if (String(data.get('company_website') ?? '')) return

  if (import.meta.env.DEV) {
    console.info(`[${formName}] form submitted (no backend connected)`, Object.fromEntries(data.entries()))
  }
  await new Promise((resolve) => setTimeout(resolve, 400))
}
