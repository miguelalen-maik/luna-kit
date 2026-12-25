import type { ReactNode } from 'react'
import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Icon } from './Icon'

export type ActionBarItemProps = {
  icon: PhosphorIcon
  /** una palabra; siempre se ve, así que no hace falta tooltip */
  text: string
  onClick: () => void
  disabled?: boolean
  /** la sección abierta, en rosa. Solo si la barra cambia de sección; en acciones sueltas no se pone */
  selected?: boolean
}

/** Acción de `ActionBar` (Figma: `ActionBarItem`): icono de 20 px y nombre, con 56 px de alto para el dedo. */
export function ActionBarItem({ icon, text, onClick, disabled, selected }: ActionBarItemProps) {
  return (
    <button type="button" className={`lk-action${selected ? ' is-selected' : ''}`} aria-pressed={selected} disabled={disabled} onClick={onClick}>
      <Icon icon={icon} size={20} />
      {text}
    </button>
  )
}

export type ActionBarProps = {
  /** nombre accesible de la barra */
  label?: string
  /** de tres a cinco `ActionBarItem` */
  children: ReactNode
}

/** Barra de acciones para móvil (Figma: `ActionBar`). Va al pie de la pantalla, a mano del pulgar. */
export function ActionBar({ label = 'Acciones', children }: ActionBarProps) {
  return (
    <div className="lk-action-bar" role="group" aria-label={label}>
      {children}
    </div>
  )
}
