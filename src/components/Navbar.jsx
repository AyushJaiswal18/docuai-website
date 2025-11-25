import { projectData } from '../data'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 via-red-500 to-orange-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="text-lg font-semibold text-white">
              {projectData.project.name}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              Features
            </a>
            <a href="#installation" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              Installation
            </a>
            <a href="#examples" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              Examples
            </a>
            <a
              href={projectData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={projectData.links.pypi}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white text-zinc-900 text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors"
            >
              Install
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
