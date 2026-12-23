import { Plus } from '@phosphor-icons/react'
import { ToolButton } from './ToolButton'

export type MediaItemProps = {
  name: string
  /** segunda línea, p. ej. la duración */
  detail?: string
  /** dirección de la miniatura; sin ella queda el hueco */
  thumb?: string
  onAdd?: () => void
  /** tooltip del botón de añadir */
  addText?: string
}

/** Archivo de la biblioteca (Figma: `media-item`): miniatura, nombre, dato y botón de añadir. */
export function MediaItem({ name, detail, thumb, onAdd, addText = 'Añadir al final' }: MediaItemProps) {
  return (
    <div className="lk-media">
      <span className="lk-media-thumb">{thumb && <img src={thumb} alt="" />}</span>
      <span className="lk-media-text">
        <span className="lk-media-name" title={name}>{name}</span>
        {detail && <span className="lk-media-detail">{detail}</span>}
      </span>
      {onAdd && <ToolButton icon={Plus} text={addText} label={`${addText}: ${name}`} size="sm" onClick={onAdd} />}
    </div>
  )
}
