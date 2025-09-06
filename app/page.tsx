import { Navigation } from "@/components/Navigation"
import { Hero } from "@/components/Hero"
import { TrustLogos } from "@/components/TrustLogos"
import { Kpis } from "@/components/Kpis"
import { Services } from "@/components/Services"
import { CaseStudies } from "@/components/CaseStudies"
import { About } from "@/components/About"
import { TechStack } from "@/components/TechStack"
import { Testimonials } from "@/components/Testimonials"
import { ContactForm } from "@/components/ContactForm"
import { Footer } from "@/components/Footer"
import { siteData } from "@/data/site"

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteData.profile.name,
    jobTitle: siteData.profile.role,
    description: siteData.profile.summary,
    email: siteData.profile.email,
    telephone: siteData.profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteData.profile.location,
      addressCountry: "JP",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />
      <main className="pt-16">
        <Hero />
        <TrustLogos />
        <Kpis />
        <Services />
        <CaseStudies />
        <About />
        <TechStack />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
