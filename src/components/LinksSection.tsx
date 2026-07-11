import { ArrowSquareOut } from '@phosphor-icons/react'
import { importantLinks } from '@/data/trip'
import { SectionHeading } from '@/components/shared'

export function LinksSection() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <SectionHeading id="links" eyebrow="Bookmarks" title="Important links" />
      <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
        {importantLinks.map((l) => (
          <li key={l.url} className="bg-card">
            <a
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted"
            >
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-foreground">{l.label}</span>
                <span className="block truncate font-mono text-xs text-muted-foreground">
                  {l.url.replace('https://', '')}
                </span>
              </span>
              <ArrowSquareOut className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-amber-accent" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
