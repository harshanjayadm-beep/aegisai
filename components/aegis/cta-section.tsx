"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight, Building2, Mail, User, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="contact" className="relative py-32">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute inset-0 bg-primary/[0.02]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">Get Started</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Reimagine Financial Crime Investigation with AI
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Partner with AegisAI to transform your fraud investigation operations. Our team will walk you through
              a live demonstration tailored to your institution&apos;s specific compliance requirements.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Personalized platform walkthrough",
                "ROI projection for your institution",
                "Technical architecture review",
                "Integration feasibility assessment",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {submitted ? (
              <div className="rounded-2xl border border-chart-4/30 bg-chart-4/5 p-12 text-center">
                <div className="inline-flex rounded-2xl bg-chart-4/10 p-4 mb-4">
                  <ArrowRight className="h-8 w-8 text-chart-4" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Request Received</h3>
                <p className="text-sm text-muted-foreground">Our enterprise team will contact you within 24 hours to schedule your demo.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="rounded-2xl border border-border bg-card/50 backdrop-blur-xl p-8 space-y-5"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">Request Enterprise Demo</h3>

                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm text-muted-foreground">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      id="name"
                      required
                      className="w-full rounded-lg border border-border bg-muted/30 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      placeholder="Full Name"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm text-muted-foreground">Work Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-border bg-muted/30 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      placeholder="example@barclays.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="company" className="text-sm text-muted-foreground">Institution</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      id="company"
                      required
                      className="w-full rounded-lg border border-border bg-muted/30 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                      placeholder="Barclays"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm text-muted-foreground">Additional Context</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <textarea
                      id="message"
                      rows={3}
                      className="w-full rounded-lg border border-border bg-muted/30 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
                      placeholder="Tell us about your current investigation workflow..."
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-lg shadow-primary/25"
                >
                  Partner with AegisAI
                  <ArrowRight className="h-4 w-4" />
                </Button>

                <p className="text-[10px] text-muted-foreground text-center">
                  By submitting, you agree to AegisAI&apos;s privacy policy and terms of service.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
