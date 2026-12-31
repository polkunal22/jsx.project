const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-indigo-500 to-sky-500 text-white hover:from-indigo-400 hover:to-sky-400 focus-visible:ring-sky-400 shadow-md shadow-indigo-500/25',
  secondary:
    'bg-white/10 text-white border border-white/15 hover:bg-white/15 hover:border-white/25 focus-visible:ring-sky-400',
  outline:
    'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/12 hover:border-sky-400/40 hover:text-white focus-visible:ring-sky-400',
  outlineDark:
    'border border-white/20 bg-white/10 text-white backdrop-blur-xs hover:bg-white/15 hover:border-white/30 focus-visible:ring-sky-400',
  ghost:
    'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white focus-visible:ring-sky-400',
  success:
    'bg-emerald-600 text-white hover:bg-emerald-500 focus-visible:ring-emerald-400 shadow-md shadow-emerald-600/25',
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
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed'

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
