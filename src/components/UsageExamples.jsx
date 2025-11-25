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
    <section id="examples" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-4">
            Usage Examples
          </h2>
          <p className="text-xl text-zinc-400 font-light">
            See how easy it is to use DocuAI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projectData.usage_examples.map((example, index) => (
            <div
              key={index}
              className="glass border border-zinc-800/50 rounded-xl p-8 hover:border-zinc-700/50 transition-all"
            >
              <h3 className="text-lg font-semibold text-white mb-3">
                {example.title}
              </h3>
              <p className="text-zinc-400 mb-6 text-sm">
                {example.description}
              </p>
              <div className="relative group">
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-sm text-green-400 overflow-x-auto">
                  <code>{example.command}</code>
                </div>
                <button
                  onClick={() => copyToClipboard(example.command, index)}
                  className="absolute top-3 right-3 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs rounded-md transition-colors opacity-0 group-hover:opacity-100"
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
