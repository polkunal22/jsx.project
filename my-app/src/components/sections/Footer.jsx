import { COURSES, NAV_LINKS } from '../../data/courseData'
import Icon from '../ui/Icon'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="relative bg-[#0C1E17] text-[#C6DDD0]">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#1D6B4D] via-[#F4B427] to-[#1D6B4D]"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4B427] text-[#10281E] shadow-md">
                <Icon name="desktop" className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Tech<span className="text-[#F8C64A]">Start</span> Basic IT
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9DBBB0]">
              A beginner-friendly IT &amp; coding platform helping students
              master computers, MS Office, Python, Java, SQL, and web skills.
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
                    className="text-[#9DBBB0] transition-colors hover:text-[#F8C64A]"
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
                      className="text-[#9DBBB0] transition-colors hover:text-[#F8C64A]"
                    >
                      {course.title}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-[#88A99B]">
            © {CURRENT_YEAR} TechStart Basic IT &amp; Coding Course. All rights reserved.
          </p>

          <a
            href="https://github.com/polkunal22"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-2xl border border-[#F4B427]/50 bg-gradient-to-r from-[#F4B427]/20 via-[#1D6B4D]/25 to-[#F4B427]/15 px-5 py-2.5 shadow-lg shadow-black/30 backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#F8C64A]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F4B427] text-[#10281E] shadow-sm">
              <Icon name="sparkles" className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold text-[#E7F3EC]">
              Designed by{' '}
              <span className="bg-gradient-to-r from-[#F8C64A] via-[#FEF08A] to-[#6EE7B7] bg-clip-text text-base font-extrabold tracking-wide text-transparent sm:text-lg">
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
