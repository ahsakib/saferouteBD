import { translations } from "@/lib/i18n"
import { AlertCircle, CheckCircle2, Navigation } from "lucide-react"

interface HowItWorksProps {
  language: "en" | "bn"
}

export function HowItWorks({ language }: HowItWorksProps) {
  const t = translations[language]

  const steps = [
    {
      icon: AlertCircle,
      title: t.howItWorks.step1.title,
      description: t.howItWorks.step1.desc,
      color: "text-destructive",
    },
    {
      icon: CheckCircle2,
      title: t.howItWorks.step2.title,
      description: t.howItWorks.step2.desc,
      color: "text-accent",
    },
    {
      icon: Navigation,
      title: t.howItWorks.step3.title,
      description: t.howItWorks.step3.desc,
      color: "text-primary",
    },
  ]

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
            {t.howItWorks.title}
          </h2>
          <div className="w-8 md:w-12 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-6 md:p-8 border border-border hover:shadow-lg transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-8 md:w-10 h-8 md:h-10 ${step.color}`} />
                  <span className="text-xl md:text-2xl font-bold text-muted-foreground">{index + 1}</span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
