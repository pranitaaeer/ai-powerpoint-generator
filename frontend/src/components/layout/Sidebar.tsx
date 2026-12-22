
import {
  LayoutDashboard,
  Presentation,
  Clock3,
  Settings,
  Sparkles,
  PanelLeftClose
} from 'lucide-react'

interface SidebarProps {
  activePage: string
  setActivePage: (page: string) => void
}

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'My Presentations', icon: Presentation },
  { name: 'Recent Activity', icon: Clock3 },
  { name: 'Settings', icon: Settings },
]

const Sidebar = ({ activePage, setActivePage }: SidebarProps) => {
  return (
    <aside className="hidden md:flex flex-col w-64 min-h-screen bg-[#111827] text-white p-5">

      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-3">
          <div className="bg-violet-600 p-2 rounded-xl">
            <Sparkles size={22} />
          </div>
          <span className="text-lg font-bold tracking-tight">
            SlideCraft AI
          </span>
        </div>
        <PanelLeftClose size={19} className="text-gray-400" />
      </div>

      <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          const active = activePage === item.name

          return (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                active
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/30'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto bg-gray-800/70 border border-gray-700 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-violet-300 mb-2">
          <Sparkles size={17} />
          <span className="text-sm font-semibold">AI Powered</span>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">
          Turn your ideas into beautiful presentations with AI.
        </p>
      </div>

      <div className="border-t border-gray-800 mt-5 pt-5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-violet-500 flex items-center justify-center font-bold">
          P
        </div>
        <div>
          <p className="text-sm font-medium">My Workspace</p>
          <p className="text-xs text-gray-500">Personal Account</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
