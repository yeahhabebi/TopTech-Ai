export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  plan: 'free' | 'pro' | 'enterprise'
  features: string[]
  generationsPerMonth: number
  popular?: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: 'free-plan',
    name: 'Free',
    description: 'Get started with basic website generation',
    priceInCents: 0,
    plan: 'free',
    generationsPerMonth: 5,
    features: [
      '5 generations per month',
      '3 projects',
      'Basic templates',
      'Code export',
      'Community support',
    ],
  },
  {
    id: 'pro-plan',
    name: 'Pro',
    description: 'For developers who ship fast',
    priceInCents: 1900,
    plan: 'pro',
    generationsPerMonth: 100,
    popular: true,
    features: [
      '100 generations per month',
      'Unlimited projects',
      'All templates',
      'Code export',
      'Priority support',
      'Live preview',
    ],
  },
  {
    id: 'enterprise-plan',
    name: 'Enterprise',
    description: 'For teams and agencies',
    priceInCents: 4900,
    plan: 'enterprise',
    generationsPerMonth: -1,
    features: [
      'Unlimited generations',
      'Unlimited projects',
      'All templates',
      'Code export',
      'Dedicated support',
      'Custom templates',
      'Team collaboration',
    ],
  },
]
