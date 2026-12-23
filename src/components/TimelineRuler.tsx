import { timecode } from './time'

export type TimelineRulerProps = {
  pxPerSecond: number
  /** duración del montaje: las marcas de después salen atenuadas */
  duration: number
  /** tramo que se ve, en px */
  view: { left: number; width: number }
  /** margen a la izquierda del segundo 0 */
  offset?: number
}

const STEPS = [0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1800]

/** Regla de tiempo (Figma: `timeline-ruler`). La separación de las marcas se adapta al zoom. */
export function TimelineRuler({ pxPerSecond, duration, view, offset = 0 }: TimelineRulerProps) {
  const step = STEPS.find(s => s * pxPerSecond >= 72) ?? 3600
  const first = Math.max(0, Math.floor((view.left - offset) / pxPerSecond / step))
  const last = Math.ceil((view.left + view.width) / pxPerSecond / step)
  const marks = []
  for (let i = first; i <= last; i++) marks.push(i * step)
  return (
    <div className="lk-ruler" aria-hidden="true">
      {marks.map(s => (
        <span key={s} className={s > duration ? 'is-out' : ''} style={{ left: offset + s * pxPerSecond }}>
          {timecode(s).slice(0, step < 1 ? -1 : -3)}
        </span>
      ))}
    </div>
  )
}
