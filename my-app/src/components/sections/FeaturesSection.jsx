import { FEATURES } from '../../data/courseData'
import BackgroundDecor from '../ui/BackgroundDecor'
import FeatureCard from '../ui/FeatureCard'
import SectionHeading from '../ui/SectionHeading'

function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/90 py-16 sm:py-24"
    >
      <BackgroundDecor variant="dark" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why TechStart"
          title="Designed Around How Students Actually Learn"
          subtitle="Clear lessons, interactive MCQ tests, and practical coding skills that help immediately in school, college, and future jobs."
          theme="dark"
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
