import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Check } from '@phosphor-icons/react'
import { IconButton } from './IconButton'

export type BottomSheetProps = {
  title: string
  /** botón de hecho, o Esc */
  onClose: () => void
  /** botón opcional junto al de hecho, p. ej. `DiceButton size="lg"` */
  action?: ReactNode
  children: ReactNode
}

/**
 * Panel que sube desde abajo en móvil (Figma: `BottomSheet`). No es modal ni flota: ocupa su sitio
 * en la columna de la app, para que lo que se está editando siga a la vista. Se monta al abrirlo.
 */
export function BottomSheet({ title, onClose, action, children }: BottomSheetProps) {
  const ref = useRef<HTMLElement>(null)
  const id = useId()
  // el foco entra al abrir y vuelve a donde estaba al cerrar
  useEffect(() => {
    const before = document.activeElement
    ref.current?.focus({ preventScroll: true })
    return () => {
      if (before instanceof HTMLElement) before.focus({ preventScroll: true })
    }
  }, [])
  return (
    <section
      ref={ref}
      className="lk-sheet"
      role="dialog"
      aria-labelledby={id}
      tabIndex={-1}
      onKeyDown={e => {
        if (e.key !== 'Escape' || e.defaultPrevented) return
        e.stopPropagation()
        onClose()
      }}
    >
      <header className="lk-sheet-head">
        <h2 id={id}>{title}</h2>
        {action}
        <IconButton icon={Check} label="Hecho" size="lg" ghost onClick={onClose} />
      </header>
      <div className="lk-sheet-body">{children}</div>
    </section>
  )
}
