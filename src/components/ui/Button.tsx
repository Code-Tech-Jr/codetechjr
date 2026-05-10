import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'header' | 'hero' | 'form'
  children: ReactNode
}

const BASE_CLASSES =
  'inline-flex items-center justify-center cursor-pointer transition-all ease-in-out select-none active:opacity-80 duration-500'

const GRADIENT_SHARED =
  'border-primary font-montserrat from-primary to-bg hover:text-primary border-[3px] border-solid bg-linear-to-r from-50% to-50% bg-size-[200%_100%] bg-position-[0_0] text-center font-semibold text-white uppercase shadow-lg shadow-black/30 hover:bg-position-[100%_0] hover:shadow-primary/40 active:scale-90'

const buttonVariants: Record<NonNullable<ButtonProps['variant']>, string> = {
  header:
    'uppercase p-2.5 border-primary border-solid border-[2px] text-xl text-primary font-montserrat hover:bg-primary hover:text-white hover:shadow-glow active:scale-90',
  hero: `${GRADIENT_SHARED} w-60 p-5 text-2xl xl:text-3xl`,
  form: `${GRADIENT_SHARED} w-full p-3 text-normal`,
}

export default function Button({
  variant,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        BASE_CLASSES,
        variant && buttonVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}