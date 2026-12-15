import type { ReactNode } from 'react'

export type RowProps = { label: string; children: ReactNode }

/** Fila de panel: etiqueta a la izquierda (76 px) y control a la derecha. */
export function Row({ label, children }: RowProps) {
  return (
    <div className="lk-row">
      <span className="lk-row-label">{label}</span>
      <div className="lk-row-control">{children}</div>
    </div>
  )
}
