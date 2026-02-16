"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, Play, TrendingUp, AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

function AnimatedDashboard() {
  const [riskScore, setRiskScore] = useState(0)
  const [casesProcessed, setCasesProcessed] = useState(0)

  useEffect(() => {
    const timer1 = setTimeout(() => {
      const interval = setInterval(() => {
        setRiskScore((prev) => {
          if (prev >= 87) { clearInterval(interval); return 87 }
          return prev + 1
        })
      }, 20)
      return () => clearInterval(interval)
    }, 500)

    const timer2 = setTimeout(() => {
      const interval = setInterval(() => {
        setCasesProcessed((prev) => {
          if (prev >= 2847) { clearInterval(interval); return 2847 }
          return prev + Math.floor(Math.random() * 50) + 10
        })
      }, 30)
      return () => clearInterval(interval)
    }, 800)

    return () => { clearTimeout(timer1); clearTimeout(timer2) }
  }, [])

  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0">
      <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-3xl" />
      <div className="relative rounded-2xl border border-border bg-card/50 backdrop-blur-xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-chart-4 animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground">LIVE MONITORING</span>
          </div>
          <span className="text-xs text-muted-foreground">Risk Intelligence Engine v3.2</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Risk Score</span>
            </div>
            <div className="text-3xl font-bold text-foreground">{riskScore}</div>
            <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-chart-4 via-chart-5 to-destructive transition-all duration-1000"
                style={{ width: `${riskScore}%` }}
              />
            </div>
          </div>
          <div className="rounded-xl border border-border bg-muted/30 p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-4 w-4 text-chart-4" />
              <span className="text-xs text-muted-foreground">Cases Today</span>
            </div>
            <div className="text-3xl font-bold text-foreground">{casesProcessed.toLocaleString()}</div>
            <div className="mt-2 flex items-center gap-1">
              <span className="text-xs text-chart-4">+12.5%</span>
              <TrendingUp className="h-3 w-3 text-chart-4" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { icon: AlertTriangle, label: "High Risk: INS-2847-FRD", status: "Escalated", color: "text-destructive", bg: "bg-destructive/10" },
            { icon: CheckCircle2, label: "Auto-Approved: CLM-1923", status: "Cleared", color: "text-chart-4", bg: "bg-chart-4/10" },
            { icon: ShieldCheck, label: "SAR Generated: TXN-4821", status: "Filed", color: "text-primary", bg: "bg-primary/10" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-lg border border-border bg-muted/20 px-4 py-3 transition-all hover:bg-muted/40"
              style={{ animationDelay: `${i * 200}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className={`rounded-lg p-1.5 ${item.bg}`}>
                  <item.icon className={`h-4 w-4 ${item.color}`} />
                </div>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
              <span className={`text-xs font-medium ${item.color}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)`,
          backgroundSize: '48px 48px',
          opacity: 0.3,
        }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 mb-8">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-primary">Barclays Hack-O-Hire 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground text-balance">
              AI-Powered Fraud Detection{" "}
              <span className="text-primary">{"&"}</span> SAR Automation
            </h1>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Eliminate manual investigation delays. Automate risk assessment. Generate
              regulator-compliant SAR narratives with explainable AI and full audit traceability.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-lg shadow-primary/25"
                asChild
              >
                <a href="#contact">
                  Request Enterprise Demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 border-border text-foreground hover:bg-muted/50"
                asChild
              >
                <a href="#workflow">
                  <Play className="h-4 w-4" />
                  View System Architecture
                </a>
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8">
              {[
                { value: "99.7%", label: "Detection Rate" },
                { value: "<2s", label: "Avg Response" },
                { value: "SOC2", label: "Certified" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <AnimatedDashboard />
          </div>
        </div>
      </div>
    </section>
  )
}
