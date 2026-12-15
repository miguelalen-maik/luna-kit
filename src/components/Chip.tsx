import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & { on?: boolean; children: ReactNode }

/** Píldora seleccionable (p. ej. textos de muestra). */
export function Chip({ on, className, type = 'button', children, ...rest }: ChipProps) {
  return (
    <button type={type} aria-pressed={on} className={['lk-chip', on && 'is-on', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </button>
  )
}
