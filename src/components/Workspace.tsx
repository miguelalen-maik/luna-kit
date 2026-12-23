import { useState, type ReactNode } from 'react'
import { Segmented } from './Segmented'

export type PanelProps = {
  /** nombre accesible del panel */
  label: string
  /** cabecera fija, p. ej. `Brand`. En móvil no se ve */
  head?: ReactNode
  /** pie fijo. En móvil los pies de los dos paneles se juntan abajo y se ven siempre */
  foot?: ReactNode
  children: ReactNode
}

/** Panel lateral de `Workspace`: cabecera y pie fijos, y contenido con scroll. */
export function Panel({ label, head, foot, children }: PanelProps) {
  return (
    <aside className="lk-panel" aria-label={label}>
      {head && <div className="lk-panel-head">{head}</div>}
      <div className="lk-panel-body">{children}</div>
      {foot && <footer className="lk-panel-foot">{foot}</footer>}
    </aside>
  )
}

export type WorkspaceProps = {
  /** `Panel` de la izquierda: lo que transforma */
  left: ReactNode
  /** `Panel` de la derecha: vista previa, contenido y Exportar en el pie */
  right: ReactNode
  /** nombres de las pestañas que cambian de panel en móvil */
  tabs: [left: string, right: string]
  /** barra a todo el ancho bajo el lienzo, p. ej. una línea de tiempo */
  dock?: ReactNode
  /** el lienzo */
  children: ReactNode
}

/**
 * Esqueleto de editor de las apps Luna: panel, lienzo y panel.
 * Hasta 900 px el lienzo sube arriba y los paneles van debajo; hasta 600 px, en pestañas.
 */
export function Workspace({ left, right, tabs, dock, children }: WorkspaceProps) {
  const [tab, setTab] = useState<'left' | 'right'>('left')
  return (
    <div className={`lk-workspace is-${tab}`}>
      {left}
      <main className="lk-workspace-main">{children}</main>
      {right}
      {dock && <div className="lk-workspace-dock">{dock}</div>}
      <nav className="lk-workspace-tabs">
        <Segmented bare label="Panel" value={tab} options={[{ value: 'left', label: tabs[0] }, { value: 'right', label: tabs[1] }]} onChange={setTab} />
      </nav>
    </div>
  )
}
