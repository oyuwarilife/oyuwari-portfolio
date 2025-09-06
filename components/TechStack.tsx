import { Card, CardContent } from "@/components/ui/card"
import { siteData } from "@/data/site"

export function TechStack() {
  return (
    <section id="stack" className="py-16 bg-card">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">使用ツール・スキル</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              効率的な業務遂行のため、各種ツールを活用いたします
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {siteData.stack.map((tool, index) => (
              <Card key={index}>
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary font-bold text-lg">{tool.charAt(0)}</span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{tool}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              ※軽微な業務に限り、GAS/Zapier/Notion連携による自動化も対応いたします
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
