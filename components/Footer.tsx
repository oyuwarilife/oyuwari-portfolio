import { siteData } from "@/data/site"

export function Footer() {
  return (
    <footer className="py-8 border-t bg-background">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">© 2024 {siteData.profile.name}. All rights reserved.</p>
          </div>
          <div className="flex gap-4 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary">
              プライバシーポリシー
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary">
              利用規約
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
