import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { DotsSixVertical, Eye, EyeSlash, LockSimple, LockSimpleOpen, type Icon as PhosphorIcon } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

export type LayerRowProps = {
  name: string
  /** segunda línea, p. ej. los comportamientos activos */
  meta?: ReactNode
  /** icono del tipo de capa */
  icon: PhosphorIcon
  selected?: boolean
  hidden?: boolean
  locked?: boolean
  /** se está arrastrando para ordenar */
  dragging?: boolean
  onSelect: () => void
  onToggleHidden: () => void
  onToggleLocked: () => void
  /** eventos del tirador (puntero y teclado) para ordenar; sin ellos no se muestra */
  grip?: ButtonHTMLAttributes<HTMLButtonElement>
}

/** Fila de capa (Figma: componente `layer-row`). Tirador, tipo, nombre y botones de ver y bloquear. */
export function LayerRow({ name, meta, icon, selected, hidden, locked, dragging, onSelect, onToggleHidden, onToggleLocked, grip }: LayerRowProps) {
  const cls = ['lk-layer', selected && 'is-selected', hidden && 'is-hidden', locked && 'is-locked', dragging && 'is-dragging'].filter(Boolean).join(' ')
  return (
    <div className={cls}>
      {grip && (
        <button type="button" className="lk-layer-grip" aria-label={`Mover ${name}`} {...grip}>
          <Icon icon={DotsSixVertical} size={14} />
        </button>
      )}
      <button type="button" className="lk-layer-main" aria-pressed={!!selected} onClick={onSelect}>
        <Icon icon={icon} size={16} />
        <span className="lk-layer-text">
          <span className="lk-layer-name">{name}</span>
          {meta && <span className="lk-layer-meta">{meta}</span>}
        </span>
      </button>
      <IconButton className="lk-layer-lock" icon={locked ? LockSimple : LockSimpleOpen} label={locked ? `Desbloquear ${name}` : `Bloquear ${name}`} size="sm" ghost onClick={onToggleLocked} />
      <IconButton className="lk-layer-eye" icon={hidden ? EyeSlash : Eye} label={hidden ? `Mostrar ${name}` : `Ocultar ${name}`} size="sm" ghost onClick={onToggleHidden} />
    </div>
  )
}
