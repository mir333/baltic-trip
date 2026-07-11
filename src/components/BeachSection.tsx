import { Waves } from '@phosphor-icons/react'
import { beachDays, waterNote } from '@/data/trip'
import { SectionHeading } from '@/components/shared'

export function BeachSection() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <SectionHeading
          id="beach"
          eyebrow="Protect these"
          title="Beach, swimming & sandcastles"
        />
        <p className="-mt-3 mb-5 max-w-xl text-sm/relaxed text-muted-foreground">
          The plan is otherwise a march. These are the water days; protect them.
        </p>
        <ul className="divide-y divide-border border border-border">
          {beachDays.map((b) => (
            <li key={b.day} className="grid gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[7rem_12rem_1fr]">
              <span className="font-mono text-xs font-semibold text-cz">{b.day}</span>
              <span className="text-sm font-bold text-foreground">{b.where}</span>
              <span className="text-sm/relaxed text-foreground/80">{b.notes}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex max-w-2xl gap-2 text-sm/relaxed text-muted-foreground">
          <Waves weight="bold" className="mt-0.5 size-4 shrink-0 text-cz" />
          <span>{waterNote}</span>
        </p>
      </div>
    </section>
  )
}
