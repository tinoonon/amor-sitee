'use client'

import { useEffect, useRef, useState } from 'react'
import { Music, Volume2, VolumeX } from 'lucide-react'
import { MUSIC_SRC } from '@/lib/love-data'

interface MusicPlayerProps {
  /** Quando true, tenta iniciar a reprodução (ex: ao terminar o loading). */
  autoPlay?: boolean
}

export function MusicPlayer({ autoPlay = false }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.15

    const playAudio = () => {
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => {
          setPlaying(false)
          // Se o navegador bloquear o autoplay, tenta tocar na primeira interação
          document.addEventListener('click', playAudio, { once: true })
        })
    }

    playAudio()

    return () => {
      document.removeEventListener('click', playAudio)
    }
  }, [autoPlay])

  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.volume = 0.15
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="none"
        onError={() => setAvailable(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pausar música' : 'Tocar música'}
        title={
          available
            ? playing
              ? 'Pausar música'
              : 'Tocar música'
            : 'Adicione um arquivo de música em /public/music'
        }
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-card/70 text-primary shadow-lg backdrop-blur-md transition-transform hover:scale-105"
      >
        {!available ? (
          <Music className="h-5 w-5" />
        ) : playing ? (
          <Volume2 className="h-5 w-5" />
        ) : (
          <VolumeX className="h-5 w-5" />
        )}
      </button>
    </>
  )
}
