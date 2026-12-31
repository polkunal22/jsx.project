const ACCENT_CLASSES = {
  indigo: 'text-[#14533C]',
  sky: 'text-[#0F766E]',
  emerald: 'text-[#15803D]',
  amber: 'text-[#C27803]',
}

function StatCard({ value, label, sublabel, accent = 'indigo' }) {
  return (
    <div className="rounded-2xl border border-[#D4E5DB] bg-white p-5 text-center shadow-xl shadow-[#10281E]/8 transition-all duration-200 hover:-translate-y-1 hover:border-[#8AB9A0]">
      <p
        className={`text-3xl font-extrabold tracking-tight ${ACCENT_CLASSES[accent] || ACCENT_CLASSES.indigo}`}
      >
        {value}
      </p>
      <p className="mt-1 text-sm font-bold text-[#10281E]">{label}</p>
      <p className="mt-0.5 text-xs text-[#4F6D60]">{sublabel}</p>
    </div>
  )
}

export default StatCard
