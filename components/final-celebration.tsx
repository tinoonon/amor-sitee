'use client'

import { useMemo } from 'react'
import { Heart } from 'lucide-react'

export function FinalCelebration() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 36 }).map(() => ({
        left: Math.random() * 100,
        size: 14 + Math.random() * 26,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 4,
        gold: Math.random() > 0.65,
      })),
    [],
  )

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {/* Explosão suave de luz rosa */}
      <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.88_0.12_350/0.5),transparent_70%)]" />
      {/* Chuva de corações */}
      {hearts.map((h, i) => (
        <span
          key={i}
          className="absolute top-[-40px]"
          style={{
            left: `${h.left}%`,
            animation: `heartFall ${h.duration}s linear ${h.delay}s infinite`,
          }}
        >
          <Heart
            className={h.gold ? 'text-gold' : 'text-primary'}
            style={{ width: h.size, height: h.size }}
            fill="currentColor"
          />
        </span>
      ))}
    </div>
  )
}
