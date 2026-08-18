import { PageHeroBanner, ServicesSection, TechStackSection } from '../components/Sections.jsx'

export default function ServicesPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow="Our Services"
        title="Scaling Capabilities Into Enterprise Success"
        subtitle="Full-spectrum engineering, custom software development, cloud infrastructure, and modern design."
      />
      <ServicesSection />
      <TechStackSection />
    </>
  )
}
