import { getTech, type TechKey } from '../data/tech'

type Props = {
  techKey: TechKey
  as?: 'li' | 'div'
  className?: string
}

export function TechPill({ techKey, as: Tag = 'div', className }: Props) {
  const tech = getTech(techKey)
  const classes = ['pill', className, tech.category].filter(Boolean).join(' ')

  return <Tag className={classes}>{tech.label}</Tag>
}
