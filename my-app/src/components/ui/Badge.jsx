const COLOR_CLASSES = {
  indigo: 'bg-[#E5F2EB] text-[#15523A] ring-[#15523A]/20',
  emerald: 'bg-emerald-50 text-emerald-800 ring-emerald-700/20',
  sky: 'bg-teal-50 text-teal-800 ring-teal-700/20',
  amber: 'bg-amber-100/90 text-amber-900 ring-amber-600/25',
  rose: 'bg-rose-50 text-rose-800 ring-rose-600/20',
  slate: 'bg-slate-100 text-slate-700 ring-slate-500/20',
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
