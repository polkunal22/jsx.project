import Badge from './Badge'

function SectionHeading({ badge, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto'

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {badge && (
        <Badge color="indigo" className="mb-3">
          {badge}
        </Badge>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
