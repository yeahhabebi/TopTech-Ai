import { MessageSquare, Cpu, Rocket } from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Describe Your Vision',
    description: 'Tell BuilderAI what kind of website you want. Be as detailed or as vague as you like.',
  },
  {
    icon: Cpu,
    step: '02',
    title: 'AI Generates Code',
    description: 'Our engine analyzes your prompt and composes clean React + Tailwind components in real time.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Preview & Export',
    description: 'See the live result instantly, make adjustments, then export production-ready code.',
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Three steps to launch
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            From idea to deployed website in minutes, not weeks.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.step} className="relative text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                Step {step.step}
              </div>
              <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
