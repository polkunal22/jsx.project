function TestimonialCard({ name, role, initials, course, rating, quote }) {
  return (
    <figure className="flex flex-col justify-between rounded-2xl border border-white/12 bg-slate-900/75 p-6 shadow-lg shadow-slate-950/40 backdrop-blur-md">
      <div>
        <div
          className="flex items-center gap-1 text-amber-400"
          aria-label={`${rating} out of 5 stars`}
        >
          {Array.from({ length: rating }).map((_, index) => (
            <svg
              key={index}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
                clipRule="evenodd"
              />
            </svg>
          ))}
        </div>
        <blockquote className="mt-4 text-sm leading-relaxed text-slate-200">
          “{quote}”
        </blockquote>
      </div>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-sky-500 text-xs font-bold text-white shadow-md shadow-indigo-500/25">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white">{name}</p>
          <p className="truncate text-xs text-slate-400">
            {role} · {course}
          </p>
        </div>
      </figcaption>
    </figure>
  )
}

export default TestimonialCard
