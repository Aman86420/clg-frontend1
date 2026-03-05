function Navbar() {
  return (
    <header className="flex items-center justify-between h-16 px-6 border-b border-slate-200 bg-white">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">AI Learning Platform</h1>
        <p className="text-xs text-slate-500">Welcome, Student</p>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-500">
        <span className="hidden sm:inline">Session: Intro to Algorithms</span>
        <div className="h-8 w-8 rounded-full bg-sky-500/10 border border-sky-500/40 flex items-center justify-center text-xs font-semibold text-sky-700">
          S
        </div>
      </div>
    </header>
  )
}

export default Navbar

