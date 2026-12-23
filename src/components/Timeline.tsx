import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { Playhead } from './Playhead'
import { TimelineClip, type TimelineClipData } from './TimelineClip'
import { TimelineRuler } from './TimelineRuler'
import { readTime, type TimeSource } from './time'

const PAD = 16 // margen a la izquierda del segundo 0
const SNAP = 7 // px a los que un recorte se pega al cabezal

type Placed = TimelineClipData & { start: number; end: number }
type Drag =
  | { kind: 'move'; id: string; dx: number; to: number }
  | { kind: 'trim'; id: string; side: 'in' | 'out'; in: number; out: number }

export type TimelineProps = {
  /** en orden: van pegados, sin huecos */
  clips: TimelineClipData[]
  /** segundos, o el reloj del reproductor (ver `TimeSource`) */
  time: number | TimeSource
  /** mientras reproduce, la vista sigue al cabezal */
  playing?: boolean
  selected: string | null
  /** zoom: píxeles por segundo */
  pxPerSecond: number
  /** duración mínima de un clip al recortar, en segundos */
  minClip?: number
  /** barra de herramientas encima de la regla */
  toolbar?: ReactNode
  onSelect: (id: string) => void
  /** `to` es la posición que ocupa al soltarlo */
  onMove: (id: string, to: number) => void
  /** al soltar el tirador; `from` y `to` son segundos del original */
  onTrim: (id: string, from: number, to: number) => void
  /** clic o arrastre en la regla, la pista o un clip */
  onSeek: (time: number) => void
  /** punto del original que conviene enseñar mientras se recorta; `null` al terminar */
  onTrimPreview?: (id: string, sourceTime: number | null) => void
  /** Ctrl o Cmd + rueda, o pellizco en el trackpad: multiplica el zoom por `factor` */
  onZoom?: (factor: number) => void
  /** ancho visible, para calcular el zoom con el que cabe todo */
  onWidth?: (px: number) => void
}

function place(clips: TimelineClipData[]): Placed[] {
  let t = 0
  return clips.map(c => {
    const start = t
    t += c.out - c.in
    return { ...c, start, end: t }
  })
}

