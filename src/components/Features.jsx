import { projectData } from '../data'

const icons = [
  { emoji: "🤖", gradient: "from-pink-500 to-red-500" },
  { emoji: "⚡", gradient: "from-orange-500 to-amber-500" },
  { emoji: "🌐", gradient: "from-cyan-500 to-blue-500" },
  { emoji: "💾", gradient: "from-purple-500 to-pink-500" },
  { emoji: "🔍", gradient: "from-indigo-500 to-purple-500" },
  { emoji: "🔗", gradient: "from-red-500 to-orange-500" }
]

export default function Features() {
  return (
    <section id="features" className="py-32 bg-zinc-950 border-y border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light">
            Everything you need to document and analyze your codebase efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectData.features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 glass rounded-2xl border border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${icons[index].gradient} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform`}>
                {icons[index].emoji}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
