import { PageHeroBanner, AboutSection, TeamSection } from '../components/Sections.jsx'

export default function AboutPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="About Us"
        title="Your one-stop solution for all your business needs"
        subtitle="We are a team of innovators, creators, and problem-solvers dedicated to building cutting-edge technology solutions that drive real business growth."
      />
      <AboutSection />
      <TeamSection />
    </>
  )
}
