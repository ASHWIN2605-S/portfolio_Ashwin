import { motion } from 'framer-motion'
import { FiAward, FiExternalLink } from 'react-icons/fi'

const certificates = [
  {
    title: 'Oracle Cloud Infrastructure AI',
    issuer: 'Oracle',
    date: '2024',
    icon: '☁️',
    color: 'from-red-500/20 to-orange-500/20'
  },
  {
    title: 'AWS Cloud',
    issuer: 'Amazon Web Services',
    date: '2024',
    icon: '🌐',
    color: 'from-yellow-500/20 to-orange-500/20'
  },
  {
    title: 'MERN Stack Development',
    issuer: 'Guvi',
    date: '2024',
    icon: '💻',
    color: 'from-green-500/20 to-emerald-500/20'
  },
  {
    title: 'UiPath Automation',
    issuer: 'UiPath',
    date: '2023',
    icon: '🤖',
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    title: 'Full Stack Java Development',
    issuer: 'Novi Tech',
    date: '2025',
    icon: '☕',
    color: 'from-orange-500/20 to-amber-500/20'
  }
]

export default function Certifications({ darkMode }) {
  return (
    <section id="certifications" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <p className={`font-mono text-xs mb-3 ${darkMode ? 'text-ember-500' : 'text-ember-600'}`}>
            04 — Certifications
          </p>
          <h2 className={`section-heading mb-6 ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
            Licenses & <span className="text-gradient">Certifications.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`relative overflow-hidden p-6 rounded-2xl border flex flex-col items-start gap-4 transition-all duration-300 group ${
                darkMode
                  ? 'bg-ink-900/40 border-ink-800 hover:border-ember-500/50 hover:bg-ink-900/60'
                  : 'bg-white/60 border-ink-200 hover:border-ember-500/50 hover:bg-white/80'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-2 ${
                darkMode ? 'bg-ink-800 text-ink-100' : 'bg-ink-100 text-ink-900'
              }`}>
                {cert.icon}
              </div>

              <div>
                <h3 className={`font-display font-bold text-lg leading-tight mb-1 ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
                  {cert.title}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`font-mono text-xs px-2 py-1 rounded ${
                    darkMode ? 'bg-ink-800 text-ink-400' : 'bg-ink-100 text-ink-600'
                  }`}>
                    {cert.issuer}
                  </span>
                  <span className={`font-mono text-xs ${darkMode ? 'text-ink-500' : 'text-ink-400'}`}>
                    • {cert.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
