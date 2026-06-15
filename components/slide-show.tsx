'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { SLIDES, FINAL_MESSAGE } from '@/lib/love-data'
import { SlideCard } from '@/components/slide-card'
import { LoveCounter } from '@/components/love-counter'
import { SecretMessage } from '@/components/secret-message'
import { FinalCelebration } from '@/components/final-celebration'

export function SlideShow() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const total = SLIDES.length
  const isLast = index === total - 1

  const go = useCallback(
    (dir: number) => {
      setDirection(dir)
      setIndex((i) => Math.min(total - 1, Math.max(0, i + dir)))
    },
    [total],
  )

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80, scale: 0.92, filter: 'blur(8px)' }),
    center: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80, scale: 0.92, filter: 'blur(8px)' }),
  }

  return (
    <div className="relative z-10 flex min-h-dvh flex-col">
      {/* Brilho extra no último slide */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_40%,oklch(0.92_0.08_350/0.6),transparent_65%)]"
        animate={{ opacity: isLast ? 1 : 0 }}
        transition={{ duration: 1.2 }}
      />

      {isLast && <FinalCelebration />}

      {/* Topo: contador */}
      <header className="relative z-20 flex justify-center px-4 pt-6">
        <LoveCounter />
      </header>

      {/* Slide central */}
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={SLIDES[index].id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="w-full"
          >
            {isLast ? (
              <FinalSlide />
            ) : (
              <div className="flex justify-center">
                <SlideCard slide={SLIDES[index]} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navegação */}
      <footer className="relative z-20 flex flex-col items-center gap-4 px-4 pb-8">
        <div className="flex items-center gap-4">
          <NavButton
            direction="prev"
            disabled={index === 0}
            onClick={() => go(-1)}
          />
          <span className="min-w-20 text-center text-sm font-medium text-muted-foreground tabular-nums">
            Slide {index + 1} de {total}
          </span>
          <NavButton
            direction="next"
            disabled={isLast}
            onClick={() => go(1)}
          />
        </div>

        {/* Indicadores */}
        <div className="flex items-center gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              aria-label={`Ir para o slide ${i + 1}`}
              onClick={() => {
                setDirection(i > index ? 1 : -1)
                setIndex(i)
              }}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-6 bg-primary' : 'w-2 bg-primary/30'
              }`}
            />
          ))}
        </div>

        <SecretMessage />
      </footer>
    </div>
  )
}

function NavButton({
  direction,
  disabled,
  onClick,
}: {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Slide anterior' : 'Próximo slide'}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-card/60 text-primary shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100 disabled:hover:bg-card/60 disabled:hover:text-primary"
    >
      <Icon className="h-6 w-6" />
    </button>
  )
}

function FinalSlide() {
  return (
    <div className="flex flex-col items-center gap-5 px-4 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ duration: 0.8, times: [0, 0.6, 1] }}
      >
        <Heart
          className="h-14 w-14 text-primary drop-shadow-[0_6px_18px_oklch(0.7_0.19_350/0.6)]"
          fill="currentColor"
        />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="font-script text-6xl text-primary text-balance sm:text-7xl"
      >
        {FINAL_MESSAGE.title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="max-w-lg text-pretty text-lg leading-relaxed text-foreground"
      >
        {FINAL_MESSAGE.body}
      </motion.p>
    </div>
  )
}
