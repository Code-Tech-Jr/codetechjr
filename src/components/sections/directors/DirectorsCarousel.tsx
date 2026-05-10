'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { DATA_DIRECTORS } from './Directors.data'


interface NavButtonProps {
  onClick: () => void
  children: React.ReactNode
}

function NavButton({ onClick, children }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className="hover:bg-primary flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-slate-900 text-white shadow-lg transition-all hover:scale-90 hover:text-black"
    >
      {children}
    </button>
  )
}


export default function DirectorsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const navigate = (dir: 1 | -1) => {
    setDirection(dir)
    setCurrentIndex(
      (prev) => (prev + dir + DATA_DIRECTORS.length) % DATA_DIRECTORS.length
    )
  }

  const current = DATA_DIRECTORS[currentIndex]

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-4">
      <div className="perspective-2000">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            initial={{ rotateY: direction * 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: direction * -90, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full"
          >
            {/* Front */}
            <div
              className="relative aspect-square w-[85vw] max-w-125 overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl ring-1 ring-white/20"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <Image
                src={current.img}
                alt={current.name}
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/30 to-transparent" />
              <div className="font-montserrat absolute bottom-0 w-full p-6 text-white uppercase">
                <div className="flex flex-col items-end gap-0.5">
                  <span className="text-right text-[10px] font-black tracking-[0.2em] text-white">
                    {current.name}
                  </span>
                  <h3 className="animate-glow text-primary text-lg font-bold tracking-normal">
                    {current.description}
                  </h3>
                  <div className="bg-primary mt-2 h-0.5 w-12 self-end opacity-80" />
                </div>
              </div>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 flex items-center justify-center rounded-[2.5rem] border border-white/10 bg-slate-900"
              style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
            >
              <Image src="/favicon.png" alt="" width={64} height={64} className="opacity-10" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-6">
        <NavButton onClick={() => navigate(-1)}>
          <ChevronLeft size={24} />
        </NavButton>

        <span className="font-montserrat text-xs font-bold tracking-widest text-white/50">
          {currentIndex + 1} / {DATA_DIRECTORS.length}
        </span>

        <NavButton onClick={() => navigate(1)}>
          <ChevronRight size={24} />
        </NavButton>
      </div>
    </div>
  )
}