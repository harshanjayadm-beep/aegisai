"use client"

import { AIBackground } from "@/components/aegis/ai-background"
import { Navbar } from "@/components/aegis/navbar"
import { HeroSection } from "@/components/aegis/hero-section"
import { ProblemSection } from "@/components/aegis/problem-section"
import { SolutionSection } from "@/components/aegis/solution-section"
import { WorkflowSection } from "@/components/aegis/workflow-section"
import { DashboardSection } from "@/components/aegis/dashboard-section"
import { ComplianceSection } from "@/components/aegis/compliance-section"
import { MetricsSection } from "@/components/aegis/metrics-section"
import { ArchitectureSection } from "@/components/aegis/architecture-section"
import { EnterpriseSection } from "@/components/aegis/enterprise-section"
import { TeamSection } from "@/components/aegis/team-section"
import { FAQSection } from "@/components/aegis/faq-section"
import { CTASection } from "@/components/aegis/cta-section"
import { Footer } from "@/components/aegis/footer"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <AIBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <ProblemSection />
          <SolutionSection />
          <WorkflowSection />
          <DashboardSection />
          <ComplianceSection />
          <MetricsSection />
          <ArchitectureSection />
          <EnterpriseSection />
          <TeamSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </div>
  )
}
