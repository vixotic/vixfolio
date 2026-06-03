import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

const typedLine = 'vixotic / systems that stay readable'
const loaderSignals = ['frontend', 'ai workflows', 'motion', 'production']

export function IntroLoader() {
  const { reducedMotion } = useMotionPreferences()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), reducedMotion ? 300 : 1900)

    return () => window.clearTimeout(timeout)
  }, [reducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[100] flex items-end bg-[#070807] px-5 pb-8 md:px-8 md:pb-10"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: reducedMotion ? 0.15 : 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-full">
            <div className="mb-5 h-px w-full overflow-hidden bg-[#f5f1e8]/10">
              <motion.div
                className="h-full bg-[#60f2d5]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reducedMotion ? 0.1 : 1.2, ease: 'easeInOut' }}
                style={{ transformOrigin: 'left' }}
              />
            </div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5f1e8]/70">
              <span className="text-[#60f2d5]">&gt;</span>{' '}
              <span className={reducedMotion ? '' : 'loader-typewriter'}>{typedLine}</span>
              <span className="loader-caret ml-1 inline-block h-3 w-px translate-y-0.5 bg-[#f5f1e8]/75" />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f5f1e8]/38">
              {loaderSignals.map((line, index) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reducedMotion ? 0.1 : 0.4,
                    delay: reducedMotion ? 0 : index * 0.18,
                    ease: 'easeOut',
                  }}
                >
                  {line}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
