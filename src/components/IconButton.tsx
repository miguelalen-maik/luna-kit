import type { ButtonHTMLAttributes } from 'react'
import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Icon } from './Icon'

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: PhosphorIcon
  /** obligatorio: es lo que lee el lector de pantalla */
  label: string
  /** md 28 px · sm 24 px */
  size?: 'sm' | 'md'
  /** sin borde en reposo */
  ghost?: boolean
  /** acción destructiva (rojo) */
  danger?: boolean
}

/** Botón cuadrado solo con icono. Si tiene que enseñar su nombre al pasar el ratón, usa `ToolButton`. */
export function IconButton({ icon, label, size = 'md', ghost, danger, className, type = 'button', ...rest }: IconButtonProps) {
  const cls = ['lk-icon-btn', `lk-icon-btn--${size}`, ghost && 'lk-icon-btn--ghost', danger && 'lk-icon-btn--danger', className].filter(Boolean).join(' ')
  return (
    <button type={type} className={cls} aria-label={label} {...rest}>
      <Icon icon={icon} size={size === 'sm' ? 14 : 16} />
    </button>
  )
}
