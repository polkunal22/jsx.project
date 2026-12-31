import Badge from './Badge'

function RoadmapStepCard({ step, weeks, title, description, badge, badgeColor }) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-indigo-200 hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-sm font-extrabold text-white">
          {step}
        </span>
        <Badge color={badgeColor}>{badge}</Badge>
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-indigo-600">
        {weeks}
      </p>
      <h3 className="mt-1 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
    </div>
  )
}

export default RoadmapStepCard
