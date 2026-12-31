import { STATS } from '../../data/courseData'
import StatCard from '../ui/StatCard'

function StatsSection() {
  return (
    <section
      aria-label="Course Highlights"
      className="relative z-20 -mt-12 pb-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCard
              key={stat.id}
              value={stat.value}
              label={stat.label}
              sublabel={stat.sublabel}
              accent={stat.accent}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
