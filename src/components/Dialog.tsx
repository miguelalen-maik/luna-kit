import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from '@phosphor-icons/react'
import { IconButton } from './IconButton'

export type DialogProps = {
  title: string
  onClose: () => void
  children: ReactNode
  /** si la montas solo cuando hace falta, no lo pongas */
  open?: boolean
  /** pie, a la izquierda: una nota o un `Progress` */
  status?: ReactNode
  /** pie, a la derecha: los botones, con el principal al final */
  actions?: ReactNode
  /** md 480 px · lg 680 px, para las que llevan vista previa al lado · full: toda la pantalla, para móvil */
  size?: 'md' | 'lg' | 'full'
  /** ancho máximo en px, si no sirve ninguno de los dos tamaños */
  width?: number
  /** no se cierra con Esc ni pulsando fuera (p. ej. mientras exporta) */
  locked?: boolean
}

/** Ventana modal (Figma: `dialog`). Usa el `<dialog>` del navegador: atrapa el foco y lo devuelve al cerrar. */
export function Dialog({ title, onClose, children, open = true, status, actions, size = 'md', width, locked }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const el = ref.current
    if (open && !el?.open) el?.showModal()
    else if (!open) el?.close()
  }, [open])
  // al desmontarla abierta, el foco vuelve a donde estaba
  useEffect(() => {
    const el = ref.current
    return () => el?.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className={`lk-dialog lk-dialog--${size}`}
      style={width ? { ['--lk-dialog-width' as string]: `${width}px` } : undefined}
      aria-labelledby={id}
      onCancel={e => {
        if (e.target !== e.currentTarget) return
        e.preventDefault()
        if (!locked) onClose()
      }}
      // el navegador puede cerrarla por su cuenta (Esc dos veces seguidas en Chrome)
      onClose={e => e.target === e.currentTarget && open && onClose()}
      onPointerDown={e => e.target === e.currentTarget && !locked && onClose()}
    >
      <div className="lk-dialog-in">
        <header className="lk-dialog-head">
          <h2 id={id}>{title}</h2>
          {size === 'full' && <IconButton icon={X} label="Cerrar" size="lg" ghost disabled={locked} onClick={onClose} />}
        </header>
        <div className="lk-dialog-body">{children}</div>
        {(status || actions) && (
          <div className="lk-dialog-foot">
            {status && <div className="lk-dialog-status">{status}</div>}
            {actions && <div className="lk-dialog-actions">{actions}</div>}
          </div>
        )}
      </div>
    </dialog>
  )
}
