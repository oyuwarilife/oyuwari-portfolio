import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { siteData } from "@/data/site"

export function CaseStudies() {
  return (
    <section id="cases" className="py-16 bg-card">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">実績・事例</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">具体的な成果をご紹介いたします</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteData.cases.map((caseStudy, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">{caseStudy.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">背景</h4>
                    <p className="text-sm text-muted-foreground">{caseStudy.context}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">取り組み</h4>
                    <ul className="text-sm text-foreground space-y-1">
                      {caseStudy.actions.map((action, actionIndex) => (
                        <li key={actionIndex}>• {action}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-primary text-sm">成果</h4>
                    <p
                      className="text-sm font-medium text-foreground"
                      dangerouslySetInnerHTML={{ __html: caseStudy.result }}
                    />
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
