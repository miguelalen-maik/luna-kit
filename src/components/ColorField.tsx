import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { ColorPicker } from './ColorPicker'

export type ColorFieldProps = {
  /** texto junto a la muestra, p. ej. "Letras" */
  label: string
  /** color en HEX (#RRGGBB) */
  value: string
  onChange: (hex: string) => void
  /** hacia dónde prefiere abrirse el selector (si no cabe, se da la vuelta y se mete en la ventana) */
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
  /** lg: la misma muestra, que responde en 44 px de alto, para el dedo */
  size?: 'md' | 'lg'
  /** en vez de abrir el panel flotante, avisa. Para móvil, con un `ColorPicker layout="sheet"` debajo de las muestras */
  onSelect?: () => void
  /** con `onSelect`: es el color que se está editando */
  selected?: boolean
}

/**
 * Campo de color (Figma: `color-field`): muestra de 22 px (28 en táctil) + etiqueta. Al pulsar abre el ColorPicker en un panel flotante.
 * Se cierra con Esc, con un clic fuera o volviendo a pulsar la muestra; el foco vuelve a la muestra.
 */
export function ColorField({ label, value, onChange, placement = 'bottom-start', size = 'md', onSelect, selected = false }: ColorFieldProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  const id = useId()
  const [pos, setPos] = useState<CSSProperties>({ visibility: 'hidden' })

  // posición fija respecto a la ventana: así no lo recorta un panel con scroll
  useLayoutEffect(() => {
    if (!open) return
    const place = () => {
      const b = btn.current?.getBoundingClientRect(), pw = pop.current?.offsetWidth ?? 0, ph = pop.current?.offsetHeight ?? 0
      if (!b) return
      const m = 8, vw = window.innerWidth, vh = window.innerHeight
      const [side, align] = placement.split('-') as ['top' | 'bottom', 'start' | 'end']
      let top = side === 'bottom' ? b.bottom + m : b.top - m - ph
      if (side === 'bottom' && top + ph > vh - m && b.top - m - ph >= m) top = b.top - m - ph
      if (side === 'top' && top < m && b.bottom + m + ph <= vh - m) top = b.bottom + m
      let left = align === 'start' ? b.left : b.right - pw
      left = Math.min(Math.max(m, left), vw - pw - m)
      top = Math.min(Math.max(m, top), Math.max(m, vh - ph - m))
      setPos({ top, left })
    }
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [open, placement])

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
        className={`lk-swatch-btn${size === 'lg' ? ' lk-swatch-btn--lg' : ''}${onSelect && selected ? ' is-selected' : ''}`}
        aria-haspopup={onSelect ? undefined : 'dialog'}
        aria-expanded={onSelect ? undefined : open}
        aria-pressed={onSelect ? selected : undefined}
        aria-controls={open ? id : undefined}
        onClick={() => { if (onSelect) return onSelect(); setPos({ visibility: 'hidden' }); setOpen(o => !o) }}
      >
        <span className="lk-swatch" style={{ background: value }} aria-hidden="true" />
        <span className="lk-swatch-label">{label}</span>
        <span className="lk-visually-hidden">{`, ${value}`}</span>
      </button>
      {open && !onSelect && (
        <div ref={pop} id={id} className="lk-color-pop lk-color-pop--floating" style={pos} role="dialog" aria-label={label}>
          <ColorPicker value={value} onChange={onChange} label={label} />
        </div>
      )}
    </div>
  )
}
