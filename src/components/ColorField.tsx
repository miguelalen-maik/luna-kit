import { useEffect, useId, useRef, useState } from 'react'
import { ColorPicker } from './ColorPicker'

export type ColorFieldProps = {
  /** texto junto a la muestra, p. ej. "Letras" */
  label: string
  /** color en HEX (#RRGGBB) */
  value: string
  onChange: (hex: string) => void
  /** hacia dónde se abre el selector. Por defecto, debajo y alineado a la izquierda */
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
}

/**
 * Campo de color (Figma: `color-field`): muestra de 28 px + etiqueta. Al pulsar abre el ColorPicker en un panel flotante.
 * Se cierra con Esc, con un clic fuera o volviendo a pulsar la muestra; el foco vuelve a la muestra.
 */
export function ColorField({ label, value, onChange, placement = 'bottom-start' }: ColorFieldProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); btn.current?.focus() }
    }
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key, true)
    // el foco entra en el área de color al abrir
    pop.current?.querySelector<HTMLElement>('.lk-color-area')?.focus()
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key, true)
    }
  }, [open])

  return (
    <div className="lk-color-field-wrap" ref={root}>
      <button
        ref={btn}
        type="button"
        className="lk-swatch-btn"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(o => !o)}
      >
        <span className="lk-swatch" style={{ background: value }} aria-hidden="true" />
        <span className="lk-swatch-label">{label}</span>
        <span className="lk-visually-hidden">{`, ${value}`}</span>
      </button>
      {open && (
        <div ref={pop} id={id} className={`lk-color-pop lk-color-pop--${placement}`} role="dialog" aria-label={label}>
          <ColorPicker value={value} onChange={onChange} label={label} />
        </div>
      )}
    </div>
  )
}
