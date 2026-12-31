import { ROADMAP_STEPS } from '../../data/courseData'
import BackgroundDecor from '../ui/BackgroundDecor'
import RoadmapStepCard from '../ui/RoadmapStepCard'
import SectionHeading from '../ui/SectionHeading'

function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 py-16 text-white sm:py-24"
    >
      <BackgroundDecor variant="dark" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="8-Week Learning Path"
          title="Step-by-Step Student Roadmap"
          subtitle="Follow this recommended sequence to go from complete beginner to confident computer and web user."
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
