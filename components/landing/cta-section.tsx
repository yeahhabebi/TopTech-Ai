import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <div className="rounded-2xl border border-border/50 bg-card/50 px-8 py-16 md:px-16">
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Ready to build something amazing?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted-foreground">
            Join thousands of developers who are shipping faster with AI-powered website generation.
          </p>
          <div className="mt-8">
            <Button size="lg" className="gap-2 px-8" asChild>
              <Link href="/auth/sign-up">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
