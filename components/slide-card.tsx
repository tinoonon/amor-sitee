'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Heart, ImageIcon } from 'lucide-react'
import type { Slide } from '@/lib/love-data'

interface SlideCardProps {
  slide: Slide
}

export function SlideCard({ slide }: SlideCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 18,
  })

  function handleMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <div className="perspective flex w-full flex-col items-center">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY }}
        className="preserve-3d"
      >
        <div className="animate-soft-float">
          {/* Moldura Polaroid */}
          <div className="shimmer-sweep relative w-[17rem] -rotate-2 rounded-md bg-card p-3 pb-12 shadow-[0_25px_50px_-12px_oklch(0.5_0.15_350/0.45)] sm:w-[21rem]">
            <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-gradient-to-br from-[oklch(0.92_0.05_350)] to-[oklch(0.86_0.07_350)]">
              {slide.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.image || '/placeholder.svg'}
                  alt={slide.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                  <ImageIcon className="h-9 w-9" />
                  <span className="px-6 text-center text-xs">
                    Adicione sua foto aqui
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[oklch(0.7_0.19_350/0.12)] to-transparent" />
            </div>
            <p className="absolute inset-x-0 bottom-3 text-center font-script text-xl text-primary">
              {slide.chapter}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Texto */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="mt-8 flex max-w-md flex-col items-center gap-3 px-4 text-center"
      >
        <Heart className="h-5 w-5 text-primary" fill="currentColor" />
        <h2 className="font-heading text-3xl font-semibold text-foreground text-balance sm:text-4xl">
          {slide.title}
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          {slide.text}
        </p>
      </motion.div>
    </div>
  )
}
