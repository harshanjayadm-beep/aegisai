"use client"

import { useEffect, useRef, useState } from "react"
import { Zap, FileCheck, Target, TrendingDown, ClipboardCheck } from "lucide-react"

const metrics = [
  { icon: Zap, value: 65, suffix: "%", label: "Faster Case Resolution", description: "Reduce average investigation time from 72 hours to under 25 hours." },
  { icon: FileCheck, value: 45, suffix: "%", label: "Reduction in Manual Reporting", description: "Automated SAR generation eliminates repetitive narrative drafting." },
  { icon: Target, value: 99, suffix: "%", label: "SAR Narrative Consistency", description: "NLP-generated narratives meet regulatory standards every time." },
  { icon: TrendingDown, value: 30, suffix: "%", label: "Fraud Loss Reduction", description: "Early detection and automated escalation prevent financial losses." },
  { icon: ClipboardCheck, value: 100, suffix: "%", label: "Audit Traceability", description: "Complete, immutable audit trail for every case and decision." },
]

function AnimatedCounter({ target, suffix, visible }: { target: number; suffix: string; visible: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!visible) return
    let frame: number
    const start = performance.now()
    const duration = 2000

    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [visible, target])

  return (
    <span className="text-5xl lg:text-6xl font-bold text-foreground tabular-nums">
      {count}{suffix}
    </span>
  )
}

export function MetricsSection() {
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
    <section ref={ref} id="impact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute inset-0 bg-primary/[0.02]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Business Impact</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Measurable Results, Immediate Value
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Quantified outcomes from pilot deployments across banking and insurance institutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className={`relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 text-center transition-all duration-700 hover:border-primary/30 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                <metric.icon className="h-6 w-6 text-primary" />
              </div>
              <AnimatedCounter target={metric.value} suffix={metric.suffix} visible={visible} />
              <div className="mt-2 text-sm font-semibold text-foreground">{metric.label}</div>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
