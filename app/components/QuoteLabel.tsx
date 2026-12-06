/** Button label that rolls up on hover (see `btn-quote` in app.css): a second copy slides in from below. */
export function QuoteLabel({ children = 'Get a quote' }: { children?: string }) {
  return (
    <span className="quote-label">
      <span className="quote-label-a">{children}</span>
      <span className="quote-label-b" aria-hidden="true">
        {children}
      </span>
    </span>
  )
}
