const COLOR_CLASSES = {
  indigo: 'bg-indigo-500/15 text-indigo-300 ring-indigo-400/30',
  emerald: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
  sky: 'bg-sky-500/15 text-sky-300 ring-sky-400/30',
  amber: 'bg-amber-500/15 text-amber-300 ring-amber-400/30',
  rose: 'bg-rose-500/15 text-rose-300 ring-rose-400/30',
  slate: 'bg-white/10 text-slate-300 ring-white/15',
}

function Badge({ children, color = 'indigo', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${COLOR_CLASSES[color] || COLOR_CLASSES.indigo} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
