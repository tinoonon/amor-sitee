'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, LockOpen, Heart } from 'lucide-react'
import { RECIPIENT_NAME } from '@/lib/love-data'

interface LoveLetterProps {
  onOpen: () => void
}

export function LoveLetter({ onOpen }: LoveLetterProps) {
  const [unlocking, setUnlocking] = useState(false)

  function handleUnlock() {
    if (unlocking) return
    setUnlocking(true)
    // Sequência cinematográfica antes de transicionar (~3.4s)
    window.setTimeout(onOpen, 3400)
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col items-center justify-center gap-10 px-6 py-16">
      <div className="perspective">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="preserve-3d"
        >
          <motion.div
            animate={
              unlocking
                ? { rotateX: -12, scale: 1.04, y: -10 }
                : { rotateZ: [-1.2, 1.2, -1.2], y: [0, -8, 0] }
            }
            transition={
              unlocking
                ? { duration: 1, ease: 'easeInOut' }
                : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            }
            className="preserve-3d relative"
          >
            {/* Envelope / carta */}
            <div className="shimmer-sweep relative flex h-64 w-[20rem] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[oklch(0.82_0.12_350)] to-[oklch(0.74_0.17_350)] shadow-[0_30px_60px_-15px_oklch(0.5_0.18_350/0.55)] sm:h-72 sm:w-[26rem]">
              {/* Aba do envelope */}
              <motion.div
                className="absolute left-0 top-0 z-20 h-1/2 w-full origin-top"
                style={{ transformStyle: 'preserve-3d' }}
                animate={unlocking ? { rotateX: 180 } : { rotateX: 0 }}
                transition={{ duration: 1, delay: 0.6, ease: 'easeInOut' }}
              >
                <div
                  className="h-full w-full bg-gradient-to-br from-[oklch(0.8_0.13_350)] to-[oklch(0.72_0.18_350)] backface-hidden"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                />
              </motion.div>

              {/* Papel saindo */}
              <motion.div
                className="absolute inset-x-6 bottom-4 z-10 rounded-md bg-[oklch(0.99_0.01_90)] p-4 text-center shadow-lg"
                initial={false}
                animate={
                  unlocking
                    ? { y: -90, opacity: 1, height: 'auto' }
                    : { y: 30, opacity: 0 }
                }
                transition={{ duration: 1, delay: 1.4, ease: 'easeOut' }}
              >
                <p className="font-script text-2xl text-primary">Para {RECIPIENT_NAME}</p>
                <Heart className="mx-auto mt-1 h-5 w-5 text-primary" fill="currentColor" />
              </motion.div>

              {/* Selo com cadeado */}
              <motion.button
                type="button"
                onClick={handleUnlock}
                aria-label="Destravar a carta"
                className="absolute left-1/2 top-1/2 z-30 -ml-9 -mt-9 flex h-18 w-18 items-center justify-center rounded-full bg-gradient-to-br from-gold to-[oklch(0.78_0.12_75)] text-gold-foreground shadow-[0_8px_24px_oklch(0.5_0.1_70/0.6)] animate-glow"
                whileHover={{ scale: unlocking ? 1 : 1.08 }}
                whileTap={{ scale: unlocking ? 1 : 0.94 }}
                animate={
                  unlocking
                    ? { scale: [1, 1.25, 0], rotate: [0, -12, 20], opacity: [1, 1, 0] }
                    : { scale: 1 }
                }
                transition={unlocking ? { duration: 0.9, times: [0, 0.5, 1] } : {}}
                style={{ width: '4.5rem', height: '4.5rem' }}
              >
                <AnimatePresence mode="wait">
                  {unlocking ? (
                    <motion.span
                      key="open"
                      initial={{ opacity: 0, rotate: -30 }}
                      animate={{ opacity: 1, rotate: 0 }}
                    >
                      <LockOpen className="h-7 w-7" />
                    </motion.span>
                  ) : (
                    <motion.span key="closed" exit={{ opacity: 0 }}>
                      <Lock className="h-7 w-7" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Luz rosa saindo */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-1/2 -ml-32 -mt-32 h-64 w-64 rounded-full bg-[radial-gradient(circle,oklch(0.85_0.15_350/0.9),transparent_70%)]"
                initial={{ opacity: 0, scale: 0.2 }}
                animate={unlocking ? { opacity: [0, 0.9, 0], scale: [0.2, 3, 5] } : { opacity: 0 }}
                transition={{ duration: 1.6, delay: 1.8, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {!unlocking && (
          <motion.div
            exit={{ opacity: 0, y: 10 }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <h1 className="font-heading text-2xl font-medium text-foreground text-balance sm:text-3xl">
              Você recebeu uma carta especial
            </h1>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              Toque no cadeado dourado para abrir
              <Heart className="h-4 w-4 text-primary" fill="currentColor" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flash final que cobre a tela */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-50 bg-[oklch(0.95_0.06_350)]"
        initial={{ opacity: 0 }}
        animate={unlocking ? { opacity: [0, 0, 1] } : { opacity: 0 }}
        transition={{ duration: 1.2, delay: 2.4, times: [0, 0.6, 1] }}
      />
    </div>
  )
}
