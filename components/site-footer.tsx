import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">BuilderAI</span>
        </div>
        <nav className="flex items-center gap-6">
          <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
          <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Sign in
          </Link>
          <Link href="/auth/sign-up" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Get Started
          </Link>
        </nav>
        <p className="text-xs text-muted-foreground">
          {'Built with Next.js, Supabase & Stripe'}
        </p>
      </div>
    </footer>
  )
}
