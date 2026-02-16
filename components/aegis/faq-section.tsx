"use client"

import { useEffect, useRef, useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does AegisAI ensure SAR narrative compliance with FinCEN requirements?",
    answer: "Our NLP engine is trained on thousands of approved SAR narratives and incorporates FinCEN filing guidelines, BSA requirements, and institution-specific templates. Each generated narrative includes all required elements: subject identification, suspicious activity description, timeline of events, and supporting evidence references. Narratives undergo automated compliance checks before submission.",
  },
  {
    question: "What level of explainability does the AI risk scoring model provide?",
    answer: "AegisAI implements SHAP (SHapley Additive exPlanations) and LIME (Local Interpretable Model-agnostic Explanations) to provide feature-level attribution for every risk score. Investigators can see exactly which data points contributed to a classification decision, satisfying regulatory requirements for model transparency and auditability.",
  },
  {
    question: "How does the platform handle data privacy and cross-border compliance?",
    answer: "The platform enforces data residency controls with geo-fenced storage, implements GDPR and CCPA-compliant data handling workflows, and supports configurable data retention policies. All PII is encrypted at rest and in transit, with field-level encryption for sensitive attributes. Access is governed by role-based controls with full audit logging.",
  },
  {
    question: "Can AegisAI integrate with our existing case management system?",
    answer: "Yes. AegisAI provides RESTful APIs and event-driven integration adapters for major case management platforms including Actimize, Verafin, and custom internal systems. Our integration layer supports bi-directional data flow, allowing seamless case handoff, status synchronization, and evidence sharing between systems.",
  },
  {
    question: "What is the expected deployment timeline for a Tier 1 bank?",
    answer: "A typical enterprise deployment follows a phased approach: Phase 1 (4-6 weeks) covers core platform integration and data pipeline setup. Phase 2 (4-8 weeks) includes model calibration with historical data and parallel running alongside existing workflows. Phase 3 (2-4 weeks) handles production cutover with monitoring and performance validation.",
  },
  {
    question: "How does the continuous learning feedback loop work?",
    answer: "Investigators provide feedback on risk scores and SAR narratives through the platform interface. This feedback is aggregated, anonymized, and used in supervised retraining cycles. The model versioning system ensures full traceability of improvements, and A/B testing validates performance gains before any model update reaches production.",
  },
]

export function FAQSection() {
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
    <section ref={ref} id="faq" className="relative py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative mx-auto max-w-3xl px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-4">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Questions from Compliance Officers
          </h2>
        </div>

        <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-card/50 backdrop-blur-sm px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-sm font-medium text-foreground hover:text-primary transition-colors text-left py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
