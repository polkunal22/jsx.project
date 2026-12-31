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
          color={isDark ? 'amber' : 'indigo'}
          className={`mb-3 ${
            isDark
              ? 'bg-[#F4B427]/20 text-[#FDE68A] ring-[#F4B427]/40'
              : ''
          }`}
        >
          {badge}
        </Badge>
      )}
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-[#10281E]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-[#CBE0D4]' : 'text-[#425E52]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
