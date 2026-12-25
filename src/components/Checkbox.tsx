import type { ReactNode } from 'react'
import { Check } from '@phosphor-icons/react'
import { Icon } from './Icon'

export type CheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  /** lg: se ve igual y responde en 44 px de alto, para el dedo */
  size?: 'md' | 'lg'
  children: ReactNode
}

/**
 * Checkbox (Figma: componente `checkbox`, node 11:51).
 * Input nativo oculto para accesibilidad + caja estilizada con el icono Phosphor `Check`.
 */
export function Checkbox({ checked, onChange, disabled, size = 'md', children }: CheckboxProps) {
  return (
    <label className={`lk-checkbox${size === 'lg' ? ' lk-checkbox--lg' : ''}${disabled ? ' is-disabled' : ''}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={e => onChange(e.target.checked)} />
      <span className="lk-checkbox-box" aria-hidden="true">
        {checked && <Icon icon={Check} size={14} weight="bold" />}
      </span>
      <span className="lk-checkbox-label">{children}</span>
    </label>
  )
}
