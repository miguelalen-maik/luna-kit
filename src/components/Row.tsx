import type { ReactNode } from 'react'

export type RowProps = {
  label: string
  /** sm: texto de 12 px y etiqueta de 60 px, para paneles estrechos */
  size?: 'sm' | 'md'
  /** fill: el control ocupa todo el ancho · end: a la derecha, p. ej. un `Switch` */
  control?: 'fill' | 'end'
  children: ReactNode
}

/** Fila de panel: etiqueta a la izquierda (76 px) y control a la derecha. */
export function Row({ label, size = 'md', control = 'fill', children }: RowProps) {
  return (
    <div className={`lk-row${size === 'sm' ? ' lk-row--sm' : ''}`}>
      <span className="lk-row-label">{label}</span>
      <div className={`lk-row-control${control === 'end' ? ' lk-row-control--end' : ''}`}>{children}</div>
    </div>
  )
}
