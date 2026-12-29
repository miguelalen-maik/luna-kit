import type { ReactNode } from 'react'
import { CaretDown, CaretRight } from '@phosphor-icons/react'
import { Icon } from './Icon'
import { Collapse } from './Collapse'

export type AccordionProps = {
  title: string
  open: boolean
  onToggle: () => void
  /** contador de elementos activos (se oculta si es 0) */
  count?: number
  /** hueco a la derecha del título para un control extra */
  extra?: ReactNode
  children: ReactNode
}

/** Acordeón (Figma: componente `accordion`). Título a 12 px en Medium, contador y control extra opcional. */
export function Accordion({ title, open, onToggle, count = 0, extra, children }: AccordionProps) {
  return (
    <div className={`lk-accordion${open ? ' is-open' : ''}`}>
      <div className="lk-accordion-head">
        <button type="button" className="lk-accordion-title" aria-expanded={open} onClick={onToggle}>
          <Icon icon={open ? CaretDown : CaretRight} size={12} />
          <span>{title}</span>
          {count > 0 && (
            <span className="lk-accordion-count" aria-label={`${count} activos`}>
              {count}
            </span>
          )}
        </button>
        {extra && <div className="lk-accordion-extra">{extra}</div>}
      </div>
      <Collapse open={open}>
        <div className="lk-accordion-body">{children}</div>
      </Collapse>
    </div>
  )
}
