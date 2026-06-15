'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FloatingHearts } from '@/components/floating-hearts'
import { LoveLetter } from '@/components/love-letter'
import { LoadingScreen } from '@/components/loading-screen'
import { SlideShow } from '@/components/slide-show'
import { MusicPlayer } from '@/components/music-player'

type Stage = 'letter' | 'loading' | 'slides'

export default function Page() {
  const [stage, setStage] = useState<Stage>('letter')

  return (
    <main className="romantic-bg relative min-h-dvh w-full overflow-hidden">
      <FloatingHearts intense={stage === 'slides'} />

      {/* Player de música — fixo no canto, toca desde o início */}
      <div className="fixed right-4 top-4 z-[70]">
        <MusicPlayer autoPlay />
      </div>

      <AnimatePresence mode="wait">
        {stage === 'letter' && (
          <LoveLetter key="letter" onOpen={() => setStage('loading')} />
        )}
        {stage === 'loading' && (
          <LoadingScreen key="loading" onComplete={() => setStage('slides')} />
        )}
        {stage === 'slides' && <SlideShow key="slides" />}
      </AnimatePresence>
    </main>
  )
}
