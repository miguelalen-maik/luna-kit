import { CaretDown } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { Row } from './Row'

export type SelectOption<T extends string> = { value: T; label: string; disabled?: boolean }

export type SelectProps<T extends string> = {
  label: string
  value: T
  options: SelectOption<T>[]
  onChange: (value: T) => void
  disabled?: boolean
  /** sin la fila con etiqueta */
  bare?: boolean
}

/** Desplegable (Figma: `select` y `fila-select`). Usa el `<select>` nativo: teclado y móvil funcionan solos. */
export function Select<T extends string>({ label, value, options, onChange, disabled, bare }: SelectProps<T>) {
  const control = (
    <span className="lk-select">
      <select aria-label={label} value={value} disabled={disabled} onChange={e => onChange(e.target.value as T)}>
        {options.map(o => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon icon={CaretDown} size={12} />
    </span>
  )
  return bare ? control : <Row label={label}>{control}</Row>
}
