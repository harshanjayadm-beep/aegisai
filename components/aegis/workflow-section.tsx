"use client"

import { useEffect, useRef, useState } from "react"
import {
  FileUp,
  Database,
  Cpu,
  Brain,
  Gauge,
  GitBranch,
  CheckCircle2,
  Eye,
  AlertTriangle,
  Smartphone,
  FileText,
  Building2,
  RotateCw,
  ArrowRight,
  ArrowDown,
} from "lucide-react"

const mainSteps = [
  { icon: FileUp, label: "Claim Submitted", color: "text-primary", bg: "bg-primary/10" },
  { icon: Database, label: "Data Collection", color: "text-accent", bg: "bg-accent/10", sub: "Policy, Claims, Medical, Financial, Behavioral" },
  { icon: Cpu, label: "Feature Engineering", color: "text-chart-3", bg: "bg-chart-3/10" },
  { icon: Brain, label: "Rule Engine + AI Risk Engine", color: "text-primary", bg: "bg-primary/10" },
  { icon: Gauge, label: "Risk Scoring", color: "text-chart-5", bg: "bg-chart-5/10" },
  { icon: GitBranch, label: "Decision Orchestrator", color: "text-chart-4", bg: "bg-chart-4/10" },
]

const branches = [
  {
    tier: "Low Risk",
    color: "text-chart-4",
    bg: "bg-chart-4/10",
    border: "border-chart-4/30",
    steps: [
      { icon: CheckCircle2, label: "Auto Approval" },
    ],
  },
  {
    tier: "Medium Risk",
    color: "text-chart-5",
    bg: "bg-chart-5/10",
    border: "border-chart-5/30",
    steps: [
      { icon: Eye, label: "Manual Review" },
    ],
  },
  {
    tier: "High Risk",
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    steps: [
      { icon: AlertTriangle, label: "Field Investigation" },
      { icon: Smartphone, label: "Investigator App" },
      { icon: FileText, label: "Final Report" },
      { icon: Building2, label: "Bank/Insurer" },
    ],
  },
]

export function WorkflowSection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="workflow" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">System Workflow</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            End-to-End Investigation Pipeline
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            From claim submission to final disposition, every step is automated, audited, and optimized.
          </p>
        </div>

        {/* Main pipeline */}
        <div className={`mb-16 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex flex-wrap justify-center items-center gap-3 lg:gap-0">
            {mainSteps.map((step, i) => (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-center text-center w-36">
                  <div className={`rounded-2xl ${step.bg} p-4 mb-3 border border-border transition-transform hover:scale-105`}>
                    <step.icon className={`h-7 w-7 ${step.color}`} />
                  </div>
                  <span className="text-sm font-medium text-foreground">{step.label}</span>
                  {step.sub && (
                    <span className="text-[10px] text-muted-foreground mt-1 max-w-28 leading-tight">{step.sub}</span>
                  )}
                </div>
                {i < mainSteps.length - 1 && (
                  <ArrowRight className="h-5 w-5 text-muted-foreground mx-1 hidden lg:block flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Arrow Down */}
        <div className={`flex justify-center mb-8 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex flex-col items-center gap-2">
            <ArrowDown className="h-6 w-6 text-muted-foreground animate-bounce" />
            <span className="text-xs text-muted-foreground font-medium">Decision Split</span>
          </div>
        </div>

        {/* Branch paths */}
        <div className={`grid md:grid-cols-3 gap-6 transition-all duration-700 delay-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {branches.map((branch, i) => (
            <div
              key={i}
              className={`rounded-2xl border ${branch.border} ${branch.bg} p-6 transition-transform hover:scale-[1.02]`}
            >
              <div className={`text-sm font-bold ${branch.color} mb-4 uppercase tracking-wider`}>
                {branch.tier}
              </div>
              <div className="space-y-3">
                {branch.steps.map((step, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <div className="rounded-lg bg-card/50 p-2 border border-border">
                      <step.icon className={`h-4 w-4 ${branch.color}`} />
                    </div>
                    <span className="text-sm font-medium text-foreground">{step.label}</span>
                    {j < branch.steps.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-muted-foreground ml-auto" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Feedback loop */}
        <div className={`mt-12 flex justify-center transition-all duration-700 delay-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/5 px-6 py-3">
            <RotateCw className="h-5 w-5 text-primary animate-spin" style={{ animationDuration: '4s' }} />
            <span className="text-sm font-medium text-foreground">Human Feedback Loop: Continuous Model Improvement</span>
          </div>
        </div>
      </div>
    </section>
  )
}
