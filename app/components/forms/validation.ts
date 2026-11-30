import type { Errors } from './fields'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// UK phone numbers: 10–11 digits starting 0, or +44 followed by 9–10 digits.
const UK_PHONE = /^(?:0\d{9,10}|\+44\d{9,10})$/
// Simplified UK postcode check (full validation happens when the quote is prepared).
const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i

export const str = (fd: FormData, key: string) => String(fd.get(key) ?? '').trim()

export function required(fd: FormData, errors: Errors, key: string, message: string) {
  if (!str(fd, key)) errors[key] = message
}

export function email(fd: FormData, errors: Errors, key = 'email') {
  const v = str(fd, key)
  if (!v) errors[key] = 'Enter your email address'
  else if (!EMAIL.test(v)) errors[key] = 'Enter an email address in the correct format, like name@example.co.uk'
}

export function phone(fd: FormData, errors: Errors, key = 'phone') {
  const v = str(fd, key).replace(/[\s()-]/g, '')
  if (!v) errors[key] = 'Enter your phone number'
  else if (!UK_PHONE.test(v)) errors[key] = 'Enter a UK phone number, like 020 3996 4899 or 07881 361499'
}

export function postcode(fd: FormData, errors: Errors, key = 'postcode') {
  const v = str(fd, key)
  if (!v) errors[key] = 'Enter your business postcode'
  else if (!UK_POSTCODE.test(v)) errors[key] = 'Enter a real UK postcode, like SW1A 1AA'
}

export function consent(fd: FormData, errors: Errors) {
  if (fd.get('consent') !== 'yes') errors.consent = 'Tick the box to confirm we can contact you'
}

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024
export const ALLOWED_UPLOAD_TYPES = ['application/pdf', 'image/jpeg', 'image/png']
