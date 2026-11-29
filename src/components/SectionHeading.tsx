import type { ReactNode } from 'react'

type Props = {
  tag: string
  title: ReactNode
  desc?: ReactNode
  align?: 'start' | 'center'
  light?: boolean
  className?: string
}

export default function SectionHeading({ tag, title, desc, align = 'start', light, className = '' }: Props) {
  return (
    <div className={`section-heading section-heading--${align}${light ? ' section-heading--light' : ''} ${className}`}>
      <span className={`tag${light ? ' tag--light' : ''}`}>{tag}</span>
      <h2 className="section-title">{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </div>
  )
}
