import Badge from './Badge'

function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto'
  const isDark = theme === 'dark'

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {badge && (
        <Badge
          color={isDark ? 'sky' : 'indigo'}
          className={`mb-3 ${
            isDark
              ? 'bg-indigo-500/15 text-sky-200 ring-sky-400/30'
              : ''
          }`}
        >
          {badge}
        </Badge>
      )}
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
