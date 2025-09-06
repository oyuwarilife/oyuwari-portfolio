import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { siteData } from "@/data/site"

export function Services() {
  return (
    <section id="services" className="py-16">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">提供サービス</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              経営者の皆様が本業に集中できるよう、幅広い業務を代行いたします
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteData.services.map((service, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-destructive text-sm">課題</h4>
                    <p className="text-sm text-muted-foreground">{service.problem}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-primary text-sm">解決手段</h4>
                    <p className="text-sm text-foreground">{service.solution}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-accent text-sm">期待効果</h4>
                    <p className="text-sm font-medium text-foreground">{service.outcome}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">対応項目</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {service.items.map((item, itemIndex) => (
                        <li key={itemIndex}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
