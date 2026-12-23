import { CornersOut, Minus, Plus } from '@phosphor-icons/react'
import { IconButton } from './IconButton'

export type ZoomControlProps = {
  /** 1 = 100 % */
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
  onFit: () => void
}

/** Zoom del lienzo (Figma: `zoom-control`): menos, valor, más y encajar. */
export function ZoomControl({ zoom, onZoomIn, onZoomOut, onFit }: ZoomControlProps) {
  return (
    <div className="lk-zoom" role="group" aria-label="Zoom">
      <IconButton icon={Minus} label="Alejar" size="sm" onClick={onZoomOut} />
      <span className="lk-zoom-value" aria-live="polite">{Math.round(zoom * 100)} %</span>
      <IconButton icon={Plus} label="Acercar" size="sm" onClick={onZoomIn} />
      <IconButton icon={CornersOut} label="Encajar en pantalla" size="sm" onClick={onFit} />
    </div>
  )
}
