import { Reveal } from './Reveal'

type SectionHeadProps = {
  index: string
  title: string
  note?: string
}

export function SectionHead({ index, title, note }: SectionHeadProps) {
  return (
    <Reveal className="section-head">
      <span className="section-index">{index}</span>
      <h2 className="section-title">{title}</h2>
      {note && <span className="section-note">{note}</span>}
    </Reveal>
  )
}
