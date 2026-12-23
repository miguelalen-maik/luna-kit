import type { ReactNode } from 'react'

export type DropOverlayProps = { children: ReactNode }

/** Aviso a pantalla completa mientras se arrastran archivos encima (Figma: `drop-overlay`). No captura el puntero. */
export function DropOverlay({ children }: DropOverlayProps) {
  return <div className="lk-drop">{children}</div>
}
