const ACCENT_CLASSES = {
  indigo: 'text-indigo-600',
  sky: 'text-sky-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
}

function StatCard({ value, label, sublabel, accent = 'indigo' }) {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 text-center shadow-lg shadow-slate-900/5 backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5">
      <p
        className={`text-3xl font-extrabold tracking-tight ${ACCENT_CLASSES[accent] || ACCENT_CLASSES.indigo}`}
      >
        {value}
      </p>
      <p className="mt-1 text-sm font-bold text-slate-900">{label}</p>
      <p className="mt-0.5 text-xs text-slate-500">{sublabel}</p>
    </div>
  )
}

export default StatCard
