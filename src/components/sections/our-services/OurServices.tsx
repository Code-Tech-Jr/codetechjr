'use client'

import { motion } from 'motion/react'
import Container from '@/components/ui/Container'
import Content from '@/components/ui/Content'
import Heading from '@/components/ui/Heading'
import CardOurServices from './CardOurServices'
import { DATA_OUR_SERVICES } from './OurServices.data'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

export default function OurServices() {
  return (
    <Container as="section" id="servicos" className="mt-35">
      <Content className="mb-6 flex-col gap-10 lg:gap-20">
        <Heading variant="title" className="text-center font-russo">
          nossos <br />
          <span className="text-primary animate-glow"> Serviços </span>
        </Heading>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-7 lg:grid-cols-2 2xl:grid-cols-4 2xl:gap-1"
        >
          {DATA_OUR_SERVICES.map((service) => (
            <CardOurServices
              key={service.id}
              source={service.img}
              title={service.title}
              text={service.text}
            />
          ))}
        </motion.div>
      </Content>
    </Container>
  )
}