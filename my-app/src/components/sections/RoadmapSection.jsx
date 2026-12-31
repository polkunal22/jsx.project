import { ROADMAP_STEPS } from '../../data/courseData'
import RoadmapStepCard from '../ui/RoadmapStepCard'
import SectionHeading from '../ui/SectionHeading'

function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative overflow-hidden bg-gradient-to-br from-[#0E241B] via-[#153528] to-[#0C1E17] py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-forest-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#F4B427]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#4F9E78]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="8-Week Learning Path"
          title="Step-by-Step Student Roadmap"
          subtitle="Follow this clear upward staircase to go from complete beginner to confident computer and coding student."
          theme="dark"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP_STEPS.map((item) => (
            <RoadmapStepCard
              key={item.step}
              step={item.step}
              weeks={item.weeks}
              title={item.title}
              description={item.description}
              badge={item.badge}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default RoadmapSection
