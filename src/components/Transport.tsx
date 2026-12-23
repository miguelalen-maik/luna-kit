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
  /** volver al principio */
  onStart: () => void
  disabled?: boolean
}

function Clock({ time, duration }: Pick<TransportProps, 'time' | 'duration'>) {
  return (
    <span className="lk-transport-clock">
      <b>{timecode(useTime(time))}</b> / {timecode(duration)}
    </span>
  )
}

/** Controles de reproducción (Figma: `transport`). El atajo Espacio solo se anuncia: lo pone la app. */
export function Transport({ playing, time, duration, onToggle, onStart, disabled }: TransportProps) {
  return (
    <div className="lk-transport" role="group" aria-label="Reproducción">
      <ToolButton icon={SkipBack} text="Ir al principio" onClick={onStart} disabled={disabled} />
      <ToolButton icon={playing ? Pause : Play} text={playing ? 'Pausar' : 'Reproducir'} shortcut="Espacio" onClick={onToggle} disabled={disabled} />
      <Clock time={time} duration={duration} />
    </div>
  )
}
