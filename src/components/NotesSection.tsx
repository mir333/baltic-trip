import { campingNote, traps, verifyList } from '@/data/trip'
import { ExtLink, SectionHeading } from '@/components/shared'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function NotesSection() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <SectionHeading id="notes" eyebrow="Read before each day" title="Traps & notes" />

        <h3 className="font-signage text-xs text-destructive">Opening-hours traps</h3>
        <ul className="mt-3 divide-y divide-border border border-border">
          {traps.map((t) => (
            <li key={t.label} className="grid gap-x-4 gap-y-0.5 px-4 py-2.5 sm:grid-cols-[11rem_1fr]">
              <span className="font-mono text-xs font-semibold text-foreground">{t.label}</span>
              <span className="text-sm/relaxed text-foreground/80">{t.detail}</span>
            </li>
          ))}
        </ul>

        <Accordion type="multiple" className="mt-8 border border-border">
          <AccordionItem value="camping" className="px-4">
            <AccordionTrigger className="font-signage text-xs hover:no-underline">
              {campingNote.title}
            </AccordionTrigger>
            <AccordionContent className="space-y-3 text-sm/relaxed text-foreground/85">
              <p>{campingNote.body}</p>
              <ExtLink link={campingNote.link} />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="verify" className="border-t px-4">
            <AccordionTrigger className="font-signage text-xs hover:no-underline">
              Still to verify ({verifyList.length})
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2">
                {verifyList.map((v) => (
                  <li key={v} className="flex gap-2 text-sm/relaxed text-foreground/85">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 bg-amber-accent" />
                    {v}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
