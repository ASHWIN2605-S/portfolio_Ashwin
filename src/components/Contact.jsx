import { useRef } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub, FiPhone } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { ContainerScroll } from './ui/container-scroll-animation'

export default function Contact({ darkMode }) {
  return (
    <section id="contact" className="py-2 px-4 relative">
      <ContainerScroll
        titleComponent={
          <div className="mb-10 text-center">
            <p className={`font-mono text-xs mb-3 ${darkMode ? 'text-ember-500' : 'text-ember-600'}`}>
              06 — Contact
            </p>
            <h2 className={`section-heading mb-4 ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
              Let's <span className="text-gradient">connect.</span>
            </h2>
            <p className={`text-base max-w-md mx-auto ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
              Open to full-time roles, freelance projects, and interesting collaborations. Say hello.
            </p>
          </div>
        }
      >
        <div className="max-w-2xl mx-auto p-4 sm:p-8 md:p-12">
          {/* Direct contact info */}
          <div className="flex flex-col gap-6">
            <div className={`p-6 sm:p-8 rounded-2xl border flex-1 text-center ${
              darkMode ? 'bg-ink-900/60 border-ink-800' : 'bg-white/80 border-ink-200'
            }`}>
              <h3 className={`font-display text-2xl font-bold mb-3 ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
                Prefer email?
              </h3>
              <p className={`text-base mb-8 ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                I check my inbox daily and typically respond within 24 hours.
              </p>
              <a
                href="mailto:ashwin26s05@gmail.com"
                className="btn-primary inline-flex shadow-lg shadow-ember-500/20 text-lg py-4 px-8"
              >
                <FiMail size={20} />
                ashwin26s05@gmail.com
              </a>
            </div>

            <div className={`p-6 sm:p-8 rounded-2xl border ${
              darkMode ? 'bg-ink-900/60 border-ink-800' : 'bg-white/80 border-ink-200'
            }`}>
              <h3 className={`font-display text-xl font-bold mb-6 text-center ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
                Connect elsewhere
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { icon: FiGithub, label: 'GitHub', handle: '@ASHWIN2605-S', href: 'https://github.com/ASHWIN2605-S' },
                  { icon: FiLinkedin, label: 'LinkedIn', handle: 's-ashwin-2605s', href: 'https://www.linkedin.com/in/s-ashwin-2605s' },
                  { icon: SiLeetcode, label: 'LeetCode', handle: 'ashwin26s05', href: 'https://leetcode.com/u/ashwin26s05/' },
                ].map(({ icon: Icon, label, handle, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
                      darkMode
                        ? 'hover:bg-ink-800 text-ink-400 hover:text-ember-400'
                        : 'hover:bg-ink-100 text-ink-600 hover:text-ember-600'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      darkMode ? 'bg-ink-800 text-ink-300' : 'bg-ink-100 text-ink-700'
                    }`}>
                      <Icon size={18} />
                    </div>
                    <div className="overflow-hidden hidden sm:block">
                      <p className={`font-mono text-xs ${darkMode ? 'text-ink-600' : 'text-ink-400'}`}>{label}</p>
                      <p className={`font-mono text-sm font-medium truncate ${darkMode ? 'text-ink-300' : 'text-ink-700'}`}>{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  )
}
