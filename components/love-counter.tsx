'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { RELATIONSHIP_START } from '@/lib/love-data'

function diff(start: Date) {
  const now = Date.now()
  let delta = Math.max(0, Math.floor((now - start.getTime()) / 1000))
  const days = Math.floor(delta / 86400)
  delta -= days * 86400
  const hours = Math.floor(delta / 3600)
  delta -= hours * 3600
  const minutes = Math.floor(delta / 60)
  const seconds = delta - minutes * 60
  return { days, hours, minutes, seconds }
}

export function LoveCounter() {
  const [time, setTime] = useState(() => diff(RELATIONSHIP_START))

  useEffect(() => {
    const id = window.setInterval(() => setTime(diff(RELATIONSHIP_START)), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'dias', value: time.days },
    { label: 'horas', value: time.hours },
    { label: 'min', value: time.minutes },
    { label: 'seg', value: time.seconds },
  ]

  return (
    <div className="rounded-2xl border border-border/60 bg-card/70 px-4 py-3 shadow-lg backdrop-blur-md">
      <p className="mb-2 flex items-center justify-center gap-2 text-xs font-medium text-foreground">
        <Heart className="h-3.5 w-3.5 text-primary" fill="currentColor" />
        Estamos juntos há
      </p>
      <div className="flex items-center gap-3">
        {units.map((u) => (
          <div key={u.label} className="flex min-w-12 flex-col items-center">
            <span className="font-heading text-2xl font-semibold tabular-nums text-primary sm:text-3xl">
              {String(u.value).padStart(2, '0')}
            </span>
            <span className="text-[0.65rem] uppercase tracking-wide text-muted-foreground">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
