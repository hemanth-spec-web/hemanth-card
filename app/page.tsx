import { CallingCard } from '@/components/calling-card'

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-4 sm:p-8">
      <CallingCard />
      <footer className="text-sm text-muted-foreground">© 2026 Hemanth Kumar</footer>
    </main>
  )
}
