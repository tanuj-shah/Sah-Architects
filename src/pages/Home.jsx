import HeroSection from '../sections/HeroSection'
import FeaturedProjects from '../sections/FeaturedProjects'
import AboutPreview from '../sections/AboutPreview'
import ServicesPreview from '../sections/ServicesPreview'
import PhilosophySection from '../sections/PhilosophySection'
import Testimonials from '../sections/Testimonials'
import ContactCTA from '../sections/ContactCTA'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <AboutPreview />
      <ServicesPreview />
      <PhilosophySection />
      <Testimonials />
      <ContactCTA />
    </>
  )
}
