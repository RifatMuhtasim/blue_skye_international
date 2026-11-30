import { useRef, useState, type FormEvent } from 'react'
import type { Errors } from './fields'
import { submitForm, type FormName } from './submit'

/** Shared submit/validation flow: validate → show error summary → submit → success state. */
export function useFormHandler(formName: FormName, validate: (fd: FormData) => Errors) {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const found = validate(fd)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setStatus('submitting')
    try {
      await submitForm(formName, fd)
      setStatus('success')
      requestAnimationFrame(() => successRef.current?.focus())
    } catch {
      setStatus('error')
    }
  }

  return { errors, status, onSubmit, summaryRef, successRef }
}
