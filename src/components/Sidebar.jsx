import { useState } from 'react'

const navItems = [
  { id: 'pdf', label: 'PDF' },
  { id: 'progress', label: 'Progress' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'predict', label: 'Predict' },
  { id: 'game', label: 'Game' },
  { id: 'new-session', label: 'New Session' },
]

function Sidebar({ activeSection, onChangeSection }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`flex flex-col bg-slate-900 text-slate-100 transition-all duration-200 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between px-4 h-16 border-b border-slate-800">
        <span className="text-sm font-semibold tracking-wide uppercase text-slate-300">
          {collapsed ? 'AI' : 'AI Learn'}
        </span>
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="text-slate-400 hover:text-white text-xs"
        >
          {collapsed ? '»' : '«'}
        </button>
      </div>

      <nav className="flex-1 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeSection(item.id)}
              className={`group flex w-full items-center gap-3 px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-md text-xs font-semibold ${
                  isActive ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {item.label.charAt(0)}
              </span>
              {!collapsed && <span>{item.label}</span>}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar

