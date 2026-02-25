'use client'

import { useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PricingCard } from '@/components/pricing-card'
import { PRODUCTS } from '@/lib/products'
import Checkout from '@/components/checkout'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-balance text-3xl font-bold text-foreground md:text-5xl">
              Simple, transparent pricing
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
              Start free and scale as you grow. No hidden fees, no surprises.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {PRODUCTS.map((product) => (
              <PricingCard
                key={product.id}
                product={product}
                onSelectPlan={setSelectedPlan}
              />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />

      <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Complete your subscription</DialogTitle>
            <DialogDescription>
              Secure checkout powered by Stripe
            </DialogDescription>
          </DialogHeader>
          {selectedPlan && <Checkout productId={selectedPlan} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}
