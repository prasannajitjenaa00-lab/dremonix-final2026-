import HeroSection from '../components/HeroSection.jsx'
import { HeroBannerSection, WhyChooseUsSection, ProcessSection, FAQSection, ContactSection } from '../components/Sections.jsx'

export default function HomePage({ onProjectClick }) {
  return (
    <>
      <HeroSection onProjectClick={onProjectClick} />
      <HeroBannerSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <FAQSection />
      <ContactSection />
    </>
  )
}
