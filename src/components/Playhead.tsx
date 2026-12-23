import { useEffect, type RefObject } from 'react'
import { useTime, type TimeSource } from './time'

export type PlayheadProps = {
  /** segundos, o el reloj del reproductor */
  time: number | TimeSource
  pxPerSecond: number
  /** margen a la izquierda del segundo 0 */
  offset?: number
  /** contenedor con scroll que sigue al cabezal mientras `playing` */
  scroller?: RefObject<HTMLElement | null>
  playing?: boolean
}

/** Cabezal (Figma: `playhead`). Ocupa todo el alto de su contenedor, que debe tener `position: relative`. */
export function Playhead({ time, pxPerSecond, offset = 0, scroller, playing }: PlayheadProps) {
  const x = offset + useTime(time) * pxPerSecond
  useEffect(() => {
    const el = scroller?.current
    if (el && playing && (x > el.scrollLeft + el.clientWidth - 40 || x < el.scrollLeft)) el.scrollLeft = x - 40
  }, [x, playing, scroller])
  return <div className="lk-playhead" style={{ transform: `translateX(${x}px)` }} />
}
