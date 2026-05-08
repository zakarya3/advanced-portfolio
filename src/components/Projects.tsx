import { useRef, type ReactElement } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { AnimatedHeading } from './AnimatedHeading'

const PROJECTS = ['caly', 'ai_prompt', 'task_manager'] as const

const PROJECT_GRADIENTS: Record<string, string> = {
  caly: 'from-cyan-500 to-teal-400',
  ai_prompt: 'from-blue-500 to-indigo-500',
  task_manager: 'from-violet-500 to-purple-500',
}

const PROJECT_ICONS: Record<string, ReactElement> = {
  caly: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
    </svg>
  ),
  ai_prompt: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1 1 .3 2.7-1.1 2.7H3.9c-1.4 0-2.1-1.7-1.1-2.7L4 15.3" />
    </svg>
  ),
  task_manager: (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4" />
    </svg>
  ),
}

function TiltCard({
  children,
  gradient,
}: {
  children: React.ReactNode
  gradient: string
}) {
  const rawX = useMotionValue(0.5)
  const rawY = useMotionValue(0.5)
  const rotateY = useTransform(rawX, [0, 1], [-8, 8])
  const rotateX = useTransform(rawY, [0, 1], [8, -8])
  const spring = { stiffness: 200, damping: 24 }
  const springX = useSpring(rotateX, spring)
  const springY = useSpring(rotateY, spring)

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - rect.left) / rect.width)
    rawY.set((e.clientY - rect.top) / rect.height)
  }
  const onMouseLeave = () => {
    rawX.set(0.5)
    rawY.set(0.5)
  }

  return (
    <motion.div
      style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="flex flex-col h-full group"
    >
      <div className={`h-2 rounded-t-2xl bg-linear-to-r ${gradient}`} />
      <div
        className="flex flex-col flex-1 p-6"
        style={{ transform: 'translateZ(16px)' }}
      >
        {children}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 px-4 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="mb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-cyan-500 dark:text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3"
          >
            {t('nav.projects')}
          </motion.p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            <AnimatedHeading text={t('projects.title')} inView={inView} delay={0.05} />
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((key, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.55,
                delay: 0.1 + index * 0.13,
                ease: [0.2, 0.65, 0.3, 0.9],
              }}
              style={{ perspective: '900px' }}
              className="rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-black/30 overflow-hidden transition-shadow duration-300"
            >
              <TiltCard gradient={PROJECT_GRADIENTS[key]}>
                <motion.div
                  className={`inline-flex w-12 h-12 rounded-xl bg-linear-to-br ${PROJECT_GRADIENTS[key]} items-center justify-center text-white mb-5 shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {PROJECT_ICONS[key]}
                </motion.div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {t(`projects.${key}.name`)}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-1 mb-5">
                  {t(`projects.${key}.description`)}
                </p>

                <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-700/50">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-cyan-500 dark:text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17 9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
                  </svg>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-500">
                    {t(`projects.${key}.stack`)}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
