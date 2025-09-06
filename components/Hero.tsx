import { Button } from "@/components/ui/button"
import { siteData } from "@/data/site"
import Image from "next/image"

export function Hero() {
  return (
    <section id="hero" className="py-16 md:py-24">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">{siteData.profile.name}</h1>
              <p className="text-xl text-muted-foreground">{siteData.profile.role}</p>
              <p className="text-lg text-foreground leading-relaxed">
                <strong>即レス×秘密保持×再現性のある運用設計</strong>で、経営者の右腕として生産性を最大化いたします。
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">{siteData.profile.summary}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <a href="#contact">お問い合わせ</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#services">サービス詳細</a>
              </Button>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>📍 {siteData.profile.location}</p>
              <p>⏰ {siteData.profile.availability}</p>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-80 h-80 rounded-lg overflow-hidden bg-card">
              <Image src="/professional-japanese-woman-virtual-assistant-port.jpg" alt="おゆわり - オンライン秘書" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
