import { Card, CardContent } from "@/components/ui/card"
import { siteData } from "@/data/site"

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">お客様の声</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {siteData.testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <blockquote className="text-foreground leading-relaxed mb-4">「{testimonial.quote}」</blockquote>
                  <div className="text-right">
                    <p className="font-medium text-sm text-foreground">{testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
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
