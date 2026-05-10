'use client'

import Image from 'next/image'
import { useState } from 'react'

export interface InfoBlockProps {
  img: string
  text: string
  link: string
}

export default function InfoBlock({ img, text, link }: InfoBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleAction = async (e: React.MouseEvent) => {
    if (link) return
    e.preventDefault()
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mb-6 w-full">
      <a
        href={link || '#'}
        onClick={handleAction}
        target={link ? '_blank' : undefined}
        rel={link ? 'noopener noreferrer' : undefined}
        className="group hover:text-primary flex w-fit items-center gap-3 text-white transition-colors"
      >
        <Image src={img} alt="" width={36} height={36} className="mt-1 w-6 shrink-0 sm:w-7 lg:w-9" />
        <div className="flex flex-col">
          <p className="font-montserrat text-sm font-semibold break-all uppercase sm:text-base">
            {text}
          </p>
          {copied && (
            <span className="text-primary animate-pulse text-[16px]">Copiado!</span>
          )}
        </div>
      </a>
    </div>
  )
}