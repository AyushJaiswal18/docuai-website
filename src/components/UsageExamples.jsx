import { projectData } from '../data'
import { useState } from 'react'

export default function UsageExamples() {
  const [copiedIndex, setCopiedIndex] = useState(null)

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section id="examples" className="py-20 sm:py-32 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <div className="inline-block mb-4 sm:mb-6">
            <span className="text-xs sm:text-sm font-semibold text-cyan-400 uppercase tracking-wider">Examples</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight">
            Usage Examples
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 font-light">
            See how easy it is to use DocuAI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {projectData.usage_examples.map((example, index) => (
            <div
              key={index}
              className="group relative bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sm:p-8 hover:border-zinc-700 transition-all backdrop-blur-sm hover:transform hover:scale-[1.02] overflow-visible"
            >
              {/* Number badge */}
              <div className="absolute top-0 left-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg z-10 transform -translate-x-1 sm:-translate-x-2 -translate-y-1 sm:-translate-y-2">
                {index + 1}
              </div>
              
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 pr-6 sm:pr-0">
                {example.title}
              </h3>
              
              <p className="text-zinc-400 mb-4 sm:mb-6 text-xs sm:text-sm leading-relaxed">
                {example.description}
              </p>
              
              <div className="relative group/code">
                <div className="bg-[#0a0a0a] border border-zinc-800 rounded-xl p-3 sm:p-4 font-mono text-xs sm:text-sm text-green-400 overflow-x-auto">
                  <code>{example.command}</code>
                </div>
                <button
                  onClick={() => copyToClipboard(example.command, index)}
                  className="absolute top-2 sm:top-3 right-2 sm:right-3 px-3 sm:px-4 py-1.5 sm:py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-lg transition-all opacity-0 group-hover/code:opacity-100"
                >
                  {copiedIndex === index ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
