import { useRef, type ReactElement } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { AnimatedHeading } from './AnimatedHeading'

const SKILLS = {
  languages: ['Node.js', 'PHP', 'Java', 'JavaScript', 'TypeScript', 'Python'],
  frameworks: ['NestJS', 'Express', 'Laravel', 'Spring Boot', 'React', 'Angular', 'Vue', 'Django'],
  databases: ['MySQL', 'PostgreSQL', 'MongoDB'],
  devops: ['Docker', 'CI/CD', 'Nginx', 'AWS EC2', 'AWS S3', 'Git'],
}

const CATEGORY_ICONS: Record<string, ReactElement> = {
  languages: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4-4 4 4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  frameworks: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5zm0 8a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6zm12-1a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
    </svg>
  ),
  databases: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7c0-1.657 3.582-3 8-3s8 1.343 8 3-3.582 3-8 3-8-1.343-8-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v5c0 1.657 3.582 3 8 3s8-1.343 8-3V7" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12v5c0 1.657 3.582 3 8 3s8-1.343 8-3v-5" />
    </svg>
  ),
  devops: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 0 0 4 4h9a5 5 0 1 0-.1-9.999 5.002 5.002 0 0 0-9.78 2.096A4.001 4.001 0 0 0 3 15z" />
    </svg>
  ),
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const badgeVariant = {
  hidden: { opacity: 0, scale: 0.8, y: 8 },
  visible: { opacity: 1, scale: 1, y: 0 },
}

interface SkillCardProps {
  category: keyof typeof SKILLS
  label: string
  skills: string[]
  inView: boolean
  delay: number
}

function SkillCard({ category, label, skills, inView, delay }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35, rotateX: -8 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 35, rotateX: -8 }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.65, 0.3, 0.9] }}
      className="p-6 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-md hover:border-slate-200 dark:hover:border-slate-600 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="p-2 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 text-cyan-500 dark:text-cyan-400">
          {CATEGORY_ICONS[category]}
        </span>
        <h3 className="font-bold text-slate-900 dark:text-white text-base">{label}</h3>
      </div>
      <motion.div
        variants={container}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="flex flex-wrap gap-2"
      >
        {skills.map((skill) => (
          <motion.span
            key={skill}
            variants={badgeVariant}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            whileHover={{
              scale: 1.08,
              boxShadow: '0 0 14px rgba(34, 211, 238, 0.4)',
              borderColor: 'rgba(34, 211, 238, 0.7)',
              color: '#22d3ee',
              transition: { duration: 0.15 },
            }}
            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default function Skills() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-24 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="mb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-cyan-500 dark:text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3"
          >
            {t('nav.skills')}
          </motion.p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            <AnimatedHeading text={t('skills.title')} inView={inView} delay={0.05} />
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {(Object.keys(SKILLS) as Array<keyof typeof SKILLS>).map((cat, i) => (
            <SkillCard
              key={cat}
              category={cat}
              label={t(`skills.${cat}`)}
              skills={SKILLS[cat]}
              inView={inView}
              delay={0.1 + i * 0.12}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
