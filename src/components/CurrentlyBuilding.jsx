import { motion } from 'framer-motion'
import { FiGithub, FiZap, FiLock } from 'react-icons/fi'
import { ContainerScroll } from './ui/container-scroll-animation'

export default function CurrentlyBuilding({ darkMode }) {
  return (
    <section id="building" className="py-2 px-4 relative">
      <ContainerScroll
        titleComponent={
          <div className="mb-10 text-center">
            <p className={`font-mono text-xs mb-3 ${darkMode ? 'text-ember-500' : 'text-ember-600'}`}>
              04 — Currently Building
            </p>
            <h2 className={`section-heading ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
              Work in <span className="text-gradient">progress.</span>
            </h2>
          </div>
        }
      >
        <div
          className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 md:p-12 ${
            darkMode
              ? 'bg-gradient-to-br from-ink-900 to-ink-950 border-ink-800'
              : 'bg-gradient-to-br from-white to-ink-50 border-ink-200'
          }`}
        >
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-ember-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/8 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              {/* Live badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-xs mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Active Development
              </div>

              <h3 className={`font-display text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
                Secure & Serverless<br />
                <span className="text-gradient">P2P Messaging System</span>
              </h3>

              <p className={`text-base leading-relaxed mb-6 ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                A decentralized, end-to-end encrypted messaging platform with zero central servers. Messages are routed directly between peers — no data stored, no third-party access, fully private. Building this to solve the fundamental trust problem of centralized chat apps.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {['Python', 'P2P Sockets', 'E2E Encryption', 'Node.js', 'JavaScript', 'React'].map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>

              <a
                href="https://github.com/ASHWIN2605-S"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 font-mono text-sm transition-colors ${
                  darkMode ? 'text-ink-400 hover:text-ember-400' : 'text-ink-500 hover:text-ember-600'
                }`}
              >
                <FiGithub size={15} />
                Follow progress on GitHub
              </a>
            </div>

            {/* Right — build progress */}
            <div className="space-y-3">
              {[
                { phase: 'Architecture Design', detail: 'P2P topology & key exchange planning', done: true },
                { phase: 'Socket Layer', detail: 'Direct peer connection & NAT traversal', done: true },
                { phase: 'Encryption Layer', detail: 'End-to-end AES + RSA key exchange', done: true },
                { phase: 'Message Protocol', detail: 'Routing & delivery confirmation', done: false, active: true },
                { phase: 'React Frontend', detail: 'Chat UI with real-time updates', done: false },
                { phase: 'Testing & Hardening', detail: 'Security audit & edge case testing', done: false },
              ].map((step, i) => (
                <div
                  key={step.phase}
                  className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                    step.active
                      ? darkMode
                        ? 'bg-ember-500/10 border border-ember-500/25'
                        : 'bg-ember-500/8 border border-ember-500/30'
                      : darkMode
                        ? 'bg-ink-800/50'
                        : 'bg-ink-100/60'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    step.done
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : step.active
                        ? 'bg-ember-500/20 text-ember-400'
                        : darkMode
                          ? 'bg-ink-700 text-ink-600'
                          : 'bg-ink-200 text-ink-400'
                  }`}>
                    {step.done ? (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5L4 7L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : step.active ? (
                      <FiZap size={10} />
                    ) : (
                      <FiLock size={9} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-mono text-sm font-medium ${
                      step.done
                        ? darkMode ? 'text-ink-300' : 'text-ink-700'
                        : step.active
                          ? 'text-ember-400'
                          : darkMode ? 'text-ink-600' : 'text-ink-400'
                    }`}>
                      {step.phase}
                    </p>
                    <p className={`font-mono text-xs truncate ${darkMode ? 'text-ink-600' : 'text-ink-400'}`}>
                      {step.detail}
                    </p>
                  </div>
                  {step.active && (
                    <span className="font-mono text-xs text-ember-400 bg-ember-500/10 px-2 py-0.5 rounded-full shrink-0">
                      Now
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  )
}
