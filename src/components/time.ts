import { useSyncExternalStore } from 'react'

/**
 * Reloj de un reproductor. Con él, el cabezal y el contador se mueven a cada fotograma
 * sin volver a pintar el resto de la app. Las funciones tienen que ser estables.
 */
export type TimeSource = { getTime: () => number; subscribe: (onChange: () => void) => () => void }

const still = () => () => {}

export const readTime = (time: number | TimeSource) => (typeof time === 'number' ? time : time.getTime())

export function useTime(time: number | TimeSource) {
  return useSyncExternalStore(typeof time === 'number' ? still : time.subscribe, () => readTime(time))
}

/** Segundos a `MM:SS,cc`; a partir de una hora, `H:MM:SS,cc`. */
export function timecode(seconds: number) {
  const cs = Math.max(0, Math.round(seconds * 100))
  const p = (n: number) => String(n).padStart(2, '0')
  const h = Math.floor(cs / 360000)
  return `${h ? `${h}:` : ''}${p(Math.floor(cs / 6000) % 60)}:${p(Math.floor(cs / 100) % 60)},${p(cs % 100)}`
}
