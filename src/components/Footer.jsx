import { projectData } from '../data'

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800/50 text-zinc-400 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 via-red-500 to-orange-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-semibold text-white">
                {projectData.project.name}
              </span>
            </div>
            <p className="text-zinc-400 max-w-md leading-relaxed">
              {projectData.project.description}
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={projectData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={projectData.links.pypi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  PyPI
                </a>
              </li>
              <li>
                <a
                  href={projectData.links.issues}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Issues
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#installation" className="hover:text-white transition-colors">
                  Installation
                </a>
              </li>
              <li>
                <a href="#examples" className="hover:text-white transition-colors">
                  Examples
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800/50 pt-8 text-center text-zinc-500">
          <p>© {new Date().getFullYear()} {projectData.project.name}. Open source under MIT License.</p>
        </div>
      </div>
    </footer>
  )
}
