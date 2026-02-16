"use client"

import { useEffect, useRef, useState } from "react"
import {
  ShieldMinus,
  TrendingUp,
  MonitorSmartphone,
  AlertTriangle,
  Network,
} from "lucide-react"

const reasons = [
  {
    icon: ShieldMinus,
    title: "Reduces Regulatory Exposure",
    description: "Automated, consistent SAR filing with full audit trails minimizes compliance risk and regulatory penalties.",
  },
  {
    icon: TrendingUp,
    title: "Improves Investigator Productivity",
    description: "AI handles evidence collection and pattern analysis, freeing investigators to focus on complex high-risk cases.",
  },
  {
    icon: MonitorSmartphone,
    title: "Digitally Resolves Low-Risk Cases",
    description: "Automated triage and disposition of routine claims reduces manual workload by up to 60%.",
  },
  {
    icon: AlertTriangle,
    title: "Escalates Only High-Risk Cases",
    description: "Intelligent risk scoring ensures investigator attention is directed where it matters most.",
  },
  {
    icon: Network,
    title: "Strengthens Fraud Defense Ecosystem",
    description: "Continuous learning from investigator feedback creates a compounding improvement in detection accuracy.",
  },
]

export function EnterpriseSection() {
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
    <section ref={ref} className="relative py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Strategic Value</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Designed for Scalable Enterprise Deployment
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            AegisAI aligns with Barclays&apos; digital transformation objectives and delivers measurable business outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={i}
              className={`relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 text-center transition-all duration-700 hover:border-primary/30 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                <reason.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
