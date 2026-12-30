import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { Block } from '../content/guides'

/** Turns [label](url) and **bold** in guide text into elements. Internal links use the router. */
export function RichText({ text }: { text: string }): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (link) {
      const [, label, url] = link
      return url.startsWith('/') ? (
        <Link key={i} to={url} className="link">
          {label}
        </Link>
      ) : (
        <a key={i} href={url} className="link">
          {label}
        </a>
      )
    }
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="font-semibold text-heading">{part.slice(2, -2)}</strong>
    return <Fragment key={i}>{part}</Fragment>
  })
}

const listClass = 'mt-5 space-y-2.5 pl-6 text-[1.0625rem] leading-relaxed text-ink marker:text-blue-brand'

export function GuideBlock({ block }: { block: Block }) {
  if (typeof block === 'string')
    return (
      <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink">
        <RichText text={block} />
      </p>
    )
  if ('list' in block)
    return (
      <ul className={`list-disc ${listClass}`}>
        {block.list.map((t) => (
          <li key={t}>
            <RichText text={t} />
          </li>
        ))}
      </ul>
    )
  if ('steps' in block)
    return (
      <ol className={`list-decimal ${listClass}`}>
        {block.steps.map((t) => (
          <li key={t} className="pl-1">
            <RichText text={t} />
          </li>
        ))}
      </ol>
    )
  const { caption, head, rows } = block.table
  return (
    // Focusable so keyboard users can scroll wide tables sideways on small screens.
    <div role="region" aria-label={caption} tabIndex={0} className="mt-6 overflow-x-auto rounded-(--radius-card) ring-1 ring-line">
      <table className="w-full min-w-[34rem] text-left text-[0.9375rem]">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface text-heading">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line text-ink">
          {rows.map((r) => (
            <tr key={r.join()}>
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 align-top font-medium text-heading">
                    {c}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 align-top">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
