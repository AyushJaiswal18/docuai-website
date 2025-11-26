import { projectData } from '../data'

const featureIcons = [
  { emoji: "🤖", gradient: "from-purple-600 to-indigo-600" },
  { emoji: "⚡", gradient: "from-yellow-500 to-orange-500" },
  { emoji: "🌐", gradient: "from-cyan-500 to-blue-500" },
  { emoji: "💾", gradient: "from-pink-600 to-rose-600" },
  { emoji: "🔍", gradient: "from-violet-600 to-purple-600" },
  { emoji: "🔗", gradient: "from-emerald-500 to-teal-500" }
]

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-20">
          <div className="inline-block mb-4 sm:mb-6">
            <span className="text-xs sm:text-sm font-semibold text-purple-400 uppercase tracking-wider">Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight">
            Everything You Need
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light px-4">
            Powerful features to document and analyze your codebase
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projectData.features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 sm:p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all duration-300 hover:transform hover:scale-[1.02] backdrop-blur-sm"
            >
              {/* Gradient accent */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${featureIcons[index].gradient} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
              
              <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${featureIcons[index].gradient} flex items-center justify-center text-2xl sm:text-3xl mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                {featureIcons[index].emoji}
              </div>
              
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                {feature.title}
              </h3>
              
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
