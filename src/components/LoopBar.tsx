import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

export type LoopBarProps = {
  /** fotograma actual, de 0 a frames - 1 */
  frame: number
  /** fotogramas del bucle */
  frames: number
  /** nombre accesible */
  label?: string
  /** texto del valor para el lector de pantalla, p. ej. "1,5 s de 4 s" */
  valueText?: string
  /** al arrastrar, pulsar o usar las flechas */
  onSeek: (frame: number) => void
  onSeekStart?: () => void
  onSeekEnd?: () => void
}

/**
 * Barra del bucle (Figma: componente `loop-bar`). Enseña por dónde va y deja moverse por ella.
 * Teclado: ← → un fotograma, Mayús = 10, Inicio y Fin.
 */
export function LoopBar({ frame, frames, label = 'Posición en el bucle', valueText, onSeek, onSeekStart, onSeekEnd }: LoopBarProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const last = Math.max(frames - 1, 1)
  const at = (e: PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    onSeek(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (frames - 1)))
  }
  const end = () => {
    if (!dragging) return
    setDragging(false)
    onSeekEnd?.()
  }
  const key = (e: KeyboardEvent) => {
    const k = e.shiftKey ? 10 : 1
    const to: Record<string, number> = { ArrowLeft: frame - k, ArrowDown: frame - k, ArrowRight: frame + k, ArrowUp: frame + k, Home: 0, End: frames - 1 }
    if (!(e.key in to)) return
    e.preventDefault()
    // en un bucle, pasarse por un lado es entrar por el otro
    onSeek(((to[e.key] % frames) + frames) % frames)
  }
  return (
    <div
      ref={ref}
      className={`lk-loop${dragging ? ' is-dragging' : ''}`}
      style={{ ['--at' as string]: `${(frame / last) * 100}%`, ['--steps' as string]: last }}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={frames - 1}
      aria-valuenow={frame}
      aria-valuetext={valueText}
      onKeyDown={key}
      onPointerDown={e => {
        e.preventDefault()
        e.currentTarget.setPointerCapture(e.pointerId)
        e.currentTarget.focus({ preventScroll: true })
        setDragging(true)
        onSeekStart?.()
        at(e)
      }}
      onPointerMove={e => dragging && at(e)}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={end}
    >
      <span className="lk-loop-track">
        {frames <= 150 && <span className="lk-loop-ticks" />}
        <span className="lk-loop-fill" />
      </span>
      <span className="lk-loop-head" />
    </div>
  )
}
