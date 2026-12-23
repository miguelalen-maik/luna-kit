import { useEffect, useId, useRef, type ReactNode } from 'react'

export type DialogProps = {
  title: string
  onClose: () => void
  /** botones del pie, el principal al final */
  actions: ReactNode
  /** md 480 px · lg 680 px */
  size?: 'md' | 'lg'
  children: ReactNode
}

/** Ventana modal. Usa `<dialog>`: atrapa el foco y se cierra con Esc. Móntala solo cuando esté abierta. */
export function Dialog({ title, onClose, actions, size = 'md', children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
    return () => d?.close()
  }, [])
  return (
    <dialog ref={ref} className={`lk-dialog lk-dialog--${size}`} aria-labelledby={id} onCancel={e => { e.preventDefault(); onClose() }}>
      <h2 id={id}>{title}</h2>
      <div className="lk-dialog-body">{children}</div>
      <div className="lk-dialog-actions">{actions}</div>
    </dialog>
  )
}
