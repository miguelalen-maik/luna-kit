import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { ICON_SIZE } from './IconButton'
import { Tooltip } from './Tooltip'

export type ToolButtonProps = {
  icon: PhosphorIcon
  /** lo que dice el tooltip; también es el nombre accesible si no hay `label` */
  text: string
  label?: string
  /** atajo de teclado, p. ej. "⌘Z" */
  shortcut?: string
  onClick: () => void
  disabled?: boolean
  /** md 28 px · sm 24 px · lg 44 px, para el dedo */
  size?: 'sm' | 'md' | 'lg'
  /** se ve en reposo: con fondo, o con borde en lg */
  border?: boolean
  /** para botones que se quedan pulsados: icono en color de texto principal */
  active?: boolean
}

/** Botón de icono con tooltip y atajo (Figma: `tool-button`). Para barras de herramientas. */
export function ToolButton({ icon, text, label, shortcut, onClick, disabled, size = 'md', border, active }: ToolButtonProps) {
  const cls = ['lk-icon-btn', `lk-icon-btn--${size}`, border ? 'lk-icon-btn--border' : 'lk-icon-btn--ghost', active && 'is-active'].filter(Boolean).join(' ')
  return (
    <Tooltip className={cls} text={text} label={label} shortcut={shortcut} onClick={onClick} disabled={disabled} pressed={active}>
      <Icon icon={icon} size={ICON_SIZE[size]} />
    </Tooltip>
  )
}
