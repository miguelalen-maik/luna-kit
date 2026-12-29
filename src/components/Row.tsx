import type { ReactNode } from 'react'

export type RowProps = {
  label: string
  /** md: letra de 12 px y 24 px de alto · sm: etiqueta de 60 px, para paneles estrechos · lg: 44 px de alto y etiqueta de 84 px, para el dedo */
  size?: 'sm' | 'md' | 'lg'
  /** fill: el control ocupa todo el ancho · end: a la derecha, p. ej. un `Switch` */
  control?: 'fill' | 'end'
  children: ReactNode
}

/** Fila de panel: etiqueta a la izquierda (76 px) y control a la derecha. */
export function Row({ label, size = 'md', control = 'fill', children }: RowProps) {
  return (
    <div className={`lk-row${size === 'md' ? '' : ` lk-row--${size}`}`}>
      <span className="lk-row-label">{label}</span>
      <div className={`lk-row-control${control === 'end' ? ' lk-row-control--end' : ''}`}>{children}</div>
    </div>
  )
}
