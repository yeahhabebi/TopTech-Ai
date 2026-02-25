import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          AI-Powered Website Builder
        </div>

        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Describe it.{' '}
          <span className="text-primary">Build it.</span>
          <br />
          Ship it.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          Turn your ideas into production-ready websites in seconds. Just describe what you want and get beautiful React + Tailwind code instantly.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="gap-2 px-8" asChild>
            <Link href="/auth/sign-up">
              Start Building Free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="px-8" asChild>
            <Link href="#how-it-works">See How it Works</Link>
          </Button>
        </div>

        {/* Prompt preview mockup */}
        <div className="mx-auto mt-16 max-w-2xl">
          <div className="rounded-xl border border-border/60 bg-card/50 p-1 shadow-2xl shadow-primary/5">
            <div className="flex items-center gap-2 rounded-lg border border-border/40 bg-secondary/50 px-4 py-3">
              <Sparkles className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm text-muted-foreground">
                Build me a modern SaaS landing page with a hero, pricing, and testimonials...
              </span>
              <div className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
