function RoadmapStepCard({ step, weeks, title, description, badge }) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-white/14 bg-white/7 p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-[#F4B427]/50 hover:bg-white/11">
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4B427] text-sm font-extrabold text-[#10281E] shadow-md shadow-black/20">
          {step}
        </span>
        <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-[#D6EBE0] ring-1 ring-white/15">
          {badge}
        </span>
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#F8C64A]">
        {weeks}
      </p>
      <h3 className="mt-1 text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#C9DFD2]">{description}</p>
    </div>
  )
}

export default RoadmapStepCard
