import Icon from './Icon'

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-[#D4E5DB] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#2B7C5C] hover:shadow-lg hover:shadow-[#10281E]/8">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E3F2EA] text-[#14533C]">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-bold text-[#10281E]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#466155]">{description}</p>
    </div>
  )
}

export default FeatureCard
