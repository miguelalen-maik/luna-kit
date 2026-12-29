import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Switch } from './Switch'
import { Tooltip } from './Tooltip'
import { Collapse } from './Collapse'

export type GroupProps = {
  title: string
  /** texto de ayuda: añade un icono (i) con tooltip junto al título */
  hint?: string
  on: boolean
  onToggle: (on: boolean) => void
  /** control pequeño a la derecha del título (solo visible encendido) */
  head?: ReactNode
  /** encendido solo en parte de lo que se edita a la vez (ver `Switch`) */
  mixed?: boolean
  /**
   * ms de espera antes de avisar a `onToggle`: la animación va primero y el cálculo
   * pesado después, para que no se congele. 0 = aviso inmediato.
   */
  toggleDelay?: number
  children: ReactNode
}

/** Efecto sin borde, que encendido se marca con el fondo, y con interruptor que despliega sus controles (en LunaType Lab, cada efecto). */
export function Group({ title, hint, on, onToggle, head, mixed, toggleDelay = 0, children }: GroupProps) {
  const [open, setOpen] = useState(on)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => setOpen(on), [on])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const toggle = (v: boolean) => {
    setOpen(v)
    window.clearTimeout(timer.current)
    if (toggleDelay) timer.current = window.setTimeout(() => onToggle(v), toggleDelay)
    else onToggle(v)
  }
  return (
    <section className={`lk-group${open ? ' is-on' : ''}`}>
      <header className="lk-group-head">
        <div className="lk-group-title">
          <h3>{title}</h3>
          {hint && <Tooltip text={hint} label={`Qué hace ${title}`} />}
        </div>
        {head && <div className={`lk-group-pick${open ? '' : ' is-hidden'}`}>{head}</div>}
        <Switch on={open} mixed={mixed} onChange={toggle} label={title} />
      </header>
      <Collapse open={open}>
        <div className="lk-group-body">{children}</div>
      </Collapse>
    </section>
  )
}
