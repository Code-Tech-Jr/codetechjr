import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode
  variant: 'title' | 'subtitle'
}

const BASE_CLASSES = 'font-russo text-white'

const headingVariants: Record<HeadingProps['variant'], string> = {
  title: 'uppercase text-6xl leading-[0.8] md:text-7xl xl:text-8xl',
  subtitle: 'text-center text-2xl sm:text-4xl lg:text-3xl xl:h-15 xl:text-4xl',
}

export default function Heading({ children, variant, className, ...props }: HeadingProps) {
  return (
    <h1 className={cn(BASE_CLASSES, headingVariants[variant], className)} {...props}>
      {children}
    </h1>
  )
}