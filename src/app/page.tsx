import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { ProductSection } from '@/components/ProductSection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'
import { categories } from '@/data/products'

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <AboutSection />
      {categories.map((category, i) => (
        <ProductSection key={category.id} category={category} index={i} />
      ))}
      <ContactSection />
      <Footer />
    </>
  )
}
