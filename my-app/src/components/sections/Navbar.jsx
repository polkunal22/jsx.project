import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../../data/courseData'
import Button from '../ui/Button'
import Icon from '../ui/Icon'

function Navbar({ enrolledCount = 0, onOpenDrawer }) {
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
    <header className="sticky top-0 z-40 border-b border-[#C6DDD0]/80 bg-[#F4F9F6]/90 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => handleLinkClick('Home')}
          className="flex items-center gap-2.5 text-[#0F261C]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#102C21] text-[#F4B427] shadow-sm">
            <Icon name="desktop" className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            Tech<span className="text-[#1D6B4D]">Start</span>
            <span className="ml-1.5 hidden text-xs font-semibold text-[#4D6B5E] sm:inline">
              IT Academy
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() => handleLinkClick(item.label)}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  activeLink === item.label
                    ? 'bg-[#102C21] text-white shadow-xs'
                    : 'text-[#28483B] hover:bg-[#E1EFE7] hover:text-[#0F261C]'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <Button variant="accent" size="sm" onClick={onOpenDrawer}>
            <span>My Courses</span>
            <span className="rounded-full bg-[#102C21]/15 px-2 py-0.5 text-xs font-extrabold text-[#102C21]">
              {enrolledCount}
            </span>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-[#1D3F31] hover:bg-[#E1EFE7] md:hidden"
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
        <div className="border-t border-[#C6DDD0] bg-[#F4F9F6] px-4 pb-4 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => handleLinkClick(item.label)}
                  className={`block rounded-lg px-3 py-2 text-sm font-semibold ${
                    activeLink === item.label
                      ? 'bg-[#102C21] text-white'
                      : 'text-[#28483B] hover:bg-[#E1EFE7] hover:text-[#0F261C]'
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
