const ACCENT_CLASSES = {
  indigo: 'text-violet-300',
  sky: 'text-cyan-300',
  emerald: 'text-emerald-300',
  amber: 'text-amber-300',
}

function StatCard({ value, label, sublabel, accent = 'indigo' }) {
  return (
    <div className="rounded-2xl border border-white/18 bg-slate-950/45 p-5 text-center shadow-xl shadow-black/25 backdrop-blur-2xl transition-all duration-200 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-slate-950/60">
      <p
        className={`text-3xl font-extrabold tracking-tight ${ACCENT_CLASSES[accent] || ACCENT_CLASSES.indigo}`}
      >
        {value}
      </p>
      <p className="mt-1 text-sm font-bold text-white">{label}</p>
      <p className="mt-0.5 text-xs text-slate-300/80">{sublabel}</p>
    </div>
  )
}

export default StatCard
