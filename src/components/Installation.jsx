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
    <section id="installation" className="py-32 bg-zinc-900">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-4">
            Quick Installation
          </h2>
          <p className="text-xl text-zinc-400 font-light">
            Get started in just a few minutes
          </p>
        </div>

        <div className="space-y-4">
          {projectData.installation.steps.map((step, index) => (
            <div
              key={index}
              className="glass border border-zinc-800/50 rounded-xl p-8 hover:border-zinc-700/50 transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg">
                  {step.step}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {step.title}
                  </h3>
                  <div className="relative group">
                    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto">
                      <code>{step.command}</code>
                    </div>
                    <button
                      onClick={() => copyToClipboard(step.command, index)}
                      className="absolute top-3 right-3 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-md transition-colors opacity-0 group-hover:opacity-100"
                    >
                      {copiedIndex === index ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                  {step.note && (
                    <p className="mt-4 text-sm text-zinc-500 italic">
                      {step.note}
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
