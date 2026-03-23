import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ContainerScroll } from './ui/container-scroll-animation'

const skillCategories = [
  {
    name: 'Frontend',
    icon: '⬡',
    skills: [
      { name: 'React.js', level: 82 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'JavaScript', level: 80 },
      { name: 'Figma (UI Design)', level: 72 },
    ],
  },
  {
    name: 'Backend',
    icon: '⬢',
    skills: [
      { name: 'Node.js', level: 78 },
      { name: 'Python', level: 84 },
      { name: 'Java', level: 80 },
      { name: 'MySQL', level: 82 },
    ],
  },
  {
    name: 'Concepts',
    icon: '◈',
    skills: [
      { name: 'OOP (Java / Python)', level: 85 },
      { name: 'DBMS', level: 80 },
      { name: 'Data Structures', level: 72 },
      { name: 'REST APIs', level: 76 },
    ],
  },
  {
    name: 'Tools',
    icon: '◇',
    skills: [
      { name: 'GitHub / Git', level: 86 },
      { name: 'VS Code', level: 92 },
      { name: 'SQL*Plus', level: 75 },
      { name: 'Figma', level: 70 },
    ],
  },
  {
    name: 'Soft Skills',
    icon: '✦',
    skills: [
      { name: 'Communication', level: 90 },
      { name: 'Teamwork', level: 88 },
      { name: 'Problem Solving', level: 95 },
      { name: 'Time Management', level: 85 },
      { name: 'Adaptability', level: 92 },
    ],
  },
]

function SkillBar({ name, level, darkMode, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className={`font-mono text-sm ${darkMode ? 'text-ink-300' : 'text-ink-700'}`}>{name}</span>
        <span className={`font-mono text-xs ${darkMode ? 'text-ink-500' : 'text-ink-500'}`}>{level}%</span>
      </div>
      <div className={`h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-ink-800' : 'bg-ink-200'}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-ember-500 to-amber-400"
        />
      </div>
    </div>
  )
}

function CategoryCard({ category, darkMode, cardDelay }) {
  return (
    <div className={`p-6 rounded-2xl border ${
        darkMode ? 'bg-ink-900/60 border-ink-800' : 'bg-white/70 border-ink-200'
      } transition-all duration-300`}>
      <div className="flex items-center gap-3 mb-6">
        <span className="text-xl text-ember-500">{category.icon}</span>
        <h3 className={`font-display font-bold text-lg ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
          {category.name}
        </h3>
      </div>
      {category.skills.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          darkMode={darkMode}
          delay={cardDelay + i * 0.08}
        />
      ))}
    </div>
  )
}

export default function Skills({ darkMode }) {
  return (
    <section id="skills" className="py-2 px-4 relative">
      <ContainerScroll
        titleComponent={
          <div className="mb-10 text-center">
            <p className={`font-mono text-xs mb-3 ${darkMode ? 'text-ember-500' : 'text-ember-600'}`}>
              02 — Skills
            </p>
            <h2 className={`section-heading ${darkMode ? 'text-ink-100' : 'text-ink-900'}`}>
              Tools of the <span className="text-gradient">trade.</span>
            </h2>
          </div>
        }
      >
        <div className="grid sm:grid-cols-2 gap-6 p-8 md:p-12">
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.name} category={cat} darkMode={darkMode} cardDelay={i * 0.1} />
          ))}
        </div>
      </ContainerScroll>
    </section>
  )
}
