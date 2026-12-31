const VARIANT_CLASSES = {
  primary:
    'bg-[#102C21] text-white hover:bg-[#194433] focus-visible:ring-[#1E5B43] shadow-md shadow-[#102C21]/15',
  accent:
    'bg-[#F4B427] text-[#10281E] hover:bg-[#E5A314] focus-visible:ring-[#F4B427] shadow-md shadow-amber-900/15',
  secondary:
    'bg-[#1A4D39] text-white hover:bg-[#226148] focus-visible:ring-[#1E5B43] shadow-sm',
  outline:
    'border border-[#C2D8CC] bg-white text-[#153528] hover:bg-[#EEF6F1] hover:border-[#8BB6A0] focus-visible:ring-[#1E5B43]',
  outlineGlass:
    'border border-white/80 bg-white/88 text-[#10281E] backdrop-blur-md hover:bg-white shadow-md shadow-[#0F261C]/10 focus-visible:ring-[#10281E]',
  ghost:
    'bg-transparent text-[#244739] hover:bg-[#E8F2EC] focus-visible:ring-[#1E5B43]',
  success:
    'bg-emerald-700 text-white hover:bg-emerald-800 focus-visible:ring-emerald-600 shadow-sm',
}

const SIZE_CLASSES = {
  sm: 'px-3.5 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  className = '',
  onClick,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`

  if (href) {
    return (
      <a href={href} className={combinedClasses} onClick={onClick} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={combinedClasses} onClick={onClick} {...props}>
      {children}
    </button>
  )
}

export default Button
