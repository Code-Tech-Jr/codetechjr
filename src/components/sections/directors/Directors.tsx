'use client'

import { useBreakpoint } from '@/hooks/useBreakpoint'
import Container from '@/components/ui/Container'
import Content from '@/components/ui/Content'
import Heading from '@/components/ui/Heading'
import DirectorsCarousel from './DirectorsCarousel'
import DirectorsGroup from './DirectorsGroup'

export default function Directors() {
  const { isDesktop } = useBreakpoint()

  return (
    <Container as="section" className="mb-15 h-full lg:mb-20">
      <Content className="flex-col justify-center">
        <Heading variant="title" className="mb-8 text-center lg:mb-16">
          Nossos <span className="text-primary animate-glow">Líderes</span>
        </Heading>

        {isDesktop ? <DirectorsGroup /> : <DirectorsCarousel />}
      </Content>
    </Container>
  )
}