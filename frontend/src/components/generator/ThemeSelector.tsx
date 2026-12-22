
import type { PresentationTheme, ThemeOption } from '../../types/presentation'

interface ThemeSelectorProps {
  selectedTheme: PresentationTheme
  onThemeChange: (theme: PresentationTheme) => void
}

const themes: ThemeOption[] = [
  {
    id: 'corporate',
    name: 'Corporate Blue',
    description: 'Professional business',
    background: '#172554',
    accent: '#3B82F6',
  },
  {
    id: 'minimal',
    name: 'Minimal White',
    description: 'Clean and simple',
    background: '#FFFFFF',
    accent: '#0D9488',
  },
  {
    id: 'dark',
    name: 'Dark Modern',
    description: 'Technology and innovation',
    background: '#18181B',
    accent: '#A855F7',
  },
  {
    id: 'elegant',
    name: 'Warm Elegant',
    description: 'Creative and elegant',
    background: '#FFF7ED',
    accent: '#EA580C',
  },
]

const ThemeSelector = ({
  selectedTheme,
  onThemeChange,
}: ThemeSelectorProps) => {
  return (
    <div>
      <div className="mb-4">
        <h3 className="font-semibold text-gray-800">Choose a theme</h3>
        <p className="text-sm text-gray-500 mt-1">
          Select a visual style for your presentation.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {themes.map((theme) => {
          const selected = selectedTheme === theme.id

          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onThemeChange(theme.id)}
              aria-pressed={selected}
              className={`text-left rounded-2xl border-2 overflow-hidden transition-all ${
                selected
                  ? 'border-violet-600 ring-2 ring-violet-100'
                  : 'border-gray-200 hover:border-violet-300'
              }`}
            >
              <div
                className="h-24 p-4 flex flex-col justify-between"
                style={{ backgroundColor: theme.background }}
              >
                <div
                  className="h-2 w-12 rounded-full"
                  style={{ backgroundColor: theme.accent }}
                />
                <div className="space-y-2">
                  <div
                    className="h-2 w-4/5 rounded-full"
                    style={{
                      backgroundColor:
                        theme.id === 'minimal' ||
                        theme.id === 'elegant'
                          ? '#374151'
                          : '#FFFFFF',
                    }}
                  />
                  <div
                    className="h-1.5 w-3/5 rounded-full opacity-50"
                    style={{
                      backgroundColor:
                        theme.id === 'minimal' ||
                        theme.id === 'elegant'
                          ? '#6B7280'
                          : '#FFFFFF',
                    }}
                  />
                </div>
              </div>

              <div className="p-3 bg-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-800">
                    {theme.name}
                  </span>
                  {selected && (
                    <span className="text-violet-600 text-xs font-bold">
                      ✓
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {theme.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ThemeSelector
