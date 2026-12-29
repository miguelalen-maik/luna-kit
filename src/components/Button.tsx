import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** default: fondo de campo (en táctil, con borde) · ghost: sin fondo · primary: rosa con bisel (acción principal) */
  variant?: 'default' | 'ghost' | 'primary'
  /** sm 24 px · md 28 px · lg 44 px */
  size?: 'sm' | 'md' | 'lg'
  /** ocupa todo el ancho del contenedor */
  block?: boolean
  children: ReactNode
}

/** Botón del sistema (Figma: componente `button`, node 12:95). */
export function Button({ variant = 'default', size = 'md', block, className, type = 'button', children, ...rest }: ButtonProps) {
  const cls = ['lk-btn', `lk-btn--${variant}`, `lk-btn--${size}`, block && 'lk-btn--block', className].filter(Boolean).join(' ')
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  )
}
