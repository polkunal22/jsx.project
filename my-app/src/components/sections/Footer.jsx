import { COURSES, NAV_LINKS } from '../../data/courseData'
import Icon from '../ui/Icon'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="relative z-10 bg-slate-950/65 text-slate-300 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-md shadow-indigo-500/25">
                <Icon name="desktop" className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Tech<span className="text-sky-400">Start</span> Basic IT
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              A beginner-friendly Basic IT learning platform helping students
              master computers, office tools, cyber safety, and web basics.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Popular Modules
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                COURSES[0],
                COURSES[6],
                COURSES[7],
                COURSES[8],
                COURSES[9],
              ]
                .filter(Boolean)
                .map((course) => (
                  <li key={course.id}>
                    <a
                      href="#courses"
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {course.title}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {CURRENT_YEAR} TechStart Basic IT &amp; Coding Course. All rights reserved.
          </p>

          <a
            href="https://github.com/polkunal22"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-2xl border border-sky-400/40 bg-gradient-to-r from-indigo-500/20 via-sky-500/20 to-emerald-500/20 px-5 py-2.5 shadow-lg shadow-indigo-500/20 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-sky-300/70 hover:shadow-sky-500/30"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 text-white shadow-sm">
              <Icon name="sparkles" className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold text-slate-200">
              Designed by{' '}
              <span className="bg-gradient-to-r from-sky-300 via-white to-emerald-300 bg-clip-text text-base font-extrabold tracking-wide text-transparent sm:text-lg">
                Kunal Pol
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
