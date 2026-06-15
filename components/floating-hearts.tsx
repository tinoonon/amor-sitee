'use client'

import { useEffect, useState } from 'react'
import { Heart, Sparkles, Star } from 'lucide-react'

interface FloatingHeartsProps {
  count?: number
  intense?: boolean
}

type Particle = {
  left: number
  size: number
  delay: number
  duration: number
  opacity: number
  kind: 'heart' | 'sparkle' | 'star'
}

export function FloatingHearts({ count = 18, intense = false }: FloatingHeartsProps) {
  // Gera as partículas apenas no cliente para evitar erro de hidratação
  // (Math.random difere entre servidor e cliente).
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const kinds: Particle['kind'][] = ['heart', 'heart', 'sparkle', 'star']
    setParticles(
      Array.from({ length: count }).map((_, i) => ({
        left: Math.random() * 100,
        size: 12 + Math.random() * (intense ? 30 : 20),
        delay: Math.random() * 12,
        duration: 9 + Math.random() * 10,
        opacity: 0.25 + Math.random() * 0.45,
        kind: kinds[i % kinds.length],
      })),
    )
  }, [count, intense])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {particles.map((p, i) => {
        const Icon = p.kind === 'heart' ? Heart : p.kind === 'sparkle' ? Sparkles : Star
        const color = p.kind === 'star' ? 'text-gold' : 'text-primary'
        return (
          <span
            key={i}
            className="absolute bottom-[-40px]"
            style={
              {
                left: `${p.left}%`,
                ['--s' as string]: 1,
                ['--o' as string]: p.opacity,
                animation: `floatUp ${p.duration}s linear ${p.delay}s infinite`,
              } as React.CSSProperties
            }
          >
            <Icon
              className={color}
              style={{ width: p.size, height: p.size }}
              fill={p.kind === 'heart' ? 'currentColor' : 'none'}
            />
          </span>
        )
      })}
    </div>
  )
}
