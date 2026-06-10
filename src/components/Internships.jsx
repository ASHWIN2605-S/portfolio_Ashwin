import { motion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'

const internships = [
  {
    role: 'Software Development Intern',
    company: 'Avanad TechProServe',
    duration: '2025',
    location: 'Remote / On-site',
    desc: 'Assisted in building scalable software solutions and participated in agile development cycles. Focused on backend optimization and code quality.',
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Novi Tech',
    duration: 'May 2025 – Jun 2025',
    location: 'Remote',
    desc: 'Developed and maintained responsive web applications. Integrated RESTful APIs and improved frontend performance.',
  },
  {
    role: 'Web Development Intern',
    company: 'Code Bind Technologies',
    duration: 'Jun 2025',
    location: 'Chennai, India',
    desc: 'Worked on building modern web interfaces. Gained hands-on experience in HTML, CSS, JavaScript, and responsive design.',
  },
  {
    role: 'Python Trainee',
    company: 'Dream Code',
    duration: 'Jun 2024 – Jul 2024',
    location: 'Chennai, India',
    desc: 'Received intensive training in Python programming. Built foundational scripts and learned object-oriented design principles.',
  },
]

export default function Internships({ darkMode }) {
  return (
    <section id="internships" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <p className={`font-mono text-xs mb-3 ${darkMode ? 'text-ember-500' : 'text-ember-600'}`}>
            02 — Experience
          </p>
          <h2 className={`section-heading mb-6 ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
            My <span className="text-gradient">Internships.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-px ${darkMode ? 'bg-ink-800' : 'bg-ink-200'}`} />

          <div className="space-y-12">
            {internships.map((internship, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-ember-500 border-4 border-ink-950 z-10" />

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                  <div className={`p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                    darkMode
                      ? 'bg-ink-900/40 border-ink-800 hover:border-ember-500/50 hover:bg-ink-900/60'
                      : 'bg-white/60 border-ink-200 hover:border-ember-500/50 hover:bg-white/80'
                  }`}>
                    <div className="flex flex-col mb-4">
                      <h3 className={`font-display text-xl font-bold ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
                        {internship.role}
                      </h3>
                      <div className={`flex items-center gap-2 mt-2 font-mono text-sm ${darkMode ? 'text-ember-400' : 'text-ember-600'}`}>
                        <FiBriefcase size={14} />
                        <span>{internship.company}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className={`flex items-center gap-1.5 font-mono text-xs ${darkMode ? 'text-ink-400' : 'text-ink-500'}`}>
                        <FiCalendar size={12} />
                        <span>{internship.duration}</span>
                      </div>
                      <div className={`flex items-center gap-1.5 font-mono text-xs ${darkMode ? 'text-ink-400' : 'text-ink-500'}`}>
                        <FiMapPin size={12} />
                        <span>{internship.location}</span>
                      </div>
                    </div>

                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-ink-400' : 'text-ink-600'}`}>
                      {internship.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
