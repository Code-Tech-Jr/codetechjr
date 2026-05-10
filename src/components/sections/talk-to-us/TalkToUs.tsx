import Image from 'next/image'
import Container from '@/components/ui/Container'
import Content from '@/components/ui/Content'
import Heading from '@/components/ui/Heading'
import InfoBlock from '@/components/common/InfoBlock'
import { DATA_INFO } from '@/components/common/InfoBlock.data'
import ContactForm from '@/components/forms/ContactForm'

export default function TalkToUs() {
  return (
    <Container as="section" id="contato" className="mb-20">
      <Content className="relative flex-col gap-10 md:flex-row md:gap-30">
        <Image
          src="/favicon.png"
          alt=""
          width={280}
          height={280}
          className="animate-glow absolute top-1/2 left-1/2 w-70 -translate-x-1/2 -translate-y-1/2 opacity-15 pointer-events-none"
        />

        <div className="w-full md:w-1/2">
          <Heading variant="title" className="mb-7">
            Fale <span className="text-primary animate-glow"> Conosco</span>
          </Heading>

          <p className="font-montserrat mb-8 text-left text-sm leading-relaxed font-normal text-white sm:text-base lg:text-xl">
            Quer trabalhar em conjunto? Preencha o formulário e entraremos em contato em breve!
            Será um prazer falar com você.
          </p>

          <div className="mb-10 w-full">
            {DATA_INFO.map((info) => (
              <InfoBlock key={info.id} img={info.img} link={info.link} text={info.text} />
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <ContactForm />
        </div>
      </Content>
    </Container>
  )
}