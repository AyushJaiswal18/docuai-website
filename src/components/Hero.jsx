import { projectData } from '../data'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 sm:pt-32 pb-12 sm:pb-20">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[#0a0a0a] z-0"></div>
      
      {/* Floating gradient blobs - smaller on mobile */}
      <div className="absolute top-20 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-purple-600/20 rounded-full blur-[100px] animate-float z-0"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-pink-600/20 rounded-full blur-[100px] animate-float z-0" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] bg-rose-600/10 rounded-full blur-[120px] animate-pulse-glow z-0"></div>
      
      {/* Geometric shapes - hidden on mobile */}
      <div className="hidden sm:block absolute top-32 right-32 w-2 h-2 bg-purple-500 rounded-full animate-pulse z-0"></div>
      <div className="hidden sm:block absolute bottom-40 left-40 w-3 h-3 bg-pink-500 rounded-full animate-pulse z-0" style={{ animationDelay: '1s' }}></div>
      <div className="hidden sm:block absolute top-1/3 right-1/4 w-1 h-1 bg-rose-500 rounded-full animate-pulse z-0" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-6 sm:space-y-8 animate-slide-in-left z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-zinc-900/50 border border-zinc-800 rounded-full backdrop-blur-sm">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-zinc-400">AI-Powered Documentation Tool</span>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight">
                <span className="text-white">AI-Powered</span>
                <br />
                <span className="text-gradient">Code</span>
                <br />
                <span className="text-white">Documentation</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
                {projectData.hero.subtitle}
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3">
              {projectData.hero.features.slice(0, 2).map((feature, index) => (
                <div
                  key={index}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg backdrop-blur-sm"
                >
                  <span className="text-xs sm:text-sm text-zinc-300">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4 justify-center lg:justify-start">
              <a
                href={projectData.links.pypi}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-sm sm:text-base overflow-hidden glow-hover text-center"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Install with pip
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </a>
              <a
                href={projectData.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-zinc-900/50 border border-zinc-800 text-white rounded-xl font-semibold text-sm sm:text-base hover:bg-zinc-800/50 transition-all backdrop-blur-sm text-center"
              >
                View on GitHub
              </a>
            </div>
          </div>

          {/* Right side - Visual element */}
          <div className="relative hidden ml-20 lg:block animate-slide-in-right z-10">
            <div className="relative">
              {/* Code block mockup */}
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 backdrop-blur-xl shadow-2xl relative z-10">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-3 font-mono text-sm">
                  <div className="text-zinc-500">$ pip install docuai</div>
                  <div className="text-green-400">✓ Installing docuai...</div>
                  <div className="text-green-400">✓ Successfully installed!</div>
                  <div className="text-zinc-500 mt-4">$ docuai generate app.py</div>
                  <div className="text-purple-400">→ Generating documentation...</div>
                  <div className="text-green-400">✓ Documentation saved to app_docs.md</div>
                </div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg animate-float z-20 transform translate-x-2 -translate-y-2">
                ✨ GPT-4o Powered
              </div>
              <div className="absolute bottom-0 left-0 bg-zinc-900 border border-zinc-800 text-white px-4 py-2 rounded-lg text-sm font-semibold backdrop-blur-sm animate-float z-20 transform -translate-x-2 translate-y-2" style={{ animationDelay: '1s' }}>
                🚀 Fast & Easy
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
