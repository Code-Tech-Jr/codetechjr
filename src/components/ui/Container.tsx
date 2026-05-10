import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  children: ReactNode
  as?: ElementType
}

const BASE_CLASSES = 'flex w-full items-center justify-center'

export default function Container({
  children,
  as: Component = 'div',
  className,
  ...props
}: ContainerProps) {
  return (
    <Component className={cn(BASE_CLASSES, className)} {...props}>
      {children}
    </Component>
  )
}