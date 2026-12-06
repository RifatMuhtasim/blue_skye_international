import type { ReactNode } from 'react'
import { PageHero } from './Sections'

/** Layout for legal pages. The copy is a starting template and must be reviewed by the client's legal adviser. */
export function LegalPage({ title, path, updated, intro, children }: { title: string; path: string; updated: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero
        title={title}
        intro={intro}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: title, path },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <p
            data-placeholder="client-content"
            className="reveal rounded-2xl border border-dashed border-amber-300/45 bg-amber-300/10 p-5 text-amber-100"
          >
            <strong>Template — to be reviewed.</strong> This page is a starting template and must be checked by Blue Skye
            International’s legal adviser before launch, including the company registration number and registered address.
          </p>
          <p className="reveal mt-8 text-sm text-muted">Last updated: {updated}</p>
          <div className="prose-legal">{children}</div>
        </div>
      </section>
    </>
  )
}
