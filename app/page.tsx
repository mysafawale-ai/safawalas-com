import { DynamicHeroSlider } from "@/components/dynamic-hero-slider"
import { DynamicAboutSection } from "@/components/dynamic-about-section"
import { DynamicContactForm } from "@/components/dynamic-contact-form"
import { GallerySection } from "@/components/gallery-section"
import { DynamicServicesSection } from "@/components/dynamic-services-section"
import { DynamicFooter } from "@/components/dynamic-footer"
import { Navigation } from "@/components/navigation"
import { WhatsAppFloat } from "@/components/whatsapp-float"

// Domain: safawalas.com
// Brand: Safawala us
// Location: us

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <DynamicHeroSlider location="us" />
      <DynamicAboutSection location="us" />
      <DynamicContactForm location="us" domain="safawalas.com" />
      <GallerySection />
      <DynamicServicesSection location="us" domain="safawalas.com" />
      <DynamicFooter location="us" domain="safawalas.com" />
      <WhatsAppFloat />
    </main>
  )
}
