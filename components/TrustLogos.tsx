import { siteData } from "@/data/site"

export function TrustLogos() {
  return (
    <section id="trust" className="py-8 bg-card">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="text-center space-y-6">
          <p className="text-sm text-muted-foreground">信頼いただいている企業様</p>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {siteData.trustLogos.map((logo, index) => (
              <div key={index} className="px-6 py-3 bg-background rounded-lg border">
                <span className="text-sm font-medium text-foreground">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
