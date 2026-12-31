import { BACKGROUND_THEMES } from '../../data/backgroundThemes'

const THEME_LIST = Object.values(BACKGROUND_THEMES)

function ThemeSwitcher({ currentTheme, onSelectTheme }) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/6 p-1 backdrop-blur-md"
      role="group"
      aria-label="Switch background theme"
    >
      {THEME_LIST.map((theme) => {
        const isActive = currentTheme === theme.id
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onSelectTheme(theme.id)}
            title={`${theme.label} background`}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold transition-all ${
              isActive
                ? 'bg-white/18 text-white shadow-xs ring-1 ring-white/25'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span
              className={`h-3 w-3 rounded-full bg-gradient-to-tr shadow-xs ${theme.swatch}`}
              aria-hidden="true"
            />
            <span className="hidden lg:inline">{theme.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default ThemeSwitcher
