'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 15)
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="animate-in fade-in zoom-in fixed right-6 bottom-6 z-99 cursor-pointer rounded-2xl bg-white/20 p-3 shadow-2xl backdrop-blur-[15px] backdrop-saturate-180 transition-all duration-300 hover:scale-110 active:scale-95"
      aria-label="Voltar ao topo"
    >
      <Image src="/arrowUp.svg" alt="flecha para cima" width={24} height={24} />
    </button>
  )
}