"use client"

import { useEffect, useRef, useState } from "react"
import {
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Activity,
  BarChart3,
} from "lucide-react"

function RiskMeter({ score, visible }: { score: number; visible: boolean }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setCurrent((prev) => {
          if (prev >= score) { clearInterval(interval); return score }
          return prev + 1
        })
      }, 15)
      return () => clearInterval(interval)
    }, 300)
    return () => clearTimeout(timer)
  }, [visible, score])

  const angle = (current / 100) * 180 - 90
  const color = current > 70 ? "#ef4444" : current > 40 ? "#f59e0b" : "#10b981"

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-20 overflow-hidden">
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="var(--border)" strokeWidth="16" strokeLinecap="round" />
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={`${(current / 100) * 251.2} 251.2`}
            className="transition-all duration-500"
          />
          <line
            x1="100" y1="100" x2="100" y2="30"
            stroke="var(--foreground)"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${angle} 100 100)`}
            className="transition-all duration-300"
          />
          <circle cx="100" cy="100" r="6" fill="var(--foreground)" />
        </svg>
      </div>
      <div className="text-3xl font-bold text-foreground mt-2">{current}</div>
      <div className="text-xs text-muted-foreground">Composite Risk Score</div>
    </div>
  )
}

function MiniChart() {
  const data = [20, 35, 28, 52, 45, 60, 55, 72, 68, 48, 85, 72, 90, 82, 75]

  return (
    <div className="h-24 flex items-end gap-1">
      {data.map((val, i) => (
        <div
          key={i}
          className="flex-1 rounded-t bg-gradient-to-t from-primary/60 to-primary transition-all hover:from-primary/80"
          style={{ height: `${val}%`, animationDelay: `${i * 50}ms` }}
        />
      ))}
    </div>
  )
}

const transactions = [
  { id: "TXN-4821", amount: "$12,450", risk: "High", flag: "Velocity anomaly", color: "text-destructive" },
  { id: "TXN-4822", amount: "$890", risk: "Low", flag: "Normal pattern", color: "text-chart-4" },
  { id: "TXN-4823", amount: "$34,200", risk: "High", flag: "Structuring detected", color: "text-destructive" },
  { id: "TXN-4824", amount: "$2,100", risk: "Medium", flag: "New payee", color: "text-chart-5" },
  { id: "TXN-4825", amount: "$67,800", risk: "High", flag: "Unusual jurisdiction", color: "text-destructive" },
]

export function DashboardSection() {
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
    <section ref={ref} id="dashboard" className="relative py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Risk Intelligence Dashboard</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Enterprise-Grade Investigation Console
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A unified command center for fraud investigators, compliance officers, and risk managers.
          </p>
        </div>

        <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative rounded-2xl border border-border bg-card/50 backdrop-blur-xl shadow-2xl overflow-hidden">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-border px-6 py-3">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-foreground">AegisAI Risk Console</span>
                <span className="text-xs text-muted-foreground">v3.2.1</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-chart-4 animate-pulse" />
                <span className="text-xs text-chart-4 font-medium">System Active</span>
              </div>
            </div>

            <div className="p-6">
              {/* Stats row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { icon: Activity, label: "Active Cases", value: "342", change: "+12", color: "text-primary" },
                  { icon: AlertTriangle, label: "High Risk", value: "28", change: "+3", color: "text-destructive" },
                  { icon: CheckCircle2, label: "Auto-Resolved", value: "1,247", change: "+89", color: "text-chart-4" },
                  { icon: FileText, label: "SARs Filed", value: "156", change: "+7", color: "text-chart-5" },
                ].map((stat, i) => (
                  <div key={i} className="rounded-xl border border-border bg-muted/30 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      <span className="text-xs text-muted-foreground">{stat.label}</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <span className="text-xs text-chart-4">{stat.change} today</span>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Risk Meter */}
                <div className="rounded-xl border border-border bg-muted/30 p-6 flex flex-col items-center justify-center">
                  <RiskMeter score={73} visible={visible} />
                  <div className="mt-4 flex items-center gap-4">
                    {[
                      { label: "Low", color: "bg-chart-4" },
                      { label: "Medium", color: "bg-chart-5" },
                      { label: "High", color: "bg-destructive" },
                    ].map((t, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <div className={`h-2.5 w-2.5 rounded-full ${t.color}`} />
                        <span className="text-xs text-muted-foreground">{t.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Transaction Chart */}
                <div className="rounded-xl border border-border bg-muted/30 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">Suspicious Transactions</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Last 15 days</span>
                  </div>
                  <MiniChart />
                </div>

                {/* SAR Preview */}
                <div className="rounded-xl border border-border bg-muted/30 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">SAR Narrative Preview</span>
                  </div>
                  <div className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                    <p className="border-l-2 border-primary pl-3">
                      On 2026-01-15, the subject account (ACCT-****4821) exhibited anomalous transaction patterns
                      consistent with structuring behavior. A series of 7 deposits totaling $48,200 were made across
                      3 branches within a 72-hour window...
                    </p>
                    <div className="flex items-center gap-2 pt-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-chart-4" />
                      <span className="text-[10px] text-chart-4 font-medium">Auto-generated by AegisAI NLP Engine</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transaction Table */}
              <div className="mt-6 rounded-xl border border-border overflow-hidden">
                <div className="flex items-center justify-between bg-muted/30 px-4 py-3 border-b border-border">
                  <span className="text-sm font-medium text-foreground">Recent Flagged Transactions</span>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="divide-y divide-border">
                  {transactions.map((tx, i) => (
                    <div key={i} className="flex items-center justify-between px-4 py-3 hover:bg-muted/20 transition-colors">
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-mono text-foreground">{tx.id}</span>
                        <span className="text-sm text-muted-foreground">{tx.amount}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground">{tx.flag}</span>
                        <span className={`text-xs font-semibold ${tx.color}`}>{tx.risk}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
