import { useEffect, useState } from 'react'
import { bookNow } from '@/data/trip'
import { Checkbox } from '@/components/ui/checkbox'
import { ExtLink, SectionHeading } from '@/components/shared'
import { cn } from '@/lib/utils'

const STORAGE_KEY = 'trip-booked'

function loadChecked(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function BookNow() {
  const [checked, setChecked] = useState<Record<string, boolean>>(loadChecked)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
  }, [checked])

  const done = bookNow.filter((b) => checked[b.id]).length

  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <SectionHeading
        id="book-now"
        eyebrow="August = peak season"
        title="Book now"
      />
      <p className="-mt-3 mb-5 font-mono text-xs text-muted-foreground">
        {done}/{bookNow.length} booked — ticks are saved on this device
      </p>
      <ul className="divide-y divide-border border border-border bg-card">
        {bookNow.map((item) => (
          <li key={item.id} className="flex gap-3 px-4 py-3">
            <Checkbox
              id={`book-${item.id}`}
              checked={!!checked[item.id]}
              onCheckedChange={(v) => setChecked((c) => ({ ...c, [item.id]: v === true }))}
              className="mt-0.5"
            />
            <div className="min-w-0">
              <label
                htmlFor={`book-${item.id}`}
                className={cn(
                  'block text-sm font-semibold text-foreground',
                  checked[item.id] && 'text-muted-foreground line-through',
                )}
              >
                {item.label}
              </label>
              {item.detail && (
                <p className="mt-0.5 text-sm/relaxed text-muted-foreground">{item.detail}</p>
              )}
              {item.link && (
                <p className="mt-1">
                  <ExtLink link={item.link} />
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
