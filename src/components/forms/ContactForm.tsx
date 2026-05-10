'use client'

import emailjs from '@emailjs/browser'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useForm, type FieldError } from 'react-hook-form'
import { z } from 'zod'
import Button from '@/components/ui/Button'


const contactSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'O nome deve ter pelo menos 3 caracteres' })
    .max(30, { message: 'O nome deve ter no máximo 30 caracteres' }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: 'Insira um endereço de e-mail válido' }),
  phone: z
    .string()
    .min(10, { message: 'Informe o telefone com DDD' })
    .max(14, { message: 'Digite um número válido' })
    .regex(/^\d+$/, { message: 'Use apenas números' }),
  message: z
    .string()
    .min(10, { message: 'Por favor descreva um pouco mais sobre o seu projeto' })
    .max(400, { message: 'Simplifique a ideia do seu projeto' }),
  honey: z.string().max(0),
})

type ContactData = z.infer<typeof contactSchema>


const COOLDOWN_MS = 60_000
const LAST_SEND_KEY = 'codetech_last_send'

const INPUT_CLASSES =
  'bg-transparent border-2 border-white rounded py-[0.8em] px-[0.8em] text-white text-base md:text-xl focus:outline-none focus:border-primary transition-colors w-full'

const LABEL_CLASSES =
  'text-white mb-2 font-semibold text-sm transition-colors group-focus-within:text-primary'

type Status = { type: 'success' | 'error' | 'info'; message: string } | null

const STATUS_CLASSES: Record<NonNullable<Status>['type'], string> = {
  success: 'border-primary/50 bg-primary/10 text-primary',
  info: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
  error: 'border-red-500/50 bg-red-500/10 text-red-400',
}

const STATUS_ICONS: Record<NonNullable<Status>['type'], string> = {
  success: '✓',
  info: '⚠',
  error: '✕',
}


interface FormFieldProps {
  id: string
  label: string
  error?: FieldError
  children: React.ReactNode
}

function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="group flex flex-col">
      <label className={LABEL_CLASSES} htmlFor={id}>
        {label}
      </label>
      {children}
      {error && <span className="mt-1 text-xs text-red-500">{error.message}</span>}
    </div>
  )
}


export default function ContactForm() {
  const [status, setStatus] = useState<Status>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
    mode: 'onChange',
  })

  const onSubmit = async (data: ContactData) => {
    if (data.honey) return

    const now = Date.now()
    const lastSend = localStorage.getItem(LAST_SEND_KEY)

    if (lastSend && now - Number(lastSend) < COOLDOWN_MS) {
      const secondsLeft = Math.ceil((COOLDOWN_MS - (now - Number(lastSend))) / 1000)
      setStatus({ type: 'info', message: `Aguarde ${secondsLeft} segundos para enviar novamente.` })
      return
    }

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      localStorage.setItem(LAST_SEND_KEY, String(Date.now()))
      setStatus({ type: 'success', message: 'Mensagem enviada! Entraremos em contato.' })
      reset()
    } catch {
      setStatus({ type: 'error', message: 'Erro ao enviar. Tente novamente mais tarde.' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <FormField id="name" label="NOME" error={errors.name}>
        <input className={INPUT_CLASSES} placeholder="Seu Nome" {...register('name')} />
      </FormField>

      <FormField id="email" label="E-MAIL" error={errors.email}>
        <input className={INPUT_CLASSES} placeholder="Seu E-mail" {...register('email')} />
      </FormField>

      <FormField id="phone" label="TELEFONE" error={errors.phone}>
        <input className={INPUT_CLASSES} placeholder="Seu Telefone" {...register('phone')} />
      </FormField>

      <FormField id="message" label="MENSAGEM" error={errors.message}>
        <textarea
          className={`${INPUT_CLASSES} min-h-30 resize-y`}
          placeholder="Mensagem"
          {...register('message')}
        />
      </FormField>

      <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
        <input {...register('honey')} tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {status && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            className={`rounded-lg border p-4 text-sm font-medium ${STATUS_CLASSES[status.type]}`}
          >
            <div className="flex items-center gap-2">
              <span>{STATUS_ICONS[status.type]}</span>
              {status.message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button type="submit" disabled={isSubmitting} variant="form">
        {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
      </Button>
    </form>
  )
}