import { Fragment } from 'react'
import { ArrowsSplit, Bed, Car, Star, Waves } from '@phosphor-icons/react'
import { countryNames, days, type Activity, type Day } from '@/data/trip'
import { countryBg, ExtLink, NavButton, SectionHeading, TipLine } from '@/components/shared'
import { cn } from '@/lib/utils'

function BorderCrossing({ from, to }: { from: Day; to: Day }) {
  return (
    <div className="relative flex items-center gap-3 py-1 pl-14 sm:pl-16" aria-hidden>
      <span className="font-signage text-[0.65rem] text-muted-foreground">
        {countryNames[from.country]} → {countryNames[to.country]} border
      </span>
      <span className="h-px flex-1 border-t border-dashed border-foreground/25" />
    </div>
  )
}

function ActivityCard({ activity: a }: { activity: Activity }) {
  return (
    <div className="border border-border bg-card p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="text-base font-bold text-foreground">{a.name}</h4>
        {a.slot && <span className="font-mono text-xs text-muted-foreground">{a.slot}</span>}
      </div>
      <p className="mt-1.5 text-sm/relaxed text-foreground/85">{a.desc}</p>
      {a.cost && <p className="mt-2 font-mono text-xs font-medium text-amber-accent">{a.cost}</p>}
      {a.tips && a.tips.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {a.tips.map((t) => (
            <TipLine key={t.text} tip={t} />
          ))}
        </ul>
      )}
      {(a.nav || (a.links && a.links.length > 0)) && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {a.nav && <NavButton query={a.nav} />}
          {a.links?.map((l) => <ExtLink key={l.url} link={l} />)}
        </div>
      )}
    </div>
  )
}

function DayCard({ day }: { day: Day }) {
  return (
    <article id={day.id} className="relative scroll-mt-20 pb-10 pl-14 sm:pl-16">
      {/* route ribbon segment */}
      <span
        aria-hidden
        className={cn('absolute top-0 bottom-0 left-4 w-1 sm:left-5', countryBg[day.country])}
      />
      {/* waypoint marker */}
      <span
        aria-hidden
        className={cn(
          'font-signage absolute top-0 left-1 flex size-7 items-center justify-center text-xs text-white sm:left-2',
          countryBg[day.country],
        )}
      >
        {day.num}
      </span>

      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-xs font-semibold text-muted-foreground">
          D{day.num} · {day.dow} {day.date}
        </span>
        {day.star && (
          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-amber-accent">
            <Star weight="fill" className="size-3.5" /> highlight
          </span>
        )}
        {day.beach && (
          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cz">
            <Waves weight="bold" className="size-3.5" /> water day
          </span>
        )}
      </header>
      <h3 className="font-display mt-1 text-2xl text-foreground sm:text-3xl">{day.title}</h3>

      {day.drive && (
        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-foreground/80">
          <Car weight="fill" className="size-4 shrink-0 text-muted-foreground" />
          <span className="font-semibold">{day.drive.km}</span>
          {day.drive.time && <span>· {day.drive.time}</span>}
          {day.drive.route && <span className="text-muted-foreground">· {day.drive.route}</span>}
        </p>
      )}

      <div className="mt-4 space-y-4">
        {day.activities.map((a) => (
          <ActivityCard key={a.name} activity={a} />
        ))}
      </div>

      {day.altTrack && (
        <div className="mt-4 border-l-2 border-amber-accent bg-accent/40 p-4">
          <h4 className="flex items-center gap-2 font-signage text-xs text-accent-foreground">
            <ArrowsSplit weight="bold" className="size-4 shrink-0" />
            {day.altTrack.title}
          </h4>
          {day.altTrack.note && (
            <p className="mt-2 text-sm/relaxed text-foreground/85">{day.altTrack.note}</p>
          )}
          {day.altTrack.activities.length > 0 && (
            <div className="mt-3 space-y-3">
              {day.altTrack.activities.map((a) => (
                <ActivityCard key={a.name} activity={a} />
              ))}
            </div>
          )}
        </div>
      )}

      {day.sleep && (
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Bed weight="fill" className="size-4" />
            <span className="font-mono text-xs font-semibold tracking-wide uppercase">Sleep</span>
          </span>
          <span className="text-foreground/85">{day.sleep}</span>
          {day.sleepNav && <NavButton query={day.sleepNav} label="Find it" />}
        </p>
      )}
    </article>
  )
}

export function DayTimeline() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <SectionHeading id="days" eyebrow="1–14 August 2026" title="Day by day" />
      <div>
        {days.map((day, i) => (
          <Fragment key={day.id}>
            {i > 0 && days[i - 1].country !== day.country && (
              <BorderCrossing from={days[i - 1]} to={day} />
            )}
            <DayCard day={day} />
          </Fragment>
        ))}
      </div>
    </section>
  )
}
