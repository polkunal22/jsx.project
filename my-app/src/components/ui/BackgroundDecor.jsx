function BackgroundDecor({ variant = 'hero' }) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="bg-tech-grid-dark absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_top,black_45%,transparent_85%)]" />
        <div className="absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute top-12 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl" />
      </div>
    )
  }

  if (variant === 'dark') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="bg-tech-grid-dark absolute inset-0 opacity-60" />
        <div className="absolute -top-24 -left-16 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="bg-tech-dots-light absolute inset-0 opacity-70" />
      <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-indigo-200/35 blur-3xl" />
      <div className="absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-sky-200/35 blur-3xl" />
    </div>
  )
}

export default BackgroundDecor
