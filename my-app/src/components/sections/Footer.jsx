import { COURSES, NAV_LINKS } from '../../data/courseData'
import Icon from '../ui/Icon'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-300">
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Icon name="desktop" className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Tech<span className="text-indigo-400">Start</span> Basic IT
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

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {CURRENT_YEAR} TechStart Basic IT Course. Built with React &amp; Tailwind CSS.</p>
          <p>Made for Students · Modular &amp; Reusable Components</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
