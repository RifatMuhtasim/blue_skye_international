/**
 * PLACEHOLDER — the client has not yet supplied testimonials (brief §12 item 4).
 * Replace these entries with real, verifiable customer quotes (with permission).
 * While `placeholder` is true, the cards render with a visible "sample" label and
 * no Review/AggregateRating structured data is emitted.
 */
export type Testimonial = { quote: string; name: string; business: string; placeholder?: boolean }

export const testimonials: Testimonial[] = [
  {
    quote: 'Customer testimonial to be supplied by Blue Skye International.',
    name: 'Customer name',
    business: 'Restaurant, location',
    placeholder: true,
  },
  {
    quote: 'Customer testimonial to be supplied by Blue Skye International.',
    name: 'Customer name',
    business: 'Takeaway, location',
    placeholder: true,
  },
  {
    quote: 'Customer testimonial to be supplied by Blue Skye International.',
    name: 'Customer name',
    business: 'Convenience store, location',
    placeholder: true,
  },
]
