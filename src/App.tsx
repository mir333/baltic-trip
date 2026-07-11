import { TopBar } from '@/components/TopBar'
import { Hero } from '@/components/Hero'
import { BookNow } from '@/components/BookNow'
import { DayTimeline } from '@/components/DayTimeline'
import { BeachSection } from '@/components/BeachSection'
import { BudgetSection } from '@/components/BudgetSection'
import { NotesSection } from '@/components/NotesSection'
import { LinksSection } from '@/components/LinksSection'

function App() {
  return (
    <div id="top">
      <TopBar />
      <main>
        <Hero />
        <BookNow />
        <DayTimeline />
        <BeachSection />
        <BudgetSection />
        <NotesSection />
        <LinksSection />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <p className="font-mono text-xs text-muted-foreground">
            Brno → Baltic → Alling · 1–14 August 2026 · drive safe, protect the beach day.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
