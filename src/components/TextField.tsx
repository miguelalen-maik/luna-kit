import { useId, type InputHTMLAttributes } from 'react'

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string }

/** Campo de texto con etiqueta encima. */
export function TextField({ label, id, className, ...rest }: TextFieldProps) {
  const auto = useId()
  const fid = id ?? auto
  return (
    <div className={['lk-field', className].filter(Boolean).join(' ')}>
      <label htmlFor={fid}>{label}</label>
      <input id={fid} {...rest} />
    </div>
  )
}
