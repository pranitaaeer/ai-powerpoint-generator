
import { Bell, Sparkles } from 'lucide-react'

const Navbar = () => {
  return (
     <header className="h-20 bg-[#11111A] border-b border-[#292638] px-5 md:px-10 flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-400">
          Workspace / Dashboard
        </p>
        <h2 className="text-lg font-bold text-gray-800">
          AI Presentation Studio
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2.5 rounded-xl hover:bg-gray-100 text-gray-500">
          <Bell size={20} />
        </button>

        <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-50 text-violet-700">
          <Sparkles size={16} />
          <span className="text-sm font-semibold">
            AI Workspace
          </span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
