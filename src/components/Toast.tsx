import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, WarningCircle, X } from '@phosphor-icons/react'
import { Button } from './Button'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

export type ToastData = {
  /** lo pone `useToast`: distingue dos avisos seguidos con el mismo texto */
  id: number
  text: string
  /** normal se va solo; error se queda hasta cerrarlo */
  tone?: 'normal' | 'error'
  /** p. ej. Deshacer. Al pulsarla, el aviso se cierra */
  action?: { label: string; onClick: () => void }
}

export type ToastProps = {
  /** el aviso de ahora, o null si no hay */
  toast: ToastData | null
  onClose: () => void
  /** md escritorio · lg móvil, a todo el ancho */
  size?: 'md' | 'lg'
}

/** ms a la vista: con acción hace falta más tiempo para llegar al botón */
const TIME = { plain: 4000, action: 8000 }

/** Un aviso cada vez: el nuevo sustituye al anterior. */
export function useToast() {
  const [toast, setToast] = useState<ToastData | null>(null)
  const last = useRef(0)
  const show = useCallback((t: Omit<ToastData, 'id'>) => setToast({ ...t, id: ++last.current }), [])
  const close = useCallback(() => setToast(null), [])
  return { toast, show, close }
}

/**
 * Aviso breve de algo que ya ha pasado (Figma: `Toast`). Se coloca abajo en el centro de su contenedor, que lleva `position: relative`.
 * Déjalo siempre montado, también sin aviso: si no, el lector de pantalla puede no leerlo.
 */
export function Toast({ toast, onClose, size = 'md' }: ToastProps) {
  const card = toast && <Card key={toast.id} toast={toast} onClose={onClose} size={size} />
  const error = toast?.tone === 'error'
  return (
    <div className={`lk-toast-area lk-toast-area--${size}`}>
      <div role="status">{!error && card}</div>
      <div role="alert">{error && card}</div>
    </div>
  )
}

function Card({ toast: { text, tone, action }, onClose, size }: { toast: ToastData; onClose: () => void; size: 'md' | 'lg' }) {
  const error = tone === 'error', lg = size === 'lg'
  const [hover, setHover] = useState(false), [focus, setFocus] = useState(false)
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose })
  const time = error || hover || focus ? 0 : action ? TIME.action : TIME.plain
  useEffect(() => {
    if (!time) return
    const t = setTimeout(() => close.current(), time)
    return () => clearTimeout(t)
  }, [time])
  return (
    <div className={`lk-toast lk-toast--${size}${error ? ' is-error' : ''}`}
      onPointerEnter={e => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
      <span className="lk-toast-text"><Icon icon={error ? WarningCircle : Check} size={16} /><span>{text}</span></span>
      {/* se cierra antes de la acción: así la acción puede sacar otro aviso */}
      {action && <Button variant="ghost" size={lg ? 'lg' : 'sm'} onClick={() => { onClose(); action.onClick() }}>{action.label}</Button>}
      {error && <IconButton icon={X} label="Cerrar aviso" ghost size={lg ? 'lg' : 'sm'} onClick={onClose} />}
    </div>
  )
}
