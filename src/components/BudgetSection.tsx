import { budget, budgetTotal, moneyLevers, notWorthIt, upgrades } from '@/data/trip'
import { SectionHeading } from '@/components/shared'
import { CheckCircle, XCircle } from '@phosphor-icons/react'

export function BudgetSection() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <SectionHeading id="budget" eyebrow="Ceiling €3,000 all-in" title="Budget" />

      <div className="border border-border bg-card">
        <table className="w-full text-sm">
          <tbody className="divide-y divide-border">
            {budget.map((row) => (
              <tr key={row.item}>
                <td className="px-4 py-2.5 text-foreground/85">{row.item}</td>
                <td className="px-4 py-2.5 text-right font-mono text-xs font-semibold whitespace-nowrap text-foreground">
                  €{row.eur}
                </td>
              </tr>
            ))}
            <tr className="bg-muted/50">
              <td className="px-4 py-2.5 font-bold text-foreground">Total</td>
              <td className="px-4 py-2.5 text-right font-mono text-sm font-bold whitespace-nowrap text-amber-accent">
                €{budgetTotal.total}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="font-signage text-xs text-cz">What the budget buys back</h3>
          <ul className="mt-3 divide-y divide-border border border-border bg-card">
            {upgrades.map((u) => (
              <li key={u.item} className="flex items-baseline justify-between gap-3 px-3 py-2">
                <span className="flex items-baseline gap-2 text-sm text-foreground/85">
                  <CheckCircle weight="fill" className="size-4 shrink-0 translate-y-0.5 text-cz" />
                  {u.item}
                </span>
                <span className="font-mono text-xs font-semibold whitespace-nowrap text-foreground">
                  €{u.eur}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-signage text-xs text-destructive">Still not worth it</h3>
          <ul className="mt-3 divide-y divide-border border border-border bg-card">
            {notWorthIt.map((n) => (
              <li key={n} className="flex items-baseline gap-2 px-3 py-2 text-sm text-foreground/85">
                <XCircle
                  weight="fill"
                  className="size-4 shrink-0 translate-y-0.5 text-destructive/70"
                />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-signage text-xs text-amber-accent">Money levers that still apply</h3>
        <ol className="mt-3 space-y-2">
          {moneyLevers.map((l, i) => (
            <li key={l} className="flex gap-3 text-sm/relaxed text-foreground/85">
              <span className="font-mono text-xs font-bold text-amber-accent">{i + 1}.</span>
              {l}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
