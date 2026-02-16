"use client"

import { useEffect, useRef, useState } from "react"
import {
  Monitor,
  Server,
  Brain,
  Database,
  Plug,
  Lock,
  ArrowRight,
} from "lucide-react"

const layers = [
  {
    icon: Monitor,
    title: "Frontend",
    tech: "React / Enterprise UI",
    description: "Responsive dashboard with real-time updates, role-based views, and accessibility compliance.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: Server,
    title: "Backend",
    tech: "Python / FastAPI",
    description: "High-performance async API layer with request validation, rate limiting, and microservice orchestration.",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
  {
    icon: Brain,
    title: "AI Layer",
    tech: "ML Risk Models + NLP SAR Generator",
    description: "Ensemble risk scoring models with NLP-driven SAR narrative generation and explainability modules.",
    color: "text-chart-5",
    bg: "bg-chart-5/10",
    border: "border-chart-5/20",
  },
  {
    icon: Database,
    title: "Data Store",
    tech: "Secure Cloud Storage",
    description: "Encrypted relational and document stores with automated backup, replication, and disaster recovery.",
    color: "text-chart-4",
    bg: "bg-chart-4/10",
    border: "border-chart-4/20",
  },
  {
    icon: Plug,
    title: "Integration",
    tech: "Core Banking & Insurance APIs",
    description: "RESTful and event-driven adapters for Barclays core systems, policy management, and claims platforms.",
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    border: "border-chart-3/20",
  },
  {
    icon: Lock,
    title: "Security",
    tech: "End-to-End Encryption",
    description: "Zero-trust architecture with mTLS, RBAC, secret rotation, and comprehensive intrusion detection.",
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/20",
  },
]

export function ArchitectureSection() {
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
    <section ref={ref} id="architecture" className="relative py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Technology Architecture</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Enterprise-Ready Technology Stack
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A modular, secure, and scalable architecture designed for deployment within regulated financial environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {layers.map((layer, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl border ${layer.border} bg-card/50 backdrop-blur-sm p-6 transition-all duration-700 hover:shadow-lg ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`rounded-xl ${layer.bg} p-3`}>
                  <layer.icon className={`h-6 w-6 ${layer.color}`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{layer.title}</h3>
                  <p className="text-xs font-mono text-muted-foreground">{layer.tech}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{layer.description}</p>

              {i < layers.length - 1 && (
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 hidden lg:block">
                  <ArrowRight className="h-4 w-4 text-muted-foreground rotate-90 lg:rotate-0" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
