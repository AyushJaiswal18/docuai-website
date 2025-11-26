import { projectData } from '../data'
import { useState } from 'react'

export default function Installation() {
  const [copiedIndex, setCopiedIndex] = useState(null)

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section id="installation" className="py-20 sm:py-32 bg-zinc-950 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-20">
          <div className="inline-block mb-4 sm:mb-6">
            <span className="text-xs sm:text-sm font-semibold text-pink-400 uppercase tracking-wider">Get Started</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-4 sm:mb-6 leading-tight">
            Quick Installation
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 font-light">
            Get started in minutes
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {projectData.installation.steps.map((step, index) => (
            <div
              key={index}
              className="group relative bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 sm:p-8 hover:border-zinc-700 transition-all backdrop-blur-sm"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="flex-shrink-0 flex items-center sm:items-start gap-4 sm:flex-col">
                  <div className="relative">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-lg">
                      {step.step}
                    </div>
                    {index < projectData.installation.steps.length - 1 && (
                      <div className="hidden sm:block absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-6 bg-gradient-to-b from-purple-600 to-pink-600"></div>
                    )}
                  </div>
                </div>
                <div className="flex-1 min-w-0 w-full">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4">
                    {step.title}
                  </h3>
                  <div className="relative group/code">
                    <div className="bg-[#0a0a0a] border border-zinc-800 rounded-xl p-3 sm:p-5 font-mono text-xs sm:text-sm text-green-400 overflow-x-auto">
                      <code>{step.command}</code>
                    </div>
                    <button
                      onClick={() => copyToClipboard(step.command, index)}
                      className="absolute top-2 sm:top-3 right-2 sm:right-3 px-3 sm:px-4 py-1.5 sm:py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-lg transition-all opacity-0 group-hover/code:opacity-100"
                    >
                      {copiedIndex === index ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                  {step.note && (
                    <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-zinc-500 italic">
                      💡 {step.note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
