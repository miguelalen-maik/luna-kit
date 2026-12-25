import { Pause, Play, SkipBack } from '@phosphor-icons/react'
import { timecode, useTime, type TimeSource } from './time'
import { ToolButton } from './ToolButton'

export type TransportProps = {
  playing: boolean
  /** segundos, o el reloj del reproductor (ver `TimeSource`) */
  time: number | TimeSource
  /** duración total, en segundos */
  duration: number
  onToggle: () => void
  /** volver al principio; con `touch` no hay botón */
  onStart?: () => void
  disabled?: boolean
  /** para móvil: solo reproducir, a 44 px */
  touch?: boolean
}

function Clock({ time, duration }: Pick<TransportProps, 'time' | 'duration'>) {
  return (
    <span className="lk-transport-clock">
      <b>{timecode(useTime(time))}</b> / {timecode(duration)}
    </span>
  )
}

/** Controles de reproducción (Figma: `transport`). El atajo Espacio solo se anuncia: lo pone la app. */
export function Transport({ playing, time, duration, onToggle, onStart, disabled, touch }: TransportProps) {
  return (
    <div className={`lk-transport${touch ? ' lk-transport--touch' : ''}`} role="group" aria-label="Reproducción">
      {onStart && !touch && <ToolButton icon={SkipBack} text="Ir al principio" onClick={onStart} disabled={disabled} />}
      <ToolButton icon={playing ? Pause : Play} text={playing ? 'Pausar' : 'Reproducir'} shortcut={touch ? undefined : 'Espacio'} size={touch ? 'lg' : 'md'} onClick={onToggle} disabled={disabled} />
      <Clock time={time} duration={duration} />
    </div>
  )
}
