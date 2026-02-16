"use client"

import { useEffect, useRef, useState } from "react"
import { Clock, FileWarning, Scale, DollarSign } from "lucide-react"

const painPoints = [
  {
    icon: Clock,
    title: "Manual Evidence Collection Delays",
    stat: "72hrs",
    statLabel: "Avg. investigation time",
    description: "Investigators spend days manually gathering evidence across siloed systems, delaying resolution and increasing exposure.",
  },
  {
    icon: FileWarning,
    title: "Inconsistent SAR Narrative Drafting",
    stat: "34%",
    statLabel: "Error rate in manual SARs",
    description: "Human-drafted SAR narratives lack consistency, increasing rejection risk from regulators and compliance auditors.",
  },
  {
    icon: Scale,
    title: "Regulatory Compliance Risks",
    stat: "$14M",
    statLabel: "Avg. non-compliance penalty",
    description: "Failure to file timely and accurate SARs exposes institutions to severe regulatory penalties and reputational damage.",
  },
  {
    icon: DollarSign,
    title: "High Fraud Losses & Backlog",
    stat: "3.2x",
    statLabel: "Case backlog growth YoY",
    description: "Rising claim volumes overwhelm investigation teams, leading to missed fraud and significant financial losses.",
  },
]

export function ProblemSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="problem" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">The Industry Problem</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Manual Investigation is Costing Millions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Financial institutions face mounting challenges with legacy investigation workflows that fail to scale.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 transition-all duration-700 hover:border-destructive/30 hover:bg-destructive/5 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="mb-4 inline-flex rounded-xl bg-destructive/10 p-3">
                <point.icon className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{point.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{point.description}</p>
              <div className="pt-4 border-t border-border">
                <div className="text-3xl font-bold text-destructive">{point.stat}</div>
                <div className="text-xs text-muted-foreground mt-1">{point.statLabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
