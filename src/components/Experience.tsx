import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { AnimatedHeading } from './AnimatedHeading'

const EXPERIENCES = ['netopia', 'opineo', 'ajicreative'] as const

const DOT_COLORS: Record<string, string> = {
  netopia: 'bg-cyan-500 shadow-cyan-500/50',
  opineo: 'bg-blue-500 shadow-blue-500/50',
  ajicreative: 'bg-violet-500 shadow-violet-500/50',
}

export default function Experience() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const timelineInView = useInView(timelineRef, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 px-4 bg-white dark:bg-slate-950">
      <div className="max-w-3xl mx-auto" ref={ref}>
        <div className="mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-cyan-500 dark:text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3"
          >
            {t('nav.experience')}
          </motion.p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            <AnimatedHeading text={t('experience.title')} inView={inView} delay={0.05} />
          </h2>
        </div>

        <div className="relative" ref={timelineRef}>
          <div className="absolute left-6 top-0 bottom-0 w-px overflow-hidden">
            <motion.div
              initial={{ height: '0%' }}
              animate={timelineInView ? { height: '100%' } : {}}
              transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
              className="w-full bg-linear-to-b from-cyan-500 via-blue-500 to-violet-500"
            />
          </div>

          <div className="flex flex-col gap-10">
            {EXPERIENCES.map((key, index) => {
              const tags = (t(`experience.${key}.tags`, { returnObjects: true }) as string[]) || []
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -40, rotate: -0.8 }}
                  animate={inView ? { opacity: 1, x: 0, rotate: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 + index * 0.18,
                    type: 'spring',
                    stiffness: 90,
                    damping: 16,
                  }}
                  className="relative pl-16"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.18, type: 'spring', stiffness: 260, damping: 18 }}
                    className={`absolute left-4 top-2 w-4 h-4 rounded-full border-2 border-white dark:border-slate-950 ${DOT_COLORS[key]} shadow-lg`}
                  />

                  <motion.div
                    whileHover={{ y: -2, boxShadow: '0 12px 32px rgba(34,211,238,0.08)' }}
                    transition={{ duration: 0.2 }}
                    className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700/50 hover:border-cyan-200 dark:hover:border-cyan-800/50 transition-colors group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {t(`experience.${key}.role`)}
                        </h3>
                        <p className="text-cyan-600 dark:text-cyan-400 font-semibold text-sm mt-0.5">
                          {t(`experience.${key}.company`)}
                        </p>
                      </div>
                      <span className="shrink-0 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-700/60 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {t(`experience.${key}.period`)}
                      </span>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                      {t(`experience.${key}.description`)}
                    </p>

                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {tags.map((tag: string, ti: number) => (
                          <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.3, delay: 0.4 + index * 0.18 + ti * 0.05 }}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-100 dark:border-cyan-800/30"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
