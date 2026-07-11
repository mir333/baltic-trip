import type { ReactNode } from 'react'
import {
  ArrowSquareOut,
  CheckCircle,
  Coins,
  Info,
  NavigationArrow,
  Warning,
  XCircle,
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import type { Country, SiteLink, Tip, TipKind } from '@/data/trip'
import { directionsUrl } from '@/data/trip'

export const countryBg: Record<Country, string> = {
  CZ: 'bg-cz',
  PL: 'bg-pl',
  DE: 'bg-de',
  DK: 'bg-dk',
}

export const countryText: Record<Country, string> = {
  CZ: 'text-cz',
  PL: 'text-pl',
  DE: 'text-de',
  DK: 'text-dk',
}

const tipStyles: Record<TipKind, { icon: ReactNode; className: string }> = {
  money: { icon: <Coins weight="fill" />, className: 'text-amber-accent' },
  warn: { icon: <Warning weight="fill" />, className: 'text-destructive' },
  do: { icon: <CheckCircle weight="fill" />, className: 'text-cz' },
  skip: { icon: <XCircle weight="fill" />, className: 'text-muted-foreground' },
  info: { icon: <Info weight="fill" />, className: 'text-muted-foreground' },
}

export function TipLine({ tip }: { tip: Tip }) {
  const s = tipStyles[tip.kind]
  return (
    <li className="flex gap-2 text-sm/relaxed">
      <span className={cn('mt-1 shrink-0 [&>svg]:size-4', s.className)}>{s.icon}</span>
      <span className="text-foreground/90">{tip.text}</span>
    </li>
  )
}

export function NavButton({ query, label = 'Navigate' }: { query: string; label?: string }) {
  return (
    <a
      href={directionsUrl(query)}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 border border-border bg-background px-2.5 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:border-amber-accent hover:text-amber-accent"
    >
      <NavigationArrow weight="fill" className="size-3.5" />
      {label}
    </a>
  )
}

export function ExtLink({ link }: { link: SiteLink }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cz underline decoration-cz/30 underline-offset-4 transition-colors hover:decoration-cz"
    >
      <ArrowSquareOut className="size-3.5 shrink-0" />
      {link.label}
    </a>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id?: string
  eyebrow: string
  title: string
}) {
  return (
    <header id={id} className="mb-6 scroll-mt-24">
      <p className="font-signage text-xs text-amber-accent">{eyebrow}</p>
      <h2 className="font-display mt-1 text-3xl text-foreground sm:text-4xl">{title}</h2>
    </header>
  )
}
