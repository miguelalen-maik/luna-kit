import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ThumbProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** qué es la imagen; como no lleva texto a la vista, es su nombre accesible */
  label: string
  on?: boolean
  /** md 56 px · lg 64 px, para el dedo */
  size?: 'md' | 'lg'
  /** imagen, SVG o canvas: ocupa todo el hueco sin recortarse */
  children?: ReactNode
}

/** Miniatura que se elige (Figma: `Thumb`): stickers, objetos o imágenes en una cuadrícula. */
export function Thumb({ label, on = false, size = 'md', className, type = 'button', children, ...rest }: ThumbProps) {
  return (
    <button type={type} aria-label={label} aria-pressed={on} className={['lk-thumb', `lk-thumb--${size}`, on && 'is-on', className].filter(Boolean).join(' ')} {...rest}>
      <span className="lk-thumb-media" aria-hidden="true">{children}</span>
    </button>
  )
}
