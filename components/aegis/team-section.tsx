"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Brain, Palette, Database, Shield } from "lucide-react"

const team = [
  {
    name: "Team Lead",
    role: "System Architect & Project Manager",
    icon: Shield,
    focus: "Architecture, integration, and strategic direction",
  },
  {
    name: "ML Engineer",
    role: "AI & Risk Model Development",
    icon: Brain,
    focus: "Risk scoring models, NLP SAR generation, XAI",
  },
  {
    name: "Backend Developer",
    role: "API & Data Pipeline Engineering",
    icon: Database,
    focus: "FastAPI services, data ingestion, audit logging",
  },
  {
    name: "Frontend Developer",
    role: "Dashboard & UI Development",
    icon: Palette,
    focus: "Investigation console, responsive design, UX",
  },
  {
    name: "Full Stack Developer",
    role: "Integration & Testing",
    icon: Code2,
    focus: "API integration, testing, deployment pipeline",
  },
]

export function TeamSection() {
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
    <section ref={ref} id="team" className="relative py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Hack-O-Hire Team</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            The Engineering Team Behind AegisAI
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A focused, cross-functional team combining expertise in AI, financial systems, and enterprise software.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {team.map((member, i) => (
            <div
              key={i}
              className={`relative rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-6 text-center transition-all duration-700 hover:border-primary/30 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="mb-4 inline-flex rounded-2xl bg-primary/10 p-4">
                <member.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{member.name}</h3>
              <p className="text-xs text-primary font-medium mt-1">{member.role}</p>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{member.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
