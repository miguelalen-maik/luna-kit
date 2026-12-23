import { useEffect, useId, useRef, type ReactNode } from 'react'

export type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** pie, a la izquierda: una nota o un `Progress` */
  status?: ReactNode
  /** pie, a la derecha: los botones, con el principal al final */
  actions?: ReactNode
  /** ancho máximo en px */
  width?: number
  /** no se cierra con Esc ni pulsando fuera (p. ej. mientras exporta) */
  locked?: boolean
}

/** Ventana modal (Figma: `dialog`). Usa el `<dialog>` del navegador: atrapa el foco y lo devuelve al cerrar. */
export function Dialog({ open, onClose, title, children, status, actions, width = 680, locked }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const el = ref.current
    if (open && !el?.open) el?.showModal()
    else if (!open) el?.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      className="lk-dialog"
      style={{ ['--lk-dialog-width' as string]: `${width}px` }}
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
        <h2 id={id}>{title}</h2>
        {children}
        {(status || actions) && (
          <div className="lk-dialog-foot">
            <div className="lk-dialog-status">{status}</div>
            {actions}
          </div>
        )}
      </div>
    </dialog>
  )
}
