import Image from 'next/image'
import { cn } from '@/lib/utils'
import Heading from '@/components/ui/Heading'

export interface CardDifferProps extends React.HTMLAttributes<HTMLDivElement> {
  source: string
  title: string
}

const BASE_CLASSES =
  'hover:scale-[110%] transition-all duration-500 mb-4 flex flex-col items-center text-center w-full h-auto min-h-fit p-4'

export default function CardDiffer({ title, source, className, ...props }: CardDifferProps) {
  return (
    <div className={cn(BASE_CLASSES, className)} {...props}>
      <div className="flex w-full max-w-[320px] items-center justify-center">
        <Image
          src={source}
          alt={title}
          width={320}
          height={250}
          className="h-auto max-h-62.5 w-full object-contain"
        />
      </div>

      <Heading variant="subtitle" className="w-full">
        {title}
      </Heading>
    </div>
  )
}