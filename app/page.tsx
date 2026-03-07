import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import HeroSection from "@/components/sections/HeroSection"
import FeaturedProperties from "@/components/sections/FeaturedProperties"
import AboutSection from "@/components/sections/AboutSection"
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import CTASection from "@/components/sections/CTASection"
import ContactPreview from "@/components/sections/ContactPreview"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedProperties />
        <AboutSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <CTASection />
        <ContactPreview />
      </main>
      <Footer />
    </>
  )
}
