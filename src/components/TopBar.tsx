import { days } from '@/data/trip'
import { cn } from '@/lib/utils'
import { countryBg } from '@/components/shared'

const sections = [
  { id: 'book-now', label: 'Book now' },
  { id: 'days', label: 'Days' },
  { id: 'beach', label: 'Beach' },
  { id: 'budget', label: 'Budget' },
  { id: 'notes', label: 'Notes' },
  { id: 'links', label: 'Links' },
]

export function TopBar() {
  return (
    <div className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center gap-3 overflow-x-auto px-4 py-2 [scrollbar-width:thin]">
        <a href="#top" className="font-signage shrink-0 text-xs text-foreground">
          B<span className="text-amber-accent">→</span>B<span className="text-amber-accent">→</span>A
        </a>
        <nav aria-label="Days" className="flex shrink-0 items-center gap-0.5">
          {days.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              title={`${d.dow} ${d.date} — ${d.title}`}
              className={cn(
                'relative flex h-7 w-6 items-center justify-center font-mono text-xs font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-foreground',
              )}
            >
              {d.num}
              <span className={cn('absolute inset-x-1 bottom-0.5 h-0.5', countryBg[d.country])} />
            </a>
          ))}
        </nav>
        <nav aria-label="Sections" className="ml-auto flex shrink-0 items-center gap-2.5">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="font-mono text-xs text-muted-foreground transition-colors hover:text-amber-accent"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
