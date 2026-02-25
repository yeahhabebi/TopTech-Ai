'use client'

import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import Link from 'next/link'
import type { Product } from '@/lib/products'

interface PricingCardProps {
  product: Product
  onSelectPlan: (productId: string) => void
}

export function PricingCard({ product, onSelectPlan }: PricingCardProps) {
  const priceDisplay = product.priceInCents === 0
    ? '$0'
    : `$${(product.priceInCents / 100).toFixed(0)}`

  return (
    <div
      className={`relative flex flex-col rounded-xl border p-8 ${
        product.popular
          ? 'border-primary bg-card shadow-lg shadow-primary/5'
          : 'border-border/50 bg-card/50'
      }`}
    >
      {product.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-foreground">{product.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{product.description}</p>
      </div>

      <div className="mb-8">
        <span className="text-4xl font-bold text-foreground">{priceDisplay}</span>
        {product.priceInCents > 0 && (
          <span className="text-muted-foreground">/month</span>
        )}
      </div>

      <ul className="mb-8 flex flex-1 flex-col gap-3">
        {product.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {feature}
          </li>
        ))}
      </ul>

      {product.priceInCents === 0 ? (
        <Button variant="outline" className="w-full" asChild>
          <Link href="/auth/sign-up">Get Started Free</Link>
        </Button>
      ) : (
        <Button
          className="w-full"
          variant={product.popular ? 'default' : 'outline'}
          onClick={() => onSelectPlan(product.id)}
        >
          Subscribe to {product.name}
        </Button>
      )}
    </div>
  )
}
