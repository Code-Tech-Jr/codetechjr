import { forwardRef } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

const BASE_CLASSES = 'flex w-11/12 items-center'

const Content = forwardRef<HTMLDivElement, ContentProps>(
  ({ children, className, ...props }, ref) => (
    <div ref={ref} className={cn(BASE_CLASSES, className)} {...props}>
      {children}
    </div>
  )
)

Content.displayName = 'Content'

export default Content