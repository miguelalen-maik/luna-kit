import { useState } from 'react'
import { ArrowCounterClockwise, LinkSimple, LinkSimpleBreak } from '@phosphor-icons/react'
import { NumberField } from './NumberField'
import { ToolButton } from './ToolButton'

export type Size = { width: number; height: number }

export type SizeFieldProps = {
  value: Size
  onChange: (size: Size) => void
  /** proporción original exacta (ancho / alto): evita que se acumulen redondeos */
  ratio?: number
  min?: number
  max?: number
  /** p. ej. 2 para vídeo, que solo admite medidas pares */
  step?: number
  /** añade el botón de volver al tamaño original */
  onReset?: () => void
  resetText?: string
  /** lg: campos y botones de 44 px, para el dedo */
  size?: 'md' | 'lg'
}

/** Ancho × alto en píxeles con candado de proporción (Figma: `size-field`). */
export function SizeField({ value, onChange, ratio, min = 1, max = Infinity, step = 1, onReset, resetText = 'Volver al tamaño original', size = 'md' }: SizeFieldProps) {
  const button = size === 'lg' ? 'lg' : 'sm'
  const [locked, setLocked] = useState(true)
  // la que se elige con el candado abierto
  const [custom, setCustom] = useState<number | null>(null)
  const kept = custom ?? ratio ?? value.width / value.height
  const fit = (n: number) => Math.max(min, Math.min(max, Math.round(n / step) * step))
  const resize = (side: keyof Size, n: number) => {
    if (locked) return onChange(side === 'width' ? { width: n, height: fit(n / kept) } : { width: fit(n * kept), height: n })
    const next = { ...value, [side]: n }
    setCustom(next.width / next.height)
    onChange(next)
  }
  return (
    <div className="lk-size">
      <NumberField label="Ancho en píxeles" value={value.width} min={min} max={max} step={step} size={size} onChange={n => resize('width', n)} />
      <ToolButton
        icon={locked ? LinkSimple : LinkSimpleBreak}
        label="Mantener la proporción"
        text={locked ? 'Proporción fija. Pulsa para cambiar ancho y alto por separado' : 'Ancho y alto por separado. Pulsa para fijar la proporción'}
        size={button}
        active={locked}
        onClick={() => setLocked(!locked)}
      />
      <NumberField label="Alto en píxeles" value={value.height} min={min} max={max} step={step} size={size} onChange={n => resize('height', n)} />
      {onReset && (
        <ToolButton
          icon={ArrowCounterClockwise}
          text={resetText}
          size={button}
          onClick={() => {
            setCustom(null)
            onReset()
          }}
        />
      )}
    </div>
  )
}
