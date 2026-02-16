"use client"

import { useEffect, useRef, useState } from "react"
import {
  Upload,
  BrainCircuit,
  Gauge,
  FileText,
  ClipboardCheck,
  Users,
  RotateCw,
} from "lucide-react"

const features = [
  {
    icon: Upload,
    title: "Secure Evidence Upload Portal",
    description: "End-to-end encrypted document ingestion with multi-format support and automatic metadata extraction.",
  },
  {
    icon: BrainCircuit,
    title: "Behavioral & Transaction Pattern Analysis",
    description: "ML-driven pattern recognition across behavioral signals, transaction flows, and historical claims data.",
  },
  {
    icon: Gauge,
    title: "AI Risk Engine",
    description: "Real-time risk classification into Low, Medium, and High tiers using ensemble model scoring.",
  },
  {
    icon: FileText,
    title: "Automated SAR Narrative Generator",
    description: "NLP-powered generation of regulator-compliant SAR narratives with explainable decision rationale.",
  },
  {
    icon: ClipboardCheck,
    title: "Full Audit Trail & Compliance Logging",
    description: "Immutable, timestamped audit logs for every action, decision, and model inference in the pipeline.",
  },
  {
    icon: Users,
    title: "Human-in-the-Loop Oversight",
    description: "Investigators retain full control with escalation workflows, manual overrides, and approval gates.",
  },
  {
    icon: RotateCw,
    title: "Continuous Learning Feedback Loop",
    description: "Investigator feedback directly improves model accuracy through supervised retraining cycles.",
  },
]

export function SolutionSection() {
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
    <section ref={ref} id="solution" className="relative py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Our AI-Driven Solution</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            A Unified Intelligent Investigation Platform
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Seven core capabilities that transform fraud investigation from manual bottleneck to automated intelligence pipeline.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 transition-all duration-700 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 80 + 200}ms` }}
            >
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}

          {/* CTA card */}
          <div
            className={`relative rounded-2xl border border-primary/30 bg-primary/5 p-6 flex flex-col items-center justify-center text-center transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
              <BrainCircuit className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">See It in Action</h3>
            <p className="text-sm text-muted-foreground mb-4">Schedule a live walkthrough of the entire platform.</p>
            <a
              href="#contact"
              className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Book a Demo &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
