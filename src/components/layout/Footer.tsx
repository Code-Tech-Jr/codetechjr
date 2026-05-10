'use client'

import Image from 'next/image'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import Container from '@/components/ui/Container'
import Content from '@/components/ui/Content'
import { DATA_INFO } from '../common/InfoBlock.data'
import InfoBlock from '../common/InfoBlock'

const PARTNER_LOGOS = [
  { src: '/logoUnesp.svg', alt: 'Logo Unesp' },
  { src: '/logoFc.svg', alt: 'Logo Faculdade de Ciências' },
  { src: '/logoDco.svg', alt: 'Logo do Departamento de Computação' },
] as const

export default function Footer() {
  const { isDesktop } = useBreakpoint()

  return (
    <Container as="footer" className="bg-footer">
      <Content className="flex flex-col items-center justify-center pt-10 lg:mb-10 lg:flex-row lg:justify-between">

        <div>
          <p className="font-montserrat mb-5 text-center text-white lg:text-left">
            © Code Tech Junior – 2026 | Todos os direitos reservados
          </p>

          <div className="flex w-full flex-row flex-wrap items-center justify-center gap-[1.5em] sm:gap-[2em] lg:items-start lg:justify-start lg:gap-5">
            {isDesktop && (
              <div className="mb-4 flex w-full items-center gap-3 text-xl font-bold text-white">
                <Image src="/favicon.png" alt="Favicon" width={80} height={80} />
                <span className="text-3xl tracking-widest">CODE TECH JR</span>
              </div>
            )}

            <Image
              src="/logo.png"
              alt="Logo Code Tech Jr"
              width={200}
              height={200}
              className="h-50 w-auto object-contain lg:hidden"
            />

            {PARTNER_LOGOS.map(({ src, alt }) => (
              <Image
                key={src}
                src={src}
                alt={alt}
                width={120}
                height={60}
                className="hidden h-10 w-auto object-contain sm:block sm:h-15"
              />
            ))}
          </div>
        </div>

        <div className="mt-10 lg:w-1/3">
          <p className="font-montserrat mb-8 text-center text-2xl font-semibold text-white uppercase lg:text-left">
            Contato
          </p>
          <div className="flex flex-col items-center">
            {DATA_INFO.map((info) => (
              <InfoBlock key={info.id} img={info.img} link={info.link} text={info.text} />
            ))}
          </div>
        </div>

      </Content>
    </Container>
  )
}