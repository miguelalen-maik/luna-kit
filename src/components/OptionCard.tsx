import type { ReactNode } from 'react'

export type OptionCardProps = {
  title: string
  /** segunda línea: qué datos necesita, para qué sirve… */
  note?: string
  /** miniatura: imagen, SVG o icono */
  media: ReactNode
  on?: boolean
  disabled?: boolean
  onClick?: () => void
}

/** Tarjeta para elegir una opción con miniatura (Figma: `method-card` y `style-card`). */
export function OptionCard({ title, note, media, on, disabled, onClick }: OptionCardProps) {
  return (
    <button type="button" className={`lk-option${on ? ' is-on' : ''}`} aria-pressed={!!on} disabled={disabled} onClick={onClick}>
      <span className="lk-option-media" aria-hidden="true">{media}</span>
      <span className="lk-option-title">{title}</span>
      {note && <span className="lk-option-note">{note}</span>}
    </button>
  )
}
