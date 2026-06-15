'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import { LOADING_MESSAGES } from '@/lib/love-data'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const total = 6000 // ~6s
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, (elapsed / total) * 100)
      setProgress(pct)
      if (pct < 100) {
        raf = requestAnimationFrame(tick)
      } else {
        window.setTimeout(onComplete, 700)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  useEffect(() => {
    const id = window.setInterval(() => {
      setMessageIndex((i) => (i + 1) % LOADING_MESSAGES.length)
    }, 1700)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex min-h-dvh flex-col items-center justify-center gap-10 px-6"
    >
      <p className="font-heading text-xl text-foreground text-balance text-center sm:text-2xl">
        Preparando uma surpresa especial...
      </p>

      {/* Coração 3D girando */}
      <div className="perspective">
        <div className="preserve-3d animate-spin-heart">
          <Heart
            className="h-20 w-20 text-primary drop-shadow-[0_8px_20px_oklch(0.7_0.19_350/0.5)] sm:h-24 sm:w-24"
            fill="currentColor"
          />
        </div>
      </div>

      {/* Barra de progresso */}
      <div className="w-full max-w-sm">
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-secondary shadow-inner">
          <motion.div
            className="shimmer-sweep relative h-full rounded-full bg-gradient-to-r from-[oklch(0.78_0.16_350)] to-[oklch(0.7_0.2_350)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
          <AnimatePresence mode="wait">
            <motion.span
              key={messageIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
            >
              {LOADING_MESSAGES[messageIndex]}
            </motion.span>
          </AnimatePresence>
          <span className="font-medium tabular-nums text-primary">
            {Math.round(progress)}%
          </span>
        </div>
      </div>
    </motion.div>
  )
}
