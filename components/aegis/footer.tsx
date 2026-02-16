import { Shield } from "lucide-react"

const footerLinks = {
  Platform: ["Risk Engine", "SAR Generator", "Audit Trail", "Dashboard", "API Docs"],
  Compliance: ["AML/KYC", "Explainable AI", "Data Privacy", "GDPR", "SOC 2"],
  Company: ["About", "Team", "Careers", "Contact", "Blog"],
  Legal: ["Privacy Policy", "Terms of Service", "Security", "Cookie Policy"],
}

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Shield className="h-7 w-7 text-primary" />
              <span className="text-lg font-bold text-foreground tracking-tight">
                Aegis<span className="text-primary">AI</span>
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Automating Trust. Accelerating Compliance. Empowering Investigators.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-chart-4 animate-pulse" />
              <span className="text-xs text-chart-4 font-medium">All Systems Operational</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} AegisAI Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">Built for Barclays Hack-O-Hire 2026</span>
            <div className="h-3 w-px bg-border" />
            <span className="text-xs text-muted-foreground">Enterprise Grade Security</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
