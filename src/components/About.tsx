import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { AnimatedCounter } from './AnimatedCounter'
import { AnimatedHeading } from './AnimatedHeading'

interface LangBadgeProps {
  lang: string
  level: string
  color: string
  delay: number
  inView: boolean
}

function LangBadge({ lang, level, color, delay, inView }: LangBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay, type: 'spring', stiffness: 200, damping: 18 }}
      className={`inline-flex flex-col items-center gap-1 px-5 py-3 rounded-xl border ${color} text-sm font-semibold`}
    >
      <span className="text-base">{lang}</span>
      <span className="text-xs font-normal opacity-70">{level}</span>
    </motion.span>
  )
}

const STATS = [
  { to: 3, suffix: '+', label: 'Ans d\'expérience' },
  { to: 10, suffix: '+', label: 'Projets livrés' },
  { to: 15, suffix: '+', label: 'Technologies' },
  { to: 3, suffix: '', label: 'Entreprises' },
]

export default function About() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-24 px-4 bg-white dark:bg-slate-950">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <div className="mb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-cyan-500 dark:text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3"
          >
            {t('nav.about')}
          </motion.p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            <AnimatedHeading text={t('about.title')} inView={inView} delay={0.05} />
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8">
              {t('about.bio')}
            </p>

            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-cyan-500 dark:text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657 13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
              </svg>
              <span className="font-medium text-slate-700 dark:text-slate-300">{t('about.location')}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-5">
              {t('about.languages_title')}
            </h3>
            <div className="flex flex-wrap gap-3 mb-10">
              <LangBadge
                lang={t('about.arabic')}
                level={t('about.native')}
                color="border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20"
                delay={0.35}
                inView={inView}
              />
              <LangBadge
                lang={t('about.french')}
                level={t('about.b1')}
                color="border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20"
                delay={0.45}
                inView={inView}
              />
              <LangBadge
                lang={t('about.english')}
                level={t('about.b1')}
                color="border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20"
                delay={0.55}
                inView={inView}
              />
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <div className="grid grid-cols-2 gap-4 text-center">
                {STATS.map(({ to, suffix, label }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                    className="py-3"
                  >
                    <div className="text-2xl font-extrabold text-cyan-500 dark:text-cyan-400">
                      <AnimatedCounter to={to} suffix={suffix} />
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">{label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
