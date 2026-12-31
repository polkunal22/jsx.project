import Icon from './Icon'

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-white/16 bg-slate-950/45 p-6 shadow-xl shadow-black/25 backdrop-blur-2xl transition-all duration-200 hover:-translate-y-1 hover:border-cyan-300/45 hover:bg-slate-950/65">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-sky-500/25 text-sky-300 ring-1 ring-sky-400/30">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  )
}

export default FeatureCard
