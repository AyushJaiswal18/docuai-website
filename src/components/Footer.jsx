import { projectData } from '../data'

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <span className="text-white font-bold text-base sm:text-lg">D</span>
              </div>
              <div>
                <span className="text-lg sm:text-xl font-bold text-white">{projectData.project.name}</span>
                <span className="text-xs text-zinc-500 ml-2">v{projectData.project.version}</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
              {projectData.project.description}
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-3 sm:mb-4 text-sm sm:text-base">Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a
                  href={projectData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-2 text-sm"
                >
                  <span>GitHub</span>
                  <span className="text-xs">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={projectData.links.pypi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-2 text-sm"
                >
                  <span>PyPI</span>
                  <span className="text-xs">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={projectData.links.issues}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-2 text-sm"
                >
                  <span>Issues</span>
                  <span className="text-xs">↗</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#features" className="hover:text-white transition-colors text-sm">
                  Features
                </a>
              </li>
              <li>
                <a href="#installation" className="hover:text-white transition-colors text-sm">
                  Installation
                </a>
              </li>
              <li>
                <a href="#examples" className="hover:text-white transition-colors text-sm">
                  Examples
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} {projectData.project.name}. Open source under MIT License.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-600">Made with</span>
            <span className="text-red-500">❤️</span>
            <span className="text-xs text-zinc-600">for developers</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
