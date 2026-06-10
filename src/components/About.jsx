import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCode, FiServer, FiDatabase, FiLock } from 'react-icons/fi'
import { ContainerScroll } from './ui/container-scroll-animation'

const interests = [
  { icon: FiCode, label: 'Clean Architecture', desc: 'Building scalable, maintainable full-stack software' },
  { icon: FiServer, label: 'AI Applications', desc: 'Integrating machine learning into real-world tools' },
  { icon: FiDatabase, label: 'Problem Solving', desc: 'Optimizing algorithms & writing efficient code' },
  { icon: FiLock, label: 'Secure Systems', desc: 'Implementing privacy-first design and safe architectures' },
]

const timeline = [
  {
    year: '2023–2027',
    title: 'B.E. Computer Science Engineering',
    place: 'Panimalar Engineering College',
    detail: 'CGPA: 7.97',
    type: 'edu',
  },
  {
    year: 'May 2023',
    title: 'Higher Secondary Education',
    place: 'Sivanthi Mat. Hr. Sec. School',
    detail: '64.1%',
    type: 'edu',
  },
]

function InterestCard({ icon: Icon, label, desc, darkMode, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={`p-5 rounded-xl border transition-all duration-300 group ${
        darkMode
          ? 'bg-ink-900/50 border-ink-800 hover:border-ember-500/40 hover:bg-ink-900'
          : 'bg-white/70 border-ink-200 hover:border-ember-500/40 hover:bg-white'
      }`}
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors ${
        darkMode ? 'bg-ember-500/10 text-ember-400 group-hover:bg-ember-500/20' : 'bg-ember-500/10 text-ember-600 group-hover:bg-ember-500/20'
      }`}>
        <Icon size={20} />
      </div>
      <h4 className={`font-display text-sm font-semibold mb-1 ${darkMode ? 'text-ink-200' : 'text-ink-800'}`}>{label}</h4>
      <p className={`text-xs leading-relaxed ${darkMode ? 'text-ink-500' : 'text-ink-500'}`}>{desc}</p>
    </motion.div>
  )
}

export default function About({ darkMode }) {
  return (
    <section id="about" className="py-2 px-4 relative overflow-visible">
      <ContainerScroll
        titleComponent={
          <div className="mb-10">
            <p className={`font-mono text-xs mb-3 ${darkMode ? 'text-ember-500' : 'text-ember-600'}`}>
              01 — About
            </p>
            <h2 className={`section-heading mb-6 ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
              Crafting software<br />
              <span className="text-gradient">with purpose.</span>
            </h2>
          </div>
        }
      >
        <div className={`p-4 sm:p-8 md:p-12 rounded-2xl ${darkMode ? 'bg-ink-950/40' : 'bg-white/40'}`}>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-20">
            <div>
              <div className="space-y-4">
                <p className={`text-base leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                  I'm <span className={`font-semibold ${darkMode ? 'text-ink-200' : 'text-ink-800'}`}>Ashwin S</span>, a Computer Science Engineering student passionate about engineering scalable software, secure systems, and AI-based applications. I thrive on translating complex problems into clean, robust architecture.
                </p>
                <p className={`text-base leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                  My technical foundation spans <span className={`font-medium ${darkMode ? 'text-ink-200' : 'text-ink-800'}`}>Java, Python, React, Node.js</span>, and modern database systems. With multiple internships across Full Stack Development and Software Engineering, I've gained practical exposure across the entire software development lifecycle.
                </p>
                <p className={`text-base leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                  I am driven by real-world problem solving and continuous learning, aiming to build premium, performant applications that leave a lasting impact.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 sm:gap-8 mt-8">
                {[['7.97', 'CGPA'], ['4', 'Internships'], ['2+', 'Years coding']].map(([num, label]) => (
                  <div key={label}>
                    <p className="font-display text-3xl font-bold text-gradient">{num}</p>
                    <p className={`font-mono text-xs mt-0.5 ${darkMode ? 'text-ink-500' : 'text-ink-500'}`}>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interests.map((item, i) => (
                <InterestCard key={item.label} {...item} darkMode={darkMode} i={i} />
              ))}
            </div>
          </div>

          <div>
            <h3 className={`font-display text-2xl font-bold mb-8 ${darkMode ? 'text-ink-200' : 'text-ink-800'}`}>
              Education
            </h3>
            <div className={`relative pl-6 border-l-2 border-dashed space-y-5 ${darkMode ? 'border-ink-700' : 'border-ink-300'}`}>
              {timeline.map((item, i) => (
                <div key={i} className="relative">
                  <div className={`absolute -left-[25px] top-2 w-3 h-3 rounded-full border-2 ${
                    item.type === 'work'
                      ? 'bg-ember-500 border-ember-400'
                      : darkMode ? 'bg-ink-800 border-ink-500' : 'bg-white border-ink-400'
                  }`} />
                  <div className={`p-4 rounded-xl border transition-all duration-200 ${
                    darkMode
                      ? 'bg-ink-900/50 border-ink-800 hover:border-ink-700'
                      : 'bg-white/70 border-ink-200 hover:border-ink-300'
                  }`}>
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <p className={`font-display font-semibold text-base ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
                          {item.title}
                        </p>
                        <p className={`font-mono text-sm mt-0.5 ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                          {item.place}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className={`font-mono text-xs px-2 py-1 rounded ${
                          item.type === 'work'
                            ? darkMode ? 'bg-ember-500/10 text-ember-400' : 'bg-ember-500/10 text-ember-700'
                            : darkMode ? 'bg-ink-800 text-ink-400' : 'bg-ink-100 text-ink-600'
                        }`}>
                          {item.year}
                        </span>
                        <p className={`font-mono text-xs mt-1 ${darkMode ? 'text-ink-600' : 'text-ink-400'}`}>{item.detail}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  )
}
