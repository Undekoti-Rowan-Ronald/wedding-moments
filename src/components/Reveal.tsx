import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

interface Props {
  children: ReactNode
  className?: string
  /** Delay in milliseconds, to stagger neighbouring items */
  delay?: number
}

export default function Reveal({ children, className = '', delay = 0 }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const style = { '--delay': `${delay}ms` } as CSSProperties

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal ${inView ? 'in-view' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}