import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../../data/courseData'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import ThemeSwitcher from '../ui/ThemeSwitcher'

function Navbar({
  enrolledCount = 0,
  bgTheme = 'aurora',
  onChangeTheme,
  onOpenDrawer,
}) {
  const [activeLink, setActiveLink] = useState('Home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const syncFromHash = () => {
      const match = NAV_LINKS.find((item) => item.href === window.location.hash)
      if (match) setActiveLink(match.label)
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const handleLinkClick = (label) => {
    setActiveLink(label)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/12 bg-slate-950/55 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => handleLinkClick('Home')}
          className="flex items-center gap-2.5 text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 text-white shadow-md shadow-indigo-500/35">
            <Icon name="desktop" className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            Tech<span className="text-cyan-300">Start</span>
            <span className="ml-1.5 hidden text-xs font-semibold text-slate-300/80 xl:inline">
              Basic IT
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() => handleLinkClick(item.label)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  activeLink === item.label
                    ? 'bg-white/15 text-white ring-1 ring-white/20'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeSwitcher
              currentTheme={bgTheme}
              onSelectTheme={onChangeTheme}
            />
          </div>

          <Button variant="primary" size="sm" onClick={onOpenDrawer}>
            <span>My Courses</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold">
              {enrolledCount}
            </span>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-6 w-6"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-slate-950/90 px-4 pb-4 pt-3 backdrop-blur-xl md:hidden">
          <div className="mb-3 flex items-center justify-between sm:hidden">
            <span className="text-xs font-semibold text-slate-400">
              Background Vibe
            </span>
            <ThemeSwitcher
              currentTheme={bgTheme}
              onSelectTheme={onChangeTheme}
            />
          </div>
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => handleLinkClick(item.label)}
                  className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
                    activeLink === item.label
                      ? 'bg-white/15 text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar
