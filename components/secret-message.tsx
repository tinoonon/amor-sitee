'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { SECRET_MESSAGE } from '@/lib/love-data'

export function SecretMessage() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary/50 hover:text-primary"
      >
        <Heart className="h-4 w-4 text-primary" fill="currentColor" />
        Abra se tiver coragem
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-[oklch(0.4_0.1_350/0.45)] backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={SECRET_MESSAGE.title}
              initial={{ opacity: 0, scale: 0.85, y: 30, rotateX: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-gold/40 bg-card p-8 text-center shadow-[0_30px_60px_-15px_oklch(0.5_0.18_350/0.5)]"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar"
                className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-primary"
              >
                <X className="h-5 w-5" />
              </button>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 260 }}
                className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold to-[oklch(0.78_0.12_75)] text-gold-foreground shadow-lg"
              >
                <Heart className="h-7 w-7" fill="currentColor" />
              </motion.div>
              <h3 className="font-heading text-2xl font-semibold text-foreground">
                {SECRET_MESSAGE.title}
              </h3>
              {/* Para adicionar uma foto ou vídeo, insira aqui. */}
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {SECRET_MESSAGE.body}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
