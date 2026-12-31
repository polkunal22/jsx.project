const ACCENT_CLASSES = {
  indigo: 'text-indigo-400',
  sky: 'text-sky-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
}

function StatCard({ value, label, sublabel, accent = 'indigo' }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-slate-900/85 p-5 text-center shadow-xl shadow-slate-950/50 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/35">
      <p
        className={`text-3xl font-extrabold tracking-tight ${ACCENT_CLASSES[accent] || ACCENT_CLASSES.indigo}`}
      >
        {value}
      </p>
      <p className="mt-1 text-sm font-bold text-white">{label}</p>
      <p className="mt-0.5 text-xs text-slate-400">{sublabel}</p>
    </div>
  )
}

export default StatCard
