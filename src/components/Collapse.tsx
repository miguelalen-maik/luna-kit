import type { ReactNode } from 'react'

/** Contenedor que se despliega con una animación corta (lo de abajo baja en vez de saltar). */
export function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className={`lk-collapse${open ? ' is-open' : ''}`} inert={!open}>
      <div className="lk-collapse-inner">{children}</div>
    </div>
  )
}
