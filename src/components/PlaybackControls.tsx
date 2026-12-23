import { CaretLeft, CaretRight, Pause, Play } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

export type PlaybackControlsProps = {
  playing: boolean
  onToggle: () => void
  /** un fotograma atrás (-1) o adelante (1) */
  onStep: (dir: -1 | 1) => void
  /** contador a la derecha, p. ej. "1,50 s" */
  time?: string
  disabled?: boolean
}

/** Controles de reproducción (Figma: componente `playback-controls`). Fotograma anterior, reproducir o pausar y fotograma siguiente. */
export function PlaybackControls({ playing, onToggle, onStep, time, disabled }: PlaybackControlsProps) {
  return (
    <div className="lk-playback" role="group" aria-label="Reproducción">
      <IconButton icon={CaretLeft} label="Fotograma anterior" size="sm" ghost disabled={disabled} onClick={() => onStep(-1)} />
      <button type="button" className="lk-playback-main" aria-label={playing ? 'Pausar' : 'Reproducir'} aria-keyshortcuts="Space" disabled={disabled} onClick={onToggle}>
        <Icon icon={playing ? Pause : Play} size={16} weight="fill" />
      </button>
      <IconButton icon={CaretRight} label="Fotograma siguiente" size="sm" ghost disabled={disabled} onClick={() => onStep(1)} />
      {time && <span className="lk-playback-time">{time}</span>}
    </div>
  )
}
