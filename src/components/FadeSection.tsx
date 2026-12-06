import type { ReactNode } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'

type Props = {
  id: string
  className?: string
  children: ReactNode
}

export function FadeSection({ id, className, children }: Props) {
  const { ref, visible } = useFadeIn<HTMLElement>()

  const classes = ['whiteBox', className, 'fadeSection', visible && 'visible']
    .filter(Boolean)
    .join(' ')

  return (
    <section id={id} ref={ref} className={classes}>
      {children}
    </section>
  )
}
