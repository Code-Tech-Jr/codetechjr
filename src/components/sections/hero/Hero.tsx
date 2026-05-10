'use client'

import Image from 'next/image'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Content from '@/components/ui/Content'

const scrollTo = (id: string) => {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const { isDesktop } = useBreakpoint()

  return (
    <Container as="section" className="relative z-10 h-screen overflow-hidden">
      <Image
        src="/bgHero.png"
        alt=""
        fill
        className="animate-pulse-slow z-[-1] mask-[radial-gradient(circle,black_0%,transparent_70%)] object-cover"
      />

      <div className="from-bg absolute inset-x-0 bottom-0 z-[-1] h-1/2 bg-linear-to-t to-transparent" />

      <Content className="flex-col py-20">
        {!isDesktop && (
          <Image
            src="/logo.png"
            alt="logo CodeTechJr"
            width={450}
            height={450}
            className="w-[50vw] max-w-112.5 min-w-50 drop-shadow-[0_0_15px_#01C38E66]"
          />
        )}

        <h1 className="font-russo text-center text-4xl leading-tight text-white uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] md:text-6xl xl:text-8xl">
          A tecnologia que <br /> fala a
          <span className="text-primary animate-glow"> sua </span>língua
        </h1>

        <div className="mt-9 flex flex-col gap-7 sm:flex-row md:mt-20 md:gap-14">
          <Button variant="hero" onClick={() => scrollTo('#servicos')}>
            Nossos <br /> Serviços
          </Button>
          <Button variant="hero" onClick={() => scrollTo('#contato')}>
            Entre em <br /> contato
          </Button>
        </div>
      </Content>
    </Container>
  )
}