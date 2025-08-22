import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { AboutSection } from "@/components/about-section"
import { UseCasesSection } from "@/components/use-cases-section"
import { MediaSection } from "@/components/media-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <UseCasesSection />
      <MediaSection />
      <Footer />
    </main>
  )
}
