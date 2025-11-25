import { projectData } from '../data'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950"></div>
      
      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[120px] animate-gradient"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-[120px] animate-gradient" style={{ animationDelay: '2s' }}></div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, rgb(255 255 255 / 0.1) 1px, transparent 1px),
                              linear-gradient(to bottom, rgb(255 255 255 / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 glass rounded-full border border-zinc-800/50">
            <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
            <span className="text-xs font-medium text-zinc-400">
              v{projectData.project.version}
            </span>
          </div>
          
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
            {projectData.hero.title}
          </h1>
          
          <p className="text-xl sm:text-2xl text-zinc-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            {projectData.hero.subtitle}
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-2xl mx-auto">
            {projectData.hero.features.map((feature, index) => (
              <div
                key={index}
                className="px-4 py-2 glass rounded-lg border border-zinc-800/50"
              >
                <span className="text-sm text-zinc-300">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={projectData.links.pypi}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-white text-zinc-900 rounded-lg font-semibold text-base hover:bg-zinc-100 transition-all shadow-lg shadow-white/10"
            >
              Install with pip
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href={projectData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 glass rounded-lg font-semibold text-base border border-zinc-800/50 hover:border-zinc-700 transition-all text-white"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
