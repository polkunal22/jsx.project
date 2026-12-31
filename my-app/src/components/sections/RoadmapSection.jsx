import { ROADMAP_STEPS } from '../../data/courseData'
import RoadmapStepCard from '../ui/RoadmapStepCard'
import SectionHeading from '../ui/SectionHeading'

function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative border-y border-white/10 bg-slate-950/30 py-16 text-white backdrop-blur-[2px] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="8-Week Learning Path"
          title="Step-by-Step Student Roadmap"
          subtitle="Follow this recommended sequence to go from complete beginner to confident computer and coding student."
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
              badgeColor={item.badgeColor}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default RoadmapSection
