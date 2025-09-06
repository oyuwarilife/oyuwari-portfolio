import { siteData } from "@/data/site"

export function Kpis() {
  return (
    <section className="py-8">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteData.kpis.map((kpi, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-2xl md:text-3xl font-bold text-primary">{kpi.value}</div>
              <div className="text-sm text-muted-foreground">{kpi.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
