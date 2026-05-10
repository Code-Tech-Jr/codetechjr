'use client'

import Image from 'next/image'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import Content from '@/components/ui/Content'
import Navbar from './Navbar'

const scrollToContact = () => {
  document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })
}

export default function Header() {
  const { isDesktop } = useBreakpoint()

  return (
    <Container as="header" id="inicio" className="absolute top-0 left-0 z-50 w-full">
      <Content className="items-center justify-between">
        <Navbar />

        {isDesktop && (
          <Image
            src="/logo.png"
            alt="logo CodeTechJr"
            width={208}
            height={208}
            className="animate-glow w-52"
          />
        )}

        {isDesktop && (
          <Button variant="header" className="font-semibold" onClick={scrollToContact}>
            Fale Conosco
          </Button>
        )}
      </Content>
    </Container>
  )
}