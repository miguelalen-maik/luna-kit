import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Icon } from './Icon'

export type MenuRowProps = {
  icon: PhosphorIcon
  text: string
  /** a la derecha, lo que hay puesto ahora, p. ej. "Algodón" o "1 activo" */
  value?: string
  onClick: () => void
  disabled?: boolean
}

/** Fila de un menú de `BottomSheet` (Figma: `MenuRow`): icono, nombre y, si hace falta, el valor actual. 44 px de alto. */
export function MenuRow({ icon, text, value, onClick, disabled }: MenuRowProps) {
  return (
    <button type="button" className="lk-menu-row" disabled={disabled} onClick={onClick}>
      <Icon icon={icon} size={20} />
      <span className="lk-menu-row-text">{text}</span>
      {value && <span className="lk-menu-row-value">{value}</span>}
    </button>
  )
}
