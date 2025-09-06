import { Card, CardContent } from "@/components/ui/card"
import { siteData } from "@/data/site"

export function About() {
  return (
    <section id="about" className="py-16">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">自己紹介</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4">強み・経験</h3>
                  <p className="text-foreground leading-relaxed mb-4">{siteData.about.bio}</p>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">保有資格</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {siteData.about.certs.map((cert, index) => (
                        <li key={index}>• {cert}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4">提供プロセス</h3>
                  <div className="space-y-3">
                    {siteData.about.process.map((step, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <span className="text-sm text-foreground">{step}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
