import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import { Button } from './Button'
import { Icon, type IconProps } from './Icon'

export type PopoverProps = {
  /** lo que pone el botón; suele ser el valor de ahora */
  text: string
  /** qué hay dentro, para lectores de pantalla */
  label: string
  icon?: IconProps['icon']
  /** ancho del panel en px */
  width?: number
  /** a qué lado del botón se alinea el panel */
  align?: 'start' | 'center' | 'end'
  children: ReactNode
}

/** Panel que se abre desde un botón (Figma: `Popover`). Se cierra con el mismo botón, al pulsar fuera o con Esc. */
export function Popover({ text, label, icon, width = 352, align = 'center', children }: PopoverProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return
      setOpen(false)
      root.current?.querySelector('button')?.focus()
    }
    addEventListener('pointerdown', outside)
    addEventListener('keydown', escape)
    return () => { removeEventListener('pointerdown', outside); removeEventListener('keydown', escape) }
  }, [open])
  return (
    <div className={`lk-popover lk-popover--${align}`} ref={root}>
      <Button size="sm" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
        {icon && <Icon icon={icon} size={14} />}
        {text}
        <Icon icon={CaretDown} size={12} />
      </Button>
      {open && <div className="lk-popover-panel" role="dialog" aria-label={label} style={{ width }}>{children}</div>}
    </div>
  )
}