/** Línea de tiempo de una pista (Figma: `timeline`): seleccionar, mover, recortar y llevar el cabezal. */
export function Timeline({ clips: items, time, playing, selected, pxPerSecond: pps, minClip = 0.1, toolbar, onSelect, onMove, onTrim, onSeek, onTrimPreview, onZoom, onWidth }: TimelineProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const [view, setView] = useState({ left: 0, width: 800 })
  const [drag, setDrag] = useState<Drag | null>(null)
  const stop = useRef<(() => void) | null>(null)
  const clips = place(items)
  const total = clips.at(-1)?.end ?? 0

  const live = useRef({ onZoom, onWidth })
  live.current = { onZoom, onWidth }
  useEffect(() => {
    const el = scroller.current!
    const ro = new ResizeObserver(() => {
      setView({ left: el.scrollLeft, width: el.clientWidth })
      live.current.onWidth?.(el.clientWidth)
    })
    ro.observe(el)
    const wheel = (e: WheelEvent) => {
      if (!live.current.onZoom || (!e.ctrlKey && !e.metaKey)) return
      e.preventDefault()
      live.current.onZoom(Math.exp(-e.deltaY * 0.01))
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => {
      ro.disconnect()
      el.removeEventListener('wheel', wheel)
      stop.current?.()
    }
  }, [])

  // al hacer zoom, el cabezal se queda donde estaba en pantalla
  const lastPps = useRef(pps)
  useLayoutEffect(() => {
    if (lastPps.current === pps) return
    const el = scroller.current!
    const t = readTime(time)
    const x = t * lastPps.current + PAD - el.scrollLeft
    if (x >= 0 && x <= el.clientWidth) el.scrollLeft = t * pps + PAD - x
    lastPps.current = pps
  }, [pps, time])

  /** Sigue el puntero hasta que se suelta. `x` son px de la línea de tiempo, con el scroll incluido. */
  const track = (e: PointerEvent, onDrag: (x: number) => void, onDrop: (cancelled: boolean) => void) => {
    const el = scroller.current!
    let clientX = e.clientX
    const at = () => clientX - el.getBoundingClientRect().left + el.scrollLeft
    const moveTo = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return
      clientX = ev.clientX
      onDrag(at())
    }
    // cerca del borde, la línea de tiempo avanza sola
    const timer = setInterval(() => {
      const r = el.getBoundingClientRect()
      const d = clientX > r.right - 32 ? 12 : clientX < r.left + 32 ? -12 : 0
      const before = el.scrollLeft
      if (d) el.scrollLeft += d
      if (el.scrollLeft !== before) onDrag(at())
    }, 16)
    const end = (cancelled: boolean) => {
      stop.current?.()
      onDrop(cancelled)
    }
    const up = (ev: globalThis.PointerEvent) => ev.pointerId === e.pointerId && end(ev.type === 'pointercancel')
    const keys = (ev: KeyboardEvent) => {
      ev.stopPropagation() // sin atajos a mitad de un arrastre
      ev.preventDefault()
      if (ev.key === 'Escape') end(true)
    }
    window.addEventListener('pointermove', moveTo)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('keydown', keys, true)
    stop.current = () => {
      clearInterval(timer)
      window.removeEventListener('pointermove', moveTo)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('keydown', keys, true)
      stop.current = null
    }
    return at()
  }

  const seekTo = (x: number) => onSeek(Math.max(0, Math.min(total, (x - PAD) / pps)))

  const scrub = (e: PointerEvent) => {
    if (e.button || stop.current) return
    seekTo(track(e, seekTo, () => {}))
  }

  const grab = (e: PointerEvent, c: Placed) => {
    if (e.button || stop.current) return
    e.stopPropagation()
    onSelect(c.id)
    let to = clips.indexOf(c)
    let moving = false
    const x0 = track(
      e,
      x => {
        const dx = x - x0
        if (!moving && Math.abs(dx) < 5) return
        moving = true
        // con el arrastrado fuera, se cuela delante del primero cuya mitad no ha pasado
        const rest = place(clips.filter(o => o.id !== c.id))
        const i = rest.findIndex(o => c.start + dx / pps < (o.start + o.end) / 2)
        to = i < 0 ? rest.length : i
        setDrag({ kind: 'move', id: c.id, dx, to })
      },
      cancelled => {
        setDrag(null)
        if (cancelled) return
        if (moving) onMove(c.id, to)
        else seekTo(x0) // un clic sin arrastrar también lleva el cabezal
      },
    )
  }

  const trim = (e: PointerEvent, c: Placed, side: 'in' | 'out') => {
    if (e.button || stop.current) return
    e.stopPropagation()
    onSelect(c.id)
    let next = { in: c.in, out: c.out }
    const x0 = track(
      e,
      x => {
        const edge = side === 'in' ? c.start : c.end
        const now = readTime(time)
        let d = (x - x0) / pps
        if (Math.abs(edge + d - now) * pps < SNAP) d = now - edge
        next =
          side === 'in'
            ? { in: Math.max(0, Math.min(c.out - minClip, c.in + d)), out: c.out }
            : { in: c.in, out: Math.min(c.duration, Math.max(c.in + minClip, c.out + d)) }
        setDrag({ kind: 'trim', id: c.id, side, ...next })
        // el fotograma de salida es el último que se ve, no el de después
        onTrimPreview?.(c.id, side === 'in' ? next.in : Math.max(next.in, next.out - 0.04))
      },
      cancelled => {
        setDrag(null)
        if (!cancelled && (next.in !== c.in || next.out !== c.out)) onTrim(c.id, next.in, next.out)
        onTrimPreview?.(c.id, null)
      },
    )
  }

  // cómo se ven los clips mientras se arrastra uno
  let shown = clips
  if (drag?.kind === 'move') {
    const rest: TimelineClipData[] = clips.filter(c => c.id !== drag.id)
    const moved = clips.find(c => c.id === drag.id)
    if (moved) rest.splice(drag.to, 0, moved)
    const spots = new Map(place(rest).map(c => [c.id, c]))
    shown = clips.map(c => (c.id === drag.id ? { ...c, start: c.start + drag.dx / pps, end: c.end + drag.dx / pps } : spots.get(c.id)!))
  } else if (drag?.kind === 'trim') {
    let push = 0
    shown = clips.map(c => {
      if (c.id !== drag.id) return { ...c, start: c.start + push, end: c.end + push }
      // por delante se mueve su borde izquierdo; por detrás, empuja a los siguientes
      push = drag.out - c.out
      return { ...c, in: drag.in, out: drag.out, start: c.start + drag.in - c.in, end: c.end + push }
    })
  }

  return (
    <div className="lk-timeline">
      {toolbar && <div className="lk-timeline-bar">{toolbar}</div>}
      <div
        ref={scroller}
        className={`lk-timeline-scroll${drag ? ` is-${drag.kind}` : ''}`}
        onScroll={e => setView({ left: e.currentTarget.scrollLeft, width: e.currentTarget.clientWidth })}
      >
        <div className="lk-timeline-lane" style={{ width: Math.max(view.width, PAD * 2 + total * pps + (drag ? 200 : 0)) }} onPointerDown={scrub}>
          <TimelineRuler pxPerSecond={pps} duration={total} view={view} offset={PAD} />
          <div className="lk-timeline-track">
            {shown.map((c, i) => {
              const left = PAD + c.start * pps
              return (
                <TimelineClip
                  key={c.id}
                  clip={c}
                  pxPerSecond={pps}
                  selected={selected === c.id}
                  dragging={drag?.id === c.id ? drag.kind : null}
                  visible={{ from: view.left - left - 200, to: view.left + view.width - left + 200 }}
                  style={{ transform: `translateX(${left}px)` }}
                  onSelect={() => onSelect(c.id)}
                  onGrab={e => grab(e, clips[i])}
                  onTrimGrab={(e, side) => trim(e, clips[i], side)}
                />
              )
            })}
          </div>
          <Playhead time={time} pxPerSecond={pps} offset={PAD} scroller={scroller} playing={playing} />
        </div>
      </div>
    </div>
  )
}

/** Separador vertical para agrupar botones en la barra de la línea de tiempo. */
export const TimelineSeparator = () => <span className="lk-timeline-sep" />
