import type { CSSProperties, PointerEvent } from 'react'
import { SpeakerSlash } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { timecode } from './time'

/** Trozo de un vídeo, en segundos del original: de `in` a `out`. */
export type TimelineClipData = {
  id: string
  name: string
  in: number
  out: number
  /** duración del vídeo original: hasta ahí se puede alargar */
  duration: number
  muted?: boolean
  /** miniaturas repartidas por igual a lo largo del original */
  thumbs?: string[]
  /** ancho / alto del vídeo */
  ratio?: number
}

export type TimelineClipProps = {
  clip: TimelineClipData
  /** zoom: píxeles por segundo */
  pxPerSecond: number
  selected?: boolean
  /** lo que se está haciendo con él; al recortar, la etiqueta enseña la duración */
  dragging?: 'move' | 'trim' | null
  /** para el dedo: tiradores de 20 px con zona táctil de 44, solo en el seleccionado; al moverlo se levanta */
  touch?: boolean
  /** tramo que se ve, en px desde el borde izquierdo del clip: fuera de él no se pintan miniaturas */
  visible?: { from: number; to: number }
  onSelect?: () => void
  onGrab?: (e: PointerEvent) => void
  onTrimGrab?: (e: PointerEvent, side: 'in' | 'out') => void
  style?: CSSProperties
}

const THUMB_H = 48
const SIDES = ['in', 'out'] as const

/** Miniaturas ancladas al tiempo del original: al recortar por delante no se desplazan. */
function Film({ clip, width, pxPerSecond, visible }: { clip: TimelineClipData; width: number; pxPerSecond: number; visible?: { from: number; to: number } }) {
  const { thumbs, ratio = 16 / 9, duration } = clip
  if (!thumbs?.length) return null
  const w = Math.max(24, THUMB_H * ratio)
  const shift = clip.in * pxPerSecond
  const from = Math.max(0, visible?.from ?? 0)
  const to = Math.min(width, visible?.to ?? width)
  const tiles = []
  for (let k = Math.floor((shift + from) / w); k * w < shift + to; k++) {
    const t = ((k + 0.5) * w) / pxPerSecond / duration
    const i = Math.max(0, Math.min(thumbs.length - 1, Math.floor(t * thumbs.length)))
    tiles.push(<img key={k} src={thumbs[i]} alt="" draggable={false} style={{ left: k * w - shift, width: w }} />)
  }
  return <div className="lk-clip-film">{tiles}</div>
}

/** Clip de la línea de tiempo (Figma: `timeline-clip`). Seleccionado, enseña los tiradores para recortar. */
export function TimelineClip({ clip, pxPerSecond, selected, dragging, touch, visible, onSelect, onGrab, onTrimGrab, style }: TimelineClipProps) {
  const length = clip.out - clip.in
  const width = length * pxPerSecond
  const cls = ['lk-clip', selected && 'is-selected', dragging && 'is-dragging', dragging === 'move' && 'is-moving', touch && 'lk-clip--touch'].filter(Boolean).join(' ')
  return (
    <div className={cls} style={{ ...style, width: Math.max(2, width - 2) }} onPointerDown={onGrab}>
      <button
        type="button"
        className="lk-clip-hit"
        aria-label={`${clip.name}, ${timecode(length)}${clip.muted ? ', sin sonido' : ''}`}
        aria-pressed={!!selected}
        // con ratón ya se ha seleccionado al pulsar; esto es para el teclado
        onClick={e => e.detail === 0 && onSelect?.()}
      />
      <Film clip={clip} width={width} pxPerSecond={pxPerSecond} visible={visible} />
      {width > 56 && (
        <span className="lk-clip-label">
          {clip.muted && <Icon icon={SpeakerSlash} size={12} />}
          <span className="lk-clip-name">{dragging === 'trim' ? timecode(length) : clip.name}</span>
        </span>
      )}
      {SIDES.map(side => (
        <span key={side} className={`lk-clip-grip lk-clip-grip--${side}`} onPointerDown={e => onTrimGrab?.(e, side)} />
      ))}
    </div>
  )
}
