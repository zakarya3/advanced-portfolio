import { motion } from 'framer-motion'

interface Props {
  text: string
  className?: string
  inView: boolean
  delay?: number
}

export function AnimatedHeading({ text, className, inView, delay = 0 }: Props) {
  const words = text.split(' ')

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          style={{ marginRight: i < words.length - 1 ? '0.28em' : 0 }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: '115%', opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: '115%', opacity: 0 }}
            transition={{
              duration: 0.55,
              delay: delay + i * 0.09,
              ease: [0.33, 1, 0.68, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
