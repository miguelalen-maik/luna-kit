import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Info } from '@phosphor-icons/react'
import { Icon } from './Icon'

/**
 * Tooltip (Figma: componente `tooltip`). Oscuro en tema oscuro, claro en tema claro.
 * Se abre al pasar el ratón o al enfocar con teclado; Esc lo cierra.
 * Posición fija calculada para que no lo recorte el scroll del panel.
 */
type Props = {
  text: string
  children?: ReactNode
  label?: string
  /** atajo de teclado que se muestra al lado del texto, p. ej. "⌘Z" */
  shortcut?: string
  /** para usarlo como botón de icono con acción (barra del editor) */
  className?: string
  onClick?: () => void
  disabled?: boolean
  /** para botones que se quedan pulsados */
  pressed?: boolean
  /** contenido largo (lista de atajos); si no, se muestra text */
  content?: ReactNode
}

// pequeño retardo para que no salten al pasar el ratón de camino a otro sitio
const DELAY = 450

export function Tooltip({ text, children, label, shortcut, className, onClick, disabled, pressed, content }: Props) {
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const id = useId()
  const ref = useRef<HTMLButtonElement>(null)
  const tip = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, left: 0, arrow: 'top' as 'top' | 'bottom', ax: 0 })

  // abierto con el dedo no hay ratón que salga: se cierra al tocar en cualquier parte
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    window.addEventListener('pointerdown', close)
    return () => window.removeEventListener('pointerdown', close)
  }, [open])

  useLayoutEffect(() => {
    if (!open || !ref.current || !tip.current) return
    const r = ref.current.getBoundingClientRect()
    const t = tip.current.getBoundingClientRect()
    const m = 8
    let left = r.left + r.width / 2 - t.width / 2
    left = Math.max(m, Math.min(window.innerWidth - t.width - m, left))
    // la flecha (6 px) apunta al centro del botón aunque el globo se desplace para no salirse
    let top = r.bottom + 8
    let arrow: 'top' | 'bottom' = 'top'
    if (top + t.height > window.innerHeight - m) {
      top = r.top - t.height - 8
      arrow = 'bottom'
    }
    const ax = Math.max(10, Math.min(t.width - 10, r.left + r.width / 2 - left))
    setPos({ top, left, arrow, ax })
  }, [open])

  return (
    <>
      <button
        ref={ref}
        type="button"
        className={className ?? 'lk-tooltip-trigger'}
        aria-label={label ?? (onClick ? text : 'Más información')}
        aria-keyshortcuts={shortcut}
        aria-disabled={disabled || undefined}
        aria-pressed={pressed}
        // sin acción propia (la «i» de ayuda), pulsar enseña el texto: con el dedo no hay otra forma
        onClick={disabled ? undefined : (onClick ?? (() => setOpen(true)))}
        aria-describedby={open ? id : undefined}
        onPointerEnter={e => {
          if (e.pointerType === 'touch') return // si no, saldría después de cada toque
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => setOpen(true), DELAY)
        }}
        onPointerLeave={() => {
          window.clearTimeout(timer.current)
          setOpen(false)
        }}
        onFocus={e => e.currentTarget.matches(':focus-visible') && setOpen(true)}
        onBlur={() => setOpen(false)}
        onPointerDown={() => {
          window.clearTimeout(timer.current)
          setOpen(false)
        }}
        onKeyDown={e => e.key === 'Escape' && setOpen(false)}
      >
        {children ?? <Icon icon={Info} size={14} />}
      </button>
      {open && (
        <div ref={tip} id={id} role="tooltip" className="lk-tooltip" data-arrow={pos.arrow} style={{ top: pos.top, left: pos.left, ['--arrow-x' as string]: `${pos.ax}px` }}>
          {content ?? text}
          {shortcut && <kbd className="lk-tooltip-key">{shortcut}</kbd>}
        </div>
      )}
    </>
  )
}
