import { Fragment } from 'react'
import { routeStops, trip } from '@/data/trip'
import { countryBg } from '@/components/shared'
import { Badge } from '@/components/ui/badge'

const stats = [
  { label: 'days', value: '14' },
  { label: 'driving', value: '3 200 km' },
  { label: 'people', value: '6' },
  { label: 'ceiling', value: '€3 000' },
]

export function Hero() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-4xl px-4 pt-12 pb-10 sm:pt-16">
        <p className="font-signage text-xs text-amber-accent">{trip.subtitle}</p>
        <h1 className="font-display mt-3 text-5xl leading-[0.95] text-foreground sm:text-7xl">
          Brno
          <span className="text-amber-accent"> → </span>
          Baltic
          <span className="text-amber-accent"> → </span>
          Alling
        </h1>
        <p className="mt-4 max-w-xl text-base/relaxed text-muted-foreground">
          {trip.party}. {trip.vehicle}. North through Poland to the Baltic coast, ferry to
          Denmark, family in Alling near Ry, home through Germany.
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-card px-4 py-3">
              <dt className="font-signage text-[0.65rem] text-muted-foreground">{s.label}</dt>
              <dd className="font-mono text-xl font-semibold text-foreground">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 overflow-x-auto pb-1 [scrollbar-width:thin]">
          <ol className="flex w-max items-center gap-0 pr-4">
            {routeStops.map((stop, i) => (
              <Fragment key={`${stop.name}-${i}`}>
                {i > 0 && <li aria-hidden className="h-px w-6 shrink-0 bg-foreground/30" />}
                <li className="flex shrink-0 items-center gap-1.5">
                  <span className={`size-2 shrink-0 rounded-full ${countryBg[stop.country]}`} />
                  <span className="font-mono text-xs whitespace-nowrap text-foreground/80">
                    {stop.name}
                  </span>
                </li>
              </Fragment>
            ))}
          </ol>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {trip.themes.map((t) => (
            <Badge key={t} variant="outline" className="font-mono">
              {t}
            </Badge>
          ))}
        </div>

        <p className="mt-6 max-w-xl border-l-2 border-amber-accent pl-3 text-sm/relaxed text-foreground/80 italic">
          {trip.posture}
        </p>
      </div>
    </section>
  )
}
