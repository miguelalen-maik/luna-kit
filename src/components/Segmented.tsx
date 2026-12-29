import type { ReactNode } from 'react'
import { Row } from './Row'

export type SegmentedOption<T extends string> = { value: T; label: ReactNode; title?: string }

export type SegmentedProps<T extends string> = {
  label: string
  value: T
  options: SegmentedOption<T>[]
  onChange: (value: T) => void
  /** opciones con icono en vez de texto (pon `title` para el nombre accesible) */
  icons?: boolean
  /** versión pequeña de iconos para cabeceras */
  compact?: boolean
  /** md: letra de 12 px y 24 px de alto · sm: con la etiqueta más estrecha · lg: opciones de 36 px en un control de 44, para el dedo (no con `compact`) */
  size?: 'sm' | 'md' | 'lg'
  /** sin la fila con etiqueta */
  bare?: boolean
}

/** Control segmentado (Figma: componente `segment`, node 12:105). Una sola opción activa. */
export function Segmented<T extends string>({ label, value, options, onChange, icons, compact, size = 'md', bare }: SegmentedProps<T>) {
  const cls = ['lk-segmented', icons && 'lk-segmented--icons', compact && 'lk-segmented--compact', size !== 'md' && `lk-segmented--${size}`].filter(Boolean).join(' ')
  const control = (
    <div className={cls} role="radiogroup" aria-label={label}>
      {options.map(o => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          className={o.value === value ? 'is-on' : ''}
          onClick={() => onChange(o.value)}
          title={o.title}
          aria-label={o.title}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
  return bare || compact ? control : <Row label={label} size={size}>{control}</Row>
}
