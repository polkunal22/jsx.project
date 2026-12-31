import Badge from './Badge'

function RoadmapStepCard({ step, weeks, title, description, badge, badgeColor }) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-white/16 bg-slate-950/45 p-6 shadow-xl shadow-black/25 backdrop-blur-2xl transition-all duration-200 hover:-translate-y-1 hover:border-cyan-300/45 hover:bg-slate-950/65">
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-sm font-extrabold text-white shadow-md shadow-indigo-500/25">
          {step}
        </span>
        <Badge color={badgeColor}>{badge}</Badge>
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-sky-300">
        {weeks}
      </p>
      <h3 className="mt-1 text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  )
}

export default RoadmapStepCard
