"use client"

import { useEffect, useRef, useState } from "react"
import {
  Fingerprint,
  Brain,
  ScrollText,
  ShieldCheck,
  Lock,
  Eye,
} from "lucide-react"

const badges = [
  {
    icon: Fingerprint,
    title: "AML & KYC Integration Ready",
    description: "Seamless integration with existing AML/KYC systems for unified compliance workflows.",
  },
  {
    icon: Brain,
    title: "Explainable AI (XAI)",
    description: "Every model decision comes with transparent, human-readable explanations for auditors.",
  },
  {
    icon: ScrollText,
    title: "Immutable Audit Logs",
    description: "Tamper-proof, timestamped logging of every system action, decision, and data access event.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access Control",
    description: "Granular permissions ensure investigators, managers, and auditors access only authorized data.",
  },
  {
    icon: Lock,
    title: "Encrypted Data Architecture",
    description: "AES-256 encryption at rest, TLS 1.3 in transit, with dedicated key management per tenant.",
  },
  {
    icon: Eye,
    title: "Transparent Model Decisions",
    description: "Full decision traceability from input features to risk score, meeting regulatory requirements.",
  },
]

export function ComplianceSection() {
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
    <section ref={ref} id="compliance" className="relative py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Regulatory Compliance</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Built for Regulatory Confidence
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Designed from the ground up to meet and exceed the compliance standards demanded by financial regulators worldwide.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 transition-all duration-700 hover:border-chart-4/30 hover:shadow-lg hover:shadow-chart-4/5 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-xl bg-chart-4/10 p-3 transition-colors group-hover:bg-chart-4/20">
                  <badge.icon className="h-6 w-6 text-chart-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground mb-1.5">{badge.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{badge.description}</p>
                </div>
              </div>

              <div className="absolute top-4 right-4">
                <div className="flex items-center gap-1 rounded-full bg-chart-4/10 px-2 py-0.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-chart-4" />
                  <span className="text-[10px] font-medium text-chart-4">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
