import { ClockCounterClockwise, X } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

export type ResumePillProps = {
  /** nombre del trabajo guardado */
  name: string
  /** p. ej. "3 clips · 24 dic, 22:33" */
  detail?: string
  onResume: () => void
  /** sin ella no hay botón de descartar */
  onDiscard?: () => void
}

/** Retomar el último trabajo guardado, en la portada (Figma: `ResumePill`). */
export function ResumePill({ name, detail, onResume, onDiscard }: ResumePillProps) {
  return (
    <div className="lk-resume">
      <button type="button" className="lk-resume-go" onClick={onResume}>
        <Icon icon={ClockCounterClockwise} size={14} />
        <span>Continuar:</span>
        <b title={name}>{name}</b>
        {detail && <span className="lk-resume-detail">· {detail}</span>}
      </button>
      {onDiscard && <IconButton icon={X} label={`Descartar ${name}`} title="Descartar" ghost onClick={onDiscard} />}
    </div>
  )
}
