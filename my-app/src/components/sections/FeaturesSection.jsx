import { FEATURES } from '../../data/courseData'
import FeatureCard from '../ui/FeatureCard'
import SectionHeading from '../ui/SectionHeading'

function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-gradient-to-b from-[#FAFCFB] to-[#F1F7F4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why TechStart"
          title="Designed Around How Students Actually Learn"
          subtitle="Clear lessons, interactive MCQ tests, and practical coding skills that help immediately in school, college, and future jobs."
          theme="light"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
