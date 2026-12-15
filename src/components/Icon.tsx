import type { Icon as PhosphorIcon, IconWeight } from '@phosphor-icons/react'

export type IconProps = {
  /** Componente de Phosphor, p. ej. `Check` de `@phosphor-icons/react` */
  icon: PhosphorIcon
  /** Lado de la caja en px */
  size?: number
  /** Light por defecto (como en Figma); Regular para 16 px flojos; Fill = activo */
  weight?: IconWeight
  className?: string
}

/**
 * Envoltorio de iconos Phosphor. Caja de tamaño fijo; el color sale de
 * `currentColor`, así que hereda el color del texto del elemento que lo contiene.
 */
export function Icon({ icon: Glyph, size = 14, weight = 'light', className }: IconProps) {
  return (
    <span className={className ? `lk-icon ${className}` : 'lk-icon'} style={{ width: size, height: size }} aria-hidden="true">
      <Glyph size={size} weight={weight} color="currentColor" />
    </span>
  )
}
