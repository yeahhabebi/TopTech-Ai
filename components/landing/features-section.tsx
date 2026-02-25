import { Zap, Code2, Eye, Download, Shield, Layers } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Instant Generation',
    description: 'Describe your website in natural language and get production-ready code in seconds.',
  },
  {
    icon: Code2,
    title: 'React + Tailwind',
    description: 'Every generation outputs clean, modern React components styled with Tailwind CSS.',
  },
  {
    icon: Eye,
    title: 'Live Preview',
    description: 'See your website come to life in real-time with our built-in preview panel.',
  },
  {
    icon: Download,
    title: 'Code Export',
    description: 'Download your generated code as production-ready files, ready to deploy anywhere.',
  },
  {
    icon: Shield,
    title: 'Secure by Default',
    description: 'Built on Supabase with row-level security. Your projects are safe and private.',
  },
  {
    icon: Layers,
    title: 'Multiple Templates',
    description: 'Landing pages, portfolios, blogs, dashboards, and more template categories to choose from.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Everything you need to build fast
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            A complete toolkit for turning ideas into live websites, powered by intelligent code generation.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border/50 bg-card/50 p-6 transition-colors hover:border-primary/30 hover:bg-card"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
